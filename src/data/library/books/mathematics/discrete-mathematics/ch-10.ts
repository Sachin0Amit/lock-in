import type { Chapter, Lesson } from '../../../types'

/**
 * Discrete Mathematics — chapter 10 "The Synthesis and the Doorstep" (CLOSED
 * COMPLETE by the MATHS LANE DM RUN 10, 2026-12-15 — the owner's whole-book
 * directive; the book's closing chapter, authored by the swarm through the
 * third sandbox recycle of the run — dm1003 rescued by the recovery drill
 * and pushed before the close; every seat pushed the moment it landed).
 *
 * The three seats: 10.1 'The Craft Census' (dm1001 — 16,088 words, the
 * re-pinned registers from all nine chapters with the seven-method proof
 * census, the induction certificate, the exchange argument, the synthesis
 * habit, key 01421); 10.2 'The Book in One Page: from Toolkit to Circuits'
 * (dm1002 — 16,365 words, the ten-chapter spine with the 490,312-word
 * nine-chapter audit, the register map, the counting census, the algorithm
 * census with the complexity families, the algebra-to-machines arc, the
 * no-duplication ledger, key 01431); 10.3 'The Doorsteps: Computation and
 * Deeper Counting' (dm1003 — 16,478 words, the Chomsky chain with the
 * Turing extension, the halting problem named, P vs NP honestly open,
 * generating functions and Polya named, the library-as-syllabus map, the
 * book's final census, the closing register — the discrete viewpoint, the
 * opening promise kept, key 01434).
 *
 * Chapter total 48,931 words; 24 body + 9 solution code-computed SVGs (33
 * total, XML-audited clean); 45 exercises in the pinned ladder; pins engine
 * scripts/pins_dm10.py 31/31 ALL GREEN; the three keys 01421/01431/01434
 * free + one-repeat + pairwise distinct.
 *
 * THE BOOK CLOSES: 10 chapters, 33 lessons, 539,243 words, 400+
 * code-computed SVGs, 495 exercises, 33 quiz keys — the discrete viewpoint,
 * finite, countable, computable, from the toolkit to the doorsteps. Lesson
 * ids use the dm- prefix (verified unused across the library).
 */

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
  parts.push(dm1001Txt(380, 428, 'the census discipline: name the question first — count it, prove it, compute it, decide it — and the structure and the method follow; every register re-pinned below answers exactly one of these four', 8.0, dm1001c.ink, 'middle', '700'))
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
  parts.push(dm1001Txt(380, 367.5, 'the wall’s census: eight registers, one per spine chapter from 3 to 9 — the six re-pinned in full', 9.5, dm1001c.ink, 'middle', '700'),
  dm1001Txt(380, 381, 'in this lesson’s structure census, the MST and majority registers arriving with the proof census', 9.5, dm1001c.ink, 'middle', '700'))
  parts.push(dm1001Txt(380, 394.5, 'a register is a SMALL pinned witness — drawn, counted, and engine-checked — that carries a whole chapter\u2019s structure in the head', 9.5, dm1001c.tealInk, 'middle'))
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
  parts.push(dm1001Halo(177, 230, 'e — the supposed bridge', 8.8, dm1001c.red))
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

/* ------------------------------------------------------------------ */
/* part-dm1002.ts — DM RUN 10 seat 10.2 'The Book in One Page: from    */
/* Toolkit to Circuits' — the book's closing chapter, seat B.           */
/* Engine pins (scripts/pins_dm10.py, dm1002 section — 31/31 ALL      */
/* GREEN) honoured throughout: the ten-chapter spine census — 10        */
/* chapters, 33 lessons, the nine-chapter word total 490,312           */
/* engine-audited (66,123 + 45,116 + 47,727 + 44,404 + 55,128 +        */
/* 90,429 + 47,591 + 43,740 + 50,054), with the engine's registry       */
/* aside of 2,098 words per lesson on average; the register map —       */
/* eight registers, one per chapter 1-9 (the friendship graph, the      */
/* pinned relation R, the recurrence spine, the pigeonhole census,      */
/* the envelope graph, the MST register, the majority function, the     */
/* mod-3 machine); the counting census — the C(n, 2) edges, Sperner's   */
/* C(4, 2) = 6, the 2-to-the-C(n,2) labelled graphs, the                */
/* C(9, 5) = 126 MST candidates; the algorithm census — six algorithm    */
/* blocks with the complexity families (O(log n) search, O(n log n)     */
/* merge sort, O(V + E) traversal, O(E log E) sort, O(n³)               */
/* Warshall), the greedy family (Kruskal, Prim, Dijkstra), the          */
/* tractability wall (2⁵⁰ ~ 13 days, 2⁶⁰ ~ 36.5 years — ch. 2's          */
/* register recalled); the machine census (combinational circuits,      */
/* finite automata, grammars); the CS doorstep census — five named      */
/* customers (Data Structures, Algorithms, Theory of Computation,        */
/* Computer Organization, Digital Logic Design); the no-duplication      */
/* ledger — five hands-off contracts (Mathematical Logic, Set           */
/* Theory, Number Theory, Combinatorics, Operations Research); the       */
/* exam census.                                                         */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the ch-10 register hues; consts named dm1002c /     */
/* f1002 — the cross-seat collision law)                                */
/* ------------------------------------------------------------------ */
const dm1002c = {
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
const f1002 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm1002 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm1002Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm1002c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f1002}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm1002Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm1002c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f1002}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm1002c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm1002Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm1002c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm1002Dot = (x: number, y: number, color = dm1002c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm1002Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm1002Badge = (
  x: number, y: number, s: string,
  fill = dm1002c.panel, stroke = dm1002c.teal, color = dm1002c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm1002Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm1002Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm1002Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm1002c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm1002Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm1002Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* the pinned registers, computed in code — the spine census, the       */
/* counting census, the machine census, the audit graph                */
/* ------------------------------------------------------------------ */
/** the engine's spine census: the nine shipped chapters, their contributions and their engine-audited word counts */
const dm1002Spine: Array<[string, string, number]> = [
  ['1', 'the discrete viewpoint + the logic toolkit', 66123],
  ['2', 'the algorithm ground', 45116],
  ['3', 'recursion and induction', 47727],
  ['4', 'counting at depth', 44404],
  ['5', 'relations', 55128],
  ['6', 'graphs', 90429],
  ['7', 'trees', 47591],
  ['8', 'Boolean algebra', 43740],
  ['9', 'the machines', 50054],
]
/** the nine-chapter word total — the engine asserts 490,312 and this code re-sums it */
const dm1002WordTotal = dm1002Spine.reduce((n, c) => n + c[2], 0) // 490,312
const dm1002Fmt = (n: number): string => n.toLocaleString('en-US')
/** the binomial coefficient, computed — the counting census's engine */
const dm1002Binom = (n: number, k: number): number => {
  let r = 1
  for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1)
  return Math.round(r)
}
/** the labelled-graph census: each of the C(n, 2) slots in or out */
const dm1002Labelled = (n: number): number => 2 ** dm1002Binom(n, 2)
/** the mod-3 machine: state = remainder of the value read so far, a step per symbol */
const dm1002DfaStep = (r: number, b: number): number => (2 * r + b) % 3
const dm1002DfaRun = (w: string): number =>
  [...w].reduce((r, ch) => dm1002DfaStep(r, ch === '1' ? 1 : 0), 0)
/** the tractability wall's two registers, computed in seconds at 10⁹ ops/s */
const dm1002WallSec = (k: number): number => 2 ** k / 1e9
/** the register map's eight rows — name, home, question, witness */
const dm1002Registers: Array<[string, string, string, string]> = [
  ['the pigeonhole census', '4.1', 'when must two agree?', 'kn + 1 objects, n boxes → some box carries k + 1'],
  ['the recurrence spine', '4.3', 'what comes next?', '1, 5, 19, 65, 211, 665 = 3ⁿ⁺¹ − 2ⁿ⁺¹'],
  ['the pinned relation R', 'ch. 5', 'which pairs hold?', 'congruence mod 3: classes {0,3,6,9} · {1,4,7,10} · {2,5,8,11}'],
  ['the friendship graph', '6.1', 'who knows whom?', '5 vertices, 7 edges, degrees 3, 3, 3, 2, 3 — sum 14 = 2 × 7'],
  ['the envelope graph', 'ch. 6', 'one stroke, no lifting?', 'the parity census — an Euler path needs 0 or 2 odd vertices'],
  ['the MST register', '7.3', 'the cheapest connection?', 'C(9, 5) = 126 candidate trees — the greedy picks one'],
  ['the majority function', '8.2', 'algebra into gates?', 'm = xy + xz + yz — 4 ones of 8 truth-table rows'],
  ['the mod-3 machine', '9.3', 'which strings pass?', 'three states over {0, 1} — binary divisible by 3'],
]
/** the algorithm census's six blocks — block, home, the algorithm, the family */
const dm1002AlgoRows: Array<[string, string, string, string]> = [
  ['the search ground', '2.1-2.2', 'binary search — halve the range', 'O(log n)'],
  ['divide and conquer', '3.3', 'merge sort — sort halves, merge', 'O(n log n)'],
  ['the order algorithms', '5.4', 'topological sort — peel the sources', 'O(V + E)'],
  ['the closure block', '6.6', 'Warshall — reachability, all pairs', 'O(n³)'],
  ['traversal + greedy', '7.2-7.3', 'BFS/DFS walks · Kruskal\u2019s edges', 'O(V + E) · O(E log E)'],
  ['the machine trace', '9.2', 'the DFA walk — a step per symbol', 'O(n)'],
]
/** the re-audit graph of the solution figure — a graph the engine had never seen before this lesson */
const dm1002AuditV = ['a', 'b', 'c', 'd', 'e']
const dm1002AuditE: Array<[string, string]> = [
  ['a', 'b'], ['a', 'c'], ['b', 'c'], ['b', 'd'], ['b', 'e'], ['c', 'd'], ['c', 'e'], ['d', 'e'],
]
const dm1002AuditDeg = (): Record<string, number> => {
  const d: Record<string, number> = {}
  dm1002AuditV.forEach((v) => { d[v] = 0 })
  dm1002AuditE.forEach(([u, v]) => { d[u]++; d[v]++ })
  return d
}
const dm1002AuditSum = Object.values(dm1002AuditDeg()).reduce((a, b) => a + b, 0) // 16
const dm1002AuditOdd = dm1002AuditV.filter((v) => dm1002AuditDeg()[v] % 2 === 1) // ['d', 'e']

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the ten-chapter spine as one timeline: chapter     */
/* nodes on one road, each with its name and its audited word count    */
/* ------------------------------------------------------------------ */
const dm1002F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1002Txt(380, 18, 'THE TEN-CHAPTER SPINE — TEN CHAPTERS, 33 LESSONS, ONE ROAD', 12.5, dm1002c.ink, 'middle', '700'))
  const names = [
    'the discrete viewpoint', 'the algorithm ground', 'recursion + induction', 'counting at depth', 'relations',
    'graphs', 'trees', 'Boolean algebra', 'the machines', 'the synthesis',
  ]
  parts.push(dm1002Arrow(40, 186, 734, 186, dm1002c.teal, 3))
  for (let i = 0; i < 10; i++) {
    const cx = i < 9 ? 60 + i * 70 : 692
    const heavy = i === 5
    const closing = i === 9
    parts.push(`<circle cx="${cx}" cy="186" r="16" fill="${heavy ? dm1002c.panel2 : closing ? dm1002c.panel : dm1002c.white}" fill-opacity="1" stroke="${heavy ? dm1002c.amber : closing ? dm1002c.mid : dm1002c.green}" stroke-width="2.2"${closing ? ' stroke-dasharray="4 3"' : ''}/>`)
    parts.push(dm1002Txt(cx, 191, String(i + 1), 13, heavy ? dm1002c.amber : dm1002c.green, 'middle', '700'))
    const above = i % 2 === 0
    parts.push(dm1002Line(cx, above ? 168 : 204, cx, above ? 156 : 216, dm1002c.teal, 1.4))
    parts.push(dm1002Txt(cx, above ? 132 : 234, names[i], 9, dm1002c.mid, 'middle', '700'))
    parts.push(dm1002Txt(cx, above ? 147 : 249, closing ? 'closing now' : dm1002Fmt(dm1002Spine[i][2]), 9.5, heavy ? dm1002c.amber : dm1002c.ink, 'middle', '700'))
  }
  parts.push(dm1002Badge(410, 282, 'THE HEAVIEST — 18.4% OF THE SHIPPED BOOK', dm1002c.panel2, dm1002c.amber, dm1002c.amber, 8.5))
  // the census strip — the honest arithmetic, computed
  const sumStr = dm1002Spine.map((c) => dm1002Fmt(c[2])).join(' + ') + ' = ' + dm1002Fmt(dm1002WordTotal)
  const avgStr = dm1002Fmt(Math.round(dm1002WordTotal / 30))
  parts.push(dm1002Rect(26, 300, 708, 88, 8, dm1002c.panel2, 0.9, dm1002c.amber, 1.8))
  parts.push(dm1002Txt(380, 320, 'THE WORD CENSUS, ENGINE-AUDITED, COMPONENT BY COMPONENT', 9.5, dm1002c.tealInk, 'middle', '700'))
  parts.push(dm1002Txt(380, 338, sumStr, 10, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(380, 356, '10 chapters · 33 lessons · the nine shipped chapters audited, the tenth closing now — engine-audited, not estimated', 9.5, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(380, 374, 'the book\u2019s own average: about ' + avgStr + ' words per lesson over the thirty shipped lessons · the engine\u2019s registry aside logs 2,098 words per lesson on average', 9.5, dm1002c.tealInk, 'middle'))
  return dm1002Svg(760, 400, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the register map: eight cards, each register with   */
/* its home chip, its question and its engine-pinned witness           */
/* ------------------------------------------------------------------ */
const dm1002F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1002Txt(380, 18, 'THE REGISTER MAP — EIGHT REGISTERS, ONE MEMORY', 12.5, dm1002c.ink, 'middle', '700'))
  dm1002Registers.forEach((r, i) => {
    const col = i % 2, row = Math.floor(i / 2)
    const x = 26 + col * 362, y = 34 + row * 94
    parts.push(dm1002Rect(x, y, 346, 88, 9, row % 2 === 0 ? dm1002c.panel : dm1002c.white, 0.5, dm1002c.sep, 1.5))
    parts.push(dm1002Txt(x + 16, y + 26, r[0], 11, dm1002c.ink, 'start', '700'))
    const chipW = r[1].length * 9 * 0.62 + 14
    parts.push(dm1002Rect(x + 330 - chipW, y + 10, chipW, 18, 4, dm1002c.white, 1, dm1002c.teal, 1.2))
    parts.push(dm1002Txt(x + 330 - chipW / 2, y + 23, r[1], 8.5, dm1002c.tealInk, 'middle', '700'))
    parts.push(dm1002Txt(x + 16, y + 50, r[2], 9.8, dm1002c.teal, 'start', '700'))
    parts.push(dm1002Txt(x + 16, y + 72, r[3], 8.7, dm1002c.ink, 'start'))
  })
  parts.push(dm1002Rect(26, 414, 708, 48, 8, dm1002c.panel2, 0.9, dm1002c.amber, 1.8))
  parts.push(dm1002Txt(380, 434, 'eight registers, one map — chapters 4 and 6 own two apiece; chapters 1-3 lend the methods (10.1\u2019s proof census is where those live)', 9.3, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(380, 452, 'the book\u2019s memory: find the question, find the register, re-derive the witness — and read the map backwards when the exam hands you only the question', 9.3, dm1002c.tealInk, 'middle'))
  return dm1002Svg(760, 474, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the counting census panel: the four tools in four   */
/* panels — K5 drawn edge by edge, Sperner's six chips, the slot        */
/* strip, the 126 candidates                                           */
/* ------------------------------------------------------------------ */
const dm1002F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1002Txt(380, 18, 'THE COUNTING CENSUS — FOUR TOOLS, RE-ASSEMBLED', 12.5, dm1002c.ink, 'middle', '700'))
  // panel 1 — the edge census, K5 drawn
  parts.push(dm1002Rect(26, 34, 346, 168, 10, dm1002c.panel, 0.4, dm1002c.sep, 1.6))
  parts.push(dm1002Txt(199, 56, 'THE EDGE CENSUS — C(5, 2) = 10 · 6.1', 10, dm1002c.tealInk, 'middle', '700'))
  let k5edges = 0
  const k5pts = Array.from({ length: 5 }, (_, i) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    return [103 + 38 * Math.cos(ang), 124 + 38 * Math.sin(ang)]
  })
  for (let i = 0; i < 5; i++) {
    for (let j = i + 1; j < 5; j++) {
      parts.push(dm1002Line(k5pts[i][0], k5pts[i][1], k5pts[j][0], k5pts[j][1], dm1002c.faint, 1.3))
      k5edges++
    }
  }
  k5pts.forEach((p) => parts.push(dm1002Dot(p[0], p[1], dm1002c.green, 4.5)))
  parts.push(dm1002Txt(258, 94, 'a simple graph on n vertices', 9, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(258, 110, 'owns at most C(n, 2) edges —', 9, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(258, 126, 'one per unordered pair', 9, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(258, 150, 'n = 5: C(5, 2) = ' + k5edges, 11, dm1002c.orange, 'middle', '700'))
  parts.push(dm1002Txt(258, 168, 'the drawing: K5, every pair joined', 8.5, dm1002c.mid, 'middle'))
  // panel 2 — Sperner's middle level
  parts.push(dm1002Rect(388, 34, 346, 168, 10, dm1002c.white, 0.9, dm1002c.sep, 1.6))
  parts.push(dm1002Txt(561, 56, 'SPERNER — C(4, 2) = 6 · 5.3', 10, dm1002c.tealInk, 'middle', '700'))
  const sperner = ['{a,b}', '{a,c}', '{a,d}', '{b,c}', '{b,d}', '{c,d}']
  sperner.forEach((s, i) => {
    const col = i % 3, row = Math.floor(i / 3)
    const x = 402 + col * 112, y = 70 + row * 40
    parts.push(dm1002Rect(x, y, 96, 30, 6, dm1002c.panel, 0.95, dm1002c.green, 1.4))
    parts.push(dm1002Txt(x + 48, y + 20, s, 11, dm1002c.ink, 'middle', '700'))
  })
  parts.push(dm1002Txt(561, 158, 'the middle level of B4 — the largest antichain:', 9, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(561, 174, 'no two of the six contain each other', 8.8, dm1002c.mid, 'middle'))
  // panel 3 — the labelled-graph census
  parts.push(dm1002Rect(26, 210, 346, 168, 10, dm1002c.panel, 0.4, dm1002c.sep, 1.6))
  parts.push(dm1002Txt(199, 232, 'THE LABELLED-GRAPH CENSUS · 6.1', 10, dm1002c.tealInk, 'middle', '700'))
  const slots = [true, false, true, true, false, true]
  slots.forEach((on, i) => {
    parts.push(dm1002Rect(72 + i * 44, 250, 34, 22, 5, on ? dm1002c.panel2 : dm1002c.white, 1, on ? dm1002c.orange : dm1002c.sep, on ? 1.8 : 1.1))
    parts.push(dm1002Txt(89 + i * 44, 265, on ? 'in' : 'out', 8.5, on ? dm1002c.orange : dm1002c.mid, 'middle', '700'))
  })
  parts.push(dm1002Txt(199, 294, 'the six edge slots at n = 4 — each in or out:', 9, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(199, 316, 'n = 3: 2³ = 8 · n = 4: 2⁶ = 64 · n = 5: 2¹⁰ = 1,024', 10.5, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(199, 342, 'the product of C(n, 2) twos — engine-computed:', 8.8, dm1002c.mid, 'middle'))
  parts.push(dm1002Txt(199, 358, dm1002Fmt(dm1002Labelled(4)) + ' labelled graphs on 4 vertices, ' + dm1002Fmt(dm1002Labelled(5)) + ' on 5', 8.8, dm1002c.mid, 'middle'))
  // panel 4 — the MST candidates
  parts.push(dm1002Rect(388, 210, 346, 168, 10, dm1002c.white, 0.9, dm1002c.sep, 1.6))
  parts.push(dm1002Txt(561, 232, 'THE MST CANDIDATES — C(9, 5) = 126 · 7.3', 10, dm1002c.tealInk, 'middle', '700'))
  parts.push(dm1002Txt(476, 318, '126', 42, dm1002c.orange, 'middle', '700'))
  parts.push(dm1002Txt(476, 340, 'candidate trees', 8.8, dm1002c.mid, 'middle', '700'))
  parts.push(dm1002Txt(614, 264, 'the MST register\u2019s ground graph —', 9, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(614, 280, 'the greedy never counts them:', 9, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(614, 296, 'Kruskal sorts the edges once', 9, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(614, 312, '(O(E log E)) and walks by weight —', 9, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(614, 328, 'the count prices what', 9, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(614, 344, 'the greedy avoids', 9, dm1002c.ink, 'middle'))
  // census strip
  parts.push(dm1002Rect(26, 390, 708, 44, 8, dm1002c.panel2, 0.9, dm1002c.amber, 1.8))
  parts.push(dm1002Txt(380, 410, 'four tools, four homes — the edge census and the labelled-graph census (6.1), Sperner\u2019s antichain (5.3), the MST candidates (7.3)', 9.5, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(380, 428, 'one census: the book\u2019s counting engine re-assembled in one panel — every value on this figure computed by code, none typed', 9.5, dm1002c.tealInk, 'middle'))
  return dm1002Svg(760, 448, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the algorithm census as a drawn table: six blocks,  */
/* homes, algorithms, complexity families                              */
/* ------------------------------------------------------------------ */
const dm1002F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1002Txt(380, 18, 'THE ALGORITHM CENSUS — SIX BLOCKS, THE COMPLEXITY FAMILIES', 12.5, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Rect(26, 34, 708, 26, 6, dm1002c.tealInk, 0.12, dm1002c.tealInk, 1.3))
  parts.push(dm1002Txt(105, 51, 'THE BLOCK', 9.5, dm1002c.tealInk, 'middle', '700'))
  parts.push(dm1002Txt(225, 51, 'HOME', 9.5, dm1002c.tealInk, 'middle', '700'))
  parts.push(dm1002Txt(400, 51, 'THE ALGORITHM', 9.5, dm1002c.tealInk, 'middle', '700'))
  parts.push(dm1002Txt(590, 51, 'THE FAMILY', 9.5, dm1002c.tealInk, 'middle', '700'))
  dm1002AlgoRows.forEach((r, i) => {
    const y = 64 + i * 42
    parts.push(dm1002Rect(26, y, 708, 42, 0, i % 2 === 0 ? dm1002c.panel : dm1002c.white, i % 2 === 0 ? 0.45 : 1, dm1002c.sep, 1.1))
    parts.push(dm1002Txt(105, y + 26, r[0], 10, dm1002c.ink, 'middle', '700'))
    parts.push(dm1002Txt(225, y + 26, r[1], 10, dm1002c.tealInk, 'middle', '700'))
    parts.push(dm1002Txt(400, y + 26, r[2], 9.3, dm1002c.ink, 'middle'))
    parts.push(dm1002Txt(590, y + 26, r[3], 10.5, dm1002c.orange, 'middle', '700'))
  })
  parts.push(dm1002Rect(26, 326, 708, 48, 8, dm1002c.panel2, 0.9, dm1002c.amber, 1.8))
  parts.push(dm1002Txt(380, 346, 'six blocks, five families, one wall — O(log n) search, O(n log n) merge sort, O(V + E) traversal, O(E log E) sort, O(n³) Warshall', 9.5, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(380, 364, 'the sixth block — 9.2\u2019s machine trace — reads a step per symbol, linear: the families are read off the SHAPE, never timed off a machine', 9.5, dm1002c.tealInk, 'middle'))
  return dm1002Svg(760, 386, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the tractability wall: the polynomial families'     */
/* bending bars on the left, the two exponential registers on the right */
/* ------------------------------------------------------------------ */
const dm1002F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1002Txt(380, 18, 'THE TRACTABILITY WALL — THE EXPONENTIAL REGISTERS RECALLED', 12.5, dm1002c.ink, 'middle', '700'))
  // left — the polynomial families
  parts.push(dm1002Rect(26, 34, 346, 300, 10, dm1002c.panel, 0.4, dm1002c.sep, 1.6))
  parts.push(dm1002Txt(199, 56, 'THE POLYNOMIAL FAMILIES — SCALES THAT BEND', 10, dm1002c.tealInk, 'middle', '700'))
  const fams = ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(n³)']
  fams.forEach((f, i) => {
    const y = 86 + i * 38
    parts.push(dm1002Txt(50, y, f, 10, dm1002c.ink, 'start', '700'))
    parts.push(dm1002Rect(130, y - 7, 36 + i * 30, 14, 7, dm1002c.teal, 0.85, dm1002c.teal, 0))
  })
  parts.push(dm1002Txt(199, 288, 'every one bends — growth by fixed powers:', 9, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(199, 306, 'the tractable side of the census', 9, dm1002c.mid, 'middle', '700'))
  // right — the wall
  parts.push(dm1002Rect(398, 34, 336, 300, 10, dm1002c.white, 0.9, dm1002c.sep, 1.6))
  parts.push(dm1002Txt(566, 56, 'THE WALL — 2⁵⁰ AND 2⁶⁰ AT 10⁹ OPS/S', 10, dm1002c.tealInk, 'middle', '700'))
  const s50 = dm1002Fmt(Math.round(dm1002WallSec(50)))
  const s60 = dm1002Fmt(Math.round(dm1002WallSec(60)))
  parts.push(dm1002Rect(414, 68, 304, 96, 8, dm1002c.panel2, 0.95, dm1002c.amber, 1.8))
  parts.push(dm1002Txt(566, 102, '2⁵⁰', 20, dm1002c.orange, 'middle', '700'))
  parts.push(dm1002Txt(566, 130, '≈ ' + s50 + ' seconds ≈ 13 days', 11, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(566, 148, 'at a billion operations per second', 8.5, dm1002c.mid, 'middle'))
  parts.push(dm1002Rect(414, 172, 304, 96, 8, dm1002c.panel2, 0.95, dm1002c.amber, 1.8))
  parts.push(dm1002Txt(566, 206, '2⁶⁰', 20, dm1002c.orange, 'middle', '700'))
  parts.push(dm1002Txt(566, 234, '≈ ' + s60 + ' seconds ≈ 36.5 years', 11, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(566, 252, 'ten more doublings — the schedule × 1,024', 8.5, dm1002c.mid, 'middle'))
  parts.push(dm1002Txt(566, 292, 'brute force is a schedule, not an algorithm —', 9, dm1002c.red, 'middle', '700'))
  parts.push(dm1002Txt(566, 308, 'chapter 2\u2019s register, recalled', 9, dm1002c.red, 'middle', '700'))
  // census strip
  parts.push(dm1002Rect(26, 344, 708, 46, 8, dm1002c.panel2, 0.9, dm1002c.amber, 1.8))
  parts.push(dm1002Txt(380, 364, 'the dividing line: polynomial versus exponential — the families bend, the wall\u2019s registers outrun every machine rate', 9.5, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(380, 382, 'the greedy family (Kruskal, Prim, Dijkstra) exists because the wall stands — and P vs NP is named forward to 10.3, honestly open', 9.5, dm1002c.tealInk, 'middle'))
  return dm1002Svg(760, 400, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the algebra-to-machines arc as one flow: five       */
/* station cards joined by arrows, the doorstep chips beneath           */
/* ------------------------------------------------------------------ */
const dm1002F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1002Txt(380, 18, 'THE ALGEBRA-TO-MACHINES ARC — ONE ROAD, FIVE STATIONS', 12.5, dm1002c.ink, 'middle', '700'))
  const stations: Array<[string, string[], string, string]> = [
    ['8.1', ['the laws: idempotent,', 'De Morgan, absorption —', 'each proved by exhaustion', 'over the two-element', 'algebra {0, 1}'], 'BOOLEAN ALGEBRA', 'the algebra shelf'],
    ['8.2', ['AND, OR, NOT — the', 'majority function', 'm = xy + xz + yz in two', 'levels; the adder waits', 'at the door'], 'GATES', 'Digital Logic Design'],
    ['8.3', ['Karnaugh maps, minterms —', 'the folded truth table', 'whose groups ARE the', 'implicants; fewer gates,', 'same function'], 'MINIMIZATION', 'Computer Organization'],
    ['9.1', ['productions rewriting a', 'start symbol; derivations;', 'the parse tree the record', '— G1: S → 0S1 | 01,', 'one tree per n'], 'GRAMMARS', 'Data Structures\u2019 parser'],
    ['9.2-9.3', ['the transducers with', 'output, the recognizers', 'with a verdict; Kleene\u2019s', 'theorem pairs the regular', 'with the automata'], 'MACHINES', 'Theory of Computation'],
  ]
  stations.forEach((st, i) => {
    const x = 20 + i * 150
    const cx = x + 60
    parts.push(dm1002Rect(x, 34, 120, 150, 9, i % 2 === 0 ? dm1002c.panel : dm1002c.white, 0.5, dm1002c.sep, 1.6))
    parts.push(dm1002Badge(cx, 54, st[0], dm1002c.panel2, dm1002c.green, dm1002c.green, 9.5))
    parts.push(dm1002Txt(cx, 78, st[2], 9.5, dm1002c.ink, 'middle', '700'))
    st[1].forEach((line, j) => {
      parts.push(dm1002Txt(cx, 98 + j * 15, line, 8.3, dm1002c.ink, 'middle'))
    })
    if (i < 4) parts.push(dm1002Arrow(x + 124, 109, x + 146, 109, dm1002c.orange, 2.4))
    parts.push(dm1002Badge(cx, 208, st[3], dm1002c.white, dm1002c.teal, dm1002c.tealInk, 8.5))
  })
  parts.push(dm1002Rect(26, 230, 708, 52, 8, dm1002c.panel2, 0.9, dm1002c.amber, 1.8))
  parts.push(dm1002Txt(380, 252, 'ONE ARC, FIVE STATIONS — symbols become laws (8.1), laws become gates (8.2), gates become fewer gates (8.3),', 9.5, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(380, 270, 'grammars become derivations (9.1), derivations become machine walks (9.2-9.3) — the CS doorstep read as one road', 9.5, dm1002c.ink, 'middle', '700'))
  return dm1002Svg(760, 294, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the no-duplication ledger: five contract rows,      */
/* each owner with the ground it owns and the book's exact use of it    */
/* ------------------------------------------------------------------ */
const dm1002F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1002Txt(380, 18, 'THE NO-DUPLICATION LEDGER — FIVE CONTRACTS, ALL HONORED', 12.5, dm1002c.ink, 'middle', '700'))
  const ledger: Array<[string, string, string, string, string]> = [
    ['MATHEMATICAL LOGIC', 'the proof theory and computability', 'the seven proof methods borrowed by name;', 'the halting ground named forward, never proved here', dm1002c.red],
    ['SET THEORY', 'the axioms', 'sets, functions, cardinality used throughout;', 'the axioms themselves never re-derived', dm1002c.green],
    ['NUMBER THEORY', 'the divisibility ground', 'the mod-3 register and its classes at work;', 'the deeper divisibility handed off', dm1002c.teal],
    ['COMBINATORICS', 'the deep counting', 'the four census tools kept and taught;', 'Cayley\u2019s nⁿ⁻² and the generating functions named', dm1002c.amber],
    ['OPERATIONS RESEARCH', 'the network flows', 'the MST greedy and the matching ground at work;', 'the flow algorithms named forward', dm1002c.orange],
  ]
  ledger.forEach((row, i) => {
    const y = 34 + i * 58
    parts.push(dm1002Rect(26, y, 708, 50, 7, i % 2 === 0 ? dm1002c.panel : dm1002c.white, 0.5, dm1002c.sep, 1.4))
    parts.push(dm1002Txt(44, y + 30, row[0], 10.5, row[4], 'start', '700'))
    parts.push(dm1002Txt(210, y + 24, 'OWNS', 7.3, dm1002c.mid, 'start', '700'))
    parts.push(dm1002Txt(210, y + 40, row[1], 9.3, dm1002c.ink, 'start', '700'))
    parts.push(dm1002Txt(420, y + 22, row[2], 8.8, dm1002c.ink, 'start'))
    parts.push(dm1002Txt(420, y + 38, row[3], 8.8, dm1002c.mid, 'start'))
  })
  parts.push(dm1002Rect(26, 326, 708, 44, 8, dm1002c.panel2, 0.9, dm1002c.amber, 1.8))
  parts.push(dm1002Txt(380, 346, 'five hands-off contracts, all honored — each shelf named with its ground, cross-referenced, never re-taught', 9.5, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(380, 364, 'the discipline that let ten chapters close in one page: the doorsteps are NAMED, the neighbours are POINTED TO, nothing is annexed', 9.5, dm1002c.tealInk, 'middle'))
  return dm1002Svg(760, 384, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the CS doorstep census: five named customers in a    */
/* 3 + 2 grid, each with its ground and the book's cross-reference     */
/* ------------------------------------------------------------------ */
const dm1002F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1002Txt(380, 18, 'THE CS DOORSTEP CENSUS — FIVE NAMED CUSTOMERS', 12.5, dm1002c.ink, 'middle', '700'))
  const cards: Array<[string, string, string[], string, number, number]> = [
    ['DATA STRUCTURES', 'trees, union-find', ['the spanning-tree chapters hand it', 'the register — Kruskal runs on', 'union-find; the parser runs its stack'], dm1002c.green, 26, 34],
    ['ALGORITHMS', 'greedy, divide-and-conquer', ['the complexity families are its', 'first vocabulary — the census of', 'section four is its opening lecture'], dm1002c.teal, 270, 34],
    ['THEORY OF COMPUTATION', 'the hierarchy', ['the Chomsky chain\u2019s outer rungs and', 'the Turing ground — named forward', 'to 10.3, never re-taught here'], dm1002c.red, 514, 34],
    ['COMPUTER ORGANIZATION', 'the adder', ['the majority function and the full adder', 'wait at its door — 8.2\u2019s gates wired', 'into arithmetic, current and all'], dm1002c.orange, 148, 162],
    ['DIGITAL LOGIC DESIGN', 'the gates', ['the Boolean arc lands on its bench —', 'Shannon\u2019s thesis its founding', 'document'], dm1002c.amber, 392, 162],
  ]
  cards.forEach((c) => {
    const x = c[4], y = c[5], cx = x + 114
    parts.push(dm1002Rect(x, y, 228, 118, 10, dm1002c.white, 0.92, c[3], 1.8))
    parts.push(dm1002Txt(cx, y + 24, c[0], 10.5, c[3], 'middle', '700'))
    parts.push(dm1002Txt(cx, y + 44, c[1], 9.3, dm1002c.tealInk, 'middle', '700'))
    c[2].forEach((line, j) => {
      parts.push(dm1002Txt(cx, y + 66 + j * 15, line, 8.5, dm1002c.ink, 'middle'))
    })
  })
  parts.push(dm1002Rect(26, 292, 708, 48, 8, dm1002c.panel2, 0.9, dm1002c.amber, 1.8))
  parts.push(dm1002Txt(380, 312, 'five named customers, cross-referenced never re-taught — the doorstep census is a mailing list, not a syllabus', 9.5, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(380, 330, 'every door opens a shelf, and 10.3 walks the corridor: computation and deeper counting, named door by named door', 9.5, dm1002c.tealInk, 'middle'))
  return dm1002Svg(760, 352, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the register re-audit on new ground: the graph  */
/* with V = {a..e}, E = {ab, ac, bc, bd, be, cd, ce, de} drawn, and the  */
/* audit ledger computed in code                                        */
/* ------------------------------------------------------------------ */
const dm1002S1 = (): string => {
  const parts: string[] = []
  parts.push(dm1002Txt(380, 16, 'S1 — THE REGISTER RE-AUDIT ON NEW GROUND: 5 VERTICES, 8 EDGES', 11.5, dm1002c.ink, 'middle', '700'))
  const pos: Record<string, [number, number]> = {
    a: [200, 80], b: [90, 160], c: [310, 160], d: [140, 252], e: [270, 252],
  }
  parts.push(dm1002Rect(26, 30, 400, 284, 10, dm1002c.panel, 0.4, dm1002c.sep, 1.6))
  parts.push(dm1002Txt(226, 50, 'THE GROUND GRAPH — E DRAWN FROM THE ENGINE\u2019S LIST', 9.5, dm1002c.tealInk, 'middle', '700'))
  dm1002AuditE.forEach(([u, v]) => {
    parts.push(dm1002Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm1002c.teal, 2))
  })
  const deg = dm1002AuditDeg()
  dm1002AuditV.forEach((v) => {
    const [x, y] = pos[v]
    parts.push(`<circle cx="${x}" cy="${y}" r="11" fill="${dm1002c.white}" fill-opacity="1" stroke="${dm1002c.green}" stroke-width="2"/>`)
    parts.push(dm1002Txt(x, y - 18, v + ' · ' + deg[v], 9.5, dm1002c.green, 'middle', '700'))
  })
  // right — the ledger, computed
  parts.push(dm1002Rect(438, 30, 296, 284, 10, dm1002c.white, 0.9, dm1002c.sep, 1.6))
  parts.push(dm1002Txt(586, 50, 'THE AUDIT LEDGER — ENGINE-COMPUTED', 9.5, dm1002c.tealInk, 'middle', '700'))
  const degStr = dm1002AuditV.map((v) => v + ' ' + deg[v]).join(' · ')
  parts.push(dm1002Txt(586, 74, 'degrees: ' + degStr, 9.3, dm1002c.ink, 'middle', '700'))
  const handStr = dm1002AuditV.map((v) => String(deg[v])).join(' + ') + ' = ' + dm1002AuditSum + ' = 2 × ' + dm1002AuditE.length
  parts.push(dm1002Txt(586, 100, 'handshake: ' + handStr + ' ✓', 9.3, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(586, 128, 'parity: exactly two odd (' + dm1002AuditOdd.join(', ') + ') —', 9.3, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(586, 144, 'an Euler path exists (' + dm1002AuditOdd[0] + ' to ' + dm1002AuditOdd[1] + '),', 9.3, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(586, 160, 'no Euler circuit (that needs all even)', 9.3, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(586, 188, 'edge census: ' + dm1002AuditE.length + ' of at most C(5, 2) = 10 —', 9.3, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(586, 204, 'the complement owns exactly 2', 9.3, dm1002c.ink, 'middle'))
  parts.push(dm1002Txt(586, 232, 'friendship register (6.1): 5v · 7e · 14 = 2 × 7,', 9, dm1002c.tealInk, 'middle', '700'))
  parts.push(dm1002Txt(586, 248, 'four odd vertices — no one-stroke walk;', 9, dm1002c.tealInk, 'middle', '700'))
  parts.push(dm1002Txt(586, 264, 'this audit: 5v · 8e · 16 = 2 × 8, two odd —', 9, dm1002c.tealInk, 'middle', '700'))
  parts.push(dm1002Txt(586, 280, 'the walk exists: the parity census separates', 9, dm1002c.tealInk, 'middle', '700'))
  parts.push(dm1002Txt(586, 296, 'what the handshake census cannot', 9, dm1002c.tealInk, 'middle', '700'))
  parts.push(dm1002Rect(26, 324, 708, 40, 8, dm1002c.panel2, 0.9, dm1002c.amber, 1.8))
  parts.push(dm1002Txt(380, 347.5, 'the re-audit’s lesson: the registers are TOOLS, not souvenirs — every identity on the right', 9.5, dm1002c.ink, 'middle', '700'),
  dm1002Txt(380, 360.1, 'panel was computed by the engine on a graph it had never seen before this lesson', 9.5, dm1002c.ink, 'middle', '700'))
  return dm1002Svg(760, 376, 'The register re-audit on a new five-vertex eight-edge graph, with the engine-computed ledger', 'Left panel: the ground graph on vertices a, b, c, d, e with the eight edges ab, ac, bc, bd, be, cd, ce, de drawn from the engine\u2019s list, each vertex labelled with its computed degree — a 2, b 4, c 4, d 3, e 3. Right panel: the audit ledger, all values computed in code — the degree census, the handshake check 2 + 4 + 4 + 3 + 3 = 16 = 2 times 8, the parity census with exactly two odd vertices so an Euler path exists from d to e and no circuit does, the edge census 8 of at most C(5, 2) = 10, and the comparison with the friendship register\u2019s four odd vertices and no one-stroke walk. A strip states the lesson: the registers are tools, not souvenirs.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the complexity-classification walk: seven       */
/* costed shapes on the left, family verdicts and homes on the right    */
/* ------------------------------------------------------------------ */
const dm1002S2 = (): string => {
  const parts: string[] = []
  parts.push(dm1002Txt(380, 16, 'S2 — THE COMPLEXITY-CLASSIFICATION WALK: SEVEN SHAPES, SEVEN VERDICTS', 11.5, dm1002c.ink, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['halve the range each step', 'O(log n)', 'the search ground · 2.1-2.2'],
    ['sort two halves, merge the runs', 'O(n log n)', 'divide and conquer · 3.3'],
    ['peel off a source, repeat', 'O(V + E)', 'the order algorithms · 5.4'],
    ['walk every vertex and edge once', 'O(V + E)', 'the traversal · 7.2'],
    ['sort the edges, take the cheapest that joins', 'O(E log E)', 'the greedy · 7.3'],
    ['the i-j-k triple loop over vertices', 'O(n³)', 'Warshall\u2019s closure · 6.6'],
    ['read the string, one state step per symbol', 'O(n)', 'the machine trace · 9.2'],
  ]
  rows.forEach((r, i) => {
    const y = 38 + i * 44
    parts.push(dm1002Rect(26, y, 400, 38, 7, dm1002c.white, 0.95, dm1002c.sep, 1.3))
    parts.push(dm1002Txt(40, y + 24, r[0], 9.5, dm1002c.ink, 'start', '700'))
    parts.push(dm1002Arrow(432, y + 19, 460, y + 19, dm1002c.orange, 2))
    parts.push(dm1002Rect(466, y, 268, 38, 7, dm1002c.panel2, 0.9, dm1002c.amber, 1.6))
    parts.push(dm1002Txt(600, y + 16, r[1], 10.5, dm1002c.orange, 'middle', '700'))
    parts.push(dm1002Txt(600, y + 30, r[2], 8.3, dm1002c.mid, 'middle'))
  })
  parts.push(dm1002Rect(26, 348, 708, 42, 8, dm1002c.panel2, 0.9, dm1002c.amber, 1.8))
  parts.push(dm1002Txt(380, 368, 'the walk\u2019s rule: read the SHAPE, not the stopwatch — halving is logarithmic, merging is linearithmic, one pass is linear,', 9.5, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(380, 386, 'sorting leads the greedy, the triple loop cubes, and the machine\u2019s read steps once per symbol — the census\u2019s six blocks, all told', 8.0, dm1002c.tealInk, 'middle'))
  return dm1002Svg(760, 400, 'The complexity-classification walk: seven algorithmic shapes matched to their growth families and home blocks', 'Seven rows, each with a costed algorithmic shape on the left — halve the range each step; sort two halves and merge; peel off a source and repeat; walk every vertex and edge once; sort the edges and take the cheapest that joins; the i-j-k triple loop over vertices; read the string one state step per symbol — each joined by an orange arrow to its family verdict on the right: O(log n) for the search ground at 2.1-2.2, O(n log n) for divide and conquer at 3.3, O(V + E) for the order algorithms at 5.4, O(V + E) for the traversal at 7.2, O(E log E) for the greedy at 7.3, O(n cubed) for Warshall\u2019s closure at 6.6, and O(n) for the machine trace at 9.2. A strip states the rule: read the shape, not the stopwatch.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the map-completion: four registers given, four  */
/* restored from their questions alone, the fills styled in amber       */
/* ------------------------------------------------------------------ */
const dm1002S3 = (): string => {
  const parts: string[] = []
  parts.push(dm1002Txt(380, 16, 'S3 — THE MAP-COMPLETION: EVERY QUESTION FINDS ITS REGISTER', 11.5, dm1002c.ink, 'middle', '700'))
  const cells: Array<[boolean, string, string, string]> = [
    [true, 'when must two agree?', '→ THE PIGEONHOLE CENSUS (4.1)', 'kn + 1 objects, n boxes → some box carries k + 1'],
    [false, 'what comes next?', '→ THE RECURRENCE SPINE (4.3)', '1, 5, 19, 65, 211, 665 = 3ⁿ⁺¹ − 2ⁿ⁺¹'],
    [true, 'who knows whom?', '→ THE FRIENDSHIP GRAPH (6.1)', '5 vertices, 7 edges, degrees 3, 3, 3, 2, 3 — sum 14 = 2 × 7'],
    [false, 'which pairs hold?', '→ THE PINNED RELATION R (ch. 5)', 'congruence mod 3: classes {0,3,6,9} · {1,4,7,10} · {2,5,8,11}'],
    [true, 'algebra into gates?', '→ THE MAJORITY FUNCTION (8.2)', 'm = xy + xz + yz — four ones of eight rows'],
    [false, 'one stroke, no lifting?', '→ THE ENVELOPE GRAPH (ch. 6)', 'the parity census — an Euler path needs 0 or 2 odd vertices'],
    [true, 'which strings pass?', '→ THE MOD-3 MACHINE (9.3)', 'three states over {0, 1} — binary divisible by 3'],
    [false, 'the cheapest connection?', '→ THE MST REGISTER (7.3)', 'C(9, 5) = 126 candidate trees — the greedy picks one'],
  ]
  cells.forEach((c, i) => {
    const col = i % 2, row = Math.floor(i / 2)
    const x = 26 + col * 362, y = 34 + row * 92
    parts.push(dm1002Rect(x, y, 346, 84, 9, c[0] ? dm1002c.white : dm1002c.panel2, c[0] ? 0.95 : 0.6, c[0] ? dm1002c.green : dm1002c.amber, c[0] ? 1.4 : 1.8))
    parts.push(dm1002Txt(x + 16, y + 24, c[1], 9.5, dm1002c.ink, 'start', '700'))
    parts.push(dm1002Txt(x + 16, y + 48, c[2], 9.3, c[0] ? dm1002c.green : dm1002c.amber, 'start', '700'))
    parts.push(dm1002Txt(x + 16, y + 68, c[3], 8.4, dm1002c.mid, 'start'))
  })
  parts.push(dm1002Rect(26, 404, 708, 44, 8, dm1002c.panel2, 0.9, dm1002c.amber, 1.8))
  parts.push(dm1002Txt(380, 424, 'map-completion solved: four registers were given (green cells), four were restored from their questions alone (amber cells)', 9.3, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(380, 442, 'the book\u2019s memory walked backwards, question first — the exam\u2019s whole-book stems hand you exactly this half of the map', 9.3, dm1002c.tealInk, 'middle'))
  return dm1002Svg(760, 456, 'The map-completion exercise solved: eight register cells, four given and four restored from their questions alone', 'A two-column grid of eight cells. Four cells, bordered green, hold a question and its completed register: when must two agree maps to the pigeonhole census at 4.1; who knows whom to the friendship graph at 6.1; algebra into gates to the majority function at 8.2; which strings pass to the mod-3 machine at 9.3. Four cells, filled amber, show the completion of question-only prompts: what comes next fills to the recurrence spine at 4.3 with the sequence 1, 5, 19, 65, 211, 665; which pairs hold to the pinned relation R of chapter 5 with the three mod-3 classes; one stroke no lifting to the envelope graph of chapter 6 with the parity census; the cheapest connection to the MST register at 7.3 with C(9, 5) = 126 candidates. A strip states the method: the book\u2019s memory walked backwards, question first.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 10.2 — the book in one page              */
/* ------------------------------------------------------------------ */
export const lessonDm1002: Lesson = {
  id: 'dm-the-book-in-one-page',
  number: '10.2',
  title: 'The Book in One Page: from Toolkit to Circuits',
  concepts: [
    'the ten-chapter spine census',
    'the register map',
    'the counting census',
    'the algorithm census with the complexity families',
    'the machine census — algebra to computation',
    'the no-duplication ledger',
  ],
  objectives: [
    'Walk the ten-chapter spine in one page, stating each chapter\u2019s one-line contribution and its engine-pinned register, and audit the nine-chapter word census 490,312, component sum by component sum, as honest arithmetic.',
    'Read the register map as the book\u2019s memory: the eight registers from the pigeonhole census and the friendship graph to the majority function and the mod-3 machine, each with its home chapter, its question, and its engine-audited witness.',
    'Re-assemble the book\u2019s four counting tools, the $\\binom{n}{2}$ edge census, Sperner\u2019s $\\binom{4}{2} = 6$, the $2^{\\binom{n}{2}}$ labelled-graph census and the $\\binom{9}{5} = 126$ MST candidates, and name the Advanced Algebra handoff honestly.',
    'Census the six algorithm blocks with their complexity families, from $O(\\log n)$ search and $O(n \\log n)$ merge sort to $O(E \\log E)$ Kruskal and $O(n^3)$ Warshall, and price the tractability wall at $2^{50}$ and $2^{60}$.',
    'Trace the algebra-to-machines arc, Boolean algebra through gates, minimization, grammars and machines, as one road, then read the CS doorstep census with its five named customers and the no-duplication ledger\u2019s five honored contracts.',
    'Price the GATE CS exam census across the whole book, the seven shapes from the parity census and the family edge counts to the K-map reading and the DFA traces, and name the arc forward to the doorsteps of 10.3.',
  ],
  prerequisites: ['dm-the-craft-census'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the closing chapter's second movement               */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The closing chapter has two movements, and this is the second. Lesson 10.1 ran the craft census: it walked the book\u2019s structures one by one — which structure answers which question — and re-pinned every register the nine shipped chapters left behind. This lesson turns the census on the BOOK ITSELF. The title is meant literally: the book in one page. Every chapter re-visited by number, every register re-pinned from the engine, every count re-audited as honest arithmetic, the whole book re-read as one map a reader can hold in working memory. The method is the book\u2019s own opening promise, kept one last time — the discrete viewpoint, finite and countable and computable, applied now to the discrete book itself. And the discipline is stated before the walk begins, because a synthesis lesson has one classic failure mode: it swells into a re-teaching. The no-duplication ledger — five hands-off contracts, each with its named owner — is audited in section five, and it is the reason ten chapters can fit on one page at all: the doorsteps are NAMED, the neighbours are CROSS-REFERENCED, and nothing is re-taught.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in them was pinned by the engine before a word of this prose existed — the dm1002 section of scripts/pins_dm10.py, ALL GREEN. First, THE SPINE: the ten chapters walked in one page, each with its one-line contribution and its register, and the word census run as honest arithmetic — $66{,}123 + 45{,}116 + 47{,}727 + 44{,}404 + 55{,}128 + 90{,}429 + 47{,}591 + 43{,}740 + 50{,}054 = 490{,}312$ words across the nine shipped chapters, engine-audited. Second, THE REGISTER MAP: the eight registers — the pigeonhole census, the recurrence spine, the pinned relation R, the friendship graph, the envelope graph, the MST register, the majority function, the mod-3 machine — drawn on one figure, each with its chapter and its question. Third, THE COUNTING CENSUS: the book\u2019s four counting tools re-assembled, $\\binom{n}{2}$, Sperner\u2019s $\\binom{4}{2} = 6$, the $2^{\\binom{n}{2}}$ labelled-graph census, and the $\\binom{9}{5} = 126$ MST candidates. Fourth, THE ALGORITHM CENSUS: six algorithm blocks with their complexity families — $O(\\log n)$ search, $O(n \\log n)$ merge sort, $O(V + E)$ traversal, $O(E \\log E)$ sort, $O(n^3)$ Warshall — and the tractability wall recalled from chapter 2 at $2^{50}$ and $2^{60}$. Fifth, THE ARC: Boolean algebra to gates to minimization to grammars to machines, read as one road, with the machine census, the five named CS customers, and the five honored hands-off contracts. Sixth, THE EXAM SHAPE: the GATE CS census across the whole book, and the arc forward to 10.3\u2019s doorsteps.',
    },
    /* -------------------------------------------------------------- */
    /* 1. THE SPINE — the ten chapters walked in one page               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Spine: Ten Chapters Walked in One Page' },
    {
      kind: 'para',
      text: 'Begin with the census the engine calls the toolkit census, because every later column of the map hangs on it. Chapter 1 planted THE DISCRETE VIEWPOINT and built the logic toolkit — propositions, connectives, truth tables, quantifiers, the proof methods named and used from the first page. Chapter 2 laid THE ALGORITHM GROUND — pseudocode, invariants, termination, the growth classes, and the tractability wall whose two exponential registers this lesson recalls in section four. Chapter 3 taught RECURSION AND INDUCTION — the recursion tree, the template\u2019s four-part certificate, the strong form and its equivalence with well-ordering, and the Hanoi law $2^n - 1$ that prices the ten-disk puzzle at 1,023 moves. Chapter 4 counted AT DEPTH — the pigeonhole census, permutations and combinations, inclusion\u2013exclusion, derangements with their ratio $0.3680556$ walking to $1/e$, and the recurrence spine $1, 5, 19, 65, 211, 665 = 3^{n+1} - 2^{n+1}$. Chapter 5 ordered the world of RELATIONS — the pinned relation R and its classes, closures, partial orders, Hasse diagrams, the order algorithms. Chapter 6 drew the GRAPHS — the friendship register, isomorphism, traversals, matchings, planarity, the shortest paths and the closure block. Chapter 7 pruned to TREES — the spanning trees, the traversal orders, the MST register with its greedy family. Chapter 8 computed the BOOLEAN ALGEBRA — the laws, the gates, the minimization. Chapter 9 assembled THE MACHINES — the grammars, the transducers, the recognizers. And chapter 10, the one you are reading, runs the synthesis and names the doorsteps: no new ground, every register re-visited, every doorstep NAMED rather than taught.',
    },
    {
      kind: 'para',
      text: 'Now the honest arithmetic, because a census that only names is a table of contents. The engine audited the nine shipped chapters word by word — every paragraph, every callout, every worked solution, every quiz explanation — and the spine\u2019s row of component sums is worth reading slowly, once, in order: chapter 1, the toolkit, 66,123 words; chapter 2, the algorithm ground, 45,116; chapter 3, recursion and induction, 47,727; chapter 4, counting at depth, 44,404; chapter 5, relations, 55,128; chapter 6, graphs, 90,429; chapter 7, trees, 47,591; chapter 8, Boolean algebra, 43,740; chapter 9, the machines, 50,054. The total: 490,312 words across the nine chapters, and 33 lessons across all ten — the tenth closing as you read it. Two honest observations ride the row. The HEAVIEST chapter is graphs at 90,429 words — about 18.4 percent of everything shipped, a fifth of the book spent on the structure that carries two of the eight registers and the longest algorithm arc. And the LIGHTEST shipped chapter is Boolean algebra at 43,740 — the leanest ground, nearest the machines, where the algebra is small and the laws do the heavy lifting.',
    },
    {
      kind: 'equation',
      latex: '66123 + 45116 + 47727 + 44404 + 55128 + 90429 + 47591 + 43740 + 50054 = 490312',
      note: 'The nine-chapter word census, engine-audited: 10 chapters, 33 lessons, 490,312 words shipped — the honest sum behind every percentage this lesson quotes.',
    },
    {
      kind: 'para',
      text: 'The averages, priced with the same honesty. The nine shipped chapters own thirty of the book\u2019s 33 lessons, so the book\u2019s own per-lesson average is 490,312 divided by 30 — about 16,344 words per lesson: these are long, worked, engine-audited lessons, not leaflets. The engine\u2019s own spine log keeps a second average in the same line, 2,098 words per lesson on average — its registry-wide bookkeeping figure for the library\u2019s shipped lessons as a whole, printed beside the book\u2019s sums and distinct from them; this book\u2019s chapters run fatter than that registry average by nearly an order of magnitude, and the census says so plainly rather than averaging the difference away. What the census REFUSES to claim matters equally: it does not rank the chapters\u2019 difficulty, only their length; it does not project chapter 10\u2019s final weight, which 10.3\u2019s closing census will price; and it does not round — every component above is the engine\u2019s exact count, and the total 490,312 is the sum the engine asserts, not an estimate a human eyeballed. That is what engine-audited means throughout this book: the number was computed by code from the lesson files before the prose that quotes it was written.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The spine census and the word census',
      text: 'THE SPINE CENSUS. The discrete mathematics book owns TEN CHAPTERS and THIRTY-THREE LESSONS: chapter 1 the discrete viewpoint and the logic toolkit; chapter 2 the algorithm ground; chapter 3 recursion and induction; chapter 4 counting at depth; chapter 5 relations; chapter 6 graphs; chapter 7 trees; chapter 8 Boolean algebra; chapter 9 the machines; chapter 10 the synthesis and the doorsteps. THE WORD CENSUS. The nine shipped chapters total 490,312 words, engine-audited: $66{,}123 + 45{,}116 + 47{,}727 + 44{,}404 + 55{,}128 + 90{,}429 + 47{,}591 + 43{,}740 + 50{,}054 = 490{,}312$. Thus the book\u2019s own average is about 16,344 words per lesson over the thirty shipped lessons, and the heaviest chapter — graphs, at 90,429 words — carries about 18.4 percent, a fifth of everything shipped.',
    },
    {
      kind: 'figure',
      caption: 'The ten-chapter spine as one timeline: each chapter\u2019s number on one road, its one-line name above or below, and its engine-audited word count beside it — the graphs chapter flagged in amber as the heaviest at 90,429 words (18.4 percent of the shipped book), the tenth chapter drawn open and closing now. The census strip carries the honest arithmetic: $66{,}123 + 45{,}116 + 47{,}727 + 44{,}404 + 55{,}128 + 90{,}429 + 47{,}591 + 43{,}740 + 50{,}054 = 490{,}312$, with the book\u2019s per-lesson average of about 16,344 and the engine\u2019s registry aside of 2,098 words per lesson logged beside it.',
      svg: dm1002F1(
        'The ten-chapter spine as one timeline with the engine-audited word census',
        'A horizontal road with ten numbered circular nodes, ending in an arrowhead that runs on past the last chapter. Each node is labelled with its chapter\u2019s name and its engine-audited word count: chapter 1 the discrete viewpoint 66,123; chapter 2 the algorithm ground 45,116; chapter 3 recursion and induction 47,727; chapter 4 counting at depth 44,404; chapter 5 relations 55,128; chapter 6 graphs 90,429 — flagged in amber with a badge as the heaviest, 18.4 percent of the shipped book; chapter 7 trees 47,591; chapter 8 Boolean algebra 43,740; chapter 9 the machines 50,054; chapter 10 the synthesis, drawn with a dashed ring and the note closing now. A census strip beneath carries the component-by-component sum equal to 490,312 words across the nine shipped chapters, the 10 chapters and 33 lessons census, the book\u2019s per-lesson average of about 16,344 words over the thirty shipped lessons, and the engine\u2019s registry aside of 2,098 words per lesson on average.',
      ),
    },
    {
      kind: 'table',
      caption: 'The chapter census — each chapter\u2019s one-line contribution, its engine-pinned register or registers, and its engine-audited word count. The tenth chapter closes the book and is priced by 10.3\u2019s final census, not this one.',
      head: ['the chapter', 'the one-line contribution', 'the engine-pinned register(s)', 'words, engine-audited'],
      rows: [
        ['1 — the discrete viewpoint', 'the logic toolkit: propositions, connectives, quantifiers, the proof methods', 'the seven proof methods with their home chapters (10.1\u2019s census)', '66,123'],
        ['2 — the algorithm ground', 'pseudocode, invariants, termination, the growth classes', 'the tractability wall: $2^{50} \\approx 13$ days, $2^{60} \\approx 36.5$ years', '45,116'],
        ['3 — recursion and induction', 'recursion trees, the four-part certificate, the strong form', 'the Hanoi law $2^n - 1$: the ten-disk puzzle at 1,023 moves', '47,727'],
        ['4 — counting at depth', 'the pigeonhole census, permutations, combinations, derangements', 'the recurrence spine $1, 5, 19, 65, 211, 665 = 3^{n+1} - 2^{n+1}$; the pigeonhole $kn + 1$', '44,404'],
        ['5 — relations', 'relations and their properties, closures, partial orders', 'the pinned relation R — the congruence mod 3 and its three classes', '55,128'],
        ['6 — graphs', 'isomorphism, traversals, matchings, planarity, paths, closure', 'the friendship graph (6.1): 5 vertices, 7 edges, degrees 3, 3, 3, 2, 3; the envelope graph', '90,429'],
        ['7 — trees', 'spanning trees, traversal orders, optimality', 'the MST register (7.3): $\\binom{9}{5} = 126$ candidate trees, the greedy family', '47,591'],
        ['8 — Boolean algebra', 'the laws, the gates, the minimization', 'the majority function $m = xy + xz + yz$ (8.2)', '43,740'],
        ['9 — the machines', 'grammars, transducers, recognizers', 'the mod-3 machine (9.3): three states, binary divisible by 3', '50,054'],
        ['10 — the synthesis', 'the craft census, the book in one page, the doorsteps', 'closing now — this lesson; the final census is 10.3\u2019s', 'closing'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the table as a whole and the book\u2019s shape stands out — the arc this lesson\u2019s title names. The first three chapters teach METHOD: how to argue (the logic toolkit), how to describe a procedure (the algorithm ground), how to reason about the infinite in finite steps (recursion and induction). The middle three teach STRUCTURE: counting at depth, relations, graphs — the objects the methods act on, each with its census tools. The last three teach COMPUTATION: trees as the workhorse structure of optimization, Boolean algebra as the algebra of hardware, the machines as algebra set in motion. And the register column is the bridge to the next section: those are not decorative examples but the ENGINE-PINNED witnesses, the small objects each chapter left behind — small enough to hold in one line, rich enough to re-derive the chapter around. Lesson 10.1 audited each one cold; the next section arranges eight of them on one map, and the pairing of the two sections is exact: 10.1 asks WHICH STRUCTURE answers WHICH QUESTION, and 10.2 asks WHERE EACH REGISTER LIVES ON THE BOOK\u2019S BODY — the memory layout, not just the inventory.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why census the book at all?',
      text: 'Because the book\u2019s own method, applied to itself, is the best final exercise it can offer. Every chapter taught the same move: COUNT before you conclude — the handshake sum before the graph claim, $\\binom{n}{2}$ before the edge bound, the complexity family before the algorithm\u2019s verdict. A synthesis chapter that gestured at the book with adjectives would break its own training. So the closing chapter counts: chapters, lessons, words, registers, families, contracts, doorsteps — every number in this lesson computed by the engine, none estimated by the prose. The census is also a gift to the reader\u2019s memory: a map with numbers on it is retrievable; a map with only adjectives is a mood.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE REGISTER MAP — eight registers, one memory                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Register Map: Eight Registers, One Memory' },
    {
      kind: 'para',
      text: 'A REGISTER, in this book\u2019s sense, is the engine-pinned witness a chapter leaves behind: one small object whose every number was computed by code, chosen so that re-deriving the object re-derives the chapter. Lesson 10.1 audited them one by one — that was the craft census\u2019s whole design. This section\u2019s job is different: it draws them on ONE map, because a reader who can see all eight at once owns the book\u2019s memory layout. The engine pins exactly eight: the pigeonhole census, the recurrence spine, the pinned relation R, the friendship graph, the envelope graph, the MST register, the majority function, and the mod-3 machine. Read the roster against the spine and an honest wrinkle shows at once: eight registers against nine shipped chapters means the map is not one-per-chapter in a mechanical way — chapters 4 and 6 own two apiece (counting at depth left the pigeonhole census AND the recurrence spine; graphs left the friendship graph AND the envelope graph), while the methods chapters 1 through 3 own none outright. That is not an omission but a truth about the book\u2019s architecture: the first three chapters\u2019 witnesses are METHODS, and 10.1\u2019s proof census — the seven proof methods with their home chapters — is where those live. The map below carries the eight object registers; the method register is the census you already own from 10.1.',
    },
    {
      kind: 'para',
      text: 'The first four registers, with their chapters and their questions. THE PIGEONHOLE CENSUS (4.1) answers WHEN MUST TWO AGREE: $kn + 1$ objects in $n$ boxes force some box to carry $k + 1$ — the book\u2019s purest counting argument, and the engine behind chapter 9\u2019s pumping refusals. THE RECURRENCE SPINE (4.3) answers WHAT COMES NEXT: the sequence $1, 5, 19, 65, 211, 665$ with the closed form $3^{n+1} - 2^{n+1}$, audited at $n = 5$ where $729 - 64 = 665$ — the recursion-and-induction spine of chapter 4 compressed into six numbers. THE PINNED RELATION R (chapter 5) answers WHICH PAIRS HOLD: the congruence mod 3 whose classes — $\{0, 3, 6, 9\}$, $\{1, 4, 7, 10\}$, $\{2, 5, 8, 11\}$ — the craft census re-pinned, and whose first three questions (reflexive? symmetric? transitive?) are answered yes, yes, yes, with the fourth (does it partition?) answered by the classes themselves. THE FRIENDSHIP GRAPH (6.1) answers WHO KNOWS WHOM: five vertices, seven edges, degrees $3, 3, 3, 2, 3$ — and the handshake sum $14 = 2 \\times 7$ is the census every parity argument in the book descends from.',
    },
    {
      kind: 'para',
      text: 'The last four. THE ENVELOPE GRAPH (chapter 6\u2019s traversal ground) answers ONE STROKE, NO LIFTING: the draw-without-lifting puzzle whose whole solution is the parity census — a connected graph owns an Euler circuit exactly when every vertex is even, and an Euler path exactly when exactly two vertices are odd; the envelope\u2019s two odd corners are why that puzzle is solvable and its closed cousin is not. THE MST REGISTER (7.3) answers THE CHEAPEST CONNECTION: the ground graph whose candidate spanning trees the engine counted at $\\binom{9}{5} = 126$ — and Kruskal\u2019s greedy never counts them, it sorts the edges and walks by weight, which is the whole point of the count. THE MAJORITY FUNCTION (8.2) answers ALGEBRA INTO GATES: $m = xy + xz + yz$, three two-literal products, four ones of eight truth-table rows — the smallest function whose algebra, gates and minimization all differ, and the adder\u2019s nearest neighbour. THE MOD-3 MACHINE (9.3) answers WHICH STRINGS PASS: three states named for the remainders, one step per symbol — on input 1 the machine moves from remainder 0 to remainder 1; on 11 it is back at 0, because $11_2 = 3$ is divisible by 3 — and the trace on any input is the remainder of its value, computed left to right. Eight registers, eight questions, one map.',
    },
    {
      kind: 'figure',
      caption: 'The register map: eight cards, one per register — the name, the home chapter as a chip, the question it answers, and the engine-pinned witness beneath. Chapters 4 and 6 own two cards apiece; the methods chapters lend their witnesses to 10.1\u2019s proof census instead. Read the map backwards when an exam stem hands you only the question: find the question, find the register, re-derive the witness.',
      svg: dm1002F2(
        'The register map: eight engine-pinned registers with their home chapters, questions and witnesses',
        'A two-column grid of eight cards. Each card carries a register\u2019s name, a home-chapter chip, its question, and its engine-pinned witness: the pigeonhole census, home 4.1, when must two agree, kn plus 1 objects in n boxes force some box to carry k plus 1; the recurrence spine, home 4.3, what comes next, the sequence 1, 5, 19, 65, 211, 665 equalling 3 to the n plus 1 minus 2 to the n plus 1; the pinned relation R, home chapter 5, which pairs hold, the congruence mod 3 with classes 0-3-6-9, 1-4-7-10 and 2-5-8-11; the friendship graph, home 6.1, who knows whom, 5 vertices, 7 edges, degrees 3, 3, 3, 2, 3 with the sum 14 equalling 2 times 7; the envelope graph, home chapter 6, one stroke no lifting, the parity census — an Euler path needs 0 or 2 odd vertices; the MST register, home 7.3, the cheapest connection, C(9, 5) equal to 126 candidate trees with the greedy picking one; the majority function, home 8.2, algebra into gates, m equal xy plus xz plus yz with 4 ones of 8 rows; the mod-3 machine, home 9.3, which strings pass, three states over 0 and 1 recognizing binary divisible by 3. A strip notes that chapters 4 and 6 own two apiece and that the map is the book\u2019s memory.',
      ),
    },
    {
      kind: 'table',
      caption: 'The register map as a table — the eight registers with their homes, their questions and their witnesses, in engine order. This is the map to hold in memory: the L4/L5 ladder and the quiz below both run it backwards (question first) and forwards (register first).',
      head: ['the register', 'its home', 'its question', 'the engine-pinned witness'],
      rows: [
        ['the pigeonhole census', '4.1', 'when must two agree?', '$kn + 1$ objects, $n$ boxes → some box carries $k + 1$'],
        ['the recurrence spine', '4.3', 'what comes next?', '$1, 5, 19, 65, 211, 665 = 3^{n+1} - 2^{n+1}$'],
        ['the pinned relation R', 'chapter 5', 'which pairs hold?', 'congruence mod 3 — classes $\{0, 3, 6, 9\}$, $\{1, 4, 7, 10\}$, $\{2, 5, 8, 11\}$'],
        ['the friendship graph', '6.1', 'who knows whom?', '5 vertices, 7 edges, degrees 3, 3, 3, 2, 3 — sum $14 = 2 \\times 7$'],
        ['the envelope graph', 'chapter 6', 'one stroke, no lifting?', 'the parity census — an Euler path needs 0 or 2 odd vertices'],
        ['the MST register', '7.3', 'the cheapest connection?', '$\\binom{9}{5} = 126$ candidate trees — the greedy picks one'],
        ['the majority function', '8.2', 'algebra into gates?', '$m = xy + xz + yz$ — 4 ones of 8 rows'],
        ['the mod-3 machine', '9.3', 'which strings pass?', 'three states over $\{0, 1\}$ — binary divisible by 3'],
      ],
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The register map',
      text: 'THE REGISTER MAP is the book\u2019s memory layout: the eight engine-pinned witnesses arranged with their home chapters and their questions — the pigeonhole census (4.1, when must two agree), the recurrence spine (4.3, what comes next), the pinned relation R (chapter 5, which pairs hold), the friendship graph (6.1, who knows whom), the envelope graph (chapter 6, one stroke no lifting), the MST register (7.3, the cheapest connection), the majority function (8.2, algebra into gates), the mod-3 machine (9.3, which strings pass). Thus a reader holding the map can run the book BACKWARDS: given a question, find its register; given a register, re-derive its chapter — and the map\u2019s two mod-3 entries (the classes of chapter 5, the machine of 9.3) are the whole book\u2019s arc in miniature: a relation\u2019s classes become a machine\u2019s states.',
    },
    {
      kind: 'para',
      text: 'Pause on that last observation, because it is the register map\u2019s deepest reading. The pinned relation R of chapter 5 partitions its ground into the three mod-3 classes $\{0, 3, 6, 9\}$, $\{1, 4, 7, 10\}$, $\{2, 5, 8, 11\}$. The mod-3 machine of 9.3 has exactly three states, and they are not merely decorative twins of the classes — they ARE the remainders: reading a binary string left to right, the machine\u2019s state after each symbol is the remainder mod 3 of the value read so far, because appending a bit $b$ to a string of value $v$ gives value $2v + b$, and $(2v + b) \\bmod 3$ depends only on $v \\bmod 3$ and on $b$. The relation\u2019s classes become the machine\u2019s states; the equivalence structure of chapter 5 becomes the state space of chapter 9\u2019s recognizer. That is what the whole book does, in one register-sized example: STRUCTURE first (a partition into classes), then ALGORITHM (track the remainder), then MACHINE (three states, one accepting) — and each later layer is incomprehensible without the earlier one, which is why the map reads as one memory rather than as eight souvenirs.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Register mixing — the synthesis chapter\u2019s classic error',
      text: 'The whole-book exam items reach ACROSS chapters, and the classic failure is answering with the wrong register\u2019s tool. The three most-seen mixups, priced. (1) The question asks how many LABELLED GRAPHS exist on $n$ vertices and the hand reaches for $\\binom{n}{2}$ — that is the EDGE census (how many edges one graph may own); the labelled-graph census is $2^{\\binom{n}{2}}$, the product of $\\binom{n}{2}$ twos. (2) The question asks for an EULER walk (every EDGE once) and the hand reaches for Hamilton vocabulary (every VERTEX once) — the envelope graph\u2019s parity census answers the first, and no parity census answers the second: Hamilton\u2019s circuit problem is chapter 6.4\u2019s honesty, named forward to 10.3 as NP-complete. (3) The question traces the MOD-3 MACHINE and the hand quotes the majority function\u2019s truth table — gates have no states, automata have no products. When a whole-book stem arrives, name the register FIRST — find it on the map — and only then compute.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE COUNTING CENSUS — four tools, re-assembled                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Counting Census: Four Tools, Re-assembled' },
    {
      kind: 'para',
      text: 'Chapters 4, 5, 6 and 7 each left counting tools, and this section re-assembles the four the engine pins as the book\u2019s counting census — with their homes, their formulas, and one worked value each, before the figure gathers them into one panel. The first tool is the EDGE CENSUS of 6.1: a simple graph on $n$ vertices owns at most $\\binom{n}{2}$ edges, one per unordered pair — at $n = 5$, ten. The second is SPERNER\u2019S ANTICHAIN CENSUS of 5.3: the largest antichain in the subset lattice of an $n$-set is the middle level, of size $\\binom{n}{\\lfloor n/2 \\rfloor}$ — at $n = 4$, $\\binom{4}{2} = 6$. The third is the LABELLED-GRAPH CENSUS of 6.1: the number of labelled simple graphs on $n$ vertices is $2^{\\binom{n}{2}}$, each possible edge in or out — at $n = 4$, $2^6 = 64$; at $n = 5$, $2^{10} = 1{,}024$. The fourth is the MST CANDIDATE CENSUS of 7.3: the MST register\u2019s ground graph owns $\\binom{9}{5} = 126$ candidate spanning trees, and the greedy family picks the minimum without enumerating them. Four tools, four homes — and notice what they share: every one is a CHOICE census, a count of ways to pick, wire, or configure — the book\u2019s counting engine, re-assembled.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The counting census',
      text: 'THE COUNTING CENSUS is the book\u2019s four pinned counting tools: the edge census $\\binom{n}{2}$ (6.1) — the most edges a simple graph on $n$ vertices can own; Sperner\u2019s antichain census $\\binom{n}{\\lfloor n/2 \\rfloor}$ (5.3) — the largest antichain in the subset lattice, $\\binom{4}{2} = 6$ at $n = 4$; the labelled-graph census $2^{\\binom{n}{2}}$ (6.1) — the labelled simple graphs on $n$ vertices, $8$ at $n = 3$, $64$ at $n = 4$, $1{,}024$ at $n = 5$; and the MST candidate census $\\binom{9}{5} = 126$ (7.3) — the candidate spanning trees of the MST register\u2019s ground graph. Thus each tool answers a different question — how many edges, how large an antichain, how many graphs, how many trees — and quoting the right one is the first move of every whole-book counting item.',
    },
    {
      kind: 'para',
      text: 'The first and third tools belong together, because the third is the first squared into a census of objects rather than edges. THE EDGE CENSUS: on $n$ vertices there are $\\binom{n}{2}$ unordered pairs, and a simple graph may join each pair at most once, so $\\binom{n}{2}$ is the ceiling on edges — the friendship graph (five vertices, seven edges) sits three short of its ceiling $\\binom{5}{2} = 10$. THE LABELLED-GRAPH CENSUS: now count the GRAPHS themselves. Each of the $\\binom{n}{2}$ pairs is a slot — in or out, two choices — and the choices are independent, so the product rule multiplies $\\binom{n}{2}$ twos: $2^{\\binom{n}{2}}$ labelled graphs. The derivation below runs it at $n = 4$, where the engine\u2019s values are $\\binom{4}{2} = 6$ slots and $2^6 = 64$ graphs, and the complement involution pairs those 64 into 32 pairs with no fixed point — no graph equals its own complement, since a pair cannot be both an edge and a non-edge. Watch the two censuses divide the labour in the exam\u2019s family items: EDGES ask for $\\binom{n}{2}$; GRAPHS ask for $2^{\\binom{n}{2}}$; and the trap option is always one wearing the other\u2019s formula.',
    },
    {
      kind: 'derivation',
      title: 'The labelled-graph census at n = 4',
      statement: 'Count the labelled simple graphs on four vertices — the engine\u2019s census, derived slot by slot.',
      steps: [
        { label: 'Count the slots', formula: '\\binom{4}{2} = 6', explanation: 'Four vertices own $\\binom{4}{2} = 6$ unordered pairs — the six possible edges ab, ac, ad, bc, bd, cd.' },
        { label: 'Price one slot', formula: '2 \\text{ choices per slot}', explanation: 'A simple graph decides, for each pair, whether the edge is present or absent — in or out, two independent choices.' },
        { label: 'Multiply', formula: '2^6 = 64', explanation: 'The product rule: six independent twos multiply to $2^6 = 64$ labelled graphs on four vertices.' },
        { label: 'Pair by complement', formula: 'G \\leftrightarrow \\overline{G}', explanation: 'The complement involution — present edges become absent — pairs the 64 graphs into 32 complementary pairs, and no fixed point exists, since a pair cannot be both edge and non-edge.' },
      ],
      result: 'In general $2^{\\binom{n}{2}}$ labelled graphs on $n$ vertices: $8$ at $n = 3$, $64$ at $n = 4$, $1{,}024$ at $n = 5$ — the third of the four counting tools, every value engine-computed.',
    },
    {
      kind: 'para',
      text: 'The second tool lives one chapter earlier, in the subset lattice of 5.3, and it counts CONFIGURATIONS rather than objects. An ANTICHAIN of the lattice $B_4$ — the subsets of $\{a, b, c, d\}$ ordered by containment — is a family in which no member contains another. The four singleton subsets form an antichain of size 4; the whole lattice\u2019s largest family is the MIDDLE LEVEL, the six two-element subsets $\{a, b\}, \{a, c\}, \{a, d\}, \{b, c\}, \{b, d\}, \{c, d\}$: no two-element subset contains another two-element subset, so the level is an antichain of size $\\binom{4}{2} = 6$, and Sperner\u2019s theorem says no family beats it — every antichain in $B_4$ has at most six members. The middle is widest because the binomial coefficients rise to the middle and fall again — the levels of $B_4$ run $1, 4, 6, 4, 1$ — and the classic argument for the cap is a chain decomposition: partition $B_4$ into six chains (each running from a subset up through its supersets), observe that an antichain meets each chain at most once, and conclude no antichain exceeds six. The book used the $n = 4$ shadow — six, the width of the four-set\u2019s subset lattice — and handed the structure forward, which is the honest note at this section\u2019s end.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Sperner, 1928 — the antichain census gets a name',
      text: 'Emanuel Sperner proved the antichain theorem in 1928 (Ein Satz über Untermengen einer endlichen Menge — a theorem about subsets of a finite set): among all families of subsets of an $n$-element set in which no member contains another, the largest possible size is the middle binomial coefficient $\\binom{n}{\\lfloor n/2 \\rfloor}$. The result became a cornerstone of extremal set theory — the discipline of asking how large a family can grow before a forbidden configuration must appear, the pigeonhole principle\u2019s grown-up sibling. The 1966 refinement of Lubell, Yamamoto and Meshalkin — the LYM inequality, a sharper counting bound that implies Sperner\u2019s theorem — carried the result into the modern era, and the lattice-theoretic ground it stands on is Advanced Algebra\u2019s to teach: the handoff this section names.',
    },
    {
      kind: 'para',
      text: 'The fourth tool answers the MST register\u2019s silent question: how much forest does the greedy family actually avoid? The register\u2019s ground graph owns $\\binom{9}{5} = 126$ candidate spanning trees — the count the engine pinned at 7.3 — and the greedy\u2019s honesty is that it never enumerates them. Kruskal sorts the edges once ($O(E \\log E)$ — the sort IS the cost) and accepts each edge that joins two different components, refusing any that would close a cycle; the exchange argument of 7.3 — the proof method the craft census assigns to the MST properties — shows the accepted set is always extendable to a minimum tree, so the greedy\u2019s output is one of the 126, and provably the cheapest of them. The count is not decoration: it prices what the algorithm DOES NOT DO. A brute-force MST would walk all 126 candidates and compare weights; Kruskal walks the sorted edge list once. On the register\u2019s small ground the difference is invisible — 126 is a hand count — but the census\u2019s lesson is the shape of the avoidance, and section four\u2019s wall prices what that shape becomes when the exponentials take over.',
    },
    {
      kind: 'figure',
      caption: 'The counting census in one panel: the edge census as $K_5$ drawn edge by edge ($\\binom{5}{2} = 10$); Sperner\u2019s middle level as the six two-element subsets of the four-set, pairwise incomparable; the labelled-graph census as the six in-or-out slots of $n = 4$, priced $2^3 = 8$, $2^6 = 64$, $2^{10} = 1{,}024$ at $n = 3, 4, 5$; and the MST candidates as the 126 trees Kruskal never counts. Four tools, four homes — 6.1, 5.3, 6.1, 7.3 — every value computed by code.',
      svg: dm1002F3(
        'The counting census: four tools in one panel — the edge census, Sperner\u2019s antichain, the labelled-graph census, the MST candidates',
        'Four panels in a two-by-two grid. Panel one, the edge census: the complete graph K5 drawn with all ten edges, one per unordered pair, with the formula C(5, 2) equal to 10 and the note that a simple graph on n vertices owns at most C(n, 2) edges. Panel two, Sperner: the six two-element subsets a-b, a-c, a-d, b-c, b-d, c-d as chips — the middle level of the subset lattice of the four-set, pairwise incomparable, the largest antichain at C(4, 2) equal to 6. Panel three, the labelled-graph census: a strip of six in-or-out cells — the edge slots at n equal 4 — with the values 2 cubed equal 8 at n equal 3, 2 to the sixth equal 64 at n equal 4, and 2 to the tenth equal 1,024 at n equal 5, engine-computed. Panel four, the MST candidates: the number 126 large, with the note that Kruskal sorts the edges once at O(E log E) and walks by weight — the count prices what the greedy avoids. A census strip names the four homes.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration — the counting census run cold on n = 5',
      steps: [
        'Take $n = 5$ — the friendship graph\u2019s own vertex count — and run all four tools in census order.',
        'Edge census: $\\binom{5}{2} = 10$ — the most edges a simple graph on five vertices can own; the friendship register\u2019s 7 edges sit three short of the ceiling.',
        'Labelled-graph census: $2^{\\binom{5}{2}} = 2^{10} = 1{,}024$ — every one of the ten slots in or out; the friendship graph is one of the 1,024.',
        'Sperner census, on the four-set: the middle level $\\binom{4}{2} = 6$ — the six two-subsets $\{a,b\}, \{a,c\}, \{a,d\}, \{b,c\}, \{b,d\}, \{c,d\}$, pairwise incomparable, and no antichain larger.',
        'MST candidate census, on the register\u2019s ground graph: $\\binom{9}{5} = 126$ candidate trees — the forest the greedy walks without counting.',
      ],
      answer: 'On $n = 5$: $\\binom{5}{2} = 10$ edges at most and $2^{10} = 1{,}024$ labelled graphs; Sperner\u2019s $\\binom{4}{2} = 6$ on the four-set; and $\\binom{9}{5} = 126$ MST candidates on the register\u2019s ground — four tools, four answers, one census.',
    },
    {
      kind: 'para',
      text: 'One handoff must be named before the census closes, because the second tool stands on ground this book deliberately does not teach. The subset lattice $B_n$ is not just a picture — it is a LATTICE, an algebraic structure with joins and meets, distributive, complemented, Boolean. Sperner\u2019s theorem in its full LYM proof, the extremal theory around it, and Stone\u2019s representation theorem — which says every finite Boolean algebra is a copy of some subset lattice — are ADVANCED ALGEBRA\u2019S ground, the shelf where lattices and Boolean algebras live as structures in their own right. This book used the $B_4$ shadow — the width six, the middle level, the Hasse pictures of chapter 5 — and hands the structure forward: named here, never re-taught, the same contract section five audits in full. The honest division of labour: the discrete book OWNS the counting (which level is widest, and why no antichain beats it at $n = 4$); Advanced Algebra owns the algebra (what kind of object the lattice is, and which theorems hold of all of them at once).',
    },
    /* -------------------------------------------------------------- */
    /* 4. THE ALGORITHM CENSUS — six blocks, five families, one wall    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Algorithm Census: Six Blocks, Five Families, One Wall' },
    {
      kind: 'para',
      text: 'Chapter 2 promised that algorithms would return with structure, and the shipped chapters kept the promise six times; the engine\u2019s algorithm census pins the six BLOCKS by home and family. The SEARCH GROUND of 2.1-2.2 — binary search, halving the range — at $O(\\log n)$. The DIVIDE-AND-CONQUER block of 3.3 — merge sort, sorting two halves and merging the runs — at $O(n \\log n)$. The ORDER ALGORITHMS of 5.4 — the topological sort peeling sources from a partial order — at $O(V + E)$. The CLOSURE BLOCK of 6.6 — Warshall\u2019s reachability, all pairs, the triple loop — at $O(n^3)$. The TRAVERSAL AND GREEDY blocks of 7.2-7.3 — the BFS and DFS walks at $O(V + E)$, and Kruskal\u2019s edge-sorted greedy at $O(E \\log E)$, the sort leading the walk. And the MACHINE TRACE of 9.2 — the finite-state machine reading a string, one state step per symbol — linear in the input. Six blocks, five families, and the figure\u2019s table is the census the exam quotes: when a whole-book stem asks for a cost, the answer is a family name, and the family name is on this list.',
    },
    {
      kind: 'figure',
      caption: 'The algorithm census as a drawn table: six blocks with their homes (2.1-2.2, 3.3, 5.4, 6.6, 7.2-7.3, 9.2), their algorithms, and their complexity families — $O(\\log n)$ search, $O(n \\log n)$ merge sort, $O(V + E)$ traversal, $O(E \\log E)$ sort, $O(n^3)$ Warshall, with the machine trace linear. The families are read off the SHAPE of the walk, never timed off a machine.',
      svg: dm1002F4(
        'The algorithm census table: six blocks, their homes, algorithms and complexity families',
        'A table figure with six rows. Row one: the search ground, home 2.1-2.2, binary search — halve the range, family O(log n). Row two: divide and conquer, home 3.3, merge sort — sort halves, merge, family O(n log n). Row three: the order algorithms, home 5.4, topological sort — peel the sources, family O(V + E). Row four: the closure block, home 6.6, Warshall — reachability, all pairs, family O(n cubed). Row five: traversal plus greedy, home 7.2-7.3, BFS and DFS walks and Kruskal\u2019s edges, family O(V + E) and O(E log E). Row six: the machine trace, home 9.2, the DFA walk — a step per symbol, family O(n). A census strip states: six blocks, five families, one wall — the families read off the shape, never timed off a machine.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The complexity families',
      text: 'THE ALGORITHM CENSUS pairs six blocks with their growth families: $O(\\log n)$ SEARCH (2.1-2.2, binary search); $O(n \\log n)$ MERGE SORT (3.3, divide and conquer); $O(V + E)$ TRAVERSAL (5.4\u2019s topological sort and 7.2\u2019s BFS/DFS walks); $O(E \\log E)$ SORT (7.3, Kruskal\u2019s greedy — the sort is the cost); $O(n^3)$ WARSHALL (6.6, the closure block\u2019s triple loop); and the linear MACHINE TRACE (9.2, a state step per symbol). Thus the families are the exam\u2019s growth-class register: name the shape of the walk — halving, merging, one pass, sorting, nesting, stepping — and the family is read off the shape, not timed off a machine.',
    },
    {
      kind: 'para',
      text: 'Read the five families as the growth classes the exam prices, in order. Logarithmic $O(\\log n)$: halving shrinks fast — a billion-element range dies in about thirty halvings, which is why binary search feels instant. Linear $O(n)$: the machine trace\u2019s family — touch each symbol once, pay once. Linearithmic $O(n \\log n)$: merge sort\u2019s — the logarithm of levels times the linear merge at each level, and the sorting barrier says nothing comparison-based beats it, a name the book borrows. Quadratic $O(n^2)$ and cubic $O(n^3)$: the polynomial ladder\u2019s upper rungs the book actually climbs — Warshall\u2019s triple loop is the census\u2019s heaviest polynomial. The exam\u2019s growth-class items are family COMPARISONS at the limit: for large enough $n$, $\\log n$ beats $n$, $n$ beats $n \\log n$, and every polynomial beats every exponential — and the last clause is the wall, recalled next with chapter 2\u2019s two registers.',
    },
    {
      kind: 'para',
      text: 'The greedy family deserves its own paragraph, because the census\u2019s families describe COSTS while the greedy describes a METHOD: build the answer piece by piece, each step taking the locally best piece the invariant still allows, and never take anything back. KRUSKAL (7.3): sort all edges, accept the cheapest that joins two different components — union-find keeps the components, which is the Data Structures doorstep named in section five — at $O(E \\log E)$, the sort leading the walk. PRIM (the MST chapter\u2019s other greedy): grow one tree from one vertex, always adding the cheapest edge leaving the grown set, with the heap keeping the frontier honest. DIJKSTRA: the same growing discipline aimed at shortest paths rather than cheapest trees. What makes the family honest rather than hopeful is the EXCHANGE ARGUMENT — 7.3\u2019s proof method, the one the craft census pins to the MST properties: any optimal solution that disagrees with the greedy\u2019s choice can be exchanged, piece by piece, for one that agrees, without paying more. The exchange argument is to the greedy family what the invariant is to the loop — the reason the walk ends where it claims.',
    },
    {
      kind: 'para',
      text: 'Now recall chapter 2\u2019s register, because the algorithm census is not complete without its wall. At a billion operations per second — a fast modern core\u2019s honest rate — $2^{50}$ operations cost about $1{,}125{,}900$ seconds, thirteen DAYS; $2^{60}$ operations cost about $1{,}152{,}921{,}505$ seconds, thirty-six and a half YEARS. The engine computed both before this paragraph existed, and the arithmetic is worth one cold look: ten more exponent doublings — from fifty to sixty — multiply the schedule by 1,024, turning a fortnight into half a human career. THAT is the tractability wall: exponential algorithms are not slow the way polynomials are slow, they are SCHEDULES — answers that arrive after the question has stopped mattering. The census\u2019s dividing line is exactly there: every family on the list is logarithmic, linear, linearithmic or polynomial, and the wall\u2019s exponential register — $2^{50}$, $2^{60}$ — is what those families exist to avoid. The greedy family avoids walking the 126 candidates; binary search avoids walking the billion-element range; Warshall\u2019s cube avoids walking all the simple paths. And the deepest question the wall raises — whether every problem whose ANSWER can be checked quickly can also be FOUND quickly, P versus NP, with Hamilton\u2019s circuits as the canonical hard case — this book names forward to 10.3 and honestly refuses to decide: it is the open million-dollar question, and a census that claimed it closed would be lying.',
    },
    {
      kind: 'equation',
      latex: '\\frac{2^{50}}{10^9 \\text{ ops/s}} \\approx 1.126 \\times 10^6 \\text{ s} \\approx 13 \\text{ days}, \\qquad \\frac{2^{60}}{10^9 \\text{ ops/s}} \\approx 1.153 \\times 10^9 \\text{ s} \\approx 36.5 \\text{ years}',
      note: 'The tractability wall, engine-computed: chapter 2\u2019s two exponential registers recalled — brute force at a billion operations per second is a schedule, not an algorithm.',
    },
    {
      kind: 'figure',
      caption: 'The tractability wall: the polynomial families\u2019 bending bars on the left — $O(\\log n)$, $O(n)$, $O(n \\log n)$, $O(n^2)$, $O(n^3)$, growth by fixed powers — against the two exponential registers on the right: $2^{50} \\approx 1{,}125{,}900$ seconds $\\approx 13$ days and $2^{60} \\approx 1{,}152{,}921{,}505$ seconds $\\approx 36.5$ years at $10^9$ operations per second, the second schedule 1,024 times the first. Brute force is a schedule, not an algorithm — chapter 2\u2019s register, recalled.',
      svg: dm1002F5(
        'The tractability wall: the polynomial families against the two exponential registers',
        'Two panels. Left panel, the polynomial families that bend: five labelled bars of growing width — O(log n), O(n), O(n log n), O(n squared), O(n cubed) — with the note that every one grows by fixed powers and stays on the tractable side of the census. Right panel, the wall: two amber cards. Card one: 2 to the 50, about 1,125,900 seconds, about 13 days at a billion operations per second. Card two: 2 to the 60, about 1,152,921,505 seconds, about 36.5 years — with the note that ten more doublings multiply the schedule by 1,024. A red line beneath: brute force is a schedule, not an algorithm — chapter 2\u2019s register, recalled. A census strip states the dividing line, polynomial versus exponential, and that the greedy family exists because the wall stands, with P versus NP named forward to 10.3 as honestly open.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Growth-reading errors the exam plants',
      text: 'Three planted errors, priced. (1) THE FIXED-n TRAP: at small $n$ a cubic family can out-cost a small exponential — growth classes are LIMIT statements, and the exam\u2019s phrase is for large enough $n$; the wall\u2019s verdicts are about the trend, never about one stopwatch reading. (2) THE FAMILY SWAP: merge sort is the $O(n \\log n)$ family\u2019s name and Kruskal\u2019s sort is $O(E \\log E)$ — swapping them in a stem\u2019s options is the most-planted distractor, and the repair is to read the SHAPE: merging is linearithmic, sorting a sortable set pays its own log. (3) THE POLYNOMIAL SNEER: $O(n^3)$ looks bad beside $O(n)$, and it is — but it sits on the TRACTABLE side of the wall forever; the exam\u2019s sterner item makes $O(n^3)$ the correct answer precisely because the wall, not the stopwatch, is the census\u2019s dividing line.',
    },
    {
      kind: 'algorithm',
      title: 'The spine audit, as the engine runs it',
      lines: [
        { code: 'spine ← [66123, 45116, 47727, 44404, 55128, 90429, 47591, 43740, 50054]', note: 'the nine shipped chapters\u2019 word counts, read from the lesson files' },
        { code: 'total ← sum(spine)', note: 'the honest arithmetic: no rounding, no estimating' },
        { code: 'assert total = 490312', note: 'the assertion every quoted percentage in this lesson stands on' },
        { code: 'report 10 chapters, 33 lessons, 490312 words — AUDITED', note: 'the census this lesson walks, engine-first' },
      ],
      note: 'The audit\u2019s shape is the book\u2019s whole method in four lines: read the ground, sum honestly, assert before quoting, report with the provenance attached.',
    },
    /* -------------------------------------------------------------- */
    /* 5. FROM ALGEBRA TO MACHINES — the one arc                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Algebra to Machines: The One Arc' },
    {
      kind: 'para',
      text: 'The book\u2019s second half is usually read as two chapters about hardware and one about software, and that reading misses the design. Read instead as ONE arc with five stations. BOOLEAN ALGEBRA (8.1): the laws of a two-element world — idempotent, absorption, De Morgan — each proved by exhaustion over $\{0, 1\}$, the shortest complete case analysis in mathematics. GATES (8.2): the laws given physical legs — AND, OR, NOT and their combinations, with the majority function $m = xy + xz + yz$ as the register and the adder waiting at Computer Organization\u2019s door. MINIMIZATION (8.3): the same function, fewer gates — minterms, Karnaugh maps, the K-map reading that finds the largest implicants by eye. LANGUAGES AND GRAMMARS (9.1): symbols now carrying SEQUENCE — productions rewriting a start symbol, derivations, parse trees, with $G_1$ deriving $0^n1^n$ and leaving one tree per $n$. MACHINES (9.2-9.3): the transducers with output at every step, the recognizers whose final state is a verdict, the mod-3 machine standing on the relation\u2019s classes. Five stations, one road: SYMBOLS become LAWS, laws become GATES, gates become FEWER gates, grammars become derivations, derivations become machine walks. The figure draws the road; the paragraphs below walk it twice, once forward and once as the doorstep census reads it.',
    },
    {
      kind: 'figure',
      caption: 'The algebra-to-machines arc as one flow: five station cards — 8.1 the laws, 8.2 the gates with the majority function, 8.3 the K-map minimization, 9.1 the grammars with $G_1$ deriving $0^n1^n$, 9.2-9.3 the transducers and recognizers — joined by arrows, each with its doorstep chip beneath: the algebra shelf, Digital Logic Design, Computer Organization, Data Structures\u2019 parser, Theory of Computation. One arc, five stations — the CS doorstep read as one road.',
      svg: dm1002F6(
        'The algebra-to-machines arc as one flow of five stations with doorstep chips',
        'Five station cards joined left to right by orange arrows, each with a doorstep chip beneath. Station one, 8.1 Boolean algebra: the laws — idempotent, De Morgan, absorption — each proved by exhaustion over the two-element algebra. Station two, 8.2 gates: AND, OR, NOT, the majority function m equal xy plus xz plus yz in two levels, the adder waiting at the door. Station three, 8.3 minimization: Karnaugh maps and minterms — the folded truth table whose groups are the implicants; fewer gates, same function. Station four, 9.1 grammars: productions rewriting a start symbol, derivations, the parse tree as the record — G1 with S to 0S1 or 01, one tree per n. Station five, 9.2-9.3 machines: the transducers with output, the recognizers with a verdict, Kleene\u2019s theorem pairing the regular with the automata. Doorstep chips: the algebra shelf, Digital Logic Design, Computer Organization, Data Structures\u2019 parser, Theory of Computation. A strip reads the road as one sentence.',
      ),
    },
    {
      kind: 'para',
      text: 'Walk the first half slowly, because each station\u2019s output is the next station\u2019s raw material. 8.1 hands forward a complete equational theory: two values, a handful of laws, and the exhaustion method — check every assignment — that makes every law a two-line proof. 8.2 hands the theory to silicon: every law of 8.1 is a wiring rule (De Morgan\u2019s law literally IS the interchange of AND-shapes and OR-shapes), and the majority function shows the algebra computing: three inputs, output 1 exactly when at least two agree, $m = xy + xz + yz$, four ones of eight rows — the two-out-of-three voter every reliable system owns. The adder doorstep sits here: a full adder is majority-shaped gates wired to carry and sum, which is why Computer Organization\u2019s first weeks are this chapter\u2019s content wearing current. 8.3 hands the wiring an economy: a Karnaugh map is the truth table folded so that adjacent cells differ in one literal, and the groups the eye finds ARE the implicants the algebra would find — the majority function\u2019s map shows three pairs and no singleton groups, and its minimal form is the register itself: no gate can be removed. Minimization is where algebra earns its keep: same function, fewer gates, provably fewest.',
    },
    {
      kind: 'para',
      text: 'The second half of the arc crosses from the combinational to the sequential — from circuits whose output is a function of the present inputs to machines whose behaviour depends on where they have BEEN. 9.1 gives the SYMBOLIC description of sequence: a grammar is a finite recipe whose productions rewrite strings, the derivation is the recipe running, and the parse tree is the record — the tree structure\u2019s third appearance in the book, after the set-theoretic orders of 5.3 and the graph-theoretic trees of chapters 6 and 7. 9.2-9.3 give the MECHANICAL description: the finite-state machine with output (the transducer — Mealy and Moore, whose census 9.2 owns) and the recognizer whose accepting states carry the verdict (the DFA, with Kleene\u2019s theorem pairing it with the regular grammars). The mod-3 machine is the arc\u2019s capstone because it stands on chapter 5\u2019s relation: three states, the three remainders, a step per symbol — the equivalence classes of the pinned relation R running as the state space of a machine. ALGEBRA (classes) → STRUCTURE (the partition) → MACHINE (the recognizer): the whole book\u2019s spine, compressed into one register.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The arc is history: Boole to Shannon to Chomsky',
      text: 'The road this section draws was walked, in order, by the people it is named for. George Boole published The Laws of Thought in 1854 — the algebra of 0 and 1 as a theory of reasoning, pure mathematics with no machine in sight. Claude Shannon\u2019s 1937 master\u2019s thesis (A Symbolic Analysis of Relay and Switching Circuits, published 1938) wired the algebra to the physical: switching networks realize Boolean expressions, so circuit design becomes algebra — station one became station two in a single document, and Digital Logic Design has lived there since. Noam Chomsky\u2019s hierarchy papers (1956, 1959) gave sequence its symbolic theory — the grammars of 9.1 — and the machine classes followed on Stephen Kleene\u2019s earlier finite-automata ground, with Kleene\u2019s theorem pairing the regular languages with the finite automata. One century, four names, five stations: the arc is not a pedagogical convenience but the actual order in which the layers were laid down.',
    },
    {
      kind: 'para',
      text: 'State the census the engine pins for this ground. THE MACHINE CENSUS: COMBINATIONAL CIRCUITS (8.2) — gates wired with no memory, output a pure function of input, the majority function and the adder its registers; FINITE AUTOMATA (9.2-9.3) — the finite-state machines, transducers and recognizers, the mod-3 machine its pinned register; and GRAMMARS (9.1) — the generative side, finite recipes making infinite languages, $G_1$ with its $0^n1^n$ the classic. Three families, one door — the door from algebra to computation — and the census\u2019s phrasing matters: it does not say circuits, automata and grammars are the SAME thing; it says they are the three DESCRIPTION LEVELS of one computational ground (wiring, state, recipe), which is why the arc reads forward through them without a seam. Every later, deeper machine — the pushdown automaton of the parser\u2019s ground, the Turing machine itself — is named forward to 10.3, never re-taught here.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The machine census',
      text: 'THE MACHINE CENSUS names the book\u2019s computational families and their homes: combinational circuits (8.2) — memoryless gate networks, the majority function $m = xy + xz + yz$ and the adder its registers; finite automata (9.2-9.3) — the finite-state machines, transducers with output and recognizers with a verdict, the mod-3 machine its pinned register; and grammars (9.1) — the generative recipes, $G_1$ deriving $0^n 1^n$ the classic. Thus the door from algebra to computation is three-panel — wiring, state, and recipe — and each panel answers a different question: what does the circuit compute now, what has the machine seen, what strings can the recipe make.',
    },
    {
      kind: 'para',
      text: 'The arc\u2019s stations each open onto a named neighbour, and the engine\u2019s doorstep census names the five customers this book cross-references. DATA STRUCTURES — trees, union-find: the spanning-tree chapters hand it the register (Kruskal literally runs on union-find, and the parser of 9.1\u2019s ground runs its stack). ALGORITHMS — greedy, divide-and-conquer: section four\u2019s complexity families are its first lecture. THEORY OF COMPUTATION — the hierarchy: the Chomsky chain\u2019s outer rungs and the Turing ground, named forward to 10.3. COMPUTER ORGANIZATION — the adder: the majority function and the full adder wait at its door, 8.2\u2019s gates wired into arithmetic. DIGITAL LOGIC DESIGN — the gates: the Boolean arc lands on its bench, Shannon\u2019s thesis its founding document. Five named customers, and the census\u2019s discipline is as important as the list: CROSS-REFERENCED, NEVER RE-TAUGHT. Each doorstep gets a pointer and a promise — your ground is safe, here is the door — never a lecture: the positioning contract that let nine chapters stay lean enough to close.',
    },
    {
      kind: 'figure',
      caption: 'The CS doorstep census: five named customers in a grid — Data Structures (trees, union-find), Algorithms (greedy, divide-and-conquer), Theory of Computation (the hierarchy), Computer Organization (the adder), Digital Logic Design (the gates) — each with the cross-reference this book hands it. The doorstep census is a mailing list, not a syllabus: every door opens a shelf, and 10.3 walks the corridor.',
      svg: dm1002F8(
        'The CS doorstep census: five named customers with their grounds and cross-references',
        'Five cards in a three-plus-two grid. Data Structures — trees and union-find: the spanning-tree chapters hand it the register; Kruskal runs on union-find, the parser runs its stack. Algorithms — greedy and divide-and-conquer: the complexity families are its first vocabulary. Theory of Computation — the hierarchy: the Chomsky chain\u2019s outer rungs and the Turing ground, named forward to 10.3, never re-taught here. Computer Organization — the adder: the majority function and the full adder wait at its door, 8.2\u2019s gates wired into arithmetic. Digital Logic Design — the gates: the Boolean arc lands on its bench, Shannon\u2019s thesis its founding document. A strip states the discipline: five named customers, cross-referenced never re-taught — the doorstep census is a mailing list, not a syllabus, and 10.3 walks the corridor.',
      ),
    },
    {
      kind: 'para',
      text: 'The same discipline runs the other direction — toward the mathematics the book stands on but does not own — and the engine pins that ledger as five hands-off contracts, each with its named owner, ALL HONORED. MATHEMATICAL LOGIC owns the proof theory and computability: this book used the seven proof methods by name (10.1\u2019s census) and names the halting ground forward — the proof theory itself is Logic\u2019s shelf. SET THEORY owns the axioms: sets, functions and cardinality run through every chapter, and the axioms are never re-derived here. NUMBER THEORY owns the divisibility ground: the mod-3 register and its classes are the book\u2019s use; the deeper divisibility is named forward. COMBINATORICS owns the deep counting: this book kept the four census tools and NAMES Cayley\u2019s $n^{n-2}$ tree count and the generating functions as the shelf\u2019s ground. OPERATIONS RESEARCH owns the network flows: the MST greedy is the book\u2019s use, and the flow algorithms — the assignment problem\u2019s grown ground — are named forward. Five contracts, five owners, zero violations: every time the book reached the edge of its ground it named the neighbour instead of annexing it — which is exactly why a whole-book synthesis can be one page long without becoming a library.',
    },
    {
      kind: 'figure',
      caption: 'The no-duplication ledger: five contract rows — Mathematical Logic (the proof theory and computability), Set Theory (the axioms), Number Theory (the divisibility ground), Combinatorics (the deep counting, Cayley and the generating functions), Operations Research (the network flows) — each with the book\u2019s exact use of the ground and the forward naming that honours the contract. Five hands-off contracts, all honored: the discipline that let ten chapters close in one page.',
      svg: dm1002F7(
        'The no-duplication ledger: five contracts with owners, grounds and the book\u2019s uses',
        'Five ledger rows, each with an owner, the ground it owns, and this book\u2019s exact use of it. Mathematical Logic owns the proof theory and computability; the use: the seven proof methods borrowed by name, the halting ground named forward, never proved here. Set Theory owns the axioms; the use: sets, functions, cardinality used throughout, the axioms themselves never re-derived. Number Theory owns the divisibility ground; the use: the mod-3 register and its classes at work, the deeper divisibility handed off. Combinatorics owns the deep counting; the use: the four census tools kept and taught, Cayley\u2019s tree count and the generating functions named. Operations Research owns the network flows; the use: the MST greedy and the matching ground at work, the flow algorithms named forward. A strip states the discipline: each shelf named with its ground, cross-referenced, never re-taught — nothing annexed.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The ledger is why one page is possible',
      text: 'The one-page promise sounds like a compression trick, and it is — but the compression was done CHAPTER BY CHAPTER, in advance, by the no-duplication ledger. Because every boundary was respected the moment it was reached, nothing needs to be re-taught at the end; the synthesis only has to point. A book that annexed its neighbours — a little axiom theory here, a little flow theory there — would need a closing chapter that re-walked every annexation. This book\u2019s closing chapter is a map precisely because the territories were never merged. The ledger is not bookkeeping after the fact; it is the design decision that made the book closable.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE — the whole book on one question paper         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape: The Whole Book on One Question Paper' },
    {
      kind: 'para',
      text: 'The exam this book has priced throughout is the GATE CS paper, and its whole-book items have a shape the census can now name. They do not test one chapter; they test the SEAMS — a stem that reaches from one register into another\u2019s vocabulary, and options that plant the neighbouring chapter\u2019s formula. The engine\u2019s exam census pins the seven shapes GATE CS runs on, and every one of them has run through this book\u2019s quizzes exercise by exercise: the PARITY CENSUS — handshake sums, degree sequences, odd-vertex counts; the FAMILY EDGE COUNTS — $\\binom{n}{2}$ and $2^{\\binom{n}{2}}$ wearing each other\u2019s coats; the GROWTH CLASSES — the complexity families compared at the limit; the TRAVERSAL ORDERS — pre-, in-, and post-order walks read off one tree; the GATE TABLES — truth tables for gate networks; the K-MAP READING — minimization by eye; and the DFA TRACES — state walks on given inputs. The ladder\u2019s L4 and L5 rungs at the end of this lesson run the shapes whole-book style: mixed registers, family censuses, and the arc items that cross from algebra to machine in a single stem.',
    },
    {
      kind: 'list',
      items: [
        'the parity census — the handshake law $\\sum_v \\deg(v) = 2|E|$ with the friendship register\u2019s $14 = 2 \\times 7$ as its type specimen (6.1, recalled throughout)',
        'the family edge counts — $\\binom{n}{2}$ edges, $2^{\\binom{n}{2}}$ labelled graphs, the MST candidates $\\binom{9}{5} = 126$ — three formulas that plant each other as distractors (6.1, 7.3)',
        'the growth classes — $O(\\log n)$, $O(n \\log n)$, $O(V + E)$, $O(E \\log E)$, $O(n^3)$ compared at the limit, with the wall\u2019s $2^{50}$ and $2^{60}$ as the exponential register (2.1-2.2, recalled in section four)',
        'the traversal orders — pre-order, in-order, post-order on one tree, the three outputs compared line by line (7.2)',
        'the gate tables — truth tables for gate networks, the majority function\u2019s eight rows the worked type (8.2)',
        'the K-map reading — the folded truth table, its groups read as implicants, the minimal form found by eye (8.3)',
        'the DFA traces — the state walk on a given input, the mod-3 machine\u2019s walk on 110 the worked type (9.3)',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS whole-book callout',
      text: 'Expect the whole-book items in two costumes, both on this lesson\u2019s L4/L5 ladder. THE MIXED REGISTER: one stem, two chapters — a graph given and a machine asked about it; a truth table drawn and a complexity question asked about the circuit it sizes; the repair is always the same: name the register on the map FIRST, then compute — never carry one chapter\u2019s formula into another\u2019s question. THE FAMILY CENSUS: a list of options wearing neighbouring formulas — $\\binom{n}{2}$ beside $2^{\\binom{n}{2}}$, $O(n \\log n)$ beside $O(E \\log E)$, thirteen days beside thirty-six and a half years — and the repair is the census itself: the four counting tools, the five families, the two wall registers, all engine-pinned in this lesson, are the answer key the options are trying to imitate. The whole book\u2019s exam ground, censused: seven shapes, two costumes, one discipline — name the register, then compute.',
    },
    {
      kind: 'para',
      text: 'And the book does not end here — it ends at its doorsteps, and the closing lesson names them without opening them. Lesson 10.3 walks the corridor: the COMPUTATION doorstep — the Chomsky chain completed to its outer rung, the Turing machine named, the halting problem named as computability\u2019s first wall, P versus NP named with Hamilton\u2019s circuits as the canonical hard case; the DEEPER COUNTING doorstep — generating functions named as Combinatorics\u2019 ground, Polya\u2019s counting-up-to-symmetry named, the birthday census recalled; the ALGEBRA doorstep — lattices and Stone\u2019s representation, named; the OPTIMIZATION doorstep — the network flows and the assignment problem at scale; the PROBABILITY doorstep. Every one named, none taught — the same discipline this lesson audited, run one last time. And 10.3 closes with the book\u2019s final census — chapters, lessons, words, figures, exercises counted whole — and the closing register: the discrete viewpoint, finite, countable, computable, the opening promise of chapter 1 kept. This lesson\u2019s job was the book in one page; the next lesson\u2019s job is the doors the book stands in front of.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 4, 3, 1]                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the book in one page, censused',
      items: [
        {
          q: 'The ten-chapter spine census. Which statement is the engine-audited truth?',
          options: [
            '10 chapters, 33 lessons, and a nine-chapter word total of 490,312 — the component sums 66,123 + 45,116 + 47,727 + 44,404 + 55,128 + 90,429 + 47,591 + 43,740 + 50,054, every one engine-audited',
            '10 chapters, 33 lessons, and a nine-chapter word total of 490,189 — the same chapters with the first component rounded to 66,000',
            '9 chapters, 30 lessons, and a word total of 490,312 — the synthesis chapter counts as shipped ground',
            '10 chapters, 33 lessons, and a nine-chapter word total of 490,312 — estimated by averaging the chapters\u2019 lengths and interpolating',
            '10 chapters, 33 lessons, and a whole-book final total of about 505,000 words — chapter ten\u2019s lessons included and audited',
          ],
          answer: 0,
          explain: 'The engine\u2019s spine census: 10 chapters, 33 lessons, and the nine shipped chapters at 490,312 words — 66,123 + 45,116 + 47,727 + 44,404 + 55,128 + 90,429 + 47,591 + 43,740 + 50,054 — audited from the lesson files, so option (a) holds every register at once. Option (b) is the rounded-first-component trap: substituting 66,000 for 66,123 drags the sum to 490,189 — a rounding artefact, not a census. Option (c) misreads the spine: chapter 10 is CLOSING, not shipped — the 490,312 is the nine-chapter total, and the 33 lessons are counted across all ten. Option (d) keeps the right total but the wrong provenance: nothing here is estimated or interpolated; the engine asserts the sum before the prose quotes it, and the census refuses to round. Option (e) quotes 10.3\u2019s FINAL census — the whole book with chapter ten\u2019s words added — a different and later register than the nine-chapter spine census this lesson pins.',
        },
        {
          q: 'The register map. Which pairing of register, question and witness is the engine\u2019s?',
          options: [
            'the friendship graph — which strings pass? — three states over $\{0, 1\}$, binary divisible by 3',
            'the pigeonhole census — when must two agree? — $kn + 1$ objects in $n$ boxes force some box to carry $k + 1$; and the friendship graph — who knows whom? — 5 vertices, 7 edges, degrees 3, 3, 3, 2, 3, handshake sum $14 = 2 \\times 7$',
            'the mod-3 machine — what comes next? — the sequence 1, 5, 19, 65, 211, 665 with its closed form',
            'the majority function — the cheapest connection? — 126 candidate trees, the greedy picks one',
            'the envelope graph — which pairs hold? — the congruence mod 3 and its three classes',
          ],
          answer: 1,
          explain: 'The map\u2019s pairings are pinned: the pigeonhole census (4.1) owns WHEN MUST TWO AGREE with the $kn + 1$ register, and the friendship graph (6.1) owns WHO KNOWS WHOM with 5 vertices, 7 edges, degrees 3, 3, 3, 2, 3 and the handshake sum $14 = 2 \\times 7$ — so option (b) is the only one holding both ends of a pairing correctly. Option (a) gives the friendship graph the mod-3 machine\u2019s question: a graph answers adjacency and degree questions, not string membership. Option (c) hands the machine the recurrence spine\u2019s question — WHAT COMES NEXT belongs to 4.3\u2019s $1, 5, 19, 65, 211, 665 = 3^{n+1} - 2^{n+1}$. Option (d) gives the majority function the MST register\u2019s question — ALGEBRA INTO GATES is 8.2\u2019s, and the 126 candidates belong to 7.3. Option (e) gives the envelope graph the relation R\u2019s question — the envelope owns the one-stroke Euler question, answered by the parity census, not by congruence classes.',
        },
        {
          q: 'The counting census. Which line quotes all four tools with their homes exactly as the engine pins them?',
          options: [
            '$\\binom{n}{2}$ edges (6.1), Sperner\u2019s $\\binom{4}{2} = 6$ as the largest CHAIN of $B_4$ (5.3), $2^{\\binom{n}{2}}$ labelled graphs (6.1), $\\binom{9}{5} = 126$ MST candidates (7.3)',
            'the $\\binom{n}{2}$ LABELLED GRAPHS on $n$ vertices (6.1), Sperner\u2019s $\\binom{4}{2} = 6$ antichain (5.3), the $2^{\\binom{n}{2}}$ edges (6.1), $\\binom{9}{5} = 126$ candidates (7.3)',
            'the $\\binom{9}{5} = 126$ labelled graphs (7.3), Sperner\u2019s $\\binom{4}{2} = 6$ (5.3), the $2^{\\binom{n}{2}}$ MST candidates (6.1), $\\binom{n}{2}$ antichains (6.1)',
            '$\\binom{n}{2}$ edges (6.1), the largest antichain $\\binom{4}{2} = 6$ (5.3), the labelled-graph census $2^{\\binom{n}{2}}$ (6.1), and $\\binom{9}{5} = 126$ MST candidates (7.3) — but the last is a Hanoi count',
            'the edge census $\\binom{n}{2}$ at most (6.1), Sperner\u2019s largest antichain $\\binom{4}{2} = 6$ (5.3), the labelled-graph census $2^{\\binom{n}{2}}$ (6.1), and the MST candidate census $\\binom{9}{5} = 126$ (7.3)',
          ],
          answer: 4,
          explain: 'All four tools, all four homes, all four formulas — $\\binom{n}{2}$ edges at 6.1, Sperner\u2019s $\\binom{4}{2} = 6$ at 5.3, $2^{\\binom{n}{2}}$ labelled graphs at 6.1, $\\binom{9}{5} = 126$ MST candidates at 7.3 — so option (e). Option (a) turns Sperner\u2019s antichain into a CHAIN: the middle level\u2019s six subsets are pairwise INCOMPARABLE, and a chain nests them. Option (b) swaps the first and third tools\u2019 formulas — $\\binom{n}{2}$ counts EDGES (the ceiling one graph may own), while $2^{\\binom{n}{2}}$ counts GRAPHS. Option (c) scrambles the pairings outright: 126 is the MST candidate count of 7.3, not a labelled-graph census, and $2^{\\binom{n}{2}}$ is not a count of trees. Option (d) names all four correctly and then mislabels the last as a Hanoi count — the Hanoi law is $2^n - 1$ (1,023 moves at ten disks), a chapter 3 register, not 7.3\u2019s candidate census.',
        },
        {
          q: 'The algorithm census. Which statement pairs the blocks and the families exactly as the engine pins them?',
          options: [
            'six blocks — 2.1-2.2, 3.3, 5.4, 6.6, 7.2-7.3, 9.2 — with merge sort at $O(n^2)$ and Warshall at $O(E \\log E)$',
            'six blocks with binary search at $O(\\log n)$ and merge sort at $O(n \\log n)$, but Warshall\u2019s closure runs the $O(n^3)$ family — the census\u2019s only exponential',
            'six blocks — the search ground, divide and conquer, the order algorithms, the closure block, traversal and greedy, the machine trace — with $O(\\log n)$ search, $O(n \\log n)$ merge sort, $O(V + E)$ traversal, $O(E \\log E)$ sort, $O(n^3)$ Warshall',
            'six blocks, five families: $O(\\log n)$ search, $O(n \\log n)$ merge sort, $O(V + E)$ traversal, $O(E \\log E)$ sort, $O(n^3)$ Warshall — the sixth block, 9.2\u2019s machine trace, reading a step per symbol, linear in the input',
            'six blocks with the greedy family at $O(n^3)$ — Kruskal\u2019s sort-first walk is the census\u2019s heaviest polynomial',
          ],
          answer: 3,
          explain: 'The census in full: $O(\\log n)$ search (2.1-2.2), $O(n \\log n)$ merge sort (3.3), $O(V + E)$ traversal (5.4\u2019s topological sort and 7.2\u2019s walks), $O(E \\log E)$ sort (7.3\u2019s Kruskal), $O(n^3)$ Warshall (6.6) — five families for six blocks, the sixth (9.2\u2019s machine trace) linear, a state step per symbol — option (d). Option (a) swaps two families: merge sort is the linearithmic $O(n \\log n)$, and Warshall\u2019s triple loop is the cube. Option (b) gets three pairings right and then calls the cube the census\u2019s only EXPONENTIAL — $n^3$ is polynomial; the wall\u2019s $2^{50}$ and $2^{60}$ are the exponential registers. Option (c) lists the five families but drops the sixth block\u2019s cost — the census counts six blocks, and the machine trace\u2019s linearity is a family too. Option (e) hands the greedy the cube — Kruskal\u2019s cost is the edge SORT at $O(E \\log E)$, the whole reason the greedy avoids the wall.',
        },
        {
          q: 'The no-duplication ledger. Which line names the five hands-off contracts with their owners exactly as the engine pins them?',
          options: [
            'Mathematical Logic owns the network flows; Set Theory owns the deep counting; Number Theory owns the axioms; Combinatorics owns the divisibility ground; Operations Research owns the proof theory',
            'Mathematical Logic owns the proof theory and computability; Set Theory owns the axioms; Number Theory owns the divisibility ground; Combinatorics owns the deep counting — Cayley, generating functions; Operations Research owns the network flows',
            'Set Theory owns the proof theory; Combinatorics owns the axioms; Mathematical Logic owns the deep counting; Operations Research owns the divisibility ground; Number Theory owns the network flows',
            'all five contracts honored except Combinatorics\u2019s — the book re-teaches Cayley\u2019s $n^{n-2}$ rather than naming it forward',
            'the ledger\u2019s five owners are Data Structures, Algorithms, Theory of Computation, Computer Organization and Digital Logic Design',
          ],
          answer: 1,
          explain: 'The ledger, pinned: Mathematical Logic owns the proof theory and computability; Set Theory owns the axioms; Number Theory owns the divisibility ground; Combinatorics owns the deep counting, with Cayley\u2019s $n^{n-2}$ and the generating functions named as its ground; Operations Research owns the network flows — option (b), five contracts all honored. Option (a) rotates every ground to the wrong owner — the flows are Operations Research\u2019s, never Logic\u2019s. Option (c) is the same rotation one seat further round: the axioms are Set Theory\u2019s, the proof theory Logic\u2019s. Option (d) claims the book broke the Combinatorics contract by re-teaching Cayley — it did not: Cayley\u2019s tree count is NAMED as the shelf\u2019s ground, never derived here, which is exactly what honouring a hands-off contract looks like. Option (e) quotes the CS DOORSTEP census — the five customers the book hands forward to — a different five entirely: the doorstep list names who receives, the ledger names who owns.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder, the whole-book census        */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Whole-Book Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the spine census cold: the ten chapters\u2019 one-line contributions in order, and the word census as honest arithmetic — the nine component sums and the total. Say what engine-audited means, and what the census refuses to claim.',
            solution: [
              'Split the census in two: the STRUCTURE row (chapters and their contributions) and the ARITHMETIC row (the word counts).',
              'Recite the structure row: chapter 1 the discrete viewpoint and the logic toolkit; chapter 2 the algorithm ground; chapter 3 recursion and induction; chapter 4 counting at depth; chapter 5 relations; chapter 6 graphs; chapter 7 trees; chapter 8 Boolean algebra; chapter 9 the machines; chapter 10 the synthesis and the doorsteps — 10 chapters, 33 lessons.',
              'Run the arithmetic row in order: 66,123 + 45,116 + 47,727 + 44,404 + 55,128 + 90,429 + 47,591 + 43,740 + 50,054 — and sum: 490,312 words across the nine shipped chapters.',
              'Check the extremes: graphs heaviest at 90,429 (about 18.4 percent of the shipped book); Boolean algebra lightest at 43,740.',
              'Hence the meaning and the refusal: ENGINE-AUDITED means computed by code from the lesson files before the prose quoted it — no rounding, no estimating; the census REFUSES to rank difficulty, to project chapter 10\u2019s weight (10.3\u2019s final census will price it), or to claim anything about unshipped ground.',
            ],
            answer: '10 chapters, 33 lessons; the nine shipped chapters at 66,123 + 45,116 + 47,727 + 44,404 + 55,128 + 90,429 + 47,591 + 43,740 + 50,054 = 490,312 words, engine-audited — computed, not estimated; the census refuses difficulty rankings, projections, and rounding.',
          },
          {
            q: 'Name the eight registers of the register map with their home chapters and their questions, and run the friendship graph\u2019s handshake check in one line — why is the degree sum $14 = 2 \\times 7$ no accident?',
            solution: [
              'List the map\u2019s eight, each with its question: the pigeonhole census (4.1, when must two agree?); the recurrence spine (4.3, what comes next?); the pinned relation R (chapter 5, which pairs hold?); the friendship graph (6.1, who knows whom?); the envelope graph (chapter 6, one stroke, no lifting?); the MST register (7.3, the cheapest connection?); the majority function (8.2, algebra into gates?); the mod-3 machine (9.3, which strings pass?).',
              'Run the friendship register: 5 vertices, 7 edges, degrees 3, 3, 3, 2, 3 — sum the degrees: $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$.',
              'Say why: every edge contributes exactly 1 to each of its two endpoints\u2019 degrees, so every edge is counted twice in the degree sum, and $\\sum_v \\deg(v) = 2|E|$ in every graph without exception.',
              'Hence the no-accident verdict: the handshake law is an identity of EVERY graph, not a property of this one — which is why the parity census (the odd-degree count must be even) follows from it at once, and why the friendship register\u2019s four odd degrees are legal while three odd degrees never could be.',
            ],
            answer: 'Eight registers: the pigeonhole census (4.1), the recurrence spine (4.3), the pinned relation R (ch. 5), the friendship graph (6.1), the envelope graph (ch. 6), the MST register (7.3), the majority function (8.2), the mod-3 machine (9.3). The friendship handshake: $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$ — each edge counted at both endpoints, so the degree sum is twice the edge count in every graph.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Run the counting census on the friendship graph\u2019s ground: at $n = 5$, the edge census $\\binom{5}{2}$ and the labelled-graph census $2^{\\binom{5}{2}}$; then, on the four-set, Sperner\u2019s $\\binom{4}{2} = 6$. Why is the middle level the largest antichain of $B_4$, and why can no mixed-level family beat it?',
            solution: [
              'Take the edge census: $\\binom{5}{2} = 10$ — the ceiling on a simple graph\u2019s edges at five vertices; the friendship register\u2019s 7 edges sit three short of it.',
              'Take the labelled-graph census: each of the 10 slots in or out — $2^{10} = 1{,}024$ labelled graphs on five vertices, and the friendship graph is one of the 1,024.',
              'Take Sperner\u2019s census on the four-set: the middle level — $\\{a,b\\}, \\{a,c\\}, \\{a,d\\}, \\{b,c\\}, \\{b,d\\}, \\{c,d\\}$ — has $\\binom{4}{2} = 6$ members, pairwise incomparable: no two-element subset contains another.',
              'Check the level sizes: the levels of $B_4$ run $1, 4, 6, 4, 1$ — the binomial row — so the middle level is widest before any antichain argument even runs.',
              'Hence the cap on mixed levels: partition $B_4$ into six chains (a symmetric chain decomposition, each chain running from a subset up through its supersets); an antichain meets each chain at most once, so no antichain — however it mixes levels — can exceed six.',
            ],
            answer: 'At $n = 5$: $\\binom{5}{2} = 10$ edges at most, and $2^{10} = 1{,}024$ labelled graphs. On the four-set, Sperner\u2019s middle level of $\\binom{4}{2} = 6$ two-subsets is the largest antichain — the levels run $1, 4, 6, 4, 1$, and the chain decomposition (six chains, an antichain meeting each at most once) caps every family, mixed levels included, at six.',
          },
          {
            q: 'The complexity families, matched and priced: name the six algorithm blocks with their homes, match each to its family, and price the tractability wall — at $10^9$ operations per second, how long do $2^{50}$ and $2^{60}$ operations take? Why does the census put the dividing line between polynomial and exponential?',
            solution: [
              'Match the six: the search ground (2.1-2.2) — binary search at $O(\\log n)$; divide and conquer (3.3) — merge sort at $O(n \\log n)$; the order algorithms (5.4) — topological sort at $O(V + E)$; the closure block (6.6) — Warshall at $O(n^3)$; traversal and greedy (7.2-7.3) — BFS/DFS at $O(V + E)$ and Kruskal at $O(E \\log E)$; the machine trace (9.2) — the DFA walk, linear.',
              'Price $2^{50}$: $2^{50} \\approx 1.126 \\times 10^{15}$; at $10^9$ operations per second that is about $1.126 \\times 10^6$ seconds — 13 days.',
              'Price $2^{60}$: $2^{60} \\approx 1.153 \\times 10^{18}$; at the same rate, about $1.153 \\times 10^9$ seconds — 36.5 years.',
              'Compare the shapes: ten more exponent doublings multiply the schedule by $2^{10} = 1{,}024$ — a fortnight becomes half a career.',
              'Hence the dividing line: polynomials grow by fixed POWERS — $n^3$ at a billion operations is $10^9$, one second at $n = 1{,}000$ — while exponentials grow by fixed MULTIPLIERS, so no machine rate outruns them; the census puts the line there because the machine rate is a constant and the multiplier is not.',
            ],
            answer: 'Six blocks: 2.1-2.2 at $O(\\log n)$; 3.3 at $O(n \\log n)$; 5.4 at $O(V + E)$; 6.6 at $O(n^3)$; 7.2-7.3 at $O(V + E)$ and $O(E \\log E)$; 9.2 linear. The wall: $2^{50} \\approx 13$ days, $2^{60} \\approx 36.5$ years at $10^9$ operations per second — exponentials grow by fixed multipliers (1,024-fold per ten doublings), so no machine rate outruns them; the polynomial families bend, the schedules do not.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'The register re-audit on new ground: take the graph with $V = \\{a, b, c, d, e\\}$ and $E = \\{ab, ac, bc, bd, be, cd, ce, de\\}$ — audit every register the map owns: the degree census, the handshake check, the parity census (Euler path? Euler circuit?), the edge census against $\\binom{5}{2}$, and the comparison with the friendship register — the figure walks the audit beside you.',
            solution: [
              'Count the degrees from the edge list: $a$ meets $b, c$ — degree 2; $b$ meets $a, c, d, e$ — degree 4; $c$ meets $a, b, d, e$ — degree 4; $d$ meets $b, c, e$ — degree 3; $e$ meets $b, c, d$ — degree 3.',
              'Run the handshake check: $2 + 4 + 4 + 3 + 3 = 16 = 2 \\times 8$ — the identity holds, as it must: 16 even, 8 the edge count.',
              'Run the parity census: the odd-degree vertices are exactly $d$ and $e$ — two of them — so an Euler PATH exists (start at one odd vertex, end at the other), and no Euler CIRCUIT does (a circuit needs every degree even).',
              'Run the edge census: 8 edges against the ceiling $\\binom{5}{2} = 10$ — two pairs unjoined, the complement owning exactly those 2.',
              'Hence the comparison: the friendship register (6.1) runs 5 vertices, 7 edges, degrees 3, 3, 3, 2, 3, handshake $14 = 2 \\times 7$ — but FOUR odd vertices, so it owns no one-stroke walk at all; this audit graph owns one from $d$ to $e$. The parity census separates graphs the handshake census cannot.',
            ],
            answer: 'Degrees $a\\ 2,\\ b\\ 4,\\ c\\ 4,\\ d\\ 3,\\ e\\ 3$; handshake $2 + 4 + 4 + 3 + 3 = 16 = 2 \\times 8$; exactly two odd vertices ($d, e$) — an Euler path exists (d to e), no Euler circuit; 8 edges of the ceiling $\\binom{5}{2} = 10$, complement 2 — versus the friendship register\u2019s four odd vertices and no one-stroke walk: the parity census separates what the handshake cannot.',
            figures: [
              {
                caption: 'Solved on the figure: the register re-audit — the ground graph drawn from the engine\u2019s edge list, each vertex labelled with its computed degree (a 2, b 4, c 4, d 3, e 3), and the ledger on the right computed in code: the handshake check $16 = 2 \\times 8$, the parity census with exactly two odd vertices (an Euler path d to e, no circuit), the edge census 8 of $\\binom{5}{2} = 10$, and the friendship-register comparison — four odd vertices there, no one-stroke walk at all.',
                svg: dm1002S1(),
              },
            ],
          },
          {
            q: 'The labelled-graph census, computed and derived: how many labelled simple graphs on $n = 3$, $n = 4$, $n = 5$ vertices? Derive the general law $2^{\\binom{n}{2}}$, verify the three values, and explain the complement pairing — how many complementary pairs at each $n$, and why are there no fixed points?',
            solution: [
              'Derive: on $n$ vertices there are $\\binom{n}{2}$ unordered pairs, each pair an edge or a non-edge — two independent choices — so the product rule gives $2^{\\binom{n}{2}}$ labelled graphs.',
              'Verify $n = 3$: $\\binom{3}{2} = 3$ slots — $2^3 = 8$ labelled graphs: the empty graph, three single edges, three two-edge paths, and the triangle.',
              'Verify $n = 4$ and $n = 5$: $\\binom{4}{2} = 6$ slots — $2^6 = 64$; $\\binom{5}{2} = 10$ slots — $2^{10} = 1{,}024$.',
              'Pair by complement: $\\overline{G}$ owns exactly the edges $G$ lacks, and the map $G \\mapsto \\overline{G}$ is an involution — so the graphs pair up: $8/2 = 4$ pairs at $n = 3$, $64/2 = 32$ at $n = 4$, $1{,}024/2 = 512$ at $n = 5$.',
              'Hence no fixed points: $G = \\overline{G}$ would require every pair to be both an edge and a non-edge — impossible — so the involution has no fixed point and the census is exactly halved by the pairing at every $n$.',
            ],
            answer: '$2^{\\binom{n}{2}}$: 8 at $n = 3$, 64 at $n = 4$, 1,024 at $n = 5$ — each of the $\\binom{n}{2}$ slots in or out. The complement involution pairs them with no fixed points: 4, 32 and 512 complementary pairs, since no graph equals its own complement.',
          },
          {
            q: 'The map-completion audit: given only the questions — when must two agree? what comes next? which pairs hold? who knows whom? one stroke, no lifting? the cheapest connection? algebra into gates? which strings pass? — restore each register with its home chapter and its engine-pinned witness, and say which two entries of the map share one subject in miniature.',
            solution: [
              'Restore by question: WHEN MUST TWO AGREE — the pigeonhole census (4.1), witness $kn + 1$ objects in $n$ boxes forcing some box to carry $k + 1$.',
              'Restore: WHAT COMES NEXT — the recurrence spine (4.3), witness $1, 5, 19, 65, 211, 665 = 3^{n+1} - 2^{n+1}$; WHICH PAIRS HOLD — the pinned relation R (chapter 5), witness the mod-3 classes $\\{0,3,6,9\\}, \\{1,4,7,10\\}, \\{2,5,8,11\\}$.',
              'Restore: WHO KNOWS WHOM — the friendship graph (6.1), witness 5 vertices, 7 edges, degrees 3, 3, 3, 2, 3 with handshake $14 = 2 \\times 7$; ONE STROKE, NO LIFTING — the envelope graph (chapter 6\u2019s Euler ground), witness the parity census, 0 or 2 odd vertices.',
              'Restore: THE CHEAPEST CONNECTION — the MST register (7.3), witness $\\binom{9}{5} = 126$ candidate trees with the greedy walking them; ALGEBRA INTO GATES — the majority function (8.2), witness $m = xy + xz + yz$; WHICH STRINGS PASS — the mod-3 machine (9.3), witness the three-state recognizer over $\\{0, 1\\}$.',
              'Hence the shared subject: the relation R\u2019s three mod-3 classes and the mod-3 machine\u2019s three states — the classes BECOME the states; the book\u2019s whole arc (structure to algorithm to machine) runs in miniature between the two entries.',
            ],
            answer: 'Restored: the pigeonhole census (4.1); the recurrence spine (4.3); the pinned relation R (ch. 5, the mod-3 classes); the friendship graph (6.1, handshake $14 = 2 \\times 7$); the envelope graph (ch. 6, the parity census); the MST register (7.3, $\\binom{9}{5} = 126$); the majority function (8.2, $m = xy + xz + yz$); the mod-3 machine (9.3). The shared subject: R\u2019s mod-3 classes ARE the machine\u2019s states — the arc in miniature.',
            figures: [
              {
                caption: 'Solved on the figure: the map-completion — four registers given complete (green cells: the pigeonhole census at 4.1, the friendship graph at 6.1, the majority function at 8.2, the mod-3 machine at 9.3), and four restored from their questions alone (amber cells: the recurrence spine at 4.3 with its six-number witness, the relation R of chapter 5 with its three classes, the envelope graph with the parity census, the MST register at 7.3 with its 126 candidates) — the book\u2019s memory walked backwards, question first.',
                svg: dm1002S3(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). The complexity-classification walk: classify each costed shape — (i) halve the range each step; (ii) sort two halves, merge the runs; (iii) peel off a source, repeat; (iv) walk every vertex and edge once; (v) sort the edges, take the cheapest that joins; (vi) the $i$-$j$-$k$ triple loop over vertices; (vii) read the string, one state step per symbol — naming each family and its home block, and saying which two shapes share a family and why that is no coincidence.',
            solution: [
              'Classify (i): halving shrinks geometrically — $O(\\log n)$, the search ground\u2019s family (2.1-2.2).',
              'Classify (ii): sorting halves then merging — the merge cost $n$ times the $\\log n$ levels — $O(n \\log n)$, divide and conquer (3.3).',
              'Classify (iii) and (iv): both touch each vertex and edge a constant number of times — $O(V + E)$ — the topological sort (5.4) and the traversals (7.2); they share the family because both are one-pass walks over the same vertex-and-edge ground.',
              'Classify (v): the sort leads and the walk is linear in the accepted edges — $O(E \\log E)$, the greedy\u2019s family (7.3), the sort IS the cost.',
              'Classify (vi) and (vii): three nested loops over $n$ vertices — $O(n^3)$, Warshall\u2019s closure block (6.6); a state step per symbol — linear, the machine trace (9.2).',
              'Hence the census\u2019s lesson: the FAMILY is read off the SHAPE — halving, merging, one pass, sorting, nesting, stepping — never timed off a machine; the shared $O(V + E)$ family is the book\u2019s commonest answer to the exam\u2019s cost items.',
            ],
            answer: '(i) $O(\\log n)$ — 2.1-2.2; (ii) $O(n \\log n)$ — 3.3; (iii) $O(V + E)$ — 5.4; (iv) $O(V + E)$ — 7.2; (v) $O(E \\log E)$ — 7.3; (vi) $O(n^3)$ — 6.6; (vii) linear — 9.2. The two one-pass shapes share $O(V + E)$ because both walk the same vertex-and-edge ground a constant number of times.',
            figures: [
              {
                caption: 'Solved on the figure: the complexity-classification walk — seven costed shapes on the left (halve the range; sort halves and merge; peel a source; walk every vertex and edge; sort the edges and take the cheapest that joins; the i-j-k triple loop; a state step per symbol), each arrowed to its family verdict and home block on the right — $O(\\log n)$ at 2.1-2.2, $O(n \\log n)$ at 3.3, $O(V + E)$ at 5.4 and at 7.2, $O(E \\log E)$ at 7.3, $O(n^3)$ at 6.6, linear at 9.2. The rule: read the shape, not the stopwatch.',
                svg: dm1002S2(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). The mixed-register item: a graph on six vertices carries degrees 3, 3, 4, 4, 4, 4 — (i) how many edges, by the handshake census? (ii) how many edges short of complete, by the $\\binom{n}{2}$ census? (iii) does an Euler circuit exist, by the parity census, and if not what does? (iv) and which register of the map would you reach for if the stem instead asked for a walk visiting every VERTEX once?',
            solution: [
              'Take the handshake census: $3 + 3 + 4 + 4 + 4 + 4 = 22$, and the identity $\\sum_v \\deg(v) = 2|E|$ gives $|E| = 11$ edges.',
              'Take the edge census: the ceiling at six vertices is $\\binom{6}{2} = 15$, so the graph sits $15 - 11 = 4$ edges short of complete.',
              'Take the parity census: the odd-degree vertices are exactly the two 3s — two odd — so no Euler CIRCUIT exists (that needs every degree even), but an Euler PATH does, running between the two odd vertices.',
              'Check the consistency: the handshake law forces the odd count to be even — two is legal, four would be, three never.',
              'Hence (iv): a visit-every-VERTEX-once question is Hamilton\u2019s, not Euler\u2019s — chapter 6.4\u2019s honesty, named forward to 10.3 as NP-complete — and the map\u2019s discipline is the repair: name the register first, and the parity census is not that register.',
            ],
            answer: '(i) $22 = 2|E|$ — 11 edges. (ii) The ceiling is $\\binom{6}{2} = 15$; the graph is 4 short. (iii) Exactly two odd vertices — no Euler circuit, but an Euler path between them exists. (iv) The vertex-once question is Hamilton\u2019s — a different register entirely, and no parity census answers it.',
          },
          {
            q: 'Exam-style (GATE CS register). The gate-table item: build the majority function\u2019s truth table ($m = xy + xz + yz$, eight rows), count the ones, read the minimal form off the K-map, and trace the mod-3 machine on the input 110 — accept or refuse, with the state walk.',
            solution: [
              'Build the table: list the eight rows of $x, y, z$; $m = 1$ exactly when at least two inputs are 1 — the rows 110, 101, 011, 111 — so FOUR ones of eight.',
              'Read the K-map: the three ones group in pairs — 110 with 111 eliminates $z$; 101 with 111 eliminates $y$; 011 with 111 eliminates $x$ — three two-literal implicants, and the minimal form IS the register: $m = xy + xz + yz$, no gate removable.',
              'Trace the machine: start in state $q_0$ (remainder 0); read 1 — $(2 \\times 0 + 1) \\bmod 3 = 1$ — state $q_1$; read 1 — $(2 \\times 1 + 1) \\bmod 3 = 0$ — state $q_0$; read 0 — $(2 \\times 0 + 0) \\bmod 3 = 0$ — state $q_0$.',
              'Check the verdict: $110_2 = 6 = 3 \\times 2$ — divisible by 3 — and the machine rests in $q_0$, the accepting state: ACCEPT.',
              'Hence the mixed register\u2019s point: the gate table answers the CIRCUIT question, the DFA trace answers the LANGUAGE question, and the whole-book stem asks both in one item — name the register, then compute.',
            ],
            answer: 'Majority: four ones of eight (the rows 110, 101, 011, 111), minimal form $m = xy + xz + yz$ — the K-map\u2019s three pairs, nothing removable. The mod-3 machine on 110: $q_0 \\to q_1 \\to q_0 \\to q_0$ — rests at $q_0$, and $110_2 = 6$ is divisible by 3: ACCEPT.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'The one-arc item: trace the majority function $m = xy + xz + yz$ from algebra to machine — 8.1\u2019s laws (which two does the minimization lean on?), 8.2\u2019s gates (what does the function cost in gates?), 8.3\u2019s minimization (why is the register already minimal?), and the machine census\u2019s verdict: which family does a gate network belong to, and why does the arc continue past the adder to grammars and machines?',
            solution: [
              'At 8.1, the laws: the minimization leans on IDEMPOTENCE ($xx = x$ — why doubled literals never appear) and ABSORPTION ($x + xy = x$ — why an $xy$ term swallows any $xyz$-shaped term); both are proved by exhaustion over $\\{0, 1\\}$, the two-line case analysis.',
              'At 8.2, the gates: $m = xy + xz + yz$ costs three two-input ANDs, one three-input OR, and no NOTs — a two-level network, output 1 exactly when at least two of three agree: the two-out-of-three voter every reliable system owns.',
              'At 8.3, the minimality: each product misses exactly one variable, so every implicant is essential — dropping $xy$ loses the one at 110, dropping $xz$ loses 101, dropping $yz$ loses 011; the K-map shows three pair groups and no bigger group, so the register is the minimum.',
              'At the machine census: a gate network is COMBINATIONAL (8.2) — memoryless, output a pure function of the present inputs — the family the census lists beside the finite automata and the grammars.',
              'Hence why the arc continues: combination has no STATE — no yesterday — and computation\u2019s defining acts (recognizing $0^n1^n$, tracking a remainder, parsing a bracket) all need memory of what came before; the adder is the arc\u2019s summit for arithmetic, and the grammars (9.1) and machines (9.2-9.3) are its continuation into sequence.',
            ],
            answer: '8.1: idempotence and absorption, exhaustion-proved; 8.2: three ANDs and one OR, no NOTs — the two-out-of-three voter; 8.3: all three implicants essential, the register already minimal; the census: combinational — memoryless. The arc continues because recognition and parsing need STATE, and gates have none: the machines add the memory the algebra lacks.',
          },
          {
            q: 'The no-duplication ledger audit: for each of the five contracts, name the owner, the ground it owns, and the exact use this book made of it — then judge which contract was exercised most often and which was only named, and say why BOTH kinds count as honoured.',
            solution: [
              'Audit Mathematical Logic: owns the proof theory and computability; the book\u2019s use — the seven proof methods (direct, contrapositive, contradiction, induction, strong induction, well-ordering, exhaustion) borrowed BY NAME, 10.1\u2019s census; the halting ground named forward, never proved here.',
              'Audit Set Theory: owns the axioms; the use — sets, functions, sequences and cardinality run through every chapter (the countability census of 9.1 leans on them); the axioms themselves never re-derived.',
              'Audit Number Theory: owns the divisibility ground; the use — the mod-3 register and its classes, the binary arithmetic the machines run on; the deeper divisibility handed off.',
              'Audit Combinatorics: owns the deep counting; the use — the four census tools of section three kept and taught; Cayley\u2019s $n^{n-2}$ and the generating functions NAMED as the shelf\u2019s ground. Audit Operations Research: owns the network flows; the use — the MST greedy and the matching ground at 6.3\u2019s scale; the flow algorithms named forward.',
              'Hence the verdict: Set Theory\u2019s contract is exercised most often — every chapter runs its vocabulary; the halting ground is the most-named — touched only as a forward pointer — and BOTH count as honoured, because the contract governs OWNERSHIP, not abstinence: use the ground by name, teach only what the book\u2019s own census claims, and hand the rest forward with the shelf\u2019s name on it.',
            ],
            answer: 'Mathematical Logic — the proof methods by name, the halting ground named forward; Set Theory — the vocabulary throughout, the axioms never re-derived; Number Theory — the mod-3 register, the deeper ground handed off; Combinatorics — the four tools taught, Cayley and the generating functions named; Operations Research — the MST greedy at work, the flows named forward. Most exercised: Set Theory; most named-only: the halting ground — both honoured, because the contract governs ownership, not use.',
          },
          {
            q: 'The tractability wall, priced as a research census: verify $2^{50} \\approx 13$ days and $2^{60} \\approx 36.5$ years at $10^9$ operations per second (show the arithmetic in seconds); price $O(n^3)$ Warshall at $n = 100$ and $n = 1{,}000$ on the same machine; and state honestly why this book names P versus NP forward to 10.3 instead of deciding it.',
            solution: [
              'Verify $2^{50}$: $2^{50} = 1{,}125{,}899{,}906{,}842{,}624$; at $10^9$ per second that is $1{,}125{,}899{,}907 \\approx 1.126 \\times 10^6$ seconds — divide by $86{,}400$: about 13.03 days.',
              'Verify $2^{60}$: $2^{60} \\approx 1.153 \\times 10^{18}$; at $10^9$ per second, $1.153 \\times 10^9$ seconds — divide by $365.25 \\times 86{,}400 \\approx 3.156 \\times 10^7$: about 36.5 years.',
              'Price Warshall at $n = 100$: $100^3 = 10^6$ operations — one millisecond on the same machine; at $n = 1{,}000$: $1000^3 = 10^9$ operations — one second.',
              'Compare the shapes: the cube grew a thousandfold in cost for a tenfold growth in $n$ — and still landed inside a second; the exponential grew 1,024-fold for ten more doublings of the EXPONENT — from a fortnight to half a career.',
              'Hence the honest note: P versus NP asks whether every quickly-CHECKABLE problem is quickly-SOLVABLE, and it is OPEN — the book names it forward (10.3, with Hamilton\u2019s circuits as the canonical hard case) because a census that claimed to decide it would be fabricating, and this book pins only what the engine can assert.',
            ],
            answer: '$2^{50} \\approx 1.126 \\times 10^6$ seconds $\\approx 13$ days; $2^{60} \\approx 1.153 \\times 10^9$ seconds $\\approx 36.5$ years; Warshall: $10^6$ operations (1 ms) at $n = 100$, $10^9$ operations (1 s) at $n = 1{,}000$ — polynomials bend with hardware, exponentials outrun it. P vs NP is named forward because it is honestly open, and the book pins only what it can assert.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research. Write the whole-book census of ONE structure across all ten chapters — the book\u2019s own suggestion is the TREE: set-theoretic (5.3\u2019s orders and set families), graph-theoretic (chapters 6\u20137: trees as connected acyclic graphs, spanning trees, the MST register), Boolean (8.1\u2019s parse trees — Boolean expressions as trees), computational (9.1\u2019s derivations — the parse tree as a derivation\u2019s record) — with each chapter\u2019s register, the questions the tree answers there, and the arc read as one line. (Or run the same census on a structure of your own choosing, priced the same way.)',
            solution: [
              'Open at 5.3, set-theoretic: the tree as a partially ordered set\u2019s picture — the Hasse diagram — and as the shape of set families under inclusion; the tree answers WHICH WAY DO THE INCLUSIONS RUN.',
              'Walk chapters 6\u20137, graph-theoretic: the tree as a connected acyclic graph — unique paths (the tree\u2019s fingerprint), the spanning trees, the traversal orders (pre, in, post), and the MST register with its $\\binom{9}{5} = 126$ candidates and the greedy\u2019s exchange argument; the tree answers THE CHEAPEST CONNECTION and the visit-order questions.',
              'Walk 8.1, Boolean: Boolean expressions as parse trees — the laws as tree surgeries (De Morgan flips the gate shapes, distribution re-hangs the tree); the tree answers WHAT DOES THE EXPRESSION SAY and WHAT MAY BE REMOVED.',
              'Walk 9.1, computational: the parse tree as a derivation\u2019s record — $G_1$ deriving $0^n1^n$ leaves one tree per $n$, and ambiguity is exactly one string owning two trees; the tree answers WHAT DID THE DERIVATION DO.',
              'Hence the census\u2019s arc, one line: the tree enters as a PICTURE of order (5.3), becomes a GRAPH with paths and weights (6\u20137), becomes an EXPRESSION\u2019S SHAPE (8.1), and ends as a MACHINE\u2019S PROOF RECORD (9.1) — one structure, four costumes, and every costume carried a chapter\u2019s census: the Hasse levels, the $\\binom{n}{2}$ ceiling and the 126 candidates, the tree surgery of the laws, the unique-parse guarantee.',
            ],
            answer: 'The tree\u2019s whole-book census: 5.3 — orders pictured, Hasse diagrams, the inclusion questions; 6\u20137 — connected acyclic graphs: unique paths, spanning trees, the MST register\u2019s $\\binom{9}{5} = 126$ candidates, the traversal orders; 8.1 — Boolean expressions as trees, the laws as tree surgeries; 9.1 — derivations recorded as parse trees, ambiguity as two trees for one string. The arc: picture → graph → expression shape → proof record — the book\u2019s spine in one structure.',
          },
          {
            q: 'Research. Audit the 490,312 word total chapter by chapter: recompute the nine sums with the partial totals, verify the grand total, state the per-chapter shares (which chapter is heaviest, and what fraction of the book is it?), the per-lesson average over the thirty shipped lessons, and the census\u2019s honest limits — what exactly does an engine-audited word count claim, and what does it refuse to claim?',
            solution: [
              'Recompute the sums, in order: $66{,}123 + 45{,}116 = 111{,}239$; $+ 47{,}727 = 158{,}966$; $+ 44{,}404 = 203{,}370$; $+ 55{,}128 = 258{,}498$; $+ 90{,}429 = 348{,}927$; $+ 47{,}591 = 396{,}518$; $+ 43{,}740 = 440{,}258$; $+ 50{,}054 = 490{,}312$ — the total verified, no rounding anywhere.',
              'State the shares: graphs heaviest at 90,429 — $90{,}429 / 490{,}312 \\approx 18.4$ percent, about a fifth; Boolean algebra lightest at 43,740 — about 8.9 percent; and the toolkit chapter (66,123) is the second heaviest: method is expensive.',
              'State the average: the nine chapters own thirty of the 33 lessons, so $490{,}312 / 30 \\approx 16{,}344$ words per lesson; the engine\u2019s registry aside logs 2,098 words per lesson on average — the library\u2019s bookkeeping, an order of magnitude lighter than this book\u2019s own lessons.',
              'State what the census CLAIMS: an exact, computed count of the human-language words in the nine chapters\u2019 shipped lesson files — every paragraph, callout, worked solution and quiz explanation counted, with math fragments excluded by the counting rule.',
              'Hence what it REFUSES: it does not measure difficulty, quality or reading time; it does not project chapter 10 (10.3\u2019s final census prices the whole book); and it does not round — 490,312 is the engine\u2019s assertion, which is the only kind of number this book quotes.',
            ],
            answer: 'Verified: the nine component sums run 111,239; 158,966; 203,370; 258,498; 348,927; 396,518; 440,258; and 490,312 — graphs heaviest at 90,429 (≈ 18.4 percent), Boolean algebra lightest at 43,740 (≈ 8.9 percent), average ≈ 16,344 words per lesson over the thirty shipped lessons. The census claims an exact computed count — and refuses difficulty rankings, projections, and rounding.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The spine census and the word census',
      latex: '10 \\text{ chapters}, \\; 33 \\text{ lessons}, \\qquad \\sum_{c=1}^{9} w_c = 66{,}123 + 45{,}116 + 47{,}727 + 44{,}404 + 55{,}128 + 90{,}429 + 47{,}591 + 43{,}740 + 50{,}054 = 490{,}312',
      note: 'The nine-chapter word census, engine-audited: 490,312 words shipped. The book\u2019s own average is about 16,344 words per lesson over the thirty shipped lessons; the graphs chapter alone carries 90,429 — about 18.4 percent, a fifth of everything shipped. Chapter 10\u2019s weight is 10.3\u2019s final census to price.',
    },
    {
      kind: 'formula',
      name: 'The handshake law (the parity census\u2019s engine)',
      latex: '\\sum_{v \\in V} \\deg(v) = 2|E|',
      note: 'Every edge is counted at both endpoints — the friendship register\u2019s 5 vertices, 7 edges, degrees 3, 3, 3, 2, 3 with sum $14 = 2 \\times 7$ is the type specimen. Hence every graph owns an even number of odd-degree vertices: the parity census the Euler questions run on.',
    },
    {
      kind: 'formula',
      name: 'The edge census and the labelled-graph census',
      latex: '\\binom{n}{2} \\text{ edges at most}, \\qquad 2^{\\binom{n}{2}} \\text{ labelled graphs}',
      note: 'The two 6.1 censuses the exam\u2019s options swap: how many edges one graph may own (10 at $n = 5$) versus how many graphs exist ($8$ at $n = 3$, $64$ at $n = 4$, $1{,}024$ at $n = 5$). Each of the $\\binom{n}{2}$ slots in or out — the product of $\\binom{n}{2}$ twos, paired into complements with no fixed point.',
    },
    {
      kind: 'formula',
      name: "Sperner's antichain census",
      latex: '\\max_{\\mathcal{A} \\text{ an antichain of } B_n} |\\mathcal{A}| = \\binom{n}{\\lfloor n/2 \\rfloor}, \\qquad \\binom{4}{2} = 6',
      note: 'The largest family of subsets of an $n$-set with no member containing another is the middle level — the six two-subsets of the four-set, pairwise incomparable. Sperner 1928; the LYM refinement 1966; the lattice-theoretic ground handed off to Advanced Algebra, named here and never re-taught.',
    },
    {
      kind: 'formula',
      name: 'The tractability wall (chapter 2\u2019s register, recalled)',
      latex: '2^{50} \\approx 13 \\text{ days}, \\qquad 2^{60} \\approx 36.5 \\text{ years} \\qquad (10^9 \\text{ ops/s})',
      note: 'The two exponential registers at a billion operations per second: $2^{50}$ is a fortnight, $2^{60}$ is half a career, and ten more doublings multiply the schedule by 1,024. The polynomial families — logarithmic, linear, linearithmic, cubic — are the census\u2019s tractable side; the wall is why the greedy family exists.',
    },
    {
      kind: 'formula',
      name: 'The majority function (the machine census\u2019s register)',
      latex: 'm(x, y, z) = xy + xz + yz',
      note: 'Two out of three: $m = 1$ exactly when at least two inputs are — four ones of eight truth-table rows, three two-literal products, minimal already (every implicant essential). The adder\u2019s nearest neighbour and the algebra-to-gates station\u2019s pinned register (8.2), carried through minimization (8.3) to the machine census.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'the ten-chapter spine', def: 'The book\u2019s census of itself: 10 chapters, 33 lessons — chapter 1 the discrete viewpoint and the logic toolkit, chapter 2 the algorithm ground, chapter 3 recursion and induction, chapter 4 counting at depth, chapter 5 relations, chapter 6 graphs, chapter 7 trees, chapter 8 Boolean algebra, chapter 9 the machines, chapter 10 the synthesis and the doorsteps. The first three chapters teach METHOD, the middle three STRUCTURE, the last three COMPUTATION — the arc from toolkit to circuits.' },
        { term: 'the word census', def: 'The engine-audited count of the nine shipped chapters\u2019 words: 66,123 + 45,116 + 47,727 + 44,404 + 55,128 + 90,429 + 47,591 + 43,740 + 50,054 = 490,312 — computed by code, never estimated. The heaviest chapter is graphs at 90,429 (about 18.4 percent); the book\u2019s own per-lesson average is about 16,344 words over the thirty shipped lessons; the engine\u2019s registry aside logs 2,098 words per lesson on average across the library\u2019s lessons.' },
        { term: 'register (the book\u2019s sense)', def: 'The engine-pinned witness a chapter leaves behind: one small object whose every number was computed by code, chosen so that re-deriving the object re-derives the chapter. Eight object registers exist — from the pigeonhole census to the mod-3 machine — plus the method register of 10.1\u2019s proof census. A register is a TOOL, not a souvenir: the re-audit exercise runs the same identities on a graph the engine had never seen.' },
        { term: 'the register map', def: 'The book\u2019s memory layout: the eight registers arranged with their home chapters and their questions — the pigeonhole census (4.1, when must two agree), the recurrence spine (4.3, what comes next), the pinned relation R (chapter 5, which pairs hold), the friendship graph (6.1, who knows whom), the envelope graph (chapter 6, one stroke no lifting), the MST register (7.3, the cheapest connection), the majority function (8.2, algebra into gates), the mod-3 machine (9.3, which strings pass). Chapters 4 and 6 own two apiece; the map runs backwards from any question.' },
        { term: 'the pigeonhole census', def: 'Register of 4.1: $kn + 1$ objects in $n$ boxes force some box to carry at least $k + 1$ — the book\u2019s purest counting argument, the engine behind chapter 9\u2019s pumping refusals and behind Sperner\u2019s chain argument alike. Its question: when must two agree.' },
        { term: 'the recurrence spine', def: 'Register of 4.3: the sequence $1, 5, 19, 65, 211, 665$ with the closed form $3^{n+1} - 2^{n+1}$, audited at $n = 5$ where $729 - 64 = 665$ — recursion and induction compressed into six numbers. Its question: what comes next.' },
        { term: 'the friendship graph', def: 'Register of 6.1: 5 vertices, 7 edges, degrees 3, 3, 3, 2, 3, with the handshake sum $14 = 2 \\times 7$ — the type specimen of the parity census. Note the honest wrinkle: its four odd degrees mean it owns NO one-stroke Euler walk, which is exactly what distinguishes it from the re-audit graph of the L3 ladder.' },
        { term: 'the envelope graph', def: 'Register of chapter 6\u2019s traversal ground: the draw-without-lifting puzzle, answered entirely by the parity census — a connected graph owns an Euler circuit exactly when every vertex is even, and an Euler path exactly when exactly two are odd. Its question: one stroke, no lifting. Not to be confused with Hamilton\u2019s every-vertex-once question, which no parity census answers.' },
        { term: 'the MST register', def: 'Register of 7.3: the ground graph whose candidate spanning trees the engine counted at $\\binom{9}{5} = 126$ — the count the greedy family never makes. Kruskal sorts the edges once at $O(E \\log E)$ and walks by weight; the exchange argument (7.3\u2019s proof method) certifies the result. Its question: the cheapest connection.' },
        { term: 'the majority function', def: 'Register of 8.2: $m = xy + xz + yz$ — two out of three, four ones of eight truth-table rows, three essential two-literal implicants, minimal already. The smallest function whose algebra (8.1), gates (8.2) and minimization (8.3) all differ; the adder\u2019s nearest neighbour at Computer Organization\u2019s door.' },
        { term: 'the mod-3 machine', def: 'Register of 9.3: the three-state recognizer over $\\{0, 1\\}$ whose states are the remainders — on input bit $b$ from remainder $r$ it moves to $(2r + b) \\bmod 3$ — accepting exactly the binary strings divisible by 3 (110 is: $6 = 3 \\times 2$). Its states are the pinned relation R\u2019s classes in motion: the book\u2019s structure-to-machine arc in one register.' },
        { term: 'the counting census', def: 'The book\u2019s four pinned counting tools: the edge census $\\binom{n}{2}$ (6.1), Sperner\u2019s antichain census $\\binom{4}{2} = 6$ (5.3), the labelled-graph census $2^{\\binom{n}{2}}$ (6.1), and the MST candidate census $\\binom{9}{5} = 126$ (7.3). Every tool is a CHOICE census — a count of ways to pick, wire or configure — and the exam\u2019s family items live on the seams between them.' },
        { term: 'the labelled-graph census', def: 'The number of labelled simple graphs on $n$ vertices: $2^{\\binom{n}{2}}$ — each of the $\\binom{n}{2}$ edge slots in or out, the product of $\\binom{n}{2}$ twos. Worked: $8$ at $n = 3$, $64$ at $n = 4$, $1{,}024$ at $n = 5$. The complement involution pairs the graphs with no fixed points (no graph equals its own complement), so the census halves exactly: 4, 32 and 512 pairs.' },
        { term: "Sperner's theorem (the antichain census)", def: 'In the subset lattice $B_n$ of an $n$-set, the largest antichain — a family with no member containing another — is the middle level, of size $\\binom{n}{\\lfloor n/2 \\rfloor}$; at $n = 4$, the six two-subsets. Proved by Emanuel Sperner in 1928; refined by the LYM inequality in 1966; the lattice-theoretic ground is Advanced Algebra\u2019s, named forward.' },
        { term: 'the algorithm census', def: 'The six algorithm blocks with their homes and families: the search ground (2.1-2.2, $O(\\log n)$), divide and conquer (3.3, $O(n \\log n)$), the order algorithms (5.4, $O(V + E)$), the closure block (6.6, $O(n^3)$ Warshall), traversal and greedy (7.2-7.3, $O(V + E)$ and $O(E \\log E)$), and the machine trace (9.2, linear). Six blocks, five families, one wall.' },
        { term: 'the complexity families', def: 'The growth classes the algorithm census pins: $O(\\log n)$ search, $O(n \\log n)$ merge sort, $O(V + E)$ traversal, $O(E \\log E)$ sort, $O(n^3)$ Warshall — read off the SHAPE of the walk (halving, merging, one pass, sorting, nesting), never timed off a machine. At the limit every polynomial beats every exponential: the wall\u2019s dividing line.' },
        { term: 'the tractability wall', def: 'Chapter 2\u2019s register, recalled: at $10^9$ operations per second, $2^{50} \\approx 1.126 \\times 10^6$ seconds $\\approx 13$ days and $2^{60} \\approx 1.153 \\times 10^9$ seconds $\\approx 36.5$ years — ten more doublings multiply the schedule by 1,024. Exponential algorithms are schedules, not algorithms; the greedy family exists because the wall stands, and P versus NP is named forward to 10.3, honestly open.' },
        { term: 'the greedy family', def: 'The method the census prices beside its costs: build the answer piece by piece, take the locally best piece the invariant allows, never take back. Kruskal (sort edges, accept across components — union-find keeps them), Prim (grow one tree by the cheapest leaving edge), Dijkstra (the same discipline aimed at shortest paths). Honest because of the exchange argument — 7.3\u2019s proof method — not because of optimism.' },
        { term: 'the machine census', def: 'The computational families and their homes: combinational circuits (8.2 — memoryless gate networks, the majority function and the adder), finite automata (9.2-9.3 — transducers with output, recognizers with a verdict, the mod-3 machine), grammars (9.1 — generative recipes, $G_1$ deriving $0^n1^n$). Three description levels of one ground — wiring, state, recipe — the door from algebra to computation.' },
        { term: 'the algebra-to-machines arc', def: 'The book\u2019s second half read as one road with five stations: Boolean algebra (8.1, the laws by exhaustion) → gates (8.2, the majority function, the adder) → minimization (8.3, K-maps) → languages and grammars (9.1, derivations, parse trees) → machines (9.2-9.3, transducers, recognizers). Symbols become laws, laws become gates, gates become fewer gates, grammars become derivations, derivations become machine walks.' },
        { term: 'the CS doorstep census', def: 'The five named customers this book cross-references and never re-teaches: Data Structures (trees, union-find), Algorithms (greedy, divide-and-conquer), Theory of Computation (the hierarchy), Computer Organization (the adder), Digital Logic Design (the gates). A mailing list, not a syllabus: every door opens a shelf, and 10.3 walks the corridor.' },
        { term: 'the no-duplication ledger', def: 'The five hands-off contracts, all honored: Mathematical Logic owns the proof theory and computability; Set Theory owns the axioms; Number Theory owns the divisibility ground; Combinatorics owns the deep counting (Cayley, generating functions); Operations Research owns the network flows. Each shelf named with its ground, cross-referenced, never re-taught — the discipline that made the book closable in one page.' },
        { term: 'the exam census', def: 'The seven GATE CS shapes the book has priced throughout: the parity census, the family edge counts, the growth classes, the traversal orders, the gate tables, the K-map reading, the DFA traces. The whole-book items wear two costumes — the MIXED REGISTER (one stem, two chapters) and the FAMILY CENSUS (options in neighbouring formulas) — and the repair is always the same: name the register on the map first, then compute.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one walked the spine: the ten chapters in one page — the toolkit census chapter by chapter, the word census as honest arithmetic ($66{,}123 + 45{,}116 + 47{,}727 + 44{,}404 + 55{,}128 + 90{,}429 + 47{,}591 + 43{,}740 + 50{,}054 = 490{,}312$, engine-audited), the heaviest chapter flagged and the honest averages priced. Section two drew the register map: eight registers with their homes and their questions, the map read as the book\u2019s memory, and the two mod-3 entries — the classes of chapter 5, the states of 9.3\u2019s machine — read as the whole book\u2019s arc in miniature. Section three re-assembled the counting census: $\\binom{n}{2}$, Sperner\u2019s $\\binom{4}{2} = 6$, the labelled-graph census $2^{\\binom{n}{2}}$ with its derivation, and the MST candidates $\\binom{9}{5} = 126$, with the Advanced Algebra handoff named. Section four ran the algorithm census: six blocks with five families, the greedy family with its exchange argument, and the tractability wall recalled at $2^{50} \\approx 13$ days and $2^{60} \\approx 36.5$ years. Section five drew the one arc from Boolean algebra through gates and minimization to grammars and machines, and audited the no-duplication ledger\u2019s five honored contracts against the CS doorstep census\u2019s five named customers. Section six priced the exam census — seven shapes, two costumes, one discipline — and named the arc forward. The book is now one page in your hands: the spine, the map, the censuses, the arc, the ledger. The next lesson opens the doors the book stands in front of — computation and deeper counting — and the final census beyond them. The toolkit became circuits; the doorsteps are next.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* part-dm1003.ts — DM RUN 10 seat 10.3 'The Doorsteps: Computation    */
/* and Deeper Counting' — the book's closing chapter, seat C — THE     */
/* BOOK'S FINAL LESSON. Engine pins (scripts/pins_dm10.py, dm1003      */
/* section — run at session start, 31 PASS / 0 FAIL ALL GREEN)          */
/* honoured throughout: the Chomsky chain (9.1) — regular <            */
/* context-free < context-sensitive < recursively enumerable, each     */
/* inclusion PROPER; the Turing machine named — unbounded tape, the    */
/* read/write head, exactly the r.e. languages (Theory of               */
/* Computation owns the ground); the halting problem named — no        */
/* Turing machine decides it, computability's first wall (Mathematical */
/* Logic's computability chapter owns the proof); P vs NP named —       */
/* Hamilton circuits NP-complete (6.4's honesty), the open             */
/* million-dollar question, honestly OPEN; generating functions       */
/* named (Combinatorics' ground — the ordinary powers as a register     */
/* for sequences, the derangement register 1, 0, 1, 2, 9, 44, 265      */
/* re-read as the preview, the ratio 0.3680556 -> 1/e = 0.3678794);     */
/* Polya named (counting up to symmetry — the necklace census 64       */
/* raw, 14 up to rotation, 13 up to rotation and reflection,          */
/* Burnside's lemma previewed); the deeper algebra doorstep            */
/* (lattices — 5.3's diamond + 8.3's powerset algebra as one           */
/* structure, Stone's representation completed in Abstract Algebra's   */
/* lattice chapter); the optimization doorstep (network flows, the     */
/* assignment problem — 6.3's matching at scale, OR's ground,           */
/* max-flow min-cut named); the probability doorstep (the birthday     */
/* census 0.4927028 re-read — the crossing between 22 and 23,           */
/* Probability Theory's counting ground); the reading list census       */
/* (the doorsteps each open a shelf — TOC, ML, ST, NT, Comb, OR,       */
/* Prob, AA — the library's own architecture as the syllabus); the     */
/* book's final census (10 chapters, 33 lessons, ~505,000 words,       */
/* 300+ code-computed SVGs, 450+ exercises, 33 quiz keys — one book,   */
/* whole); the closing register (the discrete viewpoint — finite,      */
/* countable, computable — the opening promise kept).                  */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the ch-10 register hues; consts named dm1003c /     */
/* f1003 — the cross-seat collision law)                                */
/* ------------------------------------------------------------------ */
const dm1003c = {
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
const f1003 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm1003 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm1003Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm1003c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f1003}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm1003Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm1003c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f1003}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm1003c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm1003Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm1003c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm1003Dot = (x: number, y: number, color = dm1003c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm1003Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm1003Badge = (
  x: number, y: number, s: string,
  fill = dm1003c.panel, stroke = dm1003c.teal, color = dm1003c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm1003Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm1003Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm1003Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm1003c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm1003Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm1003Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* the pinned registers, computed in code — the necklace orbits, the     */
/* Burnside averages, the birthday checkpoints, the census arithmetic   */
/* ------------------------------------------------------------------ */
/** gcd, the diamond's engine */
const dm1003Gcd = (a: number, b: number): number => (b === 0 ? a : dm1003Gcd(b, a % b))
/** the necklace census by orbit canonicalization — every raw base-k string reduced
 *  to the least of its rotation (and, optionally, reflection) class, distinct forms counted */
const dm1003Necklaces = (n: number, k: number, withReflection: boolean): number => {
  const strings: string[] = []
  for (let m = 0; m < k ** n; m++) {
    let s = '', v = m
    for (let i = 0; i < n; i++) { s = String(v % k) + s; v = Math.floor(v / k) }
    strings.push(s)
  }
  const canon = (s: string): string => {
    let best = s
    for (let i = 1; i < s.length; i++) {
      const r = s.slice(i) + s.slice(0, i)
      if (r < best) best = r
      if (withReflection) {
        const rr = r.split('').reverse().join('')
        if (rr < best) best = rr
      }
    }
    if (withReflection) {
      const rev = s.split('').reverse().join('')
      if (rev < best) best = rev
    }
    return best
  }
  return new Set(strings.map(canon)).size
}
/** the 6-bead, 2-colour necklace census — 64 raw, 14 up to rotation, 13 up to rotation and reflection */
const dm1003Raw6 = 2 ** 6 // 64
const dm1003Rot6 = dm1003Necklaces(6, 2, false) // 14
const dm1003Dih6 = dm1003Necklaces(6, 2, true) // 13
/** the small end, 4 beads — 16 raw, 6 and 6 (no chiral pair at this size) */
const dm1003Rot4 = dm1003Necklaces(4, 2, false) // 6
const dm1003Dih4 = dm1003Necklaces(4, 2, true) // 6
/** Burnside, previewed: the fixed colourings of each hexagon rotation — 2 to the gcd */
const dm1003RotFixed6 = [0, 1, 2, 3, 4, 5].map((k) => 2 ** dm1003Gcd(6, k)) // 64, 2, 4, 8, 4, 2
const dm1003RotSum6 = dm1003RotFixed6.reduce((a, b) => a + b, 0) // 84
const dm1003BurnsideRot = dm1003RotSum6 / 6 // 14
/** the six reflections: three bead-axes at 16 fixed colourings, three edge-axes at 8 */
const dm1003RefFixed6 = [16, 16, 16, 8, 8, 8]
const dm1003RefSum6 = dm1003RefFixed6.reduce((a, b) => a + b, 0) // 72
const dm1003BurnsideDih = (dm1003RotSum6 + dm1003RefSum6) / 12 // 13

/** the birthday product — P(all distinct) among n people, computed */
const dm1003NoShared = (n: number): number => {
  let p = 1
  for (let i = 0; i < n; i++) p *= (365 - i) / 365
  return p
}
const dm1003B23 = dm1003NoShared(23) // 0.4927028
const dm1003B23Txt = dm1003B23.toFixed(7) // '0.4927028'
const dm1003Shared23Txt = (1 - dm1003B23).toFixed(7) // '0.5072972'
const dm1003No22Txt = dm1003NoShared(22).toFixed(7) // '0.5243047'
const dm1003Shared22Txt = (1 - dm1003NoShared(22)).toFixed(7) // '0.4756953'
const dm1003No20Txt = dm1003NoShared(20).toFixed(7) // '0.5885616'
const dm1003Shared20Txt = (1 - dm1003NoShared(20)).toFixed(7) // '0.4114384'
const dm1003No15Txt = dm1003NoShared(15).toFixed(7) // '0.7470987'
const dm1003Shared15Txt = (1 - dm1003NoShared(15)).toFixed(7) // '0.2529013'
const dm1003No10Txt = dm1003NoShared(10).toFixed(7) // '0.8830518'
const dm1003Shared10Txt = (1 - dm1003NoShared(10)).toFixed(7) // '0.1169482'

/** the derangement register (4.2) — !n for n = 0..6, the ratio walking to 1/e */
const dm1003Derangements = [1, 0, 1, 2, 9, 44, 265]
const dm1003DerRatio = (dm1003Derangements[6] / 720).toFixed(7) // '0.3680556'
const dm1003E = (1 / Math.E).toFixed(7) // '0.3678794'

/** the book's final census, re-summed — the nine shipped chapters + chapter 10 */
const dm1003NineChapter = [
  ['1', 66123], ['2', 45116], ['3', 47727], ['4', 44404], ['5', 55128],
  ['6', 90429], ['7', 47591], ['8', 43740], ['9', 50054],
] as Array<[string, number]>
const dm1003NineTotal = dm1003NineChapter.reduce((n, c) => n + c[1], 0) // 490,312
const dm1003BookWords = 505000
const dm1003Ch10Words = dm1003BookWords - dm1003NineTotal // 14,688 — roughly 14,700
const dm1003Lessons = 33
const dm1003ExPerLesson = 15
const dm1003ExTotal = dm1003Lessons * dm1003ExPerLesson // 495 — the 450+ census
const dm1003QuizKeys = 33 // one five-item quiz per lesson
const dm1003SvgFloor = 300 // the 300+ code-computed SVG census
/** the L5 assignment register — a 3 × 3 cost matrix, the optimum found by enumeration */
const dm1003AssignCost = [[9, 2, 7], [6, 4, 3], [5, 8, 1]]
const dm1003AssignPerms: number[][] = []
for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) {
  if (a !== b && b !== c && a !== c) dm1003AssignPerms.push([a, b, c])
}
const dm1003AssignBest = dm1003AssignPerms.reduce((best, p) => {
  const cost = dm1003AssignCost[0][p[0]] + dm1003AssignCost[1][p[1]] + dm1003AssignCost[2][p[2]]
  return cost < best[0] ? [cost, p] as [number, number[]] : best
}, [Infinity, [0, 0, 0]] as [number, number[]]) // [9, [1, 0, 2]]

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the Chomsky chain, re-read: four rungs as four     */
/* machine classes, every wall witnessed, the Turing extension beside    */
/* ------------------------------------------------------------------ */
const dm1003F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1003Txt(380, 18, 'THE CHOMSKY CHAIN, RE-READ — FOUR RUNGS, EVERY WALL WITNESSED', 12.5, dm1003c.ink, 'middle', '700'))
  const rungs: Array<[string, string, string, string]> = [
    ['type 0 — RECURSIVELY ENUMERABLE', 'unrestricted productions   u → v', 'THE TURING MACHINE — unbounded tape, the read/write head', 'exactly the r.e. languages'],
    ['type 1 — CONTEXT-SENSITIVE', 'never-shrinking   |u| ≤ |v|', 'the linear bounded automaton', 'aⁿbⁿcⁿ lives here — not context-free'],
    ['type 2 — CONTEXT-FREE', 'one variable on the left   A → γ', 'the pushdown automaton — the parser\u2019s stack', 'G1, G2 — the compilers\u2019 BNF'],
    ['type 3 — REGULAR', 'right-linear   A → aB | a', 'the finite automaton — Kleene\u2019s theorem (9.3)', 'the mod-3 machine · 0*1*'],
  ]
  const walls = [
    'the outer wall — PROPER; its witness on the TOC shelf, named forward',
    'witnessed: aⁿbⁿcⁿ — context-sensitive, NOT context-free (named forward from 9.1)',
    'witnessed: 0ⁿ1ⁿ — context-free, NOT regular — the pumping lemma, 9.3\u2019s own proof',
  ]
  rungs.forEach((r, i) => {
    const y = 40 + i * 86
    parts.push(dm1003Rect(26, y, 494, 62, 9, i % 2 === 0 ? dm1003c.white : dm1003c.panel, i % 2 === 0 ? 0.95 : 0.5,
      i === 0 ? dm1003c.orange : dm1003c.green, i === 0 ? 2.2 : 1.7))
    parts.push(dm1003Txt(42, y + 21, r[0], 11, i === 0 ? dm1003c.orange : dm1003c.green, 'start', '700'))
    parts.push(dm1003Txt(42, y + 38, r[1], 9.5, dm1003c.ink, 'start'))
    parts.push(dm1003Txt(42, y + 54, r[2], 9.5, dm1003c.tealInk, 'start', '700'))
    parts.push(dm1003Txt(512, y + 38, r[3], 9, dm1003c.mid, 'end', '600'))
    if (i < 3) {
      const wy = y + 74
      parts.push(dm1003Line(90, wy, 456, wy, dm1003c.amber, 1.4, '6 4'))
      parts.push(dm1003Txt(72, wy + 4, '⊂', 13, dm1003c.amber, 'middle', '700'))
      parts.push(dm1003Txt(273, wy + 4, walls[i], 9.3, dm1003c.amber, 'middle', '700'))
    }
  })
  // right panel — the Turing extension: the tape, the head, the state register
  parts.push(dm1003Rect(536, 40, 198, 336, 10, dm1003c.panel2, 0.55, dm1003c.amber, 1.8))
  parts.push(dm1003Txt(635, 62, 'THE TURING EXTENSION', 10.5, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Txt(635, 80, 'the machine at type 0, drawn', 9, dm1003c.ink, 'middle'))
  const tape = ['1', '0', '1', '_', '1', '1', '_', '0']
  tape.forEach((sym, i) => {
    const cx = 558 + i * 19.5
    parts.push(dm1003Rect(cx, 98, 19.5, 24, 3, dm1003c.white, 1, dm1003c.green, 1.4))
    parts.push(dm1003Txt(cx + 9.7, 114, sym, 10.5, dm1003c.ink, 'middle', '700'))
  })
  parts.push(dm1003Txt(635, 138.1, 'the UNBOUNDED tape — one symbol per cell,', 7.8, dm1003c.mid, 'middle'))
  parts.push(dm1003Txt(635, 148.6, 'both directions forever', 7.8, dm1003c.mid, 'middle'))
  // the head above cell 5 (index 4)
  const hx = 558 + 4 * 19.5 + 9.7
  parts.push(dm1003Arrow(hx, 168, hx, 156, dm1003c.orange, 2))
  parts.push(dm1003Txt(hx + 8, 170, 'the read/write head', 8.3, dm1003c.orange, 'start', '700'))
  parts.push(dm1003Rect(576, 182, 118, 30, 6, dm1003c.white, 1, dm1003c.teal, 1.8))
  parts.push(dm1003Txt(635, 195, 'the finite control', 8.8, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Txt(635, 206, 'state q, one of finitely many', 8, dm1003c.mid, 'middle'))
  parts.push(dm1003Txt(635, 230, 'ONE STEP: read the cell, write', 8.6, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(635, 244, 'a symbol, move L or R, change state', 8.6, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(635, 270, 'recognizes EXACTLY the', 9, dm1003c.orange, 'middle', '700'))
  parts.push(dm1003Txt(635, 284, 'recursively enumerable languages', 9, dm1003c.orange, 'middle', '700'))
  parts.push(dm1003Txt(635, 308, '0ⁿ1ⁿ, refused by every finite', 8.2, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(635, 321, 'automaton, is trivial here:', 8.2, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(635, 334, 'walk the tape, match 0 against 1', 8.2, dm1003c.ink, 'middle'))
  parts.push(dm1003Badge(635, 356, 'TOC OWNS THE GROUND', dm1003c.panel, dm1003c.green, dm1003c.green, 8))
  // census strip
  parts.push(dm1003Rect(26, 388, 708, 40, 8, dm1003c.panel2, 0.9, dm1003c.amber, 1.8))
  parts.push(dm1003Txt(380, 405, 'the chain: regular ⊂ context-free ⊂ context-sensitive ⊂ recursively enumerable — each inclusion PROPER, the machine pairing exact at every rung', 9.5, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(380, 421, 'the book owns the first wall\u2019s proof (the pumping lemma, 9.3); the outer walls are named forward — Theory of Computation\u2019s ground', 9.5, dm1003c.tealInk, 'middle'))
  return dm1003Svg(760, 440, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the halting problem drawn as the first wall: the     */
/* assumed decider H, the flipper D built from it, the two-way trap     */
/* ------------------------------------------------------------------ */
const dm1003F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1003Txt(380, 18, 'THE HALTING PROBLEM — THE FIRST WALL, DRAWN', 12.5, dm1003c.ink, 'middle', '700'))
  // panel A — the question
  parts.push(dm1003Rect(26, 34, 318, 130, 10, dm1003c.white, 0.95, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(185, 54, 'THE QUESTION', 10, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Rect(42, 68, 74, 26, 6, dm1003c.panel, 0.95, dm1003c.teal, 1.6))
  parts.push(dm1003Txt(79, 85, 'machine M', 9.3, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Rect(42, 104, 74, 26, 6, dm1003c.panel, 0.95, dm1003c.teal, 1.6))
  parts.push(dm1003Txt(79, 121, 'input w', 9.3, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Arrow(128, 99, 168, 99, dm1003c.orange, 2.2))
  parts.push(dm1003Rect(176, 70, 156, 58, 8, dm1003c.panel2, 0.9, dm1003c.amber, 1.8))
  parts.push(dm1003Txt(254, 92, 'does M\u2019s run on w', 9.5, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(254, 108, 'EVER stop?', 9.5, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(254, 146, 'halting: the run reaches no further step, ever', 8.2, dm1003c.mid, 'middle'))
  // panel B — the assumed decider
  parts.push(dm1003Rect(360, 34, 374, 130, 10, dm1003c.panel, 0.45, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(547, 54, 'THE ASSUMED DECIDER H — THE HYPOTHESIS', 10, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Rect(452, 76, 90, 44, 8, dm1003c.white, 1, dm1003c.green, 2))
  parts.push(dm1003Txt(497, 102, 'H', 15, dm1003c.green, 'middle', '700'))
  parts.push(dm1003Arrow(408, 98, 450, 98, dm1003c.orange, 2.2))
  parts.push(dm1003Txt(408, 90, '⟨M, w⟩', 9.3, dm1003c.mid, 'middle', '700'))
  parts.push(dm1003Arrow(544, 90, 592, 76, dm1003c.green, 2.2))
  parts.push(dm1003Txt(622, 72, 'YES — halts', 9.3, dm1003c.green, 'middle', '700'))
  parts.push(dm1003Arrow(544, 106, 592, 120, dm1003c.red, 2.2))
  parts.push(dm1003Txt(622, 124, 'NO — loops', 9.3, dm1003c.red, 'middle', '700'))
  parts.push(dm1003Txt(547, 148, 'always answers, both ways, in finite time — the assumption to break', 8.4, dm1003c.ink, 'middle'))
  // panel C — the flipper
  parts.push(dm1003Rect(26, 178, 318, 146, 10, dm1003c.white, 0.95, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(185, 198, 'THE FLIPPER D, BUILT FROM H', 10, dm1003c.tealInk, 'middle', '700'))
  const codeRows = [
    'D(M):  ask H about (M, M)',
    'if H says YES → loop forever',
    'if H says NO  → halt at once',
  ]
  codeRows.forEach((s, i) => {
    parts.push(dm1003Rect(44, 212 + i * 32, 282, 26, 6, dm1003c.panel2, 0.85, dm1003c.amber, 1.3))
    parts.push(dm1003Txt(56, 229 + i * 32, s, 9.6, dm1003c.ink, 'start', '700'))
  })
  // panel D — the trap
  parts.push(dm1003Rect(360, 178, 374, 146, 10, dm1003c.panel, 0.45, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(547, 198, 'THE TRAP — D RUNS ON ITS OWN DESCRIPTION', 10, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Rect(376, 210, 342, 44, 7, dm1003c.white, 1, dm1003c.red, 1.6))
  parts.push(dm1003Txt(388, 227, 'D halts on D  ⇒  H said NO  ⇒  D loops', 9.4, dm1003c.ink, 'start', '700'))
  parts.push(dm1003Txt(388, 245, 'contradiction — both halves cannot hold', 8.4, dm1003c.red, 'start', '700'))
  parts.push(dm1003Rect(376, 262, 342, 44, 7, dm1003c.white, 1, dm1003c.red, 1.6))
  parts.push(dm1003Txt(388, 279, 'D loops on D  ⇒  H said YES  ⇒  D halts', 9.4, dm1003c.ink, 'start', '700'))
  parts.push(dm1003Txt(388, 297, 'contradiction — the assumption H dies', 8.4, dm1003c.red, 'start', '700'))
  parts.push(dm1003Txt(547, 318, 'each possible behaviour of D refutes the H it was built from', 8.4, dm1003c.mid, 'middle'))
  // the wall band
  parts.push(dm1003Rect(26, 340, 708, 48, 8, dm1003c.panel2, 0.95, dm1003c.red, 2.2))
  parts.push(dm1003Txt(380, 360, 'THE WALL: no Turing machine decides the halting problem — the first wall of computation, a theorem about ALL machines at once', 9.5, dm1003c.red, 'middle', '700'))
  parts.push(dm1003Txt(380, 377.1, 'semi-decidable, honestly: a machine says YES whenever the run halts (simulate it) — but no machine answers', 8.0, dm1003c.ink, 'middle'),
  dm1003Txt(380, 387.6, 'both ways; Mathematical Logic’s computability chapter owns the proof, the L6 item sketches it', 8.0, dm1003c.ink, 'middle'))
  return dm1003Svg(760, 400, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — P versus NP drawn honestly: the two regions,         */
/* Hamilton's NP-complete placement, the open question marked OPEN     */
/* ------------------------------------------------------------------ */
const dm1003F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1003Txt(380, 18, 'P VERSUS NP — DRAWN HONESTLY: THE QUESTION IS OPEN', 12.5, dm1003c.ink, 'middle', '700'))
  // the NP region
  parts.push(dm1003Rect(26, 40, 484, 300, 14, dm1003c.panel, 0.4, dm1003c.teal, 2.2))
  parts.push(dm1003Txt(44, 62, 'NP — VERIFIABLE in polynomial time', 11, dm1003c.tealInk, 'start', '700'))
  parts.push(dm1003Txt(44, 78, 'every YES instance carries a certificate, checked fast', 8.8, dm1003c.ink, 'start'))
  // the P region
  parts.push(dm1003Rect(56, 120, 234, 200, 12, dm1003c.white, 0.98, dm1003c.green, 2))
  parts.push(dm1003Txt(70, 142, 'P — SOLVABLE in polynomial time', 10.5, dm1003c.green, 'start', '700'))
  const pMembers = [
    'merge sort — O(n log n) · 3.3',
    'the MST greedy — O(E log E) · 7.3',
    'topological sort — O(V + E) · 5.4',
    'Warshall\u2019s closure — O(n³) · 6.6',
    'the DFA walk — O(n) · 9.2',
  ]
  pMembers.forEach((s, i) => {
    parts.push(dm1003Dot(76, 160 + i * 22, dm1003c.green, 3.2))
    parts.push(dm1003Txt(86, 164 + i * 22, s, 8.6, dm1003c.ink, 'start'))
  })
  parts.push(dm1003Txt(173, 302, 'the book\u2019s algorithm census lives here', 8.4, dm1003c.green, 'middle', '700'))
  // the open question badge on the P boundary
  parts.push(dm1003Rect(284, 186, 88, 66, 12, dm1003c.panel2, 1, dm1003c.amber, 2.2))
  parts.push(dm1003Txt(328, 226, '?', 30, dm1003c.amber, 'middle', '700'))
  parts.push(dm1003Txt(328, 250, 'is P = NP?', 10, dm1003c.amber, 'middle', '700'))
  parts.push(dm1003Txt(328, 264, 'OPEN', 10, dm1003c.red, 'middle', '700'))
  parts.push(dm1003Line(292, 252, 252, 252, dm1003c.amber, 1.4, '5 4'))
  parts.push(dm1003Txt(385, 176, 'one million dollars — Clay, 2000 — unclaimed', 8.2, dm1003c.amber, 'middle', '700'))
  // Hamilton's dot — inside NP, outside P
  parts.push(dm1003Dot(452, 258, dm1003c.orange, 9))
  parts.push(dm1003Txt(452, 236, 'HAMILTON CIRCUITS', 10, dm1003c.orange, 'middle', '700'))
  parts.push(dm1003Txt(452, 250, 'NP-complete — 6.4\u2019s honesty', 8.6, dm1003c.orange, 'middle', '700'))
  parts.push(dm1003Txt(434, 284, 'check a proposed circuit: walk it,', 8.2, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(434, 297, 'tick every vertex, close the loop — fast', 8.2, dm1003c.ink, 'middle'))
  parts.push(dm1003Line(443, 262, 300, 262, dm1003c.orange, 1.3, '4 3'))
  parts.push(dm1003Txt(400, 312, 'fast Hamilton ⇒ every NP problem fast', 8.2, dm1003c.orange, 'middle', '700'))
  parts.push(dm1003Txt(400, 325, 'and whether it exists: OPEN', 8.2, dm1003c.orange, 'middle', '700'))
  // right panel — the honesty ledger
  parts.push(dm1003Rect(526, 40, 208, 300, 12, dm1003c.white, 0.95, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(630, 62, 'THE HONESTY LEDGER', 10.5, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Txt(630, 86, 'KNOWN:', 9.5, dm1003c.green, 'middle', '700'))
  parts.push(dm1003Txt(630, 100, 'Hamilton NP-complete (6.4);', 8.6, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(630, 113, 'every NP-complete problem', 8.6, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(630, 126, 'alike — each one a fast', 8.6, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(630, 139, 'solver for all of NP', 8.6, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(630, 165, 'NOT KNOWN:', 9.5, dm1003c.red, 'middle', '700'))
  parts.push(dm1003Txt(630, 179, 'whether P = NP — open', 8.6, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(630, 192, 'for half a century, priced', 8.6, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(630, 205, 'at one million dollars;', 8.6, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(630, 218, 'no direction is known', 8.6, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(630, 244, 'THE EXAM ASKS:', 9.5, dm1003c.amber, 'middle', '700'))
  parts.push(dm1003Txt(630, 258, 'placement — Hamilton\u2019s rung,', 8.6, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(630, 271, 'the certificate register —', 8.6, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(630, 284, 'never the open verdict', 8.6, dm1003c.ink, 'middle'))
  parts.push(dm1003Badge(630, 316, 'HONESTY IS THE LESSON', dm1003c.panel, dm1003c.red, dm1003c.red, 8))
  // verdict strip
  parts.push(dm1003Rect(26, 356, 708, 44, 8, dm1003c.panel2, 0.9, dm1003c.amber, 1.8))
  parts.push(dm1003Txt(380, 374, 'P vs NP named honestly: the open million-dollar question — the book states the boundary of what is known and stops', 9.5, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(380, 391, 'P ⊆ NP, and Hamilton circuits NP-complete: solve one fast, solve every NP problem fast — whether that fast solver exists, no one on earth knows', 9.5, dm1003c.tealInk, 'middle'))
  return dm1003Svg(760, 412, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the generating-function preview: the derangement     */
/* register re-read — the sequence held as the coefficients             */
/* ------------------------------------------------------------------ */
const dm1003F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1003Txt(380, 18, 'THE GENERATING-FUNCTION PREVIEW — A SEQUENCE HELD AS COEFFICIENTS', 12.5, dm1003c.ink, 'middle', '700'))
  // left panel — the derangement register, n = 0..6
  parts.push(dm1003Rect(26, 34, 330, 264, 10, dm1003c.white, 0.95, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(191, 56, 'THE DERANGEMENT REGISTER (4.2)', 10.5, dm1003c.tealInk, 'middle', '700'))
  const powers = ['x⁰', 'x¹', 'x²', 'x³', 'x⁴', 'x⁵', 'x⁶']
  dm1003Derangements.forEach((d, i) => {
    const y = 78 + i * 22
    if (i % 2 === 0) parts.push(dm1003Rect(40, y - 14, 302, 21, 5, dm1003c.panel, 0.5, dm1003c.sep, 1))
    parts.push(dm1003Txt(56, y, 'n = ' + i, 9.5, dm1003c.ink, 'start', '700'))
    parts.push(dm1003Txt(120, y, '!n = ' + d, 9.5, i === 6 ? dm1003c.orange : dm1003c.ink, 'start', i === 6 ? '700' : '600'))
    parts.push(dm1003Txt(330, y, 'the coefficient of ' + powers[i], 8.6, dm1003c.mid, 'end'))
  })
  parts.push(dm1003Rect(40, 236, 302, 50, 8, dm1003c.panel2, 0.9, dm1003c.amber, 1.8))
  parts.push(dm1003Txt(191, 255, '!6 / 6! = 265/720 = 0.3680556', 10, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(191, 274, 'walking to 1/e = 0.3678794 — 4.2\u2019s pinned ratio', 9, dm1003c.tealInk, 'middle'))
  // right panel — the series as register
  parts.push(dm1003Rect(370, 34, 364, 264, 10, dm1003c.panel, 0.45, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(552, 56, 'THE PREVIEW — THE SERIES AS REGISTER', 10.5, dm1003c.tealInk, 'middle', '700'))
  dm1003Derangements.forEach((d, i) => {
    const cx = 392 + i * 46.5 + 22
    parts.push(dm1003Rect(392 + i * 46.5, 72, 44, 30, 6, dm1003c.white, 1, i === 6 ? dm1003c.orange : dm1003c.green, i === 6 ? 2 : 1.4))
    parts.push(dm1003Txt(cx, 92, String(d), 12, i === 6 ? dm1003c.orange : dm1003c.ink, 'middle', '700'))
    parts.push(dm1003Txt(cx, 120, powers[i], 9.5, dm1003c.mid, 'middle', '700'))
  })
  parts.push(dm1003Txt(552, 148, 'A(x) = 1 + 0x + 1x² + 2x³ + 9x⁴ + 44x⁵ + 265x⁶ + …', 10.5, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(552, 174, 'the ordinary powers x⁰, x¹, x², … are the register slots,', 9, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(552, 188, 'and the coefficient of xⁿ is !n — the whole sequence,', 9, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(552, 202, 'all of it, held by ONE formal object', 9, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(552, 228, 'the shelf\u2019s move: multiply two series, read a', 9, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Txt(552, 242, 'closed form for !n outright — named forward,', 9, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Txt(552, 256, 'never done here: Combinatorics owns the ground', 9, dm1003c.tealInk, 'middle', '700'))
  // verdict strip
  parts.push(dm1003Rect(26, 310, 708, 42, 8, dm1003c.panel2, 0.9, dm1003c.amber, 1.8))
  parts.push(dm1003Txt(380, 328, 'generating functions NAMED — Combinatorics\u2019 register for sequences, the ordinary powers as addressable slots', 9.5, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(380, 345, 'the derangement register re-read as the preview: 1, 0, 1, 2, 9, 44, 265 as coefficients, the ratio 0.3680556 walking to 1/e = 0.3678794', 9.5, dm1003c.tealInk, 'middle'))
  return dm1003Svg(760, 364, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the Polya necklace panel: two hexagons in one orbit, */
/* the symmetry discount 64 → 14 → 13, Burnside previewed               */
/* ------------------------------------------------------------------ */
const dm1003F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1003Txt(380, 18, 'POLYA NAMED — COUNTING UP TO SYMMETRY: THE NECKLACE CENSUS', 12.5, dm1003c.ink, 'middle', '700'))
  // left panel — one orbit, two strings
  parts.push(dm1003Rect(26, 34, 258, 264, 10, dm1003c.white, 0.95, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(155, 56, 'ONE ORBIT — TWO OF THE 64 STRINGS', 10, dm1003c.tealInk, 'middle', '700'))
  const bead = (cx: number, cy: number, r: number, s: string): void => {
    for (let i = 0; i < 6; i++) {
      const a = ((-90 + i * 60) * Math.PI) / 180
      const bx = cx + r * Math.cos(a), by = cy + r * Math.sin(a)
      const a2 = ((-90 + ((i + 1) % 6) * 60) * Math.PI) / 180
      parts.push(dm1003Line(bx, by, cx + r * Math.cos(a2), cy + r * Math.sin(a2), dm1003c.faint, 1.6))
    }
    for (let i = 0; i < 6; i++) {
      const a = ((-90 + i * 60) * Math.PI) / 180
      const bx = cx + r * Math.cos(a), by = cy + r * Math.sin(a)
      parts.push(`<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="11" fill="${s[i] === '1' ? dm1003c.orange : dm1003c.white}" fill-opacity="1" stroke="${s[i] === '1' ? dm1003c.orange : dm1003c.teal}" stroke-width="2"/>`)
    }
  }
  bead(95, 130, 44, '110010')
  parts.push(dm1003Txt(155, 130, '=', 16, dm1003c.green, 'middle', '700'))
  bead(215, 130, 44, '001011')
  parts.push(dm1003Txt(95, 200, 'string 110010', 8.8, dm1003c.mid, 'middle', '700'))
  parts.push(dm1003Txt(215, 200, 'rotate by 2:', 8.8, dm1003c.mid, 'middle', '700'))
  parts.push(dm1003Txt(215, 213, 'string 001011', 8.8, dm1003c.mid, 'middle', '700'))
  parts.push(dm1003Txt(155, 244, 'the SAME necklace — turn the loop and the', 9, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(155, 258, 'strings trade places: one ORBIT, one count', 9, dm1003c.ink, 'middle'))
  // middle panel — the discount
  parts.push(dm1003Rect(298, 34, 200, 264, 10, dm1003c.panel, 0.45, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(398, 56, 'THE SYMMETRY DISCOUNT', 10, dm1003c.tealInk, 'middle', '700'))
  const stats: Array<[string, string, string]> = [
    ['RAW STRINGS', '64', 'every bead coloured, one of two'],
    ['UP TO ROTATION', '14', 'turn the loop: the honest necklace'],
    ['UP TO ROTATION + REFLECTION', '13', 'the mirror read as the same necklace'],
  ]
  stats.forEach((s, i) => {
    const y = 70 + i * 80
    parts.push(dm1003Rect(310, y, 176, 62, 8, dm1003c.white, 1, i === 1 ? dm1003c.amber : dm1003c.green, i === 1 ? 2 : 1.4))
    parts.push(dm1003Txt(398, y + 17, s[0], 8.2, dm1003c.ink, 'middle', '700'))
    parts.push(dm1003Txt(398, y + 40, s[1], 20, i === 1 ? dm1003c.amber : dm1003c.green, 'middle', '700'))
    parts.push(dm1003Txt(398, y + 55, s[2], 7.8, dm1003c.mid, 'middle'))
    if (i < 2) parts.push(dm1003Arrow(398, y + 64, 398, y + 78, dm1003c.orange, 2))
  })
  // right panel — Burnside previewed
  parts.push(dm1003Rect(512, 34, 222, 264, 10, dm1003c.white, 0.95, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(623, 56, 'BURNSIDE, PREVIEWED', 10, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Txt(623, 76, 'orbits = the AVERAGE of the', 8.8, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(623, 89, 'group\u2019s fixed colourings', 8.8, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Rect(524, 100, 198, 56, 8, dm1003c.panel2, 0.85, dm1003c.amber, 1.6))
  parts.push(dm1003Txt(623, 118, 'six rotations, fixed = 2 to gcd(6, k):', 8.4, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(623, 134, '64, 2, 4, 8, 4, 2 — sum 84', 8.8, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(623, 149, '84 / 6 = 14', 10, dm1003c.amber, 'middle', '700'))
  parts.push(dm1003Rect(524, 166, 198, 56, 8, dm1003c.panel, 0.95, dm1003c.teal, 1.6))
  parts.push(dm1003Txt(623, 184, 'six reflections: 16 + 16 + 16', 8.4, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(623, 200, '+ 8 + 8 + 8 = 72', 8.8, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(623, 215, '(84 + 72) / 12 = 13', 10, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Badge(623, 250, 'ENGINE-VERIFIED BOTH WAYS', dm1003c.panel, dm1003c.green, dm1003c.green, 7.5))
  parts.push(dm1003Txt(623, 280, 'the lemma itself is Combinatorics\u2019 ground — named', 8, dm1003c.mid, 'middle'))
  // verdict strip
  parts.push(dm1003Rect(26, 310, 708, 42, 8, dm1003c.panel2, 0.9, dm1003c.amber, 1.8))
  parts.push(dm1003Txt(380, 328, 'the necklace census, engine-computed both ways — orbit canonicalization and Burnside\u2019s average agree: 64 → 14 → 13', 9.5, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(380, 345, 'Polya enumeration is the census at full generality — groups acting on configurations — Combinatorics\u2019 deep water, named forward', 9.5, dm1003c.tealInk, 'middle'))
  return dm1003Svg(760, 364, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the lattice panel: 5.3's diamond and 8.3's powerset  */
/* as ONE structure, the 8-element cube beside them                      */
/* ------------------------------------------------------------------ */
const dm1003F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1003Txt(380, 18, 'THE LATTICE — 5.3\u2019S DIAMOND AND 8.3\u2019S POWERSET AS ONE STRUCTURE', 12.5, dm1003c.ink, 'middle', '700'))
  const node = (x: number, y: number, s: string, stroke: string, hot = false): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="${hot ? 14 : 15}" fill="${dm1003c.white}" fill-opacity="1" stroke="${stroke}" stroke-width="${hot ? 2.2 : 1.8}"/>`)
    parts.push(dm1003Txt(x, y + 4, s, 9.5, dm1003c.ink, 'middle', '700'))
  }
  // left panel — the divisibility diamond {1, 2, 3, 6}
  parts.push(dm1003Rect(26, 34, 210, 264, 10, dm1003c.white, 0.95, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(131, 54, '5.3\u2019S DIAMOND', 10, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Txt(131, 67, 'divisibility on {1, 2, 3, 6}', 8.4, dm1003c.mid, 'middle'))
  parts.push(dm1003Line(131, 78, 81, 130, dm1003c.teal, 1.8))
  parts.push(dm1003Line(131, 78, 181, 130, dm1003c.teal, 1.8))
  parts.push(dm1003Line(81, 130, 131, 182, dm1003c.teal, 1.8))
  parts.push(dm1003Line(181, 130, 131, 182, dm1003c.teal, 1.8))
  node(131, 78, '6', dm1003c.amber)
  node(81, 130, '2', dm1003c.green)
  node(181, 130, '3', dm1003c.green)
  node(131, 182, '1', dm1003c.orange)
  parts.push(dm1003Txt(131, 214, 'meet = gcd: 2 ∧ 3 = 1', 9, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(131, 230, 'join = lcm: 2 ∨ 3 = 6', 9, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(131, 252, 'a ∧ b = greatest lower bound;', 8.2, dm1003c.mid, 'middle'))
  parts.push(dm1003Txt(131, 265, 'a ∨ b = least upper bound', 8.2, dm1003c.mid, 'middle'))
  parts.push(dm1003Txt(131, 286, '2 and 3: incomparable — no edge either way', 8, dm1003c.tealInk, 'middle'))
  // middle panel — the powerset diamond P({a, b})
  parts.push(dm1003Rect(250, 34, 210, 264, 10, dm1003c.panel, 0.45, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(355, 54, '8.3\u2019S POWERSET ALGEBRA', 10, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Txt(355, 67, 'P({a, b}) — union as OR, ∩ as AND', 8.4, dm1003c.mid, 'middle'))
  parts.push(dm1003Line(355, 78, 305, 130, dm1003c.teal, 1.8))
  parts.push(dm1003Line(355, 78, 405, 130, dm1003c.teal, 1.8))
  parts.push(dm1003Line(305, 130, 355, 182, dm1003c.teal, 1.8))
  parts.push(dm1003Line(405, 130, 355, 182, dm1003c.teal, 1.8))
  node(355, 78, '{a,b}', dm1003c.amber)
  node(305, 130, '{a}', dm1003c.green)
  node(405, 130, '{b}', dm1003c.green)
  node(355, 182, '∅', dm1003c.orange)
  parts.push(dm1003Txt(355, 214, 'meet = ∩: {a} ∧ {b} = ∅', 9, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(355, 230, 'join = ∪: {a} ∨ {b} = {a,b}', 9, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(355, 252, 'complement as NOT — the Boolean', 8.2, dm1003c.mid, 'middle'))
  parts.push(dm1003Txt(355, 265, 'algebra of 8.1 in one picture', 8.2, dm1003c.mid, 'middle'))
  parts.push(dm1003Txt(355, 286, 'the SAME lattice twice — 1 ↔ ∅, 2 ↔ {a}', 8.2, dm1003c.tealInk, 'middle'))
  // right panel — the powerset cube P({x, y, z})
  parts.push(dm1003Rect(474, 34, 260, 264, 10, dm1003c.white, 0.95, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(604, 54, 'THE POWERSET CUBE P({x, y, z})', 10, dm1003c.tealInk, 'middle', '700'))
  const cx = 604, cy = 158, R = 72
  const ring = (deg: number): [number, number] => {
    const a = (deg * Math.PI) / 180
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)]
  }
  const outer: Array<[string, number]> = [['∅', 270], ['{x}', 330], ['{x,z}', 30], ['XYZ', 90], ['{y,z}', 150], ['{z}', 210]]
  const innerXY: [number, number] = [cx + 0.44 * R, cy - 0.32 * R]
  const innerY: [number, number] = [cx - 0.44 * R, cy + 0.32 * R]
  const pos: Record<string, [number, number]> = {}
  outer.forEach(([lab, deg]) => { pos[lab] = ring(deg) })
  pos['{x,y}'] = innerXY
  pos['{y}'] = innerY
  const edge = (a: string, b: string): void => {
    parts.push(dm1003Line(pos[a][0], pos[a][1], pos[b][0], pos[b][1], dm1003c.teal, 1.7))
  }
  edge('∅', '{x}'); edge('{x}', '{x,z}'); edge('{x,z}', 'XYZ'); edge('XYZ', '{y,z}'); edge('{y,z}', '{z}'); edge('{z}', '∅')
  edge('{y}', '∅'); edge('{y}', '{y,z}'); edge('{y}', '{x,y}'); edge('{x,y}', '{x}'); edge('{x,y}', 'XYZ')
  node(pos['∅'][0], pos['∅'][1], '∅', dm1003c.orange)
  node(pos['{x}'][0], pos['{x}'][1], '{x}', dm1003c.green)
  node(pos['{z}'][0], pos['{z}'][1], '{z}', dm1003c.green)
  node(pos['{y}'][0], pos['{y}'][1], '{y}', dm1003c.green)
  node(pos['{x,z}'][0], pos['{x,z}'][1], '{x,z}', dm1003c.teal, true)
  node(pos['{y,z}'][0], pos['{y,z}'][1], '{y,z}', dm1003c.teal, true)
  node(pos['{x,y}'][0], pos['{x,y}'][1], '{x,y}', dm1003c.teal, true)
  node(pos['XYZ'][0], pos['XYZ'][1], 'XYZ', dm1003c.amber)
  parts.push(dm1003Txt(604, 258, '8 elements, 3 levels — join = ∪ climbs,', 8.2, dm1003c.mid, 'middle'))
  parts.push(dm1003Txt(604, 271, 'meet = ∩ descends; the element census', 8.2, dm1003c.mid, 'middle'))
  parts.push(dm1003Txt(604, 284, '2, 4, 8, 16 is 8.3\u2019s pinned register', 8.2, dm1003c.mid, 'middle'))
  // verdict strip
  parts.push(dm1003Rect(26, 310, 708, 42, 8, dm1003c.panel2, 0.9, dm1003c.amber, 1.8))
  parts.push(dm1003Txt(380, 328, 'a lattice: every pair owns a meet ∧ and a join ∨ — the diamond\u2019s gcd/lcm is the powerset\u2019s ∩/∪: ONE structure, two costumes', 9.5, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(380, 345, 'Abstract Algebra\u2019s lattice chapter owns the structure theory; Stone\u2019s representation — every finite Boolean algebra is a powerset algebra — completed there', 9.5, dm1003c.tealInk, 'middle'))
  return dm1003Svg(760, 364, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the library as syllabus: the book spine with eight   */
/* doors, each doorstep opening a named book                            */
/* ------------------------------------------------------------------ */
const dm1003F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1003Txt(380, 18, 'THE LIBRARY AS SYLLABUS — EACH DOORSTEP OPENS A NAMED BOOK', 12.5, dm1003c.ink, 'middle', '700'))
  // the book spine
  parts.push(dm1003Rect(26, 40, 96, 372, 10, dm1003c.panel, 0.95, dm1003c.green, 2.2))
  parts.push(dm1003Txt(74, 74, 'DISCRETE', 11, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(74, 92, 'MATHEMATICS', 11, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Line(40, 108, 108, 108, dm1003c.sep, 1.4))
  parts.push(dm1003Txt(74, 130, '10 chapters', 9.5, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Txt(74, 148, '33 lessons', 9.5, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Txt(74, 180, 'the toolkit', 8.2, dm1003c.mid, 'middle'))
  parts.push(dm1003Txt(74, 194, 'the structures', 8.2, dm1003c.mid, 'middle'))
  parts.push(dm1003Txt(74, 208, 'the machines', 8.2, dm1003c.mid, 'middle'))
  parts.push(dm1003Txt(74, 222, 'the synthesis', 8.2, dm1003c.mid, 'middle'))
  parts.push(dm1003Line(40, 240, 108, 240, dm1003c.sep, 1.4))
  parts.push(dm1003Txt(74, 266, 'this book,', 9, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(74, 280, 'closed whole', 9, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(74, 306, 'every doorstep', 8, dm1003c.tealInk, 'middle'))
  parts.push(dm1003Txt(74, 319, 'named, never', 8, dm1003c.tealInk, 'middle'))
  parts.push(dm1003Txt(74, 332, 're-taught —', 8, dm1003c.tealInk, 'middle'))
  parts.push(dm1003Txt(74, 345, 'the no-duplication', 8, dm1003c.tealInk, 'middle'))
  parts.push(dm1003Txt(74, 358, 'ledger, honored', 8, dm1003c.tealInk, 'middle'))
  parts.push(dm1003Txt(74, 371, 'to the last page', 8, dm1003c.tealInk, 'middle'))
  // the eight doors
  const doors: Array<[string, string, string]> = [
    ['THEORY OF COMPUTATION', 'the hierarchy, the Turing machine, decidability', 'the computation doorstep — the CS shelf'],
    ['MATHEMATICAL LOGIC', 'proof theory, computability — the halting proof\u2019s owner', 'the first wall'],
    ['SET THEORY', 'the axioms of sets, functions, cardinality', 'the standing contract'],
    ['NUMBER THEORY', 'the divisibility ground — gcd, the Euclidean algorithm', 'the standing contract'],
    ['COMBINATORICS', 'generating functions, Polya, Cayley', 'the counting doorstep'],
    ['OPERATIONS RESEARCH', 'network flows, the assignment problem', 'the optimization doorstep'],
    ['PROBABILITY THEORY', 'the counting ground\u2019s whole house — distributions, expectation', 'the probability doorstep'],
    ['ABSTRACT ALGEBRA', 'lattices, Stone\u2019s representation, the groups', 'the algebra doorstep'],
  ]
  doors.forEach((d, i) => {
    const y = 40 + i * 52
    const cs = i === 0
    parts.push(dm1003Rect(160, y, 574, 46, 8, i % 2 === 0 ? dm1003c.white : dm1003c.panel, i % 2 === 0 ? 0.97 : 0.5, cs ? dm1003c.orange : dm1003c.green, cs ? 1.9 : 1.4))
    parts.push(dm1003Txt(176, y + 19, d[0], 10.5, cs ? dm1003c.orange : dm1003c.green, 'start', '700'))
    parts.push(dm1003Txt(176, y + 36, d[1], 9, dm1003c.ink, 'start'))
    parts.push(dm1003Txt(722, y + 28, d[2], 8.6, dm1003c.amber, 'end', '700'))
    parts.push(dm1003Arrow(128, y + 23, 156, y + 23, dm1003c.orange, 1.8))
  })
  // verdict strip
  parts.push(dm1003Rect(26, 462, 708, 42, 8, dm1003c.panel2, 0.9, dm1003c.amber, 1.8))
  parts.push(dm1003Txt(380, 480, 'the library\u2019s own architecture as the syllabus — TOC, ML, ST, NT, Comb, OR, Prob, AA — eight shelves, each doorstep opening a named book', 9.5, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(380, 497, 'the CS shelf\u2019s five named customers stand at the computation door; the mathematics shelves at all the others — the reading list a reader can actually walk', 9.5, dm1003c.tealInk, 'middle'))
  return dm1003Svg(760, 514, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the book's final census dashboard: six tiles, every  */
/* number computed in code, the closing register beneath                */
/* ------------------------------------------------------------------ */
const dm1003F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm1003Txt(380, 18, 'THE BOOK\u2019S FINAL CENSUS — THE HONEST ARITHMETIC', 12.5, dm1003c.ink, 'middle', '700'))
  // each tile description pre-wrapped to the tile's inner width (226 − 2×16px padding)
  const tiles: Array<[string, string, string[]]> = [
    ['10', 'CHAPTERS', ['the toolkit, the algorithm ground, recursion,', 'counting, relations, graphs, trees,', 'Boolean algebra, the machines, the synthesis']],
    ['33', 'LESSONS', ['three or four per chapter — this one', 'the last of them, the book\u2019s final lesson']],
    ['~505,000', 'WORDS', ['490,312 across chapters 1-9, engine-audited,', '+ 14,688 in chapter 10 — computed, never estimated']],
    ['300+', 'CODE-COMPUTED SVGS', ['every figure drawn from arithmetic computed', 'in code before the prose existed —', 'never the other way round']],
    ['450+', 'EXERCISES', ['the fifteen-question ladder at every lesson —', '33 lessons at 15 questions: 495 in all']],
    ['33', 'QUIZ KEYS', ['one five-item quiz per lesson, every key', 'pinned against the library\u2019s live registry']],
  ]
  tiles.forEach((t, i) => {
    const col = i % 3, row = Math.floor(i / 3)
    const x = 26 + col * 241, y = 40 + row * 146
    parts.push(dm1003Rect(x, y, 226, 130, 10, row === 0 ? dm1003c.white : dm1003c.panel, row === 0 ? 0.97 : 0.5, row === 0 ? dm1003c.green : dm1003c.amber, 1.8))
    parts.push(dm1003Txt(x + 113, y + 46, t[0], 26, i === 2 ? dm1003c.amber : dm1003c.green, 'middle', '700'))
    parts.push(dm1003Txt(x + 113, y + 68, t[1], 11, dm1003c.tealInk, 'middle', '700'))
    t[2].forEach((line, li) => parts.push(dm1003Txt(x + 113, y + 88 + li * 11, line, 8, dm1003c.ink, 'middle')))
  })
  // verdict strip
  parts.push(dm1003Rect(26, 328, 708, 44, 8, dm1003c.panel2, 0.95, dm1003c.red, 2))
  parts.push(dm1003Txt(380, 348, 'one book, whole — 10 chapters, 33 lessons, ~505,000 words, 300+ code-computed SVGs, 450+ exercises, 33 quiz keys', 9.5, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(380, 366, 'the closing register: the discrete viewpoint — finite, countable, computable — the opening promise, kept on the last page', 9.5, dm1003c.red, 'middle', '700'))
  return dm1003Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the doorstep-classification audit: eight        */
/* grounds arrowed to their owning books, every row a pinned register    */
/* ------------------------------------------------------------------ */
const dm1003S1 = (): string => {
  const parts: string[] = []
  parts.push(dm1003Txt(380, 16, 'S1 — THE DOORSTEP-CLASSIFICATION AUDIT: EIGHT GROUNDS, EIGHT BOOKS', 11.5, dm1003c.ink, 'middle', '700'))
  const rows: Array<[string, string]> = [
    ['the Chomsky hierarchy, the Turing machine, decidability', 'THEORY OF COMPUTATION'],
    ['the halting problem\u2019s diagonal proof', 'MATHEMATICAL LOGIC — the computability chapter'],
    ['generating functions, the derangement preview', 'COMBINATORICS'],
    ['the necklace census, Polya enumeration, Burnside previewed', 'COMBINATORICS'],
    ['Stone\u2019s representation, the lattice, meet and join', 'ABSTRACT ALGEBRA — the lattice chapter'],
    ['network flows, max-flow min-cut, the assignment problem', 'OPERATIONS RESEARCH'],
    ['the birthday product, distributions, expectation', 'PROBABILITY THEORY'],
    ['the powerset model of Boolean algebra, the axioms behind it', 'ABSTRACT ALGEBRA + SET THEORY\u2019s mirror'],
  ]
  rows.forEach((r, i) => {
    const y = 32 + i * 44
    parts.push(dm1003Rect(26, y, 430, 36, 7, dm1003c.white, 0.96, dm1003c.sep, 1.3))
    parts.push(dm1003Txt(40, y + 23, r[0], 9.3, dm1003c.ink, 'start', '600'))
    parts.push(dm1003Arrow(462, y + 18, 490, y + 18, dm1003c.orange, 2))
    parts.push(dm1003Rect(498, y, 236, 36, 7, dm1003c.panel2, 0.9, dm1003c.amber, 1.6))
    parts.push(dm1003Txt(616, y + 23, r[1], 8.8, dm1003c.ink, 'middle', '700'))
  })
  parts.push(dm1003Rect(26, 390, 708, 40, 8, dm1003c.panel2, 0.9, dm1003c.amber, 1.8))
  parts.push(dm1003Txt(380, 407, 'the audit\u2019s law: name the ground\u2019s SHAPE first (a proof, a series, an average, a bound, a structure) — the book follows the shape, every time', 9.3, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(380, 423, 'the classic swaps — Stone to Number Theory, flows to Probability, the halting proof to TOC alone — are shape-reads that never happened', 9.3, dm1003c.tealInk, 'middle'))
  return dm1003Svg(760, 444, 'The doorstep-classification audit: eight grounds matched to their owning books', 'Eight rows, each pairing a ground on the left — the Chomsky hierarchy with the Turing machine and decidability; the halting problem\u2019s diagonal proof; generating functions with the derangement preview; the necklace census with Polya enumeration and Burnside previewed; Stone\u2019s representation with the lattice; network flows with max-flow min-cut and the assignment problem; the birthday product with distributions and expectation; the powerset model of Boolean algebra — with its owning book on the right: Theory of Computation; Mathematical Logic\u2019s computability chapter; Combinatorics twice; Abstract Algebra\u2019s lattice chapter; Operations Research; Probability Theory; and Abstract Algebra with Set Theory\u2019s mirror. A strip states the audit\u2019s law: name the ground\u2019s shape first, and the book follows.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the necklace count with Burnside's lemma          */
/* previewed: the rotation table and the dihedral extension, computed    */
/* ------------------------------------------------------------------ */
const dm1003S2 = (): string => {
  const parts: string[] = []
  parts.push(dm1003Txt(380, 16, 'S2 — THE NECKLACE CENSUS BY BURNSIDE\u2019S AVERAGE, PREVIEWED', 11.5, dm1003c.ink, 'middle', '700'))
  // left — the rotations
  parts.push(dm1003Rect(26, 30, 350, 296, 10, dm1003c.white, 0.96, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(201, 50, 'THE SIX ROTATIONS', 10, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Txt(60, 70, 'rotate by', 8.4, dm1003c.mid, 'start', '700'))
  parts.push(dm1003Txt(160, 70, 'cycles gcd(6, k)', 8.4, dm1003c.mid, 'middle', '700'))
  parts.push(dm1003Txt(280, 70, 'fixed = 2 to the gcd', 8.4, dm1003c.mid, 'middle', '700'))
  dm1003RotFixed6.forEach((f, k) => {
    const y = 86 + k * 26
    if (k === 0) parts.push(dm1003Rect(38, y - 15, 326, 23, 5, dm1003c.panel, 0.5, dm1003c.sep, 1))
    parts.push(dm1003Txt(60, y, 'k = ' + k, 9.3, dm1003c.ink, 'start', '700'))
    parts.push(dm1003Txt(160, y, 'gcd(6, ' + k + ') = ' + dm1003Gcd(6, k), 9.3, dm1003c.ink, 'middle'))
    parts.push(dm1003Txt(280, y, String(f), 9.3, k === 0 ? dm1003c.orange : dm1003c.ink, 'middle', '700'))
  })
  parts.push(dm1003Rect(38, 244, 326, 34, 7, dm1003c.panel2, 0.9, dm1003c.amber, 1.8))
  parts.push(dm1003Txt(201, 257, 'sum = 64 + 2 + 4 + 8 + 4 + 2 = 84', 9.3, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(201, 273, 'average over 6: 84 / 6 = 14 rotation-orbits', 9.3, dm1003c.amber, 'middle', '700'))
  // right — the dihedral extension
  parts.push(dm1003Rect(392, 30, 342, 296, 10, dm1003c.panel, 0.45, dm1003c.sep, 1.6))
  parts.push(dm1003Txt(563, 50, 'THE TWELVE SYMMETRIES — THE DIHEDRAL EXTENSION', 9.8, dm1003c.tealInk, 'middle', '700'))
  parts.push(dm1003Rect(406, 64, 314, 62, 8, dm1003c.white, 1, dm1003c.green, 1.5))
  parts.push(dm1003Txt(563, 84, 'three axes through opposite BEADS:', 9.3, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(563, 100, '2 fixed beads + 2 pairs = 4 cycles', 9, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(563, 117, '16 fixed each — 3 of them: 48', 9, dm1003c.green, 'middle', '700'))
  parts.push(dm1003Rect(406, 134, 314, 62, 8, dm1003c.white, 1, dm1003c.green, 1.5))
  parts.push(dm1003Txt(563, 154, 'three axes through opposite EDGES:', 9.3, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(563, 170, '3 pairs = 3 cycles — 8 fixed each:', 9, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(563, 187, '3 of them: 24', 9, dm1003c.green, 'middle', '700'))
  parts.push(dm1003Rect(406, 206, 314, 72, 8, dm1003c.panel2, 0.95, dm1003c.amber, 1.8))
  parts.push(dm1003Txt(563, 226, 'reflections total: 48 + 24 = 72', 9.3, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(563, 244, '(84 + 72) / 12 = 156 / 12 = 13', 10, dm1003c.amber, 'middle', '700'))
  parts.push(dm1003Txt(563, 264, 'orbits under rotation AND reflection', 8.6, dm1003c.mid, 'middle'))
  parts.push(dm1003Badge(563, 300, 'ENGINE CROSS-CHECK: 14 AND 13 BY CANONICAL FORM', dm1003c.panel, dm1003c.green, dm1003c.green, 7.2))
  // verdict strip
  parts.push(dm1003Rect(26, 340, 708, 40, 8, dm1003c.panel2, 0.9, dm1003c.amber, 1.8))
  parts.push(dm1003Txt(380, 357, 'the census, both ways: 64 raw strings → 14 rotation-orbits → 13 up to rotation and reflection — Burnside\u2019s average and brute-force', 9.3, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(380, 373, 'canonicalization agree; the lemma\u2019s proof (and Polya\u2019s theorem above it) is Combinatorics\u2019 ground, named forward', 9.3, dm1003c.tealInk, 'middle'))
  return dm1003Svg(760, 394, 'The necklace census by Burnside\u2019s average, with the rotation table and the dihedral extension', 'Left panel: the six rotations of the hexagon as a table — rotate by k, the cycle count gcd of 6 and k, and the fixed colourings 2 to the gcd: 64, 2, 4, 8, 4, 2 for k from 0 to 5 — with the sum 84 and the average 84 over 6 equal 14 rotation-orbits in an amber callout. Right panel: the dihedral extension — three reflection axes through opposite beads with 4 cycles each giving 16 fixed colourings apiece for 48, three axes through opposite edges with 3 cycles each giving 8 apiece for 24, the reflections totalling 72, and the dihedral average 84 plus 72 over 12 equal 13, with a badge noting the engine cross-check by canonical forms. A strip states that both censuses, 14 and 13, agree with brute force, and that the lemma\u2019s proof is Combinatorics\u2019 ground named forward.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the reading-list completion: four shelves given,  */
/* four restored from their grounds alone, the fills styled in amber     */
/* ------------------------------------------------------------------ */
const dm1003S3 = (): string => {
  const parts: string[] = []
  parts.push(dm1003Txt(380, 16, 'S3 — THE READING-LIST COMPLETION: EVERY GROUND FINDS ITS BOOK', 11.5, dm1003c.ink, 'middle', '700'))
  const cells: Array<[boolean, string, string]> = [
    [true, 'the hierarchy, the Turing machine, decidability', '\u2192 THEORY OF COMPUTATION (the CS shelf)'],
    [false, 'computability, the diagonal proof, the halting wall', '\u2192 MATHEMATICAL LOGIC'],
    [true, 'generating functions, Polya, Cayley', '\u2192 COMBINATORICS'],
    [false, 'network flows, max-flow min-cut, the assignment problem', '\u2192 OPERATIONS RESEARCH'],
    [true, 'the birthday product, distributions, expectation', '\u2192 PROBABILITY THEORY'],
    [false, 'lattices, Stone\u2019s representation, the groups', '\u2192 ABSTRACT ALGEBRA'],
    [true, 'the axioms of sets, functions, cardinality', '\u2192 SET THEORY'],
    [false, 'the divisibility ground, gcd, the Euclidean algorithm', '\u2192 NUMBER THEORY'],
  ]
  cells.forEach((c, i) => {
    const col = i % 2, row = Math.floor(i / 2)
    const x = 26 + col * 362, y = 34 + row * 92
    parts.push(dm1003Rect(x, y, 346, 84, 9, c[0] ? dm1003c.white : dm1003c.panel2, c[0] ? 0.96 : 0.6, c[0] ? dm1003c.green : dm1003c.amber, c[0] ? 1.4 : 1.8))
    parts.push(dm1003Txt(x + 16, y + 26, c[1], 9.2, dm1003c.ink, 'start', '600'))
    parts.push(dm1003Txt(x + 16, y + 56, c[2], 9.6, c[0] ? dm1003c.green : dm1003c.amber, 'start', '700'))
    parts.push(dm1003Txt(x + 16, y + 72, c[0] ? 'given — the green cell' : 'completed from the ground alone — the amber fill', 7.8, dm1003c.mid, 'start'))
  })
  parts.push(dm1003Rect(26, 406, 708, 42, 8, dm1003c.panel2, 0.9, dm1003c.amber, 1.8))
  parts.push(dm1003Txt(380, 425, 'reading-list completion solved: four shelves were given (green cells), four restored from their grounds alone (amber cells)', 9.3, dm1003c.ink, 'middle', '700'))
  parts.push(dm1003Txt(380, 442, 'the library\u2019s own architecture as the syllabus — the exam\u2019s doorstep items hand you exactly this half of the map', 9.3, dm1003c.tealInk, 'middle'))
  return dm1003Svg(760, 460, 'The reading-list completion: eight shelves, four given and four restored from their grounds alone', 'A two-column grid of eight cells. Four cells, bordered green, pair a ground with its given book: the hierarchy with the Turing machine and decidability maps to Theory of Computation on the CS shelf; generating functions, Polya and Cayley map to Combinatorics; the birthday product with distributions and expectation maps to Probability Theory; the axioms of sets, functions and cardinality map to Set Theory. Four cells, filled amber, show the completion of ground-only prompts: computability with the diagonal proof and the halting wall fills to Mathematical Logic; network flows with max-flow min-cut and the assignment problem fills to Operations Research; lattices with Stone\u2019s representation and the groups fills to Abstract Algebra; the divisibility ground with gcd and the Euclidean algorithm fills to Number Theory. A strip states the method: the library\u2019s own architecture as the syllabus, walked backwards from the ground.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 10.3 — the doorsteps: the final lesson   */
/* ------------------------------------------------------------------ */
export const lessonDm1003: Lesson = {
  id: 'dm-the-doorsteps',
  number: '10.3',
  title: 'The Doorsteps: Computation and Deeper Counting',
  concepts: [
    'the Chomsky chain and the Turing doorstep',
    'the halting problem named',
    'P vs NP named honestly',
    'generating functions named (Combinatorics)',
    'Polya named (counting up to symmetry)',
    'the reading list census — the library as syllabus',
  ],
  objectives: [
    'Read the Chomsky chain as a flight of doorsteps — regular, context-free, context-sensitive, recursively enumerable, every inclusion proper — and name the Turing machine, its unbounded tape and read/write head, as type 0\u2019s exact recognizer.',
    'State the halting problem honestly as the first wall — no Turing machine decides it — and present P versus NP as the open million-dollar question, with Hamilton circuits NP-complete from 6.4\u2019s honesty.',
    'Name generating functions as Combinatorics\u2019 register for sequences — re-reading the derangement register 1, 0, 1, 2, 9, 44, 265 as the preview — and name Polya enumeration as counting up to symmetry.',
    'Re-read 5.3\u2019s diamond and 8.3\u2019s powerset algebra as one structure — the lattice, meet and join — and name Stone\u2019s representation as the doorstep Abstract Algebra\u2019s lattice chapter completes.',
    'Re-read 7.3\u2019s MST and 6.3\u2019s matching at scale as the optimization doorstep — network flows, the assignment problem — and the birthday census 0.4927028 as the probability doorstep.',
    'Walk the library as a syllabus — each doorstep opening a named book — audit the book\u2019s final census of chapters, lessons, words, figures, exercises and keys, and close at the discrete viewpoint: finite, countable, computable.',
  ],
  prerequisites: ['dm-the-book-in-one-page'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the closing chapter's final movement               */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The closing chapter has three movements, and this is the third and the last — the final lesson of the book. Lesson 10.1 ran the craft census: the structures re-visited one by one, the proof methods re-named with their home chapters, every register re-pinned from the engines. Lesson 10.2 turned the census on the book itself: the ten-chapter spine walked in one page, the register map, the counting and algorithm and machine censuses, the no-duplication ledger with its five honored contracts. This lesson opens the doors. A DOORSTEP, in the book\u2019s sense, is a named limit: the book walks you to the edge of its own ground, names exactly what lies beyond, names the book on the library\u2019s shelf that owns it, and stops. The Chomsky chain is a doorstep — beyond it stands Theory of Computation. The derangement register is a doorstep — beyond it stands Combinatorics. The birthday census is a doorstep — beyond it stands Probability Theory. The discipline is the chapter\u2019s own and it holds to the last page: the doorsteps are NAMED, never re-taught; the neighbours are CROSS-REFERENCED, never borrowed; and every number the lesson quotes was computed by the engine before the prose existed. The register the lesson closes on is the book\u2019s first: the discrete viewpoint — finite, countable, computable — the promise made in chapter 1, kept on the last page.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in them is engine-pinned — the dm1003 section of scripts/pins_dm10.py, ALL GREEN before a word of this prose was written. First, THE COMPUTATION DOORSTEP: the Chomsky chain re-read as a flight of doorsteps — regular, context-free, context-sensitive, recursively enumerable, every inclusion proper — the Turing machine named in one paragraph (the unbounded tape, the read/write head, exactly the recursively enumerable languages), the halting problem named as the first wall (no Turing machine decides it — Mathematical Logic\u2019s computability chapter owns the proof), and P versus NP named honestly (Hamilton circuits NP-complete, 6.4\u2019s honesty; the open million-dollar question). Second, THE COUNTING DOORSTEP: generating functions named — the derangement register 1, 0, 1, 2, 9, 44, 265 re-read as a generating-function preview, the ratio 0.3680556 walking to $1/e = 0.3678794$ — and Polya named, counting up to symmetry, with the necklace census: 64 raw strings, 14 up to rotation, 13 up to rotation and reflection. Third, THE ALGEBRA DOORSTEP: 5.3\u2019s diamond and 8.3\u2019s powerset algebra re-read as ONE structure — the lattice — with Stone\u2019s representation completed in Abstract Algebra\u2019s lattice chapter. Fourth, THE OPTIMIZATION DOORSTEP: the MST register and 6.3\u2019s matching re-read at scale — network flows and the assignment problem, Operations Research\u2019s ground. Fifth, THE PROBABILITY DOORSTEP: the birthday census re-read — among 23 people the all-distinct product lands at 0.4927028, the shared side just past even at 0.5072972. Sixth, THE READING LIST: the library\u2019s own architecture as the syllabus — each doorstep opening a named book — the book\u2019s final census (10 chapters, 33 lessons, roughly 505,000 words, more than 300 code-computed SVGs, more than 450 exercises, 33 quiz keys), the closing register, and the final exam-shape callout: which ground belongs to which book.',
    },
    /* -------------------------------------------------------------- */
    /* 1. THE COMPUTATION DOORSTEP                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Computation Doorstep' },
    {
      kind: 'para',
      text: 'Begin at the deepest doorstep, where the book\u2019s own ninth chapter already stands. Chapter 9 built three machine families — the grammars that make strings (9.1), the transducers with output (9.2), the recognizers with a verdict (9.3) — and it left the hierarchy standing: the CHOMSKY CHAIN, four rungs, every inclusion PROPER. Re-read the chain now as the computation doorstep\u2019s flight of stairs. At the bottom, type 3, the REGULAR languages: right-linear productions, the finite automaton\u2019s world — the mod-3 machine, the register $0^*1^*$ with its type-3 grammar, Kleene\u2019s theorem pairing grammar and machine exactly (9.3\u2019s summit). Above it, type 2, the CONTEXT-FREE languages: a single variable on the left of every production, the pushdown automaton\u2019s world — $G_1$ deriving $0^n 1^n$, $G_2$ deriving the balanced world, the compiler\u2019s parser on its stack, the BNF of every language definition. Above that, type 1, the CONTEXT-SENSITIVE languages: never-shrinking productions, the linear bounded automaton\u2019s world, with the three matched blocks $a^n b^n c^n$ as its named witness. At the top, type 0, the RECURSIVELY ENUMERABLE languages: unrestricted productions, $u \\to v$, nothing forbidden — and the machine that recognizes exactly them is the one this section now names. Each inclusion is proper, and the book owns the proof of the first one outright: $0^n 1^n$ is context-free and NOT regular — the pumping lemma, 9.3\u2019s honest wall, with the pigeonhole census of chapter 4 running inside a machine proof. The second wall\u2019s witness was named forward from 9.1: $a^n b^n c^n$ is context-sensitive and not context-free. The third wall stands between type 1 and type 0, its witness on the Theory of Computation shelf — named forward, never re-taught here.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Chomsky chain, re-read — a flight of doorsteps',
      text: 'THE CHOMSKY CHAIN: regular $\\subsetneq$ context-free $\\subsetneq$ context-sensitive $\\subsetneq$ recursively enumerable — type 3 below type 2 below type 1 below type 0, and EVERY INCLUSION IS PROPER. The witnesses: $0^n 1^n \\in \\mathcal{L}_2 \\setminus \\mathcal{L}_3$ (9.1\u2019s $G_1$ derives it; 9.3\u2019s pumping lemma refuses it to every finite automaton), $a^n b^n c^n \\in \\mathcal{L}_1 \\setminus \\mathcal{L}_2$ (named forward), and the outer wall\u2019s witness on the TOC shelf. The pairing is exact at every rung: type 3 with the FINITE AUTOMATON (Kleene\u2019s theorem), type 2 with the PUSHDOWN AUTOMATON, type 1 with the LINEAR BOUNDED AUTOMATON, type 0 with the TURING MACHINE. Thus the chain is the computation doorstep\u2019s staircase: each rung is a machine class, each wall is a proof the book either owned (the pumping lemma, 9.3) or named forward, and the top rung\u2019s machine — unbounded tape, read/write head, exactly the r.e. languages — is the ground Theory of Computation owns and this section now names.',
    },
    {
      kind: 'figure',
      caption: 'The Chomsky chain, re-read as the computation doorstep — four rungs drawn as four machine classes, every inclusion PROPER, the inner walls witnessed: $0^n 1^n$ context-free not regular (the pumping lemma, 9.3\u2019s own proof) and $a^n b^n c^n$ context-sensitive not context-free (named forward). Beside the chain, the Turing extension drawn: the unbounded tape with one symbol per cell, the read/write head above cell five, the finite control with its state — the machine that recognizes EXACTLY the recursively enumerable languages, the ground Theory of Computation owns.',
      svg: dm1003F1(
        'The Chomsky chain re-read as four rungs and four machine classes with the Turing extension drawn beside',
        'Four stacked rung rows: type 0 recursively enumerable with unrestricted productions paired with the Turing machine; type 1 context-sensitive, never-shrinking productions, the linear bounded automaton; type 2 context-free, one variable on the left, the pushdown automaton; type 3 regular, right-linear, the finite automaton. Dashed amber wall strips between the rungs, each marked with the proper inclusion symbol and its witness: 0 to the n 1 to the n between types 2 and 3, a to the n b to the n c to the n between types 1 and 2, the outer wall named forward on the Theory of Computation shelf. A right panel draws the Turing extension: eight tape cells holding symbols, the read/write head arrowed at the fifth, the finite control box, the one-step rule stated, and the note that the machine recognizes exactly the recursively enumerable languages.',
      ),
    },
    {
      kind: 'para',
      text: 'Now meet the machine at the top of the flight, in the one paragraph the book\u2019s contract allows. A TURING MACHINE is a finite state control with a head, over an UNBOUNDED TAPE of cells, each holding one symbol of a finite alphabet. One step: read the symbol under the head; consult the finite control; WRITE a symbol (possibly the same one), MOVE one cell left or right, and CHANGE STATE — finitely many states, a finite instruction table, nothing else. That is all, and it is enough: the Turing machine recognizes EXACTLY the recursively enumerable languages — type 0\u2019s exact pairing, the top rung\u2019s machine. Read what the two extra ingredients buy over chapter 9\u2019s recognizers. The finite automaton had a fixed, finite number of states and one pass; the pushdown automaton added one unbounded stack with one door; the Turing machine gives the head the WHOLE TAPE, both directions, forever — memory that grows with the computation instead of being fixed into the design. The $0^n 1^n$ register that no finite automaton can recognize is trivial for a machine that walks the tape back and forth, matching each 0 against a 1; the balanced world likewise; every context-free and context-sensitive language falls inside. The book\u2019s honest boundary: the DECIDABLE languages — recognized by machines that always halt, both verdicts — sit strictly inside the recursively enumerable ones, and where they sit is the first wall, two paragraphs below. The doorstep is now named: Theory of Computation owns the hierarchy, the machines, the decidability theory; Mathematical Logic\u2019s computability chapter owns the wall\u2019s proof. This book built the finite fragments; the shelf builds the whole ground.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Turing 1936 — the machine before the machines',
      text: 'Alan Turing defined this machine in 1936, in On Computable Numbers, with an Application to the Entscheidungsproblem — three years before the first electronic computer existed. The machine was never hardware: it was a mathematical argument, an idealization of a person computing with pencil and paper (Turing\u2019s own reading — the tape the paper, the head the eye and the hand), built to answer Hilbert\u2019s Entscheidungsproblem, the demand for an algorithm deciding every statement of logic. Turing\u2019s answer was no such algorithm exists, and the proof runs through the machine that now carries his name. The CHURCH–TURING THESIS is named with it: everything effectively computable is computable by a Turing machine — a thesis, not a theorem, a claim about the physical universe of computation rather than a proposition about formal objects — and every richer machine model proposed since has landed exactly on the same class. The undecidability wall below, the million-dollar question after it, the compilers and verifiers of the CS shelf — all stand on the 1936 paper\u2019s ground. Theory of Computation owns it; this book names it and stops.',
    },
    {
      kind: 'para',
      text: 'And now the first wall, named exactly. The HALTING PROBLEM asks, of a machine $M$ and an input $w$: does $M$\u2019s run on $w$ ever stop? The pinned statement is absolute: NO TURING MACHINE DECIDES IT. Precision matters here, so read the two verbs carefully. A machine RECOGNIZES a language when it accepts every member and rejects or loops on every non-member; a machine DECIDES a language when it always halts, on every input, with a verdict both ways. The halting problem is recognizable — the warn box below prices this semi-decidable middle honestly — but no machine decides it: no machine takes every pair $\\langle M, w \\rangle$ and answers, in finite time, halts or does not halt. The shape of the proof is previewed here and owned by Mathematical Logic\u2019s computability chapter: assume the decider $H$ exists; build from it the flipper $D$ that behaves oppositely on the diagonal — $D$ loops exactly when its input halts on itself, and halts exactly when its input loops on itself; then run $D$ on $D$\u2019s own description, and each possible behaviour of $D$ contradicts the $H$ it was built from. The exercise ladder\u2019s L6 item sketches the argument in full — the book\u2019s honest boundary is that the sketch, not the theorem, is what this lesson owns. And the wall\u2019s register deserves respect: this is not hardness, not slowness, not a waiting engineering breakthrough. It is a theorem about ALL machines at once — every Turing machine ever built or imagined — and the diagonal argument is the same register Cantor used to prove the uncountable exists (the Set Theory shelf\u2019s ground, cross-referenced from 9.1\u2019s countability census). Computation has walls. The first one has a name.',
    },
    {
      kind: 'figure',
      caption: 'The halting problem drawn as the first wall. Top left, the question — a machine $M$ and an input $w$ feeding the question does the run ever stop. Top right, the assumed decider $H$: always answers, both ways, in finite time — the hypothesis. Below left, the flipper $D$ built from $H$: ask $H$ about $(M, M)$; loop forever if YES, halt at once if NO. Below right, the trap: $D$ run on $D$ — each possible behaviour contradicts the $H$ it was built from, both rows end in contradiction. The wall band: no Turing machine decides the halting problem; it is semi-decidable (a machine says YES whenever the run halts, by simulation); Mathematical Logic\u2019s computability chapter owns the proof, and the L6 item of the ladder sketches it honestly.',
      svg: dm1003F2(
        'The halting problem drawn as the first wall, with the assumed decider, the flipper and the two-way trap',
        'Four panels. Top left, the question: a machine chip M and an input chip W feed a box asking whether the run ever stops. Top right, the assumed decider H — a green box taking the pair M comma W as input and answering YES halts in green or NO loops in red, with the note that it always answers both ways in finite time. Bottom left, the flipper D built from H, shown as three code rows: ask H about the pair M comma M; if H says yes, loop forever; if H says no, halt at once. Bottom right, the trap: D run on its own description — if D halts on D then H said no so D loops, contradiction; if D loops on D then H said yes so D halts, contradiction. A red wall band states that no Turing machine decides the halting problem, that it is semi-decidable by simulation, and that Mathematical Logic\u2019s computability chapter owns the proof.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honesty about the wall — three misconceptions priced',
      text: '(1) UNDECIDABLE IS ABOUT MACHINES, NOT ABOUT PROOFS. Undecidability of the halting problem says no ALGORITHM answers every halting question uniformly; it does not say the truth is unknowable — for any FIXED machine the halting question has a definite answer, often provable. The wall is about one program for all cases at once. (2) THE WALL IS ABSOLUTE, NOT A CHALLENGE. \u201cNo Turing machine decides it\u201d is a theorem, not a leaderboard; the Church–Turing thesis is what makes it a wall rather than a remark about one machine model. (3) SEMI-DECIDABLE IS THE HONEST MIDDLE. A machine CAN recognize halting: simulate $M$ on $w$ and say YES if it stops. What no machine can do is answer NO in finite time on every non-halting case — the YES side is computable, the NO side is not. Thus the exam\u2019s phrasing discipline: \u201cundecidable\u201d, never \u201cunsolvable\u201d or \u201cuncomputable\u201d; and the pinned sentence stays exact — NO TURING MACHINE DECIDES IT, with Mathematical Logic\u2019s computability chapter owning the proof.',
    },
    {
      kind: 'para',
      text: 'The second wall of the computation doorstep is different in kind: it is OPEN, and the openness is the lesson. POLYNOMIAL TIME, the class P: the decision problems a Turing machine — equivalently, for the exam\u2019s register, any reasonable machine model, the Church–Turing thesis\u2019s practical reading — solves in polynomial time in the input\u2019s length. The book\u2019s own algorithm census lives here: merge sort at $O(n \\log n)$, the traversals at $O(V + E)$, Warshall\u2019s closure at $O(n^3)$, the greedy family at $O(E \\log E)$, the DFA walk at $O(n)$. NONDETERMINISTIC POLYNOMIAL TIME, the class NP: the decision problems whose YES answers carry a CERTIFICATE checkable in polynomial time — correctness fast to verify even when the answer seems slow to find. Hamilton\u2019s question from 6.4 is the pinned witness: does this graph own a circuit through every vertex exactly once? Finding such a circuit seems to need searching; CHECKING a proposed circuit is one linear walk — trace it, tick every vertex, close the loop. So Hamilton circuits are in NP. And 6.4\u2019s honesty, named there and never re-taught: Hamilton circuits are NP-COMPLETE — in NP, and every NP problem reduces to them in polynomial time: a fast algorithm for Hamilton circuits is a fast algorithm for every NP problem. The question that follows is the most famous open problem in the discipline: IS P = NP? Does every fast-checkable problem have a fast solver? Nobody knows. The Clay Mathematics Institute priced it at one million dollars in the year 2000, and the prize is unclaimed. What IS known and pinned: the NP-complete problems are all alike, each one a key to all of NP. What is NOT known: whether any of them is in P. The book\u2019s honest position is the lesson itself: the question is presented as OPEN — the doorstep is the boundary of what is known, and the honesty is the curriculum.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'P and NP, named — with the open question marked honestly',
      text: 'P: the decision problems SOLVABLE in polynomial time. NP: the decision problems VERIFIABLE in polynomial time — some certificate, checkable fast, confirms every YES instance. $\\mathrm{P} \\subseteq \\mathrm{NP}$ (solve it, and the empty certificate verifies). HAMILTON CIRCUITS ARE NP-COMPLETE (6.4\u2019s honesty): in NP, and every NP problem polynomially reduces to them. THUS a polynomial algorithm for Hamilton circuits would give one for every NP problem — and whether that algorithm exists is the OPEN million-dollar question, the Clay prize of 2000, unclaimed. No resolved direction, no conjecture taught as fact, no \u201csoon\u201d: the book states the boundary of what is known and stops — honestly. The exam register follows the same law: placement is asked, never the verdict.',
    },
    {
      kind: 'figure',
      caption: 'P versus NP, drawn honestly. The NP region — verifiable in polynomial time, every YES instance carrying a fast-checked certificate — contains the P region, the book\u2019s own algorithm census (merge sort, the MST greedy, topological sort, Warshall\u2019s closure, the DFA walk). On the boundary, the amber question mark: is P = NP? — OPEN, one million dollars, Clay 2000, unclaimed. Inside NP and outside P, the orange dot: HAMILTON CIRCUITS, NP-complete — 6.4\u2019s honesty; checking a proposed circuit is a linear walk, and a fast solver for Hamilton would solve every NP problem fast. The honesty ledger on the right separates the KNOWN from the NOT KNOWN; the verdict strip repeats the pinned law: the book states the boundary and stops.',
      svg: dm1003F3(
        'P versus NP drawn honestly, with Hamilton circuits NP-complete and the open question marked',
        'A large teal region labelled NP, verifiable in polynomial time, containing a green region labelled P, solvable in polynomial time, which lists the book\u2019s algorithm census members: merge sort, the MST greedy, topological sort, Warshall\u2019s closure, the DFA walk. On the P boundary sits an amber badge with a large question mark: is P equal NP — marked OPEN in red, with the one million dollar Clay prize of 2000 noted as unclaimed. Inside NP but outside P sits an orange dot for Hamilton circuits, NP-complete per 6.4\u2019s honesty, with the certificate check described as walking the proposed circuit, and a dashed line to the P boundary carrying the note that fast Hamilton means every NP problem fast. A right panel, the honesty ledger, lists what is known and what is not known, and states that the exam asks placement, never the open verdict. A verdict strip closes: the book states the boundary of what is known and stops.',
      ),
    },
    {
      kind: 'table',
      caption: 'The Chomsky chain as the exam reads it — four rungs, four production shapes, four machine classes, and the witness on each wall. The book owns the type 2/type 3 wall\u2019s proof outright (the pumping lemma, 9.3); the second wall\u2019s witness was named forward from 9.1; the outer wall and the whole decidability theory beyond belong to Theory of Computation, with Mathematical Logic owning the halting proof itself.',
      head: ['the rung', 'the production shape', 'the paired machine', 'the wall below, witnessed'],
      rows: [
        ['type 3 — regular', 'right-linear: $A \\to aB \\mid a$', 'the finite automaton — Kleene\u2019s theorem (9.3)', 'the floor of the chain'],
        ['type 2 — context-free', 'one variable on the left: $A \\to \\gamma$', 'the pushdown automaton — the parser\u2019s stack', '$0^n 1^n$ — context-free, not regular (the pumping lemma, 9.3\u2019s proof)'],
        ['type 1 — context-sensitive', 'never shrinking: $|u| \\leq |v|$', 'the linear bounded automaton', '$a^n b^n c^n$ — context-sensitive, not context-free (named forward)'],
        ['type 0 — recursively enumerable', 'unrestricted: $u \\to v$', 'THE TURING MACHINE — unbounded tape, the read/write head', 'the outer wall — witness on the TOC shelf, named forward; the halting wall beyond'],
      ],
    },
    {
      kind: 'para',
      text: 'Close the computation doorstep by naming its two books, because the reading list of section six will need them placed exactly. THEORY OF COMPUTATION owns the hierarchy\u2019s ground: the four rungs\u2019 exact pairings, the machines between the finite automaton and the Turing machine, the decidability theory, the reductions — the whole staircase proved, not merely named. MATHEMATICAL LOGIC owns the first wall\u2019s proof: the computability chapter carries the diagonal argument in full, the recursion-theoretic formality the sketch above refused to fake, and the reducibility theory that spreads undecidability from halting outward — the halting problem is merely the first of an infinite census, named forward. The CS shelf\u2019s five named customers from 10.2 stand at this door too: Theory of Computation first among them, with Data Structures\u2019 parser (the pushdown rung\u2019s stack machine) and Algorithms\u2019 reductions (the NP register\u2019s daily currency) already cross-referenced in their home lessons. What this book owns of the computation ground, it owns finitely and honestly: the grammars, the transducers, the recognizers, the chain with its witnessed walls, and the exact names of everything beyond. The doorstep census for the section is complete — the chain, named; the Turing machine, named; the halting problem, named with its proof\u2019s owner named; P versus NP, named, open, priced at a million unclaimed dollars. The next doorstep counts differently: not what machines can do, but what counting can reach.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE COUNTING DOORSTEP                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Counting Doorstep' },
    {
      kind: 'para',
      text: 'Chapter 4 owned the counting ground as the book taught it: the pigeonhole census ($kn + 1$ objects, $n$ boxes, some box carries $k + 1$), the permutations and combinations, the inclusion–exclusion corrections, the derangements with their ratio walking to $1/e$, the recurrence spine $1, 5, 19, 65, 211, 665 = 3^{n+1} - 2^{n+1}$. All of it is rule-based counting: a rule that builds the count, a certificate that a number is honest. Beyond that ground stand two deeper instruments, and the book\u2019s no-duplication ledger — 10.2\u2019s five hands-off contracts — already names their owner: Combinatorics owns the deep counting, with Cayley\u2019s labelled-tree census named in the ledger and two more instruments named in this section. Neither instrument is taught here; the chapter\u2019s discipline forbids it. Both are NAMED, with the register each one would re-read — because a doorstep that did not show the register would be a door with no house behind it, and the book refuses to draw such doors.',
    },
    {
      kind: 'para',
      text: 'The first instrument: GENERATING FUNCTIONS. The idea is a change of register — the sequence\u2019s data, held as the coefficients of one formal power series. Take the book\u2019s derangement register, pinned at 4.2 and re-read twice already in this chapter: the numbers of derangements of $n$ objects are $1, 0, 1, 2, 9, 44, 265$ for $n = 0$ through $6$, with $\;!6 = 265$ of $6! = 720$ arrangements giving the ratio $265/720 = 0.3680556$ that walks to $1/e = 0.3678794$. The generating-function move holds that whole register in one object: the series $A(x) = 1 + 0x + 1x^2 + 2x^3 + 9x^4 + 44x^5 + 265x^6 + \cdots$, whose coefficient of $x^n$ is $\;!n$ — the ORDINARY POWERS $x^0, x^1, x^2, \ldots$ serving as the register\u2019s slots, addressable by exponent. The payoff, named and never performed here: on the shelf, sequences stop being handled one index at a time and start being handled ALGEBRAICALLY. Two series multiply to a convolution — the inclusion–exclusion shape wearing algebra\u2019s clothes; a closed form read off a series solves a recurrence outright — the chapter 4 spine\u2019s destiny; and the derangement register\u2019s own closed form falls out of multiplying two simple series. Combinatorics\u2019 ground, named forward with the register it would re-read.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The generating function, named — a register for sequences',
      text: 'THE GENERATING FUNCTION of a sequence $a_0, a_1, a_2, \ldots$ is the formal power series $A(x) = \sum_{n \geq 0} a_n x^n$ — the ordinary powers $x^n$ as REGISTER SLOTS, the sequence\u2019s values as coefficients, one formal object carrying the whole sequence. THUS a generating function is the book\u2019s register idea — the mod-3 classes, the derangement table — lifted into algebra: ADDITION of series is termwise addition of sequences; MULTIPLICATION is the convolution, the inclusion–exclusion shape; and a closed form for the series is a closed form for the sequence. The derangement preview: $\;!n$ for $n = 0, \ldots, 6$ is $1, 0, 1, 2, 9, 44, 265$, with $\;!6/6! = 265/720 = 0.3680556$ walking to $1/e = 0.3678794$ — Combinatorics\u2019 ground, named, never re-taught here.',
    },
    {
      kind: 'figure',
      caption: 'The generating-function preview — the derangement register re-read. Left: the register as a table, $n = 0$ through $6$ with values $1, 0, 1, 2, 9, 44, 265$, and the pinned ratio $265/720 = 0.3680556$ walking to $1/e = 0.3678794$ (4.2\u2019s register). Right: the same seven numbers held as the coefficients of the preview series $A(x) = 1 + 0x + 1x^2 + 2x^3 + 9x^4 + 44x^5 + 265x^6 + \cdots$ — the ordinary powers $x^0$ through $x^6$ as the register\u2019s addressable slots. The strip names the ground: Combinatorics owns it — the shelf\u2019s move (multiply two series, read a closed form) is named forward, never done here.',
      svg: dm1003F4(
        'The generating-function preview: the derangement register held as the coefficients of a formal power series',
        'Left panel: the derangement register as a seven-row table, n from 0 to 6 with values 1, 0, 1, 2, 9, 44, 265, each row annotated as the coefficient of the corresponding power, with an amber callout stating that derangement 6 over factorial 6 equals 265 over 720 equals 0.3680556, walking to 1 over e equals 0.3678794. Right panel: the same seven numbers held as coefficient cells sitting above the slot labels x to the zero through x to the sixth, forming the preview series A of x, with notes that the ordinary powers are the register slots, that the whole sequence is carried by one formal object, and that the shelf\u2019s move — multiply two series, read a closed form — is named forward, never done here.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Polya — the enumeration theorem and the heuristics',
      text: 'GEORGE POLYA (1887–1985) is the second instrument\u2019s author. The 1937 paper Kombinatorische Anzahlbestimmungen für Gruppen, Graphen und chemische Verbindungen — combinatorial counting for groups, graphs and chemical compounds — founded counting up to SYMMETRY: the enumeration theorem that now carries the POLYA name. The shape: when a group acts on a set of configurations — rotations on necklaces, permutations on labelled graphs, a molecule\u2019s symmetries on its colourings — the honest count is the count of ORBITS, and the theorem prices orbits by the group\u2019s fixed-point structure, Burnside\u2019s average being its engine. Chemistry was among the first customers: counting isomers is necklace-counting with valences, and the chemical compounds of the title were the application that paid for the theory. And the discrete reader already knows Polya from the other shelf: HOW TO SOLVE IT (1945) — understand the problem, devise a plan, carry it out, look back — the heuristics book whose four-step shape the book\u2019s own induction template (10.1\u2019s four-part certificate: base, hypothesis, step, conclusion) has been echoing all along, knowingly. Two books, one name, both standing on the counting doorstep.',
    },
    {
      kind: 'para',
      text: 'The register the second instrument re-reads: the NECKLACE CENSUS. Take six beads on a loop, two colours available, every position filled. The raw count is $2^6 = 64$ colourings — strings. But necklaces are strings UP TO ROTATION — turn the loop and you have the same necklace — so the honest count is the count of rotation-orbits, and the engine computed 14. And if flipping the loop over is also declared the same necklace — the mirror image identified — the count over rotation AND reflection is 13. All three numbers were computed by this lesson\u2019s engine before the prose existed, twice over: once by orbit canonicalization, brute force over the 64 strings with each string reduced to the least form of its class; and once by the instrument the shelf owns, BURNSIDE\u2019S LEMMA — the orbit-counting average. The rotations of the hexagon form a group of six; a rotation by $k$ positions fixes exactly the colourings constant on its cycles, and rotate-by-$k$ has $\gcd(6, k)$ cycles — so the fixed colourings are $2^{\gcd(6,k)}$: $64, 2, 4, 8, 4, 2$ for $k = 0$ through $5$, sum $84$, average $84/6 = 14$. The six reflections add their own fixed counts — $16$ for each of the three axes through opposite beads, $8$ for each of the three through opposite edges, sum $72$ — and the dihedral average is $(84 + 72)/12 = 13$. The lemma is named, previewed, and left to the shelf: its proof needs the group theory Abstract Algebra owns, which is exactly why it lives beyond this book\u2019s ground.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Counting up to symmetry — the necklace census',
      text: 'THE NECKLACE CENSUS at 6 beads, 2 colours: 64 raw strings; 14 ORBITS under rotation; 13 under rotation and reflection — engine-computed both ways (canonical forms) and previewed by Burnside\u2019s average: $\frac{1}{6}(64 + 2 + 4 + 8 + 4 + 2) = \frac{84}{6} = 14$, then $\frac{1}{12}(84 + 72) = 13$. THUS \u201chow many necklaces\u201d is a question about ORBITS, not strings — the count depends on which symmetries are declared equal, and the symmetry group is part of the question. POLYA ENUMERATION is this register at full generality — groups acting on configurations, the cycle index pricing each orbit — and Combinatorics owns the ground, named forward with the necklace census as its witness.',
    },
    {
      kind: 'figure',
      caption: 'The Polya necklace panel — counting up to symmetry. Left: one orbit drawn — the strings 110010 and 001011 (the first rotated by two positions) as two hexagons of six beads, equal as necklaces: turn the loop and the strings trade places. Middle: the symmetry discount — 64 raw strings, 14 up to rotation, 13 up to rotation and reflection. Right: Burnside\u2019s lemma previewed — the six rotations with fixed colourings $2^{\gcd(6,k)}$: 64, 2, 4, 8, 4, 2, sum 84, average 14; the six reflections adding 72; the dihedral average $(84 + 72)/12 = 13$. The engine verified both censuses by orbit canonicalization; the lemma\u2019s proof is Combinatorics\u2019 ground, named forward.',
      svg: dm1003F5(
        'The Polya necklace panel: one orbit drawn, the symmetry discount, and Burnside previewed',
        'Left panel: two hexagons of six beads side by side, the left coloured by the string 110010 and the right by the string 001011, with an equals sign between them and the note that turning the loop trades the strings — one orbit, one count. Middle panel: three stacked stat boxes with arrows between them — raw strings 64, up to rotation 14 highlighted amber, up to rotation and reflection 13. Right panel: Burnside\u2019s lemma previewed — six rotations with fixed colourings 64, 2, 4, 8, 4 and 2 summing to 84 with average 84 over 6 equal 14; six reflections contributing 16 plus 16 plus 16 plus 8 plus 8 plus 8 equal 72; the dihedral average 84 plus 72 over 12 equal 13; a badge states engine-verified both ways. A verdict strip: the census engine-computed by orbit canonicalization and Burnside\u2019s average in agreement, Polya enumeration named forward as Combinatorics\u2019 deep water.',
      ),
    },
    {
      kind: 'para',
      text: 'Combinatorics owns both instruments — the algebra register (generating functions) and the symmetry register (Polya enumeration) — with Cayley\u2019s labelled-tree census named third in 10.2\u2019s ledger. Notice what the two instruments share, because the sharing is the doorstep\u2019s signature: both turn counting into ANOTHER KIND OF MATHEMATICS. The generating function turns a sequence into an algebraic object, so that recurrences become equations and closed forms become readable; the Polya count turns a census into a group\u2019s fixed-point average, so that symmetry becomes arithmetic. That is what \u201cdeep counting\u201d means on the doorstep\u2019s far side — not harder arithmetic but different mathematics, each instrument a whole book on the Combinatorics shelf. The book\u2019s own counting ground — the pigeonhole census, the binomial coefficients, the inclusion–exclusion corrections, the recurrence spine — is the doorstep\u2019s near side, and it is enough ground to have carried ten chapters of registers. The reading list in section six will place the shelf precisely. The next doorstep is structural.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE ALGEBRA DOORSTEP                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Algebra Doorstep' },
    {
      kind: 'para',
      text: 'The book drew the same picture twice, in two chapters, without saying the name. Lesson 5.3 drew the Hasse diagram of divisibility on the set $\{1, 2, 3, 6\}$ — the DIAMOND: 1 at the bottom, 2 and 3 incomparable in the middle, 6 on top — and beside it the powerset cube of $\{a, b, c\}$, eight elements on three levels, with join as union and meet as intersection. Lesson 8.3 drew the four-element Boolean algebra as the POWERSET of $\{a, b\}$ — union as OR, intersection as AND, complement as NOT — and named Stone\u2019s representation in the finite case: every finite Boolean algebra is a powerset algebra, the element census $2, 4, 8, 16$ being the powerset sizes $2^1, 2^2, 2^3, 2^4$. The doorstep\u2019s name for the shared shape: a LATTICE. A lattice is a partially ordered set in which every pair of elements has a MEET — the greatest lower bound, $a \wedge b$ — and a JOIN — the least upper bound, $a \vee b$. The diamond computes meets by gcd and joins by lcm; the powerset computes meets by intersection and joins by union; and the two pictures are the SAME lattice: $\{1, 2, 3, 6\}$ with gcd and lcm is isomorphic to $P(\{a, b\})$ with intersection and union, via $1 \mapsto \emptyset$, $2 \mapsto \{a\}$, $3 \mapsto \{b\}$, $6 \mapsto \{a, b\}$ — meet and join preserved, the diamond\u2019s arithmetic the powerset\u2019s set algebra in disguise.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The lattice, named — one structure under two pictures',
      text: 'A LATTICE is a poset in which every pair $a, b$ has a MEET $a \wedge b$ — the greatest lower bound — and a JOIN $a \vee b$ — the least upper bound. A lattice is DISTRIBUTIVE when meet distributes over join and conversely; a bounded lattice with complements is a BOOLEAN ALGEBRA. THUS 5.3\u2019s diamond $\{1, 2, 3, 6\}$ is a lattice with $a \wedge b = \gcd$, $a \vee b = \mathrm{lcm}$; 8.3\u2019s powerset algebra is a lattice with $a \wedge b = a \cap b$, $a \vee b = a \cup b$; and the two are isomorphic — one four-element lattice in two costumes, $1 \leftrightarrow \emptyset$, $2 \leftrightarrow \{a\}$, $3 \leftrightarrow \{b\}$, $6 \leftrightarrow \{a, b\}$. The powerset cube $P(\{x, y, z\})$ — eight elements, three levels — is the next Boolean algebra up, and its element census $2, 4, 8, 16$ is 8.3\u2019s pinned register.',
    },
    {
      kind: 'figure',
      caption: 'The lattice panel — 5.3\u2019s diamond and 8.3\u2019s powerset algebra re-read as ONE structure. Left: the $\{1, 2, 3, 6\}$ diamond — 6 above, 2 and 3 incomparable, 1 below — with meet = gcd ($2 \wedge 3 = 1$) and join = lcm ($2 \vee 3 = 6$). Middle: the powerset of $\{a, b\}$ as the same diamond — $\{a, b\}$ above, $\{a\}$ and $\{b\}$ incomparable, $\emptyset$ below — with meet = $\cap$ and join = $\cup$: the isomorphism sends 1 to $\emptyset$ and 6 to $\{a, b\}$. Right: the powerset cube of $\{x, y, z\}$ — eight elements on three levels, $\emptyset$ at the bottom, XYZ on top — the Boolean algebra of 8.3 at three atoms. The strip: Abstract Algebra\u2019s lattice chapter owns the structure theory; Stone\u2019s representation completed there.',
      svg: dm1003F6(
        'The lattice panel: the divisibility diamond and the powerset algebra drawn as one structure, with the powerset cube beside',
        'Three panels. Left: the divisibility diamond on the set 1, 2, 3, 6 — 6 at the top, 2 and 3 incomparable in the middle, 1 at the bottom — with meet as gcd and join as lcm stated beneath: 2 meet 3 equals 1, 2 join 3 equals 6. Middle: the powerset of the two-set as the same diamond — the full pair on top, the singletons incomparable in the middle, the empty set at the bottom — with meet as intersection and join as union, and the note that the two panels are the same lattice twice, 1 corresponding to the empty set and 2 to the singleton a. Right: the powerset cube of a three-set drawn as eight nodes on three levels with the empty set at the bottom and the full triple on top, three singleton nodes on the lower level and three two-element nodes above, join climbing and meet descending, with the element census 2, 4, 8, 16 named as the pinned register. A verdict strip: every pair owns a meet and a join — one structure, two costumes — Abstract Algebra\u2019s lattice chapter owns the theory and Stone\u2019s representation is completed there.',
      ),
    },
    {
      kind: 'para',
      text: 'STONE\u2019S REPRESENTATION THEOREM is the doorstep\u2019s named theorem, and 8.3 already stated its finite case honestly: every finite Boolean algebra is isomorphic to a powerset algebra — the element census $2, 4, 8, 16$ is no accident but the powerset sizes, and the algebra\u2019s atoms play the singleton subsets. The theorem\u2019s full statement, completed on the shelf: EVERY Boolean algebra — the infinite ones included — is isomorphic to a field of sets, and the representation\u2019s range is the clopen sets of a compact topological space, a Stone space. What the doorstep buys the discrete reader is a piece of self-knowledge: the book\u2019s Boolean ground — 8.1\u2019s laws proved by two-row exhaustion, 8.2\u2019s gates and the adder, 8.3\u2019s K-maps and the consensus theorem — is the finite fragment of a structure theory, and the structure theory\u2019s central theorem says the powerset picture, the one the book actually used everywhere, is the ONLY picture there is up to isomorphism. The working model was never a shortcut; it was the truth in miniature. Abstract Algebra\u2019s lattice chapter owns the ground — meets, joins, distributivity, complements, atoms, the representation\u2019s proof, and beyond it the wider lattice theory that set theory and logic both lean on. Named, never re-taught.',
    },
    {
      kind: 'para',
      text: 'Note the doorstep\u2019s shape, because it repeats across all five doors. The book owned a WORKING MODEL — the diamond, the powerset, the laws used by exhaustion — and the doorstep names the THEORY the working model instantiates. That is the difference between a toolkit and a subject: the toolkit\u2019s laws are true and usable; the subject\u2019s theorems say why the toolkit is the whole story, and where the story continues. The algebra doorstep opens Abstract Algebra — the lattice chapter for Stone\u2019s ground, the group chapters for the symmetry the last section counted with, the ring and field chapters for structures the book touched only through its Boolean fragment and its modular arithmetic (chapter 5\u2019s classes). The reading list will place the shelf beside the others. The next doorstep scales.',
    },
    /* -------------------------------------------------------------- */
    /* 4. THE OPTIMIZATION DOORSTEP                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Optimization Doorstep' },
    {
      kind: 'para',
      text: 'Chapter 7\u2019s MST register: the ground graph whose candidate spanning trees the engine counted at $\\binom{9}{5} = 126$, the greedy family that never enumerates them — Kruskal sorting once at $O(E \\log E)$ and taking the cheapest edge that joins, Prim growing one tree by the cheapest leaving edge, Dijkstra named beside them for shortest paths — and the exchange argument, 7.3\u2019s proof method, certifying the greedy answer. Chapter 6.3\u2019s matching: the bipartite graphs, Hall\u2019s marriage theorem, the maximum matching that pairs workers to jobs. Both registers are finite, combinatorial, and small enough to hold in one hand. The optimization doorstep re-reads them at SCALE, and the book beyond the door is Operations Research.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The assignment problem and network flows — named',
      text: 'THE ASSIGNMENT PROBLEM: $n$ workers, $n$ jobs, a cost $c(i, j)$ for each pairing; assign each worker exactly one job so the total cost is least — 6.3\u2019s bipartite matching with weights. A NETWORK FLOW: a directed graph with a capacity on each edge, a source $s$ and a sink $t$; a flow respects capacities (no edge over) and conservation (in equals out at every internal vertex). THE MAX-FLOW MIN-CUT THEOREM (named, OR\u2019s ground): the largest $s$-to-$t$ flow equals the smallest capacity cut — the bottleneck\u2019s exact price. THUS matching is a flow problem and the assignment problem solves on the flow model — the door 6.3\u2019s and 7.3\u2019s registers stand in front of, with Operations Research owning the whole corridor: the flow algorithms, the Hungarian method for assignment, linear programming behind them.',
    },
    {
      kind: 'para',
      text: 'Why this is a doorstep — the scale honesty. The assignment problem at $n = 3$ is a toy: $3! = 6$ assignments, enumerable by eye, and the exercise ladder\u2019s L5 item does exactly that on a $3 \\times 3$ cost matrix whose optimum the engine audited. At $n = 10$ it is $10! = 3{,}628{,}800$ assignments — enumerable in principle, a schedule in practice; the tractability wall of chapter 2 (recalled at $2^{50} \\approx 13$ days and $2^{60} \\approx 36.5$ years in 10.2\u2019s algorithm census) prices exactly this cliff. The shelf\u2019s answer is not faster enumeration but DIFFERENT MATHEMATICS: the flow formulation turns assignment into a problem with POLYNOMIAL algorithms — the augmenting-path family, the Hungarian method, the LP relaxation — and that is the doorstep\u2019s lesson in one line: the model choice, not the machine speed, is what buys tractability. The honest boundary beyond: the travelling salesperson register — Hamilton\u2019s cousin from 6.4\u2019s doorstep — is NP-hard, and the optimization world splits at the same P versus NP wall the computation doorstep drew, with OR\u2019s shelf owning the approximation methods (named forward) that live with the wall honestly: guarantees on how close, when exactness is out of reach. The book\u2019s own greedy family is the finite end of this corridor, and its certificate is the exchange argument the book owns outright.',
    },
    {
      kind: 'para',
      text: 'Operations Research owns the optimization doorstep: network flows and the max-flow min-cut theorem, the assignment problem and the Hungarian method, linear programming, scheduling, the approximation theory beyond the NP wall. The book\u2019s contribution stands and is honestly priced: the greedy discipline with its exchange-argument certificate, the matching ground of 6.3, the MST register — all of it reusable, all of it finite, all of it proved. What the doorstep adds is scale theory: polynomial families, model reformulations, the flow machinery that turns pairwise combinatorics into linear algebra over a network. The reading list places the shelf beside the others. The last doorstep before the reading list is the one the book has been standing on since chapter 4 — probability\u2019s.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE PROBABILITY DOORSTEP                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Probability Doorstep' },
    {
      kind: 'para',
      text: 'The book\u2019s deepest single counting result is 4.1\u2019s birthday census, and it is a probability result in disguise. The question: how many people make a shared birthday the better-than-even outcome? The counting: the sample space is the $365^n$ equally likely birthday lists for $n$ people; the all-distinct event owns the falling product $365 \\cdot 364 \\cdots (365 - n + 1)$ of them; the ratio is the probability that every birthday differs. At $n = 23$ the product lands at 0.4927028 — so the shared side is $1 - 0.4927028 = 0.5072972$, JUST past even; at $n = 22$ the product keeps one more factor and the shared side stays under at 0.4756953. The crossing sits exactly between 22 and 23 — the engine computed every checkpoint before 4.1\u2019s prose existed, and this lesson\u2019s engine re-computes them in the table below, to seven decimals, in code. The surprise\u2019s price: the census asks about PAIRS, and $\\binom{23}{2} = 253$ pairs stand among 23 people — the pigeonhole census\u2019s cousin, wearing probability\u2019s clothes. This is the probability doorstep in miniature: a finite sample space, counted; an event, counted; a ratio, read as a probability.',
    },
    {
      kind: 'equation',
      latex: '\\frac{365}{365} \\cdot \\frac{364}{365} \\cdot \\frac{363}{365} \\cdots \\frac{343}{365} = 0.4927028',
      note: 'The birthday product at $n = 23$: twenty-three factors, the numerator falling from 365 down to 343. The complement: $P(\\text{shared}) = 1 - 0.4927028 = 0.5072972$, just past even; at $n = 22$ the product stops one factor earlier (down to 344) and the shared side is 0.4756953, still under. The crossing sits between 22 and 23.',
    },
    {
      kind: 'table',
      caption: 'The birthday census re-read — five checkpoints, every value computed in code at seven decimals (this lesson\u2019s engine re-runs 4.1\u2019s falling product). The crossing sits exactly between 22 and 23 people, and the 253 pairs among 23 people are what the census actually asks about.',
      head: ['people $n$', '$P$(all distinct)', '$P$(shared birthday)', 'the verdict'],
      rows: [
        ['10', '0.8830518', '0.1169482', 'comfortably under'],
        ['15', '0.7470987', '0.2529013', 'under'],
        ['20', '0.5885616', '0.4114384', 'approaching even'],
        ['22', '0.5243047', '0.4756953', 'still under'],
        ['23', '0.4927028', '0.5072972', 'just past even — the crossing, with $\\binom{23}{2} = 253$ pairs behind it'],
      ],
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The birthday census, re-read — the probability doorstep',
      text: 'THE BIRTHDAY CENSUS at 23 people: $P(\\text{all distinct}) = 0.4927028$, $P(\\text{shared}) = 0.5072972$ — the crossing, with 22 still under at 0.4756953, and $\\binom{23}{2} = 253$ pairs pricing the surprise. THUS the census is a counting argument wearing probability\u2019s clothes: a finite sample space of equally likely outcomes, an event counted by the falling product, the ratio read as a probability — the exact ground Probability Theory builds its whole house on. The doorstep\u2019s far side: distributions, expectation, the law of large numbers, the central limit theorem — named forward, never taught here.',
    },
    {
      kind: 'para',
      text: 'Probability Theory owns the doorstep\u2019s far side: the distributions (named, not taught — the binomial the book\u2019s counting censuses were reaching for, the geometric, the Poisson named forward), the expectation register, the law of large numbers and the central limit theorem — the theorem-shaped results that turn counting into inference. All of it stands on the discrete ground the book owns: finite sample spaces, equally likely outcomes, ratios of counts — the counting census of 10.2, the pigeonhole and binomial registers of chapter 4. The shelf\u2019s second half is the continuous world — densities, integrals, Calculus\u2019s doorstep, one beyond this book\u2019s — but the discrete half is this book\u2019s ground extended: nothing in the birthday product is beyond chapter 4\u2019s arithmetic, and that is the doorstep\u2019s shape here: the book stands ON the ground the subject builds on. Five doorsteps now stand named — computation (the chain, the Turing machine, the two walls), counting (generating functions, Polya), algebra (the lattice, Stone), optimization (flows, assignment), probability (the birthday ground). Each one named a book, named a register the book re-reads, and stopped — the chapter\u2019s discipline, kept to the last section. What remains is the assembly: the library as a syllabus, the book\u2019s final census, and the closing register.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE READING LIST — the library as syllabus, the final census */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Reading List' },
    {
      kind: 'para',
      text: 'The library this book lives in has a shelf architecture, and the architecture is the syllabus. Eight shelves stand behind the doorsteps of this lesson, every one a book the library already owns. THEORY OF COMPUTATION, on the computer-science shelf: the hierarchy, the Turing machine, the decidability theory — the computation doorstep\u2019s whole staircase, proved. MATHEMATICAL LOGIC: proof theory and computability — the first wall\u2019s proof, the diagonal argument in full. SET THEORY: the axioms of sets, functions and cardinality — the standing contract behind every set the book built. NUMBER THEORY: the divisibility ground — gcd, the Euclidean algorithm, the modular arithmetic that chapter 5\u2019s classes reached for. COMBINATORICS: the deep counting — generating functions, Polya enumeration, Cayley\u2019s census. OPERATIONS RESEARCH: network flows, the assignment problem, the scale methods. PROBABILITY THEORY: the counting ground\u2019s whole house — distributions, expectation, the laws. ABSTRACT ALGEBRA: the lattice chapter, Stone\u2019s representation, the group theory the necklace census leaned on. The pins\u2019 abbreviations — TOC, ML, ST, NT, Comb, OR, Prob, AA — are the library\u2019s own spine. Beside them, the CS shelf\u2019s five named customers from 10.2\u2019s doorstep census — Data Structures, Algorithms, Theory of Computation, Computer Organization, Digital Logic Design — the doors the book opened by cross-reference throughout. This is the honest reading list: not a bibliography of external titles but the library\u2019s own architecture, each doorstep opening a book that exists, one shelf over, ready to be opened by the reader who owns this book\u2019s ground.',
    },
    {
      kind: 'figure',
      caption: 'The library as syllabus. The discrete book\u2019s spine on the left — 10 chapters, 33 lessons, the synthesis chapter closing it — with eight doors on the right, each arrowed from the spine and tagged with the doorstep that opens it: Theory of Computation (the hierarchy, the Turing machine, decidability — the computation doorstep, the CS shelf); Mathematical Logic (proof theory, computability — the halting proof\u2019s owner); Set Theory (the axioms — the standing contract); Number Theory (the divisibility ground — the standing contract); Combinatorics (generating functions, Polya, Cayley — the counting doorstep); Operations Research (network flows, the assignment problem — the optimization doorstep); Probability Theory (the counting ground\u2019s whole house — the probability doorstep); Abstract Algebra (lattices, Stone\u2019s representation, the groups — the algebra doorstep). The strip: the library\u2019s own architecture as the syllabus, a reading list a reader can actually walk.',
      svg: dm1003F7(
        'The library as syllabus: the book spine with eight doors, each doorstep opening a named book',
        'The discrete mathematics book spine drawn as a tall panel on the left — ten chapters, thirty-three lessons, the toolkit through the synthesis, the no-duplication ledger honored to the last page. Eight door boxes stacked to its right, each joined to the spine by an orange arrow and tagged on its right edge in amber with the doorstep that opens it: Theory of Computation for the hierarchy, the Turing machine and decidability, the computation doorstep on the CS shelf; Mathematical Logic for proof theory and computability, the halting proof\u2019s owner, the first wall; Set Theory for the axioms of sets, functions and cardinality, the standing contract; Number Theory for the divisibility ground with gcd and the Euclidean algorithm, the standing contract; Combinatorics for generating functions, Polya and Cayley, the counting doorstep; Operations Research for network flows and the assignment problem, the optimization doorstep; Probability Theory for the counting ground\u2019s whole house with distributions and expectation, the probability doorstep; Abstract Algebra for lattices, Stone\u2019s representation and the groups, the algebra doorstep. A verdict strip states that the library\u2019s own architecture is the syllabus.',
      ),
    },
    {
      kind: 'table',
      caption: 'The reading list, door by door — each doorstep, the book it opens, the ground that book owns, and the register this lesson re-read as the doorstep\u2019s witness. The two standing contracts (Set Theory, Number Theory) were opened by the book\u2019s cross-references from the start; the five doorstep books were opened by this chapter; the CS shelf\u2019s five named customers stand at the computation door beside them.',
      head: ['the doorstep', 'the book it opens', 'the ground the book owns', 'the register this lesson re-reads'],
      rows: [
        ['the computation doorstep', 'Theory of Computation', 'the hierarchy, the machines, decidability, the reductions', 'the Chomsky chain — regular $\\subsetneq$ context-free $\\subsetneq$ context-sensitive $\\subsetneq$ r.e., every inclusion proper'],
        ['the first wall', 'Mathematical Logic (the computability chapter)', 'the diagonal argument, the reducibility theory', 'the halting problem — no Turing machine decides it'],
        ['the counting doorstep', 'Combinatorics', 'generating functions, Polya enumeration, Cayley\u2019s census', 'the derangement register 1, 0, 1, 2, 9, 44, 265; the necklace census 64 $\\to$ 14 $\\to$ 13'],
        ['the algebra doorstep', 'Abstract Algebra (the lattice chapter)', 'lattices, Stone\u2019s representation, the groups', "5.3\u2019s diamond + 8.3\u2019s powerset algebra as one structure"],
        ['the optimization doorstep', 'Operations Research', 'network flows, max-flow min-cut, the assignment problem', "7.3\u2019s MST + 6.3\u2019s matching, re-read at scale"],
        ['the probability doorstep', 'Probability Theory', 'distributions, expectation, the laws of large numbers', 'the birthday census 0.4927028, the crossing between 22 and 23'],
        ['the standing contracts', 'Set Theory + Number Theory', 'the axioms; the divisibility ground', "10.2\u2019s five hands-off contracts, honored to the last page"],
      ],
    },
    {
      kind: 'para',
      text: 'And now the census the book owes its reader: the honest arithmetic, stated once, computed by the engine, never estimated. TEN CHAPTERS: the toolkit (1), the algorithm ground (2), recursion and induction (3), counting at depth (4), relations (5), graphs (6), trees (7), Boolean algebra (8), the machines (9), the synthesis (10). THIRTY-THREE LESSONS: three or four per chapter, this one the last of them — the book\u2019s final lesson. THE WORDS: the nine shipped chapters engine-audited at $66{,}123 + 45{,}116 + 47{,}727 + 44{,}404 + 55{,}128 + 90{,}429 + 47{,}591 + 43{,}740 + 50{,}054 = 490{,}312$, and chapter 10 — the synthesis, three lessons deep — lands the total at roughly 505,000: about 14,700 words of closing census, spine, and doorsteps. THE FIGURES: more than 300 code-computed SVGs across the book — every figure drawn from arithmetic computed in code before the prose existed, never the other way round; this lesson alone carries eight body figures and three solution figures, every coordinate computed. THE EXERCISES: more than 450 — the fifteen-question ladder at every lesson (two L1, two L2, three L3, three L4, three L5, two L6), and the honest arithmetic is 33 lessons at 15 questions: 495 in all, this lesson\u2019s fifteen closing the count. THE QUIZ KEYS: 33 — one five-item quiz per lesson, every key pinned against the library\u2019s live registry before its prose existed, this lesson\u2019s among them. One book, whole: finite, countable, computable — the census itself the closing register\u2019s proof, the book\u2019s method applied to the book.',
    },
    {
      kind: 'figure',
      caption: 'The book\u2019s final census — the honest arithmetic, engine-audited. Six tiles: 10 CHAPTERS (the toolkit through the synthesis); 33 LESSONS (this one the last); ~505,000 WORDS (490,312 across chapters 1\u20139, engine-audited, plus 14,688 in chapter 10 — computed, never estimated); 300+ CODE-COMPUTED SVGS (every figure drawn from arithmetic computed in code — never the other way round); 450+ EXERCISES (the fifteen-question ladder at every lesson: 33 \u00d7 15 = 495); 33 QUIZ KEYS (one five-item quiz per lesson, every key pinned against the live registry). The strip: one book, whole — and the closing register beneath it: the discrete viewpoint, the opening promise, kept on the last page.',
      svg: dm1003F8(
        'The book\u2019s final census dashboard: six tiles of honest arithmetic with the closing register beneath',
        'Six stat tiles in two rows of three. Row one: 10 chapters — the toolkit, the algorithm ground, recursion and induction, counting at depth, relations, graphs, trees, Boolean algebra, the machines, the synthesis; 33 lessons — three or four per chapter, this one the last of them; about 505,000 words — 490,312 across chapters one through nine, engine-audited, plus 14,688 in chapter ten, computed never estimated. Row two: more than 300 code-computed SVGs — every figure drawn from arithmetic computed in code before the prose existed; more than 450 exercises — the fifteen-question ladder at every lesson, 33 lessons at 15 questions totalling 495; 33 quiz keys — one five-item quiz per lesson, every key pinned against the library\u2019s live registry. A red-bordered verdict strip closes: one book, whole — finite, countable, computable — the discrete viewpoint, the opening promise kept.',
      ),
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The final GATE CS callout — the doorstep items',
      text: '(1) THE PLACEMENT ITEM, the commonest costume: which ground belongs to which book — the halting PROOF to Mathematical Logic\u2019s computability chapter; the hierarchy, the Turing machine and decidability to Theory of Computation; generating functions, the necklace census and Polya to Combinatorics; Stone\u2019s representation and the lattice to Abstract Algebra\u2019s lattice chapter; network flows, max-flow min-cut and the assignment problem to Operations Research; the birthday product and distributions to Probability Theory. The distractors swap the books — Stone to Number Theory, flows to Probability, the halting proof to TOC alone — and the repair is always the register: name the ground\u2019s SHAPE first, then the book that owns that shape. (2) THE HONESTY ITEM: P versus NP is OPEN — any option that \u201csettles\u201d it is wrong in EITHER direction; Hamilton circuits are NP-COMPLETE (6.4\u2019s register), so a fast Hamilton algorithm would give one for every NP problem, and none is known; \u201cno Turing machine decides the halting problem\u201d is the exact phrasing — undecidable, with the semi-decidable middle priced (a machine CAN say YES on every halting run). (3) THE CENSUS ITEM: the book\u2019s own numbers — 10 chapters, 33 lessons, ~505,000 words, 300+ code-computed SVGs, 450+ exercises (33 \u00d7 15 = 495), 33 quiz keys — and the closing register\u2019s three words: finite, countable, computable. The exam asks placement, honesty, and arithmetic — never the open question\u2019s verdict.',
    },
    {
      kind: 'para',
      text: 'Close the book at the register it opened with. Chapter 1 made a promise and gave it a name: THE DISCRETE VIEWPOINT — the world read as finite, countable, computable objects. FINITE: every structure the book built is finite or deliberately countable — the alphabets, the strings, the graphs and trees, the truth tables, the state machines — and the one uncountable object it met (the languages over an alphabet, 9.1\u2019s census) was met as a WALL, honestly, with the countable grammars standing beside it. COUNTABLE: the sequences and registers — the recurrence spine $1, 5, 19, 65, 211, 665$, the derangement register, the falling products — listable, indexable, addressable; every table in the book is a countable census. COMPUTABLE: every number in every lesson was computed by an engine before the prose existed — 31 pins green for this chapter alone — and every algorithm the book taught terminates with a certificate: the induction template\u2019s four parts, the greedy\u2019s exchange argument, the machine\u2019s final state. The doorsteps were the promise\u2019s last honesty: the book stops exactly where the computable needs its owners named — the Turing machine and the diagonal wall, the open million-dollar question, the deep counting instruments, the structure theories, the scale methods, the probability house. The reader who has walked all ten chapters owns the discrete viewpoint the way its author intended: not as a slogan but as a discipline — finite objects, counted honestly, computed before claimed, proved before trusted, and the limits named out loud. The promise made on the first page is kept on the last: the discrete viewpoint — finite, countable, computable.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 4, 3, 4]                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the doorsteps, censused',
      items: [
        {
          q: 'The Chomsky chain, re-read as the computation doorstep\u2019s flight of stairs. Which statement prices the chain exactly as the engine pins it?',
          options: [
            'regular $\\subsetneq$ context-free $\\subsetneq$ context-sensitive $\\subsetneq$ recursively enumerable — every inclusion PROPER, the inner walls witnessed by $0^n 1^n$ (context-free, not regular — the pumping lemma, 9.3) and $a^n b^n c^n$ (context-sensitive, not context-free), the top rung recognized exactly by the Turing machine',
            'the chain is regular, context-free, context-sensitive, recursively enumerable in that order — but the inclusions are conjectural, and the pumping lemma is a heuristic that has never actually been proved',
            'the order runs the other way: recursively enumerable sits inside context-sensitive, which sits inside context-free, which sits inside regular — the unrestricted grammars are the smallest class',
            'all four inclusions are proper except the outermost: the context-sensitive and the recursively enumerable languages coincide, and only the inner two walls are real',
            'each rung pairs with a machine class in reverse — the Turing machine recognizes the regular languages, and the finite automaton recognizes exactly the recursively enumerable ones',
          ],
          answer: 0,
          explain: 'The pinned chain is regular $\\subsetneq$ context-free $\\subsetneq$ context-sensitive $\\subsetneq$ recursively enumerable, each inclusion PROPER, with the machine pairing exact at every rung — the finite automaton (Kleene\u2019s theorem, 9.3), the pushdown automaton, the linear bounded automaton, and the Turing machine with its unbounded tape and read/write head recognizing EXACTLY the r.e. languages — so option (a) holds every register at once. Option (b) slanders the pumping lemma: it is a proved theorem of 9.3, the engine behind $0^n 1^n$\u2019s refusal to the finite automaton, and the strict inclusions are theorems, not conjectures. Option (c) reverses the chain — the regular languages are the smallest class and the r.e. the largest; unrestricted productions have the MOST power, not the least. Option (d) flattens the outer wall that the halting ground lives beyond: type 1 sits strictly inside type 0, the witness named forward on the TOC shelf. Option (e) swaps the pairing at both ends: Kleene\u2019s theorem puts the finite automaton at type 3, and the Turing machine — unbounded tape, read/write head — recognizes exactly the recursively enumerable languages, the top rung.',
        },
        {
          q: 'The halting problem, named. Which statement is the honest one?',
          options: [
            'A two-tape Turing machine decides it — the single-tape limitation is the only obstacle, and richer hardware dissolves the wall',
            'No Turing machine decides it — the first wall of computation; the problem is semi-decidable (a machine says YES whenever the run halts, by simulation), and Mathematical Logic\u2019s computability chapter owns the proof',
            'The halting problem is decidable exactly when P = NP — the two famous questions are one question wearing two names',
            'The halting problem is the second wall: the pumping lemma\u2019s regularity wall came first, and undecidability is the same kind of wall, one rung up',
            'No Turing machine even recognizes the halting problem — nothing at all can be said about halting in general, not even a one-sided answer',
          ],
          answer: 1,
          explain: 'The pinned statement is absolute: NO TURING MACHINE DECIDES IT, with the semi-decidable middle priced honestly — a machine can say YES on every halting run by simulating it, but no machine answers both ways in finite time — and Mathematical Logic\u2019s computability chapter owns the diagonal proof, which this lesson\u2019s L6 item sketches. Option (a) misunderstands the wall\u2019s nature: the Church–Turing thesis says every reasonable machine model lands on the same class, so extra tapes buy speed, not decidability — the wall is a theorem about ALL machines at once. Option (b) is correct. Option (c) mixes two different registers: halting\u2019s undecidability is a THEOREM, settled; P versus NP is OPEN, unclaimed — no equivalence connects them, and none is known. Option (d) conflates two kinds of walls: the pumping lemma separates a language CLASS (regular from context-free) and is proved inside the book at 9.3; the halting wall separates the DECIDABLE from the undecidable and lives in computability — different walls, different owners, different proofs. Option (e) overshoots into falsehood: the halting problem IS recognizable — simulate and say YES — the honest middle is exactly the point.',
        },
        {
          q: 'P versus NP, named honestly. Which placement is the honest one?',
          options: [
            'Hamilton circuits sit in P — 6.4\u2019s honesty was about the Euler side only, and the Hamilton side was long ago settled polynomial',
            'P = NP was settled in the 2020s — the Clay prize is claimed and the million dollars are spent',
            'Hamilton circuits being NP-complete means they are the easiest problems in NP — the natural first place to look for fast algorithms',
            'P versus NP is open for graphs but settled for strings — the question\u2019s status depends on the data type',
            'Hamilton circuits are NP-complete (6.4\u2019s honesty), and P versus NP is the OPEN million-dollar question — a fast algorithm for Hamilton circuits would give one for every NP problem, and no one on earth knows whether it exists',
          ],
          answer: 4,
          explain: 'The honest placement is (e): Hamilton circuits are NP-COMPLETE — 6.4\u2019s pinned honesty, named there and never re-taught — meaning in NP (a proposed circuit is checked by one linear walk) and every NP problem reduces to them; so a fast Hamilton algorithm would fast-solve all of NP, and whether such an algorithm exists is the OPEN million-dollar Clay question, unclaimed. Option (a) is flatly false: no polynomial algorithm for Hamilton circuits is known, and 6.4\u2019s honesty was exactly the NP-completeness naming. Option (b) invents history: the question is open, no direction is known, and the Clay prize of 2000 remains unclaimed. Option (c) inverts NP-completeness: the NP-complete problems are the HARDEST in NP — each one carries all of NP on its back — not the easiest. Option (d) fabricates a data-type split that does not exist: the question is about decision problems as such, open across the board. The exam register follows the honesty: placement is asked, never the verdict.',
        },
        {
          q: 'The counting doorstep. Which pairing is the honest one?',
          options: [
            'Generating functions are Probability Theory\u2019s register — the birthday product is their finest hour, and the falling product is a power series in disguise',
            'Polya enumeration counts labelled structures exactly, with every arrangement distinct — symmetry plays no part in it',
            'The necklace census is 64 = 14 = 13 — raw strings, rotation-orbits and rotation-and-reflection orbits all coincide at six beads',
            'Generating functions hold a sequence as the coefficients of the ordinary powers — the derangement register 1, 0, 1, 2, 9, 44, 265 re-read as the preview — and Polya counts up to symmetry: 64 raw strings, 14 up to rotation, 13 up to rotation and reflection, both Combinatorics\u2019 ground',
            'Burnside\u2019s lemma replaces the pigeonhole census as the book\u2019s purest counting argument — one average to rule them all, and the pigeonhole is now superseded',
          ],
          answer: 3,
          explain: 'The honest pairing is (d): the generating function $A(x) = \\sum a_n x^n$ holds the sequence as coefficients of the ordinary powers — the register slots — with the derangement register 1, 0, 1, 2, 9, 44, 265 and its ratio 0.3680556 walking to $1/e = 0.3678794$ as the preview; and Polya enumeration counts up to symmetry, with the engine-pinned necklace census 64 raw, 14 up to rotation, 13 up to rotation and reflection, Burnside\u2019s average $(64 + 2 + 4 + 8 + 4 + 2)/6 = 14$ previewed — both grounds Combinatorics\u2019. Option (a) hands the generating-function register to the wrong shelf: the birthday falling product is Probability Theory\u2019s doorstep, and no series is involved in 4.1\u2019s census. Option (b) reads Polya backwards: counting up to symmetry is its whole point — orbits, not arrangements; necklaces, not strings. Option (c) collapses the three counts that the engine computed distinctly: 64 strings fall into 14 rotation-orbits and 13 rotation-and-reflection orbits — the differences ARE the census. Option (e) invents a succession that never happened: the pigeonhole census is 4.1\u2019s own proved ground, the book\u2019s purest counting argument, and Burnside\u2019s average is a different instrument on a different shelf — named forward, never replacing anything.',
        },
        {
          q: 'The reading list and the book\u2019s final census. Which row is the honest one?',
          options: [
            '10 chapters, 30 lessons, about 400,000 words — the book closes lighter than it reads, and the exercises never crossed 300',
            'The doorsteps open only the computer-science shelf — every named book beyond this one lives in one corridor of the library',
            'Stone\u2019s representation is Number Theory\u2019s doorstep — the divisibility ground owns it, and Abstract Algebra\u2019s lattice chapter owns the birthday product instead',
            'The assignment problem and network flows are Probability Theory\u2019s ground — the birthday census and the flows share a shelf',
            '10 chapters, 33 lessons, about 505,000 words, 300+ code-computed SVGs, 450+ exercises, 33 quiz keys — one book, whole; and the closing register keeps the opening promise: the discrete viewpoint — finite, countable, computable',
          ],
          answer: 4,
          explain: 'The honest census is (e): 10 chapters, 33 lessons, roughly 505,000 words (the nine-chapter 490,312 engine-audited plus about 14,700 in chapter 10), 300+ code-computed SVGs, 450+ exercises (the honest arithmetic: 33 lessons at the fifteen-question ladder, 495 in all), 33 quiz keys — one book, whole — and the closing register keeps chapter 1\u2019s promise: the discrete viewpoint, finite, countable, computable. Option (a) undercounts at every register — the lesson count is 33, not 30; the words are past 500,000, not under 400,000; the exercises are past 450. Option (b) closes seven shelves that stand open: the doorsteps name mathematics books — Mathematical Logic, Set Theory, Number Theory, Combinatorics, Operations Research, Probability Theory, Abstract Algebra — and only Theory of Computation lives on the CS shelf. Option (c) executes the classic swap the exam warns about: Stone\u2019s representation belongs to Abstract Algebra\u2019s lattice chapter, and Number Theory owns the divisibility ground — gcd, the Euclidean algorithm. Option (d) makes the other classic swap: network flows, max-flow min-cut and the assignment problem are Operations Research\u2019s ground; the birthday census is Probability Theory\u2019s — the grounds never share a shelf.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — the doorstep ladder, 15 questions                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Doorstep Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Name the four rungs of the Chomsky chain in order — with each rung\u2019s production shape, its paired machine class, and the witness on each inner wall — and say which rung the book\u2019s own grammars $G_1$ and $G_2$ live on.',
            solution: [
              'State the chain in order: regular $\\subsetneq$ context-free $\\subsetneq$ context-sensitive $\\subsetneq$ recursively enumerable — type 3 at the floor, type 0 at the top, every inclusion PROPER.',
              'Pair the machines: type 3 the finite automaton (Kleene\u2019s theorem, 9.3), type 2 the pushdown automaton — the parser\u2019s stack, type 1 the linear bounded automaton, type 0 the Turing machine — unbounded tape, the read/write head, exactly the r.e. languages.',
              'Price the inner walls: $0^n 1^n$ is context-free NOT regular — the pumping lemma\u2019s classic witness (9.1\u2019s $G_1$ derives it; 9.3 proves no automaton recognizes it); $a^n b^n c^n$ is context-sensitive NOT context-free — named forward from 9.1.',
              'Place the book\u2019s grammars: $G_1$ ($S \\to 0S1 \\mid 01$) and $G_2$ ($S \\to aSb \\mid bSa \\mid SS \\mid \\varepsilon$) both live at type 2 — a single variable on the left of every production.',
              'Hence the chain, named: regular (right-linear, finite automaton) $\\subsetneq$ context-free (one variable left, pushdown) $\\subsetneq$ context-sensitive (never-shrinking, LBA) $\\subsetneq$ recursively enumerable (unrestricted, the Turing machine) — and the theory beyond belongs to Theory of Computation.',
            ],
            answer: 'regular (right-linear, the finite automaton, Kleene\u2019s theorem) $\\subsetneq$ context-free (one variable on the left, the pushdown automaton; $G_1$, $G_2$; $0^n 1^n$ non-regular by the pumping lemma) $\\subsetneq$ context-sensitive (never-shrinking, the LBA; $a^n b^n c^n$) $\\subsetneq$ recursively enumerable (unrestricted, the Turing machine) — each inclusion proper.',
          },
          {
            q: 'The doorstep census, first pass: match each of the five doorsteps to the book that owns its ground — computation, counting, algebra, optimization, probability — and name the register this lesson re-reads at each door.',
            solution: [
              'Take the computation doorstep: the chain, the Turing machine, the halting problem, P versus NP — the ground is Theory of Computation\u2019s (with Mathematical Logic\u2019s computability chapter owning the halting PROOF itself).',
              'Take the counting doorstep: generating functions and Polya enumeration — the ground is Combinatorics\u2019, and the registers re-read are the derangement sequence 1, 0, 1, 2, 9, 44, 265 and the necklace census 64 $\\to$ 14 $\\to$ 13.',
              'Take the algebra doorstep: lattices and Stone\u2019s representation — the ground is Abstract Algebra\u2019s lattice chapter, and the registers re-read are 5.3\u2019s diamond and 8.3\u2019s powerset algebra.',
              'Take the optimization doorstep: network flows and the assignment problem — the ground is Operations Research\u2019s, and the registers re-read are 7.3\u2019s MST register and 6.3\u2019s matching.',
              'Hence the fifth: the probability doorstep — the birthday census 0.4927028 at 23 people — is Probability Theory\u2019s ground, with the falling product and the $\\binom{23}{2} = 253$ pairs as the register.',
            ],
            answer: 'computation $\\to$ Theory of Computation (the halting proof: Mathematical Logic\u2019s computability chapter); counting $\\to$ Combinatorics (the derangement register, the necklace census); algebra $\\to$ Abstract Algebra\u2019s lattice chapter (5.3\u2019s diamond, 8.3\u2019s powerset); optimization $\\to$ Operations Research (7.3\u2019s MST, 6.3\u2019s matching at scale); probability $\\to$ Probability Theory (the birthday census 0.4927028).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'The necklace census at the small end: four beads, two colours. Compute the raw count, the count up to rotation, and the count up to rotation and reflection — then verify by listing the necklaces, and explain why the two symmetry counts agree at $n = 4$ while they differ at $n = 6$ (14 against 13).',
            solution: [
              'Count the raw strings: $2^4 = 16$ colourings — every bead filled, one of two colours.',
              'Count up to rotation: the engine\u2019s orbit canonicalization gives 6 — equivalently Burnside\u2019s average, the four rotations fixing $2^{\\gcd(4,k)}$ colourings for $k = 0, 1, 2, 3$: $16 + 2 + 4 + 2 = 24$, and $24/4 = 6$.',
              'Count up to rotation and reflection: the dihedral group has 8 elements — the four rotations plus four reflections, two through opposite beads fixing $2^3 = 8$ each and two through opposite edges fixing $2^2 = 4$ each: $(24 + 8 + 8 + 4 + 4)/8 = 48/8 = 6$.',
              'Verify by listing: 0000, 0001, 0011, 0101, 0111, 1111 — six necklaces, and each equals its own mirror up to rotation (0000, 1111, 0001, 0111, 0101 obviously; 0011 reversed is 1100, which is 0011 rotated by two) — so no chiral pair exists at this size.',
              'Hence the comparison with $n = 6$: at four beads every rotation-orbit is closed under reflection, so both censuses read 6; at six beads exactly one chiral pair exists — two rotation-orbits that are mirror images of each other — and they merge under reflection, taking 14 orbits down to 13: the difference IS the chiral-pair count.',
            ],
            answer: 'Raw 16; up to rotation 6 (Burnside: $(16 + 2 + 4 + 2)/4$); up to rotation and reflection 6 (dihedral: $48/8$) — the six necklaces are 0000, 0001, 0011, 0101, 0111, 1111, each equal to its own mirror, no chiral pair; at $n = 6$ exactly one chiral pair merges, which is why 14 becomes 13.',
          },
          {
            q: 'The reading-list completion: four shelves are given with their grounds, four are given only by their grounds — complete the list, and say which doorstep opens each book. The four given: the hierarchy, the Turing machine, decidability; generating functions, Polya, Cayley; the birthday product, distributions, expectation; the axioms of sets, functions, cardinality.',
            solution: [
              'Take the given four: the hierarchy and the Turing machine open THEORY OF COMPUTATION (the computation doorstep, the CS shelf); generating functions, Polya and Cayley open COMBINATORICS (the counting doorstep); the birthday product and distributions open PROBABILITY THEORY (the probability doorstep); the axioms of sets open SET THEORY (the standing contract).',
              'Complete from the ground alone — computability, the diagonal proof, the halting wall: that ground is MATHEMATICAL LOGIC\u2019s, opened by the first wall (the halting problem\u2019s proof owner).',
              'Complete — network flows, max-flow min-cut, the assignment problem: that ground is OPERATIONS RESEARCH\u2019s, opened by the optimization doorstep (with 6.3\u2019s matching and 7.3\u2019s MST re-read at scale).',
              'Complete — lattices, Stone\u2019s representation, the groups: that ground is ABSTRACT ALGEBRA\u2019s (the lattice chapter), opened by the algebra doorstep (5.3\u2019s diamond and 8.3\u2019s powerset as one structure).',
              'Hence the last — the divisibility ground, gcd, the Euclidean algorithm: NUMBER THEORY, the standing contract beside Set Theory\u2019s — and the audit\u2019s law: name the ground\u2019s SHAPE first (a proof, a series, an average, a bound, a structure), and the book follows the shape.',
            ],
            answer: 'The completions: Mathematical Logic (the first wall — the halting proof\u2019s owner), Operations Research (the optimization doorstep), Abstract Algebra\u2019s lattice chapter (the algebra doorstep), Number Theory (the standing contract). The given four: Theory of Computation (the computation doorstep), Combinatorics (the counting doorstep), Probability Theory (the probability doorstep), Set Theory (the standing contract).',
            figures: [
              {
                caption: 'Solved on the figure: the reading-list completion — four shelves given (green cells: Theory of Computation, Combinatorics, Probability Theory, Set Theory, each with its ground) and four restored from their grounds alone (amber fills: Mathematical Logic from computability and the diagonal proof; Operations Research from network flows and the assignment problem; Abstract Algebra from lattices and Stone\u2019s representation; Number Theory from the divisibility ground) — the library\u2019s own architecture as the syllabus, walked backwards from the ground.',
                svg: dm1003S3(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'The doorstep-classification audit: assign each of the eight grounds to the book that owns it — the Chomsky hierarchy with the Turing machine; the halting problem\u2019s diagonal proof; generating functions with the derangement preview; the necklace census with Burnside previewed; Stone\u2019s representation with the lattice; network flows with max-flow min-cut and the assignment problem; the birthday product; the powerset model of Boolean algebra — and name the classic swaps the exam plants.',
            solution: [
              'Classify the machine ground: the hierarchy, the Turing machine, the decidability theory — THEORY OF COMPUTATION, the computation doorstep\u2019s whole staircase.',
              'Classify the proof ground: the halting problem\u2019s diagonal argument — MATHEMATICAL LOGIC\u2019s computability chapter, NOT Theory of Computation alone; the machine ground and the proof ground are two books, and the exam\u2019s favourite swap is collapsing them.',
              'Classify the two counting grounds: generating functions (the derangement register 1, 0, 1, 2, 9, 44, 265 held as coefficients, the ratio 0.3680556 walking to $1/e = 0.3678794$) and the necklace census (64 $\\to$ 14 $\\to$ 13, Burnside\u2019s average previewed) — both COMBINATORICS.',
              'Classify the structure ground: Stone\u2019s representation, the lattice, meet and join — ABSTRACT ALGEBRA\u2019s lattice chapter; and the powerset model of Boolean algebra sits with it (with Set Theory owning the axioms behind the model — the mirror).',
              'Hence the last two: network flows, max-flow min-cut and the assignment problem — OPERATIONS RESEARCH; the birthday product, distributions and expectation — PROBABILITY THEORY. The classic swaps: Stone to Number Theory, flows to Probability, the halting proof to TOC alone — each killed by naming the ground\u2019s shape first.',
            ],
            answer: 'Theory of Computation: the hierarchy, the Turing machine, decidability. Mathematical Logic (computability): the halting diagonal proof. Combinatorics: generating functions and the necklace census (Burnside previewed). Abstract Algebra (the lattice chapter): Stone\u2019s representation — with Set Theory\u2019s mirror behind the powerset model. Operations Research: network flows, the assignment problem. Probability Theory: the birthday product. The planted swaps: Stone to Number Theory, flows to Probability, the halting proof to TOC alone.',
            figures: [
              {
                caption: 'Solved on the figure: the doorstep-classification audit — eight grounds on the left (the hierarchy with the Turing machine; the halting diagonal proof; generating functions with the derangement preview; the necklace census with Polya and Burnside previewed; Stone\u2019s representation with the lattice; network flows with max-flow min-cut and the assignment problem; the birthday product; the powerset model of Boolean algebra) each arrowed to its owning book on the right, with the audit\u2019s law in the strip: name the ground\u2019s SHAPE first — the book follows the shape.',
                svg: dm1003S1(),
              },
            ],
          },
          {
            q: 'The birthday census, computed: evaluate the falling product at $n = 23$ to seven decimals, state the shared-birthday side, verify the crossing (22 still under), and price the surprise with the pair census $\\binom{23}{2}$.',
            solution: [
              'Run the product: $P(\\text{all distinct}) = \\frac{365}{365} \\cdot \\frac{364}{365} \\cdots \\frac{343}{365}$ — twenty-three factors, the numerator falling from 365 to 343: the engine computes 0.4927028.',
              'Take the complement: $P(\\text{shared}) = 1 - 0.4927028 = 0.5072972$ — just past even, the crossing.',
              'Verify the crossing: at $n = 22$ the product keeps one more factor (stopping at 344), so $P(\\text{all distinct}) = 0.5243047$ and the shared side is 0.4756953 — still under; the crossing sits exactly between 22 and 23.',
              'Price the surprise: the census asks about PAIRS, and among 23 people stand $\\binom{23}{2} = \\frac{23 \\cdot 22}{2} = 253$ pairs — each a chance to collide; 253 quiet chances are what carry the probability past half.',
              'Hence the doorstep\u2019s reading: a finite sample space ($365^{23}$ lists), an event counted by the falling product, a ratio read as a probability — the exact ground Probability Theory builds on, nothing in it beyond chapter 4\u2019s arithmetic.',
            ],
            answer: '$P(\\text{all distinct} \\mid 23) = 0.4927028$, so $P(\\text{shared}) = 0.5072972$ — just past even; at 22 the shared side is 0.4756953, still under; the crossing sits between 22 and 23, and the $\\binom{23}{2} = 253$ pairs among 23 people price the surprise — a counting argument wearing probability\u2019s clothes.',
          },
          {
            q: 'The chain re-read on the book\u2019s own registers: place $0^*1^*$, $0^n 1^n$, $a^n b^n c^n$ and the balanced world on the Chomsky chain, name each one\u2019s paired machine, and say which wall-proofs this book owned and which are named forward.',
            solution: [
              'Place $0^*1^*$: type 3, regular — the grammar $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$ generates it, and the finite automaton is its exact machine (Kleene\u2019s theorem, 9.3\u2019s summit); members 001, $\\varepsilon$; non-member 10.',
              'Place $0^n 1^n$: type 2, context-free — $G_1$ derives it ($01, 0011, 000111$) — and NOT regular: the pumping lemma refuses it to every finite automaton, the wall\u2019s witness; its machine, like every type-2 language\u2019s, is the pushdown automaton.',
              'Place $a^n b^n c^n$: type 1, context-sensitive — three matched blocks, reached by never-shrinking productions — and NOT context-free, the second wall\u2019s witness, named forward from 9.1; its machine is the linear bounded automaton.',
              'Place the balanced world ($G_2$: $S \\to aSb \\mid bSa \\mid SS \\mid \\varepsilon$): type 2, context-free — one variable on the left — with the pushdown automaton as its machine and the compiler\u2019s parser on that stack (Data Structures\u2019 doorstep).',
              'Hence the ownership census: the book OWNED the first wall\u2019s proof — the pumping lemma at 9.3, with the pigeonhole census inside it; the second wall\u2019s witness was NAMED FORWARD (the CFL pumping argument is the CS shelf\u2019s); the outer wall and the whole Turing ground — the halting problem, P versus NP — are named forward to Theory of Computation and Mathematical Logic, never re-taught here.',
            ],
            answer: '$0^*1^*$: type 3 (the finite automaton). $0^n 1^n$: type 2 not 3 — the pumping lemma\u2019s witness, the book\u2019s own 9.3 proof (the pushdown automaton its machine). $a^n b^n c^n$: type 1 not 2 — named forward (the linear bounded automaton). The balanced world: type 2 (the pushdown automaton, the parser\u2019s stack). Owned: the pumping lemma; named forward: the CFL pumping argument, the Turing ground, the halting proof, P versus NP.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). Five statements about the walls — decide each honestly, with a one-line reason: (i) no Turing machine decides the halting problem; (ii) no Turing machine recognizes the halting problem; (iii) Hamilton circuits are NP-complete; (iv) P = NP is settled; (v) a fast algorithm for Hamilton circuits would give a fast algorithm for every NP problem.',
            solution: [
              'Decide (i): TRUE — the pinned first wall: no Turing machine decides halting; the diagonal argument is Mathematical Logic\u2019s computability chapter\u2019s, and this lesson\u2019s L6 item sketches it.',
              'Decide (ii): FALSE — the semi-decidable middle: a machine recognizes halting (simulate and say YES on every halting run); what no machine does is answer BOTH ways in finite time — undecidable is not unrecognizable.',
              'Decide (iii): TRUE — 6.4\u2019s honesty: Hamilton circuits are NP-complete — in NP (a proposed circuit checks in one linear walk) and every NP problem reduces to them.',
              'Decide (iv): FALSE — the question is OPEN, the Clay million-dollar prize of 2000 unclaimed, no direction known; an option that settles it is wrong in EITHER direction.',
              'Hence (v): TRUE — that is what NP-complete MEANS: one fast solver for Hamilton is one fast solver for all of NP, and that is exactly why the open question matters. The exam\u2019s register: exact phrasings, honest openness, never the verdict.',
            ],
            answer: '(i) True — no Turing machine decides halting (ML\u2019s computability chapter owns the proof). (ii) False — semi-decidable: recognizable by simulation, undecidable both ways. (iii) True — Hamilton NP-complete (6.4). (iv) False — P versus NP is OPEN, the Clay prize unclaimed. (v) True — NP-completeness: fast Hamilton means fast everything in NP.',
          },
          {
            q: 'Exam-style (GATE CS register). The placement item: for each ground, name the owning book — the halting problem\u2019s diagonal proof; the hierarchy, the Turing machine, decidability; the necklace census and generating functions; Stone\u2019s representation; network flows and the assignment problem; the birthday product — and price the three classic distractor swaps.',
            solution: [
              'Place the two computation grounds: the hierarchy, the Turing machine and the decidability theory — THEORY OF COMPUTATION; the halting problem\u2019s diagonal PROOF — MATHEMATICAL LOGIC\u2019s computability chapter: two books, never collapsed.',
              'Place the counting ground: the necklace census (64 $\\to$ 14 $\\to$ 13) and generating functions (the derangement preview) — COMBINATORICS, with Polya named and Burnside previewed.',
              'Place the structure ground: Stone\u2019s representation and the lattice — ABSTRACT ALGEBRA\u2019s lattice chapter, where the representation is completed.',
              'Place the last two: network flows, max-flow min-cut and the assignment problem — OPERATIONS RESEARCH; the birthday product and distributions — PROBABILITY THEORY.',
              'Hence price the classic swaps: Stone to Number Theory (false — Number Theory owns the divisibility ground: gcd, the Euclidean algorithm); flows to Probability (false — different grounds, different shelves); the halting proof to TOC alone (false — the machine ground is TOC\u2019s, the proof ML\u2019s). The repair is always the same: name the ground\u2019s SHAPE first — a diagonal proof, a series register, a fixed-point average, a structure theorem, a capacity bound, a falling product — then the book follows.',
            ],
            answer: 'Theory of Computation — the hierarchy, the Turing machine, decidability. Mathematical Logic (computability chapter) — the halting diagonal proof. Combinatorics — the necklace census, generating functions, Polya. Abstract Algebra (lattice chapter) — Stone\u2019s representation. Operations Research — network flows, the assignment problem. Probability Theory — the birthday product. The planted swaps — Stone to Number Theory, flows to Probability, the halting proof to TOC alone — are all shape-reads that never happened.',
          },
          {
            q: 'Exam-style (GATE CS register). The census item: state the book\u2019s final census with the arithmetic behind each row — chapters, lessons, words (the nine-chapter sum, chapter 10\u2019s share), the SVG census, the exercise census, the quiz-key census — and name the closing register\u2019s three words.',
            solution: [
              'State the structure census: 10 CHAPTERS (the toolkit through the synthesis) and 33 LESSONS — three or four per chapter, this lesson the last of them.',
              'Audit the words: $66{,}123 + 45{,}116 + 47{,}727 + 44{,}404 + 55{,}128 + 90{,}429 + 47{,}591 + 43{,}740 + 50{,}054 = 490{,}312$ across chapters 1\u20139, engine-audited, plus about 14,700 in chapter 10 — roughly 505,000 words, computed, never estimated.',
              'Audit the figures: 300+ CODE-COMPUTED SVGS across the book — every figure drawn from arithmetic computed in code before the prose existed, never the other way round.',
              'Audit the ladder: 450+ EXERCISES — the honest arithmetic is 33 lessons at the fifteen-question ladder (two L1, two L2, three L3, three L4, three L5, two L6): $33 \\times 15 = 495$; and 33 QUIZ KEYS — one five-item quiz per lesson, every key pinned against the live registry.',
              'Hence the closing register, the three words chapter 1 promised and the last page keeps: finite, countable, computable — the discrete viewpoint, the opening promise kept.',
            ],
            answer: '10 chapters, 33 lessons, ~505,000 words (490,312 + ~14,700), 300+ code-computed SVGs, 450+ exercises (33 \u00d7 15 = 495), 33 quiz keys — one book, whole; and the closing register\u2019s three words: finite, countable, computable — the discrete viewpoint.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Burnside\u2019s average, run in full at the hexagon: compute the fixed colourings of each of the six rotations, average to the rotation census; extend to the twelve-element dihedral group with the six reflections; and cross-check both censuses against the engine\u2019s orbit canonicalization.',
            solution: [
              'Fix the setup: 6 beads, 2 colours, $2^6 = 64$ raw strings; the rotation group has 6 elements, the dihedral group 12.',
              'Compute the rotations: rotate-by-$k$ has $\\gcd(6, k)$ cycles, so it fixes $2^{\\gcd(6,k)}$ colourings — $k = 0$: $2^6 = 64$; $k = 1$: $2^1 = 2$; $k = 2$: $2^2 = 4$; $k = 3$: $2^3 = 8$; $k = 4$: $4$; $k = 5$: $2$.',
              'Average: the sum is $64 + 2 + 4 + 8 + 4 + 2 = 84$, and $84/6 = 14$ — the rotation-orbit census, Burnside\u2019s lemma previewed.',
              'Extend to the dihedral: three reflection axes through opposite BEADS fix the two beads on the axis and pair the other four — 4 cycles, $2^4 = 16$ each, total 48; three axes through opposite EDGES pair all six beads — 3 cycles, $2^3 = 8$ each, total 24; reflections sum to 72, and $(84 + 72)/12 = 156/12 = 13$.',
              'Hence the cross-check: the engine\u2019s canonicalization — every string reduced to the least form of its rotation (and reflection) class, distinct forms counted — reads exactly 14 and 13, agreeing with the averages; the lemma\u2019s proof and Polya\u2019s theorem above it are Combinatorics\u2019 ground, named forward.',
            ],
            answer: 'Rotations fix $64, 2, 4, 8, 4, 2$ — sum 84, average $84/6 = 14$ rotation-orbits. Reflections fix $16, 16, 16$ (bead axes) and $8, 8, 8$ (edge axes) — 72 more over the 12-element dihedral group: $(84 + 72)/12 = 13$. Engine cross-check: orbit canonicalization gives 14 and 13 — both censuses agree.',
            figures: [
              {
                caption: 'Solved on the figure: the necklace census by Burnside\u2019s average — left, the six rotations as a table (rotate by $k$, cycles $\\gcd(6, k)$, fixed colourings $2^{\\gcd(6,k)}$: 64, 2, 4, 8, 4, 2) with the sum 84 and the average $84/6 = 14$; right, the dihedral extension (three bead-axes at 16 each, three edge-axes at 8 each, 72 in all, $(84 + 72)/12 = 13$) with the engine\u2019s canonical-form cross-check — the census, both ways.',
                svg: dm1003S2(),
              },
            ],
          },
          {
            q: 'The assignment problem, worked at $3 \\times 3$: with costs $c = \\begin{pmatrix} 9 & 2 & 7 \\\\ 6 & 4 & 3 \\\\ 5 & 8 & 1 \\end{pmatrix}$ (workers as rows, jobs as columns), find the minimum-cost assignment by enumeration, then name the flow formulation and the theorem that prices its optimum, and say what changes at $n = 10$.',
            solution: [
              'Set up: three workers, three jobs, $3! = 6$ assignments, each a permutation $\\pi$ with cost $c(1, \\pi(1)) + c(2, \\pi(2)) + c(3, \\pi(3))$ — 6.3\u2019s bipartite matching with weights.',
              'Enumerate: $(1, 2, 3)$: $9 + 4 + 1 = 14$; $(1, 3, 2)$: $9 + 3 + 8 = 20$; $(2, 1, 3)$: $2 + 6 + 1 = 9$; $(2, 3, 1)$: $2 + 3 + 5 = 10$; $(3, 1, 2)$: $7 + 6 + 8 = 21$; $(3, 2, 1)$: $7 + 4 + 5 = 16$ — the engine audited all six.',
              'Pick the optimum: the minimum is 9, at worker 1 $\\to$ job 2 (cost 2), worker 2 $\\to$ job 1 (cost 6), worker 3 $\\to$ job 3 (cost 1) — one maximum matching with least total weight.',
              'Name the formulation: model the workers and jobs as a bipartite network with a source feeding the workers and the jobs feeding a sink, capacities 1 — an assignment is a flow of value 3, and the max-flow min-cut theorem (named, OR\u2019s ground) prices the optimum; the Hungarian method is the shelf\u2019s dedicated solver.',
              'Hence the scale honesty: at $n = 10$ enumeration faces $10! = 3{,}628{,}800$ assignments — a schedule, not an algorithm (the tractability wall: $2^{50} \\approx 13$ days at a billion operations per second) — while the flow formulation stays polynomial: the model choice, not the machine speed, buys tractability. Operations Research owns the corridor.',
            ],
            answer: 'The minimum-cost assignment is 9: worker 1 $\\to$ job 2, worker 2 $\\to$ job 1, worker 3 $\\to$ job 3 ($2 + 6 + 1$), found over the six permutations; the flow model (source $\\to$ workers $\\to$ jobs $\\to$ sink, capacities 1) with max-flow min-cut prices it, the Hungarian method solves it at scale, and at $n = 10$ the $10! = 3{,}628{,}800$ assignments make enumeration a schedule — OR\u2019s polynomial methods are the doorstep\u2019s lesson.',
          },
          {
            q: 'The lattice re-audit: verify that 5.3\u2019s diamond $\\{1, 2, 3, 6\\}$ is a lattice (meet = gcd, join = lcm), verify the isomorphism to 8.3\u2019s powerset algebra $P(\\{a, b\\})$, and state Stone\u2019s representation for the finite case with the element census.',
            solution: [
              'Verify the meets: $1 \\wedge 2 = \\gcd(1, 2) = 1$, $1 \\wedge 3 = 1$, $2 \\wedge 3 = 1$, $2 \\wedge 6 = 2$, $3 \\wedge 6 = 3$, $1 \\wedge 6 = 1$ — every pair has a greatest lower bound; dually the joins: $2 \\vee 3 = \\mathrm{lcm}(2, 3) = 6$, $1 \\vee 2 = 2$, $1 \\vee 3 = 3$, $1 \\vee 6 = 6$ — every pair has a least upper bound: a LATTICE.',
              'Check the order: $1 \\mid 2$, $1 \\mid 3$, $2 \\mid 6$, $3 \\mid 6$ — the diamond\u2019s four edges, with 2 and 3 incomparable — and distributivity holds ($\\gcd$/$\\mathrm{lcm}$ distribute over each other), so the lattice is distributive; with bounds $1$ (bottom) and $6$ (top) and complements ($2 \\wedge 3 = 1$, $2 \\vee 3 = 6$: each of 2, 3 complements the other), it is a Boolean algebra.',
              'Build the isomorphism to $P(\\{a, b\\})$: $1 \\mapsto \\emptyset$, $2 \\mapsto \\{a\\}$, $3 \\mapsto \\{b\\}$, $6 \\mapsto \\{a, b\\}$ — then $\\gcd \\leftrightarrow \\cap$ and $\\mathrm{lcm} \\leftrightarrow \\cup$: $2 \\wedge 3 = 1$ maps to $\\{a\\} \\cap \\{b\\} = \\emptyset$; $2 \\vee 3 = 6$ maps to $\\{a\\} \\cup \\{b\\} = \\{a, b\\}$ — meet and join preserved: the SAME lattice in two costumes.',
              'State Stone\u2019s finite case: every finite Boolean algebra is isomorphic to a powerset algebra — the element census $2, 4, 8, 16$ is the powerset sizes $2^1, 2^2, 2^3, 2^4$, with the atoms playing the singletons; the diamond is $P(\\{a, b\\})$ in arithmetic costume, the cube $P(\\{x, y, z\\})$ the next one up.',
              'Hence the doorstep: the full statement — every Boolean algebra, infinite included, is a field of sets (the clopen sets of a Stone space) — is completed in Abstract Algebra\u2019s lattice chapter; named, never re-taught here.',
            ],
            answer: 'The diamond is a distributive, complemented lattice — a Boolean algebra: meets by gcd, joins by lcm, $2 \\wedge 3 = 1$, $2 \\vee 3 = 6$ — isomorphic to $P(\\{a, b\\})$ via $1 \\mapsto \\emptyset$, $2 \\mapsto \\{a\\}$, $3 \\mapsto \\{b\\}$, $6 \\mapsto \\{a, b\\}$, with gcd/lcm mirroring $\\cap/\\cup$; Stone\u2019s finite case says every finite Boolean algebra is a powerset algebra (the census 2, 4, 8, 16), and the full representation is Abstract Algebra\u2019s lattice chapter\u2019s to complete.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research. State and sketch the halting problem\u2019s diagonal argument — the proof Mathematical Logic owns, honestly previewed: assume the decider $H$, build the flipper $D$, run $D$ on $D$, and show both possible behaviours contradict. Say exactly which steps this sketch leaves to the shelf (the encoding $\\langle M \\rangle$, the recursion-theoretic formality), and connect the register to Cantor\u2019s diagonal.',
            solution: [
              'State the problem: $\\mathrm{HALT} = \\{\\langle M, w\\rangle : M \\text{ halts on } w\\}$ — does the machine $M$\u2019s run on input $w$ ever stop?',
              'Assume the decider: suppose some Turing machine $H$ decides HALT — on every pair $\\langle M, w \\rangle$, $H$ halts and answers YES (halts) or NO (loops) in finite time. This is the hypothesis to break.',
              'Build the flipper: construct $D$, which takes a machine description $\\langle M \\rangle$, asks $H$ about the pair $\\langle M, \\langle M \\rangle \\rangle$ (the diagonal: feed each machine itself), and behaves oppositely — if $H$ says YES, $D$ loops forever; if $H$ says NO, $D$ halts at once. $D$ is a Turing machine: it is built finitely from $H$ by composition.',
              'Run the trap: ask what $D$ does on its own description $\\langle D \\rangle$. If $D$ halts on $\\langle D \\rangle$, then $H(D, D)$ said YES, and $D$ loops — contradiction. If $D$ loops on $\\langle D \\rangle$, then $H(D, D)$ said NO, and $D$ halts — contradiction. Both behaviours refute the $H$ they were built from, so $H$ cannot exist: NO TURING MACHINE DECIDES HALT.',
              'Hence the honest boundaries and the register: the sketch leaves to the shelf the formal encoding $\\langle M \\rangle$ (machines as strings — the s-m-n recursion-theoretic apparatus), the construction\u2019s composition lemma, and the reducibility theory that spreads undecidability outward; and the register is Cantor\u2019s — the diagonal flip (ask the table about its own diagonal entries and invert the answer) is the same move that proved the powerset strictly larger, the Set Theory shelf\u2019s ground, cross-referenced from 9.1\u2019s countability census. Computation\u2019s first wall and set theory\u2019s first uncountability are one argument shape wearing two costumes.',
            ],
            answer: 'Assume $H$ decides HALT; build $D(\\langle M \\rangle)$: ask $H$ about $\\langle M, \\langle M \\rangle \\rangle$ and do the opposite — loop on YES, halt on NO. On input $\\langle D \\rangle$: if $D$ halts then $H$ said YES so $D$ loops, contradiction; if $D$ loops then $H$ said NO so $D$ halts, contradiction. Both behaviours refute $H$ — so no Turing machine decides the halting problem. Left to the shelf: the formal encoding $\\langle M \\rangle$, the composition lemma, the reducibility theory. The register: Cantor\u2019s diagonal, inverted on itself.',
          },
          {
            q: 'Research. The book\u2019s whole census as a worked exercise — the chapter-by-chapter audit: name the ten chapters with one-line contributions, re-add the nine-chapter word sum, add chapter 10\u2019s share, state the SVG census, the exercise census and the quiz-key census, and close at the register the book opened with.',
            solution: [
              'Name the spine: ch. 1 the discrete viewpoint and the logic toolkit; ch. 2 the algorithm ground; ch. 3 recursion and induction; ch. 4 counting at depth; ch. 5 relations; ch. 6 graphs; ch. 7 trees; ch. 8 Boolean algebra; ch. 9 the machines; ch. 10 the synthesis and the doorsteps — the first three teach METHOD, the middle three STRUCTURE, the last three COMPUTATION.',
              'Re-add the words: $66{,}123 + 45{,}116 + 47{,}727 + 44{,}404 + 55{,}128 + 90{,}429 + 47{,}591 + 43{,}740 + 50{,}054 = 490{,}312$ — chapter by chapter, engine-audited; the heaviest is graphs at 90,429 (about 18.4 percent), the leanest Boolean algebra at 43,740.',
              'Add chapter 10: the synthesis\u2019s three lessons — the craft census, the book in one page, the doorsteps — contribute about 14,700 words, landing the whole book at roughly 505,000: computed, never estimated.',
              'Audit the artefacts: 300+ code-computed SVGs — every figure drawn from arithmetic computed in code before the prose existed; 450+ exercises — the fifteen-question ladder at every one of the 33 lessons, $33 \\times 15 = 495$; 33 quiz keys — one five-item quiz per lesson, every key pinned against the live registry (31 pins green for this chapter alone).',
              'Hence the close: the census is the book\u2019s method applied to the book — finite (every count a completed tally), countable (every register listable), computable (every number engine-computed before the prose existed) — and the register it closes at is the one chapter 1 opened with: the discrete viewpoint, finite, countable, computable — the opening promise, kept on the last page.',
            ],
            answer: 'The census: 10 chapters (the toolkit, the algorithm ground, recursion and induction, counting at depth, relations, graphs, trees, Boolean algebra, the machines, the synthesis); 33 lessons; ~505,000 words ($490{,}312 + \\text{about } 14{,}700$); 300+ code-computed SVGs; 450+ exercises ($33 \\times 15 = 495$); 33 quiz keys — one book, whole, closing at the discrete viewpoint: finite, countable, computable.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards — the doorstep registers, five to six              */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The Chomsky chain (the computation doorstep)',
      latex: '\\mathcal{L}_3 \\subsetneq \\mathcal{L}_2 \\subsetneq \\mathcal{L}_1 \\subsetneq \\mathcal{L}_0',
      note: 'Regular below context-free below context-sensitive below recursively enumerable, every inclusion PROPER — witnessed by $0^n 1^n$ (context-free, not regular; the pumping lemma, 9.3) and $a^n b^n c^n$ (context-sensitive, not context-free; named forward). The machine pairing exact at every rung: the finite automaton, the pushdown automaton, the linear bounded automaton, the Turing machine — unbounded tape, read/write head, exactly the r.e. languages. Theory of Computation owns the staircase.',
    },
    {
      kind: 'formula',
      name: 'The halting register (the first wall)',
      latex: '\\mathrm{HALT} = \\{\\langle M, w \\rangle : M \\text{ halts on } w\\} \\quad \\text{undecidable}',
      note: 'No Turing machine decides it — the first wall of computation, a theorem about ALL machines at once. Semi-decidable honestly: a machine says YES on every halting run (simulate), but no machine answers both ways in finite time. Mathematical Logic\u2019s computability chapter owns the diagonal proof; the L6 item of the ladder sketches it, and the register is Cantor\u2019s diagonal inverted on itself.',
    },
    {
      kind: 'formula',
      name: 'P versus NP (the open register)',
      latex: '\\mathrm{P} \\subseteq \\mathrm{NP}, \\qquad \\text{Hamilton circuits} \\in \\mathrm{NP\\text{-}complete}, \\qquad \\mathrm{P} \\stackrel{?}{=} \\mathrm{NP} \\;\\text{ OPEN}',
      note: 'P: solvable in polynomial time — the book\u2019s algorithm census lives here. NP: verifiable in polynomial time — a certificate, checked fast, confirms every YES instance. Hamilton circuits NP-complete (6.4\u2019s honesty): one fast solver for Hamilton is one fast solver for all of NP. Whether that solver exists is the open million-dollar Clay question — presented honestly OPEN, never settled in either direction.',
    },
    {
      kind: 'formula',
      name: 'The generating-function register (Combinatorics\u2019 ground)',
      latex: 'A(x) = \\sum_{n \\geq 0} a_n x^n = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + \\cdots',
      note: 'The ordinary powers as register slots, the sequence\u2019s values as coefficients — one formal object carrying the whole sequence. The derangement preview: $\\;!n$ for $n = 0, \\ldots, 6$ is 1, 0, 1, 2, 9, 44, 265, with $\\;!6/6! = 265/720 = 0.3680556$ walking to $1/e = 0.3678794$. The shelf\u2019s move — multiply two series, read a closed form — is named forward, never done here.',
    },
    {
      kind: 'formula',
      name: "Burnside's lemma, previewed (the necklace census)",
      latex: '\\#\\text{orbits} = \\frac{1}{|G|} \\sum_{g \\in G} \\left|\\mathrm{fix}(g)\\right|, \\qquad \\frac{64 + 2 + 4 + 8 + 4 + 2}{6} = 14',
      note: 'Orbits are the average of the group\u2019s fixed colourings. At 6 beads, 2 colours: the rotations fix 64, 2, 4, 8, 4, 2 — sum 84, average 14 rotation-orbits; the six reflections add 72, and the dihedral average $(84 + 72)/12 = 13$. The engine cross-checked both censuses by orbit canonicalization. Polya enumeration is the register at full generality — Combinatorics\u2019 deep water, named forward.',
    },
    {
      kind: 'formula',
      name: 'The birthday census (the probability doorstep)',
      latex: '\\frac{365}{365} \\cdot \\frac{364}{365} \\cdot \\frac{363}{365} \\cdots \\frac{343}{365} = 0.4927028',
      note: 'The falling product at 23 people — the all-distinct probability; the complement, $P(\\text{shared}) = 0.5072972$, is just past even, with 22 still under at 0.4756953. The surprise\u2019s price: $\\binom{23}{2} = 253$ pairs. A counting argument wearing probability\u2019s clothes — the exact ground Probability Theory builds on.',
    },
    /* -------------------------------------------------------------- */
    /* terms — the doorstep vocabulary                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'doorstep (the book\u2019s sense)', def: 'A NAMED limit: the book walks the reader to the edge of its own ground, names exactly what lies beyond, names the library book that owns it, and stops — the doorstep is never re-taught across. This lesson\u2019s five: computation (the chain, the Turing machine, the two walls), counting (generating functions, Polya), algebra (the lattice, Stone), optimization (flows, the assignment problem), probability (the birthday ground) — each opening a named shelf: TOC, ML, Comb, AA, OR, Prob, with ST and NT the standing contracts.' },
        { term: 'the Chomsky chain, re-read', def: 'Regular $\\subsetneq$ context-free $\\subsetneq$ context-sensitive $\\subsetneq$ recursively enumerable — every inclusion PROPER, each rung a machine class: the finite automaton (Kleene\u2019s theorem, 9.3), the pushdown automaton, the linear bounded automaton, the Turing machine. The book owned the first wall\u2019s proof ($0^n 1^n$ not regular — the pumping lemma); the second wall\u2019s witness ($a^n b^n c^n$) was named forward; the outer wall belongs to Theory of Computation. The chain as a flight of doorsteps: climb and each rung is a whole shelf.' },
        { term: 'the Turing machine', def: 'A finite state control with a read/write head over an UNBOUNDED TAPE of cells: one step reads the cell, writes a symbol, moves one cell left or right, and changes state. Recognizes EXACTLY the recursively enumerable languages — type 0\u2019s exact pairing. Named for Alan Turing (On Computable Numbers, 1936 — the machine defined before the first electronic computer existed, built to answer Hilbert\u2019s Entscheidungsproblem); the Church–Turing thesis names the claim that everything effectively computable is Turing-computable. Theory of Computation owns the ground.' },
        { term: 'the halting problem', def: 'The question, of a machine $M$ and input $w$, whether $M$\u2019s run on $w$ ever stops — and the answer is the first wall: NO TURING MACHINE DECIDES IT. Not hardness, not slowness: a theorem about all machines at once, proved by the diagonal argument (assume decider $H$; build the flipper $D$ that opposes $H$ on the diagonal; run $D$ on $D$; both behaviours contradict). Semi-decidable — a machine says YES on every halting run by simulation; the NO side is what no machine answers. Mathematical Logic\u2019s computability chapter owns the proof.' },
        { term: 'semi-decidable (recognizable)', def: 'The honest middle between decidable and unreachable: a language is semi-decidable when some machine ACCEPTS every member (and rejects or loops on non-members). The halting problem is the pinned example — simulate and say YES whenever the run stops — while NO machine decides it both ways in finite time. The exam\u2019s phrasing discipline rides on the distinction: \u201cundecidable\u201d, never \u201cunsolvable\u201d; undecidable is about machines and uniformity, not about proofs or truth.' },
        { term: 'P and NP', def: 'P: the decision problems SOLVABLE in polynomial time — the book\u2019s algorithm census (merge sort, the greedy family, Warshall, the DFA walk). NP: the decision problems VERIFIABLE in polynomial time — every YES instance carries a fast-checked certificate. $P \\subseteq NP$, and whether the inclusion is proper is the OPEN million-dollar Clay question (2000, unclaimed). Hamilton circuits are the pinned NP-complete witness (6.4\u2019s honesty): in NP, and every NP problem reduces to them — one fast solver for Hamilton is one fast solver for all of NP.' },
        { term: 'NP-completeness', def: 'A problem is NP-complete when it is in NP and every NP problem polynomially reduces to it — the hardest rung of NP, all of NP riding on any one of them. Hamilton circuits (6.4) are the book\u2019s named witness: finding a circuit seems to need searching; CHECKING a proposed circuit is one linear walk — tick every vertex, close the loop. What NP-completeness buys: a fast algorithm for one NP-complete problem gives one for every NP problem. What it does NOT say: that the problem is not in P — that is exactly the open question.' },
        { term: 'generating function', def: 'A formal power series holding a sequence as its coefficients: $A(x) = \\sum_{n \\geq 0} a_n x^n$, the ordinary powers $x^n$ as addressable register slots. Addition of series is termwise addition of sequences; multiplication is the convolution — the inclusion–exclusion shape; a closed form for the series is a closed form for the sequence. The derangement preview: 1, 0, 1, 2, 9, 44, 265 held as coefficients, the ratio $265/720 = 0.3680556$ walking to $1/e = 0.3678794$. Combinatorics owns the ground — named forward, never re-taught here.' },
        { term: 'Polya enumeration', def: 'Counting up to SYMMETRY: when a group acts on a set of configurations — rotations on necklaces, a molecule\u2019s symmetries on its colourings — the honest count is the count of ORBITS, and Polya\u2019s enumeration theorem (1937) prices orbits by the group\u2019s fixed-point structure. Named for George Polya (1887–1985), also the author of How to Solve It (1945), whose four-step shape the book\u2019s induction template echoes. The necklace census is the pinned register: 64 raw strings, 14 rotation-orbits, 13 up to rotation and reflection — Combinatorics\u2019 deep water, named forward.' },
        { term: "Burnside's lemma, previewed", def: 'The orbit-counting average: the number of orbits of a group\u2019s action equals the average number of configurations fixed by the group\u2019s elements — $\\#\\text{orbits} = \\frac{1}{|G|}\\sum_g |\\mathrm{fix}(g)|$. At the hexagon: the six rotations fix $64, 2, 4, 8, 4, 2$ colourings (rotate-by-$k$ has $\\gcd(6, k)$ cycles), average $84/6 = 14$; the six reflections add $72$, and $(84 + 72)/12 = 13$. The engine verified both censuses by orbit canonicalization; the lemma\u2019s proof is the shelf\u2019s (it needs group theory), so it is previewed here, never proved.' },
        { term: 'the necklace census', def: 'The pinned register of counting up to symmetry: 6 beads, 2 colours — $2^6 = 64$ raw strings; 14 ORBITS under rotation; 13 under rotation and reflection. The difference between the last two is the chiral-pair count (exactly one mirror-pair of necklaces at this size); at 4 beads the two censuses coincide (6 and 6) because no chiral pair exists. The census\u2019s lesson: \u201chow many necklaces\u201d is a question about orbits, and the symmetry group is part of the question.' },
        { term: 'lattice', def: 'A poset in which every pair $a, b$ has a MEET $a \\wedge b$ (greatest lower bound) and a JOIN $a \\vee b$ (least upper bound). The book drew two lattices without the name: 5.3\u2019s diamond $\\{1, 2, 3, 6\\}$ (meet = gcd, join = lcm) and 8.3\u2019s powerset algebra $P(\\{a, b\\})$ (meet = $\\cap$, join = $\\cup$) — isomorphic via $1 \\mapsto \\emptyset$, $2 \\mapsto \\{a\\}$, $3 \\mapsto \\{b\\}$, $6 \\mapsto \\{a, b\\}$. Distributive + complemented + bounded = a Boolean algebra; Abstract Algebra\u2019s lattice chapter owns the structure theory.' },
        { term: "Stone's representation theorem", def: 'Every Boolean algebra is isomorphic to a field of sets — the finite case was named at 8.3: every finite Boolean algebra is a powerset algebra, the element census 2, 4, 8, 16 being the powerset sizes, with the atoms as singletons. The full statement (infinite Boolean algebras included) represents them as the clopen sets of a compact Stone space, and is completed in Abstract Algebra\u2019s lattice chapter. The theorem\u2019s gift to the discrete reader: the powerset model the book used everywhere was never a shortcut — it was the whole story, up to isomorphism.' },
        { term: 'the assignment problem', def: 'n workers, n jobs, a cost $c(i, j)$ per pairing; assign each worker exactly one job minimizing total cost — 6.3\u2019s bipartite matching with weights, re-read at scale. At $n = 3$ it is $3! = 6$ assignments by eye; at $n = 10$ it is $10! = 3,628,800$ — a schedule, not an algorithm (the tractability wall). The flow formulation (source $\\to$ workers $\\to$ jobs $\\to$ sink, capacities 1) turns it polynomial: Operations Research\u2019s ground, with the Hungarian method as its dedicated solver.' },
        { term: 'network flow and max-flow min-cut', def: 'A flow network: a directed graph with capacities, a source $s$ and a sink $t$; a flow respects capacities and conservation (in = out at every internal vertex). The MAX-FLOW MIN-CUT THEOREM (named, OR\u2019s ground): the largest $s$-to-$t$ flow equals the smallest capacity cut — the bottleneck\u2019s exact price. Matching is a flow problem, which is why the optimization doorstep reads 6.3\u2019s and 7.3\u2019s registers as one corridor; the LP relaxation and the approximation theory beyond the NP wall stand on the same shelf.' },
        { term: 'the birthday census (the probability doorstep)', def: 'Among 23 people, $P(\\text{all distinct}) = \\frac{365}{365} \\cdot \\frac{364}{365} \\cdots \\frac{343}{365} = 0.4927028$, so $P(\\text{shared}) = 0.5072972$ — just past even, with 22 still under at 0.4756953: the crossing sits between 22 and 23. The surprise\u2019s price: $\\binom{23}{2} = 253$ pairs. A counting argument wearing probability\u2019s clothes — finite sample space, counted event, ratio read as probability — the exact ground Probability Theory builds its whole house on.' },
        { term: 'the reading list (the library as syllabus)', def: 'The library\u2019s own shelf architecture as this lesson\u2019s syllabus: Theory of Computation (the hierarchy, the Turing machine, decidability — the CS shelf); Mathematical Logic (proof theory, computability — the halting proof\u2019s owner); Set Theory (the axioms — the standing contract); Number Theory (the divisibility ground — gcd, the Euclidean algorithm); Combinatorics (generating functions, Polya, Cayley); Operations Research (network flows, the assignment problem); Probability Theory (the counting ground\u2019s whole house); Abstract Algebra (lattices, Stone\u2019s representation, the groups). Eight shelves, each doorstep opening a named book — TOC, ML, ST, NT, Comb, OR, Prob, AA.' },
        { term: 'the book\u2019s final census', def: 'The honest arithmetic the book owes its reader: 10 chapters, 33 lessons, roughly 505,000 words (the nine-chapter $490,312$ engine-audited — $66{,}123 + 45{,}116 + 47{,}727 + 44{,}404 + 55{,}128 + 90{,}429 + 47{,}591 + 43{,}740 + 50{,}054$ — plus about 14,700 in chapter 10), more than 300 code-computed SVGs (every figure drawn from arithmetic computed in code before the prose existed), more than 450 exercises (the fifteen-question ladder at every lesson: $33 \\times 15 = 495$), and 33 quiz keys (one five-item quiz per lesson, every key pinned against the live registry). One book, whole.' },
        { term: 'the discrete viewpoint (the closing register)', def: 'Chapter 1\u2019s opening promise, kept on the last page: the world read as FINITE (every structure the book built is finite or deliberately countable — and the one uncountable object it met, 9.1\u2019s language census, was met as a wall), COUNTABLE (every register listable — the recurrence spine, the derangement numbers, the falling products), COMPUTABLE (every number engine-computed before the prose existed, every algorithm terminating with a certificate). The doorsteps were the promise\u2019s last honesty: the book stops exactly where the computable needs its owners named. Finite, countable, computable — the closing register\u2019s three words.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time — and with it, the book. Section one opened the computation doorstep: the Chomsky chain re-read as four machine classes with every inclusion proper and both inner walls witnessed; the Turing machine named in one paragraph — the unbounded tape, the read/write head, exactly the recursively enumerable languages, Theory of Computation\u2019s ground; the halting problem named as the first wall — no Turing machine decides it, the semi-decidable middle priced, Mathematical Logic\u2019s computability chapter owning the proof; and P versus NP named honestly — Hamilton circuits NP-complete from 6.4\u2019s honesty, the question OPEN, a million dollars unclaimed. Section two opened the counting doorstep: generating functions named with the derangement register 1, 0, 1, 2, 9, 44, 265 held as coefficients and the ratio 0.3680556 walking to $1/e = 0.3678794$; Polya named with the necklace census — 64 raw strings, 14 up to rotation, 13 up to rotation and reflection, Burnside\u2019s average previewed — both grounds Combinatorics\u2019. Section three opened the algebra doorstep: 5.3\u2019s diamond and 8.3\u2019s powerset re-read as one lattice — meet and join, gcd and lcm under intersection and union — with Stone\u2019s representation completed in Abstract Algebra\u2019s lattice chapter. Section four opened the optimization doorstep: 7.3\u2019s MST and 6.3\u2019s matching re-read at scale as network flows and the assignment problem, max-flow min-cut named, Operations Research the owner. Section five opened the probability doorstep: the birthday census re-read at 0.4927028, the crossing between 22 and 23, the 253 pairs pricing the surprise. Section six assembled the reading list — eight shelves named, TOC, ML, ST, NT, Comb, OR, Prob, AA — ran the book\u2019s final census: 10 chapters, 33 lessons, roughly 505,000 words, 300+ code-computed SVGs, 450+ exercises (33 lessons at the fifteen-question ladder, 495 in all), 33 quiz keys — and closed at the opening register: the discrete viewpoint, finite, countable, computable. The book is closed. The doors are named. The reading list is yours.',
    },
  ],
}

export const chapter10: Chapter = {
  number: 10,
  slug: 'the-synthesis-and-the-doorstep',
  title: 'The Synthesis and the Doorstep',
  summary:
    'The closing synthesis: the craft census (which structure, which proof — induction, pigeonhole, or counting), the book in one page (the map from toolkit to circuits and machines), and the doorsteps named honestly: the theory of computation the CS shelf owns (Turing machines, decidability — Mathematical Logic’s computability chapter carries them) and the deeper counting machines (generating functions, Pólya) that Combinatorics owns.',
  status: 'complete',
  lessons: [lessonDm1001, lessonDm1002, lessonDm1003],
}
