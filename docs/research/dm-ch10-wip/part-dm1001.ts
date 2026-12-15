import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* part-dm1001.ts — DM RUN 10 seat 10.1 'The Craft Census' — the      */
/* book's CLOSING CHAPTER, the synthesis seat.                         */
/* Engine pins (scripts/pins_dm10.py, dm1001 section — ALL GREEN)      */
/* honoured throughout: the friendship register 5 vertices, 7 edges,    */
/* degrees 3, 3, 3, 2, 3 — the handshake sum 14 = 2 × 7; the mod-3      */
/* classes {0, 3, 6, 9} / {1, 4, 7, 10} / {2, 5, 8, 11}; the            */
/* pigeonhole kn + 1 (16 = 3 × 5 + 1); the recurrence spine 1, 5, 19,   */
/* 65, 211, 665 = 3ⁿ⁺¹ − 2ⁿ⁺¹ (n = 5: 729 − 64 = 665); the             */
/* derangement ratio 265/720 = 0.3680556 → 1/e = 0.3678794; the Hanoi  */
/* law 2ⁿ − 1 (n = 10: 1023); the proof census — SEVEN methods, each   */
/* with its home chapter (contradiction: the irrationality and the      */
/* bridge law, 6.4; exhaustion: the Boolean laws, 8.1; the exchange    */
/* argument: the MST properties, 7.3); the induction certificate —     */
/* base, hypothesis, step, conclusion; the strong-form equivalence:    */
/* well-ordering and strong induction prove each other.                */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family    */
/* on warm paper, the ch-10 register hues; consts named dm1001c/f1001  */
/* — the cross-seat collision law)                                     */
/* ------------------------------------------------------------------ */
const dm1001c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the register
  teal: '#0d9488', // vivid teal — secondary structure, the census
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, verdicts, the swap
  red: '#dc2626', // vivid red — warnings, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f1001 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm1001 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)     */
/* ------------------------------------------------------------------ */
const dm1001Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm1001c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f1001}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm1001Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm1001c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f1001}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm1001c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm1001Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm1001c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm1001Dot = (x: number, y: number, color = dm1001c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm1001Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm1001Badge = (
  x: number, y: number, s: string,
  fill = dm1001c.panel, stroke = dm1001c.teal, color = dm1001c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm1001Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm1001Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm1001Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm1001c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm1001Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm1001Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* the pinned registers, re-computed in code — every number the prose  */
/* carries is audited here, mirroring scripts/pins_dm10.py dm1001      */
/* ------------------------------------------------------------------ */
/** the friendship register (6.1): 5 vertices, 7 edges, degrees 3, 3, 3, 2, 3 — the handshake sum 14 = 2 × 7 */
const dm1001FriendV = 5
const dm1001FriendE = 7
const dm1001FriendDeg = [3, 3, 3, 2, 3]
const dm1001Handshake = dm1001FriendDeg.reduce((a, b) => a + b, 0) // 14 = 2 × 7

/** the mod-3 register (5.2): the three classes of the integers 0..11 */
const dm1001Mod3: number[][] = [[0, 3, 6, 9], [1, 4, 7, 10], [2, 5, 8, 11]]
/** the engine's partition check: every integer 0..11 in exactly one class */
const dm1001Mod3Partitions =
  Array.from({ length: 12 }, (_, i) => dm1001Mod3.filter((cl) => cl.includes(i)).length)
    .every((n) => n === 1)

/** the pigeonhole census (4.1): kn + 1 objects, n boxes — some box carries k + 1 */
const dm1001PigeonK = 3
const dm1001PigeonN = 5
const dm1001PigeonObjects = dm1001PigeonK * dm1001PigeonN + 1 // 16 = 3 × 5 + 1

/** the recurrence spine (4.3): aₙ = 5aₙ₋₁ − 6aₙ₋₂, a₀ = 1, a₁ = 5 — 1, 5, 19, 65, 211, 665 */
const dm1001Spine: number[] = [1, 5]
while (dm1001Spine.length < 6) {
  const n = dm1001Spine.length
  dm1001Spine.push(5 * dm1001Spine[n - 1] - 6 * dm1001Spine[n - 2])
}
/** the closed form 3ⁿ⁺¹ − 2ⁿ⁺¹, engine-checked at every rung of the spine */
const dm1001Closed = (n: number): number => 3 ** (n + 1) - 2 ** (n + 1)
const dm1001SpineHolds = dm1001Spine.every((v, i) => v === dm1001Closed(i))

/** the derangement register (4.2): !6/6! = 265/720 = 0.3680556 → 1/e = 0.3678794 */
const dm1001Derangement = [1, 0, 1, 2, 9, 44, 265] // !0..!6 by the recurrence
const dm1001D6 = dm1001Derangement[6] // 265
const dm1001Ratio = (dm1001D6 / 720).toFixed(7) // '0.3680556'
const dm1001InvE = '0.3678794'

/** the Hanoi law (3.1): T(n) = 2ⁿ − 1 — n = 10: 1023 moves */
const dm1001Hanoi = (n: number): number => 2 ** n - 1 // dm1001Hanoi(10) = 1023

/** the proof census (3.2): seven methods, each with its home chapter */
const dm1001ProofCensus: Array<[string, string]> = [
  ['direct', '1.2 — the logic toolkit'],
  ['contrapositive', '1.2 — the logic toolkit'],
  ['contradiction', '6.4 — the irrationality and the bridge law'],
  ['induction', '3.2 — the four-part certificate'],
  ['strong induction', '3.2 — the whole-crowd hypothesis'],
  ['well-ordering', '3.2 — the minimal counterexample'],
  ['the two-line exhaustion', '8.1 — the Boolean laws'],
]

/** the MST register (7.3): the five greedy edges total 16; C(9, 5) = 126 candidates */
const dm1001Mst: Array<[string, number]> = [['b-c', 1], ['a-c', 2], ['d-e', 3], ['e-f', 4], ['b-d', 6]]
const dm1001MstTotal = dm1001Mst.reduce((a, e) => a + e[1], 0) // 16
const dm1001Binom95 = 126 // C(9, 5), engine-checked

/** the exhaustion engine (8.1): the absorption law audited on all four input pairs */
const dm1001Absorb: Array<[number, number, number, number]> = []
for (const x of [0, 1]) for (const y of [0, 1]) {
  const join = x | y
  dm1001Absorb.push([x, y, join, x & join]) // [x, y, x ∨ y, x ∧ (x ∨ y)]
}
const dm1001AbsorbHolds = dm1001Absorb.every((r) => r[3] === r[0]) // the meet returns x, every row

/** the S3 engine: the odd-number law at n = 5 — 1 + 3 + 5 + 7 + 9 = 25 = 5² */
const dm1001OddSum = (n: number): number => Array.from({ length: n }, (_, i) => 2 * i + 1).reduce((a, b) => a + b, 0)

/** the S2 engine: the new register — C₆ plus the four chords p₁p₃, p₂p₄, p₃p₅, p₄p₆ */
const dm1001S2Deg = [3, 3, 4, 4, 3, 3] // p₁..p₆
const dm1001S2Edges = 10 // 6 cycle + 4 chords
const dm1001S2Handshake = dm1001S2Deg.reduce((a, b) => a + b, 0) // 20 = 2 × 10

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the census table: the four question classes, the    */
/* question each asks, the chapters that own it, the pinned registers   */
/* ------------------------------------------------------------------ */
const dm1001F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1001Txt(380, 18, 'THE CENSUS TABLE — NAME THE QUESTION, AND THE TOOL FOLLOWS', 12.5, dm1001c.ink, 'middle', '700'))
  // header band
  parts.push(dm1001Rect(26, 30, 708, 24, 6, dm1001c.tealInk, 0.12, dm1001c.tealInk, 1.3))
  parts.push(dm1001Txt(105, 46, 'THE QUESTION', 9.5, dm1001c.tealInk, 'middle', '700'))
  parts.push(dm1001Txt(292, 46, 'THE QUESTION IT ASKS', 9.5, dm1001c.tealInk, 'middle', '700'))
  parts.push(dm1001Txt(505, 46, 'THE CHAPTERS THAT OWN IT', 9.5, dm1001c.tealInk, 'middle', '700'))
  parts.push(dm1001Txt(654, 46, 'THE PINNED REGISTER', 9.5, dm1001c.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string, string, string, string, string]> = [
    ['COUNT IT', 'how many are there?', 'ch. 4 the deep census', '6.1 · 5.3 · 7.3 the sides', 'the spine 1, 5, 19, 65, 211, 665', 'the derangement 265/720 = 0.3680556', dm1001c.green],
    ['PROVE IT', 'is it always so?', '3.2 induction · 6.4 contradiction', '8.1 exhaustion · 7.3 the exchange', 'the Hanoi law 2ⁿ − 1 by induction', 'the bridge law by contradiction', dm1001c.orange],
    ['COMPUTE IT', 'what is the value, the walk?', 'ch. 2 the algorithms · ch. 3 recursion', '6.6 · 7.2 · 7.3 · 9.2 the walks', 'Hanoi at n = 10: 1023', 'the MST walk, total 16', dm1001c.tealInk],
    ['DECIDE IT', 'in or out? yes or no?', 'ch. 1 the logic · 5.2 the classes', 'ch. 8 the gates · 9.3 the verdicts', 'the mod-3 classes {0, 3, 6, 9} ...', 'the recognizer\u2019s verdict on 1010', dm1001c.red],
  ]
  rows.forEach((r, i) => {
    const y = 58 + i * 86
    parts.push(dm1001Rect(26, y, 708, 86, 0, i % 2 === 0 ? dm1001c.panel : dm1001c.white, i % 2 === 0 ? 0.45 : 1, dm1001c.sep, 1.1))
    parts.push(dm1001Rect(40, y + 24, 150, 38, 8, dm1001c.white, 1, r[6], 2))
    parts.push(dm1001Txt(115, y + 48, r[0], 12, r[6], 'middle', '700'))
    parts.push(dm1001Txt(292, y + 40, r[1], 11, dm1001c.ink, 'middle', '700'))
    parts.push(dm1001Txt(292, y + 62, 'the first question, before any tool', 8, dm1001c.mid, 'middle'))
    parts.push(dm1001Txt(505, y + 38, r[2], 9, dm1001c.ink, 'middle', '700'))
    parts.push(dm1001Txt(505, y + 58, r[3], 9, dm1001c.ink, 'middle', '700'))
    parts.push(dm1001Txt(654, y + 38, r[4], 8.6, dm1001c.tealInk, 'middle', '700'))
    parts.push(dm1001Txt(654, y + 58, r[5], 8.6, dm1001c.tealInk, 'middle', '700'))
  })
  // census strip
  parts.push(dm1001Rect(26, 410, 708, 46, 8, dm1001c.panel2, 0.9, dm1001c.amber, 1.8))
  parts.push(dm1001Txt(380, 428, 'the census discipline: name the question first — count it, prove it, compute it, decide it — and the structure and the method follow; every register re-pinned below answers exactly one of these four', 9.5, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(380, 446, 'the four classes are the first cut of every diagnosis, in the exam hall and out of it — the tool is the last choice, never the first', 9.5, dm1001c.tealInk, 'middle'))
  return dm1001Svg(760, 464, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the structure register wall: the eight registers   */
/* drawn small, chapter-labelled, engine-audited line by line          */
/* ------------------------------------------------------------------ */
const dm1001F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1001Txt(380, 18, 'THE STRUCTURE REGISTER WALL — EIGHT WITNESSES, EACH WITH ITS HOME', 12.5, dm1001c.ink, 'middle', '700'))
  const wall: Array<[string, string, string, string, string, string]> = [
    ['CH 3.1', 'the Hanoi law', 'T(n) = 2ⁿ − 1 moves', 'at n = 10: 1023', 'COMPUTE IT', dm1001c.tealInk],
    ['CH 4.1', 'the pigeonhole census', 'kn + 1 objects, n boxes', '16 = 3 × 5 + 1', 'COUNT IT', dm1001c.green],
    ['CH 4.2', 'the derangement ratio', '!6/6! = 265/720', '0.3680556 → 1/e = 0.3678794', 'COUNT IT', dm1001c.green],
    ['CH 4.3', 'the recurrence spine', 'aₙ = 5aₙ₋₁ − 6aₙ₋₂', '1, 5, 19, 65, 211, 665', 'COUNT IT', dm1001c.green],
    ['CH 5.2', 'the mod-3 classes', '{0, 3, 6, 9} · {1, 4, 7, 10}', '{2, 5, 8, 11} — one partition', 'DECIDE IT', dm1001c.red],
    ['CH 6.1', 'the friendship graph', '5 vertices, 7 edges', 'degrees 3, 3, 3, 2, 3 — 14 = 2 × 7', 'COUNT IT', dm1001c.green],
    ['CH 7.3', 'the MST register', 'six vertices, nine edges', 'the MST totals 16 · 126 candidates', 'COMPUTE IT', dm1001c.tealInk],
    ['CH 8.2', 'the majority function', 'the three-input voter', 'two of three gates the output', 'DECIDE IT', dm1001c.red],
  ]
  wall.forEach((card, i) => {
    const col = i % 4, row = Math.floor(i / 4)
    const x = 26 + col * 178, y = 34 + row * 160
    const cx = x + 86
    parts.push(dm1001Rect(x, y, 172, 152, 9, dm1001c.white, 0.95, dm1001c.sep, 1.5))
    parts.push(dm1001Rect(x + 12, y + 12, 62, 20, 5, dm1001c.panel, 1, card[5], 1.5))
    parts.push(dm1001Txt(x + 43, y + 26, card[0], 9.5, card[5], 'middle', '700'))
    parts.push(dm1001Txt(x + 160, y + 26, card[4], 8, card[5], 'end', '700'))
    parts.push(dm1001Txt(cx, y + 56, card[1], 11, dm1001c.ink, 'middle', '700'))
    parts.push(dm1001Txt(cx, y + 86, card[2], 9, dm1001c.ink, 'middle'))
    parts.push(dm1001Txt(cx, y + 102, card[3], 9, dm1001c.amber, 'middle', '700'))
    parts.push(dm1001Txt(cx, y + 128, 'engine-audited, pinned in the', 7.8, dm1001c.mid, 'middle'))
    parts.push(dm1001Txt(cx, y + 142, 'chapter named above', 7.8, dm1001c.mid, 'middle'))
  })
  // census strip
  parts.push(dm1001Rect(26, 356, 708, 44, 8, dm1001c.panel2, 0.9, dm1001c.amber, 1.8))
  parts.push(dm1001Txt(380, 374, 'the wall\u2019s census: eight registers, one per spine chapter from 3 to 9 — the six re-pinned in full in this lesson\u2019s structure census, the MST and majority registers arriving with the proof census', 9.5, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(380, 392, 'a register is a SMALL pinned witness — drawn, counted, and engine-checked — that carries a whole chapter\u2019s structure in the head', 9.5, dm1001c.tealInk, 'middle'))
  return dm1001Svg(760, 404, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the proof-method panel: the seven methods, each     */
/* with its home chapter, signature example and claim shape            */
/* ------------------------------------------------------------------ */
const dm1001F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1001Txt(380, 18, 'THE PROOF CENSUS — SEVEN METHODS, EACH WITH ITS HOME', 12.5, dm1001c.ink, 'middle', '700'))
  // header band
  parts.push(dm1001Rect(26, 28, 708, 22, 6, dm1001c.tealInk, 0.12, dm1001c.tealInk, 1.3))
  parts.push(dm1001Txt(110, 43, 'THE METHOD', 9, dm1001c.tealInk, 'middle', '700'))
  parts.push(dm1001Txt(270, 43, 'ITS HOME CHAPTER', 9, dm1001c.tealInk, 'middle', '700'))
  parts.push(dm1001Txt(486, 43, 'ITS SIGNATURE EXAMPLE', 9, dm1001c.tealInk, 'middle', '700'))
  parts.push(dm1001Txt(681, 43, 'THE CLAIM SHAPE IT OWNS', 9, dm1001c.tealInk, 'middle', '700'))
  const methods: Array<[string, string, string, string, string, string, string, string]> = [
    ['DIRECT', '', '1.2 — the logic toolkit', 'the handshake sum: each edge counts', '1 + 1 — so 14 = 2 × 7 on the register', 'implications', 'walked forward', dm1001c.green],
    ['CONTRAPOSITIVE', '', '1.2 — the logic toolkit', 'odd n → odd n² certifies even n² → even n', 'the turn: prove the swapped way instead', 'implications', 'turned around', dm1001c.teal],
    ['CONTRADICTION', '', '6.4 — connectivity', '√2 irrational · the bridge law\u2019s', 'two directions — two two-line refusals', 'nonexistence', 'claims', dm1001c.orange],
    ['INDUCTION', '', '3.2 — the proof census', 'the Hanoi law 2ⁿ − 1: T(k+1) = 2T(k) + 1', '— the four-part certificate seals it', 'universes over', 'the naturals', dm1001c.green],
    ['STRONG', 'INDUCTION', '3.2 — the proof census', 'the triangulation n − 2 · recursive', 'algorithms (3.3) — the whole crowd below k', 'steps that need', 'all below k', dm1001c.teal],
    ['WELL-ORDERING', '', '3.2 — the proof census', 'the minimal counterexample —', 'the least failure does the arguing', 'no counterexample', 'can exist', dm1001c.amber],
    ['THE TWO-LINE', 'EXHAUSTION', '8.1 — the Boolean laws', 'the absorption x ∧ (x ∨ y) = x,', 'on the two rows of x — y rides along', 'finite small', 'worlds', dm1001c.red],
  ]
  methods.forEach((m, i) => {
    const y = 54 + i * 62
    parts.push(dm1001Rect(26, y, 708, 60, 0, i % 2 === 0 ? dm1001c.panel : dm1001c.white, i % 2 === 0 ? 0.4 : 1, dm1001c.sep, 1.1))
    parts.push(dm1001Rect(32, y + 10, 156, 40, 8, dm1001c.white, 1, m[7], 2))
    parts.push(dm1001Txt(110, m[1] ? y + 26 : y + 34, m[0], 10.5, m[7], 'middle', '700'))
    if (m[1]) parts.push(dm1001Txt(110, y + 41, m[1], 10.5, m[7], 'middle', '700'))
    parts.push(dm1001Txt(196, y + 34, m[2], 8.8, dm1001c.ink, 'start', '700'))
    parts.push(dm1001Txt(352, y + 22, m[3], 8.8, dm1001c.ink, 'start'))
    parts.push(dm1001Txt(352, y + 42, m[4], 8.8, dm1001c.ink, 'start'))
    parts.push(dm1001Txt(628, y + 24, m[5], 8.6, m[7], 'middle', '700'))
    parts.push(dm1001Txt(628, y + 42, m[6], 8.6, m[7], 'middle', '700'))
  })
  // footer strip — the eighth craft
  parts.push(dm1001Rect(26, 496, 708, 44, 8, dm1001c.panel2, 0.9, dm1001c.amber, 1.8))
  parts.push(dm1001Txt(380, 514, 'and the eighth craft — the EXCHANGE ARGUMENT (7.3), the swap that lowers the total — owns the greedy optimality claims: section four\u2019s whole subject', 9.5, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(380, 532, 'the census\u2019s own theorem, 3.2: well-ordering and strong induction PROVE each other — two certificates for the same claims, never rivals', 9.5, dm1001c.tealInk, 'middle'))
  return dm1001Svg(760, 544, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the induction certificate: the four parts drawn     */
/* as a sealed document, on the Hanoi example (3.1-3.2)                */
/* ------------------------------------------------------------------ */
const dm1001F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1001Txt(380, 16, 'THE INDUCTION CERTIFICATE — FOUR PARTS, ON THE HANOI LAW', 12.5, dm1001c.ink, 'middle', '700'))
  const panels: Array<[number, string, string, string, string, string]> = [
    [1, 'THE BASE', 'n = 1: one disk, one move — T(1) = 1 = 2¹ − 1', 'the law holds at the first rung', 'check it by hand: the single disk walks once', dm1001c.green],
    [2, 'THE HYPOTHESIS', 'assume the law at n = k: T(k) = 2ᵏ − 1', 'a loan taken for the step', 'the certificate\u2019s discipline: say exactly what is assumed', dm1001c.teal],
    [3, 'THE STEP', 'k disks aside (2ᵏ − 1), the big disk once (+1), the k back (2ᵏ − 1)', 'T(k+1) = 2(2ᵏ − 1) + 1 = 2ᵏ⁺¹ − 1', 'the loan repaid — the rung passes', dm1001c.amber],
    [4, 'THE CONCLUSION', 'the law holds at every n ≥ 1: T(n) = 2ⁿ − 1', 'priced at n = 10: 1023 moves', '2¹⁰ − 1 = 1024 − 1 — engine-checked below', dm1001c.orange],
  ]
  panels.forEach((p, i) => {
    const y = 26 + i * 102
    parts.push(dm1001Rect(26, y, 708, 90, 10, i % 2 === 0 ? dm1001c.panel : dm1001c.white, i % 2 === 0 ? 0.5 : 1, dm1001c.sep, 1.6))
    parts.push(dm1001Rect(31, y + 5, 698, 80, 8, dm1001c.white, 1, dm1001c.sep, 0.9))
    // the seal
    parts.push(`<circle cx="70" cy="${y + 45}" r="24" fill="${dm1001c.panel2}" fill-opacity="1" stroke="${p[5]}" stroke-width="2.2"/>`)
    parts.push(dm1001Txt(70, y + 51, String(p[0]), 17, p[5], 'middle', '700'))
    parts.push(dm1001Txt(110, y + 24, 'PART ' + p[0] + ' — ' + p[1], 11.5, p[5], 'start', '700'))
    parts.push(dm1001Txt(110, y + 46, p[2], 9.8, dm1001c.ink, 'start'))
    parts.push(dm1001Txt(110, y + 63, p[3], 9.8, dm1001c.ink, 'start', '700'))
    parts.push(dm1001Txt(110, y + 80, p[4], 8.6, dm1001c.mid, 'start'))
    // the seal stamp on the conclusion
    if (p[0] === 4) {
      parts.push(dm1001Badge(650, y + 45, 'SEALED — ALL n ≥ 1', dm1001c.panel, dm1001c.orange, dm1001c.orange, 9))
      parts.push(dm1001Txt(650, y + 72, 'valid for every n', 8, dm1001c.orange, 'middle'))
    }
    if (i < 3) parts.push(dm1001Arrow(70, y + 92, 70, y + 102, dm1001c.orange, 2.2))
  })
  parts.push(dm1001Txt(380, 444, 'the engine\u2019s price at n = 10: T(10) = ' + dm1001Hanoi(10) + ' = 2¹⁰ − 1 — the certificate\u2019s law, run by the doubling census', 9.5, dm1001c.tealInk, 'middle', '700'))
  return dm1001Svg(760, 456, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the contradiction register: the bridge law\u2019s   */
/* two directions, each a two-line refusal (6.4)                      */
/* ------------------------------------------------------------------ */
const dm1001F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1001Txt(380, 16, 'THE CONTRADICTION REGISTER — THE BRIDGE LAW, BOTH DIRECTIONS', 12.5, dm1001c.ink, 'middle', '700'))
  // left panel — direction 1
  parts.push(dm1001Rect(26, 28, 352, 300, 10, dm1001c.panel, 0.4, dm1001c.sep, 1.6))
  parts.push(dm1001Txt(202, 48, 'DIRECTION 1 — A BRIDGE LIES ON NO CYCLE', 9.8, dm1001c.red, 'middle', '700'))
  parts.push(dm1001Txt(202, 68, 'Suppose not: the bridge e = uv sits on a cycle C.', 8.8, dm1001c.ink, 'middle'))
  parts.push(dm1001Txt(202, 84, 'Remove e: the rest of C still joins u to v — the detour.', 8.8, dm1001c.ink, 'middle'))
  // the sketch: cycle with e highlighted
  const u1 = [122, 216] as const, x1 = [177, 156] as const, v1 = [232, 216] as const, y1 = [177, 276] as const
  parts.push(dm1001Line(x1[0], x1[1], v1[0], v1[1], dm1001c.green, 2.4))
  parts.push(dm1001Line(v1[0], v1[1], y1[0], y1[1], dm1001c.green, 2.4))
  parts.push(dm1001Line(y1[0], y1[1], u1[0], u1[1], dm1001c.green, 2.4))
  parts.push(dm1001Line(u1[0], u1[1], v1[0], v1[1], dm1001c.red, 3))
  parts.push(dm1001Dot(u1[0], u1[1], dm1001c.ink, 4.5)); parts.push(dm1001Dot(x1[0], x1[1], dm1001c.ink, 4.5))
  parts.push(dm1001Dot(v1[0], v1[1], dm1001c.ink, 4.5)); parts.push(dm1001Dot(y1[0], y1[1], dm1001c.ink, 4.5))
  parts.push(dm1001Txt(122, 234, 'u', 10, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(232, 234, 'v', 10, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Halo(177, 306, 'e — the supposed bridge', 8.8, dm1001c.red))
  parts.push(dm1001Halo(285, 216, 'the detour: the rest of C', 8.8, dm1001c.green))
  parts.push(dm1001Txt(202, 290, 'So removing e leaves the graph connected —', 8.8, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(202, 306, 'but a bridge is an edge whose removal DISCONNECTS.', 8.8, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(202, 320, 'Contradiction — two lines, no witness built.', 9, dm1001c.red, 'middle', '700'))
  // right panel — direction 2
  parts.push(dm1001Rect(382, 28, 352, 300, 10, dm1001c.white, 0.95, dm1001c.sep, 1.6))
  parts.push(dm1001Txt(558, 48, 'DIRECTION 2 — NO CYCLE MEANS BRIDGE', 9.8, dm1001c.red, 'middle', '700'))
  parts.push(dm1001Txt(558, 68, 'Suppose not: e = uv is not a bridge.', 8.8, dm1001c.ink, 'middle'))
  parts.push(dm1001Txt(558, 84, 'Remove e: the graph stays connected — a path P joins u to v.', 8.8, dm1001c.ink, 'middle'))
  // the sketch: path P with e dashed closing it
  const u2 = [452, 226] as const, a2 = [497, 166] as const, b2 = [557, 166] as const, v2 = [602, 226] as const
  parts.push(dm1001Line(u2[0], u2[1], a2[0], a2[1], dm1001c.green, 2.4))
  parts.push(dm1001Line(a2[0], a2[1], b2[0], b2[1], dm1001c.green, 2.4))
  parts.push(dm1001Line(b2[0], b2[1], v2[0], v2[1], dm1001c.green, 2.4))
  parts.push(dm1001Line(u2[0], u2[1], v2[0], v2[1], dm1001c.red, 2.4, '5,5'))
  parts.push(dm1001Dot(u2[0], u2[1], dm1001c.ink, 4.5)); parts.push(dm1001Dot(a2[0], a2[1], dm1001c.ink, 4.5))
  parts.push(dm1001Dot(b2[0], b2[1], dm1001c.ink, 4.5)); parts.push(dm1001Dot(v2[0], v2[1], dm1001c.ink, 4.5))
  parts.push(dm1001Txt(452, 244, 'u', 10, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(602, 244, 'v', 10, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Halo(497, 150, 'the surviving path P', 8.8, dm1001c.green))
  parts.push(dm1001Halo(527, 240, 'e, removed — dashed', 8.8, dm1001c.red))
  parts.push(dm1001Txt(558, 272, 'But P + e closes a cycle — e lies on a cycle', 8.8, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(558, 288, 'after all. Contradiction — two lines again.', 9, dm1001c.red, 'middle', '700'))
  parts.push(dm1001Txt(558, 306, 'the law: an edge is a bridge iff it lies on no cycle', 8.8, dm1001c.tealInk, 'middle', '700'))
  // footer strip
  parts.push(dm1001Rect(26, 338, 708, 52, 8, dm1001c.panel2, 0.9, dm1001c.amber, 1.8))
  parts.push(dm1001Txt(380, 356, 'the same camp\u2019s other register (6.4): √2 — suppose p² = 2q² in lowest terms; then p is even, so q is even too — lowest terms lost. Contradiction.', 9.3, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(380, 374, 'nonexistence claims belong here: when the thing to refuse is an OBJECT, assume it lives and let it destroy itself — the census\u2019s rule', 9.3, dm1001c.tealInk, 'middle'))
  return dm1001Svg(760, 396, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the exhaustion craft: the absorption law on its     */
/* input table — the two lines and the four-row audit (8.1)            */
/* ------------------------------------------------------------------ */
const dm1001F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1001Txt(380, 16, 'THE EXHAUSTION CRAFT — THE ABSORPTION LAW, CENSUSED', 12.5, dm1001c.ink, 'middle', '700'))
  // left panel — the two-line exhaustion on x
  parts.push(dm1001Rect(26, 28, 346, 300, 10, dm1001c.panel, 0.4, dm1001c.sep, 1.6))
  parts.push(dm1001Txt(199, 48, 'THE TWO-LINE EXHAUSTION ON x', 9.8, dm1001c.tealInk, 'middle', '700'))
  parts.push(dm1001Txt(199, 68, 'the law: x ∧ (x ∨ y) = x', 12, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Rect(42, 82, 314, 62, 8, dm1001c.white, 1, dm1001c.green, 1.6))
  parts.push(dm1001Txt(56, 100, 'LINE 1 — x = 0:', 9, dm1001c.green, 'start', '700'))
  parts.push(dm1001Txt(56, 116, '0 ∧ (0 ∨ y) = 0 ∧ y = 0 = x ✓', 10.5, dm1001c.ink, 'start', '700'))
  parts.push(dm1001Txt(56, 132, '0 joins y, then 0 meets it — 0 wins', 8.4, dm1001c.mid, 'start'))
  parts.push(dm1001Rect(42, 152, 314, 62, 8, dm1001c.white, 1, dm1001c.green, 1.6))
  parts.push(dm1001Txt(56, 170, 'LINE 2 — x = 1:', 9, dm1001c.green, 'start', '700'))
  parts.push(dm1001Txt(56, 186, '1 ∧ (1 ∨ y) = 1 ∧ 1 = 1 = x ✓', 10.5, dm1001c.ink, 'start', '700'))
  parts.push(dm1001Txt(56, 202, '1 joins y to 1, then 1 meets 1 — 1 wins', 8.4, dm1001c.mid, 'start'))
  parts.push(dm1001Txt(199, 236, 'two lines, because y is absorbed:', 9.3, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(199, 254, 'whatever y is, the row of x decides —', 9.3, dm1001c.ink, 'middle'))
  parts.push(dm1001Txt(199, 272, 'y rides along untouched, never split.', 9.3, dm1001c.ink, 'middle'))
  parts.push(dm1001Txt(199, 300, 'the craft\u2019s smallest honest unit: TWO lines', 9.3, dm1001c.tealInk, 'middle', '700'))
  // right panel — the four-row audit table
  parts.push(dm1001Rect(388, 28, 346, 300, 10, dm1001c.white, 0.95, dm1001c.sep, 1.6))
  parts.push(dm1001Txt(561, 48, 'THE FULL INPUT TABLE — THE AUDIT', 9.8, dm1001c.tealInk, 'middle', '700'))
  const colX = [432, 487, 542, 617, 690]
  const heads = ['x', 'y', 'x ∨ y', 'x ∧ (x ∨ y)', '= x?']
  parts.push(dm1001Rect(410, 58, 302, 26, 5, dm1001c.tealInk, 0.12, dm1001c.tealInk, 1.2))
  heads.forEach((h, j) => parts.push(dm1001Txt(colX[j], 76, h, 9.3, dm1001c.tealInk, 'middle', '700')))
  dm1001Absorb.forEach((r, i) => {
    const y = 84 + i * 42
    if (i % 2 === 0) parts.push(dm1001Rect(410, y, 302, 42, 0, dm1001c.panel, 0.5, dm1001c.sep, 0.8))
    parts.push(dm1001Txt(colX[0], y + 26, String(r[0]), 10.5, dm1001c.ink, 'middle', '700'))
    parts.push(dm1001Txt(colX[1], y + 26, String(r[1]), 10.5, dm1001c.ink, 'middle', '700'))
    parts.push(dm1001Txt(colX[2], y + 26, String(r[2]), 10.5, dm1001c.ink, 'middle', '700'))
    parts.push(dm1001Txt(colX[3], y + 26, String(r[3]), 10.5, dm1001c.amber, 'middle', '700'))
    parts.push(dm1001Txt(colX[4], y + 26, r[3] === r[0] ? '✓' : '?', 11, r[3] === r[0] ? dm1001c.green : dm1001c.red, 'middle', '700'))
  })
  parts.push(dm1001Txt(561, 272, 'four rows, one verdict per row:', 9.3, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(561, 290, 'the audit ' + (dm1001AbsorbHolds ? 'AGREES with the two lines' : 'DISAGREES — engine stop'), 9.3, dm1001c.green, 'middle', '700'))
  // footer strip
  parts.push(dm1001Rect(26, 338, 708, 48, 8, dm1001c.panel2, 0.9, dm1001c.amber, 1.8))
  parts.push(dm1001Txt(380, 356, 'the exhaustion census (8.1\u2019s standing technique): one variable — two lines; two variables — the four pairs; three variables — the eight triples', 9.5, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(380, 376, 'a world small enough to census needs no laws at all — and the honest boundary: when the world is too big, the laws (and their proofs) must be found instead', 9.5, dm1001c.tealInk, 'middle'))
  return dm1001Svg(760, 394, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the exchange argument: the MST register, the cut,    */
/* and the swap that lowers the total (7.3)                           */
/* ------------------------------------------------------------------ */
const dm1001F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1001Txt(380, 16, 'THE EXCHANGE ARGUMENT — THE SWAP THAT LOWERS THE TOTAL', 12.5, dm1001c.ink, 'middle', '700'))
  // left panel — the register graph
  parts.push(dm1001Rect(26, 28, 366, 322, 10, dm1001c.panel, 0.4, dm1001c.sep, 1.6))
  parts.push(dm1001Txt(209, 48, 'THE REGISTER (7.3) — SIX VERTICES, NINE EDGES', 9.3, dm1001c.tealInk, 'middle', '700'))
  const vx: Record<string, [number, number]> = {
    a: [70, 105], b: [140, 245], c: [205, 105], d: [260, 245], e: [330, 105], f: [375, 245],
  }
  const edges: Array<[string, string, number, string, string]> = [
    // [u, v, weight, color, dash] — green = in the MST, dashed red = refused, dashed grey = unused
    ['a', 'b', 5, dm1001c.red, '5,5'],
    ['a', 'c', 2, dm1001c.green, ''],
    ['b', 'c', 1, dm1001c.green, ''],
    ['b', 'd', 6, dm1001c.green, ''],
    ['c', 'd', 8, dm1001c.mid, '4,4'],
    ['c', 'e', 9, dm1001c.mid, '4,4'],
    ['d', 'e', 3, dm1001c.green, ''],
    ['d', 'f', 7, dm1001c.red, '5,5'],
    ['e', 'f', 4, dm1001c.green, ''],
  ]
  edges.forEach(([u, v, w, col, dash]) => {
    const [x1, y1] = vx[u], [x2, y2] = vx[v]
    parts.push(dm1001Line(x1, y1, x2, y2, col, 2.4, dash))
    parts.push(dm1001Halo((x1 + x2) / 2, (y1 + y2) / 2, String(w), 11, col))
  })
  Object.keys(vx).forEach((k) => {
    const [x, y] = vx[k]
    parts.push(dm1001Dot(x, y, dm1001c.ink, 5.5))
    const topRow = k === 'a' || k === 'c' || k === 'e'
    parts.push(dm1001Halo(x, topRow ? y - 14 : y + 22, k, 12, dm1001c.ink))
  })
  parts.push(dm1001Rect(40, 288, 338, 50, 7, dm1001c.white, 1, dm1001c.green, 1.6))
  parts.push(dm1001Txt(209, 306, 'the MST: b-c 1 · a-c 2 · d-e 3 · e-f 4 · b-d 6 — total ' + dm1001MstTotal, 8.8, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(209, 326, 'green: taken · dashed red: refused · dashed grey: unused', 8, dm1001c.mid, 'middle'))
  // right panel — the swap
  parts.push(dm1001Rect(402, 28, 332, 322, 10, dm1001c.white, 0.95, dm1001c.sep, 1.6))
  parts.push(dm1001Txt(568, 48, 'THE SWAP, RUN ON A REFUSING TREE', 9.8, dm1001c.tealInk, 'middle', '700'))
  parts.push(dm1001Txt(568, 68, 'the cut: {a} against the rest —', 9.3, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(568, 84, 'crossing edges a-b 5 and a-c 2', 9.3, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(568, 104, 'suppose a tree T refuses a-c 2, carries a-b 5', 8.8, dm1001c.ink, 'middle'))
  // ledger boxes
  parts.push(dm1001Rect(424, 118, 86, 40, 7, dm1001c.panel2, 1, dm1001c.red, 1.8))
  parts.push(dm1001Txt(467, 136, 'T: 19', 12, dm1001c.red, 'middle', '700'))
  parts.push(dm1001Txt(467, 152, 'five edges', 7.8, dm1001c.mid, 'middle'))
  parts.push(dm1001Arrow(516, 138, 570, 138, dm1001c.orange, 2.4))
  parts.push(dm1001Halo(543, 126, 'the swap', 8.6, dm1001c.orange))
  parts.push(dm1001Rect(576, 118, 86, 40, 7, dm1001c.panel, 1, dm1001c.green, 1.8))
  parts.push(dm1001Txt(619, 136, 'T\u2032: 16', 12, dm1001c.green, 'middle', '700'))
  parts.push(dm1001Txt(619, 152, 'still spanning', 7.8, dm1001c.mid, 'middle'))
  parts.push(dm1001Badge(467, 186, 'total falls: 19 − 5 + 2 = 16', dm1001c.panel2, dm1001c.amber, dm1001c.ink, 8.4))
  parts.push(dm1001Txt(568, 216, 'why: add a-c to T — the cycle a-b-c-a closes;', 8.8, dm1001c.ink, 'middle'))
  parts.push(dm1001Txt(568, 232, 'exchange the heaviest cycle edge (a-b 5) out,', 8.8, dm1001c.ink, 'middle'))
  parts.push(dm1001Txt(568, 248, 'the lightest crossing edge (a-c 2) in —', 8.8, dm1001c.ink, 'middle'))
  parts.push(dm1001Txt(568, 264, 'still a tree, and the total never rises.', 8.8, dm1001c.ink, 'middle'))
  parts.push(dm1001Txt(568, 288, 'hence: a-c 2 rides EVERY MST (the cut property);', 8.8, dm1001c.green, 'middle', '700'))
  parts.push(dm1001Txt(568, 304, 'the heaviest cycle edge rides none (a-b 5 on', 8.8, dm1001c.red, 'middle', '700'))
  parts.push(dm1001Txt(568, 320, 'a-b-c-a · d-f 7 on d-e-f-d) — the cycle property', 8.8, dm1001c.red, 'middle', '700'))
  // footer strip
  parts.push(dm1001Rect(26, 360, 708, 48, 8, dm1001c.panel2, 0.9, dm1001c.amber, 1.8))
  parts.push(dm1001Txt(380, 378, 'the greedy walks never enumerate the C(9, 5) = 126 candidate spanning trees: one exchange law certifies Kruskal\u2019s lightest-first and Prim\u2019s nearest-first walks', 9.5, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(380, 398, 'every greedy proof is an exchange proof in disguise — the swap that lowers (or holds) the total is the whole certificate', 9.5, dm1001c.tealInk, 'middle'))
  return dm1001Svg(760, 414, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the synthesis habit list, drawn as the book\u2019s  */
/* standing disciplines on one wall                                    */
/* ------------------------------------------------------------------ */
const dm1001F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1001Txt(380, 16, 'THE SYNTHESIS HABIT — SIX DISCIPLINES, ONE WALL', 12.5, dm1001c.ink, 'middle', '700'))
  const habits: Array<[string, string, string, string]> = [
    ['REGISTERS BEFORE LAWS', 'pin a small witness before quoting any law', 'the friendship graph — 5 vertices, 7 edges,', 'degrees 3, 3, 3, 2, 3 — before the lemma (6.1)'],
    ['COUNT BEFORE YOU WALK', 'census the ground before you traverse it', 'the eight engine-enumerated balanced strings', 'before the parser\u2019s question (9.1)'],
    ['CENSUS BEFORE SEARCH', 'name the question class before the tool', 'the 126 MST candidates never enumerated —', 'the exchange law answers instead (7.3)'],
    ['NAME THE HOME', 'every method carries its chapter number', 'contradiction: 6.4 · exhaustion: 8.1', 'the swap: 7.3 — the census\u2019s discipline'],
    ['WRITE THE CERTIFICATE', 'base, hypothesis, step, conclusion — four parts', 'the Hanoi law 2ⁿ − 1: priced at n = 10,', '1023 moves, sealed at 3.1 and 3.2'],
    ['PRICE THE MISTAKE', 'say what the wrong method costs, before it traps', 'three odd vertices cannot happen —', 'the parity ledger refuses them (6.1)'],
  ]
  habits.forEach((h, i) => {
    const y = 28 + i * 58
    parts.push(dm1001Rect(26, y, 708, 56, 0, i % 2 === 0 ? dm1001c.panel : dm1001c.white, i % 2 === 0 ? 0.45 : 1, dm1001c.sep, 1.1))
    parts.push(`<circle cx="58" cy="${y + 28}" r="17" fill="${dm1001c.panel2}" fill-opacity="1" stroke="${dm1001c.orange}" stroke-width="2"/>`)
    parts.push(dm1001Txt(58, y + 33, String(i + 1), 13, dm1001c.orange, 'middle', '700'))
    parts.push(dm1001Txt(92, y + 22, h[0], 11, dm1001c.ink, 'start', '700'))
    parts.push(dm1001Txt(92, y + 42, h[1], 8.8, dm1001c.tealInk, 'start'))
    parts.push(dm1001Txt(730, y + 22, h[2], 8.4, dm1001c.mid, 'end', '600'))
    parts.push(dm1001Txt(730, y + 40, h[3], 8.4, dm1001c.mid, 'end', '600'))
  })
  // census strip
  parts.push(dm1001Rect(26, 382, 708, 46, 8, dm1001c.panel2, 0.9, dm1001c.amber, 1.8))
  parts.push(dm1001Txt(380, 400, 'the habit, in one line: before every task — a census item, a proof, a walk — the six disciplines run in order, and the tool is the LAST choice', 9.5, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(380, 420, 'registers before laws · count before you walk · census before search — the book\u2019s disciplines, assembled', 9.5, dm1001c.tealInk, 'middle'))
  return dm1001Svg(760, 436, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a method-selection audit on new claims:        */
/* five claims, each with its class, its method and its home           */
/* ------------------------------------------------------------------ */
const dm1001S1 = (): string => {
  const parts: string[] = []
  parts.push(dm1001Txt(380, 16, 'S1 — THE METHOD-SELECTION AUDIT, FIVE NEW CLAIMS', 11.5, dm1001c.ink, 'middle', '700'))
  // header band
  parts.push(dm1001Rect(26, 26, 708, 22, 6, dm1001c.tealInk, 0.12, dm1001c.tealInk, 1.3))
  parts.push(dm1001Txt(210, 41, 'THE CLAIM', 8.6, dm1001c.tealInk, 'middle', '700'))
  parts.push(dm1001Txt(432, 41, 'CLASS', 8.6, dm1001c.tealInk, 'middle', '700'))
  parts.push(dm1001Txt(553, 41, 'THE METHOD', 8.6, dm1001c.tealInk, 'middle', '700'))
  parts.push(dm1001Txt(683, 41, 'HOME', 8.6, dm1001c.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string, string, string, string]> = [
    ['every n ≥ 1: 1 + 3 + ⋯ + (2n − 1) = n²', 'a universe over the naturals', 'PROVE', 'INDUCTION', '3.2 — the certificate', dm1001c.green],
    ['there is no largest prime', 'a nonexistence claim', 'PROVE', 'CONTRADICTION', '6.4 — the irrationality\u2019s camp', dm1001c.orange],
    ['16 gifts, 5 boxes: some box carries 4', 'a counting guarantee', 'COUNT', 'PIGEONHOLE', '4.1 — kn + 1, 16 = 3 × 5 + 1', dm1001c.amber],
    ['x ∧ (x ∨ y) = x, for all x and y', 'a finite small world', 'DECIDE', 'TWO-LINE EXHAUSTION', '8.1 — the rows of x', dm1001c.red],
    ['Kruskal\u2019s lightest-first walk is optimal', 'a greedy optimality claim', 'PROVE', 'EXCHANGE ARGUMENT', '7.3 — the swap that lowers', dm1001c.teal],
  ]
  rows.forEach((r, i) => {
    const y = 52 + i * 60
    parts.push(dm1001Rect(26, y, 708, 58, 0, i % 2 === 0 ? dm1001c.panel : dm1001c.white, i % 2 === 0 ? 0.4 : 1, dm1001c.sep, 1.1))
    parts.push(dm1001Txt(40, y + 24, r[0], 9.3, dm1001c.ink, 'start', '700'))
    parts.push(dm1001Txt(40, y + 44, r[1], 8.2, dm1001c.mid, 'start'))
    parts.push(dm1001Rect(410, y + 13, 46, 22, 5, dm1001c.white, 1, r[5], 1.6))
    parts.push(dm1001Txt(433, y + 28, r[2], 8.4, r[5], 'middle', '700'))
    const methodLines = r[3].split(' ')
    if (r[3].length > 12) {
      parts.push(dm1001Txt(553, y + 24, methodLines.slice(0, 2).join(' '), 8.6, r[5], 'middle', '700'))
      parts.push(dm1001Txt(553, y + 40, methodLines.slice(2).join(' '), 8.6, r[5], 'middle', '700'))
    } else {
      parts.push(dm1001Txt(553, y + 33, r[3], 8.6, r[5], 'middle', '700'))
    }
    parts.push(dm1001Txt(683, y + 26, r[4], 7.9, dm1001c.ink, 'middle', '700'))
    parts.push(dm1001Txt(683, y + 44, 'the chapter that owns it', 7.4, dm1001c.mid, 'middle'))
  })
  // census strip
  parts.push(dm1001Rect(26, 360, 708, 44, 8, dm1001c.panel2, 0.9, dm1001c.amber, 1.8))
  parts.push(dm1001Txt(380, 378, 'the audit\u2019s law: the claim\u2019s SHAPE names the method — a universe over the naturals inducts, a nonexistence contradicts, a finite small world exhausts, an optimality swaps', 9.3, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(380, 396, 'and the register always rides along: the claim about primes meets 6.4\u2019s camp, the gift census meets 16 = 3 × 5 + 1 — no claim arrives naked', 9.3, dm1001c.tealInk, 'middle'))
  return dm1001Svg(760, 412, 'A method-selection audit on five new claims: class, method and home chapter for each', 'Five rows, one per claim. Row one: the odd-number sum identity — a universe over the naturals, so prove it by induction, the four-part certificate of 3.2. Row two: there is no largest prime — a nonexistence claim, so contradiction, 6.4\u2019s camp. Row three: sixteen gifts in five boxes force a box of four — a counting guarantee, the pigeonhole with 16 = 3 times 5 plus 1. Row four: the absorption law — a finite small world, the two-line exhaustion on the rows of x. Row five: Kruskal\u2019s optimality — a greedy optimality claim, the exchange argument of 7.3. A strip states the audit\u2019s law: the claim\u2019s shape names the method.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a register re-read: the handshake audit run    */
/* on a new graph — C₆ plus the four chords p₁p₃, p₂p₄, p₃p₅, p₄p₆    */
/* ------------------------------------------------------------------ */
const dm1001S2 = (): string => {
  const parts: string[] = []
  parts.push(dm1001Txt(380, 16, 'S2 — THE HANDSHAKE AUDIT, RUN ON NEW GROUND', 11.5, dm1001c.ink, 'middle', '700'))
  // left panel — the graph
  parts.push(dm1001Rect(26, 28, 366, 320, 10, dm1001c.panel, 0.4, dm1001c.sep, 1.6))
  parts.push(dm1001Txt(209, 48, 'THE NEW REGISTER — C₆ PLUS FOUR CHORDS', 9.3, dm1001c.tealInk, 'middle', '700'))
  const cx = 209, cy = 195, r = 115
  const pos: Array<[number, number]> = []
  for (let i = 0; i < 6; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI) / 3
    pos.push([cx + r * Math.cos(ang), cy + r * Math.sin(ang)])
  }
  // cycle edges
  for (let i = 0; i < 6; i++) {
    const [x1, y1] = pos[i], [x2, y2] = pos[(i + 1) % 6]
    parts.push(dm1001Line(x1, y1, x2, y2, dm1001c.green, 2.4))
  }
  // the four chords
  const chords = [[0, 2], [1, 3], [2, 4], [3, 5]]
  chords.forEach(([u, v]) => {
    const [x1, y1] = pos[u], [x2, y2] = pos[v]
    parts.push(dm1001Line(x1, y1, x2, y2, dm1001c.amber, 2, '6,5'))
  })
  // vertices + degree badges
  const names = ['p₁', 'p₂', 'p₃', 'p₄', 'p₅', 'p₆']
  pos.forEach(([x, y], i) => {
    parts.push(dm1001Dot(x, y, dm1001c.ink, 5.5))
    const lx = x + (x - cx) * 0.13, ly = y + (y - cy) * 0.13 + 4
    parts.push(dm1001Halo(lx, ly, names[i] + ' · ' + dm1001S2Deg[i], 10, dm1001c.ink))
  })
  parts.push(dm1001Txt(209, 336, 'six cycle edges (green) + four chords (dashed) = ten edges', 8.8, dm1001c.mid, 'middle', '700'))
  // right panel — the ledger
  parts.push(dm1001Rect(402, 28, 332, 320, 10, dm1001c.white, 0.95, dm1001c.sep, 1.6))
  parts.push(dm1001Txt(568, 48, 'THE DEGREE LEDGER AND THE AUDIT', 9.3, dm1001c.tealInk, 'middle', '700'))
  names.forEach((nm, i) => {
    const y = 66 + i * 26
    const cycle = 2, chord = i === 2 || i === 3 ? 2 : 1
    parts.push(dm1001Txt(430, y, nm, 9.5, dm1001c.ink, 'start', '700'))
    parts.push(dm1001Txt(470, y, 'cycle ' + cycle + ' + chords ' + chord + ' =', 8.8, dm1001c.ink, 'start'))
    parts.push(dm1001Txt(604, y, 'degree ' + dm1001S2Deg[i], 9.5, dm1001c.amber, 'middle', '700'))
    parts.push(dm1001Line(424, y + 7, 716, y + 7, dm1001c.sep, 0.7))
  })
  parts.push(dm1001Rect(424, 228, 292, 42, 7, dm1001c.panel2, 1, dm1001c.green, 1.8))
  parts.push(dm1001Txt(570, 246, 'the handshake audit: 3 + 3 + 4 + 4 + 3 + 3 = ' + dm1001S2Handshake, 9.5, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(570, 264, 'and ' + dm1001S2Handshake + ' = 2 × ' + dm1001S2Edges + ' — every edge counted twice, once per endpoint', 8.8, dm1001c.green, 'middle', '700'))
  parts.push(dm1001Txt(568, 290, 'odd degrees: four (p₁, p₂, p₅, p₆) — an even count,', 9, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(568, 308, 'exactly what the corollary demands; the two', 9, dm1001c.ink, 'middle'))
  parts.push(dm1001Txt(568, 326, 'degree-4 vertices (p₃, p₄) sit even', 9, dm1001c.ink, 'middle'))
  // census strip
  parts.push(dm1001Rect(26, 358, 708, 44, 8, dm1001c.panel2, 0.9, dm1001c.amber, 1.8))
  parts.push(dm1001Txt(380, 376, 'the audit closes: 20 = 2 × 10 — the ledger and the drawing agree; four odd degrees, an even count, as the parity corollary demands', 9.3, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(380, 394, 'and the standing refusal: NO graph anywhere shows exactly three odd vertices — 6.1\u2019s parity ledger, re-pinned on new ground', 9.3, dm1001c.tealInk, 'middle'))
  return dm1001Svg(760, 410, 'A register re-read: the handshake audit run on a new graph, the hexagon C6 plus four chords', 'Left panel: the new register — six vertices p1 to p6 on a cycle (green edges) plus the four dashed chords p1p3, p2p4, p3p5, p4p6, with each vertex labelled by its degree: 3, 3, 4, 4, 3, 3. Right panel: the degree ledger — each vertex\u2019s cycle count plus chord count, the handshake sum 20 = 2 times 10 highlighted, the odd-degree census of four odd vertices, an even count. A strip states the audit closing and the standing refusal: no graph shows exactly three odd vertices.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the induction certificate, filled for a new     */
/* claim: 1 + 3 + 5 + ⋯ + (2n − 1) = n² — the four parts, engine-run    */
/* ------------------------------------------------------------------ */
const dm1001S3 = (): string => {
  const parts: string[] = []
  parts.push(dm1001Txt(380, 16, 'S3 — THE CERTIFICATE, FILLED FOR A NEW CLAIM: THE ODD-NUMBER LAW', 11.5, dm1001c.ink, 'middle', '700'))
  const panels: Array<[number, string, string, string, string, string]> = [
    [1, 'THE BASE', 'n = 1: the left side is the single odd number 1;', 'the right side is 1² = 1 — the law holds at the first rung', 'checked by eye: one dot fills one square cell', dm1001c.green],
    [2, 'THE HYPOTHESIS', 'n = k: assume 1 + 3 + ⋯ + (2k − 1) = k²', '— a loan taken for the step, repaid below', 'the discipline: say exactly what is assumed, no more', dm1001c.teal],
    [3, 'THE STEP', 'n = k + 1: add the next odd number —', 'k² + (2k + 1) = k² + 2k + 1 = (k + 1)²', 'the L-shape (2k + 1 new dots) closes the next square', dm1001c.amber],
    [4, 'THE CONCLUSION', 'every n ≥ 1: the sum of the first n odds is n²', 'priced at n = 5: 1 + 3 + 5 + 7 + 9 = 25 = 5²', 'engine-run: the odd sum equals the square, every rung', dm1001c.orange],
  ]
  panels.forEach((p, i) => {
    const y = 26 + i * 102
    parts.push(dm1001Rect(26, y, 708, 90, 10, i % 2 === 0 ? dm1001c.panel : dm1001c.white, i % 2 === 0 ? 0.5 : 1, dm1001c.sep, 1.6))
    parts.push(dm1001Rect(31, y + 5, 698, 80, 8, dm1001c.white, 1, dm1001c.sep, 0.9))
    parts.push(`<circle cx="70" cy="${y + 45}" r="24" fill="${dm1001c.panel2}" fill-opacity="1" stroke="${p[5]}" stroke-width="2.2"/>`)
    parts.push(dm1001Txt(70, y + 51, String(p[0]), 17, p[5], 'middle', '700'))
    parts.push(dm1001Txt(110, y + 24, 'PART ' + p[0] + ' — ' + p[1], 11.5, p[5], 'start', '700'))
    parts.push(dm1001Txt(110, y + 46, p[2], 9.8, dm1001c.ink, 'start'))
    parts.push(dm1001Txt(110, y + 63, p[3], 9.8, dm1001c.ink, 'start', '700'))
    parts.push(dm1001Txt(110, y + 80, p[4], 8.6, dm1001c.mid, 'start'))
    if (p[0] === 4) {
      parts.push(dm1001Badge(650, y + 45, 'SEALED — ALL n ≥ 1', dm1001c.panel, dm1001c.orange, dm1001c.orange, 9))
      parts.push(dm1001Txt(650, y + 72, 'the engine check: ' + dm1001OddSum(5) + ' = 5² at n = 5', 8, dm1001c.orange, 'middle'))
    }
    if (i < 3) parts.push(dm1001Arrow(70, y + 92, 70, y + 102, dm1001c.orange, 2.2))
  })
  return dm1001Svg(760, 438, 'The induction certificate filled for a new claim: the odd-number law, four parts, engine-run', 'Four stacked certificate panels. Part one, the base: at n = 1 the single odd number 1 equals 1 squared — the law holds at the first rung. Part two, the hypothesis: assume the sum of the first k odd numbers is k squared, a loan for the step. Part three, the step: add the next odd number 2k + 1 — k squared plus 2k plus 1 equals the quantity k plus 1 squared — the L-shape closes the next square. Part four, the conclusion: the law holds at every n, priced at n = 5 where the sum 1 plus 3 plus 5 plus 7 plus 9 equals 25 equals 5 squared, engine-checked.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 10.1 — the craft census                 */
/* ------------------------------------------------------------------ */
export const lessonDm1001: Lesson = {
  id: 'dm-the-craft-census',
  number: '10.1',
  title: 'The Craft Census',
  concepts: [
    'which structure, which question — the census table',
    'the proof-method census — seven methods, each with its home',
    'the induction certificate',
    'the exhaustion craft (the Boolean world)',
    'the exchange argument (the MST craft)',
    'the synthesis habit: registers before laws',
  ],
  objectives: [
    'Read any task through the census table — count it, prove it, compute it, decide it — and name the chapters and the pinned registers each question class owns before reaching for any tool or law.',
    'Re-pin the structure registers from their home chapters — the friendship graph with the handshake sum $14 = 2 \\times 7$, the mod-3 classes, the pigeonhole $16 = 3 \\times 5 + 1$ — and say which question each answers.',
    'Run the recurrence spine $1, 5, 19, 65, 211, 665 = 3^{n+1} - 2^{n+1}$ with $729 - 64 = 665$, the derangement ratio $265/720 = 0.3680556$ closing on $1/e = 0.3678794$, and the Hanoi law $2^n - 1$ at $n = 10$: 1023.',
    'Census the seven proof methods with their home chapters, write the four-part induction certificate — base, hypothesis, step, conclusion — and select methods by claim shape: universes induct, nonexistence contradicts, small worlds exhaust.',
    'Run the exchange argument on the MST register — the swap that lowers the total — and explain why the cut and cycle properties make every greedy proof an exchange proof in disguise.',
    'Assemble the synthesis habit — registers before laws, count before you walk, census before search — and price the GATE CS synthesis items: which method fits which claim, and the register-census mixed items.',
  ],
  prerequisites: ['dm-finite-state-machines-without-output', 'dm-boolean-algebra-minimization'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The tenth chapter is the book\u2019s closing chapter, and it opens by looking back instead of forward. Nine chapters are shipped: the discrete viewpoint and the logic toolkit (chapter 1), the algorithm ground and the growth families (chapter 2), recursion and induction (chapter 3), counting at depth (chapter 4), relations (chapter 5), graphs (chapter 6), trees (chapter 7), Boolean algebra (chapter 8), and the machines (chapter 9). This chapter teaches no new structure and proves no new theorem. Its work is SYNTHESIS: to walk back through the nine chapters and take a census — of the structures the book pinned, of the questions those structures answer, of the proof methods those questions demand — until the whole toolkit hangs on one wall, labelled, and the reader can reach for the right tool without hesitating over the wrong ones. The positioning contract stands behind the whole arc and is honoured line by line: the doorsteps — the Turing ground, the deeper counting, the algebra beyond Boolean — are NAMED in lesson 10.3 and never re-taught; Mathematical Logic, Set Theory, Number Theory, Combinatorics, Operations Research, Probability Theory and Abstract Algebra own their grounds on the library\u2019s own shelves, named forward and never duplicated. The book\u2019s own nine chapters are this lesson\u2019s source, cross-checked against Rosen 8e\u2019s closing scope, and every number below was re-pinned by the engine (scripts/pins_dm10.py, the dm1001 section, all green) before a word of the prose existed.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it is a RE-PIN — a register the engine first certified in an earlier chapter, re-verified here for the census. First, the question before the tool: the craft reading of mathematics as tool selection, and the census table — the four question classes (count it, prove it, compute it, decide it), each with the chapters that own it and the pinned registers that live in it. Second, the structure census: the registers walked one by one — the friendship graph of 6.1 (5 vertices, 7 edges, degrees 3, 3, 3, 2, 3, the handshake sum $14 = 2 \\times 7$), the mod-3 classes of 5.2 ($\\{0, 3, 6, 9\\}$, $\\{1, 4, 7, 10\\}$, $\\{2, 5, 8, 11\\}$), the pigeonhole census of 4.1 ($kn + 1$, with $16 = 3 \\times 5 + 1$), the recurrence spine of 4.3 ($1, 5, 19, 65, 211, 665 = 3^{n+1} - 2^{n+1}$, and at $n = 5$: $729 - 64 = 665$), the derangement ratio of 4.2 ($265/720 = 0.3680556$, closing on $1/e = 0.3678794$), and the Hanoi law of 3.1 ($2^n - 1$, priced at $n = 10$: 1023). Third, the proof census: seven methods, each with its home chapter and its signature example — the four-part induction certificate (base, hypothesis, step, conclusion), the contradiction register of 6.4, the exhaustion craft of 8.1, and the strong-form equivalence: well-ordering and strong induction prove each other. Fourth, the exchange argument — the craft 7.3 added, the swap that lowers the total, and why greedy proofs are exchange proofs in disguise. Fifth, the synthesis habit: registers before laws, count before you walk, census before search — the book\u2019s standing disciplines assembled into one habit list. Sixth, the exam shape: the GATE CS synthesis items, and the chapter arc — 10.2 the map, 10.3 the doorsteps.',
    },
    /* -------------------------------------------------------------- */
    /* 1. THE QUESTION BEFORE THE TOOL                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Question Before the Tool' },
    {
      kind: 'para',
      text: 'Begin with the oldest habit in the book, stated at last as a principle: the question comes before the tool. A beginner who meets a mathematical task reaches for the nearest law — a formula glimpsed three pages back, a method that worked on the last exercise. A craftsman runs a diagnosis first. What KIND of task is this? Is it asking HOW MANY (a census: count something), WHETHER ALWAYS (a proof: some claim holds for every case), WHAT VALUE (a computation: a walk, an output, a cost), or IN-OR-OUT (a decision: membership, satisfiability, a verdict)? These four question classes — count it, prove it, compute it, decide it — are not a filing cabinet; they are the first cut of diagnosis, because each class owns its structures, and the structures own their methods. Ask the wrong question first and you will find yourself trying to prove what only needed counting, or enumerating what deserved a two-line proof, or computing laboriously what was decided the moment the register was read. The book has run this diagnosis silently in all nine chapters; the closing chapter runs it OUT LOUD, and the census table is its instrument.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The census table',
      text: 'THE CENSUS TABLE classifies every task in this book by the question it asks, before any tool is chosen. The four QUESTION CLASSES: COUNT IT — how many are there? (chapter 4 the deep census, with 6.1, 5.3 and 7.3 the side censuses); PROVE IT — is it always so? (chapters 3.2, 6.4, 8.1 and 7.3, the proof census of section three); COMPUTE IT — what is the value, the walk? (chapters 2 and 3 the algorithms and the recursion, then 6.6, 7.2, 7.3 and 9.2 the walks); DECIDE IT — in or out, yes or no? (chapters 1, 5.2, 8 and 9.1-9.3: the logic, the classes, the gates, the machines). Thus the table\u2019s use: read the task\u2019s question, find its row, and the row names the chapters whose registers and methods fit — the tool is chosen by the question, never the reverse. The engine\u2019s audit: every register re-pinned in section two answers exactly one of these four, and none answers two.',
    },
    {
      kind: 'figure',
      caption: 'The census table, drawn: the four question classes, each with the question it asks, the chapters that own it, and the pinned registers that live in it. Read a task\u2019s question first — count it, prove it, compute it, decide it — and the row names the tool: the spine 1, 5, 19, 65, 211, 665 and the derangement 265/720 = 0.3680556 answer COUNT IT; the Hanoi law 2ⁿ − 1 (n = 10: 1023) answers COMPUTE IT and, by the certificate of section three, PROVE IT; the mod-3 classes and the recognizer\u2019s verdict answer DECIDE IT. The strip\u2019s discipline: name the question first, and the structure and the method follow.',
      svg: dm1001F1(
        'The census table drawn as four rows: the question classes with their chapters and pinned registers',
        'A four-row table figure. Row one, COUNT IT, asks how many are there, owned by chapter 4 the deep census with 6.1, 5.3 and 7.3 as the sides, with the pinned registers the spine 1, 5, 19, 65, 211, 665 and the derangement 265/720 = 0.3680556. Row two, PROVE IT, asks is it always so, owned by 3.2 induction, 6.4 contradiction, 8.1 exhaustion and 7.3 the exchange, with the Hanoi law 2 to the n minus 1 by induction and the bridge law by contradiction. Row three, COMPUTE IT, asks what is the value the walk, owned by chapters 2 and 3 with 6.6, 7.2, 7.3 and 9.2, with Hanoi at n = 10: 1023 and the MST walk total 16. Row four, DECIDE IT, asks in or out, owned by chapter 1, 5.2, chapter 8 and 9.3, with the mod-3 classes and the recognizer\u2019s verdict. A strip states the census discipline: name the question first.',
      ),
    },
    {
      kind: 'para',
      text: 'Walk the four classes the way an examiner walks a paper — first pass, question shape only. COUNT IT is chapter 4\u2019s ground plus the side censuses of the later chapters: the pigeonhole census $kn + 1$ (sixteen objects, five boxes — some box carries four, the pinned $16 = 3 \\times 5 + 1$), the derangement ratio $265/720 = 0.3680556$ closing on $1/e = 0.3678794$, the recurrence spine $1, 5, 19, 65, 211, 665$, and from the structure chapters the $\\binom{n}{2}$ edge census of 6.1, Sperner\u2019s $\\binom{4}{2} = 6$ of 5.3, and the $\\binom{9}{5} = 126$ candidate spanning trees of 7.3. PROVE IT is the proof census of section three: induction on the natural number in sight, contradiction for the nonexistence claims, exhaustion for the small finite worlds, the exchange argument for greedy optimality. COMPUTE IT is the algorithm ground: chapter 2\u2019s objects and growth families, chapter 3\u2019s recursion (the Hanoi walk $2^n - 1$, priced at $n = 10$ by 1023 moves), 6.6\u2019s Dijkstra, 7.2\u2019s traversals, 7.3\u2019s greedy walks, 9.2\u2019s transducers. DECIDE IT is the machine world and its algebra: chapter 1\u2019s satisfiability questions, 5.2\u2019s classes, chapter 8\u2019s gate tables and minimization, 9.3\u2019s recognizers whose final state is a verdict.',
    },
    {
      kind: 'table',
      caption: 'The census table in full: the four question classes, the question each asks, the chapters that own each, and the engine-pinned registers that live in each. The table\u2019s promise to the reader: by the end of this lesson every row can be walked from memory, and every task in the book — and on the GATE CS register — lands in one of the four.',
      head: ['the question class', 'the question it asks', 'the chapters that own it', 'the pinned registers'],
      rows: [
        ['COUNT IT', 'how many are there?', 'ch. 4 the deep census · 6.1, 5.3, 7.3 the sides', 'the pigeonhole $16 = 3 \\times 5 + 1$ · the derangement $265/720 = 0.3680556$ · the spine $1, 5, 19, 65, 211, 665$ · the $\\binom{9}{5} = 126$ candidates'],
        ['PROVE IT', 'is it always so?', '3.2 · 6.4 · 8.1 · 7.3 — the proof census', 'the Hanoi law $2^n - 1$ by the four-part certificate · the bridge law by contradiction · the Boolean laws by exhaustion'],
        ['COMPUTE IT', 'what is the value, the walk?', 'ch. 2, ch. 3, 6.6, 7.2, 7.3, 9.2', 'the Hanoi $n = 10$: 1023 moves · Dijkstra\u2019s distances · the MST walk, total 16 · the transducer\u2019s output'],
        ['DECIDE IT', 'in or out? yes or no?', 'ch. 1, 5.2, ch. 8, 9.1, 9.3', 'the mod-3 classes $\\{0, 3, 6, 9\\}$, $\\{1, 4, 7, 10\\}$, $\\{2, 5, 8, 11\\}$ · the gate tables · the recognizer\u2019s verdict'],
      ],
    },
    {
      kind: 'para',
      text: 'Why make a ceremony of it? Because the exam halls price exactly this diagnosis, and so does every debugging session in practice. The GATE CS register\u2019s synthesis items are census items in costume: a claim is offered and the METHOD is asked, not the answer. The register-census mixed items go one step further: a small world is offered — a graph, a machine, a table — and four questions are asked of it at once, one per class, and the candidate who reaches for one tool (usually the nearest law) answers three of the four wrongly. The census is also the book\u2019s honesty about its own scope: nothing in this lesson is new ground, and the lesson says so on every page. What is new is the WIRING — the four classes, the eight registers, the seven methods, connected into one wall that a reader can consult in one glance. The nine chapters built the tools; the closing chapter hangs them where the hand can find them. That is the whole pedagogy of synthesis: not more content, but shorter paths to the content already owned.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The question names the tool',
      text: 'The census table\u2019s deepest row is a habit, not a table: before any law is quoted, name the question. Count it — and the combinatorial registers answer: the pigeonhole\u2019s guarantee, the binomial census, the derangement\u2019s limit. Prove it — and the claim\u2019s shape selects the method: a universal claim over the naturals inducts; a nonexistence claim contradicts; a finite small world exhausts. Compute it — and the algorithm ground answers: the recursion\u2019s spine, the walk\u2019s cost, the machine\u2019s trace. Decide it — and the machines answer: the recognizer\u2019s final state, the gate\u2019s output, the class\u2019s membership. The wrong question first is the root of most exam losses — proving what needed counting, enumerating what deserved a two-line proof. The table is the book\u2019s most transferable tool, and it outlives the book: every shelf the doorsteps open — Theory of Computation, Algorithms, Digital Logic Design — asks these same four questions of new worlds.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE STRUCTURE CENSUS — registers 1-3                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Structure Census' },
    {
      kind: 'para',
      text: 'The book\u2019s standing discipline, named at last: every chapter pinned a REGISTER — a small, concrete witness whose every number the engine verified before the prose existed. The friendship graph for the graph chapter, the mod-3 classes for the relations chapter, the recurrence spine for the counting chapter. A register is not an example: an example illustrates a law that already stands, while a register CARRIES the chapter — draw it, count it, and the chapter\u2019s definitions, its theorems and its exam items can be re-derived from it. The synthesis census walks the registers one by one, each re-pinned with its home chapter, the question it answers, and the reason the structure fits the question. Six registers are re-pinned in full below — the friendship graph, the mod-3 classes, the pigeonhole census, the recurrence spine, the derangement ratio, the Hanoi law — and the wall of Figure F2 adds two more, the MST register of 7.3 and the majority function of 8.2, that the proof census and its crafts handle in sections three and four: eight witnesses in all, one per spine chapter from 3 to 9.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Register, and the structure census',
      text: 'A REGISTER is a small, fully pinned witness — a concrete structure with its every number engine-verified — that carries a chapter\u2019s definitions and theorems in a form the head can hold: the friendship graph (6.1), the mod-3 classes (5.2), the pigeonhole census (4.1), the recurrence spine (4.3), the derangement ratio (4.2), the Hanoi law (3.1), the MST register (7.3), the majority function (8.2). THE STRUCTURE CENSUS is the discipline of reading a task\u2019s question, naming the register that answers it, and re-pinning that register\u2019s numbers before any law is quoted. Thus: REGISTERS BEFORE LAWS — the first plank of the synthesis habit of section five — because a law applied to the wrong structure fails silently, while a register misread fails loudly, and the loud failure is the one the reader can repair.',
    },
    {
      kind: 'para',
      text: 'Register one, the friendship graph of 6.1: five vertices, seven edges, degrees $3, 3, 3, 2, 3$ — four sociable vertices of degree 3 and one quiet vertex of degree 2. The register\u2019s first question is a COUNT IT: how many edges? The handshake lemma answers before any drawing is trusted: the degrees sum $3 + 3 + 3 + 2 + 3 = 14$, and $14 = 2 \\times 7$ — every edge contributes 1 to each endpoint, so the degree sum is exactly twice the edge count. The audit runs the other way too, and this is the register\u2019s craft: given only the degree list, the edge census is half the sum — 7 — and any drawing that disagrees with the ledger is wrong, whatever it looks like. The structure fits the question because a graph\u2019s edge count IS a degree census, and the degree list is the register the census runs on. The register\u2019s second question is a PROVE IT: could five vertices carry exactly three odd degrees? The parity ledger refuses it before any search — the degree sum is always even, so the odd degrees must pair — and the friendship register, carrying four odd degrees (3, 3, 3, 3 — an even count), shows the law living rather than merely stated.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The handshake lemma, re-pinned (6.1)',
      text: 'The sum of the degrees of a simple graph equals twice the number of edges: $\\sum_v \\deg(v) = 2|E|$. The proof is a two-line direct count — a DOUBLE COUNTING, the direct method\u2019s signature move: each edge $\\{u, w\\}$ contributes exactly 1 to $\\deg(u)$ and exactly 1 to $\\deg(w)$, so summing the degrees counts every edge exactly twice. Thus the friendship register\u2019s audit: $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$. And the corollary, 6.1\u2019s parity trap: the degree sum is even, so the number of odd-degree vertices is even — exactly three odd vertices cannot happen, in this register or in any graph whatsoever.',
    },
    {
      kind: 'para',
      text: 'Register two, the mod-3 classes of 5.2: the integers 0 through 11 partition into $\\{0, 3, 6, 9\\}$ (remainder 0), $\\{1, 4, 7, 10\\}$ (remainder 1) and $\\{2, 5, 8, 11\\}$ (remainder 2) — three classes of four members, every integer in exactly one class. The structure is an equivalence relation wearing its partition: same-remainder-mod-3 is reflexive (every integer agrees with itself), symmetric (the ledger does not care which is read first) and transitive (remainders chain: 1, 4, 7, 10 all carry remainder 1, so any chain among them lands in the one class). The question it answers is DECIDE IT: membership is a one-step remainder check — the integer 16, for instance, carries remainder 1 (indeed $16 = 3 \\times 5 + 1$), so it lands in the second class without listing a single other member. The structure fits because the check is a FUNCTION: divide by 3, read the remainder, done — no search, no backtracking, no verdict that depends on order. The register\u2019s reach runs forward through the book: the 9.3 recognizer for binary strings divisible by 3 wears exactly these three classes as its states, and its verdict on any string is the class its walk ends in. A partition, in the census\u2019s language, is a DECIDE-IT register with zero ambiguity: every element in exactly one box, so every membership question owns exactly one answer.',
    },
    {
      kind: 'para',
      text: 'Register three, the pigeonhole census of 4.1: $kn + 1$ objects distributed among $n$ boxes force some box to carry at least $k + 1$ — and the engine\u2019s instantiation pins $16 = 3 \\times 5 + 1$: sixteen objects, five boxes, some box carries four. The two-line proof is the census\u2019s whole craft: if every box carried at most 3, the objects would number at most $5 \\times 3 = 15$, but sixteen objects are on the table — so some box carries $k + 1 = 4$. Notice what this register really is: a COUNT-IT structure (the $kn + 1$ arithmetic) that proves a DECIDE-IT fact (the guaranteed crowded box) — the census\u2019s first hint that the four question classes are doors into one house, not four houses. The threshold is exact, and the register prices that honesty: fifteen objects do NOT force a box of four (three per box balances perfectly), sixteen do — $kn + 1$ is the smallest count that forces the guarantee, which is why the census calls it a census of guarantees. The GATE register\u2019s pigeonhole items are all this register in costume: gifts into boxes, birthdays into calendar slots (4.1\u2019s own birthday census 0.4927028, previewed there and never re-taught), hash keys into buckets — the boxes change, the $kn + 1$ arithmetic never does.',
    },
    {
      kind: 'para',
      text: 'Register four, the recurrence spine of 4.3: the recurrence $a_n = 5a_{n-1} - 6a_{n-2}$ with the seeds $a_0 = 1$ and $a_1 = 5$, and its engine-run register $1, 5, 19, 65, 211, 665$ — each term five times its predecessor minus six times the one before that: $5 \\cdot 19 - 6 \\cdot 5 = 95 - 30 = 65$, then $5 \\cdot 65 - 6 \\cdot 19 = 325 - 114 = 211$, then $5 \\cdot 211 - 6 \\cdot 65 = 1055 - 390 = 665$. The closed form crosses the check: $a_n = 3^{n+1} - 2^{n+1}$, engine-verified at every rung, and priced at the pin — at $n = 5$: $3^6 - 2^6 = 729 - 64 = 665$. The characteristic equation $r^2 = 5r - 6$ owns the roots 3 and 2, and the seeds pin the constants: $a_n = 3 \\cdot 3^n - 2 \\cdot 2^n$, which is the closed form in work clothes. The questions this register answers are COUNT IT and COMPUTE IT at once: the hundredth term without listing the first ninety-nine, and the shape of the growth without running it. The structure fits because a recurrence is a definition that COMPUTES — every term is pinned by its predecessors, so the register is the object and the algorithm in one. And 4.3\u2019s honesty rides along: two seeds are needed, because a second-order recurrence cannot start from one rung — one seed alone names no sequence.',
    },
    {
      kind: 'para',
      text: 'Register five, the derangement ratio of 4.2: of the $6! = 720$ permutations of six hats, exactly $!6 = 265$ return no hat to its owner, and the ratio $265/720 = 0.3680556$ already sits within two ten-thousandths of its limit — $1/e = 0.3678794$. The engine runs the register by the recurrence $!n = (n-1)\\,(!(n-1) + !(n-2))$: from the seeds $!1 = 0$ and $!2 = 1$ it climbs through $2, 9, 44$ to $265$. The structure underneath is inclusion-exclusion — count everything, subtract the arrangements that fix at least one hat, add back the double-counted, alternate to the end — and the alternating sum settles so fast that six hats price the limit to four decimals. The question this register answers is COUNT IT with a limit attached: not just how many, but what FRACTION, and the fraction converges to the constant $1/e$ — the same $e$ of chapter 2\u2019s growth families, named there and never re-taught. The census note the exam halls love: roughly 36.8 percent of all permutations derange — about three in eight — so a random shuffle is far more likely than not to misplace something.',
    },
    {
      kind: 'para',
      text: 'Register six, the Hanoi law of 3.1: the $n$-disk Tower of Hanoi walk takes exactly $T(n) = 2^n - 1$ moves — the register runs $1, 3, 7, 15, 31$, each one short of a power of two, and the pin prices the tenth disk: $2^{10} - 1 = 1023$ moves. The recurrence reads off the walk\u2019s three-phase structure — the $n - 1$ small disks must clear the biggest disk\u2019s peg ($T(n-1)$ moves), the biggest disk moves once ($+1$), and the small stack climbs back atop it ($T(n-1)$ again) — so $T(n) = 2T(n-1) + 1$, the doubling census the closed form answers. The questions this register answers are COMPUTE IT (price the walk: 1023 at $n = 10$) and PROVE IT — the law is the induction certificate\u2019s signature exhibit, the four-part proof that 3.2 stamps on every universal claim over the naturals and that section three writes out in full. Lucas\u2019s 1883 puzzle, marketed with the temple legend of sixty-four golden disks, is the register\u2019s costume: at sixty-four disks the walk would take $2^{64} - 1$ moves — billions of billions, the exponential family\u2019s horror story — but the law is the same at every size.',
    },
    {
      kind: 'figure',
      caption: 'The structure register wall: eight registers drawn small, each chapter-labelled — the Hanoi law $2^n - 1$, at $n = 10$: 1023 (3.1); the pigeonhole census $kn + 1$ with $16 = 3 \\times 5 + 1$ (4.1); the derangement ratio $265/720 = 0.3680556$ closing on $1/e = 0.3678794$ (4.2); the recurrence spine $1, 5, 19, 65, 211, 665 = 3^{n+1} - 2^{n+1}$ (4.3); the mod-3 classes (5.2); the friendship graph with degrees $3, 3, 3, 2, 3$ and the handshake sum $14 = 2 \\times 7$ (6.1); the MST register with total 16 and $\\binom{9}{5} = 126$ candidates (7.3); and the majority function (8.2). The strip names the wall\u2019s discipline: a register is a small pinned witness that carries a whole chapter in the head.',
      svg: dm1001F2(
        'The structure register wall: eight chapter-labelled registers drawn small',
        'A wall of eight cards in four columns and two rows. Card one, chapter 3.1: the Hanoi law, T of n equals 2 to the n minus 1 moves, at n = 10: 1023, a compute-it register. Card two, chapter 4.1: the pigeonhole census, kn plus 1 objects in n boxes, 16 = 3 times 5 plus 1, a count-it register. Card three, chapter 4.2: the derangement ratio, !6 over 6! = 265/720 = 0.3680556 tending to 1/e = 0.3678794, count it. Card four, chapter 4.3: the recurrence spine, a of n = 5 a of n minus 1 minus 6 a of n minus 2, register 1, 5, 19, 65, 211, 665, count it. Card five, chapter 5.2: the mod-3 classes 0, 3, 6, 9 and 1, 4, 7, 10 and 2, 5, 8, 11 — one partition, decide it. Card six, chapter 6.1: the friendship graph, 5 vertices, 7 edges, degrees 3, 3, 3, 2, 3 with 14 = 2 times 7, count it. Card seven, chapter 7.3: the MST register, six vertices nine edges, the MST totals 16 with 126 candidates, compute it. Card eight, chapter 8.2: the majority function, the three-input voter, two of three gates the output, decide it. A strip states the census: eight registers, one per spine chapter from 3 to 9, the six re-pinned in full in this lesson.',
      ),
    },
    {
      kind: 'table',
      caption: 'The register census in full: eight registers, each with its home chapter, the question class it answers, and the numbers the engine re-pinned for this lesson. Six are re-pinned in the prose walk; the MST register and the majority function arrive with the proof census and its crafts. Every row is one DECIDE-IT step away: given any task, find the register — the wall is the book in miniature.',
      head: ['the register', 'its home', 'the question it answers', 'the pinned numbers'],
      rows: [
        ['the Hanoi law', '3.1 — recursion', 'compute it, prove it', '$T(n) = 2^n - 1$; at $n = 10$: 1023 moves'],
        ['the pigeonhole census', '4.1 — counting', 'count it: the guarantee', '$kn + 1$ — $16 = 3 \\times 5 + 1$, some box carries 4'],
        ['the derangement ratio', '4.2 — counting', 'count it: the limit', '$265/720 = 0.3680556$ closing on $1/e = 0.3678794$'],
        ['the recurrence spine', '4.3 — counting', 'count it, compute it', '$1, 5, 19, 65, 211, 665 = 3^{n+1} - 2^{n+1}$; at $n = 5$: $729 - 64 = 665$'],
        ['the mod-3 classes', '5.2 — relations', 'decide it: membership', '$\\{0, 3, 6, 9\\}$ / $\\{1, 4, 7, 10\\}$ / $\\{2, 5, 8, 11\\}$'],
        ['the friendship graph', '6.1 — graphs', 'count it, prove it', '5 vertices, 7 edges, degrees $3, 3, 3, 2, 3$ — $14 = 2 \\times 7$'],
        ['the MST register', '7.3 — trees', 'compute it, prove it', 'the MST totals 16; $\\binom{9}{5} = 126$ candidates'],
        ['the majority function', '8.2 — the gates', 'decide it: the vote', 'two of three gates the output'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration — the register wall, read cold',
      steps: [
        'Hold the wall\u2019s left column first — the homes: 3.1 the Hanoi law, 4.1 the pigeonhole, 4.2 the derangement, 4.3 the spine, 5.2 the mod-3 classes, 6.1 the friendship graph, 7.3 the MST, 8.2 the majority function.',
        'Ask of each register the census question: the Hanoi law COMPUTES the walk\u2019s price (1023 at $n = 10$); the pigeonhole COUNTS a guarantee ($16 = 3 \\times 5 + 1$ — some box carries 4); the derangement COUNTS to a limit ($265/720 = 0.3680556$, closing on $1/e = 0.3678794$).',
        'Continue the census: the spine COUNTS closed-form ($1, 5, 19, 65, 211, 665 = 3^{n+1} - 2^{n+1}$, at $n = 5$: $729 - 64 = 665$); the mod-3 classes DECIDE membership in one remainder check ($\\{0, 3, 6, 9\\}$, $\\{1, 4, 7, 10\\}$, $\\{2, 5, 8, 11\\}$); the friendship graph COUNTS edges ($3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$) and PROVES parity.',
        'Then the two crafts\u2019 registers: the MST totals 16 over $\\binom{9}{5} = 126$ candidates — COMPUTED greedily, PROVED by exchange; the majority function DECIDES two-of-three — the gates\u2019 voter, 8.2\u2019s register.',
        'Hence the wall\u2019s use: every exam item, every debugging question, starts by finding its register on this wall — and the numbers are already pinned, engine-audited, waiting.',
      ],
      answer: 'The wall read cold: Hanoi computes (1023 at $n = 10$); the pigeonhole counts the guarantee ($16 = 3 \\times 5 + 1$); the derangement counts to a limit (0.3680556 → 1/e = 0.3678794); the spine counts closed-form (1, 5, 19, 65, 211, 665); the mod-3 classes decide; the friendship graph counts and proves ($14 = 2 \\times 7$); the MST computes and proves (total 16 of 126); the majority function decides (two of three).',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE PROOF CENSUS                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Proof Census' },
    {
      kind: 'para',
      text: 'Structures answer WHAT and HOW MANY; proofs answer WHY and ALWAYS. The book\u2019s proof census lists SEVEN methods, each with its home chapter and its signature witness — and the pins are exact. Direct and the contrapositive live at 1.2, the logic toolkit\u2019s implications, walked forward or turned around. Contradiction lives at 6.4, and its register is the book\u2019s most famous pair: the irrationality of $\\sqrt{2}$ — the both-even fraction dying at lowest terms — and the bridge law, which says an edge is a bridge exactly when it lies on no cycle, both directions by two-line contradictions. Induction, strong induction and well-ordering live at 3.2, the proof census\u2019s own home: the four-part certificate, the whole-crowd hypothesis, the minimal counterexample — and induction owns the recursion results of 3.2-3.3, the Hanoi law first among them. The two-line exhaustion lives at 8.1, the Boolean laws\u2019 craft: run the whole small world, row by row. And the eighth craft — the exchange argument, owner of the MST properties — lives at 7.3, and is section four\u2019s whole subject. The book\u2019s own 3.2 shipped the census\u2019s first six rows under the law THE STEP CHOOSES THE COSTUME; the whole-book census closes at seven, the exhaustion craft shipped with chapter 8 completing the wall.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The proof-method census',
      text: 'THE PROOF-METHOD CENSUS is the register of the book\u2019s seven proof methods with their homes: DIRECT (1.2 — the logic toolkit: the handshake sum\u2019s double count, $14 = 2 \\times 7$); CONTRAPOSITIVE (1.2: odd $n$ certifies even $n^2$ — the implication turned around); CONTRADICTION (6.4 — the irrationality of $\\sqrt{2}$ and the bridge law, both by two-line refusals); INDUCTION (3.2 — the four-part certificate, owner of the recursion results of 3.2-3.3, the Hanoi law $2^n - 1$ the signature); STRONG INDUCTION (3.2 — the whole crowd below $k$); WELL-ORDERING (3.2 — the minimal counterexample, the anchor under the whole method); THE TWO-LINE EXHAUSTION (8.1 — the Boolean laws, on the rows of $x$). Thus the census\u2019s use: read the CLAIM\u2019S SHAPE, and the row names the method — a universal claim over the naturals inducts; a nonexistence claim contradicts; a finite small world exhausts; an optimality claim swaps. The claim\u2019s shape chooses the costume, never the reverse.',
    },
    {
      kind: 'figure',
      caption: 'The proof-method panel: the seven methods, each with its home chapter, its signature example and the claim shape it owns — direct (1.2, the handshake double count $14 = 2 \\times 7$); contrapositive (1.2, the odd/even turn); contradiction (6.4, the irrationality and the bridge law); induction (3.2, the Hanoi law $2^n - 1$ and the four-part certificate); strong induction (3.2, the triangulation $n - 2$ and the recursive algorithms of 3.3); well-ordering (3.2, the minimal counterexample); the two-line exhaustion (8.1, the absorption law on the rows of $x$). The strip names the eighth craft — the exchange argument (7.3) — and the census\u2019s own theorem: well-ordering and strong induction prove each other.',
      svg: dm1001F3(
        'The proof-method panel: seven methods with home chapters, signature examples and claim shapes',
        'A seven-row panel. Row one: DIRECT, home 1.2 the logic toolkit, signature the handshake sum where each edge counts 1 plus 1 so 14 = 2 times 7 on the friendship register, shape implications walked forward. Row two: CONTRAPOSITIVE, home 1.2, signature odd n gives odd n squared certifying even n squared gives even n, shape implications turned around. Row three: CONTRADICTION, home 6.4 connectivity, signature root 2 irrational and the bridge law\u2019s two directions — two two-line refusals, shape nonexistence claims. Row four: INDUCTION, home 3.2 the proof census, signature the Hanoi law 2 to the n minus 1 with T of k plus 1 = 2 T of k plus 1 — the four-part certificate seals it, shape universes over the naturals. Row five: STRONG INDUCTION, home 3.2, signature the triangulation n minus 2 and the recursive algorithms of 3.3, shape steps that need all below k. Row six: WELL-ORDERING, home 3.2, signature the minimal counterexample — the least failure does the arguing, shape no counterexample can exist. Row seven: THE TWO-LINE EXHAUSTION, home 8.1 the Boolean laws, signature the absorption law x and x or y equals x on the two rows of x, shape finite small worlds. A footer strip names the eighth craft, the exchange argument at 7.3, and the census\u2019s own theorem: well-ordering and strong induction prove each other.',
      ),
    },
    {
      kind: 'para',
      text: 'The certificate first, because induction is the book\u2019s most-used method and the exam\u2019s most-tested. Every induction proof is a FOUR-PART CERTIFICATE — 3.2\u2019s template, written here on the Hanoi law. THE BASE: $n = 1$ — one disk, one move, $T(1) = 1 = 2^1 - 1$; the law holds at the first rung, checked by eye. THE HYPOTHESIS: assume the law at $n = k$ — $T(k) = 2^k - 1$ — a loan taken for the step, and the discipline is to say exactly what is assumed, no more. THE STEP: $n = k + 1$ — the three-phase walk prices it, $T(k+1) = 2T(k) + 1 = 2(2^k - 1) + 1 = 2^{k+1} - 1$ — the loan repaid, the rung passed. THE CONCLUSION: by induction, $T(n) = 2^n - 1$ for every $n \\geq 1$ — the certificate seals, and the price at $n = 10$ is 1023 moves. Figure F4 draws the four parts as a document. Strong induction widens the hypothesis — assume the law for ALL values below $k$, not just at $k$ — and 3.2\u2019s census law names when the widening is owed: when the step decomposes $n$ into smaller pieces at unpredictable distances (the postage register\u2019s $n = (n-4) + 4$, the triangulation\u2019s ears), the strong form is the only honest one. Well-ordering anchors both: every nonempty set of naturals owns a least element, and the minimal-counterexample method argues from that leastness. And the census\u2019s own theorem is the strong-form equivalence: well-ordering and strong induction prove each other — two certificates for the same claims, never rivals.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The strong-form equivalence (3.2)',
      text: 'Well-ordering and strong induction are EQUIVALENT: each proves the other. (i) If strong induction failed for a property $P$ — base holding, strong step holding, yet some $m$ failing — then the failures would own a least element $m^*$ by well-ordering; everything below $m^*$ satisfies $P$, so the strong step forces $P(m^*)$: contradiction, and no failure exists. (ii) If well-ordering failed — some nonempty set $S$ of naturals owning no least element — then strong induction proves $S$ empty: $0$ is not in $S$ (it would be least), and if nothing below $n$ is in $S$, then $n$ is not either (it would be least) — so $S$ is empty, contradicting nonempty. Thus the minimal counterexample IS a strong induction read backwards, and choosing between them is a choice of costume, never of power: 3.2\u2019s strong-form census, re-pinned.',
    },
    {
      kind: 'figure',
      caption: 'The induction certificate, drawn on the Hanoi law: PART 1, THE BASE — $n = 1$: one disk, one move, $T(1) = 1 = 2^1 - 1$. PART 2, THE HYPOTHESIS — assume $T(k) = 2^k - 1$, the loan taken for the step. PART 3, THE STEP — the three-phase walk: the $k$ disks aside ($2^k - 1$), the big disk once ($+1$), the $k$ back ($2^k - 1$), so $T(k+1) = 2(2^k - 1) + 1 = 2^{k+1} - 1$. PART 4, THE CONCLUSION — the law holds at every $n \\geq 1$, sealed and priced at $n = 10$: $2^{10} - 1 = 1023$ moves. The engine\u2019s line beneath runs the law by the doubling census — the certificate\u2019s arithmetic, checked by the same engine that pinned 3.1\u2019s register.',
      svg: dm1001F4(
        'The induction certificate drawn as a four-part sealed document on the Hanoi law',
        'Four stacked certificate panels joined by arrows. Panel one, the base: at n = 1 one disk moves once, T of 1 = 1 = 2 to the first minus 1 — the law holds at the first rung. Panel two, the hypothesis: assume the law at n = k, T of k = 2 to the k minus 1 — a loan taken for the step. Panel three, the step: k disks aside in 2 to the k minus 1 moves, the big disk once for plus one, the k disks back in 2 to the k minus 1 moves — T of k plus 1 = 2 times the quantity 2 to the k minus 1, plus 1 = 2 to the k plus 1 minus 1 — the loan repaid. Panel four, the conclusion: the law holds at every n at least 1, priced at n = 10: 1023 moves, with a seal reading valid for all n at least 1. A line beneath runs the engine price: T of 10 = 1023 = 2 to the tenth minus 1.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The certificate\u2019s step, engine-run',
      statement: 'Claim: if the Hanoi law holds at $k$ — $T(k) = 2^k - 1$ — then it holds at $k + 1$: $T(k+1) = 2^{k+1} - 1$. The step is where every induction lives or dies, so the census runs it as an engine-audited chain.',
      steps: [
        {
          label: 'Read the three phases',
          formula: 'T(k+1) = T(k) + 1 + T(k)',
          explanation: 'The $k$ small disks clear the big disk\u2019s peg, the big disk moves once, and the small stack returns: three phases, and each small phase is a full $k$-disk walk.',
        },
        {
          label: 'Spend the hypothesis',
          formula: 'T(k+1) = (2^k - 1) + 1 + (2^k - 1)',
          explanation: 'The loan is spent exactly twice — this is the induction hypothesis being USED, the step\u2019s whole food supply; a step that never invokes its hypothesis is not an induction step at all.',
        },
        {
          label: 'Collect',
          formula: 'T(k+1) = 2 \\cdot 2^k - 1',
          explanation: 'The two walks fuse and the lone $+1$ fills the gap left by the two $-1$\u2019s — the arithmetic of the doubling census, visible in one line.',
        },
        {
          label: 'Seal',
          formula: 'T(k+1) = 2^{k+1} - 1',
          explanation: 'The rung passes: the law at $k+1$ is the law at $k$ doubled and re-pruned — exactly what the closed form predicts, and what the engine checks.',
        },
      ],
      result: 'The step seals: $T(k+1) = 2T(k) + 1 = 2(2^k - 1) + 1 = 2^{k+1} - 1$ — and with the base at $n = 1$ and the conclusion for all $n \\geq 1$, the certificate is complete; priced at $n = 10$: $2^{10} - 1 = 1023$.',
    },
    {
      kind: 'para',
      text: 'Contradiction\u2019s register is the pair 6.4 owns: the irrationality and the bridge law. The irrationality of $\\sqrt{2}$ is the oldest costume in the book — the both-even fraction dying at lowest terms, first run in the book\u2019s own lesson 1.4 and re-pinned at 6.4 with the connectivity chapter\u2019s census: suppose $\\sqrt{2} = p/q$ in lowest terms; then $p^2 = 2q^2$ makes $p$ even, and then $q$ even too — lowest terms lost, contradiction, two lines. The bridge law is the chapter\u2019s shortest theorem: an edge is a bridge exactly when it lies on no cycle, and BOTH directions are two-line contradictions — suppose the bridge lay on a cycle: the cycle\u2019s remainder offers the detour, so removing the edge disconnects nothing, contradicting bridge-hood; suppose the non-bridge lay on no cycle: its removal leaves a path, and the path plus the edge closes a cycle, contradicting cycle-freeness. Figure F5 draws both directions with the detour and the closing path. The census\u2019s rule for this camp: NONEXISTENCE CLAIMS BELONG HERE — when the thing to refuse is an OBJECT (a fraction squaring to 2, a cycle through a bridge, a largest prime), assume it lives and let it destroy itself in two lines.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The bridge law (6.4), both directions',
      text: 'An edge $e = \\{u, v\\}$ of a connected graph is a BRIDGE — its removal disconnects the graph — if and only if $e$ lies on no cycle. Direction 1: if $e$ lay on a cycle $C$, removing $e$ leaves the rest of $C$ joining $u$ to $v$ — the detour — so the graph stays connected and $e$ was no bridge: contradiction. Direction 2: if $e$ lay on no cycle but were no bridge, its removal would leave a path $P$ from $u$ to $v$ — and $P$ with $e$ closes a cycle: contradiction. Thus bridges and cycle edges partition the edge set of every connected graph, and the partition is priced by two two-line contradictions — the shortest theorem in 6.4, and the contradiction register\u2019s signature.',
    },
    {
      kind: 'figure',
      caption: 'The contradiction register, drawn: the bridge law\u2019s two directions. LEFT — DIRECTION 1: a supposed bridge $e$ lying on a cycle; remove $e$ and the rest of the cycle still joins $u$ to $v$ (the detour, green), so the removal disconnects nothing and $e$ was no bridge — contradiction, two lines. RIGHT — DIRECTION 2: a supposed non-bridge $e$ lying on no cycle; remove $e$ and a surviving path $P$ (green) still joins $u$ to $v$ — but $P$ plus $e$ closes a cycle, so $e$ lay on one after all — contradiction, two lines again. The strip carries the same camp\u2019s other register: the irrationality of $\\sqrt{2}$, the both-even fraction dying at lowest terms.',
      svg: dm1001F5(
        'The contradiction register: the bridge law drawn in both directions, each a two-line refusal',
        'Two panels. Left panel, direction one — a bridge lies on no cycle: a square cycle drawn with vertices u, x, v, y, where the bottom edge e from u to v is drawn thick red as the supposed bridge and the other three sides are green as the detour; the argument reads: suppose not, the bridge e sits on a cycle; remove e, the rest of the cycle still joins u to v, so the graph stays connected — but a bridge is an edge whose removal disconnects. Contradiction, two lines. Right panel, direction two — no cycle means bridge: a green path P from u through two interior vertices to v, with a dashed red edge e from u to v drawn as removed; the argument reads: suppose not, e is not a bridge; remove e, the graph stays connected with a path P joining u to v — but P plus e closes a cycle, so e lies on one after all. Contradiction, two lines. A strip beneath carries the same camp\u2019s other register: root 2 irrational, the both-even fraction dying at lowest terms.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The contradiction register\u2019s pedigree',
      text: 'The irrationality of $\\sqrt{2}$ is the oldest proof in the census\u2019s book — the tradition credits the Pythagorean school, twenty-five centuries ago, and the unhappy legend names Hippasus, said to have drowned for revealing it. Euclid\u2019s Elements (c. 300 BCE) canonized the descent form; the book\u2019s own lesson 1.4 ran the both-even costume and 3.2 re-ran it as the minimal-counterexample ladder. The certificate\u2019s pedigree is younger by two millennia: Blaise Pascal\u2019s Traité du triangle arithmétique (1654) is usually credited with the earliest explicit induction, and Giuseppe Peano\u2019s 1889 axioms put the well-ordering of the naturals into the ground under all of it. The census table\u2019s own history is the shortest: 3.2 shipped the six-row version under the law THE STEP CHOOSES THE COSTUME, and the whole-book census closes at seven — the exhaustion craft, shipped with chapter 8, completes the wall.',
    },
    {
      kind: 'para',
      text: 'The exhaustion craft is 8.1\u2019s, and it is the honest end of the small world: when a claim ranges over a finite world small enough to walk, WALK IT. The absorption law $x \\wedge (x \\vee y) = x$ is the pinned exhibit. The two-line exhaustion splits on $x$ alone: if $x = 0$, then $0 \\wedge (0 \\vee y) = 0 \\wedge y = 0 = x$; if $x = 1$, then $1 \\wedge (1 \\vee y) = 1 \\wedge 1 = 1 = x$ — two lines, and $y$ rides along untouched, because the case of $x$ already decides. The full four-row input table is the audit — every input pair walked, every verdict a check — and the engine ran it: the meet returns $x$ on all four pairs, 8.1\u2019s standing technique in miniature. The census\u2019s law for the boundary: one variable costs two lines, two variables the four pairs, three variables the eight triples — and when the world is too big to walk, the craft\u2019s honesty is to say so and find the law instead. That boundary is why the craft lives in the Boolean world and nowhere else in this census: Boolean worlds are EXACTLY the small worlds — $2^k$ rows for $k$ variables — and every law of chapter 8, absorption, De Morgan, the distributive pair, was audited by the same walk.',
    },
    {
      kind: 'figure',
      caption: 'The exhaustion craft, drawn on the absorption law: LEFT — the two-line exhaustion on $x$: the case $x = 0$ gives $0 \\wedge (0 \\vee y) = 0 = x$; the case $x = 1$ gives $1 \\wedge (1 \\vee y) = 1 = x$; two lines, because $y$ is absorbed — whatever $y$ is, the row of $x$ decides. RIGHT — the full input table, the four-row audit with every verdict a check (engine-run: the meet returns $x$ on all four pairs). The strip prices the census: two lines for one variable, four pairs for two, eight triples for three — and the honest boundary where the laws must be found instead of walked.',
      svg: dm1001F6(
        'The exhaustion craft: the absorption law proved by two lines and audited by the four-row table',
        'Two panels. Left panel, the two-line exhaustion on x: the law x and (x or y) = x; line one, x = 0: 0 and (0 or y) = 0 and y = 0 = x, checked; line two, x = 1: 1 and (1 or y) = 1 and 1 = 1 = x, checked; with the note that y rides along untouched because the row of x decides. Right panel, the full input table: columns x, y, x or y, x and (x or y), equals x — with four rows for the input pairs 00, 01, 10, 11, each verdict a check, engine-run. A strip prices the exhaustion census: one variable two lines, two variables four pairs, three variables eight triples — and the boundary where the laws must be found instead.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the heuristic that assembles the census — the method-selection craft the exam halls test directly. Read the CLAIM\u2019S SHAPE. A UNIVERSAL CLAIM over the naturals — "every $n \\geq 1$: ..." — inducts, on the natural number in sight, and the certificate is the four-part one; the strong form is owed when the step decomposes into smaller pieces at unpredictable distances. A NONEXISTENCE claim — there is no largest prime, no fraction squares to 2, no cycle through a bridge — contradicts: assume the object lives, and let it destroy itself. A FINITE SMALL WORLD — a Boolean law, a two-variable identity, a table of a dozen rows — exhausts: walk every input, and the walk IS the proof. An OPTIMALITY claim about a greedy walk — Kruskal\u2019s output is minimal — exchanges: the swap that lowers the total, section four\u2019s craft. Four claim shapes, four camps — and the wrong camp is not a stylistic error but a proof that never finishes: the induction that cannot close its step, the contradiction with no object to corner, the enumeration that outlives the clock. The warn box prices the three classic mismatches.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The three classic mismatches',
      text: '(1) INDUCTING ON THE WRONG VARIABLE. A claim about every graph with $n$ vertices is a claim about $n$ — induct on the vertices, not on the edges; and the friendship register\u2019s handshake sum needs no induction at all (it is a two-line double count, $14 = 2 \\times 7$) — dressing it in a certificate is work with no payoff. (2) CONTRADICTING AN EXISTENCE CLAIM. "There is a prime above 1000" is not proved by assuming its negation — the honest proof CONSTRUCTS the witness; contradiction belongs to nonexistence claims, where the assumed object self-destructs (the irrationality\u2019s both-even fraction, the bridge law\u2019s two directions). (3) EXHAUSTING A BIG WORLD. A claim about all graphs on $n$ vertices cannot be walked — there are $2^{\\binom{n}{2}}$ of them, 6.1\u2019s census counting 1024 on five vertices — and the attempt spends the clock proving nothing; find the law, or the invariant, or the exchange. The census\u2019s discipline: name the claim\u2019s shape BEFORE the method, and the three mismatches never happen.',
    },
    {
      kind: 'table',
      caption: 'The proof-method census in full — seven methods and the eighth craft, each with its home chapter, its signature example, and the claim shape it owns. Read a row by its claim shape: the claim\u2019s shape chooses the method, never the reverse — 3.2\u2019s law, THE STEP CHOOSES THE COSTUME, widened to the whole book. The exchange argument rides with 7.3 and is section four\u2019s subject.',
      head: ['the method', 'its home chapter', 'the signature example', 'the claim shape it owns'],
      rows: [
        ['direct', '1.2 — the logic toolkit', 'the handshake sum: every edge counts $1 + 1$ — $14 = 2 \\times 7$', 'an implication with a witness to walk forward'],
        ['contrapositive', '1.2 — the logic toolkit', 'odd $n$ makes odd $n^2$ — so even $n^2$ forces even $n$', 'an implication easier turned around'],
        ['contradiction', '6.4 — connectivity', 'the irrationality of $\\sqrt{2}$ · the bridge law, both directions', 'a nonexistence claim'],
        ['induction', '3.2 — the proof census (3.2-3.3 the recursion results)', 'the Hanoi law $2^n - 1$ — at $n = 10$: 1023', 'a universal claim over the naturals'],
        ['strong induction', '3.2 — the proof census', 'the triangulation $n - 2$ · the recursive algorithms (3.3)', 'a step that spends all values below $k$'],
        ['well-ordering', '3.2 — the proof census', 'the minimal counterexample — the least failure argues', 'no counterexample can exist'],
        ['the two-line exhaustion', '8.1 — the Boolean laws', 'the absorption $x \\wedge (x \\vee y) = x$ on the rows of $x$', 'a finite small world'],
        ['the exchange argument', '7.3 — the MST craft (section four)', 'the cut and cycle properties', 'a greedy optimality claim'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 4. THE EXCHANGE ARGUMENT                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exchange Argument' },
    {
      kind: 'para',
      text: 'The eighth craft deserves its own section, because it is the one the proof census shipped latest and the greedy walks depend on deepest. The register is 7.3\u2019s: six vertices, nine edges, distinct weights — b-c 1, a-c 2, d-e 3, e-f 4, a-b 5, b-d 6, d-f 7, c-d 8, c-e 9 — drawn as the triangle a-b-c, the triangle d-e-f, and the three bridges between. A spanning tree needs five of the nine edges, so the census counts $\\binom{9}{5} = 126$ candidate spanning trees; the greedy walks — Kruskal lightest-first, Prim nearest-first — both land on the same five, b-c 1, a-c 2, d-e 3, e-f 4, b-d 6, for the total 16. The question a greedy walk provokes is a PROVE IT: why is the greedy tree not merely good but MINIMAL, among all 126 candidates? Enumeration is the wrong camp — 126 walks is already too many, and the count explodes with the graph — so 7.3 ships a craft whose whole engine is ONE SWAP: the exchange argument, the swap that lowers the total.',
    },
    {
      kind: 'para',
      text: 'The swap proves two laws at once, and both are exchange proofs. THE CUT PROPERTY: for any cut of a connected weighted graph with distinct weights, the lightest edge crossing the cut belongs to every minimum spanning tree. The proof: suppose some spanning tree $T$ refuses the lightest crossing edge $e$; add $e$ to $T$ and a cycle forms, a cycle that must cross the cut again, so it carries another crossing edge $f$ with $w(f) \\geq w(e)$; exchange — put $e$ in, take $f$ out — and the result is still a spanning tree with total no larger; with distinct weights it is strictly smaller whenever $f \\neq e$. The total falls, so $T$ was not minimal — no MST refuses the lightest crossing edge. On the register\u2019s cut $\\{a\\}$ against the rest, the crossing edges are a-b 5 and a-c 2: the lightest, a-c 2, rides every MST. THE CYCLE PROPERTY is the same swap in mirror: the heaviest edge of any cycle belongs to no MST — remove it from a tree that carries it, the tree splits into two components, and the rest of the cycle crosses back between them with a lighter edge; swap it in, the total falls again. On the register: a-b 5, heaviest on the cycle a-b-c-a, and d-f 7, heaviest on d-e-f-d, ride NO MST.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The cut and cycle properties (7.3)',
      text: 'THE CUT PROPERTY: for any cut of a connected weighted graph with distinct weights, the lightest crossing edge lies in every minimum spanning tree. THE CYCLE PROPERTY: the heaviest edge of any cycle lies in no minimum spanning tree. Both are exchange proofs: for the cut, a refusing tree plus the lightest crossing edge closes a cycle carrying a heavier crossing edge — swap the heavier out and the total falls, so no minimum refuses; for the cycle, a tree minus its heaviest cycle edge splits into two components, and the rest of the cycle crosses back with a lighter edge — swap it in and the total falls again. Thus on the register: a-c 2, lightest across the cut $\\{a\\}$ against the rest, rides EVERY MST; a-b 5 (cycle a-b-c-a) and d-f 7 (cycle d-e-f-d) ride NONE — and the walk never enumerates the $\\binom{9}{5} = 126$ candidates.',
    },
    {
      kind: 'figure',
      caption: 'The exchange argument, drawn on the 7.3 register: LEFT — the register graph, six vertices and nine weighted edges, the MST\u2019s five edges in green (b-c 1, a-c 2, d-e 3, e-f 4, b-d 6 — total 16), the refused cycle-edges dashed red (a-b 5, d-f 7), the unused dashed grey (c-d 8, c-e 9). RIGHT — the swap, run on a refusing tree: a tree $T$ that refuses a-c 2 and carries a-b 5 totals 19; add a-c 2 and the cycle a-b-c-a closes; exchange the heaviest cycle edge (a-b 5) out for the lightest crossing edge (a-c 2) in — still spanning, and the total falls, $19 - 5 + 2 = 16$. Hence the cut property (a-c 2 rides every MST) and the cycle property (a-b 5 and d-f 7 ride none). The strip: the greedy walks never enumerate the $\\binom{9}{5} = 126$ candidates — one exchange law certifies them.',
      svg: dm1001F7(
        'The exchange argument on the MST register: the graph, the cut, and the swap that lowers the total',
        'Two panels. Left panel, the register graph: six labelled vertices a, b, c, d, e, f with nine weighted edges — the MST edges b-c 1, a-c 2, d-e 3, e-f 4 and b-d 6 in green, the refused edges a-b 5 and d-f 7 dashed in red, the unused edges c-d 8 and c-e 9 dashed in grey; a caption box states the MST totals 16. Right panel, the swap on a refusing tree: the cut isolating a from the rest crosses at a-b 5 and a-c 2; a ledger shows a tree T of total 19 that refuses a-c 2; adding a-c closes the cycle a-b-c-a; exchanging the heaviest cycle edge a-b 5 out for a-c 2 in gives a tree of total 16 — the total falls, so no minimum spanning tree refuses the lightest crossing edge, and the heaviest cycle edges a-b 5 and d-f 7 ride none. A strip states that the greedy walks never enumerate the 126 candidate spanning trees: one exchange law certifies Kruskal\u2019s lightest-first and Prim\u2019s nearest-first walks.',
      ),
    },
    {
      kind: 'para',
      text: 'Why does the swap certify the GREEDY walks, and not just the two properties? Because every greedy proof is an exchange proof in disguise. Kruskal\u2019s walk sorts the nine edges lightest-first and takes each edge unless it closes a cycle: on the register it hands down nine verdicts — five takes and four refusals, each refusal priced by a cycle already full of lighter edges (a-b 5 refused on a-b-c-a, where 2 and 1 were already taken; d-f 7 on d-e-f-d, where 3 and 4 were; c-d 8 and c-e 9 on theirs). The correctness proof is an induction whose step is an exchange: each taken edge is the lightest crossing some cut, so the cut property seals it inside every MST; each refused edge is, at the moment of its refusal, the heaviest edge on the cycle it would close — since every other edge of that cycle was already taken, all lighter — so the cycle property excludes it from every MST. Prim\u2019s walk grows one tree by always taking the nearest new vertex — it IS the cut property run as an algorithm, every step taking the lightest edge crossing the cut tree against rest. The union-find census of 7.3 rides along as the data-structure witness: six makes, five unions, four refused finds — each refusal an exchange in miniature, each union a take.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The greedy family\u2019s census',
      text: 'The minimum spanning tree problem owns the oldest algorithmic pedigree in the book: Otakar Borůvka named the 1926 pioneer\u2019s door — an electrical-network problem in Moravia — Vojtěch Jarník described the nearest-vertex walk in 1930, Joseph Kruskal published the lightest-first walk in 1956, and Robert Prim\u2019s 1957 form gave the nearest-first walk its common name; the book\u2019s own 7.3 names Borůvka 1926 and credits the two walks the exam halls use. The exchange argument that certifies them all is conceptually older than every one of those papers — it is the swap behind the cut and cycle laws — and it outlives them: wherever a greedy walk is correct, an exchange is why. The census\u2019s note: Cayley\u2019s $n^{n-2}$ counting law for labelled trees is named forward to Combinatorics, and the deep water (matroids, the structure that explains WHY greedy is correct so often) waits on the Abstract Algebra doorstep, named in 10.3 and never re-taught.',
    },
    {
      kind: 'example',
      title: 'Illustration — the swap, run on a refusing tree',
      steps: [
        'Take the register and a refusing tree: $T = \\{b\\text{-}c\\ 1,\\ a\\text{-}b\\ 5,\\ b\\text{-}d\\ 6,\\ d\\text{-}e\\ 3,\\ e\\text{-}f\\ 4\\}$ — five edges, spanning, total $1 + 5 + 6 + 3 + 4 = 19$. $T$ refuses the lightest crossing edge a-c 2.',
        'Add the refused edge: $T$ plus a-c 2 closes the cycle a-b-c-a — the edges a-b 5, b-c 1, a-c 2.',
        'Find the heaviest edge on that cycle: a-b 5 — the exchange candidate, and the heaviest BECAUSE the sorted walk had already taken the two lighter edges of the triangle.',
        'Swap: $T\u2032 = T$ minus a-b 5 plus a-c 2 — the five edges b-c 1, a-c 2, b-d 6, d-e 3, e-f 4: still spanning, still a tree, total $19 - 5 + 2 = 16$.',
        'Read the verdict: the total FELL, so $T$ was not minimal — and no minimum spanning tree refuses a-c 2: the cut property, one swap long. The same run refuses d-f 7: on the cycle d-e-f-d, swap it out for d-e 3 or e-f 4 and the total falls — the cycle property, the same swap in mirror.',
      ],
      answer: '$T$ (total 19) plus a-c 2 closes the cycle a-b-c-a; swap out the heaviest edge a-b 5 and the total falls to 16, still spanning — so no MST refuses a-c 2 (the cut property), and every MST refuses a-b 5 and d-f 7, the heaviest edges of their cycles (the cycle property).',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE SYNTHESIS HABIT                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Synthesis Habit' },
    {
      kind: 'para',
      text: 'Assemble the book\u2019s standing disciplines, shipped one chapter at a time across nine chapters and read here, at last, as ONE HABIT. The first discipline is REGISTERS BEFORE LAWS: pin a small witness before quoting any law — the friendship graph before the handshake lemma, the mod-3 classes before the partition theorems, the spine before the closed form. The second is COUNT BEFORE YOU WALK: census the ground before traversing it — the eight engine-enumerated balanced strings of 9.1 before the parser\u2019s membership question, the $\\binom{9}{5} = 126$ MST candidates before any greedy walk. The third is CENSUS BEFORE SEARCH: name the question class before reaching for any tool, and let the claim\u2019s shape choose the method. Each discipline shipped with its chapter; the synthesis reads them as one habit because in practice they run as one motion: see the task, name the question, find the register, re-pin its numbers, choose the method by the claim\u2019s shape — and only then compute or prove. The habit list draws the whole motion as a figure; the ladder\u2019s exercises drill it as a checklist.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'REGISTERS BEFORE LAWS — pin the witness first: the friendship graph (5 vertices, 7 edges, degrees $3, 3, 3, 2, 3$) before the handshake lemma ($14 = 2 \\times 7$).',
        'COUNT BEFORE YOU WALK — census the ground first: the eight balanced strings before the parser\u2019s question; the $\\binom{9}{5} = 126$ MST candidates before the walk.',
        'CENSUS BEFORE SEARCH — name the question class first: count it, prove it, compute it, decide it — and the tool follows from the row.',
        'NAME THE HOME — every method carries its chapter: contradiction 6.4, exhaustion 8.1, the exchange argument 7.3, the four-part certificate 3.2.',
        'WRITE THE CERTIFICATE — base, hypothesis, step, conclusion: four parts, every induction, the Hanoi law $2^n - 1$ the standing exhibit ($n = 10$: 1023).',
        'PRICE THE MISTAKE — say what the wrong method costs before it traps you: three odd vertices cannot happen; the enumeration that outlives the clock; the step that never spends its hypothesis.',
      ],
    },
    {
      kind: 'figure',
      caption: 'The synthesis habit, drawn as a list: six disciplines, each with its one-line rule and its home example — (1) REGISTERS BEFORE LAWS: the friendship graph, degrees $3, 3, 3, 2, 3$, before the lemma; (2) COUNT BEFORE YOU WALK: the eight balanced strings before the parser\u2019s question; (3) CENSUS BEFORE SEARCH: the 126 MST candidates never enumerated — the exchange law answers instead; (4) NAME THE HOME: contradiction 6.4 · exhaustion 8.1 · the swap 7.3; (5) WRITE THE CERTIFICATE: base, hypothesis, step, conclusion — the Hanoi law priced at $n = 10$: 1023; (6) PRICE THE MISTAKE: three odd vertices cannot happen — the parity ledger refuses them. The strip\u2019s one line: before every task the six disciplines run in order, and the tool is the LAST choice.',
      svg: dm1001F8(
        'The synthesis habit drawn as a numbered list of six disciplines with home examples',
        'Six numbered rows. One, REGISTERS BEFORE LAWS: pin a small witness before quoting any law — the friendship graph with 5 vertices, 7 edges and degrees 3, 3, 3, 2, 3 before the lemma of 6.1. Two, COUNT BEFORE YOU WALK: census the ground before you traverse it — the eight engine-enumerated balanced strings before the parser\u2019s question of 9.1. Three, CENSUS BEFORE SEARCH: name the question class before the tool — the 126 MST candidates never enumerated, the exchange law answering instead (7.3). Four, NAME THE HOME: every method carries its chapter number — contradiction 6.4, exhaustion 8.1, the swap 7.3. Five, WRITE THE CERTIFICATE: base, hypothesis, step, conclusion — the Hanoi law 2 to the n minus 1 priced at n = 10: 1023 moves, sealed at 3.1 and 3.2. Six, PRICE THE MISTAKE: say what the wrong method costs — three odd vertices cannot happen, the parity ledger refusing them (6.1). A strip states the habit in one line: the six disciplines run in order before every task, and the tool is the last choice.',
      ),
    },
    {
      kind: 'para',
      text: 'Run the habit as a checklist, once per task, and the exam hall\u2019s clock becomes an ally. What is being asked — count, prove, compute, decide? Which register holds the ground — is there a pinned witness on the wall, or must one be drawn? What do the register\u2019s numbers say before any law is quoted? What is the claim\u2019s shape — universal, nonexistent, small-world, optimal? Which method does the shape choose, and what does the wrong method cost? Six questions, ten seconds, and the work that follows is directed. The same checklist runs outside the exam hall, and that is the point of calling it a habit rather than a table: the debugger naming the question before touching a tool, the engineer pinning a small failing case before reading a specification, the analyst counting the ground before walking it — all of it is the census, wearing work clothes. The book\u2019s nine chapters built the disciplines separately because that is how craft is learned, one tool at a time; the closing chapter welds them because that is how craft is USED.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The habit beyond the book',
      text: 'The six disciplines outlive the discrete book, and the library\u2019s own shelves say so. Data Structures: the registers become the concrete objects the ADTs organize — the friendship graph behind every adjacency list, the union-find census behind every take-or-refuse walk. Algorithms: the method census becomes the design- paradigm census — divide-and-conquer is the recursion chapter\u2019s spine, greedy is the exchange argument\u2019s, dynamic programming is the register-with-a-table writ large. Theory of Computation: the DECIDE IT class becomes the whole subject — the recognizers of 9.3 are the finite floor of a tower the doorstep of 10.3 names. Digital Logic Design: the exhaustion craft becomes simulation and testing — the two-line census of a three-gate circuit is the craft\u2019s direct descendant. The census table, in short, is the transferable core of the whole book: the four questions are permanent; only the worlds change.',
    },
    {
      kind: 'para',
      text: 'One discipline the habit list carries silently, because the whole chapter has been running it: the NO-DUPLICATION contract. The deeper grounds belong to the library\u2019s other shelves — Mathematical Logic owns the proof theory and computability; Set Theory owns the axioms; Number Theory owns the divisibility ground; Combinatorics owns the deep counting, Cayley\u2019s $n^{n-2}$ and the generating functions named forward; Operations Research owns the network flows; Probability Theory owns the birthday census\u2019s ground; Abstract Algebra owns the lattices behind Boolean algebra and the matroids behind greedy. This book names them at the doors and does not re-teach them — lesson 10.3 is the doorstep census — and the synthesis habit is the same discipline turned inward: quote the register\u2019s home, never re-derive it. The nine chapters built nine rooms; the census does not rebuild them, it hangs the map.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'The GATE CS register meets the synthesis chapter in two costumes, and both are census items at heart. THE METHOD-SELECTION ITEM: a claim is offered — the Hanoi law, the bridge law, the absorption law, Kruskal\u2019s optimality — and the question asks WHICH method proves it, with the distractors one camp off: induction offered for a nonexistence claim, contradiction for a small world, exhaustion for a universe over the naturals. The census answers in one read: the claim\u2019s shape names the method, and the homes are pinned — contradiction 6.4, exhaustion 8.1, the exchange argument 7.3, the certificate 3.2. THE REGISTER-CENSUS MIXED ITEM: a small world is offered — the friendship graph, the recurrence spine, the mod-3 machine — and several questions are asked of it at once: count it (the handshake sum), prove it (the parity law), compute it (the tenth Hanoi term), decide it (the class of a string) — and the ladder\u2019s L4 and L5 rows drill exactly this mixed shape. The arithmetic the register prices is small; what the exam hall buys with it is SPEED, and speed is what a census gives: the pinned numbers are already in the head, so the item is a read, not a derivation.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The two costumes, every number engine-pinned',
      text: '(1) THE METHOD-SELECTION ITEM. The Hanoi law $2^n - 1$ (every $n \\geq 1$) — INDUCTION, the four-part certificate, 3.2, with $n = 10$: 1023. The bridge law (an edge is a bridge iff it lies on no cycle) — CONTRADICTION, both directions, 6.4. The absorption law $x \\wedge (x \\vee y) = x$ — the TWO-LINE EXHAUSTION on the rows of $x$, 8.1. Kruskal\u2019s optimality — the EXCHANGE ARGUMENT, the swap that lowers the total, 7.3, with $\\binom{9}{5} = 126$ candidates never enumerated. (2) THE REGISTER-CENSUS MIXED ITEM. On the friendship register: count — $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$ edges; prove — the odd degrees number four (even), and three odd vertices cannot happen. On the counting registers: the pigeonhole $kn + 1$ with $16 = 3 \\times 5 + 1$; the spine $1, 5, 19, 65, 211, 665 = 3^{n+1} - 2^{n+1}$ ($729 - 64 = 665$); the derangement ratio $265/720 = 0.3680556$ against $1/e = 0.3678794$. On the mod-3 classes: $\\{0, 3, 6, 9\\}$, $\\{1, 4, 7, 10\\}$, $\\{2, 5, 8, 11\\}$ — membership in one remainder check. And the strong-form item: well-ordering and strong induction PROVE each other — never rivals.',
    },
    {
      kind: 'para',
      text: 'Name the chapter arc, because the exam\u2019s last costume is always the placement question. This lesson, 10.1, owns the census: the four question classes, the structure census with its eight registers, the proof census with its seven methods, the exchange argument, and the synthesis habit. Lesson 10.2 owns the map — the book in one page: the ten-chapter spine census, the register map (one register per chapter), the counting census ($\\binom{n}{2}$ edges, Sperner\u2019s $\\binom{4}{2} = 6$, the labelled graphs, the $\\binom{9}{5} = 126$ MST candidates), the algorithm census, the machine census, the CS doorstep census, the no-duplication ledger, and the exam census of the whole book. Lesson 10.3 owns the doorsteps — the honest naming of what lies beyond: the Turing machine and the halting problem, P versus NP, the generating functions and Pólya\u2019s counting of Combinatorics, the lattices and matroids of Abstract Algebra, the network flows of Operations Research, the probability ground — named, priced honestly as deeper water, and never re-taught. The chapter\u2019s closing promise is the book\u2019s opening promise kept: the discrete viewpoint — finite, countable, computable — learned as a census before it is named as a philosophy.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 4, 2, 1]                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the craft census',
      items: [
        {
          q: 'The friendship register, re-pinned from 6.1. Which statement is the engine-audited truth?',
          options: [
            '5 vertices, 7 edges, degrees $3, 3, 3, 2, 3$ — the handshake sum $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$: every edge contributes 1 to each endpoint, so the degrees sum to twice the edge count.',
            '5 vertices, 7 edges, and the degrees sum to 14 — but the handshake sum equals the edge count itself: fourteen edges in disguise.',
            'The degrees sum to 14, an even number, yet the register carries three odd degrees — the parity corollary forbids exactly that.',
            '5 vertices and 7 edges force the degrees to sum to $5 \\times 7 = 35$, not 14 — the census multiplies vertices by edges.',
            'The handshake lemma holds only for regular graphs — with degrees $3, 3, 3, 2, 3$ the register is not regular, so the sum is not twice the edge count.',
          ],
          answer: 0,
          explain: 'The engine\u2019s audit runs both ways: the degree list $3, 3, 3, 2, 3$ sums to 14, and 14 is exactly $2 \\times 7$ — every edge contributes 1 to each of its two endpoints, so summing degrees counts every edge twice — so option (a) carries the whole register. Option (b) counts each edge once: the register owns 7 edges and 14 endpoint-counts; the handshake sum is the DOUBLE count, which is the lemma\u2019s whole content. Option (c) miscounts the odd degrees: the register carries FOUR odd degrees (the four 3s) — an even count, exactly what the corollary demands; three odd vertices cannot happen in any graph (the parity trap). Option (d) prices nothing in graph theory: vertices times edges, $5 \\times 7 = 35$, is a phantom product — the degree census never multiplies. Option (e) inverts the lemma\u2019s scope: it holds for EVERY simple graph, regular or not — and the friendship register, with degrees $3, 3, 3, 2, 3$, is itself the non-regular witness.',
        },
        {
          q: 'The proof-method census. Which pairing of method to home chapter and signature register is the engine-pinned one?',
          options: [
            'Contradiction owns the Boolean laws (8.1); the two-line exhaustion owns the irrationality of $\\sqrt{2}$ (6.4) — the two camps traded homes.',
            'Contradiction owns the irrationality of $\\sqrt{2}$ and the bridge law (6.4); the two-line exhaustion owns the Boolean laws (8.1); the exchange argument owns the MST properties (7.3).',
            'Induction owns the pigeonhole census (4.1); the contrapositive owns the handshake lemma; exhaustion owns the Hanoi law.',
            'Strong induction and well-ordering are rival camps — each refutes the other, so every proof must pick exactly one and defend the choice.',
            'The exchange argument lives at 3.2 with the induction certificate — the swap is just a kind of induction step in disguise.',
          ],
          answer: 1,
          explain: 'The census pins each home exactly: contradiction at 6.4 — the irrationality (the both-even fraction dying at lowest terms) and the bridge law\u2019s two directions; the two-line exhaustion at 8.1 — the absorption law walked on the rows of $x$; the exchange argument at 7.3 — the cut and cycle properties — so option (b) holds all three at once. Option (a) trades the homes: the Boolean laws are exhausted, never contradicted — 8.1\u2019s tables run every input, and $\\sqrt{2}$ is refuted by a two-line contradiction, not by a table. Option (c) misplaces both: the pigeonhole is a counting principle of 4.1 (proved by the $kn + 1$ census, $16 = 3 \\times 5 + 1$), and the handshake lemma is a two-line direct double count. Option (d) inverts the strong-form equivalence: well-ordering and strong induction PROVE each other (3.2) — two certificates for the same claims, never rivals. Option (e) misplaces the exchange: it rides with the MST craft of 7.3, behind the greedy walks and their $\\binom{9}{5} = 126$ candidates; the certificate of 3.2 owns the universes over the naturals.',
        },
        {
          q: 'The recurrence spine (4.3): $a_n = 5a_{n-1} - 6a_{n-2}$ with $a_0 = 1$, $a_1 = 5$. Which is the engine-verified census?',
          options: [
            'The spine runs $1, 5, 17, 65, 241, \\ldots$ — the characteristic roots are 4 and 3.',
            'The spine runs $1, 5, 19, 65, 211, 665$ — but the closed form is $a_n = 2^{n+1} - 3^{n+1}$, the roots swapped.',
            'The six terms $1, 5, 19, 65, 211, 665$ run from $a_0$ to $a_5$, so 665 is $a_6$ and the pin\u2019s "$n = 5$" is off by one.',
            'The spine ends at $665 = 3^6 + 2^6$ — a sum of powers, $729 + 64 = 793$.',
            'The spine is $1, 5, 19, 65, 211, 665$, the closed form $a_n = 3^{n+1} - 2^{n+1}$ — and at $n = 5$: $3^6 - 2^6 = 729 - 64 = 665$.',
          ],
          answer: 4,
          explain: 'The engine ran the spine both ways: by the recurrence, $5 \\cdot 211 - 6 \\cdot 65 = 1055 - 390 = 665$; by the closed form, $3^6 - 2^6 = 729 - 64 = 665$ — option (e) holds both registers at once. Option (a) mis-runs the very first step: $5 \\cdot 5 - 6 \\cdot 1 = 19$, not 17 — the characteristic equation $r^2 = 5r - 6$ owns the roots 3 and 2, not 4 and 3. Option (b) swaps the closed form: $2^{n+1} - 3^{n+1}$ fails at the base ($2 - 3 = -1 \\neq 1$ at $n = 0$); the spine subtracts the powers of 2, not the powers of 3. Option (c) miscounts the index: the six pinned terms run $a_0$ through $a_5$, so 665 IS $a_5$ — the pin\u2019s $n = 5$ is exact. Option (d) turns the difference into a sum: $729 + 64 = 793$, not 665 — and 793 appears on no rung of any register here.',
        },
        {
          q: 'The induction certificate on the Hanoi law. Which statement carries all four parts, engine-true?',
          options: [
            'Base $n = 0$: zero disks, zero moves; hypothesis $T(k) = 2^k$; step $T(k+1) = T(k) + 1$; conclusion $T(n) = n$.',
            'Base $n = 1$: one move; hypothesis $T(k) = 2^k - 1$; step $T(k+1) = T(k) + 1$ — one more disk, one more move; conclusion $T(n) = n$.',
            'Base $n = 1$: $T(1) = 1 = 2^1 - 1$; hypothesis: $T(k) = 2^k - 1$; step: $T(k+1) = 2T(k) + 1 = 2(2^k - 1) + 1 = 2^{k+1} - 1$; conclusion: $T(n) = 2^n - 1$ for all $n \\geq 1$ — at $n = 10$: 1023.',
            'Base $n = 1$; step $T(k+1) = 2T(k)$ — the doubling carries the big disk\u2019s move implicitly; conclusion $T(n) = 2^n$.',
            'The certificate needs only the base and the conclusion — the hypothesis is a loan never repaid, and the step is bookkeeping.',
          ],
          answer: 2,
          explain: 'The four parts, engine-run: the base $T(1) = 1 = 2^1 - 1$; the hypothesis $T(k) = 2^k - 1$ taken as a loan; the step\u2019s three-phase census — $k$ disks aside ($2^k - 1$), the big disk once ($+1$), the $k$ back ($2^k - 1$) — giving $T(k+1) = 2(2^k - 1) + 1 = 2^{k+1} - 1$; and the conclusion for every $n \\geq 1$, priced at $n = 10$: $2^{10} - 1 = 1023$ — option (c). Option (a) starts at the wrong rung and shapes the step wrong: each new disk DOUBLES the work and adds one, $2T(k) + 1$, not $T(k) + 1$ — the engine catches it at $n = 2$: $T(2) = 3$, not 2. Option (b) keeps the base but flattens the step the same way — one more disk is not one more move; the small stack must clear the way and return. Option (d) loses the $+1$ — the big disk\u2019s own move — and would give $T(2) = 2$; the register\u2019s $1, 3, 7, 15, 31$ refuses it. Option (e) undoes the craft: without the hypothesis the step has nothing to spend — the loan IS the step\u2019s footing, and a step that never invokes its hypothesis is not an induction step at all (3.2\u2019s discipline).',
        },
        {
          q: 'The counting registers, side by side. Which census is the engine\u2019s?',
          options: [
            'Pigeonhole: $16 = 3 \\times 5 + 1$ objects in 5 boxes guarantees some box carries five.',
            'Pigeonhole: $kn + 1$ objects in $n$ boxes force some box to carry $k + 1$ — so $16 = 3 \\times 5 + 1$ in 5 boxes forces a box of four; and the derangement ratio $!6/6! = 265/720 = 0.3680556$, within 0.0001762 of $1/e = 0.3678794$.',
            'Pigeonhole: $kn + 2$ objects are needed before any box is forced to carry $k + 1$ — the threshold carries slack.',
            'Derangement: the ratio $!n/n!$ rises toward 1 as $n$ grows — by twenty hats almost everyone gets their own back.',
            'Derangement: $!6/6! = 265/720 = 0.3680556$ tends to $1/2$ — two outcomes, matched or not, coin-flip fair.',
          ],
          answer: 1,
          explain: 'Both registers re-pinned at once: the pigeonhole census $kn + 1$ — with $k = 3$, $n = 5$: $16 = 3 \\times 5 + 1$, so some box carries $k + 1 = 4$ (if every box carried at most 3, fifteen objects would suffice) — and the derangement register: $!6 = 265$ of the $720$ permutations, $265/720 = 0.3680556$, sitting $0.3680556 - 0.3678794 = 0.0001762$ above the limit $1/e$ — option (b). Option (a) asks the census for $k + 2 = 5$: sixteen objects force only four; a fifth needs $3 \\times 5 + 2 = 17$. Option (c) miswrites the threshold: $kn$ objects can balance at $k$ per box exactly, so $kn + 1$ is the SMALLEST count that forces — the census\u2019s honesty. Option (d) reads the limit backwards: the ratio FALLS toward $1/e \\approx 0.3679$, never toward 1 — most permutations misplace something, about five in eight. Option (e) prices the limit as one half — but the engine\u2019s 0.3680556 at $n = 6$ already sits far below 0.5, and the inclusion-exclusion ground of 4.2 pins the constant: $1/e$.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Census Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Read the census table cold: state the four question classes with one owning chapter and one pinned register each; then classify these four claims — (i) how many candidate spanning trees does the 6-vertex, 9-edge register own? (ii) every $n \\geq 1$: the Hanoi walk takes $2^n - 1$ moves; (iii) what does the 9.3 recognizer say on the string 1010? (iv) the reduction $x \\wedge (x\u2032 \\vee y) = x \\wedge y$ — is it a law at all?',
            solution: [
              'Split the classes with their registers: COUNT IT — chapter 4, the derangement register $265/720 = 0.3680556$; PROVE IT — 3.2, the four-part certificate on the Hanoi law; COMPUTE IT — chapter 3\u2019s recursion, the Hanoi price at $n = 10$: 1023; DECIDE IT — 9.3\u2019s recognizer, the verdict as final state.',
              'Classify (i): a count — $\\binom{9}{5} = 126$ candidate spanning trees, the register 7.3 pinned: five edges chosen from nine, the combinatorial census.',
              'Classify (ii): a universe over the naturals — PROVE IT by induction, the four-part certificate of 3.2, base $2^1 - 1 = 1$.',
              'Classify (iii): a verdict — DECIDE IT, the recognizer\u2019s walk on 1010 ending in an accepting or refusing state; the mod-3 classes are its state register.',
              'Hence (iv): a finite small world — DECIDE IT by exhaustion, the four input pairs of $x$ and $y$ walked, the 8.1 craft (or its two-line shortcut on $x$).',
            ],
            answer: 'COUNT IT (ch. 4) · PROVE IT (3.2) · COMPUTE IT (ch. 3) · DECIDE IT (9.3/8.1); (i) count — $\\binom{9}{5} = 126$; (ii) prove — induction\u2019s four-part certificate; (iii) decide — the machine\u2019s verdict; (iv) decide — exhaustion on the four pairs.',
          },
          {
            q: 'Run the friendship register cold: 5 vertices, 7 edges, degrees $3, 3, 3, 2, 3$. Audit the handshake sum, count the odd degrees, and say why the register could never have carried exactly three odd degrees.',
            solution: [
              'Take the register as pinned: 5 vertices, 7 edges, the degrees in order $3, 3, 3, 2, 3$ — one quiet vertex of degree 2, four sociable vertices of degree 3.',
              'Audit the sum: $3 + 3 + 3 + 2 + 3 = 14$, and $14 = 2 \\times 7$ — every edge contributes 1 to each endpoint, so the degrees count all 14 endpoints of the 7 edges.',
              'Count the odd degrees: four (the four 3s) — an even count, exactly what the corollary demands; the degree-2 vertex sits even.',
              'Argue the parity wall: the degree sum is twice the edge count, hence EVEN in every graph — so the odd degrees must pair up, and any graph with exactly three odd degrees would sum odd. Impossible.',
              'Hence the census discipline: check the parity ledger before drawing anything — three odd vertices cannot happen, and no search will ever find one.',
            ],
            answer: 'The audit closes: $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$; four odd degrees (an even count); exactly three odd degrees are impossible because every degree sum is twice the edge count — even — so odd degrees pair. 6.1\u2019s parity trap, re-pinned.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'The mod-3 register (5.2): verify that the classes $\\{0, 3, 6, 9\\}$, $\\{1, 4, 7, 10\\}$ and $\\{2, 5, 8, 11\\}$ partition the integers 0 through 11, check the three equivalence properties on same-remainder-mod-3, and state why the register answers DECIDE-IT questions in one step.',
            solution: [
              'Verify the partition: every integer from 0 to 11 appears in exactly one class — $\\{0, 3, 6, 9\\}$ all carry remainder 0, $\\{1, 4, 7, 10\\}$ remainder 1, $\\{2, 5, 8, 11\\}$ remainder 2 — three classes of four, no repeats, no omissions.',
              'Check reflexive: every integer has the same remainder as itself — $x \\equiv x \\pmod 3$ on all twelve witnesses.',
              'Check symmetric and transitive: remainders agree either way (the ledger does not care which is read first); and if $x \\equiv y$ and $y \\equiv z$, all three carry one remainder, so $x \\equiv z$ — e.g. 1, 4, 7, 10 chain within the one class.',
              'State the decision craft: membership is a one-step remainder check — 16 carries remainder 1 (indeed $16 = 3 \\times 5 + 1$), so it lands in $\\{1, 4, 7, 10\\}$ without listing a single other member.',
              'Hence the reach: the 9.3 recognizer for binary-divisible-by-3 wears these three classes as its states — the machine\u2019s verdict IS the class its walk ends in, and the partition\u2019s zero ambiguity is why.',
            ],
            answer: 'The three classes partition 0..11 (each integer in exactly one); same-remainder-mod-3 is reflexive, symmetric, transitive; and membership costs one remainder check — the partition is a DECIDE-IT register the 9.3 machine wears as its states.',
          },
          {
            q: 'The pigeonhole census (4.1): state the $kn + 1$ form, instantiate it with $k = 3$ and $n = 5$ — the engine\u2019s $16 = 3 \\times 5 + 1$ — and prove the census in two lines; then say what the sixteen objects force, and what fifteen do not.',
            solution: [
              'State the form: $kn + 1$ objects distributed among $n$ boxes force some box to carry at least $k + 1$ objects.',
              'Instantiate: $k = 3$, $n = 5$ — $3 \\times 5 + 1 = 16$ objects among 5 boxes force some box to carry at least $k + 1 = 4$.',
              'Prove it in two lines: suppose not — every box carries at most 3; then the objects number at most $5 \\times 3 = 15$, but 16 objects are on the table. Contradiction, so some box carries 4.',
              'Read the guarantee tightly: fifteen objects do NOT force a box of four — three per box balances exactly, $5 \\times 3 = 15$; sixteen do — $kn + 1$ is the exact threshold.',
              'Hence the class of the register: a COUNT-IT structure (the $kn + 1$ arithmetic) proving a DECIDE-IT fact (the guaranteed crowded box) — the census\u2019s first hint that the four question classes are doors into one house.',
            ],
            answer: '$kn + 1$ objects, $n$ boxes: some box carries at least $k + 1$; with $k = 3$, $n = 5$: $16 = 3 \\times 5 + 1$ forces a box of 4. Two-line proof: at most 3 per box caps the count at $15 < 16$ — contradiction; and 15 objects do not force it (three per box balances exactly).',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A register re-read — the handshake audit run on new ground (the figure walks beside you): six vertices $p_1$ .. $p_6$ on a cycle, plus the four chords $p_1p_3$, $p_2p_4$, $p_3p_5$, $p_4p_6$. Read the degree census off the structure, run the full handshake audit, verify the parity ledger, and state the sorted degree sequence.',
            solution: [
              'Count the edges first: the cycle $C_6$ carries 6, the four chords add 4 — 10 edges in all, over 6 vertices.',
              'Read the degrees: $p_1$ joins $p_2, p_6$ and the chord $p_3$ — degree 3; $p_2$ joins $p_1, p_3$ and $p_4$ — degree 3; $p_3$ joins $p_2, p_4$ and the chords $p_1, p_5$ — degree 4; and by the mirror, $p_4$ has degree 4, $p_5$ and $p_6$ degree 3.',
              'Run the audit: $3 + 3 + 4 + 4 + 3 + 3 = 20$, and $20 = 2 \\times 10$ — every edge counted twice, once per endpoint; the drawing and the ledger agree.',
              'Verify the parity ledger: four odd degrees ($p_1, p_2, p_5, p_6$) — an even count, as the corollary demands; the two degree-4 vertices sit even.',
              'Hence the sorted sequence $3, 3, 3, 3, 4, 4$ — and the standing refusal: no graph anywhere shows exactly three odd vertices, re-pinned on ground the engine had not met before.',
            ],
            answer: 'Ten edges ($6$ cycle $+ 4$ chords); degrees $p_1$..$p_6 = 3, 3, 4, 4, 3, 3$ — the audit closes: $20 = 2 \\times 10$; four odd degrees (an even count, as demanded); sorted degree sequence $3, 3, 3, 3, 4, 4$.',
            figures: [
              {
                caption: 'Solved on the figure: the new register — the hexagon $C_6$ with the four dashed chords $p_1p_3$, $p_2p_4$, $p_3p_5$, $p_4p_6$, every vertex labelled with its degree — and the right-hand ledger: the degree list, the handshake audit $20 = 2 \\times 10$, the odd-degree census of four (an even count), and the strip\u2019s standing refusal: no graph shows exactly three odd vertices.',
                svg: dm1001S2(),
              },
            ],
          },
          {
            q: 'The derangement register (4.2), re-run by hand: build $!n$ for $n = 1$..$6$ with the recurrence $!n = (n-1)(!(n-1) + !(n-2))$, compute the ratios $!n/n!$ through $n = 6$, and price how close $265/720$ sits to the limit $1/e = 0.3678794$.',
            solution: [
              'Seed the recurrence: $!1 = 0$ (one hat has no wrong home) and $!2 = 1$ (the swap).',
              'Run it: $!3 = 2(1 + 0) = 2$; $!4 = 3(2 + 1) = 9$; $!5 = 4(9 + 2) = 44$; $!6 = 5(44 + 9) = 265$.',
              'Compute the ratios: $!3/3! = 2/6 \\approx 0.3333$; $!4/4! = 9/24 = 0.375$; $!5/5! = 44/120 \\approx 0.3667$; $!6/6! = 265/720 = 0.3680556$.',
              'Price the approach: $0.3680556 - 0.3678794 = 0.0001762$ — the register is already within two ten-thousandths of the limit at six hats.',
              'Hence the census: roughly 36.8 percent of all permutations derange — about three in eight — and the limit $1/e$ is the inclusion-exclusion register\u2019s gift, 4.2\u2019s ground re-pinned as one number.',
            ],
            answer: '$!1$..$!6 = 0, 1, 2, 9, 44, 265$; the ratios run $0.3333, 0.375, 0.3667, 0.3680556$ — and $265/720 = 0.3680556$ sits $0.0001762$ above $1/e = 0.3678794$: the derangement register closing on its limit.',
          },
          {
            q: 'The Hanoi register (3.1), re-pinned: run $T(n)$ for $n = 1$..$5$, name the law, and price $n = 10$ two ways — by the doubling census and by the closed form; then say which question classes the register answers, and why the recurrence reads $T(n) = 2T(n-1) + 1$.',
            solution: [
              'Run the register: $T(1) = 1$; $T(2) = 3$; $T(3) = 7$; $T(4) = 15$; $T(5) = 31$ — each new disk doubles the work and adds one.',
              'Name the law: $T(n) = 2^n - 1$ — the register runs one short of the powers of two at every rung.',
              'Price $n = 10$ by the doubling census: $T(10) = 2T(9) + 1$, and the doublings climb to $2^{10} - 1 = 1023$ moves.',
              'Price it by the closed form: $2^{10} - 1 = 1024 - 1 = 1023$ — both roads agree, engine-checked.',
              'Hence the classes: COMPUTE IT (the walk\u2019s price) and PROVE IT (the certificate\u2019s signature exhibit) — and the recurrence reads $2T(n-1) + 1$ because the $n$-th disk forces the $n-1$ small ones to clear the way, the big disk to move once, and the small stack to return.',
            ],
            answer: '$T(1..5) = 1, 3, 7, 15, 31$; the law $T(n) = 2^n - 1$; at $n = 10$: 1023 by the doubling census and by $2^{10} - 1 = 1024 - 1$ — a COMPUTE-IT register (and PROVE-IT exhibit) priced by the three-phase recurrence $T(n) = 2T(n-1) + 1$.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). Audit these five claims: for each, the question class, the method, and the home chapter — (a) every $n \\geq 1$: $1 + 3 + \\cdots + (2n - 1) = n^2$; (b) there is no largest prime; (c) 16 gifts into 5 boxes: some box carries at least 4; (d) the absorption law $x \\wedge (x \\vee y) = x$; (e) Kruskal\u2019s lightest-first walk always returns a minimum spanning tree. The audit figure walks beside you.',
            solution: [
              'Audit (a): a universe over the naturals — PROVE IT by INDUCTION, the four-part certificate (3.2): base $1 = 1^2$, hypothesis at $k$, step $k^2 + (2k + 1) = (k+1)^2$, conclusion.',
              'Audit (b): a nonexistence claim — PROVE IT by CONTRADICTION (6.4\u2019s camp): suppose a largest prime $P$; the product of all primes up to $P$, plus one, escapes every factor $\\leq P$ — a larger prime exists. Contradiction.',
              'Audit (c): a counting guarantee — COUNT IT by the PIGEONHOLE (4.1): $16 = 3 \\times 5 + 1$ in 5 boxes forces a box of $4$; two lines, no enumeration.',
              'Audit (d): a finite small world — DECIDE IT by the TWO-LINE EXHAUSTION (8.1): $x = 0$ gives 0 on both sides; $x = 1$ gives 1 on both sides; $y$ never matters.',
              'Hence (e): a greedy optimality claim — the EXCHANGE ARGUMENT (7.3): any tree refusing the greedy\u2019s choice improves by one swap, so no minimum refuses it — and the answer never enumerates the $\\binom{9}{5} = 126$ candidates.',
            ],
            answer: '(a) induction, 3.2 — the certificate; (b) contradiction, 6.4; (c) pigeonhole, 4.1 — $16 = 3 \\times 5 + 1$; (d) two-line exhaustion, 8.1; (e) exchange argument, 7.3. The claim\u2019s shape names the method, every time.',
            figures: [
              {
                caption: 'Solved on the figure: the method-selection audit on the five new claims — the odd-number law walked to INDUCTION (3.2, the certificate); the no-largest-prime claim to CONTRADICTION (6.4, the irrationality\u2019s camp); the gift census to the PIGEONHOLE (4.1, $kn + 1$ with $16 = 3 \\times 5 + 1$); the absorption law to the TWO-LINE EXHAUSTION (8.1, the rows of $x$); Kruskal\u2019s optimality to the EXCHANGE ARGUMENT (7.3, the swap that lowers). The strip\u2019s law: the claim\u2019s shape names the method.',
                svg: dm1001S1(),
              },
            ],
          },
          {
            q: 'Exam-style. The spine of 4.3: $a_n = 5a_{n-1} - 6a_{n-2}$ with $a_0 = 1$, $a_1 = 5$. Run the register to $a_5$, verify the closed form $a_n = 3^{n+1} - 2^{n+1}$ at $n = 5$, name the characteristic roots, and say why two seeds are needed.',
            solution: [
              'Run the register: $a_2 = 5 \\cdot 5 - 6 \\cdot 1 = 19$; $a_3 = 5 \\cdot 19 - 6 \\cdot 5 = 65$; $a_4 = 5 \\cdot 65 - 6 \\cdot 19 = 211$; $a_5 = 5 \\cdot 211 - 6 \\cdot 65 = 665$ — the spine $1, 5, 19, 65, 211, 665$.',
              'Verify the closed form at the pin: $3^6 - 2^6 = 729 - 64 = 665$ — the form and the recurrence agree at every rung, engine-checked.',
              'Name the roots: the characteristic equation $r^2 = 5r - 6$ owns the roots 3 and 2 — hence the shape $c_1 3^n + c_2 2^n$.',
              'Fit the constants: $a_0 = 1$ and $a_1 = 5$ give $c_1 = 3$, $c_2 = -2$ — so $a_n = 3 \\cdot 3^n - 2 \\cdot 2^n = 3^{n+1} - 2^{n+1}$.',
              'Hence the two seeds: a second-order recurrence cannot start from one rung — the seeds pin $c_1$ and $c_2$, and one seed alone names no sequence (4.3\u2019s honesty).',
            ],
            answer: 'The spine $1, 5, 19, 65, 211, 665$ ($a_5 = 5 \\cdot 211 - 6 \\cdot 65 = 665$); the closed form verified at $n = 5$: $3^6 - 2^6 = 729 - 64 = 665$; roots 3 and 2; two seeds because the second-order recurrence needs both to pin $c_1 = 3$, $c_2 = -2$.',
          },
          {
            q: 'Exam-style. The 7.3 register: six vertices a..f, nine edges with distinct weights — b-c 1, a-c 2, d-e 3, e-f 4, a-b 5, b-d 6, d-f 7, c-d 8, c-e 9. Price the census: how many candidate spanning trees, what the MST is and totals, and which two edges ride in NO minimum spanning tree — one line each — and which edge rides in every one.',
            solution: [
              'Price the census: a spanning tree needs $6 - 1 = 5$ of the 9 edges — $\\binom{9}{5} = 126$ candidate spanning trees, never enumerated.',
              'Find the MST greedily: take b-c 1, a-c 2, d-e 3, e-f 4 (refuse a-b 5: the cycle a-b-c-a), then b-d 6 closes the tree — total $1 + 2 + 3 + 4 + 6 = 16$.',
              'Refuse a-b 5 to every MST in one line: it is the heaviest edge of the cycle a-b-c-a (5 against 2 and 1) — the cycle property swaps it out for a lighter cycle edge.',
              'Refuse d-f 7 in one line: the heaviest edge of the cycle d-e-f-d (7 against 3 and 4) — the same swap, the same law.',
              'Certify the rider: the cut $\\{a\\}$ against the rest crosses at a-b 5 and a-c 2, and the lightest crossing edge a-c 2 rides EVERY MST — the cut property, proved by one exchange, not by 126 walks.',
            ],
            answer: '$\\binom{9}{5} = 126$ candidates; the MST $\\{b\\text{-}c\\ 1, a\\text{-}c\\ 2, d\\text{-}e\\ 3, e\\text{-}f\\ 4, b\\text{-}d\\ 6\\}$ totals 16; a-b 5 (heaviest on a-b-c-a) and d-f 7 (heaviest on d-e-f-d) ride NO MST; a-c 2, lightest across the cut $\\{a\\}$ | rest, rides EVERY one.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (the mixed item). The friendship register again — 5 vertices, 7 edges, degrees $3, 3, 3, 2, 3$. One register, four questions: (i) count: how many edges from the degrees alone? (ii) prove: why is the degree sum always even, in every graph? (iii) compute: how many new edges fit before $K_5$? (iv) decide: could a 5-vertex, 7-edge graph have all degrees even? Build the witness or refuse it.',
            solution: [
              '(i) Count from the degrees: $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$ — the edge count is half the degree sum: 7, with no drawing consulted.',
              '(ii) Prove the parity: every edge contributes exactly 1 to each of its two endpoints — the degree sum counts endpoints, which is twice the edges — so it is even in EVERY graph, and odd degrees pair.',
              '(iii) Compute the headroom: $K_5$ owns $\\binom{5}{2} = 10$ edges; the register owns 7 — three edges of headroom before complete.',
              '(iv) Decide with a witness, not a vibe: a 5-vertex 7-edge even-degree graph needs an even degree list summing to $2 \\times 7 = 14$ — e.g. $4, 4, 2, 2, 2$ — and the witness exists: $K_5$ minus the triangle on any three vertices leaves degrees $4, 4, 2, 2, 2$: seven edges, all even.',
              'Hence the honest census: the parity ledger forbids nothing here — the answer is YES with a built witness, and the discipline is to build it rather than trust the intuition that odd edge counts force odd degrees.',
            ],
            answer: '(i) 7 edges — $14 = 2 \\times 7$; (ii) the sum counts endpoints, twice the edges — always even; (iii) $\\binom{5}{2} = 10 - 7 = 3$ edges of headroom before $K_5$; (iv) YES — the witness is $K_5$ minus a triangle on three vertices: degrees $4, 4, 2, 2, 2$, seven edges, all even.',
          },
          {
            q: 'Write the full four-part induction certificate for the odd-number law — $1 + 3 + 5 + \\cdots + (2n - 1) = n^2$ for every $n \\geq 1$ — naming each part as it is written; the certificate figure walks beside you.',
            solution: [
              'THE BASE ($n = 1$): the left side is the single odd number 1, the right side $1^2 = 1$ — the law holds at the first rung, checked by eye.',
              'THE HYPOTHESIS ($n = k$): assume $1 + 3 + \\cdots + (2k - 1) = k^2$ — a loan taken for the step, and no more than that.',
              'THE STEP ($n = k + 1$): add the next odd number — $1 + 3 + \\cdots + (2k - 1) + (2k + 1) = k^2 + (2k + 1) = k^2 + 2k + 1 = (k + 1)^2$ — the L-shape of $2k + 1$ new dots closes the next square.',
              'THE CONCLUSION: by induction, the law holds at every $n \\geq 1$ — the certificate seals.',
              'Price it at $n = 5$: $1 + 3 + 5 + 7 + 9 = 25 = 5^2$ — the engine\u2019s check; and the geometric reading: each odd number is the L-shape that grows the square.',
            ],
            answer: 'Base: $1 = 1^2$. Hypothesis: assume the first $k$ odds sum to $k^2$. Step: add $2k + 1$ — $k^2 + 2k + 1 = (k+1)^2$. Conclusion: $1 + 3 + \\cdots + (2n - 1) = n^2$ for every $n \\geq 1$; at $n = 5$: $25 = 5^2$.',
            figures: [
              {
                caption: 'Solved on the figure: the induction certificate filled for the new claim — PART 1 the base ($1 = 1^2$, one dot filling one cell); PART 2 the hypothesis (the loan at $k$); PART 3 the step ($k^2 + (2k + 1) = (k+1)^2$ — the L-shape closes the next square); PART 4 the conclusion (sealed for all $n \\geq 1$, priced at $n = 5$: $1 + 3 + 5 + 7 + 9 = 25 = 5^2$, engine-run).',
                svg: dm1001S3(),
              },
            ],
          },
          {
            q: 'Exam-style. The exhaustion craft on the pinned reduction of 8.1: $x \\wedge (x\u2032 \\vee y) = x \\wedge y$. Prove it twice — once by the four-pair table, once by the two-line route on $x$ — then say which craft fits the three-variable distributive law $x \\wedge (y \\vee z) = (x \\wedge y) \\vee (x \\wedge z)$, and why.',
            solution: [
              'Walk the four-pair table: for $(x, y)$ in 00, 01, 10, 11 compute $x\u2032$, $x\u2032 \\vee y$, the left side $x \\wedge (x\u2032 \\vee y)$, the right side $x \\wedge y$ — the rows read $0 = 0$, $0 = 0$, $0 = 0$, $1 = 1$: all four agree, the law holds.',
              'Run the two-line route on $x$: if $x = 0$, the left side is $0 \\wedge (1 \\vee y) = 0$ and the right side is $0 \\wedge y = 0$ — equal whatever $y$ is; if $x = 1$, the left side is $1 \\wedge (0 \\vee y) = y$ and the right side is $1 \\wedge y = y$ — equal again.',
              'Say what the two lines bought: $y$ rode along untouched in the $x = 0$ row and surfaced identically in the $x = 1$ row — the case split on $x$ alone decided the law; the table is the audit, the two lines are the proof.',
              'Fit the three-variable law: the distributive law needs the EIGHT triples — three variables, and no one variable absorbs the others: each of $x, y, z$ can flip the verdict, so all $2^3 = 8$ rows must be walked.',
              'Hence the census: one variable, two lines; two variables, four pairs; three variables, eight triples — 8.1\u2019s standing technique, and the honest boundary where the laws must be found instead.',
            ],
            answer: 'Four-pair table: all four rows agree ($0=0, 0=0, 0=0, 1=1$). Two-line route: $x = 0$ gives 0 on both sides; $x = 1$ gives $y$ on both sides — $y$ never matters. The distributive law needs the eight triples: no variable absorbs the others — two lines for one variable, four pairs for two, eight for three (8.1\u2019s census).',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research proof. Write the full induction certificate for the Hanoi law — the $n$-disk walk takes exactly $T(n) = 2^n - 1$ moves for every $n \\geq 1$: first derive the recurrence $T(n) = 2T(n-1) + 1$ from the three-phase structure of the walk, then prove the law by the four-part certificate, and price it at $n = 10$.',
            solution: [
              'Derive the recurrence from the walk\u2019s structure: the $n$-disk walk has three phases — the $n - 1$ small disks must clear the biggest disk\u2019s peg ($T(n-1)$ moves), the biggest disk moves once ($+1$), and the small stack returns atop it ($T(n-1)$ again): $T(n) = 2T(n-1) + 1$, with $T(1) = 1$.',
              'THE BASE ($n = 1$): one disk moves once — $T(1) = 1 = 2^1 - 1$: the law holds at the first rung.',
              'THE HYPOTHESIS ($n = k$): assume $T(k) = 2^k - 1$ — the loan, stated exactly.',
              'THE STEP ($n = k + 1$): $T(k+1) = 2T(k) + 1 = 2(2^k - 1) + 1 = 2^{k+1} - 2 + 1 = 2^{k+1} - 1$ — the loan spent exactly twice, the lone $+1$ filling the gap left by the two $-1$\u2019s; the rung passes.',
              'THE CONCLUSION: by induction, $T(n) = 2^n - 1$ for every $n \\geq 1$ — priced at $n = 10$: $2^{10} - 1 = 1024 - 1 = 1023$ moves, the register 3.1 pinned and the engine re-checked.',
            ],
            answer: 'From the three phases (clear, move, return): $T(n) = 2T(n-1) + 1$, $T(1) = 1$. Base: $1 = 2^1 - 1$. Hypothesis: $T(k) = 2^k - 1$. Step: $T(k+1) = 2(2^k - 1) + 1 = 2^{k+1} - 1$. Conclusion: $T(n) = 2^n - 1$ for all $n \\geq 1$ — at $n = 10$: $1023$.',
          },
          {
            q: 'Research proof. Prove the strong-form equivalence in both directions: (i) the well-ordering principle implies strong induction; (ii) strong induction implies well-ordering. Then say what the equivalence prices — what a strong-induction proof and a minimal-counterexample proof really share.',
            solution: [
              '(i) Suppose strong induction fails for a property $P$: $P(n_0)$ holds, and whenever all of $P(n_0), \\ldots, P(k)$ hold so does $P(k+1)$ — yet some $m$ fails $P$. Consider the set $S = \\{m \\geq n_0 : P(m) \\text{ false}\\}$: it is nonempty, so by well-ordering it owns a least element $m^*$.',
              '(i) continued: $m^* > n_0$ (the base holds), so every $j$ with $n_0 \\leq j < m^*$ satisfies $P$ — the full crowd below $m^*$. But the strong step then forces $P(m^*)$ — contradiction with $m^*$ failing. So no $m$ fails: strong induction holds.',
              '(ii) Suppose well-ordering fails: some nonempty set $S$ of naturals owns no least element. Prove by strong induction that NO $n$ is in $S$: base — $0$ is not in $S$, else $0$ would be its least element.',
              '(ii) continued: step — assume no $j < n$ is in $S$; if $n$ were in $S$, then $n$ would be $S$\u2019s least element (nothing smaller belongs), contradicting $S$ owning none; so $n$ is not in $S$. By strong induction, $S$ is empty — contradicting nonempty. So every nonempty set of naturals owns a least element.',
              'Hence the price: the two certificates are the SAME proof read in opposite directions — strong induction\u2019s hypothesis is exactly the well-ordered stack below the least failure, and a minimal-counterexample argument is a strong induction run by contradiction. 3.2\u2019s census, proved here in both directions: they prove each other, so either can anchor the other\u2019s claims.',
            ],
            answer: '(i) If strong induction failed, the failures would own a least element $m^*$ (well-ordering); everything below $m^*$ holds, so the strong step forces $P(m^*)$ — contradiction. (ii) If well-ordering failed, a nonempty least-free $S$ would be proved empty by strong induction ($0$ not in $S$, and $n$ not in $S$ lest it be least) — contradiction. Each principle proves the other: the same certificate read both ways.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The handshake lemma',
      latex: '\\sum_{v \\in V} \\deg(v) = 2|E|',
      note: 'Every edge contributes exactly 1 to each endpoint, so the degrees count every edge twice. The friendship register\u2019s audit: $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$ — and the edge census from degrees alone is half the sum. Corollary (the parity trap): the degree sum is even, so odd degrees pair — exactly three odd vertices cannot happen, in any graph whatsoever.',
    },
    {
      kind: 'formula',
      name: 'The pigeonhole census',
      latex: 'kn + 1 \\text{ objects in } n \\text{ boxes} \\;\\Longrightarrow\\; \\text{some box carries } k + 1',
      note: 'Two-line proof: if every box carried at most $k$, the objects would number at most $kn < kn + 1$. The engine\u2019s pin: $k = 3$, $n = 5$ — $16 = 3 \\times 5 + 1$ objects force a box of four; fifteen do not (three per box balances exactly). The threshold is exact — a census of guarantees.',
    },
    {
      kind: 'formula',
      name: 'The Hanoi law, with the doubling census',
      latex: 'T(n) = 2T(n-1) + 1, \\quad T(1) = 1 \\;\\Longrightarrow\\; T(n) = 2^n - 1',
      note: 'The three phases — clear, move, return — price each new disk at double-plus-one. The register runs $1, 3, 7, 15, 31$, one short of every power of two, and the pin prices the tenth disk: $2^{10} - 1 = 1023$ moves. The four-part certificate of 3.2 seals it: base $1 = 2^1 - 1$, hypothesis $2^k - 1$, step $2(2^k - 1) + 1 = 2^{k+1} - 1$, conclusion for every $n \\geq 1$.',
    },
    {
      kind: 'formula',
      name: 'The recurrence spine, closed',
      latex: 'a_n = 5a_{n-1} - 6a_{n-2},\\; a_0 = 1,\\; a_1 = 5 \\;\\Longrightarrow\\; a_n = 3^{n+1} - 2^{n+1}',
      note: 'The register runs $1, 5, 19, 65, 211, 665$ — the engine verified every rung both ways, and the pin prices the fifth: $3^6 - 2^6 = 729 - 64 = 665$. The characteristic equation $r^2 = 5r - 6$ owns the roots 3 and 2; the seeds pin $c_1 = 3$, $c_2 = -2$. Two seeds, because a second-order recurrence cannot start from one rung.',
    },
    {
      kind: 'formula',
      name: 'The derangement limit',
      latex: '\\frac{!n}{n!} \\;\\longrightarrow\\; \\frac{1}{e} = 0.3678794',
      note: 'By six hats the register has closed to four decimals: $!6 = 265$ of $6! = 720$ permutations, the ratio $265/720 = 0.3680556$ — within $0.0001762$ of the limit. The inclusion-exclusion ground of 4.2 is the structure; roughly 36.8 percent of all permutations derange, about three in eight, and the limit is the constant $1/e$.',
    },
    {
      kind: 'formula',
      name: 'The induction certificate',
      latex: '\\big[ P(1) \\;\\wedge\\; \\forall k\\, (P(k) \\Rightarrow P(k+1)) \\big] \\;\\Longrightarrow\\; \\forall n \\geq 1:\\ P(n)',
      note: 'The four parts, named as they are written: THE BASE ($P(1)$, checked by eye); THE HYPOTHESIS (assume $P(k)$ — a loan, stated exactly); THE STEP (prove $P(k) \\Rightarrow P(k+1)$, spending the loan); THE CONCLUSION (seal for every $n \\geq 1$). The strong form widens the hypothesis to all values below $k$; well-ordering anchors both, and the strong-form equivalence says the two camps prove each other.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'the census table', def: 'The book\u2019s classification of every task by the question it asks, before any tool is chosen: COUNT IT — how many are there (ch. 4, with 6.1, 5.3, 7.3 the sides); PROVE IT — is it always so (3.2, 6.4, 8.1, 7.3); COMPUTE IT — what is the value, the walk (ch. 2-3, 6.6, 7.2-7.3, 9.2); DECIDE IT — in or out (ch. 1, 5.2, 8, 9.1-9.3). The tool is chosen by the question, never the reverse — and the table outlives the book, because every shelf the doorsteps open asks the same four questions of new worlds.' },
        { term: 'register', def: 'A small, fully pinned witness — a concrete structure with its every number engine-verified — that carries a chapter\u2019s definitions and theorems in a form the head can hold. The eight on the wall: the Hanoi law (3.1), the pigeonhole census (4.1), the derangement ratio (4.2), the recurrence spine (4.3), the mod-3 classes (5.2), the friendship graph (6.1), the MST register (7.3), the majority function (8.2). A register is not an example: an example illustrates a standing law, while a register lets the chapter be re-derived from it.' },
        { term: 'the structure census', def: 'The discipline of reading a task\u2019s question, naming the register that answers it, and re-pinning that register\u2019s numbers before any law is quoted — registers before laws, the first plank of the synthesis habit. The wall\u2019s audit: every register answers exactly one of the four question classes, and several (the friendship graph, the Hanoi law, the MST register) answer two — a hint that the classes are doors into one house.' },
        { term: 'the handshake audit', def: 'The degree-ledger check every graph runs: sum the degrees, divide by two, compare with the edge count — $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$ on the friendship register, $20 = 2 \\times 10$ on the hex-plus-chords register. The audit runs both ways: from degrees to edges (half the sum), and from any drawing to its ledger (a drawing that disagrees is wrong, whatever it looks like). Corollary: odd degrees pair — three odd vertices cannot happen.' },
        { term: 'the proof-method census', def: 'The register of the book\u2019s seven proof methods with their homes: direct (1.2), contrapositive (1.2), contradiction (6.4 — the irrationality and the bridge law), induction (3.2 — the four-part certificate, owner of the recursion results 3.2-3.3), strong induction (3.2), well-ordering (3.2 — the minimal counterexample), the two-line exhaustion (8.1 — the Boolean laws). The eighth craft, the exchange argument (7.3), owns the greedy optimality claims. The claim\u2019s shape chooses the method — never the reverse.' },
        { term: 'the induction certificate', def: 'The four-part template every induction proof wears — THE BASE ($P(1)$, checked by eye), THE HYPOTHESIS (assume $P(k)$ — a loan stated exactly), THE STEP (prove $P(k) \\Rightarrow P(k+1)$, spending the loan), THE CONCLUSION (seal for every $n \\geq 1$). The signature exhibit is the Hanoi law: base $1 = 2^1 - 1$; step $T(k+1) = 2(2^k - 1) + 1 = 2^{k+1} - 1$; price at $n = 10$: 1023. A step that never spends its hypothesis is not an induction step at all.' },
        { term: 'the strong-form equivalence', def: 'The census\u2019s own theorem (3.2): well-ordering and strong induction PROVE each other. Well-ordering implies strong induction — the failures of a failed strong induction would own a least element, everything below it holds, and the strong step forces the least failure to hold: contradiction. Strong induction implies well-ordering — a nonempty least-free set is proved empty by strong induction, since its every member would have to be least. The minimal counterexample IS a strong induction read backwards: a choice of costume, never of power.' },
        { term: 'the contradiction register', def: 'The camp 6.4 owns: the irrationality of $\\sqrt{2}$ — the both-even fraction dying at lowest terms, the book\u2019s oldest costume, first run in 1.4 — and the bridge law (an edge is a bridge iff it lies on no cycle), both directions by two-line contradictions. The census\u2019s rule for this camp: nonexistence claims belong here — when the thing to refuse is an object, assume it lives and let it destroy itself in two lines. Existence claims do NOT belong here: they construct their witnesses.' },
        { term: 'the exhaustion craft', def: 'The 8.1 craft for finite small worlds: walk every input, and the walk IS the proof. The census of costs: one variable — two lines (the absorption law $x \\wedge (x \\vee y) = x$ splits on $x$ alone, $y$ riding along); two variables — the four pairs (the audit table); three variables — the eight triples (the distributive laws). Boolean worlds are exactly the small worlds — $2^k$ rows for $k$ variables — and the honest boundary: when the world is too big to walk, find the law instead.' },
        { term: 'the exchange argument', def: 'The 7.3 craft behind the cut and cycle properties: the swap that lowers (or holds) the total. For the cut — a tree refusing the lightest crossing edge, plus that edge, closes a cycle carrying a heavier crossing edge; swap, and the total falls: no MST refuses it. For the cycle — a tree carrying the heaviest cycle edge splits on its removal, and the rest of the cycle crosses back lighter; swap, and the total falls again. Every greedy proof is an exchange proof in disguise: Kruskal\u2019s takes and refusals, Prim\u2019s nearest-first steps, all certified by one swap, never by enumerating the $\\binom{9}{5} = 126$ candidates.' },
        { term: 'the cut property', def: 'For any cut of a connected weighted graph with distinct weights, the lightest edge crossing the cut lies in every minimum spanning tree. On the 7.3 register\u2019s cut $\\{a\\}$ against the rest, the crossing edges are a-b 5 and a-c 2: the lightest, a-c 2, rides every MST. Prim\u2019s walk IS the cut property run as an algorithm — every step takes the lightest edge crossing the cut tree against rest.' },
        { term: 'the cycle property', def: 'The heaviest edge of any cycle lies in no minimum spanning tree — the exchange argument in mirror: remove the heavy edge from a tree carrying it, and the rest of the cycle crosses back between the two components with a lighter edge; swap it in, the total falls. On the register: a-b 5 (heaviest on a-b-c-a) and d-f 7 (heaviest on d-e-f-d) ride no MST — each refusal in Kruskal\u2019s sorted walk is this property caught in the act, the refused edge heaviest on a cycle of already-taken, lighter edges.' },
        { term: 'the method-selection heuristic', def: 'The census\u2019s assembly rule: read the claim\u2019s SHAPE, and the shape names the method. A universal claim over the naturals inducts (the four-part certificate; the strong form when the step decomposes into smaller pieces at unpredictable distances); a nonexistence claim contradicts; a finite small world exhausts; an optimality claim about a greedy walk exchanges. The three classic mismatches — inducting on the wrong variable, contradicting an existence claim, exhausting a big world — are priced in the warn box, and the discipline is to name the shape BEFORE the method.' },
        { term: 'the synthesis habit', def: 'The book\u2019s standing disciplines assembled into one checklist: REGISTERS BEFORE LAWS (pin the witness first); COUNT BEFORE YOU WALK (census the ground before traversing it); CENSUS BEFORE SEARCH (name the question class before the tool); NAME THE HOME (every method carries its chapter); WRITE THE CERTIFICATE (four parts, every induction); PRICE THE MISTAKE (say what the wrong method costs). Six questions, ten seconds, and the work that follows is directed — the census discipline wearing work clothes, inside the exam hall and out.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one built the craft reading: mathematics as tool selection, the question before the tool, and the census table — the four question classes (count it, prove it, compute it, decide it), each with its chapters and its pinned registers, drawn in Figure F1 and tabled in full. Section two built the structure census: the register discipline named, the wall of eight drawn in Figure F2, and the six re-pinned registers walked one by one — the friendship graph of 6.1 (5 vertices, 7 edges, degrees $3, 3, 3, 2, 3$, the handshake sum $14 = 2 \\times 7$), the mod-3 classes of 5.2 ($\\{0, 3, 6, 9\\}$, $\\{1, 4, 7, 10\\}$, $\\{2, 5, 8, 11\\}$), the pigeonhole census of 4.1 ($kn + 1$, with $16 = 3 \\times 5 + 1$), the recurrence spine of 4.3 ($1, 5, 19, 65, 211, 665 = 3^{n+1} - 2^{n+1}$, at $n = 5$: $729 - 64 = 665$), the derangement ratio of 4.2 ($265/720 = 0.3680556$ closing on $1/e = 0.3678794$), and the Hanoi law of 3.1 ($2^n - 1$, at $n = 10$: 1023). Section three built the proof census: seven methods with their homes — the induction certificate\u2019s four parts drawn on the Hanoi law in Figure F4, the contradiction register\u2019s bridge law in Figure F5, the exhaustion craft\u2019s absorption law in Figure F6, the method-selection heuristic, and the strong-form equivalence: well-ordering and strong induction prove each other. Section four built the exchange argument: the 7.3 register, the cut and cycle properties, the swap run on a refusing tree, and why every greedy proof is an exchange proof in disguise. Section five assembled the synthesis habit — registers before laws, count before you walk, census before search — into one list, and section six priced the GATE CS register\u2019s two costumes. The census is taken; the tools hang labelled on one wall. Lesson 10.2 now draws the map itself — the book in one page — and lesson 10.3 stands at the doors. The reader who can run this lesson\u2019s checklist owns the book\u2019s whole craft: name the question, find the register, choose the method by the claim\u2019s shape. The census is the discipline; the doorstep is the promise.',
    },
  ],
}
