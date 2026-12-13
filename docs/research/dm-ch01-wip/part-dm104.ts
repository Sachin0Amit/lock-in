import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm104 seat:     */
/* green-ink / teal / amber family with orange and red verdict          */
/* accents, the proof-technique hues; every hex pinned by the spec,    */
/* the cross-seat collision law honored — dm104c, never a bare dm)    */
/* ------------------------------------------------------------------ */
const dm104c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, direct route
  teal: '#0d9488', // vivid teal — contrapositive route, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, witnesses, the descent
  red: '#dc2626', // vivid red — warnings, verdicts, the contradiction
  panel: '#d1fae5', // emerald tinted fill
  panel2: '#fef3c7', // amber tinted fill
  panel3: '#ffedd5', // orange tinted fill
  sep: '#ccfbf1', // teal-100 separators, band fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const dm104f = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm104 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212, no bare < in text content — &lt; where a less-than must     */
/* appear; the halo variant strokes white BEHIND the glyph via         */
/* paint-order, never white fill + white stroke on the same text)      */
/* ------------------------------------------------------------------ */
const dm104Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm104c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${dm104f}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm104Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm104c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${dm104f}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm104c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm104Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm104c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm104Dot = (x: number, y: number, color = dm104c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm104Circ = (cx: number, cy: number, r: number, color = dm104c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm104Disc = (
  cx: number, cy: number, r: number, fill: string, fillOp: number,
  stroke: string, w = 2.4,
): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}"/>`

const dm104Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm104Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** rounded label chip with centered text — the T/F verdict workhorse */
const dm104Chip = (
  x: number, y: number, w: number, h: number, label: string,
  fill: string, stroke: string, color = dm104c.ink, size = 12,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(Math.min(w, h) / 4).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` +
  dm104Txt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '700')

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit on
 * white, colour carried by the RING, never by the digit */
const dm104Badge = (x: number, y: number, s: string, ring = dm104c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm104c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${dm104f}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** arrowhead triangle at (x, y) pointing along the unit (ux, uy) */
const dm104Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with a head at the far end (both = a head at the near end too) */
const dm104Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm104c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm104Line(sx, sy, ex, ey, color, w, dash) + dm104Head(x2, y2, ux, uy, color) +
    (both ? dm104Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm104Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* the dm104 truth engine — every T and F on every figure below is     */
/* computed by these functions, never typed by hand (pins_dm1.py)      */
/* ------------------------------------------------------------------ */
const dm104Rows: Array<[boolean, boolean]> = [
  [true, true], [true, false], [false, true], [false, false],
]
const dm104TF = (b: boolean): string => (b ? 'T' : 'F')
const dm104Not = (p: boolean): boolean => !p
const dm104Imp = (p: boolean, q: boolean): boolean => !p || q
const dm104And = (p: boolean, q: boolean): boolean => p && q
/** the four columns of the four-way census, computed once, used everywhere */
const dm104Orig = dm104Rows.map(([p, q]) => dm104Imp(p, q))
const dm104Conv = dm104Rows.map(([p, q]) => dm104Imp(q, p))
const dm104Inv = dm104Rows.map(([p, q]) => dm104Imp(dm104Not(p), dm104Not(q)))
const dm104Contra = dm104Rows.map(([p, q]) => dm104Imp(dm104Not(q), dm104Not(p)))
const dm104RowName = (p: boolean, q: boolean): string =>
  `(${dm104TF(p)}, ${dm104TF(q)})`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the four-way compass: the two equivalence classes  */
/* boxed (original + contrapositive left, converse + inverse right),   */
/* the row spine through the middle carrying green agreement marks on  */
/* rows 1 and 4 and red disagreement marks on rows 2 and 3 — every T/F  */
/* computed by the truth engine above                                  */
/* ------------------------------------------------------------------ */
const dm104F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE FOUR-WAY COMPASS — TWO EQUIVALENCE CLASSES, TWO DISAGREEMENT ROWS', 13, dm104c.ink, 'middle', '700'))
  const rowY = [132, 196, 260, 324]
  // the two equivalence-class panels
  parts.push(dm104Rect(156, 84, 178, 268, dm104c.panel, 0.5, dm104c.green, 2.2))
  parts.push(dm104Rect(438, 84, 178, 268, dm104c.sep, 0.6, dm104c.teal, 2.2))
  parts.push(dm104Txt(245, 100, 'CLASS A — EQUIVALENT', 11.5, dm104c.ink, 'middle', '700'))
  parts.push(dm104Txt(527, 100, 'CLASS B — EQUIVALENT', 11.5, dm104c.tealInk, 'middle', '700'))
  // column headers
  parts.push(dm104Txt(200, 122, 'p → q', 12, dm104c.green, 'middle', '700'))
  parts.push(dm104Txt(290, 122, '¬q → ¬p', 12, dm104c.green, 'middle', '700'))
  parts.push(dm104Txt(470, 122, 'q → p', 12, dm104c.tealInk, 'middle', '700'))
  parts.push(dm104Txt(560, 122, '¬p → ¬q', 12, dm104c.tealInk, 'middle', '700'))
  // the row spine: census chips down the middle
  dm104Rows.forEach(([p, q], i) => {
    parts.push(dm104Chip(348, rowY[i] - 15, 64, 30, dm104RowName(p, q), dm104c.paper, dm104c.ink, dm104c.ink, 12))
    // class A chips: original + contrapositive (computed)
    parts.push(dm104Chip(168, rowY[i] - 16, 56, 32, dm104TF(dm104Orig[i]), dm104Orig[i] ? dm104c.panel : dm104c.panel3, dm104Orig[i] ? dm104c.green : dm104c.red, dm104Orig[i] ? dm104c.ink : dm104c.red, 13))
    parts.push(dm104Chip(258, rowY[i] - 16, 56, 32, dm104TF(dm104Contra[i]), dm104Contra[i] ? dm104c.panel : dm104c.panel3, dm104Contra[i] ? dm104c.green : dm104c.red, dm104Contra[i] ? dm104c.ink : dm104c.red, 13))
    // class B chips: converse + inverse (computed)
    parts.push(dm104Chip(448, rowY[i] - 16, 56, 32, dm104TF(dm104Conv[i]), dm104Conv[i] ? dm104c.sep : dm104c.panel3, dm104Conv[i] ? dm104c.teal : dm104c.red, dm104Conv[i] ? dm104c.tealInk : dm104c.red, 13))
    parts.push(dm104Chip(538, rowY[i] - 16, 56, 32, dm104TF(dm104Inv[i]), dm104Inv[i] ? dm104c.sep : dm104c.panel3, dm104Inv[i] ? dm104c.teal : dm104c.red, dm104Inv[i] ? dm104c.tealInk : dm104c.red, 13))
    // the row-to-row comparison marks in the middle corridor
    if (dm104Orig[i] === dm104Conv[i]) {
      parts.push(dm104Line(336, rowY[i], 436, rowY[i], dm104c.green, 2, '5 4'))
      parts.push(dm104Halo(386, rowY[i] + 4, '≡', 15, dm104c.green, 'middle', '700'))
    } else {
      parts.push(dm104Line(336, rowY[i], 436, rowY[i], dm104c.red, 2.4, '5 4'))
      parts.push(dm104Halo(386, rowY[i] + 5, '≠', 15, dm104c.red, 'middle', '700'))
    }
  })
  // the disagreement rows ringed in red at the spine
  parts.push(dm104Circ(380, 196, 22, dm104c.red, 2.2, '4 3'))
  parts.push(dm104Circ(380, 260, 22, dm104c.red, 2.2, '4 3'))
  // verdict chips under each class
  parts.push(dm104Chip(157, 366, 176, 34, 'agree on ALL four rows', dm104c.panel, dm104c.green, dm104c.ink, 12))
  parts.push(dm104Chip(439, 366, 176, 34, 'agree on ALL four rows', dm104c.sep, dm104c.teal, dm104c.tealInk, 12))
  // footnotes
  parts.push(dm104Txt(380, 424, 'every T and F above is computed by the lesson\u2019s own truth engine — the columns never hand-typed; class A reads T, F, T, T and class B reads T, T, F, T', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 440, 'the red rings are the disagreement rows (T, F) and (F, T): the original and the converse part company exactly there, nowhere else', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 456, 'proving any member of a class proves every member; proving a member of one class proves NOTHING about the other — the trap of section (ii)', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 466, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the three-costume flowchart: three horizontal      */
/* lanes, each an ASSUME box on the left, a route of arrows through     */
/* the middle, and a CONCLUDE box on the right; the contradiction      */
/* lane passes through the red impossibility node                      */
/* ------------------------------------------------------------------ */
const dm104F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE THREE COSTUMES — ONE GOAL, THREE ROUTES THROUGH THE CENSUS', 13, dm104c.ink, 'middle', '700'))
  const laneY = [136, 268, 400]
  const laneName = ['COSTUME 1 — DIRECT', 'COSTUME 2 — CONTRAPOSITIVE', 'COSTUME 3 — CONTRADICTION']
  const assume = ['ASSUME  p', 'ASSUME  ¬q', 'ASSUME  ¬(the goal)']
  const assumeSub = ['the premise, free', 'the negated conclusion', 'the goal is FALSE']
  const conclude = ['CONCLUDE  q', 'CONCLUDE  ¬p', 'CONCLUDE  the goal']
  const route = ['march forward: derive, derive, derive', 'march backward: the equivalence does the turn', 'chase until something impossible turns up']
  for (let i = 0; i < 3; i++) {
    const y = laneY[i]
    parts.push(dm104Txt(148, y - 46, laneName[i], 12.5, [dm104c.green, dm104c.tealInk, dm104c.orange][i], 'middle', '700'))
    // assume box
    parts.push(dm104Rect(56, y - 30, 184, 60, dm104c.paper, 1, [dm104c.green, dm104c.teal, dm104c.orange][i], 2.6))
    parts.push(dm104Txt(148, y - 6, assume[i], 13.5, dm104c.ink, 'middle', '700'))
    parts.push(dm104Txt(148, y + 15, assumeSub[i], 10.5, dm104c.mid, 'middle', '600'))
    // conclude box
    parts.push(dm104Rect(536, y - 30, 168, 60, dm104c.paper, 1, [dm104c.green, dm104c.teal, dm104c.orange][i], 2.6))
    parts.push(dm104Txt(620, y - 6, conclude[i], 13.5, dm104c.ink, 'middle', '700'))
    parts.push(dm104Badge(516, y, `${i + 1}`, [dm104c.green, dm104c.teal, dm104c.orange][i]))
  }
  // lanes 1 and 2: single forward routes
  parts.push(dm104Arrow(244, laneY[0], 530, laneY[0], dm104c.green, 2.6))
  parts.push(dm104Txt(386, laneY[0] - 12, route[0], 11, dm104c.green, 'middle', '700'))
  parts.push(dm104Arrow(244, laneY[1], 530, laneY[1], dm104c.teal, 2.6))
  parts.push(dm104Txt(386, laneY[1] - 12, route[1], 11, dm104c.tealInk, 'middle', '700'))
  // lane 3: through the red impossibility node
  parts.push(dm104Arrow(244, laneY[2], 330, laneY[2], dm104c.orange, 2.6))
  parts.push(dm104Chip(336, laneY[2] - 26, 168, 52, 'P ∧ ¬P — IMPOSSIBLE', dm104c.panel3, dm104c.red, dm104c.red, 12.5))
  parts.push(dm104Arrow(504, laneY[2], 530, laneY[2], dm104c.orange, 2.6))
  parts.push(dm104Txt(286, laneY[2] - 36, route[2], 10.5, dm104c.orange, 'middle', '700'))
  parts.push(dm104Txt(386, laneY[2] + 42, 'the negation of the goal detonates — nothing true can entail the impossible', 10.5, dm104c.mid, 'middle', '600'))
  // the census reading of each costume
  parts.push(dm104Txt(380, 462, 'costume 1 rules out the leak row (T, F) by marching from p; costume 2 rules it out by marching backward from ¬q; costume 3 assumes the row exists and burns the whole table down', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 478, 'the costumes are interchangeable in power — a provable statement is provable in each — the choice is made for the richness of the assumption, never for the truth', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 488, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the parity machine: one input, two lanes; the     */
/* even lane squaring to an even square, the odd lane carrying the     */
/* (2k+1)² expansion box and its regrouped twin; the three pinned      */
/* odd witnesses, the even witness and the census pair all computed    */
/* in code                                                             */
/* ------------------------------------------------------------------ */
const dm104F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE PARITY MACHINE — THE SQUARE INHERITS THE PARITY OF ITS BASE', 13, dm104c.ink, 'middle', '700'))
  // the even lane
  parts.push(dm104Txt(275, 60, 'THE EVEN LANE', 11.5, dm104c.green, 'middle', '700'))
  parts.push(dm104Chip(210, 74, 130, 38, 'n = 2k', dm104c.paper, dm104c.green, dm104c.ink, 13))
  parts.push(dm104Chip(368, 74, 160, 38, 'n² = (2k)² = 4k²', dm104c.paper, dm104c.green, dm104c.ink, 12.5))
  parts.push(dm104Chip(556, 74, 160, 38, 'n² = 2(2k²) — EVEN', dm104c.panel, dm104c.green, dm104c.ink, 12))
  parts.push(dm104Arrow(340, 93, 368, 93, dm104c.green))
  parts.push(dm104Arrow(528, 93, 556, 93, dm104c.green))
  // the even-square witness, computed
  const evBase = 2 * 6
  const evSq = evBase * evBase
  parts.push(dm104Chip(400, 124, 316, 34, `the even-square witness k = 6: ${evBase}² = ${evSq} = 2·${evSq / 2}`, dm104c.sep, dm104c.green, dm104c.tealInk, 12))
  // the input hopper and the parity splitter
  parts.push(dm104Chip(48, 222, 120, 40, 'n — an integer', dm104c.paper, dm104c.ink, dm104c.ink, 12))
  parts.push(dm104Arrow(170, 230, 206, 100, dm104c.mid, 2, '5 4'))
  parts.push(dm104Arrow(170, 254, 206, 310, dm104c.mid, 2, '5 4'))
  parts.push(dm104Txt(214, 172, 'which parity?', 10.5, dm104c.mid, 'middle', '700'))
  // the odd lane
  parts.push(dm104Txt(275, 276, 'THE ODD LANE', 11.5, dm104c.orange, 'middle', '700'))
  parts.push(dm104Chip(210, 290, 130, 38, 'n = 2k + 1', dm104c.paper, dm104c.orange, dm104c.ink, 13))
  parts.push(dm104Chip(368, 290, 160, 38, '(2k+1)² = 4k² + 4k + 1', dm104c.panel2, dm104c.amber, dm104c.ink, 11.5))
  parts.push(dm104Chip(556, 290, 160, 38, 'n² = 2(2k²+2k) + 1 — ODD', dm104c.panel3, dm104c.orange, dm104c.ink, 11))
  parts.push(dm104Arrow(340, 309, 368, 309, dm104c.orange))
  parts.push(dm104Arrow(528, 309, 556, 309, dm104c.orange))
  parts.push(dm104Txt(448, 342, 'expand', 10.5, dm104c.amber, 'middle', '700'))
  parts.push(dm104Txt(636, 342, 'regroup — the 2 comes out front', 10.5, dm104c.amber, 'middle', '700'))
  // the three pinned odd witnesses, computed
  const oddKs = [1, 4, 10]
  oddKs.forEach((k, i) => {
    const n = 2 * k + 1
    const sq = n * n
    const half = 2 * k * k + 2 * k
    parts.push(dm104Chip(48 + i * 240, 354, 224, 34, `k = ${k}: ${n}² = ${sq} = 2·${half} + 1`, dm104c.paper, dm104c.amber, dm104c.ink, 11.5))
  })
  // the census pair, computed
  const sixSq = 6 * 6
  const sevenSq = 7 * 7
  parts.push(dm104Chip(120, 400, 520, 36, `the census pair: 6² = ${sixSq} EVEN (6 even), 7² = ${sevenSq} ODD (7 odd)`, dm104c.panel, dm104c.ink, dm104c.ink, 12))
  // footnotes
  parts.push(dm104Txt(380, 458, 'the odd lane is the contrapositive costume at work: from “n² even → n even” the march moves to “n odd → n² odd”, where the form 2k + 1 is fuel for algebra', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 474, 'the expansion (2k+1)² = 4k² + 4k + 1 is the load-bearing rung: both middle terms are even, so the pair factors as 2(2k² + 2k) and the square is 2·(integer) + 1 — odd', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 490, 'the census pair is an audit, not a proof — the lemma proves the lane for EVERY integer at once; 1.1’s law recalled: verification is never proof', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 500, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the square-root-two ladder: nine rungs descending  */
/* from the lowest-terms assumption to the both-even contradiction     */
/* stamp, badges numbering the rungs, the descent rung flagged, the     */
/* borrowed parity lemma braced on the left                            */
/* ------------------------------------------------------------------ */
const dm104F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE √2 LADDER — NINE RUNGS DOWN TO THE CONTRADICTION', 13, dm104c.ink, 'middle', '700'))
  parts.push(dm104Chip(486, 40, 254, 34, 'gcd(p, q) = 1 — the promise that will break', dm104c.panel2, dm104c.amber, dm104c.ink, 11))
  const rung: Array<{ s: string; fill: string; st: string; col: string }> = [
    { s: 'ASSUME √2 = p/q in lowest terms', fill: dm104c.panel2, st: dm104c.amber, col: dm104c.ink },
    { s: 'square both sides: p² = 2q²', fill: dm104c.sep, st: dm104c.teal, col: dm104c.tealInk },
    { s: 'so p² is even', fill: dm104c.paper, st: dm104c.ink, col: dm104c.ink },
    { s: 'PARITY LEMMA (iii): p is even', fill: dm104c.panel, st: dm104c.green, col: dm104c.ink },
    { s: 'write p = 2m', fill: dm104c.paper, st: dm104c.ink, col: dm104c.ink },
    { s: 'substitute: 4m² = 2q²', fill: dm104c.sep, st: dm104c.teal, col: dm104c.tealInk },
    { s: 'THE DESCENT STEP — halve: q² = 2m²', fill: dm104c.panel3, st: dm104c.orange, col: dm104c.orange },
    { s: 'PARITY LEMMA again: q is even', fill: dm104c.panel, st: dm104c.green, col: dm104c.ink },
    { s: 'BOTH even — lowest terms is DEAD', fill: dm104c.panel3, st: dm104c.red, col: dm104c.red },
  ]
  rung.forEach((r, i) => {
    const x = i % 2 === 0 ? 120 : 280
    const y = 40 + i * 56
    parts.push(dm104Chip(x, y, 340, 38, r.s, r.fill, r.st, r.col, 12.5))
    parts.push(dm104Badge(x - 26, y + 19, `${i + 1}`, r.st === dm104c.ink ? dm104c.amber : r.st))
    if (i < rung.length - 1) {
      const nx = i % 2 === 0 ? 280 : 120
      parts.push(dm104Arrow(x + 170, y + 38, nx + 170, y + 56, dm104c.mid, 2))
    }
  })
  // the contradiction stamp beside the final rung
  parts.push(dm104Chip(500, 489, 200, 36, 'CONTRADICTION', dm104c.panel3, dm104c.red, dm104c.red, 13))
  // the borrowed-lemma brace: rungs 4 and 8 (both at x = 120)
  parts.push(dm104Line(58, 227, 58, 451, dm104c.green, 2, '5 4'))
  parts.push(dm104Line(50, 227, 66, 227, dm104c.green, 2))
  parts.push(dm104Line(50, 451, 66, 451, dm104c.green, 2))
  parts.push(dm104Txt(44, 322, 'the borrowed', 10.5, dm104c.green, 'middle', '700'))
  parts.push(dm104Txt(44, 336, 'lemma (iii),', 10.5, dm104c.green, 'middle', '700'))
  parts.push(dm104Txt(44, 350, 'worn twice', 10.5, dm104c.green, 'middle', '700'))
  // the descent annotation beside rung 7
  parts.push(dm104Txt(672, 381, 'the hinge', 10.5, dm104c.orange, 'middle', '700'))
  parts.push(dm104Txt(672, 395, 'of the proof', 10.5, dm104c.orange, 'middle', '700'))
  // footnotes
  parts.push(dm104Txt(380, 548, 'nine rungs, one borrowed lemma, and a promise broken: every rung is reversible arithmetic except the first — which is why the assumption, not the arithmetic, is what dies', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 564, 'the descent step is the hinge: it carries the evenness from the numerator down into the denominator — p = 2m → 4m² = 2q² → q² = 2m²', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 580, 'rungs 4 and 8 wear the parity lemma of section (iii) inside a contradiction costume — proof costumes compose', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 592, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the number-line bracketing: 1.4 and 1.5 with their */
/* exact squares 1.96 and 2.25, the root pinned at 1.4142136, a zoom   */
/* band carrying the digits to ten places; every position computed     */
/* from the scale, never eyeballed                                     */
/* ------------------------------------------------------------------ */
const dm104F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE BRACKETING LINE — WHERE THE ROOT OF 2 LIVES', 13, dm104c.ink, 'middle', '700'))
  const mx = (t: number): number => 80 + (t - 1.3) * (620 / 0.3)
  const r2 = Math.sqrt(2)
  // the zoom band: 1.40 to 1.50 magnified to 480 px
  const zx = (t: number): number => 150 + (t - 1.4) * 4800
  parts.push(dm104Txt(380, 78, 'THE ZOOM BAND — 1.40 TO 1.50 AT 4800 PIXELS PER UNIT', 11, dm104c.tealInk, 'middle', '700'))
  parts.push(dm104Rect(150, 88, 480, 82, dm104c.sep, 0.6, dm104c.teal, 1.6))
  for (let i = 0; i <= 10; i++) {
    const t = 1.4 + i * 0.01
    const big = i % 2 === 0
    parts.push(dm104Line(zx(t), 160, zx(t), big ? 148 : 154, dm104c.teal, big ? 1.8 : 1.2))
    if (big) parts.push(dm104Txt(zx(t), 182, t.toFixed(2), 10.5, dm104c.tealInk, 'middle'))
  }
  // the root inside the band, computed
  parts.push(dm104Dot(zx(r2), 125, dm104c.orange, 6))
  parts.push(dm104Halo(zx(r2), 106, '√2 = 1.4142136 (7 dp)', 11.5, dm104c.orange, 'middle', '700'))
  parts.push(dm104Txt(zx(r2), 147, 'ten places: 1.4142135624', 10.5, dm104c.ink, 'middle', '600'))
  // the main line
  parts.push(dm104Line(64, 250, 700, 250, dm104c.green, 2.8))
  parts.push(dm104Head(706, 250, 1, 0, dm104c.green))
  for (const t of [1.3, 1.4, 1.5, 1.6]) {
    parts.push(dm104Line(mx(t), 245, mx(t), 255, dm104c.faint, 1.6))
    parts.push(dm104Txt(mx(t), 272, t.toFixed(1), 11, dm104c.mid, 'middle'))
  }
  // the witnesses and the root on the main line
  parts.push(dm104Dot(mx(1.4), 250, dm104c.teal, 5))
  parts.push(dm104Txt(mx(1.4) - 10, 230, '1.4² = 1.96 — exact', 11, dm104c.tealInk, 'end', '700'))
  parts.push(dm104Dot(mx(1.5), 250, dm104c.teal, 5))
  parts.push(dm104Txt(mx(1.5) + 10, 230, '1.5² = 2.25 — exact', 11, dm104c.tealInk, 'start', '700'))
  parts.push(dm104Dot(mx(r2), 250, dm104c.orange, 6.5))
  parts.push(dm104Halo(mx(r2), 214, '√2 — the number whose square is 2', 11.5, dm104c.orange, 'middle', '700'))
  parts.push(dm104Txt(mx(r2), 292, '1.4142136 (7 dp), 1.4142135624 (10 dp)', 10.5, dm104c.ink, 'middle', '600'))
  // the magnifier link from the line up to the band
  parts.push(dm104Circ(mx(r2), 250, 13, dm104c.orange, 2, '4 3'))
  parts.push(dm104Line(mx(r2) - 8, 240, zx(r2) + 8, 135, dm104c.faint, 1.6, '4 4'))
  // the bracketing chip
  parts.push(dm104Chip(140, 310, 480, 36, 'the bracketing with exact decimal witnesses: 1.4² = 1.96 &lt; 2 &lt; 2.25 = 1.5²', dm104c.paper, dm104c.ink, dm104c.ink, 12))
  // footnotes
  parts.push(dm104Txt(380, 368, 'both squares are EXACT decimals — 1.96 and 2.25 are witnesses, not approximations — so the root is pinned strictly between 1.4 and 1.5', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 384, 'the decimals narrow the cage forever but never finish: the proof question is not WHERE the root lives but WHETHER any fraction lands on it — section (iv)', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 396, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the counterexample dart: the wall “all primes are  */
/* odd” pierced by the even prime 2; the surviving census cannot       */
/* repair the claim                                                    */
/* ------------------------------------------------------------------ */
const dm104F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE COUNTEREXAMPLE DART — ONE WITNESS, ONE WALL', 13, dm104c.ink, 'middle', '700'))
  // the wall of bricks
  for (let row = 0; row < 10; row++) {
    const by = 76 + row * 26
    const off = row % 2 === 0 ? 0 : 27
    for (let col = 0; col < 6; col++) {
      const bx = 66 + off + col * 54
      if (bx + 54 <= 336) parts.push(dm104Rect(bx, by, 52, 24, dm104c.panel, 0.7, dm104c.sep, 1.4))
    }
  }
  parts.push(dm104Rect(64, 74, 272, 262, dm104c.paper, 0, dm104c.green, 2.6))
  parts.push(dm104Txt(200, 62, 'THE WALL: A UNIVERSAL CLAIM', 11, dm104c.ink, 'middle', '700'))
  // the plaque on the wall
  parts.push(dm104Chip(84, 168, 232, 40, '∀ primes p : p is odd', dm104c.paper, dm104c.ink, dm104c.ink, 13))
  // the dart: shaft, fletching, tip
  parts.push(dm104Line(688, 92, 296, 205, dm104c.orange, 3))
  parts.push(dm104Poly([[688, 92], [672, 78], [676, 100]], dm104c.orange, 1, dm104c.orange, 0))
  parts.push(dm104Poly([[688, 92], [672, 106], [682, 112]], dm104c.orange, 1, dm104c.orange, 0))
  parts.push(dm104Txt(560, 128, 'the dart: 2 — even AND prime', 12, dm104c.orange, 'middle', '700'))
  // the impact
  parts.push(dm104Circ(296, 205, 14, dm104c.red, 2.4, '3 3'))
  parts.push(dm104Chip(128, 244, 144, 36, 'REFUTED', dm104c.panel3, dm104c.red, dm104c.red, 14))
  // the surviving census
  parts.push(dm104Rect(380, 180, 360, 158, dm104c.sep, 0.5, dm104c.teal, 1.8))
  parts.push(dm104Txt(560, 200, 'THE SURVIVING CENSUS', 11.5, dm104c.tealInk, 'middle', '700'))
  const survivors = ['3 odd — checks green', '5 odd — checks green', '7 odd — checks green', '11 odd — checks green']
  survivors.forEach((s, i) => {
    parts.push(dm104Chip(460, 210 + i * 28, 200, 24, s, dm104c.paper, dm104c.teal, dm104c.tealInk, 11))
  })
  parts.push(dm104Txt(560, 330, 'a thousand green checks cannot repair one red X', 10.5, dm104c.red, 'middle', '700'))
  // footnotes
  parts.push(dm104Txt(380, 362, 'the refutation law at work: ¬∀x F(x) = ∃x ¬F(x) — the claim dies the moment ONE prime is found even, and 2 is prime (divisors 1 and 2 only)', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 378, 'the wall was built from infinitely many green checks — 3, 5, 7, 11, … all odd — and it took ONE number to knock it down: the witness economy', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 392, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the vacuous-truth empty room: the empty domain,    */
/* the scan that finds nothing, the verdict TRUE — vacuously           */
/* ------------------------------------------------------------------ */
const dm104F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE VACUOUS-TRUTH EMPTY ROOM — THE DOMAIN WITH NO ELEMENTS', 13, dm104c.ink, 'middle', '700'))
  // the room
  parts.push(dm104Rect(96, 80, 280, 260, dm104c.paper, 1, dm104c.green, 2.8))
  parts.push(dm104Rect(216, 300, 40, 40, dm104c.sep, 1, dm104c.green, 2))
  parts.push(dm104Txt(236, 66, 'THE EMPTY DOMAIN — ∅', 11.5, dm104c.ink, 'middle', '700'))
  parts.push(dm104Txt(236, 214, 'no elements — nothing to scan', 11, dm104c.mid, 'middle', '600'))
  // the sweep arcs inside the room
  parts.push(dm104Circ(236, 214, 44, dm104c.faint, 2, '5 4'))
  parts.push(dm104Circ(236, 214, 78, dm104c.faint, 2, '5 4'))
  parts.push(dm104Chip(136, 252, 200, 32, 'scan: 0 checks, 0 failures', dm104c.paper, dm104c.teal, dm104c.tealInk, 11.5))
  // the claim board and the verdict
  parts.push(dm104Chip(420, 92, 304, 40, 'CLAIM: ∀x ∈ ∅ : x > 100', dm104c.panel2, dm104c.amber, dm104c.ink, 13))
  parts.push(dm104Chip(420, 150, 304, 40, 'VERDICT: TRUE — VACUOUSLY', dm104c.panel, dm104c.green, dm104c.ink, 13.5))
  parts.push(dm104Txt(572, 224, 'rows to audit: 0', 11.5, dm104c.ink, 'middle', '700'))
  parts.push(dm104Txt(572, 246, 'failures found: 0', 11.5, dm104c.ink, 'middle', '700'))
  parts.push(dm104Txt(572, 268, 'a counterexample needs an x — the room holds none', 10.5, dm104c.mid, 'middle', '600'))
  parts.push(dm104Txt(572, 306, 'the twin oddity, honestly: ∀x ∈ ∅ (x > 100) and', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(572, 322, '∀x ∈ ∅ (x ≤ 100) are BOTH true — no element exists to disagree', 10.5, dm104c.ink, 'middle'))
  // footnotes
  parts.push(dm104Txt(380, 362, '1.2 priced the vacuous ROWS of the census — a false premise activates no promise; this room prices the empty DOMAIN — the two vacuous registers', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 378, 'vacuous truth is not a trick: it is the only reading that keeps the quantifier laws exact on every set, the empty set included', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 392, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the proof-decision tree: read the goal’s shape,    */
/* choose the costume                                                  */
/* ------------------------------------------------------------------ */
const dm104F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE PROOF-DECISION TREE — WHICH COSTUME WHEN', 13, dm104c.ink, 'middle', '700'))
  // the root
  parts.push(dm104Chip(240, 46, 280, 44, 'READ THE GOAL’S SHAPE', dm104c.panel2, dm104c.amber, dm104c.ink, 14))
  // the three route chips and the arrows to them
  const routes = [
    { x: 140, s: 'a positive construction', st: dm104c.green },
    { x: 380, s: 'an implication, awkward premise', st: dm104c.teal },
    { x: 620, s: 'a negation / non-existence', st: dm104c.orange },
  ]
  routes.forEach((r) => {
    parts.push(dm104Arrow(380, 90, r.x, 192, dm104c.mid, 2.2))
    parts.push(dm104Chip(r.x - 118, 196, 236, 32, r.s, dm104c.paper, r.st, dm104c.ink, 11))
    parts.push(dm104Arrow(r.x, 228, r.x, 250, r.st, 2.2))
  })
  // the three leaves
  parts.push(dm104Chip(25, 254, 230, 44, 'DIRECT — march from p', dm104c.panel, dm104c.green, dm104c.ink, 12.5))
  parts.push(dm104Chip(265, 254, 230, 44, 'CONTRAPOSITIVE — prove ¬q → ¬p', dm104c.sep, dm104c.teal, dm104c.ink, 11.5))
  parts.push(dm104Chip(505, 254, 230, 44, 'CONTRADICTION — assume ¬(goal)', dm104c.panel3, dm104c.orange, dm104c.ink, 11.5))
  // the micro-classics
  parts.push(dm104Txt(140, 322, 'classic: n even → n² even', 10.5, dm104c.green, 'middle', '700'))
  parts.push(dm104Txt(380, 322, 'classic: n² even → n even', 10.5, dm104c.tealInk, 'middle', '700'))
  parts.push(dm104Txt(620, 322, 'classic: √2 is not a fraction p/q', 10.5, dm104c.orange, 'middle', '700'))
  // the honesty note
  parts.push(dm104Chip(60, 346, 640, 36, 'the costume is chosen for the convenience of the march — every provable statement is provable in each costume; pick the one whose assumption is richest', dm104c.paper, dm104c.ink, dm104c.ink, 11))
  // footnotes
  parts.push(dm104Txt(380, 402, 'when the goal is an equivalence, prove two implications and read each separately; when it is a disjunction, try the cases first', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 418, 'the fourth costume — induction for infinite families — is the Domino Principle lesson’s ground; this book’s chapter 3 industrializes it', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 430, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES                                                    */
/* ------------------------------------------------------------------ */

/* S1 — the contrapositive row by row: the table every cell of which   */
/* is computed by the truth engine, plus the refutation core strip      */
const dm104S1 = (): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE CONTRAPOSITIVE, ROW BY ROW — EVERY CELL ENGINE-COMPUTED', 12.5, dm104c.ink, 'middle', '700'))
  const colX: Array<{ x: number; h: string }> = [
    { x: 55, h: '(p, q)' }, { x: 120, h: 'p' }, { x: 165, h: 'q' },
    { x: 215, h: '¬q' }, { x: 262, h: '¬p' },
    { x: 390, h: 'contrapositive ¬q → ¬p' }, { x: 540, h: 'original p → q' }, { x: 660, h: 'agree?' },
  ]
  for (const c of colX) parts.push(dm104Txt(c.x, 66, c.h, 10.5, dm104c.ink, 'middle', '700'))
  parts.push(dm104Line(40, 78, 720, 78, dm104c.sep, 1.6))
  dm104Rows.forEach(([p, q], i) => {
    const y = 106 + i * 32
    parts.push(dm104Txt(55, y, dm104RowName(p, q), 11.5, dm104c.ink, 'middle', '700'))
    parts.push(dm104Txt(120, y, dm104TF(p), 12, dm104c.ink, 'middle', '700'))
    parts.push(dm104Txt(165, y, dm104TF(q), 12, dm104c.ink, 'middle', '700'))
    parts.push(dm104Txt(215, y, dm104TF(dm104Not(q)), 12, dm104c.mid, 'middle', '700'))
    parts.push(dm104Txt(262, y, dm104TF(dm104Not(p)), 12, dm104c.mid, 'middle', '700'))
    parts.push(dm104Txt(390, y, dm104TF(dm104Contra[i]), 12.5, dm104Contra[i] ? dm104c.ink : dm104c.red, 'middle', '700'))
    parts.push(dm104Txt(540, y, dm104TF(dm104Orig[i]), 12.5, dm104Orig[i] ? dm104c.ink : dm104c.red, 'middle', '700'))
    parts.push(dm104Txt(660, y, dm104Orig[i] === dm104Contra[i] ? '≡' : '≠', 13, dm104Orig[i] === dm104Contra[i] ? dm104c.green : dm104c.red, 'middle', '700'))
    parts.push(dm104Line(40, y + 10, 720, y + 10, dm104c.sep, 1))
  })
  parts.push(dm104Txt(380, 246, 'the two columns match on every row — p → q ≡ ¬q → ¬p, and the single shared leak sits at (T, F)', 11, dm104c.ink, 'middle', '700'))
  // the refutation core strip, computed on the same rows
  const notImp = dm104Rows.map(([p, q]) => dm104TF(dm104Not(dm104Imp(p, q)))).join(', ')
  const andNot = dm104Rows.map(([p, q]) => dm104TF(dm104And(p, dm104Not(q)))).join(', ')
  parts.push(dm104Txt(380, 276, 'THE REFUTATION CORE, ON THE SAME FOUR ROWS', 10.5, dm104c.tealInk, 'middle', '700'))
  parts.push(dm104Chip(180, 288, 190, 32, `¬(p → q): ${notImp}`, dm104c.paper, dm104c.teal, dm104c.tealInk, 12))
  parts.push(dm104Chip(390, 288, 190, 32, `p ∧ ¬q: ${andNot}`, dm104c.paper, dm104c.teal, dm104c.tealInk, 12))
  parts.push(dm104Txt(380, 344, 'the lone-leak law in one line: to deny the promise is to keep the premise and break the conclusion — the (T, F) row, the counterexample’s birthplace', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 360, 'this strip is the inner half of the refutation law of Equation (1.3) — the outer half is the quantifier swap ¬∀ = ∃¬', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 372, 'The contrapositive computed row by row, with the refutation core showing that not p implies q equals p and not q', 'A table of four rows for the four combinations of p and q, with columns for p, q, not q, not p, the contrapositive not q implies not p, the original p implies q, and an agreement column reading equivalence on every row. Beneath, two chips show that the column of not p implies q and the column of p and not q both read F, T, F, F down the census — the lone-leak law. Footnotes tie the strip to the refutation law.', parts)
}

/* S2 — the descent step drawn with both arrows: substitute forward,   */
/* halve and multiply back — the engine check computed at m = 3        */
const dm104S2 = (): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE DESCENT STEP — DRAWN BOTH WAYS', 12.5, dm104c.ink, 'middle', '700'))
  parts.push(dm104Chip(70, 150, 140, 56, 'p = 2m', dm104c.paper, dm104c.green, dm104c.ink, 15))
  parts.push(dm104Chip(305, 150, 150, 56, '4m² = 2q²', dm104c.sep, dm104c.teal, dm104c.tealInk, 15))
  parts.push(dm104Chip(550, 150, 140, 56, 'q² = 2m²', dm104c.panel3, dm104c.orange, dm104c.ink, 15))
  parts.push(dm104Arrow(214, 178, 299, 178, dm104c.green, 2.4))
  parts.push(dm104Txt(256, 134, 'substitute, then square: (2m)² = 4m²', 10.5, dm104c.green, 'middle', '700'))
  parts.push(dm104Arrow(459, 170, 544, 170, dm104c.amber, 2.6))
  parts.push(dm104Arrow(544, 188, 459, 188, dm104c.amber, 2.6))
  parts.push(dm104Txt(501, 132, 'the descent step — halve', 10.5, dm104c.amber, 'middle', '700'))
  parts.push(dm104Txt(501, 232, 'reverse: multiply back — nothing is lost', 10.5, dm104c.amber, 'middle', '700'))
  // the engine check, computed
  const m = 3
  const left = 4 * m * m
  const right = 2 * (2 * m * m)
  parts.push(dm104Chip(180, 268, 400, 36, `the engine check at m = ${m}: ${left} = ${right} — the halving is exact, both directions`, dm104c.panel, dm104c.green, dm104c.ink, 12))
  parts.push(dm104Txt(380, 330, 'the evenness descends from the numerator p into the denominator q — that is what makes the fraction reduce, and reducing forever is the impossibility', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 346, 'both arrows are the honesty: q² = 2m² multiplies straight back to 4m² = 2q², so no arithmetic dies in the step — only the lowest-terms assumption does', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 362, 'The descent step drawn both ways: from p equals two m to four m squared equals two q squared to q squared equals two m squared, with the halving shown reversible', 'Three boxes in a row: p equals two m, four m squared equals two q squared, and q squared equals two m squared. An arrow from the first to the second is labelled substitute then square; between the second and third, two opposing arrows are labelled the descent step, halve, and reverse, multiply back. An engine check chip confirms the halving is exact at m equal to three. Footnotes explain that the evenness descends from numerator to denominator and that both directions are honest.', parts)
}

/* S3 — the 66/34 census Venn: two overlapping circles, the four       */
/* disjoint rooms, the union and complement computed                   */
const dm104S3 = (): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE 100-PEOPLE CENSUS — FOUR ROOMS, EVERY COUNTED NUMBER COMPUTED', 12.5, dm104c.ink, 'middle', '700'))
  const T = 51, C = 45, B = 30
  const union = T + C - B
  const neither = 100 - union
  const teaOnly = T - B
  const cofOnly = C - B
  parts.push(dm104Rect(70, 72, 620, 284, dm104c.paper, 1, dm104c.ink, 2.4))
  parts.push(dm104Txt(96, 94, 'U — 100 people surveyed', 11, dm104c.ink, 'start', '700'))
  parts.push(dm104Disc(300, 218, 108, dm104c.panel, 0.75, dm104c.teal, 2.6))
  parts.push(dm104Disc(442, 218, 108, dm104c.panel2, 0.7, dm104c.amber, 2.6))
  parts.push(dm104Txt(255, 138, `T — ${T} total`, 12, dm104c.tealInk, 'middle', '700'))
  parts.push(dm104Txt(487, 138, `C — ${C} total`, 12, dm104c.amber, 'middle', '700'))
  parts.push(dm104Txt(262, 224, `tea only ${teaOnly}`, 12.5, dm104c.tealInk, 'middle', '700'))
  parts.push(dm104Txt(371, 224, `both ${B}`, 13.5, dm104c.ink, 'middle', '700'))
  parts.push(dm104Txt(482, 224, `coffee only ${cofOnly}`, 12.5, dm104c.amber, 'middle', '700'))
  parts.push(dm104Txt(380, 330, `neither — ${neither}`, 12.5, dm104c.red, 'middle', '700'))
  parts.push(dm104Chip(110, 378, 300, 38, `at least one: ${T} + ${C} − ${B} = ${union}`, dm104c.panel, dm104c.green, dm104c.ink, 13))
  parts.push(dm104Chip(430, 378, 240, 38, `neither: 100 − ${union} = ${neither}`, dm104c.panel3, dm104c.red, dm104c.red, 13))
  parts.push(dm104Txt(380, 444, `the four-room audit: ${teaOnly} + ${B} + ${cofOnly} + ${neither} = 100 — and the ${neither} refusers are ${neither} standing counterexamples to “everyone drinks at least one”`, 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 460, 'the rooms are disjoint by construction — that is why inclusion–exclusion works: the overlap was counted twice, so it is subtracted once', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 474, 'The tea and coffee census drawn as a Venn diagram of 100 people with 51 tea, 45 coffee, 30 both, 66 at least one and 34 neither', 'A rectangle holding 100 people with two overlapping circles labelled tea 51 and coffee 45. The left-only region reads tea only 21, the overlap reads both 30, the right-only region reads coffee only 15, and the region outside both circles reads neither 34. Two chips beneath give the computations 51 plus 45 minus 30 equals 66 at least one and 100 minus 66 equals 34 neither. Footnotes state the four-room audit sums to 100 and that the rooms are disjoint by construction.', parts)
}

/* S4 — the root-three descent: the template honestly generalized,    */
/* with the primality honesty note (4 divides 2² yet 4 does not        */
/* divide 2 — the rung needs a prime)                                   */
const dm104S4 = (): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE √3 DESCENT — THE TEMPLATE, HONESTLY GENERALIZED', 12.5, dm104c.ink, 'middle', '700'))
  // row 1
  parts.push(dm104Chip(30, 76, 160, 40, 'assume √3 = p/q lowest', dm104c.panel2, dm104c.amber, dm104c.ink, 11))
  parts.push(dm104Chip(205, 76, 110, 40, 'p² = 3q²', dm104c.sep, dm104c.teal, dm104c.tealInk, 12.5))
  parts.push(dm104Chip(330, 76, 90, 40, '3 | p²', dm104c.paper, dm104c.ink, dm104c.ink, 12.5))
  parts.push(dm104Chip(435, 76, 130, 40, '3 is PRIME: 3 | p', dm104c.panel, dm104c.green, dm104c.ink, 11.5))
  parts.push(dm104Chip(580, 76, 110, 40, 'p = 3m', dm104c.paper, dm104c.ink, dm104c.ink, 12.5))
  parts.push(dm104Arrow(190, 96, 205, 96, dm104c.mid, 1.8))
  parts.push(dm104Arrow(315, 96, 330, 96, dm104c.mid, 1.8))
  parts.push(dm104Arrow(420, 96, 435, 96, dm104c.green, 1.8))
  parts.push(dm104Arrow(565, 96, 580, 96, dm104c.mid, 1.8))
  // the elbow connector from row 1 to row 2
  parts.push(dm104Line(635, 116, 635, 158, dm104c.mid, 1.8, '5 4'))
  parts.push(dm104Line(635, 158, 155, 158, dm104c.mid, 1.8, '5 4'))
  parts.push(dm104Arrow(155, 158, 155, 176, dm104c.mid, 1.8))
  parts.push(dm104Txt(400, 152, 'substitute p = 3m into p² = 3q², then square', 10.5, dm104c.mid, 'middle', '700'))
  // row 2
  parts.push(dm104Chip(90, 180, 130, 40, '9m² = 3q²', dm104c.sep, dm104c.teal, dm104c.tealInk, 12.5))
  parts.push(dm104Chip(240, 180, 230, 40, 'q² = 3m² — the descent step', dm104c.panel3, dm104c.orange, dm104c.ink, 11.5))
  parts.push(dm104Chip(490, 180, 70, 40, '3 | q', dm104c.paper, dm104c.ink, dm104c.ink, 12.5))
  parts.push(dm104Chip(575, 180, 155, 40, 'BOTH divisible by 3', dm104c.panel3, dm104c.red, dm104c.red, 11.5))
  parts.push(dm104Arrow(220, 200, 240, 200, dm104c.mid, 1.8))
  parts.push(dm104Arrow(470, 200, 490, 200, dm104c.orange, 1.8))
  parts.push(dm104Arrow(560, 200, 575, 200, dm104c.red, 1.8))
  // the contradiction stamp
  parts.push(dm104Chip(170, 250, 420, 38, 'CONTRADICTION — both divisible by 3, lowest terms dead', dm104c.panel3, dm104c.red, dm104c.red, 13))
  // the honesty notes
  parts.push(dm104Txt(380, 316, 'the honest edge of the template: 4 divides 2² = 4, yet 4 does not divide 2 — the divisibility rung NEEDS a prime,', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 332, 'and that is exactly why √4 = 2 is rational while √3 is not — the template transfers only as far as the arithmetic carries it', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 356, 'the load-bearing fact: if a PRIME divides a product, it divides one of the factors — here the product is p · p, so 3 | p', 10.5, dm104c.tealInk, 'middle'))
  parts.push(dm104Txt(380, 372, 'every rung of the √2 ladder found its √3 twin: the costumes transfer, and the arithmetic must be re-checked at every rung', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 388, 'The square root of three descent on the square root of two template, ending in the both-divisible-by-three contradiction', 'Two rows of chips. The first row assumes the square root of three equals p over q in lowest terms, squares to p squared equals three q squared, reads three divides p squared, invokes the primality of three to get three divides p, and writes p equals three m. An elbow connector leads to the second row: nine m squared equals three q squared, the descent step q squared equals three m squared, three divides q, both divisible by three. A red contradiction chip follows. Footnotes note that the divisibility rung needs a prime, witnessed by four dividing two squared without dividing two, and that this is why the square root of four is rational.', parts)
}

/* -- APPEND FIGURES ABOVE THIS LINE -- */

export const lessonDm104: Lesson = {
  id: 'dm-implication-contrapositive-and-contradiction',
  number: '1.4',
  title: 'Implication, Contrapositive and Contradiction',
  concepts: [
    'the contrapositive equivalence',
    'converse and inverse',
    'direct proof',
    'proof by contrapositive',
    'proof by contradiction',
    'the counterexample craft',
  ],
  objectives: [
    'Run the four-way census: verify that p → q and its contrapositive ¬q → ¬p agree on every row, that the converse q → p matches the inverse ¬p → ¬q, and that the two classes part company exactly at (T, F) and (F, T)',
    'Choose a proof costume by reading the goal: direct for positive constructions, contrapositive when the premise is richer negated, contradiction when the goal is a negation — and justify each choice from the census, never from habit',
    'Prove the parity theorem by contrapositive: expand the odd-square lemma (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, verify at k = 1, 4, 10 with the witness 81 = 2·40 + 1, and the even-square twin 144 = 2·72',
    'Reproduce the Euclid descent for √2: assume p/q in lowest terms, derive p² = 2q², run the descent step 4m² = 2q² → q² = 2m², meet the both-even contradiction, and bracket the value with 1.96 < 2 < 2.25',
    'Refute quantified claims with the witness economy: the law ¬∀x(P(x) → Q(x)) = ∃x(P(x) ∧ ¬Q(x)), the prime 2 killing “all primes are odd”, the vacuously true ∀x ∈ ∅ (x > 100), and the 66/34 census',
    'Recognize the exam register — contrapositive equivalence items, the √2 argument structure, counterexample items in GATE CS costume — and credit the Mathematical Logic book and the Domino Principle lesson with the neighbouring theory each borrows',
  ],
  prerequisites: ['dm-the-logic-toolkit-assembled', 'dm-sets-functions-and-sequences-at-work'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the handoff from the toolkit and the census        */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 1.3 closed with censuses: 22 + 18 − 9 = 31 students in the union, 9 in neither, every number priced by the sets-and-functions toolkit that 1.2 assembled. This lesson picks up the one tool 1.2 deliberately left on the bench: the IMPLICATION. Lesson 1.2 read it honestly — the lone leak at (T, F), the vacuous rows, the disjunctive rewrite p → q ≡ ¬p ∨ q — and it named the conditional’s family too: the converse, the inverse, the contrapositive. But it refused to exploit them. The anatomy was set on the table, 1.2 said, and the exploitation was 1.4’s ground. This is 1.4. The family becomes machinery: the contrapositive turns one statement into an exactly equivalent partner for free, and contradiction — the strongest costume — reaches the claims no direct march can touch. The classic witnesses follow: parity, where the contrapositive earns its keep on every integer that ever lived; √2, where contradiction settles a twenty-three-century-old question in nine rungs; and the counterexample craft, where a single number — the prime 2 — executes a claim about infinitely many primes at a stroke. Every number below was computed and checked by the chapter’s pin engine before a word of this prose existed: the four-way census, the 81 and 144 witnesses, the descent step, the 66/34 census. The figures are drawn from the arithmetic, never the other way round.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, the four-way census: the original, its converse, its inverse and its contrapositive run side by side on the four rows — and the run reveals two equivalence classes, with the original and the converse disagreeing at exactly the two mixed rows, (T, F) and (F, T). Second, the three costumes of proof: direct, contrapositive, contradiction — what each assumes, what each concludes, and how to read a goal’s shape to choose. Third, the classic contrapositive: parity, the odd-square lemma worked at k = 1, 4 and 10 with the 81 witness, and the census 36 even, 49 odd. Fourth, the classic contradiction: √2 bracketed by the exact decimal witnesses 1.96 and 2.25, pinned at 1.4142136, and killed by the full Euclid descent. Fifth, quantified statements and the counterexample craft: the refutation law, the prime 2, the empty set’s vacuous truth, and the 100-people census that lands at 66 and 34. Sixth, the exam shape: the GATE CS register and the chapter arc. One fold is kept in view throughout: this lesson trains proof TECHNIQUES in working form; the formal theory belongs to the Mathematical Logic book; and induction — the fourth great proof technique — belongs to Advanced Algebra’s Domino Principle lesson, which this book’s chapter 3 industrializes. Cross-referenced, never duplicated.',
    },

    /* -------------------------------------------------------------- */
    /* 1. the four-way census                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Four-Way Census' },
    {
      kind: 'para',
      text: 'Recall the ground from 1.2, because every move this lesson makes stands on it. Two atoms p and q generate exactly four rows — (T, T), (T, F), (F, T), (F, F) — the doubling law that grows a truth table as 2ⁿ rows. On those four rows the implication p → q reads T, F, T, T: it leaks — reads FALSE — only at (T, F), the row where the premise is honoured and the promise broken. That lone leak is the entire behaviour of the conditional, and 1.2 named the three relatives of the original at the same time: the CONVERSE q → p, which swaps premise and conclusion; the INVERSE ¬p → ¬q, which negates both and keeps the order; and the CONTRAPOSITIVE ¬q → ¬p, which negates both AND swaps — the conclusion’s negation moves into the premise chair. 1.2 set those names on the table as anatomy. The first move of this lesson is the census that turns the anatomy into law: run all four conditionals on all four rows and read the verdicts side by side.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Converse, inverse and contrapositive',
      text: 'Given a conditional of the form p → q, the statement q → p is said to be its CONVERSE, the statement ¬p → ¬q is said to be its INVERSE, and the statement ¬q → ¬p is said to be its CONTRAPOSITIVE. Thus, for “if n is divisible by 4, then n is even”, the converse is “if n is even, then n is divisible by 4”, the inverse is “if n is not divisible by 4, then n is not even”, and the contrapositive is “if n is not even, then n is not divisible by 4”. The contrapositive performs both operations at once — negate and swap — which is precisely why it lands back inside the original’s meaning, as the census below proves.',
    },
    {
      kind: 'derivation',
      title: 'The contrapositive equivalence, row by row',
      statement: 'Claim: on the four-row census, the implication p → q and its contrapositive ¬q → ¬p take the same verdict on EVERY row — they are equivalent — while the original and its converse q → p disagree at exactly the two mixed rows (T, F) and (F, T). Every column below is computed by the lesson’s own truth engine, the TypeScript twin of the pin engine that checked these values before any prose was written.',
      steps: [
        {
          label: 'Lay the census',
          formula: '(p, q) \\in \\{(T, T),\\; (T, F),\\; (F, T),\\; (F, F)\\}',
          explanation: 'Two atoms give four rows — 1.2’s doubling law at n = 2. These four rows are the complete universe of cases: to compare two conditionals is to compare their verdicts on exactly these rows, and on nothing else.',
        },
        {
          label: 'Compute the original column',
          formula: 'p \\to q \\;\\text{reads}\\; T, F, T, T \\quad \\text{down the four rows}',
          explanation: 'The implication leaks only at (T, F): premise true, conclusion false — the promise made and broken. The other three rows read TRUE, the two vacuous rows included, because a failed premise activates no promise. This is the column memorised in 1.2 and re-pinned here.',
        },
        {
          label: 'Negate both atoms and swap their chairs',
          formula: '\\lnot q \\to \\lnot p',
          explanation: 'The contrapositive demotes the conclusion: ¬q sits in the premise chair, and ¬p must now answer for it. Run the four rows by hand once, slowly. Row (T, F): ¬q = T and ¬p = F, so the row reads T → F — FALSE. Row (F, T): ¬q = F, so the premise fails and the row reads TRUE. Rows (T, T) and (F, F): both atoms flip together, the row reads F → F or T → T — TRUE both times.',
        },
        {
          label: 'Compare, column against column',
          formula: 'p \\to q \\;\\equiv\\; \\lnot q \\to \\lnot p \\quad \\text{on all four rows}',
          explanation: 'Original column T, F, T, T; contrapositive column T, F, T, T. Not one row of disagreement: the same single leak at (T, F), the same three TRUEs around it. The two forms are one statement wearing two grammars — this is the contrapositive equivalence, the load-bearing result of the whole lesson.',
        },
        {
          label: 'Run the converse and the inverse the same way',
          formula: 'q \\to p \\;\\text{reads}\\; T, T, F, T; \\qquad \\lnot p \\to \\lnot q \\;\\text{reads}\\; T, T, F, T',
          explanation: 'The converse swaps without negating; the inverse negates without swapping. Their columns come out identical to each other — a second equivalence class — but the leak has MOVED: it now sits at (F, T), where the converse’s premise q is true and its conclusion p is false.',
        },
        {
          label: 'Locate the disagreement',
          formula: 'p \\to q \\;\\text{vs}\\; q \\to p: \\quad \\text{differ exactly at } (T, F) \\text{ and } (F, T)',
          explanation: 'Compare the first column with the third: agreement on the two matching rows (T, T) and (F, F), disagreement on exactly the two mixed rows. The pin engine’s index check is blunt about it — the disagreement rows are rows 2 and 3 of the census, zero-indexed 1 and 2, and there are no others.',
        },
      ],
      result: 'The census splits the conditional’s family into two equivalence classes: class A = {p → q, ¬q → ¬p}, agreeing with the original on all four rows, and class B = {q → p, ¬p → ¬q}, agreeing with each other on all four rows and with the original only on the two matching rows. The original and the converse disagree at exactly (T, F) and (F, T) — so a proof of the converse is a proof of nothing about the original.',
    },
    {
      kind: 'equation',
      latex: 'p \\to q \\;\\equiv\\; \\lnot q \\to \\lnot p \\tag{1.1}',
      note: 'The contrapositive equivalence — Equation (1.1), verified row by row in the derivation. Read it as a licence to substitute: any statement of the form “if p then q” may be proved by proving “if not q then not p”, and the licence is free. The dual fact — the converse q → p is equivalent to the inverse ¬p → ¬q, and to neither member of class A — is the census’s warning label.',
    },
    {
      kind: 'table',
      caption: 'The four-way census, monolith form — every cell computed by the truth engine before the prose was written. Read the columns in pairs: the original and its contrapositive are one column in two grammars (both read T, F, T, T, leaking only at (T, F)); the converse and the inverse are a second column (both read T, T, F, T, leaking only at (F, T)). The original and the converse disagree exactly at the two mixed rows, (T, F) and (F, T) — the only two rows where a swap can change a verdict, because only there do the atoms disagree with each other.',
      head: ['row', 'p', 'q', 'original p → q', 'contrapositive ¬q → ¬p', 'converse q → p', 'inverse ¬p → ¬q'],
      rows: [
        ['1', 'T', 'T', 'T', 'T', 'T', 'T'],
        ['2', 'T', 'F', 'F', 'F', 'T', 'T'],
        ['3', 'F', 'T', 'T', 'T', 'F', 'F'],
        ['4', 'F', 'F', 'T', 'T', 'T', 'T'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The four-way compass, drawn from the same engine. Left panel, class A: the original p → q beside its contrapositive ¬q → ¬p, boxed as one equivalence — their chips agree on every row. Right panel, class B: the converse q → p beside the inverse ¬p → ¬q, boxed as the other equivalence. Down the spine, the four census rows carry the row-by-row comparison between the classes: green ≡ marks on rows 1 and 4, where the classes happen to agree, and red ≠ marks ringed in red on rows 2 and 3 — the disagreement rows (T, F) and (F, T), the only two rows where swapping the atoms changes a verdict. The verdict chips underneath each panel stamp the law: each class agrees on ALL four rows; the classes do not agree with each other.',
      svg: dm104F1(
        'The four-way compass: two equivalence classes of conditionals compared row by row on the four-row census, with the disagreement rows marked',
        'Two boxed panels flanking a central spine of census row chips. The left panel holds the original p → q and the contrapositive ¬q → ¬p columns as T and F chips agreeing on every row; the right panel holds the converse q → p and the inverse ¬p → ¬q columns, also agreeing with each other. Between the panels, rows one and four carry green equivalence marks and rows two and three carry red not-equal marks, the two disagreement rows ringed in red. Verdict chips under each panel state agreement on all four rows; footnotes state that every value is engine-computed and that proving one class proves nothing about the other.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The contrapositive equivalence',
      text: 'p → q ≡ ¬q → ¬p: engine-verified on all four rows of the census, both columns reading T, F, T, T. Dually q → p ≡ ¬p → ¬q, both columns reading T, T, F, T. And the classes are distinct: the original and the converse disagree at exactly the two mixed rows (T, F) and (F, T). Thus a proof of any member of a class is automatically a proof of every member of that class — and no proof of any member of one class is a proof of anything about the other class. This single theorem is the engine room of the whole lesson: every contrapositive proof in section (iii) is Equation (1.1) cashed, and the √2 descent in section (iv) leans on it twice.',
    },
    {
      kind: 'para',
      text: 'Why do the mixed rows — and only the mixed rows — carry the disagreement? Because a swap can only change a verdict where the two atoms disagree with each other. On (T, T) and (F, F) the atoms sit on the same side of the truth line; swap their chairs and the conditional still reads TRUE either way. But on (T, F) the original leaks — and the swap moves the leak: the converse reads TRUE there and leaks instead at (F, T). The disagreement rows are the census’s fault line, and every converse-trap question in every examination paper is built on it. The compass’s red rings mark exactly those two rows; hold them in view for the rest of the lesson.',
    },
    {
      kind: 'list',
      marker: 'decimal',
      items: [
        'row 1, (T, T): every conditional in the family reads TRUE — total agreement, nothing to learn',
        'row 2, (T, F): the original and the contrapositive leak (F); the converse and the inverse survive (T) — disagreement row number one',
        'row 3, (F, T): the converse and the inverse leak (F); the original and the contrapositive survive (T) — disagreement row number two',
        'row 4, (F, F): every conditional reads TRUE again — vacuous premises on both sides of the family',
        'the census in one line: class A = T, F, T, T; class B = T, T, F, T; the classes differ exactly at rows 2 and 3',
      ],
    },
    {
      kind: 'para',
      text: 'Now the trap, priced on integers where it hurts. The conditional “if n is divisible by 4, then n is even” is TRUE: write n = 4k and then n = 2(2k), an even number — a direct march of one step. Its converse, “if n is even, then n is divisible by 4”, is FALSE, and the census says exactly where to look for the corpse: a disagreement row. To refute the converse, exhibit an n that REALISES the (T, F) row — premise true, conclusion false — and n = 6 does it: 6 is even (premise honoured) and 6 is not divisible by 4 (promise broken). One witness, and the swap is refused. The inverse fails the same way at the same witness: “if n is not divisible by 4, then n is not even” — 6 is not divisible by 4 (true) and 6 is not even (false), so the inverse is FALSE too, exactly as the census promised, since the inverse is equivalent to the converse and must die wherever it dies. Meanwhile the contrapositive, “if n is not even, then n is not divisible by 4”, is TRUE — every odd number escapes divisibility by 4 — standing beside the original in class A, untouched by the carnage next door.',
    },
    {
      kind: 'example',
      title: 'Illustration — the whole family priced at one witness',
      steps: [
        'Fix the original: p = “n is divisible by 4”, q = “n is even”. The conditional p → q is TRUE — the direct march n = 4k gives n = 2(2k), even.',
        'Test the converse q → p at the census’s disagreement rows: needs a case with q true and p false — take n = 6: even, and not divisible by 4. The row (T, F) is realised, so the converse is FALSE.',
        'Test the inverse ¬p → ¬q at the same witness: 6 is not divisible by 4 (¬p true) and 6 is even (¬q false) — the row (T, F) again, so the inverse is FALSE, exactly as the class-B equivalence demands.',
        'Test the contrapositive ¬q → ¬p: an odd n is never divisible by 4, because a number divisible by 4 is even — TRUE, and Equation (1.1) says it could not have been otherwise.',
        'Verdict at one glance: the family splits 2–2 — the original and its contrapositive TRUE, the converse and the inverse FALSE — and one integer, 6, executed the entire false half.',
      ],
      answer: 'Original TRUE, contrapositive TRUE (class A); converse FALSE, inverse FALSE (class B) — the witness n = 6 realises the (T, F) row for both false members.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The converse trap — affirming the consequent',
      text: 'The classic slip, now fully priced: cashing p → q and then claiming q → p. The census forbids the exchange — the original and the converse disagree at exactly (T, F) and (F, T), and the integer witness n = 6 above buries the swap on the spot. In the exam register this slip is called AFFIRMING THE CONSEQUENT: from “if it rains the match is cancelled” and “the match was cancelled”, the reasoner concludes “it rained” — but the match could have been cancelled for a thousand other reasons, so q and p → q together do not deliver p. Every multiple-choice logic item in the GATE CS paper hides one of these swaps among its options; the defence is mechanical — name the family member before reading its verdict, never after.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the three costumes of proof                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Three Costumes of Proof' },
    {
      kind: 'para',
      text: 'What is a proof of a conditional, exactly? The census answers. A statement of the form p → q fails in only one way: the row (T, F) — premise true, conclusion false. So a proof of “for every case, if p then q” is an argument that rules the (T, F) row out for every case at once, leaving the other three rows — where the conditional already reads TRUE — untouched. There are exactly three classic ways to organize that ruling-out, and the working mathematician calls them COSTUMES, because the statement underneath never changes: only the clothes. Costume one marches forward from the premise. Costume two marches backward from the negated conclusion, cashing the contrapositive equivalence just proved. Costume three assumes the goal is false and burns the whole tableau down. Each deserves a statute-grade definition, because each carries its own examination traps in its fine print.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Direct proof',
      text: 'A proof of the conditional p → q is said to be DIRECT when it assumes the premise p and, by a chain of already-established facts, derives the conclusion q. Thus a direct proof of “if n is even, then n² is even” assumes n = 2k, squares to get n² = (2k)² = 4k², and hands over n² = 2(2k²) — the shape of an even number, reached from the premise in two moves. The direct costume is the default and the first to try: it rules out the (T, F) row by marching from p to q, showing that every case honouring the premise must honour the conclusion.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Proof by contrapositive',
      text: 'A proof of the conditional p → q is said to be BY CONTRAPOSITIVE when it proves ¬q → ¬p instead — assumes the conclusion FALSE and derives the premise FALSE — and cashes Equation (1.1) for the exchange. Thus proving “if n is odd, then n² is odd” automatically proves “if n² is even, then n is even”: the contrapositive of the second statement IS the first, and the equivalence licence makes the swap lawful. The costume rules out the (T, F) row from the other end: it shows that every case breaking the conclusion must also break the premise, so no case can hold p true and q false at once.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Proof by contradiction',
      text: 'A proof of a statement S is said to be BY CONTRADICTION when it assumes ¬S — the negation of the goal — and derives an impossibility: any pair P and ¬P, a statement both true and false at once. Thus the method has two laws. First, for a conditional goal p → q the negation is exact: ¬(p → q) ≡ p ∧ ¬q — the premise kept, the conclusion broken, the (T, F) row assumed to exist as a case. Second, from an impossible assumption everything follows (the principle the classical tradition called explosion), so when the assumption of ¬S detonates, S must hold: nothing false can entail a truth. Contradiction is the strongest costume — it proves negations directly, which neither other costume can — and its price is honesty about what was assumed: the assumption, never the mathematics, is what dies.',
    },
    {
      kind: 'equation',
      latex: '\\lnot (p \\to q) \\;\\equiv\\; p \\land \\lnot q \\tag{1.2}',
      note: 'The lone-leak law: a conditional fails in exactly one way, so its negation names that way. To deny “if p then q” is not to deny p and not to deny q — it is to hold the premise AND refuse the conclusion, the (T, F) row realised as a single case. The engine ran it: on all four rows, the column ¬(p → q) matches the column p ∧ ¬q exactly (F, T, F, F down the census). Section (v) lifts this law through the quantifiers to become the refutation law, the counterexample craft’s legal basis.',
    },
    {
      kind: 'figure',
      caption: 'The three costumes as routes, drawn from the census’s own geometry. Each lane starts at an ASSUME box on the left and ends at a CONCLUDE box on the right, with the badge of its costume between them. Lane 1, the direct route: assume p and march forward — derive, derive, derive — to q. Lane 2, the contrapositive route: assume ¬q, the negated conclusion, and let Equation (1.1) do the turn — the march ends at ¬p, and the equivalence converts it back to a proof of the original. Lane 3, the contradiction route: assume ¬(the goal), chase consequences until something impossible turns up — the red node P ∧ ¬P — and conclude the goal, because its negation cannot coexist with the truth. All three lanes rule out the same (T, F) row; they differ only in where the march begins.',
      svg: dm104F2(
        'The three costumes of proof as three routes: direct marching from p to q, contrapositive marching from not q to not p, contradiction passing through the impossibility node',
        'Three horizontal lanes. Each lane has an assume box on the left — assume p, assume not q, assume not the goal — and a conclude box on the right — conclude q, conclude not p, conclude the goal — joined by arrows. The first lane is labelled direct and its route says march forward by deriving; the second is labelled contrapositive and says the equivalence does the turn; the third is labelled contradiction, and its route passes through a red node reading P and not P, impossible. Footnotes state that all three routes rule out the same leak row and that the choice between them is made for the richness of the assumption.',
      ),
    },
    {
      kind: 'table',
      caption: 'The costume census — what each costume assumes, what it concludes, when it is the natural choice, and the classic of this lesson that wears it. The fourth row is the lesson’s other headline technique worn where it belongs: not in this lesson’s wardrobe at all. Hold this table open while reading sections (iii) and (iv); each proof there announces its costume before it marches.',
      head: ['costume', 'you assume', 'you conclude', 'the natural prey', 'the classic of this lesson'],
      rows: [
        ['direct', 'p (the premise)', 'q (the conclusion), by derivation', 'positive constructions — when the premise hands you a form to compute with', 'if n is even, then n² is even: n = 2k → n² = 2(2k²)'],
        ['contrapositive', '¬q (the negated conclusion)', '¬p (the negated premise), then swap back by Equation (1.1)', 'implications whose premise is awkward but whose negated conclusion is rich in form', 'if n² is even, then n is even: prove n odd → n² odd instead'],
        ['contradiction', '¬S (the goal false)', 'an impossibility P ∧ ¬P, then S by explosion', 'negations and non-existence claims — “no such thing exists”', '√2 is irrational: assume p/q exists, derive the both-even absurdity'],
        ['induction (not this lesson)', 'P(1) and the step P(k) ⇒ P(k+1)', 'P(n) for every n at once', 'families of statements indexed by n', 'the Domino Principle of Advanced Algebra; chapter 3 industrializes it'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Choosing the costume — read the goal’s shape',
      text: 'The costume is chosen from the STATEMENT, never from habit. Three readings. (1) A POSITIVE CONSTRUCTION — “every even number has an even square” — hands the premise a form (n = 2k) and the march is forward: direct. (2) An IMPLICATION WHOSE PREMISE IS AWKWARD — “n² even” says nothing about n’s form, there is no honest square-root-of-divisibility move — but whose NEGATED CONCLUSION is rich (n odd hands you 2k + 1): contrapositive. The rule of thumb the working mathematician uses: form is fuel; march from whichever end has the form. (3) A NEGATION or NON-EXISTENCE claim — “no fraction squares to 2” — cannot be marched toward directly, because there is nothing to construct: assume the positive exists and hunt the absurdity: contradiction. When the goal is an equivalence or a disjunction, break it into implications first, then read each piece.',
    },
    {
      kind: 'figure',
      caption: 'The proof-decision tree — the choosing craft compressed to one drawing, the lesson’s last figure of the technique sections. Root: READ THE GOAL’S SHAPE. Left branch, the goal is a positive construction: the direct costume, with its micro-classic “n even → n² even” beneath. Middle branch, the goal is an implication with an awkward premise: the contrapositive costume, with its micro-classic “n² even → n even”. Right branch, the goal is a negation or a non-existence claim: the contradiction costume, with its classic “√2 is not a fraction”. The footnote carries the honesty that keeps the tree from becoming dogma: every provable statement is provable in each costume — the tree chooses the CONVENIENT march, not the possible one.',
      svg: dm104F8(
        'The proof-decision tree: read the shape of the goal to choose between the direct, contrapositive and contradiction costumes',
        'A tree with one root chip at the top reading read the goal’s shape, and three arrows down to leaf chips labelled direct, contrapositive and contradiction. Each arrow carries its branch condition — the goal is a positive construction, the goal is an implication with an awkward premise, the goal is a negation or non-existence. Each leaf names a micro-classic of the lesson beneath it. A bottom note states that the costume is chosen for the convenience of the march and that any provable statement is provable in every costume.',
      ),
    },
    {
      kind: 'para',
      text: 'One honesty before the classics. The three costumes are not three strengths of proof — they are three routes through the same census, and every statement provable in one costume is provable in the others. A direct proof can always be re-cut as a contrapositive (turn the conditional around and march from the other end) and a contradiction proof of p → q is only a direct proof of the impossibility of p ∧ ¬q, dressed in the assumption. So why choose at all? Because proofs are written for READERS, and the reader of “if n² is even then n is even” cannot march from n² — the form is missing — while the reader of “if n is odd then n² is odd” holds 2k + 1 from the first line. The costume does not change the truth; it changes the WORK. Choose the costume whose assumption is richest, and say which costume you are wearing before you march — the announcement is not ceremony, it is the reader’s map.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The fold — techniques here, theory elsewhere, induction named',
      text: 'This lesson trains the three proof TECHNIQUES in working form: enough formalism to license every swap (Equation (1.1)), enough craft to choose a costume, and the two classics every examination register expects. The FORMAL theory — proof calculi, formal derivations, soundness and completeness, the semantics that makes “explosion” a theorem rather than a name — is the Mathematical Logic book’s ground, referenced by name here and never duplicated. And the fourth great technique, INDUCTION — proving an infinite family P(1), P(2), P(3), … at once by the base case and the step — is owned by Advanced Algebra’s lesson Mathematical Induction: the Domino Principle (aa-mathematical-induction-the-domino-principle); this book’s chapter 3 industrializes it for sums, structures and algorithms. Cross-referenced, never duplicated: this lesson proves statements about arbitrary integers n one at a time; the domino proves the whole family with one push.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the classic contrapositive: parity                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Classic Contrapositive: Parity' },
    {
      kind: 'para',
      text: 'Here is the theorem, as clean as mathematics gets: FOR EVERY INTEGER n, IF n² IS EVEN, THEN n IS EVEN. Try the direct costume first, because trying it is instructive. The premise hands you n² = 2t for some integer t — a statement about the SQUARE. The conclusion wants the form of n itself: n = 2s. And there is the wall: no move in the arithmetic you own extracts n’s form from n²’s form. A statement about a square does not hand over the base’s shape — the premise is awkward, exactly the second branch of the decision tree. So read the goal’s shape and turn the coat: the negated conclusion — n is ODD — is the richest form in the whole business, because the definition of odd hands you a certificate: n = 2k + 1. Contrapositive costume it is: prove IF n IS ODD, THEN n² IS ODD, and Equation (1.1) converts the win.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Parity — even and odd integers',
      text: 'An integer n is said to be EVEN if there exists an integer k with n = 2k, and ODD if there exists an integer k with n = 2k + 1 — the forms written with ∃ in 1.2’s equation (1.5) and recalled here in working dress. Thus 144 is even (144 = 2·72) and 81 is odd (81 = 2·40 + 1). Every integer is exactly one of the two, never both: this is the division algorithm’s rest-zero-or-not verdict on dividing by 2 — the ground the Arithmetic and Number Systems book owns — and the two classes partition ℤ into the even lane and the odd lane of Figure F3. Parity is the smallest interesting property an integer can carry, and this lesson’s two classics both stand on it.',
    },
    {
      kind: 'derivation',
      title: 'The odd-square lemma — the contrapositive engine, worked',
      statement: 'Lemma: if n is odd, then n² is odd. In symbols: n = 2k + 1 forces n² = 2(2k² + 2k) + 1. The engine’s pinned verification values are k = 1, 4 and 10 — with k = 4 delivering the lesson’s standing witness 9² = 81 = 2·40 + 1.',
      steps: [
        {
          label: 'Take the odd form',
          formula: 'n = 2k + 1',
          explanation: 'The definition of odd is not a label, it is a CERTIFICATE OF FORM: an integer witnessed as odd comes holding the expression 2k + 1 for some integer k. This is the fuel the direct route lacked — the awkward premise n² even never handed over anything like it.',
        },
        {
          label: 'Square the form',
          formula: 'n^{2} = (2k+1)^{2} = 4k^{2} + 4k + 1',
          explanation: 'Expand by the distributive law: (2k)² + 2·(2k)·1 + 1² = 4k² + 4k + 1. Every exponent stays small and every coefficient is honest; this expansion is the load-bearing rung of the whole parity machine, drawn in amber in Figure F3.',
        },
        {
          label: 'Regroup the middle terms',
          formula: '4k^{2} + 4k \\;=\\; 2(2k^{2} + 2k)',
          explanation: 'Both middle terms carry a factor 2: 4k² = 2·(2k²) and 4k = 2·(2k). Factor the pair — the regroup that turns a sum into the shape 2·(integer). This is the move the reader must actually see, and the figure annotates it: the 2 comes out front.',
        },
        {
          label: 'Recognise the odd shape',
          formula: 'n^{2} = 2(2k^{2} + 2k) + 1',
          explanation: 'The square now wears the certificate of oddness itself: two of an integer — namely 2k² + 2k — plus one. So n² is ODD, and the lemma is proved for every odd integer at once: k was never pinned to a value at any point in the march.',
        },
        {
          label: 'Run the pinned witnesses',
          formula: 'k=1:\\; 3^{2} = 9 = 2(4)+1; \\qquad k=4:\\; 9^{2} = 81 = 2(40)+1; \\qquad k=10:\\; 21^{2} = 441 = 2(220)+1',
          explanation: 'The pin engine verified each line as an integer identity before any prose existed: 3² = 9 = 2·4 + 1, 9² = 81 = 2·40 + 1 — the standing witness of the lesson — and 21² = 441 = 2·220 + 1. The witnesses are audits of the lemma, never its proof; the march above is the proof.',
        },
      ],
      result: 'Every odd integer has an odd square: n = 2k + 1 forces n² = 2(2k² + 2k) + 1, odd. Contrapose by Equation (1.1): if n² is even, then n is even — the parity theorem, proved in the contrapositive costume, with the witness 81 = 2·40 + 1 standing at k = 4.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The parity theorem — both directions, both costumes',
      text: 'For every integer n, n² is even IF AND ONLY IF n is even. THE AWKWARD DIRECTION (n² even → n even): proved above in the contrapositive costume — n odd forces n² = 2(2k² + 2k) + 1, odd, and Equation (1.1) turns the coat. THE EASY DIRECTION (n even → n² even): direct costume, two moves — n = 2k gives n² = (2k)² = 4k² = 2(2k²), even; this is the EVEN-SQUARE LEMMA, with its pinned witness at k = 6: 12² = 144 = 2·72. The census pair joins the register: 6² = 36 even (6 even) and 7² = 49 odd (7 odd) — the square inherits the parity of its base, in both directions, for every integer at once. Section (iv) will borrow the awkward direction twice.',
    },
    {
      kind: 'para',
      text: 'Pause on the twin, because the exam register loves it. The even-square lemma — if n is even, then n² is even — is the DIRECT costume’s two-move march: n = 2k, so n² = (2k)² = 4k² = 2(2k²), and the even shape is on the table. Its pinned witness runs at k = 6: the number is 12, its square is 144, and 144 = 2·72 — even, exactly as the lemma demands, with the 72 computed by the same code that drew Figure F3. The two lemmas together give the full parity theorem: odd squares come only from odd numbers, even squares only from even ones. The square CANNOT change sides. When the √2 proof needs “p² is even, therefore p is even” in a moment, it is this theorem being worn inside another proof — a contrapositive costume dressed inside a contradiction one, the composition the flowchart’s footnotes promised.',
    },
    {
      kind: 'figure',
      caption: 'The parity machine, drawn from the arithmetic. One input — n, an integer — meets the parity test and splits into two lanes. The even lane: n = 2k squares to (2k)² = 4k² and regroups to n² = 2(2k²) — even, always, with the pinned witness k = 6 delivering 12² = 144 = 2·72. The odd lane: n = 2k + 1 squares to the amber expansion box (2k+1)² = 4k² + 4k + 1, and the regroup — the 2 comes out front — hands over n² = 2(2k² + 2k) + 1, odd always. Beneath the odd lane, the three pinned witnesses k = 1, 4, 10 computed by the same code: 3² = 9 = 2·4 + 1, 9² = 81 = 2·40 + 1, 21² = 441 = 2·220 + 1. The census pair chip closes the register: 6² = 36 even (6 even), 7² = 49 odd (7 odd).',
      svg: dm104F3(
        'The parity machine: an integer splits into an even lane and an odd lane, and each lane squares to a square of the same parity, with the witnesses 144 = 2·72 and 81 = 2·40 + 1 computed and shown',
        'A flow figure with an input chip on the left labelled n, an integer, and two arrows splitting up and down into two lanes of chips joined by arrows. The even lane, in green, reads n = 2k, then n² = (2k)² = 4k², then n² = 2(2k²) — even, with a witness chip reading k = 6: 12² = 144 = 2·72. The odd lane, in orange, reads n = 2k + 1, then an amber expansion box (2k+1)² = 4k² + 4k + 1, then n² = 2(2k²+2k) + 1 — odd, with three witness chips for k = 1, 4 and 10 reading 9 = 2·4 + 1, 81 = 2·40 + 1 and 441 = 2·220 + 1. A census chip reads 6² = 36 even, 6 even, and 7² = 49 odd, 7 odd. Footnotes state that the odd lane is the contrapositive costume at work and that the census is an audit, not a proof.',
      ),
    },
    {
      kind: 'table',
      caption: 'The parity register — the lemma’s pinned witnesses side by side with the twin’s, every value computed by the figure’s own code. Read the odd rows first: the base 2k + 1, its square, and the engine’s regrouped check 2(2k² + 2k) + 1 agree exactly — 9 = 2·4 + 1, 81 = 2·40 + 1, 441 = 2·220 + 1. Then the even twin at k = 6: 12² = 144 = 2·72. The register’s lesson: the odd squares are all of the form 2·(integer) + 1 and the even square is 2·(integer), which is what “the square inherits the parity of its base” means in arithmetic.',
      head: ['register', 'k', 'the number', 'its square', 'the engine’s check', 'verdict'],
      rows: [
        ['the odd-square lemma', '1', '2k + 1 = 3', '3² = 9', '2·4 + 1 = 9', 'odd'],
        ['the odd-square lemma', '4', '2k + 1 = 9', '9² = 81', '2·40 + 1 = 81', 'odd — the standing witness'],
        ['the odd-square lemma', '10', '2k + 1 = 21', '21² = 441', '2·220 + 1 = 441', 'odd'],
        ['the even-square lemma', '6', '2k = 12', '12² = 144', '2·72 = 144', 'even'],
        ['the census pair', '—', '6 and 7', '36 and 49', '36 even (6 even), 49 odd (7 odd)', 'parity inherited'],
      ],
    },
    {
      kind: 'para',
      text: 'And the census, run honestly, is worth one paragraph of respect. Check the first ten integers and their squares — 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 — and the pattern holds everywhere you look: even bases give even squares, odd bases give odd squares, no exceptions in the sample. But 1.1’s law was named for exactly this moment: VERIFICATION IS NEVER PROOF. Ten green checks, or ten million, cannot rule out an eleventh case gone wrong — the search never finishes, and the unfound counterexample stays unfound. The lemma is what finishes the job: it proves the lane for EVERY integer at once, because its k was arbitrary. The census audits; the lemma guarantees. The working mathematician runs both — the census to catch slips early, the proof to close the case — and the examination register pays for knowing which one is which.',
    },
    {
      kind: 'para',
      text: 'Why was the contrapositive the RIGHT costume here? Read the goal’s shape one more time, slowly. The premise “n² is even” is a statement about a square — no form, no handle, nothing to hang algebra on. The negated conclusion “n is odd” is a certificate: 2k + 1, with the k free to compute with. The contrapositive equivalence moved the march from the handleless end to the handled end, and the proof became four honest lines. That is the whole craft of the costume: Equation (1.1) is free, so the question “where is the form?” decides where the proof starts. Hold the parity theorem close — it is about to be borrowed, twice, by the most famous proof in this book.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the classic contradiction: the root of 2                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Classic Contradiction: √2' },
    {
      kind: 'para',
      text: 'The question is twenty-three centuries old: is there a fraction whose square is exactly 2? Locate the target first, with honest witnesses. Square 1.4 and the answer is 1.4² = 1.96 — an EXACT decimal, no rounding anywhere. Square 1.5 and the answer is 1.5² = 2.25 — exact again. So 1.96 < 2 < 2.25, and the number whose square is 2 — call it √2 — is pinned strictly between 1.4 and 1.5. The pin engine narrows the cage: √2 = 1.4142136 to seven decimal places and 1.4142135624 to ten. But ten thousand decimal places would still not answer the real question, because the real question is not WHERE the root lives on the line — the cage answers that — it is WHETHER any fraction lands exactly on it. A trillion green digits do not close a non-existence claim, and non-existence is precisely what we are being asked to prove: that NO integers p and q, q ≠ 0, satisfy (p/q)² = 2. The decision tree’s third branch: the goal is a negation. The costume is contradiction.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Rational number; lowest terms',
      text: 'A number x is said to be RATIONAL if there exist integers p and q, with q ≠ 0, such that x = p/q; a number that is not rational is said to be IRRATIONAL. A fraction p/q is said to be in LOWEST TERMS when no integer greater than 1 divides both p and q — when p and q share no common factor. Thus 6/8 is rational but not lowest; cancelling the common factor 2 gives 3/4, its lowest-terms form; every fraction has exactly one such form, arrived at by cancelling common factors — ground owned by the Arithmetic and Number Systems book, borrowed here in one line. The fine print that matters: whenever this lesson writes p/q, it means the lowest-terms form — and that promise is exactly what the proof below will break.',
    },
    {
      kind: 'figure',
      caption: 'The bracketing line, drawn to scale from the witnesses. Main line, 1.3 to 1.6: teal dots at 1.4 and 1.5 with their exact squares written above — 1.4² = 1.96 and 1.5² = 2.25 — and the orange root pinned between them at √2, the number whose square is 2, with the engine’s values 1.4142136 (7 dp) and 1.4142135624 (10 dp) written beneath. Above, the zoom band magnifies 1.40 to 1.50 at 4800 pixels per unit — the root’s dot and its digits sit inside, and the dashed magnifier link joins the band’s root to the line’s root, every position computed from the scales. The chip at the bottom carries the bracketing with exact decimal witnesses: 1.4² = 1.96 &lt; 2 &lt; 2.25 = 1.5² — both squares exact, the cage strict, and the fraction question still open.',
      svg: dm104F5(
        'The bracketing line: the square root of two pinned between 1.4 and 1.5 by the exact decimal witnesses 1.96 and 2.25, with the value shown to ten places in a zoom band',
        'A number line from 1.3 to 1.6 with teal dots at 1.4 and 1.5 labelled with their exact squares 1.96 and 2.25, and a larger orange dot between them at the square root of two, labelled 1.4142136 to seven places and 1.4142135624 to ten. Above the line, a zoom band magnifies the interval from 1.40 to 1.50 with tick marks every hundredth, the root marked inside by an orange dot. A chip at the bottom reads the bracketing 1.4 squared = 1.96, less than 2, less than 2.25 = 1.5 squared. Footnotes state that both squares are exact decimals and that the decimals never finish the fraction question.',
      ),
    },
    {
      kind: 'para',
      text: 'Why contradiction, in one paragraph, because the choice is the lesson. The goal — “no fraction squares to 2” — is a NEGATION. Try the other costumes on it and watch them stall: a direct proof would need to construct something, and there is nothing to construct toward a “no”; the contrapositive costume serves implications, and a non-existence claim is not an implication. What remains is the strongest costume: ASSUME THE POSITIVE — suppose some fraction p/q DOES square to 2 — and hunt the absurdity. Recall the quantifier law from 1.2 that licenses the reversal: ¬∃x P(x) ≡ ∀x ¬P(x) — to prove no fraction works, rule out every fraction; and the cleanest way to rule out every fraction is to show that even ONE admitted fraction drags an impossibility behind it. The hunt needs exactly one borrowed weapon, already proved: the parity theorem of section (iii). Watch it get worn twice.',
    },
    {
      kind: 'derivation',
      title: '√2 is irrational — the Euclid descent, rung by rung',
      statement: 'Theorem: there are NO integers p, q with q ≠ 0 and (p/q)² = 2 — √2 is irrational. Costume: contradiction. The nine rungs below are drawn as the ladder of Figure F4; the descent step — the hinge — is pinned by the engine as p = 2m → 4m² = 2q² → q² = 2m².',
      steps: [
        {
          label: 'Assume the goal false',
          formula: '\\sqrt{2} = \\frac{p}{q}, \\qquad \\gcd(p, q) = 1',
          explanation: 'Suppose the root IS a fraction after all. Take it in lowest terms — the fully reduced form, in which p and q share no factor: this is the promise, and the proof will break it. Every rational number has such a form (cancel common factors), so nothing is lost by demanding it.',
        },
        {
          label: 'Square both sides',
          formula: '2 = \\frac{p^{2}}{q^{2}}, \\;\\text{ hence }\\; p^{2} = 2q^{2}',
          explanation: 'Multiply through by q² — a reversible move, since q ≠ 0. The equation p² = 2q² is now the working object: one honest relation between two squares.',
        },
        {
          label: 'Read the parity of the square',
          formula: 'p^{2} = 2q^{2} \\;\\Longrightarrow\\; p^{2} \\text{ is even}',
          explanation: 'The right-hand side is two of an integer (namely q²), so p² is even. No arithmetic performed — just the definition of even, read off the equation’s shape.',
        },
        {
          label: 'Wear the parity theorem',
          formula: 'p^{2} \\text{ even} \\;\\Longrightarrow\\; p \\text{ even}',
          explanation: 'Here is the borrowed weapon: section (iii)’s awkward direction — a square that is even has an even base — itself proved in the contrapositive costume. The rung is honest bookkeeping: the contrapositive costume worn INSIDE the contradiction costume. Rung 4 of the ladder.',
        },
        {
          label: 'Write the form of even',
          formula: 'p = 2m \\quad (m \\text{ an integer})',
          explanation: 'The definition of even hands over the certificate: p is two of the integer m. This is the last free move before the hinge.',
        },
        {
          label: 'Substitute',
          formula: '(2m)^{2} = 2q^{2}, \\;\\text{ that is, }\\; 4m^{2} = 2q^{2}',
          explanation: 'Put p = 2m back into p² = 2q². The left side squares the 2 along with the m: 4m². The relation now carries the evenness of p on the left and the old equation on the right.',
        },
        {
          label: 'THE DESCENT STEP — halve',
          formula: 'q^{2} = 2m^{2}',
          explanation: 'Divide both sides by 2: a reversible move (multiply back to check), so nothing is lost. The evenness has DESCENDED from the numerator to the denominator: q² is now two of an integer — q² is even. This is the hinge of the whole proof, the rung the engine pins as p = 2m → 4m² = 2q² → q² = 2m².',
        },
        {
          label: 'Wear the parity theorem again',
          formula: 'q^{2} \\text{ even} \\;\\Longrightarrow\\; q \\text{ even}',
          explanation: 'The same borrowed lemma, second wearing: q² even forces q even. Rung 8. The reader who doubts the rung should re-run section (iii) with the letters renamed — the lemma never cared which letter wore it.',
        },
        {
          label: 'Meet the impossibility',
          formula: '2 \\mid p \\;\\text{ and }\\; 2 \\mid q, \\quad \\text{yet } \\gcd(p, q) = 1',
          explanation: 'Both p and q are even: the integer 2 divides both. But the lowest-terms promise said NO integer greater than 1 divides both. The promise and its violation now stand in the same proof: P and ¬P — the impossible pair. The assumption that detonated is the assumption that dies.',
        },
      ],
      result: 'The assumption that √2 is a fraction leads to an impossibility; therefore no fraction squares to 2: √2 is IRRATIONAL. The value stands pinned — √2 = 1.4142136 to seven decimal places, 1.4142135624 to ten, bracketed by the exact witnesses 1.96 < 2 < 2.25 — but it is the nine rungs, not the digits, that close the case.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: '√2 is irrational',
      text: 'There exist no integers p and q, q ≠ 0, with (p/q)² = 2. Proof: contradiction, nine rungs — assume p/q in lowest terms, square to p² = 2q², read p² even, wear the parity theorem (p even), write p = 2m, substitute to 4m² = 2q², HALVE (the descent step: q² = 2m²), wear the parity theorem again (q even), and meet both-even against lowest terms: contradiction. The bracketing witnesses pin the location — 1.4² = 1.96 < 2 < 2.25 = 1.5², with √2 = 1.4142136 at seven places — but the location was never in doubt; the non-existence was the theorem.',
    },
    {
      kind: 'figure',
      caption: 'The √2 ladder, nine rungs descending from the assumption to the stamp. Rung 1, amber: ASSUME √2 = p/q in lowest terms — with the guard chip above: gcd(p, q) = 1, the promise that will break. Rungs 2 and 3: square both sides (p² = 2q²) and read the parity (p² even). Rung 4, green: the borrowed parity lemma of section (iii) — p is even — and the dashed green brace on the left marks its twin, rung 8, worn twice. Rungs 5 and 6: write p = 2m, substitute to 4m² = 2q². Rung 7, orange, the hinge of the proof: THE DESCENT STEP — halve, q² = 2m². Rung 8: the lemma again — q is even. Rung 9, red: BOTH even — lowest terms is DEAD, stamped beside the CONTRADICTION chip. Every rung is reversible arithmetic except the assumption, which is why the assumption is what dies.',
      svg: dm104F4(
        'The square root of two ladder: nine rungs from the lowest-terms assumption through the descent step to the both-even contradiction',
        'A descending ladder of nine numbered rung chips, alternating left and right. Rung one assumes the square root of two equals p over q in lowest terms, with a guard chip above marking gcd p q equals one. The rungs square both sides, read the square even, apply the parity lemma to get p even, write p equals two m, substitute to get four m squared equals two q squared, halve to the descent step q squared equals two m squared, apply the parity lemma again for q even, and end on a red rung stating both even, lowest terms dead, beside a red contradiction stamp. A dashed green brace on the left marks the borrowed parity lemma worn at rungs four and eight. Footnotes state that every rung is reversible except the assumption.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Euclid, and the legend of the drowned Pythagorean',
      text: 'The argument is ancient: it appears in Euclid’s Elements (around 300 BC), in the book that catalogues incommensurable magnitudes, and the result itself is attributed to the Pythagorean school a century or more earlier. A late and probably unreliable tradition tells of Hippasus of Metapontum, the Pythagorean said to have leaked the secret and been drowned at sea for it — a story this book reports as a story, not as history. What is history is the shock the result carried: a length — the diagonal of the unit square — that no ratio of whole numbers can name, discovered by the very school that had bet the universe on whole-number ratios. The discrete viewpoint has lived with this boundary ever since: the integers are complete for counting, and incomplete for measuring. Lesson 1.1 drew that line; this proof is the line’s oldest certificate.',
    },
    {
      kind: 'para',
      text: 'Read the descent honestly, because the name is earned. The proof does not merely find both p and q even — it makes the fraction REDUCE: cancel the 2, and p/2 over q/2 is another fraction squaring to 2, in lower terms; run the whole proof on THAT pair and both are even again; reduce and repeat, forever. An infinite chain of ever-smaller positive denominators is an impossibility — the descent has no floor — and what stops it is the least-number principle: every nonempty set of positive integers has a least element, the ground the Arithmetic and Number Systems book owns and this proof leans on silently. That is why the argument is called a DESCENT: the evenness slides down the fraction forever, and no fraction can be its own infinite reduction. The exam register calls this structure by its rungs — assumption, descent step, contradiction — and the L4–L5 exercises below drill exactly that naming.',
    },
    {
      kind: 'para',
      text: 'Two footnotes close the classic. First, the costume note: the goal was a negation, so contradiction was the natural choice — but notice what the proof actually wore at rungs 4 and 8: the parity theorem, itself proved in the contrapositive costume. Costumes COMPOSE, and the working mathematician changes coats mid-proof without ceremony. Second, the decimal note: irrational means the decimal expansion of √2 neither terminates nor repeats — 1.4142135624… runs on without pattern forever, because a terminating or repeating decimal converts back to a fraction, and no fraction exists. And yet the rationals crowd the root from both sides at every scale — 1.1’s density witness 7/12 showed the fractions packed tight on the line — they simply never land. The cage has no door: pinned at 1.4142136, approached by fractions from every side, and owned by none of them.',
    },

    /* -------------------------------------------------------------- */
    /* 5. quantified statements and the counterexample craft             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Quantified Statements and the Counterexample Craft' },
    {
      kind: 'para',
      text: 'Every theorem this lesson has proved was a quantified statement wearing plain clothes: “for every integer n, if n² is even then n is even” is ∀n ∈ ℤ (n² even → n even); “√2 is irrational” is a negated existential; the wall of Figure F6 is ∀ primes p (p is odd). 1.2 built the quantifier laws — the loops that read ∀ and ∃ over finite domains, and the swap ¬∀x P(x) ≡ ∃x ¬P(x) — and this section fuses those laws with the lone-leak law of Equation (1.2) into the single most profitable weapon in the working mathematician’s kit: the refutation law, the legal basis of the counterexample craft.',
    },
    {
      kind: 'equation',
      latex: '\\lnot \\forall x \\, \\bigl( P(x) \\to Q(x) \\bigr) \\;\\equiv\\; \\exists x \\, \\bigl( P(x) \\land \\lnot Q(x) \\bigr) \\tag{1.3}',
      note: 'The refutation law: a universal claim dies exactly when SOME element holds the premise and breaks the conclusion — the (T, F) row hunted in the wild. To refute “all primes are odd”, exhibit one prime that is not odd. To refute “everyone drinks tea or coffee”, exhibit one person who drinks neither. The law is the composition of 1.2’s quantifier swap with the lone-leak law of Equation (1.2), and the derivation below builds it in two moves.',
    },
    {
      kind: 'derivation',
      title: 'The refutation law, assembled from two earlier laws',
      statement: 'Claim: ¬∀x (P(x) → Q(x)) ≡ ∃x (P(x) ∧ ¬Q(x)). The proof composes the quantifier swap of 1.2 with the lone-leak law of Equation (1.2) — two laws this book already owns, one new law earned for free.',
      steps: [
        {
          label: 'Negate the quantifier',
          formula: '\\lnot \\forall x \\, F(x) \\;\\equiv\\; \\exists x \\, \\lnot F(x)',
          explanation: 'The universal loop fails exactly when some element fails: 1.2’s swap. Over a finite domain the reading is literal — sweep the loop, and “no case passes” is the same event as “some case fails”. Over infinite domains the law still holds; its careful semantics is the Mathematical Logic book’s ground, on the far side of this book’s fold.',
        },
        {
          label: 'Name the inner statement',
          formula: 'F(x) \\;=\\; \\bigl( P(x) \\to Q(x) \\bigr)',
          explanation: 'The claim’s inner form is an implication, element by element: for each x, the promise “if P(x) holds of x then Q(x) holds of x”. The negation must now enter this implication.',
        },
        {
          label: 'Negate the inner statement',
          formula: '\\lnot \\bigl( P(x) \\to Q(x) \\bigr) \\;\\equiv\\; P(x) \\land \\lnot Q(x)',
          explanation: 'The lone-leak law, Equation (1.2): a conditional fails in exactly one way — premise honoured, conclusion broken. To deny the promise is to keep P(x) and refuse Q(x). The (T, F) row, realised as a single element.',
        },
        {
          label: 'Compose',
          formula: '\\lnot \\forall x \\, (P(x) \\to Q(x)) \\;\\equiv\\; \\exists x \\, \\bigl( P(x) \\land \\lnot Q(x) \\bigr)',
          explanation: 'Substitute the inner law into the outer swap: the failing element must hold the premise AND break the conclusion. Nothing else counts — an element that fails the premise breaks no promise, and an element that satisfies both sides supports the claim rather than refuting it.',
        },
      ],
      result: 'To kill a ∀-claim, one witness suffices: find an x with P(x) true and Q(x) false. To kill an ∃-claim, no single witness exists — the whole universal negation must be proved. The witness economy is asymmetric, and every examination counterexample item prices the asymmetry.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Counterexample',
      text: 'An element a is said to be a COUNTEREXAMPLE to the claim ∀x (P(x) → Q(x)) when P(a) holds and Q(a) fails — the premise true, the conclusion false, at one named element. Thus the prime 2 is a counterexample to “all primes are odd”: 2 is prime (its only positive divisors are 1 and 2) and 2 is even. A single counterexample refutes a universal claim completely; no number of confirming examples can rescue the claim from one — the two disagreement rows of the census are the small print, and the refutation law is the licence.',
    },
    {
      kind: 'figure',
      caption: 'The counterexample dart. Left: the wall, built of bricks — the universal claim “∀ primes p : p is odd”, set on a plaque. The dart, orange, flies in from the upper right: it is labelled 2 — even AND prime — and its tip strikes the plaque dead centre, ringed in red. The verdict stamp appears beside the impact: REFUTED. Right: the surviving census — 3 odd, 5 odd, 7 odd, 11 odd, every surviving prime checking green — with the honest verdict beneath: a thousand green checks cannot repair one red X. The wall was built from infinitely many green checks, and it took one number to knock it down: 2 is prime, 2 is even, the (T, F) row realised, the claim dead.',
      svg: dm104F6(
        'The counterexample dart: the universal claim that all primes are odd, built as a brick wall and pierced by the dart labelled 2, the even prime',
        'A brick wall on the left carries a plaque reading for all primes p, p is odd. An orange dart labelled 2 — even and prime — flies from the upper right and strikes the plaque, leaving a red ring at the impact and a red stamp reading refuted. A panel on the right lists the surviving odd primes 3, 5, 7 and 11 with green checks, and a caption notes that a thousand green checks cannot repair one red X. Footnotes cite the refutation law and the witness economy.',
      ),
    },
    {
      kind: 'para',
      text: 'Price the dart honestly. The claim “all primes are odd” is supported by every odd prime there has ever been — 3, 5, 7, 11, and uncountably many more of them, every check green. The support is worthless, and the refutation law says exactly why: the claim dies at the first element holding the premise and breaking the conclusion, and such an element exists — the number 2. Is 2 prime? Its positive divisors are 1 and 2, and no others — the definition of prime, satisfied. Is 2 odd? No: 2 = 2·1, the even certificate. So 2 holds the premise (prime) and breaks the conclusion (odd), and the wall falls. The witness economy from 1.2 returns with its full force: a ∀ claim dies to ONE counterexample, an ∃ claim lives from ONE witness — never audit the whole domain when one element settles the verdict. Hunt the witness, name it, stop.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Vacuous truth',
      text: 'A universal claim ∀x ∈ D (P(x)) is said to be VACUOUSLY TRUE when the domain D is empty — true not because elements pass the test but because there are no elements to fail it. Thus ∀x ∈ ∅ (x > 100) is TRUE, and so is its apparent opposite ∀x ∈ ∅ (x ≤ 100): both hold vacuously, and there is no contradiction, because no x exists to disagree with either. The refutation law explains the phenomenon precisely: to refute the claim you need an element of D where the test fails, and the empty set has no elements at all — the hunt for a counterexample cannot even begin. 1.2 priced the vacuous ROWS of the truth table (a failed premise activates no promise); this is the vacuous DOMAIN, the second and stranger register of the same idea.',
    },
    {
      kind: 'figure',
      caption: 'The vacuous-truth empty room. Left: the room — a rectangle, door open, nothing inside, labelled THE EMPTY DOMAIN — ∅; the text inside reads “no elements — nothing to scan”, and the two dashed sweep circles of the audit find nothing at all. The scan chip reports honestly: 0 checks, 0 failures. Right, the claim board: CLAIM: ∀x ∈ ∅ : x > 100 — and beneath it the verdict, green: TRUE — VACUOUSLY. The audit column counts the work: rows to audit 0, failures found 0, and the reason in one line — a counterexample needs an x, and the room holds none. The twin oddity is printed honestly at the bottom right: ∀x ∈ ∅ (x > 100) and ∀x ∈ ∅ (x ≤ 100) are BOTH true. No element exists to disagree with either — the empty room keeps every promise ever made to it.',
      svg: dm104F7(
        'The vacuous truth empty room: an empty domain where the claim that every x exceeds 100 is true vacuously, because there is no element to fail it',
        'An empty room on the left labelled the empty domain, with a door and no elements inside, two dashed sweep circles finding nothing, and a chip reporting zero checks and zero failures. On the right, a claim board reads for all x in the empty set, x exceeds 100, with a green verdict chip reading true, vacuously. Lines state that there are no rows to audit and no failures, that a counterexample needs an element and the room holds none, and that the claims x exceeds 100 and x is at most 100 are both true. Footnotes distinguish the vacuous rows of the census from the empty domain.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the census craft, where the counterexample economy meets counting. A survey of 100 people finds: 51 drink tea, 45 drink coffee, and 30 drink both. The inclusion–exclusion census of 1.3 — there on 40 students with 22 + 18 − 9 = 31 in the union and 9 in neither — lands here on the fuller register: at least one of the two drinks is taken by 51 + 45 − 30 = 66 people, and the tea-and-coffee refusers number 100 − 66 = 34. Every part of the census is a quantifier claim in disguise: “everyone drinks at least one” is a ∀ over the 100 — refuted by any one of the 34 refusers, thirty-four witnesses standing by; “someone drinks both” is an ∃ — proved by any one of the 30; and the exact counts are what turn the logic into arithmetic. The formula earns its place on the card list.',
    },
    {
      kind: 'equation',
      latex: '|A \\cup B| \\;=\\; |A| + |B| - |A \\cap B| \\tag{1.4}',
      note: 'Two-set inclusion–exclusion: subtract the overlap once because it was counted twice. The pinned census: |T| = 51, |C| = 45, |T ∩ C| = 30, so |T ∪ C| = 51 + 45 − 30 = 66 at least one, and 100 − 66 = 34 neither. The three-set version and its signs belong to the counting chapters; the exercise ladder runs this two-set form at L5, with the 34 refusers doing the counterexample work.',
    },
    {
      kind: 'table',
      caption: 'The 100-people census, resolved into its four disjoint rooms. Both drinks is the overlap that inclusion–exclusion subtracted; the two “only” rooms are the differences 51 − 30 = 21 and 45 − 30 = 15; and the neither room is the complement of the union, 100 − 66 = 34 — thirty-four standing witnesses against the claim that everyone drinks at least one. The four rooms sum to exactly 100, which is the audit that catches every arithmetic slip in the census: 21 + 30 + 15 + 34 = 100.',
      head: ['room', 'who', 'count', 'the check'],
      rows: [
        ['tea only', 'in T, not in C', '21', '51 − 30 = 21'],
        ['both', 'in T ∩ C', '30', 'the surveyed overlap'],
        ['coffee only', 'in C, not in T', '15', '45 − 30 = 15'],
        ['neither', 'outside T ∪ C', '34', '100 − 66 = 34'],
        ['at least one', 'in T ∪ C', '66', '51 + 45 − 30 = 66'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Census, witness, counterexample — choose the weapon by the quantifier',
      text: 'The three moves of this section, sorted once. A UNIVERSAL claim (∀) is killed by ONE counterexample — the prime 2 kills the prime wall, any of the 34 refusers kills “everyone drinks at least one”. An EXISTENTIAL claim (∃) is PROVED by ONE witness — any of the 30 proves “someone drinks both”, and no census of the other 70 can compete. And when the question asks HOW MANY, no single element suffices: run the census — inclusion–exclusion, the four rooms, the audit that sums to 100. The refutation law is the legal basis of the first two moves; the third is 1.3’s ground, borrowed with credit. In the GATE CS register the three arrive dressed as multiple-choice items; the costume changes, the quantifier does not.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape and the chapter arc                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape and the Chapter Arc' },
    {
      kind: 'para',
      text: 'The register this lesson trains you for is two-voiced, and both voices examine this lesson’s numbers hard. The UNIVERSITY COURSE — the first discrete mathematics course of a computer science degree, taught worldwide on the Rosen scope — asks for working fluency: run the four-way census, write a contrapositive proof of a parity claim, reproduce the √2 descent with every rung named, refute a universal claim with one honest witness, and state which law licenses each move. GATE CS — the graduate examination for computer science, the most examined discrete syllabus there is — asks the same mathematics in multiple-choice costume, where the trap options are engineered from exactly the errors this lesson has priced: the converse smuggled in as the contrapositive, the inverse offered as the equivalent, the census offered as the proof, the bracketing offered as the non-existence. The callout lists the five costumes; the three illustrations run them at full length; the fifteen exercises drill them at six levels, the L4 and L5 rows labelled exam-style in that register — never as real past-paper questions, which this book does not reproduce.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The five costumes, with the pinned numbers',
      text: '(1) CONTRAPOSITIVE RECOGNITION: given “if p then q”, the equivalent is “if ¬q then ¬p” — both columns T, F, T, T; the engineered distractors are the converse q → p (FALSE at n = 6 in the divisibility witness) and the inverse ¬p → ¬q, which are equivalent to each other, T, T, F, T, and to nothing in class A. (2) THE PARITY REGISTER: the odd-square lemma (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1 with the witness 9² = 81 = 2·40 + 1 at k = 4, and the even-square twin (2k)² = 4k² = 2(2k²) with the witness 12² = 144 = 2·72 at k = 6 — the census pair 36 even (6 even), 49 odd (7 odd) audits both. (3) THE √2 STRUCTURE: know the rungs cold — lowest terms, p² = 2q², the parity lemma, p = 2m, the descent step 4m² = 2q² → q² = 2m², the lemma again, the both-even contradiction — with the bracketing witnesses 1.4² = 1.96 < 2 < 2.25 = 1.5² and the pinned value 1.4142136 (7 dp), 1.4142135624 (10 dp); the distractors swap the descent step for its reverse or forget which promise breaks. (4) COUNTEREXAMPLE ITEMS: one witness kills a ∀ — the prime 2 (even AND prime) executes “all primes are odd”; ∀x ∈ ∅ (x > 100) is vacuously TRUE, not false; and the 66/34 census hands the examiner thirty-four refusers. (5) CENSUS ITEMS: 51 + 45 − 30 = 66 at least one, 100 − 66 = 34 neither, with the four-room audit 21 + 30 + 15 + 34 = 100. In the GATE register all five arrive as multiple choice; in the university course as working problems — the same mathematics wearing two coats.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the recognition item, run and refused',
      steps: [
        'The item offers: “If n² is even, then n is even.” Which of the following is logically equivalent? (a) if n is even, then n² is even — the CONVERSE; (b) if n is odd, then n² is odd — the CONTRAPOSITIVE; (c) if n² is not even, then n is not even; (d) n is even or n² is odd.',
        'Name the family before reading verdicts: the original is p → q with p = “n² even”, q = “n even”; the contrapositive is ¬q → ¬p = “if n is odd then n² is odd”.',
        'Check (b) against the census: the contrapositive column matches the original on all four rows — the equivalence of Equation (1.1), proved row by row.',
        'Refuse (a): the converse — q → p, true here, but equivalence is not truth; the classes disagree at (T, F) and (F, T), and the n = 6 witness of section (i) shows the swap can be fatal in other statements.',
        'Refuse (c): that is the INVERSE wearing a not-quite costume — ¬p → ¬q, class B, not class A. Refuse (d): a disjunctive restatement can be lawful (¬p ∨ q) but this one is the wrong disjunction — it reads q ∨ ¬p, a different animal.',
        'Hence the answer: (b), and the defence is mechanical — write ¬q → ¬p from the statement BEFORE looking at any option.',
      ],
      answer: 'The equivalent is (b) “if n is odd, then n² is odd” — the contrapositive, Equation (1.1); the converse (a) and inverse (c) are class B and prove nothing about the original; (d) is the wrong disjunction.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the √2 structure item, named rung by rung',
      steps: [
        'The item asks: in the proof that √2 is irrational, where exactly does the argument use the lowest-terms assumption, and which rung is the descent step?',
        'Rebuild the ladder: assume √2 = p/q in lowest terms; square to p² = 2q²; read p² even; wear the parity lemma — p even; write p = 2m; substitute to 4m² = 2q²; HALVE — q² = 2m², the descent step; wear the lemma again — q even.',
        'Locate the lowest-terms use: it happens TWICE — once at the start (every fraction has a lowest-terms form, so the assumption is free) and once at the end, where “both p and q even” contradicts “no common factor”: THAT rung is where the promise breaks, and it is the contradiction itself.',
        'Name the descent step: 4m² = 2q² → q² = 2m² — the halving that carries the evenness from the numerator down into the denominator; the engine pins it as p = 2m → 4m² = 2q² → q² = 2m².',
        'Refuse the engineered distractors: “the descent step is dividing by q²” (that was rung 2, the squaring); “lowest terms is used when squaring” (squaring is reversible and needs no promise); “the parity lemma is applied to q first” (the lemma visits p first — order matters to the narrative, not the logic, and the rungs are numbered on the ladder).',
        'Hence the answer: the descent step is the halving 4m² = 2q² → q² = 2m², and lowest terms breaks at the final rung — both even against gcd(p, q) = 1.',
      ],
      answer: 'The descent step is 4m² = 2q² → q² = 2m² (the halving); the lowest-terms promise is broken at the last rung, where both p and q come out even — 2 | p and 2 | q against gcd(p, q) = 1: the contradiction.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the counterexample item, three witnesses',
      steps: [
        'The item asks which of the following universal claims are FALSE, over the integers, and to exhibit a witness for each false one: (i) every prime is odd; (ii) for all n, n² > 0; (iii) every composite number is even; (iv) for all positive n, n² ≥ 2n.',
        'Take (i): the wall of Figure F6 — the witness is 2: prime (divisors 1 and 2 only) and even; premise held, conclusion broken: FALSE.',
        'Take (ii): n = 0 gives 0² = 0, which is not greater than 0: FALSE — the empty-handed witness; note n = 0 is an integer and the claim did not exclude it.',
        'Take (iii): 9 is composite (9 = 3·3) and odd: FALSE — the witness holds the premise (composite) and breaks the conclusion (even).',
        'Take (iv): test the boundary first, n = 1: 1² = 1 and 2·1 = 2, so 1 ≥ 2 fails: FALSE — the smallest positive integer is always the first place to hunt.',
        'Hence all four are false, each killed by ONE named witness — and the craft rule: hunt where the premise is easy to satisfy and the conclusion is hardest to keep; small numbers first, boundary cases always.',
      ],
      answer: 'All four are false: (i) witness 2; (ii) witness 0; (iii) witness 9; (iv) witness n = 1 — one counterexample per claim, per the refutation law ¬∀x(P(x) → Q(x)) = ∃x(P(x) ∧ ¬Q(x)).',
    },
    {
      kind: 'para',
      text: 'The chapter ahead, named once so the arc is never a surprise. Lesson 1.5 runs the function census — surjections, injections, inverses and composition: the machines classified by whether they collide (one-to-one), cover (onto), or fold into each other, with the pinned witnesses g∘f(3) = 16 against f∘g(3) = 10 to remind you that order matters. Lesson 1.6 builds the products and closes the chapter — Cartesian pairs, power sets, and the bijection that pairs the eight subsets of a three-element set with the eight three-bit strings, {1,3} ↔ 101. Both lessons will lean on this one: the one-to-one and onto definitions are read through ∀ and ∃ — quantified implications, exactly the statements whose proofs and refutations this lesson trained — and the injection and surjection arguments of 1.5 are contrapositive and contradiction costumes at work. The proof spine of chapter 1 is now assembled: 1.2 supplied the language, 1.4 the techniques, and the next two lessons spend both.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [1, 3, 2, 4, 3] — PINNED, exact 13243)                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'On the four-row census, which statement about the conditional’s family is exactly right?',
          options: [
            'the original p → q and its converse q → p agree on all four rows — a swap never changes a verdict',
            'the contrapositive ¬q → ¬p agrees with the original p → q on all four rows, while the converse q → p disagrees with the original at exactly the two mixed rows (T, F) and (F, T)',
            'the inverse ¬p → ¬q agrees with the original on all four rows — negating both atoms is the free licence',
            'the contrapositive differs from the original at exactly (T, F) and (F, T) — the disagreement rows belong to every swap',
            'all four conditionals are mutually equivalent on the census — the family is one statement in four grammars',
          ],
          answer: 1,
          explain: 'Run the census column by column: the original reads T, F, T, T and so does the contrapositive — agreement on every row, Equation (1.1); the converse and the inverse both read T, T, F, T; and the first and third columns differ exactly at (T, F) and (F, T) — option (b), the compass’s red rings. Option (a) is the swap fallacy: a swap changes a verdict precisely on the mixed rows, where the atoms disagree. Option (c) hands the inverse the contrapositive’s licence: negating both atoms without swapping stays in class B, equivalent to the converse only. Option (d) blames the wrong family — the mixed rows are where the original and the CONVERSE disagree, not the original and its contrapositive, which never disagree. Option (e) dissolves the two classes into one: the census splits the family 2–2.',
        },
        {
          q: 'The pin engine’s parity register reads: 9² = 81 = 2·40 + 1 and 12² = 144 = 2·72. Which reading of the two witnesses is exactly right?',
          options: [
            '81 witnesses the even-square lemma and 144 the odd-square lemma — each square carries the OPPOSITE parity of its base',
            'both witnesses audit the odd-square lemma — every square is of the form 2·(integer) + 1',
            'the witnesses are checks, so they prove nothing: a census of two values can never support a lemma about all integers',
            '81 = 2·40 + 1 is the odd-square lemma at k = 4 (base 2k + 1 = 9), and 144 = 2·72 is the even-square lemma at k = 6 (base 2k = 12) — each square inherits its base’s parity',
            'the two witnesses contradict each other: a square cannot be both 2·40 + 1 and 2·72 in the same lemma',
          ],
          answer: 3,
          explain: 'Read the bases: 81 is the square of 9 = 2·4 + 1 — an odd base — and 2·40 + 1 is the lemma’s shape 2(2k² + 2k) + 1 at k = 4, so 81 audits the ODD-square lemma; 144 is the square of 12 = 2·6 — an even base — and 2·72 is the twin’s shape 2(2k²) at k = 6: option (d), the 81/144 register in one line. Option (a) reverses the parities — the theorem is that squares INHERIT parity, never flip it; the census pair 36 even (6 even) and 49 odd (7 odd) audits exactly this. Option (b) forgets the twin: even squares are 2·(integer) with no + 1. Option (c) is half right and useless: the witnesses are audits, but the LEMMA — the expansion (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1 — is the proof for every k at once. Option (e) invents a conflict between two lemmas about different lanes.',
        },
        {
          q: 'Why was CONTRADICTION the natural costume for proving that √2 is irrational?',
          options: [
            'because the value 1.4142136 is infinite — only contradiction can handle an infinite decimal expansion',
            'because square roots are conventionally proved by contradiction — the costume is the tradition, not the mathematics',
            'because the goal is a NEGATION — no integers p, q with (p/q)² = 2 exist — and a non-existence claim is proved by assuming the existence and deriving an impossibility',
            'because the bracketing 1.96 < 2 < 2.25 fails to pin the value, so a stronger method was needed',
            'because the contrapositive costume cannot prove anything about integers — contradiction is the only costume that can',
          ],
          answer: 2,
          explain: 'Read the goal’s shape: “no fraction squares to 2” is a NEGATED EXISTENTIAL — nothing to construct toward a “no”, so the direct costume has no march; assume the positive (some p/q in lowest terms squares to 2) and hunt the absurdity, which the nine rungs deliver as both-even against lowest terms: option (c). Option (a) confuses proof with digits: the proof never mentions decimals — the bracketing witnesses 1.96 and 2.25 are location work, not proof work. Option (b) is habit, not mathematics: the costume is chosen from the goal’s shape, never from tradition. Option (d) misreads the bracketing: 1.4² = 1.96 < 2 < 2.25 = 1.5² pins the root strictly between 1.4 and 1.5 — the cage was never in doubt; the fraction question was. Option (e) overreaches: the contrapositive proves plenty about integers — the parity theorem itself — it serves implications, and a non-existence claim is not one; the √2 proof wore it twice, at rungs 4 and 8.',
        },
        {
          q: 'The claim “every prime number is odd” stands before you. What settles its fate?',
          options: [
            'the surviving census — 3, 5, 7, 11, … all odd, every check green — confirms the claim',
            'the census of the first thousand primes, which are all odd, settles it up to a thousand and beyond by extrapolation',
            'the vacuous-truth law: primes live in the empty set, so the claim holds vacuously',
            'the parity census 36 even (6 even), 49 odd (7 odd), which shows odd squares dominate',
            'the single witness 2 — prime AND even — one counterexample, and the ∀ claim is dead by the refutation law',
          ],
          answer: 4,
          explain: 'Run the refutation law: ¬∀x (P(x) → Q(x)) = ∃x (P(x) ∧ ¬Q(x)) — the claim dies at one element holding the premise and breaking the conclusion, and 2 is that element: prime (divisors 1 and 2 only) and even — option (e), the dart of Figure F6. Option (a) is the green-check fallacy: infinitely many confirmations cannot rescue a universal from ONE counterexample — the witness economy. Option (b) adds the extrapolation sin: no finite census implies a universal — verification is never proof. Option (c) relocates the primes to a set they do not live in: the primes are infinitely many, not zero — vacuous truth is the empty DOMAIN’s property, priced by the empty room on ∀x ∈ ∅ (x > 100), which is TRUE precisely because no element exists to fail the test. Option (d) is a register from another room: the census pair 36 even and 49 odd audits the parity theorem about squares, not primality.',
        },
        {
          q: 'A survey of 100 people finds 51 drink tea, 45 drink coffee and 30 drink both. How many drink at least one, and how many drink neither?',
          options: [
            '96 at least one and 4 neither — just add: 51 + 45 = 96, the overlap is already inside the counts',
            '36 at least one and 64 neither — the overlap was double-counted, so remove it twice: 96 − 2·30 = 36',
            '81 at least one and 19 neither — average the two counts and add the overlap: (51 + 45)/2 + 30 = 81',
            '66 at least one and 34 neither — inclusion–exclusion: 51 + 45 − 30 = 66, and 100 − 66 = 34',
            '30 at least one and 70 neither — only the both-drinkers are certain; the rest is unverified',
          ],
          answer: 3,
          explain: 'Run the two-set census: |T ∪ C| = 51 + 45 − 30 = 66 at least one, and the complement gives 100 − 66 = 34 neither — option (d), the four rooms 21 + 30 + 15 + 34 auditing to 100. Option (a) forgets the subtraction: the 30 both-drinkers are counted once in the 51 and again in the 45. Option (b) overcorrects — subtracting the overlap twice removes it entirely, but the both-drinkers do drink at least one. Option (c) averages two different censuses — (51 + 45)/2 = 48 is nobody’s census, a number belonging to no room in the diagram. Option (e) confuses “at least one” with “both” — the 30 is the intersection, the smallest room; the union is the largest claim. And the examiner’s counterexample note: the 34 refusers are thirty-four standing witnesses against “everyone drinks at least one” — one would have sufficed.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Proof Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Run the four-way census by hand for the four rows (T, T), (T, F), (F, T), (F, F): compute the original column p → q and the contrapositive column ¬q → ¬p, state where the two columns disagree (if anywhere), and name the single row where both leak.',
            solution: [
              'Lay the four rows: (T, T), (T, F), (F, T), (F, F) — the complete universe of cases.',
              'Original column: p → q leaks only at (T, F), so the column reads T, F, T, T.',
              'Contrapositive column, row by row: at (T, F), ¬q = T and ¬p = F, so the row reads T → F — FALSE; at (F, T), the premise ¬q fails — TRUE; the two matching rows flip together — TRUE. The column reads T, F, T, T.',
              'Compare: the columns match on every row — they disagree NOWHERE — and both leak at exactly the one row (T, F).',
              'Hence the equivalence of Equation (1.1), verified by hand on all four rows.',
            ],
            answer: 'The columns agree on all four rows — p → q ≡ ¬q → ¬p, disagreement nowhere; the single shared leak is the row (T, F), premise true, conclusion false.',
            figures: [
              {
                caption: 'Solved on the figure: the contrapositive computed row by row, every cell engine-computed — the columns match line for line, and the refutation core strip beneath shows ¬(p → q) and p ∧ ¬q agreeing on F, T, F, F.',
                svg: dm104S1(),
              },
            ],
          },
          {
            q: 'Write the converse, the inverse and the contrapositive of each conditional, in words: (i) “if n is divisible by 6, then n is even”; (ii) “if n² is even, then n is even”; (iii) “if a number is prime, then it is greater than 1”.',
            solution: [
              'Recall the anatomy: the converse swaps (q → p); the inverse negates both and keeps order (¬p → ¬q); the contrapositive negates both AND swaps (¬q → ¬p).',
              'Take (i): converse “if n is even then n is divisible by 6” (FALSE, witness 2); inverse “if n is not divisible by 6 then n is not even” (FALSE, same witness); contrapositive “if n is odd then n is not divisible by 6” (TRUE).',
              'Take (ii): converse “if n is even then n² is even” (TRUE — the twin); inverse “if n² is odd then n is odd” (TRUE — the twin’s contrapositive); contrapositive “if n is odd then n² is odd” (TRUE — the odd-square lemma).',
              'Take (iii): converse “if greater than 1 then prime” (FALSE, witness 4); inverse “if not prime then not greater than 1” (FALSE, witness 4); contrapositive “if not greater than 1 then not prime” (TRUE).',
              'Check the class law on each: converse and inverse die together at the same kind of witness — equivalent to each other, never to the original.',
            ],
            answer: '(i) converse “n even → n divisible by 6” (F, witness 2), inverse “n not divisible by 6 → n not even” (F), contrapositive “n odd → n not divisible by 6” (T); (ii) converse “n even → n² even” (T), inverse “n² odd → n odd” (T), contrapositive “n odd → n² odd” (T); (iii) converse “greater than 1 → prime” (F, witness 4), inverse “not prime → not greater than 1” (F, witness 4), contrapositive “not greater than 1 → not prime” (T).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Prove directly, in two moves, that if n is even then n² is even AND 4 divides n²; verify the whole chain at k = 6.',
            solution: [
              'Announce the costume: direct — the premise hands over a form, so march forward: n = 2k.',
              'Square: n² = (2k)² = 4k² = 2(2k²) — even — and n² = 4(k²), so 4 divides it.',
              'Verify the whole chain at k = 6: n = 12, n² = 144 = 2·72 = 4·36 — every number computed.',
            ],
            answer: 'n = 2k gives n² = 4k² = 2(2k²): even, and 4 | n² since n² = 4(k²); verified at k = 6: 12² = 144 = 2·72 = 4·36.',
          },
          {
            q: 'The conditional “if n is divisible by 4 then n is even” is TRUE. Exhibit an integer that REALISES the row (T, F) for the converse, and an integer that realises the row (T, F) for the inverse; then state the verdicts of all four family members.',
            solution: [
              'Write the family: p = “n divisible by 4”, q = “n even”; the original p → q is TRUE (n = 4k = 2(2k)).',
              'Hunt the converse’s (T, F) row — needs q true, p false: take n = 6, even and not divisible by 4. The converse “if n is even then n is divisible by 4” is FALSE, killed by one witness.',
              'Hunt the inverse’s (T, F) row — needs ¬p true, ¬q false: n = 6 again — not divisible by 4, but even. The inverse is FALSE at the same witness.',
              'Class law: the converse and the inverse die together at n = 6, exactly as the census promised — they are equivalent to each other.',
              'The contrapositive “if n is odd then n is not divisible by 4” is TRUE by Equation (1.1).',
            ],
            answer: 'Witness n = 6 realises (T, F) for BOTH the converse and the inverse: even, yet not divisible by 4. Verdicts: original TRUE, contrapositive TRUE (class A); converse FALSE, inverse FALSE (class B).',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Run the odd-square lemma at k = 1, 4 and 10: for each, compute 2k + 1, its square, and the regrouped form 2(2k² + 2k) + 1, and confirm the two agree.',
            solution: [
              'The lemma: n = 2k + 1 forces n² = 2(2k² + 2k) + 1.',
              'k = 1: the number is 3, the square 9, the regrouped form 2·4 + 1 = 9 — agreement.',
              'k = 4: the number is 9, the square 81, the regrouped form 2·40 + 1 = 81 — the standing witness.',
              'k = 10: the number is 21, the square 441, the regrouped form 2·220 + 1 = 441 — agreement.',
              'Hence the register: 9 = 2·4 + 1, 81 = 2·40 + 1, 441 = 2·220 + 1 — three audits of the one lemma, all odd.',
            ],
            answer: 'k = 1: 3² = 9 = 2·4 + 1; k = 4: 9² = 81 = 2·40 + 1; k = 10: 21² = 441 = 2·220 + 1 — the lemma’s shape 2·(integer) + 1 holds at every pinned value.',
          },
          {
            q: 'Run the parity census on the integers 1 through 10: list all ten squares, split them by parity, count each class, and confirm that every square’s parity matches its base’s. What does the census audit, and what does the lemma prove, that the census cannot?',
            solution: [
              'List the squares of 1 through 10: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.',
              'Split: even squares 4, 16, 36, 64, 100 (bases 2, 4, 6, 8, 10); odd squares 1, 9, 25, 49, 81 (bases 1, 3, 5, 7, 9) — no square switched sides.',
              'The engine’s census pair agrees: 6² = 36 even (6 even), 7² = 49 odd (7 odd).',
              'Divide the labour honestly: the census AUDITS the first ten integers; the lemma PROVES the inheritance for ALL integers at once, because its k was arbitrary — verification is never proof.',
            ],
            answer: 'Squares 1, 4, 9, 16, 25, 36, 49, 64, 81, 100: five even (from bases 2, 4, 6, 8, 10) and five odd (from bases 1, 3, 5, 7, 9); the census audits the first ten integers, while the lemma — n odd → n² = 2(2k² + 2k) + 1 — proves the parity inheritance for every integer at once.',
          },
          {
            q: 'Prove by contrapositive: if 5n + 3 is even, then n is odd. Verify at n = 4 and n = 10, and name the costume’s assumption.',
            solution: [
              'Read the shape: premise awkward, negated conclusion rich — contrapositive: prove “if n is even, then 5n + 3 is odd”.',
              'Assume n = 2k and march: 5n + 3 = 10k + 3 = 2(5k + 1) + 1 — odd.',
              'Conclude by Equation (1.1): if 5n + 3 is even, then n is odd — the costume’s assumption was “n even”, the negated conclusion.',
              'Verify: n = 4 gives 23 = 2·11 + 1 and n = 10 gives 53 = 2·26 + 1 — odd, as the contrapositive demands.',
            ],
            answer: 'Contrapositive: n = 2k gives 5n + 3 = 10k + 3 = 2(5k + 1) + 1, odd — so if 5n + 3 is even, n is odd; verified at n = 4 (23 odd) and n = 10 (53 odd); the costume assumed n even, the negated conclusion.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE register). Consider: “If the program compiles, it type-checks.” Which of the following is logically equivalent to this statement? (a) if it type-checks, the program compiles; (b) if the program does not type-check, it did not compile; (c) if the program does not compile, it does not type-check; (d) the program compiles and it type-checks; (e) the program does not compile or it does not type-check. Name each distractor’s family membership and give the answer with your reason.',
            solution: [
              'Write the anatomy before reading verdicts: p = “compiles”, q = “type-checks”; the statement is p → q, so the equivalent must be ¬q → ¬p, by Equation (1.1).',
              '(a) is the CONVERSE q → p; (c) is the INVERSE ¬p → ¬q — class B together, neither equivalent to the original.',
              '(b) is ¬q → ¬p — the CONTRAPOSITIVE, both columns T, F, T, T: the answer.',
              '(d) is a CONJUNCTION — the negation’s shape is p ∧ ¬q, so p ∧ q is a different animal; (e) negates the wrong atom — the lawful rewrite of p → q is ¬p ∨ q.',
            ],
            answer: '(b) “if the program does not type-check, it did not compile” — the contrapositive ¬q → ¬p, equivalent by Equation (1.1); (a) converse and (c) inverse form class B, (d) is a conjunction, (e) negates the wrong atom.',
          },
          {
            q: 'Exam-style (GATE register). In the √2 descent — assume √2 = p/q lowest terms; square to p² = 2q²; conclude p even; write p = 2m; substitute to 4m² = 2q²; halve to q² = 2m²; conclude q even — identify: (i) the rung that uses the parity theorem, (ii) the rung that uses lowest terms, (iii) the descent step, and (iv) why the same argument would NOT work to prove √4 irrational.',
            solution: [
              '(i) The parity rungs: “p² even → p even” and “q² even → q even” — section (iii)’s lemma worn twice, rungs 4 and 8 of the ladder.',
              '(ii) Lowest terms enters at the FINAL rung: both p and q even contradicts gcd(p, q) = 1 — the promise breaks there, and that rung IS the contradiction.',
              '(iii) The descent step: 4m² = 2q² → q² = 2m² — the halving that carries the evenness from the numerator into the denominator; the engine pins the chain p = 2m → 4m² = 2q² → q² = 2m².',
              '(iv) Run the template on √4: p² = 4q²; p = 2m gives 4m² = 4q², so m² = q² — no parity information about q at all. The factor 4 releases both of its 2s at once, no contradiction is reached — and rightly: √4 = 2 IS rational.',
            ],
            answer: '(i) the parity theorem is worn at “p even” and “q even”; (ii) lowest terms breaks at the final rung — both even against gcd(p, q) = 1 — which is the contradiction; (iii) the descent step is 4m² = 2q² → q² = 2m²; (iv) for √4, substituting p = 2m gives 4m² = 4q², so m² = q² — the descent delivers nothing, and rightly: √4 = 2 is rational.',
          },
          {
            q: 'Exam-style (GATE register). Refute each universal claim with a single named witness, and state for each which part of the refutation law the witness satisfies: (i) every prime is odd; (ii) for every integer n, n² > 0; (iii) every composite number is even; (iv) for all positive integers n, n² ≥ 2n.',
            solution: [
              'The licence: ¬∀x (P(x) → Q(x)) = ∃x (P(x) ∧ ¬Q(x)) — the witness holds the premise and breaks the conclusion, one element, named.',
              '(i) witness 2 — prime and even: FALSE. (ii) witness 0 — 0² = 0 is not greater than 0: FALSE; the claim forgot to exclude zero.',
              '(iii) witness 9 — composite (3·3) and odd: FALSE. (iv) witness 1 — 1² = 1 < 2 = 2·1: FALSE.',
              'The hunt rule: small numbers first, boundary cases always — the witness sits where the premise is easy to hold and the conclusion hardest to keep.',
            ],
            answer: '(i) witness 2; (ii) witness 0; (iii) witness 9; (iv) witness 1 — each holds its premise and breaks its conclusion, one counterexample per claim, per the refutation law.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (university register). Prove: if n³ is even, then n is even — by contrapositive — and verify at n = 5 and n = 10.',
            solution: [
              'Announce the costume: contrapositive — prove “if n is odd, then n³ is odd”, and cash Equation (1.1).',
              'Take n = 2k + 1 and cube: n³ = (2k+1)³ = 8k³ + 12k² + 6k + 1.',
              'Regroup: n³ = 2(4k³ + 6k² + 3k) + 1 — two of an integer plus one: ODD.',
              'Conclude: the contrapositive is proved, so if n³ is even then n is even.',
              'Verify: n = 5 gives 5³ = 125 = 2·62 + 1 — odd, as the contrapositive demands; n = 10 gives 10³ = 1000 = 2·500 — the even lane keeps its cubes even.',
            ],
            answer: 'Contrapositive: n = 2k + 1 gives n³ = 8k³ + 12k² + 6k + 1 = 2(4k³ + 6k² + 3k) + 1, odd — hence n³ even forces n even; verified at n = 5 (125 = 2·62 + 1) and n = 10 (1000 = 2·500).',
          },
          {
            q: 'Exam-style (university register). Prove that √2 is irrational, naming the costume, the borrowed lemma, and every rung; state the exact bracketing 1.4² = 1.96 < 2 < 2.25 = 1.5² and the pinned value 1.4142136 (7 dp); and explain why the brackets do not by themselves prove irrationality.',
            solution: [
              'Name the costume: contradiction — the goal is a negation, so assume the positive: √2 = p/q in lowest terms, gcd(p, q) = 1.',
              'Square: p² = 2q², so p² is even; wear the borrowed lemma (the parity theorem, section iii): p is even; write p = 2m.',
              'Substitute: 4m² = 2q²; THE DESCENT STEP — halve: q² = 2m²; so q² is even; wear the lemma again: q is even.',
              'Meet the contradiction: both even against gcd(p, q) = 1 — impossible; the assumption dies; √2 is irrational.',
              'The location work is honest but separate: 1.4² = 1.96 < 2 < 2.25 = 1.5² pins the root (1.4142136 at 7 dp, 1.4142135624 at 10), but no bracket ever excluded a fraction from the cage — only the descent does that.',
            ],
            answer: 'Contradiction: assume p/q lowest terms → p² = 2q² → p even (parity lemma) → p = 2m → 4m² = 2q² → q² = 2m² (the descent step) → q even → both even against gcd(p, q) = 1: contradiction — √2 is irrational; the brackets 1.96 < 2 < 2.25 and the value 1.4142136 locate the root but never exclude a fraction from landing there — only the proof does.',
            figures: [
              {
                caption: 'Solved on the figure: the descent step drawn both ways — substitute p = 2m and square to 4m² = 2q², then the reversible halving to q² = 2m², with the engine check at m = 3 computing 36 = 36.',
                svg: dm104S2(),
              },
            ],
          },
          {
            q: 'Exam-style (university register). A census of 100 people: 51 drink tea, 45 drink coffee, 30 drink both. Compute how many drink at least one, how many drink neither, how many drink tea only and coffee only; audit the four rooms against 100; and answer with a witness: does this census refute the claim “everyone in the survey drinks at least one of the two”?',
            solution: [
              'Run inclusion–exclusion: at least one = 51 + 45 − 30 = 66 — subtract the overlap once because it was counted twice; neither = 100 − 66 = 34.',
              'Run the rooms: tea only = 51 − 30 = 21; both = 30; coffee only = 45 − 30 = 15.',
              'Audit: 21 + 30 + 15 + 34 = 100 — the four disjoint rooms account for every person exactly once.',
              'Answer the refutation question: “everyone drinks at least one” is a ∀ over the 100; it dies at ONE refuser, and 34 stand available — the census refutes the claim with witnesses to spare.',
            ],
            answer: 'At least one 66, neither 34, tea only 21, coffee only 15; audit 21 + 30 + 15 + 34 = 100; and yes — the claim is refuted: any one of the 34 refusers is a counterexample (P(x) = “in the survey”, Q(x) = “drinks at least one”; the refuser holds the premise and breaks the conclusion).',
            figures: [
              {
                caption: 'Solved on the figure: the census as a two-circle Venn diagram — tea 51 and coffee 45 overlapping in the 30, the four rooms 21, 30, 15 and 34 labelled, and the chips computing 66 = 51 + 45 − 30 and 34 = 100 − 66.',
                svg: dm104S3(),
              },
            ],
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research-flavoured. Prove that √3 is irrational on the √2 template, honestly generalizing the descent step: p² = 3q² → p divisible by 3 (because 3 is PRIME) → p = 3m → 9m² = 3q² → q² = 3m² → q divisible by 3 → contradiction. Then explain exactly where the template would break for √4, and why that break is the honest edge of the method.',
            solution: [
              'Announce the costume: contradiction on the negation “no fraction squares to 3” — assume √3 = p/q in lowest terms, gcd(p, q) = 1.',
              'Square: p² = 3q², so 3 divides p².',
              'The primality rung: 3 is PRIME, and a prime dividing the product p·p divides p — so 3 | p; write p = 3m. (For √2 the prime was 2 and the lemma was parity; here it is 3 and primality.)',
              'Substitute and square: p² = 9m² = 3q²; divide by 3: q² = 3m² — THE DESCENT STEP, honestly generalized: the divisibility by 3 descends from the numerator to the denominator.',
              'The primality rung again: 3 | q. Both divisible by 3 against lowest terms: contradiction — √3 is irrational.',
              'Break the template honestly for √4: 4 | p² does NOT force 4 | p — 4 divides 2² = 4 yet 4 does not divide 2 — so the rung needs a PRIME, the template stalls, and rightly: √4 = 2 is rational.',
            ],
            answer: '√3 is irrational: p² = 3q² → 3 | p² → 3 | p (3 prime) → p = 3m → 9m² = 3q² → q² = 3m² (the descent step) → 3 | q → both divisible by 3 against lowest terms: contradiction. For √4 the rung “4 | p² forces 4 | p” is FALSE (4 | 2² but 4 does not divide 2) — the template transfers only through a PRIME divisor, and √4 = 2 is rational.',
            figures: [
              {
                caption: 'Solved on the figure: the √3 descent as the honest twin of the √2 ladder — square to p² = 3q², the primality rung 3 | p, p = 3m, the descent step q² = 3m², both divisible by 3 — with the honesty note: 4 divides 2² yet 4 does not divide 2.',
                svg: dm104S4(),
              },
            ],
          },
          {
            q: 'Research-flavoured. Euclid’s proof that there are infinitely many primes, as a costume study: state the goal as a negation, assume the positive — some finite list p₁, p₂, …, p_k contains every prime — form the number N = p₁p₂⋯p_k + 1, and show that N has a prime divisor outside the list, contradicting the list’s exhaustiveness. Verify the engine of the step on the list 2, 3, 5, 7, 11, 13 by factoring N = 30031, and name the costume and the borrowed fact.',
            solution: [
              'State the goal as a negation: NO finite list contains every prime — a non-existence claim, so the costume is CONTRADICTION.',
              'Assume the positive: the primes ARE finite — list them all as p₁, p₂, …, p_k.',
              'Form N = p₁p₂⋯p_k + 1. N is greater than 1, so N has a prime divisor r (the borrowed fact: every integer greater than 1 owns a prime divisor — the Arithmetic and Number Systems book’s ground).',
              'Chase the absurdity: if r were on the list, r would divide both N and the product, so r would divide their difference 1 — impossible. So r is a prime OUTSIDE the list, contradicting its exhaustiveness.',
              'Verify the engine: 2·3·5·7·11·13 = 30030, so N = 30031 = 59 × 509 — both primes absent from the list, exactly as promised.',
              'Conclude: no finite list exhausts the primes — there are infinitely many.',
            ],
            answer: 'Contradiction: if p₁, …, p_k were all the primes, then N = p₁p₂⋯p_k + 1 would have a prime divisor r, and r cannot be on the list — else r divides both N and the product, so r divides 1: impossible. Hence infinitely many primes; verified on the six-prime list: N = 30030 + 1 = 30031 = 59 × 509, both new primes.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards                                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The contrapositive equivalence',
      latex: 'p \\to q \\;\\equiv\\; \\lnot q \\to \\lnot p',
      note: 'Equation (1.1), verified row by row on the four-row census — both columns T, F, T, T. The licence: prove “if p then q” by proving “if not q then not p”, for free. Dually q → p ≡ ¬p → ¬q (both T, T, F, T); the original and the converse disagree at exactly the two mixed rows (T, F) and (F, T) — the census’s warning label and the trap behind affirming the consequent.',
    },
    {
      kind: 'formula',
      name: 'The lone-leak law',
      latex: '\\lnot (p \\to q) \\;\\equiv\\; p \\land \\lnot q',
      note: 'Equation (1.2): a conditional fails in exactly one way — premise held, conclusion broken, the (T, F) row realised as a case. The engine ran it: ¬(p → q) and p ∧ ¬q both read F, T, F, F down the census. This is the inner half of the refutation law and the exact shape of every counterexample ever hunted.',
    },
    {
      kind: 'formula',
      name: 'The odd-square lemma',
      latex: '(2k+1)^{2} \\;=\\; 4k^{2} + 4k + 1 \\;=\\; 2\\,(2k^{2} + 2k) + 1',
      note: 'The contrapositive engine of the parity theorem: an odd base squares to two of an integer plus one — odd, always. Pinned witnesses: k = 1 → 3² = 9 = 2·4 + 1; k = 4 → 9² = 81 = 2·40 + 1 (the standing witness); k = 10 → 21² = 441 = 2·220 + 1. Contraposed (Equation 1.1): if n² is even then n is even.',
    },
    {
      kind: 'formula',
      name: 'The even-square lemma',
      latex: '(2k)^{2} \\;=\\; 4k^{2} \\;=\\; 2\\,(2k^{2})',
      note: 'The twin: an even base squares to two of an integer — even, always. Pinned witness at k = 6: 12² = 144 = 2·72, audited by the census pair 6² = 36 even (6 even) and 7² = 49 odd (7 odd). Together the two lemmas give the parity theorem: n² is even if and only if n is — the square inherits the parity of its base.',
    },
    {
      kind: 'formula',
      name: 'The refutation law',
      latex: '\\lnot \\forall x \\, (P(x) \\to Q(x)) \\;\\equiv\\; \\exists x \\, (P(x) \\land \\lnot Q(x))',
      note: 'Equation (1.3), composed from 1.2’s quantifier swap and the lone-leak law: a universal claim dies exactly at a witness that holds the premise and breaks the conclusion. Pinned witnesses: the prime 2 (even AND prime) executes “all primes are odd”; ∀x ∈ ∅ (x > 100) is vacuously TRUE because no witness can exist in the empty domain; and in the 100-people census any one of the 34 refusers kills “everyone drinks at least one”.',
    },
    {
      kind: 'formula',
      name: 'Two-set inclusion–exclusion',
      latex: '|A \\cup B| \\;=\\; |A| + |B| - |A \\cap B|',
      note: 'Equation (1.4): subtract the overlap once because it was counted twice. The pinned census: 51 tea, 45 coffee, 30 both → 66 at least one, and 100 − 66 = 34 neither; the four rooms 21 + 30 + 15 + 34 audit to 100. The 1.3 pattern (22 + 18 − 9 = 31 of 40) grown to the fuller register; the three-set form belongs to the counting chapters ahead.',
    },

    /* -------------------------------------------------------------- */
    /* terms                                                            */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'converse', def: 'The conditional q → p obtained from p → q by swapping premise and conclusion: “if n is even, then n is divisible by 4” is the converse of the divisibility original. Equivalent to the inverse (class B) and to neither member of class A: the original and the converse disagree at exactly the two mixed rows (T, F) and (F, T), so proving the converse proves nothing about the original — the trap priced at n = 6 and named, in the exam register, affirming the consequent.' },
        { term: 'inverse', def: 'The conditional ¬p → ¬q obtained from p → q by negating both atoms and keeping the order: “if n is not divisible by 4, then n is not even” is the inverse of the divisibility original — FALSE, killed at the same witness n = 6 where the converse dies. The census proved the pairing: the inverse column T, T, F, T matches the converse column on every row — the two live and die together, always.' },
        { term: 'contrapositive', def: 'The conditional ¬q → ¬p obtained from p → q by negating both atoms AND swapping their chairs: the conclusion’s negation moves into the premise seat. EQUIVALENT to the original — both columns read T, F, T, T, agreeing on every row (Equation 1.1) — so a proof of one is automatically a proof of the other: the free licence behind every proof by contrapositive, and the rung the √2 descent wears twice.' },
        { term: 'direct proof', def: 'A proof of p → q that assumes the premise p and derives the conclusion q by a chain of established facts — the default costume, natural when the premise hands over a form to compute with. The even-square lemma is the house micro-classic: n = 2k → n² = 4k² = 2(2k²), even — two moves, witnessed at k = 6 by 144 = 2·72.' },
        { term: 'proof by contrapositive', def: 'A proof of p → q that proves ¬q → ¬p instead, then cashes the equivalence of Equation (1.1). The costume of choice when the premise is awkward — a statement about n² says nothing about n’s form — while the negated conclusion is rich: n odd hands over the certificate 2k + 1. The parity theorem is the classic: “n odd → n² odd” is four honest lines, and the equivalence turns the win.' },
        { term: 'proof by contradiction', def: 'A proof of a statement S that assumes ¬S and derives an impossibility P ∧ ¬P, concluding S because nothing false can entail a truth (explosion). For a conditional goal the negation is exact by the lone-leak law: assume p ∧ ¬q, the (T, F) row itself. The costume of negations and non-existence claims — nothing can be constructed toward a “no” — and the costume of the √2 classic: the fraction assumption dies at the both-even rung, and only the assumption dies.' },
        { term: 'counterexample', def: 'A named element a that holds the premise and breaks the conclusion of a universal claim — P(a) true, Q(a) false — refuting ∀x (P(x) → Q(x)) completely, by the refutation law. The house witness is the prime 2: prime (premise held) and even (conclusion broken), it executes “all primes are odd” single-handedly, while infinitely many odd primes check green in vain. One counterexample suffices; no number of confirmations repairs the breach.' },
        { term: 'vacuous truth', def: 'The truth of a universal claim over an empty domain: ∀x ∈ ∅ (x > 100) is TRUE — not because elements pass the test but because there are none to fail it, so the hunt for a counterexample cannot even begin. The twin oddity is honest: ∀x ∈ ∅ (x > 100) and ∀x ∈ ∅ (x ≤ 100) are both true, with no contradiction. 1.2 priced the vacuous ROWS; this is the vacuous DOMAIN — the stranger register of the same idea.' },
        { term: 'parity', def: 'The two-way classification of integers: n is EVEN if n = 2k, ODD if n = 2k + 1 — every integer holds exactly one certificate. The parity theorem: n² is even if and only if n is, since (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1 is odd and (2k)² = 2(2k²) is even — the square inherits the parity of its base, audited by 36 even (6 even) and 49 odd (7 odd).' },
        { term: 'rational number', def: 'A number x for which integers p and q exist, q ≠ 0, with x = p/q; a non-rational number is IRRATIONAL. Every fraction has exactly one LOWEST-TERMS form, with p and q sharing no factor greater than 1 — the form the √2 proof demands and then breaks when both come out even. The witnesses 1.4² = 1.96 < 2 < 2.25 = 1.5² pin the root’s location at 1.4142136 (7 dp); the descent proves no fraction lands there.' },
        { term: 'the descent step', def: 'The hinge of the √2 proof: from p = 2m and p² = 2q², substitute to 4m² = 2q² and halve to q² = 2m² — the evenness DESCENDS from the numerator into the denominator, making the fraction reducible; re-run the proof on the reduced pair and it reduces again, forever. An infinite chain of ever-smaller denominators is impossible — the least-number principle’s ground. The engine pins the chain as p = 2m → 4m² = 2q² → q² = 2m², drawn with both arrows: the halving is exact and reversible.' },
        { term: 'the witness economy', def: 'The asymmetric arithmetic of quantified claims: a ∀ claim dies to ONE counterexample (the prime 2 kills the prime wall; any of the 34 refusers kills “everyone drinks at least one”); an ∃ claim lives from ONE witness (any of the 30 both-drinkers proves “someone drinks both”); and only a HOW-MANY question needs the whole census (51 + 45 − 30 = 66 at least one, 100 − 66 = 34 neither). Hunt the witness, name it, stop.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The four-way census split the conditional’s family into two equivalence classes — the original with its contrapositive (T, F, T, T, agreeing everywhere), the converse with the inverse (T, T, F, T, agreeing with each other and with nothing said about the original) — and pinned the disagreement rows (T, F) and (F, T) where the swap can change a verdict, with the n = 6 witness burying the converse trap. The three costumes were defined and chosen by reading the goal’s shape: direct for positive constructions, contrapositive when the premise is awkward and the negated conclusion rich, contradiction for negations — with the fold held throughout: techniques here in working form, the formal theory in the Mathematical Logic book, induction in the Domino Principle lesson that chapter 3 industrializes. The parity classic ran the contrapositive engine: (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, witnessed at 9, 81 and 441, twinned by 144 = 2·72, audited by 36 even and 49 odd. The √2 classic ran the contradiction engine: nine rungs from lowest terms through the descent step 4m² = 2q² → q² = 2m² to the both-even contradiction, bracketed by the exact witnesses 1.96 and 2.25, pinned at 1.4142136. And the counterexample craft set the refutation law loose: the prime 2 executing the prime wall, the empty room keeping every promise vacuously, and the 66/34 census counting the witnesses. Next lesson the census turns to the machines themselves — surjections, injections, inverses, composition — and the proof spine assembled here goes to work on the functions of 1.5.',
    },

/* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}
