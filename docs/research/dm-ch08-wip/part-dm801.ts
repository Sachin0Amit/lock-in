import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* part-dm801.ts — DM RUN 8 seat 8.1 'Boolean Expressions and Their    */
/* Algebra'.  Engine pins (scripts/pins_dm8.py, dm801 section) honoured */
/* throughout: the law census verified exhaustively — identity x ∧ 1   */
/* = x, x ∨ 0 = x; domination x ∧ 0 = 0, x ∨ 1 = 1; idempotent x ∧ x    */
/* = x; complement x ∨ x′ = 1 and x ∧ x′ = 0 (the pair that defines    */
/* the algebra); commutative and associative for both operations;      */
/* BOTH distributive laws x ∧ (y ∨ z) = (x ∧ y) ∨ (x ∧ z) and          */
/* x ∨ (y ∧ z) = (x ∨ y) ∧ (x ∨ z) — the signature, unlike arithmetic; */
/* absorption x ∨ (x ∧ y) = x, x ∧ (x ∨ y) = x; De Morgan both          */
/* directions on all four input pairs; double negation (involution     */
/* named); the pinned reduction x ∧ (x′ ∨ y) = x ∧ y; the pinned        */
/* three-variable F = (x ∨ y) ∧ z with its eight-row truth table       */
/* 0, 0, 0, 1, 0, 1, 0, 1 — minterms 3, 5, 7 — and its three-minterm   */
/* nine-literal DNF; the 8 input triples; the duality principle; the   */
/* two atoms 0 and 1; the bit census — 0 and 1 read as false and true,  */
/* never as numbers.                                                   */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the ch-8 register hues per the master plan;         */
/* consts named dm801c / f801 — the cross-seat collision law)           */
/* ------------------------------------------------------------------ */
const dm801c = {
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
const f801 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm801 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm801Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm801c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f801}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm801Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm801c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f801}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm801c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm801Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm801c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm801Dot = (x: number, y: number, color = dm801c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm801Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm801Badge = (
  x: number, y: number, s: string,
  fill = dm801c.panel, stroke = dm801c.teal, color = dm801c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm801Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm801Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm801Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm801c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm801Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm801Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* the pinned registers, computed in code — the bit census, the four   */
/* input pairs, the eight triples, and the engine-verified F census    */
/* ------------------------------------------------------------------ */
const dm801B = [0, 1] // the bit census — 0 and 1, read as false and true
const dm801Pairs: Array<[number, number]> = [[0, 0], [0, 1], [1, 0], [1, 1]]
const dm801Triples: Array<[number, number, number]> = [
  [0, 0, 0], [0, 0, 1], [0, 1, 0], [0, 1, 1],
  [1, 0, 0], [1, 0, 1], [1, 1, 0], [1, 1, 1],
]
const dm801AND = (x: number, y: number): number => x & y
const dm801OR = (x: number, y: number): number => x | y
const dm801NOT = (x: number): number => 1 - x
/** the pinned three-variable expression — engine census [0, 0, 0, 1, 0, 1, 0, 1] */
const dm801F = (x: number, y: number, z: number): number => dm801AND(dm801OR(x, y), z)
const dm801Fcensus = dm801Triples.map(([x, y, z]) => dm801F(x, y, z)) // 0,0,0,1,0,1,0,1

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the three operations on the two-valued world: the  */
/* AND, OR and NOT tables drawn as one panel, with the bit census and  */
/* the two atoms 0 and 1 stated below                                  */
/* ------------------------------------------------------------------ */
const dm801F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm801Txt(380, 18, 'THE THREE OPERATIONS — AND, OR AND NOT, ON THE TWO-VALUED WORLD', 12, dm801c.ink, 'middle', '700'))
  // one 2-input operation table, coordinates computed
  const opTable = (
    x: number, w: number, head: string, sub: string, res: string,
    rows: Array<[number, number, number]>, hiRow: number, verdict: string,
  ): void => {
    parts.push(dm801Rect(x, 38, w, 280, 10, dm801c.panel, 0.4, dm801c.sep, 1.6))
    parts.push(dm801Txt(x + w / 2, 58, head, 11, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(x + w / 2, 74, sub, 8.5, dm801c.mid, 'middle'))
    const hy = 100
    parts.push(dm801Rect(x + 12, hy - 15, w - 24, 24, 5, dm801c.tealInk, 0.12, dm801c.tealInk, 1.2))
    parts.push(dm801Txt(x + 48, hy, 'x', 10, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(x + 88, hy, 'y', 10, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(x + 158, hy, res, 10, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Line(x + 116, hy + 8, x + 116, hy + 12 + rows.length * 32, dm801c.sep, 1.4))
    rows.forEach((r, i) => {
      const y = hy + 22 + i * 32
      if (i === hiRow) parts.push(dm801Rect(x + 14, y - 13, w - 28, 27, 5, dm801c.panel2, 0.95, dm801c.amber, 1.8))
      else parts.push(dm801Rect(x + 14, y - 13, w - 28, 27, 5, i % 2 === 0 ? dm801c.white : dm801c.panel, 0.9, dm801c.sep, 1.1))
      parts.push(dm801Txt(x + 48, y + 4, String(r[0]), 10.5, dm801c.ink, 'middle', '700'))
      parts.push(dm801Txt(x + 88, y + 4, String(r[1]), 10.5, dm801c.ink, 'middle', '700'))
      parts.push(dm801Txt(x + 158, y + 4, String(r[2]), 10.5, i === hiRow ? dm801c.orange : dm801c.ink, 'middle', '700'))
    })
    parts.push(dm801Txt(x + w / 2, hy + 40 + rows.length * 32, verdict, 8.8, dm801c.mid, 'middle'))
  }
  const andRows = dm801Pairs.map(([x, y]) => [x, y, dm801AND(x, y)] as [number, number, number])
  const orRows = dm801Pairs.map(([x, y]) => [x, y, dm801OR(x, y)] as [number, number, number])
  const notRows = dm801B.map((x) => [x, 0, dm801NOT(x)] as [number, number, number])
  opTable(26, 226, 'AND — THE BOOLEAN PRODUCT', 'true only when both inputs are true', 'x ∧ y', andRows, 3, 'one row reads 1: 1 ∧ 1 = 1')
  opTable(267, 226, 'OR — THE BOOLEAN SUM', 'true when at least one input is true', 'x ∨ y', orRows, 0, 'one row reads 0: 0 ∨ 0 = 0')
  opTable(508, 226, 'NOT — THE COMPLEMENT', 'flips the one value it owns', 'x′', notRows, -1, 'two rows only: 0′ = 1, 1′ = 0')
  // the bit census strip
  parts.push(dm801Rect(26, 330, 708, 52, 8, dm801c.panel2, 0.9, dm801c.amber, 1.8))
  parts.push(dm801Txt(380, 350, 'the bit census: 0 reads FALSE and 1 reads TRUE — truth values, never numbers — and the two atoms of the algebra are 0 and 1 themselves', 9.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(380, 368, 'the whole domain: every Boolean variable ranges over exactly these two values, so every one-variable identity is checked on 2 rows, every two-variable identity on the 4 input pairs', 9.5, dm801c.tealInk, 'middle'))
  return dm801Svg(760, 392, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the law census as a table-figure: the twelve laws  */
/* in rows, each with its dual                                         */
/* ------------------------------------------------------------------ */
const dm801F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm801Txt(380, 18, 'THE LAW CENSUS — TWELVE LAWS IN ROWS, EACH WITH ITS DUAL', 12.5, dm801c.ink, 'middle', '700'))
  // header band
  parts.push(dm801Rect(26, 34, 708, 26, 6, dm801c.tealInk, 0.12, dm801c.tealInk, 1.3))
  parts.push(dm801Txt(88, 51, 'THE LAW', 9.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(293, 51, 'THE STATEMENT', 9.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(587, 51, 'ITS DUAL — SWAP ∧ WITH ∨, 0 WITH 1', 9.5, dm801c.tealInk, 'middle', '700'))
  const laws: Array<[string, string, string]> = [
    ['IDENTITY', 'x ∧ 1 = x', 'x ∨ 0 = x'],
    ['DOMINATION', 'x ∧ 0 = 0', 'x ∨ 1 = 1'],
    ['IDEMPOTENT', 'x ∧ x = x', 'x ∨ x = x'],
    ['COMPLEMENT', 'x ∧ x′ = 0', 'x ∨ x′ = 1'],
    ['COMMUTATIVE', 'x ∧ y = y ∧ x', 'x ∨ y = y ∨ x'],
    ['ASSOCIATIVE', '(x ∧ y) ∧ z = x ∧ (y ∧ z)', '(x ∨ y) ∨ z = x ∨ (y ∨ z)'],
    ['DISTRIBUTIVE I', 'x ∧ (y ∨ z) = (x ∧ y) ∨ (x ∧ z)', '— its dual is the next row —'],
    ['DISTRIBUTIVE II', 'x ∨ (y ∧ z) = (x ∨ y) ∧ (x ∨ z)', '— the dual of the row above —'],
    ['ABSORPTION', 'x ∨ (x ∧ y) = x', 'x ∧ (x ∨ y) = x'],
    ['DE MORGAN', '(x ∧ y)′ = x′ ∨ y′', '(x ∨ y)′ = x′ ∧ y′'],
    ['INVOLUTION', '(x′)′ = x', 'self-dual — its own dual'],
    ['THE PINNED REDUCTION', 'x ∧ (x′ ∨ y) = x ∧ y', 'x ∨ (x′ ∧ y) = x ∨ y'],
  ]
  laws.forEach((L, i) => {
    const y = 64 + i * 43
    parts.push(dm801Rect(26, y, 124, 41, 0, i % 2 === 0 ? dm801c.panel : dm801c.white, i % 2 === 0 ? 0.5 : 1, dm801c.sep, 1.1))
    parts.push(dm801Rect(152, y, 282, 41, 0, i % 2 === 0 ? dm801c.panel : dm801c.white, i % 2 === 0 ? 0.5 : 1, dm801c.sep, 1.1))
    parts.push(dm801Rect(436, y, 298, 41, 0, i % 2 === 0 ? dm801c.panel : dm801c.white, i % 2 === 0 ? 0.5 : 1, dm801c.sep, 1.1))
    parts.push(dm801Txt(88, y + 25, L[0], 8.5, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(293, y + 25, L[1], 10.5, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(585, y + 25, L[2], 10, i === 10 ? dm801c.mid : dm801c.ink, 'middle', '700'))
  })
  // census strip
  parts.push(dm801Rect(26, 590, 708, 50, 8, dm801c.panel2, 0.9, dm801c.amber, 1.8))
  parts.push(dm801Txt(380, 610, 'twelve laws, each with its dual — swap ∧ with ∨ and 0 with 1 and every row flips into its partner: the engine verified every statement exhaustively before the prose', 9.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(380, 628, 'the one-variable laws on the 2 rows of the bit census, the two-variable laws on the 4 input pairs, the three-variable laws on the 8 triples — exhaustion is the standing proof technique', 9.5, dm801c.tealInk, 'middle'))
  return dm801Svg(760, 652, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — BOTH distributive laws verified side by side on   */
/* the 8-row panel — the algebra's signature                           */
/* ------------------------------------------------------------------ */
const dm801F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm801Txt(380, 18, 'THE SIGNATURE — BOTH DISTRIBUTIVE LAWS, VERIFIED ON THE SAME EIGHT TRIPLES', 12, dm801c.ink, 'middle', '700'))
  const distPanel = (
    lx: number, head: string, law: string,
    lhs: (x: number, y: number, z: number) => number,
    rhs: (x: number, y: number, z: number) => number,
  ): void => {
    parts.push(dm801Rect(lx, 38, 346, 336, 10, dm801c.panel, 0.4, dm801c.sep, 1.6))
    parts.push(dm801Txt(lx + 173, 58, head, 10.5, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(lx + 173, 76, law, 10.5, dm801c.ink, 'middle', '700'))
    const hy = 98
    parts.push(dm801Rect(lx + 10, hy - 15, 326, 24, 5, dm801c.tealInk, 0.12, dm801c.tealInk, 1.2))
    parts.push(dm801Txt(lx + 34, hy, 'x', 9.5, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(lx + 66, hy, 'y', 9.5, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(lx + 98, hy, 'z', 9.5, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(lx + 180, hy, 'LEFT SIDE', 9, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(lx + 272, hy, 'RIGHT SIDE', 9, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(lx + 326, hy, '=', 10, dm801c.tealInk, 'middle', '700'))
    dm801Triples.forEach((t, i) => {
      const y = hy + 20 + i * 28
      parts.push(dm801Rect(lx + 12, y - 12, 322, 25, 0, i % 2 === 0 ? dm801c.white : dm801c.panel, 0.9, dm801c.sep, 1))
      parts.push(dm801Txt(lx + 34, y + 3, String(t[0]), 10, dm801c.ink, 'middle', '700'))
      parts.push(dm801Txt(lx + 66, y + 3, String(t[1]), 10, dm801c.ink, 'middle', '700'))
      parts.push(dm801Txt(lx + 98, y + 3, String(t[2]), 10, dm801c.ink, 'middle', '700'))
      parts.push(dm801Txt(lx + 180, y + 3, String(lhs(t[0], t[1], t[2])), 10.5, dm801c.green, 'middle', '700'))
      parts.push(dm801Txt(lx + 272, y + 3, String(rhs(t[0], t[1], t[2])), 10.5, dm801c.green, 'middle', '700'))
      parts.push(dm801Txt(lx + 326, y + 3, '✓', 10.5, dm801c.green, 'middle', '700'))
    })
    parts.push(dm801Txt(lx + 173, 356, '8 rows, 8 matches — the law holds', 9, dm801c.mid, 'middle', '700'))
  }
  distPanel(26, 'DISTRIBUTIVE I — AND OVER OR', 'x ∧ (y ∨ z) = (x ∧ y) ∨ (x ∧ z)',
    (x, y, z) => dm801AND(x, dm801OR(y, z)), (x, y, z) => dm801OR(dm801AND(x, y), dm801AND(x, z)))
  distPanel(388, 'DISTRIBUTIVE II — OR OVER AND', 'x ∨ (y ∧ z) = (x ∨ y) ∧ (x ∨ z)',
    (x, y, z) => dm801OR(x, dm801AND(y, z)), (x, y, z) => dm801AND(dm801OR(x, y), dm801OR(x, z)))
  // census strip — where the arithmetic analogy breaks
  parts.push(dm801Rect(26, 384, 708, 56, 8, dm801c.panel2, 0.9, dm801c.amber, 1.8))
  parts.push(dm801Txt(380, 404, 'both laws hold on all 8 triples — 16 checks, engine-verified. The first is arithmetic\u2019s own: × distributes over +. The second is the signature: in ordinary arithmetic 2 + (3 × 4) = 14 but (2 + 3) × (2 + 4) = 30', 9.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(380, 424, 'the two-valued world is so small that AND distributes over OR and OR over AND at once — no other familiar algebra does this, and it is why every Boolean expression can be re-dressed in either costume', 9.5, dm801c.tealInk, 'middle'))
  return dm801Svg(760, 452, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — De Morgan both directions on the four-row table:  */
/* NOT(x ∧ y) = NOT x ∨ NOT y and NOT(x ∨ y) = NOT x ∧ NOT y            */
/* ------------------------------------------------------------------ */
const dm801F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm801Txt(380, 18, 'DE MORGAN, BOTH DIRECTIONS — ON ALL FOUR INPUT PAIRS', 12.5, dm801c.ink, 'middle', '700'))
  const dmPanel = (
    lx: number, head: string, law: string, midGlyph: string, sideGlyph: string,
    mid: (x: number, y: number) => number,
    side: (x: number, y: number) => number,
  ): void => {
    parts.push(dm801Rect(lx, 38, 346, 300, 10, dm801c.panel, 0.4, dm801c.sep, 1.6))
    parts.push(dm801Txt(lx + 173, 58, head, 10.5, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(lx + 173, 76, law, 10.5, dm801c.ink, 'middle', '700'))
    const hy = 98
    parts.push(dm801Rect(lx + 10, hy - 15, 326, 24, 5, dm801c.tealInk, 0.12, dm801c.tealInk, 1.2))
    parts.push(dm801Txt(lx + 32, hy, 'x', 9.5, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(lx + 60, hy, 'y', 9.5, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(lx + 130, hy, midGlyph, 9.5, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(lx + 208, hy, 'NOT ' + midGlyph, 9, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(lx + 288, hy, sideGlyph, 9, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(lx + 326, hy, '=', 10, dm801c.tealInk, 'middle', '700'))
    dm801Pairs.forEach((p, i) => {
      const y = hy + 24 + i * 36
      parts.push(dm801Rect(lx + 12, y - 13, 322, 27, 0, i % 2 === 0 ? dm801c.white : dm801c.panel, 0.9, dm801c.sep, 1))
      parts.push(dm801Txt(lx + 32, y + 4, String(p[0]), 10, dm801c.ink, 'middle', '700'))
      parts.push(dm801Txt(lx + 60, y + 4, String(p[1]), 10, dm801c.ink, 'middle', '700'))
      parts.push(dm801Txt(lx + 130, y + 4, String(mid(p[0], p[1])), 10.5, dm801c.ink, 'middle', '700'))
      parts.push(dm801Txt(lx + 208, y + 4, String(dm801NOT(mid(p[0], p[1]))), 10.5, dm801c.green, 'middle', '700'))
      parts.push(dm801Txt(lx + 288, y + 4, String(side(p[0], p[1])), 10.5, dm801c.green, 'middle', '700'))
      parts.push(dm801Txt(lx + 326, y + 4, '✓', 10.5, dm801c.green, 'middle', '700'))
    })
    parts.push(dm801Txt(lx + 173, hy + 30 + 4 * 36, '4 pairs, 4 matches — the law holds', 9.5, dm801c.mid, 'middle', '700'))
  }
  dmPanel(26, 'DIRECTION ONE — NOT THROUGH THE AND', 'NOT(x ∧ y) = NOT x ∨ NOT y', 'x ∧ y', 'NOT x ∨ NOT y',
    (x, y) => dm801AND(x, y), (x, y) => dm801OR(dm801NOT(x), dm801NOT(y)))
  dmPanel(388, 'DIRECTION TWO — NOT THROUGH THE OR', 'NOT(x ∨ y) = NOT x ∧ NOT y', 'x ∨ y', 'NOT x ∧ NOT y',
    (x, y) => dm801OR(x, y), (x, y) => dm801AND(dm801NOT(x), dm801NOT(y)))
  // census strip
  parts.push(dm801Rect(26, 350, 708, 52, 8, dm801c.panel2, 0.9, dm801c.amber, 1.8))
  parts.push(dm801Txt(380, 370, 'the reading: break the bar and flip the operation — NOT distributes over ∧ as ∨, over ∨ as ∧ — the complement of a join is the meet of the complements, and vice versa', 9.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(380, 388, 'the walk on one pair, both directions: at (x, y) = (0, 1): NOT(0 ∧ 1) = NOT 0 = 1, and NOT 0 ∨ NOT 1 = 1 ∨ 0 = 1 ✓; NOT(0 ∨ 1) = NOT 1 = 0, and NOT 0 ∧ NOT 1 = 1 ∧ 0 = 0 ✓', 9.5, dm801c.tealInk, 'middle'))
  return dm801Svg(760, 412, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the pinned F = (x ∨ y) ∧ z: the eight-row truth    */
/* table, the engine census 0, 0, 0, 1, 0, 1, 0, 1, the ON rows 3, 5, 7 */
/* ------------------------------------------------------------------ */
const dm801F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm801Txt(380, 18, 'THE PINNED F = (x OR y) AND z — THE EIGHT-ROW TRUTH TABLE', 12, dm801c.ink, 'middle', '700'))
  // left panel — the table
  parts.push(dm801Rect(26, 38, 374, 434, 10, dm801c.panel, 0.4, dm801c.sep, 1.6))
  parts.push(dm801Txt(213, 58, 'EVERY INPUT TRIPLE RUN THROUGH BOTH SIDES', 10, dm801c.tealInk, 'middle', '700'))
  const hy = 82
  parts.push(dm801Rect(36, hy - 15, 354, 24, 5, dm801c.tealInk, 0.12, dm801c.tealInk, 1.2))
  parts.push(dm801Txt(62, hy, 'row', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(102, hy, 'x', 9.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(130, hy, 'y', 9.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(158, hy, 'z', 9.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(212, hy, 'x ∨ y', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(286, hy, 'F', 9.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(350, hy, 'minterm', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Line(184, hy + 6, 184, hy + 20 + 8 * 44, dm801c.sep, 1.3))
  parts.push(dm801Line(252, hy + 6, 252, hy + 20 + 8 * 44, dm801c.sep, 1.3))
  parts.push(dm801Line(320, hy + 6, 320, hy + 20 + 8 * 44, dm801c.sep, 1.3))
  const onRows = [3, 5, 7]
  dm801Triples.forEach((t, i) => {
    const y = hy + 24 + i * 44
    const on = onRows.includes(i)
    if (on) parts.push(dm801Rect(38, y - 14, 350, 29, 5, dm801c.panel2, 0.95, dm801c.amber, 1.8))
    else parts.push(dm801Rect(38, y - 14, 350, 29, 5, i % 2 === 0 ? dm801c.white : dm801c.panel, 0.9, dm801c.sep, 1.1))
    parts.push(dm801Txt(62, y + 4, String(i), 9.5, dm801c.mid, 'middle', '700'))
    parts.push(dm801Txt(102, y + 4, String(t[0]), 10.5, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(130, y + 4, String(t[1]), 10.5, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(158, y + 4, String(t[2]), 10.5, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(212, y + 4, String(dm801OR(t[0], t[1])), 10.5, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(286, y + 4, String(dm801F(t[0], t[1], t[2])), 11, on ? dm801c.orange : dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(350, y + 4, on ? 'm' + i : '·', 10, on ? dm801c.orange : dm801c.mid, 'middle', '700'))
  })
  // right panel — the census
  parts.push(dm801Rect(416, 38, 318, 434, 10, dm801c.white, 0.9, dm801c.sep, 1.6))
  parts.push(dm801Txt(575, 58, 'THE ENGINE CENSUS', 10.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Rect(436, 72, 278, 34, 7, dm801c.panel, 1, dm801c.green, 1.8))
  parts.push(dm801Txt(575, 94, 'F column: 0, 0, 0, 1, 0, 1, 0, 1', 11.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(575, 128, 'the ON rows: 3 → (0, 1, 1), 5 → (1, 0, 1), 7 → (1, 1, 1)', 10, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(575, 146, 'the OFF rows: 0, 1, 2, 4, 6 — five of the eight', 10, dm801c.mid, 'middle'))
  parts.push(dm801Line(436, 164, 714, 164, dm801c.sep, 1.4))
  parts.push(dm801Txt(575, 186, 'THE z-ROW READING', 10, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(575, 206, 'F = 1 exactly when z = 1', 10.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(575, 224, 'and at least one of x, y is 1', 10.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(575, 242, '— three of the four z = 1 rows', 10, dm801c.mid, 'middle'))
  parts.push(dm801Line(436, 258, 714, 258, dm801c.sep, 1.4))
  parts.push(dm801Txt(575, 280, 'THE DOMAIN', 10, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(575, 300, '8 input triples — 2 to the 3, the whole', 10.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(575, 318, 'domain of three-variable expressions', 10, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(575, 336, '256 functions live on it — F is one', 10, dm801c.mid, 'middle'))
  parts.push(dm801Line(436, 352, 714, 352, dm801c.sep, 1.4))
  parts.push(dm801Txt(575, 374, 'THE DNF PREVIEW', 10, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(575, 394, 'three minterms, nine literals:', 10.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(575, 412, '(x′∧y∧z) ∨ (x∧y′∧z) ∨ (x∧y∧z)', 10, dm801c.ink, 'middle', '700'))
  parts.push(dm801Badge(575, 448, 'TRUE ON 3 OF 8 ROWS — MINTERMS 3, 5, 7', dm801c.panel, dm801c.green, dm801c.green, 8.5))
  // census strip
  parts.push(dm801Rect(26, 484, 708, 50, 8, dm801c.panel2, 0.9, dm801c.amber, 1.8))
  parts.push(dm801Txt(380, 504, 'the engine ran all 8 triples before the prose: the F column reads 0, 0, 0, 1, 0, 1, 0, 1 — true exactly on rows 3 (0, 1, 1), 5 (1, 0, 1) and 7 (1, 1, 1), the three ON cells of the minterm census', 9.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(380, 522, 'read the z-column first: F never fires when z = 0 (rows 0, 1, 2, 4), and misses only the 0, 0, 1 row when z = 1 — the z-row census that makes the DNF assembly of section four a three-term job', 9.5, dm801c.tealInk, 'middle'))
  return dm801Svg(760, 544, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the minterm census: the 8 input triples drawn as   */
/* a cube, the three ON cells marked, the DNF assembled               */
/* ------------------------------------------------------------------ */
const dm801F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm801Txt(380, 18, 'THE MINTERM CENSUS — THE 8 INPUT TRIPLES AS A CUBE, THE THREE ON CELLS MARKED', 11.5, dm801c.ink, 'middle', '700'))
  // left panel — the cube
  parts.push(dm801Rect(26, 38, 404, 352, 10, dm801c.panel, 0.4, dm801c.sep, 1.6))
  parts.push(dm801Txt(228, 58, 'THE DOMAIN AS A CUBE — ONE VERTEX PER TRIPLE', 10, dm801c.tealInk, 'middle', '700'))
  const onCells = ['011', '101', '111']
  const pos = (x: number, y: number, z: number): [number, number] =>
    [145 + x * 120 + y * 46, 172 + (1 - z) * 130 - y * 50]
  const key = (t: [number, number, number]): string => `${t[0]}${t[1]}${t[2]}`
  const P: Record<string, [number, number]> = {}
  dm801Triples.forEach((t) => { P[key(t)] = pos(t[0], t[1], t[2]) })
  // edges between triples differing in one bit
  for (let i = 0; i < 8; i++) {
    for (let j = i + 1; j < 8; j++) {
      const a = dm801Triples[i], b = dm801Triples[j]
      const diff = (a[0] - b[0] !== 0 ? 1 : 0) + (a[1] - b[1] !== 0 ? 1 : 0) + (a[2] - b[2] !== 0 ? 1 : 0)
      if (diff === 1) {
        const bothOn = onCells.includes(key(a)) && onCells.includes(key(b))
        parts.push(dm801Line(P[key(a)][0], P[key(a)][1], P[key(b)][0], P[key(b)][1], bothOn ? dm801c.orange : dm801c.teal, bothOn ? 3.4 : 2))
      }
    }
  }
  dm801Triples.forEach((t) => {
    const [vx, vy] = P[key(t)]
    const on = onCells.includes(key(t))
    parts.push(dm801Rect(vx - 19, vy - 13, 38, 26, 7, on ? dm801c.panel2 : dm801c.white, 1, on ? dm801c.orange : dm801c.tealInk, on ? 2.4 : 1.8))
    parts.push(dm801Txt(vx, vy + 4.5, key(t), 10.5, dm801c.ink, 'middle', '700'))
    if (on) {
      const idx = t[0] * 4 + t[1] * 2 + t[2]
      parts.push(dm801Halo(vx, vy - 22, 'm' + idx, 9.5, dm801c.orange, 'middle', '700'))
    }
  })
  parts.push(dm801Txt(228, 336, 'the three ON cells — 011, 101, 111 — all sit on the z = 1 face', 9.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(228, 354, 'adjacent cells differ in exactly one bit — the K-map idea, 8.3\u2019s own', 9, dm801c.mid, 'middle'))
  // right panel — the census
  parts.push(dm801Rect(446, 38, 288, 352, 10, dm801c.white, 0.9, dm801c.sep, 1.6))
  parts.push(dm801Txt(590, 58, 'THE MINTERM CENSUS', 10.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(590, 82, 'the index convention: read xyz as a', 9.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(590, 98, 'binary numeral — index = 4x + 2y + z', 9.5, dm801c.tealInk, 'middle', '700'))
  const mrows: Array<[string, string]> = [
    ['m3 = 011', 'x′ ∧ y ∧ z'],
    ['m5 = 101', 'x ∧ y′ ∧ z'],
    ['m7 = 111', 'x ∧ y ∧ z'],
  ]
  mrows.forEach((m, i) => {
    const y = 124 + i * 36
    parts.push(dm801Rect(466, y - 13, 248, 28, 6, dm801c.panel2, 0.95, dm801c.amber, 1.8))
    parts.push(dm801Txt(548, y + 5, m[0] + '  →  ' + m[1], 10.5, dm801c.ink, 'middle', '700'))
  })
  parts.push(dm801Line(466, 236, 714, 236, dm801c.sep, 1.4))
  parts.push(dm801Txt(590, 258, 'OR THE THREE TOGETHER — THE DNF:', 9.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(590, 282, '(x′ ∧ y ∧ z) ∨ (x ∧ y′ ∧ z)', 10.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(590, 300, '∨ (x ∧ y ∧ z)', 10.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(590, 324, 'three minterms · nine literals', 10, dm801c.mid, 'middle', '700'))
  parts.push(dm801Txt(590, 346, 'the function census: 2 to the 2 to the n —', 9, dm801c.mid, 'middle'))
  parts.push(dm801Txt(590, 362, '256 functions of three variables, F one of them', 9, dm801c.mid, 'middle'))
  // census strip
  parts.push(dm801Rect(26, 402, 708, 52, 8, dm801c.panel2, 0.9, dm801c.amber, 1.8))
  parts.push(dm801Txt(380, 422, 'the 8 input triples are the whole domain — one cube vertex each — and F lights exactly three: m3, m5, m7, every one carrying z = 1; the minterm index convention (4x + 2y + z) turns each ON cell into one AND-clause', 9.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(380, 440, 'OR the three clauses and the DNF is built: three minterms, nine literals — the disjunctive normal form every truth table owns, and the form 8.3\u2019s maps will collapse', 9.5, dm801c.tealInk, 'middle'))
  return dm801Svg(760, 464, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the duality principle panel: a law, the swap      */
/* move, and its dual — three worked pairs                            */
/* ------------------------------------------------------------------ */
const dm801F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm801Txt(380, 18, 'DUALITY — SWAP ∧ WITH ∨ AND 0 WITH 1, AND EVERY LAW FLIPS INTO ITS DUAL', 12, dm801c.ink, 'middle', '700'))
  const band = (
    y: number, label: string, law: string, dual: string, badge: string, size: number,
  ): void => {
    parts.push(dm801Rect(26, y, 708, 72, 8, y === 44 ? dm801c.panel : dm801c.white, y === 44 ? 0.45 : 0.9, dm801c.sep, 1.4))
    parts.push(dm801Txt(163, y + 16, label, 8.5, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Txt(597, y + 16, 'THE DUAL', 8.5, dm801c.tealInk, 'middle', '700'))
    parts.push(dm801Rect(34, y + 24, 258, 46, 7, dm801c.white, 1, dm801c.tealInk, 1.8))
    parts.push(dm801Txt(163, y + 52, law, size, dm801c.ink, 'middle', '700'))
    parts.push(dm801Rect(468, y + 24, 258, 46, 7, dm801c.white, 1, dm801c.amber, 1.8))
    parts.push(dm801Txt(597, y + 52, dual, size, dm801c.ink, 'middle', '700'))
    parts.push(dm801Arrow(302, y + 47, 458, y + 47, dm801c.orange, 2.2, '', true))
    parts.push(dm801Badge(380, y + 26, badge, dm801c.panel, dm801c.orange, dm801c.orange, 8))
  }
  band(44, 'THE IDENTITY LAW', 'x ∧ 1 = x', 'x ∨ 0 = x', 'SWAP ∧ WITH ∨ AND 1 WITH 0', 15)
  band(124, 'THE DISTRIBUTIVE PAIR — THE SIGNATURE', 'x ∧ (y ∨ z) = (x ∧ y) ∨ (x ∧ z)', 'x ∨ (y ∧ z) = (x ∨ y) ∧ (x ∨ z)', 'THE SAME MOVE, BOTH DIRECTIONS', 10.5)
  band(204, 'THE PINNED REDUCTION', 'x ∧ (x′ ∨ y) = x ∧ y', 'x ∨ (x′ ∧ y) = x ∨ y', 'DUALS OF EQUATIONS, TOO', 12)
  // census strip
  parts.push(dm801Rect(26, 288, 708, 56, 8, dm801c.panel2, 0.9, dm801c.amber, 1.8))
  parts.push(dm801Txt(380, 308, 'the principle: the dual of every law in the census IS another law — identity flips into identity, domination into domination, one distributive into the other, De Morgan into De Morgan — and the engine\u2019s exhaustive check of BOTH distributive laws is the witness in action', 9.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(380, 328, 'the honest note: duality is a SYNTACTIC principle — a fact about how the laws are written, a symmetry of the symbol strings — not a semantic theorem about circuits; what dual circuits compute is 8.2\u2019s register', 9.5, dm801c.tealInk, 'middle'))
  return dm801Svg(760, 352, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the set-theory mirror: ∩ / ∪ / complement beside  */
/* ∧ / ∨ / ′ — one algebra, two worlds                                 */
/* ------------------------------------------------------------------ */
const dm801F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm801Txt(380, 18, 'THE SET-THEORY MIRROR — ONE ALGEBRA, TWO WORLDS', 12.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(193, 42, 'THE BOOLEAN WORLD — {0, 1}', 10, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(380, 42, '↔', 12, dm801c.orange, 'middle', '700'))
  parts.push(dm801Txt(567, 42, 'THE SET WORLD — SUBSETS OF U', 10, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(567, 58, 'Set Theory owns this side — named, never re-taught', 8.5, dm801c.mid, 'middle'))
  const rows: Array<[string, string]> = [
    ['x ∧ y — the Boolean product', 'A ∩ B — intersection'],
    ['x ∨ y — the Boolean sum', 'A ∪ B — union'],
    ['x′ — the complement of x', 'A′ — complement within the universe U'],
    ['x ∧ 1 = x — the identity law', 'A ∩ U = A — intersect U changes nothing'],
    ['x ∧ x′ = 0 — the complement law', 'A ∩ A′ = ∅ — a set meets its complement nowhere'],
    ['(x ∧ y)′ = x′ ∨ y′ — De Morgan', '(A ∩ B)′ = A′ ∪ B′ — De Morgan, mirrored'],
  ]
  rows.forEach((r, i) => {
    const y = 72 + i * 52
    parts.push(dm801Rect(26, y, 334, 46, 0, i % 2 === 0 ? dm801c.panel : dm801c.white, i % 2 === 0 ? 0.5 : 1, dm801c.sep, 1.1))
    parts.push(dm801Rect(400, y, 334, 46, 0, i % 2 === 0 ? dm801c.panel : dm801c.white, i % 2 === 0 ? 0.5 : 1, dm801c.sep, 1.1))
    parts.push(dm801Txt(193, y + 28, r[0], 10, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(567, y + 28, r[1], 10, dm801c.ink, 'middle', '700'))
    parts.push(dm801Dot(380, y + 23, dm801c.orange, 3.2))
  })
  // census strip
  parts.push(dm801Rect(26, 392, 708, 58, 8, dm801c.panel2, 0.9, dm801c.amber, 1.8))
  parts.push(dm801Txt(380, 412, 'the mirror runs on membership: a truth table runs each row over {0, 1} exactly as a membership table runs each element over {out, in} — and every law of the census wears a set costume, line for line', 9.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(380, 432, 'run it on U = {1, 2, 3, 4}, A = {1, 2}, B = {2, 3}: A ∩ B = {2} so (A ∩ B)′ = {1, 3, 4}; A′ = {3, 4}, B′ = {1, 4}, and A′ ∪ B′ = {1, 3, 4} — De Morgan, mirrored', 9.5, dm801c.tealInk, 'middle'))
  parts.push(dm801Txt(380, 452, 'Set Theory owns the set-side depth — the powerset algebra lesson 8.3 names in its abstract register — named forward here, never re-taught', 9.5, dm801c.tealInk, 'middle'))
  return dm801Svg(760, 462, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the merge law (x ∧ y) ∨ (x ∧ y′) = x verified */
/* on the four input pairs, with the algebraic chain beside it         */
/* ------------------------------------------------------------------ */
const dm801S1 = (): string => {
  const parts: string[] = []
  parts.push(dm801Txt(380, 16, 'S1 — THE MERGE LAW (x ∧ y) ∨ (x ∧ y′) = x, VERIFIED ON THE FOUR INPUT PAIRS', 11.5, dm801c.ink, 'middle', '700'))
  // left panel — the four-row table
  parts.push(dm801Rect(26, 32, 404, 254, 10, dm801c.panel, 0.4, dm801c.sep, 1.6))
  parts.push(dm801Txt(228, 52, 'THE FOUR-ROW EXHAUSTION', 10, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(228, 68, 'run every pair through both sides', 8.5, dm801c.mid, 'middle'))
  const hy = 88
  parts.push(dm801Rect(36, hy - 15, 384, 24, 5, dm801c.tealInk, 0.12, dm801c.tealInk, 1.2))
  parts.push(dm801Txt(64, hy, 'x', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(92, hy, 'y', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(150, hy, 'x ∧ y', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(210, hy, 'x ∧ y′', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(278, hy, 'LEFT SIDE', 8.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(330, hy, 'x', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(378, hy, '=', 10, dm801c.tealInk, 'middle', '700'))
  dm801Pairs.forEach((p, i) => {
    const y = hy + 22 + i * 34
    parts.push(dm801Rect(38, y - 12, 380, 28, 0, i % 2 === 0 ? dm801c.white : dm801c.panel, 0.9, dm801c.sep, 1))
    const xy = dm801AND(p[0], p[1]), xny = dm801AND(p[0], dm801NOT(p[1]))
    parts.push(dm801Txt(64, y + 4, String(p[0]), 10, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(92, y + 4, String(p[1]), 10, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(150, y + 4, String(xy), 10, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(210, y + 4, String(xny), 10, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(278, y + 4, String(dm801OR(xy, xny)), 10.5, dm801c.green, 'middle', '700'))
    parts.push(dm801Txt(330, y + 4, String(p[0]), 10.5, dm801c.green, 'middle', '700'))
    parts.push(dm801Txt(378, y + 4, '✓', 10.5, dm801c.green, 'middle', '700'))
  })
  parts.push(dm801Txt(228, hy + 30 + 4 * 34, '4 pairs, 4 matches — the left side IS x', 9.5, dm801c.mid, 'middle', '700'))
  // right panel — the algebraic chain
  parts.push(dm801Rect(446, 32, 288, 254, 10, dm801c.white, 0.9, dm801c.sep, 1.6))
  parts.push(dm801Txt(590, 52, 'THE ALGEBRAIC CHAIN — NO TABLE', 10, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(590, 82, '(x ∧ y) ∨ (x ∧ y′)', 11.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(590, 110, '= x ∧ (y ∨ y′)', 11, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(590, 128, '— distributive I: pull x out', 8.5, dm801c.mid, 'middle'))
  parts.push(dm801Txt(590, 156, '= x ∧ 1', 11, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(590, 174, '— complement: y ∨ y′ = 1', 8.5, dm801c.mid, 'middle'))
  parts.push(dm801Txt(590, 202, '= x', 11, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(590, 220, '— identity: x ∧ 1 = x', 8.5, dm801c.mid, 'middle'))
  parts.push(dm801Badge(590, 254, 'TABLE OR ALGEBRA — EITHER PROVES IT', dm801c.panel, dm801c.green, dm801c.green, 8))
  // census strip
  parts.push(dm801Rect(26, 298, 708, 40, 8, dm801c.panel2, 0.9, dm801c.amber, 1.8))
  parts.push(dm801Txt(380, 322, 'the merge law in words: whatever y says, y OR NOT y is true — so x AND (y OR NOT y) keeps only x, and the two y-clauses merge into one', 9.5, dm801c.ink, 'middle', '700'))
  return dm801Svg(760, 348, 'The merge law verified on the four input pairs, with the three-step algebraic chain beside it', 'Left panel: a four-row table over the input pairs with columns x, y, x AND y, x AND y-prime, the left side, x, and the equals check — every row matches. Right panel: the algebraic chain — factor x out by the first distributive law, use the complement law y OR y-prime equals 1, then the identity law x AND 1 equals x. A strip states the reading in words.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the dual-writing panel: the pinned reduction   */
/* x ∧ (x′ ∨ y) = x ∧ y and its dual x ∨ (x′ ∧ y) = x ∨ y, both        */
/* verified on the four input pairs                                    */
/* ------------------------------------------------------------------ */
const dm801S2 = (): string => {
  const parts: string[] = []
  parts.push(dm801Txt(380, 16, 'S2 — DUAL-WRITING: THE PINNED REDUCTION AND ITS DUAL, BOTH VERIFIED ON THE FOUR PAIRS', 11.5, dm801c.ink, 'middle', '700'))
  // the pair band
  parts.push(dm801Rect(26, 32, 708, 58, 8, dm801c.panel, 0.45, dm801c.sep, 1.4))
  parts.push(dm801Txt(193, 56, 'THE LAW', 8.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(567, 56, 'ITS DUAL — SWAP ∧ WITH ∨', 8.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(193, 78, 'x ∧ (x′ ∨ y) = x ∧ y', 12.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Arrow(340, 72, 420, 72, dm801c.orange, 2.2, '', true))
  parts.push(dm801Txt(567, 78, 'x ∨ (x′ ∧ y) = x ∨ y', 12.5, dm801c.ink, 'middle', '700'))
  // the verification table
  parts.push(dm801Rect(26, 100, 708, 216, 10, dm801c.white, 0.9, dm801c.sep, 1.6))
  const hy = 126
  parts.push(dm801Rect(36, hy - 15, 688, 24, 5, dm801c.tealInk, 0.12, dm801c.tealInk, 1.2))
  parts.push(dm801Txt(62, hy, 'x', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(88, hy, 'y', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(182, hy, 'x ∧ (x′ ∨ y)', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(262, hy, 'x ∧ y', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(310, hy, '=', 10, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(432, hy, 'x ∨ (x′ ∧ y)', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(514, hy, 'x ∨ y', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(562, hy, '=', 10, dm801c.tealInk, 'middle', '700'))
  dm801Pairs.forEach((p, i) => {
    const y = hy + 24 + i * 40
    parts.push(dm801Rect(38, y - 14, 684, 33, 0, i % 2 === 0 ? dm801c.panel : dm801c.white, i % 2 === 0 ? 0.5 : 1, dm801c.sep, 1))
    const lhsA = dm801AND(p[0], dm801OR(dm801NOT(p[0]), p[1]))
    const rhsA = dm801AND(p[0], p[1])
    const lhsB = dm801OR(p[0], dm801AND(dm801NOT(p[0]), p[1]))
    const rhsB = dm801OR(p[0], p[1])
    parts.push(dm801Txt(62, y + 4, String(p[0]), 10, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(88, y + 4, String(p[1]), 10, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(182, y + 4, String(lhsA), 10.5, dm801c.green, 'middle', '700'))
    parts.push(dm801Txt(262, y + 4, String(rhsA), 10.5, dm801c.green, 'middle', '700'))
    parts.push(dm801Txt(310, y + 4, '✓', 10.5, dm801c.green, 'middle', '700'))
    parts.push(dm801Txt(432, y + 4, String(lhsB), 10.5, dm801c.orange, 'middle', '700'))
    parts.push(dm801Txt(514, y + 4, String(rhsB), 10.5, dm801c.orange, 'middle', '700'))
    parts.push(dm801Txt(562, y + 4, '✓', 10.5, dm801c.green, 'middle', '700'))
  })
  parts.push(dm801Txt(380, hy + 34 + 4 * 40, '4 pairs each — both the law and its dual hold: the duality principle witnessed on this row pair', 9.5, dm801c.mid, 'middle', '700'))
  // census strip
  parts.push(dm801Rect(26, 330, 708, 40, 8, dm801c.panel2, 0.9, dm801c.amber, 1.8))
  parts.push(dm801Txt(380, 354, 'the dual was written by the swap alone — ∧ became ∨, and nothing else moved: no bar flipped, no variable renamed — and the dual is a law too, checked on the same four pairs', 9.5, dm801c.ink, 'middle', '700'))
  return dm801Svg(760, 380, 'The pinned reduction and its dual, both verified on the four input pairs', 'A pair band at the top shows the law x AND (x-prime OR y) equals x AND y with a two-headed orange arrow to its dual x OR (x-prime AND y) equals x OR y. Beneath, a four-row table verifies both equations on every input pair, green columns for the law and orange columns for the dual. A strip states that the dual was written by the swap alone and is a law too.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — truth-table-to-DNF conversion: G = (x ∧ y) ∨  */
/* (x′ ∧ z), the ON rows 1, 3, 6, 7, the four-minterm twelve-literal   */
/* DNF, the 8.3 collapse named forward                                 */
/* ------------------------------------------------------------------ */
const dm801S3 = (): string => {
  const parts: string[] = []
  parts.push(dm801Txt(380, 16, 'S3 — TRUTH TABLE TO DNF: G = (x ∧ y) ∨ (x′ ∧ z) — MINTERMS 1, 3, 6, 7', 11.5, dm801c.ink, 'middle', '700'))
  const G = (x: number, y: number, z: number): number => dm801OR(dm801AND(x, y), dm801AND(dm801NOT(x), z))
  // left panel — the eight-row table
  parts.push(dm801Rect(26, 32, 398, 380, 10, dm801c.panel, 0.4, dm801c.sep, 1.6))
  parts.push(dm801Txt(225, 52, 'THE EIGHT-ROW TABLE, READ FOR ON CELLS', 10, dm801c.tealInk, 'middle', '700'))
  const hy = 72
  parts.push(dm801Rect(36, hy - 15, 378, 24, 5, dm801c.tealInk, 0.12, dm801c.tealInk, 1.2))
  parts.push(dm801Txt(58, hy, 'row', 8.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(94, hy, 'x', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(120, hy, 'y', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(146, hy, 'z', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(200, hy, 'x ∧ y', 8.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(254, hy, 'x′ ∧ z', 8.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(310, hy, 'G', 9, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(366, hy, 'minterm', 8.5, dm801c.tealInk, 'middle', '700'))
  const onG = [1, 3, 6, 7]
  dm801Triples.forEach((t, i) => {
    const y = hy + 22 + i * 38
    const on = onG.includes(i)
    if (on) parts.push(dm801Rect(38, y - 13, 374, 29, 5, dm801c.panel2, 0.95, dm801c.amber, 1.8))
    else parts.push(dm801Rect(38, y - 13, 374, 29, 5, i % 2 === 0 ? dm801c.white : dm801c.panel, 0.9, dm801c.sep, 1.1))
    parts.push(dm801Txt(58, y + 4, String(i), 8.5, dm801c.mid, 'middle', '700'))
    parts.push(dm801Txt(94, y + 4, String(t[0]), 10, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(120, y + 4, String(t[1]), 10, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(146, y + 4, String(t[2]), 10, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(200, y + 4, String(dm801AND(t[0], t[1])), 10, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(254, y + 4, String(dm801AND(dm801NOT(t[0]), t[2])), 10, dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(310, y + 4, String(G(t[0], t[1], t[2])), 10.5, on ? dm801c.orange : dm801c.ink, 'middle', '700'))
    parts.push(dm801Txt(366, y + 4, on ? 'm' + i : '·', 9.5, on ? dm801c.orange : dm801c.mid, 'middle', '700'))
  })
  // right panel — the DNF assembly
  parts.push(dm801Rect(440, 32, 294, 380, 10, dm801c.white, 0.9, dm801c.sep, 1.6))
  parts.push(dm801Txt(587, 52, 'THE DNF, ASSEMBLED', 10, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(587, 76, 'G fires on rows 1, 3, 6, 7 —', 9.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(587, 92, 'one minterm per ON cell:', 9.5, dm801c.ink, 'middle', '700'))
  const gRows: Array<[string, string]> = [
    ['m1 = 001', 'x′ ∧ y′ ∧ z'],
    ['m3 = 011', 'x′ ∧ y ∧ z'],
    ['m6 = 110', 'x ∧ y ∧ z′'],
    ['m7 = 111', 'x ∧ y ∧ z'],
  ]
  gRows.forEach((m, i) => {
    const y = 120 + i * 32
    parts.push(dm801Rect(460, y - 12, 254, 26, 6, dm801c.panel2, 0.95, dm801c.amber, 1.6))
    parts.push(dm801Txt(587, y + 4, m[0] + '  →  ' + m[1], 9.5, dm801c.ink, 'middle', '700'))
  })
  parts.push(dm801Line(460, 256, 714, 256, dm801c.sep, 1.4))
  parts.push(dm801Txt(587, 278, 'G = (x′ ∧ y′ ∧ z) ∨ (x′ ∧ y ∧ z)', 9.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(587, 296, '∨ (x ∧ y ∧ z′) ∨ (x ∧ y ∧ z)', 9.5, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(587, 322, 'four minterms · twelve literals', 10, dm801c.mid, 'middle', '700'))
  parts.push(dm801Txt(587, 348, '8.3 owns the collapse:', 9.5, dm801c.tealInk, 'middle', '700'))
  parts.push(dm801Txt(587, 366, 'x′z ∨ xy — named forward', 10, dm801c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm801Rect(26, 424, 708, 40, 8, dm801c.panel2, 0.9, dm801c.amber, 1.8))
  parts.push(dm801Txt(380, 448, 'the conversion recipe: table the function, mark the ON cells, write one minterm per ON cell, OR them — four minterms, twelve literals here; the Karnaugh map of 8.3 collapses it to two terms, four literals', 9.5, dm801c.ink, 'middle', '700'))
  return dm801Svg(760, 472, 'The truth-table-to-DNF conversion for G, with minterms 1, 3, 6 and 7 assembled into the four-minterm form', 'Left panel: an eight-row table with columns row, x, y, z, x AND y, x-prime AND z, G, minterm — the ON rows 1, 3, 6, 7 highlighted with their minterm labels. Right panel: the DNF assembly — one minterm per ON cell, OR them together: four minterms, twelve literals, with the note that lesson 8.3 owns the collapse to x-prime z OR x y. A strip states the recipe.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 8.1 — Boolean expressions and algebra    */
/* ------------------------------------------------------------------ */
export const lessonDm801: Lesson = {
  id: 'dm-boolean-expressions-and-their-algebra',
  number: '8.1',
  title: 'Boolean Expressions and Their Algebra',
  concepts: [
    'Boolean variables and the two-valued world',
    'the Boolean operations AND, OR, NOT',
    'the law census — identity, domination, idempotent, complement',
    'the distributive pair (BOTH laws)',
    'De Morgan and involution',
    'the duality principle',
  ],
  objectives: [
    'Define the Boolean variable and the two-valued world — 0 as false, 1 as true, never as numbers — and build the AND, OR and NOT tables the whole algebra stands on, reading the set-theory mirror beside them.',
    'State the full law census — identity, domination, idempotent, complement, commutative, associative, absorption — and verify every law by the standing proof technique: exhaustive table check on the two rows, the four pairs, or the eight triples.',
    'Prove both distributive laws and recognize them as the algebra\u2019s signature, marking exactly where the ordinary-arithmetic analogy holds and where it breaks — one distributive is arithmetic\u2019s own, the other is Boolean-only.',
    'Apply De Morgan\u2019s laws in both directions, name the involution law for double negation, and walk the pinned reduction x AND (NOT x OR y) = x AND y through its two-case audit on x.',
    'Build the eight-row truth table of the pinned F = (x OR y) AND z, read its minterms 3, 5 and 7, construct the three-minterm nine-literal disjunctive normal form, and census the 8 input triples and the 256 functions of three variables.',
    'Write the dual of any law by swapping AND with OR and 0 with 1, check that the dual of every census law is another law, and place the chapter arc — 8.2 the silicon, 8.3 the minimization — with the GATE CS shapes priced.',
  ],
  prerequisites: ['dm-the-logic-toolkit-assembled', 'dm-properties-and-closures'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The eighth chapter opens the algebra of the two-valued world — the mathematics that turns logic into a machine. Chapter 1 assembled the logic toolkit: propositions, truth tables, the connectives AND, OR and NOT, the anatomy of implication, the quantifiers. That toolkit was proof-theory shaped — it asked which arguments are valid — and the Mathematical Logic shelf owns its deeper theory. This chapter takes the same three operations and treats them as ALGEBRA: variables that range over exactly two values, expressions built with three operations, and a census of laws that reads like a strangely compressed arithmetic. The compression is the whole point. Because the domain has exactly two elements, every identity can be proved by running every input — two rows for one variable, four pairs for two, eight triples for three — and the engine that guards this chapter verified every law in this lesson that way, exhaustively, before a word of the prose was written. The chapter also carries the book\u2019s positioning contract, stated once and honoured throughout: the propositional proof theory belongs to Mathematical Logic, named forward and never re-taught; the hardware depth — timing diagrams, flip-flops, sequential circuits — belongs to Digital Logic Design, named as the next door; Set Theory owns the mirror algebra this lesson draws in its first section; and this chapter owns the algebra and the circuits. Lesson 8.2 builds the silicon; lesson 8.3 minimizes it. This lesson builds the laws.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the engine before the prose existed. First, the two-valued world: the Boolean variable defined, the bit census read — 0 as false, 1 as true, never as numbers — and the AND, OR and NOT tables drawn, with the set-theory mirror (conjunction as intersection, disjunction as union, negation as complement) standing beside them. Second, the law census: identity, domination, idempotent, the complement pair that defines the algebra, commutative and associative for both operations, BOTH distributive laws — the algebra\u2019s signature — absorption both ways, and the standing proof technique that certifies them all: exhaustive table check. Third, De Morgan and the complement world: both directions on all four input pairs, the involution law named, and the pinned reduction $x \\wedge (x\u2019 \\vee y) = x \\wedge y$ walked slowly through its two-case audit. Fourth, truth tables and minterms: the pinned $F = (x \\vee y) \\wedge z$, its eight-row table with the engine\u2019s census 0, 0, 0, 1, 0, 1, 0, 1, its minterms 3, 5 and 7, its three-minterm nine-literal disjunctive normal form, and the function census — 8 input triples, 256 Boolean functions of three variables. Fifth, duality: swap AND with OR and 0 with 1, and every law in the census flips into another law. Sixth, the exam shape and the chapter arc.',
    },
    /* -------------------------------------------------------------- */
    /* 1. THE TWO-VALUED WORLD                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Two-Valued World' },
    {
      kind: 'para',
      text: 'Begin with the domain, because everything else in the chapter is downstream of it. A Boolean variable is a variable that ranges over exactly two values, 0 and 1 — the bit census. The pin is semantic, and this lesson states it the way the engine states it: 0 reads FALSE and 1 reads TRUE, and neither value is ever read as a number. There is no 2, no one-half, no negative; there is no magnitude relationship between the two values beyond the pairing of each with its complement; and every expression, however deeply nested, still evaluates to one of the two atoms 0 and 1, because the operations are total functions on the two-element set — the domain is closed under them, a closure in exactly the sense chapter 5 defined when it spoke of properties and closures. This smallness is not a poverty. It is the working capital of the whole chapter: because the domain is finite and tiny, every identity between expressions can be checked by running every input, so a complete proof of a one-variable law costs two rows, a two-variable law costs the four input pairs, and a three-variable law costs the eight input triples. The machines of lesson 8.2 are built from this census; the minimization of lesson 8.3 is played on it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Boolean variable (and the bit census)',
      text: 'A BOOLEAN VARIABLE is a variable whose domain is exactly the two-element set $\\{0, 1\\}$, read as truth values: 0 is FALSE and 1 is TRUE. Thus the algebra has exactly TWO ATOMS, 0 and 1, and every expression over Boolean variables evaluates to one of them — the three operations are total functions on $\\{0, 1\\}$ and the set is closed under them. The bit census, the semantic pin of the whole chapter: 0 and 1 are read as false and true, NEVER as numbers — the arithmetic of the integers is a different algebra, and any habit imported from it must show a law\u2019s passport at the door. In the engine\u2019s word-language this lesson uses interchangeably with the symbols: x AND y, x OR y, NOT x.',
    },
    {
      kind: 'para',
      text: 'The three operations are each defined by a table, and the table is the whole definition — there is no deeper ground to stand on. AND — the Boolean product, written $x \\wedge y$, or compactly $xy$ — is true exactly when both inputs are true: of its four rows, exactly one reads 1, the row $1 \\wedge 1 = 1$. OR — the Boolean sum, written $x \\vee y$, or compactly $x + y$ in Boole\u2019s costume — is false exactly when both inputs are false: exactly one of its four rows reads 0, the row $0 \\vee 0 = 0$. NOT — the complement, written $x\u2019$ or $\\bar{x}$ — flips the one value it owns: $0\u2019 = 1$ and $1\u2019 = 0$, a two-row table and the whole of it. Figure F1 draws the three tables as one panel, with the bit census and the two atoms stated beneath. Read the single-1 row of AND and the single-0 row of OR as the pair of census facts the exam register loves: AND is the all-or-nothing operation, OR is the anything-operation, and NOT is the mirror that turns each into the machinery of the other.',
    },
    {
      kind: 'figure',
      caption: 'The three operations on the two-valued world, drawn as one panel. AND — the Boolean product — owns exactly one row reading 1: $1 \\wedge 1 = 1$. OR — the Boolean sum — owns exactly one row reading 0: $0 \\vee 0 = 0$. NOT — the complement — is the two-row flip $0\u2019 = 1$, $1\u2019 = 0$. Beneath: the bit census — 0 reads false and 1 reads true, never as numbers — and the two atoms 0 and 1, the whole domain, closed under all three operations.',
      svg: dm801F1(
        'The AND, OR and NOT tables drawn as one panel, with the single 1-row of AND and single 0-row of OR highlighted',
        'Three table panels side by side. The AND panel lists the four input pairs with results 0, 0, 0, 1, the last row highlighted amber with the value in orange and the note that one row reads 1. The OR panel lists results 0, 1, 1, 1, the first row highlighted with the note that one row reads 0. The NOT panel lists the two rows 0 to 1 and 1 to 0. A strip beneath states the bit census — 0 reads false and 1 reads true, never as numbers — and that the two atoms of the algebra are 0 and 1, with every one-variable identity checked on 2 rows and every two-variable identity on the 4 input pairs.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The three operations, formally',
      text: 'AND (the Boolean product): $x \\wedge y = 1$ exactly when $x = 1$ AND $y = 1$ — one 1-row in the four-row table. OR (the Boolean sum): $x \\vee y = 0$ exactly when $x = 0$ AND $y = 0$ — one 0-row. NOT (the complement): $x\u2019 = 1 - x$, the two-row flip. Thus $1 \\wedge 1 = 1$ while $1 \\wedge 0 = 0 \\wedge 1 = 0 \\wedge 0 = 0$; $0 \\vee 0 = 0$ while $0 \\vee 1 = 1 \\vee 0 = 1 \\vee 1 = 1$; and NOT is an involution in the making — flipping twice returns the start. The compact costumes, when the algebra wants to read like arithmetic: $xy$ for AND, $x + y$ for OR, $x\u2019$ for NOT — with the standing warning that the costume is a notation, not a promise of arithmetic behaviour.',
    },
    {
      kind: 'example',
      title: 'Illustration — reading the tables cold',
      steps: [
        'Take the bit census as the domain: $x, y \\in \\{0, 1\\}$, read as false and true.',
        'Read AND row by row: $1 \\wedge 1 = 1$ — the only row reading 1; and $1 \\wedge 0 = 0$, $0 \\wedge 1 = 0$, $0 \\wedge 0 = 0$.',
        'Read OR row by row: $0 \\vee 0 = 0$ — the only row reading 0; and $0 \\vee 1 = 1$, $1 \\vee 0 = 1$, $1 \\vee 1 = 1$.',
        'Read NOT in full: $0\u2019 = 1$ and $1\u2019 = 0$ — two rows, the whole table.',
        'Now nest: $\\text{NOT}(1 \\wedge 0) = \\text{NOT}(0) = 1$, and $(1 \\vee 0) \\wedge 1 = 1 \\wedge 1 = 1$ — the tables close under any nesting, and every compound still lands on one of the two atoms.',
      ],
      answer: 'AND reads 1 only on $(1, 1)$; OR reads 0 only on $(0, 0)$; NOT flips $0 \\leftrightarrow 1$; and any nested compound — $\\text{NOT}(1 \\wedge 0) = 1$, $(1 \\vee 0) \\wedge 1 = 1$ — still evaluates to one of the two atoms.',
    },
    {
      kind: 'para',
      text: 'The operations are old friends, and the lesson is deliberate about which shelf owns which depth — the no-duplication contract of the master plan, stated once and honoured throughout. Chapter 1\u2019s The Logic Toolkit, Assembled built these same tables for propositions: conjunction, disjunction, negation, the truth-table method, implication\u2019s anatomy. That toolkit — and the Mathematical Logic shelf behind it — owns the PROOF THEORY: derivations, argument validity, the connectives beyond the algebraic three. This chapter owns the ALGEBRA: the law census, the normal forms, the circuits, the minimization. The boundary is honoured in both directions — no derivation systems appear here, and the logic shelf\u2019s implication connective is deliberately absent from the law census (section three states exactly why). What carries over from chapter 1 is the truth table itself, promoted from a validity check into the standing proof technique of a finite algebra. And chapter 5\u2019s Properties and Closures supplies the other inheritance: closure is why the two-valued world is a world at all — every expression names 0 or 1, so expressions feed expressions and the domain never leaks.',
    },
    {
      kind: 'para',
      text: 'The second mirror stands on the sets, and it is worth drawing in the first section because it licenses the whole vocabulary. Read a Boolean variable not as a truth value but as a SUBSET of a fixed universe $U$ — one bit per element, in or out — and the three operations become the oldest operations of Set Theory. Conjunction is intersection: $x \\wedge y$ mirrors $A \\cap B$, true exactly on the elements that are in both. Disjunction is union: $x \\vee y$ mirrors $A \\cup B$. Negation is complement relative to the universe: $x\u2019$ mirrors $A\u2019$, everything outside $A$. The identity law $x \\wedge 1 = x$ mirrors $A \\cap U = A$ — intersecting with everything changes nothing; the complement law $x \\wedge x\u2019 = 0$ mirrors $A \\cap A\u2019 = \\emptyset$ — a set and its complement share no element; De Morgan\u2019s $(x \\wedge y)\u2019 = x\u2019 \\vee y\u2019$ mirrors $(A \\cap B)\u2019 = A\u2019 \\cup B\u2019$ — the complement of an intersection is the union of the complements. A membership table runs each element over out / in exactly as the truth table runs each row over 0 / 1, and every law of the census wears a set costume, line for line. Figure F8 draws the mirror panel; the exercise ladder runs a concrete universe through it. Set Theory owns the set-side depth — the powerset correspondence that lesson 8.3 names in its abstract register — and it is named forward here, never re-taught.',
    },
    {
      kind: 'figure',
      caption: 'The set-theory mirror: one algebra, two worlds. Left — the Boolean world on $\\{0, 1\\}$: the product $x \\wedge y$, the sum $x \\vee y$, the complement $x\u2019$, with the identity law $x \\wedge 1 = x$, the complement law $x \\wedge x\u2019 = 0$, and De Morgan $(x \\wedge y)\u2019 = x\u2019 \\vee y\u2019$. Right — the set world on the subsets of $U$: intersection $A \\cap B$, union $A \\cup B$, complement $A\u2019$, with $A \\cap U = A$, $A \\cap A\u2019 = \\emptyset$, and $(A \\cap B)\u2019 = A\u2019 \\cup B\u2019$. The strip runs a concrete universe — $U = \\{1, 2, 3, 4\\}$, $A = \\{1, 2\\}$, $B = \\{2, 3\\}$ — through De Morgan, mirrored. Set Theory owns the set side: named forward, never re-taught.',
      svg: dm801F8(
        'The set-theory mirror panel: intersection, union and complement beside AND, OR and NOT, with the mirrored laws',
        'Two columns of six paired rows. Left column, the Boolean world: x AND y the Boolean product; x OR y the Boolean sum; x-prime the complement; x AND 1 equals x the identity law; x AND x-prime equals 0 the complement law; and De Morgan, the complement of x AND y equals x-prime OR y-prime. Right column, the set world: A intersect B, A union B, A-prime the complement within the universe, A intersect U equals A, A intersect A-prime equals the empty set, and De Morgan mirrored, the complement of A intersect B equals A-prime union B-prime. Orange dots mark the mirror between the columns. A strip beneath runs the universe one-two-three-four with A one-two and B two-three through De Morgan: A intersect B is two, its complement is one-three-four, and A-prime union B-prime is one-three-four — equal. A final line names Set Theory as the owner of the set-side depth.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Boole 1847 and 1854 — and Shannon 1938',
      text: 'George Boole, a self-taught Lincolnshire schoolmaster turned professor at Cork, published The Mathematical Analysis of Logic in 1847 and An Investigation of the Laws of Thought in 1854 — and the second book is where this lesson\u2019s notation was born. Boole\u2019s variables were classes, not bits: 1 stood for the universe of discourse, 0 for the empty class, AND read as class multiplication, OR as a capped addition (union, with $1 + 1 = 1$ by design, not by accident), NOT as $1 - x$. Hence Boolean product and Boolean sum, the compact costumes this lesson wears when it wants the algebra to read like arithmetic. The distillation to the two-valued register that runs machines — variables over exactly $\\{0, 1\\}$, the law census as a finite algebra — came later, and the bridge to hardware came in 1938: Claude Shannon\u2019s master\u2019s thesis, A Symbolic Analysis of Relay and Switching Circuits, showed that switching circuits compute exactly the Boolean expressions this chapter studies. That thesis is lesson 8.2\u2019s own story — the silicon seat — and it is named forward there, never re-taught.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three traps at the gate',
      text: '(1) 0 AND 1 ARE TRUTH VALUES, NOT NUMBERS. The bit census is the semantic pin: there is no 2 anywhere in this algebra — in the Boolean sum, $1 \\vee 1 = 1$ (idempotent law), never 2; and $1 \\wedge 1 = 1$ is not one-times-one inherited from arithmetic but a row of the defining table. (2) THE TABLES ARE THE DEFINITIONS. There is nothing underneath $1 \\wedge 1 = 1$, $1 \\wedge 0 = 0$, $0 \\wedge 1 = 0$, $0 \\wedge 0 = 0$ — do not ask AND to explain itself; it is its table. (3) THE IMPLICATION CONNECTIVE IS NOT ONE OF THE THREE. This algebra runs on $\\wedge$, $\\vee$ and $\\prime$ only; the conditional $\\to$ of chapter 1 belongs to Mathematical Logic\u2019s proof theory and has NO dual in the Boolean law census — section three returns to exactly this seam when it warns what De Morgan is and is not about.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE LAW CENSUS                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Law Census' },
    {
      kind: 'para',
      text: 'State the method before the laws, because the method certifies every one of them. A LAW of this algebra is an identity: two expressions built from variables with $\\wedge$, $\\vee$ and $\\prime$ that evaluate the same on EVERY input. Because the domain is finite — two rows for one variable, four input pairs for two, eight triples for three — the identity can be verified by running every input through both sides and comparing: a two-row, four-row or eight-row exhaustion. The engine that guards this chapter did exactly that for every law in this section before a word of the prose was written, and the tables inside this section\u2019s figures are its output, not hand-drawn claims. Exhaustion deserves its status as the standing proof technique: an identity claim between total functions on a finite set is proved the moment every input has been checked — there is nothing else to check, no hidden case, no limiting process. The method is honest about its reach, too. It proves identities in the two-valued algebra; it does not price arguments about infinite domains, which is the quantifier register of chapter 1\u2019s toolkit and Mathematical Logic\u2019s proof theory. For this algebra, the table is not a shortcut. It is the whole of the domain.',
    },
    {
      kind: 'derivation',
      title: 'Why the table is a proof',
      statement: 'Claim: an identity between Boolean expressions on $k$ variables is proved — completely — by checking all $2^k$ input rows, and nothing more is needed. The argument restates what a Boolean expression is.',
      steps: [
        {
          label: 'The domain is finite',
          formula: '\\{0,1\\}^k \\text{ carries exactly } 2^k \\text{ rows}',
          explanation: 'A Boolean expression on $k$ variables is a total function from the input rows to $\\{0, 1\\}$. For $k = 1$ that is 2 rows; for $k = 2$ the 4 input pairs; for $k = 3$ the 8 input triples — the census this lesson leans on at every turn.',
        },
        {
          label: 'An identity is function equality',
          formula: 'e_1 = e_2 \\iff e_1(r) = e_2(r) \\text{ for every row } r',
          explanation: 'Two expressions are equal exactly when they agree as functions — the same output on every input. There is no second notion of equality in the algebra: expressions ARE their tables.',
        },
        {
          label: 'Exhaustion covers the domain',
          formula: '\\text{all } 2^k \\text{ rows checked} \\Rightarrow \\text{agreement everywhere}',
          explanation: 'Once every row has been run through both sides and found equal, the universal claim has been verified on the entire domain. The finished table is the proof — not a sketch of one, not evidence for one.',
        },
        {
          label: 'The census of costs',
          formula: 'k = 1: 2 \\text{ rows}; \\quad k = 2: 4; \\quad k = 3: 8',
          explanation: 'One-variable laws cost two rows each — identity, domination, idempotent, complement. Two-variable laws cost the four input pairs — commutative, absorption, De Morgan. Three-variable laws cost the eight triples — associative, and both distributive laws.',
        },
      ],
      result: 'Hence the standing technique of the chapter: state the law, build the table, run every input, read the match column. Every verification table in this section is such a proof, engine-run before the prose; the L6 ladder makes the reader run one end to end.',
    },
    {
      kind: 'para',
      text: 'The census opens with the four one-variable laws, each verified on the two rows of the bit census. IDENTITY: $x \\wedge 1 = x$ and $x \\vee 0 = x$ — AND with 1 and OR with 0 change nothing. DOMINATION: $x \\wedge 0 = 0$ and $x \\vee 1 = 1$ — the constants, met on the wrong side, swallow the variable whole. IDEMPOTENT: $x \\wedge x = x$ and $x \\vee x = x$ — repetition is free; saying $x$ twice is saying it once. COMPLEMENT: $x \\vee x\u2019 = 1$ and $x \\wedge x\u2019 = 0$ — the defining pair of the algebra: every element owns a partner that joins with it to 1 and meets with it to 0, and no other familiar algebra gives every element this partner. Run each on both rows and watch the two-row exhaustion close every law at once: with $x = 0$, the four laws read $0 \\wedge 1 = 0$, $0 \\vee 0 = 0$, $0 \\wedge 0 = 0$, $0 \\vee 1 = 1$ and $0 \\wedge 1 = 0$; with $x = 1$, they read $1 \\wedge 1 = 1$, $1 \\vee 0 = 1$, $1 \\wedge 1 = 1$, $1 \\vee 1 = 1$ and $1 \\wedge 0 = 0$ — eight identities, two rows, a complete proof.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The one-variable law census (verified on the two rows)',
      text: 'IDENTITY: $x \\wedge 1 = x$ and $x \\vee 0 = x$. DOMINATION: $x \\wedge 0 = 0$ and $x \\vee 1 = 1$. IDEMPOTENT: $x \\wedge x = x$ and $x \\vee x = x$. COMPLEMENT — the pair that defines the algebra: $x \\vee x\u2019 = 1$ and $x \\wedge x\u2019 = 0$. Thus the constants 0 and 1 act as identities on one side of each operation and as annihilators on the other; every element is idempotent under both operations; and every element owns a complement that joins to 1 and meets to 0 — the three structural facts every later law exploits. On the engine\u2019s word-register: x AND 1 = x, x OR 0 = x; x AND 0 = 0, x OR 1 = 1; x AND x = x; x OR NOT x = 1 and x AND NOT x = 0.',
    },
    {
      kind: 'example',
      title: 'Illustration — the two-row exhaustion, run cold',
      steps: [
        'Take the two rows of the bit census in turn: $x = 0$, then $x = 1$ — the whole domain, nothing withheld.',
        'Check identity: $0 \\wedge 1 = 0$ and $1 \\wedge 1 = 1$, so $x \\wedge 1 = x$; and $0 \\vee 0 = 0$ and $1 \\vee 0 = 1$, so $x \\vee 0 = x$.',
        'Check domination: $0 \\wedge 0 = 0$ and $1 \\wedge 0 = 0$, so $x \\wedge 0 = 0$; and $0 \\vee 1 = 1$ and $1 \\vee 1 = 1$, so $x \\vee 1 = 1$.',
        'Check idempotent: $0 \\wedge 0 = 0$, $1 \\wedge 1 = 1$, $0 \\vee 0 = 0$, $1 \\vee 1 = 1$ — $x \\wedge x = x$ and $x \\vee x = x$, the law arithmetic cannot imitate.',
        'Hence all four one-variable laws are proved — two rows each, and the finished table IS the proof: no input was left unchecked, because none existed.',
      ],
      answer: 'All four one-variable laws — identity, domination, idempotent, complement — verified on the two rows of the bit census: the exhaustion is complete, so the table is the proof.',
    },
    {
      kind: 'para',
      text: 'The two-variable laws open the register that the exam dresses most often. COMMUTATIVE, both operations: $x \\wedge y = y \\wedge x$ and $x \\vee y = y \\vee x$ — order never matters, verified on the four input pairs. ASSOCIATIVE, both operations: $(x \\wedge y) \\wedge z = x \\wedge (y \\wedge z)$ and $(x \\vee y) \\vee z = x \\vee (y \\vee z)$ — grouping never matters, verified on the eight triples. Together they license the parenthesis-free habit: an AND-chain $w \\wedge x \\wedge y \\wedge z$ and an OR-chain $w \\vee x \\vee y \\vee z$ need no brackets, in any order — the convention the minterms of section four are written in. On the engine\u2019s word-register: x AND y = y AND x; x OR y = y OR x; (x AND y) AND z = x AND (y AND z), and the same for OR — commutative and associative for both operations. And then the pair that gives the algebra its signature. DISTRIBUTIVE, first direction: $x \\wedge (y \\vee z) = (x \\wedge y) \\vee (x \\wedge z)$ — the law ordinary arithmetic also owns, since multiplication distributes over addition. DISTRIBUTIVE, second direction: $x \\vee (y \\wedge z) = (x \\vee y) \\wedge (x \\vee z)$ — addition distributing over multiplication, a LAW here and a FALSEHOOD in arithmetic. Figure F3 verifies both on the same eight triples, side by side, 16 checks in all — the engine\u2019s own census, drawn.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The distributive pair — the algebra\u2019s signature',
      text: 'BOTH DISTRIBUTIVE LAWS HOLD, each verified on the 8 input triples. AND over OR: $x \\wedge (y \\vee z) = (x \\wedge y) \\vee (x \\wedge z)$ — the direction arithmetic also owns ($\\times$ over $+$). OR over AND: $x \\vee (y \\wedge z) = (x \\vee y) \\wedge (x \\vee z)$ — the direction arithmetic does NOT own: with numbers, $2 + (3 \\times 4) = 14$ while $(2 + 3) \\times (2 + 4) = 30$. Thus the two-valued world is distributive in BOTH directions at once — the algebra\u2019s signature — and it is why any Boolean expression can be re-dressed at will: an OR-of-ANDs can be multiplied out into an AND-of-ORs, and an AND-of-ORs factored back, the two normal forms of section four\u2019s world. Engine-verified: 8 triples, 16 checks, all green before the prose.',
    },
    {
      kind: 'figure',
      caption: 'The signature: BOTH distributive laws verified side by side, on the same eight input triples. Left — AND over OR, $x \\wedge (y \\vee z) = (x \\wedge y) \\vee (x \\wedge z)$, arithmetic\u2019s own direction. Right — OR over AND, $x \\vee (y \\wedge z) = (x \\vee y) \\wedge (x \\vee z)$, the Boolean-only direction. Sixteen checks, sixteen matches — and the strip prices the arithmetic break: $2 + (3 \\times 4) = 14$ but $(2 + 3) \\times (2 + 4) = 30$, so addition does not distribute over multiplication anywhere outside the two-valued world.',
      svg: dm801F3(
        'Both distributive laws verified on the eight input triples, side by side panels with match marks on every row',
        'Two table panels side by side, each with header row x, y, z, left side, right side, equals. The left panel, headed distributive one, AND over OR, with the law x AND (y OR z) equals (x AND y) OR (x AND z), lists the eight input triples with the left and right columns both computed and matching, a green check on every row. The right panel, headed distributive two, OR over AND, with the law x OR (y AND z) equals (x OR y) AND (x OR z), likewise lists eight matching rows with green checks. A strip beneath states that both laws hold on all eight triples — sixteen checks — and that the first is arithmetic\u2019s own while the second breaks in arithmetic, with the witness two plus three times four equals fourteen against two plus three times two plus four equals thirty.',
      ),
    },
    {
      kind: 'para',
      text: 'The census invites the arithmetic analogy, and the lesson prices it honestly — where it holds, and where it breaks. Read AND as multiplication and OR as addition, and the first rows of the analogy hold perfectly: $x \\wedge 1 = x$ mirrors $x \\times 1 = x$; $x \\vee 0 = x$ mirrors $x + 0 = x$; $x \\wedge 0 = 0$ mirrors $x \\times 0 = 0$; and the first distributive law is exactly the arithmetic one. Then the analogy fails, in both directions at once. Domination on the OR side — $x \\vee 1 = 1$ — has no arithmetic counterpart: $x + 1 = 1$ only for $x = 0$. Idempotence holds nowhere in arithmetic: $x + x = 2x$, not $x$, and $x \\times x = x^2$, not $x$ — only the two atoms 0 and 1 happen to satisfy these, which is precisely why the two-valued world is idempotent and the integers are not. The second distributive is a law here and a falsehood there. And the complement pair has no arithmetic costume at all: $x \\wedge x\u2019 = 0$ gestures at $x + (-x) = 0$, but that needs negatives — a whole second copy of the number line — while the two-valued world keeps only the two atoms and the flip between them. Table 1 prices the analogy row by row; the warn callout beneath it collects the three traps the exam sets on exactly this seam.',
    },
    {
      kind: 'table',
      caption: 'The ordinary-arithmetic analogy, priced row by row — where AND-as-multiplication and OR-as-addition hold, and where they break. The verdict column is the register the exam attacks: import a law the census has not certified, and the analogy fails silently.',
      head: ['the Boolean law', 'the arithmetic costume', 'the verdict'],
      rows: [
        ['$x \\wedge 1 = x$ — identity', '$x \\times 1 = x$', 'holds — 1 is the multiplicative identity in both worlds'],
        ['$x \\vee 0 = x$ — identity', '$x + 0 = x$', 'holds — 0 is the additive identity in both worlds'],
        ['$x \\wedge 0 = 0$ — domination', '$x \\times 0 = 0$', 'holds — 0 annihilates in both worlds'],
        ['$x \\vee 1 = 1$ — domination', '$x + 1 = 1$ only when $x = 0$', 'breaks — arithmetic has no universal absorber'],
        ['$x \\wedge x = x$ — idempotent', '$x \\times x = x^2$, not $x$', 'breaks — only 0 and 1 square to themselves'],
        ['$x \\vee x = x$ — idempotent', '$x + x = 2x$, not $x$', 'breaks — doubling is a real move in arithmetic'],
        ['$x \\wedge (y \\vee z) = (x \\wedge y) \\vee (x \\wedge z)$', '$\\times$ distributes over $+$', 'holds — arithmetic owns this direction'],
        ['$x \\vee (y \\wedge z) = (x \\vee y) \\wedge (x \\vee z)$', '$2 + (3 \\times 4) = 14$; $(2 + 3) \\times (2 + 4) = 30$', 'breaks — the Boolean-only signature'],
        ['$x \\wedge x\u2019 = 0$ — complement', '$x + (-x) = 0$', 'a different world — no negatives, no subtraction'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The arithmetic-analogy trap',
      text: '(1) NO CANCELLATION. From $x \\vee 1 = x \\vee 0$ you may NOT cancel the $x$: both sides are 1 by domination, yet $1 \\neq 0$ — the step that is legal in every ring is a falsehood in this algebra, and the exam sets it every year. (2) THE BOOLEAN SUM CAPS AT 1. In the OR table, $1 \\vee 1 = 1$ by idempotence — there is no 2 to carry, ever; the half adder of 8.2 is the machine that manufactures the missing carry bit precisely because the algebra will not. (3) DISTRIBUTION RUNS BOTH WAYS HERE. The move arithmetic forbids — addition distributing over multiplication — is a LAW in this algebra: $x \\vee (y \\wedge z) = (x \\vee y) \\wedge (x \\vee z)$, engine-verified on all 8 triples. Price the habit: import no law the census has not certified.',
    },
    {
      kind: 'para',
      text: 'The census closes with the pair that deletes whole subexpressions, and the pair the L6 ladder proves from the rest of the census without a single table. ABSORPTION, both ways: $x \\vee (x \\wedge y) = x$ and $x \\wedge (x \\vee y) = x$. Read the first aloud: if $x$ is already on the table, the clause that asks for $x$ AND something else adds nothing — whatever $x$ is, the disjunction is settled by $x$. Read the second: the clause that asks for $x$ OR something else gives nothing new — the conjunction is capped by $x$. Each is verified on the four input pairs; each can also be derived algebraically — the first absorption follows from identity, distributivity and domination alone ($x \\vee (x \\wedge y) = (x \\vee x) \\wedge (x \\vee y)$ is one route, and the cleaner chain through $x \\wedge 1$ is the L6 ladder\u2019s first summit). Absorption is the engine of every simplification the book will run: it is the law that lets a nine-literal expression become a two-literal one in section four\u2019s exercises, and the law the Karnaugh maps of 8.3 turn into pictures. Figure F2 gathers the whole census — twelve laws in rows, each with its dual — and reading that figure vertically is the last section\u2019s entire subject.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Absorption (both ways)',
      text: 'ABSORPTION: $x \\vee (x \\wedge y) = x$ and $x \\wedge (x \\vee y) = x$ — verified on the 4 input pairs, and provable from the census itself with no table at all (the L6 ladder\u2019s first summit: identity, distributivity and domination, nothing else). Thus an AND-clause already contained in an OR-term is absorbed by that term, and an OR-term already containing an AND-clause is absorbed by that clause — the deletion law that powers every simplification from this lesson\u2019s exercises to the Karnaugh maps of lesson 8.3. On the engine\u2019s word-register: x OR (x AND y) = x; x AND (x OR y) = x.',
    },
    {
      kind: 'figure',
      caption: 'The law census as a table-figure: twelve laws in rows, each with its dual — identity, domination, idempotent, complement, commutative, associative, distributive I and II, absorption, De Morgan, involution, and the pinned reduction $x \\wedge (x\u2019 \\vee y) = x \\wedge y$ with its dual $x \\vee (x\u2019 \\wedge y) = x \\vee y$. The dual column is never empty: swap $\\wedge$ with $\\vee$ and 0 with 1, and every row flips into its partner — the engine verified every statement exhaustively before the prose, on the two rows, the four pairs, or the eight triples.',
      svg: dm801F2(
        'The law census: twelve laws in rows, each with its dual — the full register of the two-valued algebra',
        'A twelve-row table figure with columns for the law name, the statement, and its dual. Row one, identity: x AND 1 equals x, dual x OR 0 equals x. Row two, domination: x AND 0 equals 0, dual x OR 1 equals 1. Row three, idempotent: x AND x equals x, dual x OR x equals x. Row four, complement: x AND x-prime equals 0, dual x OR x-prime equals 1. Row five, commutative: x AND y equals y AND x, dual x OR y equals y OR x. Row six, associative for AND, dual associative for OR. Row seven, distributive one: x AND (y OR z) equals (x AND y) OR (x AND z), whose dual is the next row. Row eight, distributive two: x OR (y AND z) equals (x OR y) AND (x OR z), the dual of the row above. Row nine, absorption: x OR (x AND y) equals x, dual x AND (x OR y) equals x. Row ten, De Morgan: the complement of x AND y equals x-prime OR y-prime, dual the complement of x OR y equals x-prime AND y-prime. Row eleven, involution: the complement of x-prime equals x, self-dual. Row twelve, the pinned reduction: x AND (x-prime OR y) equals x AND y, dual x OR (x-prime AND y) equals x OR y. A strip beneath states the twelve laws each with a dual, exhaustively verified, and the exhaustion convention: two rows, four pairs, eight triples.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the census figure vertically and the last pattern of the section appears: the dual column is never empty, and none of the twelve duals is a stranger. Swap $\\wedge$ with $\\vee$ and 0 with 1, and identity flips into identity, domination into domination, idempotent into idempotent, complement into complement; the first distributive flips into the second — which is why the engine checked BOTH distributive laws on the same eight triples, and why that double check is itself the duality principle witnessed; absorption flips into its partner; De Morgan flips into De Morgan; the pinned reduction flips into a law this lesson proves in section three. Involution flips into itself — self-dual, the one row of the census whose dual column just says so. This is not a coincidence collection. It is a principle of the algebra — the subject of section five — and the census figure is its evidence table: every law the chapter states arrives with a partner, and the partner is always another law of the same census.',
    },
    /* -------------------------------------------------------------- */
    /* 3. DE MORGAN AND THE COMPLEMENT WORLD                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'De Morgan and the Complement World' },
    {
      kind: 'para',
      text: 'The complement is the mirror of the algebra, and this section teaches the two facts that make the mirror navigable. The first is small and beautiful: flipping twice returns the start — $\\overline{\\overline{x}} = x$, or $(x\u2019)\u2019 = x$ — the law the textbooks call INVOLUTION, the double-negation law. It is verified on the two rows in a single breath: $0 \\to 1 \\to 0$ and $1 \\to 0 \\to 1$. The second is the pair that carries De Morgan\u2019s name, and it is a pair: $\\overline{x \\wedge y} = \\overline{x} \\vee \\overline{y}$ and $\\overline{x \\vee y} = \\overline{x} \\wedge \\overline{y}$ — in the engine\u2019s word-language, NOT(x AND y) = NOT x OR NOT y, and NOT(x OR y) = NOT x AND NOT y. Each direction is verified on all four input pairs, and Figure F4 draws both verifications side by side. The reading to memorize is one line: break the bar and flip the operation. The complement of a meet is the join of the complements; the complement of a join is the meet of the complements. In the set costume, the same pair reads $(A \\cap B)\u2019 = A\u2019 \\cup B\u2019$ and $(A \\cup B)\u2019 = A\u2019 \\cap B\u2019$ — the mirror laws of Figure F8, run again.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'De Morgan\u2019s laws (both directions) and involution',
      text: 'DE MORGAN, DIRECTION ONE: $\\overline{x \\wedge y} = \\overline{x} \\vee \\overline{y}$ — NOT(x AND y) = NOT x OR NOT y, verified on all four input pairs. DIRECTION TWO: $\\overline{x \\vee y} = \\overline{x} \\wedge \\overline{y}$ — NOT(x OR y) = NOT x AND NOT y, likewise verified on all four pairs. INVOLUTION (double negation, the textbook word): $(x\u2019)\u2019 = x$ — the flip is its own inverse. Thus NOT distributes over each operation by flipping it into the other: push a bar through an AND and it emerges as an OR of barred inputs; push it through an OR and it emerges as an AND of barred inputs; and the bar on a single variable can never be pushed further — $x\u2019$ is a literal, the wall of the reduction. Together the three facts mean no expression ever needs a bar over anything longer than one variable: every complement can be pushed to the literals.',
    },
    {
      kind: 'figure',
      caption: 'De Morgan, both directions, on the four-row table. Left — NOT(x ∧ y) = NOT x ∨ NOT y: the NOT-of-meet column and the join-of-complements column agree on all four pairs. Right — NOT(x ∨ y) = NOT x ∧ NOT y: the NOT-of-join column and the meet-of-complements column agree on all four pairs. The strip walks one pair slowly, both directions: at (x, y) = (0, 1), NOT(0 ∧ 1) = NOT 0 = 1 and NOT 0 ∨ NOT 1 = 1 ∨ 0 = 1; NOT(0 ∨ 1) = NOT 1 = 0 and NOT 0 ∧ NOT 1 = 1 ∧ 0 = 0. Break the bar, flip the operation.',
      svg: dm801F4(
        'De Morgan verified in both directions on the four input pairs, two table panels with match marks',
        'Two table panels side by side. The left panel, direction one, NOT through the AND: the law NOT of x AND y equals NOT x OR NOT y, with columns x, y, x AND y, NOT of x AND y, NOT x OR NOT y, and the equals check — four rows, four matches. The right panel, direction two, NOT through the OR: the law NOT of x OR y equals NOT x AND NOT y, with columns x, y, x OR y, NOT of x OR y, NOT x AND NOT y, equals — four rows, four matches. A strip beneath states the reading — break the bar and flip the operation — and walks the pair x equals 0, y equals 1 through both directions.',
      ),
    },
    {
      kind: 'para',
      text: 'Now walk the pinned reduction slowly, because it is the lesson\u2019s own engine-checked law and it teaches the three proof registers in miniature. THE PINNED REDUCTION: $x \\wedge (x\u2019 \\vee y) = x \\wedge y$ — in the compact costume, $x(x\u2019 + y) = xy$. The engine verified it on all four input pairs before this prose existed, and the L6 ladder\u2019s cousin proves it with the census alone. It reads aloud like sense: if $x$ is false, both sides are false — the left because $x$ false kills the AND, the right by the same kill; if $x$ is true, $x\u2019$ is false, the bracket reduces to $y$, and both sides read $y$. That is the two-case audit — split on $x$, settle each case, cover the domain — and it is the fastest honest proof in the algebra: two cases, no table, done. The derivation box below walks all three registers: the two-case audit, the four-pair table, and the algebraic chain that derives the law from distributivity, complement and identity in three moves. Learn to see all three as the same fact.',
    },
    {
      kind: 'derivation',
      title: 'The pinned reduction $x \\wedge (x\u2019 \\vee y) = x \\wedge y$, walked slowly',
      statement: 'Claim: $x \\wedge (x\u2019 \\vee y) = x \\wedge y$ — the pinned reduction, the absorption-family law the engine verified on all four input pairs. Three proofs, slowest and most transferable last.',
      steps: [
        {
          label: 'Audit case x = 0',
          formula: '0 \\wedge (1 \\vee y) = 0 \\wedge 1 = 0 = 0 \\wedge y',
          explanation: 'With $x = 0$: the bracket reads $1 \\vee y = 1$ by domination, so the left side is $0 \\wedge 1 = 0$; the right side is $0 \\wedge y = 0$. Both sides 0, whatever $y$ says — case settled.',
        },
        {
          label: 'Audit case x = 1',
          formula: '1 \\wedge (0 \\vee y) = 1 \\wedge y = y = 1 \\wedge y',
          explanation: 'With $x = 1$: the bracket reads $0 \\vee y = y$ by identity, so the left side is $1 \\wedge y = y$; the right side is $1 \\wedge y = y$. Both sides $y$ — case settled. Two cases, the whole domain covered: the two-row audit is complete.',
        },
        {
          label: 'The four-pair table',
          formula: '(0,0): 0 = 0;\\ (0,1): 0 = 0;\\ (1,0): 0 = 0;\\ (1,1): 1 = 1',
          explanation: 'Run every input pair through both sides — the same audit, mechanically: both sides read 0, 0, 0, 1 across the four pairs. The engine ran exactly this check and pinned the result before the prose.',
        },
        {
          label: 'The algebraic chain',
          formula: 'x \\wedge (x\u2019 \\vee y) = (x \\wedge x\u2019) \\vee (x \\wedge y) = 0 \\vee (x \\wedge y) = x \\wedge y',
          explanation: 'Distribute $x$ over the bracket (distributive I); the clause $x \\wedge x\u2019$ collapses to 0 by the complement law; and $0 \\vee a = a$ is the identity law. Three census laws, no table — the register every simplification problem wants.',
        },
      ],
      result: 'Hence the pinned reduction holds by two-case audit, by four-row table, or by a three-step algebraic chain of distributive + complement + identity — three registers, one law. Its dual $x \\vee (x\u2019 \\wedge y) = x \\vee y$ is section five\u2019s worked example, and its consensus-relative cousin is lesson 8.3\u2019s own theorem.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'What De Morgan is NOT about',
      text: 'DE MORGAN IS ABOUT THE OPERATIONS, NOT THE IMPLICATION. Both laws push NOT through $\\wedge$ and $\\vee$ — the two operations of this algebra and of the census. The conditional $\\to$ of chapter 1 is NOT a Boolean operation here: it owns no row in the law census, no dual in the duality table, and NO De Morgan law in this chapter. The nearest true statement lives on the Mathematical Logic shelf — the negation of an implication is the conjunction, $\\neg(p \\to q) \\equiv p \\wedge \\neg q$ — and that is propositional-equivalence territory, named forward, never re-taught. The exam costume prices the trap: handed $\\overline{x \\to y}$, the honest move is to eliminate the conditional first — 8.2\u2019s multiplexer is the circuit that does it — and only then apply the census. And price the bar\u2019s double duty: $\\overline{x \\wedge y}$ flips the operation AND bars both inputs; flipping only the operation, or only the inputs, is the classic one-sided distractor.',
    },
    {
      kind: 'para',
      text: 'Take stock of the complement world, because it is the section that makes normal forms possible. Involution means a double bar is never an obstacle — strip it. De Morgan means a bar over any compound can be pushed inward, one operation at a time, flipping each $\\wedge$ into a $\\vee$ and each $\\vee$ into a $\\wedge$ on the way through. The complement laws $x \\vee x\u2019 = 1$ and $x \\wedge x\u2019 = 0$ mean that once a bar reaches a single variable it stops — $x\u2019$ is a LITERAL, a variable or its complement, and literals are the leaves of every Boolean expression. Put together: any expression, however deeply barred, is equal to one whose bars sit only on single variables. That is the normalization-of-complements fact the next section quietly relies on when it builds minterms — clauses in which every variable appears exactly once, plain or barred — and it is why the two normal forms of the next section can be reached mechanically from anywhere.',
    },
    /* -------------------------------------------------------------- */
    /* 4. TRUTH TABLES AND MINTERMS                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Truth Tables and Minterms' },
    {
      kind: 'para',
      text: 'Fix the pinned three-variable expression: $F = (x \\vee y) \\wedge z$ — in the engine\u2019s word-language, F = (x OR y) AND z. Its domain is the set of input triples, and the census of that set is the first number of the section: a three-variable expression runs on $2^3 = 8$ input triples, the list $000, 001, 010, 011, 100, 101, 110, 111$. Figure F5 draws the eight-row truth table, computed column by column: the intermediate column $x \\vee y$, then the final column $F = (x \\vee y) \\wedge z$. The engine\u2019s census, pinned before the prose: the F column reads 0, 0, 0, 1, 0, 1, 0, 1. Read the table the way the section title promises — for its ON cells. $F$ is true exactly on three rows: row 3, the triple $(0, 1, 1)$; row 5, the triple $(1, 0, 1)$; and row 7, the triple $(1, 1, 1)$. And read the z-column first, because the pattern is the lesson\u2019s: $F$ never fires when $z = 0$ — rows 0, 1, 2, 4 all read 0 — and among the $z = 1$ rows it misses only $(0, 0, 1)$. Three of the four $z = 1$ rows are ON: the z-row census the engine names.',
    },
    {
      kind: 'figure',
      caption: 'The pinned F = (x ∨ y) ∧ z, tabled on all eight input triples. The F column — engine-censused 0, 0, 0, 1, 0, 1, 0, 1 — is true exactly on rows 3 (0, 1, 1), 5 (1, 0, 1) and 7 (1, 1, 1), the three ON cells marked with their minterms; the five OFF rows are 0, 1, 2, 4, 6. Right — the census register: the z-row reading (F fires only when z = 1 and at least one of x, y is 1), the domain census (8 input triples, 2 to the 3), the function census (256 functions of three variables, F one of them), and the DNF preview: three minterms, nine literals.',
      svg: dm801F5(
        'The eight-row truth table of the pinned F, with the ON rows 3, 5 and 7 highlighted and the census register beside it',
        'Left panel: an eight-row table with columns row, x, y, z, x OR y, F, minterm. The rows are numbered 0 to 7 over the eight input triples; the x OR y column is computed, and the F column reads 0, 0, 0, 1, 0, 1, 0, 1, with the ON rows 3, 5 and 7 highlighted amber and labelled m3, m5, m7. Right panel: the census register — the F column census in a box, the ON rows listed as 3 for the triple 0, 1, 1, 5 for 1, 0, 1 and 7 for 1, 1, 1, the OFF rows 0, 1, 2, 4, 6, the z-row reading (F equals 1 exactly when z equals 1 and at least one of x, y is 1 — three of the four z equals 1 rows), the domain (8 input triples, 2 to the 3, with 256 functions living on it), and the DNF preview with three minterms and nine literals. A strip beneath summarizes the census and the z-column reading.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Minterm (and the index convention)',
      text: 'A MINTERM on the variables $x, y, z$ is an AND-clause that mentions each variable exactly once, either plain or complemented: $x\u2019 \\wedge y \\wedge z$, $x \\wedge y\u2019 \\wedge z$, $x \\wedge y \\wedge z$, and so on — $2^3 = 8$ minterms in all, one per input triple. THE INDEX CONVENTION: read the triple as a binary numeral, $\\text{index} = 4x + 2y + z$, so the triple $(0, 1, 1)$ is row 3 and its minterm is $m_3 = x\u2019yz$ — bar the variables that read 0, keep plain the ones that read 1. Thus each minterm fires on EXACTLY ONE of the 8 triples — its own — and the minterms are the atoms of the function world: any Boolean function is the OR of the minterms of its ON rows, which is the disjunctive normal form.',
    },
    {
      kind: 'example',
      title: 'Illustration — the index convention, both directions',
      steps: [
        'Take the ON rows of F: 3, 5, 7 — three of the eight triples.',
        'Check the forward direction, index to triple to minterm: $3 = 4 \\cdot 0 + 2 \\cdot 1 + 1 \\cdot 1$, so $m_3$ sits on $(0, 1, 1)$ and bars the 0-bits: $m_3 = x\u2019 \\wedge y \\wedge z$.',
        'Now, $5 = 4 \\cdot 1 + 2 \\cdot 0 + 1 \\cdot 1$ gives $(1, 0, 1)$, so $m_5 = x \\wedge y\u2019 \\wedge z$; and $7 = 4 + 2 + 1$ gives $(1, 1, 1)$, so $m_7 = x \\wedge y \\wedge z$ — the all-plain minterm, the only one never to bar a variable.',
        'Check the backward direction: the clause $x\u2019 \\wedge y\u2019 \\wedge z$ sits on the triple $(0, 0, 1)$, whose index is $0 + 0 + 1 = 1$ — so it is $m_1$.',
        'Hence the dictionary is complete: every triple names one minterm, every minterm fires on exactly its own triple — on any other triple, at least one of its literals reads 0 and kills the AND.',
      ],
      answer: 'Index to minterm: 3 → (0, 1, 1) → $x\u2019yz$; 5 → (1, 0, 1) → $xy\u2019z$; 7 → (1, 1, 1) → $xyz$. Backward: $x\u2019y\u2019z$ → (0, 0, 1) → index 1, so it is $m_1$. Each minterm fires on exactly its own triple.',
    },
    {
      kind: 'derivation',
      title: 'The DNF of F, built from the table',
      statement: 'Claim: $F = (x \\vee y) \\wedge z$ equals the OR of the minterms of its ON rows: $F = (x\u2019 \\wedge y \\wedge z) \\vee (x \\wedge y\u2019 \\wedge z) \\vee (x \\wedge y \\wedge z)$ — three minterms, nine literals. The construction is the recipe every truth table owns.',
      steps: [
        {
          label: 'Locate the ON rows',
          formula: '\\text{ON} = \\{3, 5, 7\\} = \\{(0,1,1), (1,0,1), (1,1,1)\\}',
          explanation: 'From the eight-row table of Figure F5: F fires on rows 3, 5 and 7 — the engine\u2019s census 0, 0, 0, 1, 0, 1, 0, 1, read for its 1-bits.',
        },
        {
          label: 'Write one minterm per ON row',
          formula: 'm_3 = x\u2019yz, \\quad m_5 = xy\u2019z, \\quad m_7 = xyz',
          explanation: 'By the index convention — bar the 0-bits of the row\u2019s triple: row 3 reads 0, 1, 1 so its minterm bars x alone; row 5 reads 1, 0, 1 so its minterm bars y alone; row 7 reads all ones so its minterm bars nothing.',
        },
        {
          label: 'OR them together',
          formula: 'F = m_3 \\vee m_5 \\vee m_7',
          explanation: 'Each minterm fires on exactly its own triple and on no other, so the OR fires exactly on the union — rows 3, 5, 7 — which is precisely where F fires. The construction cannot miss: it reproduces any function\u2019s ON set by definition.',
        },
        {
          label: 'Count the cost',
          formula: '3 \\text{ minterms} \\times 3 \\text{ literals} = 9 \\text{ literals}',
          explanation: 'Three ON rows, one minterm each; three variables per minterm, each mentioned exactly once: the three-minterm nine-literal disjunctive normal form of F — the engine\u2019s own census, verified on all 8 triples.',
        },
      ],
      result: 'Hence $F = (x\u2019 \\wedge y \\wedge z) \\vee (x \\wedge y\u2019 \\wedge z) \\vee (x \\wedge y \\wedge z)$ — the three-minterm nine-literal DNF; on the engine\u2019s word-register, (NOT x AND y AND z) OR (x AND NOT y AND z) OR (x AND y AND z), the same nine literals. The same recipe builds a DNF for any of the 256 functions of three variables; shrinking that DNF without losing a row is lesson 8.3\u2019s whole business.',
    },
    {
      kind: 'para',
      text: 'The function census prices how many of these objects exist, and it is a two-storey exponent worth saying slowly. A three-variable function assigns an output — 0 or 1 — to each of the 8 input triples, so a function is a choice of ON set, and choosing an ON set is choosing a subset of the 8 rows: $2^8 = 256$ choices, hence 256 Boolean functions of three variables. The general law: the number of Boolean functions of $n$ variables is $2^{2^n}$ — two to the two-to-the-n. Check the small storeys: $n = 1$ gives $2^2 = 4$ functions (the two constants, identity, and NOT — the whole one-variable world); $n = 2$ gives $2^4 = 16$ functions on the four input pairs; $n = 3$ gives $2^8 = 256$; and $n = 5$ would give $2^{32}$ functions on 32 rows — the growth the exam likes to ask about on the row count, not the function count. The pinned $F$ is one of the 256; the exercise ladder\u2019s $G$ is another; and every one of them owns a DNF by the recipe above, with at most eight minterms of three literals each. The DNF is universal but rarely small — the honest hand-off of the chapter: shrinking it is the Karnaugh-map register of lesson 8.3, named forward.',
    },
    {
      kind: 'para',
      text: 'Draw the domain once as a picture, because the picture is the Karnaugh map\u2019s ancestor. The 8 input triples are the vertices of a cube — three coordinates, two values each — and two vertices are adjacent exactly when their triples differ in one bit. Figure F6 draws that cube: eight cells, one per triple, with the three ON cells of $F$ marked in orange and labelled $m_3$, $m_5$, $m_7$. The census reading is immediate: all three ON cells sit on the $z = 1$ face — the top face of the cube — and they are three of its four vertices, missing only $(0, 0, 1)$. Adjacent ON cells, notice, differ in one variable: $m_3$ and $m_7$ differ only in $x$; $m_5$ and $m_7$ differ only in $y$ — which is exactly why the DNF can be shrunk: pairs of minterms that differ in one literal can merge, $x\u2019yz \\vee xyz = yz$ by the merge law of the L3 ladder. That merging is what the Karnaugh maps of 8.3 industrialize — adjacent cells become adjacent squares, and the one-bit-difference rule becomes the grouping law. Named forward, never re-taught here.',
    },
    {
      kind: 'figure',
      caption: 'The minterm census: the 8 input triples drawn as a cube — one vertex per triple, adjacency = one-bit difference — with the three ON cells of F marked: m3 = 011 = x′yz, m5 = 101 = xy′z, m7 = 111 = xyz, all on the z = 1 face. Right — the assembly: OR the three ON minterms and the DNF is built — three minterms, nine literals — with the function census beside it: 2 to the 2 to the n functions of n variables, 256 on three, F one of them.',
      svg: dm801F6(
        'The minterm census: the domain drawn as a cube with the three ON cells marked, and the DNF assembly beside it',
        'Left panel: a cube whose eight vertices are labelled with the eight triples 000 to 111, edges joining triples that differ in one bit; the three ON cells 011, 101 and 111 are highlighted orange with minterm labels m3, m5, m7, and the edges between ON cells are drawn in orange; the note states that the three ON cells all sit on the z equals 1 face and that adjacent cells differ in exactly one bit — the K-map idea owned by lesson 8.3. Right panel: the minterm census — the index convention 4x plus 2y plus z; the three ON minterms m3 equals x-prime y z, m5 equals x y-prime z, m7 equals x y z; the DNF assembled as the OR of the three, three minterms and nine literals; and the function census — two to the two to the n, 256 functions of three variables. A strip beneath states the census and the assembly.',
      ),
    },
    {
      kind: 'table',
      caption: 'The minterm index convention, censused on all 8 triples — the dictionary between a row\u2019s index, its triple, and its minterm, with the pinned F\u2019s ON rows marked. Row 7\u2019s minterm $xyz$ is the only all-plain one; row 0\u2019s $x\u2019y\u2019z\u2019$ the only all-barred one; every other minterm bars exactly one or two variables.',
      head: ['row (4x + 2y + z)', 'x y z', 'the minterm', 'F'],
      rows: [
        ['0', '0 0 0', '$x\u2019 y\u2019 z\u2019$', '0'],
        ['1', '0 0 1', '$x\u2019 y\u2019 z$', '0'],
        ['2', '0 1 0', '$x\u2019 y z\u2019$', '0'],
        ['3 — ON', '0 1 1', '$x\u2019 y z$', '1'],
        ['4', '1 0 0', '$x y\u2019 z\u2019$', '0'],
        ['5 — ON', '1 0 1', '$x y\u2019 z$', '1'],
        ['6', '1 1 0', '$x y z\u2019$', '0'],
        ['7 — ON', '1 1 1', '$x y z$', '1'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 5. DUALITY                                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Duality' },
    {
      kind: 'para',
      text: 'Read the law census of Figure F2 vertically one more time and the section\u2019s whole subject falls out: the dual column is never empty, and no dual is a stranger. THE DUAL of a Boolean equation is the equation obtained by swapping $\\wedge$ with $\\vee$ and 0 with 1 throughout — variables stay as they are, complements stay as they are; only the two operations and the two constants trade places. THE DUALITY PRINCIPLE: the dual of every law of this algebra is again a law. Identity flips into identity — $x \\wedge 1 = x$ becomes $x \\vee 0 = x$ — domination into domination, idempotent into idempotent, complement into complement ($x \\wedge x\u2019 = 0$ becomes $x \\vee x\u2019 = 1$), the first distributive into the second, absorption into its partner, De Morgan into De Morgan. The engine witnessed the principle before the prose existed, and its own check is the witness: it verified BOTH distributive laws on the same 8 triples — a law and its dual, one census, two theorems. Involution is the quiet row: swapping nothing that it owns, $(x\u2019)\u2019 = x$ is self-dual — its own dual.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The duality principle',
      text: 'THE DUAL of a Boolean equation is obtained by swapping AND with OR and 0 with 1 throughout — variables and complements stay fixed. THE DUALITY PRINCIPLE: the dual of every law of the two-valued algebra is again a law of the algebra. Thus each row of the census arrives as a pair — $x \\wedge 1 = x$ with $x \\vee 0 = x$; $x \\wedge 0 = 0$ with $x \\vee 1 = 1$; $x \\wedge x\u2019 = 0$ with $x \\vee x\u2019 = 1$; $x \\wedge (y \\vee z) = (x \\wedge y) \\vee (x \\wedge z)$ with $x \\vee (y \\wedge z) = (x \\vee y) \\wedge (x \\vee z)$ — and learning one law buys its partner. The witness in action: the engine\u2019s exhaustive check of BOTH distributive laws on the same 8 triples. The honest scope: the principle is syntactic — it prices equations, not circuits; what dual CIRCUITS compute is 8.2\u2019s register.',
    },
    {
      kind: 'para',
      text: 'Work three examples, one easy, one the signature, one the pinned reduction\u2019s own partner — Figure F7 draws all three as swap panels. FIRST: the identity law $x \\wedge 1 = x$. Swap $\\wedge$ to $\\vee$ and 1 to 0: the dual is $x \\vee 0 = x$ — the other half of the identity pair, and a law. SECOND: the first distributive $x \\wedge (y \\vee z) = (x \\wedge y) \\vee (x \\wedge z)$. Swap every $\\wedge$ with every $\\vee$: the dual is $x \\vee (y \\wedge z) = (x \\vee y) \\wedge (x \\vee z)$ — the second distributive, the algebra\u2019s signature, and the direction arithmetic does not own. THIRD: the pinned reduction $x \\wedge (x\u2019 \\vee y) = x \\wedge y$. The swap gives $x \\vee (x\u2019 \\wedge y) = x \\vee y$ — and this dual is itself a law, provable by its own two-case audit: if $x = 1$ both sides are 1; if $x = 0$ the bracket reads $1 \\wedge y = y$ and both sides read $y$. Solution figure S2 verifies both the reduction and its dual on the same four input pairs — the duality principle witnessed row by row.',
    },
    {
      kind: 'figure',
      caption: 'The duality principle as three swap panels. Top — the identity law $x \\wedge 1 = x$ flips into $x \\vee 0 = x$: swap ∧ with ∨ and 1 with 0. Middle — the signature: the first distributive $x \\wedge (y \\vee z) = (x \\wedge y) \\vee (x \\wedge z)$ flips into the second, $x \\vee (y \\wedge z) = (x \\vee y) \\wedge (x \\vee z)$ — the same move, both directions, the engine\u2019s double check. Bottom — the pinned reduction $x \\wedge (x\u2019 \\vee y) = x \\wedge y$ flips into $x \\vee (x\u2019 \\wedge y) = x \\vee y$, itself a law. The strip states the honest note: duality is syntactic — a symmetry of the law strings, not a semantic theorem about circuits.',
      svg: dm801F7(
        'The duality principle: three laws and their duals as swap panels with two-headed arrows',
        'Three horizontal bands. Band one: the identity law x AND 1 equals x on the left, a two-headed orange arrow labelled swap AND with OR and 1 with 0 in the middle, and its dual x OR 0 equals x on the right. Band two: the distributive pair — the first distributive x AND (y OR z) equals (x AND y) OR (x AND z) on the left, the arrow labelled the same move, both directions, and the second distributive on the right. Band three: the pinned reduction x AND (x-prime OR y) equals x AND y on the left, the arrow, and its dual x OR (x-prime AND y) equals x OR y on the right. A strip beneath states the principle — the dual of every law is another law, with the engine\u2019s double check of both distributive laws as the witness — and the honest note that duality is syntactic, not a semantic theorem about circuits.',
      ),
    },
    {
      kind: 'para',
      text: 'The craft of dual-writing deserves its own drill, because the exam item is always WRITE THE DUAL, and the traps are always the same three moves. Swap every $\\wedge$ with every $\\vee$ — all of them, including the ones hiding inside brackets. Swap every 0 with every 1. Touch nothing else: variables keep their names, complements keep their bars — $x\u2019$ stays $x\u2019$ — and the equation\u2019s shape stays. Then check by simplifying both sides if the expression allows it. The drill table below runs five: $x \\wedge (y \\vee 0)$ dualizes to $x \\vee (y \\wedge 1)$, and both simplify — the first to $x \\wedge y$ by the identity law, the second to $x \\vee y$ — the equality of the originals preserved by the dual move. The absorption pair $x \\vee (x \\wedge y) = x$ and $x \\wedge (x \\vee y) = x$ dualize into each other. De Morgan\u2019s two directions dualize into each other. And domination\u2019s pair — $x \\wedge 0 = 0$ and $x \\vee 1 = 1$ — is the purest instance: constants, operations, both swap at once. One warning the table cannot carry: dualize the WHOLE equation, both sides — dualizing one side only produces a falsehood, and the exam builds its distractors exactly there.',
    },
    {
      kind: 'table',
      caption: 'The dual-writing drill — five expressions, their duals, and what both sides simplify to. The craft rules: swap every ∧ with every ∨, every 0 with every 1, touch nothing else — and dualize the whole equation, never one side.',
      head: ['the expression', 'its dual', 'what both sides say'],
      rows: [
        ['$x \\wedge (y \\vee 0)$', '$x \\vee (y \\wedge 1)$', 'simplify both: $x \\wedge y$ and $x \\vee y$ — the identity pair at work'],
        ['$x \\vee (x \\wedge y) = x$', '$x \\wedge (x \\vee y) = x$', 'absorption — the pair dualizes into itself'],
        ['$x \\wedge (x\u2019 \\vee y) = x \\wedge y$', '$x \\vee (x\u2019 \\wedge y) = x \\vee y$', 'the pinned reduction and its dual — both laws, both engine-checked'],
        ['$(x \\wedge y)\u2019 = x\u2019 \\vee y\u2019$', '$(x \\vee y)\u2019 = x\u2019 \\wedge y\u2019$', 'De Morgan dualizes into De Morgan'],
        ['$x \\wedge 0 = 0$', '$x \\vee 1 = 1$', 'domination — constants and operations swap at once'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest note — what duality does and does not say',
      text: 'DUALITY IS SYNTACTIC. The principle prices EQUATIONS: it says the dual of a written law is a written law — a symmetry of the symbol strings, a fact about how the two operations play perfectly interchangeable roles inside the law system. It is NOT a semantic theorem about circuits. A circuit built by swapping AND gates with OR gates and 0-sources with 1-sources is a real object, and what it computes — the dual function, the complementary behaviour — is a substantive question that belongs to lesson 8.2\u2019s circuit-duality register, named forward. Nor does the principle transfer to other algebras: the integers are not dual — $x + 0 = x$ dualizes to $x \\times 1 = x$, true, but $x \\times 0 = 0$ dualizes to $x + 1 = 1$, false — the two-valued world\u2019s domination symmetry is exactly what the integers lack. Learn one law, receive its partner free; but receive it as a law of THIS algebra, certified by its own two rows, four pairs or eight triples.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'Boolean algebra is a heavyweight on the GATE CS register — the digital-logic family is one of the exam\u2019s densest mark-per-minute territories, and its questions reduce to laws this lesson has already pinned, boxed, and verified on the two rows, the four pairs or the eight triples. The three favourite costumes, in order of frequency. LAW-VERIFICATION BY EXHAUSTION: a proposed identity is offered and the move is to table it — the exam knows the reader who runs the four-pair or eight-triple table cannot be fooled by a near-law. THE DUAL-WRITING ITEM: the dual of a stated law is requested, and the distractors are half-duals — one symbol swapped, the other forgotten. THE DE MORGAN COSTUME: a bar sits over a compound and must be pushed through to the literals, flipping operations on the way. Every one of the three is answered by a theorem box or a warn box above; every distractor is imported from the wrong register — the arithmetic analogy, the one-sided flip, the implication connective that lives on another shelf. The callout prices all three costumes with numbers already pinned; the ladder drills them at levels four and five, and the L6 summits prove the census\u2019s own foundations.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) LAW-VERIFICATION BY EXHAUSTION. Run the table — 4 pairs or 8 triples. The classics that HOLD: the merge law $(x \\wedge y) \\vee (x \\wedge y\u2019) = x$ (four rows); the dual merge $(x \\vee y) \\wedge (x \\vee y\u2019) = x$ (the second distributive doing the work); the pinned reduction $x \\wedge (x\u2019 \\vee y) = x \\wedge y$; both absorption laws. The forgeries that DIE: $x \\vee (y \\wedge z) = (x \\vee z) \\wedge (y \\vee z)$ fails at $(1, 0, 0)$: left 1, right $1 \\wedge 0 = 0$; and cancellation moves die on the domination witness $x \\vee 1 = x \\vee 0$ with $1 \\neq 0$. (2) THE DUAL-WRITING ITEM. The dual of $x \\wedge 0 = 0$ is $x \\vee 1 = 1$ — swap BOTH the operation and the constant, both sides. The distractors: $x \\vee 0 = 0$ (operation swapped, constant forgotten), $x \\wedge 1 = 1$ (constant swapped, operation forgotten), commutative restatements (nothing swapped). (3) THE DE MORGAN COSTUME. The complement of $F = (x \\vee y) \\wedge z$ is $(x\u2019 \\wedge y\u2019) \\vee z\u2019$ — break the bar, flip the operation, both moves, in order. The one-sided distractor $\\overline{x \\vee y} \\wedge z\u2019$ forgets the outer flip; $x\u2019 \\vee y\u2019 \\vee z\u2019$ forgets the inner one. And the census quick-fire: $2^3 = 8$ triples, $2^8 = 256$ functions of three variables — the exam prices the row count and the function count on the same stem, one storey apart.',
    },
    {
      kind: 'para',
      text: 'Name the chapter arc, because the exam\u2019s last costume is always the placement question — which lesson owns which machine. This lesson, 8.1, owns the algebra: the two-valued world, the law census, De Morgan and the complement world, the truth table and the minterm DNF, the duality principle. Lesson 8.2 owns the silicon: the gates AND, OR, NOT, XOR, NAND, NOR; the half adder and the full adder — Computer Organization\u2019s ALU atom, named there; the ripple carry; the multiplexer; and NAND-completeness, which is De Morgan worn as hardware. Lesson 8.3 owns the minimization: the consensus theorem, the Karnaugh maps whose grouping law this lesson\u2019s cube already draws, the majority function, and the abstract register — the two-element Boolean algebra as THE building block, the powerset correspondence Set Theory owns, Stone\u2019s representation theorem named. The book\u2019s contract stands behind all three seats: Mathematical Logic owns the proof theory; Digital Logic Design owns the hardware depth; Set Theory owns the mirror; this chapter owns the algebra and the circuits. This lesson is the gate — the laws every later door assumes.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 2, 3, 3]                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the algebra, censused',
      items: [
        {
          q: 'The pinned expression F = (x OR y) AND z — on exactly which input triples is it true?',
          options: [
            'On (0, 1, 1), (1, 0, 1) and (1, 1, 1) — the engine census 0, 0, 0, 1, 0, 1, 0, 1, the minterms 3, 5, 7',
            'On (1, 1, 0), (1, 0, 1) and (1, 1, 1) — every triple carrying at least two 1s',
            'On (0, 0, 1), (0, 1, 1) and (1, 0, 1) — the census 0, 0, 1, 1, 0, 1, 0, 0',
            'Only on (1, 1, 1) — a single minterm, the census 0, 0, 0, 0, 0, 0, 0, 1',
            'On all eight triples — OR dominates the expression, so the AND never blocks',
          ],
          answer: 0,
          explain: 'The engine ran all 8 triples before the prose: the F column reads 0, 0, 0, 1, 0, 1, 0, 1 — ON exactly on rows 3, 5 and 7, the triples (0,1,1), (1,0,1) and (1,1,1), so option (a). Option (b) is the at-least-two-1s forgery: it includes (1,1,0), where z = 0 kills the AND — F never fires when z = 0, the z-row census. Option (c) keeps the wrong z = 1 cell: it drops (1,1,1), the all-plain minterm m7, and keeps (0,0,1), where x ∨ y = 0 kills F. Option (d) shrinks the census to the single minterm m7 — but the DNF has THREE minterms, nine literals. Option (e) invents OR dominance: the AND blocks on five of the eight rows; the census carries three 1s, not eight.',
        },
        {
          q: 'Write the dual of the identity law x AND 1 = x.',
          options: [
            'x AND 0 = 0 — the domination law, dualizing the constant but leaving the operation fixed',
            'x OR 0 = x — swap AND with OR and 1 with 0: the identity pair\u2019s other half',
            '1 AND x = x — the commutative restatement, with nothing swapped at all',
            'x OR 1 = 1 — the domination law: the dual of x AND 0 = 0, not of this law',
            'x OR x = x — the idempotent law, a self-dual misfire',
          ],
          answer: 1,
          explain: 'The duality principle: swap AND with OR and 0 with 1 throughout — x AND 1 = x becomes x OR 0 = x, option (b), and both halves are laws of the census, each verified on the two rows. Option (a) swaps only the constant and leaves the operation: x AND 0 = 0 is the dual of x OR 1 = 1 — the domination pair, the wrong partner. Option (c) is commutativity, not duality: no operation and no constant was traded. Option (d) names the true dual of the OTHER domination half — it dualizes x AND 0 = 0, not the identity law asked for. Option (e) fires the idempotent law, which is self-dual in its own pair (x AND x = x with x OR x = x) — it is nobody\u2019s dual here, and the constants 1 and 0 were never traded.',
        },
        {
          q: 'Both distributive laws hold in Boolean algebra. Which direction does ordinary arithmetic also own — and what is the witness?',
          options: [
            'Both directions — × distributes over +, and + over ×, in every algebra that has them',
            'x OR (y AND z) = (x OR y) AND (x OR z) — addition over multiplication, the shared direction',
            'x AND (y OR z) = (x AND y) OR (x AND z) — multiplication over addition: 2 × (3 + 4) = (2 × 3) + (2 × 4); the other direction breaks, 2 + (3 × 4) = 14 but (2 + 3) × (2 + 4) = 30',
            'Neither — distributivity in both directions is priced by the two-valued domain alone',
            'Both transfer, but only on the atoms 0 and 1 — everywhere else the analogy breaks',
          ],
          answer: 2,
          explain: 'The signature, priced: AND over OR is multiplication over addition — 2 × (3 + 4) = 14 = (2 × 3) + (2 × 4) — so option (c) holds the shared direction and exhibits the break in the other: 2 + (3 × 4) = 14 while (2 + 3) × (2 + 4) = 30. Option (b) hands the Boolean-only direction to arithmetic — addition does NOT distribute over multiplication, the 14-versus-30 witness. Option (a) grants both directions — the exact falsehood the arithmetic-analogy trap warns about. Option (d) denies the shared direction: multiplication over addition is genuine common property, engine-verified on the 8 triples and true over the integers. Option (e) muddles the atom coincidence: 0 and 1 do satisfy idempotence-style rows, but distributivity of × over + holds for ALL numbers — the direction the two worlds share has no atom restriction.',
        },
        {
          q: 'The pinned reduction simplifies x AND (NOT x OR y). What is the result — and which audit proves it fastest?',
          options: [
            'x — the absorption law x AND (x OR y) = x, with the bar quietly overlooked',
            '0 — the complement law x AND NOT x = 0, with the y-term overlooked',
            'y — the x-term dies and the y-term survives alone',
            'x AND y — the two-case audit on x: x = 0 makes both sides 0, x = 1 makes both sides y; engine-verified on all four pairs',
            'x OR y — the dual of the reduction, with only half the swap made',
          ],
          answer: 3,
          explain: 'The pinned reduction: x AND (NOT x OR y) = x AND y, option (d) — the two-case audit settles it: with x = 0 the left reads 0 ∧ (1 ∨ y) = 0 ∧ 1 = 0 and the right reads 0 ∧ y = 0; with x = 1 the left reads 1 ∧ (0 ∨ y) = y and the right reads 1 ∧ y = y — two cases, the whole domain, and the engine confirmed all four pairs. Option (a) drops the bar: without it the law would be absorption, x AND (x OR y) = x — but NOT x is not x. Option (b) misapplies the complement law: x ∧ x′ = 0 kills only a DIRECT meeting — the OR y intervenes, and at (1, 1) the expression reads 1, not 0. Option (c) fails at (0, 1): the left side is 0 ∧ (1 ∨ 1) = 0 while y = 1 — when x = 0 the x-term kills the whole AND. Option (e) is the dual reduction x OR (x′ ∧ y) = x OR y wearing one half of the swap — at (0, 1) it reads 1 where the true value is 0.',
        },
        {
          q: 'The census pair for three variables: how many input triples, and how many Boolean functions of three variables exist?',
          options: [
            '8 triples and 8 functions — one function per row',
            '8 triples and 16 functions — the two-variable function census lifted one storey',
            '6 triples and 216 functions — three variables with... no, two-valued variables, six ordered pairs of them',
            '8 triples — 2 to the 3 — and 256 functions — 2 to the 2 to the 3: one function per choice of ON set among the 8 rows',
            '9 triples and 512 functions — the census squared with the variable count',
          ],
          answer: 3,
          explain: 'The two censuses, one storey apart: the domain is 2 to the 3 = 8 input triples, and a function is a choice of ON set among those 8 rows — 2 to the 8 = 256 functions, option (d), the general law 2 to the 2 to the n at n = 3. Option (a) confuses rows with functions: a row is an input, a function is a full output column — 8 prices the domain, 256 prices the function census. Option (b) quotes the TWO-variable register (4 pairs, 16 functions) and lifts it by name without lifting the arithmetic: 16 = 2 to the 4 is the n = 2 count; three variables own 2 to the 8 = 256. Option (c) imports a ternary 6-triple forgery — the variables are two-valued, so the domain is 2 to the 3, never 6; and 216 is a 6-cubed costume from a different world. Option (e) invents 9 triples and 512 = 2 to the 9 functions — 512 would be the function count of a NINE-row domain, the exponent displaced one full storey.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Boolean Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the definition of a Boolean variable and read the bit census; then write out the AND, OR and NOT tables in the symbolic notation, and say which single row of AND reads 1 and which single row of OR reads 0.',
            solution: [
              'Split the definition: a Boolean variable ranges over exactly $\\{0, 1\\}$ — 0 read as false, 1 read as true, never as numbers — and the algebra\u2019s two atoms are 0 and 1.',
              'Take the AND table on the four input pairs: $0 \\wedge 0 = 0$, $0 \\wedge 1 = 0$, $1 \\wedge 0 = 0$, $1 \\wedge 1 = 1$ — the single 1-row is $(1, 1)$: true only when both inputs are true.',
              'Check the OR table: $0 \\vee 0 = 0$, $0 \\vee 1 = 1$, $1 \\vee 0 = 1$, $1 \\vee 1 = 1$ — the single 0-row is $(0, 0)$: false only when both inputs are false.',
              'Now the NOT table in full: $0\u2019 = 1$ and $1\u2019 = 0$ — two rows, the flip, the whole of it.',
              'Hence the census: AND is all-or-nothing, OR is anything-goes, NOT is the mirror — and every nested compound still lands on one of the two atoms, the closed domain.',
            ],
            answer: 'A Boolean variable ranges over {0, 1} read as false and true; AND reads 1 only on (1, 1); OR reads 0 only on (0, 0); NOT flips 0 ↔ 1 — and the two atoms 0 and 1 are the whole closed domain.',
          },
          {
            q: 'Evaluate the expression (x AND y) OR (x AND NOT y) at all four input pairs, state what it equals, and then explain the case split on x that proves it with no table at all.',
            solution: [
              'Take the four pairs in census order: at $(0, 0)$: $(0 \\wedge 0) \\vee (0 \\wedge 1) = 0 \\vee 0 = 0$.',
              'Now $(0, 1)$: $(0 \\wedge 1) \\vee (0 \\wedge 0) = 0 \\vee 0 = 0$; and $(1, 0)$: $(1 \\wedge 0) \\vee (1 \\wedge 1) = 0 \\vee 1 = 1$.',
              'Check $(1, 1)$: $(1 \\wedge 1) \\vee (1 \\wedge 0) = 1 \\vee 0 = 1$ — so the outputs read 0, 0, 1, 1 across the four pairs: exactly the x column.',
              'Split on x with no table: if $x = 0$, both AND-clauses carry the 0 and die — the expression is 0, and so is x; if $x = 1$, the expression reads $(1 \\wedge y) \\vee (1 \\wedge y\u2019) = y \\vee y\u2019 = 1$ by the complement law — and so is $x = 1$.',
              'Hence the expression equals x on every input — the merge law $(x \\wedge y) \\vee (x \\wedge y\u2019) = x$, met by evaluation first and by audit second.',
            ],
            answer: 'The expression equals x: outputs 0, 0, 1, 1 on the four pairs; the no-table audit — x = 0 kills both clauses, x = 1 leaves $y \\vee y\u2019 = 1$ by the complement law. It is the merge law $(x \\wedge y) \\vee (x \\wedge y\u2019) = x$.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Verify the pinned reduction x AND (NOT x OR y) = x AND y by the two-case audit on x (no table), then confirm it on the four input pairs.',
            solution: [
              'Split on $x = 0$: the left side reads $0 \\wedge (1 \\vee y) = 0 \\wedge 1 = 0$ by domination; the right side reads $0 \\wedge y = 0$ — both sides 0, whatever y says.',
              'Split on $x = 1$: the left side reads $1 \\wedge (0 \\vee y) = 1 \\wedge y = y$ by identity; the right side reads $1 \\wedge y = y$ — both sides y.',
              'Check the audit is complete: $x = 0$ and $x = 1$ are the whole domain of x, and each case settled every y at once — the two-case audit IS the proof.',
              'Now the four pairs, mechanically: $(0,0)$: $0 = 0$; $(0,1)$: $0 = 0$; $(1,0)$: left $1 \\wedge 0 = 0$, right $0$; $(1,1)$: left $1 \\wedge 1 = 1$, right $1$ — four matches.',
              'Hence both registers agree, and the engine\u2019s own check — all four input pairs — is confirmed: $x \\wedge (x\u2019 \\vee y) = x \\wedge y$.',
            ],
            answer: 'Case x = 0: both sides 0 (domination kills the left, the 0-AND kills the right). Case x = 1: both sides y (identity reduces the bracket to y). The four pairs read 0, 0, 0, 1 on both sides — the pinned reduction holds.',
          },
          {
            q: 'Run the set-theory mirror on a concrete universe: with U = {1, 2, 3, 4}, A = {1, 2}, B = {2, 3}, verify both De Morgan laws (A ∩ B)′ = A′ ∪ B′ and (A ∪ B)′ = A′ ∩ B′, and read each as the mirror of its Boolean partner.',
            solution: [
              'Take the pieces: $A \\cap B = \\{2\\}$, so $(A \\cap B)\u2019 = U - \\{2\\} = \\{1, 3, 4\\}$; and $A\u2019 = \\{3, 4\\}$, $B\u2019 = \\{1, 4\\}$.',
              'Check the first law: $A\u2019 \\cup B\u2019 = \\{3, 4\\} \\cup \\{1, 4\\} = \\{1, 3, 4\\} = (A \\cap B)\u2019$ ✓ — the mirror of NOT(x AND y) = NOT x OR NOT y.',
              'Now the second: $A \\cup B = \\{1, 2, 3\\}$, so $(A \\cup B)\u2019 = \\{4\\}$; and $A\u2019 \\cap B\u2019 = \\{3, 4\\} \\cap \\{1, 4\\} = \\{4\\}$ ✓ — the mirror of NOT(x OR y) = NOT x AND NOT y.',
              'Read the membership argument: an element is outside the intersection exactly when it is outside A or outside B — the same row-by-row agreement the truth table shows on the four input pairs.',
              'Hence the two worlds agree law for law — Set Theory owns the set-side depth, named forward; the Boolean census owns the algebra.',
            ],
            answer: '(A ∩ B)′ = {1, 3, 4} = A′ ∪ B′ and (A ∪ B)′ = {4} = A′ ∩ B′ — both De Morgan laws hold in the mirror, exactly as NOT(x AND y) = NOT x OR NOT y and NOT(x OR y) = NOT x AND NOT y hold on the four pairs.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Verify the arithmetic-breaking distributive law x OR (y AND z) = (x OR y) AND (x OR z) on the full eight-row table, then exhibit the arithmetic witness that shows addition does not distribute over multiplication.',
            solution: [
              'Take the eight triples in census order 000 to 111 and build both sides row by row.',
              'Run the z = 0 half: $(0,0,0)$: $0 \\vee 0 = 0$ and $(0) \\wedge (0) = 0$ ✓; $(0,1,0)$: $0 \\vee 0 = 0$ and $(0) \\wedge (1) = 0$ ✓; $(1,0,0)$: $1 \\vee 0 = 1$ and $(1) \\wedge (1) = 1$ ✓; $(1,1,0)$: $1 \\vee 0 = 1$ and $(1) \\wedge (1) = 1$ ✓.',
              'Now the z = 1 half: $(0,0,1)$: $0 \\vee 0 = 0$ and $0 \\wedge 1 = 0$ ✓; $(0,1,1)$: $0 \\vee 1 = 1$ and $0 \\wedge 1$... check it: $(x \\vee y) \\wedge (x \\vee z) = (0 \\vee 1) \\wedge (0 \\vee 1) = 1 \\wedge 1 = 1$ ✓; $(1,0,1)$: $1 \\wedge 1 = 1$ ✓; $(1,1,1)$: $1 \\wedge 1 = 1$ ✓ — eight rows, eight matches.',
              'Now the arithmetic witness, with numbers read as numbers: $2 + (3 \\times 4) = 2 + 12 = 14$, but $(2 + 3) \\times (2 + 4) = 5 \\times 6 = 30$ — $14 \\neq 30$, so addition does not distribute over multiplication.',
              'Hence the law is genuinely Boolean — the algebra\u2019s signature — and the engine verified it on these same eight triples before the prose existed.',
            ],
            answer: 'All 8 triples match: $x \\vee (y \\wedge z) = (x \\vee y) \\wedge (x \\vee z)$ holds on the whole domain; in arithmetic, $2 + (3 \\times 4) = 14$ while $(2 + 3) \\times (2 + 4) = 30$ — the direction arithmetic does not own, the Boolean-only signature.',
          },
          {
            q: 'The pinned F = (x OR y) AND z: draw its eight-row truth table, read the ON triples, give their minterm indices by the convention index = 4x + 2y + z, and build the disjunctive normal form — counting its minterms and literals.',
            solution: [
              'Take the eight triples 000 to 111; compute the intermediate column $x \\vee y$, then $F = (x \\vee y) \\wedge z$: the F column reads 0, 0, 0, 1, 0, 1, 0, 1 — the engine\u2019s census.',
              'Check the ON triples: rows 3, 5 and 7 — $(0, 1, 1)$, $(1, 0, 1)$, $(1, 1, 1)$: every ON row carries $z = 1$, and all but $(0, 0, 1)$ of the z = 1 rows are ON.',
              'Now the indices: $4 \\cdot 0 + 2 \\cdot 1 + 1 = 3$; $4 \\cdot 1 + 2 \\cdot 0 + 1 = 5$; $4 + 2 + 1 = 7$ — $m_3$, $m_5$, $m_7$.',
              'Write the minterms by the convention — bar the 0-bits: $m_3 = x\u2019yz$ (x reads 0), $m_5 = xy\u2019z$ (y reads 0), $m_7 = xyz$ (nothing reads 0).',
              'Hence the DNF: $F = (x\u2019 \\wedge y \\wedge z) \\vee (x \\wedge y\u2019 \\wedge z) \\vee (x \\wedge y \\wedge z)$ — three minterms, nine literals — engine-verified on all eight triples.',
            ],
            answer: 'F column 0, 0, 0, 1, 0, 1, 0, 1; ON rows 3, 5, 7 — the triples (0,1,1), (1,0,1), (1,1,1); $m_3 = x\u2019yz$, $m_5 = xy\u2019z$, $m_7 = xyz$; $F = (x\u2019yz) \\vee (xy\u2019z) \\vee (xyz)$ — three minterms, nine literals.',
          },
          {
            q: 'Prove the merge law (x AND y) OR (x AND NOT y) = x twice — once by the two-case audit, once by the algebraic chain — then run the same algebraic register on the pinned reduction x AND (NOT x OR y) = x AND y.',
            solution: [
              'Audit $x = 0$: both AND-clauses carry the 0 and die — the expression is 0, and so is x. Audit $x = 1$: the expression reads $(1 \\wedge y) \\vee (1 \\wedge y\u2019) = y \\vee y\u2019 = 1$ by the complement law — and so is $x = 1$. Both cases agree: the audit is a proof.',
              'Now the algebraic chain: $(x \\wedge y) \\vee (x \\wedge y\u2019) = x \\wedge (y \\vee y\u2019)$ by the FIRST distributive law — pull x out of both clauses.',
              'Check the middle and the close: $y \\vee y\u2019 = 1$ by the complement law; then $x \\wedge 1 = x$ by identity — the chain closes in three census moves.',
              'Now the same register on the pinned reduction: $x \\wedge (x\u2019 \\vee y) = (x \\wedge x\u2019) \\vee (x \\wedge y)$ by the first distributive; $x \\wedge x\u2019 = 0$ by the complement law; $0 \\vee (x \\wedge y) = x \\wedge y$ by identity — three moves again.',
              'Hence both laws are census consequences — distributive, complement, identity — and the exam\u2019s dual-merge item runs the identical chain shape with the second distributive doing the work.',
            ],
            answer: 'Merge law: audit — x = 0 kills both clauses, x = 1 leaves $y \\vee y\u2019 = 1$; algebra — $(x \\wedge y) \\vee (x \\wedge y\u2019) = x \\wedge (y \\vee y\u2019) = x \\wedge 1 = x$. Pinned reduction: $x \\wedge (x\u2019 \\vee y) = (x \\wedge x\u2019) \\vee (x \\wedge y) = 0 \\vee (x \\wedge y) = x \\wedge y$. Both chains: distributive + complement + identity.',
            figures: [
              {
                caption: 'Solved on the figure: the merge law $(x \\wedge y) \\vee (x \\wedge y\u2019) = x$ verified on the four input pairs — and the algebraic chain beside it: pull x out by the first distributive, $y \\vee y\u2019 = 1$ by the complement law, $x \\wedge 1 = x$ by identity. Table or algebra — either proves it.',
                svg: dm801S1(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). Verify the identity (x OR y) AND (x OR NOT y) = x on the four-row table, then prove it by the census — naming the single distributive law that does the work, and the arithmetic fact that shows it is Boolean-only.',
            solution: [
              'Take the four pairs: $(0,0)$: $(0 \\vee 0) \\wedge (0 \\vee 1) = 0 \\wedge 1 = 0 = x$ ✓; $(0,1)$: $(0 \\vee 1) \\wedge (0 \\vee 0) = 1 \\wedge 0 = 0$ ✓.',
              'Check $(1,0)$: $(1 \\vee 0) \\wedge (1 \\vee 1) = 1 \\wedge 1 = 1$ ✓; $(1,1)$: $(1 \\vee 1) \\wedge (1 \\vee 0) = 1$ ✓ — four rows, four matches: the expression IS x.',
              'Now the census proof: $(x \\vee y) \\wedge (x \\vee y\u2019) = x \\vee (y \\wedge y\u2019)$ by the SECOND distributive — OR over AND, the arithmetic-breaking direction.',
              'Check the close: $y \\wedge y\u2019 = 0$ by the complement law; then $x \\vee 0 = x$ by identity — the proof is second-distributive + complement + identity.',
              'Hence the identity is Boolean-only: in arithmetic, $(x + y)(x + (-y)) = x^2 - y^2$, which equals x only at isolated points — the algebra\u2019s signature has no arithmetic counterpart, and this identity is the signature in miniature.',
            ],
            answer: 'Four rows, four matches: $(x \\vee y) \\wedge (x \\vee y\u2019) = x$; the proof is $x \\vee (y \\wedge y\u2019) = x \\vee 0 = x$ — the SECOND distributive, complement, identity. Boolean-only: over the integers $(x + y)(x - y) = x^2 - y^2 \\neq x$ in general.',
          },
          {
            q: 'Exam-style (GATE CS register). Write the dual of the pinned reduction x AND (NOT x OR y) = x AND y, verify the dual on the four input pairs, and name the principle that guarantees it is a law before any check is run.',
            solution: [
              'Write the dual by the swap alone: AND becomes OR, OR becomes AND — variables and bars stay fixed — giving $x \\vee (x\u2019 \\wedge y) = x \\vee y$.',
              'Check the four pairs: $(0,0)$: left $0 \\vee (1 \\wedge 0) = 0$, right $x \\vee y = 0$ ✓; $(0,1)$: left $0 \\vee (1 \\wedge 1) = 1$, right $1$ ✓.',
              'Check $(1,0)$: left $1 \\vee (0 \\wedge 0) = 1$, right $1$ ✓; $(1,1)$: left $1 \\vee (0 \\wedge 1) = 1$, right $1$ ✓ — four matches, the dual is a law.',
              'Name the principle: the DUALITY PRINCIPLE — the dual of every law of the two-valued algebra is again a law, the swap trading the roles the two operations play while the law shape survives.',
              'Hence the guarantee runs ahead of the check and the check confirms it — the same four pairs, the same census, the law and its dual verified on one table.',
            ],
            answer: 'The dual is $x \\vee (x\u2019 \\wedge y) = x \\vee y$ — verified 0, 1, 1, 1 on the four pairs, matching $x \\vee y$ exactly; the duality principle (swap AND with OR, 0 with 1 — variables and bars fixed) guarantees it before the check, and the table confirms it after.',
            figures: [
              {
                caption: 'Solved on the figure: the pinned reduction $x \\wedge (x\u2019 \\vee y) = x \\wedge y$ and its dual $x \\vee (x\u2019 \\wedge y) = x \\vee y$, both verified on the same four input pairs — the duality principle witnessed row by row, green columns for the law, orange for its dual.',
                svg: dm801S2(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). Use De Morgan\u2019s laws to find the complement of F = (x OR y) AND z, simplify, and verify against the pinned table: the complement must fire exactly on the five OFF rows 0, 1, 2, 4, 6.',
            solution: [
              'Take the bar of F: $\\overline{(x \\vee y) \\wedge z}$ — push it through the AND first: $\\overline{a \\wedge b} = \\overline{a} \\vee \\overline{b}$, so the complement reads $\\overline{x \\vee y} \\vee \\overline{z}$.',
              'Now push through the OR: $\\overline{x \\vee y} = x\u2019 \\wedge y\u2019$ — so the complement is $(x\u2019 \\wedge y\u2019) \\vee z\u2019$.',
              'Check against the pinned table: the OFF rows of F are 0, 1, 2, 4, 6 — the z = 0 rows 0, 2, 4, 6 (where $z\u2019 = 1$ fires) plus row 1, the triple $(0, 0, 1)$ (where $x\u2019 \\wedge y\u2019 = 1$ fires).',
              'Verify one of each kind: row 1 $(0,0,1)$: $(1 \\wedge 1) \\vee 0 = 1$ ✓ — F reads 0 there; row 3 $(0,1,1)$: $(1 \\wedge 0) \\vee 0 = 0$ ✓ — F reads 1 there; row 0 $(0,0,0)$: $z\u2019 = 1$ fires ✓.',
              'Hence the complement of F is $(x\u2019 \\wedge y\u2019) \\vee z\u2019$, and the F census 0, 0, 0, 1, 0, 1, 0, 1 flips to 1, 1, 1, 0, 1, 0, 1, 0 — five ON, three OFF, the mirror census.',
            ],
            answer: '$\\overline{F} = \\overline{(x \\vee y) \\wedge z} = \\overline{x \\vee y} \\vee \\overline{z} = (x\u2019 \\wedge y\u2019) \\vee z\u2019$ — true exactly on rows 0, 1, 2, 4, 6, the five OFF rows; the census flips from 0, 0, 0, 1, 0, 1, 0, 1 to 1, 1, 1, 0, 1, 0, 1, 0.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). Convert the function G = (x AND y) OR (NOT x AND z) to its minterm disjunctive normal form: table it, read the ON rows, write one minterm per ON row, count the cost — and name who owns the collapse.',
            solution: [
              'Take the eight triples and compute G column by column: $x \\wedge y$ fires on rows 6, 7; $x\u2019 \\wedge z$ fires on rows 1, 3 — so G fires exactly on rows 1, 3, 6, 7.',
              'Check the census: the G column reads 0, 1, 0, 1, 0, 0, 1, 1 across the 8 triples — four ON cells.',
              'Write the minterms by the index convention: $m_1 = x\u2019y\u2019z$ (row 001), $m_3 = x\u2019yz$ (011), $m_6 = xyz\u2019$ (110), $m_7 = xyz$ (111).',
              'Now the DNF: $G = (x\u2019 \\wedge y\u2019 \\wedge z) \\vee (x\u2019 \\wedge y \\wedge z) \\vee (x \\wedge y \\wedge z\u2019) \\vee (x \\wedge y \\wedge z)$ — four minterms, twelve literals.',
              'Hence the honest hand-off: the collapse to $x\u2019z \\vee xy$ — two terms, four literals — is the Karnaugh-map register of lesson 8.3, named forward, never re-taught here.',
            ],
            answer: 'G fires on rows 1, 3, 6, 7 (census 0, 1, 0, 1, 0, 0, 1, 1); the minterm DNF is $(x\u2019y\u2019z) \\vee (x\u2019yz) \\vee (xyz\u2019) \\vee (xyz)$ — four minterms, twelve literals; the collapse to $x\u2019z \\vee xy$ belongs to 8.3\u2019s Karnaugh maps, named forward.',
            figures: [
              {
                caption: 'Solved on the figure: the truth-table-to-DNF conversion for $G = (x \\wedge y) \\vee (x\u2019 \\wedge z)$ — the eight-row table with the ON rows 1, 3, 6, 7 marked, one minterm per ON cell, the four-minterm twelve-literal DNF assembled, and 8.3\u2019s collapse to $x\u2019z \\vee xy$ named forward.',
                svg: dm801S3(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). The census pair: how many rows does the truth table of a five-variable expression carry, and how many Boolean functions of five variables exist? Price the same pair for two and three variables, state the general law, and name the check that kills the exponent-swap distractors.',
            solution: [
              'Take the row count first: a k-variable expression runs on 2 to the k rows — 4 input pairs for k = 2, 8 triples for k = 3, and 2 to the 5 = 32 rows for k = 5.',
              'Now the function count: a function chooses its ON set — a subset of its rows — so the count is 2 raised to the row count: $2^4 = 16$ functions of two variables; $2^8 = 256$ of three.',
              'Check k = 5: $2^{32} = 4{,}294{,}967{,}296$ functions on 32 rows — the two-storey exponent $2^{2^n}$ at n = 5.',
              'Hence the general law: rows $2^n$, functions $2^{2^n}$ — and the killer check is the n = 1 storey: 2 rows and 4 functions — the two constants, identity, and NOT — the only world small enough to see whole.',
              'So the answers: five variables — 32 rows and 4,294,967,296 functions; and any distractor offering $2^n$ functions or swapping the exponents dies on the n = 1 check.',
            ],
            answer: 'Rows: $2^n$ — 4, 8, 32 for n = 2, 3, 5. Functions: $2^{2^n}$ — 16, 256, $2^{32} = 4{,}294{,}967{,}296$. The check: n = 1 gives 2 rows and 4 functions (the two constants, identity, NOT) — the two-storey exponent confirmed at its smallest storey.',
          },
          {
            q: 'Exam-style (GATE CS register). An expression on x, y, z is true exactly on the pinned census — rows 3, 5, 7. Reconstruct its minterm DNF, then simplify the DNF algebraically to (x OR y) AND z, naming the census law behind every move.',
            solution: [
              'Take the ON rows: 3 $(0,1,1)$, 5 $(1,0,1)$, 7 $(1,1,1)$ — $m_3 = x\u2019yz$, $m_5 = xy\u2019z$, $m_7 = xyz$; the DNF is $(x\u2019yz) \\vee (xy\u2019z) \\vee (xyz)$.',
              'Pull z out of every term — the first distributive, twice: $z \\wedge (x\u2019y \\vee xy\u2019 \\vee xy)$.',
              'Now simplify the bracket: $xy\u2019 \\vee xy = x(y\u2019 \\vee y) = x \\wedge 1 = x$ — the merge move: distributive + complement + identity.',
              'Check what remains: $x\u2019y \\vee x$ — apply the DUAL of the pinned reduction: $x \\vee x\u2019y = x \\vee y$ (the same two-case audit: x = 1 settles it at 1; x = 0 leaves y on both sides).',
              'Hence the expression is $z \\wedge (x \\vee y) = (x \\vee y) \\wedge z$ by commutativity — the pinned F recovered from its census, every move a census law.',
            ],
            answer: '$(x\u2019yz) \\vee (xy\u2019z) \\vee (xyz) \\;\\to\\; z(x\u2019y \\vee xy\u2019 \\vee xy)$ [distributive] $\\to xy\u2019 \\vee xy = x$ [merge: distributive + complement + identity] $\\to x\u2019y \\vee x = x \\vee y$ [dual of the pinned reduction] $\\to z \\wedge (x \\vee y) = (x \\vee y) \\wedge z$ [commutative] — the pinned F, recovered law by law.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research proof. Derive the absorption laws from the other laws of the census — no truth table: prove x OR (x AND y) = x and x AND (x OR y) = x using the identity, domination and distributive laws only, and say where the duality principle enters.',
            solution: [
              'Split the first law: introduce the identity law backwards — $x = x \\wedge 1$ — so $x \\vee (x \\wedge y) = (x \\wedge 1) \\vee (x \\wedge y)$.',
              'Now distribute — the first distributive pulls the common x out: $(x \\wedge 1) \\vee (x \\wedge y) = x \\wedge (1 \\vee y)$.',
              'Check the close: $1 \\vee y = 1$ by domination; then $x \\wedge 1 = x$ by identity — the first absorption law is proved: $x \\vee (x \\wedge y) = x$.',
              'Now the second: introduce identity backwards on the other operation — $x = x \\vee 0$ — so $x \\wedge (x \\vee y) = (x \\vee 0) \\wedge (x \\vee y)$.',
              'Distribute with the SECOND distributive — OR over AND: $(x \\vee 0) \\wedge (x \\vee y) = x \\vee (0 \\wedge y)$; and $0 \\wedge y = 0$ by domination; then $x \\vee 0 = x$ by identity — the second absorption law closes.',
              'Hence both absorption laws are census consequences, and the second proof is the DUAL of the first — swap $\\wedge$ with $\\vee$ and 0 with 1 in the first chain and the second chain appears, letter for letter: the duality principle proving the second half of the pair from the first.',
            ],
            answer: 'First: $x \\vee (x \\wedge y) = (x \\wedge 1) \\vee (x \\wedge y) = x \\wedge (1 \\vee y) = x \\wedge 1 = x$ [identity, distributive I, domination, identity]. Second: $x \\wedge (x \\vee y) = (x \\vee 0) \\wedge (x \\vee y) = x \\vee (0 \\wedge y) = x \\vee 0 = x$ [identity, distributive II, domination, identity]. The chains are duals — duality gives the second from the first.',
          },
          {
            q: 'Research proof. Prove De Morgan by table exhaustion: verify NOT(x AND y) = NOT x OR NOT y on all four input pairs, do the same for the mirror direction, and explain why the table IS a complete proof in this algebra — and exactly what would be missing in an algebra with infinitely many elements.',
            solution: [
              'Take the four pairs in census order. Direction one: $(0,0)$: $\\overline{0 \\wedge 0} = \\overline{0} = 1$ and $\\overline{0} \\vee \\overline{0} = 1$ ✓; $(0,1)$: $\\overline{0 \\wedge 1} = 1$ and $\\overline{0} \\vee \\overline{1} = 1 \\vee 0 = 1$ ✓.',
              'Check $(1,0)$: $\\overline{1 \\wedge 0} = \\overline{0} = 1$ and $\\overline{1} \\vee \\overline{0} = 0 \\vee 1 = 1$ ✓; $(1,1)$: $\\overline{1 \\wedge 1} = \\overline{1} = 0$ and $\\overline{1} \\vee \\overline{1} = 0$ ✓ — four pairs, four matches: direction one is proved.',
              'Now direction two: $(0,0)$: $\\overline{0 \\vee 0} = 1$ and $\\overline{0} \\wedge \\overline{0} = 1$ ✓; $(0,1)$: $\\overline{0 \\vee 1} = 0$ and $\\overline{0} \\wedge \\overline{1} = 1 \\wedge 0 = 0$ ✓; $(1,0)$: $\\overline{1 \\vee 0} = 0$ and $\\overline{1} \\wedge \\overline{0} = 0$ ✓; $(1,1)$: $\\overline{1 \\vee 1} = 0$ and $\\overline{1} \\wedge \\overline{1} = 0$ ✓ — four matches again: both directions proved.',
              'Check the complement-pair reading: $\\overline{x} \\vee \\overline{y}$ joins with $x \\wedge y$ to 1 and meets it to 0 on every pair — it behaves as THE complement of $x \\wedge y$ on the whole domain, which is what the law claims.',
              'Now the why: the domain $\\{0,1\\} \\times \\{0,1\\}$ has exactly four elements, both sides are total functions on it, and an identity between total functions on a finite set is verified by checking every element — four checks, zero cases remaining, so the finished table is a complete proof, the standing technique of the chapter.',
              'Hence the honest limit: on an infinite domain the same table would be a witness, not a proof — infinitely many inputs would remain unchecked. And the integer mirror of De Morgan is genuinely false: with negation as the complement, $-(x \\cdot y) \\neq (-x) + (-y)$ — at $x = y = 1$ the left is $-1$ and the right is $-2$ — so exhaustion\u2019s validity is priced exactly by the two-valued world\u2019s finiteness.',
            ],
            answer: 'Both directions verified on all four input pairs — eight checks, eight matches; and the table is a complete proof because the domain {0, 1}² is finite (four elements) and both sides are total functions on it, so checking every element verifies the identity everywhere. On the integers — infinite, with negation as complement — the mirror claim is false ($-(1 \\cdot 1) = -1 \\neq -2 = (-1) + (-1)$), and no finite table could certify anything there: exhaustion proves exactly because the two-valued domain is exhaustible.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The one-variable law census',
      latex: 'x \\wedge 1 = x, \\;\\; x \\vee 0 = x \\;\\; (\\text{identity}); \\quad x \\wedge 0 = 0, \\;\\; x \\vee 1 = 1 \\;\\; (\\text{domination}); \\quad x \\wedge x = x \\;\\; (\\text{idempotent}); \\quad x \\vee x\u2019 = 1, \\;\\; x \\wedge x\u2019 = 0 \\;\\; (\\text{complement})',
      note: 'All four verified on the two rows of the bit census. The complement pair is the one that defines the algebra — every element owns a partner joining it to 1 and meeting it to 0. Word-register: x AND 1 = x, x OR 0 = x; x AND 0 = 0, x OR 1 = 1; x AND x = x; x OR NOT x = 1 and x AND NOT x = 0.',
    },
    {
      kind: 'formula',
      name: 'The distributive pair — the signature',
      latex: 'x \\wedge (y \\vee z) = (x \\wedge y) \\vee (x \\wedge z) \\qquad \\text{and} \\qquad x \\vee (y \\wedge z) = (x \\vee y) \\wedge (x \\vee z)',
      note: 'Both hold, engine-verified on the same 8 input triples — 16 checks. The first is arithmetic\u2019s own (× over +); the second is Boolean-only: with numbers, 2 + (3 × 4) = 14 but (2 + 3) × (2 + 4) = 30. Commutative and associative hold for both operations too, so AND-chains and OR-chains need no brackets.',
    },
    {
      kind: 'formula',
      name: 'De Morgan and involution',
      latex: '\\overline{x \\wedge y} = \\overline{x} \\vee \\overline{y}, \\qquad \\overline{x \\vee y} = \\overline{x} \\wedge \\overline{y}, \\qquad \\overline{\\overline{x}} = x',
      note: 'Break the bar and flip the operation — both directions verified on all four input pairs; involution (double negation) on the two rows. In words: NOT(x AND y) = NOT x OR NOT y; NOT(x OR y) = NOT x AND NOT y; NOT NOT x = x. Set mirror: (A ∩ B)′ = A′ ∪ B′, (A ∪ B)′ = A′ ∩ B′.',
    },
    {
      kind: 'formula',
      name: 'Absorption and the pinned reduction',
      latex: 'x \\vee (x \\wedge y) = x, \\qquad x \\wedge (x \\vee y) = x, \\qquad x \\wedge (x\u2019 \\vee y) = x \\wedge y',
      note: 'Absorption deletes whole subexpressions, and the L6 ladder derives both ways from identity + distributivity + domination alone. The pinned reduction $x(x\u2019 + y) = xy$ follows by the chain distributive + complement + identity; its dual is $x \\vee (x\u2019 \\wedge y) = x \\vee y$. Engine word-register: x OR (x AND y) = x; x AND (x OR y) = x; x AND (NOT x OR y) = x AND y.',
    },
    {
      kind: 'formula',
      name: 'The minterm DNF construction',
      latex: 'F = \\bigvee_{i \\,\\in\\, \\text{ON}(F)} m_i, \\qquad m_i \\text{ on } (x, y, z): \\; \\text{index} = 4x + 2y + z',
      note: 'One minterm per ON row — bar the 0-bits of the row\u2019s triple. The pinned F = (x ∨ y) ∧ z: ON rows 3, 5, 7, so F = (x′yz) ∨ (xy′z) ∨ (xyz) — three minterms, nine literals, with the engine census 0, 0, 0, 1, 0, 1, 0, 1. Every table owns this construction; shrinking it without losing a row is 8.3\u2019s Karnaugh register, named forward.',
    },
    {
      kind: 'formula',
      name: 'Duality and the function census',
      latex: '\\text{dual: swap } \\wedge \\leftrightarrow \\vee, \\;\\; 0 \\leftrightarrow 1 \\qquad \\Longrightarrow \\qquad \\text{the dual of every law is a law}; \\qquad \\#\\{\\text{functions}\} = 2^{2^n}',
      note: 'Identity flips into identity, one distributive into the other, De Morgan into De Morgan — involution is self-dual. The engine\u2019s double check of BOTH distributive laws on the same 8 triples is the principle witnessed. The census beside it: 2 to the n input rows (2, 4, 8, 32 for n = 1, 2, 3, 5) and 2 to the 2 to the n functions (4, 16, 256, 2 to the 32) — one function per choice of ON set.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Boolean variable', def: 'A variable whose domain is exactly the two-element set {0, 1}, read as truth values: 0 is false, 1 is true — never numbers. The algebra has exactly two atoms, 0 and 1, and is closed under its three operations: every expression, however nested, evaluates to one of them. This finiteness is the working capital of the chapter — a one-variable identity is proved on 2 rows, a two-variable identity on the 4 input pairs, a three-variable identity on the 8 input triples.' },
        { term: 'bit census', def: 'The semantic pin: 0 and 1 are read as false and true, never as numbers — there is no 2 anywhere in the algebra (in the Boolean sum 1 ∨ 1 = 1 by idempotence). The two atoms 0 and 1 act as identities on one side of each operation and annihilators on the other (identity and domination), and every import from integer arithmetic must show a law\u2019s passport at the door.' },
        { term: 'AND (Boolean product)', def: 'The operation x ∧ y (compactly xy), true exactly when both inputs are true: of its four rows, exactly one reads 1 — 1 ∧ 1 = 1. One of the three operations the whole algebra stands on; in set costume it is intersection A ∩ B. In Boole\u2019s arithmetic-flavoured notation it is multiplication, the Boolean product.' },
        { term: 'OR (Boolean sum)', def: 'The operation x ∨ y (compactly x + y), false exactly when both inputs are false: exactly one of its four rows reads 0 — 0 ∨ 0 = 0. In set costume it is union A ∪ B; in Boole\u2019s notation, a capped addition — 1 ∨ 1 = 1, never 2 — the cap the exam\u2019s carry-trap attacks and 8.2\u2019s half adder manufactures.' },
        { term: 'NOT (complement)', def: 'The one-input operation x′ (also x̄ or NOT x), the flip: 0′ = 1 and 1′ = 0 — a two-row table, the whole of it. In set costume it is complement within the universe U. Involution: flipping twice returns the start, (x′)′ = x. The complement pair x ∨ x′ = 1 and x ∧ x′ = 0 is the defining pair of the algebra — every element owns a partner joining it to 1 and meeting it to 0.' },
        { term: 'literal', def: 'A variable or its complement: x or x′. The leaves of every Boolean expression. Involution plus De Morgan plus the complement laws mean every bar can be pushed to single variables — no expression needs a bar over anything longer than one variable — which is what makes the minterms (one literal per variable) reachable from anywhere.' },
        { term: 'the law census', def: 'The full register of identities the engine verified before the prose: identity (x ∧ 1 = x, x ∨ 0 = x), domination (x ∧ 0 = 0, x ∨ 1 = 1), idempotent (x ∧ x = x, x ∨ x = x), complement (x ∨ x′ = 1, x ∧ x′ = 0), commutative and associative for both operations, BOTH distributive laws, absorption both ways, De Morgan both directions, and involution. Twelve laws in the census table, each with its dual.' },
        { term: 'the distributive pair', def: 'The algebra\u2019s signature: x ∧ (y ∨ z) = (x ∧ y) ∨ (x ∧ z) AND x ∨ (y ∧ z) = (x ∨ y) ∧ (x ∨ z) — both directions at once, engine-verified on the same 8 input triples. Arithmetic owns only the first (× over +); the second breaks there (2 + (3 × 4) = 14, (2 + 3) × (2 + 4) = 30). Both directions is why any Boolean expression can be re-dressed between the two normal forms.' },
        { term: 'De Morgan\u2019s laws', def: 'Both directions, each verified on all four input pairs: NOT(x AND y) = NOT x OR NOT y and NOT(x OR y) = NOT x AND NOT y — break the bar and flip the operation. In set costume: (A ∩ B)′ = A′ ∪ B′ and (A ∪ B)′ = A′ ∩ B′. Named for Augustus De Morgan, Boole\u2019s contemporary and the first Boolean algebraist — the complement of a meet is the join of the complements, and vice versa.' },
        { term: 'involution', def: 'The textbook name for double negation: (x′)′ = x — the flip is its own inverse, verified on the two rows (0 → 1 → 0, 1 → 0 → 1). The one self-dual law of the census: its dual is itself. With De Morgan it means bars can always be pushed inward to the literals, never stuck over a compound.' },
        { term: 'absorption', def: 'The deletion pair: x ∨ (x ∧ y) = x and x ∧ (x ∨ y) = x — each verified on the 4 input pairs and derivable from identity, distributivity and domination alone (the L6 proof). An AND-clause already contained in an OR-term is absorbed by that term, and vice versa — the engine of every simplification, the law the Karnaugh maps of 8.3 turn into pictures.' },
        { term: 'minterm', def: 'An AND-clause on x, y, z mentioning each variable exactly once, plain or complemented — 2 to the 3 = 8 minterms, one per input triple. The index convention reads the triple as a binary numeral: index = 4x + 2y + z, so (0, 1, 1) is row 3 and its minterm is m₃ = x′yz. Each minterm fires on exactly its own triple — the atoms of the function world: every function is an OR of minterms.' },
        { term: 'disjunctive normal form (DNF)', def: 'The OR of the minterms of a function\u2019s ON rows — the form every truth table owns. The pinned F = (x ∨ y) ∧ z: ON rows 3, 5, 7, so F = (x′ ∧ y ∧ z) ∨ (x ∧ y′ ∧ z) ∨ (x ∧ y ∧ z) — three minterms, nine literals. Universal but rarely small; the minimization is lesson 8.3\u2019s Karnaugh register, named forward.' },
        { term: 'duality principle', def: 'Swap AND with OR and 0 with 1 throughout an equation — variables and complements stay — and the dual of every law of the two-valued algebra is again a law: identity into identity, domination into domination, one distributive into the other, De Morgan into De Morgan, involution self-dual. Syntactic, not semantic: it prices equations, not circuits — what dual circuits compute is 8.2\u2019s register. Witness: the engine\u2019s exhaustive check of BOTH distributive laws on the same 8 triples.' },
        { term: 'the set-theory mirror', def: 'Conjunction as intersection (∧ ↔ ∩), disjunction as union (∨ ↔ ∪), negation as complement within a universe (′ ↔ A′ = U − A): every law of the census wears a set costume, line for line, and a membership table runs on {out, in} exactly as a truth table runs on {0, 1}. Set Theory owns the set-side depth — the powerset correspondence lesson 8.3 names — and is named forward, never re-taught.' },
        { term: 'the function census', def: 'The two-storey exponent: an n-variable expression runs on 2 to the n input rows (8 triples for n = 3), and the number of Boolean functions of n variables is 2 to the 2 to the n — 4 for n = 1 (the two constants, identity, NOT), 16 for n = 2, 256 for n = 3, 2 to the 32 for n = 5. A function is a choice of ON set among its rows.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one built the two-valued world: the Boolean variable on {0, 1}, the bit census read as false and true and never as numbers, the AND, OR and NOT tables drawn as one panel, the set-theory mirror beside them, Boole\u2019s history, and the no-duplication contract — Mathematical Logic owns the proof theory, Digital Logic Design the hardware depth, Set Theory the mirror. Section two ran the law census with the standing technique stated first: identity, domination, idempotent and complement on the two rows; commutative and associative on the four pairs and eight triples; BOTH distributive laws on the same eight triples — the signature — absorption both ways; the arithmetic analogy priced row by row; and the derivation of why a finished table is a complete proof. Section three lived in the complement world: De Morgan both directions on the four pairs, involution named, and the pinned reduction $x \\wedge (x\u2019 \\vee y) = x \\wedge y$ walked through its two-case audit, its four-pair table and its three-step algebraic chain, with the warning that De Morgan is about the operations and never the implication. Section four tabled the pinned $F = (x \\vee y) \\wedge z$ — the census 0, 0, 0, 1, 0, 1, 0, 1, the ON rows 3, 5, 7, the three-minterm nine-literal DNF, the minterm index convention, the 8-triple domain drawn as a cube, and the function census 256 on three variables. Section five stated the duality principle — swap AND with OR, 0 with 1 — with three worked examples, the dual-writing drill, and the honest syntactic note. Section six priced the GATE CS costumes and named the chapter arc. The laws are stated, verified, and proved three ways; the vocabulary is yours. Lesson 8.2 builds the silicon — the gates, the adders, the multiplexer, NAND-completeness as De Morgan in hardware — and every circuit it builds stands on the census this lesson taught you to run cold.',
    },
  ],
}
