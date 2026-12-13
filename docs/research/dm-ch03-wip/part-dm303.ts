import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm303 chapter-close hues per the master plan;    */
/* consts named dm303c / f303 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm303c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the descent
  teal: '#0d9488', // vivid teal — secondary structure, recursive frames
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, base cases, verdicts
  red: '#dc2626', // vivid red — warnings, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f303 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm303 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm303Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm303c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f303}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm303Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm303c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f303}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm303c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm303Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm303c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm303Dot = (x: number, y: number, color = dm303c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm303Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm303Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm303RRect = (
  x: number, y: number, w: number, h: number, r: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${r}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm303Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const p1x = x - 11 * ux + 4.5 * uy, p1y = y - 11 * uy - 4.5 * ux
  const p2x = x - 11 * ux - 4.5 * uy, p2y = y - 11 * uy + 4.5 * ux
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm303Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm303c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm303Line(sx, sy, ex, ey, color, w, dash) + dm303Head(x2, y2, ux, uy, color) +
    (both ? dm303Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm303Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the recursive factorial's call tree: the descent   */
/* of 5 nested calls fact(5) → fact(0) = 0! = 1, the returns          */
/* multiplying back up to 120                                          */
/* ------------------------------------------------------------------ */
const dm303F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'THE CALL TREE OF fact(5) — FIVE NESTED CALLS DOWN TO THE BASE 0! = 1', 12.5, dm303c.ink, 'middle', '700'))
  const frames = ['fact(5)', 'fact(4)', 'fact(3)', 'fact(2)', 'fact(1)', 'fact(0)']
  const clause = ['awaits 5 × fact(4)', 'awaits 4 × fact(3)', 'awaits 3 × fact(2)', 'awaits 2 × fact(1)', 'awaits 1 × fact(0)', 'the base — no call']
  const rets = ['returns 5 × 24 = 120', 'returns 4 × 6 = 24', 'returns 3 × 2 = 6', 'returns 2 × 1 = 2', 'returns 1 × 1 = 1', 'returns 1 at once']
  frames.forEach((f, i) => {
    const y = 44 + i * 60
    const base = i === 5
    parts.push(dm303RRect(300, y, 120, 38, 9, base ? dm303c.panel2 : dm303c.panel, 0.95, base ? dm303c.orange : dm303c.teal, base ? 2.6 : 2))
    parts.push(dm303Txt(360, y + 24.5, f, 13, base ? dm303c.orange : dm303c.tealInk, 'middle', '700'))
    parts.push(dm303Txt(284, y + 24, clause[i], 10, dm303c.ink, 'end'))
    parts.push(dm303Txt(434, y + 24, rets[i], 10.5, base ? dm303c.orange : dm303c.amber, 'start', '700'))
    if (i < 5) {
      parts.push(dm303Arrow(360, y + 38, 360, y + 60, dm303c.green, 2.2))
      parts.push(dm303Halo(340, y + 54, `call ${i + 1}`, 10, dm303c.green, 'end', '700'))
    }
  })
  // left rail: the descent
  parts.push(dm303Arrow(88, 58, 88, 348, dm303c.green, 2.4))
  parts.push(dm303Txt(88, 42, 'THE DESCENT', 11, dm303c.green, 'middle', '700'))
  parts.push(dm303Txt(88, 374, 'each frame suspends', 10, dm303c.mid, 'middle'))
  parts.push(dm303Txt(88, 390, 'and calls the next', 10, dm303c.mid, 'middle'))
  // right rail: the return
  parts.push(dm303Arrow(648, 348, 648, 58, dm303c.amber, 2.4))
  parts.push(dm303Txt(648, 42, 'THE RETURN', 11, dm303c.amber, 'middle', '700'))
  parts.push(dm303Txt(648, 374, 'each answer multiplies', 10, dm303c.mid, 'middle'))
  parts.push(dm303Txt(648, 390, 'on its way back up', 10, dm303c.mid, 'middle'))
  // the value register at the far right: 120 arrives
  parts.push(dm303Txt(712, 64, '120', 15, dm303c.orange, 'middle', '700'))
  parts.push(dm303Txt(712, 82, 'arrives', 10, dm303c.orange, 'middle', '700'))
  parts.push(dm303Txt(380, 424, 'the descent makes 5 nested calls — fact(4), fact(3), fact(2), fact(1), fact(0) — beneath the initial call fact(5)', 10.5, dm303c.ink, 'middle'))
  parts.push(dm303Txt(380, 442, 'the returns multiply back up: 1 → 1 → 2 → 6 → 24 → 120 — the answer assembled on the way out of the recursion', 10.5, dm303c.tealInk, 'middle'))
  parts.push(dm303Txt(380, 460, 'the base 0! = 1 anchors everything (3.1); the stack cost is the five suspended frames — priced in Figure F2', 10.5, dm303c.ink, 'middle'))
  return dm303Svg(760, 478, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the stack price: the iterative factorial's 4       */
/* multiplications (no stack) against the recursive machine's         */
/* 5-frame stack of suspended calls                                    */
/* ------------------------------------------------------------------ */
const dm303F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'THE STACK PRICE — 4 MULTIPLICATIONS AND NO STACK, OR 5 NESTED CALLS', 12.5, dm303c.ink, 'middle', '700'))
  // left panel: the iterative twin
  parts.push(dm303RRect(36, 40, 324, 238, 10, dm303c.panel, 0.6, dm303c.green, 2.2))
  parts.push(dm303Txt(198, 62, 'THE ITERATIVE TWIN — no stack', 11.5, dm303c.green, 'middle', '700'))
  parts.push(dm303RRect(96, 76, 204, 24, 6, dm303c.white, 1, dm303c.green, 1.4))
  parts.push(dm303Txt(198, 93, 'result ← 1, k ← 2', 11.5, dm303c.ink, 'middle', '700'))
  const loop: Array<[string, string]> = [
    ['pass 1: result × 2 → 2', 'k = 2'],
    ['pass 2: result × 3 → 6', 'k = 3'],
    ['pass 3: result × 4 → 24', 'k = 4'],
    ['pass 4: result × 5 → 120', 'k = 5'],
  ]
  loop.forEach((r, i) => {
    const y = 110 + i * 30
    parts.push(dm303RRect(56, y, 284, 24, 6, dm303c.white, 1, dm303c.teal, 1.4))
    parts.push(dm303Txt(198, y + 17, r[0], 11, dm303c.ink, 'middle', '700'))
    parts.push(dm303Txt(336, y + 17, r[1], 9.5, dm303c.mid, 'start'))
  })
  parts.push(dm303Txt(198, 236, 'one accumulator, one counter — nothing is suspended', 10, dm303c.tealInk, 'middle'))
  parts.push(dm303Txt(198, 260, 'total: 4 multiplications, 0 frames', 12, dm303c.green, 'middle', '700'))
  // right panel: the recursive machine and its stack
  parts.push(dm303RRect(396, 40, 328, 238, 10, dm303c.panel2, 0.65, dm303c.orange, 2.2))
  parts.push(dm303Txt(560, 62, 'THE RECURSIVE MACHINE — the stack', 11.5, dm303c.orange, 'middle', '700'))
  parts.push(dm303RRect(476, 76, 168, 22, 6, dm303c.panel2, 1, dm303c.amber, 2))
  parts.push(dm303Txt(560, 91, 'fact(0): returns 1 at once', 10.5, dm303c.orange, 'middle', '700'))
  const stack = ['fact(1) — awaits 1 × ?', 'fact(2) — awaits 2 × ?', 'fact(3) — awaits 3 × ?', 'fact(4) — awaits 4 × ?', 'fact(5) — awaits 5 × ?']
  stack.forEach((s, i) => {
    const y = 104 + i * 26
    parts.push(dm303RRect(446, y, 228, 22, 5, dm303c.white, 1, dm303c.teal, 1.5))
    parts.push(dm303Txt(560, y + 15.5, s, 10.5, dm303c.tealInk, 'middle', '700'))
  })
  parts.push(dm303Txt(560, 250, 'five frames suspended while the base computes', 10, dm303c.tealInk, 'middle'))
  parts.push(dm303Txt(560, 270, 'the pops: 1 → 1 → 2 → 6 → 24 → 120', 11, dm303c.amber, 'middle', '700'))
  parts.push(dm303Arrow(424, 228, 424, 108, dm303c.orange, 2.2))
  parts.push(dm303Txt(410, 168, 'push', 10.5, dm303c.orange, 'end', '700'))
  parts.push(dm303Txt(380, 302, 'the pin: the iterative factorial builds 5! = 120 in 4 multiplications (no stack); the recursive factorial makes 5 nested calls for the same 120 — the stack cost', 10.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(380, 320, 'both machines are Θ(n) — the census of 2.3 is unchanged; what the recursion buys is the 3.1 definition verbatim, what it pays is the frames', 10.5, dm303c.tealInk, 'middle'))
  return dm303Svg(760, 334, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the three-part proof picture: the precondition     */
/* gate → the invariant carried at every frame → the variant measure   */
/* falling to the base                                                 */
/* ------------------------------------------------------------------ */
const dm303F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'THE THREE-PART PROOF — PRECONDITION, INVARIANT, VARIANT', 13, dm303c.ink, 'middle', '700'))
  // station 1: the precondition gate
  parts.push(dm303Line(52, 96, 212, 96, dm303c.green, 3.2))
  parts.push(dm303Line(52, 96, 52, 160, dm303c.green, 3.2))
  parts.push(dm303Line(212, 96, 212, 160, dm303c.green, 3.2))
  parts.push(dm303Txt(132, 74, 'STATION 1 — THE PRECONDITION', 11, dm303c.green, 'middle', '700'))
  parts.push(dm303Txt(132, 124, 'n ≥ 0', 17, dm303c.green, 'middle', '700'))
  parts.push(dm303Txt(132, 148, 'the gate', 10.5, dm303c.mid, 'middle'))
  parts.push(dm303Txt(132, 182, 'the promise the caller must', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(132, 198, 'keep: fact(−1) would fall', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(132, 214, 'forever — no base below 0', 10, dm303c.ink, 'middle'))
  parts.push(dm303Arrow(226, 130, 266, 130, dm303c.amber, 2.4))
  parts.push(dm303Txt(246, 118, 'admitted', 9.5, dm303c.amber, 'middle', '700'))
  // station 2: the invariant
  parts.push(dm303RRect(272, 96, 216, 64, 10, dm303c.panel, 0.85, dm303c.amber, 2.2))
  parts.push(dm303Txt(380, 74, 'STATION 2 — THE INVARIANT', 11, dm303c.amber, 'middle', '700'))
  parts.push(dm303Txt(380, 118, 'if the call returns k!,', 11.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(380, 138, 'the caller returns (k+1)·k! = (k+1)!', 11, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(380, 182, 'the inductive clause of 3.1', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(380, 198, 'wearing code — true at every', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(380, 214, 'frame of the descent', 10, dm303c.ink, 'middle'))
  parts.push(dm303Arrow(496, 130, 536, 130, dm303c.amber, 2.4))
  parts.push(dm303Txt(516, 118, 'carried', 9.5, dm303c.amber, 'middle', '700'))
  // station 3: the variant
  parts.push(dm303Txt(632, 74, 'STATION 3 — THE VARIANT', 11, dm303c.tealInk, 'middle', '700'))
  const bars: number[] = [5, 4, 3, 2, 1, 0]
  bars.forEach((v, i) => {
    const x = 556 + i * 28
    const h = v === 0 ? 3 : v * 13
    parts.push(dm303Rect(x, 236 - h, 20, h, v === 0 ? dm303c.panel2 : dm303c.panel, 1, v === 0 ? dm303c.orange : dm303c.teal, 1.6))
    parts.push(dm303Txt(x + 10, 230 - h, `${v}`, 10, dm303c.tealInk, 'middle', '700'))
  })
  parts.push(dm303Txt(632, 252, 'n falls by 1 each call', 10, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(632, 268, 'to the base at 0 — well-', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(632, 284, 'ordering forbids the', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(632, 300, 'endless fall (3.2)', 10, dm303c.ink, 'middle'))
  // the certificate banner
  parts.push(dm303RRect(60, 326, 640, 44, 10, dm303c.panel2, 0.8, dm303c.orange, 2.2))
  parts.push(dm303Txt(380, 344, 'ALL THREE TOGETHER = THE CORRECTNESS CERTIFICATE', 12.5, dm303c.orange, 'middle', '700'))
  parts.push(dm303Txt(380, 362, 'precondition + invariant + variant — total correctness: the right answer, and the answer arrives', 10.5, dm303c.ink, 'middle'))
  return dm303Svg(760, 382, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the recursive linear search traced on ch.2's      */
/* register [17, 23, 8, 41, 15, 29]: the head test, the recursive     */
/* rest, the worst case 6 comparisons hunting 29                       */
/* ------------------------------------------------------------------ */
const dm303F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'THE RECURSIVE SEARCH ON [17, 23, 8, 41, 15, 29] — HUNTING 29, THE WORST PATH', 12.5, dm303c.ink, 'middle', '700'))
  const rows: Array<{ arr: number[]; verdict: string; count: string; hit: boolean }> = [
    { arr: [17, 23, 8, 41, 15, 29], verdict: '17 = 29? no — recurse on the rest', count: '1 head test', hit: false },
    { arr: [23, 8, 41, 15, 29], verdict: '23 = 29? no — recurse on the rest', count: '2 head tests', hit: false },
    { arr: [8, 41, 15, 29], verdict: '8 = 29? no — recurse on the rest', count: '3 head tests', hit: false },
    { arr: [41, 15, 29], verdict: '41 = 29? no — recurse on the rest', count: '4 head tests', hit: false },
    { arr: [15, 29], verdict: '15 = 29? no — recurse on the rest', count: '5 head tests', hit: false },
    { arr: [29], verdict: '29 = 29? YES — found at seat 6', count: '6 head tests — the worst', hit: true },
  ]
  rows.forEach((r, i) => {
    const y = 40 + i * 46
    parts.push(dm303Txt(126, y + 21, `call ${i + 1}`, 11, dm303c.tealInk, 'end', '700'))
    r.arr.forEach((v, j) => {
      const x = 150 + j * 50
      const isHead = j === 0
      parts.push(dm303Rect(x, y, 44, 32, isHead ? (r.hit ? dm303c.panel2 : dm303c.panel) : dm303c.white, 1, isHead ? (r.hit ? dm303c.orange : dm303c.amber) : dm303c.teal, isHead ? 2.4 : 1.4))
      parts.push(dm303Txt(x + 22, y + 21, `${v}`, 12.5, isHead ? dm303c.orange : dm303c.ink, 'middle', '700'))
    })
    parts.push(dm303Txt(476, y + 21, r.verdict, 10.5, r.hit ? dm303c.orange : dm303c.ink, 'start'))
    parts.push(dm303Txt(716, y + 21, r.count, 10.5, r.hit ? dm303c.orange : dm303c.amber, 'end', '700'))
    if (i < 5) parts.push(dm303Arrow(140, y + 32, 140, y + 46, dm303c.green, 2))
  })
  parts.push(dm303Txt(140, 330, 'the head tested,', 9.5, dm303c.green, 'middle'))
  parts.push(dm303Txt(140, 344, 'the rest recurses', 9.5, dm303c.green, 'middle'))
  parts.push(dm303Txt(380, 356, 'the worst case tests every head: the target sits last — or is absent — so all n = 6 comparisons are paid, the Θ(n) census of 2.3 unchanged', 10.5, dm303c.ink, 'middle'))
  parts.push(dm303Txt(380, 374, 'hunting 41 would stop at the 4th head test — 2.1\u2019s witness; the recursion pays the linear scan\u2019s bill exactly, one head test per call', 10.5, dm303c.tealInk, 'middle'))
  return dm303Svg(760, 392, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — binary search's interval halving: the invariant   */
/* intervals [1,16] → [9,16] → [13,16] → [15,16] → [16,16] shrinking  */
/* with the variant high − low + 1 at least halving each probe         */
/* ------------------------------------------------------------------ */
const dm303F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'BINARY SEARCH — THE INTERVAL INVARIANT, THE HALVING VARIANT (n = 16, WORST PATH)', 12, dm303c.ink, 'middle', '700'))
  const bars: Array<{ low: number; high: number; mid: number; note: string }> = [
    { low: 1, high: 16, mid: 8, note: 'probe 1 tests a[8] = 8 — under 16, so t lives right: keep [9, 16]' },
    { low: 9, high: 16, mid: 12, note: 'probe 2 tests a[12] = 12 — under 16: keep [13, 16]' },
    { low: 13, high: 16, mid: 14, note: 'probe 3 tests a[14] = 14 — under 16: keep [15, 16]' },
    { low: 15, high: 16, mid: 15, note: 'probe 4 tests a[15] = 15 — under 16: keep [16, 16]' },
    { low: 16, high: 16, mid: 16, note: 'probe 5 tests a[16] = 16 — found; an absent target empties the interval here' },
  ]
  bars.forEach((b, i) => {
    const y = 42 + i * 64
    for (let j = 1; j <= 16; j++) {
      const x = 76 + (j - 1) * 38
      const live = j >= b.low && j <= b.high
      const isMid = j === b.mid
      parts.push(dm303Rect(x, y, 36, 26, isMid ? dm303c.panel2 : live ? dm303c.panel : dm303c.white, 1, isMid ? dm303c.orange : live ? dm303c.teal : dm303c.faint, isMid ? 2.4 : 1.3))
      parts.push(dm303Txt(x + 18, y + 17.5, `${j}`, 10, live ? dm303c.ink : dm303c.mid, 'middle', live ? '700' : '500'))
    }
    const m = b.high - b.low + 1
    parts.push(dm303Txt(66, y + 16, `[${b.low}, ${b.high}]`, 11, dm303c.tealInk, 'end', '700'))
    parts.push(dm303Txt(66, y + 32, `m = ${m}`, 10.5, dm303c.amber, 'end', '700'))
    parts.push(dm303Txt(380, y + 40, b.note, 10.5, i === 4 ? dm303c.orange : dm303c.ink, 'middle'))
  })
  parts.push(dm303Txt(380, 378, 'the invariant: t, if present, lives in [low, high] — sortedness certifies every discard, and the empty interval certifies absence', 10.5, dm303c.tealInk, 'middle'))
  parts.push(dm303Txt(380, 396, 'the variant: high − low + 1 at least halves each probe — 16 → 8 → 4 → 2 → 1 — so at most ⌊log₂ 16⌋ + 1 = 5 probes, the census of 2.3 now PROVED', 10.5, dm303c.ink, 'middle', '700'))
  return dm303Svg(760, 414, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the divide-and-conquer machine: split → two       */
/* recursive solves → merge, with the per-level comparison bill at    */
/* n = 8                                                              */
/* ------------------------------------------------------------------ */
const dm303F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(244, 18, 'THE DIVIDE-AND-CONQUER MACHINE — SPLIT, SOLVE, MERGE (n = 8)', 12, dm303c.ink, 'middle', '700'))
  const box = (cx: number, y: number, w: number, h: number, label: string, stroke: string, fill: string): void => {
    parts.push(dm303RRect(cx - w / 2, y, w, h, 7, fill, 1, stroke, 1.8))
    parts.push(dm303Txt(cx, y + h / 2 + 4, label, 10.5, stroke, 'middle', '700'))
  }
  const L3: number[] = [52, 104, 156, 208, 260, 312, 364, 416]
  const L2: number[] = [78, 182, 286, 390]
  const L1: number[] = [130, 338]
  const y0 = 42, y1 = 108, y2 = 174, y3 = 240
  const h0 = 26, h1 = 24, h2 = 24, h3 = 22
  // split edges (down)
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) parts.push(dm303Line(L1[i], y0 + h0, L2[i * 2 + j], y2, dm303c.faint, 1.6))
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) parts.push(dm303Line(L2[i], y1 + h1, L3[i * 2 + j], y3, dm303c.faint, 1.6))
  parts.push(dm303Line(234, y1 + h1, 130, y0 + h0, dm303c.faint, 1.6))
  parts.push(dm303Line(234, y1 + h1, 338, y0 + h0, dm303c.faint, 1.6))
  box(234, y1, 104, h0, 'n = 8', dm303c.tealInk, dm303c.panel)
  L1.forEach((cx) => box(cx, y2, 76, h1, 'n = 4', dm303c.teal, dm303c.panel))
  L2.forEach((cx) => box(cx, y3 - 0, 56, h2, 'n = 2', dm303c.teal, dm303c.panel))
  L3.forEach((cx) => box(cx, 306, 38, h3, '1', dm303c.orange, dm303c.panel2))
  // the level rails
  parts.push(dm303Arrow(430, 300, 430, 118, dm303c.orange, 2.2))
  parts.push(dm303Txt(448, 300, 'merge: the bill', 10, dm303c.orange, 'start', '700'))
  parts.push(dm303Txt(30, 44, 'SPLIT — free', 10, dm303c.mid, 'start', '700'))
  parts.push(dm303Txt(30, 332, 'T(1) = 0: a single item is sorted', 10.5, dm303c.orange, 'start', '700'))
  // right panel: pattern + law + bill
  parts.push(dm303RRect(470, 44, 254, 118, 10, dm303c.panel, 0.85, dm303c.green, 2))
  parts.push(dm303Txt(597, 64, 'THE PATTERN', 11.5, dm303c.green, 'middle', '700'))
  parts.push(dm303Txt(484, 86, '1 SPLIT — halve the register (no comparisons)', 10, dm303c.ink, 'start'))
  parts.push(dm303Txt(484, 106, '2 SOLVE — sort each half by the same machine', 10, dm303c.ink, 'start'))
  parts.push(dm303Txt(484, 126, '3 COMBINE — merge the two sorted runs', 10, dm303c.ink, 'start'))
  parts.push(dm303Txt(484, 146, 'the call tree BRANCHES: two children per frame', 10, dm303c.tealInk, 'start', '700'))
  parts.push(dm303RRect(470, 178, 254, 84, 10, dm303c.panel2, 0.8, dm303c.orange, 2))
  parts.push(dm303Txt(597, 198, 'THE COMPARISON LAW', 11.5, dm303c.orange, 'middle', '700'))
  parts.push(dm303Txt(597, 220, 'T(n) = 2T(n/2) + (n−1),  T(1) = 0', 11.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(597, 240, 'the merge is the only bill — the split is arithmetic', 9.5, dm303c.ink, 'middle'))
  parts.push(dm303RRect(470, 278, 254, 128, 10, dm303c.panel, 0.85, dm303c.teal, 2))
  parts.push(dm303Txt(597, 298, 'THE MERGE BILL AT n = 8', 11, dm303c.tealInk, 'middle', '700'))
  parts.push(dm303Txt(597, 320, 'bottom: 4 merges of 2 — ≤ 1 each = 4', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(597, 340, 'middle: 2 merges of 4 — ≤ 3 each = 6', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(597, 360, 'top: 1 merge of 8 — ≤ 7', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(597, 386, 'T(8) = 4 + 6 + 7 = 17', 12.5, dm303c.tealInk, 'middle', '700'))
  return dm303Svg(760, 422, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the merge-sort law: the six pinned values          */
/* 1, 5, 17, 49, 129, 321 against the closed form n·log₂ n − n + 1,    */
/* with bubble's quadratic bill for scale                              */
/* ------------------------------------------------------------------ */
const dm303F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'THE MERGE-SORT LAW — SIX PINNED VALUES ON THE CLOSED FORM, BUBBLE FOR SCALE', 12, dm303c.ink, 'middle', '700'))
  const base = 340, top = 64
  const y = (p: number) => base - p * 0.1333
  for (const p of [0, 500, 1000, 1500, 2000]) {
    parts.push(dm303Line(96, y(p), 706, y(p), dm303c.faint, 1.4))
    parts.push(dm303Txt(84, y(p) + 4, `${p.toLocaleString('en-US')}`, 10, dm303c.mid, 'end'))
  }
  parts.push(dm303Line(96, base, 716, base, dm303c.green, 2.6))
  parts.push(dm303Head(722, base, 1, 0, dm303c.green))
  parts.push(dm303Line(96, base, 96, top, dm303c.green, 2.6))
  parts.push(dm303Head(96, top - 6, 0, -1, dm303c.green))
  parts.push(dm303Txt(96, 50, 'worst-case comparisons', 10, dm303c.ink, 'middle', '700'))
  const X = [128, 236, 344, 452, 560, 668]
  const N = ['n = 2', 'n = 4', 'n = 8', 'n = 16', 'n = 32', 'n = 64']
  const Tm = [1, 5, 17, 49, 129, 321]
  const Tb = [1, 6, 28, 120, 496, 2016]
  parts.push(dm303Poly(X.map((x, i) => [x, y(Tb[i])]), 'none', 0, dm303c.red, 2.6))
  parts.push(dm303Poly(X.map((x, i) => [x, y(Tm[i])]), 'none', 0, dm303c.teal, 3.2))
  X.forEach((x, i) => {
    parts.push(dm303Dot(x, y(Tb[i]), dm303c.red, 4.5))
    parts.push(dm303Dot(x, y(Tm[i]), dm303c.teal, 5.5))
    parts.push(dm303Txt(x, base + 22, N[i], 10.5, dm303c.ink, 'middle', '700'))
    parts.push(dm303Halo(x, y(Tm[i]) - 13, `${Tm[i]}`, 11.5, dm303c.tealInk, 'middle', '700'))
  })
  parts.push(dm303Halo(452, y(120) - 13, '120', 10.5, dm303c.red, 'middle', '700'))
  parts.push(dm303Halo(560, y(496) - 13, '496', 10.5, dm303c.red, 'middle', '700'))
  parts.push(dm303Halo(668, y(2016) - 13, '2,016', 11.5, dm303c.red, 'middle', '700'))
  parts.push(dm303Line(118, 46, 146, 46, dm303c.teal, 3))
  parts.push(dm303Txt(152, 50, 'merge sort: n·log₂ n − n + 1 at the powers of two', 10.5, dm303c.tealInk, 'start', '700'))
  parts.push(dm303Line(480, 46, 508, 46, dm303c.red, 2.6))
  parts.push(dm303Txt(514, 50, 'bubble sort: n(n−1)/2', 10.5, dm303c.red, 'start', '700'))
  parts.push(dm303Txt(380, 374, 'every merge-sort station sits on the closed form: 2·1−2+1 = 1, 4·2−4+1 = 5, 8·3−8+1 = 17, 16·4−16+1 = 49, 32·5−32+1 = 129, 64·6−64+1 = 321', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(380, 392, 'both curves start equal at n = 2 — then part: at n = 64 merge sort pays 321 against bubble\u2019s 2,016, and the gap grows without bound', 10, dm303c.tealInk, 'middle'))
  return dm303Svg(760, 408, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the chapter synthesis map: 3.1 the objects →       */
/* 3.2 the certificates → 3.3 the machines certified, and the book    */
/* ahead                                                               */
/* ------------------------------------------------------------------ */
const dm303F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'THE CHAPTER IN ONE MAP — 3.1 THE OBJECTS, 3.2 THE CERTIFICATES, 3.3 THE MACHINES', 12, dm303c.ink, 'middle', '700'))
  const station = (x: number, num: string, name: string, role: string, stroke: string, fill: string, lines: string[]): void => {
    parts.push(dm303RRect(x, 44, 210, 216, 10, fill, 0.9, stroke, 2.2))
    parts.push(dm303Txt(x + 105, 66, num, 11, stroke, 'middle', '700'))
    parts.push(dm303Txt(x + 105, 86, name, 10, dm303c.ink, 'middle', '700'))
    parts.push(dm303RRect(x + 28, 98, 154, 24, 6, dm303c.white, 1, stroke, 1.6))
    parts.push(dm303Txt(x + 105, 115, role, 11, stroke, 'middle', '700'))
    lines.forEach((s, i) => parts.push(dm303Txt(x + 105, 144 + i * 22, s, 9.5, dm303c.ink, 'middle')))
  }
  station(30, 'STATION 3.1', 'Recursive Definitions', 'THE OBJECTS', dm303c.green, dm303c.panel, [
    '0! = 1 → 5! = 120',
    'Fibonacci 1, 1, 2, …, 144',
    'Hanoi 1023 = 2¹⁰ − 1',
    'the odds 1, 3, 5, 7, 9, 11',
    'Collatz — no proof of ending',
  ])
  station(275, 'STATION 3.2', 'Strong Induction &amp; the Proof Census', 'THE CERTIFICATES', dm303c.amber, dm303c.panel, [
    'postage n ≥ 12; Frobenius 11',
    'odds law 1+3+⋯+(2n−1) = n²',
    'FTA: 30 = 2·3·5 exists',
    'well-ordering — the anchor',
    'the descent of √2 from 1.4',
  ])
  station(520, 'STATION 3.3', 'Recursive Algorithms &amp; Correctness', 'THE MACHINES, CERTIFIED', dm303c.tealInk, dm303c.panel2, [
    '5 nested calls vs 4 multiplies',
    'worst 6 on the register; n − 1 = 4',
    'probes 16 → 5, 100 → 7, 10⁶ → 20',
    'T(8) = 17 … T(64) = 321',
    'precondition + invariant + variant',
  ])
  parts.push(dm303Arrow(242, 152, 273, 152, dm303c.orange, 2.4))
  parts.push(dm303Txt(258, 140, 'defines', 10, dm303c.orange, 'middle', '700'))
  parts.push(dm303Arrow(487, 152, 518, 152, dm303c.orange, 2.4))
  parts.push(dm303Txt(503, 140, 'certifies', 10, dm303c.orange, 'middle', '700'))
  // the book ahead
  parts.push(dm303RRect(30, 290, 700, 148, 10, dm303c.panel2, 0.75, dm303c.orange, 2.2))
  parts.push(dm303Txt(380, 314, 'THE BOOK AHEAD', 12.5, dm303c.orange, 'middle', '700'))
  parts.push(dm303Txt(214, 338, 'CHAPTER 4 — Advanced Counting, at depth:', 10.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(214, 358, 'the 2ⁿ and n! rungs of 2.3\u2019s tractability wall,', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(214, 378, 'pinned there as growth, owned here as counts —', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(214, 398, 'subsets, permutations, and their censuses', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(214, 420, '— the counting theorems this book owes the wall', 10, dm303c.ink, 'middle'))
  parts.push(dm303Line(430, 330, 430, 424, dm303c.faint, 1.6))
  parts.push(dm303Txt(575, 338, 'THE CS SHELF, by book:', 10.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(575, 358, 'Algorithms — the master theorem;', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(575, 378, 'Data Structures — the implementations;', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(575, 398, 'Theory of Computation — the classes;', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(575, 418, 'Mathematical Logic — the halting problem', 10, dm303c.ink, 'middle'))
  return dm303Svg(760, 456, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the probe count verified by halving: the      */
/* n = 16 survivor chain 16 → 8 → 4 → 2 → 1 → 0, five probes, the     */
/* rung check ⌊log₂ 16⌋ + 1 = 5                                        */
/* ------------------------------------------------------------------ */
const dm303S1 = (): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'S1 — THE PROBE COUNT VERIFIED BY HALVING: n = 16 IN 5 PROBES', 12.5, dm303c.ink, 'middle', '700'))
  const chain = [16, 8, 4, 2, 1, 0]
  chain.forEach((v, i) => {
    const x = 66 + i * 112
    const empty = v === 0
    parts.push(dm303RRect(x, 64, 84, 40, 9, empty ? dm303c.panel2 : dm303c.panel, 1, empty ? dm303c.amber : dm303c.teal, 2.2))
    parts.push(dm303Txt(x + 42, 90, empty ? 'empty' : `${v}`, 13, empty ? dm303c.orange : dm303c.tealInk, 'middle', '700'))
    if (i < 5) {
      parts.push(dm303Arrow(x + 84, 84, x + 112, 84, dm303c.orange, 2.2))
      parts.push(dm303Halo(x + 98, 50, `probe ${i + 1}`, 9.5, dm303c.orange, 'middle', '700'))
      parts.push(dm303Txt(x + 98, 122, i === 4 ? 'the last seat tested — gone' : `${v} → at most ${v / 2}`, 9.5, dm303c.mid, 'middle'))
    }
  })
  parts.push(dm303Txt(380, 160, 'the variant ledger: the interval size high − low + 1 runs 16 → 8 → 4 → 2 → 1 → 0 — each surviving probe at least halves it', 10.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(380, 180, 'the rung check: 16 = 2⁴, so ⌊log₂ 16⌋ = 4 and the census reads 4 + 1 = 5 probes worst case — tight for both verdicts', 10.5, dm303c.tealInk, 'middle'))
  return dm303Svg(760, 200, 'The probe count verified by halving: the interval size chain sixteen, eight, four, two, one, empty, five orange probes, with the rung check four plus one equals five', 'One row of six rounded boxes holding sixteen, eight, four, two, one and an amber empty, joined left to right by five orange arrows each labelled probe one through probe five. Beneath each arrow the halving annotation such as sixteen to at most eight, with the last reading the last seat tested, gone. Footnotes: the variant ledger — the interval size high minus low plus one at least halves each probe — and the rung check, sixteen equals two to the fourth, so the census reads five probes worst case.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a call count computed: fact(5) and its five   */
/* nested calls, with the return values multiplying back up           */
/* ------------------------------------------------------------------ */
const dm303S2 = (): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'S2 — A CALL COUNT COMPUTED: fact(5) MAKES 5 NESTED CALLS', 12.5, dm303c.ink, 'middle', '700'))
  const frames = ['fact(5)', 'fact(4)', 'fact(3)', 'fact(2)', 'fact(1)', 'fact(0)']
  const rets = ['120', '24', '6', '2', '1', '1']
  frames.forEach((f, i) => {
    const x = 58 + i * 108
    const base = i === 5
    parts.push(dm303RRect(x, 60, 90, 40, 8, base ? dm303c.panel2 : dm303c.panel, 1, base ? dm303c.orange : dm303c.teal, 2))
    parts.push(dm303Txt(x + 45, 85, f, 12, base ? dm303c.orange : dm303c.tealInk, 'middle', '700'))
    parts.push(dm303Halo(x + 45, 126, rets[i], 12, dm303c.amber, 'middle', '700'))
    if (i < 5) {
      parts.push(dm303Arrow(x + 90, 80, x + 108, 80, dm303c.green, 2))
      parts.push(dm303Halo(x + 99, 48, `call ${i + 1}`, 9.5, dm303c.green, 'middle', '700'))
    }
  })
  parts.push(dm303Txt(380, 158, 'the calls beneath fact(5): fact(4), fact(3), fact(2), fact(1), fact(0) — FIVE nested calls; the law is n nested calls for n!', 10.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(380, 178, 'the returns multiply up: 1 → 1 → 2 → 6 → 24 → 120 — five multiplications on the way up, against the iterative loop\u2019s four', 10.5, dm303c.tealInk, 'middle'))
  return dm303Svg(760, 198, 'A call count computed: the chain fact of five down to fact of zero, five green call arrows, and the return values one hundred twenty, twenty-four, six, two, one, one beneath the frames', 'One row of six rounded frames from fact of five to fact of zero, the base frame orange, joined by five green arrows labelled call one through call five. Beneath each frame its return value in amber: one hundred twenty, twenty-four, six, two, one, one. Footnotes: five nested calls beneath the initial call, the law being n nested calls for n factorial; and the returns multiply up through one, one, two, six, twenty-four, one hundred twenty — five multiplications against the loop\u2019s four.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the closed form checked at n = 8: the merge   */
/* bill 4 + 6 + 7 = 17, verified by the recurrence and by             */
/* 8·log₂ 8 − 8 + 1 = 17                                              */
/* ------------------------------------------------------------------ */
const dm303S3 = (): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'S3 — THE CLOSED FORM CHECKED AT n = 8: T(8) = 17 BOTH WAYS', 12.5, dm303c.ink, 'middle', '700'))
  const rows: Array<{ label: string; cost: number; note: string }> = [
    { label: 'the bottom merges: 4 × (2 − 1) = 4', cost: 4, note: 'four merges of two singles, at most 1 comparison each' },
    { label: 'the middle merges: 2 × (4 − 1) = 6', cost: 6, note: 'two merges of sorted pairs, at most 3 each' },
    { label: 'the top merge: 1 × (8 − 1) = 7', cost: 7, note: 'one merge of the sorted halves, at most 7' },
  ]
  rows.forEach((r, i) => {
    const y = 42 + i * 58
    parts.push(dm303RRect(60, y, r.cost * 30, 38, 8, dm303c.panel, 1, dm303c.teal, 2))
    parts.push(dm303Txt(60 + r.cost * 30 + 14, y + 25, `${r.cost}`, 14, dm303c.tealInk, 'start', '700'))
    parts.push(dm303Txt(60, y + 50, r.label, 10.5, dm303c.ink, 'start', '700'))
    parts.push(dm303Txt(300, y + 50, r.note, 10, dm303c.tealInk, 'start'))
  })
  parts.push(dm303RRect(60, 222, 336, 40, 8, dm303c.panel2, 1, dm303c.amber, 2.2))
  parts.push(dm303Txt(228, 247, 'T(8) = 4 + 6 + 7 = 17', 14, dm303c.orange, 'middle', '700'))
  parts.push(dm303Txt(430, 236, 'check 1 — the recurrence:', 10.5, dm303c.ink, 'start', '700'))
  parts.push(dm303Txt(430, 254, 'T(8) = 2T(4) + 7 = 2 × 5 + 7 = 17 ✓', 10.5, dm303c.tealInk, 'start'))
  parts.push(dm303Txt(380, 288, 'check 2 — the closed form: 8·log₂ 8 − 8 + 1 = 24 − 8 + 1 = 17 ✓ — the law and the closed form agree at every power of two', 10.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(380, 308, 'the level law behind it: level j of the merge pays n − 2ʲ comparisons in total — 7, 6, 4 for j = 0, 1, 2 at n = 8, summing to n·log₂ n − n + 1', 10, dm303c.tealInk, 'middle'))
  return dm303Svg(760, 326, 'The closed form checked at eight: three teal bars of widths four, six and seven for the merge levels, total seventeen, with the recurrence check two times five plus seven and the closed form check twenty-four minus eight plus one', 'Three horizontal teal bars with widths proportional to four, six and seven, labelled the bottom merges four times one, the middle merges two times three, and the top merge one times seven, with per-level notes. An amber banner totals T of eight equals four plus six plus seven equals seventeen. Checks follow: the recurrence reading two times T of four plus seven equals seventeen, and the closed form reading eight times log base two of eight minus eight plus one equals seventeen. A footnote gives the level law: level j pays n minus two to the j comparisons, summing to n log n minus n plus one.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 3.3 — the chapter synthesis close        */
/* ------------------------------------------------------------------ */
export const lessonDm303: Lesson = {
  id: 'dm-recursive-algorithms-and-their-correctness',
  number: '3.3',
  title: 'Recursive Algorithms and Their Correctness',
  concepts: [
    'recursive algorithm',
    'correctness proof',
    'the invariant',
    'the variant (termination)',
    'divide and conquer',
    'program verification',
  ],
  objectives: [
    'Define the recursive algorithm — a function that calls itself on a strictly smaller input, anchored at a base case — and trace fact(5) down its 5 nested calls to the base 0! = 1 and back up the multiplications to 120.',
    'Price the stack honestly: set the iterative factorial\u2019s 4 multiplications for 5! = 120 — no stack, one accumulator — against the recursive machine\u2019s 5 nested calls, and read the call tree as the recursion\u2019s bookkeeping bill.',
    'Certify a recursive algorithm with the three-part pattern — precondition, invariant, variant — run all three on the factorial, and state the chapter thesis: a correctness proof is an induction proof wearing code.',
    'Prove the recursive linear search correct by induction on the register length — worst case 6 comparisons on [17, 23, 8, 41, 15, 29] — and the recursive maximum\u2019s n − 1 = 4 comparisons on [7, 12, 3, 19, 8].',
    'Prove binary search\u2019s interval invariant and its halving variant high − low + 1, closing 2.3\u2019s probe census — 16 → 5, 100 → 7, 1,000,000 → 20 — as a theorem with the sorted precondition stated.',
    'Run merge sort\u2019s comparison law T(n) = 2T(n/2) + (n−1) through T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321 to the closed form n·log₂ n − n + 1, and name partial against total correctness.',
  ],
  prerequisites: ['dm-recursive-definitions', 'dm-strong-induction-well-ordering-and-the-proof-census'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter closes with certificates               */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'A chapter that began with a definition ends with a certificate. Lesson 3.1, Recursive Definitions, built the objects — the factorial anchored at 0! = 1 and climbing to 5! = 120, the Fibonacci register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, the Towers of Hanoi paying 7 moves for 3 disks and 1023 = 2¹⁰ − 1 for 10, the set recursion generating the odds 1, 3, 5, 7, 9, 11 — and it kept the Collatz recursion with its honest note: no proof of termination is known. Lesson 3.2, Strong Induction, Well-Ordering and the Proof Census, built the certificates — weak induction, strong induction, and the minimal-counterexample descent, all anchored on well-ordering, the principle that every nonempty set of nonnegative integers has a least element. This lesson welds the two halves of the chapter together: the definitions become ALGORITHMS — code that calls itself — and the proof methods become CORRECTNESS CERTIFICATES, machines for showing that the code returns the right answer, and that it returns at all. The chapter\u2019s thesis, stated once here and then earned six ways before the page closes: a correctness proof is an induction proof wearing code.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine before a word of this prose existed. First, the recursive machine itself: the factorial compiled from its 3.1 definition, traced through its 5 nested calls down to the base and back up to 120, with the stack priced honestly against the iterative twin\u2019s 4 multiplications. Second, the three-part proof — precondition, invariant, variant — the pattern that certifies every machine in this lesson, run in full on the factorial. Third, the search family certified: the recursive linear search paying its worst 6 comparisons on chapter 2\u2019s register [17, 23, 8, 41, 15, 29], and the recursive binary search whose halving variant finally PROVES the probe census of 2.3 — 16 → 5, 100 → 7, 1,000,000 → 20 — closing that lesson\u2019s data as a theorem. Fourth, divide and conquer: merge sort, the pattern\u2019s canonical case, whose comparison law T(n) = 2T(n/2) + (n−1) climbs through T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321 to the closed form n·log₂ n − n + 1. Fifth, the discipline named: program verification, partial correctness against total correctness, and the halting question of 2.1 revisited — for these machines termination is a theorem, while the general halting problem stays undecidable, a door the Mathematical Logic book owns. Sixth, the chapter in one page: the synthesis census that reads 3.1\u2019s objects, 3.2\u2019s certificates and 3.3\u2019s machines off a single table, and the book\u2019s map re-issued.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE RECURSIVE MACHINE                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Recursive Machine' },
    {
      kind: 'para',
      text: 'Lesson 3.1 asked what a recursive DEFINITION is and answered with a two-clause contract: a base clause that fixes the anchor, and a recursive clause that builds every later member from earlier ones. A recursive ALGORITHM is the same contract compiled into a procedure — a function that calls itself on a strictly smaller input, with a base case that answers without calling. The five properties of an algorithm from lesson 2.1, Algorithms as Objects — input, output, definiteness, finiteness, effectiveness — still govern, and finiteness is the property recursion endangers most: a loop that never ends was 2.1\u2019s trap, and a recursion that never reaches its base is the same trap wearing a smarter coat. That is why this lesson certifies every machine it builds: definition alone says what the code MEANS, and only the proof census of 3.2 says what it DOES — for every input the precondition admits.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Recursive algorithm',
      text: 'A recursive algorithm is an algorithm whose body invokes itself on an argument strictly closer to a base case, together with at least one base case that returns without any self-invocation. Thus, every call either hits the base and answers at once, or reduces the input by the recursion\u2019s measure and hands a strictly smaller problem to the next call. The two clauses are exactly 3.1\u2019s contract — base plus recursive clause — compiled into code, and the strictly-smaller condition is what 3.2\u2019s well-ordering will convert into a termination proof: a measure that cannot fall forever.',
    },
    {
      kind: 'algorithm',
      title: 'The recursive factorial — the 3.1 definition compiled (precondition: n ≥ 0)',
      lines: [
        { code: 'GIVEN an integer n with n ≥ 0', note: 'the precondition is part of the contract — the machine is only promised nonnegative inputs' },
        { code: 'FUNCTION fact(n):' },
        { code: '    IF n = 0: RETURN 1                // the base case: 0! = 1, the 3.1 anchor' },
        { code: '    ELSE: RETURN n × fact(n − 1)      // the recursive clause: (k+1)! = (k+1)·k!' },
      ],
      note: 'Two clauses, one call. The base answers without calling; the clause hands fact a strictly smaller argument — n − 1 — so every descent from n ≥ 0 reaches 0.',
    },
    {
      kind: 'para',
      text: 'Run it on n = 5 and watch the shape of the work. fact(5) cannot answer yet: its answer is 5 × fact(4), and fact(4) has not run. So fact(5) suspends itself and calls fact(4); fact(4) suspends and calls fact(3); fact(3) calls fact(2); fact(2) calls fact(1); fact(1) calls fact(0) — and fact(0), the base, answers 1 at once, no call, no suspension. That descent is 5 nested calls — fact(4), fact(3), fact(2), fact(1), fact(0) — stacked beneath the initial call fact(5), and Figure F1 draws the whole tree. Then the returns walk back up the same tree, one multiplication per frame: fact(1) returns 1 × 1 = 1, fact(2) returns 2 × 1 = 2, fact(3) returns 3 × 2 = 6, fact(4) returns 4 × 6 = 24, and fact(5) finally returns 5 × 24 = 120. The register of intermediate answers reads 1 → 1 → 2 → 6 → 24 → 120: the recursion spends its whole budget on the way DOWN, and assembles the answer on the way UP.',
    },
    {
      kind: 'figure',
      caption: 'The call tree of the recursive factorial on n = 5: the descent makes 5 nested calls — fact(4), fact(3), fact(2), fact(1), fact(0) — down to the base 0! = 1, and the returns multiply back up through 1 → 1 → 2 → 6 → 24 → 120. Each frame on the left awaits one multiplication; the amber column on the right is the register of returns, one per frame, with the base answering at once. The call tree of a single-self-call recursion is a chain — one call per level; divide and conquer, in Figure F6, will branch it.',
      svg: dm303F1(
        'The call tree of the recursive factorial on five: five nested calls descend to the base case zero factorial equals one, and the returns multiply back up to one hundred twenty',
        'A vertical chain of six rounded frames, teal with amber base, from fact of five at the top down to fact of zero at the bottom, joined by green arrows labelled call one through call five. Left of each frame is its pending clause such as awaits five times fact of four; right of each frame in amber is its return such as returns five times twenty-four equals one hundred twenty, with the base frame returning one at once. Side rails mark the descent on the left and the return on the right, and footnotes state that the base anchors everything, that the returns assemble the answer on the way out, and that the stack cost is the five suspended frames.',
      ),
    },
    {
      kind: 'para',
      text: 'Now build the same 120 with a machine that never calls itself. An accumulator and a counter are all the iterative factorial needs: hold the running product in one register, walk a counter from 2 to n, multiply once per pass. It is the accumulator of 2.1 in its natural habitat — the same machine that summed 1 + 2 + ⋯ + 100 in 99 additions — and its trace on 5! is fully visible in four lines of arithmetic: 1 × 2 = 2, then 2 × 3 = 6, then 6 × 4 = 24, then 24 × 5 = 120. The engine\u2019s pin, worth reciting cold: the iterative factorial builds 5! = 120 in 4 multiplications — no stack. The count is exact, not estimated: the counter takes the values 2, 3, 4, 5, and each pass buys exactly one multiplication, so n! costs n − 1 of them.',
    },
    {
      kind: 'algorithm',
      title: 'The iterative factorial — an accumulator and a counter (no stack)',
      lines: [
        { code: 'GIVEN an integer n with n ≥ 0' },
        { code: 'SET result ← 1' },
        { code: 'FOR k = 2 TO n:' },
        { code: '    SET result ← result × k      // one multiplication per pass' },
        { code: 'RETURN result' },
      ],
      note: 'The loop runs n − 1 passes for n ≥ 2 — 4 multiplications at n = 5 — and the machine\u2019s entire memory is one accumulator and one counter. Nothing is ever suspended.',
    },
    {
      kind: 'para',
      text: 'Set the two machines side by side and price the difference honestly, because recursion\u2019s cost is invisible until you ask where the intermediate work LIVES. While fact(0) computes its 1, five frames — fact(5), fact(4), fact(3), fact(2), fact(1) — sit suspended, each holding its own value of n and its place in the multiplication line; the run-time stack is precisely that shelf of suspended frames, and Figure F2 draws it against the iterative machine\u2019s flat memory. The pin, priced: the recursive factorial makes 5 nested calls for the same 120 — the stack cost. The recursion also multiplies five times on the way up — once per returning frame — where the loop multiplies four times, because the frame fact(1) must still compute 1 × fact(0) = 1 × 1, a multiplication the loop skips by starting its accumulator at 1 and counting from k = 2. Both machines are Θ(n) on the census of 2.3: the class is unchanged, and what changes is the constant and the kind of bookkeeping. The loop pays in a counter; the recursion pays in frames — and the frames are exactly the suspended promises "multiply by me once the answer below arrives."',
    },
    {
      kind: 'figure',
      caption: 'The stack price, drawn: the iterative factorial\u2019s four passes — 1 × 2 = 2, × 3 = 6, × 4 = 24, × 5 = 120 — against the recursive machine\u2019s five suspended frames fact(5) down to fact(1), each awaiting one multiplication, with the base frame fact(0) answering 1 at once and the pops multiplying back up 1 → 1 → 2 → 6 → 24 → 120. The pin reads: 4 multiplications and no stack, or 5 nested calls and the five-frame stack — the same 120, the same Θ(n) class, different bookkeeping.',
      svg: dm303F2(
        'The stack price: the iterative factorial computes one hundred twenty in four multiplications with no stack, while the recursive factorial suspends five frames on the run-time stack for the same answer',
        'Two panels. The left, emerald, is the iterative twin: result set to one, then four passes labelled result times two equals two, times three equals six, times four equals twenty-four, times five equals one hundred twenty — one accumulator, one counter, nothing suspended, total four multiplications and zero frames. The right, orange, is the recursive machine: a stack of five white frames, fact of one through fact of five, each awaiting one multiplication, with the amber base frame fact of zero returning one at once above them; a push arrow climbs the stack and the pops multiply back up through one, one, two, six, twenty-four, one hundred twenty. Footnotes restate the pin — four multiplications with no stack against five nested calls — and that both machines are Θ(n), the census unchanged.',
      ),
    },
    {
      kind: 'para',
      text: 'The factorial is the chapter\u2019s opening example, not its whole story, because the two-clause contract compiles far more than arithmetic. The same shape — test the head, recurse on the rest — runs the entire scan family that lesson 2.1 built loop by loop: the search, the maximum, and, in this lesson\u2019s fourth section, the sorter. Here is the recursive maximum, the machine 2.1 traced as the running scan 7 → 12 → 12 → 19 → 19, now written as a function that calls itself on a register one seat shorter:',
    },
    {
      kind: 'algorithm',
      title: 'The recursive maximum — head against the maximum of the rest',
      lines: [
        { code: 'GIVEN a nonempty register a₁, a₂, …, aₙ' },
        { code: 'FUNCTION maxReg(a₁, …, aₙ):' },
        { code: '    IF n = 1: RETURN a₁                     // the base: one item is its own maximum' },
        { code: '    SET m ← maxReg(a₂, …, aₙ)               // the recursive rest — n − 1 seats' },
        { code: '    IF a₁ ≥ m: RETURN a₁                    // one comparison per frame' },
        { code: '    ELSE: RETURN m' },
      ],
      note: 'The measure is the register length: each call drops the head and recurses on n − 1 seats, so every descent from n ≥ 1 reaches the singleton base — the variant that section two will name.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the recursive maximum on [7, 12, 3, 19, 8]',
      steps: [
        'Run the descent: maxReg([7, 12, 3, 19, 8]) needs maxReg([12, 3, 19, 8]), which needs maxReg([3, 19, 8]), which needs maxReg([19, 8]), which needs maxReg([8]) — the singleton base returns 8 at once. Four nested calls beneath the initial one, one seat dropped per call.',
        'Climb the returns: maxReg([19, 8]) compares 19 ≥ 8 and returns 19; maxReg([3, 19, 8]) compares 3 ≥ 19 and returns 19; maxReg([12, 3, 19, 8]) compares 12 ≥ 19 and returns 19; maxReg([7, 12, 3, 19, 8]) compares 7 ≥ 19 and returns 19.',
        'Count the work: one comparison per returning frame, four frames returning — n − 1 = 4 comparisons, exactly the bill 2.1\u2019s iterative scan paid when it traced 7 → 12 → 12 → 19 → 19 on the same register.',
        'Conclude: the answer is 19, the worst case is n − 1 comparisons whatever the register\u2019s order, and the class is Θ(n) — the recursion changes the SHAPE of the bookkeeping (frames instead of seats), never the census.',
      ],
      answer: '19 — found in n − 1 = 4 comparisons: the recursive maximum pays the same linear bill as 2.1\u2019s scan, one comparison per returning frame instead of one per seat.',
    },
    /* -------------------------------------------------------------- */
    /* 2. CORRECTNESS: THE THREE-PART PROOF                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Correctness: The Three-Part Proof' },
    {
      kind: 'para',
      text: 'Section one built machines; this section builds the certificates that make them trustworthy, and the pattern is small enough to carry in one breath: PRECONDITION, INVARIANT, VARIANT. The precondition is the promise — what must hold before the machine is allowed to start. The invariant is the property that survives — what holds at every frame of the descent, granted that it held for the frame below. The variant is the falling measure — a quantity that strictly decreases with every call and cannot decrease forever, which is what converts "the recursion seems to close in on its base" into "the recursion terminates." Three clauses, three duties: the gate keeps illegitimate inputs out, the carried property delivers the right answer, and the arrival guarantee delivers an answer at all. The CS shelf owns the formal discipline — its Mathematical Logic and Theory of Computation books industrialize it — but the mathematics of every certificate in this lesson is entirely this chapter\u2019s.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The three-part correctness pattern',
      text: 'To certify a recursive algorithm, prove three clauses. (1) The PRECONDITION: state precisely what the caller must guarantee — the machine is certified only on those inputs. (2) The INVARIANT: prove that if every recursive call on the smaller input returns its correct answer, then the current call returns its correct answer — the inductive clause of the definition, restated as a fact about code. (3) The VARIANT: exhibit a measure taking values in the nonnegative integers that strictly falls at each recursive call — 3.2\u2019s well-ordering then forbids the endless fall, and the recursion terminates. Thus precondition + invariant + variant is total correctness: on every admitted input, the machine halts and returns the right answer.',
    },
    {
      kind: 'para',
      text: 'Run the pattern on the factorial, station by station. The PRECONDITION is n ≥ 0: the factorial of 3.1 is defined on exactly the nonnegative integers, and the machine inherits the domain. The gate is load-bearing, not decoration — call fact(−1) and the machine dutifully computes −1 × fact(−2), which calls fact(−3), which calls fact(−4, −5, −6, …): the argument falls forever away from the base 0, and finiteness — 2.1\u2019s fourth property — fails. Nothing about the code "looks wrong"; the certificate is simply silent about inputs the precondition excludes. The INVARIANT is the inductive clause wearing code: if the recursive call fact(k) returns k!, then the caller returns (k+1)·k! = (k+1)!, which is exactly what the recursive clause of 3.1 says the next factorial is. The VARIANT is n itself: each call receives exactly one less — 5 → 4 → 3 → 2 → 1 → 0 — and a measure that falls by 1 through the nonnegative integers must hit 0, where the base answers 1 without calling. Figure F3 draws the three stations and the certificate they compose.',
    },
    {
      kind: 'figure',
      caption: 'The three-part proof picture: the precondition gate (n ≥ 0 — the promise the caller must keep, with fact(−1) falling forever below the base), the invariant carried at every frame (if the call returns k!, the caller returns (k+1)·k! = (k+1)! — the inductive clause of 3.1 wearing code), and the variant measure falling (n drops 5 → 4 → 3 → 2 → 1 → 0, and well-ordering forbids the endless fall). All three together compose the correctness certificate: total correctness — the right answer, and the answer arrives.',
      svg: dm303F3(
        'The three-part proof picture: a precondition gate, the invariant carried at every frame, and the variant measure falling to the base, together composing the correctness certificate',
        'Three stations left to right. Station one is a gate of two green posts and a crossbar labelled n greater than or equal to zero, the promise the caller must keep, with a note that fact of minus one would fall forever since no base lies below zero. Station two is an amber panel: the invariant — if the call returns k factorial, the caller returns k plus one times k factorial, the inductive clause of lesson 3.1 wearing code, true at every frame. Station three shows teal bars of heights five, four, three, two, one and zero: the variant, n falling by one each call to the base, with well-ordering forbidding the endless fall. A banner beneath gathers all three into the correctness certificate: precondition plus invariant plus variant equals total correctness.',
      ),
    },
    {
      kind: 'equation',
      latex: 'R(0): \\; \\text{fact}(0) = 1; \\qquad \\forall k \\ge 0: \\; R(k) \\Rightarrow R(k{+}1) \\quad \\Longrightarrow \\quad \\forall n \\ge 0: \\; R(n) \\tag{3.9}',
      note: 'The factorial\u2019s certificate as a schema, with R(k) reading "on input k, fact returns k!": the base R(0) is the anchor, and the implication is the invariant — the inductive clause of 3.1, word for word. This is 3.2\u2019s weak induction schema with a program in the predicate: the correctness proof IS an induction proof wearing code.',
    },
    {
      kind: 'para',
      text: 'Read that display slowly, because it is the chapter\u2019s thesis in one line. The statement proved is not about numbers; it is about a MACHINE — "on input n, fact returns n!" — and yet the proof structure is 3.2\u2019s induction verbatim. The dictionary runs item by item: the base case R(0) is the anchor of 3.1; the inductive step is the invariant carried frame by frame up the call chain; the variant is the falling measure that 3.2\u2019s well-ordering converts into a termination guarantee; and the universal conclusion "for every n ≥ 0" is exactly what a correctness proof must deliver — not "it worked on the inputs I tried" but every admitted input, at once, by one schema. 3.1 defined recursive objects, 3.2 industrialized the proof methods, and 3.3\u2019s discovery is that the same engine certifies programs: an induction proof, wearing code, is a correctness proof.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Partial and total correctness, named now and owned in section five',
      text: 'The invariant and the variant pay different halves of the certificate, and the distinction has names. PARTIAL CORRECTNESS is the invariant\u2019s half: IF the machine halts, its answer is right — nothing is claimed about arrival. TOTAL CORRECTNESS adds the variant\u2019s half: the machine DOES halt, so partial correctness becomes an unconditional guarantee. The difference is not academic — the Collatz recursion of 2.1 and 3.1 is plausibly partially correct for the question "does the path reach 1?" on every tested input, but after a century no one owns a variant for it, so no one owns total correctness, and the halting question stays open. Every machine in this lesson carries a proved variant, which is precisely what separates our factorial, searches, maximum and merge sort from the Collatz recursion\u2019s honest blank.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the certificate for the recursive maximum',
      steps: [
        'Recall the machine of Illustration 1: maxReg drops the head, recurses on the n − 1 seats of the rest, then compares the head against the recursive answer.',
        'Name the precondition: the register is NONEMPTY — maxReg on an empty register has no answer to give, and the singleton base n = 1 is where the descent anchors.',
        'Run the invariant: if the recursive call maxReg(a₂, …, aₙ) returns m, the maximum of the rest, then the frame returns a₁ if a₁ ≥ m and m otherwise — which is the maximum of the whole register by the very definition of maximum. One frame, one clause, proved.',
        'Run the variant: the register length falls from n to n − 1 at every call and cannot fall below 1 without hitting the base — well-ordering again, arrival guaranteed.',
        'Conclude: precondition (nonempty) + invariant (the head test decides the maximum) + variant (length falls) — the recursive maximum is totally correct, and it costs n − 1 = 4 comparisons on [7, 12, 3, 19, 8], the bill Illustration 1 counted.',
      ],
      answer: 'Total correctness of maxReg: on every nonempty register it halts and returns the maximum, in n − 1 comparisons — the three-part certificate, run in full on the second machine of the lesson.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE SEARCH FAMILY, CERTIFIED                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Search Family, Certified' },
    {
      kind: 'para',
      text: 'Chapter 2\u2019s register returns for its certificate. Lesson 2.1 walked the linear search down [17, 23, 8, 41, 15, 29] and found 41 in four comparisons, one seat at a time; here is the same machine with the loop compiled into a self-call — test the head, then search the rest:',
    },
    {
      kind: 'algorithm',
      title: 'The recursive linear search — the head test, the recursive rest',
      lines: [
        { code: 'GIVEN a register a₁, a₂, …, aₙ (any order) and a target t' },
        { code: 'FUNCTION search(a₁, …, aₙ, t):' },
        { code: '    IF n = 0: RETURN not-found               // the base: nothing left to test' },
        { code: '    IF a₁ = t: RETURN found — the head       // one comparison per call' },
        { code: '    ELSE: RETURN search(a₂, …, aₙ, t)        // the recursive rest — one seat shorter' },
      ],
      note: 'To report the seat number, carry an offset down the recursion (or count the heads consumed); the verdicts — found or not-found — are what the correctness proof needs, and they need no offset at all.',
    },
    {
      kind: 'para',
      text: 'Trace the worst case, the hunt for 29 — the last of six seats. Call 1 tests the head 17 (no) and recurses on [23, 8, 41, 15, 29]; call 2 tests 23 (no); call 3 tests 8 (no); call 4 tests 41 (no); call 5 tests 15 (no); call 6 receives the one-seat register [29], tests the head 29 — yes — and returns found. The engine\u2019s pin reads: the recursive search on ch.2\u2019s register [17, 23, 8, 41, 15, 29] costs, worst case, 6 comparisons — the target last or absent, every head tested. Figure F4 draws the descent, one seat shorter per call, and the pattern is the factorial\u2019s shape exactly: the register plays the role of n, one head test per frame where the factorial paid one multiplication.',
    },
    {
      kind: 'figure',
      caption: 'The recursive search traced on chapter 2\u2019s register [17, 23, 8, 41, 15, 29], hunting 29 — the worst path. Each call tests the head (amber cell), fails, and recurses on a register one seat shorter; the sixth call\u2019s head test succeeds: found at seat 6, after all n = 6 comparisons. Hunting 41 instead would stop at the 4th head test — lesson 2.1\u2019s witness — because the recursion pays the linear scan\u2019s bill exactly: one head test per call, Θ(n), the census of 2.3 unchanged.',
      svg: dm303F4(
        'The recursive linear search traced on the register seventeen, twenty-three, eight, forty-one, fifteen, twenty-nine, hunting twenty-nine: six calls, each testing the head and recursing on the rest, the worst case of six comparisons',
        'Six rows of shrinking register boxes. Each row is labelled call one through call six at the left; the head seat is tinted amber, the remaining seats white with teal borders. At the right of each row the head test is written — seventeen equals twenty-nine, no, recurse on the rest — and so on down to the final row where the single seat twenty-nine tests yes and returns found at seat six. A green arrow between rows marks the recursive rest, one seat shorter. Footnotes: the worst case tests every head, all six comparisons, theta of n unchanged; hunting forty-one would stop at the fourth test.',
      ),
    },
    {
      kind: 'para',
      text: 'The certificate runs by induction on the register length, and the schema is 3.9\u2019s with a search in the predicate. Let P(n) read: "on every register of n seats, search returns found if t occupies some seat, and not-found if t occupies none." The base P(0) is the empty register: nothing can occupy it, and the machine returns not-found at once — correct, and it is the only correct verdict. The step: on n seats, the machine tests the head. If the head is t, it returns found — correct. If the head is not t, then t, if present at all, occupies one of the n − 1 seats of the rest — the discarded head was TESTED and failed, which is the whole content of the invariant "t is not among the discarded heads" — so the recursive call answers correctly by P(n − 1), and the frame passes that verdict up unchanged. The variant is the register length, falling by exactly 1 per call, so the descent reaches the empty register in at most n calls. Precondition — any order at all, unlike the binary machine below — invariant, variant: total correctness, and the worst case is n comparisons because a last-seat or absent target survives every discard.',
    },
    {
      kind: 'para',
      text: 'Now the family\u2019s second branch, the one that made lesson 2.3\u2019s headline: binary search, the halving machine. Its recursive costume carries the live interval [low, high] in place of the shrinking register — the recursion\u2019s measure is not "drop the head" but "keep the half where t must live," and that change of measure is what moves the census from Θ(n) to Θ(log n). The precondition is chapter-old and strict: the register is SORTED. 2.3\u2019s warning stands verbatim — on an unsorted register this machine is not slow, it is WRONG, because every discard below is certified by order, not by testing.',
    },
    {
      kind: 'algorithm',
      title: 'The recursive binary search — the probe, the half where t must live (precondition: SORTED)',
      lines: [
        { code: 'GIVEN a sorted register a₁ ≤ a₂ ≤ ⋯ ≤ aₙ and a target t' },
        { code: 'FUNCTION bsearch(t, low, high):      // initial call: bsearch(t, 1, n)' },
        { code: '    IF low > high: RETURN not-found            // the base: the interval is empty' },
        { code: '    SET mid ← ⌊(low + high)/2⌋                // the probe: test a[mid]' },
        { code: '    IF a[mid] = t: RETURN found at mid' },
        { code: '    ELSE IF a[mid] < t: RETURN bsearch(t, mid + 1, high)   // t, if present, lives right' },
        { code: '    ELSE: RETURN bsearch(t, low, mid − 1)                   // t, if present, lives left' },
      ],
      note: 'The interval [low, high] is the live register — the seats t could still occupy. Each probe either finds t, or halves the interval by an ORDER argument: if a[mid] < t then so is everything at or left of mid, and those seats are discarded untested.',
    },
    {
      kind: 'para',
      text: 'State the two clauses that certify it. The INTERVAL INVARIANT: if t is present in the register at all, then t lives in a[low..high]. It holds at the initial call — the interval is the whole register — and it survives every probe by the sortedness precondition: if a[mid] < t, then every seat from low through mid holds a value less than t, so a present t must live in [mid+1, high]; if a[mid] > t, symmetrically, a present t lives in [low, mid−1]; and if the interval ever empties — low passing high — the invariant certifies absence itself: t lives in an empty set of seats, so t is not in the register, and not-found is correct. The HALVING VARIANT: the measure m = high − low + 1, the interval\u2019s size, at least halves at every probe — with mid = ⌊(low + high)/2⌋, both successor intervals have size at most ⌊m/2⌋ — so the measure runs 16 → 8 → 4 → 2 → 1 on a sixteen-seat register and reaches the empty interval after at most ⌊log₂ n⌋ + 1 probes. Figure F5 draws both: the shrinking live intervals above, the falling measure beside them.',
    },
    {
      kind: 'figure',
      caption: 'Binary search\u2019s two clauses drawn on n = 16, the worst path hunting 16. Each row is the register with its live interval [low, high] tinted and the probe seat mid in orange: the intervals shrink [1,16] → [9,16] → [13,16] → [15,16] → [16,16] as probes 1 through 5 test seats 8, 12, 14, 15 and 16. The invariant — t, if present, lives in [low, high] — survives every discard because sortedness certifies it; the variant — high − low + 1 — at least halves each probe, 16 → 8 → 4 → 2 → 1, which is why ⌊log₂ 16⌋ + 1 = 5 probes finish the worst case.',
      svg: dm303F5(
        'Binary search on sixteen sorted seats, worst path: five rows of sixteen cells with the live interval tinted teal, the probe seat orange, shrinking from one through sixteen to sixteen through sixteen, the variant measure halving from sixteen to one',
        'Five rows of sixteen numbered cells. In each row the cells outside the live interval are white with faint borders, the live interval is tinted, and the probed middle seat is orange: intervals one through sixteen, nine through sixteen, thirteen through sixteen, fifteen through sixteen, and sixteen through sixteen, with probes at seats eight, twelve, fourteen, fifteen and sixteen. Left of each row are the live bounds and the measure m equals sixteen, eight, four, two, one in amber; below each row the probe verdict, such as probe one tests seat eight, under sixteen, so t lives right. Footnotes state the invariant — t, if present, lives in low through high, with sortedness certifying every discard — and the variant — high minus low plus one at least halves each probe, so at most five probes, the census of lesson 2.3 now proved.',
      ),
    },
    {
      kind: 'equation',
      latex: 'm = \\text{high} - \\text{low} + 1 \\;\\; \\xrightarrow{\\;\\text{one probe}\\;} \\;\\; m\u2019 \u003c m, \\;\\; m\u2019 \\le \\lfloor m/2 \\rfloor \\quad \\Longrightarrow \\quad \\text{probes} \\le \\lfloor \\log_2 n \\rfloor + 1 \\tag{3.10}',
      note: 'The halving variant as arithmetic: every surviving probe at least halves the interval\u2019s size — the successor intervals [low, mid−1] and [mid+1, high] both carry at most ⌊m/2⌋ seats — so after k probes at most n/2ᵏ seats remain, and the interval is empty once 2ᵏ exceeds n. The least k with 2ᵏ greater than n is exactly ⌊log₂ n⌋ + 1: the census, derived rather than observed.',
    },
    {
      kind: 'para',
      text: 'And with (3.10) the chapter closes a debt it has carried since chapter 2. Lesson 2.3, The Complexity Census, pinned the probe census as DATA — the four engine-computed witnesses 16 → 5, 100 → 7, 1000 → 10 and 1,000,000 → 20 — and called the count ⌊log₂ n⌋ + 1 without yet owning the machinery to prove it. The machinery is now in hand, and the census is a theorem: sufficiency is the halving variant itself, run above; the pinned witnesses check seat by seat — 16 = 2⁴ gives ⌊log₂ 16⌋ + 1 = 5; 64 ≤ 100 < 128 gives ⌊log₂ 100⌋ + 1 = 7; and 2¹⁹ = 524,288 ≤ 1,000,000 < 1,048,576 = 2²⁰ gives ⌊log₂ 1,000,000⌋ + 1 = 20. The probe census from 2.3 is now PROVED: 16 → 5, 100 → 7, 1,000,000 → 20. (That the count cannot be beaten by ANY comparison-based search is the level-six exercise\u2019s pigeonhole — the other half of the theorem, and 2.3\u2019s halving pigeonhole in its final home.)',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the worst path on sixteen seats, both verdicts',
      steps: [
        'Run the hunt for 16 on the sorted register [1, 2, …, 16]: probe 1 tests a[8] = 8, and 8 < 16 sends the search right to [9, 16]; probe 2 tests a[12] = 12, under again, keep [13, 16]; probe 3 tests a[14] = 14, keep [15, 16]; probe 4 tests a[15] = 15, keep [16, 16]; probe 5 tests a[16] = 16 — found, at the fifth probe, ⌊log₂ 16⌋ + 1.',
        'Run the hunt for 17, an absent target, on the same register: the identical path — 8, 12, 14, 15, 16 — because every probe reads "under t," and after probe 5 the interval would be [17, 16], which is empty; the machine returns not-found, also at the fifth probe.',
        'Check the variant ledger: the measure runs 16 → 8 → 4 → 2 → 1 over the five probes — at least halving every time — and the empty interval after the fifth probe is the variant\u2019s arrival.',
        'Conclude: found and not-found share the same worst path on a power of two, both cost 5 probes, and the census ⌊log₂ n⌋ + 1 is tight at n = 16 — the smallest register where the +1 earns its keep in both directions.',
      ],
      answer: '5 probes either way: hunting 16 finds it at seat 16 on the fifth probe; hunting 17 empties the interval on the fifth probe and correctly reports not-found — the worst path costs exactly ⌊log₂ 16⌋ + 1 = 5.',
    },
    /* -------------------------------------------------------------- */
    /* 4. DIVIDE AND CONQUER                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Divide and Conquer' },
    {
      kind: 'para',
      text: 'Every machine so far recursed on ONE instance: fact calls itself once per level, the search drops one head per level, the maximum keeps one rest — and Figure F1\u2019s call tree is accordingly a chain, one frame wide. Divide and conquer generalizes the shape: SPLIT the input into several strictly smaller subproblems, SOLVE each by the same machine, COMBINE the answers. The call tree branches — two children per frame for the machines below — and with the branching comes a change of proof costume: a chain recursion is certified one frame at a time, while a branching recursion naturally reaches down several levels at once, which is exactly the reach that 3.2 said demands the strong hypothesis. The three-part pattern survives the change intact: the precondition, the invariant and the variant each reappear, with the variant now reading "every recursive call handles a strictly smaller problem" and the combine step carrying its own piece of the invariant.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Divide and conquer',
      text: 'A divide-and-conquer algorithm solves a problem of size n in three moves: (1) SPLIT — divide the input into subproblems of sizes n₁, n₂, …, n_k, each strictly smaller than n (usually equal or near-equal halves); (2) SOLVE — solve each subproblem by the same algorithm, with a base case that answers at once; (3) COMBINE — merge the sub-answers into the answer for n. Thus the factorial and the searches are the degenerate k = 1 case, their call trees chains; merge sort splits k = 2 and its call tree is a full binary tree. The cost law has the same shape as the recursion: T(n) = T(n₁) + ⋯ + T(n_k) + (the combine bill), and the pattern earns its keep precisely when the combine bill is small.',
    },
    {
      kind: 'para',
      text: 'Merge sort is the canonical case, and this chapter\u2019s last machine. A register is sorted by three moves: split it into a left half and a right half; sort each half by merge sort itself; merge the two sorted halves into one sorted register. The base answers at once — a register of one item is already sorted, and the base pays nothing: T(1) = 0. The split is pure arithmetic — counting out the first half of the seats — and costs no comparisons. Every comparison in the entire computation is paid inside the merge, the combine step:',
    },
    {
      kind: 'algorithm',
      title: 'Merge sort — split, solve, combine (T(1) = 0; the merge is the only bill)',
      lines: [
        { code: 'GIVEN a register a₁, a₂, …, aₙ' },
        { code: 'FUNCTION mergeSort(a₁, …, aₙ):' },
        { code: '    IF n ≤ 1: RETURN the register            // the base: one item is sorted, T(1) = 0' },
        { code: '    SPLIT into left = a₁, …, a⌈n/2⌉ and right = the rest    // no comparisons' },
        { code: '    SET L ← mergeSort(left)                // the first recursive solve' },
        { code: '    SET R ← mergeSort(right)               // the second recursive solve' },
        { code: '    RETURN merge(L, R)                     // the combine: at most n − 1 comparisons' },
      ],
      note: 'The variant: every recursive call handles a register of at most ⌈n/2⌉ seats — strictly smaller than n — so the descent reaches the singles and terminates. The invariant: if both recursive calls return sorted runs, the merge returns a sorted register containing every item exactly once.',
    },
    {
      kind: 'para',
      text: 'The merge deserves its own sentence of code-free analysis, because it carries the whole cost. Two sorted runs, L and R, merge into one sorted register: compare the fronts of the two runs, output the smaller, advance that run, repeat until one run is exhausted; the remainder of the other run walks free. Each comparison outputs at least one item, and the final item of all never needs one — so merging two runs that total m items costs at most m − 1 comparisons. The MERGE INVARIANT runs alongside: at every moment the output so far is sorted, and the output is a rearrangement — a permutation, in the functions language of lesson 1.3, Sets, Functions and Sequences at Work — of exactly the items that entered: nothing lost, nothing duplicated. Figure F6 draws the machine: the split cascade down to singles, the merge climb back up, and the per-level bill at n = 8.',
    },
    {
      kind: 'figure',
      caption: 'The divide-and-conquer machine at n = 8: the register splits into two runs of 4, then four of 2, then eight singles (T(1) = 0 — a single item is sorted, the base paying nothing); the split edges pay no comparisons. The return climb is where every comparison lives — the merge bill reads 4 merges of 2 at ≤ 1 each, 2 merges of 4 at ≤ 3 each, and 1 merge of 8 at ≤ 7, totalling T(8) = 4 + 6 + 7 = 17. The pattern box names the three moves — split, solve, combine — and the law: T(n) = 2T(n/2) + (n−1), the merge the only bill.',
      svg: dm303F6(
        'The divide-and-conquer machine at eight items: a split tree from one register of eight down to four of four, eight of two and eight singles, with the merge bill climbing back up',
        'Left, a binary tree of rounded boxes: one teal box labelled n equals eight at the top, two labelled n equals four below it, four labelled n equals two, and eight orange singles at the bottom, joined by faint split edges; side notes read split is free, T of one equals zero, and an orange arrow climbs the right of the tree labelled merge, the bill. Right, three panels: the pattern — one split, two solve, three combine, with the call tree branching; the comparison law, T of n equals two T of n over two plus n minus one, with T of one equal to zero; and the merge bill at n equals eight — four merges of two at most one each, two merges of four at most three each, one merge of eight at most seven, totalling T of eight equals four plus six plus seven equals seventeen.',
      ),
    },
    {
      kind: 'para',
      text: 'Now count, and the comparison law falls out of the structure. Sorting n items costs the two half-sorts plus the top merge\u2019s at most n − 1 comparisons — and the base pays nothing. That is the law the engine pinned, and it deserves to be recited in register form: T(n) = 2T(n/2) + (n−1), T(1) = 0, with T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129 and T(64) = 321. Run the recurrence by hand and watch the register grow: T(2) = 2T(1) + 1 = 1; T(4) = 2T(2) + 3 = 2·1 + 3 = 5; T(8) = 2T(4) + 7 = 2·5 + 7 = 17; T(16) = 2·17 + 15 = 49; T(32) = 2·49 + 31 = 129; T(64) = 2·129 + 63 = 321. And each station sits exactly on the closed form n·log₂ n − n + 1: at n = 2, 2·1 − 2 + 1 = 1; at n = 4, 4·2 − 4 + 1 = 5; at n = 8, 8·3 − 8 + 1 = 17; at n = 16, 16·4 − 16 + 1 = 49; at n = 32, 32·5 − 32 + 1 = 129; at n = 64, 64·6 − 64 + 1 = 321 — the closed form matches at every power of two, and proving that match by induction is the level-six exercise. Figure F7 plots the six stations against the curve, with bubble sort\u2019s quadratic bill drawn for scale.',
    },
    {
      kind: 'equation',
      latex: 'T(n) = 2\\,T(n/2) + (n - 1), \\quad T(1) = 0; \\qquad T(n) = n \\log_2 n - n + 1 \\text{ at every power of two} \\tag{3.11}',
      note: 'The merge-sort comparison law and its closed form at the powers of two. The level law behind the closed form: level j of the merge climb (from the singles upward) performs 2ʲ merges of size n/2ʱ, each at most n/2ʱ − 1 comparisons, for a level total of n − 2ʲ; summing j = 0 through log₂ n − 1 gives n·log₂ n − (n − 1) — the closed form. The six pinned witnesses: T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321.',
    },
    {
      kind: 'derivation',
      title: 'The closed form, derived from the level law',
      statement: 'Claim: the merge-sort comparison law T(n) = 2T(n/2) + (n − 1), T(1) = 0, solves to T(n) = n·log₂ n − n + 1 at every power of two — witnessed at n = 8 by 4 + 3 + 3 + 7 = 17 = 8·3 − 8 + 1.',
      steps: [
        {
          label: 'Count by levels, not by calls',
          formula: '\\text{level } j \\text{ performs } 2^{j} \\text{ merges of size } n/2^{j} \\text{, each at most } n/2^{j} - 1',
          explanation: 'Unpack the recursion geometrically: at n = 2ᵐ the merge climb has m + 1 levels — the singles at level 0, the pairs at level 1, up to the final merge of two halves at level m − 1. Level j runs 2ʲ merges, each merging two runs of size n/2ʲ⁺¹ into a run of size n/2ʲ, paying at most n/2ʲ − 1 comparisons.',
        },
        {
          label: 'Price each level',
          formula: '2^{j} \\cdot (n/2^{j} - 1) = n - 2^{j}',
          explanation: 'The level total: 2ʲ merges times at most n/2ʲ − 1 each — the n pays itself out evenly, the penalties pool. At n = 8 the three merge levels run j = 0, 1, 2 and pay 8 − 1 = 7, 8 − 2 = 6, 8 − 4 = 4 — exactly the 7 + 6 + 4 = 17 the eight-item register counted, the level census behind Illustration 4’s 4 + 3 + 3 + 7.',
        },
        {
          label: 'Sum the levels',
          formula: '\\sum_{j=0}^{m-1} (n - 2^{j}) = m\\,n - (2^{m} - 1) = n \\log_2 n - n + 1',
          explanation: 'The telescoping sum: m levels each paying n, against the geometric penalty sum 1 + 2 + 4 + ⋯ + 2ᵐ⁻¹ = 2ᵐ − 1 = n − 1 — the Gauss pairing again in powers of two. With m = log₂ n the law lands: T(n) = n·log₂ n − n + 1, checked at every pinned station — 1, 5, 17, 49, 129, 321.',
        },
      ],
      result: 'T(n) = n·log₂ n − n + 1 at every power of two — the level law n − 2ʲ summed over log₂ n levels, the geometric penalties collapsing to n − 1; hence merge sort is Θ(n log n), the rung 2.3 named now earned.',
    },
    {
      kind: 'figure',
      caption: 'The merge-sort law, charted: the six pinned stations n = 2, 4, 8, 16, 32, 64 carrying the comparison counts 1, 5, 17, 49, 129, 321 — every station sitting exactly on the closed form n·log₂ n − n + 1 — with bubble sort\u2019s census n(n−1)/2 drawn in red for scale. The two curves start level at n = 2, where both pay 1 comparison; by n = 64 merge sort pays 321 against bubble\u2019s 2,016, and the gap grows without bound: Θ(n log n) against Θ(n²), the linearithmic rung that 2.3 named for merge sort now earned by the law (3.11).',
      svg: dm303F7(
        'The merge-sort law charted: six pinned stations from n equals two to n equals sixty-four with comparison counts one, five, seventeen, forty-nine, one hundred twenty-nine and three hundred twenty-one on the closed form curve, bubble sort\u2019s quadratic curve climbing past two thousand',
        'A chart with the horizontal axis at n equals two, four, eight, sixteen, thirty-two and sixty-four, and the vertical axis worst-case comparisons gridded at zero, five hundred, one thousand, fifteen hundred and two thousand. A teal polyline rises gently through the six merge-sort stations, each labelled with its value — one, five, seventeen, forty-nine, one hundred twenty-nine, three hundred twenty-one — while a red bubble-sort polyline hugs it briefly then climbs steeply to two thousand sixteen at n equals sixty-four, with intermediate labels one hundred twenty and four hundred ninety-six. Footnotes list the closed form checked at every station and note that both curves start equal at n equals two before parting without bound.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — merge sort on [30, 17, 25, 8, 41, 12, 29, 5], counted',
      steps: [
        'Split to the singles: [30, 17, 25, 8, 41, 12, 29, 5] halves into [30, 17, 25, 8] and [41, 12, 29, 5], then into [30, 17], [25, 8], [41, 12], [29, 5], then into eight singles — the split pays no comparisons, and T(1) = 0 eight times over.',
        'Merge the pairs: [30, 17] → [17, 30] in 1 comparison; [25, 8] → [8, 25] in 1; [41, 12] → [12, 41] in 1; [29, 5] → [5, 29] in 1. Running total 4 — four merges of size 2 at ≤ 1 each, the level law\u2019s 8 − 4.',
        'Merge the fours: [17, 30] with [8, 25] compares 17 vs 8 (output 8), 17 vs 25 (17), 30 vs 25 (25), and 30 walks free → [8, 17, 25, 30], 3 comparisons; [12, 41] with [5, 29] compares 12 vs 5, 12 vs 29, 41 vs 29, 41 free → [5, 12, 29, 41], 3 more. Running total 4 + 3 + 3 = 10.',
        'Merge the eights: [8, 17, 25, 30] with [5, 12, 29, 41] compares 8 vs 5, 8 vs 12, 17 vs 12, 17 vs 29, 25 vs 29, 30 vs 29, 30 vs 41 — seven comparisons, 41 walks free — and returns [5, 8, 12, 17, 25, 29, 30, 41]. Total 4 + 3 + 3 + 7 = 17.',
        'Check against the law: T(8) = 17, and the closed form agrees — 8·log₂ 8 − 8 + 1 = 24 − 8 + 1 = 17. This register hits the worst case exactly: every merge ended with one item walking free, so every level paid its full n − 2ʲ bill.',
      ],
      answer: '[5, 8, 12, 17, 25, 29, 30, 41] in 4 + 3 + 3 + 7 = 17 comparisons — T(8) = 17 = 8·log₂ 8 − 8 + 1, the law and the closed form landing on the same count.',
    },
    {
      kind: 'para',
      text: 'Two doors open from the law, and the chapter walks through both honestly. The first is the census door: 2.3 named the n log n rung "for merge sort" while leaving the code to the CS shelf, and this lesson has now earned the name — the law (3.11) puts merge sort on the linearithmic rung Θ(n log n), against bubble sort\u2019s Θ(n²) census n(n−1)/2. The comparison is brutal at scale: at n = 64 merge sort pays 321 comparisons against bubble\u2019s 2,016, a factor of about 6.3; at n = 1024, merge sort pays 1024·10 − 1024 + 1 = 9,217 against bubble\u2019s 1024·1023/2 = 523,776 — a factor of about 56.8, and widening with every doubling: the linearithmic response to doubling is ×2 and a little, the quadratic\u2019s is ×4. The second is the machinery door: the law T(n) = 2T(n/2) + (n−1) is one instance of a whole family of recurrences T(n) = aT(n/b) + f(n), priced in general by the master theorem — a result this book deliberately does not prove, because the Algorithms book on the CS shelf owns it, just as the Data Structures book owns the implementations of every machine in this lesson. The discrete-mathematics register — the GATE syllabus included — expects exactly what this chapter built: the recursion, the three-part certificate, and the count at small n.',
    },
    /* -------------------------------------------------------------- */
    /* 5. PROGRAM VERIFICATION, NAMED                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Program Verification, Named' },
    {
      kind: 'para',
      text: 'What this chapter has been doing for five sections has a name, and the name opens a shelf. PROGRAM VERIFICATION is the discipline of proving — by mathematical argument, not by testing — that a program meets its specification on every input it admits. The contrast with testing is the universal quantifier: a test run witnesses success on the inputs tried, the way 2.1\u2019s accumulator summed one register correctly; a proof covers the entire domain at once, the way (3.9) covers every n ≥ 0 in one schema. The formal theory — logics of programs, assertion languages, the machinery of Hoare-style reasoning — belongs to the CS shelf, and this book bows to it by name: the Algorithms book carries the analysis of algorithms, the Theory of Computation book carries what can be computed at all, and the Mathematical Logic book carries the proofs-about-proofs. What this chapter owns, completely, is the pattern at the core: a specification\u2019s demand stated as a precondition, the demanded behavior carried by an invariant, and the arrival guaranteed by a variant.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Program verification',
      text: 'Program verification is the discipline of establishing, by mathematical proof, that a program satisfies its specification on every admitted input. A verification of a recursive program is the three-part pattern of this lesson: the PRECONDITION states what the specification demands of the caller; the INVARIANT proves that correct sub-answers combine into correct answers — partial correctness; the VARIANT proves the computation arrives — termination. Thus total correctness = partial correctness + termination, and the whole is an induction proof wearing code. The pattern is not recursive-only: iterative programs carry the same pair as a LOOP invariant and a LOOP variant, as the next paragraph runs in full.',
    },
    {
      kind: 'para',
      text: 'Run the pattern on the ITERATIVE factorial, because it deserves its certificate too and it shows the pattern is about programs, not about recursion. The loop invariant: before the pass that multiplies by k, the accumulator holds (k − 1)! — true when the loop starts, since result = 1 = 1! before the pass that multiplies by 2 — and preserved by every pass: multiplying (k − 1)! by k gives k!, which is exactly what the next pass expects. When the counter passes n the accumulator holds n! — the specification met, by induction up the passes this time instead of down the frames. The loop variant: the remaining pass count n − k, a nonnegative integer falling by 1 per pass, so the loop runs exactly n − 1 times — the 4 multiplications of 5! are the variant\u2019s ledger, not an accident. One pattern, two costumes: the recursion certifies down the call chain, the loop certifies up the counter — and both are 3.2\u2019s induction in program clothing.',
    },
    {
      kind: 'para',
      text: 'The discipline\u2019s two halves have names worth owning cold. PARTIAL CORRECTNESS is the invariant\u2019s claim: IF the machine halts, its answer is right — for the factorial, "whatever returns from fact is the true factorial of the input." TOTAL CORRECTNESS is the conjunction: the machine halts AND the answer is right. The distinction matters because the halves are proved by different mathematics: partial correctness by the invariant (an induction on the computation\u2019s structure), termination by the variant (a well-ordering argument on the falling measure). A machine can have one half without the other, and the Collatz recursion is the canonical orphan: it has a natural partial-correctness reading — IF a Collatz path reaches 1, the register of steps is right — but after a century nobody owns a variant for it, so nobody owns termination, and 2.1\u2019s halting question stays open there. Five machines of this lesson own both halves; the register below reads them off.',
    },
    {
      kind: 'table',
      caption: 'The machines, certified — this chapter\u2019s whole register on one card. Each machine carries its exact worst-case count, its census class, and its three-part certificate: the invariant that delivers the answer, the variant that guarantees arrival. Read one row at a time and notice what is constant: the pattern. The counts differ — n, n − 1, ⌊log₂ n⌋ + 1, n·log₂ n − n + 1 — but every certificate is precondition + invariant + variant, and every proof is 3.2\u2019s induction wearing the code at hand.',
      head: ['the machine', 'worst-case count', 'the class', 'the certificate (invariant + variant)'],
      rows: [
        ['the recursive factorial', 'n nested calls; n multiplications', 'Θ(n)', 'invariant: if fact(k) returns k!, the caller returns (k+1)·k! = (k+1)!; variant: n falls by 1 each call to the base 0'],
        ['the iterative factorial', 'n − 1 multiplications (4 at n = 5)', 'Θ(n)', 'loop invariant: before the pass multiplying by k, result = (k−1)!; loop variant: the remaining passes n − k fall to 0'],
        ['the recursive linear search', 'n head tests (6 on the ch.2 register)', 'Θ(n)', 'invariant: every discarded head was tested and failed, so t, if present, lives in the rest; variant: the length falls by 1'],
        ['the recursive maximum', 'n − 1 comparisons (4 on [7, 12, 3, 19, 8])', 'Θ(n)', 'invariant: if the rest\u2019s maximum is m, the head test returns the max of head and rest; variant: the length falls by 1'],
        ['the recursive binary search', '⌊log₂ n⌋ + 1 probes (16 → 5, 100 → 7, 10⁶ → 20)', 'Θ(log n)', 'invariant: t, if present, lives in [low, high]; variant: high − low + 1 at least halves each probe'],
        ['merge sort', 'T(n) = 2T(n/2) + (n−1); n·log₂ n − n + 1 at the powers of two', 'Θ(n log n)', 'invariant: the merge returns a sorted permutation of its two sorted inputs; variant: every recursive call sorts at most half the seats'],
      ],
    },
    {
      kind: 'para',
      text: 'Now revisit the question 2.1 raised and could not settle: DOES IT RETURN? Lesson 2.1, Algorithms as Objects, met the Collatz process — precise, effective, and unproven — and named the halting question honestly: a fragment that cannot halt has no output to report at all. The scoreboard after this chapter is more interesting than a yes or a no. For THESE machines, the question is closed: termination is a theorem, five times over, each proof a falling measure that well-ordering forbids to fall forever. For the Collatz recursion, the question remains open — the honest blank 3.1 carried through the whole chapter. And for the GENERAL question — given arbitrary code and an arbitrary input, decide whether it halts — the answer is a theorem in the other direction: NO algorithm decides it for all programs. The halting problem is undecidable, proved by a diagonal argument this book does not reproduce because the Mathematical Logic book owns it, and the Theory of Computation book owns its consequences. The scope of this lesson\u2019s success should be read exactly: verification succeeded here because the variants were cheap to find — n falling by one, a register shortening, an interval halving — not because variants are always cheap. There is no universal variant-finder, and that is not a shortcoming of effort; it is a theorem.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest limit — and what it does NOT say',
      text: 'The undecidability of the halting problem says: no SINGLE algorithm can correctly decide halting for EVERY program–input pair. It does NOT say any particular program is unprovable — this chapter proved six of them, and industry verification proves far larger ones daily. Undecidability is a ceiling on uniformity, not a ban on craft: for any one machine you may find its invariant and variant and own its total correctness, exactly as we did; what no machine can do is find such proofs for all programs automatically. The register\u2019s way of holding both truths: verification is a craft with an unbounded ceiling — and the ceiling is proved, not assumed.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE CHAPTER IN ONE PAGE                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter in One Page' },
    {
      kind: 'para',
      text: 'Walk the chapter once, at reading speed, with every witness named. Lesson 3.1, Recursive Definitions, built the OBJECTS: the factorial anchored at 0! = 1 and climbing to 5! = 120; the Fibonacci register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144; the Towers of Hanoi paying 7 moves for 3 disks and 1023 = 2¹⁰ − 1 for 10; the set recursion generating the odds 1, 3, 5, 7, 9, 11; and the Collatz recursion, kept with its honest note that no proof of termination is known. Lesson 3.2, Strong Induction, Well-Ordering and the Proof Census, built the CERTIFICATES: the postage register proving every n ≥ 12 payable with 4- and 5-cent stamps (base block 12 through 15, the Frobenius wall at 11); the first-n-odds law 1+3+5+⋯+(2n−1) = n²; the existence half of the Fundamental Theorem of Arithmetic by strong induction (30 = 2·15, then 15 = 3·5); polygon triangulation into n − 2 triangles; and well-ordering — every nonempty set of nonnegative integers has a least element — as the anchor under all of it. This lesson compiled the objects into MACHINES and spent the certificates on them: the factorial\u2019s 5 nested calls priced against the loop\u2019s 4 multiplications; the linear search\u2019s worst 6 on [17, 23, 8, 41, 15, 29] and the maximum\u2019s n − 1 = 4 on [7, 12, 3, 19, 8]; the probe census 16 → 5, 100 → 7, 1,000,000 → 20 finally PROVED by the halving variant; and merge sort\u2019s law climbing T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321 to the closed form n·log₂ n − n + 1. The synthesis census reads the three lessons off one card:',
    },
    {
      kind: 'table',
      caption: 'The chapter\u2019s synthesis census — the required one-page card. Read it by rows: 3.1 built the objects, 3.2 built the proof methods, 3.3 built the machines and spent the methods on them; read it by columns: each station\u2019s witnesses were engine-pinned before prose existed, and each station\u2019s certificate is the one the next station consumes. The chapter\u2019s shape is the table\u2019s shape: definition without proof is 3.1, proof without application is 3.2, and the two together are 3.3 — the machines certified.',
      head: ['the station', 'what it built', 'this chapter\u2019s witnesses', 'the certificate it now carries'],
      rows: [
        ['3.1 — Recursive Definitions', 'the objects: recursive definitions — base clause plus recursive clause', '0! = 1 → 5! = 120; Fibonacci 1, 1, 2, …, 144; Hanoi 1023 = 2¹⁰ − 1; the odds 1, 3, 5, 7, 9, 11; Collatz with no termination proof', 'a definition fixes each member — and 3.3 compiles it into code'],
        ['3.2 — Strong Induction & the Proof Census', 'the proof methods: the certificates', 'postage n ≥ 12 payable, Frobenius 11; the odds law n²; FTA existence 30 = 2·3·5; triangulation n − 2; well-ordering the anchor', 'weak and strong induction, the minimal counterexample — the census that certifies'],
        ['3.3 — Recursive Algorithms & Their Correctness', 'the machines: recursive algorithms, certified correct', '5 nested calls vs 4 multiplications; worst 6 on the register, n − 1 = 4; probes 16 → 5, 100 → 7, 1,000,000 → 20 PROVED; T(8) = 17 … T(64) = 321 = 64·6 − 64 + 1', 'precondition + invariant + variant — the three-part correctness certificate'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The chapter synthesis map: 3.1\u2019s station builds the objects (the factorial, Fibonacci, Hanoi, the odds set, Collatz with its honest blank), 3.2\u2019s station builds the certificates (the postage register, the odds law, the FTA split, well-ordering the anchor), and 3.3\u2019s station builds the machines the certificates certify — the call counts, the probe census proved, the merge-sort law, and the three-part pattern. Beneath, the book ahead: chapter 4 takes counting to depth and owns the tractability wall\u2019s 2ⁿ and n! rungs as counting theorems; the CS shelf receives the reader by book — Algorithms with the master theorem, Data Structures with the implementations, Theory of Computation with the classes, Mathematical Logic with the halting problem.',
      svg: dm303F8(
        'The chapter synthesis map: three stations — lesson 3.1 the objects, lesson 3.2 the certificates, lesson 3.3 the machines certified — joined by define and certify arrows, above a book-ahead banner naming chapter 4 counting and the CS shelf',
        'Three station panels left to right. The green station 3.1, Recursive Definitions, labelled THE OBJECTS, lists the witnesses zero factorial one to five factorial one hundred twenty, Fibonacci through one hundred forty-four, Hanoi one thousand twenty-three, the odd numbers, and Collatz with no proof of ending. The amber station 3.2, Strong Induction and the Proof Census, labelled THE CERTIFICATES, lists postage payable from twelve with Frobenius eleven, the odds law n squared, the factorization of thirty, well-ordering the anchor, and the square root of two descent. The teal station 3.3, Recursive Algorithms and Correctness, labelled THE MACHINES CERTIFIED, lists five nested calls against four multiplications, worst six and n minus one equals four, the probe census five, seven and twenty, T of eight through T of sixty-four, and precondition plus invariant plus variant. Orange arrows join the stations, labelled defines and certifies. A lower banner names chapter 4 advanced counting and the CS shelf books with their subjects.',
      ),
    },
    {
      kind: 'para',
      text: 'And the book\u2019s map, re-issued from the chapter\u2019s opening station. CHAPTER 4, Advanced Counting, takes the censuses to depth: the subset census 2ⁿ and the permutation census n! — the two top rungs of 2.3\u2019s tractability wall, pinned there as growth and owed as counts — become theorems about choosing, arranging and distributing, and the pigeonhole principle arrives to finish what 2.3\u2019s halving pigeonhole began. Beyond the mathematics shelf, the CS shelf waits with this chapter\u2019s name tags attached: the Algorithms book for the master theorem and the general theory of recurrence pricing; the Data Structures book for the implementations of every machine certified here; the Theory of Computation book for the classes P and NP behind the tractability wall; and the Mathematical Logic book for the halting problem this lesson met honestly and left in its care. The reader who has walked all three stations of this chapter can define a set recursively, prove a claim by weak or strong induction or by the minimal counterexample, and — the new skill — certify a machine with the three-part pattern. That third skill is the one the industry calls verification, the examiner calls correctness reasoning, and this book calls the chapter\u2019s close: an induction proof wearing code.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The chapter\u2019s creed',
      text: 'Definition says what a thing IS; proof says what is TRUE of it; and a program is a definition with behavior, so its truth — its correctness — is proved exactly the way 3.2 proved the odds law and the postage register: base case, carried clause, falling measure. The census taker\u2019s register from 3.2 gains one row here: alongside direct, contrapositive, contradiction, weak, strong and minimal-counterexample stands the correctness proof — induction, wearing code, answering for a machine. Six proof costumes, one engine. That is the chapter.',
    },
    /* -------------------------------------------------------------- */
    /* quiz (key [0, 0, 3, 4, 1] — PINNED 00341)                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The three-part correctness pattern, cold: what three clauses certify a recursive algorithm?',
          options: [
            'Precondition, invariant, variant',
            'Precondition, loop counter, exit test',
            'Base case, inductive step, universal conclusion',
            'Split, solve, combine',
            'Input, output, definiteness, finiteness, effectiveness',
          ],
          answer: 0,
          explain: 'Run the register: (a) is the pattern — the gate (n ≥ 0 for fact), the carried clause (if fact(k) returns k!, the caller returns (k+1)·k! = (k+1)!), the falling measure (n drops by 1 each call, and well-ordering forbids the endless fall). Refute (b): a counter and an exit test are implementation detail, not certificate — the iterative factorial carries a loop invariant and a loop variant of its own, but "counter, exit test" names neither. Refute (c): that is 3.2\u2019s induction schema — the pattern\u2019s underlying mathematics, but the question asks the clauses a program\u2019s certificate states, and the precondition is missing from it. Refute (d): split–solve–combine is DIVIDE AND CONQUER — the recursion\u2019s shape, merge sort\u2019s three moves, not its certificate. Refute (e): those are 2.1\u2019s five properties every algorithm needs — necessary for anything to be an algorithm at all, silent about whether this one is correct.',
        },
        {
          q: 'Price both factorial machines on n = 5, cold: how many multiplications does the iterative twin pay, and how many nested calls does the recursive machine make?',
          options: [
            '4 multiplications; 5 nested calls',
            '5 multiplications; 4 nested calls',
            '5 multiplications; 5 nested calls',
            '4 multiplications; 4 nested calls',
            '6 multiplications; 5 nested calls',
          ],
          answer: 0,
          explain: 'Run both machines: the loop\u2019s counter takes the values 2, 3, 4, 5 — four passes, four multiplications (1×2 = 2, then 6, then 24, then 120), no stack; the recursion\u2019s descent is fact(5) → fact(4) → fact(3) → fact(2) → fact(1) → fact(0) — five nested calls beneath the initial one, five suspended frames while the base computes. Refute (b): the swap confuses the ledgers — the loop pays n − 1 = 4 multiplications, the recursion nests n = 5 calls. Refute (c): the recursion does perform five multiplications on the way up, one per returning frame — but its pinned cost headline is the 5 nested calls of stack bookkeeping, and the loop\u2019s four multiplications are the comparison the census draws. Refute (d): 4 and 4 forgets that the recursion must reach fact(0) — the base 0! = 1 sits one call deeper than the loop\u2019s k = 2 start, which is precisely why the recursion multiplies five times where the loop manages four. Refute (e): six multiplications is a bill neither machine pays — the loop pays 4, the recursion 5.',
        },
        {
          q: 'The recursive linear search hunts the ABSENT target 99 on chapter 2\u2019s register [17, 23, 8, 41, 15, 29]. In the worst case it makes how many head tests?',
          options: [
            '1',
            '3',
            '5',
            '6',
            '7',
          ],
          answer: 3,
          explain: 'Run the trace: an absent target never matches a head, so every call tests its head, fails, and recurses on the rest — 17, 23, 8, 41, 15, 29: six heads, six tests — and the seventh call receives the empty register, where the base answers not-found without any test at all. Refute (a): 1 is the BEST case, the target sitting at the first seat. Refute (b): 3 is half the register — the machine has no second test and no way to stop halfway; the head test is the only test there is. Refute (c): 5 forgets the last seat: hunting the last-placed 29, or an absent target, survives five discards and must still test the sixth head. Refute (e): 7 exceeds the register — the seventh call\u2019s only work is the emptiness check of the base case, which compares nothing.',
        },
        {
          q: 'Merge sort\u2019s comparison law reads T(n) = 2T(n/2) + (n−1) with T(1) = 0. At n = 8, the worst-case comparison count is:',
          options: [
            '16',
            '24',
            '15',
            '14',
            '17',
          ],
          answer: 4,
          explain: 'Run the recurrence: T(8) = 2T(4) + 7 = 2 × 5 + 7 = 17 — and the closed form agrees: 8·log₂ 8 − 8 + 1 = 24 − 8 + 1 = 17, the value the engine pinned. Refute (a): 16 is the closed form with the +1 dropped — off by exactly the one item of the final merge that walks free of comparison. Refute (b): 24 is n·log₂ n alone, the leading term without its −n + 1 correction — the census prices the whole bill, never just its largest line. Refute (c): 15 is the closed form with the +1 turned into a −1 — no level law produces this number. Refute (d): 14 is the top merge\u2019s 7 counted twice (the two half-merges mis-billed) while forgetting the top merge itself — the law charges n − 1 = 7 at every level of the climb: 4 + 6 + 7 = 17.',
        },
        {
          q: 'The probe census, closed as a theorem this lesson: binary search on 1,000,000 SORTED items makes, in the worst case:',
          options: [
            '19 probes',
            '20 probes',
            '1000 probes',
            '2²⁰ probes',
            '1,000,000 probes',
          ],
          answer: 1,
          explain: 'Run the halving variant: 2¹⁹ = 524,288 ≤ 1,000,000 < 1,048,576 = 2²⁰, so ⌊log₂ 1,000,000⌋ = 19 and the census reads 19 + 1 = 20 — the count 2.3 pinned as data and this lesson closed as a theorem. Refute (a): 19 counts the halvings and forgets the probe that tests the last survivor — the +1 that earns its keep at every power of two and everywhere else besides. Refute (c): 1000 is the ITEM COUNT of 2.3\u2019s third witness — 1000 items cost 10 probes; a million items is a thousandfold more items but only twice the probes of 1024. Refute (d): 2²⁰ = 1,048,576 is the rung that brackets the register — a number comparable to the input, not the logarithm of it; the census is logarithmic precisely because the rung\u2019s exponent, 20, is the answer. Refute (e): 1,000,000 is the LINEAR scan\u2019s worst case, the whole register walked — and the census\u2019s headline is the factor of 50,000 between the two bills.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises                                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Certificate Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Recite the three-part correctness pattern, then run it on fact(3): name all three clauses for the factorial and trace the calls and returns down to 3! = 6.',
            solution: [
              'Recall the pattern: PRECONDITION — what the caller must promise; INVARIANT — if the recursive call returns its right answer, the caller returns its right answer; VARIANT — a nonnegative measure that strictly falls with every call.',
              'Name the factorial\u2019s three: the precondition n ≥ 0; the invariant "if fact(k) returns k!, the caller returns (k+1)·k! = (k+1)!"; the variant "n falls by 1 each call, reaching the base 0".',
              'Run fact(3): the descent fact(3) → fact(2) → fact(1) → fact(0) — three nested calls beneath the initial one, with the base fact(0) = 1 answering at once.',
              'Run the returns: fact(1) = 1 × 1 = 1, fact(2) = 2 × 1 = 2, fact(3) = 3 × 2 = 6 — and check against the definition: 3! = 3·2·1 = 6 ✓.',
              'Conclude: total correctness — the variant guarantees the machine halts on every n ≥ 0, and the invariant guarantees the answer is n!.',
            ],
            answer: 'precondition n ≥ 0, invariant (k+1)! = (k+1)·k!, variant n → n−1 → ⋯ → 0 — and fact(3) = 6 through three nested calls with returns 1 → 1 → 2 → 6.',
          },
          {
            q: 'Count both factorial machines at n = 5: name every nested call of the recursive version, count its multiplications on the way up, count the iterative version\u2019s multiplications, and say which machine suspends work and why.',
            solution: [
              'Run the descent: fact(5) opens fact(4), which opens fact(3), which opens fact(2), which opens fact(1), which opens fact(0) — FIVE nested calls beneath the initial call, and fact(0) = 1 answers without calling.',
              'Run the returns: 1 → 1 × 1 = 1 → 2 × 1 = 2 → 3 × 2 = 6 → 4 × 6 = 24 → 5 × 24 = 120 — five multiplications on the way up, one per returning frame.',
              'Run the iterative twin: result ← 1, then the passes k = 2, 3, 4, 5 read 1 × 2 = 2, × 3 = 6, × 4 = 24, × 5 = 120 — FOUR multiplications in all.',
              'Take stock of the memory: while fact(0) computes, five frames — fact(5) through fact(1) — sit suspended on the stack, each holding its n and its pending multiplication; the loop suspends nothing, holding one accumulator and one counter.',
              'Conclude: the same 120 both ways — the recursion pays 5 nested calls of bookkeeping (and its five returning multiplications), the loop pays 4 multiplications and no stack.',
            ],
            answer: 'the recursive machine: 5 nested calls (fact(4) through fact(0)) and 5 multiplications on the returns; the iterative machine: 4 multiplications and nothing suspended — the same 120, different bookkeeping.',
            figures: [
              {
                caption: 'Solved on the figure: the call count computed — the chain fact(5) → fact(0) with its five green call arrows, the return values 120, 24, 6, 2, 1, 1 beneath the frames, and the two ledgers (five nested calls against the loop\u2019s four multiplications).',
                svg: dm303S2(),
              },
            ],
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Work the recursive maximum on [7, 12, 3, 19, 8] in full: list every nested call, every comparison, and the answer — then state its three-part certificate and its worst-case count in terms of n.',
            solution: [
              'Run the descent: maxReg([7, 12, 3, 19, 8]) needs maxReg([12, 3, 19, 8]), which needs maxReg([3, 19, 8]), which needs maxReg([19, 8]), which needs maxReg([8]) — four nested calls, and the singleton base returns 8.',
              'Run the climb: 19 ≥ 8 returns 19; 3 ≥ 19 fails, return 19; 12 ≥ 19 fails, return 19; 7 ≥ 19 fails, return 19 — one comparison per returning frame, four comparisons in all.',
              'Count: n − 1 = 4 comparisons, the engine\u2019s pin — the same bill 2.1\u2019s iterative scan paid tracing 7 → 12 → 12 → 19 → 19 on the same register.',
              'Name the certificate: precondition — the register is nonempty; invariant — if the rest\u2019s maximum is m, the head test returns the maximum of head and rest together; variant — the length falls from n to n − 1 at every call, anchoring at 1.',
              'Conclude: total correctness at n − 1 comparisons worst case — the class Θ(n), the recursion paying the scan\u2019s linear bill exactly.',
            ],
            answer: '19, in n − 1 = 4 comparisons; certificate: nonempty precondition, the head-test invariant, the falling length — Θ(n), the same census as the iterative scan.',
          },
          {
            q: 'Run the recursive linear search on [17, 23, 8, 41, 15, 29] three times — hunting 41, hunting 29, and hunting the absent 99 — count the head tests each time, and state and justify the worst-case law.',
            solution: [
              'Run 41: the heads 17, 23, 8 fail, then 41 matches — found at seat 4 in 4 head tests, 2.1\u2019s witness unchanged.',
              'Run 29: the heads 17, 23, 8, 41, 15 fail, then the one-seat register [29] matches — 6 head tests, the target sitting last.',
              'Run 99: the same six heads all fail, and the seventh call receives the empty register, where the base answers not-found without a test — 6 head tests again, the absent worst case.',
              'Name the law: the worst case is n head tests, because the machine has exactly one test — the head — and a last-seat or absent target survives every discard; the empty-register base costs nothing.',
              'Conclude: Θ(n), the linear census of 2.3, now carried by a certificate: every discarded head was tested and failed (the invariant), the length falls by 1 per call (the variant), and any register order is admitted (the precondition).',
            ],
            answer: '41 in 4 tests; 29 in 6; 99 in 6 with the base answering not-found — the worst case is n = 6 head tests, Θ(n), held up by the tested-heads invariant and the falling length.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Run the recursive binary search on the sorted register [1, 2, …, 16] twice — hunting 15 and hunting 16: name every probe, the live interval after each, and the variant\u2019s ledger; then verify the worst-case census at n = 16 both ways.',
            solution: [
              'Run the hunt for 15: probe 1 tests a[8] = 8, under, keep [9, 16]; probe 2 tests a[12] = 12, under, keep [13, 16]; probe 3 tests a[14] = 14, under, keep [15, 16]; probe 4 tests a[15] = 15 — found at seat 15, in 4 probes.',
              'Run the hunt for 16: the same three probes, then probe 4 tests a[15] = 15, under, keep [16, 16]; probe 5 tests a[16] = 16 — found at seat 16, in 5 probes, the worst path.',
              'Check the ledger: the interval size high − low + 1 runs 16 → 8 → 4 → 2 → 1, at least halving at every probe — the variant doing its duty, one halving per surviving probe.',
              'Check the census two ways: the rungs give ⌊log₂ 16⌋ + 1 = 4 + 1 = 5; and the survivor chain 16 → 8 → 4 → 2 → 1 → 0 carries five arrows — five probes, capping the hunt for 15 at 4 and the worst hunt at 5.',
              'Conclude: the worst case at n = 16 is exactly 5 probes, tight for both verdicts — the census that 2.3 pinned as data is now a theorem with a witness-by-witness proof.',
            ],
            answer: 'hunting 15 costs 4 probes (seats 8, 12, 14, 15 — found); hunting 16 costs 5 (seats 8, 12, 14, 15, 16) — the worst case ⌊log₂ 16⌋ + 1 = 5, with the halving ledger 16 → 8 → 4 → 2 → 1 in agreement.',
            figures: [
              {
                caption: 'Solved on the figure: the probe count verified by halving — the survivor chain 16 → 8 → 4 → 2 → 1 → empty, five orange probes, each arrow annotated "m → at most m/2", with the rung check ⌊log₂ 16⌋ + 1 = 5.',
                svg: dm303S1(),
              },
            ],
          },
          {
            q: 'Prove the recursive linear search totally correct: state the precondition, prove the invariant by induction on the register length, exhibit the variant, and read off the worst-case count.',
            solution: [
              'State the precondition: none beyond possession of a register — any order at all is admitted, because the machine tests heads rather than inferring from order; the target may be any value.',
              'Set the predicate: P(n) reads "on every register of n seats, search(t) returns found if t occupies a seat, and not-found if t occupies none."',
              'Prove the base P(0): the empty register holds no target, and the machine answers not-found at once — the only correct verdict, delivered by the base case without a test.',
              'Prove the step P(n−1) ⇒ P(n): on n seats the machine tests the head — if the head is t, it returns found, correct; if not, then t, if present at all, occupies a seat of the rest, and P(n−1) certifies that the recursive call answers correctly; the frame returns that verdict unchanged. The discarded head was tested and failed: that is the whole invariant.',
              'Exhibit the variant: the register length, falling from n to n − 1 at every call — a nonnegative measure that cannot fall forever, so well-ordering delivers termination in at most n calls.',
              'Conclude: partial correctness by the induction, termination by the variant — total correctness; and the worst case is n head tests, because a last-seat or absent target survives every discard.',
            ],
            answer: 'total correctness: correct verdicts on every register (the head-test induction) and guaranteed halting (the falling length); worst case n head tests — Θ(n), 6 on the chapter\u2019s register.',
          },
          {
            q: 'Compute merge sort\u2019s comparison law from T(1) = 0 up to T(64), showing every recurrence step, and check each value against the closed form n·log₂ n − n + 1.',
            solution: [
              'Run the small stations: T(2) = 2T(1) + 1 = 1; T(4) = 2T(2) + 3 = 2·1 + 3 = 5; T(8) = 2T(4) + 7 = 2·5 + 7 = 17.',
              'Run the large stations: T(16) = 2T(8) + 15 = 2·17 + 15 = 49; T(32) = 2T(16) + 31 = 2·49 + 31 = 129; T(64) = 2T(32) + 63 = 2·129 + 63 = 321.',
              'Check the closed form station by station: 2·1−2+1 = 1 ✓; 4·2−4+1 = 5 ✓; 8·3−8+1 = 17 ✓; 16·4−16+1 = 49 ✓; 32·5−32+1 = 129 ✓; 64·6−64+1 = 321 ✓ — six matches, no exceptions.',
              'Take the level view at n = 8 as the reason: the merge climb pays n − 2ʲ at level j — 7, 6, 4 for the three levels — and summing those levels gives n·log₂ n − (n − 1), the closed form.',
              'Conclude: the register reads 1, 5, 17, 49, 129, 321 — the six engine-pinned values, computed here by hand and sitting on the closed form at every power of two.',
            ],
            answer: 'T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321 — each station matching n·log₂ n − n + 1 exactly.',
            figures: [
              {
                caption: 'Solved on the figure: the closed form checked at n = 8 — the three merge levels billed 4, 6 and 7, the total T(8) = 17, the recurrence check 2 × 5 + 7 = 17 and the closed-form check 24 − 8 + 1 = 17.',
                svg: dm303S3(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). The recursive factorial computing 4! makes n nested calls, and the iterative twin pays n − 1 multiplications: on input 4 the pair reads (a) 4 nested calls and 3 multiplications (b) 3 nested calls and 4 multiplications (c) 4 nested calls and 4 multiplications (d) 5 nested calls and 3 multiplications (e) 3 nested calls and 3 multiplications. Choose, and refute the four you reject.',
            solution: [
              'Run the recursive machine: fact(4) opens fact(3), fact(3) opens fact(2), fact(2) opens fact(1), fact(1) opens fact(0) = 1 — FOUR nested calls beneath the initial one, and the returns multiply back 1 → 1 → 2 → 6 → 24.',
              'Run the iterative machine: result ← 1, then the passes k = 2, 3, 4 — 1 × 2 = 2, × 3 = 6, × 4 = 24 — THREE multiplications, no stack. Option (a).',
              'Refute (b): the swap is the classic — the recursion nests n calls (it must reach fact(0)), the loop multiplies n − 1 times (it starts its counter at 2); (b) reverses both.',
              'Refute (c): the "4 and 4" reading charges the loop n multiplications — but the loop\u2019s first pass already reads result = 1 = 1!, so it needs only the passes from k = 2 up: n − 1.',
              'Refute (d): 5 nested calls is the n = 5 count — at n = 4 the descent fact(4) → fact(0) is four calls deep, and the value would be 24 in five calls only if the input were 5.',
              'Refute (e): 3 and 3 undercounts both — the recursion cannot stop at fact(1) (the base is 0! = 1), and the loop cannot skip k = 4.',
            ],
            answer: '(a) 4 nested calls and 3 multiplications — the recursion nests n calls down to fact(0), the loop multiplies n − 1 times from k = 2; refuted: the swap (b), the n-multiplies misread (c), the n = 5 count (d), the double undercount (e).',
          },
          {
            q: 'Exam-style (GATE CS register). The merge-sort law reads T(n) = 2T(n/2) + (n−1) with T(1) = 0. The value of T(16) is: (a) 49 (b) 48 (c) 64 (d) 80 (e) 65,535. Choose, and refute the four you reject.',
            solution: [
              'Run the recurrence up: T(2) = 1, T(4) = 5, T(8) = 17, and T(16) = 2T(8) + 15 = 2 × 17 + 15 = 49 — option (a), matching the closed form 16·4 − 16 + 1 = 49.',
              'Refute (b): 48 is the closed form with the +1 dropped — the error is exactly the one free item of the final merge, the item that never needs a comparison.',
              'Refute (c): 64 is n·log₂ n alone, 16 × 4 — the leading term without its −n + 1 correction; the census prices the whole bill.',
              'Refute (d): 80 is 16 × 5, the closed form with log₂ n mis-read as 5 — one level too many: a 16-item register climbs only four merge levels (16 → 8 → 4 → 2 → 1).',
              'Refute (e): 65,535 = 2¹⁶ − 1 is the TOWERS OF HANOI bill at n = 16 — the wrong recursion entirely: Hanoi\u2019s T(n) = 2T(n−1) + 1 steps down by ONE, merge sort\u2019s halves; the same "2" in the law, entirely different growth.',
            ],
            answer: '(a) T(16) = 49 — by the recurrence 2 × 17 + 15 and by the closed form 16·4 − 16 + 1; refuted: 48 (the dropped +1), 64 (n log n alone), 80 (one level too many), 65,535 (the Hanoi law, the wrong recursion).',
          },
          {
            q: 'Exam-style (GATE CS register). Which of the following is the VARIANT — the termination measure — for the recursive binary search on a sorted register? (a) the value a[mid] of the last probe (b) the interval size high − low + 1, which at least halves at each probe (c) the number of comparisons made so far (d) the bound ⌊log₂ n⌋ + 1 (e) the target t. Choose, and refute the four you reject.',
            solution: [
              'Run the definition: a variant is a measure over a well-founded set that strictly falls at every recursive call — and for binary search the measure is the interval size high − low + 1, which at least halves at each surviving probe: 16 → 8 → 4 → 2 → 1 → 0. Option (b).',
              'Refute (a): the probed value does not fall in any controlled way — a sorted register may hold arbitrary values, and a probe\u2019s value can rise, fall, or repeat; it measures nothing about progress.',
              'Refute (c): the comparison count RISES as the search proceeds — a variant must strictly fall; an increasing quantity proves nothing about arrival.',
              'Refute (d): ⌊log₂ n⌋ + 1 is the BOUND the variant delivers — the number of probes the halving guarantees — it is a consequence of the measure, not the measure itself, and it does not change from probe to probe.',
              'Refute (e): the target t is an input — fixed for the whole computation; a variant must fall as the computation proceeds, and t never moves at all.',
            ],
            answer: '(b) high − low + 1, at least halving each probe — a strictly falling nonnegative measure, which is what a variant must be; refuted: the probe value (uncontrolled), the comparison count (rising), the bound (a consequence, not the measure), the target (an input, unmoving).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'University register. Define partial correctness and total correctness, state which half of the three-part pattern pays for each, and classify all six machines of the lesson\u2019s register — plus the Collatz recursion — under your definitions.',
            solution: [
              'Define partial correctness: IF the machine halts, its answer is correct — the invariant\u2019s half, proved by induction on the computation\u2019s structure (for fact: if fact(k) returns k!, the caller returns (k+1)!).',
              'Define total correctness: the machine halts AND the answer is correct — partial correctness plus termination, the variant\u2019s half, proved by well-ordering on the falling measure.',
              'Classify the register: all six machines — recursive factorial, iterative factorial, recursive linear search, recursive maximum, recursive binary search, merge sort — are TOTALLY correct: each carries an invariant (the carried clause, the loop clause, the head-test clause, the interval clause, the merge clause) and a variant (n falling, passes remaining, length falling, length falling, interval halving, subproblem size halving).',
              'Classify the Collatz recursion: it has a partial-correctness reading — IF a path reaches 1, the reported step count is right — but no variant is known after a century, so termination is unproved and total correctness is unowned; 2.1\u2019s halting question stays open exactly there.',
              'Conclude: the pattern\u2019s two halves are proved by different mathematics — an induction for the invariant, a well-ordering for the variant — and a certificate that omits either half is honestly incomplete.',
            ],
            answer: 'partial = invariant only ("if it halts, it is right"); total = invariant + variant ("it halts, and it is right"); the six machines of the register are total; the Collatz recursion is, at best, partial — its variant is the century-old blank.',
          },
          {
            q: 'University register. Derive the closed form T(n) = n·log₂ n − n + 1 from the law T(n) = 2T(n/2) + (n−1) at the powers of two, by summing the levels of the merge climb; then check the derivation against three pinned stations.',
            solution: [
              'Set the levels: for n = 2ᵏ, the merge climb has k levels — level j holds 2ʲ merges, each merging two sorted runs totalling n/2ʲ items, each merge costing at most n/2ʲ − 1 comparisons.',
              'Bill one level: 2ʲ × (n/2ʲ − 1) = n − 2ʲ comparisons at level j — the whole register\u2019s worth minus the free items.',
              'Sum the levels: Σ over j = 0 to k − 1 of (n − 2ʲ) = kn − (2ᵏ − 1) = n·log₂ n − (n − 1), since 2ᵏ = n and k = log₂ n.',
              'Write the closed form: T(n) = n·log₂ n − n + 1 at every power of two — the −(2ᵏ − 1) is the sum of the free items, one per merge, and it is what pulls the leading term n·log₂ n down to the true bill.',
              'Check three stations: n = 8 gives 8·3 − 8 + 1 = 17 ✓ (levels 7 + 6 + 4); n = 32 gives 32·5 − 32 + 1 = 129 ✓ (31 + 30 + 28 + 24 + 16); n = 64 gives 64·6 − 64 + 1 = 321 ✓ (63 + 62 + 60 + 56 + 48 + 32) — the derivation reproduces the engine\u2019s pins.',
            ],
            answer: 'level j bills n − 2ʲ; summing j = 0 … log₂ n − 1 gives Σ(kn − (2ᵏ − 1)) = n·log₂ n − n + 1 — checked: 17 at n = 8, 129 at n = 32, 321 at n = 64.',
          },
          {
            q: 'University register. Price the sorting trade at n = 1024: merge sort\u2019s closed form against bubble sort\u2019s census n(n−1)/2, both computed exactly; then state the doubling response of each and the census rung each sits on.',
            solution: [
              'Run merge sort: T(1024) = 1024·log₂ 1024 − 1024 + 1 = 1024 × 10 − 1024 + 1 = 10,240 − 1024 + 1 = 9,217 comparisons.',
              'Run bubble sort: 1024 × 1023 ÷ 2 = 523,776 comparisons — the quadratic census from 2.3.',
              'Form the quotient: 523,776 ÷ 9,217 ≈ 56.8 — the quadratic bill is nearly fifty-seven times the linearithmic bill at a thousand seats, against a factor of 6.3 at n = 64 (2,016 against 321): the gap widens without bound.',
              'Take the doubling response: doubling n takes merge sort\u2019s count from n·log₂ n − n + 1 to 2n·(log₂ n + 1) − 2n + 1 ≈ double plus 2n — ×2 and a little; bubble\u2019s (2n)(2n−1)/2 = 4 × n(n−1)/2 roughly — ×4.',
              'Conclude: merge sort sits on the Θ(n log n) rung — the rung 2.3 named for it and this chapter earned by law (3.11) — and bubble on Θ(n²); the master theorem that prices the whole family belongs to the Algorithms book on the CS shelf.',
            ],
            answer: 'merge sort 9,217 against bubble 523,776 at n = 1024 — a factor of ≈ 56.8 (≈ 6.3 at n = 64), widening per doubling: ×2-and-a-little against ×4; the linearithmic rung against the quadratic.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research register. Prove, by induction on the exponent k, that merge sort\u2019s comparison law T(n) = 2T(n/2) + (n−1) with T(1) = 0 satisfies T(2ᵏ) = 2ᵏ·k − 2ᵏ + 1 for every k ≥ 0 — the closed form n·log₂ n − n + 1 at every power of two — and check the proof against all six pinned stations.',
            solution: [
              'Set the predicate: Q(k) reads "T(2ᵏ) = 2ᵏ·k − 2ᵏ + 1" — equivalently, with n = 2ᵏ, T(n) = n·log₂ n − n + 1.',
              'Prove the base Q(0): T(2⁰) = T(1) = 0, and 2⁰·0 − 2⁰ + 1 = 0 − 1 + 1 = 0 ✓ — the anchor is the law\u2019s own base case, a single item sorted for free.',
              'Prove the step Q(k−1) ⇒ Q(k): T(2ᵏ) = 2T(2ᵏ⁻¹) + (2ᵏ − 1) by the law; by Q(k−1), T(2ᵏ⁻¹) = 2ᵏ⁻¹(k−1) − 2ᵏ⁻¹ + 1; hence T(2ᵏ) = 2(2ᵏ⁻¹(k−1) − 2ᵏ⁻¹ + 1) + 2ᵏ − 1 = 2ᵏ(k−1) − 2ᵏ + 2 + 2ᵏ − 1 = 2ᵏ·k − 2ᵏ + 1 ✓.',
              'Note the costume: the step spends only the previous rung n/2 — a WEAK step suffices at the powers of two, exactly as 3.2\u2019s census predicts for a step that builds from the predecessor alone; the full total-correctness proof for merge sort on all n is where the strong costume earns its keep, because a frame\u2019s two subproblems sit at arbitrary smaller sizes.',
              'Check all six stations: k = 1: 2·1 − 2 + 1 = 1 = T(2) ✓; k = 2: 4·2 − 4 + 1 = 5 = T(4) ✓; k = 3: 8·3 − 8 + 1 = 17 = T(8) ✓; k = 4: 16·4 − 16 + 1 = 49 = T(16) ✓; k = 5: 32·5 − 32 + 1 = 129 = T(32) ✓; k = 6: 64·6 − 64 + 1 = 321 = T(64) ✓ — six stations, six matches, the proof and the engine in exact agreement.',
              'Conclude: by induction on k, the closed form n·log₂ n − n + 1 holds at every power of two — the law the engine pinned is now a theorem, and the level-sum derivation of the L5 exercise is its arithmetic shadow.',
            ],
            answer: 'Q(0): T(1) = 0 = 1·0 − 1 + 1; step: T(2ᵏ) = 2(2ᵏ⁻¹(k−1) − 2ᵏ⁻¹ + 1) + 2ᵏ − 1 = 2ᵏ·k − 2ᵏ + 1 — hence T(n) = n·log₂ n − n + 1 at every n = 2ᵏ, verified at all six stations 1, 5, 17, 49, 129, 321.',
          },
          {
            q: 'Research register. Prove the recursive binary search TOTALLY correct: state the sortedness precondition, prove the interval invariant (both branches), prove termination by the halving variant, and derive the exact worst-case census ⌊log₂ n⌋ + 1 — closing 2.3\u2019s data as a theorem.',
            solution: [
              'State the precondition: the register is SORTED, a₁ ≤ a₂ ≤ ⋯ ≤ aₙ — on an unsorted register the machine is not slow, it is WRONG, because every discard is certified by order, not by testing.',
              'Prove the invariant I: "if t is present in the register, t occupies a seat in [low, high]." It holds at the initial call (the interval is the whole register). Suppose it holds before a probe at mid = ⌊(low+high)/2⌋: if a[mid] = t the search returns found — correct, and the invariant is discharged; if a[mid] < t, then by SORTEDNESS every seat low through mid holds a value ≤ a[mid] < t, so a present t cannot sit there and must live in [mid+1, high] — I holds for the recursive call; the branch a[mid] > t is symmetric. By induction on the probe count, I holds at every call.',
              'Read the empty interval: if low > high the machine answers not-found — and I certifies it, for "t present ⇒ t lives in an empty interval" is a contradiction; so t is absent. Both verdicts are correct.',
              'Prove termination by the variant: the measure m = high − low + 1 is a nonnegative integer, and each surviving probe at least halves it — the successor intervals [low, mid−1] and [mid+1, high] both hold at most ⌊m/2⌋ seats. A nonnegative integer that at least halves at every step reaches 0 in finitely many steps: after k probes at most n/2ᵏ seats remain, and the interval is empty once 2ᵏ > n.',
              'Derive the census: the least k with 2ᵏ > n is k = ⌊log₂ n⌋ + 1 — so at most ⌊log₂ n⌋ + 1 probes, and the worst paths (a power of two, the target at the final seat or absent) attain exactly that. Check the pinned witnesses: n = 16 gives 2⁴, census 5; n = 100: 2⁶ = 64 ≤ 100 < 128, census 7; n = 1,000,000: 2¹⁹ ≤ 10⁶ < 2²⁰, census 20.',
              'Conclude: partial correctness by the interval invariant, termination by the halving variant — total correctness, and the probe census 16 → 5, 100 → 7, 1,000,000 → 20 is now a theorem. (That no comparison-based search can do better is the pigeonhole floor of 2.3\u2019s L6 — the theorem\u2019s other half.)',
            ],
            answer: 'total correctness of binary search: the interval invariant holds at every call (sortedness certifies each discard, the empty interval certifies absence), and the variant high − low + 1 at least halves per probe — so the search halts within ⌊log₂ n⌋ + 1 probes, exactly the worst-case census: 5 at 16, 7 at 100, 20 at 1,000,000. 2.3\u2019s data, closed as a theorem.',
          },
        ] },
      ],
    },

    {
      kind: 'formula',
      name: 'The factorial recursion as an algorithm',
      latex: '\\text{fact}(0) = 1; \\qquad \\text{fact}(n) = n \\cdot \\text{fact}(n - 1) \\quad (n \\ge 0)',
      note: 'The 3.1 definition compiled into code, precondition and all: the base 0! = 1 answers without calling; the clause hands down n − 1. On n = 5 the recursion makes 5 nested calls — fact(4) through fact(0) — and multiplies five times on the return climb 1 → 1 → 2 → 6 → 24 → 120; the iterative twin pays n − 1 = 4 multiplications and no stack. Both Θ(n): the census unchanged, the bookkeeping different — the recursion pays in frames, the loop in counters.',
    },
    {
      kind: 'formula',
      name: 'The merge-sort law and its closed form',
      latex: 'T(n) = 2\\,T(n/2) + (n - 1), \\quad T(1) = 0; \\qquad T(n) = n \\log_2 n - n + 1 \\text{ at the powers of two}',
      note: 'Sorting n items costs the two half-sorts plus the top merge\u2019s at most n − 1 comparisons — the merge is the only bill, the split is free, the base T(1) = 0. The register: T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321, every station on the closed form (level j bills n − 2ʲ; the levels sum to n·log₂ n − n + 1). Class Θ(n log n) against bubble\u2019s Θ(n²) census n(n−1)/2: 321 against 2,016 at n = 64. The general recurrence machinery — the master theorem — belongs to the Algorithms book on the CS shelf.',
    },
    {
      kind: 'formula',
      name: 'The three-part correctness pattern',
      latex: '\\underbrace{\\text{precondition}}_{\\text{the gate}} \\;\\wedge\\; \\underbrace{\\text{invariant}}_{\\text{the carried clause}} \\;\\wedge\\; \\underbrace{\\text{variant}}_{\\text{the falling measure}} \\;\\Longrightarrow\\; \\text{total correctness}',
      note: 'The certificate every machine of this lesson carries: the precondition gates the inputs (n ≥ 0 for fact; SORTED for binary search; nonempty for the maximum); the invariant carries the answer (if the sub-calls return right answers, the caller returns its right answer — the inductive clause wearing code); the variant guarantees arrival (a nonnegative measure strictly falling each call — well-ordering forbids the endless fall). The invariant alone is partial correctness; with the variant, total. A correctness proof IS an induction proof wearing code.',
    },
    {
      kind: 'formula',
      name: 'The probe census, proved',
      latex: '\\lfloor \\log_2 n \\rfloor + 1 \\quad \\text{probes, worst case} \\qquad (n \\ge 1)',
      note: 'The exact worst-case probe count of binary search — 2.3\u2019s pinned data, now a theorem of this lesson. The witnesses: 16 → 5 (16 = 2⁴), 100 → 7 (64 ≤ 100 < 128), 1000 → 10 (2⁹ ≤ 1000 < 2¹⁰), 1,000,000 → 20 (2¹⁹ = 524,288 ≤ 10⁶ < 2²⁰). Sufficiency is the halving variant; necessity is the pigeonhole floor of 2.3\u2019s level six. Precondition: the register is SORTED — unsorted means wrong, not slow.',
    },
    {
      kind: 'formula',
      name: 'The halving variant',
      latex: 'm = \\text{high} - \\text{low} + 1 \\quad \\xrightarrow{\\;\\text{one probe}\\;} \\quad \\text{new } m \\le \\lfloor m/2 \\rfloor',
      note: 'The recursive binary search\u2019s termination measure: the interval\u2019s size, at least halving at every surviving probe — both successor intervals [low, mid−1] and [mid+1, high] hold at most ⌊m/2⌋ seats. After k probes at most n/2ᵏ seats remain, so the interval empties within ⌊log₂ n⌋ + 1 probes: the ledger 16 → 8 → 4 → 2 → 1 → 0 at n = 16. The general law the variant teaches: the speed of a recursion is the speed of its variant\u2019s fall — fall by 1 and you are linear (the factorial, the scans); at least halve and you are logarithmic.',
    },
    {
      kind: 'formula',
      name: 'The recursive scan family\u2019s census',
      latex: 'n \\;\\; (\\text{linear search}), \\qquad n - 1 \\;\\; (\\text{the maximum}), \\qquad \\lfloor \\log_2 n \\rfloor + 1 \\;\\; (\\text{binary search})',
      note: 'The search-and-scan family\u2019s exact worst-case counts, each with its certificate: the linear search tests one head per call — worst n, the 6 on [17, 23, 8, 41, 15, 29]; the maximum compares head against the rest\u2019s max once per frame — n − 1, the 4 on [7, 12, 3, 19, 8]; the binary search halves its interval each probe — ⌊log₂ n⌋ + 1, the 5 at n = 16. The first two sit on Θ(n), the third on Θ(log n): the measure\u2019s fall names the class.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'recursive algorithm', def: 'An algorithm whose body invokes itself on an argument strictly closer to a base case, with at least one base case that returns without self-invocation. Every call either answers at the base or hands a strictly smaller problem downward: the factorial (base 0! = 1, clause n·fact(n−1)), the searches (drop the head, or halve the interval), the maximum (keep the rest), merge sort (halve the register). 2.1\u2019s five properties still govern, and finiteness is the property the variant must prove.' },
        { term: 'correctness proof', def: 'A mathematical proof that a program meets its specification on every admitted input — an induction proof wearing code. Its three parts: the precondition gates the inputs; the invariant carries the answer (if the sub-calls return right answers, the caller returns its right answer); the variant guarantees arrival. The universal conclusion — every admitted input at once, by one schema — is what no battery of tests can deliver: a test witnesses, a proof covers.' },
        { term: 'the invariant', def: 'The property that survives every step of a computation, granted it held before: for the factorial, "if fact(k) returns k!, the caller returns (k+1)·k! = (k+1)!"; for binary search, "t, if present, lives in [low, high]"; for the merge, "the output is a sorted permutation of the inputs". Proving the invariant is an induction on the computation\u2019s structure, and it delivers partial correctness: if the machine halts, the answer is right.' },
        { term: 'the variant (termination)', def: 'A measure over a well-founded set — in this chapter, a nonnegative integer — that strictly falls at every recursive call: n falling by 1 for the factorial, the register length falling by 1 for the scans, high − low + 1 at least halving for binary search, the subproblem size halving for merge sort. 3.2\u2019s well-ordering forbids the endless fall, so every descent reaches its base — termination, proved; with the invariant, total correctness.' },
        { term: 'divide and conquer', def: 'The algorithmic pattern that solves a problem of size n by SPLITTING it into several strictly smaller subproblems, SOLVING each by the same algorithm, and COMBINING the answers. Merge sort is the canonical case — halve, sort each half, merge — with cost law T(n) = 2T(n/2) + (n−1): the combine step carries the whole bill. The factorial and the searches are the degenerate k = 1 case, their call trees chains; the pattern earns its keep precisely when the combine bill is small.' },
        { term: 'program verification', def: 'The discipline of proving — by mathematical argument, not by testing — that a program meets its specification on every admitted input. This chapter\u2019s three-part pattern is its core at textbook scale; the formal theory belongs to the CS shelf, and the general halting question to the Mathematical Logic book. The honest boundary: no algorithm finds variants for every program — verification is a craft with an unbounded ceiling, and the ceiling is proved, not assumed.' },
        { term: 'partial and total correctness', def: 'Partial correctness is the invariant\u2019s half: IF the machine halts, its answer is right. Total correctness adds the variant\u2019s half: the machine halts AND the answer is right. The Collatz recursion is the canonical orphan — plausibly partially correct, with no variant known after a century, total correctness unowned. The halves are proved by different mathematics, an induction for the invariant and a well-ordering for the variant, and a certificate missing either half is honestly incomplete.' },
        { term: 'the call tree', def: 'The tree whose nodes are calls and whose edges are invocations: fact(5) → fact(4) → ⋯ → fact(0) is a chain one frame wide and 5 nested calls deep; merge sort\u2019s call tree is a full binary tree, two children per frame; binary search\u2019s is a single path through halving intervals. Reading the tree downward is the descent — the stack grows; reading it upward is the return — the answers combine. The tree\u2019s shape names the recursion: a chain for one self-call, a branching tree for divide and conquer.' },
        { term: 'the stack price', def: 'The recursion\u2019s bookkeeping bill: while the base computes, every suspended frame above it holds its own arguments and its pending work — for fact(5), five frames, fact(5) through fact(1), each awaiting one multiplication. The pin: the iterative factorial builds 5! = 120 in 4 multiplications with no stack; the recursive factorial makes 5 nested calls for the same 120 — the stack cost. Both are Θ(n): the census unchanged, and the recursion buys the 3.1 definition verbatim at the price of the frames.' },
        { term: 'the interval invariant', def: 'Binary search\u2019s carried clause: if the target t is present in the register at all, t occupies a seat in the live interval [low, high]. It holds at the initial call — the interval is the whole register — and survives every probe by the sortedness precondition: a probe reading a[mid] < t certifies every seat at or left of mid as wrong for t, so a present t must live in [mid+1, high]. The emptied interval certifies absence: not-found is the invariant\u2019s own verdict.' },
        { term: 'the halving variant', def: 'The recursive binary search\u2019s termination measure: m = high − low + 1, the interval\u2019s size, which at least halves at every surviving probe — both successor intervals hold at most ⌊m/2⌋ seats, so after k probes at most n/2ᵏ remain and the interval empties within ⌊log₂ n⌋ + 1 probes. The census 16 → 5, 100 → 7, 1,000,000 → 20 is this variant\u2019s ledger — and the general law it teaches: the speed of a recursion is the speed of its variant\u2019s fall.' },
        { term: 'the comparison law (merge sort)', def: 'T(n) = 2T(n/2) + (n−1) with T(1) = 0: sorting n items costs the two half-sorts plus the top merge\u2019s at most n − 1 comparisons — the merge is the only bill. The register reads T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321, every station on the closed form n·log₂ n − n + 1 (level j bills n − 2ʲ, and the levels sum to the form). Class Θ(n log n), against bubble sort\u2019s Θ(n²) census n(n−1)/2 — 321 against 2,016 at n = 64, and the gap unbounded.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one built the recursive machine: the factorial compiled from its 3.1 definition and traced through 5 nested calls down to the base 0! = 1, the returns multiplying back up to 120 — priced honestly against the iterative twin\u2019s 4 multiplications and no stack — with the recursive maximum paying n − 1 = 4 comparisons on [7, 12, 3, 19, 8]. Section two named the three-part proof — precondition n ≥ 0, the invariant (k+1)! = (k+1)·k!, the variant n falling by 1 — and stated the chapter\u2019s thesis once: a correctness proof is an induction proof wearing code. Section three certified the search family: the recursive linear search\u2019s worst 6 on [17, 23, 8, 41, 15, 29], the binary search\u2019s interval invariant and halving variant, and the probe census 16 → 5, 100 → 7, 1,000,000 → 20 — 2.3\u2019s data closed as a theorem. Section four ran divide and conquer: merge sort\u2019s law T(n) = 2T(n/2) + (n−1) climbing 1, 5, 17, 49, 129, 321 to the closed form n·log₂ n − n + 1 at every power of two, Θ(n log n) against bubble\u2019s Θ(n²), the master theorem named forward to the Algorithms book. Section five named the discipline — program verification — separated partial from total correctness, and revisited 2.1\u2019s halting question honestly: termination a theorem for these machines, undecidable in general, the Mathematical Logic book holding the proof. Section six read the chapter off one page — 3.1\u2019s objects, 3.2\u2019s certificates, 3.3\u2019s machines certified — and re-issued the book\u2019s map: chapter 4 takes counting to depth. The headline rides home with the reader: definition, proof, and program are one engine in three costumes, and the next program you write can carry what this chapter taught you to write for it — a precondition, an invariant, a variant: the certificate that the machine is right, and that the answer arrives.',
    },
  ],
}
