import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* part-dm803.ts — DM RUN 8 seat 8.3 'Boolean Algebra: Minimization    */
/* and the Karnaugh Map'.  Engine pins (scripts/pins_dm8.py, dm803    */
/* section) honoured throughout: the consensus theorem                 */
/* xy + x'z + yz = xy + x'z (the yz term absorbed — engine over all    */
/* 8 inputs); the pinned quad m(1, 3, 5, 7) = z — every minterm        */
/* carries z = 1; four minterms, 12 literals (x'y'z + x'yz + xy'z +   */
/* xyz), collapsing to ONE literal; the majority function m(3, 5, 6,   */
/* 7): true exactly when at least two of x, y, z are 1; the minimal    */
/* DNF xy + xz + yz — three terms, six literals; the engine's          */
/* exhaustive audit: 7 implicants (the three 2-literal primes xy, xz,  */
/* yz plus the four minterms), the minimum-literal DNF uses exactly    */
/* 6 literals, the minimum term count is 3 (no two-term DNF computes   */
/* majority); the K-map structure censuses: the 4-cell map (2          */
/* variables), the 16-cell map (4 variables), the Gray-code axes 00,    */
/* 01, 11, 10 (adjacent cells differ in one bit), groups of 1, 2, 4,   */
/* 8, 16 only (the powers of two), the wrap-around (left column       */
/* pairs with right); the abstract algebra: the two-element Boolean    */
/* algebra as THE building block; the powerset correspondence (the     */
/* four-element algebra as the powerset of {a, b} — union as OR,      */
/* intersection as AND, complement as NOT); the element census 2, 4,   */
/* 8, 16; Stone's representation theorem named.                        */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the ch-8 silicon-world hues per the master plan;     */
/* consts named dm803c / f803 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm803c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the register
  teal: '#0d9488', // vivid teal — secondary structure, the machine
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, verdicts, traced walks
  red: '#dc2626', // vivid red — warnings, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f803 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm803 SVG helpers (plain text only — no carets, no raw < or >,      */
/* minus is U+2212; the halo variant strokes white BEHIND the glyph)   */
/* ------------------------------------------------------------------ */
const dm803Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm803c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f803}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm803Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm803c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f803}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm803c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm803Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm803c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm803Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm803RectD = (
  x: number, y: number, w: number, h: number, rx: number,
  stroke: string, sw = 2.8, dash = '7 5',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-dasharray="${dash}"/>`

const dm803Dot = (x: number, y: number, color = dm803c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm803Badge = (
  x: number, y: number, s: string,
  fill = dm803c.panel, stroke = dm803c.teal, color = dm803c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm803Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm803Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm803Path = (d: string, color: string, w = 2.6, dash = ''): string =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm803Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm803c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm803Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm803Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* the K-map machinery — every coordinate computed in code             */
/* ------------------------------------------------------------------ */
/** the Gray cycle shared by both axes of the sixteen-cell map */
const dm803Gray = ['00', '01', '11', '10']

/** minterm index on the 8-cell map — rows x = 0, 1; columns yz in Gray order */
const dm803M3 = (x: number, c: number): number =>
  4 * x + 2 * (+dm803Gray[c][0]) + (+dm803Gray[c][1])

/** minterm index on the 16-cell map — rows wx, columns yz, both Gray */
const dm803M4 = (r: number, c: number): number =>
  8 * (+dm803Gray[r][0]) + 4 * (+dm803Gray[r][1]) + 2 * (+dm803Gray[c][0]) + (+dm803Gray[c][1])

/**
 * the map furniture: frame, ON-cell fills, grid lines, cell labels with
 * optional second lines, Gray axis labels and axis titles
 */
const dm803KGrid = (
  ox: number, oy: number, cw: number, ch: number,
  rowLabs: string[], colLabs: string[], rowAxis: string, colAxis: string,
  label: (r: number, c: number) => string,
  on?: (r: number, c: number) => boolean,
  sub?: (r: number, c: number) => string,
  mark?: (r: number, c: number) => boolean,
): string => {
  const p: string[] = []
  const R = rowLabs.length, C = colLabs.length
  const gw = C * cw, gh = R * ch
  p.push(dm803Rect(ox, oy, gw, gh, 0, dm803c.white, 1, dm803c.ink, 2.2))
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    if (mark && mark(r, c))
      p.push(dm803Rect(ox + c * cw + 3, oy + r * ch + 3, cw - 6, ch - 6, 4, dm803c.faint, 0.5, dm803c.tealInk, 1.4))
    if (on && on(r, c))
      p.push(dm803Rect(ox + c * cw + 3, oy + r * ch + 3, cw - 6, ch - 6, 4, dm803c.panel2, 0.95, dm803c.orange, 2))
  }
  for (let r = 1; r < R; r++) p.push(dm803Line(ox, oy + r * ch, ox + gw, oy + r * ch, dm803c.ink, 1.1))
  for (let c = 1; c < C; c++) p.push(dm803Line(ox + c * cw, oy, ox + c * cw, oy + gh, dm803c.ink, 1.1))
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const cy = oy + r * ch + ch / 2
    if (sub) {
      p.push(dm803Txt(ox + c * cw + cw / 2, cy - 2, label(r, c), 11.5, dm803c.ink, 'middle', '700'))
      p.push(dm803Txt(ox + c * cw + cw / 2, cy + 14, sub(r, c), 8, dm803c.mid, 'middle', '600'))
    } else {
      p.push(dm803Txt(ox + c * cw + cw / 2, cy + 4, label(r, c), 11.5, dm803c.ink, 'middle', '700'))
    }
  }
  for (let c = 0; c < C; c++)
    p.push(dm803Txt(ox + c * cw + cw / 2, oy - 12, colLabs[c], 11, dm803c.tealInk, 'middle', '700'))
  for (let r = 0; r < R; r++)
    p.push(dm803Txt(ox - 13, oy + r * ch + ch / 2 + 4, rowLabs[r], 11, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(ox + gw / 2, oy - 27, colAxis, 10, dm803c.amber, 'middle', '700'))
  p.push(dm803Txt(ox - 44, oy - 27, rowAxis, 10, dm803c.amber, 'middle', '700'))
  return p.join('')
}

/** a ring around the rectangle of cells rows r0..r1 by cols c0..c1 (inclusive) */
const dm803Ring = (
  ox: number, oy: number, cw: number, ch: number,
  r0: number, r1: number, c0: number, c1: number,
  color: string, sw = 3.2, inset = 5.5,
): string =>
  dm803Rect(ox + c0 * cw + inset, oy + r0 * ch + inset,
    (c1 - c0 + 1) * cw - 2 * inset, (r1 - r0 + 1) * ch - 2 * inset, 9, 'none', 0, color, sw)

/** a split ring for a group wrapping the ROW seam (rows 0..r1 and r0..end) */
const dm803RowWrapRing = (
  ox: number, oy: number, cw: number, ch: number, nrows: number,
  r0: number, r1: number, c0: number, c1: number,
  color: string, sw = 3.2, inset = 5.5, poke = 8,
): string => {
  const x = ox + c0 * cw + inset
  const w = (c1 - c0 + 1) * cw - 2 * inset
  const topH = (r1 + 1) * ch - inset + poke
  const botY = oy + r0 * ch + inset
  const botH = (nrows - r0) * ch - inset + poke
  return dm803Rect(x, oy - poke, w, topH, 9, 'none', 0, color, sw) +
    dm803Rect(x, botY, w, botH, 9, 'none', 0, color, sw)
}

/** an L-bracket wrapping the outside of a map corner — the corner-group notation */
const dm803Corner = (cx: number, cy: number, sx: number, sy: number, color: string): string => {
  const o = 7, l = 20
  const p1x = cx - sx * o, p1y = cy + sy * (o + l)
  const p2x = cx - sx * o, p2y = cy - sy * o
  const p3x = cx + sx * (o + l), p3y = cy - sy * o
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} L ${p2x.toFixed(1)} ${p2y.toFixed(1)} L ${p3x.toFixed(1)} ${p3y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="3.4" stroke-linecap="round"/>`
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the consensus theorem panel: the three-term and   */
/* two-term columns compared over the 8-row engine audit, with the    */
/* absorption algebra at the right                                    */
/* ------------------------------------------------------------------ */
const dm803F1 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(dm803Txt(380, 18, 'THE CONSENSUS THEOREM — xy + x′z + yz = xy + x′z, ON ALL EIGHT INPUTS', 12.5, dm803c.ink, 'middle', '700'))
  // left panel — the engine audit
  p.push(dm803Rect(24, 34, 396, 344, 10, dm803c.panel, 0.4, dm803c.sep, 1.6))
  p.push(dm803Txt(222, 56, 'THE ENGINE AUDIT — EIGHT ROWS, TWO SUMS', 10.5, dm803c.tealInk, 'middle', '700'))
  const centers = [56, 82, 108, 146, 186, 226, 292, 366]
  const heads = ['x', 'y', 'z', 'xy', 'x′z', 'yz']
  heads.forEach((h, i) => p.push(dm803Txt(centers[i], 72, h, 10.5, dm803c.ink, 'middle', '700')))
  p.push(dm803Txt(292, 66, 'xy + x′z + yz', 8, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(292, 78, 'three terms', 7.5, dm803c.mid, 'middle', '600'))
  p.push(dm803Txt(366, 66, 'xy + x′z', 8, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(366, 78, 'two terms', 7.5, dm803c.mid, 'middle', '600'))
  p.push(dm803Line(40, 84, 390, 84, dm803c.sep, 1.4))
  p.push(dm803Line(122, 62, 122, 330, dm803c.sep, 1.2, '4 4'))
  p.push(dm803Line(246, 62, 246, 330, dm803c.sep, 1.2, '4 4'))
  for (let i = 0; i < 8; i++) {
    const x = i >> 2, y = (i >> 1) & 1, z = i & 1
    const xy = x & y, xpz = (1 - x) & z, yz = y & z
    const L = xy | xpz | yz, R = xy | xpz
    const rowY = 92 + i * 30
    if (yz === 1) p.push(dm803Rect(40, rowY - 11, 350, 26, 4, dm803c.panel2, 0.85, dm803c.sep, 1))
    const vals = [x, y, z, xy, xpz, yz, L, R]
    vals.forEach((v, k) => {
      const hot = k === 5 && v === 1
      p.push(dm803Txt(centers[k], rowY + 5, String(v), 10.5,
        k >= 6 ? dm803c.ink : hot ? dm803c.orange : dm803c.ink,
        'middle', k >= 6 ? '700' : '600'))
    })
  }
  p.push(dm803Txt(222, 348, 'row by row the two sums agree — the yz column never turns a 0 into a 1', 9, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(222, 364, 'the tinted rows (011 and 111) are where yz = 1 — and the two-term sum already reads 1', 8.5, dm803c.mid, 'middle', '600'))
  // right panel — the algebra
  p.push(dm803Rect(438, 34, 298, 344, 10, dm803c.white, 0.9, dm803c.sep, 1.6))
  p.push(dm803Txt(587, 56, 'THE ALGEBRA — TWO ABSORPTIONS', 10.5, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(587, 78, 'yz is the CONSENSUS of xy and x′z:', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(587, 92, 'drop the opposed pair x, x′ — keep y · z', 8.5, dm803c.mid, 'middle', '600'))
  const boxes: Array<[string, string]> = [
    ['yz = yz(x + x′) = xyz + x′yz', 'the split by complement'],
    ['xy + xyz = xy(1 + z) = xy', 'xyz is absorbed into xy'],
    ['x′z + x′yz = x′z(1 + y) = x′z', 'x′yz is absorbed into x′z'],
  ]
  boxes.forEach(([s, note], i) => {
    const by = 106 + i * 32
    p.push(dm803Rect(454, by - 13, 266, 26, 6, i === 0 ? dm803c.panel : dm803c.white, i === 0 ? 0.6 : 1, dm803c.green, 1.4))
    p.push(dm803Txt(587, by + 4, s, 10, dm803c.ink, 'middle', '700'))
    p.push(dm803Txt(587, by + 22, note, 7.5, dm803c.mid, 'middle', '600'))
  })
  p.push(dm803Txt(587, 218, 'hence yz fires only where the two-term sum', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(587, 232, 'already fires — adding it changes nothing', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(587, 254, 'THE TWO CASES (the proof by exhaustion):', 9, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(587, 268, 'x = 1: both sides equal y · 1 = y', 9.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(587, 282, 'x = 0: both sides equal 0 · 1 + z = z', 9.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(587, 304, 'THE COST: 3 terms · 6 literals to 2 terms · 4 literals', 9, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(587, 326, 'THE DUAL (8.1\u2019s duality principle):', 9, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(587, 340, '(x + y)(x′ + z)(y + z) = (x + y)(x′ + z)', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Badge(587, 366, 'ENGINE-VERIFIED ON ALL EIGHT TRIPLES', dm803c.panel, dm803c.green, dm803c.green, 8.5))
  // census strip
  p.push(dm803Rect(24, 394, 712, 60, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 412, 'the consensus theorem: the third term yz is the consensus of the two that remain — the product of their unopposed literals — and the sum never needs it', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 428, 'the engine audited all eight rows before this prose existed: the three-term and two-term columns agree everywhere — delete yz and the function never moves', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 444, 'the same theorem in any variable names: AB + A′C + BC = AB + A′C — the costume the GATE CS register wears at levels four and five', 9.5, dm803c.tealInk, 'middle'))
  return dm803Svg(760, 466, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the 8-cell K-map grid: the Gray axes drawn, the    */
/* furniture every later figure re-reads                               */
/* ------------------------------------------------------------------ */
const dm803F2 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(dm803Txt(380, 18, 'THE EIGHT-CELL MAP — THE TRUTH TABLE REARRANGED ON GRAY-CODE AXES', 12.5, dm803c.ink, 'middle', '700'))
  // left panel — the furniture
  p.push(dm803Rect(24, 44, 506, 240, 10, dm803c.panel, 0.4, dm803c.sep, 1.6))
  p.push(dm803Txt(277, 58, 'THE FURNITURE — TWO ROWS, FOUR GRAY COLUMNS', 10, dm803c.tealInk, 'middle', '700'))
  const ox = 150, oy = 98, cw = 92, ch = 66
  p.push(dm803Halo(334, 70, 'the Gray cycle 00, 01, 11, 10 — every neighbouring pair (and the seam) differs in exactly one bit', 8.5, dm803c.orange, 'middle', '700'))
  p.push(dm803KGrid(ox, oy, cw, ch, ['0', '1'], dm803Gray, 'x', 'yz',
    (r, c) => 'm' + dm803M3(r, c), undefined,
    (r, c) => {
      const m = dm803M3(r, c)
      return String(m >> 2) + String((m >> 1) & 1) + String(m & 1)
    }))
  p.push(dm803Arrow(112, 131, 112, 163, dm803c.teal, 2, '', true))
  p.push(dm803Txt(103, 150, '1 bit', 8, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(277, 250, 'every cell is one minterm — the map is the truth table, folded', 9.5, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(277, 268, 'row x = 0: m0 m1 m3 m2 · row x = 1: m4 m5 m7 m6', 9, dm803c.mid, 'middle', '600'))
  // right panel — why Gray
  p.push(dm803Rect(546, 44, 190, 240, 10, dm803c.white, 0.9, dm803c.sep, 1.6))
  p.push(dm803Txt(641, 62, 'WHY GRAY CODE', 10, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(641, 80, 'edge-neighbouring cells differ', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(641, 93, 'in exactly ONE bit — so they', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(641, 106, 'share every literal but one:', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(641, 124, 'x′y′z + x′yz =', 10.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(641, 139, 'x′z(y′ + y) = x′z', 10.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(641, 157, 'one literal drops — the merge', 8.5, dm803c.mid, 'middle', '600'))
  p.push(dm803Line(558, 172, 724, 172, dm803c.sep, 1.3))
  p.push(dm803Txt(641, 190, 'THE CENSUS', 10, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(641, 208, '2 variables: 4 cells', 9, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(641, 222, '3 variables: 8 cells', 9, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(641, 236, '4 variables: 16 cells', 9, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(641, 258, 'groups: 1, 2, 4, 8, 16', 9, dm803c.orange, 'middle', '700'))
  p.push(dm803Txt(641, 272, 'the powers of two only', 8.5, dm803c.mid, 'middle', '600'))
  // census strip
  p.push(dm803Rect(24, 300, 712, 50, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 318, 'the map is the truth table folded: each cell is one minterm, and the fold is chosen so that every pair of edge-neighbouring cells differs in exactly one bit', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 334, 'the Gray axes 00, 01, 11, 10 replace the counting order — in the counting order, 01 and 10 would be neighbours differing in two bits, and the eye would lose the merge', 9.5, dm803c.tealInk, 'middle'))
  return dm803Svg(760, 362, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the quad m(1, 3, 5, 7) grouped on the map: four    */
/* cells, one group, one literal — the 12-to-1 collapse                */
/* ------------------------------------------------------------------ */
const dm803F3 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(dm803Txt(380, 18, 'THE PINNED QUAD m(1, 3, 5, 7) — FOUR CELLS, ONE GROUP, ONE LITERAL', 12.5, dm803c.ink, 'middle', '700'))
  // left panel — the map with the quad ringed
  p.push(dm803Rect(24, 40, 506, 262, 10, dm803c.panel, 0.4, dm803c.sep, 1.6))
  p.push(dm803Txt(277, 56, 'THE MAP — THE MIDDLE TWO COLUMNS, BOTH ROWS', 10, dm803c.tealInk, 'middle', '700'))
  const ox = 140, oy = 100, cw = 92, ch = 68
  const quad = [1, 3, 5, 7]
  p.push(dm803KGrid(ox, oy, cw, ch, ['0', '1'], dm803Gray, 'x', 'yz',
    (r, c) => 'm' + dm803M3(r, c),
    (r, c) => quad.includes(dm803M3(r, c)),
    (r, c) => {
      const m = dm803M3(r, c)
      return String(m >> 2) + String((m >> 1) & 1) + String(m & 1)
    }))
  p.push(dm803Ring(ox, oy, cw, ch, 0, 1, 1, 2, dm803c.orange, 3.6))
  p.push(dm803Halo(ox + 2 * cw, oy - 2, 'THE ONE GROUP OF FOUR', 9.5, dm803c.orange, 'middle', '700'))
  p.push(dm803Txt(277, 258, 'the group spans both rows (x varies) and the middle two columns (y varies) — z is fixed at 1', 9.5, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(277, 276, 'm1 (001), m3 (011), m5 (101), m7 (111) — every minterm is odd, z = 1 in each', 9, dm803c.mid, 'middle', '600'))
  // right panel — the reading
  p.push(dm803Rect(546, 40, 190, 262, 10, dm803c.white, 0.9, dm803c.sep, 1.6))
  p.push(dm803Txt(641, 58, 'THE READING', 10, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(641, 76, 'BEFORE — the canonical form:', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(641, 92, 'x′y′z + x′yz', 10.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(641, 107, '+ xy′z + xyz', 10.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(641, 124, '4 minterms · 12 literals', 9, dm803c.mid, 'middle', '600'))
  p.push(dm803Line(558, 136, 724, 136, dm803c.sep, 1.3))
  p.push(dm803Txt(641, 152, 'AFTER — the group read:', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(641, 174, 'z', 17, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(641, 194, '1 term · 1 literal', 9, dm803c.mid, 'middle', '600'))
  p.push(dm803Badge(641, 222, 'THE COLLAPSE: 12 TO 1', dm803c.panel2, dm803c.orange, dm803c.orange, 9))
  p.push(dm803Txt(641, 250, 'engine: m(1, 3, 5, 7) = z', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(641, 264, 'on all eight triples', 8.5, dm803c.mid, 'middle', '600'))
  p.push(dm803Badge(641, 288, 'ONE GROUP, ONE LITERAL', dm803c.panel, dm803c.green, dm803c.green, 8.5))
  // census strip
  p.push(dm803Rect(24, 318, 712, 62, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 336, 'the reading rule, first pass: one group is one product term — inside this group x varies and y varies, so both drop; z is fixed at 1, so it stays', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 352, 'the same collapse the algebra performs term by term: x′y′z + x′yz = x′z, then xy′z + xyz = xz, then x′z + xz = z — the map sees all three merges at once', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 368, 'the engine pinned it first: the quad function equals z on every input triple — four minterms, twelve literals, one literal', 9.5, dm803c.tealInk, 'middle'))
  return dm803Svg(760, 392, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the majority function on the map: three pairs,      */
/* three terms, the six-literal certificate                            */
/* ------------------------------------------------------------------ */
const dm803F4 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(dm803Txt(380, 18, 'THE MAJORITY FUNCTION m(3, 5, 6, 7) — THREE PAIRS, THREE TERMS, SIX LITERALS', 12.5, dm803c.ink, 'middle', '700'))
  // left panel — the map with three rings
  p.push(dm803Rect(24, 40, 506, 290, 10, dm803c.panel, 0.4, dm803c.sep, 1.6))
  p.push(dm803Txt(277, 56, 'THE MAP — THREE OVERLAPPING PAIRS, m7 IN ALL THREE', 10, dm803c.tealInk, 'middle', '700'))
  const ox = 140, oy = 104, cw = 92, ch = 70
  const maj = [3, 5, 6, 7]
  p.push(dm803KGrid(ox, oy, cw, ch, ['0', '1'], dm803Gray, 'x', 'yz',
    (r, c) => 'm' + dm803M3(r, c),
    (r, c) => maj.includes(dm803M3(r, c))))
  p.push(dm803Ring(ox, oy, cw, ch, 0, 1, 2, 2, dm803c.green, 3.4))
  p.push(dm803Ring(ox, oy, cw, ch, 1, 1, 1, 2, dm803c.teal, 3.4, 12))
  p.push(dm803Ring(ox, oy, cw, ch, 1, 1, 2, 3, dm803c.orange, 3.4, 19))
  p.push(dm803Halo(ox + 2 * cw + cw / 2, oy + ch + ch / 2, 'm7 wears all three rings', 8.5, dm803c.red, 'middle', '700'))
  const pairRows: Array<[string, string]> = [
    ['yz — m3 + m7: x drops', 'green'],
    ['xz — m5 + m7: y drops', 'teal'],
    ['xy — m6 + m7: z drops', 'orange'],
  ]
  pairRows.forEach(([s, col], i) => {
    const cx = 120 + i * 158
    p.push(dm803Rect(cx - 62, 262, 124, 24, 6, dm803c.white, 1, col === 'green' ? dm803c.green : col === 'teal' ? dm803c.teal : dm803c.orange, 2))
    p.push(dm803Txt(cx, 278, s, 8.5, dm803c.ink, 'middle', '700'))
  })
  p.push(dm803Txt(277, 306, 'no group of four exists: the four ON cells hold no 2 by 2 block — the best legal groups are the three pairs', 9, dm803c.mid, 'middle', '600'))
  // right panel — the certificate
  p.push(dm803Rect(546, 40, 190, 290, 10, dm803c.white, 0.9, dm803c.sep, 1.6))
  p.push(dm803Txt(641, 58, 'THE CERTIFICATE', 10, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(641, 78, 'minimal DNF:', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(641, 96, 'xy + xz + yz', 12, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(641, 114, '3 terms · 6 literals', 9, dm803c.mid, 'middle', '600'))
  p.push(dm803Line(558, 128, 724, 128, dm803c.sep, 1.3))
  p.push(dm803Txt(641, 146, 'ENGINE AUDIT (exhaustive):', 9, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(641, 162, 'implicants: 7 — the three', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(641, 175, '2-literal primes plus', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(641, 188, 'the four minterms', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(641, 210, 'minimum-literal DNF: 6', 9.5, dm803c.orange, 'middle', '700'))
  p.push(dm803Txt(641, 227, 'minimum term count: 3', 9.5, dm803c.orange, 'middle', '700'))
  p.push(dm803Txt(641, 244, 'no two-term DNF exists', 8.5, dm803c.red, 'middle', '700'))
  p.push(dm803Line(558, 256, 724, 256, dm803c.sep, 1.3))
  p.push(dm803Txt(641, 272, 'semantics: true exactly', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(641, 285, 'when at least two of', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(641, 298, 'x, y, z are 1', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Badge(641, 318, 'THE VOTE OF THREE', dm803c.panel, dm803c.green, dm803c.green, 8.5))
  // census strip
  p.push(dm803Rect(24, 346, 712, 62, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 364, 'why not one big group: the four ON cells form no rectangle — m3 sits alone in the top row — so the best legal groups are the three pairs, and the three pairs overlap at m7', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 380, 'the overlap is legal and necessary: dropping any pair uncovers a cell — m3, m5 and m6 are each covered exactly once, m7 three times — so all three terms must stay', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 396, 'the engine certified the census before the prose: seven implicants, the minimum-literal DNF at exactly six, the minimum term count at three — the map\u2019s visual answer is the true minimum', 9.5, dm803c.tealInk, 'middle'))
  return dm803Svg(760, 420, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the 16-cell map with the Gray axes 00, 01, 11, 10  */
/* on both sides, the four corners marked as one group                */
/* ------------------------------------------------------------------ */
const dm803F5 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(dm803Txt(380, 18, 'THE SIXTEEN-CELL MAP — GRAY AXES 00, 01, 11, 10 ON BOTH SIDES', 12.5, dm803c.ink, 'middle', '700'))
  // left panel — the 4 by 4 furniture
  p.push(dm803Rect(24, 40, 470, 336, 10, dm803c.panel, 0.4, dm803c.sep, 1.6))
  p.push(dm803Txt(259, 56, 'THE FURNITURE — SIXTEEN CELLS, TWO GRAY AXES', 10, dm803c.tealInk, 'middle', '700'))
  const ox = 96, oy = 118, cw = 84, ch = 52
  const corners = (r: number, c: number): boolean =>
    (r === 0 || r === 3) && (c === 0 || c === 3)
  p.push(dm803KGrid(ox, oy, cw, ch, dm803Gray, dm803Gray, 'wx', 'yz',
    (r, c) => 'm' + dm803M4(r, c), undefined, undefined, corners))
  p.push(dm803Txt(259, 356, 'rows 00, 01, 11, 10 — every step (and the seam 10 back to 00) flips exactly one bit', 9, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(259, 372, 'the four tinted corners are ONE group — the wrap both directions owns them', 9, dm803c.mid, 'middle', '600'))
  // right panel — the census
  p.push(dm803Rect(510, 40, 226, 336, 10, dm803c.white, 0.9, dm803c.sep, 1.6))
  p.push(dm803Txt(623, 60, 'THE CENSUS', 10, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(623, 80, '2 variables: 4 cells', 9.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 96, '3 variables: 8 cells', 9.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 112, '4 variables: 16 cells', 9.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 136, 'groups: 1, 2, 4, 8, 16', 10, dm803c.orange, 'middle', '700'))
  p.push(dm803Txt(623, 151, 'the powers of two only', 8.5, dm803c.mid, 'middle', '600'))
  p.push(dm803Line(522, 164, 724, 164, dm803c.sep, 1.3))
  p.push(dm803Txt(623, 182, 'THE CORNERS', 10, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(623, 200, 'm0, m2, m8, m10 — the four', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 213, 'corners form ONE group:', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 226, 'wrap left-right AND', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 239, 'top-bottom: w free, y free,', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 252, 'x = 0, z = 0', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 272, 'the corner quad reads x′z′', 9.5, dm803c.orange, 'middle', '700'))
  p.push(dm803Badge(623, 316, 'THE MAP IS A TORUS', dm803c.panel, dm803c.green, dm803c.green, 9))
  // census strip
  p.push(dm803Rect(24, 392, 712, 62, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 410, 'both axes wear the Gray cycle 00, 01, 11, 10: from 01 to 11 one bit flips, from 11 to 10 one bit flips, and the seam from 10 back to 00 also flips exactly one bit', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 426, 'the left edge meets the right and the top meets the bottom — the sixteen-cell map lives on a torus, and its four corners are one neighbourhood', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 442, 'the corner quad m(0, 2, 8, 10) reads x′z′ — two literals from four minterms, twelve literals in the canonical form', 9.5, dm803c.tealInk, 'middle'))
  return dm803Svg(760, 466, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the wrap-around panel: the left-right pairing      */
/* drawn on the map and on the cylinder                                */
/* ------------------------------------------------------------------ */
const dm803F6 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(dm803Txt(380, 18, 'THE WRAP-AROUND — LEFT COLUMN PAIRS WITH RIGHT: THE MAP IS A CYLINDER', 12.5, dm803c.ink, 'middle', '700'))
  // left panel — the seam pairs as loop pairs
  p.push(dm803Rect(24, 44, 496, 300, 10, dm803c.panel, 0.4, dm803c.sep, 1.6))
  p.push(dm803Txt(272, 62, 'THE SEAM PAIRS — ONE GROUP, TWO LOOPS EACH', 10, dm803c.tealInk, 'middle', '700'))
  const ox = 150, oy = 124, cw = 84, ch = 62
  p.push(dm803KGrid(ox, oy, cw, ch, ['0', '1'], dm803Gray, 'x', 'yz',
    (r, c) => 'm' + dm803M3(r, c))
  )
  // the green pair m0 + m2 (row 0), loops bulging out of the map edges
  const loopY = (r: number): number => oy + r * ch + ch / 2
  for (const r of [0, 1]) {
    const col = r === 0 ? dm803c.green : dm803c.orange
    p.push(dm803Path(`M ${ox} ${loopY(r) - 15} Q ${ox - 20} ${loopY(r)} ${ox} ${loopY(r) + 15}`, col, 3))
    p.push(dm803Path(`M ${ox + 4 * cw} ${loopY(r) - 15} Q ${ox + 4 * cw + 20} ${loopY(r)} ${ox + 4 * cw} ${loopY(r) + 15}`, col, 3))
  }
  p.push(dm803Txt(272, 268, 'green loops: m0 + m2 — the seam pair: y flips, x = 0, z = 0, the term x′z′', 9, dm803c.green, 'middle', '700'))
  p.push(dm803Txt(272, 284, 'orange loops: m4 + m6 — the seam pair: y flips, x = 1, z = 0, the term xz′', 9, dm803c.orange, 'middle', '700'))
  p.push(dm803Txt(272, 302, 'each loop pair is ONE group of two — the left column touches the right', 9, dm803c.mid, 'middle', '600'))
  // right panel — the cylinder
  p.push(dm803Rect(540, 44, 196, 300, 10, dm803c.white, 0.9, dm803c.sep, 1.6))
  p.push(dm803Txt(638, 62, 'THE CYLINDER READING', 10, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Line(560, 130, 560, 240, dm803c.ink, 1.6))
  p.push(dm803Line(716, 130, 716, 240, dm803c.ink, 1.6))
  p.push(`<ellipse cx="638" cy="240" rx="78" ry="18" fill="${dm803c.panel}" fill-opacity="0.7" stroke="${dm803c.ink}" stroke-width="1.6"/>`)
  p.push(`<ellipse cx="638" cy="130" rx="78" ry="18" fill="${dm803c.white}" stroke="${dm803c.ink}" stroke-width="1.6"/>`)
  p.push(dm803Line(560, 130, 560, 240, dm803c.red, 2, '5 4'))
  p.push(dm803Line(716, 130, 716, 240, dm803c.red, 2, '5 4'))
  p.push(dm803Txt(584, 258, '00', 9.5, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(618, 265, '01', 9.5, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(658, 265, '11', 9.5, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(692, 258, '10', 9.5, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Halo(638, 148, 'the seam', 9.5, dm803c.red, 'middle', '700'))
  p.push(dm803Txt(638, 292, 'the left edge and the right edge are the SAME', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(638, 305, 'line — column 10 meets column 00 there, and', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(638, 318, 'they differ in y alone: a legal pair through the seam', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(638, 332, '— the cylinder the flat drawing cannot show', 8.5, dm803c.ink, 'middle', '600'))
  // census strip
  p.push(dm803Rect(24, 360, 712, 58, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 378, 'the wrap-around register: m0 + m2 = x′z′ and m4 + m6 = xz′ — pairs through the seam, legal because Gray order makes the outer columns differ in exactly one bit', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 394, 'the mirror quad: together the four cells m(0, 2, 4, 6) read z′ — the left and right columns, both rows, the same twelve-to-one collapse the pinned quad performs', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 410, 'on the sixteen-cell map the top edge meets the bottom too — rows wrap as columns do, the torus reading the corner quad of Figure F5 owns', 9.5, dm803c.tealInk, 'middle'))
  return dm803Svg(760, 430, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the powerset-of-{a, b} algebra drawn as a lattice:  */
/* union as OR, intersection as AND, complement as NOT                */
/* ------------------------------------------------------------------ */
const dm803F7 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(dm803Txt(380, 18, 'THE FOUR-ELEMENT ALGEBRA — THE POWERSET OF {a, b}', 12.5, dm803c.ink, 'middle', '700'))
  // left panel — the lattice
  p.push(dm803Rect(24, 40, 486, 300, 10, dm803c.panel, 0.4, dm803c.sep, 1.6))
  p.push(dm803Txt(252, 58, 'THE LATTICE — JOIN UP, MEET DOWN, FLIP SIDEWAYS', 10, dm803c.tealInk, 'middle', '700'))
  const top: [number, number] = [210, 108]
  const a: [number, number] = [150, 200]
  const b: [number, number] = [270, 200]
  const bot: [number, number] = [210, 292]
  const edge = (u: [number, number], v: [number, number], color: string): string =>
    dm803Line(u[0], u[1], v[0], v[1], color, 2.2)
  p.push(edge(a, top, dm803c.green))
  p.push(edge(b, top, dm803c.green))
  p.push(edge(bot, a, dm803c.green))
  p.push(edge(bot, b, dm803c.green))
  const chip = (c: [number, number], s: string, color: string): string =>
    dm803Rect(c[0] - 30, c[1] - 14, 60, 28, 8, dm803c.white, 1, color, 2.2) +
    dm803Txt(c[0], c[1] + 4.5, s, 12, dm803c.ink, 'middle', '700')
  p.push(chip(top, '{a, b}', dm803c.amber))
  p.push(chip(a, '{a}', dm803c.green))
  p.push(chip(b, '{b}', dm803c.green))
  p.push(chip(bot, '∅', dm803c.teal))
  p.push(dm803Arrow(186, 188, 222, 126, dm803c.orange, 2))
  p.push(dm803Arrow(282, 188, 246, 126, dm803c.orange, 2))
  p.push(dm803Halo(210, 158, 'JOIN — OR: {a} ∪ {b} = {a, b}', 8.5, dm803c.orange, 'middle', '700'))
  p.push(dm803Arrow(194, 278, 166, 216, dm803c.teal, 2))
  p.push(dm803Arrow(226, 278, 254, 216, dm803c.teal, 2))
  p.push(dm803Halo(210, 248, 'MEET — AND: {a} ∩ {b} = ∅', 8.5, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Arrow(184, 200, 236, 200, dm803c.red, 2.2, '4 3', true))
  p.push(dm803Halo(210, 188, 'NOT: {a}′ = {b}', 8.5, dm803c.red, 'middle', '700'))
  const notes: Array<[number, string]> = [
    [96, 'THE TOP PLAYS 1'],
    [112, 'X ∪ X′ = {a, b}'],
    [134, 'THE BOTTOM PLAYS 0'],
    [150, 'X ∩ X′ = ∅'],
    [176, 'ABSORPTION HOLDS:'],
    [192, '{a} ∪ ({a} ∩ {b}) = {a}'],
    [214, 'DE MORGAN HOLDS:'],
    [230, '({a} ∪ {b})′ = ∅ = {a}′ ∩ {b}′'],
    [252, 'BOTH DISTRIBUTIVES'],
    [268, 'HOLD — 8.1\u2019S WHOLE'],
    [284, 'LAW CENSUS, ON SETS'],
  ]
  notes.forEach(([y, s]) => p.push(dm803Txt(336, y, s, s.includes('HOLDS') || s.includes('PLAYS') || s.includes('CENSUS') || s.includes('DISTRIBUT') ? 8.5 : 9.5,
    s.includes('PLAYS') || s.includes('HOLDS') || s.includes('DISTRIBUT') || s.includes('CENSUS') ? dm803c.tealInk : dm803c.ink, 'start', '700')))
  // right panel — the correspondence
  p.push(dm803Rect(530, 40, 206, 300, 10, dm803c.white, 0.9, dm803c.sep, 1.6))
  p.push(dm803Txt(633, 58, 'THE CORRESPONDENCE', 10, dm803c.tealInk, 'middle', '700'))
  const corr: Array<[string, string]> = [
    ['OR +', 'union ∪'],
    ['AND ·', 'intersection ∩'],
    ['NOT ′', 'complement'],
    ['0', '∅'],
    ['1', '{a, b}'],
  ]
  corr.forEach(([l, r], i) => {
    const y = 82 + i * 24
    p.push(dm803Rect(542, y - 12, 182, 22, 5, i % 2 === 0 ? dm803c.panel : dm803c.white, i % 2 === 0 ? 0.6 : 1, dm803c.sep, 1.1))
    p.push(dm803Txt(596, y + 4, l, 10, dm803c.ink, 'middle', '700'))
    p.push(dm803Txt(678, y + 4, r, 9, dm803c.mid, 'middle', '600'))
  })
  p.push(dm803Txt(633, 214, 'THE CENSUS', 10, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(633, 232, '|P({a, b})| = 4 = 2²', 10, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(633, 250, 'the law: 2, 4, 8, 16', 9, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(633, 264, '— the powerset sizes', 8.5, dm803c.mid, 'middle', '600'))
  p.push(dm803Line(542, 276, 724, 276, dm803c.sep, 1.3))
  p.push(dm803Txt(633, 292, 'STONE (1936), NAMED:', 9, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(633, 306, 'every finite Boolean', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(633, 319, 'algebra is a powerset algebra', 8.5, dm803c.ink, 'middle', '600'))
  // census strip
  p.push(dm803Rect(24, 356, 712, 62, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 374, 'the four elements ∅, {a}, {b}, {a, b} under ∪, ∩, ′ satisfy every law 8.1 audited on bits — identity, both distributives, both absorptions, De Morgan both directions', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 390, 'the two-element algebra of the whole chapter is the n = 1 case: ∅ and {a} — THE building block, the atom every other finite algebra is built from', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 406, 'Stone\u2019s representation theorem: every finite Boolean algebra is (isomorphic to) a powerset algebra — the census 2, 4, 8, 16 is forced, and no other sizes occur', 9.5, dm803c.tealInk, 'middle'))
  return dm803Svg(760, 430, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the implicant census table-figure: the majority's  */
/* seven implicants, the primes marked                                 */
/* ------------------------------------------------------------------ */
const dm803F8 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(dm803Txt(380, 18, 'THE SEVEN IMPLICANTS OF THE MAJORITY — THREE PRIMES, FOUR MINTERMS', 12.5, dm803c.ink, 'middle', '700'))
  // top-left — the map with the three prime rings
  p.push(dm803Rect(24, 40, 400, 220, 10, dm803c.panel, 0.4, dm803c.sep, 1.6))
  p.push(dm803Txt(224, 56, 'THE MAP — THE THREE PRIME PAIRS', 10, dm803c.tealInk, 'middle', '700'))
  const ox = 60, oy = 88, cw = 84, ch = 58
  const maj = [3, 5, 6, 7]
  p.push(dm803KGrid(ox, oy, cw, ch, ['0', '1'], dm803Gray, 'x', 'yz',
    (r, c) => 'm' + dm803M3(r, c),
    (r, c) => maj.includes(dm803M3(r, c))))
  p.push(dm803Ring(ox, oy, cw, ch, 0, 1, 2, 2, dm803c.green, 3))
  p.push(dm803Ring(ox, oy, cw, ch, 1, 1, 1, 2, dm803c.teal, 3, 11))
  p.push(dm803Ring(ox, oy, cw, ch, 1, 1, 2, 3, dm803c.orange, 3, 17))
  p.push(dm803Txt(224, 222, 'yz — m3 + m7 · xz — m5 + m7 · xy — m6 + m7', 9, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(224, 238, 'every minterm sits inside a prime — none stands alone', 8.5, dm803c.mid, 'middle', '600'))
  // top-right — the census table
  p.push(dm803Rect(436, 40, 300, 220, 10, dm803c.white, 0.9, dm803c.sep, 1.6))
  p.push(dm803Txt(586, 58, 'THE CENSUS — SEVEN IMPLICANTS', 10, dm803c.tealInk, 'middle', '700'))
  const headX = [470, 540, 590, 672]
  p.push(dm803Txt(headX[0], 76, 'implicant', 8.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(headX[1], 76, 'lit', 8.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(headX[2], 76, 'covers', 8.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(headX[3], 76, 'prime?', 8.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Line(448, 84, 724, 84, dm803c.sep, 1.3))
  const rows: Array<[string, string, string, string, string]> = [
    ['xy', '2', 'm6, m7', 'PRIME — used', dm803c.orange],
    ['xz', '2', 'm5, m7', 'PRIME — used', dm803c.orange],
    ['yz', '2', 'm3, m7', 'PRIME — used', dm803c.orange],
    ['x′yz', '3', 'm3', 'inside yz', dm803c.ink],
    ['xy′z', '3', 'm5', 'inside xz', dm803c.ink],
    ['xyz′', '3', 'm6', 'inside xy', dm803c.ink],
    ['xyz', '3', 'm7', 'inside all three', dm803c.ink],
  ]
  rows.forEach(([imp, lit, cov, verdict, col], i) => {
    const y = 98 + i * 22
    p.push(dm803Rect(448, y - 11, 276, 21, 4, i < 3 ? dm803c.panel : dm803c.white, i < 3 ? 0.7 : 1, dm803c.sep, 1))
    p.push(dm803Txt(headX[0], y + 4, imp, 9.5, dm803c.ink, 'middle', '700'))
    p.push(dm803Txt(headX[1], y + 4, lit, 9, dm803c.mid, 'middle', '600'))
    p.push(dm803Txt(headX[2], y + 4, cov, 9, dm803c.ink, 'middle', '600'))
    p.push(dm803Txt(headX[3], y + 4, verdict, 8.5, col, 'middle', '700'))
  })
  // census strip
  p.push(dm803Rect(24, 276, 712, 76, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 294, 'the census the engine ran: every product term over x, y, z — each variable absent, positive or negated, 27 candidates — screened, and exactly 7 imply the function', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 310, 'the three primes cover m6 + m7, m5 + m7, m3 + m7 — the union is all four ON cells, with m7 triply covered and every other ON cell exactly once', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 326, 'the certificate: the minimum-literal DNF uses exactly 6 literals and the minimum term count is 3 — the engine tested every DNF buildable from the seven implicants, one to five terms, and none cheaper exists', 9.5, dm803c.tealInk, 'middle'))
  return dm803Svg(760, 364, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the K-map minimization on a new 3-variable      */
/* function: G = m(2, 3, 4, 5) — two pairs, the XOR register            */
/* ------------------------------------------------------------------ */
const dm803S1 = (
  title = 'Solution figure: G = m(2, 3, 4, 5) on the eight-cell map — two pairs, the XOR register',
  desc = 'The eight-cell map with cells m2, m3, m4 and m5 filled; a green ring covers m2 and m3 reading x-prime-y; an orange ring covers m4 and m5 reading x-y-prime. No group of four exists — the two pairs sit apart. The right panel reads G = x-prime-y plus x-y-prime, two terms and four literals, naming the XOR register and the checkerboard warning.',
): string => {
  const p: string[] = []
  p.push(dm803Txt(380, 18, 'SOLUTION — G = m(2, 3, 4, 5) ON THE EIGHT-CELL MAP', 12, dm803c.ink, 'middle', '700'))
  // left panel — the map with two rings
  p.push(dm803Rect(24, 34, 470, 250, 10, dm803c.panel, 0.4, dm803c.sep, 1.6))
  p.push(dm803Txt(259, 52, 'THE MAP — TWO PAIRS, APART — NO QUAD', 10, dm803c.tealInk, 'middle', '700'))
  const ox = 70, oy = 90, cw = 96, ch = 64
  const on = [2, 3, 4, 5]
  p.push(dm803KGrid(ox, oy, cw, ch, ['0', '1'], dm803Gray, 'x', 'yz',
    (r, c) => 'm' + dm803M3(r, c),
    (r, c) => on.includes(dm803M3(r, c))))
  p.push(dm803Ring(ox, oy, cw, ch, 0, 0, 2, 3, dm803c.green, 3.4))
  p.push(dm803Ring(ox, oy, cw, ch, 1, 1, 0, 1, dm803c.orange, 3.4))
  p.push(dm803Halo(ox + 2 * cw + 40, oy - 4, 'x′y — m2 + m3', 9, dm803c.green, 'middle', '700'))
  p.push(dm803Halo(ox + cw + 20, oy + 2 * ch + 18, 'xy′ — m4 + m5', 9, dm803c.orange, 'middle', '700'))
  p.push(dm803Txt(259, 240, 'the two pairs sit apart: no rectangle — even through the seam — holds all four ON cells', 9, dm803c.mid, 'middle', '600'))
  // right panel — the read
  p.push(dm803Rect(510, 34, 226, 250, 10, dm803c.white, 0.9, dm803c.sep, 1.6))
  p.push(dm803Txt(623, 54, 'THE READ', 10, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(623, 76, 'x′y — m2 + m3 (y = 1, x = 0)', 9.5, dm803c.green, 'middle', '700'))
  p.push(dm803Txt(623, 93, 'xy′ — m4 + m5 (x = 1, y = 0)', 9.5, dm803c.orange, 'middle', '700'))
  p.push(dm803Txt(623, 118, 'G = x′y + xy′', 13, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(623, 136, '2 terms · 4 literals', 9, dm803c.mid, 'middle', '600'))
  p.push(dm803Line(522, 148, 724, 148, dm803c.sep, 1.3))
  p.push(dm803Txt(623, 166, 'THE REGISTER, NAMED:', 9, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(623, 184, 'x′y + xy′ = x XOR y', 11, dm803c.orange, 'middle', '700'))
  p.push(dm803Txt(623, 200, 'the inequality detector of 8.2,', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 213, 'priced again as a DNF', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 234, 'the checkerboard warning:', 8.5, dm803c.red, 'middle', '700'))
  p.push(dm803Txt(623, 247, 'no quad exists — the honest minimum', 8.5, dm803c.red, 'middle', '700'))
  p.push(dm803Badge(623, 270, 'TWO PAIRS, FOUR LITERALS', dm803c.panel, dm803c.green, dm803c.green, 8.5))
  // census strip
  p.push(dm803Rect(24, 300, 712, 48, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 318, 'no group of four: the ON cells occupy two separate side-by-side pairs — no 2 by 2 block, even through the seam, holds all four, so the pairs are maximal', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 334, 'check the read: m4 (100) makes xy′ = 1 and m1 (001) makes both terms 0 — the DNF and the minterm census agree on all eight triples', 9.5, dm803c.tealInk, 'middle'))
  return dm803Svg(760, 360, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the consensus-theorem application: the mux     */
/* register with the absorbed third AND gate                           */
/* ------------------------------------------------------------------ */
const dm803S2 = (
  title = 'Solution figure: the multiplexer with the absorbed consensus gate',
  desc = 'Top: the honest mux — a NOT gate and two AND gates feeding an OR gate, out = sx plus s-prime-y, four gates. Bottom: the wasteful variant with a third AND gate computing xy, struck through in red as the absorbed consensus — identical output on all eight triples, five gates with one wasted.',
): string => {
  const p: string[] = []
  p.push(dm803Txt(380, 18, 'SOLUTION — THE MUX AND THE ABSORBED CONSENSUS GATE', 12, dm803c.ink, 'middle', '700'))
  const gate = (x: number, y: number, w: number, h: number, name: string, stroke: string): string =>
    dm803Rect(x, y, w, h, 5, dm803c.white, 1, stroke, 2) +
    dm803Txt(x + w / 2, y + h / 2 + 4, name, 9.5, dm803c.ink, 'middle', '700')
  // top panel — the honest mux
  p.push(dm803Rect(24, 34, 712, 132, 10, dm803c.panel, 0.4, dm803c.sep, 1.6))
  p.push(dm803Txt(380, 52, 'THE HONEST MUX OF 8.2 — out = (s AND x) OR (NOT s AND y) = sx + s′y', 10, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(46, 70, 'x', 11, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(46, 96, 's', 11, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(46, 134, 'y', 11, dm803c.ink, 'middle', '700'))
  p.push(dm803Line(52, 66, 196, 66, dm803c.green, 2))
  p.push(dm803Line(52, 92, 78, 92, dm803c.green, 2))
  p.push(dm803Line(62, 92, 62, 84, dm803c.green, 2))
  p.push(dm803Line(62, 84, 196, 84, dm803c.green, 2))
  p.push(dm803Line(52, 130, 196, 130, dm803c.green, 2))
  p.push(gate(78, 78, 48, 28, 'NOT', dm803c.teal))
  p.push(dm803Line(126, 92, 160, 92, dm803c.green, 2))
  p.push(dm803Line(160, 92, 160, 116, dm803c.green, 2))
  p.push(dm803Line(160, 116, 196, 116, dm803c.green, 2))
  p.push(gate(196, 58, 60, 34, 'AND', dm803c.amber))
  p.push(gate(196, 108, 60, 34, 'AND', dm803c.amber))
  p.push(dm803Txt(144, 86, 's′', 8.5, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Line(256, 75, 288, 75, dm803c.orange, 2))
  p.push(dm803Line(288, 75, 288, 108, dm803c.orange, 2))
  p.push(dm803Line(288, 108, 320, 108, dm803c.orange, 2))
  p.push(dm803Line(256, 125, 288, 125, dm803c.orange, 2))
  p.push(dm803Line(288, 125, 288, 126, dm803c.orange, 2))
  p.push(dm803Line(288, 126, 320, 126, dm803c.orange, 2))
  p.push(dm803Txt(272, 68, 'sx', 9, dm803c.orange, 'middle', '700'))
  p.push(dm803Txt(272, 120, 's′y', 9, dm803c.orange, 'middle', '700'))
  p.push(gate(320, 100, 56, 34, 'OR', dm803c.amber))
  p.push(dm803Line(376, 117, 404, 117, dm803c.orange, 2.4))
  p.push(dm803Txt(412, 121, 'out = sx + s′y', 11, dm803c.ink, 'start', '700'))
  p.push(dm803Badge(620, 92, '4 GATES — 1 NOT + 2 AND + 1 OR', dm803c.panel, dm803c.green, dm803c.green, 9))
  // bottom panel — the wasteful variant
  p.push(dm803Rect(24, 172, 712, 134, 10, dm803c.white, 0.9, dm803c.sep, 1.6))
  p.push(dm803Txt(380, 190, 'THE WASTEFUL VARIANT — sx + s′y + xy: THE THIRD AND GATE BUYS NOTHING', 10, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(46, 194, 'x', 11, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(46, 226, 's', 11, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(46, 293, 'y', 11, dm803c.ink, 'middle', '700'))
  p.push(dm803Line(52, 190, 190, 190, dm803c.green, 2))
  p.push(dm803Line(150, 190, 150, 234, dm803c.green, 2))
  p.push(dm803Line(150, 234, 190, 234, dm803c.green, 2))
  p.push(dm803Line(52, 222, 78, 222, dm803c.green, 2))
  p.push(dm803Line(62, 222, 62, 206, dm803c.green, 2))
  p.push(dm803Line(62, 206, 190, 206, dm803c.green, 2))
  p.push(dm803Line(52, 289, 190, 289, dm803c.green, 2))
  p.push(dm803Line(150, 289, 150, 250, dm803c.green, 2))
  p.push(dm803Line(150, 250, 190, 250, dm803c.green, 2))
  p.push(gate(78, 208, 48, 28, 'NOT', dm803c.teal))
  p.push(dm803Line(126, 222, 158, 222, dm803c.green, 2))
  p.push(dm803Line(158, 222, 158, 273, dm803c.green, 2))
  p.push(dm803Line(158, 273, 190, 273, dm803c.green, 2))
  p.push(dm803Txt(144, 216, 's′', 8.5, dm803c.tealInk, 'middle', '700'))
  p.push(gate(190, 182, 60, 34, 'AND', dm803c.amber))
  p.push(gate(190, 226, 60, 34, 'AND', dm803c.mid))
  p.push(gate(190, 265, 60, 34, 'AND', dm803c.amber))
  p.push(dm803Line(188, 224, 252, 262, dm803c.red, 2.6))
  p.push(dm803Line(188, 262, 252, 224, dm803c.red, 2.6))
  p.push(dm803Txt(221, 220, 'CONSENSUS — ABSORBED', 8.5, dm803c.red, 'middle', '700'))
  p.push(dm803Txt(266, 240, 'xy', 9, dm803c.mid, 'middle', '700'))
  p.push(dm803Line(250, 199, 284, 199, dm803c.orange, 2))
  p.push(dm803Line(284, 199, 284, 232, dm803c.orange, 2))
  p.push(dm803Line(284, 232, 320, 232, dm803c.orange, 2))
  p.push(dm803Txt(266, 194, 'sx', 9, dm803c.orange, 'middle', '700'))
  p.push(dm803Line(250, 282, 284, 282, dm803c.orange, 2))
  p.push(dm803Line(284, 282, 284, 264, dm803c.orange, 2))
  p.push(dm803Line(284, 264, 320, 264, dm803c.orange, 2))
  p.push(dm803Txt(266, 276, 's′y', 9, dm803c.orange, 'middle', '700'))
  p.push(gate(320, 222, 56, 52, 'OR', dm803c.amber))
  p.push(dm803Line(376, 248, 404, 248, dm803c.orange, 2.4))
  p.push(dm803Txt(412, 252, 'out — identical on all eight (s, x, y) triples', 10, dm803c.ink, 'start', '700'))
  p.push(dm803Badge(620, 248, '5 GATES — ONE OF THEM WASTED', dm803c.panel2, dm803c.red, dm803c.red, 9))
  // census strip
  p.push(dm803Rect(24, 318, 712, 52, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 336, 'the consensus theorem names the waste: xy is the consensus of sx and s′y (drop the opposed pair s, s′) — sx + s′y + xy = sx + s′y, on all eight input triples', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 352, 'the honest formula is already minimal: delete sx and the input (s, x, y) = (1, 1, 0) reads 0 instead of 1; delete s′y and (0, 0, 1) reads 0 instead of 1 — 8.2\u2019s register stands', 9.5, dm803c.tealInk, 'middle'))
  return dm803Svg(760, 382, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the prime-cover selection walked: m(3, 4, 5, 7) */
/* with the essential primes and the redundant one                     */
/* ------------------------------------------------------------------ */
const dm803S3 = (
  title = 'Solution figure: the prime cover of m(3, 4, 5, 7) — two essential primes, one on the shelf',
  desc = 'The eight-cell map with cells m3, m4, m5 and m7 filled; a green ring covers m3 and m7 reading yz, an orange ring covers m4 and m5 reading x-y-prime, and a dashed teal ring covers m5 and m7 — the prime xz, unused. The right panel reads F = yz plus x-y-prime, two terms and four literals, with the essentials and the redundant prime named.',
): string => {
  const p: string[] = []
  p.push(dm803Txt(380, 18, 'SOLUTION — THE PRIME COVER OF m(3, 4, 5, 7)', 12, dm803c.ink, 'middle', '700'))
  // left panel — the map with three rings, one dashed
  p.push(dm803Rect(24, 34, 470, 262, 10, dm803c.panel, 0.4, dm803c.sep, 1.6))
  p.push(dm803Txt(259, 52, 'THE MAP — TWO ESSENTIAL PRIMES, ONE ON THE SHELF', 10, dm803c.tealInk, 'middle', '700'))
  const ox = 70, oy = 92, cw = 96, ch = 64
  const on = [3, 4, 5, 7]
  p.push(dm803KGrid(ox, oy, cw, ch, ['0', '1'], dm803Gray, 'x', 'yz',
    (r, c) => 'm' + dm803M3(r, c),
    (r, c) => on.includes(dm803M3(r, c))))
  p.push(dm803Ring(ox, oy, cw, ch, 0, 1, 2, 2, dm803c.green, 3.4))
  p.push(dm803Ring(ox, oy, cw, ch, 1, 1, 0, 1, dm803c.orange, 3.4, 12))
  p.push(dm803RectD(ox + 1 * cw + 5.5, oy + 1 * ch + 5.5, 2 * cw - 11, ch - 11, 9, dm803c.teal, 2.8))
  p.push(dm803Halo(ox + 3.5 * cw, oy + 2 * ch + 4, 'xz — prime, unused', 9, dm803c.tealInk, 'middle', '700'))
  const notes: Array<[string, string]> = [
    ['yz — m3 + m7: ESSENTIAL (m3 sits in no other prime)', 'green'],
    ['xy′ — m4 + m5: ESSENTIAL (m4 sits in no other prime)', 'orange'],
    ['xz — m5 + m7: a prime, but the cover does not need it', 'teal'],
  ]
  notes.forEach(([s, col], i) => {
    p.push(dm803Txt(259, 240 + i * 17, s, 8.5,
      col === 'green' ? dm803c.green : col === 'orange' ? dm803c.orange : dm803c.tealInk, 'middle', '700'))
  })
  // right panel — the cover
  p.push(dm803Rect(510, 34, 226, 262, 10, dm803c.white, 0.9, dm803c.sep, 1.6))
  p.push(dm803Txt(623, 54, 'THE COVER', 10, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(623, 78, 'F = yz + xy′', 13, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(623, 96, '2 terms · 4 literals', 9, dm803c.mid, 'middle', '600'))
  p.push(dm803Line(522, 108, 724, 108, dm803c.sep, 1.3))
  p.push(dm803Txt(623, 126, 'THE SEVEN IMPLICANTS:', 9, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(623, 143, 'primes yz, xz, xy′', 9, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 157, '+ minterms 3, 4, 5, 7', 9, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 180, 'THE ESSENTIALS:', 9, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(623, 197, 'm3 — only yz covers it', 9, dm803c.green, 'middle', '700'))
  p.push(dm803Txt(623, 214, 'm4 — only xy′ covers it', 9, dm803c.orange, 'middle', '700'))
  p.push(dm803Line(522, 226, 724, 226, dm803c.sep, 1.3))
  p.push(dm803Txt(623, 244, 'the audit: yz takes m3, m7;', 9, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 258, 'xy′ takes m4, m5 — all four', 9, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 272, 'ON cells already covered', 9, dm803c.ink, 'middle', '600'))
  p.push(dm803Badge(623, 288, 'PRIMality IS NOT NECESSITY', dm803c.panel, dm803c.red, dm803c.red, 8))
  // census strip
  p.push(dm803Rect(24, 312, 712, 48, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 330, 'the method: plot the ON cells, find the primes, mark the essentials (a cell only one prime covers), then audit — here the essentials already cover every cell, so the third prime stays on the shelf', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 346, 'a prime implicant need not be used: xz is a largest legal group, yet the minimal cover leaves it out — the cover problem, not the grouping problem, is where the choice lives', 9.5, dm803c.tealInk, 'middle'))
  return dm803Svg(760, 372, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the 16-cell cover selection walked:            */
/* Σm(0, 1, 2, 6, 8, 9, 10) with three essential primes                 */
/* ------------------------------------------------------------------ */
const dm803S4 = (
  title = 'Solution figure: the sixteen-cell cover of the minterms 0, 1, 2, 6, 8, 9, 10 — three essential primes',
  desc = 'The sixteen-cell map with seven ON cells. Green split rings mark the row-wrap quad x-prime-y-prime on m0, m1, m8 and m9; teal corner brackets mark the corner quad x-prime-z-prime on m0, m2, m8 and m10; an orange ring marks the pair w-prime-y-z-prime on m2 and m6. All three primes are essential, and the cover F = x-prime-y-prime plus x-prime-z-prime plus w-prime-y-z-prime is forced — three terms, seven literals.',
): string => {
  const p: string[] = []
  p.push(dm803Txt(380, 18, 'SOLUTION — THE 16-CELL COVER OF Σm(0, 1, 2, 6, 8, 9, 10)', 12, dm803c.ink, 'middle', '700'))
  // left panel — the 16-cell map with three rings
  p.push(dm803Rect(24, 34, 470, 306, 10, dm803c.panel, 0.4, dm803c.sep, 1.6))
  p.push(dm803Txt(259, 52, 'THE MAP — THREE ESSENTIAL PRIMES, ONE FORCED COVER', 10, dm803c.tealInk, 'middle', '700'))
  const ox = 70, oy = 96, cw = 100, ch = 54
  const on = [0, 1, 2, 6, 8, 9, 10]
  p.push(dm803KGrid(ox, oy, cw, ch, dm803Gray, dm803Gray, 'wx', 'yz',
    (r, c) => 'm' + dm803M4(r, c),
    (r, c) => on.includes(dm803M4(r, c))))
  // x′y′ quad — the row wrap (rows 00 and 10, cols 00 and 01)
  p.push(dm803RowWrapRing(ox, oy, cw, ch, 4, 3, 0, 0, 1, dm803c.green, 3.2))
  // x′z′ — the four corners
  p.push(dm803Corner(ox, oy, 1, 1, dm803c.teal))
  p.push(dm803Corner(ox + 4 * cw, oy, -1, 1, dm803c.teal))
  p.push(dm803Corner(ox, oy + 4 * ch, 1, -1, dm803c.teal))
  p.push(dm803Corner(ox + 4 * cw, oy + 4 * ch, -1, -1, dm803c.teal))
  // w′yz′ pair — rows 00 and 01, rightmost column
  p.push(dm803Ring(ox, oy, cw, ch, 0, 1, 3, 3, dm803c.orange, 3.4))
  p.push(dm803Halo(ox + 2 * cw, oy - 8, 'row wrap 00 with 10 — the x′y′ quad', 8.5, dm803c.green, 'middle', '700'))
  p.push(dm803Halo(ox + 2 * cw, oy + 4 * ch + 14, 'the corners — x′z′, wrap both ways', 8.5, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Halo(ox + 3.5 * cw + 10, oy + ch, 'w′yz′', 8.5, dm803c.orange, 'start', '700'))
  // right panel — the primes
  p.push(dm803Rect(510, 34, 226, 306, 10, dm803c.white, 0.9, dm803c.sep, 1.6))
  p.push(dm803Txt(623, 54, 'THE THREE PRIMES', 10, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(623, 76, 'x′y′ — m0, m1, m8, m9', 9.5, dm803c.green, 'middle', '700'))
  p.push(dm803Txt(623, 92, 'the ROW wrap: rows 00', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 105, 'and 10 — one bit (w flips)', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 128, 'x′z′ — m0, m2, m8, m10', 9.5, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(623, 144, 'the four CORNERS —', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 157, 'wrap both directions', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 180, 'w′yz′ — m2, m6', 9.5, dm803c.orange, 'middle', '700'))
  p.push(dm803Txt(623, 196, 'a vertical pair in the', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 209, 'rightmost column', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Line(522, 220, 724, 220, dm803c.sep, 1.3))
  p.push(dm803Txt(623, 238, 'ALL THREE ESSENTIAL:', 9, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(623, 255, 'm9 only x′y′; m6 only', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 268, 'w′yz′; m10 only x′z′', 8.5, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(623, 290, 'F = x′y′ + x′z′ + w′yz′', 11, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(623, 306, '3 terms · 7 literals', 9, dm803c.mid, 'middle', '600'))
  p.push(dm803Badge(623, 326, 'THE COVER IS FORCED', dm803c.panel, dm803c.green, dm803c.green, 8.5))
  // census strip
  p.push(dm803Rect(24, 356, 712, 50, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 374, 'the row wrap pairs the top edge with the bottom: rows 00 and 10 differ in w alone, so the x′y′ quad is legal — and the four corners are one group, wrapping both directions at once', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 390, 'every prime is essential — each owns a cell no other prime covers — so the cover is forced: F = x′y′ + x′z′ + w′yz′; check m1 (0001): x′y′ = 1, and m4 (0100): all three terms 0', 9.5, dm803c.tealInk, 'middle'))
  return dm803Svg(760, 418, title, desc, p)
}

/**
 * part-dm803.ts — DM RUN 8 seat C, lesson 8.3 'Boolean Algebra:
 * Minimization and the Karnaugh Map'. Engine pins (scripts/pins_dm8.py,
 * dm803 section) honoured throughout; staged saves per spec-dm803.md.
 */
export const lessonDm803: Lesson = {
  id: 'dm-boolean-algebra-minimization',
  number: '8.3',
  title: 'Boolean Algebra: Minimization and the Karnaugh Map',
  concepts: [
    'the consensus theorem',
    'the minterm canonical form',
    'Karnaugh maps and the grouping law',
    'prime implicants and the minimal cover',
    'the majority function as the pinned register',
    'the abstract Boolean algebra and Stone’s theorem named',
  ],
  objectives: [
    'State and prove the consensus theorem $xy + x\'z + yz = xy + x\'z$ twice — by exhaustive verification over all eight input triples and by the absorption algebra — then apply it to delete redundant terms from a sum of products.',
    'Read the Karnaugh map as the truth table rearranged on Gray-code axes — adjacent cells differ in exactly one bit — and apply the grouping law: groups of 1, 2, 4, 8, 16 cells only, the wrap-around pairing the left column with the right.',
    'Walk the two pinned registers on the eight-cell map — the quad $m(1, 3, 5, 7)$ reading as the single literal $z$ (twelve literals collapsing to one) and the majority function $m(3, 5, 6, 7)$ reading as $xy + xz + yz$ (three terms, six literals) — and verify each reading against the engine.',
    'Define implicant and prime implicant, enumerate the majority function’s seven implicants — the three two-literal primes plus the four minterms — and solve the cover problem, landing on the minimum the engine certified: six literals, three terms, no cheaper DNF.',
    'Build the abstract Boolean algebra from the two-element algebra as the atom, draw the four-element algebra as the powerset of {a, b} — union as OR, intersection as AND, complement as NOT — and name Stone’s representation theorem: every finite Boolean algebra is a powerset algebra.',
    'Read the GATE CS register’s three costumes — the K-map reading item, the minimal DNF item, the consensus costume — pricing every distractor with the pinned registers, and place the book’s closing arc: chapter 9’s machines and chapter 10’s synthesis.',
  ],
  prerequisites: ['dm-boolean-expressions-and-their-algebra', 'dm-gates-and-combinational-circuits'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The eighth chapter closes where engineering begins. Lesson 8.1 built the algebra of 0 and 1 — the expressions, the law census, the duality principle, the disjunctive normal form that turns any truth table into a formula. Lesson 8.2 wired that algebra into silicon — the six gates, the adders, the multiplexer, NAND completeness. This lesson asks the question every builder asks next: the same function, fewer gates. It is not an aesthetic question. Every literal in a formula is an input pin on a gate, every gate is area and power and delay on a chip, and a canonical form assembled honestly from a truth table is almost never the cheapest way to build the function it describes. The subject of this lesson is the craft of finding the cheapest form — the consensus theorem as the algebra’s own minimizer, the Karnaugh map as its visual instrument, prime implicants as the objects the craft rides on, and, at the end, the abstract structure underneath all of it, named for what it is: a Boolean algebra, whose finite members Stone’s representation theorem identifies as powerset algebras outright. The chapter’s positioning contract binds as tightly here as anywhere: Mathematical Logic owns the propositional proof theory this algebra serves — named, never re-taught; Digital Logic Design owns the hardware depth — timing, hazards, the clocked world — and this lesson stops honestly at that door, naming it.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter’s engine before a word of this prose existed. First, why minimize: the cost model of gates and literals, the function census recalled from 8.1 — on $n$ variables there are $2^{2^n}$ Boolean functions, sixteen on two, two hundred fifty-six on three — and the consensus theorem $xy + x\'z + yz = xy + x\'z$, stated, engine-verified on all eight input triples, and proved by the algebra of absorption. Second, the Karnaugh map: the truth table rearranged on Gray-code axes 00, 01, 11, 10 so that adjacent cells differ in exactly one bit; the grouping law — groups of 1, 2, 4, 8, 16 cells only, the powers of two; the wrap-around that pairs the left column with the right on the cylinder; and the reading rule that turns each group into one product term. Third, the two pinned registers: the quad $m(1, 3, 5, 7) = z$ — four minterms, twelve literals, one literal — and the majority function $m(3, 5, 6, 7) = xy + xz + yz$ — three terms, six literals — with Quine–McCluskey named as the formal method the map makes visual. Fourth, prime implicants and the minimal cover: the majority’s seven implicants — the three two-literal primes plus the four minterms — and the engine’s exhaustive certificate that the minimum-literal DNF uses exactly six literals and the minimum term count is three: no two-term DNF computes majority. Fifth, the abstract algebra: the two-element Boolean algebra as the building block, the four-element algebra drawn as the powerset of {a, b} — union as OR, intersection as AND, complement as NOT — the element census 2, 4, 8, 16, and Stone’s representation theorem named. Sixth, the exam shape: how the GATE CS register prices all of this, and where the book carries the story next.',
    },
    /* -------------------------------------------------------------- */
    /* 1. WHY MINIMIZE                                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why Minimize' },
    {
      kind: 'para',
      text: 'Begin where 8.1 left off, because the last lesson already built the machine this lesson now tunes. 8.1 proved the disjunctive normal form theorem: every Boolean function, however specified, is a sum of minterms — one three-literal term per row where the function is true — and the proof is a construction, the minterm canonical form. The construction is honest but expensive. Recall 8.1\u2019s pinned register, $F = (x + y)z$, true exactly on rows 3, 5 and 7: its canonical form is $x\'yz + xy\'z + xyz$ — three minterms, nine literals — while the algebra that 8.1 also built shrinks the same function to $(x + y)z$, two terms and two literals in the factored reading, or $xz + yz$ as a two-level sum of products. Same truth table, wildly different price. And 8.1 proved the reductions that do the shrinking — the absorption family, the complement law, the distributive pair — so the honest question is already loaded: given a function, which of the many expressions computing it is the cheapest to build? Minimization is that search, and the equivalence it preserves is the truth table: two expressions are the same function when their eight rows agree everywhere, the very test 8.1 ran by evaluation and this chapter\u2019s engine runs by census.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The cost model (gates and literals)',
      text: 'The COST of a two-level AND\u2013OR expression is read on two axes: the TERM count — one AND gate per product term, all feeding a single OR gate — and the LITERAL count — every appearance of a variable inside a term is one input pin on a gate, so twelve literals means twelve pins. Thus the canonical quad form $x\'y\'z + x\'yz + xy\'z + xyz$ costs 4 terms and 12 literals — four 3-input AND gates plus one 4-input OR, five gates and twelve pins — while $z$ costs 1 term and 1 literal, which is to say no gates at all: a wire. The majority\u2019s minimal form $xy + xz + yz$ costs 3 terms and 6 literals. Thus gate count and pin count are both read straight off the term\u2013literal census, which is why every register in this lesson is priced in those two numbers before any prose touches it.',
    },
    {
      kind: 'para',
      text: 'The framing deserves honesty, because it is the reason the subject exists at all: minimization matters because silicon costs. Every gate occupies area on a die; every input pin is a wire someone had to route; every gate a signal crosses adds delay, and every switch of a gate burns power. A function built in canonical form is almost never the function built in practice — the canonical form is the price of refusing to think. The search space is enormous, and 8.1\u2019s function census measures it: on $n$ variables there are $2^{2^n}$ Boolean functions — 16 on two variables, 256 on three, a staggering 65,536 on four — and the expressions computing any one of them are unlimited in number, since absorbed terms can be added forever without moving a single row. Two facts follow. Most functions have no short form at all — a counting argument: short expressions are fewer than functions, so cheapness is rare — and precisely the functions engineering reaches for (AND, OR, the mux, the adder\u2019s carry, the majority vote) are the ones wearing short forms. The minimizer\u2019s craft is to find the short form when it exists, and the algebra\u2019s own scalpel for deleting waste is the first theorem of the lesson.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The consensus theorem',
      text: 'For all Boolean values $xy + x\'z + yz = xy + x\'z$ — the term $yz$ is absorbed, and it is called the CONSENSUS of the two terms that remain: drop the opposed pair $x, x\'$, multiply what is left. Thus whenever $yz = 1$ (so $y = z = 1$), either $x = 1$ and then $xy = 1$, or $x = 0$ and then $x\'z = 1$ — the two-term sum already fires, so the third term never adds a row, and deleting it leaves the function untouched. The engine verified the equality on all eight input triples before this prose existed. By 8.1\u2019s duality principle the dual law also holds: $(x + y)(x\' + z)(y + z) = (x + y)(x\' + z)$, with the $(y + z)$ factor absorbed — swap AND with OR and the theorem survives, as every law of this algebra does.',
    },
    {
      kind: 'derivation',
      title: 'The consensus theorem, proved by the algebra',
      statement: 'Claim: $xy + x\'z + yz = xy + x\'z$. The proof is two absorptions dressed as one deletion: the consensus term is split by the complement law, and each half falls into one of the surviving terms.',
      steps: [
        {
          label: 'Split the consensus by complement',
          formula: 'yz = yz(x + x\') = xyz + x\'yz',
          explanation: 'The identity and distributive laws of 8.1 let the term $yz$ be rewritten as the sum of two terms, one carrying $x$ and one carrying $x\'$. Nothing has changed yet — this is a rewriting, not a reduction.',
        },
        {
          label: 'First absorption',
          formula: 'xy + xyz = xy(1 + z) = xy',
          explanation: 'The half carrying $x$ falls into the surviving term $xy$: domination gives $1 + z = 1$, so $xyz$ is absorbed. A term implies a bigger term — and a sum never needs both.',
        },
        {
          label: 'Second absorption',
          formula: 'x\'z + x\'yz = x\'z(1 + y) = x\'z',
          explanation: 'The half carrying $x\'$ falls into the surviving term $x\'z$, the same absorption one step down: $1 + y = 1$. Both halves of the split have now found a home.',
        },
        {
          label: 'Assemble',
          formula: 'xy + x\'z + yz = xy + x\'z + (xyz + x\'yz) = (xy + xyz) + (x\'z + x\'yz) = xy + x\'z',
          explanation: 'Regroup the sum, apply the two absorptions, and the third term has vanished without moving the function. The cost falls from 3 terms and 6 literals to 2 terms and 4 literals — the theorem as a minimizer.',
        },
      ],
      result: 'Hence $yz$ fires only where the two-term sum already fires — the consensus term is pure redundancy, and the engine confirmed it row by row on all eight triples: the three-term and two-term columns agree everywhere.',
    },
    {
      kind: 'para',
      text: 'The theorem also has an exhaustion proof, and it organizes the eight rows into two cases of four. If $x = 1$, the left side reads $y + 0 + yz$, which absorption collapses to $y$, and the right side reads $y + 0 = y$ — the sides agree on all four $x = 1$ rows. If $x = 0$, the left side reads $0 + z + yz = z$ (the same absorption, mirrored) and the right side reads $0 + z = z$ — the sides agree on the other four. Eight rows, two cases, zero surprises: this is the proof by exhaustion the engine performed, written so a human can hold it in one look. And the redundant-cover reading is worth saying twice because it is the whole lesson in miniature: a term may be deleted exactly when everything it covers is already covered by what remains. The consensus theorem certifies that for the term $yz$ against the pair $xy, x\'z$; the Karnaugh map will certify it, for whole families of terms at once, by geometry.',
    },
    {
      kind: 'example',
      title: 'Illustration — the register audited on two input triples',
      steps: [
        'Take the theorem\u2019s own register on $(x, y, z) = (1, 1, 0)$: $xy = 1$, $x\'z = 0$, $yz = 0$, so the three-term side reads $1 + 0 + 0 = 1$; the two-term side reads $1 + 0 = 1$ — agreement.',
        'Take $(x, y, z) = (0, 1, 1)$, the row where the absorbed term actually fires: $xy = 0$, $x\'z = 1$, $yz = 1$, so the three-term side reads $0 + 1 + 1 = 1$; the two-term side reads $0 + 1 = 1$ — agreement again, because $x = 0$ makes $x\'z$ carry the row.',
        'Note the pattern in the second row: $yz = 1$ forced $y = z = 1$; then $x = 0$ sent the coverage to $x\'z$. Had $x$ been 1 instead, $xy$ would have carried it — either way the two-term sum already fires.',
        'Hence the deletion is safe on the hardest rows, and the engine extended the check to all eight: the consensus term $yz$ is absorbed, the cost falls from 3 terms and 6 literals to 2 terms and 4 literals.',
      ],
      answer: 'On $(1, 1, 0)$ both sides equal 1; on $(0, 1, 1)$ both sides equal 1 — the $yz$ term is the absorbed consensus of $xy$ and $x\'z$, and deleting it never changes the function.',
    },
    {
      kind: 'figure',
      caption: 'The consensus theorem panel. Left — the engine audit: the eight-row truth table with columns $x$, $y$, $z$, $xy$, $x′z$, $yz$ and the two sums compared; the tinted rows 011 and 111 are where $yz = 1$, and the two-term sum already reads 1 there. Right — the algebra: the consensus term named (drop the opposed pair $x$, $x′$, keep $y \cdot z$), the split $yz = yz(x + x′) = xyz + x′yz$, the two absorptions, the two-case exhaustion reading, the dual law. The cost: 3 terms, 6 literals to 2 terms, 4 literals.',
      svg: dm803F1(
        'The consensus theorem: the three-term and two-term expressions compared over all eight input rows, with the absorption algebra at the right',
        'Left panel: an eight-row table over x, y, z with columns xy, x-prime-z and yz, plus two result columns — the three-term sum and the two-term sum — which agree row by row; the rows 011 and 111 are tinted because yz equals 1 there and the two-term sum already equals 1. Right panel: the algebra — the consensus term named, the split by the complement law, the two absorptions into xy and x-prime-z, the two-case reading, the cost census and the dual law, with an engine-verified badge. A strip beneath names the theorem and its cost.',
      ),
    },
    {
      kind: 'para',
      text: 'Return to 8.1\u2019s register with the scalpel in hand, because it shows the shape of the whole subject. The canonical form $x\'yz + xy\'z + xyz$ shrinks by the same absorption craft: group the first two terms as $yz(x\' + x) = yz$ and the last two as $xz(y\' + y) = xz$, and the function lands at $xz + yz$ — two terms, four literals, then one distributive step to the factored $(x + y)z$. Notice what the two groupings did: each deleted a variable that varied inside the group while the rest of the term held still. That single move — find what varies, drop it — is the entire method of this lesson, performed twice there by algebra and about to be performed wholesale by geometry. One honest boundary before the geometry arrives: this lesson owns two-level AND\u2013OR minimization, the classic register the exam prices; the further craft of factoring across levels (multi-level synthesis) is a real subject with its own methods, named here as a door and left shut — Digital Logic Design keeps its key.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE KARNAUGH MAP                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Karnaugh Map' },
    {
      kind: 'para',
      text: 'The algebra of the last section deletes waste one term at a time, and it needs to know the deletion is legal before making it. The Karnaugh map turns the same deletion into something the eye can perform wholesale: it is the truth table rearranged so that every legal merge is a visible shape. The rearrangement answers one question — where should a minterm sit? — and the answer is the whole invention. In the eight-row truth table of three variables the rows are ordered by counting: 000, 001, 010, 011, 100, 101, 110, 111. In that order the rows 001 and 010 sit next to each other, yet they differ in two bits, and the terms $x\'y\'z$ and $x\'yz\'$ share only one literal — nothing to merge. The map instead lays the columns in Gray-code order 00, 01, 11, 10, with the rows carrying the remaining variable: now every pair of cells sharing an edge differs in exactly one bit, and the two terms in such a pair share every literal but the flipping one — $x\'y\'z$ beside $x\'yz$, the merge $x\'z(y\' + y) = x\'z$ waiting to be seen. Figure F2 draws the furniture: two rows (the variable $x$), four Gray columns (the pair $yz$), each cell labelled with its minterm and its input triple, the one-bit cycle written across the top.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Karnaugh map',
      text: 'A KARNAUGH MAP on $n$ variables is the truth table of a function rearranged into a grid whose rows and columns are labelled in Gray code — the order 00, 01, 11, 10 in which successive labels differ in exactly one bit, including the seam from the last back to the first. Each cell is one minterm; the cell for $m_i$ holds the value of the function on the input whose binary reading is $i$. Thus on three variables the map has 2 rows ($x$) and 4 columns ($yz$ in Gray order) — 8 cells, one per row of the truth table; on four variables it has 4 Gray rows ($wx$) and 4 Gray columns ($yz$) — 16 cells; on two variables, a 2-by-2 map — 4 cells. Adjacent cells — sharing an edge, in any direction the geometry allows — differ in exactly one bit, and that adjacency is precisely the license to merge: two adjacent ON cells share a product term with one fewer literal than either minterm.',
    },
    {
      kind: 'figure',
      caption: 'The eight-cell Karnaugh map — the furniture. The Gray axes: rows $x = 0, 1$; columns $yz = 00, 01, 11, 10$, the order in which every successive pair differs in exactly one bit, the seam 10 back to 00 included. Each cell holds its minterm and its input triple: row $x = 0$ reads m0 m1 m3 m2, row $x = 1$ reads m4 m5 m7 m6. Right — why Gray: neighbouring cells differ in one bit, so they share every literal but one, and the merge $x′y′z + x′yz = x′z(y′ + y) = x′z$ drops that one. The census: 4 cells on 2 variables, 8 on 3, 16 on 4; groups 1, 2, 4, 8, 16.',
      svg: dm803F2(
        'The eight-cell Karnaugh map with its Gray-code axes, each cell labelled with its minterm and input triple',
        'Left panel: a two-by-four grid. The two rows are labelled x equals 0 and x equals 1; the four columns are labelled yz in Gray order 00, 01, 11, 10. Each cell carries its minterm label and its three-bit input triple: row 0 holds m0, m1, m3, m2; row 1 holds m4, m5, m7, m6. A halo line above the columns states the Gray cycle, and a one-bit arrow marks the row step. Right panel: why Gray code — edge-neighbouring cells differ in exactly one bit, so a neighbouring pair shares every literal but one, with the worked merge x-prime-y-prime-z plus x-prime-y-z equals x-prime-z, and the census of map sizes and legal group sizes. A strip beneath contrasts Gray order with counting order.',
      ),
    },
    {
      kind: 'para',
      text: 'The grouping law says which collections of cells may merge, and it has no exceptions: groups of 1, 2, 4, 8, 16 cells — the powers of two, and nothing else. The reason is the merge itself. A group of two adjacent cells merges because the two minterms differ in exactly one bit: $A \cdot B\' + A \cdot B = A(B\' + B) = A$, one literal dropped. A group of four — two cells that each already differ from a partner in one bit, arranged so the pairings nest — drops two literals, and the proof is the same law applied twice: a legal quad is exactly a set of four cells in which some two variables each vary over both values while the rest hold still. Each doubling of a legal group kills exactly one literal, so only powers of two are possible: a group of three would have to drop one literal across two cells and another across the third — a half-integer operation the algebra cannot perform. And a group must be a rectangle in the map\u2019s own geometry — a straight block of whole cells, not an L-shape, not a zigzag — because the nesting of the pairwise merges requires it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The grouping law',
      text: 'On an $n$-variable Karnaugh map, a legal GROUP is a rectangular block of $2^k$ cells — 1, 2, 4, 8 or 16 — every cell of which is ON, with the block\u2019s shape allowed to wrap across the map\u2019s edges. Thus a group of $2^k$ cells reads as ONE product term carrying exactly $n - k$ literals: each power of two in the group size pays for one dropped variable, the variable that varies inside the block while the other $n - k$ hold still. The census of legal sizes: on the 8-cell map, groups of 1, 2, 4, 8; on the 16-cell map, groups of 1, 2, 4, 8, 16 — the powers of two only, a 3-cell or 6-cell block being structurally impossible because three halvings of a literal cannot occur.',
    },
    {
      kind: 'para',
      text: 'The reading rule turns a marked map back into an expression, and it is one sentence: each group is one product term; drop every literal that varies inside the group, keep each fixed literal with the value it holds throughout. Walk it once on the pair $m1 + m3$ from Figure F2. The cells are 001 and 011: $x$ is fixed at 0, so the term carries $x\'$; $z$ is fixed at 1, so it carries $z$; $y$ varies — 0 in one cell, 1 in the other — so $y$ is dropped. The group reads $x\'z$, two literals where the two minterms carried six, and the check is the algebra of the last section performed in the head: $x\'y\'z + x\'yz = x\'z(y\' + y) = x\'z$. Walk it again on a quad — the pinned quad of the next section — and the same sentence reads four minterms down to one literal. The rule never changes; only the number of dropped literals does, one per power of two.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The reading rule',
      text: 'To read a marked map: for each group, write one product term containing every variable that is CONSTANT on the group — complemented if its constant value is 0, plain if 1 — and omit every variable that VARIES inside the group. Thus the pair $m1 + m3$ (cells 001, 011) reads $x\'z$: $x$ constant at 0, $z$ constant at 1, $y$ varying — dropped; and the full sum of products is the OR of the readings of all marked groups. Hence the map method: mark the ON cells, cover them with the largest legal groups available (largest groups drop the most literals), read each group as a term, and OR the terms — the fewest, largest groups win, which is the whole economics of the method in one instruction.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Four traps on the map register',
      text: '(1) GROUPS OF THREE OR SIX DO NOT EXIST. Only powers of two are legal — 1, 2, 4, 8, 16 — because each doubling drops exactly one literal; the exam register loves to offer a three-cell block as a legitimate group, and it never is. (2) THE AXES ARE GRAY, NOT COUNTING ORDER. The columns read 00, 01, 11, 10 — not 00, 01, 10, 11 — so cells two columns apart can be adjacent through the seam while next-door-looking cells in the wrong mental order are not adjacent at all. (3) THE MAP WRAPS. The left column pairs with the right: on the eight-cell map $m0$ neighbours $m2$ (columns 00 and 10 differ in $y$ alone), and on the sixteen-cell map the top edge meets the bottom as well — the four corners are one legal group. Forgetting the wrap costs whole groups. (4) GROUPS MUST BE RECTANGLES OF WHOLE CELLS. An L-shaped union of three cells is not a group of anything; overlapping groups are legal (and sometimes necessary), but each individual group must be a clean block.',
    },
    {
      kind: 'para',
      text: 'The wrap-around deserves its own paragraph because it is the trap the register prices most often. The flat drawing has edges, but the Gray order does not: the sequence 00, 01, 11, 10 is a cycle, with 10 and 00 differing in exactly one bit just as every other successive pair does. So the flat map is a folded picture of a cylinder — roll the drawing and the left column lands on the right, edge to edge, and the cells there become ordinary neighbours. On the eight-cell map the seam pairs are $m0 + m2$ (both carry $x = 0$, $z = 0$; $y$ flips — the term $x\'z\'$) and $m4 + m6$ (the term $xz\'$); together the four cells $m(0, 2, 4, 6)$ are the left and right columns, both rows — a legal wrap-around quad reading $z\'$, the exact mirror of the pinned quad of the next section. Figure F6 draws the seam on the map and on the cylinder, and the L2 exercise walks the mirror quad end to end.',
    },
    {
      kind: 'figure',
      caption: 'The wrap-around panel. Left — the eight-cell map with the seam pairs drawn as loop pairs: green loops $m0 + m2$ (the term $x′z′$) and orange loops $m4 + m6$ (the term $xz′$) — each loop pair is ONE group of two through the seam, because the outer columns 00 and 10 differ in $y$ alone. Right — the cylinder: the four columns wrapped in Gray order, the dashed seam where column 10 meets column 00, one bit apart. The mirror quad: $m(0, 2, 4, 6) = z′$ — the same twelve-to-one collapse the pinned quad performs, through the seam.',
      svg: dm803F6(
        'The wrap-around: seam pairs drawn as loop pairs on the eight-cell map, and the map drawn as a cylinder with the seam marked',
        'Left panel: the eight-cell map with the Gray axes; bulging loop pairs at the left and right edges mark the seam groups — green loops joining cells m0 and m2, orange loops joining m4 and m6, with the terms x-prime-z-prime and x-z-prime named beneath. Right panel: a cylinder with the four column labels 00, 01, 11, 10 wrapped around it, a dashed red seam where column 10 meets column 00, and the note that the left edge and the right edge are the same line. A strip beneath states the mirror quad m(0, 2, 4, 6) equals z-prime and the torus reading of the sixteen-cell map.',
      ),
    },
    {
      kind: 'para',
      text: 'Four variables stretch the geometry to its exam register, and Figure F5 draws the whole machine: a four-by-four grid whose rows carry $wx$ in Gray order and whose columns carry $yz$ in Gray order — sixteen cells, $m0$ through $m15$, each computed from its row label and column label by the index law $i = 8w + 4x + 2y + z$. Both axes wear the cycle, so the map now wraps in both directions: roll it one way and the left column meets the right — a cylinder; roll it the other way too and the top row meets the bottom — the full object is a torus. The most celebrated consequence is the corners: the four corner cells, $m0$, $m2$, $m8$ and $m10$, differ pairwise in at most two bits arranged so that $w$ and $y$ vary freely while $x = 0$ and $z = 0$ throughout — one legal group of four, reading $x\'z\'$, that a flat reading of the drawing would never find. The exam register knows this, and an L4 exercise walks it; the map census table gathers the sizes.',
    },
    {
      kind: 'figure',
      caption: 'The sixteen-cell map — Gray axes on both sides. Rows $wx = 00, 01, 11, 10$; columns $yz = 00, 01, 11, 10$; every step on either axis — and the seam 10 back to 00 — flips exactly one bit; each cell labelled $m0$ through $m15$. The four tinted corners $m0$, $m2$, $m8$, $m10$ are ONE legal group of four: wrap left-right and top-bottom, $w$ and $y$ free, $x = 0$, $z = 0$ — the corner quad reads $x′z′$. Right — the census: 4, 8, 16 cells on 2, 3, 4 variables; groups 1, 2, 4, 8, 16 only. The map is a torus.',
      svg: dm803F5(
        'The sixteen-cell Karnaugh map with Gray-code axes on both sides and the four corners marked as one group',
        'A four-by-four grid. The rows are labelled wx in Gray order 00, 01, 11, 10 down the left; the columns are labelled yz in Gray order 00, 01, 11, 10 across the top; each of the sixteen cells carries its minterm number m0 through m15. The four corner cells are tinted and annotated as one legal group of four — wrap left-right and top-bottom, reading x-prime-z-prime. Right panel: the census of map sizes — four cells on two variables, eight on three, sixteen on four — the legal group sizes one, two, four, eight, sixteen, and the corner reading, with a badge stating the map is a torus. A strip beneath describes the Gray cycle on both axes and the torus wrap.',
      ),
    },
    {
      kind: 'table',
      caption: 'The map census — the furniture the whole method runs on. Read the columns together: the variables fix the cells (the truth table\u2019s rows, folded), the Gray code fixes the axes (one bit per step, seam included), and the group census fixes what the eye may ring: powers of two only. The four-variable row is the exam register\u2019s ceiling — five-variable maps exist (two sixteen-cell sheets side by side) but the eye loses its grip there, which is where the tabular methods take over.',
      head: ['variables', 'cells', 'the axes', 'legal groups'],
      rows: [
        ['2', '4 — a 2 by 2 map', '$x$ rows, $y$ columns', '1, 2, 4'],
        ['3', '8 — 2 by 4', '$x$ rows, $yz$ Gray columns', '1, 2, 4, 8'],
        ['4', '16 — 4 by 4', '$wx$ Gray rows, $yz$ Gray columns', '1, 2, 4, 8, 16'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 3. THE PINNED REGISTERS                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Pinned Registers' },
    {
      kind: 'para',
      text: 'Now the two registers the whole lesson audits, both engine-pinned before a word of prose existed. The first is the quad $m(1, 3, 5, 7)$ — the function whose minterm list is exactly the odd indices. Read the list in binary and the structure announces itself: $m1 = 001$, $m3 = 011$, $m5 = 101$, $m7 = 111$ — every one of them carries $z = 1$. The other two variables run through all four combinations, $x$ taking 0 and 1, $y$ taking 0 and 1, while $z$ never moves. So the function is simply $z$: true exactly when the third bit is set. The canonical form the DNF theorem builds is honest and heavy — $x\'y\'z + x\'yz + xy\'z + xyz$, four minterms, twelve literals — and the map collapses it in one look, because those four cells are the middle two columns of both rows: one legal group of four, $x$ varying, $y$ varying, $z$ fixed at 1, the single literal $z$ left standing. Twelve literals to one is the strongest collapse this chapter owns, and Figure F3 walks it cell by cell.',
    },
    {
      kind: 'example',
      title: 'Illustration — the quad read off the map in five moves',
      steps: [
        'Mark the ON cells: $m1$ (001), $m3$ (011), $m5$ (101) and $m7$ (111) — on the eight-cell map these are the two middle columns, both rows.',
        'Look for the largest legal block: the four marked cells form a 2-by-2 rectangle — rows $x = 0$ and $x = 1$, columns $yz = 01$ and $yz = 11$ — a legal group of four.',
        'Read the constant literals: $z$ holds 1 across the whole group (both columns carry $z = 1$) — the term keeps $z$.',
        'Drop the varying literals: $x$ takes both values across the rows and $y$ takes both values across the columns — both dropped.',
        'Hence the reading: the group is the single term $z$, and the engine agrees — the quad function equals $z$ on all eight input triples; twelve literals have become one.',
      ],
      answer: 'The quad $m(1, 3, 5, 7)$ is the middle two columns, both rows: one group of four with $x$ varying, $y$ varying, $z$ fixed at 1 — it reads $z$, the twelve-literal canonical form collapsing to one literal.',
    },
    {
      kind: 'figure',
      caption: 'The pinned quad, grouped. Left — the eight-cell map with $m1$, $m3$, $m5$, $m7$ filled and the group of four ringed: both rows ($x$ varies), the middle two columns ($y$ varies), $z$ fixed at 1 — the group reads $z$. Right — the reading: BEFORE, the canonical $x′y′z + x′yz + xy′z + xyz$ — 4 minterms, 12 literals; AFTER, $z$ — 1 term, 1 literal; the collapse 12 to 1; the engine pin: $m(1, 3, 5, 7) = z$ on all eight triples.',
      svg: dm803F3(
        'The pinned quad m(1, 3, 5, 7) on the eight-cell map: the four ON cells ringed as one group, reading the single literal z',
        'Left panel: the eight-cell map with the Gray axes; the four cells m1, m3, m5 and m7 are filled and ringed by one orange rectangle covering the two middle columns of both rows, annotated that x varies and y varies while z is fixed at 1. Right panel: the reading — the canonical four-minterm twelve-literal form before, the single literal z after, the collapse badge twelve to one, and the engine pin that the quad function equals z on all eight triples. A strip beneath restates the reading rule and the term-by-term algebra collapse.',
      ),
    },
    {
      kind: 'para',
      text: 'Price the collapse, because the numbers are the lesson\u2019s honest advertisement. The canonical circuit: four 3-input AND gates (one per minterm) feeding one 4-input OR — five gates, twelve input pins, and a designer paid for every one of them. The minimized circuit: $z$ — no gates at all, one wire from the third input to the output. The same function, the same eight-row truth table, one twelfth of the literal bill and none of the gate bill. This is not a trick register; it is the shape real functions wear whenever one variable dominates, and the K-map is the instrument that finds the shape automatically. The engine pinned both ends of the collapse before the prose: the quad function and the bare literal $z$ agree on all eight input triples, and the L2 exercise performs the same collapse by pure algebra — $x\'y\'z + x\'yz = x\'z$, then $xy\'z + xyz = xz$, then $x\'z + xz = z$ — three merges the map sees in a single glance.',
    },
    {
      kind: 'para',
      text: 'The second register is subtler and richer: the majority function $m(3, 5, 6, 7)$, true exactly when at least two of $x$, $y$, $z$ are 1 — the vote of three, the tiebreaker that fires when a majority agrees. It is a function the reader has already met without the name: 8.2\u2019s full adder produced its carry-out as $xy + c_{in}(x \\oplus y)$, and that expression IS the majority of $x$, $y$, $c_{in}$ — when the two operand bits agree the carry follows them, and when they disagree the carry follows the incoming bit; either way, two out of three decide. The map method re-derives the same function in its pure AND\u2013OR form. Mark the ON cells — $m3 = 011$, $m5 = 101$, $m6 = 110$, $m7 = 111$, the inputs with at least two 1s — and hunt for groups: no group of four exists, because the four cells hold no 2-by-2 rectangle ($m3$ sits alone in the top row). The best legal groups are three pairs: $m3 + m7$ (the column $yz = 11$) reading $yz$; $m5 + m7$ (the row $x = 1$, columns 01 and 11) reading $xz$; $m6 + m7$ (the row $x = 1$, columns 11 and 10) reading $xy$. Three terms, six literals, all three pairs overlapping at $m7$ — and that overlap is not waste but necessity: each pair owns one cell no other pair covers.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The majority function (the pinned register)',
      text: 'The MAJORITY FUNCTION on three inputs is $M(x, y, z) = m(3, 5, 6, 7)$ — true exactly when at least two of $x$, $y$, $z$ are 1. Thus its minimal DNF is $xy + xz + yz$ — three terms, six literals: each term is the vote of one pair, and a pair that agrees carries the output regardless of the third bit. The engine\u2019s exhaustive audit pins the minimality: the function has exactly 7 implicants — the three 2-literal primes $xy$, $xz$, $yz$ plus the four minterms — and among all DNFs buildable from them, the minimum-literal one uses exactly 6 literals and the minimum term count is 3: no two-term DNF computes majority. The register is 8.2\u2019s carry-out wearing its vote: the full adder\u2019s carry IS the majority of its three input bits.',
    },
    {
      kind: 'example',
      title: 'Illustration — the majority covered on the map',
      steps: [
        'Mark the ON cells: $m3$ (011), $m5$ (101), $m6$ (110), $m7$ (111) — the inputs with two or more 1s.',
        'Hunt for a quad: no 2-by-2 rectangle holds these four cells — $m3$ sits in the top row, the other three in the bottom — so the largest legal groups are pairs.',
        'Take the three pairs: $m3 + m7$ (column $yz = 11$, both rows) reads $yz$ — $x$ drops; $m5 + m7$ (row $x = 1$, columns 01 and 11) reads $xz$ — $y$ drops; $m6 + m7$ (row $x = 1$, columns 11 and 10) reads $xy$ — $z$ drops.',
        'Check the coverage: $m3$ only $yz$ covers; $m5$ only $xz$; $m6$ only $xy$; $m7$ all three — every ON cell is covered, so all three terms must stay.',
        'Verify on the semantics: $(x, y, z) = (1, 1, 0)$ gives $xy = 1$ — true, two of three; $(0, 1, 0)$ gives all three terms 0 — false, one of three. The vote reads correctly.',
      ],
      answer: 'No quad exists, so the majority reads as three pairs: $xy + xz + yz$ — three terms, six literals, each pair owning one vote, with $m7$ triply covered because all three pairs agree when all inputs are 1.',
    },
    {
      kind: 'figure',
      caption: 'The majority function on the map. Left — $m3$, $m5$, $m6$, $m7$ filled; three rings: $yz$ ($m3 + m7$, the column $yz = 11$, green), $xz$ ($m5 + m7$, row $x = 1$ across columns 01 and 11, teal), $xy$ ($m6 + m7$, row $x = 1$ across columns 11 and 10, orange) — $m7$ wears all three rings. Right — the certificate: the minimal DNF $xy + xz + yz$, 3 terms, 6 literals; the engine audit — 7 implicants (three 2-literal primes plus the four minterms), minimum-literal DNF exactly 6, minimum term count 3, no two-term DNF; the semantics: true exactly when at least two of $x$, $y$, $z$ are 1.',
      svg: dm803F4(
        'The majority function m(3, 5, 6, 7) on the eight-cell map: three overlapping pairs reading xy + xz + yz, with the engine certificate at the right',
        'Left panel: the eight-cell map with cells m3, m5, m6 and m7 filled. Three rings overlap: a green vertical ring on the column yz equals 11 covering m3 and m7; a teal horizontal ring on row x equals 1 covering m5 and m7; an orange horizontal ring on row x equals 1 covering m6 and m7 — with m7 noted as wearing all three rings. Right panel: the certificate — the minimal DNF xy plus xz plus yz, three terms and six literals, the engine audit of seven implicants, the minimum-literal DNF of exactly six, the minimum term count of three with no two-term DNF existing, and the at-least-two-of-three semantics. A strip beneath explains why no quad exists and why the overlap is necessary.',
      ),
    },
    {
      kind: 'table',
      caption: 'The cost census — four registers priced in the cost model of section one. Read the saving column as the method\u2019s whole argument: the same truth table, bought for less. The consensus row is the theorem of this lesson; the quad row is its most dramatic collapse; the majority row is the register whose minimality the engine certified exhaustively; the 8.1 row is the recall that started it.',
      head: ['the register', 'canonical form', 'minimized', 'the saving'],
      rows: [
        ['8.1\u2019s $F = (x + y)z$, $m(3, 5, 7)$', '3 minterms, 9 literals', '$xz + yz$ — 2 terms, 4 literals', '9 pins to 4, and $(x + y)z$ at 2 factored'],
        ['the consensus register $xy + x\'z + yz$', '3 terms, 6 literals', '$xy + x\'z$ — 2 terms, 4 literals', 'one term absorbed, cost 6 pins to 4'],
        ['the quad $m(1, 3, 5, 7)$', '4 minterms, 12 literals', '$z$ — 1 term, 1 literal', '5 gates and 12 pins to 1 wire'],
        ['the majority $m(3, 5, 6, 7)$', '4 minterms, 12 literals', '$xy + xz + yz$ — 3 terms, 6 literals', '5 gates and 12 pins to 4 gates, 9 pins'],
      ],
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Karnaugh 1953, and the method\u2019s formal twin',
      text: 'Maurice Karnaugh, at Bell Labs, published the map in 1953 — “The Map Method for Synthesis of Combinational Logic Circuits” — refining a 1952 chart of Edward Veitch, which itself revived an 1881 diagram of the logician Allan Marquand. The idea older than the silicon: fold the truth table so that adjacency means one bit, and the eye does the algebra. The map\u2019s formal twin arrived in two papers: Willard Van Orman Quine (1952) set out the tabular simplification of truth functions, and Edward J. McCluskey (1956) completed it as the prime-implicant chart — together Quine–McCluskey, the CS shelf\u2019s formal method. The honest note this lesson owes: the K-map IS visual Quine–McCluskey — the groups the eye finds are the prime implicants the algorithm tabulates, and the cover problem is the same problem. The map wins at two, three, four variables because a human can see it; the algorithm wins beyond, where maps sprawl into stacked sheets the eye cannot hold — and in industry the espresso heuristics carry the craft further still. This book teaches the map and names the algorithm; both are one method wearing two interfaces.',
    },
    /* -------------------------------------------------------------- */
    /* 4. PRIME IMPLICANTS AND THE MINIMAL COVER                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Prime Implicants and the Minimal Cover' },
    {
      kind: 'para',
      text: 'The map method has quietly been using a vocabulary it is time to define exactly, because the definitions carry the method\u2019s last and deepest step. A group on the map is a product term; but not every product term that a function tolerates is a group you would draw, and not every group you would draw must appear in the final answer. The word for “a product term the function tolerates” is implicant, and the census of implicants is what turns minimization from a visual knack into a solvable problem. Say it for the majority register: every product term over $x$, $y$, $z$ that never fires on an OFF cell is an implicant of the majority function — the minterms $x\'yz$, $xy\'z$, $xyz\'$, $xyz$ are implicants (each fires on exactly one ON cell), and so are the pairs $yz$ (fires on 011 and 111, both ON), $xz$ (101 and 111) and $xy$ (110 and 111). The engine screened all 27 product terms over three variables — each variable absent, positive or negated — and kept exactly these 7: three two-literal terms plus the four minterms. That census, 7 implicants, is the raw material of the cover problem.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Implicant',
      text: 'A product term $P$ is an IMPLICANT of a function $f$ when $P = 1$ forces $f = 1$ — that is, $P$ never fires on an input where $f$ is 0. Thus every minterm of $f$ is an implicant (it fires on one ON cell), and every legal group on the K-map reads an implicant (the group\u2019s term fires on all the group\u2019s cells, and they are all ON). Hence the engine census on the majority function: screening every product term over $x$, $y$, $z$ — 27 candidates, each variable absent, positive or negated — leaves exactly 7 implicants: the three 2-literal pairs $xy$, $xz$, $yz$ and the four minterms $x\'yz$, $xy\'z$, $xyz\'$, $xyz$. An implicant with a literal dropped covers more cells; the license to drop is exactly the implication.',
    },
    {
      kind: 'para',
      text: 'Among implicants, the ones worth drawing are the maximal ones — the terms so large that no literal can be dropped without breaking the implication. These are the prime implicants, and on the map they are exactly the largest legal groups: a group you cannot extend to a bigger legal block. The majority\u2019s census makes the definition concrete. The minterms are implicants but not prime: $xyz$ fires only on 111, and dropping any literal widens it to a pair that still implies the function — $xyz$ sits inside $xy$, inside $xz$, inside $yz$. The pairs are prime: $xy$ covers 110 and 111, and dropping $x$ or $y$ widens it to a term that fires on an OFF cell ($y$ alone fires on 011 and 010, and 010 is OFF; $x$ alone fires on 100, OFF) — no literal leaves, so $xy$ is maximal. So the census stratifies: 3 prime implicants above, 4 minterms below, 7 implicants in all, every non-prime implicant sitting inside at least one prime. Figure F8 lays the census out as the table-figure the engine pinned.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Prime implicant',
      text: 'An implicant $P$ of $f$ is a PRIME IMPLICANT when no literal can be dropped from $P$ and the result still implies $f$ — that is, $P$ is not contained in any strictly larger implicant. Thus on the K-map the prime implicants are exactly the groups that cannot be enlarged: the largest legal blocks of ON cells. The majority function\u2019s primes are the three pairs $xy$ (cells $m6, m7$), $xz$ ($m5, m7$) and $yz$ ($m3, m7$) — each cannot grow: every attempted enlargement meets an OFF cell. Hence the full census, engine-pinned: 7 implicants — the 3 two-literal primes plus the 4 minterms — with every minterm contained in a prime. A prime implicant is a CANDIDATE for the answer, nothing more: which candidates the answer actually needs is the cover problem, next.',
    },
    {
      kind: 'figure',
      caption: 'The implicant census — the majority\u2019s seven implicants. Top left — the map with the three prime pairs ringed: $yz$ ($m3 + m7$), $xz$ ($m5 + m7$), $xy$ ($m6 + m7$). Top right — the census table: the three primes at 2 literals each, marked used in the minimal cover; the four minterms at 3 literals each, marked inside their primes — $x′yz$ inside $yz$, $xy′z$ inside $xz$, $xyz′$ inside $xy$, $xyz$ inside all three. The engine screened all 27 product terms over three variables and kept the 7 that imply the function; the certificate: the minimum-literal DNF uses exactly 6 literals, the minimum term count is 3.',
      svg: dm803F8(
        'The seven implicants of the majority function as a census table-figure: three primes marked used, four minterms marked contained',
        'Top left: the eight-cell map with cells m3, m5, m6, m7 filled and the three prime pairs ringed in green, teal and orange. Top right: a seven-row census table with columns implicant, literal count, cells covered, and prime status — the three two-literal primes marked prime and used, the four three-literal minterms marked inside yz, inside xz, inside xy and inside all three. A strip beneath states the engine method: 27 candidate product terms screened, 7 implicants kept, and the exhaustive certificate of a minimum-literal DNF of exactly six literals and a minimum term count of three.',
      ),
    },
    {
      kind: 'para',
      text: 'The cover problem is the last step, and it is a genuine problem — a choice, not a reflex. Given the primes, choose a subfamily whose union of covered cells contains every ON cell, and among all such covers prefer the fewest terms and then the fewest literals. Two facts discipline the choice. First, some primes are forced: whenever an ON cell is covered by exactly one prime, that prime is essential — it must appear in every cover, because nothing else reaches its cell. On the majority the essentials are all three primes — $m3$ is reached only by $yz$, $m5$ only by $xz$, $m6$ only by $xy$ — so the cover is forced before any choosing begins: $xy + xz + yz$, three terms, six literals. Second, a prime need not be used: on the S3 register ($m(3, 4, 5, 7)$, an exercise) the prime $xz$ is legal, maximal and yet redundant, because the essentials $yz$ and $xy\'$ already cover every cell it would reach. Primality is candidacy; the cover problem is the election.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The minimal cover, engine-certified',
      text: 'For the majority function $m(3, 5, 6, 7)$: the minimum-literal DNF uses EXACTLY 6 LITERALS, and the minimum term count is EXACTLY 3 — no two-term DNF computes majority. Thus $xy + xz + yz$ is not merely a good reading of the map; it is the optimum of the whole DNF world for this function. The engine\u2019s certificate: enumerate every product term (27 candidates), keep the 7 implicants, then test every DNF buildable from those implicants — every subfamily from one to five terms — and among the ones whose coverage is exact, take the least literal count: the answer is 6, achieved by the three primes. All three primes are essential ($m3$ only $yz$ reaches, $m5$ only $xz$, $m6$ only $xy$), so the optimum is also the forced answer — the map\u2019s visual conclusion and the engine\u2019s exhaustive one coincide.',
    },
    {
      kind: 'para',
      text: 'Stand back and the method\u2019s two halves fit together as one algorithm. The grouping half — find the primes — is what the map does by eye: largest legal blocks first, each one a candidate term. The cover half — choose among the primes — is what the reading does by discipline: essentials first, then the audit that every ON cell is covered, then the pruning of redundant terms. Quine–McCluskey runs the identical two halves in tables: the combining pass tabulates the primes systematically (all pairs of minterms differing in one bit, then all quads, and so on), and the prime implicant chart solves the cover problem — the very chart McCluskey completed in 1956. The engine of this chapter is the same two halves again, run exhaustively and honestly: it screened the 27 candidates to the 7 implicants and tested every subfamily to five terms. The lesson\u2019s claim, now earned rather than asserted: for three and four variables, the eye on the map reaches the same optimum as the machine on the tables — and at L6 the exercise asks you to prove the sharpest single fact of the register by the engine\u2019s own argument, that no two-term DNF computes majority.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE ABSTRACT BOOLEAN ALGEBRA                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Abstract Boolean Algebra' },
    {
      kind: 'para',
      text: 'Zoom out, because the chapter\u2019s subject is bigger than its notation. For three lessons the algebra has lived on the two-element set $\\{0, 1\\}$ with the three operations AND, OR, NOT — 8.1 audited its law census exhaustively, 8.2 wired it into gates, and this lesson has been moving terms around inside it. But look at what the laws themselves require: identity, domination, idempotence, complements, commutativity, associativity, both distributive laws, both absorptions, De Morgan in both directions. Nothing in that list mentions bits, voltages or truth tables. Any set with two suitable operations, a complement and two constants satisfying those laws is a Boolean algebra — and the two-element world, the entire subject of this chapter, is simply the smallest one: the atom, THE building block, as the engine\u2019s pin names it. The honest doorstep question: what do the other Boolean algebras look like? The answer is one of the subject\u2019s most satisfying theorems, and this section builds up to it on the smallest possible example.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Boolean algebra (the abstract object)',
      text: 'A BOOLEAN ALGEBRA is a set $B$ with two binary operations (join $+$ and meet $\\cdot$), one unary operation (complement $\'$) and two constants ($0$ and $1$), satisfying the law census this chapter audited in 8.1: identity, domination, idempotence, complement, commutativity, associativity, BOTH distributive laws, BOTH absorptions, De Morgan in both directions, and double negation. Thus the two-element set $\\{0, 1\\}$ with AND, OR, NOT is a Boolean algebra — the smallest one, the building block — and, the section\u2019s project, so is the powerset of any set with union, intersection and complement. The abstract theory — proving theorems about all Boolean algebras at once — belongs to abstract algebra, named here as a door; this book\u2019s work is the two concrete mirrors the definition admits.',
    },
    {
      kind: 'para',
      text: 'The smallest non-trivial example beyond the bits, and the one the engine pins, is the four-element algebra: the powerset of $\\{a, b\\}$. Take the four sets $\\emptyset$, $\\{a\\}$, $\\{b\\}$, $\\{a, b\\}$ and read the operations as sets: OR becomes union — $\\{a\\} \\cup \\{b\\} = \\{a, b\\}$, the join that plays OR; AND becomes intersection — $\\{a\\} \\cap \\{b\\} = \\emptyset$, the meet that plays AND; NOT becomes complement — $\\{a\\}\' = \\{b\\}$, the flip that plays NOT, since the complement within $\\{a, b\\}$ exchanges the two singleton sets. The constants land on the extremes: $\\emptyset$ plays 0 (nothing is in it) and $\\{a, b\\}$ plays 1 (everything is in it). Now audit the laws: complement reads $\\{a\\} \\cup \\{a\\}\' = \\{a, b\\}$ — the top, as $x + x\' = 1$ demands; De Morgan reads $(\\{a\\} \\cup \\{b\\})\' = \\emptyset = \\{a\\}\' \\cap \\{b\\}\'$; absorption reads $\\{a\\} \\cup (\\{a\\} \\cap \\{b\\}) = \\{a\\}$; both distributive laws hold, verifiable in one line each on the four-element world. Every law 8.1 proved on bits holds on these four sets, word for word — Figure F7 draws the whole structure as a lattice with the three operations at its three directions.',
    },
    {
      kind: 'figure',
      caption: 'The four-element algebra — the powerset of {a, b} as a lattice. Left — the Hasse diagram: {a, b} at the top (playing 1), ∅ at the bottom (playing 0), the two singletons between; JOIN — OR — runs upward ({a} ∪ {b} = {a, b}), MEET — AND — runs downward ({a} ∩ {b} = ∅), COMPLEMENT — NOT — flips sideways ({a}′ = {b}); the top and bottom laws X ∪ X′ = {a, b} and X ∩ X′ = ∅, absorption and De Morgan verified on sets. Right — the correspondence: OR + ↔ union, AND · ↔ intersection, NOT ′ ↔ complement, 0 ↔ ∅, 1 ↔ {a, b}; the census |P({a, b})| = 4 = 2²; Stone (1936) named: every finite Boolean algebra is a powerset algebra.',
      svg: dm803F7(
        'The powerset of {a, b} drawn as a lattice: union as OR, intersection as AND, complement as NOT, with the correspondence table and Stone\u2019s theorem named',
        'Left panel: a four-element lattice — the set a-comma-b at the top in an amber chip, the singletons a and b in green chips in the middle, the empty set in a teal chip at the bottom. Green edges connect through the levels; orange arrows run upward labelled join, OR, union of a and b; teal arrows run downward labelled meet, AND, intersection of a and b; a red double arrow runs horizontally labelled complement, NOT, the prime of a is b. Side notes verify the top plays 1, the bottom plays 0, absorption, De Morgan and the distributive laws on sets. Right panel: the correspondence table — OR to union, AND to intersection, NOT to complement, 0 to the empty set, 1 to the full set — plus the census that the powerset of a two-element set has four elements, the sizes two, four, eight, sixteen, and Stone named with every finite Boolean algebra a powerset algebra. A strip beneath ties the two-element algebra to the n equals one case.',
      ),
    },
    {
      kind: 'table',
      caption: 'The powerset correspondence — one algebra, two mirrors. Every row reads the same law in the bit register this chapter has used throughout and in the set register of the four-element algebra; the two columns are isomorphic, which is the small case of Stone\u2019s theorem. Set Theory owns the set column\u2019s full theory — named, cross-referenced, never re-taught here.',
      head: ['the bit world', 'the set world (powerset of {a, b})'],
      rows: [
        ['the values 0 and 1', '$\\emptyset$ and $\\{a, b\\}$'],
        ['OR: $x + y$', 'union: $X \\cup Y$'],
        ['AND: $x \\cdot y$', 'intersection: $X \\cap Y$'],
        ['NOT: $x\'$', 'complement within $\\{a, b\\}$: $\\{a\\}\' = \\{b\\}$'],
        ['complement laws: $x + x\' = 1$, $x \\cdot x\' = 0$', '$X \\cup X\' = \\{a, b\\}$, $X \\cap X\' = \\emptyset$'],
        ['De Morgan: $(xy)\' = x\' + y\'$', '($(X \\cap Y)\'] = X\' \\cup Y\'$)'],
      ],
    },
    {
      kind: 'para',
      text: 'The element census generalizes by one law: the powerset of an $n$-element set carries $2^n$ elements — 2 on the singleton, 4 on the two-element set just drawn, 8 on a three-element set, 16 on a four-element set — and every one of these powersets is a Boolean algebra under union, intersection and complement. So Boolean algebras come in the sizes 2, 4, 8, 16 — and, the punchline below, in no other finite sizes at all. One more mirror deserves naming before the theorem, because it is the census 8.1 already computed: the set of all Boolean functions on $n$ variables is ITSELF a Boolean algebra, with OR, AND and NOT applied pointwise — on two variables that is the 16 functions of the function census, a sixteen-element algebra whose atoms are the four minterms. The function world, the set world and the bit world are three mirrors of one structure, and the theorem that says so is Stone\u2019s.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Stone\u2019s representation theorem (named)',
      text: 'Every finite Boolean algebra is isomorphic to the powerset algebra of some finite set — a copy of some $\\mathcal{P}(S)$ with union, intersection and complement. Marshall Stone proved the representation theorem in 1936, in the general (infinite) setting where the powerset must be read through its topological closure; the finite statement is the doorstep version, and it is exact: the algebra has $2^n$ elements precisely because it IS the powerset of an $n$-element set — its atoms — and the census 2, 4, 8, 16 is forced, with no other finite sizes occurring. Thus the two-element algebra of this whole chapter is the powerset of a one-element set — THE building block — and every finite Boolean algebra, however abstractly given, is secretly a family of sets closed under union, intersection and complement. The bridge from abstract algebra to sets, named; the set theory itself belongs to Set Theory, cross-referenced.',
    },
    {
      kind: 'para',
      text: 'The chapter\u2019s arc through the library can now be drawn honestly, because the abstraction names its own neighbours. Claude Shannon, in his 1937 master\u2019s thesis and 1938 paper, applied this exact algebra to switching circuits — the bridge 8.2 walked in hardware, twenty years before Karnaugh folded its truth tables into maps. Mathematical Logic owns the propositional calculus this algebra serves: the same laws, read as equivalence of propositions, are its subject, and the cross-reference is by name. Set Theory owns the powerset mirror — the union-and-intersection half of the correspondence table is its daily language, and Stone\u2019s theorem is the bridge between the shelves. Abstract algebra owns the general theory of Boolean algebras and the proof of the representation theorem in full. And Digital Logic Design owns everything downstream of the minimal form — the two-level circuit craft, the hazards, the timing, the PLA-style realization of a sum of products in silicon. This chapter\u2019s three lessons have walked one continuous line — the algebra, the silicon, the minimization — and the abstraction at the end is the same line seen from above: one structure, many mirrors, and a theorem naming them all the same.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'Digital logic is a heavyweight on the GATE CS register, and this lesson owns the register\u2019s minimization items — few topics sell more marks per minute of preparation, because the questions reduce to laws and censuses this lesson has already pinned, boxed, and audited. The three favourite costumes, in order of frequency: the K-map reading item (a map given or a minterm list to plot; produce the groups and the minimal DNF — the quad, the majority, the corners); the minimal DNF cost item (which expression is minimal, and why the near-misses fail); and the consensus costume (spot the absorbed term in a three-term sum). Every distractor in the family is imported from a wrong register — the Gray order misread as counting order, a three-cell group offered as legal, the wrap forgotten, a two-term forgery offered against the majority\u2019s certified three-term minimum. The callout prices all three costumes with numbers already pinned; the exercise ladder drills them at levels four and five; the L6 summit asks for the two proofs that make the item un-forgeable.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) THE K-MAP READING ITEM. Given $F = m(1, 3, 5, 7)$ on the eight-cell map: the four ON cells are the middle two columns, both rows — one group of four, $x$ and $y$ varying, $z$ fixed at 1 — and the minimal DNF is $z$: 1 term, 1 literal, from the canonical 4 minterms and 12 literals. The distractors offer $x\'$ (imports the wrong variable: $x$ varies across the group), $xz + yz$ (a legal two-pair cover at 4 literals — not minimal), and “no group of four exists” (the quad IS the two middle columns). (2) THE MINIMAL DNF ITEM. The majority $m(3, 5, 6, 7)$ reads $xy + xz + yz$ — 3 terms, 6 literals — and the engine certifies the minimum: 7 implicants, minimum-literal DNF exactly 6, minimum term count 3. The distractors offer $xy + xz$ (misses $m3$: on 011 both terms are 0), $x + y + z$ (fires on $m1 = 001$, where only one input is 1 — the majority is false there), and $xy + xz + yz + xyz$ (the fourth term is absorbed — $xyz$ lies inside $xy$; the consensus theorem deletes it). (3) THE CONSENSUS COSTUME. Simplify $xy + x\'z + yz$: the $yz$ term is the consensus of the other two (drop the opposed pair $x, x\'$), so the expression is $xy + x\'z$ — 2 terms, 4 literals, identical on all eight inputs. The distractor keeps the $yz$ term (it “looks needed” on the rows where it fires) — but on those very rows one of the survivors already fires: on 011, $x\'z = 1$; on 111, $xy = 1$. And on the sixteen-cell register, the four corners $m(0, 2, 8, 10)$ are one group reading $x\'z\'$ — the wrap both directions, the trap that costs the unpractised a whole item. Check the group census, price the literals, and the distractors die on contact.',
    },
    {
      kind: 'para',
      text: 'Name the arc, because the exam\u2019s last question is always the placement question — which shelf owns which machine — and this lesson closes the book\u2019s eighth chapter. Lesson 8.1 owned the algebra: the laws, the duality, the canonical forms. Lesson 8.2 owned the silicon: the gates, the adders, the multiplexer, NAND completeness. This lesson owned the craft: the consensus theorem, the Karnaugh map, the prime implicants and the cover, and the abstraction underneath — the two-element building block, the powerset correspondence, Stone\u2019s theorem named. The chapter\u2019s own closing line is the book\u2019s: the eighth chapter is the computer-science doorstep in its most concrete form, and the next doors stand open — chapter 9, the machines, where the combinational world of this chapter meets state and time; and chapter 10, the synthesis, where the threads of the whole book are drawn into one weave. The library\u2019s neighbours keep their standing contracts: Digital Logic Design owns the hardware depth beyond this doorstep, Mathematical Logic owns the proof theory, Set Theory owns the powerset mirror this lesson completed. The algebra, the silicon, and now the minimal form: the reader owns all three, and the machines are next.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 3, 4, 1]                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the minimization world, censused',
      items: [
        {
          q: 'The engine verified $xy + x\'z + yz = xy + x\'z$ on all eight input triples. Which term is absorbed, and why is deleting it safe?',
          options: [
            '$yz$ — it is the consensus of $xy$ and $x\'z$: whenever $yz = 1$, either $x = 1$ makes $xy = 1$ or $x = 0$ makes $x\'z = 1$, so the two-term sum already covers it',
            '$xy$ — the largest term always absorbs the smallest, and $xy$ is redundant against $yz$',
            '$x\'z$ — any term carrying a complemented variable is redundant by the complement law',
            'all three terms — the expression collapses to the single literal $y$, the variable the three share',
            'none — the theorem is a duality principle, not a reduction, so no term may be deleted',
          ],
          answer: 0,
          explain: 'The absorbed term is $yz$, the CONSENSUS of the other two — drop the opposed pair $x, x\'$ and multiply what is left — so option (a). When $yz = 1$, both $y$ and $z$ are 1; then $x = 1$ sends $xy = 1$ and $x = 0$ sends $x\'z = 1$, so the two-term sum fires on exactly those rows. Option (b) breaks on $(1, 1, 0)$: $xy = 1$ there but $x\'z + yz = 0$, so deleting $xy$ moves the function. Option (c) breaks on $(0, 0, 1)$: $x\'z = 1$ there but $xy + yz = 0$. Option (d) invents a constant: the expression is 0 on $(0, 0, 0)$, so it cannot collapse to $y$. Option (e) misreads the theorem: it IS a reduction — 3 terms and 6 literals fall to 2 terms and 4 literals, the engine\u2019s eight-row audit the certificate.',
        },
        {
          q: 'The pinned quad $m(1, 3, 5, 7)$, drawn on the eight-cell map, minimizes to what — and what is the collapse?',
          options: [
            '$x\'$ — every minterm of the quad carries $x = 0$',
            '$z$ — every minterm carries $z = 1$, and the four-cell group drops both $x$ and $y$: twelve literals collapse to one',
            '$xy + x\'y$ — the two column pairs, read as two terms',
            '$y + z$ — one literal per merged variable, the row and column merges together',
            'the canonical four-minterm DNF — no group of four exists on this map',
          ],
          answer: 1,
          explain: 'The minterm list reads $m1 = 001$, $m3 = 011$, $m5 = 101$, $m7 = 111$ — $z = 1$ in every index, and the four cells are the middle two columns of both rows: one group of four with $x$ varying, $y$ varying, $z$ fixed, reading the single literal $z$ — option (b). Option (a) imports the wrong variable: $m5$ and $m7$ carry $x = 1$. Option (c) computes the wrong function: $xy$ covers $m6, m7$ and $x\'y$ covers $m2, m3$ — the cells 110 and 010 are OFF. Option (d) fires off-register: $y$ alone covers $m2$ (010), where the quad is 0. Option (e) denies the visible: the quad IS the middle two columns, and the engine pinned the identity $m(1, 3, 5, 7) = z$ on all eight triples.',
        },
        {
          q: 'The majority function $m(3, 5, 6, 7)$ — true exactly when at least two of $x$, $y$, $z$ are 1 — reads off the map as which minimal DNF, with what certificate?',
          options: [
            '$xy + xz$ — two terms, four literals: the smallest cover the map allows',
            '$x + y + z$ — one literal per variable, the vote in its plainest form',
            '$xyz$ — the single minterm all three pairs share',
            '$xy + xz + yz$ — three terms, six literals; the engine\u2019s exhaustive audit: 7 implicants, minimum-literal DNF exactly 6, minimum term count 3',
            '$xy + xz + yz + xyz$ — the fourth minterm must appear or cell $m7$ is uncovered',
          ],
          answer: 3,
          explain: 'Three pairs, three terms: $m3 + m7$ reads $yz$, $m5 + m7$ reads $xz$, $m6 + m7$ reads $xy$ — and the engine certified the minimum at exactly 6 literals and 3 terms — option (d). Option (a) misses $m3$: on input 011 both $xy$ and $xz$ are 0, yet majority(0, 1, 1) = 1 — two votes must count. Option (b) fires on $m1 = 001$: $x + y + z = 1$ there, but one vote out of three is not a majority. Option (c) fires only on $m7$, leaving 011, 101 and 110 uncovered. Option (e) adds the absorbed term: $xyz$ lies inside $xy$ ($xy + xyz = xy(1 + z) = xy$), so $m7$ is already triply covered — the consensus theorem deletes the fourth term, and the engine\u2019s census of 7 implicants prices it as inside all three primes.',
        },
        {
          q: 'Which groups are legal on a Karnaugh map, and what does the left edge do?',
          options: [
            'any rectangle of ON cells, any size — three-cell and six-cell blocks included, since rectangles are what the eye can ring',
            'rows only — vertical groups are forbidden because the Gray code runs along the columns',
            'groups of 1, 2, 4, 8, 16 — but the map is flat: the left edge never touches the right',
            'exactly 2 or exactly 4 cells — single cells and eight-cell groups are both illegal',
            'groups of 1, 2, 4, 8, 16 only — the powers of two — and the left column pairs with the right: the map is a cylinder',
          ],
          answer: 4,
          explain: 'Each doubling of a legal group drops exactly one literal — $A(B\' + B) = A$ — so only the powers of two occur; and the Gray cycle makes the outer columns differ in one bit ($00$ and $10$ differ in $y$ alone), so the left column pairs with the right on the cylinder — option (e). Option (a) fails on arithmetic: a three-cell group would have to drop one literal across two cells and another across the third — a half-literal the algebra cannot supply. Option (b) contradicts the pinned register: the majority\u2019s $yz$ pair ($m3 + m7$) is vertical, spanning both rows. Option (c) forgets the wrap: $m0 + m2 = x\'z\'$ is a legal seam pair, the register of Figure F6. Option (d) outlaws the singleton, but a single ON cell is a legal (if expensive) group of one — the minterm itself — and the eight-cell group on the sixteen-cell map is legal, reading one literal.',
        },
        {
          q: 'The four-element Boolean algebra is best drawn as which structure — and what does Stone\u2019s representation theorem say?',
          options: [
            'the integers 0, 1, 2, 3 with addition and multiplication mod 4 — Stone: every algebra is a ring',
            'the powerset of {a, b} — union as OR, intersection as AND, complement as NOT — and Stone: every finite Boolean algebra is a powerset algebra',
            'the four minterms of two variables — Stone: every Boolean algebra is a truth table in disguise',
            'the integers with max and min — Stone: every Boolean algebra is totally ordered',
            'the two-element algebra used twice — Stone: the two-element algebra is the only one that exists',
          ],
          answer: 1,
          explain: 'The four-element algebra is $\\mathcal{P}(\\{a, b\\}) = \\{\\emptyset, \\{a\\}, \\{b\\}, \\{a, b\\}\\}$: union plays OR ($\\{a\\} \\cup \\{b\\} = \\{a, b\\}$), intersection plays AND ($\\{a\\} \\cap \\{b\\} = \\emptyset$), complement plays NOT ($\\{a\\}\' = \\{b\\}$), and Stone\u2019s theorem says every finite Boolean algebra is such a powerset algebra — option (b), with the census 2, 4, 8, 16 forced as the powerset sizes. Option (a) has no complements: nothing in mod-4 arithmetic makes $x + y = 1$ and $xy = 0$ hold for every pair. Option (c) confuses the atoms with the algebra: the four minterms are the atoms of the sixteen-element algebra of functions on two variables, and they are not closed under OR ($m1 + m3$ is the function $m(1, 3)$, not a minterm). Option (d) has no complements either: max and min on integers leave $2$ with no partner making the pair into $0$ and $1$. Option (e) denies the census: algebras of every size $2^n$ exist, and $\\mathcal{P}(\\{a, b\\})$ — four elements — is the smallest beyond the bits.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Minimization Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the consensus theorem, verify it by hand on the two input triples $(x, y, z) = (1, 1, 0)$ and $(0, 1, 1)$, and name which term is absorbed and what the consensus term is.',
            solution: [
              'Split the statement: the consensus theorem reads $xy + x\'z + yz = xy + x\'z$ — the $yz$ term is absorbed, and it is the consensus of the two survivors (drop the opposed pair $x, x\'$, keep $y \\cdot z$).',
              'Take $(1, 1, 0)$: $xy = 1$, $x\'z = 0$, $yz = 0$, so the three-term side is $1 + 0 + 0 = 1$ and the two-term side is $1 + 0 = 1$ — agreement.',
              'Take $(0, 1, 1)$ — the row where the absorbed term fires: $xy = 0$, $x\'z = 1$, $yz = 1$, so the three-term side is $0 + 1 + 1 = 1$ and the two-term side is $0 + 1 = 1$ — agreement again, because $x = 0$ makes $x\'z$ carry the row.',
              'Hence the theorem survives its hardest rows, the engine extended the check to all eight triples, and the cost falls from 3 terms and 6 literals to 2 terms and 4 literals.',
            ],
            answer: 'The consensus theorem $xy + x\'z + yz = xy + x\'z$: on $(1, 1, 0)$ both sides equal 1; on $(0, 1, 1)$ both sides equal 1; the $yz$ term is the absorbed consensus of $xy$ and $x\'z$.',
          },
          {
            q: 'Read the map furniture cold: on the eight-cell Karnaugh map (rows $x$; columns $yz = 00, 01, 11, 10$), name the minterm in row $x = 1$, column $yz = 10$; name the two column-neighbours of $m3$; and explain in one sentence why adjacent cells always differ in exactly one bit.',
            solution: [
              'Take the index law: a minterm\u2019s number is $i = 4x + 2y + z$ — the row label supplies $x$, the column label supplies $y$ and $z$.',
              'Check row $x = 1$, column $yz = 10$: $i = 4 + 2 + 0 = 6$ — the cell is $m6$ (input 110).',
              'Take $m3$: its input is 011, so $y = 1$, $z = 1$ — column $yz = 11$; its column-neighbours are column $yz = 01$ (the cell $m1$, input 001) and column $yz = 10$ (the cell $m2$, input 010), one step either way along the Gray cycle.',
              'Hence the one-bit law: the column labels run in Gray order 00, 01, 11, 10, in which every successive pair — and the seam pair 10 with 00 — differs in exactly one bit, and the rows differ in $x$ alone; adjacency in the map IS a one-bit difference, which is the license to merge.',
            ],
            answer: 'Row $x = 1$, column $yz = 10$ holds $m6$ (110); the neighbours of $m3$ (column 11) are $m1$ (column 01) and $m2$ (column 10); Gray order makes every adjacent pair of cells — including the seam — differ in exactly one bit.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Collapse the pinned quad\u2019s canonical form by algebra alone (no map): reduce $x\'y\'z + x\'yz + xy\'z + xyz$ to a single literal, showing every merge.',
            solution: [
              'Split the four minterms into two pairs sharing two literals: the first two both carry $x\'z$, the last two both carry $xz$.',
              'Take the first pair: $x\'y\'z + x\'yz = x\'z(y\' + y) = x\'z$ — the complement law removes $y$.',
              'Take the second pair: $xy\'z + xyz = xz(y\' + y) = xz$ — the same merge one storey up.',
              'Now, combine the results: $x\'z + xz = z(x\' + x) = z$ — the complement law again, now removing $x$.',
              'Hence the collapse: 4 minterms and 12 literals to 1 term and 1 literal — three merges, each one dropping the variable that varied inside the pair, exactly what the map sees in a single glance.',
            ],
            answer: '$x\'y\'z + x\'yz = x\'z$, then $xy\'z + xyz = xz$, then $x\'z + xz = z$: the canonical four-minterm, twelve-literal form collapses to the single literal $z$ — the variable fixed at 1 in every minterm.',
          },
          {
            q: 'The mirror quad: minimize $m(0, 2, 4, 6)$ on the eight-cell map, naming the seam pairs and the wrap-around group the four cells form.',
            solution: [
              'Take the minterm list: $m0 = 000$, $m2 = 010$, $m4 = 100$, $m6 = 110$ — every index is even, so $z = 0$ in all four; the quad is the mirror of the pinned register $m(1, 3, 5, 7)$.',
              'Plot on the map: $m0$ and $m2$ sit in the outer columns of row $x = 0$ (columns $00$ and $10$), $m4$ and $m6$ in the outer columns of row $x = 1$ — the left and right columns, both rows.',
              'Check the seam pairs: $m0 + m2$ differ in $y$ alone (columns 00 and 10) — the pair $x\'z\'$; $m4 + m6$ — the pair $xz\'$; the Gray cycle makes the outer columns legal neighbours through the seam.',
              'Now, the quad: the four cells form one wrap-around group of four — both rows ($x$ varies), the seam columns ($y$ varies), $z$ fixed at 0 — reading the single literal $z\'$.',
              'Hence the collapse: 4 minterms, 12 literals to 1 term, 1 literal — $m(0, 2, 4, 6) = z\'$, and the algebra agrees: $x\'z\' + xz\' = z\'(x\' + x) = z\'$.',
            ],
            answer: '$m(0, 2, 4, 6) = z\'$ — the wrap-around quad: the seam pairs $m0 + m2 = x\'z\'$ and $m4 + m6 = xz\'$ merge through the seam into one group of four (both rows, both outer columns) with $z$ fixed at 0; twelve literals collapse to one.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Minimize the new register $G = m(2, 3, 4, 5)$ on the eight-cell map: find the largest legal groups, write the minimal DNF, name the register your answer describes, and verify it on one ON cell and one OFF cell.',
            solution: [
              'Plot the ON cells: $m2 = 010$ and $m3 = 011$ (row $x = 0$, columns 10 and 11), $m4 = 100$ and $m5 = 101$ (row $x = 1$, columns 00 and 01).',
              'Hunt for a quad: no 2-by-2 block holds these four — the top pair and bottom pair sit in opposite corners of the map, and no seam reading merges them; the largest legal groups are two pairs.',
              'Take the pairs: $m2 + m3$ (row $x = 0$, columns 11 and 10) reads $x\'y$ — $z$ drops; $m4 + m5$ (row $x = 1$, columns 00 and 01) reads $xy\'$ — $z$ drops again.',
              'Hence the DNF: $G = x\'y + xy\'$ — 2 terms, 4 literals — and the register is 8.2\u2019s inequality detector: $x\'y + xy\' = x \\oplus y$, XOR in disjunctive clothing, true exactly when the inputs disagree.',
              'Check the read: $m4$ (100) gives $xy\' = 1$ ✓ and $m1$ (001) gives $x\'y = 0$, $xy\' = 0$ ✓ — the DNF and the minterm census agree on all eight triples, and the checkerboard shape is why no further merge exists.',
            ],
            answer: '$G = x\'y + xy\'$ — two pairs, two terms, four literals: the minimal DNF of $m(2, 3, 4, 5)$, which is the XOR register $x \\oplus y$, the inequality detector of 8.2; no group of four exists.',
            figures: [
              {
                caption: 'Solved on the figure: $G = m(2, 3, 4, 5)$ — the ON cells $m2$, $m3$, $m4$, $m5$ filled; the pair $x′y$ ($m2 + m3$, row $x = 0$, columns 11 and 10) ringed green; the pair $xy′$ ($m4 + m5$, row $x = 1$, columns 00 and 01) ringed orange; no quad exists — the two pairs sit apart, the checkerboard warning. The read: $G = x′y + xy′ = x$ XOR $y$ — 2 terms, 4 literals.',
                svg: dm803S1(),
              },
            ],
          },
          {
            q: 'Walk the majority register $m(3, 5, 6, 7)$ on the map without looking at the section: name each legal pair with its cells and the literal each drops, write the minimal DNF, verify it on $(1, 1, 0)$ and $(0, 1, 0)$, and state the engine\u2019s certificate.',
            solution: [
              'Mark the ON cells: $m3 = 011$, $m5 = 101$, $m6 = 110$, $m7 = 111$ — the inputs with at least two 1s.',
              'Take the three pairs: $m3 + m7$ (column $yz = 11$, both rows) reads $yz$, dropping $x$; $m5 + m7$ (row $x = 1$, columns 01 and 11) reads $xz$, dropping $y$; $m6 + m7$ (row $x = 1$, columns 11 and 10) reads $xy$, dropping $z$.',
              'Check that no quad exists: the four cells hold no 2-by-2 rectangle — $m3$ sits alone in the top row — so the three pairs are the largest legal groups.',
              'Write the DNF and verify: $M = xy + xz + yz$; on $(1, 1, 0)$, $xy = 1$ — true, two of three ✓; on $(0, 1, 0)$, all three terms are 0 — false, one of three ✓.',
              'Hence the certificate, engine-pinned: 7 implicants (the three 2-literal primes plus the four minterms), the minimum-literal DNF uses exactly 6 literals, and the minimum term count is 3 — no two-term DNF computes majority.',
            ],
            answer: 'The pairs $yz$ ($m3 + m7$, $x$ drops), $xz$ ($m5 + m7$, $y$ drops), $xy$ ($m6 + m7$, $z$ drops) give $M = xy + xz + yz$ — 3 terms, 6 literals; true on $(1, 1, 0)$, false on $(0, 1, 0)$; engine certificate: 7 implicants, minimum-literal DNF exactly 6, minimum term count 3.',
          },
          {
            q: 'The new register $F = m(3, 4, 5, 7)$: enumerate all seven implicants, mark the essential primes, choose the minimal cover — and explain why one PRIME implicant does not appear in your answer.',
            solution: [
              'Enumerate the implicants — every product term that never fires on an OFF cell (the OFF cells are $m0, m1, m2, m6$): the pairs $yz$ (covers 011, 111), $xz$ (101, 111) and $xy\'$ (100, 101) are implicants; among the minterms only the four ON ones qualify — $x\'yz$ ($m3$), $xy\'z\'$ ($m4$), $xy\'z$ ($m5$), $xyz$ ($m7$).',
              'Count the census: three primes plus four minterms = 7 implicants — the same census shape as the majority\u2019s seven, on a new register.',
              'Mark the essentials: $m3$ is covered ONLY by $yz$ — essential; $m4$ ONLY by $xy\'$ — essential; $m5$ by $xz$ and $xy\'$; $m7$ by all three.',
              'Choose the cover: the essentials $yz + xy\'$ already cover $\{3, 7\} \\cup \{4, 5\}$ = all four ON cells — the minimal cover is $F = yz + xy\'$, 2 terms, 4 literals.',
              'Hence the honest note: $xz$ is a prime implicant — legal and maximal, no literal drops — yet the cover does not need it, because both of its cells are already covered by essentials; primality is candidacy, not necessity.',
            ],
            answer: 'Seven implicants: primes $yz$, $xz$, $xy\'$ plus minterms $x\'yz$, $xy\'z$, $xy\'z\'$, $xyz$; essentials $yz$ (only cover of $m3$) and $xy\'$ (only cover of $m4$); the minimal cover $F = yz + xy\'$ — 2 terms, 4 literals — and $xz$ stays on the shelf: a prime, but redundant.',
            figures: [
              {
                caption: 'Solved on the figure: the prime cover of $m(3, 4, 5, 7)$ — $yz$ ($m3 + m7$) and $xy′$ ($m4 + m5$) ringed as the essentials; $xz$ ($m5 + m7$) drawn dashed: prime, maximal, unused. $m3$ sits in no other prime (forces $yz$), $m4$ in no other (forces $xy′$); the audit: the essentials already cover all four ON cells — $F = yz + xy′$, 2 terms, 4 literals.',
                svg: dm803S3(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). Given $F = m(1, 3, 5, 7)$ on the eight-cell map, choose the minimal DNF among the offered answers and price the saving against the canonical form: (a) $z$; (b) $x\'z + xz$; (c) $xy + yz$; (d) the four-minterm canonical form; (e) $x\' + z$.',
            solution: [
              'Take the map reading first: the four ON cells — $m1, m3, m5, m7$ — are the middle two columns, both rows: one group of four with $x$ varying, $y$ varying, $z$ fixed at 1.',
              'Check (a): the group reads the single literal $z$ — 1 term, 1 literal; the engine pinned $m(1, 3, 5, 7) = z$ on all eight triples. This is the minimal DNF.',
              'Check (b): $x\'z$ covers $m1, m3$ and $xz$ covers $m5, m7$ — a legal two-pair cover of the same function, but 2 terms and 4 literals: correct, not minimal.',
              'Check (c): $xy$ covers $m6, m7$ — but $m6$ is OFF, so $xy$ is not even an implicant: wrong function. Check (e): $x\' + z$ fires on $m0 = 000$ ($x\' = 1$), an OFF cell: wrong function. Check (d): legal and honest, but 4 terms and 12 literals: the price of refusing to think.',
              'Hence the answer with the price: (a) $z$; the saving is 4 terms to 1, 12 literals to 1, and 5 gates (four 3-input ANDs, one 4-input OR) to none — a wire.',
            ],
            answer: '(a) $z$ — the single group of four (middle two columns, both rows) with $z$ fixed at 1; (b) is a legal 4-literal cover, not minimal; (c) and (e) compute wrong functions; (d) is the 12-literal canonical price; the saving: 12 literals and 5 gates to 1 literal and a wire.',
          },
          {
            q: 'Exam-style (GATE CS register). Simplify $AB + A\'C + BC$ by the consensus theorem: state the theorem in these variable names, name the absorbed term, and verify the deletion on one input triple where the absorbed term fires.',
            solution: [
              'Take the theorem in the given names: $AB + A\'C + BC = AB + A\'C$ — the $BC$ term is the consensus of $AB$ and $A\'C$: drop the opposed pair $A, A\'$, keep $B \\cdot C$.',
              'Check the consensus firing rows — those with $B = C = 1$: $(A, B, C) = (0, 1, 1)$ and $(1, 1, 1)$.',
              'Verify on $(0, 1, 1)$: the three-term side is $0 + 1 + 1 = 1$; the two-term side is $0 + 1 = 1$ — agreement, because $A = 0$ makes $A\'C = 1$. Verify on $(1, 1, 1)$: $1 + 0 + 1 = 1$ and $1 + 0 = 1$ — $A = 1$ makes $AB$ carry it.',
              'Hence the simplification: $AB + A\'C$, 2 terms and 4 literals from 3 terms and 6 — and whenever $BC = 1$, either $A = 1$ (so $AB = 1$) or $A = 0$ (so $A\'C = 1$): the consensus term never adds a row, on all eight triples.',
            ],
            answer: '$AB + A\'C + BC = AB + A\'C$ — the $BC$ term is the consensus of $AB$ and $A\'C$ (drop $A, A\'$); on $(0, 1, 1)$ both sides equal 1 (carried by $A\'C$), on $(1, 1, 1)$ both equal 1 (carried by $AB$): absorbed, 2 terms and 4 literals.',
          },
          {
            q: 'Exam-style (GATE CS register). On the sixteen-cell map, $F(w, x, y, z) = \\sum m(0, 2, 8, 10)$. Find the minimal DNF, say why the group involved is legal, and refute the two-part distractor $w\'x\'z\' + wx\'z\'$.',
            solution: [
              'Plot the minterms: $m0 = 0000$, $m2 = 0010$, $m8 = 1000$, $m10 = 1010$ — the four CORNER cells of the sixteen-cell map: rows $wx = 00$ and $10$, columns $yz = 00$ and $10$.',
              'Check the corner group: rows 00 and 10 differ in $w$ alone, columns 00 and 10 differ in $y$ alone — one bit each — so the four corners form ONE legal group of four, wrapping left-right and top-bottom on the torus.',
              'Read the constants: $w$ varies, $y$ varies, $x = 0$ and $z = 0$ throughout — the group reads $x\'z\'$: 1 term, 2 literals.',
              'Refute the distractor: $w\'x\'z\' + wx\'z\'$ covers the same four cells ($w = 0$ pair: $m0, m2$; $w = 1$ pair: $m8, m10$) — it is correct but 2 terms and 6 literals, refusing the wrap that merges the two pairs into one quad.',
              'Hence the answer: $F = x\'z\'$, verified on $m0$ ($x = 0, z = 0$: $x\'z\' = 1$ ✓) and on $m4 = 0100$ ($x = 1$: $x\'z\' = 0$ ✓, an OFF cell) — the corner quad is the register\u2019s celebrated trap and its celebrated gift.',
            ],
            answer: '$F = x\'z\'$ — the four corners $m0, m2, m8, m10$ are one legal group of four (rows 00 with 10 differ in $w$; columns 00 with 10 differ in $y$; wrap both directions), with $x = 0$ and $z = 0$ throughout; the distractor is a legal two-pair cover at 6 literals, refusing the merge.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register, university depth). Solve the cover problem on the sixteen-cell map: $F(w, x, y, z) = \\sum m(0, 1, 2, 6, 8, 9, 10)$ — find every prime implicant, mark the essential ones, and write the minimal DNF.',
            solution: [
              'Plot the ON cells: $m0, m1, m8, m9$ (rows 00 and 10, columns 00 and 01), $m2, m6$ (rows 00 and 01, column 10), $m10$ (row 10, column 10).',
              'Find the quads: $x\'y\'$ covers $m0, m1, m8, m9$ — rows 00 with 10 (differ in $w$), columns 00 with 01 (differ in $z$): legal, and maximal (no 8-cell block); $x\'z\'$ covers $m0, m2, m8, m10$ — the four corners: legal, maximal.',
              'Find the pairs: $w\'yz\'$ covers $m2, m6$ (rows 00 and 01, column 10: $w = 0$, $y = 1$, $z = 0$) — maximal, since every attempted enlargement meets an OFF cell.',
              'Mark the essentials: $m9$ is covered only by $x\'y\'$; $m6$ only by $w\'yz\'$; $m10$ only by $x\'z\'$ — all three primes are essential, and the cover is forced.',
              'Hence the minimal DNF: $F = x\'y\' + x\'z\' + w\'yz\'$ — 3 terms, 7 literals; check $m1$ (0001): $x\'y\' = 1$ ✓, and $m4$ (0100): all three terms 0 ✓.',
            ],
            answer: 'The primes are $x\'y\'$ ($m0, m1, m8, m9$ — the row wrap), $x\'z\'$ ($m0, m2, m8, m10$ — the corners) and $w\'yz\'$ ($m2, m6$); all three are essential ($m9$, $m6$ and $m10$ each owned by one prime), so $F = x\'y\' + x\'z\' + w\'yz\'$ — 3 terms, 7 literals.',
            figures: [
              {
                caption: 'Solved on the figure: the 16-cell cover of $\\sum m(0, 1, 2, 6, 8, 9, 10)$ — the quad $x′y′$ as the row-wrap rings (rows 00 and 10, columns 00 and 01, green); the corner quad $x′z′$ as the four corner brackets ($m0$, $m2$, $m8$, $m10$, teal); the pair $w′yz′$ ($m2 + m6$, the rightmost column, orange). All three primes essential: $m9$ only $x′y′$, $m6$ only $w′yz′$, $m10$ only $x′z′$ — the forced cover $F = x′y′ + x′z′ + w′yz′$, 3 terms, 7 literals.',
                svg: dm803S4(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register, university depth). 8.2\u2019s multiplexer computes $out = sx + s\'y$. (a) Show that the wasteful three-AND variant $sx + s\'y + xy$ collapses by the consensus theorem. (b) Prove that $sx + s\'y$ is already minimal: deleting either term, or dropping any literal from either, changes the function.',
            solution: [
              'Take the consensus reading: $xy$ is the consensus of $sx$ and $s\'y$ — drop the opposed pair $s, s\'$, keep $x \\cdot y$ — so $sx + s\'y + xy = sx + s\'y$ on all eight $(s, x, y)$ triples: the third AND gate buys nothing.',
              'Prove term-necessity, part one: delete $sx$ and the input $(s, x, y) = (1, 1, 0)$ gives $s\'y = 0$ where the honest mux must read $x = 1$ — the function moves.',
              'Prove term-necessity, part two: delete $s\'y$ and the input $(0, 0, 1)$ gives $sx = 0$ where the mux must read $y = 1$ — the function moves again.',
              'Prove literal-necessity: shrink $sx$ to $x$ and the input $(0, 1, 0)$ reads $x = 1$ where the mux must read $y = 0$; shrink $s\'y$ to $y$ and $(1, 0, 1)$ reads 1 where the mux reads $x = 0$ — no literal leaves either term.',
              'Hence the verdict: 2 terms, 4 literals, minimal in both censuses — the consensus theorem deletes the waste, and the four input triples above prove nothing else can be deleted.',
            ],
            answer: '(a) $xy$ is the consensus of $sx$ and $s\'y$ (drop $s, s\'$), so $sx + s\'y + xy = sx + s\'y$ — identical on all eight triples, one gate saved. (b) Delete $sx$: fails on $(1, 1, 0)$; delete $s\'y$: fails on $(0, 0, 1)$; shrink $sx$ to $x$: fails on $(0, 1, 0)$; shrink $s\'y$ to $y$: fails on $(1, 0, 1)$ — $sx + s\'y$ is minimal.',
            figures: [
              {
                caption: 'Solved on the figure: the mux and the absorbed consensus gate — top, the honest circuit of 8.2 ($sx + s\'y$: 1 NOT + 2 AND + 1 OR, exactly 4 gates); bottom, the wasteful variant with a third AND computing $xy$, struck through in red: $sx + s\'y + xy = sx + s\'y$ on all eight $(s, x, y)$ triples — the $xy$ gate is the consensus of the other two terms\u2019 gates, absorbed, bought for nothing.',
                svg: dm803S2(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register, university depth). Price the two pinned registers end to end: build the gate-and-pin census of the canonical form and of the minimal form for the quad $m(1, 3, 5, 7)$ and for the majority $m(3, 5, 6, 7)$, and state which register the map method helps more.',
            solution: [
              'Take the quad\u2019s canonical circuit: four 3-input AND gates (one per minterm: $x\'y\'z$, $x\'yz$, $xy\'z$, $xyz$) feeding one 4-input OR — 5 gates, 12 input pins, 12 literals.',
              'Take the quad\u2019s minimal circuit: the single literal $z$ — 0 gates, 1 pin (a wire); the saving: 5 gates and 12 pins removed outright, the strongest collapse in the chapter.',
              'Take the majority\u2019s canonical circuit: the same census — four 3-input ANDs and one 4-input OR, 5 gates and 12 pins (minterms $x\'yz$, $xy\'z$, $xyz\'$, $xyz$).',
              'Take the majority\u2019s minimal circuit: $xy + xz + yz$ — three 2-input ANDs feeding one 3-input OR — 4 gates and 9 pins, 3 terms and 6 literals.',
              'Hence the comparison: the quad\u2019s saving is absolute (5 gates and 12 pins to a wire), the majority\u2019s is partial (5 gates and 12 pins to 4 gates and 9 pins) — but the majority\u2019s is the harder-won minimum, engine-certified as unbeatable at 6 literals and 3 terms.',
            ],
            answer: 'The quad: canonical 5 gates, 12 pins (four 3-input ANDs, one 4-input OR) to $z$: 0 gates, 1 pin — total collapse. The majority: canonical 5 gates, 12 pins to $xy + xz + yz$: 4 gates (three 2-input ANDs, one 3-input OR), 9 pins, 6 literals — partial, and certified minimal. The map helps the quad more; the engine certifies the majority harder.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the consensus theorem $xy + x\'z + yz = xy + x\'z$ twice: once by exhaustion (organized as the two cases $x = 1$ and $x = 0$, four rows each), and once by the algebra of absorption — then state the dual and say why it holds without further proof.',
            solution: [
              'Split by cases for the exhaustion: if $x = 1$, the left side is $y + 0 + yz = y + yz = y$ (absorption: $y + yz = y(1 + z) = y$) and the right side is $y + 0 = y$ — equal on all four $x = 1$ rows.',
              'Take the other case: if $x = 0$, the left side is $0 + z + yz = z + yz = z$ (the same absorption one level down) and the right side is $0 + z = z$ — equal on all four $x = 0$ rows.',
              'Hence exhaustion: eight rows in two cases of four — both sides equal $y$ throughout the first case and $z$ throughout the second; the engine ran precisely this audit, row by row.',
              'Now, the algebra: $yz = yz(x + x\') = xyz + x\'yz$; then $xy + xyz = xy(1 + z) = xy$ and $x\'z + x\'yz = x\'z(1 + y) = x\'z$ — so adding $yz$ adds only what the two survivors already cover, and the sum is unchanged.',
              'State the dual: $(x + y)(x\' + z)(y + z) = (x + y)(x\' + z)$ — and it holds by 8.1\u2019s duality principle: swap AND with OR throughout a law of this algebra and the result is again a law, since the engine\u2019s law census verified both distributives and both absorptions, the symmetry the principle feeds on.',
            ],
            answer: 'Exhaustion: $x = 1$ makes both sides $y$; $x = 0$ makes both sides $z$ — eight rows, two cases, equality everywhere. Algebra: $yz = xyz + x\'yz$ with $xyz$ absorbed into $xy$ and $x\'yz$ into $x\'z$, so the term is pure redundancy. The dual $(x + y)(x\' + z)(y + z) = (x + y)(x\' + z)$ holds by the duality principle.',
          },
          {
            q: 'Prove that no two-term DNF computes the majority function $m(3, 5, 6, 7)$ — the engine\u2019s exhaustive argument, written as prose. Structure: every term of any DNF for majority must be an implicant; enumerate the implicants; then show no pair of them covers all four ON cells.',
            solution: [
              'Take the engine\u2019s screening: a product term over $x$, $y$, $z$ is an implicant of majority exactly when it never fires on an OFF cell ($m0, m1, m2, m4$); screening all 27 candidates (each variable absent, positive or negated) leaves exactly 7 — the primes $xy, xz, yz$ and the four minterms $x\'yz, xy\'z, xyz\' (m6), xyz$.',
              'Argue term-necessity: in any DNF computing majority, every term must be an implicant — a term firing on an OFF cell would force the function to 1 there, breaking the truth table. So a two-term DNF is a choice of two implicants from the seven.',
              'Count coverage: the primes cover 2 cells each ($xy$: 110, 111; $xz$: 101, 111; $yz$: 011, 111), the minterms 1 cell each — so two terms cover at most 4 cells, and reaching all of $\{011, 101, 110, 111\}$ requires the pair to cover exactly 4 distinct cells with no overlap.',
              'Check the prime pairs: every two primes OVERLAP at $m7 = 111$ — $xy \\cup xz = \{110, 111, 101\}$ misses $m3$; $xy \\cup yz = \{110, 111, 011\}$ misses $m5$; $xz \\cup yz = \{101, 111, 011\}$ misses $m6$ — each union covers only 3 cells.',
              'Check the remaining pairs: any pair involving a minterm covers at most 3 cells (a prime\u2019s 2 plus the minterm\u2019s 1, or fewer), and two minterms cover at most 2 — all short of 4. Hence no two implicants cover the four ON cells: no two-term DNF computes majority, and three terms — the three essential primes $xy + xz + yz$, 6 literals — is the minimum, exactly as the engine\u2019s exhaustive subfamily test certified.',
            ],
            answer: 'Every term of a majority-computing DNF must be one of the 7 implicants (three 2-cell primes, four 1-cell minterms); any two of them cover at most 4 cells, and the three prime pairs each overlap at $m7$, covering only 3 — $\{110, 111, 101\}$, $\{110, 111, 011\}$, $\{101, 111, 011\}$ — while any minterm-involving pair covers 3 or fewer. So no two-term DNF computes majority; the minimum is three terms, $xy + xz + yz$, six literals.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The consensus theorem',
      latex: 'xy + x\u2019z + yz = xy + x\u2019z',
      note: 'The third term is redundant: it is the consensus of the first two — true only where one of them already is (engine-verified on all 8 inputs). This single identity is the algebraic heart of minimization: search for consensus terms and delete them. Its dual reads x(y + z)(x\u2019 + y\u2019) = x(y + z) — the pair-law of every cover.',
    },
    {
      kind: 'formula',
      name: 'The quad collapse (the pinned register)',
      latex: 'x\u2019y\u2019z + x\u2019yz + xy\u2019z + xyz = z',
      note: 'The four minterms of m(1, 3, 5, 7) — twelve literals of canonical DNF — collapse to ONE literal: every minterm carries z = 1, and the four cells tile the map\u2019s z-column as one group. The varying literals x and y drop out of every pair; the K-map\u2019s whole business is this collapse, seen at once.',
    },
    {
      kind: 'formula',
      name: 'The majority function (the engine-certified minimum)',
      latex: 'M(x, y, z) = xy + xz + yz \quad \text{(true iff at least two of } x, y, z \text{ are 1)}',
      note: 'The pinned second register: three terms, six literals — and the engine\u2019s exhaustive audit certifies MINIMALITY: 7 implicants in all (the three 2-literal primes xy, xz, yz plus the four minterms), no DNF with fewer than 3 terms, none with fewer than 6 literals. The K-map\u2019s three pairs reach the certificate visually.',
    },
    {
      kind: 'formula',
      name: 'The Karnaugh grouping law',
      latex: '\text{groups of } 2^k \text{ cells only} \; (1, 2, 4, 8, 16), \qquad \text{each group} = \text{one product term, varying literals dropped}',
      note: 'Rectangular groups of power-of-two size, aligned on the Gray-code axes (00, 01, 11, 10 — adjacent cells differ in one bit, the wrap-around pairs the edges): every group reads as one product term with the varying literals dropped. Bigger groups, fewer literals — the whole method in one law.',
    },
    {
      kind: 'formula',
      name: 'Prime implicants and the minimal cover',
      latex: 'P \subseteq \text{implicants}, \; \text{prime if no larger implicant contains it}; \quad \text{minimal cover} = \text{fewest primes covering the ON-set}',
      note: 'An implicant is a product term that never contradicts the function; a prime implicant is a maximal one (no other implicant\u2019s cell-set strictly contains it). The majority register\u2019s census: 7 implicants, of which xy, xz, yz are the primes; the minimal cover selects all three — 6 literals, engine-certified minimal. Quine–McCluskey is this method made algorithmic (named; the CS shelf\u2019s formal route).',
    },
    {
      kind: 'formula',
      name: 'The finite Boolean algebra census',
      latex: '\text{every finite Boolean algebra} \cong \mathcal{P}(\{1, \ldots, n\}), \quad |B| = 2^n \; (2, 4, 8, 16, \ldots)',
      note: 'Stone\u2019s representation theorem, the finite case: every finite Boolean algebra is a powerset algebra — union as OR, intersection as AND, complement as NOT — and the element count is a power of two. The two-element algebra is the atom; the four-element algebra is the powerset of {a, b} drawn as this lesson\u2019s lattice; Set Theory\u2019s mirror completed.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'implicant', def: 'A product term that implies the function — never 1 where the function is 0. On the majority register: xy, xz, yz, the four minterms m3, m5, m6, m7, and nothing else — 7 implicants in all (the engine\u2019s census). Every DNF of the function is a disjunction of its implicants.' },
        { term: 'prime implicant', def: 'An implicant no larger implicant strictly contains: dropping any literal breaks the implication. The majority register\u2019s primes are xy, xz, yz — the 2-literal terms; the minterms are implicants but not prime (each sits inside a prime). The minimal cover is always built from primes.' },
        { term: 'consensus theorem', def: 'xy + x\u2019z + yz = xy + x\u2019z — the yz term is the consensus of the other two and is redundant (engine-verified on all 8 inputs). The algebra\u2019s own minimizer: consensus terms can always be deleted. Its mirror form works on products of sums. Named by Blake (1937) and Quine (1952) in the minimization literature.' },
        { term: 'Karnaugh map', def: 'The truth table rearranged so that adjacent cells differ in one input bit (the Gray-code axes 00, 01, 11, 10), making every adjacency a droppable literal. Maurice Karnaugh, 1953, Bell Labs — the two-to-four-variable visual minimizer; groups of 1, 2, 4, 8, 16 cells only, each group one product term, the wrap-around pairs the map\u2019s edges.' },
        { term: 'the grouping law', def: 'Groups must be rectangular, of power-of-two size (1, 2, 4, 8, 16), aligned to the axes — the shape within which every varying literal cancels. A 2-cell group drops one literal, a 4-cell group drops two (the quad 12-literal-to-1 collapse), an 8-cell group drops three. Bigger is cheaper; overlapping groups are allowed; every ON-cell must be covered.' },
        { term: 'minimal cover', def: 'A selection of prime implicants covering every ON-minterm at least literal-cost. The majority register\u2019s: all three primes xy + xz + yz (6 literals — the engine\u2019s exhaustive certificate: no 2-term DNF exists, no DNF of fewer literals). The exact-cover problem Quine–McCluskey solves algorithmically.' },
        { term: 'Quine\u2013McCluskey', def: 'The tabular minimization method — the K-map made algorithmic: generate all prime implicants by iterated literal-dropping (the consensus procedure), then solve the prime cover problem. Willard Quine 1952, Edward McCluskey 1956; it scales past the map\u2019s four-variable comfort zone — the CS shelf\u2019s formal route to the same minimum.' },
        { term: 'the wrap-around', def: 'The K-map\u2019s leftmost column is adjacent to its rightmost, the top row to the bottom — the map is a cylinder (a torus in four variables). The Gray code makes this true: the edge axes differ in exactly one bit. Groups that look split on the flat map are one group on the cylinder — a classic exam costume.' },
        { term: 'the powerset algebra', def: 'The Boolean algebra of a set\u2019s subsets: union as OR, intersection as AND, complement as NOT — the four-element algebra is the powerset of {a, b}: {\u2205, {a}, {b}, {a, b}}. Stone\u2019s theorem (the finite case): every finite Boolean algebra is one of these, so the element count is 2, 4, 8, 16, ... — never 3 or 5.' },
        { term: "Stone's representation theorem", def: 'Every Boolean algebra is isomorphic to a field of sets — in the finite case, a full powerset algebra. Marshall Stone, 1936: the bridge that makes the abstract laws of 8.1 into set-algebra facts and every circuit\u2019s behaviour into a membership question. Named here as the door; Abstract Algebra\u2019s lattice chapter owns the proof ground.' },
      ],
    },
  ],
}
