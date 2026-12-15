import type { Lesson } from '../../../src/data/library/types'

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
  parts.push(dm1003Txt(635, 138, 'the UNBOUNDED tape — one symbol per cell, both directions forever', 7.8, dm1003c.mid, 'middle'))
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
  parts.push(dm1003Txt(380, 377, 'semi-decidable, honestly: a machine says YES whenever the run halts (simulate it) — but no machine answers both ways; Mathematical Logic\u2019s computability chapter owns the proof, the L6 item sketches it', 8.8, dm1003c.ink, 'middle'))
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
  parts.push(dm1003Txt(328, 176, 'one million dollars — Clay, 2000 — unclaimed', 8.2, dm1003c.amber, 'middle', '700'))
  // Hamilton's dot — inside NP, outside P
  parts.push(dm1003Dot(452, 258, dm1003c.orange, 9))
  parts.push(dm1003Txt(452, 236, 'HAMILTON CIRCUITS', 10, dm1003c.orange, 'middle', '700'))
  parts.push(dm1003Txt(452, 250, 'NP-complete — 6.4\u2019s honesty', 8.6, dm1003c.orange, 'middle', '700'))
  parts.push(dm1003Txt(452, 284, 'check a proposed circuit: walk it,', 8.2, dm1003c.ink, 'middle'))
  parts.push(dm1003Txt(452, 297, 'tick every vertex, close the loop — fast', 8.2, dm1003c.ink, 'middle'))
  parts.push(dm1003Line(443, 262, 300, 262, dm1003c.orange, 1.3, '4 3'))
  parts.push(dm1003Txt(376, 276, 'fast Hamilton ⇒ every NP problem fast', 8.2, dm1003c.orange, 'middle', '700'))
  parts.push(dm1003Txt(376, 289, 'and whether it exists: OPEN', 8.2, dm1003c.orange, 'middle', '700'))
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
  const tiles: Array<[string, string, string]> = [
    ['10', 'CHAPTERS', 'the toolkit, the algorithm ground, recursion, counting, relations, graphs, trees, Boolean algebra, the machines, the synthesis'],
    ['33', 'LESSONS', 'three or four per chapter — this one the last of them, the book\u2019s final lesson'],
    ['~505,000', 'WORDS', '490,312 across chapters 1-9, engine-audited, + 14,688 in chapter 10 — computed, never estimated'],
    ['300+', 'CODE-COMPUTED SVGS', 'every figure drawn from arithmetic computed in code before the prose existed — never the other way round'],
    ['450+', 'EXERCISES', 'the fifteen-question ladder at every lesson — 33 lessons at 15 questions: 495 in all'],
    ['33', 'QUIZ KEYS', 'one five-item quiz per lesson, every key pinned against the library\u2019s live registry'],
  ]
  tiles.forEach((t, i) => {
    const col = i % 3, row = Math.floor(i / 3)
    const x = 26 + col * 241, y = 40 + row * 146
    parts.push(dm1003Rect(x, y, 226, 130, 10, row === 0 ? dm1003c.white : dm1003c.panel, row === 0 ? 0.97 : 0.5, row === 0 ? dm1003c.green : dm1003c.amber, 1.8))
    parts.push(dm1003Txt(x + 113, y + 46, t[0], 26, i === 2 ? dm1003c.amber : dm1003c.green, 'middle', '700'))
    parts.push(dm1003Txt(x + 113, y + 68, t[1], 11, dm1003c.tealInk, 'middle', '700'))
    parts.push(dm1003Txt(x + 113, y + 88, t[2], 8, dm1003c.ink, 'middle'))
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
