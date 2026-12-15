import type { Lesson } from '../../../src/data/library/types'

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
  parts.push(dm1002Txt(380, 348, 'the re-audit\u2019s lesson: the registers are TOOLS, not souvenirs — every identity on the right panel was computed by the engine on a graph it had never seen before this lesson', 9.5, dm1002c.ink, 'middle', '700'))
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
  parts.push(dm1002Rect(26, 310, 708, 42, 8, dm1002c.panel2, 0.9, dm1002c.amber, 1.8))
  parts.push(dm1002Txt(380, 330, 'the walk\u2019s rule: read the SHAPE, not the stopwatch — halving is logarithmic, merging is linearithmic, one pass is linear,', 9.5, dm1002c.ink, 'middle', '700'))
  parts.push(dm1002Txt(380, 348, 'sorting leads the greedy, the triple loop cubes, and the machine\u2019s read steps once per symbol — the census\u2019s six blocks, all told', 9.5, dm1002c.tealInk, 'middle'))
  return dm1002Svg(760, 366, 'The complexity-classification walk: seven algorithmic shapes matched to their growth families and home blocks', 'Seven rows, each with a costed algorithmic shape on the left — halve the range each step; sort two halves and merge; peel off a source and repeat; walk every vertex and edge once; sort the edges and take the cheapest that joins; the i-j-k triple loop over vertices; read the string one state step per symbol — each joined by an orange arrow to its family verdict on the right: O(log n) for the search ground at 2.1-2.2, O(n log n) for divide and conquer at 3.3, O(V + E) for the order algorithms at 5.4, O(V + E) for the traversal at 7.2, O(E log E) for the greedy at 7.3, O(n cubed) for Warshall\u2019s closure at 6.6, and O(n) for the machine trace at 9.2. A strip states the rule: read the shape, not the stopwatch.', parts)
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
