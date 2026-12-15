import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* part-dm902.ts — DM RUN 9 seat 9.2 'Finite-State Machines with       */
/* Output'.  Engine pins (scripts/pins_dm9.py, dm902 section, 38/38    */
/* green) honoured throughout: the pinned Mealy register — two states  */
/* A (even 0s) and B (odd 0s), output 1 exactly on the transition INTO */
/* odd — with its three engine-verified runs: 0 gives state B and the  */
/* output tape 1; 1010 gives state A and the tape 0100 (the four-      */
/* transition trace written out: 1: A to A out 0, 0: A to B out 1,     */
/* 1: B to B out 0, 0: B to A out 0); 1001000 gives state B and the   */
/* tape 0100101; the Moore twin — same two states, output on entry —  */
/* answering 00110 on 1010 (the initial state's 0, then 0, 1, 1, 0);   */
/* the unit-delay register turning 1011 into 0101 (each bit echoed    */
/* one step late, leading 0); the vending machine named (the          */
/* textbook Mealy: coins in, change out); the transducer census —      */
/* Mealy |output| = |input|, Moore |output| = |input| + 1; and the     */
/* state-diagram census — two circles, four arrows, every arrow        */
/* labelled in / out.                                                  */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the standing book hues; consts named dm902c / f902   */
/* — the cross-seat collision law)                                     */
/* ------------------------------------------------------------------ */
const dm902c = {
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
const f902 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm902 SVG helpers (plain text only — no carets, no raw angle        */
/* brackets, minus is U+2212 if ever needed; the halo variant strokes  */
/* white BEHIND the glyph via paint-order)                              */
/* ------------------------------------------------------------------ */
const dm902Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm902c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f902}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm902Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm902c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f902}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm902c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm902Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm902c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm902Dot = (x: number, y: number, color = dm902c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm902Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm902Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm902c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm902Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** an arrowhead at a point, travelling in the unit direction (ux, uy) — for curved walks */
const dm902Head = (x: number, y: number, ux: number, uy: number, color = dm902c.orange, w = 2.2): string => {
  const hx = x - 9 * ux, hy = y - 9 * uy
  const p1x = x - 11 * ux + 4.5 * uy, p1y = y - 11 * uy - 4.5 * ux
  const p2x = x - 11 * ux - 4.5 * uy, p2y = y - 11 * uy + 4.5 * ux
  return `<line x1="${hx.toFixed(1)}" y1="${hy.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>` +
    `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** a curved Bézier arc with an arrowhead at its end (controls c1, c2) */
const dm902Arc = (
  x1: number, y1: number, c1x: number, c1y: number, c2x: number, c2y: number, x2: number, y2: number,
  color = dm902c.ink, w = 2.4,
): string => {
  const dx = x2 - c2x, dy = y2 - c2y
  const len = Math.hypot(dx, dy) || 1
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>` +
    dm902Head(x2, y2, dx / len, dy / len, color, w)
}

/** a self-loop on a state circle, bulging in the direction dirDeg (SVG degrees: -90 = above) */
const dm902Loop = (
  cx: number, cy: number, r: number, lift: number,
  color = dm902c.ink, w = 2.2, dirDeg = -90,
): string => {
  const b = dirDeg * Math.PI / 180
  const t = 34 * Math.PI / 180
  const a1 = b + t, a2 = b - t
  const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1)
  const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2)
  const ox = cx + (r + lift) * Math.cos(b), oy = cy + (r + lift) * Math.sin(b)
  const c1x = x1 + (ox - x1) * 0.55 + (cx - x1) * 0.2
  const c1y = y1 + (oy - y1) * 0.55 + (cy - y1) * 0.2
  const c2x = x2 + (ox - x2) * 0.55 + (cx - x2) * 0.2
  const c2y = y2 + (oy - y2) * 0.55 + (cy - y2) * 0.2
  const dx = x2 - c2x, dy = y2 - c2y
  const len = Math.hypot(dx, dy) || 1
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>` +
    dm902Head(x2, y2, dx / len, dy / len, color, w)
}

/** a state circle with its letter and a small sublabel inside */
const dm902State = (
  cx: number, cy: number, r: number, letter: string, sub: string,
  subColor = dm902c.mid, letterColor = dm902c.ink, letterSize = 20,
): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${dm902c.paper}" fill-opacity="0.95" stroke="${dm902c.ink}" stroke-width="2.6"/>` +
  dm902Txt(cx, cy + (sub ? 2 : 7), letter, letterSize, letterColor, 'middle', '700') +
  (sub ? dm902Txt(cx, cy + 18, sub, 8.5, subColor, 'middle', '600') : '')

/** svg wrapper: role="img" + aria-label + <title> + <desc> */
const dm902Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE ENGINE'S REGISTERS, computed in code — every figure and every  */
/* traced number in the prose is this machine's actual behaviour,     */
/* not a hand-drawn claim (pins_dm9.py, dm902 section, all green)      */
/* ------------------------------------------------------------------ */

/** the pinned Mealy register: A = even 0s, B = odd 0s; the single 1-output is (A, 0) — into odd */
const dm902Mealy: Record<string, Record<string, [string, number]>> = {
  A: { '0': ['B', 1], '1': ['A', 0] },
  B: { '0': ['A', 0], '1': ['B', 0] },
}

/** walk the pinned Mealy register: the states visited and the outputs printed */
const dm902MealyWalk = (word: string): { states: string[]; outs: string[]; end: string; tape: string } => {
  let cur = 'A'
  const states = [cur]
  const outs: string[] = []
  for (const ch of word) {
    const entry = dm902Mealy[cur][ch]
    cur = entry[0]
    outs.push(String(entry[1]))
    states.push(cur)
  }
  return { states, outs, end: cur, tape: outs.join('') }
}
/* engine pins, restated: dm902MealyWalk('0') = B / '1'; ('1010') = A / '0100'; ('1001000') = B / '0100101' */

/** the Moore twin: same two states and transitions, output on entry — h(A) = 0, h(B) = 1 */
const dm902Moore: Record<string, Record<string, string>> = {
  A: { '0': 'B', '1': 'A' },
  B: { '0': 'A', '1': 'B' },
}
const dm902MooreOut: Record<string, number> = { A: 0, B: 1 }

/** walk the Moore twin: the states entered and the prints — engine pin: '1010' gives A / '00110' */
const dm902MooreWalk = (word: string): { states: string[]; prints: string[]; end: string; tape: string } => {
  let cur = 'A'
  const states = [cur]
  const prints = [String(dm902MooreOut.A)]
  for (const ch of word) {
    cur = dm902Moore[cur][ch]
    prints.push(String(dm902MooreOut[cur]))
    states.push(cur)
  }
  return { states, prints, end: cur, tape: prints.join('') }
}

/** the unit-delay register: two states = the last bit; print the memory, then remember the new bit */
const dm902UnitWalk = (word: string): { outs: string[]; end: string; tape: string } => {
  let last = '0'
  const outs: string[] = []
  for (const ch of word) {
    outs.push(last)
    last = ch
  }
  return { outs, end: last, tape: outs.join('') }
}
/* engine pin: dm902UnitWalk('1011') = tape '0101' — each bit one step late, leading 0 */

/** the third-1 machine (exercise register): counts 1s mod 3, prints 1 on every third 1; 0s are ignored */
const dm902Third: Record<string, Record<string, [string, number]>> = {
  P0: { '0': ['P0', 0], '1': ['P1', 0] },
  P1: { '0': ['P1', 0], '1': ['P2', 0] },
  P2: { '0': ['P2', 0], '1': ['P0', 1] },
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the pinned Mealy register's state diagram: two     */
/* circles, four arrows, every arrow labelled in / out                 */
/* ------------------------------------------------------------------ */
const dm902F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm902Txt(380, 20, 'THE PINNED MEALY REGISTER — TWO CIRCLES, FOUR ARROWS, EVERY ARROW LABELLED IN / OUT', 12, dm902c.ink, 'middle', '700'))
  const ax = 228, bx = 532, cy = 196, r = 46
  // the start arrow into A
  parts.push(dm902Arrow(96, cy, ax - r - 6, cy, dm902c.ink, 2.2))
  parts.push(dm902Txt(92, cy - 13, 'start (A)', 9.5, dm902c.tealInk, 'middle', '700'))
  // the two states
  parts.push(dm902State(ax, cy, r, 'A', 'even 0s'))
  parts.push(dm902State(bx, cy, r, 'B', 'odd 0s'))
  // the 1-self-loops (input 1, output 0)
  parts.push(dm902Loop(ax, cy, r, 58, dm902c.teal, 2.2, -90))
  parts.push(dm902Halo(ax, cy - r - 64, '1 / 0', 11, dm902c.tealInk))
  parts.push(dm902Loop(bx, cy, r, 58, dm902c.teal, 2.2, -90))
  parts.push(dm902Halo(bx, cy - r - 64, '1 / 0', 11, dm902c.tealInk))
  // A to B — input 0, output 1: the register's only 1-output, drawn orange
  const a1 = -0.66
  const lx = ax + r * Math.cos(a1), ly = cy + r * Math.sin(a1)
  const a2 = Math.PI + 0.66
  const ex = bx + r * Math.cos(a2), ey = cy + r * Math.sin(a2)
  parts.push(dm902Arc(lx, ly, lx + 48, ly - 48, ex - 48, ey - 48, ex, ey, dm902c.orange, 2.6))
  parts.push(dm902Halo((ax + bx) / 2, cy - 64, '0 / 1', 13, dm902c.orange))
  // B to A — input 0, output 0 (the return)
  const b1 = Math.PI - 0.66
  const lx2 = bx + r * Math.cos(b1), ly2 = cy + r * Math.sin(b1)
  const b2 = 0.66
  const ex2 = ax + r * Math.cos(b2), ey2 = cy + r * Math.sin(b2)
  parts.push(dm902Arc(lx2, ly2, lx2 + 48, ly2 + 48, ex2 - 48, ey2 + 48, ex2, ey2, dm902c.teal, 2.2))
  parts.push(dm902Halo((ax + bx) / 2, cy + 76, '0 / 0', 12, dm902c.tealInk))
  // the census strip
  parts.push(dm902Rect(26, 288, 708, 64, 8, dm902c.panel2, 0.9, dm902c.amber, 1.8))
  parts.push(dm902Txt(380, 309, 'the state-diagram census: two circles, four arrows — one arrow per state per input symbol — and every arrow labelled with its pair in / out', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 327, 'A = an even number of 0s seen, B = an odd number; the orange arrow is the table\u2019s only 1-output — the transition INTO odd, read from the even state', 9.5, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 344, 'engine-verified runs: 0 gives B / 1; 1010 gives A / 0100; 1001000 gives B / 0100101', 9.5, dm902c.mid, 'middle', '700'))
  return dm902Svg(760, 362, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the run 1010 drawn as a walk with the output tape  */
/* ------------------------------------------------------------------ */
const dm902F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const word = '1010'
  const w = dm902MealyWalk(word) // states A, A, B, B, A; outs 0, 1, 0, 0; tape 0100
  parts.push(dm902Txt(380, 18, 'THE RUN 1010 — FOUR TRANSITIONS, FOUR OUTPUT SYMBOLS, THE TAPE 0100', 12, dm902c.ink, 'middle', '700'))
  const xs = [92, 242, 392, 542, 692], ny = 158, r = 23
  // the input tape above the arrows
  w.outs.forEach((_, i) => {
    const mx = (xs[i] + xs[i + 1]) / 2
    parts.push(dm902Rect(mx - 15, 46, 30, 30, 6, dm902c.white, 1, dm902c.tealInk, 1.5))
    parts.push(dm902Txt(mx, 66, word[i], 12, dm902c.tealInk, 'middle', '700'))
  })
  parts.push(dm902Txt(44, 66, 'input', 9.5, dm902c.tealInk, 'end', '700'))
  // the walk itself
  w.states.forEach((s, i) => {
    parts.push(dm902State(xs[i], ny, r, s, ''))
    if (i < w.outs.length) {
      const hot = w.outs[i] === '1'
      parts.push(dm902Arrow(xs[i] + r + 3, ny, xs[i + 1] - r - 5, ny, hot ? dm902c.orange : dm902c.ink, hot ? 2.6 : 2))
      parts.push(dm902Halo((xs[i] + xs[i + 1]) / 2, ny - 13, word[i] + ' / ' + w.outs[i], 11, hot ? dm902c.orange : dm902c.ink))
    }
  })
  parts.push(dm902Txt(44, ny + 5, 'walk', 9.5, dm902c.tealInk, 'end', '700'))
  // the output tape below the arrows
  w.outs.forEach((o, i) => {
    const mx = (xs[i] + xs[i + 1]) / 2
    const hot = o === '1'
    parts.push(dm902Rect(mx - 15, 212, 30, 30, 6, hot ? dm902c.panel2 : dm902c.white, hot ? 0.95 : 1, hot ? dm902c.amber : dm902c.tealInk, hot ? 2 : 1.5))
    parts.push(dm902Txt(mx, 232, o, 12, hot ? dm902c.orange : dm902c.tealInk, 'middle', '700'))
  })
  parts.push(dm902Txt(44, 232, 'output', 9.5, dm902c.tealInk, 'end', '700'))
  // the census strip — the four transitions written out
  parts.push(dm902Rect(26, 262, 708, 92, 8, dm902c.panel, 0.55, dm902c.sep, 1.6))
  parts.push(dm902Txt(380, 284, 'the four transitions, written out:  1: A → A, out 0  ·  0: A → B, out 1  ·  1: B → B, out 0  ·  0: B → A, out 0', 10.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 306, 'output tape 0100, final state A — the input\u2019s two 0s leave the count even; the single 1 lands on the first 0, the only one read from the even state', 9.5, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 326, 'census: four input symbols, four output symbols — |output| = |input| — the Mealy machine answers symbol for symbol, never early, never late', 9.5, dm902c.mid, 'middle'))
  return dm902Svg(760, 368, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the run 1001000 as the seven-transition table       */
/* ------------------------------------------------------------------ */
const dm902F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const word = '1001000'
  const w = dm902MealyWalk(word) // tape 0100101, ends B
  parts.push(dm902Txt(380, 18, 'THE RUN 1001000 — SEVEN TRANSITIONS, THE OUTPUT TAPE 0100101, ENDS ODD (B)', 12, dm902c.ink, 'middle', '700'))
  const headY = 58
  const heads = ['step', 'input', 'from', 'to', 'output', 'the tape so far']
  const cx = [70, 150, 240, 330, 420, 560]
  parts.push(dm902Rect(36, headY - 16, 688, 26, 5, dm902c.tealInk, 0.12, dm902c.tealInk, 1.2))
  heads.forEach((h, j) => parts.push(dm902Txt(cx[j], headY, h, 9.5, dm902c.tealInk, 'middle', '700')))
  let run = ''
  word.split('').forEach((ch, i) => {
    run += w.outs[i]
    const y = headY + 26 + i * 34
    const hot = w.outs[i] === '1'
    if (hot) parts.push(dm902Rect(38, y - 14, 684, 29, 5, dm902c.panel2, 0.95, dm902c.amber, 1.8))
    else parts.push(dm902Rect(38, y - 14, 684, 29, 5, i % 2 === 0 ? dm902c.white : dm902c.panel, 0.9, dm902c.sep, 1))
    const cells = [String(i + 1), ch, w.states[i], w.states[i + 1], w.outs[i], run]
    cells.forEach((c, j) => parts.push(dm902Txt(cx[j], y + 5, c, 10.5, j === 4 && hot ? dm902c.orange : dm902c.ink, 'middle', '700')))
  })
  const bottom = headY + 26 + word.length * 34
  parts.push(dm902Rect(26, bottom + 8, 708, 66, 8, dm902c.panel2, 0.9, dm902c.amber, 1.8))
  parts.push(dm902Txt(380, bottom + 30, 'the tape reads 0100101 and the machine stops in B — five 0s, odd — the parity invariant held at every one of the seven steps', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, bottom + 48, 'the 1s land on the highlighted steps 2, 5 and 7 — the 1st, 3rd and 5th zeros: every 0 read from the even state prints 1, every other symbol prints 0', 9.5, dm902c.tealInk, 'middle'))
  return dm902Svg(760, bottom + 84, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the Moore twin's diagram: the output lives inside  */
/* the circles; the arrows carry inputs only                           */
/* ------------------------------------------------------------------ */
const dm902F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm902Txt(380, 20, 'THE MOORE TWIN — THE OUTPUT HAS MOVED INTO THE CIRCLES', 12, dm902c.ink, 'middle', '700'))
  const ax = 228, bx = 532, cy = 196, r = 46
  parts.push(dm902Arrow(96, cy, ax - r - 6, cy, dm902c.ink, 2.2))
  parts.push(dm902Txt(92, cy - 13, 'start (A)', 9.5, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902State(ax, cy, r, 'A', 'out 0', dm902c.tealInk))
  parts.push(dm902State(bx, cy, r, 'B', 'out 1', dm902c.orange))
  parts.push(dm902Loop(ax, cy, r, 58, dm902c.teal, 2.2, -90))
  parts.push(dm902Halo(ax, cy - r - 64, '1', 11.5, dm902c.tealInk))
  parts.push(dm902Loop(bx, cy, r, 58, dm902c.teal, 2.2, -90))
  parts.push(dm902Halo(bx, cy - r - 64, '1', 11.5, dm902c.tealInk))
  const a1 = -0.66, a2 = Math.PI + 0.66
  const lx = ax + r * Math.cos(a1), ly = cy + r * Math.sin(a1)
  const ex = bx + r * Math.cos(a2), ey = cy + r * Math.sin(a2)
  parts.push(dm902Arc(lx, ly, lx + 48, ly - 48, ex - 48, ey - 48, ex, ey, dm902c.orange, 2.6))
  parts.push(dm902Halo((ax + bx) / 2, cy - 66, '0', 13, dm902c.orange))
  parts.push(dm902Txt((ax + bx) / 2, cy - 44, 'entering B prints 1', 8.5, dm902c.orange, 'middle', '700'))
  const b1 = Math.PI - 0.66, b2 = 0.66
  const lx2 = bx + r * Math.cos(b1), ly2 = cy + r * Math.sin(b1)
  const ex2 = ax + r * Math.cos(b2), ey2 = cy + r * Math.sin(b2)
  parts.push(dm902Arc(lx2, ly2, lx2 + 48, ly2 + 48, ex2 - 48, ey2 + 48, ex2, ey2, dm902c.teal, 2.2))
  parts.push(dm902Halo((ax + bx) / 2, cy + 78, '0', 12, dm902c.tealInk))
  parts.push(dm902Txt((ax + bx) / 2, cy + 100, 'entering A prints 0', 8.5, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902Rect(26, 306, 708, 64, 8, dm902c.panel2, 0.9, dm902c.amber, 1.8))
  parts.push(dm902Txt(380, 327, 'the Moore census: print on ENTRY — the start state prints before anything is read, then each state entered: |output| = |input| + 1', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 345, 'the arrows carry inputs only — the output map h(A) = 0, h(B) = 1 lives inside the circles; same two states, same transitions as the Mealy register', 9.5, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 362, 'the twin\u2019s run on 1010: the initial 0, then 0, 1, 1, 0 — tape 00110, five symbols for four inputs', 9.5, dm902c.mid, 'middle', '700'))
  return dm902Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the Moore twin's run on 1010: five prints for      */
/* four inputs, the tape 00110                                          */
/* ------------------------------------------------------------------ */
const dm902F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const word = '1010'
  const w = dm902MooreWalk(word) // prints 0, 0, 1, 1, 0 — tape 00110; states A, A, B, B, A
  parts.push(dm902Txt(380, 18, 'THE TWIN\u2019S RUN ON 1010 — FIVE PRINTS FOR FOUR INPUTS: THE TAPE 00110', 12, dm902c.ink, 'middle', '700'))
  const xs = [92, 242, 392, 542, 692], ny = 158, r = 23
  word.split('').forEach((ch, i) => {
    const mx = (xs[i] + xs[i + 1]) / 2
    parts.push(dm902Rect(mx - 15, 46, 30, 30, 6, dm902c.white, 1, dm902c.tealInk, 1.5))
    parts.push(dm902Txt(mx, 66, ch, 12, dm902c.tealInk, 'middle', '700'))
  })
  parts.push(dm902Txt(44, 66, 'input', 9.5, dm902c.tealInk, 'end', '700'))
  w.states.forEach((s, i) => {
    parts.push(dm902State(xs[i], ny, r, s, ''))
    if (i < word.length) {
      parts.push(dm902Arrow(xs[i] + r + 3, ny, xs[i + 1] - r - 5, ny, dm902c.ink, 2))
      parts.push(dm902Halo((xs[i] + xs[i + 1]) / 2, ny - 13, word[i], 11.5, dm902c.ink))
    }
  })
  parts.push(dm902Txt(44, ny + 5, 'walk', 9.5, dm902c.tealInk, 'end', '700'))
  w.prints.forEach((p, i) => {
    const hot = p === '1'
    parts.push(dm902Line(xs[i], ny + r + 2, xs[i], 212, dm902c.faint, 1.4, '2,3'))
    parts.push(dm902Rect(xs[i] - 15, 214, 30, 30, 6, hot ? dm902c.panel2 : dm902c.white, hot ? 0.95 : 1, hot ? dm902c.amber : dm902c.tealInk, hot ? 2 : 1.5))
    parts.push(dm902Txt(xs[i], 234, p, 12, hot ? dm902c.orange : dm902c.tealInk, 'middle', '700'))
  })
  parts.push(dm902Txt(44, 234, 'output', 9.5, dm902c.tealInk, 'end', '700'))
  parts.push(dm902Txt(92, 262, 'the initial print — before any input', 8, dm902c.mid, 'middle', '700'))
  parts.push(dm902Rect(26, 276, 708, 84, 8, dm902c.panel, 0.55, dm902c.sep, 1.6))
  parts.push(dm902Txt(380, 298, 'the tape 00110, read as it prints: the initial state\u2019s 0, then 0 on re-entering A, 1 on entering B, 1 on staying in B, 0 on returning to A', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 318, 'the twin announces the RUNNING PARITY — the parity of every prefix, the empty one included — where the Mealy register announces only the zeros that tip odd', 9.5, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 338, 'census: four inputs, five prints — |output| = |input| + 1, the +1 the initial state\u2019s own', 9.5, dm902c.mid, 'middle', '700'))
  return dm902Svg(760, 374, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the unit-delay register: the machine, and the      */
/* tapes with each bit echoed one step late                            */
/* ------------------------------------------------------------------ */
const dm902F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  const word = '1011'
  const w = dm902UnitWalk(word) // outs 0, 1, 0, 1 — tape 0101
  parts.push(dm902Txt(380, 20, 'THE UNIT-DELAY REGISTER — TWO STATES, ONE BIT OF MEMORY, 1011 IN AND 0101 OUT', 12, dm902c.ink, 'middle', '700'))
  // left panel — the machine
  parts.push(dm902Rect(24, 44, 336, 238, 10, dm902c.panel, 0.4, dm902c.sep, 1.6))
  parts.push(dm902Txt(192, 66, 'THE MACHINE — THE LAST BIT AS STATE', 10, dm902c.tealInk, 'middle', '700'))
  const sx = 108, tx = 276, my = 172, rr = 36
  parts.push(dm902Arrow(46, my, sx - rr - 5, my, dm902c.ink, 2))
  parts.push(dm902Txt(44, my - 12, 'start', 9, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902State(sx, my, rr, '0', 'last 0'))
  parts.push(dm902State(tx, my, rr, '1', 'last 1'))
  parts.push(dm902Loop(sx, my, rr, 46, dm902c.teal, 2.2, -90))
  parts.push(dm902Halo(sx, my - rr - 52, '0 / 0', 10.5, dm902c.tealInk))
  parts.push(dm902Loop(tx, my, rr, 46, dm902c.orange, 2.2, -90))
  parts.push(dm902Halo(tx, my - rr - 52, '1 / 1', 10.5, dm902c.orange))
  parts.push(dm902Arrow(sx + rr + 4, my - 9, tx - rr - 5, my - 9, dm902c.ink, 2))
  parts.push(dm902Halo((sx + tx) / 2, my - 21, '1 / 0', 10.5, dm902c.ink))
  parts.push(dm902Arrow(tx - rr - 4, my + 11, sx + rr + 5, my + 11, dm902c.orange, 2.2))
  parts.push(dm902Halo((sx + tx) / 2, my + 27, '0 / 1', 10.5, dm902c.orange))
  parts.push(dm902Txt(192, 266, 'print the remembered bit, then remember the new one', 8.5, dm902c.mid, 'middle'))
  // right panel — the tapes
  parts.push(dm902Rect(376, 44, 360, 238, 10, dm902c.panel, 0.4, dm902c.sep, 1.6))
  parts.push(dm902Txt(556, 66, 'THE TAPES — EACH BIT ONE STEP LATE', 10, dm902c.tealInk, 'middle', '700'))
  const inX = [414, 498, 582, 666]
  word.split('').forEach((b, i) => {
    parts.push(dm902Rect(inX[i] - 14, 88, 28, 28, 6, dm902c.white, 1, dm902c.tealInk, 1.5))
    parts.push(dm902Txt(inX[i], 107, b, 12, dm902c.tealInk, 'middle', '700'))
  })
  parts.push(dm902Txt(388, 107, 'in', 9.5, dm902c.tealInk, 'end', '700'))
  const outX = [456, 540, 624, 708]
  w.outs.forEach((o, i) => {
    parts.push(dm902Rect(outX[i] - 14, 176, 28, 28, 6, i === 0 ? dm902c.panel2 : dm902c.white, i === 0 ? 0.95 : 1, i === 0 ? dm902c.amber : dm902c.tealInk, i === 0 ? 2 : 1.5))
    parts.push(dm902Txt(outX[i], 195, o, 12, i === 0 ? dm902c.orange : dm902c.tealInk, 'middle', '700'))
  })
  parts.push(dm902Txt(388, 195, 'out', 9.5, dm902c.tealInk, 'end', '700'))
  for (let i = 0; i < 3; i++) {
    parts.push(dm902Arc(inX[i], 118, inX[i] + 6, 148, outX[i + 1] - 6, 148, outX[i + 1], 172, dm902c.faint, 1.6))
  }
  parts.push(dm902Dot(inX[0], 118, dm902c.faint, 3.5))
  parts.push(dm902Dot(inX[1], 118, dm902c.faint, 3.5))
  parts.push(dm902Dot(inX[2], 118, dm902c.faint, 3.5))
  parts.push(dm902Txt(452, 228, 'the leading 0 — the start state\u2019s memory', 8.5, dm902c.orange, 'middle', '700'))
  parts.push(dm902Txt(566, 250, 'each input bit echoed one step late; the last bit is still owed', 8.5, dm902c.mid, 'middle'))
  // the census strip
  parts.push(dm902Rect(24, 298, 712, 92, 8, dm902c.panel2, 0.9, dm902c.amber, 1.8))
  parts.push(dm902Txt(380, 320, 'the pinned run: 1011 in, 0101 out — the output at each step is the input bit one step earlier; the first output is 0, the convention for nothing-has-arrived-yet', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 340, 'census: four inputs, four outputs — a Mealy machine, |output| = |input|; the leading 0 is the FIRST transition\u2019s output, not an extra print', 9.5, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 360, 'two states = one bit of memory — exactly enough to remember the previous bit, and not one bit more', 9.5, dm902c.mid, 'middle'))
  return dm902Svg(760, 406, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the vending-machine register: coins in, change     */
/* out, credit levels as states (price 15 cents)                        */
/* ------------------------------------------------------------------ */
const dm902F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm902Txt(380, 18, 'THE VENDING-MACHINE REGISTER — COINS IN, CHANGE OUT, CREDIT AS STATE (PRICE 15 CENTS)', 11.5, dm902c.ink, 'middle', '700'))
  const c0x = 168, c0y = 268, c5x = 560, c5y = 128, cx0 = 560, cy0 = 408, r = 42
  parts.push(dm902Arrow(58, c0y, c0x - r - 6, c0y, dm902c.ink, 2.2))
  parts.push(dm902Txt(56, c0y - 13, 'start', 9.5, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902State(c0x, c0y, r, 'C0', '0\u00a2 credit', dm902c.mid, dm902c.ink, 16))
  parts.push(dm902State(c5x, c5y, r, 'C5', '5\u00a2 credit', dm902c.mid, dm902c.ink, 16))
  parts.push(dm902State(cx0, cy0, r, 'C10', '10\u00a2 credit', dm902c.mid, dm902c.ink, 15))
  // the C0–C5 band
  const dx01 = c5x - c0x, dy01 = c5y - c0y
  const d01 = Math.hypot(dx01, dy01)
  const u01x = dx01 / d01, u01y = dy01 / d01
  const p01x = -u01y, p01y = u01x
  const s1x = c0x + r * u01x + 16 * p01x, s1y = c0y + r * u01y + 16 * p01y
  const e1x = c5x - r * u01x + 16 * p01x, e1y = c5y - r * u01y + 16 * p01y
  parts.push(dm902Arrow(s1x, s1y, e1x, e1y, dm902c.teal, 2.2))
  parts.push(dm902Halo((s1x + e1x) / 2 + 30 * p01x, (s1y + e1y) / 2 + 30 * p01y, 'N / 0', 11, dm902c.tealInk))
  const s2x = c5x - r * u01x - 16 * p01x, s2y = c5y - r * u01y - 16 * p01y
  const e2x = c0x + r * u01x - 16 * p01x, e2y = c0y + r * u01y - 16 * p01y
  parts.push(dm902Arrow(s2x, s2y, e2x, e2y, dm902c.orange, 2.4))
  parts.push(dm902Halo((s2x + e2x) / 2 - 30 * p01x, (s2y + e2y) / 2 - 30 * p01y, 'D / X', 11, dm902c.orange))
  // the C0–C10 band
  const dx02 = cx0 - c0x, dy02 = cy0 - c0y
  const d02 = Math.hypot(dx02, dy02)
  const u02x = dx02 / d02, u02y = dy02 / d02
  const p02x = -u02y, p02y = u02x
  const s3x = c0x + r * u02x - 26 * p02x, s3y = c0y + r * u02y - 26 * p02y
  const e3x = cx0 - r * u02x - 26 * p02x, e3y = cy0 - r * u02y - 26 * p02y
  parts.push(dm902Arrow(s3x, s3y, e3x, e3y, dm902c.teal, 2.2))
  parts.push(dm902Halo((s3x + e3x) / 2 - 13 * p02x, (s3y + e3y) / 2 - 13 * p02y, 'D / 0', 11, dm902c.tealInk))
  // the two C10 → C0 returns: N / X (dispense) and D / X5 (dispense + nickel change)
  const ux = -u02x, uy = -u02y // C10 → C0 direction
  const mk = (off: number, labOff: number, lab: string, color: string): void => {
    const a1x = cx0 + r * ux + off * p02x, a1y = cy0 + r * uy + off * p02y
    const a2x = c0x - r * ux + off * p02x, a2y = c0y - r * uy + off * p02y
    parts.push(dm902Arrow(a1x, a1y, a2x, a2y, color, 2.4))
    parts.push(dm902Halo((a1x + a2x) / 2 + labOff * p02x, (a1y + a2y) / 2 + labOff * p02y, lab, 11, color))
  }
  mk(10, 24, 'N / X', dm902c.orange)
  mk(30, 46, 'D / X5', dm902c.red)
  // C5 → C10, bowed into the middle
  const s5x = c5x + r * Math.cos(2.0), s5y = c5y + r * Math.sin(2.0)
  const e5x = cx0 + r * Math.cos(-2.0), e5y = cy0 + r * Math.sin(-2.0)
  parts.push(dm902Arc(s5x, s5y, s5x - 50, s5y + 56, e5x - 50, e5y - 56, e5x, e5y, dm902c.teal, 2.2))
  parts.push(dm902Halo(488, 272, 'N / 0', 11, dm902c.tealInk))
  // the legend strip
  parts.push(dm902Rect(24, 458, 712, 46, 8, dm902c.panel2, 0.9, dm902c.amber, 1.8))
  parts.push(dm902Txt(380, 477, 'inputs: N = a nickel (5 cents), D = a dime (10 cents) · outputs: 0 = silence, X = dispense the 15-cent drink, X5 = dispense and return a nickel in change (20 cents inserted)', 9, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 495, 'the census: three circles, six arrows, each labelled coin / action — the states are CREDIT LEVELS, and every coin is answered: a Mealy transducer, coins in, change out', 9, dm902c.tealInk, 'middle'))
  return dm902Svg(760, 514, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the Mealy-versus-Moore comparison panel            */
/* ------------------------------------------------------------------ */
const dm902F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm902Txt(380, 18, 'MEALY VERSUS MOORE — WHERE THE OUTPUT LIVES', 12.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Rect(24, 34, 352, 326, 10, dm902c.panel, 0.4, dm902c.sep, 1.6))
  parts.push(dm902Rect(384, 34, 352, 326, 10, dm902c.panel, 0.4, dm902c.sep, 1.6))
  parts.push(dm902Txt(200, 56, 'MEALY — OUTPUT ON TRANSITIONS', 10.5, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902Txt(560, 56, 'MOORE — OUTPUT ON STATES', 10.5, dm902c.tealInk, 'middle', '700'))
  // the mini diagrams
  parts.push(dm902State(120, 112, 22, 's', ''))
  parts.push(dm902State(280, 112, 22, 't', ''))
  parts.push(dm902Arrow(146, 112, 254, 112, dm902c.orange, 2.2))
  parts.push(dm902Halo(200, 99, 'a / g(s, a)', 10, dm902c.orange))
  parts.push(dm902State(486, 112, 26, 's', ''))
  parts.push(dm902Txt(486, 134, 'out h(s)', 8.5, dm902c.orange, 'middle', '700'))
  parts.push(dm902Arrow(604, 112, 516, 112, dm902c.ink, 2))
  parts.push(dm902Halo(560, 99, 'a', 10, dm902c.ink))
  const row = (y: number, left: string, right: string, size = 9): void => {
    parts.push(dm902Txt(200, y, left, size, dm902c.ink, 'middle', '700'))
    parts.push(dm902Txt(560, y, right, size, dm902c.ink, 'middle', '700'))
  }
  row(168, 'prints once per input symbol,', 'prints on ENTRY — the initial state')
  row(182, 'never before the first, never after the last', 'prints before anything is read')
  parts.push(dm902Txt(200, 214, '|output| = |input|', 11, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902Txt(560, 214, '|output| = |input| + 1', 11, dm902c.tealInk, 'middle', '700'))
  row(244, 'the register on 1010: tape 0100,', 'the twin on 1010: tape 00110 —')
  row(258, 'four symbols, ends in A', 'five symbols: the initial 0, then 0, 1, 1, 0')
  row(288, 'Moore into Mealy: the SAME states,', 'Mealy into Moore: states (s, o) — at most')
  row(302, 'g(s, a) = h(f(s, a)); the tape drops', '|S| × |O| of them; the tape gains')
  row(316, 'its leading symbol', 'one chosen leading symbol')
  parts.push(dm902Rect(24, 376, 712, 42, 8, dm902c.panel2, 0.9, dm902c.amber, 1.8))
  parts.push(dm902Txt(380, 394, 'either form simulates the other with a bounded state change — identity in one direction, a factor of the output alphabet in the other', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 410, 'the two tapes differ by exactly one leading symbol — the same functions either way; the costume is engineering, not mathematics', 9.5, dm902c.tealInk, 'middle'))
  return dm902Svg(760, 430, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a new input, 0110, traced on the pinned        */
/* register (the exercise walk with its output tape)                   */
/* ------------------------------------------------------------------ */
const dm902S1 = (): string => {
  const word = '0110'
  const w = dm902MealyWalk(word) // states A, B, B, B, A; outs 1, 0, 0, 0; tape 1000
  const parts: string[] = []
  parts.push(dm902Txt(380, 16, 'THE NEW INPUT 0110 ON THE PINNED REGISTER — TAPE 1000, ENDS EVEN (A)', 11.5, dm902c.ink, 'middle', '700'))
  const xs = [88, 232, 376, 520, 664], ny = 116, r = 20
  w.states.forEach((s, i) => {
    parts.push(dm902State(xs[i], ny, r, s, ''))
    if (i < w.outs.length) {
      const hot = w.outs[i] === '1'
      parts.push(dm902Arrow(xs[i] + r + 3, ny, xs[i + 1] - r - 5, ny, hot ? dm902c.orange : dm902c.ink, hot ? 2.6 : 2))
      parts.push(dm902Halo((xs[i] + xs[i + 1]) / 2, ny - 12, word[i] + ' / ' + w.outs[i], 10.5, hot ? dm902c.orange : dm902c.ink))
    }
  })
  w.outs.forEach((o, i) => {
    const mx = (xs[i] + xs[i + 1]) / 2
    const hot = o === '1'
    parts.push(dm902Rect(mx - 14, 158, 28, 28, 6, hot ? dm902c.panel2 : dm902c.white, hot ? 0.95 : 1, hot ? dm902c.amber : dm902c.tealInk, hot ? 2 : 1.4))
    parts.push(dm902Txt(mx, 177, o, 11.5, hot ? dm902c.orange : dm902c.tealInk, 'middle', '700'))
  })
  parts.push(dm902Rect(24, 204, 712, 74, 8, dm902c.panel, 0.55, dm902c.sep, 1.6))
  parts.push(dm902Txt(380, 226, 'the walk: 0: A → B, out 1 · 1: B → B, out 0 · 1: B → B, out 0 · 0: B → A, out 0 — the lone 1 lands on the first 0', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 246, 'output tape 1000, final state A — two 0s, even — the parity invariant checked at every step', 9.5, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 264, 'census: 4 inputs, 4 outputs — the Mealy register answers symbol for symbol', 9.5, dm902c.mid, 'middle', '700'))
  return dm902Svg(760, 290,
    'The new input 0110 traced on the pinned Mealy register',
    'A five-node walk diagram: states A, B, B, B, A joined by four arrows labelled 0 slash 1, 1 slash 0, 1 slash 0 and 0 slash 0, with the first arrow and its output highlighted orange; the output tape 1000 beneath, its leading 1 highlighted; a strip notes the final state A — two 0s, even — and the Mealy census of four outputs for four inputs.',
    parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the three-state third-1 machine, read and      */
/* traced on 110111                                                     */
/* ------------------------------------------------------------------ */
const dm902S2 = (): string => {
  const word = '110111'
  let cur = 'P0'
  const states = [cur]
  const outs: string[] = []
  for (const ch of word) {
    const entry = dm902Third[cur][ch]
    cur = entry[0]
    outs.push(String(entry[1]))
    states.push(cur)
  }
  const parts: string[] = []
  parts.push(dm902Txt(380, 16, 'THE THIRD-1 MACHINE — THREE STATES, OUTPUT 1 ON EVERY THIRD 1', 11.5, dm902c.ink, 'middle', '700'))
  const px = [140, 380, 620], py = 118, r = 26
  px.forEach((x, i) => {
    parts.push(dm902State(x, py, r, 'P' + i, i === 0 ? 'count ≡ 0' : (i === 1 ? 'count ≡ 1' : 'count ≡ 2')))
    parts.push(dm902Loop(x, py, r, 36, dm902c.teal, 2, -90))
    parts.push(dm902Halo(x, py - r - 42, '0 / 0', 9.5, dm902c.tealInk))
  })
  parts.push(dm902Arrow(px[0] + r + 4, py, px[1] - r - 5, py, dm902c.teal, 2.2))
  parts.push(dm902Halo((px[0] + px[1]) / 2, py - 12, '1 / 0', 10.5, dm902c.tealInk))
  parts.push(dm902Arrow(px[1] + r + 4, py, px[2] - r - 5, py, dm902c.teal, 2.2))
  parts.push(dm902Halo((px[1] + px[2]) / 2, py - 12, '1 / 0', 10.5, dm902c.tealInk))
  parts.push(dm902Arc(px[2], py + r + 2, px[2] - 60, py + 98, px[0] + 60, py + 98, px[0], py + r + 2, dm902c.orange, 2.6))
  parts.push(dm902Halo(380, 218, '1 / 1', 11.5, dm902c.orange))
  const line = word.split('').map((ch, i) => ch + ': ' + states[i] + ' → ' + states[i + 1] + ', out ' + outs[i]).join('  ·  ')
  parts.push(dm902Rect(24, 246, 712, 84, 8, dm902c.panel, 0.55, dm902c.sep, 1.6))
  parts.push(dm902Txt(380, 268, 'the run 110111: ' + line, 8.6, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 290, 'output tape ' + outs.join('') + ', final state ' + states[states.length - 1] + ' — the 0s are ignored (self-loops); the 1s are counted mod 3, and every third 1 prints', 9, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 310, 'a three-state Mealy machine — three circles, six arrows in the diagram census, one arrow per state per input symbol', 9, dm902c.mid, 'middle'))
  return dm902Svg(760, 346,
    'The three-state third-1 machine and its run on 110111',
    'A diagram with three states P0, P1, P2 in a row, each with a silent 0 self-loop above; arrows labelled 1 slash 0 from P0 to P1 and P1 to P2; a long orange return arc from P2 to P0 labelled 1 slash 1. Beneath, the run 110111 is written out transition by transition: outputs 000100, final state P2 — the machine counts 1s modulo 3 and prints on every third 1.',
    parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the Moore-form conversion of the one-state     */
/* complementer: one Mealy state becomes three Moore states             */
/* ------------------------------------------------------------------ */
const dm902S3 = (): string => {
  const parts: string[] = []
  parts.push(dm902Txt(380, 16, 'THE COMPLEMENTER CONVERTED — ONE MEALY STATE, THREE MOORE STATES', 11.5, dm902c.ink, 'middle', '700'))
  // left — the Mealy complementer
  parts.push(dm902Rect(24, 32, 336, 296, 10, dm902c.panel, 0.4, dm902c.sep, 1.6))
  parts.push(dm902Txt(192, 54, 'MEALY — ONE STATE', 10, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902State(192, 172, 40, 'S', 'the gate state'))
  parts.push(dm902Loop(192, 172, 40, 44, dm902c.orange, 2.2, 180))
  parts.push(dm902Halo(102, 176, '0 / 1', 10.5, dm902c.orange, 'end'))
  parts.push(dm902Loop(192, 172, 40, 44, dm902c.teal, 2.2, 0))
  parts.push(dm902Halo(284, 176, '1 / 0', 10.5, dm902c.tealInk, 'start'))
  parts.push(dm902Txt(192, 244, 'out = NOT in — the memoryless', 9, dm902c.ink, 'middle'))
  parts.push(dm902Txt(192, 258, 'bitwise complementer', 9, dm902c.ink, 'middle'))
  parts.push(dm902Txt(192, 292, 'on 101: tape 010 — three symbols', 9.5, dm902c.mid, 'middle', '700'))
  // right — the Moore form
  parts.push(dm902Rect(384, 32, 352, 296, 10, dm902c.panel, 0.4, dm902c.sep, 1.6))
  parts.push(dm902Txt(560, 54, 'MOORE — THREE STATES', 10, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902State(456, 100, 26, 'C', 'out 0', dm902c.tealInk, dm902c.ink, 15))
  parts.push(dm902State(456, 240, 28, 'M0', 'out 1', dm902c.orange, dm902c.ink, 15))
  parts.push(dm902State(664, 170, 28, 'M1', 'out 0', dm902c.tealInk, dm902c.ink, 15))
  parts.push(dm902Arrow(456, 128, 456, 210, dm902c.ink, 2))
  parts.push(dm902Txt(444, 174, '0', 10, dm902c.ink, 'middle', '700'))
  parts.push(dm902Arrow(480, 108, 636, 162, dm902c.ink, 2))
  parts.push(dm902Halo(552, 122, '1', 10, dm902c.ink))
  parts.push(dm902Arrow(486, 226, 634, 182, dm902c.teal, 2))
  parts.push(dm902Halo(558, 196, '1', 10, dm902c.tealInk))
  parts.push(dm902Arrow(630, 192, 488, 248, dm902c.teal, 2))
  parts.push(dm902Halo(566, 232, '0', 10, dm902c.tealInk))
  parts.push(dm902Loop(456, 240, 28, 34, dm902c.teal, 2, 135))
  parts.push(dm902Txt(406, 286, '0', 9.5, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902Loop(664, 170, 28, 34, dm902c.teal, 2, 0))
  parts.push(dm902Txt(722, 174, '1', 9.5, dm902c.tealInk, 'middle', '700'))
  parts.push(dm902Txt(560, 292, 'on 101: tape 0010 — the start\u2019s 0, then the same 010', 9, dm902c.mid, 'middle', '700'))
  // the strip
  parts.push(dm902Rect(24, 344, 712, 68, 8, dm902c.panel2, 0.9, dm902c.amber, 1.8))
  parts.push(dm902Txt(380, 366, 'the blow-up: 1 Mealy state becomes 3 Moore states — the pair (state, incoming output) construction, bounded by |S| × |O| plus the start convention', 9.5, dm902c.ink, 'middle', '700'))
  parts.push(dm902Txt(380, 386, 'the two tapes differ by exactly the one leading symbol — the census pair |output| = |input| and |output| = |input| + 1 witnessed on one input', 9.5, dm902c.tealInk, 'middle'))
  parts.push(dm902Txt(380, 404, 'the conversion\u2019s cost: the Moore machine must REMEMBER what it is about to print — memory is the price of moving the output\u2019s home', 9.5, dm902c.mid, 'middle'))
  return dm902Svg(760, 424,
    'The one-state Mealy complementer and its three-state Moore form',
    'Left panel: a single Mealy state S with two self-loops — 0 slash 1 on the left in orange, 1 slash 0 on the right — the memoryless bitwise complementer, printing 010 on the input 101. Right panel: the Moore form with three states — the start C printing 0, M0 printing 1 (entered after a 0), M1 printing 0 (entered after a 1) — with transitions C on 0 to M0, C on 1 to M1, M0 on 0 to itself, M0 on 1 to M1, M1 on 0 to M0, M1 on 1 to itself; it prints 0010 on 101. A strip states the state blow-up 1 to 3 and the one-leading-symbol tape difference.',
    parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 9.2 — finite-state machines with output */
/* ------------------------------------------------------------------ */
export const lessonDm902: Lesson = {
  id: 'dm-finite-state-machines-with-output',
  number: '9.2',
  title: 'Finite-State Machines with Output',
  concepts: [
    'the finite-state machine as a transducer',
    'Mealy machines — output on transitions',
    'Moore machines — output on states',
    'the state diagram',
    'the unit-delay register',
    'the vending-machine register',
  ],
  objectives: [
    'Define the finite-state machine with output as a five-part transducer — states, input alphabet, output alphabet, transition function, output function — and trace a string in becoming a string out, with the Mealy and Moore output-length censuses priced.',
    'Run the pinned two-state Mealy register — A even, B odd, output 1 exactly on the transition into odd — through the engine-verified runs 0, 1010 and 1001000, and read its state diagram: two circles, four labelled arrows.',
    'Distinguish the Moore machine — output on states, printed on entry — from the Mealy machine, run the Moore twin on 1010 to meet the census |output| = |input| + 1, and convert either form into the other.',
    'Build the unit-delay register — two states, one bit of memory, 1011 in and 0101 out — and argue why finitely many states can delay any fixed number of steps yet never remember an unbounded past.',
    'Read the vending-machine register — coins in, change out, credit levels as states — and census the model family: elevator controllers, traffic lights, protocol handlers, each a finite-state transducer with an output tape.',
    'State the honest boundary — output machines compute functions, not languages; recognition is lesson 9.3\u2019s business — and price the GATE CS trace-the-machine items with the pinned runs and the Mealy/Moore distinction.',
  ],
  prerequisites: ['dm-languages-and-grammars', 'dm-gates-and-combinational-circuits'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The ninth chapter turns from strings to the machines that read them. Lesson 9.1 built the language side of the meeting: alphabets, grammars, derivations, the Chomsky hierarchy, with the grammar\u2013automaton bridge named at every storey and left deliberately uncrossed. This lesson crosses it and builds the book\u2019s first machine \u2014 not yet a recognizer, but a TRANSDUCER: a finite-state machine with output, a device that reads an input string one symbol at a time and answers with an output string, symbol for symbol, never pausing and never guessing. The idea deserves its own gate, because a machine that only answers \u2014 a vending machine, a lift controller, a serial-line register \u2014 is the oldest machine species in engineering practice, older than the stored-program computer and still counting coins and dispensing change in every corridor of the world. The chapter\u2019s positioning contract stands behind the seat, stated once and honoured throughout: Theory of Computation owns the Turing ground and the proofs about unbounded machines, named forward and never re-taught; Mathematical Logic owns computability; Digital Logic Design owns the hardware depth \u2014 the flip-flop, the timing diagram, the sequential circuit \u2014 named here as the mirror and built there; and this chapter owns the discrete meeting: the finite-state machines themselves, in both costumes, with the output machines of this lesson first and the recognizers of 9.3 after. Every number in the prose was pinned by the engine before a word of it was written: the two-state register and its three runs \u2014 the input 0 giving state B and the output 1; the input 1010 giving state A and the output tape 0100; the input 1001000 giving state B and the tape 0100101; the Moore twin answering 00110 where the Mealy register answers 0100; the unit-delay register turning 1011 into 0101; and the two censuses \u2014 $|\\text{output}| = |\\text{input}|$ for Mealy, $|\\text{output}| = |\\text{input}| + 1$ for Moore \u2014 that price every machine in the lesson.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every run in them was executed by the engine before the prose existed. First, the machine as a transducer: the five-part definition \u2014 states, input alphabet, output alphabet, transition function, output function \u2014 the census of how a string in becomes a string out, and the hardware mirror: chapter 8\u2019s gates were memoryless, and the one new ingredient a finite-state machine adds is memory \u2014 one bit of it in the pinned register, with the flip-flop of Digital Logic Design standing behind the circle. Second, the Mealy machine: output on transitions; the pinned register introduced, tabled and drawn; its three runs traced transition by transition; and the state-diagram census \u2014 two circles, four arrows, every arrow labelled with its in/out pair. Third, the Moore machine: output on states, printed on entry; the same register in Moore costume with the twin\u2019s 00110 set against the Mealy\u2019s 0100; and the conversion theorem \u2014 either form simulates the other with a bounded state change. Fourth, the unit-delay register: the one-bit-memory application that turns 1011 into 0101, and the honest wall \u2014 finitely many states can delay any fixed number of steps and can never remember an unbounded past. Fifth, the vending machine and the model census: coins in, change out, credit levels as states \u2014 and the honest door: output machines compute functions, not languages; recognition is 9.3\u2019s business. Sixth, the exam shape and the chapter arc.',
    },
    /* -------------------------------------------------------------- */
    /* 1. THE MACHINE AS A TRANSDUCER                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Machine as a Transducer' },
    {
      kind: 'para',
      text: 'Begin with what chapter 8 already built, because the new machine is exactly one ingredient away from it. Lesson 8.2\u2019s combinational circuits \u2014 the gates AND, OR and NOT, the half adder, the multiplexer \u2014 are MEMORYLESS: at every instant the outputs are a function of the present inputs alone, and the circuit holds nothing. Feed a combinational circuit the same inputs twice and it answers the same way twice; it has no past, only a present. Lesson 9.1 built the other half of the stage: strings, alphabets, grammars \u2014 the objects a machine reads, and the hierarchy that classifies the languages they generate. A finite-state machine with output joins the two. It is a gate network PLUS memory: a finite collection of states, one of them the start, and a rule that reads the input string one symbol at a time, moving between states and printing output symbols as it goes. The memory is the whole difference. Because the machine remembers a summary of what it has read, its answer can depend on the past, not only on the present \u2014 a gate cannot count anything, and the two-state register of this lesson counts. And the memory is FINITE \u2014 a fixed, finite set of states, chosen when the machine is built and never grown \u2014 which is exactly what makes the model honest, tabulated, and, as lesson 9.3 will prove, limited in a way the Turing machine is not.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Finite-state machine with output (a transducer)',
      text: 'A FINITE-STATE MACHINE WITH OUTPUT is a five-part object $M = (S, I, O, f, g, s_0)$: a finite set $S$ of STATES, one of which is the START STATE $s_0$; an INPUT ALPHABET $I$, the finite symbol set the machine reads; an OUTPUT ALPHABET $O$, the finite symbol set the machine prints; a TRANSITION FUNCTION $f : S \\times I \\to S$, naming the next state for every state\u2013symbol pair; and an OUTPUT FUNCTION $g$, whose placement is the whole subject of the next two sections \u2014 on the transitions (Mealy) or on the states (Moore). Thus the machine is a TRANSDUCER: it eats a string over $I$ and produces a string over $O$ \u2014 string in, string out \u2014 and the two functions together fix the output string and the final state for every input string completely. The machine has no accepting states and no verdict: it answers, which is a different job from deciding, and lesson 9.3 owns the difference.',
    },
    {
      kind: 'para',
      text: 'State the census before either machine appears, because it prices everything downstream. The question is exact: on an input string of length $m$, how many output symbols does the machine print? The answer depends on where the output function lives, and there are exactly two homes. If $g$ lives on the TRANSITIONS \u2014 $g : S \\times I \\to O$, one output symbol printed per input symbol read \u2014 the machine is a MEALY machine, and the census is $|\\text{output}| = |\\text{input}|$: an input of length $m$ yields an output of length $m$, the machine answering every symbol it reads, never pausing and never printing unsolicited. If $g$ lives on the STATES \u2014 $g : S \\to O$, one output symbol per state, printed on ENTRY \u2014 the machine is a MOORE machine, and the census is $|\\text{output}| = |\\text{input}| + 1$: the machine prints the initial state\u2019s output BEFORE reading anything, then one output per symbol read, so the tape runs one symbol longer than the input. Both censuses are engine-pinned, both are honoured by every figure in this lesson, and the pair is the first thing an examiner asks about any machine with output \u2014 asked about an input of length 7, a Mealy machine prints 7 symbols and a Moore machine prints 8, and the difference is always and only the initial state\u2019s own print.',
    },
    {
      kind: 'algorithm',
      title: 'Trace a finite-state machine with output (either form)',
      lines: [
        { code: 'state := the start state;  tape := empty', note: 'the run begins before the first symbol is read' },
        { code: 'for each input symbol a, left to right:', note: 'one pass \u2014 the machine never re-reads, never backs up' },
        { code: '    next := f(state, a)', note: 'the transition function names the destination' },
        { code: '    append g(state, a) to tape   (Mealy)', note: 'the Mealy form prints on the transition \u2014 what the pair (state, a) says' },
        { code: '    append g(next) to tape      (Moore)', note: 'the Moore form prints on entry \u2014 what the state being entered says' },
        { code: '    state := next', note: 'the memory updates; the past symbol is gone forever' },
        { code: 'return tape and the final state', note: 'a transducer answers with BOTH \u2014 the output string and where it stands' },
      ],
      note: 'On an input of length m the loop runs m times: m table lookups, and m prints for a Mealy machine \u2014 the census |output| = |input| executed as code. A Moore machine performs the same loop plus one print before it, the initial state\u2019s own: m + 1 prints, the census |output| = |input| + 1. The two branches of line 4 are the entire difference between the two costumes; everything else is shared.',
    },
    {
      kind: 'para',
      text: 'The hardware mirror deserves its own paragraph, because it is the bridge back to chapter 8 and the door into Digital Logic Design. In that shelf\u2019s register, the FLIP-FLOP is the element that holds one bit across a clock tick; a machine built with $k$ flip-flops has at most $2^k$ reachable states \u2014 the stored bits ARE the state \u2014 and every finite-state machine of this chapter can be built exactly that way: a combinational gate network (lesson 8.2\u2019s silicon) computing the next-state logic and the output logic from the inputs and the stored bits, feeding the flip-flops and reading them back each tick. That object is the SEQUENTIAL CIRCUIT, and the correspondence is exact, piece by piece: the state set $S$ is the set of bit patterns the flip-flops can hold; the transition function $f$ is the network\u2019s next-value logic; the output function $g$ is its output logic \u2014 on the transitions for a Mealy-built circuit, registered on the state for a Moore-built one. The pinned register of this lesson has two states, which is one flip-flop, one bit of memory: the smallest honest machine that can count anything at all. Digital Logic Design owns the timing, the clocks, the hazards and the silicon; this chapter owns the mathematics of the machine itself. The mirror is named here; the depth is theirs.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One bit of memory \u2014 the whole difference',
      text: 'A GATE NETWORK ALONE CANNOT COUNT. Chapter 8\u2019s circuits answer from the present inputs only: however many 0s have arrived, an AND gate\u2019s output at this instant depends on this instant\u2019s inputs alone. Add ONE BIT of memory \u2014 one flip-flop, two states \u2014 and the machine can tell odd from even, first from third, arrived from not-yet-arrived: the pinned register of this lesson is exactly one bit, and it is already a counter. THE STATE IS A SUMMARY OF THE PAST, written in the smallest alphabet that can express it: not the whole past \u2014 just the part the future needs. The parity of the 0s seen so far is one bit; the credit level of a vending machine is a few bits; the current floor of a lift is a few more. The finiteness is the honesty: a finite memory holds only finitely many summaries, and lesson 9.3\u2019s wall \u2014 some languages need unboundedly many \u2014 is already visible in this one design fact, previewed in section four.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE MEALY MACHINE                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Mealy Machine' },
    {
      kind: 'para',
      text: 'The first home for the output function is the transition itself: $g : S \\times I \\to O$. Reading the symbol $a$ in state $s$, the machine moves to $f(s, a)$ AND prints $g(s, a)$ \u2014 the move and the answer happen together, one output per input symbol, never a print before the first input and never one after the last. This is the MEALY machine, named for George Mealy and drawn in Figure F1 below. It is the form engineering reaches for by default, for a reason the vending machine of section five will make concrete: the answer can depend on the coin being inserted right now, not only on the credit already banked \u2014 input and state cooperate in the print. The cost of that cooperation is bookkeeping only: because $g$ reads the pair $(s, a)$, a Mealy diagram must label every arrow with TWO things \u2014 the input that triggers it and the output it prints \u2014 and the census is exact: $|\\text{output}| = |\\text{input}|$, symbol for symbol, the machine answering everything it is asked and volunteering nothing.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Mealy machine (output on transitions)',
      text: 'A MEALY MACHINE is a finite-state machine with output $M = (S, I, O, f, g, s_0)$ whose output function sits on the transitions: $g : S \\times I \\to O$. On reading $a$ in state $s$ the machine prints $g(s, a)$ and moves to $f(s, a)$. Thus an input string $a_1 a_2 \\cdots a_m$ produces EXACTLY $m$ output symbols \u2014 $|\\text{output}| = |\\text{input}|$, the Mealy census \u2014 one print per input symbol, the machine never pausing, never printing early and never printing after the tape runs out. The output can depend on both where the machine stands and what it is reading \u2014 the defining strength of the form, and the reason its state-diagram arrows carry the pair in / out.',
    },
    {
      kind: 'para',
      text: 'Here is the register the engine pinned for this lesson, and every number about it in this book is the engine\u2019s output, not a hand-drawn claim. Two states: $A$ \u2014 an even number of 0s has been seen so far \u2014 and $B$ \u2014 an odd number. Input alphabet $\\{0, 1\\}$; output alphabet $\\{0, 1\\}$; start state $A$, because the empty string has seen zero 0s and zero is even. The four entries of the table: on input 0 from $A$, go to $B$ and print 1; on input 1 from $A$, stay in $A$ and print 0; on input 0 from $B$, return to $A$ and print 0; on input 1 from $B$, stay in $B$ and print 0. Read the output column before any run is traced: the single 1 in the machine\u2019s entire table is the transition INTO the odd state \u2014 a 0 arriving while the count so far is even, tipping it odd. Everything else \u2014 both 1-entries, and the 0 that returns odd to even \u2014 prints 0. The machine is a parity counter for the symbol 0 that announces, on its output tape, exactly the zeros that tip the count odd. Table 1 lays the four entries out; the state diagram of Figure F1 wears the same machine as a picture.',
    },
    {
      kind: 'table',
      caption: 'The pinned Mealy register as a table \u2014 two states, two input symbols, four entries: the complete definition, engine-verified. The output column carries a single 1: the transition into the odd state. In the engine\u2019s own form, (A, 0) maps to the pair (B, 1); (A, 1) to (A, 0); (B, 0) to (A, 0); (B, 1) to (B, 0).',
      head: ['state (meaning)', 'input', 'next state', 'output'],
      rows: [
        ['$A$ \u2014 even number of 0s seen (start)', '$0$', '$B$', '$1$ \u2014 the transition into odd'],
        ['$A$ \u2014 even number of 0s seen', '$1$', '$A$', '$0$'],
        ['$B$ \u2014 odd number of 0s seen', '$0$', '$A$', '$0$'],
        ['$B$ \u2014 odd number of 0s seen', '$1$', '$B$', '$0$'],
      ],
    },
    {
      kind: 'para',
      text: 'Draw the machine, and count what you have drawn \u2014 the census is the discipline. Every state is a circle: two circles. Every state\u2013symbol pair is an arrow \u2014 two states, two input symbols, four arrows \u2014 and a pair whose two ends coincide is a self-loop, an arrow that leaves a state and returns to it. Every arrow is labelled with its pair IN / OUT: the input that triggers it and the output it prints, written together, slash between. That is the STATE-DIAGRAM CENSUS, engine-pinned for this register: two circles, four arrows, each arrow labelled in / out. The diagram is not a decoration of the table \u2014 it IS the machine, complete, and an engineer can trace it with a finger: put the finger on the start circle, walk the arrows as the input symbols arrive, and read off the printed output at every step. Figure F1 draws the pinned register; read the orange arrow first, because it is the machine\u2019s only 1-output \u2014 the arrow from the even circle to the odd circle, labelled 0 / 1: the transition into odd.',
    },
    {
      kind: 'figure',
      caption: 'The pinned Mealy register\u2019s state diagram \u2014 the state-diagram census on display: two circles, four arrows, every arrow labelled with its pair in / out. State $A$ (even number of 0s seen, the start) and state $B$ (odd); the two self-loops carry 1 / 0; the return from $B$ to $A$ carries 0 / 0; and the orange arc from $A$ to $B$ carries 0 / 1 \u2014 the machine\u2019s single 1-output, the transition INTO odd. Beneath: the engine\u2019s three pinned runs \u2014 0 gives $B$ / 1; 1010 gives $A$ / 0100; 1001000 gives $B$ / 0100101.',
      svg: dm902F1(
        'The pinned Mealy register: two circles A and B, four labelled arrows \u2014 the state-diagram census',
        'A state diagram with two circles: A, marked even 0s, with a start arrow entering it and a self-loop labelled 1 slash 0; B, marked odd 0s, with a self-loop labelled 1 slash 0. An orange arc from A to B labelled 0 slash 1 \u2014 the machine\u2019s only 1-output \u2014 and a return arc from B to A labelled 0 slash 0. A strip beneath states the census: two circles, four arrows, one per state per input symbol, every arrow labelled in slash out; the states\u2019 meanings; and the three engine-verified runs \u2014 0 gives B with output 1, 1010 gives A with tape 0100, 1001000 gives B with tape 0100101.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'George H. Mealy \u2014 Bell Labs, 1955',
      text: 'GEORGE H. MEALY, an engineer at Bell Laboratories, published \u201cA Method for Synthesizing Sequential Circuits\u201d in the Bell System Technical Journal in 1955, and the machine with output on transitions has carried his name ever since. The setting is the one this lesson keeps meeting: switching circuits that must remember \u2014 telephone logic, exchanges, control units \u2014 and the paper\u2019s contribution was to make the STATE the object of design: specify the machine as states, inputs, outputs and a transition table, then synthesize the circuit from the specification. Mealy\u2019s name attaches to the form whose output function reads the state AND the input together \u2014 $g : S \\times I \\to O$ \u2014 the placement that lets the answer respond to the coin being inserted right now. The historical irony is gentle: the 1955 paper belongs to circuit synthesis, and the machine it named now lives mostly in the mathematics of computation \u2014 this chapter\u2019s register \u2014 with Digital Logic Design keeping the original hardware ground, named forward.',
    },
    {
      kind: 'para',
      text: 'Run the machine on the shortest input that does anything at all: the string 0. Start in $A$; read the 0; the table\u2019s first entry fires \u2014 move to $B$ and print 1. The run is over after one transition: one input symbol, one output symbol, final state $B$, output tape 1. The machine has been asked, in effect, \u201cis the number of 0s odd?\u201d and has answered with a 1 \u2014 and the answer was printed ON the very transition that made it true, which is the Mealy form\u2019s signature economy: no separate step to announce the new parity, the move and the announcement are one event. Contrast the empty string: no symbols, no transitions, no output at all \u2014 the Mealy machine prints nothing until something is read, the tape is empty, and the state is still $A$. Even this tiny run already shows the census at work \u2014 $|\\text{output}| = |\\text{input}|$ holds at $m = 1$ because one input fired one transition fired one print \u2014 and it shows the register\u2019s meaning: the tape 1 says \u201cthis zero tipped the count odd\u201d.',
    },
    {
      kind: 'example',
      title: 'Illustration \u2014 the three shortest runs',
      steps: [
        'Take the run 0: start in $A$; the 0 is read; move to $B$, print 1 \u2014 final state $B$, output tape 1.',
        'Take the run 00: the first 0 moves $A \\to B$ printing 1; the second 0 moves $B \\to A$ printing 0 \u2014 final state $A$, tape 10.',
        'Take the run 000: $A \\to B$ printing 1, $B \\to A$ printing 0, $A \\to B$ printing 1 again \u2014 final state $B$, tape 101.',
        'Now read the three tapes side by side \u2014 1, 10, 101: the 1s sit exactly on the odd-numbered 0s, the first and the third, and every other position prints 0.',
        'Hence the register\u2019s meaning in one line: a parity counter for the symbol 0, announcing on its output tape exactly the zeros that tip the count odd \u2014 the 1st, 3rd, 5th, and so on.',
      ],
      answer: '0 gives final state B with tape 1; 00 gives A with tape 10; 000 gives B with tape 101 \u2014 1 exactly on the odd-numbered 0s.',
    },
    {
      kind: 'para',
      text: 'Now the engine\u2019s second pinned run, the one worth writing out in full because it exercises three of the four arrows and shows the self-loop doing its job. The input is 1010: two 1s, two 0s, interleaved. Transition by transition: the 1 is read in state $A$ \u2014 the entry $(A, 1)$ fires: $A \\to A$, output 0 (the self-loop, silent). The 0 is read in state $A$ \u2014 the entry $(A, 0)$ fires: $A \\to B$, output 1 \u2014 the tipping transition, the machine\u2019s only 1-output, announcing the first zero. The 1 is read in state $B$ \u2014 the entry $(B, 1)$ fires: $B \\to B$, output 0 (the second self-loop, equally silent). The 0 is read in state $B$ \u2014 the entry $(B, 0)$ fires: $B \\to A$, output 0 \u2014 the count returns to even, and the machine says nothing about it. The output tape reads 0100 and the final state is $A$: two 0s seen, even. Notice what the tape does NOT contain: any record of the second zero, or of either 1 \u2014 the register prints 1 only on the zeros that ENTER the odd state, and this input\u2019s second zero leaves it. Figure F2 draws the four transitions as a walk, with the input tape above and the output tape below, one box per symbol, and the single 1 highlighted where it landed.',
    },
    {
      kind: 'figure',
      caption: 'The run 1010 drawn as a walk: the states visited \u2014 $A, A, B, B, A$ \u2014 with the four transitions labelled by their pairs, the input tape above and the output tape below. The four transitions written out: 1: $A \\to A$, out 0; 0: $A \\to B$, out 1 (orange \u2014 the tipping zero); 1: $B \\to B$, out 0; 0: $B \\to A$, out 0. The output tape reads 0100, the final state is $A$ (two 0s, even), and the census holds: four input symbols, four output symbols.',
      svg: dm902F2(
        'The run 1010 on the pinned Mealy register, drawn as a walk with its output tape',
        'A five-node walk diagram: the states A, A, B, B, A in circles left to right, joined by four arrows labelled 1 slash 0, 0 slash 1, 1 slash 0 and 0 slash 0, with the second arrow highlighted orange. Above the walk, the input tape 1010 in four boxes; below it, the output tape 0100 in four boxes with the 1 highlighted. A strip writes out the four transitions \u2014 1: A to A out 0, 0: A to B out 1, 1: B to B out 0, 0: B to A out 0 \u2014 notes the final state A with two 0s, even, and states the Mealy census: four outputs for four inputs.',
      ),
    },
    {
      kind: 'para',
      text: 'The engine\u2019s third pinned run is longer, and its table \u2014 Figure F3 \u2014 is the shape every trace-the-machine examination question takes. The input is 1001000: seven symbols, five 0s and two 1s. Transition by transition: the 1 is read in $A$: $A \\to A$, out 0. The 0 is read in $A$: $A \\to B$, out 1 \u2014 the first zero, tipping odd. The 0 is read in $B$: $B \\to A$, out 0 \u2014 the second zero, returning even, unannounced. The 1 is read in $A$: $A \\to A$, out 0. The 0 is read in $A$: $A \\to B$, out 1 \u2014 the third zero, tipping odd again. The 0 is read in $B$: $B \\to A$, out 0 \u2014 the fourth zero, silent. The 0 is read in $A$: $A \\to B$, out 1 \u2014 the fifth zero, tipping odd a third time. The output tape reads 0100101 and the machine stops in $B$: five 0s, odd. Check where the 1s sit: on the first, third and fifth zeros \u2014 every zero that ENTERS the odd state \u2014 and nowhere else; the two 1s and the even-numbered zeros all print 0. The final state is the parity of the whole input, the tape is the parity of each growing prefix tipped into oddness, and both were computed in one left-to-right pass with two states of memory.',
    },
    {
      kind: 'figure',
      caption: 'The run 1001000 as the seven-transition table \u2014 the examination shape, filled in: step, input, from, to, output, and the tape as it grows. The highlighted steps 2, 5 and 7 are the 1-outputs \u2014 the 1st, 3rd and 5th zeros, every zero read from the even state. The tape reads 0100101, the final state is $B$ (five 0s, odd), and the parity invariant held at every one of the seven steps.',
      svg: dm902F3(
        'The run 1001000 as a seven-row transition table with the output tape 0100101',
        'A table figure with columns step, input, from, to, output and the tape so far. Seven rows: 1 from A to A output 0; 2, the first 0, from A to B output 1, highlighted; 3 from B to A output 0; 4 from A to A output 0; 5, the third zero, from A to B output 1, highlighted; 6 from B to A output 0; 7, the fifth zero, from A to B output 1, highlighted. The tape column grows 0, 01, 010, 0100, 01001, 010010, 0100101. A strip beneath notes the final state B \u2014 five 0s, odd \u2014 and that the 1s land on the first, third and fifth zeros.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The parity invariant \u2014 by induction on the input length',
      statement: 'Claim: after reading any prefix $w$, the pinned register sits in state $A$ exactly when $w$ contains an even number of 0s, and in $B$ exactly when odd \u2014 whatever the rest of the input brings.',
      steps: [
        {
          label: 'The invariant',
          formula: '\\text{state}(w) = A \\iff \\#_0(w) \\text{ is even}',
          explanation: 'The state is claimed to summarize exactly the parity of the 0-count of the prefix read so far \u2014 the one-bit summary the machine is built to keep.',
        },
        {
          label: 'Base \u2014 the empty prefix',
          formula: '\\text{state}(\\varepsilon) = A, \\qquad \\#_0(\\varepsilon) = 0',
          explanation: 'The run starts in $A$, and the empty string carries zero 0s; zero is even, so the invariant holds before any symbol is read.',
        },
        {
          label: 'Step \u2014 read a 1',
          formula: 'f(A, 1) = A, \\qquad f(B, 1) = B',
          explanation: 'A 1 leaves the state fixed wherever the machine sits, and it adds no 0: both sides of the invariant are unchanged, so it survives.',
        },
        {
          label: 'Step \u2014 read a 0',
          formula: 'f(A, 0) = B, \\qquad f(B, 0) = A',
          explanation: 'A 0 flips the state \u2014 $A$ to $B$, $B$ back to $A$ \u2014 and it adds one to the 0-count, flipping the parity: even becomes odd, odd becomes even. Both sides flip together, so the invariant survives this case too.',
        },
        {
          label: 'Close \u2014 induction',
          formula: '\\text{every length } m \\geq 0',
          explanation: 'The invariant holds at $m = 0$ and survives every one-symbol extension; by induction on the input length it holds after every prefix of every input.',
        },
      ],
      result: 'Hence the register ends in $A$ exactly on inputs carrying an even number of 0s, and in $B$ exactly on odd \u2014 1010, with two 0s, ends in $A$, and 1001000, with five, ends in $B$, exactly as the engine verified; and the L6 ladder extends the invariant into the full output law below.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The pinned register\u2019s output law (the odd-numbered zeros)',
      text: 'THE ODD-NUMBERED-ZEROS LAW. On any input string, the pinned register\u2019s output tape carries 1 exactly in the positions of the odd-numbered 0s \u2014 the 1st, 3rd, 5th, and so on \u2014 and 0 everywhere else. Thus 1010, whose zeros are (among themselves) the 1st and 2nd, prints 0100; 1001000, whose five zeros make the 1st, 3rd and 5th odd-numbered, prints 0100101; and the single 0 of the input 0 is the 1st, printing 1. The proof is the parity invariant above plus one observation \u2014 the machine\u2019s single 1-entry fires exactly on the transitions INTO $B$, and a 0 enters $B$ precisely when the count including it is odd \u2014 and the L6 ladder writes the full induction. Thus the output tape is a pulse train marking the odd-numbered zeros, and the final state is the whole input\u2019s parity: the register answers two parity questions about its input in one pass, one symbol of answer per symbol of input.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE MOORE MACHINE                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Moore Machine' },
    {
      kind: 'para',
      text: 'Move the output function to its other home, and a different machine appears with the same five parts. A MOORE machine prints on the STATES: its output function is $h : S \\to O$, one output symbol per state, and the machine prints $h(s)$ on ENTERING $s$ \u2014 every entry counts, and the start is an entry: before reading a single symbol, the machine prints $h(s_0)$. Nothing else changes \u2014 the states, the input alphabet, the transition function are exactly as before \u2014 yet the tape changes shape in a way the census pins down immediately: an input of length $m$ is answered with $m + 1$ symbols, the initial state\u2019s print plus one per symbol read. The placement has a real engineering meaning, and Digital Logic Design keeps its depths: a Moore-built circuit registers its outputs on the state itself, so the prints are clocked and stable for the whole tick, where a Mealy-built circuit\u2019s outputs can wiggle mid-tick with the input. The mathematics prices only the tape \u2014 $|\\text{output}| = |\\text{input}| + 1$ \u2014 and that census is the first thing to check on any diagram the examiner hands you.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Moore machine (output on states, printed on entry)',
      text: 'A MOORE MACHINE is a finite-state machine with output $M = (S, I, O, f, h, s_0)$ whose output function sits on the states: $h : S \\to O$, one output symbol per state. On entering a state $s$ \u2014 including the start state, before any input is read \u2014 the machine prints $h(s)$. Thus an input string of length $m$ produces $m + 1$ output symbols \u2014 $|\\text{output}| = |\\text{input}| + 1$, the Moore census \u2014 the initial state\u2019s print, then one per state entered. The output can depend only on where the machine stands, never on what it is currently reading \u2014 the defining restriction of the form, and the reason its state-diagram arrows carry inputs only, with the output written inside each circle.',
    },
    {
      kind: 'para',
      text: 'Build the MOORE TWIN of the pinned register: keep the two states, keep the transition function entry for entry, and only move the output\u2019s home. The output map: $h(A) = 0$ and $h(B) = 1$ \u2014 the even state announces 0, the odd state announces 1. Table 2 lays the twin beside Table 1 of section two, and the comparison is the whole lesson in one row-count: the transition columns are IDENTICAL, the arrows of the diagram carry inputs only, and the output column has migrated from the arrow-labels into the circles. Figure F4 draws the twin \u2014 read it against Figure F1 and find every arrow of the one in the other, carrying the same input, with the outputs relocated: in the Mealy diagram the arrow $A \\to B$ carried the pair 0 / 1; in the Moore diagram it carries only the 0, and the 1 sits inside circle $B$, printed on every entry. The twin is a different function from the register \u2014 section four\u2019s comparison panel prices the difference precisely \u2014 but it is the same state graph wearing the other costume, and it is the machine the engine pinned: on 1010, the twin answers 00110.',
    },
    {
      kind: 'table',
      caption: 'The Moore twin as a table \u2014 same two states, same transition function as the pinned register of Table 1; only the output\u2019s home has moved. The middle column is the new data: each state carries the output it prints on entry, and the arrows carry no output of their own. Engine form: h(A) = 0, h(B) = 1, with f exactly the register\u2019s f.',
      head: ['state', 'output on entry', 'on input 0', 'on input 1'],
      rows: [
        ['$A$ \u2014 even 0s (start)', '$0$', '$B$', '$A$'],
        ['$B$ \u2014 odd 0s', '$1$', '$A$', '$B$'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The Moore twin\u2019s state diagram \u2014 the output labels have moved inside the circles. The arrows carry inputs only: the self-loops carry 1, the arcs both carry 0. Circle $A$ carries out 0, circle $B$ carries out 1 (orange \u2014 printed on every entry), and entering $B$ prints 1 while entering $A$ prints 0. The census strip: print on entry, the start state prints before anything is read \u2014 $|\\text{output}| = |\\text{input}| + 1$ \u2014 and the twin\u2019s run on 1010 gives the tape 00110: the initial 0, then 0, 1, 1, 0.',
      svg: dm902F4(
        'The Moore twin: same two states as the pinned register, with the output moved inside the circles',
        'A state diagram with two circles: A, marked out 0, with a start arrow and a self-loop labelled 1; B, marked out 1 in orange, with a self-loop labelled 1. An orange arc from A to B labelled 0 with the note entering B prints 1, and a return arc from B to A labelled 0 with the note entering A prints 0. A strip beneath states the Moore census \u2014 print on entry, the start state prints before anything is read, output length = input length + 1 \u2014 notes that the arrows carry inputs only with the output map h(A) = 0 and h(B) = 1 inside the circles, and gives the twin\u2019s run on 1010: the initial 0, then 0, 1, 1, 0 \u2014 tape 00110, five symbols for four inputs.',
      ),
    },
    {
      kind: 'para',
      text: 'Run the twin on 1010 and watch the census pay before the first input is even read. The machine stands in $A$; entering $A$ at the start is an entry, so it prints $h(A) = 0$ \u2014 the tape opens with the initial state\u2019s own symbol, the one print a Mealy machine never makes. Now the four symbols, one state entered each: read 1 \u2014 $f(A, 1) = A$: enter $A$, print 0. Read 0 \u2014 $f(A, 0) = B$: enter $B$, print 1. Read 1 \u2014 $f(B, 1) = B$: enter $B$ again, print 1 again \u2014 a Moore machine prints on EVERY entry, and staying put is entering. Read 0 \u2014 $f(B, 0) = A$: enter $A$, print 0. The tape reads 00110 \u2014 five symbols for four inputs, the +1 the initial state\u2019s 0 \u2014 and the final state is $A$, exactly as the Mealy register\u2019s was, because the transitions never changed. Read the two tapes against each other: the Mealy answered 0100 (announcing the zeros that tip odd); the twin answers 00110 (announcing the parity of EVERY prefix, the empty one included \u2014 0 for even, 1 for odd, step by step: $\\varepsilon$ even, 1 even, 10 odd, 101 odd, 1010 even). Same state graph, different function: the output\u2019s home decides what the machine can see when it prints.',
    },
    {
      kind: 'figure',
      caption: 'The twin\u2019s run on 1010 \u2014 five prints for four inputs, the tape 00110. The walk $A, A, B, B, A$ with the input tape above; beneath each state circle its print, joined by a dotted line: the FIRST print sits under the FIRST node, before any input \u2014 the initial state\u2019s own 0 \u2014 then 0 on re-entering $A$, 1 on entering $B$, 1 on staying in $B$ (staying is entering), 0 on returning to $A$. The twin announces the RUNNING PARITY of every prefix where the Mealy register announces the zeros that tip odd; the census: four inputs, five prints, $|\\text{output}| = |\\text{input}| + 1$.',
      svg: dm902F5(
        'The Moore twin\u2019s run on 1010: five prints for four inputs, the tape 00110',
        'A walk diagram: the states A, A, B, B, A in circles left to right, joined by arrows labelled 1, 0, 1, 0 with the input tape 1010 above. Below each of the five circles an output box joined by a dotted line: 0, 0, 1, 1, 0, the two 1s highlighted, the first box annotated as the initial print made before any input. A strip beneath reads the tape 00110 print by print, contrasts the twin\u2019s running parity with the Mealy register\u2019s tipping announcements, and states the census: four inputs, five prints \u2014 output length = input length + 1.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration \u2014 the twin on the short runs',
      steps: [
        'Take the run 0: print the initial $h(A) = 0$ first; read 0: enter $B$, print 1 \u2014 tape 01, final state $B$: two symbols for one input.',
        'Take the run 00: initial 0; read 0: enter $B$, print 1; read 0: enter $A$, print 0 \u2014 tape 010, final state $A$: three symbols for two inputs.',
        'Check the census on both: $1 + 1 = 2$ and $2 + 1 = 3$ \u2014 the Moore tape always runs one longer, and the extra symbol is always the leading $h(s_0)$, never a trailing print.',
        'Compare with the Mealy register on the same inputs \u2014 tapes 1 and 10 \u2014 and read the difference: the register announces the tipping zeros, the twin announces the parity of every prefix.',
        'Hence the twin\u2019s tapes on the family 0, 00, 000: 01, 010, 0101 \u2014 the running parity of every prefix, ending in the whole input\u2019s parity.',
      ],
      answer: '0 gives tape 01 (ends B); 00 gives tape 010 (ends A); 000 gives tape 0101 (ends B) \u2014 always |input| + 1 symbols, the leading one the start state\u2019s own.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Edward F. Moore \u2014 Gedanken-experiments, 1956',
      text: 'EDWARD F. MOORE published \u201cGedanken-experiments on Sequential Machines\u201d in 1956, in the AUTOMATA STUDIES volume edited by Claude Shannon and John McCarthy \u2014 the collection that also carried some of the earliest papers on what became automata theory and neural nets. The German word in the title \u2014 thought-experiments \u2014 marks the paper\u2019s question: how many experiments, how many input strings fed to a machine whose insides you cannot see, does it take to know the machine \u2014 to tell its hidden states apart from its behaviour? The machine with output on states carries Moore\u2019s name, and the two 1950s papers \u2014 Mealy at Bell Labs in 1955, Moore in the automata-studies circle in 1956 \u2014 fixed the two costumes this lesson trades between. The honest historical note: neither machine out-computes the other, as the conversion result below testifies; the names label two placements of one idea, not two ideas. Moore\u2019s question \u2014 what can behaviour reveal about state \u2014 returns in lesson 9.3 as the minimality question, and Digital Logic Design keeps the testing ground.',
    },
    {
      kind: 'para',
      text: 'The two forms are not two theories, and the conversion theorem is the proof. MOORE INTO MEALY: keep the very same state set, keep $f$, and define the Mealy output by looking ahead one step \u2014 $g(s, a) = h(f(s, a))$: print, on the transition, what the Moore machine will print on arrival. The converted machine\u2019s tape is the Moore tape minus its leading symbol, symbol for symbol; the state count does not change at all \u2014 the state change is the identity. MEALY INTO MOORE: the states split into PAIRS $(s, o)$ \u2014 the Mealy state $s$ together with the output $o$ that was printed on the most recent transition into it \u2014 and the Moore machine enters $(f(s, a),\\, g(s, a))$ on input $a$, printing the stored $o$ of the state it enters; a start state $(s_0, c)$ is added with a chosen leading symbol $c$ from $O$. At most $|S| \\times |O|$ states are needed, and the Moore tape is the chosen $c$ followed by the Mealy tape exactly. Either direction, the tape changes by at most one leading symbol and the state count changes by at most a factor of the output alphabet \u2014 a BOUNDED state change, which is what makes the two forms the same model in two costumes. Figure F8 sets the two machines side by side, row against row; the exercise ladder runs both conversions on concrete machines, and the L6 summit proves the theorem in full.',
    },
    {
      kind: 'figure',
      caption: 'The Mealy-versus-Moore panel \u2014 the two costumes, row against row: where the output lives (the mini-diagrams \u2014 an arrow labelled $a / g(s, a)$ against a circle carrying its own $h(s)$), when it prints (once per input symbol against on entry, the initial state before any input), the tape census ($|\\text{output}| = |\\text{input}|$ against $|\\text{output}| = |\\text{input}| + 1$), the pinned witness (1010 gives 0100 against 00110), and the conversion (same states with $g(s, a) = h(f(s, a))$ against pairs $(s, o)$, at most $|S| \\times |O|$). The strip: either form simulates the other with a bounded state change \u2014 the same functions either way.',
      svg: dm902F8(
        'The Mealy-versus-Moore comparison panel: where the output lives, when it prints, and the two censuses',
        'A two-column panel. Left column, Mealy \u2014 output on transitions: a mini diagram of two states s and t with an orange arrow labelled a slash g of s and a; prints once per input symbol, never before the first; the census output length = input length; the witness 1010 gives tape 0100; and the conversion rule \u2014 Moore into Mealy keeps the same states with g(s, a) = h(f(s, a)), the tape dropping its leading symbol. Right column, Moore \u2014 output on states: a mini diagram of one state s carrying its own out h of s with an incoming arrow labelled a; prints on entry, the initial state printing before anything is read; the census output length = input length + 1; the witness 1010 gives tape 00110; and the conversion rule \u2014 Mealy into Moore splits the states into pairs (s, o), at most |S| times |O| of them, the tape gaining a chosen leading symbol. A strip beneath: either form simulates the other with a bounded state change, the tapes differing by exactly one leading symbol.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Mealy/Moore equivalence',
      text: 'EITHER FORM SIMULATES THE OTHER, WITH A BOUNDED STATE CHANGE. Moore into Mealy: the SAME state set, with $g(s, a) = h(f(s, a))$ \u2014 print on the transition what Moore prints on arrival; the tape drops its leading symbol and the state count is unchanged. Mealy into Moore: the states become the pairs $(s, o)$ \u2014 at most $|S| \\times |O|$ of them \u2014 with the stored $o$ printed on entry and a start $(s_0, c)$ contributing the chosen leading symbol; the tape gains exactly that one symbol. Thus the two tapes always differ by at most the one leading symbol, and the census pair $|\\text{output}| = |\\text{input}|$ and $|\\text{output}| = |\\text{input}| + 1$ is a bookkeeping convention, not a difference in computing power. The choice between the costumes is engineering \u2014 clocked Moore outputs against Mealy economy \u2014 never mathematics. The L6 ladder proves both constructions and witnesses both bounds: a conversion that keeps the state count, and one that grows it.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Mealy or Moore \u2014 read the label before you trace',
      text: '(1) WHERE THE OUTPUT LIVES. Mealy prints ON TRANSITIONS, $g : S \\times I \\to O$; Moore prints ON STATES, $h : S \\to O$, on entry. An arrow carrying an in/out PAIR is a Mealy diagram; a circle carrying its own output, with arrows labelled by inputs alone, is a Moore diagram. (2) THE TAPE LENGTHS. Mealy: $|\\text{output}| = |\\text{input}|$; Moore: $|\\text{output}| = |\\text{input}| + 1$. A five-symbol answer to the four-symbol input 1010 \u2014 the tape 00110 \u2014 is the twin being CORRECT, not careless: the Moore machine owes the extra leading print, and the census is how you know. (3) THE FIRST SYMBOL. The Moore machine prints BEFORE reading \u2014 $h(s_0)$ leads every Moore tape; the Mealy machine prints nothing until the first input arrives. The classic examination error is reporting four symbols from a Moore machine \u2014 0110 where the twin owes 00110 \u2014 which is really the answer of the twin\u2019s Mealy CONVERSION, a different machine, worn as the wrong label. Check the diagram\u2019s labels first, count the input\u2019s length second, and the census tells you exactly how many symbols your tape owes.',
    },
    /* -------------------------------------------------------------- */
    /* 4. THE UNIT-DELAY REGISTER                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Unit-Delay Register' },
    {
      kind: 'para',
      text: 'The first application is the smallest useful transducer in engineering: a machine that echoes its input one step late. The wish is exact: on input $a_1 a_2 \\cdots a_m$, the machine should print $0, a_1, a_2, \\cdots, a_{m-1}$ \u2014 the output at each step is the input bit of the PREVIOUS step, and the first output is a 0, the convention for \u201cnothing has arrived yet\u201d. Serial hardware meets this register everywhere: a line that must be delayed by one clock tick, a synchronizer that realigns a stream, the pipeline stage that holds one symbol while its neighbour computes \u2014 the one-step delay is the atom of them all, and it is a Mealy machine with exactly two states. The behaviour is a shift of the whole tape: in 1011, out 0101 \u2014 each input bit echoed one step late, the leading 0 standing where the (nonexistent) previous bit would have printed, and the input\u2019s LAST bit still owed, one step beyond the tape\u2019s end. The register is the engine\u2019s pinned example, and every number in the paragraph is the engine\u2019s output.',
    },
    {
      kind: 'para',
      text: 'Build it, and the state set falls out of the specification. The machine must remember exactly one thing \u2014 the previous input bit \u2014 so its states ARE the bits: state 0, \u201cthe last bit was 0\u201d (the start state, because before any input the memory reads 0 by convention), and state 1, \u201cthe last bit was 1\u201d. The rule: on reading $b$ from the state that remembers $s$, print $s$ \u2014 the remembered bit \u2014 and move to the state that remembers $b$. The four entries: from state 0 on input 0: print 0, stay in state 0; from state 0 on input 1: print 0, move to state 1; from state 1 on input 0: print 1, move to state 0; from state 1 on input 1: print 1, stay in state 1. Read the table before tracing it: every transition prints the OLD state\u2019s name, and every transition moves to the NEW input\u2019s name \u2014 the machine is its own memory diagram, and it never prints a bit it has not yet seen. Figure F6 draws the machine on the left and the tapes on the right, with the echo drawn out: each input box connected to the output box one column later, and the leading 0 standing alone.',
    },
    {
      kind: 'figure',
      caption: 'The unit-delay register \u2014 left: the machine, two states that ARE the last bit, start at 0 (the convention \u201cnothing has arrived\u201d), every transition printing the remembered bit; the two 1-outputs in orange (from state 1, on either input). Right: the tapes \u2014 1011 in, 0101 out, each input bit echoed one step late, the leading 0 the start state\u2019s memory, the input\u2019s last bit still owed. The census: four inputs, four outputs \u2014 a Mealy machine, $|\\text{output}| = |\\text{input}|$; two states, one bit of memory, exactly enough for one step of look-back.',
      svg: dm902F6(
        'The unit-delay register: the two-state machine and the tapes 1011 in, 0101 out',
        'Left panel: the machine \u2014 two circles labelled 0 (last 0, the start, with a self-loop 0 slash 0) and 1 (last 1, with an orange self-loop 1 slash 1), an arrow from 0 to 1 labelled 1 slash 0, and an orange arrow from 1 to 0 labelled 0 slash 1. Right panel: the input tape 1011 in four boxes, and beneath it, shifted one column right, the output tape 0101 in four boxes, the leading 0 highlighted as the start state\u2019s memory, with faint arrows connecting each input bit to the output box one step later. A strip beneath states the pinned run 1011 to 0101, the census \u2014 four outputs for four inputs, a Mealy machine \u2014 and the memory count: two states, one bit.',
      ),
    },
    {
      kind: 'para',
      text: 'Trace the engine\u2019s pinned run, 1011, symbol by symbol. The machine starts in state 0 \u2014 the empty memory. Read 1: print the remembered 0, move to state 1. Read 0: print the remembered 1, move to state 0. Read 1: print the remembered 0, move to state 1. Read 1: print the remembered 1, stay in state 1. The output tape reads 0101 \u2014 the leading 0 is the start state\u2019s memory, nothing-has-arrived-yet read as 0, and then each input bit surfaces one step later: the first 1 as the second output, the 0 as the third, the third 1 as the fourth, while the input\u2019s last 1 is still in the machine\u2019s memory, one step beyond the end of the tape, owed to a reader who never asks. Note carefully what the leading 0 is NOT: it is not a Moore-style extra print. The delay register is a Mealy machine, the census is $|\\text{output}| = |\\text{input}|$, and the leading 0 is the FIRST transition\u2019s output \u2014 the answer to the first input symbol, computed from the memory the machine had when that symbol arrived. This is the distinction the examination probes: both machines open a tape with a 0 on this input, but for different reasons \u2014 the twin because it prints before reading, the delay because its first print remembers.',
    },
    {
      kind: 'example',
      title: 'Illustration \u2014 the delay traced cold',
      steps: [
        'Take the pinned run 1011: state 0, read 1 \u2014 print 0, enter state 1; read 0 \u2014 print 1, enter state 0; read 1 \u2014 print 0, enter state 1; read 1 \u2014 print 1, stay \u2014 tape 0101, ends remembering 1.',
        'Take a new input, 0010: state 0, read 0 \u2014 print 0, stay in 0; read 0 \u2014 print 0, stay; read 1 \u2014 print 0, enter state 1; read 0 \u2014 print 1, enter state 0 \u2014 tape 0001.',
        'Check 0010\u2019s tape against the shift rule: leading 0, then the first three input bits 0, 0, 1 \u2014 exactly 0001, and the input\u2019s final 0 still owed.',
        'Now read both tapes as delays: 1011 shifted one step with the leading 0 is 0101; 0010 shifted the same way is 0001 \u2014 the register never misses and never invents.',
        'Hence the general law of the register: out$_1 = 0$ and out$_i = \\text{in}_{i-1}$ for every later step \u2014 one bit of memory, one step of delay, priced exactly.',
      ],
      answer: '1011 gives tape 0101 (ends remembering 1); 0010 gives tape 0001 (ends remembering 0) \u2014 out at each step is the input bit one step earlier, the leading 0 the start state\u2019s convention.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The unit-delay register',
      text: 'THE UNIT DELAY is the two-state Mealy machine whose states are the previous input bit: on reading $b$ from the state remembering $s$, it prints $s$ and moves to the state remembering $b$. Thus $\\text{out}_1 = 0$ \u2014 the start state\u2019s memory, nothing-has-arrived read as 0 \u2014 and $\\text{out}_i = \\text{in}_{i-1}$ for every later step: the input 1011 yields the output 0101, each bit echoed one step late. The census is Mealy\u2019s, $|\\text{output}| = |\\text{input}|$: the leading 0 is the FIRST transition\u2019s output, not an extra print. Thus one bit of memory buys exactly one step of look-back \u2014 and the family generalizes honestly: a $k$-step delay remembers the last $k$ bits and needs $2^k$ states, the price the memory wall prices.',
    },
    {
      kind: 'para',
      text: 'Now the honest question, the one that makes this small machine a doorway to lesson 9.3: how far can the trick go? A FIXED delay is cheap, at a fixed price: to delay by two steps the machine must remember the last TWO bits \u2014 four states, $D_{00}$ through $D_{11}$ \u2014 and the L4 ladder traces the two-step delay on 1011 to the tape 0010; to delay by $k$ steps the machine must remember the last $k$ bits, and $2^k$ states do it, exactly. Any fixed look-back, any fixed price. But an UNBOUNDED look-back \u2014 \u201cremember everything\u201d, or even \u201cremember the first bit, however long the input\u201d \u2014 is not a machine at any finite price: a machine with $n$ states, reading an input longer than $n$, must revisit some state (the pigeonhole principle, chapter 6\u2019s register), and two different prefixes that land in the same state owe the same future answers to two different pasts \u2014 the machine cannot deliver. The delay family is the exact price tag of finiteness: any fixed number of most-recent bits, $2^k$ states; every bit, no machine. Lesson 9.3 turns this pigeonhole into the pumping lemma and prices the wall as a theorem \u2014 some languages are beyond every finite machine \u2014 and the Turing machine walks through it with unbounded tape, on Theory of Computation\u2019s ground, named forward.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The memory wall, priced',
      text: 'A FINITE MACHINE CAN REMEMBER ANY FIXED NUMBER OF ITS MOST RECENT BITS \u2014 2 STATES FOR ONE, 4 FOR TWO, $2^k$ FOR $k$ \u2014 BUT NO FINITE MACHINE CAN REMEMBER AN UNBOUNDED PAST. Thus the unit delay generalizes honestly and stops honestly: a two-step delay is a four-state machine, a ten-step delay costs a thousand and twenty-four states, and \u201cremember everything\u201d is not a machine at any price \u2014 the pigeonhole principle forbids it: past $n$ symbols, some state repeats, and the machine owes one future to two different pasts. This is not an engineering failure; it is a theorem in the making. Lesson 9.3\u2019s pumping lemma turns exactly this argument into the proof that some languages \u2014 $0^n 1^n$ among them, the grammar G1 of lesson 9.1 \u2014 are beyond every finite machine, and the Turing doorstep stands at the end of that road.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE VENDING MACHINE AND THE MODEL CENSUS                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vending Machine and the Model Census' },
    {
      kind: 'para',
      text: 'The textbook\u2019s named application is the one humming in every corridor: the VENDING MACHINE, the classic Mealy transducer \u2014 coins in, change out. Here is a small honest one, priced at 15 cents, and the design reads like everything this lesson has taught. The STATES are the credit levels: $C_0$ \u2014 no credit; $C_5$ \u2014 a nickel banked; $C_{10}$ \u2014 a dime banked (ten cents of credit). The INPUT ALPHABET is the coin set: $N$, a nickel worth five cents, and $D$, a dime worth ten. The OUTPUT ALPHABET is the answer set: $0$ \u2014 silence, nothing happens; $X$ \u2014 dispense the drink (the price is met); $X_5$ \u2014 dispense and return a nickel in change (a dime on ten cents of credit crosses the price by five). The entries: $C_0$ on $N$ goes to $C_5$ in silence; $C_0$ on $D$ goes to $C_{10}$ in silence; $C_5$ on $N$ goes to $C_{10}$ in silence; $C_{10}$ on $N$ dispenses and resets to $C_0$; $C_5$ on $D$ dispenses and resets to $C_0$; $C_{10}$ on $D$ dispenses with change, $X_5$, and resets to $C_0$. Three circles, six arrows, every arrow labelled coin / action \u2014 the same diagram census as the register\u2019s, one storey up: one arrow per state per coin. Figure F7 draws the machine.',
    },
    {
      kind: 'figure',
      caption: 'The vending-machine register \u2014 the textbook Mealy machine: coins in, change out, credit levels as states. Three states $C_0$ (0\u00a2, the start), $C_5$ (5\u00a2), $C_{10}$ (10\u00a2); inputs N (nickel) and D (dime); outputs 0 (silence), X (dispense the 15\u00a2 drink, orange) and X5 (dispense and return a nickel, red). Six arrows, each labelled coin / action \u2014 the credit climbs silently until the price is crossed, then the machine answers with a drink and returns the change. The census: three circles, six arrows, every coin answered.',
      svg: dm902F7(
        'The vending-machine register: three credit-level states, six labelled coin arrows, dispense and change outputs',
        'A state diagram with three circles \u2014 C0 at lower left, the start, with 0 cents credit; C5 at upper right with 5 cents; C10 at lower right with 10 cents. Teal arrows: C0 to C5 labelled N slash 0; C5 to C10 labelled N slash 0; C0 to C10 labelled D slash 0; and an arrow bowed into the middle from C5 to C10 labelled N slash 0. Orange arrows: C5 back to C0 labelled D slash X, and C10 back to C0 labelled N slash X \u2014 dispense. A red arrow: C10 back to C0 labelled D slash X5 \u2014 dispense and return a nickel. A legend strip names the coins and the outputs and states the census: three circles, six arrows, each labelled coin slash action, the states credit levels, every coin answered \u2014 a Mealy transducer, coins in, change out.',
      ),
    },
    {
      kind: 'para',
      text: 'Walk the machine the way a customer would. Nickel then dime: $C_0$ takes the $N$ in silence to $C_5$; the $D$ arrives \u2014 five plus ten crosses the price exactly \u2014 the machine dispenses, prints $X$, and resets to $C_0$. Dime then dime: $C_0$ takes the first $D$ in silence to $C_{10}$; the second $D$ overshoots by five \u2014 the machine dispenses AND prints $X_5$, the nickel of change, resetting to $C_0$. Nickel three times: $C_0 \\to C_5 \\to C_{10}$, then the third $N$ dispenses \u2014 $X$ \u2014 and resets. The machine is deterministic \u2014 the same coin sequence always buys the same answer \u2014 and it is a Mealy machine for the reason section two named: the answer depends on the coin being inserted RIGHT NOW (a dime at $C_{10}$ prints $X_5$; a nickel at $C_{10}$ prints $X$ \u2014 same state, different coin, different answer), so the output cannot live on the states alone. And the credit levels are exactly what a state is: a summary of the past \u2014 the coins already banked \u2014 kept in the smallest form the future needs, the amount still owed. The customer\u2019s whole history of coins collapses into one of three states; that collapse IS the finite-state idea.',
    },
    {
      kind: 'table',
      caption: 'The model census \u2014 five transducers, one shape. Every row is a finite-state machine with output: an input tape, an output tape, and a finite memory whose states summarize exactly as much of the past as the future needs. Read the last column as the lesson\u2019s whole teaching: states are summaries, and different jobs need different summaries.',
      head: ['the transducer', 'input alphabet', 'output alphabet', 'what the states remember'],
      rows: [
        ['the vending machine', 'coins \u2014 nickel N, dime D', 'silence 0, dispense X, dispense + change X5', 'the credit level \u2014 how much is banked toward the price'],
        ['the unit-delay register', 'bits \u2014 0, 1', 'bits \u2014 0, 1', 'the previous input bit \u2014 one bit of memory'],
        ['an elevator controller', 'floor calls, door events', 'motor commands \u2014 up, down, stop, open', 'the current floor and the direction of travel'],
        ['a traffic-light controller', 'timer pulses, sensor calls', 'lamp changes \u2014 green, amber, red', 'the phase in the cycle and the time within it'],
        ['a protocol handler', 'packets and signals \u2014 data, acknowledgement, reset', 'packets and signals \u2014 acknowledgement, retransmit', 'the connection phase \u2014 idle, awaiting, established, closing'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the census row by row and the shape repeats. The elevator controller eats floor calls and door events, prints motor commands, and remembers the current floor and the direction of travel \u2014 a few bits, a few dozen states, the same machine in a taller building. The traffic-light controller eats timer pulses and pedestrian calls, prints lamp changes, and remembers where it is in the fixed cycle \u2014 the ring of states is literally drawn on the intersection\u2019s controller cabinet. The protocol handler eats packets and prints acknowledgements and retransmissions, remembering which phase the connection is in \u2014 idle, awaiting, established, closing \u2014 and that handler is the TCP engine\u2019s doorstep, the same finite-state mathematics wearing a network badge; Data Structures keeps the parser beside it, and a compiler\u2019s lexer \u2014 the machine that turns a character stream into a token stream \u2014 is a finite-state transducer almost verbatim, named forward. Five costumes, one mathematics: an input tape, an output tape, and a finite memory whose state set was chosen, once, by the designer, to summarize exactly the past the future needs \u2014 and nothing more. That is the engineering lesson of the model: choose the state set right, and a handful of circles answers every question the job can ask.',
    },
    {
      kind: 'para',
      text: 'And now the honest door \u2014 the boundary of what these machines are, stated once and priced. An output machine computes a FUNCTION: input string to output string, the same answer to the same input every time, defined on every string over the input alphabet. It has NO accepting states, NO final-state verdict, NO membership question. Asking whether the vending machine \u201caccepts\u201d the coin sequence ND is a category error: it answers ND with a drink and a tape reading $0X$ \u2014 that is all it does, and all it was ever asked to do. RECOGNITION \u2014 deciding whether a string belongs to a language, the final state delivering the verdict \u2014 is a different machine and a different mathematics, and it is lesson 9.3\u2019s business in full: there the output tape is dropped, a set of accepting states is gained, the grammar\u2013automaton bridge that lesson 9.1 named is completed by Kleene\u2019s theorem \u2014 a language is regular exactly when some finite automaton recognizes it \u2014 and the pumping lemma prices the wall this lesson\u2019s pigeonhole already showed. The door is honest in both directions: the transducer is not a weakened recognizer, it is a different job \u2014 richer in output, poorer in verdict \u2014 and the two jobs meet again only at the Turing doorstep, on Theory of Computation\u2019s and Mathematical Logic\u2019s ground, named forward.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The honest door \u2014 functions, not languages',
      text: 'OUTPUT MACHINES COMPUTE FUNCTIONS; RECOGNIZERS DECIDE LANGUAGES. A transducer $M$ maps every input string to an output string \u2014 same input, same output, every time \u2014 and the question \u201cwhich strings does $M$ accept?\u201d has no answer, because $M$ asks no such question. Thus the pinned register does not \u201crecognize\u201d the even-zero strings; it ANSWERS every string \u2014 with a pulse tape marking the odd-numbered zeros and a final state holding the parity \u2014 and the Moore twin answers with the running parity of every prefix. If you want a verdict \u2014 accepted or rejected, in or out of the language \u2014 you need lesson 9.3\u2019s machine: no output tape, a marked set of accepting states, Kleene\u2019s theorem, the pumping lemma, and the wall. The distinction is the examiner\u2019s favourite boundary question, and the census pair prices it: a transducer\u2019s answer is a STRING; a recognizer\u2019s answer is a VERDICT.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'Finite-state machines with output hold a quiet but steady place on the GATE CS register \u2014 the sequential half of the digital-logic family, and the ground the theory questions stand on \u2014 and every item reduces to a machine, a census or a run this lesson has already pinned, tabled and traced. The three favourite costumes, in order of frequency. TRACE-THE-MACHINE: a state diagram is handed over with an input string, and the deliverables are the output tape and the final state \u2014 one print per transition for a Mealy diagram, one per entry for a Moore diagram, and the census is the discipline that catches the dropped and invented symbols. THE MEALY/MOORE DISTINCTION: which form a diagram shows, how many output symbols an input of a given length earns, and what the first symbol of a Moore tape is doing there. THE DELAY REGISTER: the two-state one-step delay, its leading 0, and the state count of its generalizations. Every one of the three is answered by a box, a table or a figure above; every distractor is imported from the wrong register \u2014 the Moore tape missing its head, the Mealy tape carrying an extra print, the delay echoing a bit it has not yet seen. The callout prices all three costumes with the engine\u2019s own numbers; the ladder drills them at levels four and five, and the L6 summits prove the lesson\u2019s two theorems.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS costumes, every number engine-pinned',
      text: '(1) TRACE-THE-MACHINE. Given the diagram and the input, write the output tape and the final state \u2014 one output per transition (Mealy) or per state entered (Moore), no more, no fewer. The pinned drills: 1010 on the register gives the tape 0100 and ends in $A$; 1001000 gives 0100101 and ends in $B$ (five 0s, odd); the twin on 1010 gives 00110 \u2014 the initial state\u2019s 0, then 0, 1, 1, 0; the unit delay on 1011 gives 0101. (2) THE MEALY/MOORE DISTINCTION. Arrows labelled with in/out pairs = Mealy, $|\\text{output}| = |\\text{input}|$; output inside the circles = Moore, $|\\text{output}| = |\\text{input}| + 1$. On an input of length 7: a Mealy machine prints 7 symbols, a Moore machine 8 \u2014 and the standing distractors swap the pair or grant the Mealy a leading symbol it does not print. The conversion: Moore into Mealy keeps the states, $g(s, a) = h(f(s, a))$; Mealy into Moore splits into pairs $(s, o)$, at most $|S| \\times |O|$ states. (3) THE DELAY REGISTER. The one-step delay is TWO states with the leading 0 \u2014 1011 gives 0101; the two-step delay is FOUR states \u2014 1011 gives 0010; the general law is $2^k$ states for a $k$-step delay, and the exam prices $k = 1$ and $k = 2$ with the state count as the twist. And the census behind all three: the state-diagram census \u2014 two circles, four arrows, each labelled in / out \u2014 scales to any machine on the paper: one circle per state, one arrow per state\u2013symbol pair.',
    },
    {
      kind: 'para',
      text: 'Name the chapter arc, because the register\u2019s last question is always the placement question \u2014 which lesson owns which machine. Lesson 9.1 owned the strings: grammars, derivations, the Chomsky hierarchy, the balanced world and the $0^n 1^n$ witness, with the grammar\u2013automaton bridge named and left uncrossed. This lesson, 9.2, owns the transducers: the five-part definition with its output function, the Mealy costume with the pinned register and its three runs, the Moore costume with the twin\u2019s 00110, the conversion theorem, the unit delay with its memory wall, the vending machine with the model census, and the honest door \u2014 functions, not languages. Lesson 9.3 owns the recognizers: machines WITHOUT output, with a verdict instead of a tape \u2014 the mod-3 register is pinned there, accepting 0, 11 and 110 and rejecting 1 and 10; Kleene\u2019s theorem completes 9.1\u2019s bridge; the pumping lemma turns this lesson\u2019s pigeonhole into the proof that $0^n 1^n$ is beyond every finite machine; the NFA and the subset construction are named there, on the CS shelf\u2019s ground; and the Turing doorstep closes the arc \u2014 the unbounded tape, named forward to Theory of Computation and Mathematical Logic\u2019s computability chapter, never re-taught here. Digital Logic Design keeps the flip-flop and the sequential circuit; Data Structures keeps the lexer\u2019s doorstep; and this chapter keeps the meeting itself \u2014 the machines, both costumes, the censuses that price them.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 3, 4, 4]                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the transducers, censused',
      items: [
        {
          q: 'The pinned Mealy register runs on the input 1010. What are the output tape and the final state?',
          options: [
            'Tape 0100, final state A \u2014 the four transitions: 1: A to A out 0, 0: A to B out 1, 1: B to B out 0, 0: B to A out 0',
            'Tape 0011, final state B \u2014 the machine counts 1s, and this input carries two of them, so it ends odd',
            'Tape 0101, final state B \u2014 every 0 prints 1, because 0 is the symbol the register watches',
            'Tape 1000, final state A \u2014 the first output announces the first input symbol, and the rest of the run is silent',
            'Tape 0000, final state B \u2014 the register never fires on an input that ends with an even count of 0s',
          ],
          answer: 0,
          explain: 'The engine ran it before the prose: the 1 is read in A (A to A, out 0); the first 0 is read in A (A to B, out 1 \u2014 the table\u2019s only 1-output, the tipping zero); the second 1 is read in B (B to B, out 0); the second 0 is read in B (B to A, out 0): tape 0100, final state A \u2014 the input\u2019s two 0s leave the count even, so option (a) holds. Option (b) counts 1s \u2014 the register counts 0s, and two 1s would leave it in A anyway. Option (c) makes every 0 print 1, forgetting that a 0 read FROM the odd state returns to even and prints 0 \u2014 the second zero is silent. Option (d) has the machine echo its first input symbol \u2014 outputs are transition answers, not echoes; the unit delay is the echoing machine, and even it leads with 0. Option (e) reports a total silence the table forbids: the first 0 tips the count odd and MUST print 1 \u2014 a tape of 0000 would require the single 1-entry never to fire on an input that reads a 0 from the even state.',
        },
        {
          q: 'The transducer census: on an input string of length 7, how many output symbols does a Mealy machine print, and how many a Moore machine?',
          options: [
            'Mealy 7, Moore 7 \u2014 both forms answer once per input symbol; the census pair is a bookkeeping myth',
            'Mealy 7, Moore 8 \u2014 one print per transition for Mealy; the Moore machine also prints the initial state\u2019s output before reading anything',
            'Mealy 8, Moore 7 \u2014 the Mealy machine prints a leading symbol, and the Moore machine does not',
            'Mealy 7, Moore 14 \u2014 the Moore machine prints once on entry and once on exit of each state, doubling the tape',
            'Mealy 8, Moore 8 \u2014 both print a leading symbol before the first input, then one per input symbol',
          ],
          answer: 1,
          explain: 'The census pair, engine-pinned: the Mealy output function sits on the transitions, so seven input symbols fire seven transitions and print seven symbols; the Moore output function sits on the states, printed on ENTRY \u2014 the start state prints before the first symbol is read, then each of the seven entered states prints: 7 + 1 = 8, so option (b) holds. The witnesses run through the whole lesson: on 1010 the register prints 4 symbols (the tape 0100), the twin 5 (the tape 00110). Option (a) denies the +1 the twin visibly pays. Option (c) swaps the pair \u2014 it is the MOORE form that leads with the initial print. Option (d) invents exit prints \u2014 neither form prints on leaving a state; the Moore +1 comes entirely from the initial entry. Option (e) grants the Mealy machine a leading symbol it does not print \u2014 the Mealy census |output| = |input| is exact, and its first print happens ON the first transition, never before it.',
        },
        {
          q: 'The engine\u2019s third pinned run: 1001000 on the Mealy register. The output tape and the final state?',
          options: [
            'Tape 0100101, final state A \u2014 the run ends even because the input begins with 1',
            'Tape 0100010, final state B \u2014 the 1s land on the even-numbered zeros',
            'Tape 0010010, final state A \u2014 the register answers one step late, like the unit delay',
            'Tape 0100101, final state B \u2014 five 0s, odd; the 1s land on the 1st, 3rd and 5th zeros',
            'Tape 1001000, final state B \u2014 the register copies its input and ends on its parity',
          ],
          answer: 3,
          explain: 'Seven transitions: 1: A to A out 0; the first 0: A to B out 1 (the 1st zero); the second 0: B to A out 0; 1: A to A out 0; the third 0: A to B out 1; the fourth 0: B to A out 0; the fifth 0: A to B out 1 \u2014 tape 0100101, and five 0s leave the count odd, so the machine stops in B: option (d). Option (a) keeps the right tape but the wrong state \u2014 the parity invariant says five 0s end ODD, in B, and the leading 1 of the input has nothing to do with the final parity. Option (b) misplaces the pulses: they land on the ODD-numbered zeros, because the table\u2019s single 1-entry fires only on the transition INTO odd. Option (c) borrows the unit delay\u2019s costume \u2014 the register is a parity counter and answers immediately, never one step late. Option (e) has the machine copy its input \u2014 no two-state register can echo an arbitrary string, and even the unit delay opens with 0, never with the input itself.',
        },
        {
          q: 'The unit-delay register runs on the input 1011. The output tape?',
          options: [
            'Tape 1011 \u2014 the register copies its input, delay and all',
            'Tape 1101 \u2014 the register rotates the input, moving the last bit to the front',
            'Tape 0100 \u2014 the parity register\u2019s answer to this input',
            'Tape 1110 \u2014 the input shifted left, with the last bit repeated at the end',
            'Tape 0101 \u2014 the leading 0 (nothing has arrived), then each input bit echoed one step late',
          ],
          answer: 4,
          explain: 'The delay\u2019s two states remember the previous bit and print that memory on every transition: from state 0 read 1 \u2014 print 0, enter state 1; read 0 \u2014 print 1, enter state 0; read 1 \u2014 print 0, enter state 1; read 1 \u2014 print 1, stay: tape 0101, so option (e) holds. Option (a) is the copy \u2014 no machine can print a bit it has not yet read, and the first output must be the start state\u2019s memory, which is 0. Option (b) is the rotation \u2014 moving the LAST bit to the front would require remembering the entire string, exactly the unbounded memory the section\u2019s wall forbids. Option (c) is the PINNED PARITY REGISTER\u2019s tape on this input (its 1011 run would read 0010 \u2014 and 0100 belongs to 1010), a different machine wearing the wrong badge: on 1011 the parity register prints 0010, not 0100, and never 0101. Option (d) opens with 1 \u2014 but the first output is always the convention 0 (nothing has arrived), never an input bit.',
        },
        {
          q: 'The Moore twin of the pinned register runs on 1010. The output tape?',
          options: [
            'Tape 0100 \u2014 the twin prints exactly what the Mealy register prints; the two forms agree tape for tape',
            'Tape 0011 \u2014 the twin prints nothing until the first 0 arrives, then answers in pairs',
            'Tape 10100 \u2014 five symbols: the initial state\u2019s 1 followed by the Mealy tape 0100',
            'Tape 0000 \u2014 the twin has no transitions that print until it returns to A, and this input never does',
            'Tape 00110 \u2014 the initial state\u2019s 0, then 0, 1, 1, 0: one print per state entered, starting at the start',
          ],
          answer: 4,
          explain: 'The Moore census pays before the first input: print h(A) = 0, the initial state\u2019s own symbol; then read 1 \u2014 re-enter A, print 0; read 0 \u2014 enter B, print 1; read 1 \u2014 stay in B, print 1 again (staying is entering); read 0 \u2014 re-enter A, print 0: tape 00110, the initial 0 then 0, 1, 1, 0, so option (e) holds. Option (a) misses the leading print \u2014 the twin owes FIVE symbols for four inputs, |output| = |input| + 1, never the Mealy\u2019s four. Option (b) invents a silence \u2014 a Moore machine prints on EVERY entry, the start\u2019s included, before a single symbol is read. Option (c) leads with 1 \u2014 the start state is A, whose entry-output is 0; a leading 1 would require starting in B. Option (d) reports an all-silent tape \u2014 but the run enters B twice, and B prints 1 on both entries; the twin\u2019s tape carries the count\u2019s running parity, and this input\u2019s parity changes.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Transducer Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the five parts of a finite-state machine with output, then read the pinned Mealy register\u2019s table entry by entry: name the states with their meanings, the input and output alphabets, the start state, and the single table entry that prints 1.',
            solution: [
              'Split the definition into its five parts: a finite set $S$ of states with a start state $s_0$; an input alphabet $I$; an output alphabet $O$; a transition function $f : S \\times I \\to S$; and an output function $g$ \u2014 on the transitions for the Mealy form, $g : S \\times I \\to O$.',
              'Take the register\u2019s states: $A$ \u2014 an even number of 0s has been seen \u2014 and $B$ \u2014 an odd number; the start is $A$, because the empty string has seen zero 0s and zero is even.',
              'Check the alphabets: input $\\{0, 1\\}$, output $\\{0, 1\\}$ \u2014 the machine reads bits and prints bits.',
              'Now the four entries: $(A, 0)$ gives next state $B$ and output 1; $(A, 1)$ gives $A$ and 0; $(B, 0)$ gives $A$ and 0; $(B, 1)$ gives $B$ and 0.',
              'Hence the single 1-entry is $(A, 0)$ \u2014 a 0 read from the even state: the transition INTO odd, the machine\u2019s only announcement.',
            ],
            answer: 'Five parts: states $S$ with start $s_0$, input alphabet, output alphabet, transition $f : S \\times I \\to S$, output $g : S \\times I \\to O$. The register: $A$ = even 0s (start), $B$ = odd 0s; input $\\{0, 1\\}$, output $\\{0, 1\\}$; entries $(A,0) \\to B$ printing 1, $(A,1) \\to A$ printing 0, $(B,0) \\to A$ printing 0, $(B,1) \\to B$ printing 0 \u2014 the lone 1 sits on the transition into odd.',
          },
          {
            q: 'Trace the pinned register on the inputs 0, 00 and 000 \u2014 final state and output tape each time \u2014 then say in one sentence what the machine computes about its input.',
            solution: [
              'Take 0: start in $A$; the 0 is read: move to $B$ and print 1 \u2014 final state $B$, output tape 1.',
              'Take 00: the first 0 moves $A \\to B$ printing 1; the second 0 moves $B \\to A$ printing 0 \u2014 final state $A$, tape 10.',
              'Take 000: $A \\to B$ printing 1, $B \\to A$ printing 0, $A \\to B$ printing 1 again \u2014 final state $B$, tape 101.',
              'Check the pattern across the three tapes \u2014 1, 10, 101: the 1s sit exactly on the odd-numbered 0s and nothing else ever prints 1.',
              'Hence the sentence: the machine is a parity counter for the symbol 0 that prints 1 exactly on the zeros tipping the count odd \u2014 the 1st, 3rd, 5th, and so on.',
            ],
            answer: '0 gives final state $B$ with tape 1; 00 gives $A$ with tape 10; 000 gives $B$ with tape 101. The machine counts 0s modulo 2 and prints 1 exactly on the odd-numbered 0s.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Trace the pinned register on the new input 0110 \u2014 write out each transition, the output tape, and the final state \u2014 and check the parity invariant at every step.',
            solution: [
              'Take the input 0110 symbol by symbol from the start state $A$ (even \u2014 the empty prefix has seen zero 0s).',
              'Read 0: $A \\to B$, output 1 \u2014 the first 0 tips the count odd; invariant: one 0 seen, state $B$ (odd) \u2014 holds.',
              'Read 1: $B \\to B$, output 0 \u2014 a 1 changes neither the state nor the count; three symbols seen, one 0, still $B$ \u2014 holds.',
              'Read 1: $B \\to B$, output 0 \u2014 unchanged again; still one 0, still $B$ \u2014 holds.',
              'Read 0: $B \\to A$, output 0 \u2014 the second 0 returns the count to even; final state $A$, output tape 1000.',
              'Hence the run: tape 1000, ends $A$ \u2014 two 0s, even \u2014 and the tape\u2019s single 1 landed on the first 0, the only zero read from the even state.',
            ],
            answer: 'Transitions: 0: A \u2192 B out 1; 1: B \u2192 B out 0; 1: B \u2192 B out 0; 0: B \u2192 A out 0. Output tape 1000, final state $A$ \u2014 two 0s, even; the lone 1 sits on the first 0, the only transition into odd.',
            figures: [
              {
                caption: 'Solved on the figure: the new input 0110 walked on the pinned register \u2014 the states $A, B, B, B, A$, the four arrows labelled 0 / 1, 1 / 0, 1 / 0, 0 / 0 with the single 1-output orange on the first 0, and the output tape 1000 beneath \u2014 ending even in $A$ with the parity invariant checked at every step.',
                svg: dm902S1(),
              },
            ],
          },
          {
            q: 'Run the Moore twin on the inputs 110 and 00 \u2014 write each print in order \u2014 then reconcile the tape lengths with the Moore census $|\\text{output}| = |\\text{input}| + 1$.',
            solution: [
              'Take 110 on the twin: the initial print comes first \u2014 $h(A) = 0$ \u2014 so the tape opens 0 before any input is read.',
              'Read 1: $A \\to A$, enter $A$, print 0; read 1: $A \\to A$, enter $A$, print 0; read 0: $A \\to B$, enter $B$, print 1 \u2014 tape 0001, final state $B$.',
              'Check the census: input length 3, output length 4 \u2014 exactly $3 + 1$, the initial print plus one per symbol read.',
              'Take 00: initial print 0; read 0: enter $B$, print 1; read 0: enter $A$, print 0 \u2014 tape 010, final state $A$.',
              'Check again: length 2 in, length 3 out \u2014 $2 + 1$; hence the census holds on both runs, and the extra symbol is always the start state\u2019s own, leading the tape.',
            ],
            answer: '110 gives tape 0001, ends $B$; 00 gives tape 010, ends $A$. Tape lengths 4 and 3 for inputs of 3 and 2 \u2014 $|\\text{output}| = |\\text{input}| + 1$ on both, the +1 the initial state\u2019s print $h(A) = 0$.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Build the unit-delay register\u2019s table from its two states \u2014 \u201clast bit 0\u201d (the start) and \u201clast bit 1\u201d \u2014 then trace it on the new input 0010 and confirm the tape is the input delayed one step with the leading 0.',
            solution: [
              'Split the rule: on reading $b$ from the state that remembers $s$, print $s$ \u2014 the remembered bit \u2014 and move to the state that remembers $b$.',
              'Take the four entries: state 0 on 0: print 0, stay in state 0; state 0 on 1: print 0, move to state 1; state 1 on 0: print 1, move to state 0; state 1 on 1: print 1, stay in state 1.',
              'Trace 0010 from the start state 0: read 0 \u2014 print 0, stay in 0; read 0 \u2014 print 0, stay in 0; read 1 \u2014 print 0, move to 1; read 0 \u2014 print 1, move to 0.',
              'Check the tape: 0001 \u2014 the leading 0 (the start state\u2019s memory), then the first three input bits 0, 0, 1 echoed one step late; the input\u2019s final 0 is still owed at a fifth step the tape does not have.',
              'Hence the census: four inputs, four outputs \u2014 a Mealy machine, $|\\text{output}| = |\\text{input}|$ \u2014 with two states, one bit of memory, exactly one step of look-back.',
            ],
            answer: 'Table: state-0 on 0 \u2192 print 0, stay; state-0 on 1 \u2192 print 0, go to state-1; state-1 on 0 \u2192 print 1, go to state-0; state-1 on 1 \u2192 print 1, stay. On 0010: tape 0001, ends in the state remembering 0 \u2014 the input echoed one step late, leading 0, the last bit still owed.',
          },
          {
            q: 'A new machine, read: three states $P_0$ (count of 1s $\\equiv 0 \\bmod 3$), $P_1$ ($\\equiv 1$), $P_2$ ($\\equiv 2$), start $P_0$; on input 1 the machine advances $P_0 \\to P_1 \\to P_2 \\to P_0$, printing 0, 0, 1 on those transitions; on input 0 it stays put and prints 0. Trace 110111 and say what the machine computes.',
            solution: [
              'Take the table first: $(P_0, 1) \\to P_1$ out 0; $(P_1, 1) \\to P_2$ out 0; $(P_2, 1) \\to P_0$ out 1 \u2014 the single 1-output, on the closing arrow of the cycle; every 0-entry is a self-loop printing 0.',
              'Trace 110111 from $P_0$: 1: $P_0 \\to P_1$, out 0; 1: $P_1 \\to P_2$, out 0; 0: $P_2 \\to P_2$, out 0; 1: $P_2 \\to P_0$, out 1; 1: $P_0 \\to P_1$, out 0; 1: $P_1 \\to P_2$, out 0.',
              'Check the tape: 000100 \u2014 the single 1 fires on the third 1 read, exactly when the count of 1s returns to a multiple of 3.',
              'Read the behaviour: the machine counts 1s modulo 3, ignoring 0s entirely, and prints 1 on every THIRD 1 \u2014 a mod-3 counter as a transducer.',
              'Hence the run\u2019s bookkeeping: tape 000100, final state $P_2$ (five 1s, and $5 \\equiv 2 \\bmod 3$) \u2014 a three-state Mealy machine, three circles and six arrows in the diagram census.',
            ],
            answer: 'On 110111: transitions $P_0 \\to P_1$ (0), $P_1 \\to P_2$ (0), $P_2 \\to P_2$ (0), $P_2 \\to P_0$ (1), $P_0 \\to P_1$ (0), $P_1 \\to P_2$ (0); tape 000100, final state $P_2$. The machine counts 1s mod 3 \u2014 printing 1 on every third 1, ignoring 0s.',
            figures: [
              {
                caption: 'Solved on the figure: the third-1 machine \u2014 the states $P_0, P_1, P_2$ counting 1s modulo 3, the 0-arrows as silent self-loops, the 1-cycle $P_0 \\to P_1 \\to P_2 \\to P_0$ with the single 1-output orange on the closing arrow \u2014 and beneath it the run 110111 written out: tape 000100, ends $P_2$.',
                svg: dm902S2(),
              },
            ],
          },
          {
            q: 'The one-state complementer: a Mealy machine with a single state $S$, input alphabet $\\{0, 1\\}$, output alphabet $\\{0, 1\\}$, entries $(S, 0) \\to S$ out 1 and $(S, 1) \\to S$ out 0. Trace it on 101, explain why ONE state suffices, and name the chapter-8 object it mirrors.',
            solution: [
              'Take the table: both entries keep the machine in $S$; the output is the flipped input \u2014 a 0 prints 1, a 1 prints 0.',
              'Trace 101: read 1: $S \\to S$, out 0; read 0: $S \\to S$, out 1; read 1: $S \\to S$, out 0 \u2014 tape 010, final state $S$.',
              'Check the meaning: the machine computes the bitwise complement \u2014 NOT applied to every symbol of the input \u2014 with no memory at all.',
              'Now why one state suffices: the output at each step depends only on the PRESENT input \u2014 nothing about the past matters, so there is nothing to remember, and the single state \u2014 the empty memory \u2014 is exactly enough.',
              'Hence the mirror: the machine is a NOT gate wearing a machine costume \u2014 the memoryless complementer; every one-state Mealy machine is a gate, and every gate is a one-state Mealy machine with a tape attached.',
            ],
            answer: 'On 101: tape 010, final state $S$. One state suffices because the complement of the present bit needs no past \u2014 the machine is memoryless: a one-state Mealy machine is exactly a gate, the NOT gate of lesson 8.2 with an input tape and an output tape attached.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). The pinned register runs on 111000. Write the output tape and the final state, mark which output positions carry the 1s, and justify the final state by the parity invariant.',
            solution: [
              'Take 111000 from the start state $A$: the three 1s are read first, and every 1-entry prints 0 while leaving the state fixed \u2014 the machine sits in $A$ after them, having seen zero 0s.',
              'Check the 1-half: 1: $A \\to A$ out 0; 1: $A \\to A$ out 0; 1: $A \\to A$ out 0 \u2014 tape so far 000, state still $A$.',
              'Now the 0-half: 0: $A \\to B$ out 1 (the 1st zero); 0: $B \\to A$ out 0 (the 2nd); 0: $A \\to B$ out 1 (the 3rd) \u2014 tape 000101, final state $B$.',
              'Mark the 1-positions: output steps 4 and 6 \u2014 the first and third zeros, the odd-numbered ones, exactly as the output law demands.',
              'Hence the invariant check: three 0s is odd, so the final state is $B$ \u2014 and the tape 000101, with its 1s on the odd-numbered zeros, is the law\u2019s signature on this input.',
            ],
            answer: 'Tape 000101, final state $B$ (three 0s \u2014 odd). The 1s sit at output positions 4 and 6: the 1st and 3rd zeros \u2014 every zero read from the even state prints 1, and this input offers two of them.',
          },
          {
            q: 'Exam-style (GATE CS register). Convert the Moore twin into Mealy form by the rule $g(s, a) = h(f(s, a))$: give the four entries, run the converted machine on 1010, and reconcile its tape with the twin\u2019s by the census pair.',
            solution: [
              'Take the twin\u2019s data: states $A$ (entry-output $h(A) = 0$) and $B$ ($h(B) = 1$), start $A$; transitions $f(A, 0) = B$, $f(A, 1) = A$, $f(B, 0) = A$, $f(B, 1) = B$.',
              'Convert by the rule \u2014 print on the transition what the twin prints on arrival: $g(A, 0) = h(B) = 1$; $g(A, 1) = h(A) = 0$; $g(B, 0) = h(A) = 0$; $g(B, 1) = h(B) = 1$.',
              'Check the converted table against the pinned register\u2019s: three entries agree, and $(B, 1)$ differs \u2014 the conversion prints 1 there, the pinned register 0 \u2014 so this is a new machine, not the register: the twin\u2019s function, in Mealy costume.',
              'Run it on 1010: 1: $A \\to A$, out 0; 0: $A \\to B$, out 1; 1: $B \\to B$, out 1; 0: $B \\to A$, out 0 \u2014 tape 0110, four symbols, ends $A$.',
              'Hence the reconciliation: the twin\u2019s tape on 1010 is 00110 \u2014 five symbols \u2014 and the converted machine\u2019s tape 0110 is exactly the twin\u2019s tape minus its leading symbol: the census pair $|\\text{output}| = |\\text{input}| + 1$ and $|\\text{output}| = |\\text{input}|$ witnessed on one input, with the same states throughout.',
            ],
            answer: 'Converted entries: $g(A,0) = 1$ (to $B$), $g(A,1) = 0$ (to $A$), $g(B,0) = 0$ (to $A$), $g(B,1) = 1$ (to $B$). On 1010: tape 0110, ends $A$ \u2014 exactly the twin\u2019s tape 00110 minus its leading symbol; the twin owes $4 + 1$ prints, the conversion $4$, the same two states doing both jobs.',
          },
          {
            q: 'Exam-style (GATE CS register). A two-step delay register has four states \u2014 $D_{00}, D_{01}, D_{10}, D_{11}$, remembering the last two input bits, with $D_{00}$ the start (nothing reads as 00). From state $D_{xy}$ on input $b$ it prints $x$ \u2014 the bit two steps back \u2014 and moves to $D_{yb}$. Trace 1011 and confirm the tape is the input delayed two steps with two leading 0s.',
            solution: [
              'Take the rule from the start state $D_{00}$: on input $b$, print the FIRST component of the state \u2014 the bit from two steps ago \u2014 and slide the window: the new state keeps the old second component and takes $b$ as its second.',
              'Trace 1011: read 1: from $D_{00}$ print 0, move to $D_{01}$; read 0: from $D_{01}$ print 0, move to $D_{10}$.',
              'Check the middle: read 1: from $D_{10}$ print 1, move to $D_{01}$; read 1: from $D_{01}$ print 0, move to $D_{11}$.',
              'Read the tape: 0010 \u2014 two leading 0s (the two missing previous bits), then 1 and 0, the input\u2019s first two bits surfaced two steps late; the input\u2019s last two bits (1 and 1) are still owed, at steps five and six the tape does not have.',
              'Hence the census: four inputs, four outputs \u2014 a Mealy machine \u2014 and four states $= 2^2$, the delay-family state law: the memory holds exactly the last two bits.',
            ],
            answer: 'Tape 0010, ends in $D_{11}$. The four transitions: 1: $D_{00}$ prints 0 \u2192 $D_{01}$; 0: $D_{01}$ prints 0 \u2192 $D_{10}$; 1: $D_{10}$ prints 1 \u2192 $D_{01}$; 1: $D_{01}$ prints 0 \u2192 $D_{11}$ \u2014 the input echoed two steps late, two leading 0s, the final 11 still owed; four states, the $2^2$ law.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). Convert the one-state Mealy complementer \u2014 $(S, 0) \\to S$ out 1, $(S, 1) \\to S$ out 0 \u2014 into Moore form: give the states with their entry-outputs and the transition table, run both machines on the input 101, and explain the state blow-up 1 to 3 by the pair construction.',
            solution: [
              'Split the Moore states into pairs (Mealy state, incoming output): the complementer prints 1 when it reads 0 and 0 when it reads 1 \u2014 so the states entered after a 0 and after a 1 print DIFFERENTLY and must be split.',
              'Take the Moore states: $C$ \u2014 the start, chosen to print 0 (the leading symbol); $M_0$ \u2014 entered after reading a 0, so it prints 1; $M_1$ \u2014 entered after reading a 1, so it prints 0.',
              'Build the table: $C$ on 0 goes to $M_0$; $C$ on 1 goes to $M_1$; $M_0$ on 0 goes to $M_0$, on 1 to $M_1$; $M_1$ on 0 goes to $M_0$, on 1 to $M_1$ \u2014 six arrows, three circles, the inputs on the arrows and the outputs in the circles.',
              'Run 101 on the Moore form: print $h(C) = 0$; read 1 \u2014 enter $M_1$, print 0; read 0 \u2014 enter $M_0$, print 1; read 1 \u2014 enter $M_1$, print 0: tape 0010.',
              'Check against the Mealy: tape 010 \u2014 and the Moore tape is the Mealy tape with one leading symbol added, exactly; the blow-up 1 to 3 is the pair construction priced: one state per (state, incoming output) pair actually reached, plus the start convention \u2014 bounded in general by $|S| \\times |O|$.',
            ],
            answer: 'Moore form: $C$ (start, prints 0), $M_0$ (prints 1), $M_1$ (prints 0); $C$ on 0 \u2192 $M_0$, $C$ on 1 \u2192 $M_1$, $M_0$ on 0 \u2192 $M_0$, $M_0$ on 1 \u2192 $M_1$, $M_1$ on 0 \u2192 $M_0$, $M_1$ on 1 \u2192 $M_1$. On 101: the Mealy prints 010, the Moore prints 0010 \u2014 the same tape plus the start\u2019s leading 0. The blow-up 1 to 3: the (state, incoming output) pair construction, at most $|S| \\times |O|$ states plus a start.',
            figures: [
              {
                caption: 'Solved on the figure: the complementer converted \u2014 left, the one-state Mealy form with its two loops 0 / 1 and 1 / 0 (the memoryless bitwise complementer, printing 010 on 101); right, the three-state Moore form $C$ (out 0), $M_0$ (out 1), $M_1$ (out 0) printing 0010 on the same input \u2014 the pair construction\u2019s blow-up witnessed, and the two tapes differing by exactly the one leading symbol.',
                svg: dm902S3(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). State and prove the delay-family state law: a $k$-step delay register \u2014 out at step $i$ = the input bit at step $i - k$, with $k$ leading 0s \u2014 needs exactly $2^k$ states. Verify the law at $k = 1$ and $k = 2$, and explain why no machine with fewer states can do the job.',
            solution: [
              'Take the construction first: let the states be the possible contents of the window \u2014 the last $k$ bits \u2014 so $2^k$ states suffice: from window $w$ on input $b$, print the oldest bit of $w$ and slide: the new window is the last $k - 1$ bits of $w$ followed by $b$.',
              'Check the witnesses: $k = 1$ \u2014 two states, the unit delay of the lesson, 1011 gives 0101; $k = 2$ \u2014 four states $D_{00}$ to $D_{11}$, 1011 gives 0010 \u2014 the law holds at both storeys.',
              'Now necessity: suppose fewer than $2^k$ states \u2014 then two DIFFERENT windows $w \\neq w\u2019$ share a state, by the pigeonhole principle.',
              'Take the distinguishing continuation: whatever inputs follow, the machine\u2019s next $k$ prints are exactly its current window \u2014 the delay owes the window\u2019s bits before any new input can surface \u2014 so the same state on the same continuation would have to print two different tapes at some step among the first $k$: a deterministic machine cannot.',
              'Hence the count is exact: $2^k$ states, no fewer \u2014 memory is the whole job, and the delay needs all of it; the pigeonhole principle prices every shortcut attempt.',
            ],
            answer: 'Sufficiency: the $2^k$ windows as states, slide and print the oldest bit. Necessity: two windows sharing a state would owe different next-$k$ outputs on the same continuation \u2014 impossible for a deterministic machine, so all $2^k$ windows are distinct states. $k = 1$: two states (1011 \u2192 0101); $k = 2$: four (1011 \u2192 0010); the law $2^k$ is exact.',
          },
          {
            q: 'Exam-style (GATE CS register). Run the pinned Mealy register and its Moore twin on 1001000; show that the twin\u2019s tape minus its leading symbol EQUALS the Mealy tape on this input; then exhibit an input on which the two tapes differ, and name the exact table entry that makes the difference.',
            solution: [
              'Run the Mealy register: the seven transitions of the lesson\u2019s third pinned run \u2014 tape 0100101, final state $B$ (five 0s, odd).',
              'Run the twin: print $h(A) = 0$ first; then one print per state entered: 1: enter $A$, print 0; 0: enter $B$, print 1; 0: enter $A$, print 0; 1: enter $A$, print 0; 0: enter $B$, print 1; 0: enter $A$, print 0; 0: enter $B$, print 1 \u2014 tape 00100101, final state $B$.',
              'Compare: the twin\u2019s tape minus its leading symbol reads 0100101 \u2014 the Mealy tape, symbol for symbol, on THIS input.',
              'Name the reason: the two machines\u2019 output rules agree on every entry except $(B, 1)$ \u2014 the Mealy prints $g(B, 1) = 0$ there, the twin prints $h(B) = 1$ \u2014 and 1001000 never reads a 1 from $B$: both of its 1s arrive while the machine sits in $A$, so the disagreeing entry never fires.',
              'Take the divergent input 1010: its third symbol is a 1 read from $B$ \u2014 the Mealy prints 0 there (tape 0100), the twin prints 1 (tape 00110, whose tail reads 0110) \u2014 the census pair and the entry-level disagreement both visible on one input.',
            ],
            answer: 'Mealy tape 0100101 (ends $B$); twin tape 00100101 (ends $B$) \u2014 equal after the leading symbol, because 1001000 never reads a 1 from $B$. They differ on 1010, whose third symbol is a 1 from $B$: there $g(B,1) = 0$ but $h(B) = 1$, so the Mealy prints 0100 and the twin 00110 (tail 0110).',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research proof. Prove the pinned register\u2019s output law by induction on the input length: on every input string, the output tape carries 1 exactly in the positions of the odd-numbered 0s \u2014 the 1st, 3rd, 5th, and so on \u2014 and 0 everywhere else. Conclude the engine\u2019s three pinned runs as instances.',
            solution: [
              'State the two claims together \u2014 the state invariant and the output law: (I) after any prefix $w$, the machine is in $A$ iff $w$ carries an even number of 0s, and in $B$ iff odd; (O) the $i$-th output symbol is 1 iff the $i$-th input symbol is the $(2j+1)$-th 0 of the input for some $j \\geq 0$.',
              'Base, length 0: the empty run sits in the start state $A$, and the empty string carries zero 0s \u2014 even \u2014 so (I) holds; there are no output positions, so (O) holds vacuously.',
              'Step, part one \u2014 the state: extend the prefix by one symbol. If it is a 1, the entries $(A,1)$ and $(B,1)$ keep the state fixed and add no 0 \u2014 both sides of (I) unchanged. If it is a 0, the entries $(A,0)$ and $(B,0)$ flip the state while the count gains one \u2014 both sides of (I) flip together. Either way (I) survives the extension.',
              'Step, part two \u2014 the output: a 1 is read only through $(A,1)$ or $(B,1)$, both printing 0 \u2014 so positions carrying a 1 in the input never print 1. A 0 read from $B$ (odd before, by (I)) goes to $A$ and prints 0 \u2014 an even-numbered 0, silent. A 0 read from $A$ (even before) goes to $B$ and prints 1 \u2014 and by (I) the count including this 0 is odd, so this 0 is the $(2j+1)$-th for some $j$: exactly the odd-numbered 0s print 1.',
              'Close the induction: (I) and (O) hold at length 0 and survive every one-symbol extension, so both hold for every input length \u2014 the law is proved.',
              'Conclude the instances: 0 \u2014 its single 0 is the 1st, tape 1; 1010 \u2014 the zeros are the 1st and 2nd, tape 0100; 1001000 \u2014 five 0s, so the 1st, 3rd and 5th print, tape 0100101: the engine\u2019s three runs, derived as well as verified.',
            ],
            answer: 'By induction on input length: the state invariant ($A$ iff an even number of 0s) survives every extension, and the output claim rides it \u2014 1s print 0 always; 0s from $B$ print 0 (even-numbered); 0s from $A$ print 1 (odd-numbered, the $(2j+1)$-th). Hence the tape carries 1 exactly on the odd-numbered 0s: 0 \u2192 1, 1010 \u2192 0100, 1001000 \u2192 0100101.',
          },
          {
            q: 'Research proof. Prove the Mealy/Moore equivalence: each form simulates the other with a bounded state change, and the two output tapes differ by at most one leading symbol. Then witness both bounds \u2014 a conversion that keeps the state count, and one that grows it.',
            solution: [
              'Take the objects: a Mealy machine $M = (S, I, O, f, g, s_0)$ and a Moore machine $N = (T, I, O, f\u2019, h, t_0)$, both over the same alphabets.',
              'Moore into Mealy \u2014 the same states: set $T = S$ with $t_0 = s_0$, keep $f\u2019 = f$, and define the transition-output $g\u2019(s, a) = h(f(s, a))$ \u2014 print on the transition exactly what $N$ prints on arriving at $f(s, a)$.',
              'Check the tape: on input $a_1 \\cdots a_m$, the machine $N$ prints $h(t_0)$, then $h$ of each state entered \u2014 $m + 1$ symbols; the conversion prints $g\u2019(s_{i-1}, a_i) = h(f(s_{i-1}, a_i))$ for $i = 1$ to $m$ \u2014 the Moore tape minus its first symbol, symbol for symbol. The state change is the identity: bounded by 1.',
              'Mealy into Moore \u2014 the pairs: let the states be pairs $(s, o)$ \u2014 $s$ the Mealy state, $o$ the output printed on entering it \u2014 with entry-output $h((s, o)) = o$; on input $a$ from $(s, o)$, move to $(f(s, a), g(s, a))$, and choose the start $(s_0, c)$ with any $c \\in O$ as the leading symbol.',
              'Check the tape and the count: the Moore machine prints $c$, then $h$ of each entered pair \u2014 which is, step by step, the Mealy tape \u2014 so the Moore tape is $c$ followed by the Mealy tape; and the pairs number at most $|S| \\times |O|$, a bounded blow-up.',
              'Witness the bounds: the twin\u2019s conversion (the L4 item) keeps the count \u2014 two states in, two states out; the complementer\u2019s conversion (the L5 item) grows it \u2014 one Mealy state becomes three Moore states, $|S| \\times |O| = 1 \\times 2$ plus the start convention. Hence either form simulates the other, the tapes differ by at most the one leading symbol, and the census pair is a convention, not a divide.',
            ],
            answer: 'Moore \u2192 Mealy: the same state set, $g\u2019(s,a) = h(f(s,a))$; the Mealy tape is the Moore tape minus its leading symbol \u2014 state change bounded by 1. Mealy \u2192 Moore: states $(s, o)$ with entry-output $o$, start $(s_0, c)$; at most $|S| \\times |O|$ states, and the Moore tape is $c$ followed by the Mealy tape. Either form simulates the other; the two tapes differ by at most one leading symbol \u2014 the same functions in two costumes.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The Mealy machine',
      latex: 'M = (S, I, O, f, g, s_0): \quad g(s, i) \text{ fires on the transition } f(s, i)',
      note: 'The six-tuple: states S, input alphabet I, output alphabet O, transition function f, OUTPUT function g on the state-input pair, start s0 — output fires on every TRANSITION. The pinned register: S = {A, B}, the odd-0 counter; run 1010 gives outputs 0100 — one output per input symbol, |output| = |input| exactly.',
    },
    {
      kind: 'formula',
      name: 'The Moore machine',
      latex: "M = (S, I, O, f, h, s_0): \quad h(s) \text{ fires on entering } s \implies |\text{output}| = |\text{input}| + 1",
      note: 'The output function h maps STATES to symbols: the machine announces its state on entry — the initial state\u2019s announcement comes first, so the output tape runs one longer than the input. The pinned twin: the same two-state odd-0 register reads 1010 to 00110 (the leading 0 is A\u2019s own announcement). Either form simulates the other — the conversion is bounded and classical (Mealy 1955, Moore 1956).',
    },
    {
      kind: 'formula',
      name: 'The unit delay',
      latex: '\text{out}_t = \text{in}_{t-1}, \qquad \text{out}_1 = 0',
      note: 'The one-bit memory as a machine: each output echoes the PREVIOUS input, the first output a standing 0. The register 1011 gives 0101. One flip-flop\u2019s worth of state suffices — but an unbounded delay would need unbounded state, the finiteness wall 9.3 turns into the pumping lemma.',
    },
    {
      kind: 'formula',
      name: 'The state diagram census',
      latex: '\text{Mealy: one circle per state, one arrow per (state, input) pair, each arrow labelled } i/o',
      note: 'The pinned register\u2019s census: 2 circles, 4 arrows (the complete function demanded — every state, every input has exactly one arrow), each arrow labelled with its input symbol and its output. The Moore diagram moves the output inside the circle (state labels) and leaves the arrows input-only.',
    },
    {
      kind: 'formula',
      name: 'The transducer reading',
      latex: '\text{Mealy: } |\text{out}| = |\text{in}|; \qquad \text{Moore: } |\text{out}| = |\text{in}| + 1',
      note: 'The tape census that separates the two forms on sight: a Mealy machine answers each input symbol with exactly one output; a Moore machine announces its initial state first and then one per transition. Same expressiveness — a Moore machine with n states and m inputs converts to a Mealy machine with n states; the Mealy-to-Moore conversion at most multiplies states by the output alphabet.',
    },
    {
      kind: 'formula',
      name: 'The finiteness wall (the honest limit)',
      latex: 'n \text{ states} \implies \text{after } n{+}1 \text{ symbols some state has repeated}',
      note: 'The pigeonhole law that 9.3 sharpens into the pumping lemma: a machine with n states reading n+1 symbols must revisit a state — the loop it closes is pumpable. Finiteness is the resource and the cage: it makes the machine real (finite hardware, 8.2\u2019s gates) and it caps what the machine can remember (the $0^n 1^n$ wall).',
    },
    {
      kind: 'terms',
      items: [
        { term: 'finite-state machine with output', def: 'A transducer: states, input alphabet, output alphabet, transition function, output function, start state — a string in yields a string out. The machine reads one input symbol per step, moves along its transition function, and emits output; it computes a function from strings to strings, never a verdict (that is 9.3\u2019s recognizer).'},
        { term: 'Mealy machine', def: 'The transition-output form: output fires on every transition, the output function reading the (state, input) pair — the pinned odd-0 register fires 1 exactly on the A-to-B edge (the transition into odd). George Mealy, 1955, Bell Labs. Output tape length equals input tape length, symbol for symbol.'},
        { term: 'Moore machine', def: 'The state-output form: output fires on entering a state, the output function reading the state alone — the twin register announces 0 in A, 1 in B. Edward Moore, 1956. The output tape runs one symbol longer (the initial state\u2019s announcement), and the form is the natural fit for sequential circuit design (Digital Logic Design\u2019s flip-flop outputs).'},
        { term: 'transducer', def: 'The machine-as-function reading: input string to output string, the generalization of 8.2\u2019s combinational circuit (which is the memoryless special case — one state, no memory). The census of the model: vending machines (coins to change), elevators (requests to floors), protocol handlers (packets to packets), traffic controllers (sensors to lights).'},
        { term: 'state diagram', def: 'The machine drawn: one circle per state, one labelled arrow per (state, input) pair — the completeness demanded by the transition function being total. Mealy arrows carry in/out pairs; Moore arrows carry only the input, the output living inside the circle. The double circle (9.3\u2019s acceptance mark) does not appear here — no verdicts, only outputs.'},
        { term: 'the unit delay', def: 'The one-bit-memory application: output the previous input, opening with a standing 0 — 1011 yields 0101. The register shows what finite memory CAN do (echo one step) and previews what it cannot (echo an unbounded history — the pumping lemma\u2019s wall, 9.3\u2019s business).'},
        { term: 'transition function', def: 'The engine\u2019s first table: (state, input symbol) to next state — total on its domain (every pair has exactly one image; no dead ends unless drawn deliberately). The pinned register\u2019s: (A, 0) to B, (A, 1) to A, (B, 0) to A, (B, 1) to B — the four arrows of the census.'},
        { term: 'output function', def: 'The engine\u2019s second table: Mealy\u2019s reads (state, input) and fires on the transition; Moore\u2019s reads the state and fires on entry. The distinction IS the Mealy/Moore distinction — everything else (states, transitions, start) is shared.'},
        { term: 'the vending-machine register', def: 'The textbook Mealy: states as credit levels (0, 5, 10 rupees), inputs as coins, outputs as product/change — the five-rupee-coffee machine is the classical drawing. The register shows the model\u2019s economics: finite states, priced transitions, the exact vending behavior in eight arrows.'},
        { term: 'the finiteness wall', def: 'The pigeonhole shadow over the whole chapter: n states reading n+1 symbols must revisit a state, closing a loop — the loop is the machine\u2019s only memory of its past, and it is a finite resource. 9.3 sharpens this wall into the pumping lemma and prices exactly which languages finite memory can recognize.'},
      ],
    },
  ],
}
