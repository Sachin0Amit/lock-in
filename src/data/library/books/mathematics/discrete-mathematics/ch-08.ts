import type { Chapter, Lesson } from '../../../types'

/**
 * Discrete Mathematics — chapter 8 "Boolean Algebra and Logic Circuits"
 * (CLOSED COMPLETE by the MATHS LANE DM RUN 8, 2026-12-15 — the owner's
 * whole-book directive; the three-seat chapter authored by the swarm with
 * two orchestrator-completed tails after the gateway wall — dm802 after
 * section vi, dm803 after the exercises; every seat pushed the moment it
 * landed, the absolute shelter law).
 *
 * The three seats: 8.1 'Boolean Expressions and Their Algebra' (dm801 —
 * 15,183 words, the full law census engine-verified with BOTH distributive
 * laws, De Morgan both directions, the pinned F = (x OR y) AND z with its
 * eight-row table and minterms 3/5/7, the nine-literal DNF, the duality
 * principle, key 01233); 8.2 'Gates and Combinational Circuits' (dm802 —
 * 13,857 words, the six-gate census, the half adder's 2-gate and the full
 * adder's 5-gate censuses with the eight-row arithmetic audit, the ripple
 * 11 + 1 = 100, the NAND-completeness trio, the multiplexer, the
 * abstraction ladder, key 01332); 8.3 'Boolean Algebra: Minimization and
 * the Karnaugh Map' (dm803 — 14,700 words, the consensus theorem, the quad
 * m(1, 3, 5, 7) = z collapsing 12 literals to one, the majority function
 * with the engine's exhaustive minimality certificate — 7 implicants,
 * minimum-literal DNF 6, minimum term count 3 — the K-map structure
 * censuses, the powerset algebra with Stone's theorem named, key 01341).
 *
 * Chapter total 43,740 words; 24 body + 10 solution code-computed SVGs
 * (34 total, XML-audited clean); 45 exercises in the pinned ladder; pins
 * engine scripts/pins_dm8.py 61/61 ALL GREEN (the verify-first law); the
 * three keys 01233/01332/01341 free + one-repeat + pairwise distinct on
 * the live library census. Chapters 9-10 planned (ch.9 'Models of
 * Computation' next per the pointer). Lesson ids use the dm- prefix
 * (verified unused across the library).
 */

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
  parts.push(dm801Txt(380, 368, 'the whole domain: every Boolean variable ranges over exactly these two values, so every one-variable identity is checked on 2 rows, every two-variable identity on the 4 input pairs', 8.2, dm801c.tealInk, 'middle'))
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
  parts.push(dm801Txt(380, 610, 'twelve laws, each with its dual — swap ∧ with ∨ and 0 with 1 and every row flips into its partner: the engine verified every statement exhaustively before the prose', 9.09, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(380, 628, 'the one-variable laws on the 2 rows of the bit census, the two-variable laws on the 4 input pairs, the three-variable laws on the 8 triples — exhaustion is the standing proof technique', 8.16, dm801c.tealInk, 'middle'))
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
  parts.push(dm801Txt(380, 404, 'both laws hold on all 8 triples — 16 checks, engine-verified. The first is arithmetic\u2019s own: × distributes over +. The second is the signature: in ordinary arithmetic 2 + (3 × 4) = 14 but (2 + 3) × (2 + 4) = 30', 8.0, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(380, 424.1, 'the two-valued world is so small that AND distributes over OR and OR over AND at once — no other familiar', 8.0, dm801c.tealInk, 'middle'),
  dm801Txt(380, 434.6, 'algebra does this, and it is why every Boolean expression can be re-dressed in either costume', 8.0, dm801c.tealInk, 'middle'))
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
  parts.push(dm801Txt(380, 370, 'the reading: break the bar and flip the operation — NOT distributes over ∧ as ∨, over ∨ as ∧ — the complement of a join is the meet of the complements, and vice versa', 8.79, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(380, 388, 'the walk on one pair, both directions: at (x, y) = (0, 1): NOT(0 ∧ 1) = NOT 0 = 1, and NOT 0 ∨ NOT 1 = 1 ∨ 0 = 1 ✓; NOT(0 ∨ 1) = NOT 1 = 0, and NOT 0 ∧ NOT 1 = 1 ∧ 0 = 0 ✓', 8.73, dm801c.tealInk, 'middle'))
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
  parts.push(dm801Txt(380, 504, 'the engine ran all 8 triples before the prose: the F column reads 0, 0, 0, 1, 0, 1, 0, 1 — true exactly on rows 3 (0, 1, 1), 5 (1, 0, 1) and 7 (1, 1, 1), the three ON cells of the minterm census', 8.14, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(380, 522, 'read the z-column first: F never fires when z = 0 (rows 0, 1, 2, 4), and misses only the 0, 0, 1 row when z = 1 — the z-row census that makes the DNF assembly of section four a three-term job', 8.0, dm801c.tealInk, 'middle'))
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
  parts.push(dm801Txt(380, 422.1, 'the 8 input triples are the whole domain — one cube vertex each — and F lights exactly three: m3, m5, m7, every', 8.0, dm801c.ink, 'middle', '700'),
  dm801Txt(380, 432.6, 'one carrying z = 1; the minterm index convention (4x + 2y + z) turns each ON cell into one AND-clause', 8.0, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(380, 440, 'OR the three clauses and the DNF is built: three minterms, nine literals — the disjunctive normal form every truth table owns, and the form 8.3\u2019s maps will collapse', 9.07, dm801c.tealInk, 'middle'))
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
  parts.push(dm801Txt(380, 308.1, 'the principle: the dual of every law in the census IS another law — identity flips into identity, domination into domination, one distributive', 8.0, dm801c.ink, 'middle', '700'),
  dm801Txt(380, 318.6, 'into the other, De Morgan into De Morgan — and the engine’s exhaustive check of BOTH distributive laws is the witness in action', 8.0, dm801c.ink, 'middle', '700'))
  parts.push(dm801Txt(380, 328.1, 'the honest note: duality is a SYNTACTIC principle — a fact about how the laws are written, a symmetry of the', 8.0, dm801c.tealInk, 'middle'),
  dm801Txt(380, 338.6, 'symbol strings — not a semantic theorem about circuits; what dual circuits compute is 8.2’s register', 8.0, dm801c.tealInk, 'middle'))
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
  parts.push(dm801Txt(380, 412, 'the mirror runs on membership: a truth table runs each row over {0, 1} exactly as a membership table runs each element over {out, in} — and every law of the census wears a set costume, line for line', 8.0, dm801c.ink, 'middle', '700'))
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
  parts.push(dm801Txt(380, 354, 'the dual was written by the swap alone — ∧ became ∨, and nothing else moved: no bar flipped, no variable renamed — and the dual is a law too, checked on the same four pairs', 8.33, dm801c.ink, 'middle', '700'))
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
  parts.push(dm801Txt(380, 448.1, 'the conversion recipe: table the function, mark the ON cells, write one minterm per ON cell, OR them —', 8.0, dm801c.ink, 'middle', '700'),
  dm801Txt(380, 458.6, 'four minterms, twelve literals here; the Karnaugh map of 8.3 collapses it to two terms, four literals', 8.0, dm801c.ink, 'middle', '700'))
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

/* ------------------------------------------------------------------ */
/* part-dm802.ts — DM RUN 8 seat 8.2 'Gates and Combinational          */
/* Circuits'.  Engine pins (scripts/pins_dm8.py, dm802 section)         */
/* honoured throughout: the six-gate census — AND 0,0,0,1 / OR          */
/* 0,1,1,1 / NOT 1,0 / XOR 0,1,1,0 (the inequality detector) /          */
/* NAND 1,1,1,0 (the universal gate) / NOR 1,0,0,0; the half adder      */
/* sum = x XOR y, carry = x AND y — exactly 2 gates, one XOR, one       */
/* AND, the register 0+0 = 00, 0+1 and 1+0 = sum 1 carry 0, 1+1 = sum   */
/* 0 carry 1; the full adder sum = x XOR y XOR cin, cout = (x AND y)    */
/* OR (cin AND (x XOR y)) — the five-gate census 2 XOR + 2 AND + 1      */
/* OR, the eight-row arithmetic audit full(x, y, cin) = ((x+y+cin)      */
/* % 2, (x+y+cin) // 2), 1+1+1 = 11; the ripple 11 + 1 = 100 (three      */
/* plus one is four); the NAND trio NOT x = x NAND x, x AND y =         */
/* (x NAND y) NAND (x NAND y), x OR y = (x NAND x) NAND (y NAND y)      */
/* — De Morgan in silicon; the multiplexer out = (s AND x) OR           */
/* (NOT s AND y); the circuit duality.                                  */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the ch-8 silicon-world hues per the master plan;     */
/* consts named dm802c / f802 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm802c = {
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
const f802 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm802 SVG helpers (plain text only — no carets, no raw < or >,       */
/* minus is U+2212; the halo variant strokes white BEHIND the glyph)   */
/* ------------------------------------------------------------------ */
const dm802Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm802c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f802}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm802Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm802c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f802}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm802c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm802Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm802c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm802Dot = (x: number, y: number, color = dm802c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm802Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm802Badge = (
  x: number, y: number, s: string,
  fill = dm802c.panel, stroke = dm802c.teal, color = dm802c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm802Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm802Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm802Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm802c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm802Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm802Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** a poly-line wire: one line segment per consecutive pair of points */
const dm802Wire = (pts: Array<[number, number]>, color = dm802c.ink, w = 2): string => {
  let s = ''
  for (let i = 0; i < pts.length - 1; i++) {
    s += dm802Line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], color, w)
  }
  return s
}

/* ------------------------------------------------------------------ */
/* gate symbols — the standard IEEE shapes, drawn at (x, y) = the      */
/* left-middle of the cell, scale s; dm802Pins returns the wire        */
/* points (for the single-input NOT, b duplicates a — use a)            */
/* ------------------------------------------------------------------ */
type Dm802GateKind = 'AND' | 'OR' | 'NOT' | 'XOR' | 'NAND' | 'NOR'

const dm802Pins = (
  kind: Dm802GateKind, x: number, y: number, s = 1,
): { a: [number, number]; b: [number, number]; out: [number, number] } => {
  if (kind === 'NOT') return { a: [x + 2 * s, y], b: [x + 2 * s, y], out: [x + 33 * s, y] }
  const ix = kind === 'AND' || kind === 'NAND' ? 2 * s : kind === 'XOR' ? 1 * s : 7 * s
  const ox =
    kind === 'AND' ? 46 * s :
    kind === 'NAND' ? 53 * s :
    kind === 'OR' ? 48 * s :
    kind === 'NOR' ? 55 * s : 48 * s
  return { a: [x + ix, y - 8 * s], b: [x + ix, y + 8 * s], out: [x + ox, y] }
}

const dm802Gate = (
  kind: Dm802GateKind, x: number, y: number, s = 1,
  stroke = dm802c.ink, sw = 2.4, fill = dm802c.white,
): string => {
  const h = 18 * s
  const q = (n: number): string => n.toFixed(1)
  let body = ''
  if (kind === 'AND' || kind === 'NAND') {
    const flat = 28 * s
    body =
      `<path d="M ${q(x)} ${q(y - h)} L ${q(x + flat)} ${q(y - h)} A ${q(h)} ${q(h)} 0 0 1 ${q(x + flat)} ${q(y + h)} L ${q(x)} ${q(y + h)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
    if (kind === 'NAND') {
      body += `<circle cx="${q(x + flat + 3.5 * s)}" cy="${q(y)}" r="${q(3.5 * s)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
    }
  } else if (kind === 'OR' || kind === 'NOR' || kind === 'XOR') {
    const w = 48 * s
    body =
      `<path d="M ${q(x)} ${q(y - h)} C ${q(x + 20 * s)} ${q(y - 17 * s)} ${q(x + 36 * s)} ${q(y - 9 * s)} ${q(x + w)} ${q(y)} C ${q(x + 36 * s)} ${q(y + 9 * s)} ${q(x + 20 * s)} ${q(y + 17 * s)} ${q(x)} ${q(y + h)} C ${q(x + 11 * s)} ${q(y + 10 * s)} ${q(x + 11 * s)} ${q(y - 10 * s)} ${q(x)} ${q(y - h)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
    if (kind === 'XOR') {
      body += `<path d="M ${q(x - 8 * s)} ${q(y - h)} C ${q(x + 3 * s)} ${q(y - 10 * s)} ${q(x + 3 * s)} ${q(y + 10 * s)} ${q(x - 8 * s)} ${q(y + h)}" fill="none" stroke="${stroke}" stroke-width="${sw}"/>`
    }
    if (kind === 'NOR') {
      body += `<circle cx="${q(x + w + 3.5 * s)}" cy="${q(y)}" r="${q(3.5 * s)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
    }
  } else {
    body =
      `<path d="M ${q(x)} ${q(y - 13 * s)} L ${q(x + 26 * s)} ${q(y)} L ${q(x)} ${q(y + 13 * s)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` +
      `<circle cx="${q(x + 29.5 * s)}" cy="${q(y)}" r="${q(3.5 * s)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
  }
  return body
}

/** a compact truth table: head row (panel fill) + body rows */
const dm802Table = (
  x: number, y: number, head: string[], rows: string[][], cw: number, rh: number,
  size = 9.5, hotRow = -1,
): string => {
  const parts: string[] = []
  const w = cw * head.length
  parts.push(dm802Rect(x, y, w, rh, 4, dm802c.panel, 1, dm802c.sep, 1.5))
  head.forEach((h, i) =>
    parts.push(dm802Txt(x + cw * i + cw / 2, y + rh * 0.66, h, size, dm802c.tealInk, 'middle', '700')))
  rows.forEach((r, j) => {
    const ry = y + rh * (j + 1)
    parts.push(dm802Rect(x, ry, w, rh, 0,
      j === hotRow ? dm802c.panel2 : j % 2 === 0 ? dm802c.white : dm802c.panel,
      j === hotRow ? 1 : 0.7, dm802c.sep, 1))
    r.forEach((c, i) =>
      parts.push(dm802Txt(x + cw * i + cw / 2, ry + rh * 0.66, c, size, dm802c.ink, 'middle', '600')))
  })
  return parts.join('')
}

/** a labelled input pin chip */
const dm802Pin = (x: number, y: number, label: string, w = 52): string =>
  dm802Rect(x, y - 13, w, 26, 6, dm802c.white, 1, dm802c.amber, 1.8) +
  dm802Txt(x + w / 2, y + 4, label, 9.5, dm802c.ink, 'middle', '700')

/** a full-adder box (the ripple figures): three inputs left, two outputs right */
const dm802FABox = (x: number, y: number, w = 190, h = 84): string =>
  dm802Rect(x, y, w, h, 8, dm802c.white, 1, dm802c.green, 2.2) +
  dm802Txt(x + w / 2, y + 30, 'FULL ADDER', 10.5, dm802c.ink, 'middle', '700') +
  dm802Txt(x + w / 2, y + 48, '2 XOR + 2 AND + 1 OR', 8.5, dm802c.tealInk, 'middle', '600') +
  dm802Txt(x + w / 2, y + 64, '5 gates — sum and carry-out', 8.5, dm802c.tealInk, 'middle', '600')

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the six-gate census panel: symbols, the full       */
/* input tables, the role badges — every row engine-verified           */
/* ------------------------------------------------------------------ */
const dm802F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE SIX-GATE CENSUS — SYMBOLS AND FULL INPUT TABLES, ENGINE-VERIFIED', 12, dm802c.ink, 'middle', '700'))
  const gates: Array<{ name: string; kind: Dm802GateKind; role: string; head: string[]; rows: string[][] }> = [
    { name: 'AND', kind: 'AND', role: 'THE BOOLEAN PRODUCT', head: ['x', 'y', 'AND'], rows: [['0', '0', '0'], ['0', '1', '0'], ['1', '0', '0'], ['1', '1', '1']] },
    { name: 'OR', kind: 'OR', role: 'THE BOOLEAN SUM', head: ['x', 'y', 'OR'], rows: [['0', '0', '0'], ['0', '1', '1'], ['1', '0', '1'], ['1', '1', '1']] },
    { name: 'NOT', kind: 'NOT', role: 'THE COMPLEMENT — THE INVERTER', head: ['x', 'NOT x'], rows: [['0', '1'], ['1', '0']] },
    { name: 'XOR', kind: 'XOR', role: 'THE INEQUALITY DETECTOR', head: ['x', 'y', 'XOR'], rows: [['0', '0', '0'], ['0', '1', '1'], ['1', '0', '1'], ['1', '1', '0']] },
    { name: 'NAND', kind: 'NAND', role: 'THE UNIVERSAL GATE', head: ['x', 'y', 'NAND'], rows: [['0', '0', '1'], ['0', '1', '1'], ['1', '0', '1'], ['1', '1', '0']] },
    { name: 'NOR', kind: 'NOR', role: 'THE OTHER UNIVERSAL GATE', head: ['x', 'y', 'NOR'], rows: [['0', '0', '1'], ['0', '1', '0'], ['1', '0', '0'], ['1', '1', '0']] },
  ]
  gates.forEach((g, i) => {
    const col = i % 3, row = Math.floor(i / 3)
    const px = 16 + col * 244, py = 34 + row * 206
    const cx = px + 116
    parts.push(dm802Rect(px, py, 232, 198, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
    parts.push(dm802Txt(cx, py + 18, g.name + ' GATE', 11.5, dm802c.ink, 'middle', '700'))
    const gy = py + 56, gx = px + 74
    const pins = dm802Pins(g.kind, gx, gy, 0.85)
    if (g.kind === 'NOT') {
      parts.push(dm802Wire([[px + 38, gy], pins.a]))
      parts.push(dm802Txt(px + 32, gy + 4, 'x', 10, dm802c.ink, 'end', '700'))
    } else {
      parts.push(dm802Wire([[px + 38, pins.a[1]], pins.a]))
      parts.push(dm802Wire([[px + 38, pins.b[1]], pins.b]))
      parts.push(dm802Txt(px + 32, pins.a[1] + 4, 'x', 10, dm802c.ink, 'end', '700'))
      parts.push(dm802Txt(px + 32, pins.b[1] + 4, 'y', 10, dm802c.ink, 'end', '700'))
    }
    parts.push(dm802Wire([pins.out, [px + 184, pins.out[1]]]))
    parts.push(dm802Txt(px + 188, pins.out[1] + 4, 'out', 10, dm802c.tealInk, 'start', '700'))
    parts.push(dm802Gate(g.kind, gx, gy, 0.85, dm802c.green, 2.2))
    const rh = g.kind === 'NOT' ? 16 : 13.5
    const tw = 36 * g.head.length
    parts.push(dm802Table(px + (232 - tw) / 2, py + 84, g.head, g.rows, 36, rh, 9.5))
    parts.push(dm802Badge(cx, py + 182, g.role, dm802c.white, dm802c.teal, dm802c.tealInk, 8.5))
  })
  parts.push(dm802Rect(16, 448, 728, 48, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 468, 'the census the engine ran before the prose: AND 0,0,0,1 · OR 0,1,1,1 · NOT 1,0 · XOR 0,1,1,0 — the inequality detector · NAND 1,1,1,0 — the universal gate · NOR 1,0,0,0', 9.1, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 486, 'read a gate by its table, not its name — the table IS the gate: the physical law mapping input voltage bands to an output voltage band, one row at a time', 9.5, dm802c.tealInk, 'middle'))
  return dm802Svg(760, 502, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the half adder circuit: the XOR/AND pair, the      */
/* two-gate census, the four-row register                              */
/* ------------------------------------------------------------------ */
const dm802F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE HALF ADDER — THE XOR/AND PAIR, THE TWO-GATE CENSUS, THE FOUR-ROW REGISTER', 11.5, dm802c.ink, 'middle', '700'))
  // left panel — the circuit
  parts.push(dm802Rect(26, 36, 430, 306, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
  parts.push(dm802Txt(241, 56, 'THE CIRCUIT — ONE GATE PER OUTPUT COLUMN', 10, dm802c.tealInk, 'middle', '700'))
  const gX = dm802Pins('XOR', 170, 150), gA = dm802Pins('AND', 170, 250)
  parts.push(dm802Dot(120, 142, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 142], [120, 142], gX.a]))
  parts.push(dm802Wire([[120, 142], [120, 242], gA.a]))
  parts.push(dm802Dot(140, 258, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 258], [140, 258], gA.b]))
  parts.push(dm802Wire([[140, 258], [140, 158], gX.b]))
  parts.push(dm802Txt(50, 146, 'x', 12, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(50, 262, 'y', 12, dm802c.ink, 'end', '700'))
  parts.push(dm802Gate('XOR', 170, 150, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('AND', 170, 250, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(193, 126, 'XOR', 9.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(192, 226, 'AND', 9.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Wire([gX.out, [318, 150]]))
  parts.push(dm802Halo(268, 140, 'sum = x XOR y', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Wire([gA.out, [318, 250]]))
  parts.push(dm802Halo(266, 240, 'carry = x AND y', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Txt(241, 316, 'a dot marks a junction — crossing wires without a dot are NOT connected', 9, dm802c.tealInk, 'middle', '600'))
  parts.push(dm802Badge(241, 334, 'EXACTLY 2 GATES — ONE XOR, ONE AND', dm802c.panel, dm802c.green, dm802c.green, 9))
  // right panel — the four-row register
  parts.push(dm802Rect(472, 36, 262, 306, 10, dm802c.white, 0.9, dm802c.sep, 1.6))
  parts.push(dm802Txt(603, 56, 'THE FOUR-ROW REGISTER', 10.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Table(531, 72, ['x', 'y', 'sum', 'carry'],
    [['0', '0', '0', '0'], ['0', '1', '1', '0'], ['1', '0', '1', '0'], ['1', '1', '0', '1']], 36, 22, 10, 3))
  parts.push(dm802Txt(603, 204, '0 + 0 = 00 — nothing to carry', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Txt(603, 224, '0 + 1 = 01 and 1 + 0 = 01 — no carry', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Txt(603, 244, '1 + 1 = 10 — sum 0, carry 1', 9.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Badge(603, 278, 'sum = x XOR y · carry = x AND y', dm802c.panel, dm802c.green, dm802c.green, 8.5))
  parts.push(dm802Txt(603, 312, 'the engine census: (0,0) (1,0) (1,0) (0,1)', 9, dm802c.mid, 'middle', '600'))
  // census strip
  parts.push(dm802Rect(26, 352, 708, 52, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 372, 'the half adder is binary arithmetic\u2019s first column wearing gates: the sum column IS the XOR table, the carry column IS the AND table — two gates, four rows', 9.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 390, 'read (sum, carry) for each pair: 0+0 = 00; 0+1 and 1+0 = sum 1 carry 0; 1+1 = sum 0 carry 1 — positional notation\u2019s split, wired', 9.5, dm802c.tealInk, 'middle'))
  return dm802Svg(760, 412, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the full adder: two half adders plus the OR        */
/* (2 XOR + 2 AND + 1 OR) with the eight-row arithmetic audit          */
/* ------------------------------------------------------------------ */
const dm802F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE FULL ADDER — TWO HALF ADDERS PLUS THE OR: 2 XOR + 2 AND + 1 OR', 12, dm802c.ink, 'middle', '700'))
  // circuit panel
  parts.push(dm802Rect(26, 34, 708, 362, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
  const g1 = dm802Pins('XOR', 170, 150), g2 = dm802Pins('AND', 170, 260)
  const g3 = dm802Pins('XOR', 400, 150), g4 = dm802Pins('AND', 400, 260)
  const g5 = dm802Pins('OR', 560, 205)
  // x and y feed the first half adder
  parts.push(dm802Dot(120, 142, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 142], [120, 142], g1.a]))
  parts.push(dm802Wire([[120, 142], [120, 252], g2.a]))
  parts.push(dm802Dot(140, 268, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 268], [140, 268], g2.b]))
  parts.push(dm802Wire([[140, 268], [140, 158], g1.b]))
  // s1 splits to the second half adder
  parts.push(dm802Dot(310, 150, dm802c.ink, 3.2))
  parts.push(dm802Wire([g1.out, [310, 150]]))
  parts.push(dm802Wire([[310, 150], [310, 142], g3.a]))
  parts.push(dm802Wire([[310, 150], [310, 252], g4.a]))
  // cin enters from below
  parts.push(dm802Dot(370, 268, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 380], [370, 380], [370, 158], g3.b]))
  parts.push(dm802Wire([[370, 268], g4.b]))
  // the two carries meet the OR
  parts.push(dm802Wire([g2.out, [230, 260], [230, 320], [545, 320], [545, 213], g5.b]))
  parts.push(dm802Wire([g4.out, [500, 260], [500, 197], g5.a]))
  // inputs and gates
  parts.push(dm802Txt(50, 146, 'x', 12, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(50, 272, 'y', 12, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(44, 384, 'cin', 12, dm802c.ink, 'end', '700'))
  parts.push(dm802Gate('XOR', 170, 150, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('AND', 170, 260, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('XOR', 400, 150, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('AND', 400, 260, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('OR', 560, 205, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(193, 126, 'XOR', 9.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(191, 236, 'AND', 9.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(423, 126, 'XOR', 9.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(421, 236, 'AND', 9.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(583, 181, 'OR', 9.5, dm802c.tealInk, 'middle', '700'))
  // wire labels
  parts.push(dm802Halo(262, 140, 's1', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Halo(222, 250, 'c1', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Halo(458, 250, 'c2', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Wire([g3.out, [492, 150]]))
  parts.push(dm802Halo(468, 140, 'sum', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Wire([g5.out, [652, 205]]))
  parts.push(dm802Halo(630, 195, 'cout', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Txt(241, 350, 'three crossings, no dots — the crossing wires are NOT connected', 9, dm802c.tealInk, 'middle', '600'))
  parts.push(dm802Badge(380, 380, 'THE FIVE-GATE CENSUS — 2 XOR + 2 AND + 1 OR', dm802c.panel, dm802c.green, dm802c.green, 9))
  // audit panel
  parts.push(dm802Rect(26, 404, 708, 180, 10, dm802c.white, 0.9, dm802c.sep, 1.6))
  parts.push(dm802Txt(380, 424, 'THE EIGHT-ROW ARITHMETIC AUDIT — ENGINE-RUN BEFORE THE PROSE', 10.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Table(46, 440,
    ['x', 'y', 'cin', 'x+y+c', 'sum', 'cout'],
    [['0', '0', '0', '0', '0', '0'], ['0', '0', '1', '1', '1', '0'], ['0', '1', '0', '1', '1', '0'], ['0', '1', '1', '2', '0', '1'],
     ['1', '0', '0', '1', '1', '0'], ['1', '0', '1', '2', '0', '1'], ['1', '1', '0', '2', '0', '1'], ['1', '1', '1', '3', '1', '1']],
    30, 15, 9.5, 7))
  parts.push(dm802Txt(492, 450, 'full(x, y, cin) = ((x+y+cin) mod 2, (x+y+cin) div 2)', 10.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(492, 474, 'sum = (x+y+cin) mod 2 — the parity of three bits', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Txt(492, 492, 'cout = (x+y+cin) div 2 — the majority of three bits', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Txt(492, 514, 'the pinned engine form: ((x+y+cin) % 2, (x+y+cin) // 2)', 9, dm802c.mid, 'middle', '600'))
  parts.push(dm802Badge(492, 548, '1+1+1 = 11 IN BINARY — CARRY 1, SUM 1', dm802c.panel, dm802c.amber, dm802c.amber, 9))
  return dm802Svg(760, 590, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the ripple carry: 11 + 1 = 100 walked bit by       */
/* bit, the carry rippling through both positions                      */
/* ------------------------------------------------------------------ */
const dm802F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE RIPPLE REGISTER — 11 + 1 = 100, THE CARRY RIPPLING BIT BY BIT', 12, dm802c.ink, 'middle', '700'))
  parts.push(dm802Rect(26, 30, 708, 42, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 47, 'THE REGISTER: 11 + 1 = 100 — THREE PLUS ONE IS FOUR', 10.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 64, 'a1a0 = 11 (three) plus b0 = 1 (one): the answer needs a THIRD column', 9.5, dm802c.tealInk, 'middle'))
  // circuit panel
  parts.push(dm802Rect(26, 84, 708, 240, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
  parts.push(dm802FABox(110, 104))
  parts.push(dm802FABox(110, 212))
  parts.push(dm802Txt(205, 96, 'POSITION 0 — THE LOW BIT', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(205, 204, 'POSITION 1 — THE HIGH BIT', 9, dm802c.tealInk, 'middle', '700'))
  // inputs
  parts.push(dm802Wire([[58, 126], [110, 126]])); parts.push(dm802Txt(104, 130, 'a0 = 1', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 148], [110, 148]])); parts.push(dm802Txt(104, 152, 'b0 = 1', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 170], [110, 170]])); parts.push(dm802Txt(104, 174, 'c0 = 0', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 234], [110, 234]])); parts.push(dm802Txt(104, 238, 'a1 = 1', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 256], [110, 256]])); parts.push(dm802Txt(104, 260, 'b1 = 0', 9.5, dm802c.ink, 'end', '700'))
  // outputs
  parts.push(dm802Wire([[300, 126], [344, 126]])); parts.push(dm802Txt(350, 130, 's0 = 0', 9.5, dm802c.ink, 'start', '700'))
  parts.push(dm802Wire([[300, 234], [344, 234]])); parts.push(dm802Txt(350, 238, 's1 = 0', 9.5, dm802c.ink, 'start', '700'))
  parts.push(dm802Wire([[300, 278], [344, 278]])); parts.push(dm802Txt(350, 282, 'c2 = 1', 9.5, dm802c.orange, 'start', '700'))
  parts.push(dm802Txt(408, 282, 'the new column', 9, dm802c.tealInk, 'start', '600'))
  // the rippling carry c1
  parts.push(dm802Wire([[300, 170], [348, 170], [348, 312], [96, 312], [96, 278], [110, 278]], dm802c.orange, 2.6))
  parts.push(dm802Halo(222, 303, 'c1 = 1 — THE CARRY RIPPLES INTO POSITION 1', 8.0, dm802c.orange, 'middle', '700'))
  // the answer register
  parts.push(dm802Txt(522, 112, 'THE ANSWER REGISTER', 10, dm802c.tealInk, 'middle', '700'))
  const cells: Array<[string, string]> = [['c2', '1'], ['s1', '0'], ['s0', '0']]
  cells.forEach(([lab, val], i) => {
    const x = 470 + i * 36
    parts.push(dm802Rect(x, 130, 32, 32, 6, dm802c.white, 1, i === 0 ? dm802c.orange : dm802c.green, 2.2))
    parts.push(dm802Txt(x + 16, 152, val, 13, dm802c.ink, 'middle', '700'))
    parts.push(dm802Txt(x + 16, 176, lab, 9, dm802c.tealInk, 'middle', '600'))
  })
  parts.push(dm802Badge(522, 200, '100 — FOUR IN BINARY', dm802c.panel, dm802c.green, dm802c.green, 9))
  parts.push(dm802Txt(522, 222, 'three plus one is four', 9.5, dm802c.tealInk, 'middle'))
  parts.push(dm802Txt(522, 244, 'two full adders — 10 gates', 9.5, dm802c.mid, 'middle', '600'))
  parts.push(dm802Txt(522, 266, 'the carry crossed both positions', 9.5, dm802c.mid, 'middle', '600'))
  // the walk panels
  const walk: Array<[string, string, string, string, string]> = [
    ['COLUMN 0', 'a0 + b0 + c0 = 1+1+0 = 2', 'sum = 2 mod 2 = 0', 'carry = 2 div 2 = 1', 'THE CARRY RIPPLES ON'],
    ['COLUMN 1', 'a1 + b1 + c1 = 1+0+1 = 2', 'sum = 2 mod 2 = 0', 'carry = 2 div 2 = 1', 'THE CARRY RIPPLES OUT'],
    ['THE NEW COLUMN', 'c2 alone = 1', 'the third bit = 1', 'nothing left to carry', 'THE ANSWER SETTLES AT 100'],
  ]
  walk.forEach(([t, l1, l2, l3, verdict], i) => {
    const x = 26 + i * 242
    parts.push(dm802Rect(x, 340, 226, 122, 10, dm802c.white, 0.9, dm802c.sep, 1.6))
    parts.push(dm802Txt(x + 113, 360, t, 10, dm802c.tealInk, 'middle', '700'))
    parts.push(dm802Txt(x + 113, 384, l1, 9.5, dm802c.ink, 'middle', '700'))
    parts.push(dm802Txt(x + 113, 404, l2, 9.5, dm802c.ink, 'middle', '600'))
    parts.push(dm802Txt(x + 113, 424, l3, 9.5, dm802c.ink, 'middle', '600'))
    parts.push(dm802Badge(x + 113, 448, verdict, dm802c.panel, dm802c.amber, dm802c.amber, 8))
  })
  // the honest-cost strip
  parts.push(dm802Rect(26, 474, 708, 44, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 492, 'the honest cost: the answer\u2019s last bit could not settle until the carry crossed BOTH positions — the ripple delay is the longest carry chain: 2 hops on two bits, n on n bits', 9, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 510, 'the complexity is named without the timing theory — the clocks, the gates\u2019 physical delays and the fix (carry-lookahead) are Digital Logic Design\u2019s ground', 9, dm802c.tealInk, 'middle'))
  return dm802Svg(760, 524, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the NAND-completeness trio: NOT from one NAND,    */
/* AND from two, OR from three — De Morgan in silicon                  */
/* ------------------------------------------------------------------ */
const dm802F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE NAND TRIO — NOT FROM ONE GATE, AND FROM TWO, OR FROM THREE', 12, dm802c.ink, 'middle', '700'))
  // row (a): NOT from x NAND x
  parts.push(dm802Rect(26, 34, 708, 138, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
  parts.push(dm802Txt(200, 54, '(a) NOT x FROM ONE NAND — x TIED TO BOTH INPUTS', 10, dm802c.tealInk, 'middle', '700'))
  const na = dm802Pins('NAND', 120, 102)
  parts.push(dm802Dot(92, 102, dm802c.ink, 3.2))
  parts.push(dm802Wire([[54, 102], [92, 102]]))
  parts.push(dm802Wire([[92, 102], [92, na.a[1]], na.a]))
  parts.push(dm802Wire([[92, 102], [92, na.b[1]], na.b]))
  parts.push(dm802Gate('NAND', 120, 102, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(146, 78, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(48, 106, 'x', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([na.out, [240, 102]]))
  parts.push(dm802Halo(206, 92, 'NOT x', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Table(500, 54, ['x', 'x NAND x', 'NOT x'], [['0', '1', '1'], ['1', '0', '0']], 44, 16, 9.5))
  parts.push(dm802Badge(610, 148, 'ONE GATE — THE IDEMPOTENT LAW', dm802c.panel, dm802c.green, dm802c.green, 8.5))
  parts.push(dm802Txt(610, 128, 'x NAND x = NOT x', 10, dm802c.ink, 'middle', '700'))
  // row (b): AND from the double NAND
  parts.push(dm802Rect(26, 182, 708, 138, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
  parts.push(dm802Txt(200, 202, '(b) x AND y FROM TWO NANDS — THE DOUBLE NAND', 10, dm802c.tealInk, 'middle', '700'))
  const nb1 = dm802Pins('NAND', 120, 246), nb2 = dm802Pins('NAND', 235, 246)
  parts.push(dm802Wire([[54, nb1.a[1]], nb1.a]))
  parts.push(dm802Wire([[54, nb1.b[1]], nb1.b]))
  parts.push(dm802Txt(48, nb1.a[1] + 4, 'x', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(48, nb1.b[1] + 4, 'y', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([nb1.out, [206, 246]]))
  parts.push(dm802Dot(206, 246, dm802c.ink, 3.2))
  parts.push(dm802Wire([[206, 246], [206, nb2.a[1]], nb2.a]))
  parts.push(dm802Wire([[206, 246], [206, nb2.b[1]], nb2.b]))
  parts.push(dm802Gate('NAND', 120, 246, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('NAND', 235, 246, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(146, 222, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(261, 222, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Halo(188, 236, 't', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Wire([nb2.out, [340, 246]]))
  parts.push(dm802Halo(300, 236, 'x AND y', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Table(500, 202, ['x', 'y', 't', 'x AND y'],
    [['0', '0', '1', '0'], ['0', '1', '1', '0'], ['1', '0', '1', '0'], ['1', '1', '0', '1']], 40, 15, 9.5))
  parts.push(dm802Txt(610, 296, '(x NAND y) NAND (x NAND y) = x AND y', 9, dm802c.ink, 'middle', '700'))
  parts.push(dm802Badge(610, 312, 'TWO GATES — DOUBLE NEGATION', dm802c.panel, dm802c.green, dm802c.green, 8.5))
  // row (c): OR from the two self-NANDs
  parts.push(dm802Rect(26, 330, 708, 138, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
  parts.push(dm802Txt(200, 350, '(c) x OR y FROM THREE NANDS — DE MORGAN IN SILICON', 10, dm802c.tealInk, 'middle', '700'))
  const nca = dm802Pins('NAND', 120, 390), ncb = dm802Pins('NAND', 120, 432), ncc = dm802Pins('NAND', 240, 411)
  parts.push(dm802Dot(92, 390, dm802c.ink, 3.2))
  parts.push(dm802Wire([[54, 390], [92, 390]]))
  parts.push(dm802Wire([[92, 390], [92, nca.a[1]], nca.a]))
  parts.push(dm802Wire([[92, 390], [92, nca.b[1]], nca.b]))
  parts.push(dm802Dot(92, 432, dm802c.ink, 3.2))
  parts.push(dm802Wire([[54, 432], [92, 432]]))
  parts.push(dm802Wire([[92, 432], [92, ncb.a[1]], ncb.a]))
  parts.push(dm802Wire([[92, 432], [92, ncb.b[1]], ncb.b]))
  parts.push(dm802Gate('NAND', 120, 390, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('NAND', 120, 432, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('NAND', 240, 411, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(146, 366, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(146, 446, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(266, 387, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(48, 394, 'x', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(48, 436, 'y', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([nca.out, [200, 390], [200, ncc.a[1]], ncc.a]))
  parts.push(dm802Wire([ncb.out, [216, 432], [216, ncc.b[1]], ncc.b]))
  parts.push(dm802Halo(188, 380, 'NOT x', 8.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Halo(204, 444, 'NOT y', 8.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Wire([ncc.out, [340, 411]]))
  parts.push(dm802Halo(302, 401, 'x OR y', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Table(500, 348, ['x', 'y', 'NOT x', 'NOT y', 'x OR y'],
    [['0', '0', '1', '1', '0'], ['0', '1', '1', '0', '1'], ['1', '0', '0', '1', '1'], ['1', '1', '0', '0', '1']], 38, 15, 9.5))
  parts.push(dm802Txt(610, 444, '(x NAND x) NAND (y NAND y) = x OR y', 9, dm802c.ink, 'middle', '700'))
  parts.push(dm802Badge(610, 460, 'THREE GATES — DE MORGAN', dm802c.panel, dm802c.green, dm802c.green, 8.5))
  // strip
  parts.push(dm802Rect(26, 476, 708, 46, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 494, 'De Morgan in silicon: the OR construction IS NOT(NOT x AND NOT y) = x OR y — the 8.1 law wearing gates; all three constructions engine-verified on the full input table', 8.79, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 512, 'the NOR mirror: x NOR x = NOT x, with the dual constructions building OR and AND — NOR is the other universal gate', 9, dm802c.tealInk, 'middle'))
  return dm802Svg(760, 528, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the 2-to-1 multiplexer: the selector equation      */
/* out = (s AND x) OR (NOT s AND y) drawn as a four-gate circuit       */
/* ------------------------------------------------------------------ */
const dm802F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE 2-TO-1 MULTIPLEXER — THE DATA SWITCH, 1 NOT + 2 AND + 1 OR', 12, dm802c.ink, 'middle', '700'))
  // left panel — the circuit
  parts.push(dm802Rect(26, 36, 444, 330, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
  parts.push(dm802Txt(248, 56, 'THE CIRCUIT — THE SELECTOR ROUTES THE DATA', 10, dm802c.tealInk, 'middle', '700'))
  const n1 = dm802Pins('NOT', 110, 205), a1 = dm802Pins('AND', 255, 140), a2 = dm802Pins('AND', 255, 270), o1 = dm802Pins('OR', 385, 205)
  parts.push(dm802Dot(95, 205, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 205], [95, 205], n1.a]))
  parts.push(dm802Wire([[95, 205], [95, 132], a1.a]))
  parts.push(dm802Wire([n1.out, [170, 205], [170, 262], a2.a]))
  parts.push(dm802Wire([[58, 120], [230, 120], [230, 148], a1.b]))
  parts.push(dm802Wire([[58, 300], [230, 300], [230, 278], a2.b]))
  parts.push(dm802Gate('NOT', 110, 205, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('AND', 255, 140, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('AND', 255, 270, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('OR', 385, 205, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(127, 189, 'NOT', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(278, 116, 'AND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(278, 246, 'AND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(409, 181, 'OR', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(50, 124, 'x', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(50, 304, 'y', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(50, 209, 's', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Halo(158, 195, 'NOT s', 9, dm802c.orange, 'middle', '700'))
  parts.push(dm802Wire([a1.out, [330, 140], [330, 197], o1.a]))
  parts.push(dm802Wire([a2.out, [360, 270], [360, 213], o1.b]))
  parts.push(dm802Wire([o1.out, [452, 205]]))
  parts.push(dm802Halo(436, 195, 'out', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Txt(248, 346, 'one crossing, no dot — not connected', 8.5, dm802c.tealInk, 'middle', '600'))
  // right panel — the equation and table
  parts.push(dm802Rect(486, 36, 248, 330, 10, dm802c.white, 0.9, dm802c.sep, 1.6))
  parts.push(dm802Txt(610, 56, 'THE SELECTOR EQUATION', 10.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(610, 80, 'out = (s AND x)', 10.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(610, 96, 'OR (NOT s AND y)', 10.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(610, 122, 's = 1 → out = x — x is passed', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Txt(610, 138, 's = 0 → out = y — y is passed', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Table(542, 158, ['s', 'x', 'y', 'out'],
    [['0', '0', '0', '0'], ['0', '0', '1', '1'], ['0', '1', '0', '0'], ['0', '1', '1', '1'],
     ['1', '0', '0', '0'], ['1', '0', '1', '0'], ['1', '1', '0', '1'], ['1', '1', '1', '1']], 34, 12.5, 9))
  parts.push(dm802Badge(610, 306, 'THE DATA SWITCH — 4 GATES', dm802c.panel, dm802c.green, dm802c.green, 9))
  parts.push(dm802Txt(610, 332, '1 NOT + 2 AND + 1 OR, engine-verified on all 8 triples', 8.5, dm802c.mid, 'middle', '600'))
  // strip
  parts.push(dm802Rect(26, 376, 708, 46, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 394, 'the decoder does the inverse job — n inputs, 2 to the n one-hot outputs, exactly one of them 1; and a 4-to-1 mux trees THREE of these switches: 3 × 4 = 12 gates on two selector bits', 8.17, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 411.8, 'the data path’s grammar: the mux routes one of many sources to one destination; the decoder turns', 9, dm802c.tealInk, 'middle'),
  dm802Txt(380, 423.6, 'an address into a one-hot select — together they are the steering layer of every datapath', 9, dm802c.tealInk, 'middle'))
  return dm802Svg(760, 434, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the gate-count census: every circuit of the        */
/* lesson counted, from the inverter to the n-bit ripple               */
/* ------------------------------------------------------------------ */
const dm802F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE GATE-COUNT CENSUS — EVERY CIRCUIT IN THE LESSON, COUNTED', 12, dm802c.ink, 'middle', '700'))
  const rows: Array<[string, string, number]> = [
    ['NOT — the inverter', '1 gate: the complement alone', 1],
    ['the half adder', '1 XOR + 1 AND', 2],
    ['XOR from NAND', 'four NAND gates', 4],
    ['the 2-to-1 multiplexer', '1 NOT + 2 AND + 1 OR', 4],
    ['the full adder', '2 XOR + 2 AND + 1 OR', 5],
    ['the half adder from NAND', '4 (XOR) + 2 (AND) NAND gates', 6],
    ['the 2-bit ripple', 'two full adders: 2 × 5', 10],
  ]
  rows.forEach(([name, census, count], i) => {
    const y = 52 + i * 42
    parts.push(dm802Txt(30, y + 14, name, 10.5, dm802c.ink, 'start', '700'))
    parts.push(dm802Txt(30, y + 30, census, 9, dm802c.mid, 'start', '600'))
    const bw = count * 38
    parts.push(dm802Rect(300, y + 4, bw, 22, 4, count <= 5 ? dm802c.green : dm802c.teal, 0.85, count <= 5 ? dm802c.green : dm802c.teal, 1.6))
    parts.push(dm802Txt(300 + bw + 10, y + 20, String(count), 11, dm802c.ink, 'start', '700'))
  })
  const y8 = 52 + 7 * 42
  parts.push(dm802Txt(30, y8 + 14, 'the n-bit ripple', 10.5, dm802c.ink, 'start', '700'))
  parts.push(dm802Txt(30, y8 + 30, 'n full adders: 5 per position', 9, dm802c.mid, 'start', '600'))
  parts.push(dm802Line(300, y8 + 15, 300 + 300, y8 + 15, dm802c.amber, 20, '10 6'))
  parts.push(dm802Txt(300 + 310, y8 + 20, '5n', 11, dm802c.amber, 'start', '700'))
  parts.push(dm802Txt(300, y8 + 34, 'the extrapolation — one full adder per bit position', 8.5, dm802c.tealInk, 'start', '600'))
  // strip
  parts.push(dm802Rect(26, 408, 708, 46, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 426, 'count gates the way the engine counts: every circuit in this lesson decomposes into the six-gate census — and the gate count is the circuit\u2019s price tag', 9.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 444, 'lesson 8.3 asks the reverse question — the Karnaugh map\u2019s whole business: same function, fewer gates — the minimization this census prices', 9.5, dm802c.tealInk, 'middle'))
  return dm802Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the abstraction ladder: transistors to gates to    */
/* cells to datapaths to processors — each rung hides the one below    */
/* ------------------------------------------------------------------ */
const dm802F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE ABSTRACTION LADDER — TRANSISTORS TO PROCESSORS, RUNG BY RUNG', 12, dm802c.ink, 'middle', '700'))
  parts.push(dm802Badge(380, 48, 'GATES → ADDERS → DATAPATHS → PROCESSORS — EACH RUNG HIDES THE ONE BELOW', dm802c.panel2, dm802c.amber, dm802c.amber, 9))
  const rungs: Array<[string, string, string, string]> = [
    ['TRANSISTORS', 'the physical law', 'voltage bands as 0 and 1', 'Bell Labs, 1947'],
    ['GATES', 'the six-gate census', 'AND OR NOT XOR NAND NOR', 'this lesson'],
    ['CELLS', 'full adder 5 · mux 4', 'adders, muxes, decoders', 'this lesson'],
    ['DATAPATHS', 'the ALU', 'the adder is its atom', 'Computer Organization'],
    ['PROCESSORS', 'the whole machine', 'the ISA and above', 'Computer Organization'],
  ]
  rungs.forEach(([t, s1, s2, owner], i) => {
    const x = 30 + i * 146, y = 372 - i * 72
    parts.push(dm802Rect(x, y, 126, 70, 8, dm802c.white, 1, i >= 3 ? dm802c.teal : dm802c.green, 2.2))
    parts.push(dm802Txt(x + 63, y + 18, t, 10, dm802c.ink, 'middle', '700'))
    parts.push(dm802Txt(x + 63, y + 34, s1, 8.5, dm802c.tealInk, 'middle', '600'))
    parts.push(dm802Txt(x + 63, y + 48, s2, 8, dm802c.tealInk, 'middle', '600'))
    parts.push(dm802Txt(x + 63, y + 62, owner, 8, dm802c.mid, 'middle', '700'))
    if (i < 4) {
      parts.push(dm802Arrow(x + 126, y + 35, x + 146, y - 37, dm802c.orange, 2.4))
    }
  })
  parts.push(dm802Rect(26, 452, 708, 44, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 470, 'this lesson owns rung two outright and the census of rung three; Computer Organization owns the upper ladder — the datapath, the ALU\u2019s full arithmetic and the ISA — named, never re-taught', 8.0, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 488, 'the ladder\u2019s whole point: once a rung is certified, the one below stops mattering — the adder user never counts its five gates, the programmer never counts transistors', 9, dm802c.tealInk, 'middle'))
  return dm802Svg(760, 502, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the full adder on x = 1, y = 1, cin = 1,      */
/* every gate traced, the register 11                                  */
/* ------------------------------------------------------------------ */
const dm802S1 = (): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE FULL ADDER ON x = 1, y = 1, cin = 1 — EVERY GATE TRACED', 11.5, dm802c.ink, 'middle', '700'))
  // input pins
  parts.push(dm802Pin(36, 140, 'x = 1'))
  parts.push(dm802Pin(36, 190, 'y = 1'))
  parts.push(dm802Pin(36, 240, 'cin = 1', 56))
  parts.push(dm802Wire([[88, 140], [150, 140]]))
  parts.push(dm802Wire([[88, 190], [150, 190]]))
  // first half adder
  parts.push(dm802Rect(150, 110, 130, 90, 8, dm802c.white, 1, dm802c.green, 2.2))
  parts.push(dm802Txt(215, 138, 'HALF ADDER 1', 9.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(215, 156, 's1 = x XOR y', 9, dm802c.tealInk, 'middle', '600'))
  parts.push(dm802Txt(215, 172, 'c1 = x AND y', 9, dm802c.tealInk, 'middle', '600'))
  parts.push(dm802Wire([[280, 140], [330, 140]]))
  parts.push(dm802Halo(305, 132, 's1 = 0', 9.5, dm802c.orange, 'middle', '700'))
  // c1 routes around to the OR
  parts.push(dm802Wire([[280, 190], [480, 190], [480, 173], [517, 173]], dm802c.orange, 2.4))
  parts.push(dm802Halo(370, 182, 'c1 = 1', 9.5, dm802c.orange, 'middle', '700'))
  // cin routes under the first half adder into the second
  parts.push(dm802Wire([[92, 240], [300, 240], [300, 190], [330, 190]], dm802c.teal, 2.4))
  // second half adder
  parts.push(dm802Rect(330, 110, 130, 90, 8, dm802c.white, 1, dm802c.green, 2.2))
  parts.push(dm802Txt(395, 138, 'HALF ADDER 2', 9.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(395, 156, 'sum = s1 XOR cin', 9, dm802c.tealInk, 'middle', '600'))
  parts.push(dm802Txt(395, 172, 'c2 = s1 AND cin', 9, dm802c.tealInk, 'middle', '600'))
  parts.push(dm802Wire([[460, 140], [610, 140]]))
  parts.push(dm802Halo(520, 132, 'sum = 1', 9.5, dm802c.orange, 'middle', '700'))
  // c2 into the OR
  parts.push(dm802Wire([[460, 190], [490, 190], [490, 157], [517, 157]], dm802c.orange, 2.4))
  parts.push(dm802Halo(478, 150, 'c2 = 0', 9, dm802c.orange, 'middle', '700'))
  // the OR gate
  const o = dm802Pins('OR', 510, 165)
  parts.push(dm802Gate('OR', 510, 165, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(534, 141, 'OR', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Wire([o.out, [600, 165]]))
  parts.push(dm802Halo(578, 157, 'cout = 1', 9.5, dm802c.orange, 'middle', '700'))
  // verdict
  parts.push(dm802Badge(620, 90, 'sum 1, cout 1 — THE REGISTER 11', dm802c.panel, dm802c.amber, dm802c.amber, 8.5))
  parts.push(dm802Rect(26, 262, 708, 34, 8, dm802c.panel2, 0.9, dm802c.amber, 1.6))
  parts.push(dm802Txt(380, 284, 'the audit: (1+1+1) mod 2 = 1 and (1+1+1) div 2 = 1 — 1+1+1 = 11 in binary, three carried as one', 9.5, dm802c.ink, 'middle', '700'))
  return dm802Svg(760, 304,
    'Solution figure: the full adder on x = 1, y = 1, cin = 1 — every gate traced, the register 11',
    'A signal-flow drawing: the first half adder takes x = 1 and y = 1, emitting s1 = 0 and c1 = 1; the second takes s1 = 0 and cin = 1, emitting sum = 1 and c2 = 0; the OR gate combines c1 = 1 and c2 = 0 into carry-out = 1. The audit line reads: one plus one plus one, mod two, is one; divided by two, is one — the register 11.',
    parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — XOR built from four NAND gates, traced on     */
/* x = 0, y = 1                                                         */
/* ------------------------------------------------------------------ */
const dm802S2 = (): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'XOR FROM FOUR NAND GATES — TRACED ON x = 0, y = 1', 11.5, dm802c.ink, 'middle', '700'))
  const n1 = dm802Pins('NAND', 110, 140), n2 = dm802Pins('NAND', 250, 105), n3 = dm802Pins('NAND', 250, 175), n4 = dm802Pins('NAND', 400, 140)
  // x feeds NAND1 and NAND2; y feeds NAND1 and NAND3
  parts.push(dm802Dot(80, 132, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 132], [80, 132], n1.a]))
  parts.push(dm802Wire([[80, 132], [80, 97], n2.a]))
  parts.push(dm802Dot(80, 148, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 148], [80, 148], n1.b]))
  parts.push(dm802Wire([[80, 148], [80, 183], n3.b]))
  parts.push(dm802Txt(52, 136, 'x = 0', 10, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(52, 152, 'y = 1', 10, dm802c.ink, 'end', '700'))
  // t splits to NAND2.b and NAND3.a
  parts.push(dm802Dot(210, 140, dm802c.ink, 3.2))
  parts.push(dm802Wire([n1.out, [210, 140]]))
  parts.push(dm802Wire([[210, 140], [210, 113], n2.b]))
  parts.push(dm802Wire([[210, 140], [210, 167], n3.a]))
  // u and v into NAND4
  parts.push(dm802Wire([n2.out, [360, 105], [360, 132], n4.a]))
  parts.push(dm802Wire([n3.out, [360, 175], [360, 148], n4.b]))
  // gates and labels
  parts.push(dm802Gate('NAND', 110, 140, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('NAND', 250, 105, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('NAND', 250, 175, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('NAND', 400, 140, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(136, 116, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(276, 81, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(276, 199, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(426, 116, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Halo(186, 132, 't = 1', 9, dm802c.orange, 'middle', '700'))
  parts.push(dm802Halo(325, 97, 'u = x NAND t = 1', 8.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Halo(325, 187, 'v = y NAND t = 0', 8.5, dm802c.orange, 'middle', '700'))
  // output
  parts.push(dm802Wire([n4.out, [500, 140]]))
  parts.push(dm802Halo(474, 130, 'out = u NAND v = 1', 9, dm802c.orange, 'middle', '700'))
  // verification table
  parts.push(dm802Table(40, 206, ['x', 'y', 't', 'u', 'v', 'out'],
    [['0', '0', '1', '1', '1', '0'], ['0', '1', '1', '1', '0', '1'], ['1', '0', '1', '0', '1', '1'], ['1', '1', '0', '1', '1', '0']], 34, 16, 9.5))
  parts.push(dm802Badge(520, 240, 'FOUR NAND GATES — NO XOR GATE IN SIGHT', dm802c.panel, dm802c.green, dm802c.green, 9))
  parts.push(dm802Txt(520, 264, 'the census 0, 1, 1, 0 reproduced — the inequality detector from the universal gate alone', 9, dm802c.tealInk, 'middle', '600'))
  return dm802Svg(760, 284,
    'Solution figure: XOR built from four NAND gates, traced on x = 0, y = 1',
    'NAND one computes t = x NAND y; NAND two computes u = x NAND t; NAND three computes v = y NAND t; NAND four computes out = u NAND v. The trace on x = 0, y = 1 reads t = 1, u = 1, v = 0, out = 1. The four-row table verifies all inputs: 00 gives 0, 01 gives 1, 10 gives 1, 11 gives 0 — the inequality detector without a single XOR gate.',
    parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the two-bit ripple on 01 + 1 = 10, the        */
/* carry rippling once                                                 */
/* ------------------------------------------------------------------ */
const dm802S3 = (): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE TWO-BIT RIPPLE ON 01 + 1 — THE CARRY RIPPLES ONCE', 11.5, dm802c.ink, 'middle', '700'))
  // the two full-adder boxes
  parts.push(dm802FABox(110, 34))
  parts.push(dm802FABox(110, 142))
  parts.push(dm802Txt(205, 26, 'POSITION 0', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(205, 134, 'POSITION 1', 9, dm802c.tealInk, 'middle', '700'))
  // inputs
  parts.push(dm802Wire([[58, 56], [110, 56]])); parts.push(dm802Txt(104, 60, 'a0 = 1', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 78], [110, 78]])); parts.push(dm802Txt(104, 82, 'b0 = 1', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 100], [110, 100]])); parts.push(dm802Txt(104, 104, 'c0 = 0', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 164], [110, 164]])); parts.push(dm802Txt(104, 168, 'a1 = 0', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 186], [110, 186]])); parts.push(dm802Txt(104, 190, 'b1 = 0', 9.5, dm802c.ink, 'end', '700'))
  // outputs
  parts.push(dm802Wire([[300, 56], [344, 56]])); parts.push(dm802Txt(350, 60, 's0 = 0', 9.5, dm802c.ink, 'start', '700'))
  parts.push(dm802Wire([[300, 164], [344, 164]])); parts.push(dm802Txt(350, 168, 's1 = 1', 9.5, dm802c.ink, 'start', '700'))
  parts.push(dm802Wire([[300, 208], [344, 208]])); parts.push(dm802Txt(350, 212, 'c2 = 0', 9.5, dm802c.ink, 'start', '700'))
  // the rippling carry
  parts.push(dm802Wire([[300, 100], [348, 100], [348, 244], [96, 244], [96, 208], [110, 208]], dm802c.orange, 2.6))
  parts.push(dm802Halo(222, 236, 'c1 = 1 — THE CARRY RIPPLES INTO POSITION 1', 8.0, dm802c.orange, 'middle', '700'))
  // the answer register
  parts.push(dm802Txt(522, 42, 'THE ANSWER REGISTER', 10, dm802c.tealInk, 'middle', '700'))
  const cells: Array<[string, string]> = [['c2', '0'], ['s1', '1'], ['s0', '0']]
  cells.forEach(([lab, val], i) => {
    const x = 470 + i * 36
    parts.push(dm802Rect(x, 60, 32, 32, 6, dm802c.white, 1, i === 1 ? dm802c.orange : dm802c.green, 2.2))
    parts.push(dm802Txt(x + 16, 82, val, 13, dm802c.ink, 'middle', '700'))
    parts.push(dm802Txt(x + 16, 106, lab, 9, dm802c.tealInk, 'middle', '600'))
  })
  parts.push(dm802Badge(522, 134, '010 — READ AS 10 — TWO', dm802c.panel, dm802c.green, dm802c.green, 9))
  // the walk lines
  parts.push(dm802Txt(522, 170, 'column 0: 1+1+0 = 2 → s0 = 0, c1 = 1', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Txt(522, 190, 'column 1: 0+0+1 = 1 → s1 = 1, c2 = 0', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Badge(522, 220, '01 + 1 = 10 — ONE PLUS ONE IS TWO', dm802c.panel2, dm802c.amber, dm802c.amber, 9))
  return dm802Svg(760, 262,
    'Solution figure: the two-bit ripple on 01 + 1 = 10, the carry rippling once',
    'Two full-adder boxes: the low position takes a0 = 1, b0 = 1 and carry-in 0, producing sum 0 and carry 1; the orange carry wire ripples into the high position, which takes a1 = 0, b1 = 0 and the incoming carry 1, producing sum 1 and carry 0. The answer register reads c2 = 0, s1 = 1, s0 = 0 — binary 10, two: one plus one is two.',
    parts)
}

/**
 * part-dm802.ts — DM RUN 8 seat B, lesson 8.2 'Gates and Combinational
 * Circuits'. Engine pins (scripts/pins_dm8.py, dm802 section) honoured
 * throughout; staged saves per spec-dm802.md.
 */
export const lessonDm802: Lesson = {
  id: 'dm-gates-and-combinational-circuits',
  number: '8.2',
  title: 'Gates and Combinational Circuits',
  concepts: [
    'the gate census — AND, OR, NOT, XOR, NAND, NOR',
    'the half and full adders',
    'the ripple carry',
    'NAND completeness (the universal gate)',
    'the multiplexer',
    'combinational versus sequential (the honest door)',
  ],
  objectives: [
    'Draw the six-gate census — AND, OR, NOT, XOR, NAND, NOR — reading each gate\u2019s full input table as the engine verified it, and define the combinational circuit as outputs from inputs alone, naming the sequential boundary honestly.',
    'Build the half adder from the algebra — sum = x XOR y, carry = x AND y — auditing its two-gate census and four-row register, then lift to the full adder: five gates, the eight-row audit, 1+1+1 = 11.',
    'Chain full adders into the ripple-carry register, walking 11 + 1 = 100 bit by bit as the carry ripples through, and price the honest cost — the longest carry chain on n bits — naming Digital Logic Design as the timing owner.',
    'Prove NAND completeness — NOT from x NAND x, AND from the double NAND, OR from the two self-NANDs — as De Morgan in silicon, verified on every input pair, and explain the transistor economics of the universal gate.',
    'Wire the 2-to-1 multiplexer from its selector equation out = (s AND x) OR (NOT s AND y), count the gate census of every circuit in the lesson, and climb the abstraction ladder from gates to processors, naming Computer Organization.',
    'Read the GATE CS register\u2019s three costumes — gate-table identification, adder outputs on given inputs, and the NAND-construction item — pricing every distractor with the pinned censuses, and place lesson 8.3\u2019s minimization as the next door.',
  ],
  prerequisites: ['dm-boolean-expressions-and-their-algebra', 'dm-algorithms-as-objects'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The eighth chapter walks the algebra of 0 and 1 out of the textbook and into the machine. Lesson 8.1 built the pure structure: the Boolean expressions, the identity and domination and De Morgan laws, the duality principle, the disjunctive normal form that turns any truth table into a formula. This lesson draws the same algebra as hardware, and the move is one sentence long: a gate is a physical device that computes a Boolean function — voltage bands stand in for truth values, and the six standard symbols compute the operations the algebra already owns. What the last lesson proved on paper, this lesson wires in silicon: AND and OR are the Boolean product and sum, NOT is the complement, and the whole census of 8.1\u2019s laws arrives as a circuit diagram you can price gate by gate. The chapter also carries the book\u2019s positioning contract, and it binds hardest here. Mathematical Logic owns the propositional proof theory this algebra serves — named, never re-taught. Digital Logic Design owns the hardware depth — the timing diagrams, the flip-flops, the clocked world — and this lesson stops honestly at its door, naming it. Computer Organization owns the machine built on top of these gates; the ladder up to it is climbed once here, rung by rung, and then handed over by name.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine before a word of this prose existed. First, the gate census: the six gates — AND, OR, NOT, XOR, NAND, NOR — each read on the full input table, engine-verified row by row, with the combinational boundary named honestly: this chapter owns circuits whose outputs are functions of their inputs alone. Second, the adders: the half adder as the XOR/AND pair — exactly 2 gates, one XOR, one AND, with its four-row register 0+0 = 00, 0+1 and 1+0 = sum 1 carry 0, 1+1 = sum 0 carry 1 — then the full adder as two half adders plus an OR: 2 XOR, 2 AND, 1 OR, five gates, audited on eight rows by the arithmetic formula full(x, y, cin) = ((x+y+cin) mod 2, (x+y+cin) div 2), with 1+1+1 = 11 in binary as the crown row. Third, the ripple: the two-bit register 11 + 1 = 100 — three plus one is four — the carry rippling bit by bit, and the honest cost of the chain. Fourth, NAND completeness: NOT from x NAND x, AND from the double NAND, OR from the two self-NANDs — De Morgan in silicon, every construction engine-verified. Fifth, the multiplexer out = (s AND x) OR (NOT s AND y), the gate-count census, and the abstraction ladder from gates to processors. Sixth, the exam shape: how the GATE CS register prices all of it, and where lesson 8.3 carries the story.',
    },
    /* -------------------------------------------------------------- */
    /* 1. FROM ALGEBRA TO SILICON                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Algebra to Silicon' },
    {
      kind: 'para',
      text: 'Begin where 8.1 left off, because the position is the whole lesson. The Boolean algebra of the last lesson is a two-valued world: every variable is 0 or 1, every expression evaluates to 0 or 1, and the bits are read as false and true — never as numbers, the pin 8.1 set and this lesson will need exactly once, when arithmetic re-enters in the adders. A physical wire can hold exactly the same two values: a LOW voltage band stands for 0 and a HIGH band stands for 1, and the bands are wide and well separated so that a sloppy nine-tenths of a volt is still an honest 0 while a clean 3.3 is an honest 1. A gate is then nothing more — and nothing less — than a small physical device that computes a Boolean function of its input voltages: two or three wires in, one wire out, a fixed law between them. The algebra 8.1 did in symbols, the gate does in voltage; the truth table IS the specification the silicon is built to satisfy. That is the whole bridge between this lesson and the last one, and it is why every law 8.1 proved — De Morgan, the distributive pair, the duality principle — is about to become a statement about circuits.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Logic gate (the physical law)',
      text: 'A LOGIC GATE is a physical device that computes a Boolean function of one or two input bits and emits one output bit: wires in, one wire out, the mapping fixed and total. Thus every gate IS its truth table — the full input table is the device\u2019s complete specification, and two gates with the same table compute the same function whatever their internal construction. The census runs six gates deep — AND, OR, NOT, XOR, NAND, NOR — each drawn with one standard symbol and each verified by the chapter\u2019s engine on the full input table before a word of this prose existed. A CIRCUIT is a wiring of gates: outputs of some gates feeding inputs of others, values flowing one way, left to right, with no output ever feeding back into itself — the boundary this section draws honestly in its last block.',
    },
    {
      kind: 'para',
      text: 'Figure F1 draws the census whole — six symbols, six tables, six roles — and the reading habit matters more than the reading order: a gate is its table. The AND gate multiplies: 0,0 → 0; 0,1 → 0; 1,0 → 0; 1,1 → 1 — the multiplication table of the bits, the Boolean product of 8.1. The OR gate sums without carrying: 0,0 → 0; 0,1 → 1; 1,0 → 1; 1,1 → 1 — the Boolean sum. The NOT gate inverts: 0 → 1 and 1 → 0 — one input, one output, the complement. The XOR gate is the family\u2019s detector: 0,0 → 0; 0,1 → 1; 1,0 → 1; 1,1 → 0 — it answers exactly one question, are the inputs different?, which is why this book calls it the INEQUALITY DETECTOR and why the adders below hire it for precisely that skill. The XOR column is also, row by row, the parity of the input pair — a fact the full adder will cash in.',
    },
    {
      kind: 'figure',
      caption: 'The six-gate census, engine-verified: AND, OR, NOT, XOR, NAND and NOR drawn as the standard symbols with the full input table under each — AND 0, 0, 0, 1; OR 0, 1, 1, 1; NOT 1, 0; XOR 0, 1, 1, 0 (the inequality detector); NAND 1, 1, 1, 0 (the universal gate); NOR 1, 0, 0, 0 (the other universal gate). A gate is its table — the physical law mapping input voltage bands to an output voltage band, one row at a time.',
      svg: dm802F1(
        'The six-gate census: AND, OR, NOT, XOR, NAND and NOR drawn as circuit symbols with their full input tables',
        'Six panels, one per gate. Each panel shows the standard symbol — inputs x and y on the left, output on the right — above the gate\u2019s full input table: AND reads 0, 0, 0, 1; OR reads 0, 1, 1, 1; NOT reads 1, 0; XOR reads 0, 1, 1, 0; NAND reads 1, 1, 1, 0; NOR reads 1, 0, 0, 0. Role badges name the Boolean product, the Boolean sum, the inverter, the inequality detector, the universal gate and the other universal gate. A strip beneath states the census the engine verified before the prose.',
      ),
    },
    {
      kind: 'table',
      caption: 'The six-gate census on one page — the exam register\u2019s favourite first question. Each gate\u2019s full input table is its complete specification; the roles are the algebra\u2019s names from 8.1 (the product, the sum, the complement) plus the two fused complements the transistor world builds from.',
      head: ['gate', 'the expression', 'the full table (rows 00, 01, 10, 11)', 'the role'],
      rows: [
        ['AND', 'x AND y', '0, 0, 0, 1', 'the Boolean product — multiplies the bits'],
        ['OR', 'x OR y', '0, 1, 1, 1', 'the Boolean sum — sums without carrying'],
        ['NOT', 'NOT x', 'on 0, 1 the table reads 1, 0', 'the complement — the inverter'],
        ['XOR', 'x XOR y', '0, 1, 1, 0', 'the inequality detector — the parity of the pair'],
        ['NAND', 'NOT (x AND y)', '1, 1, 1, 0', 'the universal gate — section four\u2019s theorem'],
        ['NOR', 'NOT (x OR y)', '1, 0, 0, 0', 'the other universal gate — the mirror'],
      ],
    },
    {
      kind: 'para',
      text: 'The last two gates of the census are not new functions but FUSED ones, and the fusion is the electronics industry\u2019s favourite trick. The NAND gate is an AND with the inverter built in — NOT(x AND y) — reading 0,0 → 1; 0,1 → 1; 1,0 → 1; 1,1 → 0: one on every row except 1 AND 1. The NOR gate is the OR fused with the inverter — NOT(x OR y) — reading 0,0 → 1 and 0 on every other row. Neither looks special in a table. What makes them the most manufactured objects in human history is a theorem this lesson proves in section four: NAND alone can build every other gate — the completeness theorem — so a factory that fabricates exactly one gate type can build every computer there is. The transistor economics are named here and priced there; the census itself is already pinned.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'From Boole\u2019s algebra to switched silicon',
      text: 'George Boole published The Laws of Thought in 1854: the algebra of 0 and 1 as the laws of reasoning, pure mathematics with no machine in sight. In 1937 a twenty-one-year-old master\u2019s student at MIT, Claude Shannon, connected the algebra to hardware: his thesis showed that networks of switches — relays, in his day — obey exactly Boole\u2019s laws, with a closed switch as 1 and an open switch as 0, series wiring computing AND and parallel wiring computing OR. Every circuit diagram in this lesson descends from that thesis: Boolean algebra became the language of machine design, and it has never been displaced. The switch became the transistor at Bell Labs in December 1947 — John Bardeen and Walter Brattain\u2019s point-contact device, with William Shockley\u2019s junction transistor following within months, the three sharing the 1956 Nobel Prize. A modern NAND gate asks four transistors; the AND gate costs more — a NAND plus an inverter, six — one more reason the fused gate is the industry\u2019s primitive of choice. Thus the arc is a century and a half long: Boole\u2019s algebra, Shannon\u2019s bridge, the transistor\u2019s law — and this chapter owns exactly the middle span of it.',
    },
    {
      kind: 'para',
      text: 'Three drawing conventions carry every figure from here on, and they deserve one honest paragraph because the exam register assumes them silently. Wires carry values left to right. A filled DOT where wires meet is a junction — one signal splitting or merging, electrically one wire. Wires that CROSS without a dot are simply not connected: two separate signals passing in the drawing plane. The half adder below is the first circuit with a crossing, and every figure from that one on marks its junctions explicitly, so each crossing can be read as the non-connection it is. Inside the symbols the geometry is standard: the flat-backed D is the AND family, the curved shield is the OR family, the triangle is NOT, and a small bubble on any output means "then invert" — the bubble on the NAND\u2019s D is the NOT, fused into the same device.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Combinational circuit',
      text: 'A COMBINATIONAL CIRCUIT is a wiring of gates in which every output is a function of the inputs ALONE: feed the circuit an input pattern and it emits the matching output pattern — the same answer every time, with no memory of earlier inputs and no dependence on time. Thus a combinational circuit is nothing but a Boolean function drawn as a diagram: every input pattern maps to one output pattern, its table is its specification, and the circuit can be read, audited and optimized entirely inside the algebra of 8.1. The structural signature: NO LOOPS — no gate output ever feeds back, directly or indirectly, into its own input.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest door: combinational versus sequential',
      text: 'THIS CHAPTER OWNS THE COMBINATIONAL WORLD ONLY. Outputs are functions of inputs alone — no memory, no clock, no time. The SEQUENTIAL world — circuits whose outputs depend on what came before: the flip-flops that store one bit, the registers that hold a word, the clocks that order the machine — is Digital Logic Design\u2019s ground, and this book names it and stops at the door. The test is structural: FEEDBACK — an output path returning to an input — is the signature of memory, and every circuit in this lesson and in 8.3 is feedback-free. The adder below is the honest witness: it adds, it does not remember; hand it the same inputs a thousand times and it returns the same sum a thousand times. What the sequential world builds ON TOP of it — the accumulator, the program counter, the machine state — belongs to the named neighbour, never re-taught here.',
    },
    {
      kind: 'para',
      text: 'One more 8.1 inheritance before the adders, because it is the last law this lesson needs: the DUALITY IN CIRCUITS. Swap AND gates with OR gates and 0 with 1 in any circuit, and the dual circuit computes the dual function — the principle 8.1 pinned on the laws of the algebra, read now as a statement about drawings. The AND gate\u2019s dual is the OR gate; the NAND\u2019s dual is the NOR; and every theorem about circuits in this lesson owns a dual theorem obtained by the swap, free of charge. The engine\u2019s witness in 8.1 was the census of BOTH distributive laws; the drawing\u2019s witness is that the multiplexer of section five keeps its shape under the swap, the ANDs and the OR trading places. Keep the law in the pocket: section four is about to show De Morgan\u2019s laws not as rules about formulas but as wiring diagrams — the OR construction built from NAND gates IS De Morgan, drawn in silicon.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE ADDERS                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Adders' },
    {
      kind: 'para',
      text: 'Now arithmetic re-enters, and the bit wears its other face. All through 8.1 the bit was a truth value — 0 as false, 1 as true, never a number; that pin is standing law. But the machine\u2019s first job was adding, and to add, the bit must be read as the number it also is. The two readings live on the same two symbols, and the chapter\u2019s discipline is to say which reading is in force: the gate census was read entirely as truth values; the adders read bits as numbers. The trick that makes it work is that the ADDITION of two one-bit numbers is itself a Boolean function — a truth table in disguise. Add two bits x and y in binary: 0 + 0 = 0; 0 + 1 = 1 + 0 = 1; 1 + 1 = 10 — two, one carried into the next column. Four cases, two output bits: the SUM — the low bit of the answer — and the CARRY, the bit handed to the next column. The half adder is those four cases, wired.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Half adder',
      text: 'The HALF ADDER is the circuit that adds two bits: inputs x and y; outputs sum = x XOR y and carry = x AND y. Thus the sum column is exactly the XOR table — 1 exactly when the inputs differ — and the carry column is exactly the AND table — 1 exactly when both inputs are 1; and the circuit is exactly TWO GATES: one XOR and one AND, the census the engine pinned. The four-row register: 0+0 = sum 0 carry 0; 0+1 and 1+0 = sum 1 carry 0; 1+1 = sum 0 carry 1. Read as two-bit binary numerals: 00, 01, 01, 10 — the first four cases of positional addition, wired.',
    },
    {
      kind: 'figure',
      caption: 'The half adder drawn: x and y split into the XOR (sum = x XOR y) and the AND (carry = x AND y) — exactly 2 gates, one XOR, one AND; the one wire crossing carries no dot, so it is not a connection. Right — the four-row register: 0+0 = 00; 0+1 and 1+0 = sum 1 carry 0; 1+1 = sum 0 carry 1, the register 10. The sum column IS the XOR table; the carry column IS the AND table — binary arithmetic\u2019s first column wearing gates.',
      svg: dm802F2(
        'The half adder: the XOR and AND pair wired from inputs x and y, with the four-row register',
        'Left panel: the circuit — input x splits to the XOR gate\u2019s top pin and the AND gate\u2019s top pin; input y splits to their bottom pins; the XOR\u2019s output is labelled sum = x XOR y and the AND\u2019s output is labelled carry = x AND y; one wire crossing carries no dot, so it is not a connection. A badge states exactly 2 gates — one XOR, one AND. Right panel: the four-row register — 0+0 gives sum 0 carry 0; 0+1 and 1+0 give sum 1 carry 0; 1+1 gives sum 0 carry 1 — with the binary readings 00, 01, 10.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the register slowly, because it is the first arithmetic a circuit does in this book. Row one: 0+0 — nothing anywhere, sum 0, carry 0. Rows two and three: 0+1 and 1+0 — the XOR sees inequality and answers sum 1; the AND sees a missing 1 and answers carry 0; the answer is 01, one, nothing carried. Row four: 1+1 — the XOR sees equality and answers sum 0; the AND sees two ones and answers carry 1; the answer is 10, two, one carried. The four rows ARE the four input patterns, and each row is one gate-read away: the sum column is the XOR\u2019s column, the carry column is the AND\u2019s column. That is the whole circuit — no extra logic, no cases, no exceptions; the algebra of 8.1 did the design, and the two-gate census is the price.',
    },
    {
      kind: 'example',
      title: 'Illustration — the half adder on 1, 1',
      steps: [
        'Take the inputs: x = 1 and y = 1 — the register\u2019s fourth row, the only row that carries.',
        'Check the sum gate: XOR sees two equal inputs and answers 0 — 1 XOR 1 = 0, the equality reading.',
        'Now, the carry gate: AND sees two ones and answers 1 — 1 AND 1 = 1, the only way a carry is born.',
        'Hence the pair (sum, carry) = (0, 1), and the two-bit reading is 10 — two in binary, one carried into the next column.',
      ],
      answer: 'sum 0, carry 1 — the register 10: the half adder on 1+1 is the XOR\u2019s 0 and the AND\u2019s 1, two in binary.',
    },
    {
      kind: 'para',
      text: 'Why the split into sum and carry at all? Because that is what POSITIONAL NOTATION demands. Written addition, in any base, works column by column: in each column you add the bits that meet there, write the low bit of the total as the column\u2019s digit, and hand the high bit to the next column. For two one-bit inputs the total is 0, 1 or 2: the low bit is the total mod 2, the handed bit is the total div 2 — and the XOR computes the low bit while the AND computes the handed bit, each in one gate. The half adder is the mod-2, div-2 split of a two-bit total, wired. But it has an honest gap: no carry-in. A column in the middle of an addition receives not two bits but THREE — the two digits of the column plus the carry handed in from the right — and the half adder has no pin for the third bit. Wire two half adders together with one OR gate and the gap closes.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Full adder',
      text: 'The FULL ADDER adds three bits: the two column digits x and y plus the carry-in cin. Its outputs are sum = x XOR y XOR cin and carry-out = (x AND y) OR (cin AND (x XOR y)). Thus the circuit is TWO HALF ADDERS PLUS AN OR GATE — the first half adder takes x and y, emitting the partial sum s1 = x XOR y and the partial carry c1 = x AND y; the second takes s1 and cin, emitting the final sum and the second partial carry c2; the OR merges c1 and c2 into the carry-out — and the gate census is exactly FIVE GATES: 2 XOR, 2 AND, 1 OR, the count the engine pinned. On every one of the eight input rows the pair (sum, carry-out) equals ((x+y+cin) mod 2, (x+y+cin) div 2).',
    },
    {
      kind: 'figure',
      caption: 'The full adder drawn: two half adders plus the OR — x and y into the first XOR/AND pair (s1, c1), s1 and cin into the second (sum, c2), and the OR merging c1 and c2 into carry-out — the five-gate census 2 XOR + 2 AND + 1 OR. Below — the eight-row arithmetic audit: every row (x, y, cin) with x+y+cin, the sum bit and the carry-out bit, against the formula full(x, y, cin) = ((x+y+cin) mod 2, (x+y+cin) div 2); the crown row 1+1+1 = 11 in binary. Three crossings, no dots — not connected.',
      svg: dm802F3(
        'The full adder: two half adders plus an OR — 2 XOR, 2 AND, 1 OR — with the eight-row arithmetic audit',
        'Top panel: the five-gate circuit — x and y feed the first XOR and AND, the first half adder; its sum s1 and the carry-in cin feed the second XOR and AND, the second half adder; the two carry outputs c1 and c2 meet an OR gate producing the carry-out; three wire crossings carry no dots, so they are not connections. Bottom panel: the eight-row audit table — every input row (x, y, cin) with the total x+y+cin, the sum bit and the carry-out bit — beside the arithmetic formula: sum is x+y+cin mod 2, carry-out is x+y+cin div 2, with 1+1+1 = 11 in binary as the crown row.',
      ),
    },
    {
      kind: 'para',
      text: 'The audit is the theorem, so read its eight rows like a ledger. For each of the eight input triples, add the three bits as numbers and split the total: total 0 gives sum 0, carry 0 — row 000; total 1 gives sum 1, carry 0 — the rows 001, 010, 100, one single 1 anywhere; total 2 gives sum 0, carry 1 — the rows 011, 101, 110, two ones anywhere; total 3 gives sum 1, carry 1 — the crown row 111. That crown row is 1+1+1 = 11 in binary: three, written as one carried and one left — the parity reading of the sum and the majority reading of the carry in a single row. The engine ran all eight rows before the prose: full(x, y, cin) = ((x+y+cin) mod 2, (x+y+cin) div 2), every row exact — and the engine\u2019s own operator notation writes the same audit as full(x, y, cin) = ((x+y+cin) % 2, (x+y+cin) // 2), the pinned form.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The full adder computes two-bit binary addition',
      text: 'THEOREM. On all eight input rows, the full adder\u2019s outputs satisfy sum = (x+y+cin) mod 2 and carry-out = (x+y+cin) div 2; equivalently, the pair (carry-out, sum) is the two-bit binary numeral for x+y+cin. Thus sum is the PARITY of the three input bits — 1 exactly when an odd number of them are 1 — and carry-out is the MAJORITY — 1 exactly when at least two of them are 1; the XOR chain computes the parity, and (x AND y) OR (cin AND (x XOR y)) computes the majority, the algebra the L6 exercise proves. The crown row: 1+1+1 = 11 in binary. The proof is the eight-row audit — the engine\u2019s verification, exhaustive over every input the circuit can receive, which for three bits is all of them.',
    },
    {
      kind: 'table',
      caption: 'The eight-row arithmetic audit — the full adder\u2019s complete specification, the table the engine ran before the prose. The sum column is mod 2, the parity; the carry-out column is div 2, the majority; the binary reading column writes x+y+cin as a two-bit numeral, with 1+1+1 = 11 as the crown row.',
      head: ['x', 'y', 'cin', 'x+y+cin', 'sum (mod 2)', 'carry-out (div 2)', 'the binary reading'],
      rows: [
        ['0', '0', '0', '0', '0', '0', '0 — nothing meets nothing'],
        ['0', '0', '1', '1', '1', '0', '01 — one, no carry'],
        ['0', '1', '0', '1', '1', '0', '01 — one, no carry'],
        ['0', '1', '1', '2', '0', '1', '10 — two, one carried'],
        ['1', '0', '0', '1', '1', '0', '01 — one, no carry'],
        ['1', '0', '1', '2', '0', '1', '10 — two, one carried'],
        ['1', '1', '0', '2', '0', '1', '10 — two, one carried'],
        ['1', '1', '1', '3', '1', '1', '11 — the crown row'],
      ],
    },
    {
      kind: 'derivation',
      title: 'The full adder\u2019s algebra, built from the two halfs',
      statement: 'Claim: wiring two half adders and one OR gate yields the boxed formulas sum = x XOR y XOR cin and carry-out = (x AND y) OR (cin AND (x XOR y)). The derivation is pure substitution — the algebra of 8.1 assembling the five-gate census.',
      steps: [
        {
          label: 'The first half adder',
          formula: 's_1 = x \\oplus y, \\qquad c_1 = x \\land y',
          explanation: 'The XOR and the AND of x and y: the partial sum and the partial carry — the four-row register of Figure F2 applied to the first two inputs.',
        },
        {
          label: 'The second half adder',
          formula: 'sum = s_1 \\oplus c_{in}, \\qquad c_2 = s_1 \\land c_{in}',
          explanation: 'The same two gates one storey up: the second half adder adds the partial sum to the carry-in, producing the final sum bit and a second partial carry.',
        },
        {
          label: 'The carry merge',
          formula: 'c_{out} = c_1 \\lor c_2',
          explanation: 'A carry is generated either when x and y are both 1 (c1) or when the incoming carry meets a partial sum of 1 (c2); the OR covers both cases — the majority of three bits.',
        },
        {
          label: 'Expand the sum',
          formula: 'sum = x \\oplus y \\oplus c_{in}',
          explanation: 'Substituting s1: the three-input XOR. XOR is associative, so the bracketing is free — the parity of the three bits, whichever way the tree is drawn.',
        },
        {
          label: 'Expand the carry',
          formula: 'c_{out} = (x \\land y) \\lor (c_{in} \\land (x \\oplus y))',
          explanation: 'Substituting both partials: the pinned carry formula. The census: 2 XOR, 2 AND, 1 OR — five gates, two half adders plus the OR.',
        },
      ],
      result: 'Hence the two boxed formulas and the five-gate census — exactly as the engine pinned and Figure F3 draws, with the eight-row audit certifying arithmetic on every row.',
    },
    {
      kind: 'para',
      text: 'Place the object, because the positioning contract asks for it. The adder is the ATOM OF THE ARITHMETIC LOGIC UNIT — the ALU, the machine\u2019s calculating heart: every addition the machine ever performs, from a loop counter to a memory address, descends from the full adder chained across a word, and Computer Organization owns that whole story — the ALU\u2019s full census of operations, the datapath built around it, the instruction set that commands it. What this lesson owns is the atom itself: three bits in, two bits out, five gates, arithmetic audited on eight rows. The sum/carry split is the positional-notation engine — mod 2 writes the low bit, div 2 hands on the high bit — and every column of every addition ever done by any binary machine is that split, one column at a time. The next section chains the columns.',
    },
    {
      kind: 'equation',
      latex: 'sum = x \\oplus y \\oplus c_{in}, \\qquad c_{out} = (x \\land y) \\lor \\bigl(c_{in} \\land (x \\oplus y)\\bigr)',
      note: 'The full adder pair — the parity and the majority of three bits. On all eight rows the pair (carry-out, sum) is the two-bit binary numeral for x + y + cin; the crown row is 1+1+1 = 11 in binary. Five gates: 2 XOR, 2 AND, 1 OR.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE RIPPLE CARRY                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Ripple Carry' },
    {
      kind: 'para',
      text: 'One full adder adds one column. A number is many columns, so a machine adder is many full adders — and the wiring is forced by the arithmetic itself: the carry-out of each column is the carry-in of the next. Take the pinned two-bit register and add 1 to 11 — three plus one. Write it the way the machine sees it, column by column: the low column holds a0 = 1 and b0 = 1, with no carry coming in; the high column holds a1 = 1 and b1 = 0 — the added 1 owns no high bit, so b1 = 0, the padding the machine supplies. Four is 100 in binary, a three-bit answer: the two-bit register must grow a new column, and the growth is the whole story of the figure.',
    },
    {
      kind: 'figure',
      caption: 'The ripple carry walked bit by bit: column 0 receives 1+1+0 = 2 and emits sum 0, carry 1; the orange carry wire ripples into column 1, which receives 1+0+1 = 2 and emits sum 0, carry 1; the final carry c2 = 1 has no column left, so it becomes the answer\u2019s third bit — the register 100, four in binary, three plus one is four. Two full adders, 10 gates; the delay is the longest carry chain — 2 hops here, n on n bits, the timing theory Digital Logic Design\u2019s.',
      svg: dm802F4(
        'The ripple-carry register: 11 + 1 = 100 walked bit by bit, the carry rippling through both positions',
        'Two full-adder boxes stacked — the low position and the high position. Inputs a0 = 1, b0 = 1 with carry-in 0 produce sum 0 and carry 1; the orange carry wire ripples into the high position, where a1 = 1, b1 = 0 and the incoming carry 1 produce sum 0 and carry 1; that final carry becomes the answer\u2019s third bit. The answer register reads 100. Three walk panels restate the columns: 1+1+0 = 2 with sum 0 carry 1; 1+0+1 = 2 with sum 0 carry 1; 0+0+1 = 1. A strip prices the honest cost: the ripple delay is the longest carry chain.',
      ),
    },
    {
      kind: 'para',
      text: 'Walk it the way the carry walks it — right to left, one column at a time. Column 0: the full adder receives 1, 1 and 0. The total is 2, so sum = 2 mod 2 = 0 and carry-out = 2 div 2 = 1 — the half-adder row 1+1 sitting inside the full adder with the carry-in quiet at 0. Column 1: the full adder receives a1 = 1, b1 = 0 and — the ripple — the carry c1 = 1 handed in from column 0. The total is 2 again: sum 0, carry-out 1. And now the final carry c2 = 1 has no column left to enter: it joins the answer as the new third bit, and the register reads c2 s1 s0 = 100 — four in binary. Three plus one is four, exactly as the engine pinned the walk: two_bit(1, 1, 1) = (1, 0, 0). The carry RIPPLED — born in column 0, passed through column 1, settled as column 2 — one wire crossing the whole machine, and every downstream bit waiting on it.',
    },
    {
      kind: 'algorithm',
      title: 'Ripple-carry addition of two n-bit registers',
      lines: [
        { code: 'carry[0] ← 0', note: 'no carry enters the lowest column' },
        { code: 'for i = 0 to n − 1:', note: 'walk the columns, lowest first — the loop IS the wiring diagram' },
        { code: '  (sum[i], carry[i+1]) ← fulladd(a[i], b[i], carry[i])', note: 'one full adder per column: sum = parity, carry-out = majority' },
        { code: 'return the register carry[n] sum[n−1] … sum[0]', note: 'the final carry becomes the answer\u2019s new highest bit' },
      ],
      note: 'Terminates in n steps — one full adder per column, wired in a chain. The gate census is 5n (the two-bit register: 2 × 5 = 10); the ripple delay is the longest carry chain — n hops — a complexity this lesson names without the timing theory, which is Digital Logic Design\u2019s.',
    },
    {
      kind: 'para',
      text: 'The extrapolation is honest arithmetic. n bits, n full adders, 5n gates: the two-bit register owns 10, a four-bit register 20, a sixty-four-bit register 320. The answer register carries at most n + 1 bits — the extra bit appearing exactly when the addition overflows the input register, as 11 + 1 = 100 overflows two bits. And the honest cost is structural, not arithmetic: the answer\u2019s last bit could not settle until the carry crossed every column — on the register above, the bit c2 was decided by events born in column 0, two positions away. The RIPPLE DELAY is the longest carry chain: 2 hops on two bits, n hops on n bits. Naming the cost is this lesson\u2019s job; measuring it in seconds, pricing it against the clock, and repairing it — the carry-lookahead constructions that compute the carries directly instead of waiting for the ripple — is Digital Logic Design\u2019s ground, named and left at the door.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The ripple\u2019s honest cost',
      text: 'THE LAST BIT WAITS. In the register 11 + 1 = 100 the third bit c2 is born in column 0 and only arrives after passing through column 1 — the carry chain is the critical path. On n bits the longest carry chain runs through all n positions, so an n-bit ripple adder\u2019s settling time grows with n — a delay the gate census 5n does NOT show: the count prices the silicon, the chain prices the speed. The timing analysis — the delay model, the clock period, the carry-lookahead fix — is Digital Logic Design\u2019s register, cross-referenced by name, never re-taught. And the chapter boundary holds: even chained, the ripple adder remembers nothing — it is combinational to the last wire. The RUNNING sum, the accumulator that keeps the total while the machine works, needs memory — and memory is the sequential world\u2019s.',
    },
    {
      kind: 'para',
      text: 'Close the section with the census and the lesson inside it. The two-bit ripple: 2 full adders, 10 gates, a three-bit answer when the carry escapes. The n-bit ripple: n full adders, 5n gates, an n-plus-one-bit answer at most. The walk\u2019s lesson is the machine\u2019s oldest one: addition is a local rule — three bits in, two bits out — repeated along a chain, with one wire, the carry, moving the state of the whole computation from column to column. That wire is why the answer takes time, and the time is the door to Digital Logic Design. Next, the gate that builds all of it.',
    },
    /* -------------------------------------------------------------- */
    /* 4. NAND COMPLETENESS                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'NAND Completeness' },
    {
      kind: 'para',
      text: 'Ask the economist\u2019s question about the six-gate census: how few gate types does a factory actually need? Six symbols make a clean textbook; a fabrication line is cleaner still if it makes ONE of them. The answer is the census\u2019s best theorem: one gate suffices — the NAND — and the proof is three constructions, each small enough to draw in a corner of a figure and each verified by the engine on the full input table. NOT from x NAND x; AND from the double NAND; OR from the two self-NANDs. Together they carry the name NAND COMPLETENESS, and they earn the NAND its census title: the universal gate.',
    },
    {
      kind: 'para',
      text: 'Construction one, the inverter. Tie both inputs of a NAND to the same wire x, and the gate computes NOT(x AND x); the idempotent law of 8.1 — x AND x = x — collapses the inner AND, leaving NOT x. The engine checked both values: 0 NAND 0 = 1 and 1 NAND 1 = 0 — the NOT census exactly, one gate, no spare parts. Construction two, the AND. Let t = x NAND y, then feed t into both inputs of a second NAND: t NAND t = NOT t = NOT NOT(x AND y), and the involution law — double negation — peels both complements away, leaving x AND y: two gates, verified on all four input pairs. Construction three, the OR — the construction that IS a theorem wearing silicon. NAND x with itself and y with itself — two inverters, by construction one — then NAND the two results together: (x NAND x) NAND (y NAND y) = NOT(NOT x AND NOT y), and De Morgan\u2019s law from 8.1 finishes the sentence: = x OR y. Three gates, all four pairs engine-verified — and the middle expression is De Morgan\u2019s complement law read as a wiring diagram.',
    },
    {
      kind: 'figure',
      caption: 'The NAND-completeness trio drawn as circuits: (a) NOT x from one NAND with both inputs tied to x — the idempotent law; (b) x AND y from the double NAND — t = x NAND y, then t NAND t — double negation; (c) x OR y from three NANDs — the two self-NANDs produce NOT x and NOT y, the third NANDs them — NOT(NOT x AND NOT y) = x OR y, De Morgan in silicon. Each construction verified on the full input table; the NOR mirror builds the same three functions with the roles of AND and OR swapped.',
      svg: dm802F5(
        'NAND completeness: the trio drawn as circuits — NOT from one NAND, AND from two, OR from three',
        'Three rows. Row one: x tied to both inputs of a single NAND computes NOT x, verified on rows 0 and 1. Row two: a first NAND produces t = x NAND y, and a second NAND with both inputs tied to t computes x AND y — two gates, double negation. Row three: two self-NANDs produce NOT x and NOT y, and a third NAND combines them into x OR y — three gates, De Morgan in silicon. Each row carries its verification table on the full input table.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The trio as algebra — three laws of 8.1, each read as a circuit',
      statement: 'Claim: the three NAND constructions are algebraic identities — the idempotent law, the involution law and De Morgan\u2019s law, each wearing gates. The derivation runs the laws in order, exactly as the engine verified them.',
      steps: [
        {
          label: 'Idempotent gives the inverter',
          formula: 'x \\;\\mathrm{NAND}\\; x = \\lnot(x \\land x) = \\lnot x',
          explanation: 'The NAND\u2019s definition NOT(x AND y) at y = x, then the idempotent law x AND x = x from 8.1\u2019s census. Verified: 0 NAND 0 = 1, 1 NAND 1 = 0 — the NOT census.',
        },
        {
          label: 'Involution gives the AND',
          formula: '(x \\;\\mathrm{NAND}\\; y) \\;\\mathrm{NAND}\\; (x \\;\\mathrm{NAND}\\; y) = \\lnot\\lnot(x \\land y) = x \\land y',
          explanation: 'The self-NAND of any signal is its complement — construction one applied to t = x NAND y — and then double negation peels both complements away: 8.1\u2019s involution, engine-verified on all four pairs.',
        },
        {
          label: 'De Morgan gives the OR',
          formula: '(x \\;\\mathrm{NAND}\\; x) \\;\\mathrm{NAND}\\; (y \\;\\mathrm{NAND}\\; y) = \\lnot(\\lnot x \\land \\lnot y) = x \\lor y',
          explanation: 'Two self-NANDs produce the two complements; the outer NAND complements their AND; De Morgan — NOT(NOT x AND NOT y) = x OR y — closes it. This IS De Morgan in silicon: the law and the diagram are one object.',
        },
      ],
      result: 'Hence the trio: three identities of 8.1, each read as a circuit — NOT, AND and OR all live inside the NAND, gate counts 1, 2 and 3.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'NAND completeness (the universal gate)',
      text: 'THEOREM. NAND is universal: every Boolean function can be computed by a circuit of NAND gates alone. Proof. Every Boolean function $f$ owns a disjunctive normal form — an OR of minterms, each minterm an AND of literals; that is 8.1\u2019s ground. Each literal is $x$ or NOT $x$ — construction one builds NOT from one NAND. Each minterm is an AND — construction two builds AND from two NANDs. The top-level OR — construction three builds OR from three NANDs, treeing for many inputs. Substituting the three constructions through $f$\u2019s DNF yields a NAND-only circuit computing $f$; since $f$ was arbitrary, NAND alone builds every circuit there is. The NOR MIRROR: $x \\;\\mathrm{NOR}\\; x = \\lnot x$ by the same idempotent argument, the double NOR gives the OR, and the two self-NORs give the AND — De Morgan\u2019s other half. Both fused gates are universal; the industry chose NAND, and the choice is economics, not logic.',
    },
    {
      kind: 'para',
      text: 'Why does the world build from NAND? The theorem says it MAY; the balance sheet says it SHOULD. A fabrication line that produces ONE gate type masters one layout, one test, one failure mode — the universal gate becomes the universal spare part, and every circuit in the machine, the adders above included, can be re-expressed in the house gate without changing its table. The transistor arithmetic of section one returns: a CMOS NAND asks four transistors, while an AND gate IS a NAND plus an inverter — six transistors and two stages of delay — so the fused gate is not a convenience but the cheaper object. The standard-cell library a silicon foundry ships is, at heart, a long list of NAND-built blocks; and the exercise ladder\u2019s L3 prices the swap honestly — XOR costs four NANDs, the half adder six — universality is not free, it is merely total. Minimization — paying the smallest price for a given function — is lesson 8.3\u2019s business, and the door it opens next.',
    },
    {
      kind: 'algorithm',
      title: 'NAND substitution — turning any function into the house gate',
      lines: [
        { code: 'write f as a DNF: an OR of minterms, each an AND of literals', note: '8.1\u2019s disjunctive normal form — every Boolean function owns one' },
        { code: 'replace every literal NOT x by x NAND x', note: 'construction one — the idempotent law, one gate per complement' },
        { code: 'replace every AND by the double NAND', note: 'construction two — involution, two gates per AND' },
        { code: 'replace every OR by the two self-NANDs (tree it for many inputs)', note: 'construction three — De Morgan, three gates per OR' },
        { code: 'the result: a NAND-only circuit computing f', note: 'completeness — one gate type builds every Boolean function' },
      ],
      note: 'The construction IS the completeness proof: since every function owns a DNF (8.1) and every DNF piece has a NAND-only replacement (the trio), NAND alone computes everything. The census of a substituted circuit grows — the price of universality — and 8.3\u2019s minimization is the tool that pays it back.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One gate to build them all',
      text: 'The completeness theorem is the deepest fact in this chapter and the least visible: no single experiment on the NAND\u2019s table betrays it — the table looks ordinary, 1, 1, 1, 0. What the table hides, the ALGEBRA reveals: the NAND is NOT(x AND y), and inside that formula live AND and NOT — by idempotence — and therefore OR — by De Morgan — and therefore everything, by the DNF. Universality is a structural property, not a behavioural one: it cannot be read off any one row; it is proved by building. The same holds for the NOR mirror. Shannon\u2019s bridge runs both ways — the algebra priced the silicon, and the algebra\u2019s laws decide which silicon to make.',
    },
    {
      kind: 'para',
      text: 'The adder returns wearing the new clothes, as a worked census. The half adder rebuilt in NAND: the carry x AND y costs the double NAND — 2 gates; the sum x XOR y costs the four-gate construction the L3 exercise derives and its solution figure draws. Six NAND gates where two native ones served — the price of a one-gate factory, paid at every circuit, refunded by 8.3\u2019s minimization where the function allows. That is the honest shape of universality: the NAND is the floor of the algebra, and everything above it is construction. The next section climbs back up — from gates that build everything to the blocks that steer data: the multiplexer, the census of gates, and the ladder of abstraction that ends at the processor.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE MULTIPLEXER AND THE DATA PATH                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Multiplexer and the Data Path' },
    {
      kind: 'para',
      text: 'The adder computes; but a machine must also CHOOSE — between two registers feeding one bus, between two sources answering one request, between the instruction\u2019s two possible operands. The combinational block that chooses is the multiplexer, and it is the second atom of the datapath after the adder. The question it answers is disarmingly small: given two input wires x and y and one selector wire s, emit x or emit y, as s commands. The answer is one line of algebra — and the line is worth a box.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The 2-to-1 multiplexer (the data switch)',
      text: 'The 2-TO-1 MULTIPLEXER has two data inputs x and y, one SELECTOR s, and one output: out = (s AND x) OR (NOT s AND y). Thus when s = 1 the output is x — the first AND passes it while the second is cut by NOT s = 0 — and when s = 0 the output is y; the selector steers, the data flows, and the engine verified the equation on all eight input triples. The gate census: 1 NOT + 2 AND + 1 OR = 4 gates. The name is honest — many inputs, one output, the selector choosing — and the inverse job, one address turned into one-of-many outputs, is the DECODER\u2019s.',
    },
    {
      kind: 'figure',
      caption: 'The 2-to-1 multiplexer drawn: the selector s feeds a NOT and the top AND; x feeds the top AND; NOT s and y feed the bottom AND; an OR merges the two — out = (s AND x) OR (NOT s AND y), 1 NOT + 2 AND + 1 OR = 4 gates. Right — the equation and the eight-row table: s = 1 passes x, s = 0 passes y, every row engine-verified. The strip names the decoder (n inputs, 2 to the n one-hot outputs) and the 4-to-1 mux\u2019s tree: three switches, 12 gates, two selector bits.',
      svg: dm802F6(
        'The 2-to-1 multiplexer: the selector equation out = (s AND x) OR (NOT s AND y) drawn as a four-gate circuit',
        'Left panel: the circuit — the selector s feeds a NOT gate and the top AND gate; x feeds the top AND; NOT s and y feed the bottom AND; an OR gate combines the two AND outputs into out. One wire crossing carries no dot, so it is not a connection. Right panel: the selector equation and the eight-row table showing out = x when s = 1 and out = y when s = 0. The census: 1 NOT + 2 AND + 1 OR = 4 gates. A strip names the decoder and the 4-to-1 tree of three switches, 12 gates.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the equation the way the table does, one selector value at a time. Set s = 1: NOT s = 0, so the second AND computes 0 AND y = 0 — domination, the gate switched off — while the first computes 1 AND x = x — identity, the gate switched on; the OR then passes x: out = x. Set s = 0 and the roles trade places exactly: the first AND dies by domination, the second passes y, and out = y. Those two readings are the whole eight-row table — the engine verified all eight triples — and the census of gates is four: one NOT, two AND, one OR. Notice what the mux does NOT have: no memory, no time, no dependence on history — the choice is a function of the selector alone, computed in one pass. It is combinational to the bone, and every larger switch in the machine is built from it.',
    },
    {
      kind: 'example',
      title: 'Illustration — the mux steers on (s, x, y) = (1, 0, 1)',
      steps: [
        'Take the inputs: s = 1, x = 0, y = 1 — the selector demands x, and the two data wires disagree.',
        'Check the dead path: NOT s = 0, so the second AND computes 0 AND 1 = 0 — y is cut off by domination, however tempting its 1.',
        'Now, the live path: the first AND computes 1 AND 0 = 0 — x is passed, and x happens to carry 0.',
        'Hence out = 0 OR 0 = 0: the switch passed x faithfully — a mux passes the SELECTED source whatever it carries, 0 included. The output follows the selector, not the majority of the inputs.',
      ],
      answer: 'out = 0 — s = 1 selects x = 0 and the equation passes it: (1 AND 0) OR (0 AND 1) = 0 OR 0 = 0.',
    },
    {
      kind: 'para',
      text: 'Two neighbours complete the steering layer. The DECODER does the multiplexer\u2019s inverse job: n selector inputs, 2 to the n outputs, exactly one of them 1 — a 2-to-4 decoder turns two selector bits into the four one-hot lines that command four sources, and it is the mux\u2019s control-room twin. The wider muxes grow by the tree construction: a 4-to-1 multiplexer needs two selector bits — 2² = 4 addresses — and builds from three 2-to-1 switches, two on the low selector bit and one on the high, for a census of 3 × 4 = 12 gates. And the duality of section one passes through the whole layer untouched: swap the ANDs with the ORs and 0 with 1, and the mux\u2019s dual circuit computes the dual steering function — the principle 8.1 pinned on the laws, now a fact about the data path\u2019s floor plan.',
    },
    {
      kind: 'table',
      caption: 'The gate-count census — every circuit of the lesson, priced. The count is the circuit\u2019s price tag in gates; lesson 8.3\u2019s minimization will ask the reverse question — same function, fewer gates — and this table is the baseline it improves.',
      head: ['the circuit', 'the census', 'the count'],
      rows: [
        ['NOT — the inverter', 'the complement alone', '1'],
        ['the half adder', '1 XOR + 1 AND', '2'],
        ['XOR from NAND', 'the four-gate construction', '4'],
        ['the 2-to-1 multiplexer', '1 NOT + 2 AND + 1 OR', '4'],
        ['the full adder', '2 XOR + 2 AND + 1 OR', '5'],
        ['the half adder from NAND', '4 (the sum) + 2 (the carry)', '6'],
        ['the 2-bit ripple', 'two full adders: 2 × 5', '10'],
        ['the n-bit ripple', 'n full adders: 5 per position', '5n'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The gate-count census drawn as bars: NOT 1; the half adder 2 (1 XOR + 1 AND); XOR from NAND 4; the 2-to-1 mux 4 (1 NOT + 2 AND + 1 OR); the full adder 5 (2 XOR + 2 AND + 1 OR); the half adder from NAND 6; the 2-bit ripple 10 (2 × 5); the n-bit ripple 5n — the dashed bar, the extrapolation. Count gates the way the engine counts; 8.3 asks the reverse question — same function, fewer gates.',
      svg: dm802F7(
        'The gate-count census: every circuit of the lesson counted, from the inverter\u2019s 1 gate to the n-bit ripple\u2019s 5n',
        'Eight rows, each a circuit with its census drawn as a horizontal bar: NOT 1 gate; the half adder 2 (1 XOR + 1 AND); XOR from NAND 4; the 2-to-1 multiplexer 4 (1 NOT + 2 AND + 1 OR); the full adder 5 (2 XOR + 2 AND + 1 OR); the half adder from NAND 6; the 2-bit ripple 10 (2 × 5); the n-bit ripple 5n — a dashed bar. A strip notes that 8.3 asks the reverse question: same function, fewer gates.',
      ),
    },
    {
      kind: 'para',
      text: 'The census table prices the chapter so far, and the reading is the point: every circuit in this lesson — the atoms AND, OR, NOT, the fused pair, the adders, the switch — decomposes into the six-gate census, counted, with the n-bit ripple\u2019s 5n the first formula that grows. The next question writes itself, and lesson 8.3 owns it: same function, fewer gates? — the Karnaugh map\u2019s whole business, minimization priced in literals and terms. But before that door, one more climb: the ladder. The blocks of this lesson are not the machine\u2019s top floor — they are its SECOND floor, and the floors above them belong to the subject the positioning contract names: Computer Organization.',
    },
    {
      kind: 'figure',
      caption: 'The abstraction ladder: transistors (the physical law, Bell Labs 1947) → gates (the six-gate census, this lesson) → cells (the full adder\u2019s 5 gates, the mux\u2019s 4) → datapaths (the ALU — the adder is its atom) → processors (the whole machine). Each rung hides the one below: the adder user never counts five gates, the programmer never counts transistors. Computer Organization owns the upper rungs — named, never re-taught.',
      svg: dm802F8(
        'The abstraction ladder: transistors, gates, cells, datapaths, processors — each rung hides the one below',
        'Five rising steps. Transistors — the physical law, voltage bands as 0 and 1, Bell Labs 1947. Gates — the six-gate census, this lesson. Cells — the full adder\u2019s 5 gates and the multiplexer\u2019s 4, this lesson. Datapaths — the ALU, the adder as its atom, Computer Organization. Processors — the whole machine, Computer Organization\u2019s ladder. Arrows climb from left to right; a strip names the ownership.',
      ),
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'TRANSISTORS — the physical law: voltage bands as 0 and 1 (Bell Labs, 1947).',
        'GATES — the six-gate census: this lesson\u2019s ground, engine-verified on every full input table.',
        'CELLS — the full adder (5 gates) and the multiplexer (4): the combinational blocks this lesson builds and counts.',
        'DATAPATHS — the ALU and its steering: the adder is its atom; Computer Organization owns the architecture.',
        'PROCESSORS — the whole machine at the ladder\u2019s top: Computer Organization\u2019s ground, named and never re-taught.',
      ],
    },
    {
      kind: 'para',
      text: 'Stand on the ladder\u2019s second rung and look down, then up. Down: transistors as the physical law, Shannon\u2019s bridge from Boole\u2019s algebra, the six-gate census — this lesson\u2019s own ground, engine-verified row by row. Up: cells into datapaths — the full adder chained into the ALU\u2019s adder, the multiplexer steering its operands, the decoder commanding its registers — and datapaths into processors: the instruction set, the pipeline, the whole machine. That upper ladder is Computer Organization\u2019s ground, named three times in this lesson and never once re-taught. The contract this chapter signed reads: the algebra is 8.1\u2019s, the gates and blocks are this lesson\u2019s, the minimization is 8.3\u2019s, the hardware depth is Digital Logic Design\u2019s, the machine is Computer Organization\u2019s — and every floor is honest about the one below it.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'Digital logic is a heavyweight on the GATE CS register — few families sell more marks per minute of preparation, because the questions reduce to censuses this lesson has already pinned, stated in boxes, and verified on the full input table. The three favourite costumes, in order of frequency: gate-table reading (a gate named from its table, or a table predicted from its name); the adder outputs on given inputs (the half adder\u2019s register, the full adder\u2019s crown row, the ripple\u2019s escape carry); and the NAND-construction item (NOT, AND, OR from the universal gate, with the gate counts 1, 2, 3). Every one of the three is answered by a box above; every distractor is imported from the wrong register — the AND table offered where the NAND\u2019s was asked, the OR gate priced where the half adder has none, an overflow claimed where the escape carry was the answer. The callout prices all three costumes with numbers already pinned; the exercise ladder drills them at levels four and five.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) GATE-TABLE READING. Read a two-input gate on the rows 00, 01, 10, 11: 0, 0, 0, 1 is AND; 0, 1, 1, 1 is OR; 1, 1, 1, 0 is NAND — the universal gate; 1, 0, 0, 0 is NOR — the other universal; 0, 1, 1, 0 is XOR — the inequality detector. The distractors swap the complement pair — 0, 0, 0, 1 (AND) offered against 1, 1, 1, 0 (NAND) — or dress an implication table (1, 0, 1, 1) as a gate: no gate of the six reads it. (2) ADDER OUTPUTS ON GIVEN INPUTS. The half adder on 1, 1: sum 0, carry 1 — 1+1 = 10. The full adder on 1, 1, 1: sum 1, carry-out 1 — 1+1+1 = 11, the crown row of the eight-row audit, settled in one line by full(x, y, cin) = ((x+y+cin) mod 2, (x+y+cin) div 2). The ripple: 11 + 1 = 100 — three plus one is four — with distractors offering 11 (no ripple taken), 110 (the carry copied into the sum) and 1000 (the chain one hop too long). (3) THE NAND-CONSTRUCTION ITEM. NOT from x NAND x — 1 gate, idempotence; AND from (x NAND y) NAND (x NAND y) — 2 gates, involution; OR from (x NAND x) NAND (y NAND y) — 3 gates, De Morgan in silicon. The distractors miscount (OR at 2 — the AND\u2019s price) or misapply ((x NAND y) NAND (x NAND y) offered as OR — it is AND). Check the law, plug the register, and every distractor dies on contact.',
    },
    {
      kind: 'para',
      text: 'Name the chapter arc, because the exam\u2019s last question is always the placement question — which lesson owns which machine. Lesson 8.1 owns the algebra: the laws, the duality, the disjunctive normal form. This lesson, 8.2, owns the gates and the combinational blocks: the six-gate census, the half and full adders, the ripple carry, NAND completeness, the multiplexer — with the timing and the sequential world named as Digital Logic Design\u2019s and the ladder above named as Computer Organization\u2019s. Lesson 8.3 owns the minimization: fewer gates, same function — the Karnaugh map\u2019s whole business, the consensus theorem and the majority function\u2019s minimal DNF — the reverse question of this lesson\u2019s gate-count census, and the last door of the chapter. The chapter\u2019s contract with the library stands: Mathematical Logic owns the propositional proof theory, Set Theory the powerset algebra, Digital Logic Design the hardware depth, Computer Organization the machine above — all named, none re-taught. This lesson is the bridge: the algebra drawn as silicon.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 3, 3, 2]                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the silicon census',
      items: [
        {
          q: 'The NAND gate\u2019s full input table, read on the rows 00, 01, 10, 11 — what does it say, and what is the gate called?',
          options: [
            '1, 1, 1, 0 — one on every row except 1 AND 1: the AND table with the answer flipped, the universal gate',
            '0, 0, 0, 1 — one only when both inputs are 1: the Boolean product',
            '1, 0, 1, 1 — zero only on the 01 row: an implication reading',
            '0, 1, 0, 1 — half the rows: the second input\u2019s own table',
            '1, 1, 0, 1 — zero only on the 10 row: the reversed implication',
          ],
          answer: 0,
          explain: 'The engine pinned the NAND census: 0,0 → 1; 0,1 → 1; 1,0 → 1; 1,1 → 0 — one everywhere except the 1 AND 1 row, so option (a). Option (b) is the AND table itself — the complement pair the exam register loves to swap. Option (c) reads 1, 0, 1, 1 — that is the implication table (y implies x), and no gate of the six carries it. Option (d) is the table of y alone — a wire, not a gate. Option (e) is the reversed implication, equally gateless. The universal gate\u2019s census is 1, 1, 1, 0, and its universality is the theorem of section four.',
        },
        {
          q: 'The half adder receives x = 1 and y = 1. What does it emit, and why?',
          options: [
            'sum 1, carry 0 — the OR reading: at least one input is 1',
            'sum 0, carry 1 — the XOR sees equality and answers 0, the AND sees two ones and answers 1: 1+1 = 10',
            'sum 1, carry 1 — both gates fire on two ones',
            'sum 0, carry 0 — both gates read the equality',
            'It cannot add 1+1 — the two-bit answer overflows the half adder, which is why the full adder exists',
          ],
          answer: 1,
          explain: 'The four-row register pins the row: 1+1 = sum 0 carry 1 — the register 10, two in binary — so option (b). Option (a) prices the OR gate, and the half adder owns no OR gate: its census is exactly one XOR and one AND. Option (c) has the AND right but the XOR wrong — the XOR\u2019s census says 1, 1 gives 0, the equality reading. Option (d) reads the NOR table where the AND belongs. Option (e) is the conceptual trap: there is no overflow — the carry bit IS the answer\u2019s second bit, 10 in positional notation; what the half adder cannot accept is a carry-IN, a different gap the full adder fills.',
        },
        {
          q: 'A full adder receives x = 1, y = 1, cin = 1. Its outputs, and the register they write?',
          options: [
            'sum 0, carry-out 1 — the register 01, two',
            'sum 1, carry-out 0 — the register 10, one carried nowhere',
            'sum 0, carry-out 0 — the register 00, three ones cancelling',
            'sum 1, carry-out 1 — the register 11: 1+1+1 = 11 in binary, three, the crown row of the eight-row audit',
            'Cannot be computed — the full adder takes two data inputs and a carry, not three ones',
          ],
          answer: 3,
          explain: 'The audit formula settles it: (1+1+1) mod 2 = 1 and (1+1+1) div 2 = 1 — sum 1, carry-out 1, the register 11, three in binary, option (d). Option (a) writes 01 — the 110 row\u2019s answer, total 2. Option (b) writes 10 — the 100 row\u2019s answer, total 1. Option (c) writes 00 — the 000 row; three ones do not cancel, they carry: the sum is the parity, and three ones have odd parity. Option (e) misunderstands the census — cin is a full input like the others, and the eight-row audit covers all eight triples, 111 included.',
        },
        {
          q: 'The two-bit ripple-carry register computes 11 + 1. What is the answer, and what did the carry do?',
          options: [
            '11 — adding one to the low bit changes nothing',
            '1000 — the carry runs one position too far, into a fourth column',
            '110 — the carried 1 is copied into the sum as well',
            '100 — three plus one is four: column 0 gives 1+1+0 = 2, column 1 gives 1+0+1 = 2, and the escape carry becomes the third bit',
            'The answer is lost — the two-bit register overflows and the ripple emits nothing',
          ],
          answer: 3,
          explain: 'Walk it as the figure walks it: column 0 receives 1+1+0 = 2, emitting sum 0 and carry 1; column 1 receives 1+0+1 = 2, emitting sum 0 and carry 1; the final carry has no column left, so it becomes the answer\u2019s third bit — the register 100, four in binary, option (d). Option (a) forgets the ripple: 11 is three, and three plus one is four. Option (b) invents a fourth column — the chain owns two full adders, so the carry escapes exactly one position past the register, not two. Option (c) confuses the carry with the sum — the escape bit lands in c2, not in s1. Option (d) is the overflow trap: nothing is lost — the escape carry IS the new bit, and the answer register simply grows to three bits, as 100 records.',
        },
        {
          q: 'Build NOT x from NAND gates alone. Which construction works, and why?',
          options: [
            'Feed x and 0 to the two inputs — x NAND 0, the constant answer',
            'Leave one input unconnected — a floating input reads as its complement',
            'Tie both inputs to the same x — x NAND x = NOT(x AND x) = NOT x by the idempotent law, one gate, engine-verified on 0 and 1',
            'Take (x NAND y) NAND (x NAND y) — the double-NAND pattern',
            'It cannot be done with one gate — the minimum NAND inverter needs two gates in series',
          ],
          answer: 2,
          explain: 'The pinned construction: x NAND x = NOT(x AND x), and the idempotent law x AND x = x collapses the inner AND, leaving NOT x — 0 NAND 0 = 1 and 1 NAND 1 = 0, the NOT census exactly, option (c). Option (a) computes the constant 1: x AND 0 = 0 by domination, so x NAND 0 = 1 on every input — the one-gate always-true, not the inverter. Option (b) is hardware dishonesty — the algebra has no floating values; every input is 0 or 1. Option (d) names the AND construction — (x NAND y) NAND (x NAND y) = x AND y, which needs a second variable and computes the product, not the complement. Option (e) misprices the census — one gate suffices, as Figure F5\u2019s row (a) and its verification table show.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The gate census',
      latex: '\begin{array}{c|cccc|cc} & 00 & 01 & 10 & 11 & 0 & 1 \\\hline x \cdot y & 0 & 0 & 0 & 1 & & \\ x + y & 0 & 1 & 1 & 1 & & \\ x \oplus y & 0 & 1 & 1 & 0 & & \\ \overline{x \cdot y} & 1 & 1 & 1 & 0 & & \\ \overline{x + y} & 1 & 0 & 0 & 0 & & \\ & & & & & \bar{x} : 1, 0 & \end{array}',
      note: 'The six gates on their full input tables: AND (1 only on 1, 1), OR (0 only on 0, 0), XOR (the inequality detector — 1 exactly when the inputs differ), NAND (0 only on 1, 1 — the universal gate), NOR (1 only on 0, 0 — the other universal), NOT (the complement). Every truth table the chapter ever needs is one of these six or a wiring of them.',
    },
    {
      kind: 'formula',
      name: 'The half adder',
      latex: '\text{sum} = x \oplus y, \qquad \text{carry} = x \cdot y',
      note: 'Two gates, four rows: 0 + 0 = 00, 0 + 1 and 1 + 0 = sum 1 carry 0, 1 + 1 = sum 0 carry 1 — binary addition of one bit in hardware. The XOR carries the low bit (1 exactly when the inputs differ), the AND the high bit (1 exactly when both are 1) — the positional split of 2x + y into (x AND y) with weight 2 and (x XOR y) with weight 1.',
    },
    {
      kind: 'formula',
      name: 'The full adder',
      latex: 's = x \oplus y \oplus c_{\text{in}}, \qquad c_{\text{out}} = x \cdot y + c_{\text{in}} \cdot (x \oplus y)',
      note: 'Five gates (two XOR, two AND, one OR — two half adders plus an OR): the eight-row arithmetic audit runs full(x, y, cin) = ((x + y + cin) % 2, (x + y + cin) // 2) — the sum is the parity of the three bits, the carry is the majority of them; 1 + 1 + 1 = 11 (three in binary) is the flagship row.',
    },
    {
      kind: 'formula',
      name: 'The NAND-completeness trio',
      latex: "\bar{x} = x \;\text{NAND}\; x, \qquad x \cdot y = (x \;\text{NAND}\; y) \;\text{NAND}\; (x \;\text{NAND}\; y), \qquad x + y = (x \;\text{NAND}\; x) \;\text{NAND}\; (y \;\text{NAND}\; y)",
      note: 'Every gate is NAND-buildable: NOT from the self-NAND, AND from the double NAND, OR from the two self-NANDs — the third construction IS De Morgan in silicon (x + y = (x\u2019y\u2019)\u2019). Engine-verified on every input pair; this is why fabs build one gate type and wire it into everything.',
    },
    {
      kind: 'formula',
      name: 'The multiplexer',
      latex: '\text{out} = s \cdot x + \bar{s} \cdot y',
      note: 'The 2-to-1 data switch: the selector bit s routes x when 1 and y when 0 — engine-verified: out equals x exactly when s = 1 and y exactly when s = 0. The building block of data paths; its dual, the decoder, routes one input to one of many outputs. Stacked muxes build any routing network.',
    },
    {
      kind: 'formula',
      name: 'The ripple-carry census',
      latex: 'n\text{-bit adder}: \; n \text{ full adders}, \; \text{carry walks the chain}, \qquad 11 + 1 = 100',
      note: 'Chain full adders position by position and the carry ripples: the pinned two-bit register 11 + 1 runs 1 + 1 = 10 at position 0 (sum 0, carry 1), then 1 + 0 + 1 = 10 at position 1 (sum 0, carry 1) — output 100, three plus one is four. The cost: the longest carry chain sets the delay; the lookahead fix is Computer Organization\u2019s ground (named, not re-taught).',
    },
    {
      kind: 'terms',
      items: [
        { term: 'logic gate', def: 'A physical device computing a Boolean function of its inputs: AND, OR, NOT, XOR, NAND, NOR — the six-gate census of this lesson, each with its two-to-four-row input table. The gate is where the algebra meets silicon: the Boolean operations of 8.1 drawn as circuit symbols.' },
        { term: 'XOR (exclusive OR)', def: 'The inequality detector: 1 exactly when the inputs differ — 0,1 and 1,0 give 1; 1,1 gives 0. The sum bit of both adders lives in XOR; the parity census (x XOR y XOR cin has odd weight exactly when the three-bit sum is odd) is the full adder\u2019s low bit.' },
        { term: 'NAND', def: 'NOT-AND: 0 only on the input pair 1, 1. The universal gate — NOT, AND and OR are all NAND-buildable (the trio of this lesson), so any Boolean function, however deep, is a NAND network. The transistor economics of fabrication make NAND the workhorse of real chips; NOR is the mirror-universal gate.' },
        { term: 'half adder', def: 'Two gates computing the two-bit sum of two bits: sum = x XOR y (the low position), carry = x AND y (the high position). Four rows: 0 + 0 = 00, 0 + 1 and 1 + 0 = 01, 1 + 1 = 10 — one-bit binary addition in hardware.' },
        { term: 'full adder', def: 'Five gates (two half adders plus an OR) adding three bits: x, y and the incoming carry. The eight-row audit reads it as binary arithmetic: sum = (x + y + cin) mod 2, carry-out = the majority of the three bits — 1 + 1 + 1 = 11 is the flagship row. The atom of every multi-bit adder.' },
        { term: 'ripple carry', def: 'The n-bit adder built by chaining full adders, each position feeding its carry to the next: the pinned register 11 + 1 = 100 (a two-bit ripple). The honest cost: the answer is not final until the carry has walked the whole chain — the delay that carry-lookahead design (Computer Organization\u2019s ground) attacks.' },
        { term: 'combinational circuit', def: 'A circuit whose outputs are functions of the inputs ALONE — no memory, no time: the gates of this lesson and every wiring of them. The sequential world (flip-flops, clocks, state) is the boundary this chapter refuses to cross — Digital Logic Design owns it, cross-referenced by name.' },
        { term: 'multiplexer', def: 'The 2-to-1 data switch: out = (s AND x) OR (NOT s AND y) — the selector s routes one of two inputs to the output, engine-verified on all eight input triples. Stacked selectors build arbitrary routing; the decoder is the dual (one input to one of many outputs).' },
        { term: 'the universal gate', def: 'A gate from which every other gate is constructible: NAND (and its mirror NOR) — the three constructions NOT from the self-NAND, AND from the double NAND, OR from the paired self-NANDs are each engine-verified. Universality is why fabrication standardizes on one gate and wires depth into breadth.' },
        { term: 'gate count', def: 'The census of gates a wiring uses: the half adder 2 (one XOR, one AND), the full adder 5 (two XOR, two AND, one OR), the XOR-from-NAND 4 — the cost metric combinational design minimizes, and the quantity 8.3\u2019s Karnaugh machinery reduces by collapsing literals into fewer gates.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — the 15-question pinned ladder                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Circuit Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Write the full input table for each of the six gates of the census (AND, OR, NOT, XOR, NAND, NOR) on the two inputs x and y — the four rows 00, 01, 10, 11 each — and read which single input pair distinguishes AND from NAND and OR from NOR.',
            solution: [
              'Lay the four input rows: (x, y) = (0, 0), (0, 1), (1, 0), (1, 1).',
              'Fill the gates: AND reads 0, 0, 0, 1; NAND 1, 1, 1, 0 — the mirror pair; OR reads 0, 1, 1, 1; NOR 1, 0, 0, 0 — the mirror pair; XOR 0, 1, 1, 0; NOT applies to a single input: 0 to 1, 1 to 0.',
              'Spot the distinguisher: AND and NAND differ exactly on (1, 1) — 1 versus 0; OR and NOR differ exactly on (0, 0) — 0 versus 1.',
              'Read the census: the mirror pairs are complements of each other (NAND = NOT AND, NOR = NOT OR), and XOR is the inequality detector between the two mirror worlds.',
            ],
            answer: 'AND: 0, 0, 0, 1; NAND: 1, 1, 1, 0; OR: 0, 1, 1, 1; NOR: 1, 0, 0, 0; XOR: 0, 1, 1, 0; NOT: 0 to 1, 1 to 0 — AND vs NAND differ only on (1, 1), OR vs NOR only on (0, 0).',
          },
          {
            q: 'The half adder on the four input pairs: give sum and carry for (0, 0), (0, 1), (1, 0), (1, 1), and read the result as a two-bit binary number each time.',
            solution: [
              'Recall the wiring: sum = x XOR y, carry = x AND y — two gates.',
              'Run (0, 0): sum 0, carry 0 — the two-bit reading 00, which is 0 + 0 = 0.',
              'Run (0, 1) and (1, 0): sum 1, carry 0 — the reading 01; one plus zero is one, both orders.',
              'Run (1, 1): sum 0, carry 1 — the reading 10, two in binary: the AND gate fires the carry that the XOR\u2019s 0 refuses to hide.',
            ],
            answer: '00 -> 00, 01 -> 01, 10 -> 01, 11 -> 10: the half adder computes two-bit binary addition of single bits — sum = XOR, carry = AND, the four-row register audited.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Verify the full adder on the flagship row x = 1, y = 1, cin = 1 by tracing every intermediate value (s1, c1, then s, c2, then the final OR), and read the answer in binary.',
            solution: [
              'First half adder on x = 1, y = 1: s1 = 1 XOR 1 = 0; c1 = 1 AND 1 = 1.',
              'Second half adder on s1 = 0, cin = 1: s = 0 XOR 1 = 1; c2 = 0 AND 1 = 0.',
              'The carry OR: cout = c1 OR c2 = 1 OR 0 = 1.',
              'Read the answer: sum 1, carry-out 1 — the pair 11, which is three in binary: 1 + 1 + 1 = 3 = 11, the flagship row.',
              'Audit with the engine\u2019s arithmetic law: (1 + 1 + 1) % 2 = 1 and (1 + 1 + 1) // 2 = 1 — the mod and the floor split the three bits into position and carry.',
            ],
            answer: 's1 = 0, c1 = 1; s = 1, c2 = 0; cout = 1 — sum 1, carry 1: the pair 11 = three, 1 + 1 + 1 in binary, the eight-row audit\u2019s flagship.',
          },
          {
            q: 'Build NOT from NAND, AND from NAND, and OR from NAND (the completeness trio), then verify each construction on all inputs.',
            solution: [
              'NOT: x NAND x — for x = 1 the pair is (1, 1), NAND gives 0; for x = 0 the pair is (0, 0), NAND gives 1: the complement, verified.',
              'AND: (x NAND y) NAND (x NAND y) — the inner NAND gives the complement of AND, the outer self-NAND complements again: verified on all four pairs, e.g. (1, 1): inner 0, outer 1.',
              'OR: (x NAND x) NAND (y NAND y) — the two self-NANDs complement x and y, the outer NAND complements the AND of the complements: by De Morgan, (x\u2019y\u2019)\u2019 = x + y, verified on all four pairs, e.g. (0, 0): inner 1 and 1, outer NAND(1, 1) = 0.',
              'Conclude: every Boolean function — a wiring of AND, OR, NOT by 8.1 — is therefore a wiring of NANDs alone: the universal gate, engine-verified trio by trio.',
            ],
            answer: 'NOT = x NAND x; AND = double NAND; OR = (x NAND x) NAND (y NAND y) — all three engine-verified on every input pair; NAND alone suffices for every Boolean function.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'THE FULL ADDER, EVERY GATE TRACED. Trace the full adder on x = 1, y = 1, cin = 1 gate by gate — both half adders and the closing OR — and audit the answer against the binary sum of three.',
            solution: [
              'Pin the inputs: x = 1, y = 1, cin = 1 — the flagship row.',
              'HALF ADDER 1 on (x, y) = (1, 1): s1 = 1 XOR 1 = 0, c1 = 1 AND 1 = 1 — the first two gates fire.',
              'HALF ADDER 2 on (s1, cin) = (0, 1): s = 0 XOR 1 = 1, c2 = 0 AND 1 = 0 — the next two gates.',
              'The closing OR gate: cout = c1 OR c2 = 1 OR 0 = 1 — the fifth gate.',
              'Audit: the outputs (sum, cout) = (1, 1) — the reading 11 = three = 1 + 1 + 1; every gate\u2019s value on the figure matches this walk, and the arithmetic law (3 % 2, 3 // 2) = (1, 1) confirms.',
            ],
            answer: 's1 = 0, c1 = 1; s = 1, c2 = 0; cout = 1 — the five-gate trace ends at (sum, carry) = (1, 1) = 11 in binary, three audited as 1 + 1 + 1.',
            figures: [
              {
                caption: 'The full adder on x = 1, y = 1, cin = 1 with every gate traced: half adder 1 emits s1 = 0, c1 = 1; half adder 2 emits s = 1, c2 = 0; the closing OR emits cout = 1 — the reading 11, three in binary.',
                svg: dm802S1(),
              },
            ],
          },
          {
            q: 'XOR FROM FOUR NANDS. Trace the four-NAND construction of XOR on x = 0, y = 1 (each intermediate labelled t, u, v) and verify the output equals 1 — the inequality detector, built entirely from the universal gate.',
            solution: [
              'Fix the construction: t = x NAND y; u = x NAND t; v = y NAND t; out = u NAND v.',
              'Run x = 0, y = 1: t = NAND(0, 1) = 1.',
              'Then u = NAND(x, t) = NAND(0, 1) = 1; v = NAND(y, t) = NAND(1, 1) = 0.',
              'Close: out = NAND(u, v) = NAND(1, 0) = 1 — and XOR(0, 1) = 1: the construction verified on this row.',
              'Audit the other three rows by the same walk: (0, 0) gives t = 1, u = 1, v = 1, out = 0; (1, 0) mirrors the traced row to 1; (1, 1) gives t = 0, u = 1, v = 1, out = 0 — the XOR table entire, four NAND gates each.',
            ],
            answer: 'On (0, 1): t = 1, u = 1, v = 0, out = NAND(1, 0) = 1 = XOR(0, 1) — verified; the other three rows audit the same way, the whole XOR table built from four NANDs.',
            figures: [
              {
                caption: 'XOR from four NAND gates traced on x = 0, y = 1: t = x NAND y = 1, u = x NAND t = 1, v = y NAND t = 0, out = u NAND v = 1 — the inequality detector built entirely from the universal gate.',
                svg: dm802S2(),
              },
            ],
          },
          {
            q: 'THE TWO-BIT RIPPLE ON 01 + 1. Walk the two-position ripple carry adder computing 01 + 1 (a one plus a one at position 0, a zero at position 1): trace the position-0 full adder, the carry into position 1, and the final three-bit answer.',
            solution: [
              'Position 0: a0 = 1, b0 = 1, c0 = 0 — the full adder gives s0 = 1 XOR 1 XOR 0 = 0, c1 = 1 (since 1 AND 1 = 1); the row reads 1 + 1 + 0 = 2 = 10.',
              'The carry ripples: c1 = 1 feeds position 1.',
              'Position 1: a1 = 0, b1 = 0, cin = 1 — s1 = 0 XOR 0 XOR 1 = 1, c2 = 0 AND 0 OR 1 AND (0 XOR 0)... audit: (0 + 0 + 1) = 1, so s1 = 1, c2 = 0.',
              'Read the answer: c2 s1 s0 = 010 — and 01 + 1 = 1 + 1 = 2 = 010 in binary, the two-bit ripple audited.',
              'Contrast the pinned register: 11 + 1 = 100 needs the carry to ripple TWICE — one more position, one more gate-delay: the ripple\u2019s honest cost.',
            ],
            answer: 'Position 0: 1 + 1 + 0 = 10 (s0 = 0, carry 1); position 1: 0 + 0 + 1 = 01 (s1 = 1, carry 0) — the answer 010 = two, and the ripple carried once; the 11 + 1 = 100 register ripples twice.',
            figures: [
              {
                caption: 'The two-bit ripple on 01 + 1: position 0 computes 1 + 1 + 0 = 10 (sum 0, carry 1), the carry ripples into position 1, which computes 0 + 0 + 1 = 01 — the final answer 010, two in binary, the carry walked once.',
                svg: dm802S3(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'GATE-style. A full adder receives x = 1, y = 0, cin = 1. Without drawing, give sum and carry-out, and justify each from the formulas.',
            solution: [
              'Compute the sum: s = x XOR y XOR cin = 1 XOR 0 XOR 1 — the parity of three bits with two 1s: 0.',
              'Compute the carry: cout = (x AND y) OR (cin AND (x XOR y)) = (1 AND 0) OR (1 AND (1 XOR 0)) = 0 OR (1 AND 1) = 1.',
              'Audit arithmetically: 1 + 0 + 1 = 2 — (2 % 2, 2 // 2) = (0, 1): sum 0, carry 1.',
              'Read: the outputs (0, 1) — the reading 10, two in binary, and every route (formulas, audit) agrees.',
            ],
            answer: 'sum = 0 (the parity of 1, 0, 1), carry-out = 1 ((x AND y) = 0 but cin AND (x XOR y) = 1): the pair 10 = two, audited as (1 + 0 + 1) % 2 and // 2.',
          },
          {
            q: 'GATE-style. A circuit builder has ONLY NAND gates. Give the NAND-only wiring of OR and of NOT (with intermediate signals named), and count the NANDs each requires.',
            solution: [
              'NOT from NAND: join the inputs — x NAND x; ONE gate per complement.',
              'OR from NAND: complement each input separately (x NAND x, y NAND y — two gates), then NAND the results: (x NAND x) NAND (y NAND y) — one more gate; THREE gates total.',
              'Justify from De Morgan: (x\u2019 \u22c5 y\u2019)\u2019 = x + y — the wiring IS the law in silicon.',
              'Verify on (0, 0): inner 1, 1; outer NAND(1, 1) = 0 = OR(0, 0); on (1, 0): inner 0, 1; outer NAND(0, 1) = 1 — the table holds.',
            ],
            answer: 'NOT = x NAND x (one gate); OR = (x NAND x) NAND (y NAND y) (three gates) — De Morgan wired, verified on all four input pairs.',
          },
          {
            q: 'GATE-style. The 2-to-1 multiplexer: out = (s AND x) OR (NOT s AND y). Give the output on all eight input triples (s, x, y), and confirm the switch reads: out = x when s = 1, out = y when s = 0.',
            solution: [
              'Fix the wiring: the selector s gates x, its complement gates y, an OR merges the rails.',
              'Run s = 1: the rail (s AND x) carries x, the rail (NOT s AND y) = (0 AND y) = 0 — out = x, for both x = 0 and x = 1 (four of the eight rows: 100 -> 0, 101 -> 1).',
              'Run s = 0: the x-rail dies, the y-rail carries y — out = y, for both values of y (the rows 000 -> 0, 001 -> 1, 010 -> 0, 011 -> 1).',
              'Read the census: out = x on rows with s = 1, out = y on rows with s = 0 — the data switch verified on all eight triples, exactly the engine\u2019s audit.',
            ],
            answer: 'out = x when s = 1 (rows 100, 101 give 0, 1) and out = y when s = 0 (rows 000, 001, 010, 011 give 0, 1, 0, 1) — the switch verified on all eight input triples.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Prove the full adder\u2019s two formulas correct by the eight-row audit AND by the algebra: sum = x XOR y XOR cin is the parity of the three bits, carry-out is the majority — show the majority reading of xy + cin(x XOR y).',
            solution: [
              'Lay the audit: for each of the eight (x, y, cin) rows, (sum, cout) = ((x + y + cin) % 2, (x + y + cin) // 2) — the engine\u2019s arithmetic law, verified row by row.',
              'Read the sum as parity: x XOR y XOR cin = 1 exactly when an odd number of the three bits is 1 — which is exactly when x + y + cin is odd, the % 2.',
              'Read the carry as majority: cout = xy + cin(x XOR y) — the term xy fires when x and y both carry 1; the term cin(x XOR y) fires when cin is 1 and exactly one of x, y joins it: two 1s among the three in either case — the majority.',
              'Close the algebra: two 1s among three bits is exactly x + y + cin \u2265 2, which is exactly the // 2 floor being 1 — the parity-plus-majority pair IS the mod-and-floor audit.',
            ],
            answer: 'Sum = parity of the three bits (the % 2), carry-out = majority of the three bits (the // 2): the term xy fires on two 1s from x, y; the term cin(x XOR y) on two 1s including cin — together exactly the rows with x + y + cin \u2265 2, the eight-row audit algebraized.',
          },
          {
            q: 'Design a two-bit ripple adder for a1 a0 + b1 b0 + nothing (no carry in), give the gate census (full adders and their five gates), and run it on 11 + 11 = 110 — the flagship two-bit addition.',
            solution: [
              'Fix the shape: position 0 a full adder on (a0, b0, 0) — cin = 0; position 1 a full adder on (a1, b1, c1); the outputs s0, s1, c2 read c2 s1 s0.',
              'Count: two full adders, each 2 XOR + 2 AND + 1 OR — 10 gates total for the two-bit sum (a half adder could replace the position-0 adder since cin = 0, saving 3 gates: the honest optimization).',
              'Run 11 + 11: position 0 computes 1 + 1 + 0 = 10: s0 = 0, c1 = 1.',
              'Position 1 computes 1 + 1 + 1 = 11: s1 = 1, c2 = 1 — the carry rippled once.',
              'Read the answer: c2 s1 s0 = 110 — and three plus three is six = 110 in binary: the ripple audited on its widest register.',
            ],
            answer: 'Two full adders (10 gates; a half adder at position 0 saves 3); 11 + 11 runs position 0 to 10 (s0 = 0, c1 = 1) and position 1 to 11 (s1 = 1, c2 = 1) — the answer 110 = six, the ripple audited.',
          },
          {
            q: 'The abstraction ladder, priced: a two-input gate is 2 to 6 transistors; a full adder is 5 gates; an ALU is thousands of adders and muxes; a CPU is billions of transistors — write the honest ladder paragraph the chapter\u2019s census claims, naming which layer this lesson owns and which layers the CS shelf owns.',
            solution: [
              'Fix the base: the NAND gate, a handful of transistors — physics, owned by nobody in this library (the device-level ground is electrical engineering\u2019s).',
              'This lesson owns the wiring laws of the first two rungs: gates into adders and muxes — the combinational layer, 8.1\u2019s algebra running in silicon.',
              'Computer Organization owns the datapath rung: adders into ALUs, muxes into register files, the ripple\u2019s lookahead repair.',
              'Digital Logic Design owns the boundary rung: where combinational meets sequential — flip-flops, clocks, the state that this chapter refuses to cross into.',
              'The honest census: this lesson\u2019s five-gate full adder is the atom the whole ladder stands on — every CPU addition, however wide, is this lesson\u2019s machine chained.',
            ],
            answer: 'The ladder: transistors (device physics) to gates (this lesson\u2019s census) to adders and muxes (this lesson\u2019s wirings) to ALUs and datapaths (Computer Organization) to CPUs — with the sequential boundary (flip-flops, clocks) owned by Digital Logic Design; the full adder is the atom the ladder stands on.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'RESEARCH. Prove the full adder\u2019s correctness formally: sum = x XOR y XOR cin and carry-out = (x AND y) OR (cin AND (x XOR y)) satisfy, on every input triple, (2 cout + s) = x + y + cin — by the eight-row audit AND by an algebraic argument on the bit cases.',
            solution: [
              'Set up the claim: the outputs reconstitute the integer sum — 2cout + s = x + y + cin over all eight rows.',
              'Run the audit: for each triple, s = (x + y + cin) % 2 by the parity reading of the double XOR; cout = (x + y + cin) // 2 by the majority reading; so 2cout + s = 2((x + y + cin) // 2) + ((x + y + cin) % 2) = x + y + cin — the divmod identity, row by row.',
              'Algebraize, case by case on the count of 1s: with zero 1s, s = 0, cout = 0 (all ANDs dead); with one 1, exactly one XOR-live path, s = 1, cout = 0; with two 1s, the parity dies (s = 0) and either xy or cin(x XOR y) fires (cout = 1); with three 1s, the parity lives (s = 1) and both carry terms fire (cout = 1) — the four counts give 0, 1, 2, 3 exactly.',
              'Conclude: the eight-row audit and the four-case algebra prove the same identity — the adder is binary addition, both by exhaustion and by structure.',
            ],
            answer: '2cout + s = x + y + cin on every triple: the parity/majority split of the outputs IS the divmod of the count of 1s — audited row by row and algebraized by the four cases (zero, one, two, three 1s), both proofs landing on the same identity.',
          },
          {
            q: 'RESEARCH. Prove NAND completeness formally: every Boolean function f(x1, ..., xn) is a NAND-wiring — the three constructions plus the DNF argument.',
            solution: [
              'Bank the three constructions: NOT x = x NAND x (the pair (x, x) is 11 exactly when x = 1, so the NAND reads 0 exactly then); AND: double NAND — the inner complements, the outer re-complements; OR: (x NAND x) NAND (y NAND y) — De Morgan\u2019s (x\u2019y\u2019)\u2019 = x + y in silicon, each verified on all four input pairs.',
              'Recall the DNF theorem: every Boolean function is a disjunction of minterms (8.1\u2019s canonical form) — each minterm is an AND of literals, the disjunction is a chain of ORs.',
              'Compile the DNF: each literal is a NOT (one NAND), each minterm is an AND of literals (the double-NAND construction per pair), the disjunction is a tree of ORs (the three-gate construction per pair) — every connective of the DNF has a NAND wiring.',
              'Conclude by composition: wirings compose (a NAND-wiring of NAND-wirings is a NAND-wiring), so the compiled circuit computes f using NAND gates only — completeness proved; the cost honestly noted: the DNF compilation is exponential in the worst case, which is why minimization (8.3) matters.',
            ],
            answer: 'NOT, AND, OR are each NAND-buildable (the engine-verified trio); every Boolean function owns a DNF over those three connectives; compiling the DNF term by term yields a NAND-wiring, and wirings compose — hence NAND alone computes every Boolean function, completeness proved (with the exponential DNF cost the honest footnote that motivates 8.3).',
          },
        ] },
      ],
    },
  ],
}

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
  p.push(dm803Halo(277, 240, 'the Gray cycle 00, 01, 11, 10 — every neighbouring pair (and the seam) differs in exactly one bit', 8.5, dm803c.orange, 'middle', '700'))
  p.push(dm803KGrid(ox, oy, cw, ch, ['0', '1'], dm803Gray, 'x', 'yz',
    (r, c) => 'm' + dm803M3(r, c), undefined,
    (r, c) => {
      const m = dm803M3(r, c)
      return String(m >> 2) + String((m >> 1) & 1) + String(m & 1)
    }))
  p.push(dm803Arrow(112, 131, 112, 163, dm803c.teal, 2, '', true))
  p.push(dm803Txt(103, 150, '1 bit', 8, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(277, 258, 'every cell is one minterm — the map is the truth table, folded', 9.5, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(277, 276, 'row x = 0: m0 m1 m3 m2 · row x = 1: m4 m5 m7 m6', 9, dm803c.mid, 'middle', '600'))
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
  p.push(dm803Txt(380, 334, 'the Gray axes 00, 01, 11, 10 replace the counting order — in the counting order, 01 and 10 would be neighbours differing in two bits, and the eye would lose the merge', 8.94, dm803c.tealInk, 'middle'))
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
  p.push(dm803Halo(277, 254, 'm7 wears all three rings', 8.0, dm803c.red, 'middle', '700'))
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
  p.push(dm803Txt(380, 364, 'why not one big group: the four ON cells form no rectangle — m3 sits alone in the top row — so the best legal groups are the three pairs, and the three pairs overlap at m7', 8.69, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 380, 'the overlap is legal and necessary: dropping any pair uncovers a cell — m3, m5 and m6 are each covered exactly once, m7 three times — so all three terms must stay', 8.95, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 396, 'the engine certified the census before the prose: seven implicants, the minimum-literal DNF at exactly six, the minimum term count at three — the map\u2019s visual answer is the true minimum', 8.0, dm803c.tealInk, 'middle'))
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
  p.push(dm803Txt(638, 318, 'they differ in y alone: a legal pair through the seam', 8.0, dm803c.ink, 'middle', '600'))
  p.push(dm803Txt(638, 332, '— the cylinder the flat drawing cannot show', 8.5, dm803c.ink, 'middle', '600'))
  // census strip
  p.push(dm803Rect(24, 360, 712, 58, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 378, 'the wrap-around register: m0 + m2 = x′z′ and m4 + m6 = xz′ — pairs through the seam, legal because Gray order makes the outer columns differ in exactly one bit', 9.21, dm803c.ink, 'middle', '700'))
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
  p.push(dm803Halo(210, 188, 'NOT: {a}′ = {b}', 8.0, dm803c.red, 'middle', '700'))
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
  p.push(dm803Txt(380, 374, 'the four elements ∅, {a}, {b}, {a, b} under ∪, ∩, ′ satisfy every law 8.1 audited on bits — identity, both distributives, both absorptions, De Morgan both directions', 9.3, dm803c.ink, 'middle', '700'))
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
  p.push(dm803Txt(330, 56, 'THE MAP — THE THREE PRIME PAIRS', 10, dm803c.tealInk, 'middle', '700'))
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
  p.push(dm803Txt(380, 294, 'the census the engine ran: every product term over x, y, z — each variable absent, positive or negated, 27 candidates — screened, and exactly 7 imply the function', 9.12, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 310, 'the three primes cover m6 + m7, m5 + m7, m3 + m7 — the union is all four ON cells, with m7 triply covered and every other ON cell exactly once', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 326.1, 'the certificate: the minimum-literal DNF uses exactly 6 literals and the minimum term count is 3 — the engine', 8.0, dm803c.tealInk, 'middle'),
  dm803Txt(380, 336.6, 'tested every DNF buildable from the seven implicants, one to five terms, and none cheaper exists', 8.0, dm803c.tealInk, 'middle'))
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
  p.push(dm803Txt(259, 252, 'the two pairs sit apart: no rectangle — even through the seam — holds all four ON cells', 9, dm803c.mid, 'middle', '600'))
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
  p.push(dm803Txt(400, 180, 'THE WASTEFUL VARIANT — sx + s′y + xy:', 8.0, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Txt(400, 192, 'THE THIRD AND GATE BUYS NOTHING', 8.0, dm803c.tealInk, 'middle', '700'))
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
  p.push(dm803Txt(221, 220, 'CONSENSUS — ABSORBED', 8.0, dm803c.red, 'middle', '700'))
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
  p.push(dm803Txt(460, 246, 'out — identical on all', 8.51, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(460, 258, 'eight (s, x, y) triples', 8.51, dm803c.ink, 'middle', '700'))
  p.push(dm803Badge(620, 248, '5 GATES — ONE OF THEM WASTED', dm803c.panel2, dm803c.red, dm803c.red, 9))
  // census strip
  p.push(dm803Rect(24, 318, 712, 52, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 336, 'the consensus theorem names the waste: xy is the consensus of sx and s′y (drop the opposed pair s, s′) — sx + s′y + xy = sx + s′y, on all eight input triples', 9.5, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 352, 'the honest formula is already minimal: delete sx and the input (s, x, y) = (1, 1, 0) reads 0 instead of 1; delete s′y and (0, 0, 1) reads 0 instead of 1 — 8.2\u2019s register stands', 8.91, dm803c.tealInk, 'middle'))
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
  p.push(dm803Txt(380, 330, 'the method: plot the ON cells, find the primes, mark the essentials (a cell only one prime covers), then audit — here the essentials already cover every cell, so the third prime stays on the shelf', 8.0, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 346, 'a prime implicant need not be used: xz is a largest legal group, yet the minimal cover leaves it out — the cover problem, not the grouping problem, is where the choice lives', 8.63, dm803c.tealInk, 'middle'))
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
  p.push(dm803Rect(24, 34, 470, 322, 10, dm803c.panel, 0.4, dm803c.sep, 1.6))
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
  p.push(dm803Halo(ox + 2 * cw, oy + 4 * ch + 18, 'row wrap 00 with 10 — the x′y′ quad', 8.5, dm803c.green, 'middle', '700'))
  p.push(dm803Halo(ox + 2 * cw, oy + 4 * ch + 32, 'the corners — x′z′, wrap both ways', 8.5, dm803c.tealInk, 'middle', '700'))
  p.push(dm803Halo(ox + 3.5 * cw + 10, oy + ch, 'w′yz′', 8.5, dm803c.orange, 'start', '700'))
  // right panel — the primes
  p.push(dm803Rect(510, 34, 226, 322, 10, dm803c.white, 0.9, dm803c.sep, 1.6))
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
  p.push(dm803Rect(24, 372, 712, 50, 8, dm803c.panel2, 0.9, dm803c.amber, 1.8))
  p.push(dm803Txt(380, 390, 'the row wrap pairs the top edge with the bottom: rows 00 and 10 differ in w alone, so the x′y′ quad is legal — and the four corners are one group, wrapping both directions at once', 8.31, dm803c.ink, 'middle', '700'))
  p.push(dm803Txt(380, 406, 'every prime is essential — each owns a cell no other prime covers — so the cover is forced: F = x′y′ + x′z′ + w′yz′; check m1 (0001): x′y′ = 1, and m4 (0100): all three terms 0', 8.66, dm803c.tealInk, 'middle'))
  return dm803Svg(760, 434, title, desc, p)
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

export const chapter8: Chapter = {
  number: 8,
  slug: 'boolean-algebra-and-circuits',
  title: 'Boolean Algebra and Logic Circuits',
  summary:
    'The two-valued world: Boolean expressions and their algebra, truth-functional completeness, logic gates and combinational circuits, minimization (Karnaugh maps), and the honest note that this is Mathematical Logic’s propositional calculus wearing silicon — the computer-science doorstep in its most concrete form.',
  status: 'complete',
  lessons: [lessonDm801, lessonDm802, lessonDm803],
}
