import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* part-dm903.ts — DM RUN 9 seat 9.3 'Finite-State Machines without    */
/* Output and Language Recognition'.  Engine pins (scripts/pins_dm9.py, */
/* dm903 section — 38/38 ALL GREEN) honoured throughout: the pinned    */
/* recognizer — binary strings divisible by 3 (states S0/S1/S2, accept */
/* S0): 0 accepts (0 IS divisible by 3); 1 and 10 reject; 11 accepts   */
/* (3); 110 accepts (6); 111 rejects (7); 1001 accepts (9); the engine */
/* audit — agreement with int(w, 2) % 3 == 0 on every word up to       */
/* length 9 (all 512 words); the empty string accepted (S0: 0 IS       */
/* divisible by 3); the state-diagram census — 3 circles, 6 arrows, 1  */
/* accepting state (double circle); Kleene's theorem named — a        */
/* language is regular exactly when some finite automaton recognizes   */
/* it; the pumping lemma named with the classic witness 0ⁿ1ⁿ (9.1's G1 */
/* derives it, no automaton recognizes it); the NFA named (accepts if */
/* SOME path accepts; the subset construction converts to a DFA); the */
/* minimal-machine census (the mod-3 machine minimal — 3 states, no    */
/* two equivalent, each pair distinguished by some suffix); the dead   */
/* state named (the machine that must track unbounded structure        */
/* cannot close); the Turing doorstep (the unbounded tape recognizes   */
/* exactly the recursively enumerable languages — named forward to     */
/* Theory of Computation and Mathematical Logic's computability        */
/* chapter).                                                          */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the ch-9 register hues; consts named dm903c / f903   */
/* — the cross-seat collision law)                                     */
/* ------------------------------------------------------------------ */
const dm903c = {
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
const f903 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm903 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm903Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm903c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f903}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm903Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm903c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f903}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm903c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm903Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm903c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm903Dot = (x: number, y: number, color = dm903c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm903Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm903Badge = (
  x: number, y: number, s: string,
  fill = dm903c.panel, stroke = dm903c.teal, color = dm903c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm903Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm903Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm903Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm903c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm903Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm903Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* state-diagram helpers — circles (accepting = double), self-loops   */
/* drawn as quadratic arcs, paired edge arrows with per side labels   */
/* ------------------------------------------------------------------ */
const dm903State = (
  x: number, y: number, r: number, name: string,
  accept = false, stroke = dm903c.tealInk,
): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${dm903c.white}" fill-opacity="1" stroke="${stroke}" stroke-width="2.4"/>` +
  (accept ? `<circle cx="${x}" cy="${y}" r="${r - 6.5}" fill="none" stroke="${stroke}" stroke-width="2"/>` : '') +
  dm903Txt(x, y + 4.5, name, 14, dm903c.ink, 'middle', '700')

const dm903Loop = (
  cx: number, cy: number, r: number, angDeg: number,
  label: string, color = dm903c.orange,
): string => {
  const a = (angDeg * Math.PI) / 180
  const rl = 16
  const a1 = a - 0.55, a2 = a + 0.55
  const p1x = cx + Math.cos(a1) * r, p1y = cy + Math.sin(a1) * r
  const p2x = cx + Math.cos(a2) * r, p2y = cy + Math.sin(a2) * r
  const qx = cx + Math.cos(a) * (r + 2.1 * rl), qy = cy + Math.sin(a) * (r + 2.1 * rl)
  const path = `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/>`
  const tx = p2x - qx, ty = p2y - qy
  const tl = Math.hypot(tx, ty)
  const ux = tx / tl, uy = ty / tl
  const bxx = p2x - 5 * ux, byy = p2y - 5 * uy
  const h1x = bxx + 4.5 * uy, h1y = byy - 4.5 * ux
  const h2x = bxx - 4.5 * uy, h2y = byy + 4.5 * ux
  const head = `<polygon points="${p2x.toFixed(1)},${p2y.toFixed(1)} ${h1x.toFixed(1)},${h1y.toFixed(1)} ${h2x.toFixed(1)},${h2y.toFixed(1)}" fill="${color}"/>`
  const lx = cx + Math.cos(a) * (r + 2.1 * rl + 13), ly = cy + Math.sin(a) * (r + 2.1 * rl + 13)
  return path + head + dm903Txt(lx, ly + 3.5, label, 11.5, color, 'middle', '700')
}

const dm903EdgeArrow = (
  ax: number, ay: number, bx: number, by: number, r: number, off: number,
  label: string, color = dm903c.orange,
): string => {
  const dx = bx - ax, dy = by - ay
  const len = Math.hypot(dx, dy)
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const sx = ax + ux * r + px * off, sy = ay + uy * r + py * off
  const ex = bx - ux * r + px * off, ey = by - uy * r + py * off
  const ls = off >= 0 ? 1 : -1
  const lx = (sx + ex) / 2 + px * ls * 13
  const ly = (sy + ey) / 2 + py * ls * 13
  return dm903Arrow(sx, sy, ex, ey, color, 2.2) +
    dm903Txt(lx, ly + 3.5, label, 11.5, color, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* the pinned registers, computed in code — the mod-3 transition       */
/* table, the run, the value map, the pinned census words, and 9.2's   */
/* A/B machine recalled for the recognizer re-read                     */
/* ------------------------------------------------------------------ */
/** the pinned recognizer's transition table — engine-verified */
const dm903Rec: Record<string, Record<string, string>> = {
  S0: { '0': 'S0', '1': 'S1' },
  S1: { '0': 'S2', '1': 'S0' },
  S2: { '0': 'S1', '1': 'S2' },
}
const dm903States = ['S0', 'S1', 'S2']
const dm903Accepting = ['S0']

/** run any table-driven machine on a word — the run protocol itself */
const dm903RunOn = (
  rec: Record<string, Record<string, string>>, word: string, start: string,
): string => {
  let cur = start
  for (const ch of word) cur = rec[cur][ch]
  return cur
}
const dm903Run = (w: string): string => dm903RunOn(dm903Rec, w, 'S0')
const dm903Val = (w: string): number => (w === '' ? 0 : parseInt(w, 2))
const dm903IsAcc = (w: string): boolean => dm903Accepting.includes(dm903Run(w))

/** the eight pinned census words — ε first, then the engine's list */
const dm903CensusWords = ['', '0', '1', '10', '11', '110', '111', '1001']

/** 9.2's A/B machine (even/odd count of 0s), output tape dropped */
const dm903ABRec: Record<string, Record<string, string>> = {
  A: { '0': 'B', '1': 'A' },
  B: { '0': 'A', '1': 'B' },
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — 9.2's machine re-read as a recognizer: the same   */
/* two circles and four arrows, the output labels dropped, the double  */
/* circle on A — the acceptance question replacing the output          */
/* ------------------------------------------------------------------ */
const dm903F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 20, '9.2\u2019S MACHINE, RE-READ AS A RECOGNIZER — THE OUTPUT TAPE DROPPED, THE VERDICT ADDED', 11.5, dm903c.ink, 'middle', '700'))
  const ax = 220, ay = 150, bx = 540, by = 150, r = 36
  parts.push(dm903State(ax, ay, r, 'A', true, dm903c.tealInk))
  parts.push(dm903State(bx, by, r, 'B', false, dm903c.tealInk))
  parts.push(dm903Arrow(122, 90, ax - 25, ay - 24, dm903c.ink, 2.2))
  parts.push(dm903Txt(112, 80, 'start', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Loop(ax, ay, r, -90, '1', dm903c.orange))
  parts.push(dm903Loop(bx, by, r, -90, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(ax, ay, bx, by, r, 14, '0', dm903c.orange))
  parts.push(dm903EdgeArrow(bx, by, ax, ay, r, 14, '0', dm903c.orange))
  parts.push(dm903Txt(ax, ay + 60, 'even number of 0s — the ACCEPTING state', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(bx, by + 60, 'odd number of 0s — reject', 9.5, dm903c.mid, 'middle', '700'))
  // the traced runs, computed by the same run protocol
  const runs: Array<[string, string]> = [
    ['1010', 'accepts — two 0s, an even count'],
    ['1001000', 'rejects — three 0s, an odd count'],
  ]
  runs.forEach((rn, i) => {
    const x = 140 + i * 372
    parts.push(dm903Rect(x - 118, 222, 236, 42, 8, i === 0 ? dm903c.panel2 : dm903c.white, 0.95, i === 0 ? dm903c.amber : dm903c.sep, 1.6))
    parts.push(dm903Txt(x, 239, 'run ' + rn[0] + ' — ends in ' + dm903RunOn(dm903ABRec, rn[0], 'A'), 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(x, 256, rn[1], 9, i === 0 ? dm903c.orange : dm903c.red, 'middle', '700'))
  })
  parts.push(dm903Rect(26, 276, 708, 56, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 296, 'the same diagram 9.2 drew — two circles, four arrows, the output labels dropped — with the question changed: not WHAT DOES IT PRINT but WHERE DOES IT END', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 315, 'the census: every word over {0, 1} now receives a VERDICT — accept when the run ends in the double circle A, reject when it ends in B — no third answer; and the empty string accepts, for it ends where it starts: in A', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 348, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the mod-3 state diagram: 3 circles, 6 arrows, 1    */
/* accepting state (S0 double-circled) — the engine's own table drawn  */
/* ------------------------------------------------------------------ */
const dm903F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 22, 'THE MOD-3 RECOGNIZER — 3 CIRCLES, 6 ARROWS, 1 ACCEPTING STATE', 12.5, dm903c.ink, 'middle', '700'))
  const s0x = 380, s0y = 128, s1x = 185, s1y = 322, s2x = 575, s2y = 322, r = 36
  parts.push(dm903State(s0x, s0y, r, 'S0', true, dm903c.tealInk))
  parts.push(dm903State(s1x, s1y, r, 'S1', false, dm903c.tealInk))
  parts.push(dm903State(s2x, s2y, r, 'S2', false, dm903c.tealInk))
  parts.push(dm903Arrow(258, 56, s0x - 31, s0y - 17, dm903c.ink, 2.2))
  parts.push(dm903Txt(246, 46, 'start', 10, dm903c.ink, 'middle', '700'))
  // the six arrows — each engine-checked against dm903Rec
  parts.push(dm903Loop(s0x, s0y, r, -90, '0', dm903c.orange))
  parts.push(dm903Loop(s2x, s2y, r, -30, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(s0x, s0y, s1x, s1y, r, 15, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(s1x, s1y, s0x, s0y, r, 15, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(s1x, s1y, s2x, s2y, r, 15, '0', dm903c.orange))
  parts.push(dm903EdgeArrow(s2x, s2y, s1x, s1y, r, 15, '0', dm903c.orange))
  parts.push(dm903Txt(452, 110, '\u2261 0 (mod 3) — ACCEPTING', 10, dm903c.orange, 'start', '700'))
  parts.push(dm903Txt(s1x, s1y + 62, '\u2261 1 (mod 3) — reject', 9.5, dm903c.mid, 'middle', '700'))
  parts.push(dm903Txt(s2x, s2y + 62, '\u2261 2 (mod 3) — reject', 9.5, dm903c.mid, 'middle', '700'))
  parts.push(dm903Rect(26, 404, 708, 58, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 424, 'the census: 3 circles, 6 arrows, 1 accepting state — S0 drawn as the DOUBLE circle — and every state owns exactly one arrow per symbol: the map is complete, the machine never stalls', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 445, 'the empty string: its run has no steps and ends where it begins — in S0 — so ε IS accepted: its value is 0, and 0 IS divisible by 3', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 474, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the doubling-rule panel: why reading a bit maps    */
/* mod 3 as it does — value update 2v + b, residue update (2r+b) mod 3, */
/* the six cells, and the walk on 1001                                  */
/* ------------------------------------------------------------------ */
const dm903F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE DOUBLING RULE — READING A BIT DOUBLES THE VALUE AND ADDS THE BIT', 12, dm903c.ink, 'middle', '700'))
  // left panel — the update and the six cells
  parts.push(dm903Rect(26, 38, 430, 272, 10, dm903c.panel, 0.4, dm903c.sep, 1.6))
  parts.push(dm903Txt(241, 58, 'THE UPDATE, ON THE VALUE', 10.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(241, 78, 'append bit b to a numeral of value v:', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(146, 88, 190, 26, 6, dm903c.white, 1, dm903c.green, 1.8))
  parts.push(dm903Txt(241, 106, 'new value = 2v + b', 11.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(241, 130, '101 = 5; append 1: 1011 = 11 = 2 \u00d7 5 + 1', 9.5, dm903c.mid, 'middle', '700'))
  parts.push(dm903Txt(241, 152, 'and on the residue r = v mod 3:', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(120, 174, 'from state', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(250, 174, 'read 0', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(376, 174, 'read 1', 9, dm903c.tealInk, 'middle', '700'))
  for (let r = 0; r < 3; r++) {
    const y = 196 + r * 36
    parts.push(dm903Txt(120, y + 4, 'S' + r + ' (r = ' + r + ')', 9.5, dm903c.ink, 'middle', '700'))
    for (let b = 0; b < 2; b++) {
      const val = 2 * r + b
      const res = val % 3
      const cell = '2 \u00d7 ' + r + ' + ' + b + ' = ' + val + ' \u2261 ' + res + ' \u2192 S' + res
      const hot = res === 0
      parts.push(dm903Rect(b === 0 ? 176 : 306, y - 12, 148, 25, 5, hot ? dm903c.panel2 : dm903c.white, 0.95, hot ? dm903c.amber : dm903c.sep, 1.2))
      parts.push(dm903Txt(250, y + 4, cell, 8.6, hot ? dm903c.orange : dm903c.ink, 'middle', '700'))
    }
  }
  // right panel — the walk on 1001, computed
  parts.push(dm903Rect(470, 38, 264, 272, 10, dm903c.white, 0.9, dm903c.sep, 1.6))
  parts.push(dm903Txt(602, 58, 'THE WALK ON 1001', 10.5, dm903c.tealInk, 'middle', '700'))
  const word = '1001'
  parts.push(dm903Txt(516, 80, 'prefix', 8.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(590, 80, 'value', 8.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(654, 80, 'mod 3', 8.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(710, 80, 'state', 8.5, dm903c.tealInk, 'middle', '700'))
  for (let k = 0; k <= word.length; k++) {
    const pre = word.slice(0, k)
    const v = dm903Val(pre)
    const y = 100 + k * 32
    const acc = k === word.length
    if (acc) parts.push(dm903Rect(478, y - 13, 248, 27, 5, dm903c.panel2, 0.95, dm903c.amber, 1.8))
    else parts.push(dm903Rect(478, y - 13, 248, 27, 5, k % 2 === 0 ? dm903c.panel : dm903c.white, 0.8, dm903c.sep, 1))
    parts.push(dm903Txt(516, y + 4, k === 0 ? '\u03b5' : pre, 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(590, y + 4, String(v), 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(654, y + 4, String(v % 3), 10, dm903c.mid, 'middle', '700'))
    parts.push(dm903Txt(710, y + 4, dm903Run(pre), 10, acc ? dm903c.orange : dm903c.ink, 'middle', '700'))
  }
  parts.push(dm903Txt(602, 292, 'the state is always the value mod 3', 8.8, dm903c.mid, 'middle', '700'))
  // census strip
  parts.push(dm903Rect(26, 322, 708, 46, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 342, 'reading a bit b transforms the value v into 2v + b — the old bits shift one place left, the new bit rides in at the units place — so the residue r becomes (2r + b) mod 3', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 360, 'six cells of arithmetic ARE the machine\u2019s six arrows — nothing was memorized: the transition table is the doubling rule worn as a diagram', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the accept/reject census table: the eight pinned   */
/* words with their lengths, values, final states and verdicts         */
/* ------------------------------------------------------------------ */
const dm903F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE ACCEPT/REJECT CENSUS — THE EIGHT PINNED WORDS AND THEIR FINAL STATES', 12, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(26, 34, 708, 26, 6, dm903c.tealInk, 0.12, dm903c.tealInk, 1.3))
  parts.push(dm903Txt(90, 51, 'WORD', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(230, 51, 'LENGTH', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(350, 51, 'VALUE (DECIMAL)', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(490, 51, 'FINAL STATE', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(630, 51, 'VERDICT', 9.5, dm903c.tealInk, 'middle', '700'))
  dm903CensusWords.forEach((w, i) => {
    const y = 64 + i * 36
    const acc = dm903IsAcc(w)
    if (acc) parts.push(dm903Rect(28, y, 704, 34, 5, dm903c.panel2, 0.95, dm903c.amber, 1.8))
    else parts.push(dm903Rect(28, y, 704, 34, 5, i % 2 === 0 ? dm903c.white : dm903c.panel, 0.9, dm903c.sep, 1.1))
    parts.push(dm903Txt(90, y + 21, w === '' ? '\u03b5 (the empty string)' : w, 11, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(230, y + 21, String(w.length), 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(350, y + 21, String(dm903Val(w)), 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(490, y + 21, dm903Run(w) + (acc ? ' — accepting' : ''), 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(630, y + 21, acc ? 'ACCEPT' : 'reject', 10.5, acc ? dm903c.orange : dm903c.red, 'middle', '700'))
  })
  parts.push(dm903Rect(26, 360, 708, 56, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 380, 'accepts: \u03b5 and 0 (0 IS divisible by 3), 11 (3), 110 (6), 1001 (9) — every accepted value is a multiple of 3, every multiple of the census IS accepted', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 400, 'rejects: 1 (1), 10 (2), 111 (7) — final states S1, S2, S1, none accepting — and every verdict is one fact: the final state is or is not the double circle S0', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 424, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the 512-word engine audit, summarized: the          */
/* per-length census computed, the totals, and the agreement line      */
/* ------------------------------------------------------------------ */
const dm903F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE ENGINE AUDIT — ALL 512 WORDS UP TO LENGTH 9, MACHINE AGAINST ARITHMETIC', 11.5, dm903c.ink, 'middle', '700'))
  // left panel — the per-length census, computed
  parts.push(dm903Rect(26, 38, 400, 330, 10, dm903c.panel, 0.4, dm903c.sep, 1.6))
  parts.push(dm903Txt(226, 58, 'THE PER-LENGTH CENSUS, COMPUTED', 10.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(90, 82, 'length', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(190, 82, 'words', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(296, 82, 'accepted', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(376, 82, 'rejected', 9, dm903c.tealInk, 'middle', '700'))
  let totN = 0, totA = 0
  for (let L = 1; L <= 9; L++) {
    let n = 0, a = 0
    for (let i = 0; i < 512; i++) {
      const w = i.toString(2)
      if (w.length !== L) continue
      n++
      if (dm903IsAcc(w)) a++
    }
    totN += n
    totA += a
    const y = 100 + (L - 1) * 28
    parts.push(dm903Rect(38, y - 12, 376, 25, 5, L % 2 === 0 ? dm903c.white : dm903c.panel, 0.9, dm903c.sep, 1))
    parts.push(dm903Txt(90, y + 4, String(L), 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(190, y + 4, String(n), 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(296, y + 4, String(a), 10, dm903c.green, 'middle', '700'))
    parts.push(dm903Txt(376, y + 4, String(n - a), 10, dm903c.red, 'middle', '700'))
  }
  // right panel — the totals
  parts.push(dm903Rect(446, 38, 288, 330, 10, dm903c.white, 0.9, dm903c.sep, 1.6))
  parts.push(dm903Txt(590, 58, 'THE TOTALS', 10.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Rect(462, 72, 256, 36, 7, dm903c.panel, 1, dm903c.green, 1.8))
  parts.push(dm903Txt(590, 95, totN + ' words — every word up to length 9', 10.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(590, 128, 'the 512 binary numerals from 0', 9.5, dm903c.mid, 'middle'))
  parts.push(dm903Txt(590, 144, 'to 111111111 — lengths 1 through 9', 9.5, dm903c.mid, 'middle'))
  parts.push(dm903Txt(590, 176, totA + ' accepted \u00b7 ' + (totN - totA) + ' rejected', 11, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(590, 194, 'the accepts are exactly the values', 9.5, dm903c.mid, 'middle'))
  parts.push(dm903Txt(590, 210, 'that int(w, 2) % 3 == 0 certifies', 9.5, dm903c.mid, 'middle'))
  parts.push(dm903Rect(462, 226, 256, 40, 7, dm903c.panel2, 0.95, dm903c.amber, 1.8))
  parts.push(dm903Txt(590, 242, 'agreement: 512 of 512', 11, dm903c.orange, 'middle', '700'))
  parts.push(dm903Txt(590, 258, 'zero disagreements — the audit is total', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(590, 292, '\u03b5 is in the census — accepted,', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(590, 308, 'for its value is 0 and 0 IS divisible', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(590, 324, 'by 3: S0\u2019s double circle is earned', 9.5, dm903c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm903Rect(26, 380, 708, 46, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 400, 'the engine wrote out the 512 binary numerals from 0 to 111111111 — every word up to length 9 — ran each through the machine and through the arithmetic, and the recognizer agreed with int(w, 2) % 3 == 0 on every one', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 418, '512 checks, 512 agreements — and the L6 proof explains why the census could never have failed: the state is always the value mod 3, so agreement is a theorem, not a lucky sample', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 438, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the closure constructions: union as the product    */
/* machine (both at once), complement as the swapped accepting set —   */
/* drawn on the pinned machine for the complement side                 */
/* ------------------------------------------------------------------ */
const dm903F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE CLOSURE CENSUS — UNION AND COMPLEMENT, ONE-LINE CONSTRUCTIONS', 12, dm903c.ink, 'middle', '700'))
  // left panel — union via the product machine
  parts.push(dm903Rect(26, 40, 352, 282, 10, dm903c.panel, 0.4, dm903c.sep, 1.6))
  parts.push(dm903Txt(202, 60, 'UNION — RUN BOTH MACHINES AT ONCE', 10.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(202, 76, 'M\u2081 — any regular machine, states p:', 8.5, dm903c.mid, 'middle', '700'))
  const p1 = [[74, 100], [136, 100], [198, 100], [260, 100]]
  p1.forEach((c, i) => {
    parts.push(dm903State(c[0], c[1], 14, 'p' + i, i === 2 || i === 3))
    if (i < 3) parts.push(dm903Arrow(c[0] + 15, c[1], c[0] + 45, c[1], dm903c.teal, 1.6))
  })
  parts.push(dm903Txt(202, 134, 'M\u2082 — any regular machine, states q:', 8.5, dm903c.mid, 'middle', '700'))
  const q1 = [[96, 158], [158, 158], [220, 158], [282, 158]]
  q1.forEach((c, i) => {
    parts.push(dm903State(c[0], c[1], 14, 'q' + i, i === 1))
    if (i < 3) parts.push(dm903Arrow(c[0] + 15, c[1], c[0] + 45, c[1], dm903c.teal, 1.6))
  })
  parts.push(dm903Arrow(202, 184, 202, 204, dm903c.orange, 2.2))
  parts.push(dm903Txt(202, 224, 'the pair (p, q) — ONE state of the product machine', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(46, 236, 312, 30, 7, dm903c.panel2, 0.95, dm903c.amber, 1.8))
  parts.push(dm903Txt(202, 256, 'accept when p \u2208 A\u2081 OR q \u2208 A\u2082', 10.5, dm903c.orange, 'middle', '700'))
  parts.push(dm903Txt(202, 286, 'at most |S\u2081| \u00d7 |S\u2082| states — finite \u00d7 finite is finite', 8.5, dm903c.mid, 'middle', '700'))
  // right panel — complement by swapping the accepting set
  parts.push(dm903Rect(398, 40, 336, 282, 10, dm903c.white, 0.9, dm903c.sep, 1.6))
  parts.push(dm903Txt(566, 60, 'COMPLEMENT — SWAP THE DOUBLE CIRCLES', 10.5, dm903c.tealInk, 'middle', '700'))
  const c0x = 470, c0y = 128, c1x = 662, c1y = 128, c2x = 566, c2y = 236, rr = 24
  parts.push(dm903State(c0x, c0y, rr, 'S0', false, dm903c.tealInk))
  parts.push(dm903State(c1x, c1y, rr, 'S1', true, dm903c.tealInk))
  parts.push(dm903State(c2x, c2y, rr, 'S2', true, dm903c.tealInk))
  parts.push(dm903Loop(c0x, c0y, rr, -90, '0', dm903c.orange))
  parts.push(dm903Loop(c2x, c2y, rr, 30, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(c0x, c0y, c1x, c1y, rr, 11, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(c1x, c1y, c0x, c0y, rr, 11, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(c1x, c1y, c2x, c2y, rr, 11, '0', dm903c.orange))
  parts.push(dm903EdgeArrow(c2x, c2y, c1x, c1y, rr, 11, '0', dm903c.orange))
  parts.push(dm903Txt(566, 288, 'A = {S1, S2} — accepts exactly the strings NOT divisible by 3', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(566, 306, 'same states, same six arrows, one flipped set', 8.5, dm903c.mid, 'middle', '700'))
  // census strip
  parts.push(dm903Rect(26, 336, 708, 46, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 356, 'union: the product machine, both at once · complement: swap A with S \u2212 A · intersection: the product with BOTH accepting, or De Morgan — L\u2081 \u2229 L\u2082 = complement of (complement of L\u2081 \u222a complement of L\u2082)', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 374, 'each construction is ONE LINE, and each stays finite — the regular languages are CLOSED under union, complement and intersection', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 394, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the NFA for strings ending in 01 (some-path        */
/* acceptance) and the subset construction converting it to a DFA       */
/* ------------------------------------------------------------------ */
const dm903Nfa: Record<string, Record<string, string[]>> = {
  q0: { '0': ['q0', 'q1'], '1': ['q0'] },
  q1: { '0': [], '1': ['q2'] },
  q2: { '0': [], '1': [] },
}
const dm903NfaStep = (set: string[], ch: string): string[] => {
  const nxt = new Set<string>()
  for (const s of set) for (const t of dm903Nfa[s][ch]) nxt.add(t)
  return [...nxt].sort()
}
const dm903NfaRun = (w: string): string[] => {
  let cur = ['q0']
  for (const ch of w) cur = dm903NfaStep(cur, ch)
  return cur
}

const dm903F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE NFA — ACCEPTS IF SOME PATH ACCEPTS — AND THE SUBSET CONSTRUCTION', 11.5, dm903c.ink, 'middle', '700'))
  // left panel — the NFA
  parts.push(dm903Rect(26, 38, 396, 300, 10, dm903c.panel, 0.4, dm903c.sep, 1.6))
  parts.push(dm903Txt(224, 58, 'THE NFA FOR STRINGS ENDING IN 01', 10.5, dm903c.tealInk, 'middle', '700'))
  const qx = [104, 240, 368], qy = 168, qr = 26
  parts.push(dm903State(qx[0], qy, qr, 'q0', false, dm903c.tealInk))
  parts.push(dm903State(qx[1], qy, qr, 'q1', false, dm903c.tealInk))
  parts.push(dm903State(qx[2], qy, qr, 'q2', true, dm903c.tealInk))
  parts.push(dm903Arrow(40, 128, qx[0] - 19, qy - 18, dm903c.ink, 2.2))
  parts.push(dm903Txt(34, 118, 'start', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Loop(qx[0], qy, qr, -90, '0, 1', dm903c.orange))
  parts.push(dm903EdgeArrow(qx[0], qy, qx[1], qy, qr, 10, '0', dm903c.orange))
  parts.push(dm903EdgeArrow(qx[1], qy, qx[2], qy, qr, 10, '1', dm903c.orange))
  parts.push(dm903Txt(224, 232, 'on 0 from q0: the loop AND the advance — the machine takes BOTH', 8.6, dm903c.amber, 'middle', '700'))
  parts.push(dm903Txt(224, 246, 'it does not choose: every branch is explored, and the word', 8.6, dm903c.mid, 'middle'))
  parts.push(dm903Txt(224, 259, 'is accepted when SOME branch ends in the double circle q2', 8.6, dm903c.mid, 'middle'))
  // the two runs, computed by the set-run
  const runs: Array<[string, string]> = [['1001', 'ends in 01 — ACCEPT'], ['11', 'no path reaches q2 — reject']]
  runs.forEach((rn, i) => {
    const y = 280 + i * 26
    const set = dm903NfaRun(rn[0])
    parts.push(dm903Rect(40, y - 12, 368, 23, 5, i === 0 ? dm903c.panel2 : dm903c.white, 0.95, i === 0 ? dm903c.amber : dm903c.sep, 1.4))
    parts.push(dm903Txt(224, y + 3, 'run ' + rn[0] + ': the reachable set ends ' + '{' + set.join(', ') + '}' + ' — ' + rn[1], 8.4, i === 0 ? dm903c.orange : dm903c.red, 'middle', '700'))
  })
  // right panel — the subset construction, computed
  parts.push(dm903Rect(442, 38, 292, 300, 10, dm903c.white, 0.9, dm903c.sep, 1.6))
  parts.push(dm903Txt(588, 58, 'THE SUBSET CONSTRUCTION, COMPUTED', 10, dm903c.tealInk, 'middle', '700'))
  const sets: string[][] = [['q0'], ['q0', 'q1'], ['q0', 'q2']]
  const show = (s: string[]): string => '{' + s.join(', ') + '}'
  parts.push(dm903Txt(488, 82, 'state', 8.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(588, 82, 'on 0', 8.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(678, 82, 'on 1', 8.5, dm903c.tealInk, 'middle', '700'))
  sets.forEach((s, i) => {
    const y = 100 + i * 46
    const acc = s.includes('q2')
    if (acc) parts.push(dm903Rect(450, y - 13, 276, 40, 6, dm903c.panel2, 0.95, dm903c.amber, 1.8))
    else parts.push(dm903Rect(450, y - 13, 276, 40, 6, i % 2 === 0 ? dm903c.white : dm903c.panel, 0.9, dm903c.sep, 1))
    parts.push(dm903Txt(488, y + 4, show(s), 9, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(588, y + 4, show(dm903NfaStep(s, '0')), 9, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(678, y + 4, show(dm903NfaStep(s, '1')), 9, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(488, y + 16, '', 8, dm903c.mid, 'middle'))
    parts.push(dm903Txt(588, y + 18, acc ? 'ACCEPTING — contains q2' : 'not accepting', 7.8, acc ? dm903c.orange : dm903c.mid, 'middle', '700'))
  })
  parts.push(dm903Txt(588, 258, 'three reachable subsets — the DFA', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(588, 272, 'has three states; the construction', 9, dm903c.mid, 'middle'))
  parts.push(dm903Txt(588, 286, 'allows 2 to the n — 8 — three reached', 9, dm903c.mid, 'middle'))
  parts.push(dm903Txt(588, 310, 'same language: strings ending in 01', 8.8, dm903c.green, 'middle', '700'))
  // census strip
  parts.push(dm903Rect(26, 352, 708, 46, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 372, 'the NFA is easier to DESIGN — guess and check — and the DFA is easier to RUN: the subset construction converts any NFA into a DFA whose states are SETS of NFA states', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 390, 'the two models recognize EXACTLY the same languages — nondeterminism buys no new language, only shorter designs — and the depth belongs to the CS shelf\u2019s Theory of Computation, named forward', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 410, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the minimal-machine census: the three pairs, each   */
/* distinguished by a suffix — computed by running the suffixes         */
/* ------------------------------------------------------------------ */
const dm903F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE MINIMAL-MACHINE CENSUS — EACH PAIR DISTINGUISHED BY A SUFFIX', 12, dm903c.ink, 'middle', '700'))
  const pairs: Array<[string, string, string]> = [
    ['S0', 'S1', '0'],
    ['S0', 'S2', '0'],
    ['S1', 'S2', '1'],
  ]
  parts.push(dm903Rect(26, 36, 492, 208, 10, dm903c.panel, 0.4, dm903c.sep, 1.6))
  parts.push(dm903Txt(272, 56, 'THE PAIRWISE SUFFIX WITNESS, COMPUTED', 10.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(88, 80, 'pair', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(184, 80, 'suffix', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(316, 80, 'from the first', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(452, 80, 'from the second', 9, dm903c.tealInk, 'middle', '700'))
  pairs.forEach((p, i) => {
    const a = dm903RunOn(dm903Rec, p[2], p[0])
    const b = dm903RunOn(dm903Rec, p[2], p[1])
    const av = dm903Accepting.includes(a)
    const bv = dm903Accepting.includes(b)
    const y = 100 + i * 44
    parts.push(dm903Rect(36, y - 13, 472, 38, 6, dm903c.panel2, 0.95, dm903c.amber, 1.6))
    parts.push(dm903Txt(88, y + 4, '(' + p[0] + ', ' + p[1] + ')', 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(184, y + 4, p[2], 11, dm903c.orange, 'middle', '700'))
    parts.push(dm903Txt(316, y + 4, p[0] + ' \u2192 ' + a + (av ? ' — ACCEPT' : ' — reject'), 9.5, av ? dm903c.green : dm903c.red, 'middle', '700'))
    parts.push(dm903Txt(452, y + 4, p[1] + ' \u2192 ' + b + (bv ? ' — ACCEPT' : ' — reject'), 9.5, bv ? dm903c.green : dm903c.red, 'middle', '700'))
    parts.push(dm903Txt(272, y + 28, 'the same suffix, two different verdicts — the states are NOT equivalent', 8.2, dm903c.mid, 'middle'))
  })
  // right panel — the meaning
  parts.push(dm903Rect(534, 36, 200, 208, 10, dm903c.white, 0.9, dm903c.sep, 1.6))
  parts.push(dm903Txt(634, 58, 'THE MEANING', 10.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(634, 84, 'EQUIVALENT states:', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(634, 99, 'no suffix separates', 8.6, dm903c.mid, 'middle'))
  parts.push(dm903Txt(634, 113, 'them — merge them', 8.6, dm903c.mid, 'middle'))
  parts.push(dm903Txt(634, 140, 'DISTINGUISHABLE states:', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(634, 155, 'some suffix does', 8.6, dm903c.mid, 'middle'))
  parts.push(dm903Txt(634, 169, 'separate them —', 8.6, dm903c.mid, 'middle'))
  parts.push(dm903Txt(634, 183, 'keep both', 8.6, dm903c.mid, 'middle'))
  parts.push(dm903Rect(546, 196, 176, 34, 6, dm903c.panel2, 0.95, dm903c.amber, 1.8))
  parts.push(dm903Txt(634, 212, 'here: no two equivalent', 9, dm903c.orange, 'middle', '700'))
  parts.push(dm903Txt(634, 226, '3 states is the census — MINIMAL', 9, dm903c.orange, 'middle', '700'))
  // census strip
  parts.push(dm903Rect(26, 258, 708, 46, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 278, 'three states, no two equivalent, each pair distinguished by a suffix of length 1 — the mod-3 machine is MINIMAL: merging any two would break the suffix witness and change the language', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 296, 'the method — distinguish every pair, merge the indistinguishable, keep the survivors — is machine minimization; the theorem behind it (Myhill\u2013Nerode) is the CS shelf\u2019s register, named forward', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 314, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the pumping-lemma panel: the revisited state, the   */
/* pumpable loop, and the pumped family — every variant accepted        */
/* ------------------------------------------------------------------ */
const dm903F9 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE PUMPING LEMMA — A LONG ENOUGH ACCEPTED WORD REVISITS A STATE, AND THE LOOP PUMPS', 11.5, dm903c.ink, 'middle', '700'))
  // the state path — q0..q7, with q2 = q5 the revisit
  const n = 8
  const stx = (i: number): number => 60 + i * 92
  const sty = 100
  const labels = ['q0', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7']
  for (let i = 0; i < n; i++) {
    const repeat = i === 2 || i === 5
    parts.push(dm903State(stx(i), sty, 17, labels[i], false, repeat ? dm903c.amber : dm903c.tealInk))
    if (i < n - 1) parts.push(dm903Arrow(stx(i) + 18, sty, stx(i + 1) - 18, sty, dm903c.teal, 1.6))
  }
  // the revisit arc — the same state, revisited
  parts.push(`<path d="M ${stx(2)} ${sty - 26} Q ${(stx(2) + stx(5)) / 2} ${sty - 74} ${stx(5)} ${sty - 26}" fill="none" stroke="${dm903c.amber}" stroke-width="2.2" stroke-dasharray="6 4" stroke-linecap="round"/>`)
  parts.push(dm903Txt(380, 42, 'the loop y — the SAME state, revisited', 10.5, dm903c.amber, 'middle', '700'))
  parts.push(dm903Halo(stx(2), sty - 34, 'state q2', 9, dm903c.amber, 'middle', '700'))
  parts.push(dm903Halo(stx(5), sty - 34, 'state q2 again', 9, dm903c.amber, 'middle', '700'))
  // the brackets — x, y, z
  parts.push(dm903Line(60, 134, stx(2), 134, dm903c.tealInk, 1.8))
  parts.push(dm903Line(stx(2), 134, stx(5), 134, dm903c.amber, 2.6))
  parts.push(dm903Line(stx(5), 134, 704, 134, dm903c.tealInk, 1.8))
  parts.push(dm903Line(60, 128, 60, 140, dm903c.tealInk, 1.8))
  parts.push(dm903Line(704, 128, 704, 140, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(150, 156, 'x — before the loop', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(382, 156, 'y — the loop, at least one symbol', 9.5, dm903c.amber, 'middle', '700'))
  parts.push(dm903Txt(612, 156, 'z — after the loop', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(380, 184, 'p states on the board, a word of length at least p — some state repeats along the run (pigeonhole), and the repeat closes a loop', 9.5, dm903c.ink, 'middle', '700'))
  // the pumped family — computed widths
  const unit = 26
  const bx = 120
  const fam: Array<[number, string]> = [
    [0, 'xz — the loop CUT OUT — still in L'],
    [1, 'xyz — the word itself'],
    [2, 'xyyz — the loop TWICE — still in L'],
    [3, 'xyyyz — the loop three times — in L'],
  ]
  fam.forEach((f, i) => {
    const y = 216 + i * 42
    const wX = 3 * unit, wY = f[0] * unit, wZ = 2 * unit
    parts.push(dm903Rect(bx, y, wX, 20, 4, dm903c.teal, 0.25, dm903c.tealInk, 1.6))
    for (let k = 0; k < f[0]; k++) {
      parts.push(dm903Rect(bx + wX + k * unit, y, unit, 20, 4, dm903c.panel2, 0.95, dm903c.amber, 1.8))
    }
    parts.push(dm903Rect(bx + wX + wY, y, wZ, 20, 4, dm903c.teal, 0.25, dm903c.tealInk, 1.6))
    parts.push(dm903Txt(76, y + 14, 'i = ' + f[0], 10, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(bx + wX + wY + wZ + 16, y + 14, '\u2208 L', 11, dm903c.green, 'start', '700'))
    parts.push(dm903Txt(bx + wX + wY + wZ + 56, y + 14, f[1], 8.8, dm903c.mid, 'start'))
  })
  // census strip
  parts.push(dm903Rect(26, 372, 708, 46, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 392, 'every pumped variant lands the machine in the SAME final state — cut the loop out (i = 0) or repeat it (i = 2, 3, ...): after the loop the machine is exactly where it was, and the rest of the run is identical', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 410, 'the pigeonhole reading of finiteness: p states, an accepted word of length at least p, a repeated state — the segment between the two visits is the pumpable loop y, with |xy| at most p', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 430, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F10 — the strict chain: nested boxes DFA ⊂ PDA ⊂ TM,    */
/* each class witnessed at its boundary                                */
/* ------------------------------------------------------------------ */
const dm903F10 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE STRICT CHAIN — DFA \u2282 PDA \u2282 TM, EACH CLASS WITNESSED', 12, dm903c.ink, 'middle', '700'))
  // nested boxes, outer to inner
  parts.push(dm903Rect(26, 40, 708, 304, 10, dm903c.white, 1, dm903c.tealInk, 2.2))
  parts.push(dm903Txt(380, 62, 'TURING MACHINES \u2014 unbounded tape, read/write head \u2014 the RECURSIVELY ENUMERABLE languages (type 0)', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Rect(66, 96, 628, 222, 10, dm903c.panel, 0.5, dm903c.amber, 2))
  parts.push(dm903Txt(380, 118, 'PUSHDOWN AUTOMATA \u2014 finite control + one unbounded STACK \u2014 the CONTEXT-FREE languages (type 2)', 9.5, dm903c.amber, 'middle', '700'))
  parts.push(dm903Rect(106, 152, 548, 140, 10, dm903c.panel2, 0.85, dm903c.orange, 2))
  parts.push(dm903Txt(380, 174, 'FINITE AUTOMATA (DFA / NFA) \u2014 finite memory only \u2014 the REGULAR languages (type 3)', 9.5, dm903c.orange, 'middle', '700'))
  parts.push(dm903Txt(380, 200, '0*1* \u2014 the type-3 register of 9.1, machine-drawn', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 222, 'the mod-3 language \u2014 divisible by 3, three states, this lesson\u2019s register', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 244, 'even length \u00b7 strings ending in 01 \u00b7 strings containing 11 \u2014 all regular', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Badge(380, 274, 'THIS LESSON\u2019S MACHINES', dm903c.panel, dm903c.green, dm903c.green, 8.5))
  // the boundary witnesses, in the annuli
  parts.push(dm903Rect(116, 294, 528, 21, 5, dm903c.white, 1, dm903c.amber, 1.6))
  parts.push(dm903Txt(380, 308, 'WITNESS 0\u207f1\u207f \u2014 context-free (G1 derives it), NOT regular \u2014 over the finite wall (this lesson\u2019s pumping lemma)', 8.5, dm903c.amber, 'middle', '700'))
  parts.push(dm903Rect(76, 320, 608, 21, 5, dm903c.white, 1, dm903c.tealInk, 1.6))
  parts.push(dm903Txt(380, 334, 'WITNESS a\u207fb\u207fc\u207f \u2014 context-sensitive, NOT context-free \u2014 over the stack wall (9.1\u2019s named-forward register)', 8.5, dm903c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm903Rect(26, 356, 708, 42, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 374, 'each inclusion strict, each class witnessed: a STACK beats finite memory (matched counting), and a TAPE beats a stack (three matched blocks)', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 391, 'the proofs and the machines above the wall belong to the CS shelf\u2019s Theory of Computation and Mathematical Logic\u2019s computability chapter \u2014 named forward, never re-taught', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 406, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F11 — the Turing doorstep panel: the unbounded tape, the   */
/* read/write head, the finite control, and the census of the three     */
/* machines — the book ends at the door                                 */
/* ------------------------------------------------------------------ */
const dm903F11 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 18, 'THE TURING DOORSTEP \u2014 UNBOUNDED TAPE, READ/WRITE HEAD', 12.5, dm903c.ink, 'middle', '700'))
  // the tape
  const tape = ['1', '0', '1', '1', '0', '1', '0', '0']
  parts.push(dm903Txt(110, 92, '...', 13, dm903c.mid, 'middle', '700'))
  parts.push(dm903Txt(600, 92, '...', 13, dm903c.mid, 'middle', '700'))
  tape.forEach((sym, i) => {
    const x = 180 + i * 50
    parts.push(dm903Rect(x, 64, 50, 44, 4, dm903c.white, 1, dm903c.tealInk, 1.8))
    parts.push(dm903Txt(x + 25, 92, sym, 15, dm903c.ink, 'middle', '700'))
  })
  parts.push(dm903Txt(685, 46, 'the tape: unbounded', 9, dm903c.mid, 'middle', '700'))
  parts.push(dm903Txt(685, 60, 'in both directions', 9, dm903c.mid, 'middle', '700'))
  // the head
  parts.push(dm903Arrow(455, 34, 455, 60, dm903c.orange, 2.6))
  parts.push(dm903Txt(455, 24, 'the read/write head', 10, dm903c.orange, 'middle', '700'))
  // the finite control
  parts.push(dm903Arrow(416, 148, 450, 118, dm903c.orange, 2))
  parts.push(dm903Rect(250, 150, 260, 52, 8, dm903c.panel, 0.5, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(380, 170, 'THE FINITE CONTROL \u2014 a DFA\u2019s soul: states + transitions', 9.5, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(380, 190, 'each step: READ the scanned cell \u00b7 WRITE a symbol \u00b7 move LEFT or RIGHT \u00b7 change state', 8.2, dm903c.ink, 'middle'))
  // the census of the three machines
  const chips: Array<[number, string, string]> = [
    [140, 'DFA \u2014 finite memory', 'the regular languages'],
    [380, 'PDA \u2014 + a stack', 'the context-free languages'],
    [620, 'TM \u2014 + unbounded tape', 'the recursively enumerable'],
  ]
  chips.forEach((c, i) => {
    parts.push(dm903Rect(c[0] - 112, 224, 224, 44, 7, i === 2 ? dm903c.panel2 : dm903c.white, 0.95, i === 2 ? dm903c.amber : dm903c.sep, 1.6))
    parts.push(dm903Txt(c[0], 242, c[1], 9.5, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(c[0], 258, c[2], 8.6, i === 2 ? dm903c.orange : dm903c.mid, 'middle', '700'))
  })
  // the Church\u2013Turing thesis
  parts.push(dm903Rect(126, 282, 508, 30, 7, dm903c.panel, 1, dm903c.green, 1.8))
  parts.push(dm903Txt(380, 301, 'the CHURCH\u2013TURING THESIS: every effectively computable function is Turing-computable \u2014 named, not proved', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 330, 'this book stops at the door \u2014 Theory of Computation and Mathematical Logic\u2019s computability chapter own the room', 9.5, dm903c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm903Rect(26, 344, 708, 44, 8, dm903c.panel2, 0.9, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 364, 'the Turing machine recognizes exactly the RECURSIVELY ENUMERABLE languages \u2014 9.1\u2019s type-0 storey \u2014 and the unbounded tape falls the finite wall', 9.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 382, 'the machine can COUNT without limit by writing on its tape: the 0\u207f1\u207f wall falls too, and matched blocks of every height are writable \u2014 the doorstep is genuine', 9.5, dm903c.tealInk, 'middle'))
  return dm903Svg(760, 398, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the new word 10010 classified: the state path,  */
/* the prefix values, and the verdict — computed                         */
/* ------------------------------------------------------------------ */
const dm903S1 = (): string => {
  const parts: string[] = []
  const w = '10010'
  parts.push(dm903Txt(380, 16, 'S1 \u2014 THE NEW WORD 10010, CLASSIFIED: VALUE 18, FINAL STATE S0, ACCEPT', 11, dm903c.ink, 'middle', '700'))
  const xs = [90, 218, 346, 474, 602]
  for (let k = 0; k <= 4; k++) {
    const pre = w.slice(0, k)
    const st = dm903Run(pre)
    const acc = dm903Accepting.includes(st)
    parts.push(dm903State(xs[k], 104, 30, st, acc, dm903c.tealInk))
    if (k < 4) {
      parts.push(dm903Arrow(xs[k] + 32, 104, xs[k + 1] - 32, 104, dm903c.orange, 2.2))
      parts.push(dm903Halo((xs[k] + xs[k + 1]) / 2, 96, w[k], 11, dm903c.ink, 'middle', '700'))
    } else {
      parts.push(dm903Loop(xs[4], 104, 30, -90, w[4], dm903c.orange))
    }
    parts.push(dm903Txt(xs[k], 158, (k === 0 ? '\u03b5' : pre) + ' = ' + dm903Val(pre), 9, dm903c.mid, 'middle', '700'))
    parts.push(dm903Txt(xs[k], 174, 'value ' + dm903Val(pre) + ' \u2261 ' + (dm903Val(pre) % 3), 8.5, dm903c.mid, 'middle'))
  }
  parts.push(dm903Arrow(16, 66, xs[0] - 26, 88, dm903c.ink, 2))
  parts.push(dm903Txt(14, 56, 'start', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(120, 196, 520, 30, 7, dm903c.panel2, 0.95, dm903c.amber, 1.8))
  parts.push(dm903Txt(380, 216, '10010 = 18 = 3 \u00d7 6 \u2014 divisible by 3 \u2014 final state S0, accepting: ACCEPT', 10, dm903c.orange, 'middle', '700'))
  return dm903Svg(760, 240, 'The word 10010 traced through the mod-3 recognizer, accepting at value 18', 'A five-state run: S0 start, arrow 1 to S1, arrow 0 to S2, arrow 0 to S1, arrow 1 to S0 drawn as a double circle, then a self-loop on 0 back into S0; under each state the prefix with its value and residue — epsilon 0, 1 is 1, 10 is 2, 100 is 4 congruent 1, 1001 is 9 congruent 0; a highlighted strip concludes 10010 equals 18 equals 3 times 6 — divisible by 3 — final state S0, accept.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the mod-2 recognizer: the last bit is the       */
/* state, traced on 1010 and 1011 — the decoupled doubling rule          */
/* ------------------------------------------------------------------ */
const dm903S2 = (): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 16, 'S2 \u2014 THE MOD-2 RECOGNIZER: THE LAST BIT IS THE STATE', 11.5, dm903c.ink, 'middle', '700'))
  const t0x = 240, t1x = 520, ty = 118, r = 34
  parts.push(dm903State(t0x, ty, r, 'T0', true, dm903c.tealInk))
  parts.push(dm903State(t1x, ty, r, 'T1', false, dm903c.tealInk))
  parts.push(dm903Arrow(150, 78, t0x - 24, ty - 22, dm903c.ink, 2))
  parts.push(dm903Txt(144, 68, 'start', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Loop(t0x, ty, r, -90, '0', dm903c.orange))
  parts.push(dm903Loop(t1x, ty, r, -90, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(t0x, ty, t1x, ty, r, 14, '1', dm903c.orange))
  parts.push(dm903EdgeArrow(t1x, ty, t0x, ty, r, 14, '0', dm903c.orange))
  parts.push(dm903Txt(t0x, ty + 56, 'value \u2261 0 (mod 2) \u2014 even \u2014 ACCEPTING', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(t1x, ty + 56, 'value \u2261 1 (mod 2) \u2014 odd \u2014 reject', 9, dm903c.mid, 'middle', '700'))
  const runs: Array<[string, string, string]> = [
    ['1010', 'T0 \u2192 T1 \u2192 T1 \u2192 T0 \u2192 T0', 'ends T0 \u2014 value 10, even \u2014 ACCEPT'],
    ['1011', 'T0 \u2192 T1 \u2192 T1 \u2192 T0 \u2192 T1', 'ends T1 \u2014 value 11, odd \u2014 reject'],
  ]
  runs.forEach((rn, i) => {
    const y = 216 + i * 30
    parts.push(dm903Rect(60, y - 13, 640, 26, 6, i === 0 ? dm903c.panel2 : dm903c.white, 0.95, i === 0 ? dm903c.amber : dm903c.sep, 1.5))
    parts.push(dm903Txt(380, y + 4, 'run ' + rn[0] + ': ' + rn[1] + ' \u2014 ' + rn[2], 9.5, i === 0 ? dm903c.orange : dm903c.red, 'middle', '700'))
  })
  parts.push(dm903Txt(380, 290, '2r \u2261 0 (mod 2), so the update is (2r + b) mod 2 = b: the state IS the last bit read', 9, dm903c.tealInk, 'middle', '700'))
  return dm903Svg(760, 306, 'The mod-2 recognizer with states T0 and T1, traced on 1010 accepting and 1011 rejecting', 'A two-state diagram: T0 drawn as a double circle and marked start, with a self-loop on 0; T1 with a self-loop on 1; an arrow labelled 1 from T0 to T1 and an arrow labelled 0 from T1 back to T0. Captions read the residues: T0 even accepting, T1 odd reject. Two run strips trace 1010 (T0 to T1 to T1 to T0 to T0 — ends T0, value 10 even, accept) and 1011 (T0 to T1 to T1 to T0 to T1 — ends T1, value 11 odd, reject). A closing line states that 2r is congruent to 0 mod 2, so the update is the bit itself: the state is the last bit read.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the pumping-lemma application on the witness     */
/* word walked: y forced into the 0-block, the pump breaking the counts  */
/* ------------------------------------------------------------------ */
const dm903S3 = (): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 16, 'S3 \u2014 THE PUMPING ARGUMENT ON THE WITNESS WORD, WALKED', 11.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(210, 52, 'p zeros', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(430, 52, 'p ones', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Rect(100, 60, 220, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(152, 82, 'x', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(178, 60, 66, 34, 5, dm903c.panel2, 1, dm903c.amber, 2))
  parts.push(dm903Txt(211, 82, 'y', 10, dm903c.orange, 'middle', '700'))
  parts.push(dm903Txt(288, 82, '0 ... 0', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(340, 60, 220, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(450, 82, '1 ... 1', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(210, 112, 'the window |xy| at most p keeps x and y inside the 0-block, and |y| at least 1 forces y = a block of k zeros', 8.6, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(211, 128, 'y = 0 ... 0 \u2014 k zeros, 1 \u2264 k \u2264 p \u2014 the loop, pumpable', 8.6, dm903c.amber, 'middle', '700'))
  // the pumped word at i = 0
  parts.push(dm903Txt(380, 168, 'pump at i = 0 \u2014 the loop cut out:', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(190, 186, 'p \u2212 k zeros', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Rect(100, 194, 154, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(177, 216, '0 ... 0', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(340, 194, 220, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(430, 186, 'p ones', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(450, 216, '1 ... 1', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(96, 240, 568, 28, 6, dm903c.white, 1, dm903c.red, 1.8))
  parts.push(dm903Txt(380, 259, 'p \u2212 k zeros against p ones \u2014 counts unequal \u2014 NOT in the language: the all-i guarantee fails at i = 0', 9.5, dm903c.red, 'middle', '700'))
  parts.push(dm903Txt(380, 292, 'no split survives \u2014 no machine exists: 0\u207f1\u207f is NOT regular, though G1 derives it', 9.5, dm903c.tealInk, 'middle', '700'))
  return dm903Svg(760, 310, 'The pumping argument on the witness word: y forced into the zero block, pumping at i = 0 breaking the equal counts', 'Top: the witness word drawn as two blocks, p zeros then p ones, with the window of x and y kept inside the zero block and the segment y highlighted amber as a block of k zeros; a caption states that any split forces y to be zeros. Below: the pumped word at i = 0 drawn as a shorter zero block of p minus k zeros against the same p ones, followed by a red strip reading counts unequal, not in the language, the all-i guarantee fails at i = 0. A closing line concludes that no split survives and no machine exists: 0 to the n 1 to the n is not regular though G1 derives it.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the balanced world pumped: a^p b^p and the      */
/* same witness shape — the parser needs a stack                        */
/* ------------------------------------------------------------------ */
const dm903S4 = (): string => {
  const parts: string[] = []
  parts.push(dm903Txt(380, 16, 'S4 \u2014 THE BALANCED WORLD PUMPED: THE SAME WITNESS SHAPE', 11.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(210, 52, 'p a\u2019s', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(430, 52, 'p b\u2019s', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Rect(100, 60, 220, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(140, 82, 'a ... a', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(178, 60, 66, 34, 5, dm903c.panel2, 1, dm903c.amber, 2))
  parts.push(dm903Txt(211, 82, 'y', 10, dm903c.orange, 'middle', '700'))
  parts.push(dm903Rect(340, 60, 220, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(450, 82, 'b ... b', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 116, 'w = a ... a b ... b is IN the balanced world \u2014 derive it: S \u21d2 aSb p times, then S \u2192 \u03b5 \u2014 and |w| = 2p \u2265 p', 8.8, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 134, 'the window |xy| at most p forces y = a block of k a\u2019s, 1 \u2264 k \u2264 p \u2014 pump at i = 0:', 8.8, dm903c.amber, 'middle', '700'))
  parts.push(dm903Rect(100, 150, 154, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(190, 142, 'p \u2212 k a\u2019s', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(177, 172, 'a ... a', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(340, 150, 220, 34, 5, dm903c.teal, 0.25, dm903c.tealInk, 1.8))
  parts.push(dm903Txt(430, 142, 'p b\u2019s', 9, dm903c.tealInk, 'middle', '700'))
  parts.push(dm903Txt(450, 172, 'b ... b', 10, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(96, 196, 568, 28, 6, dm903c.white, 1, dm903c.red, 1.8))
  parts.push(dm903Txt(380, 215, 'unequal counts \u2014 NOT balanced \u2014 not in L(G2): the contradiction', 9.5, dm903c.red, 'middle', '700'))
  parts.push(dm903Txt(380, 248, 'the balanced world is NOT regular \u2014 the parenthesis matcher needs a STACK: the pushdown automaton, named forward', 9.5, dm903c.tealInk, 'middle', '700'))
  return dm903Svg(760, 266, 'The balanced world pumped: the word a-to-the-p b-to-the-p with y forced into the a-block and the counts broken', 'Top: the witness word drawn as a block of p a-symbols then a block of p b-symbols, with the segment y highlighted amber inside the a-block; captions state the word is in the balanced world by the derivation S to aSb p times then S to epsilon, and that the pumping window forces y to be a block of k a-symbols. Below: the pumped word at i = 0 drawn as a shorter a-block of p minus k a-symbols against the same p b-symbols, followed by a red strip reading unequal counts, not balanced, not in the language of G2 — the contradiction. A closing line concludes the balanced world is not regular and the parenthesis matcher needs a stack, the pushdown automaton, named forward.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S5 — the induction ladder on 1001: the invariant      */
/* 'the state is the value mod 3' climbed rung by rung                  */
/* ------------------------------------------------------------------ */
const dm903S5 = (): string => {
  const parts: string[] = []
  const w = '1001'
  parts.push(dm903Txt(380, 16, 'S5 \u2014 THE INVARIANT LADDER: THE STATE IS THE VALUE MOD 3', 11.5, dm903c.ink, 'middle', '700'))
  parts.push(dm903Rect(190, 30, 380, 24, 6, dm903c.panel, 1, dm903c.green, 1.8))
  parts.push(dm903Txt(380, 47, 'the step: reading bit b, value v \u2192 2v + b, residue r \u2192 (2r + b) mod 3', 9.5, dm903c.ink, 'middle', '700'))
  for (let k = 0; k <= 4; k++) {
    const pre = w.slice(0, k)
    const v = dm903Val(pre)
    const st = dm903Run(pre)
    const x = 66 + k * 148
    const y = 178 - k * 26
    const last = k === 4
    parts.push(dm903Rect(x, y, 132, 48, 7, last ? dm903c.panel2 : dm903c.white, 0.96, last ? dm903c.amber : dm903c.sep, 1.6))
    parts.push(dm903Txt(x + 66, y + 15, (k === 0 ? '\u03b5' : pre) + ' \u2014 value ' + v, 9.5, dm903c.ink, 'middle', '700'))
    parts.push(dm903Txt(x + 66, y + 33, v + ' mod 3 = ' + (v % 3) + ' \u2192 ' + st, 9.5, last ? dm903c.orange : dm903c.mid, 'middle', '700'))
    if (k < 4) parts.push(dm903Arrow(x + 132, y + 24, x + 148, y + 24, dm903c.orange, 2))
  }
  parts.push(dm903Txt(380, 236, 'base: \u03b5 has value 0 and the machine starts in S0, the residue-0 state \u2014 the invariant holds before any bit is read', 9, dm903c.ink, 'middle', '700'))
  parts.push(dm903Txt(380, 254, 'step: the transition table IS the update r \u2192 (2r + b) mod 3, so the invariant climbs every rung \u2014 9 mod 3 = 0, S0, ACCEPT', 9, dm903c.tealInk, 'middle', '700'))
  return dm903Svg(760, 272, 'The induction ladder on 1001: each prefix with its value, residue and state, climbing to the accepting final state', 'A five-step staircase, one rung per prefix of 1001: epsilon value 0 residue 0 state S0; 1 value 1 residue 1 state S1; 10 value 2 residue 2 state S2; 100 value 4 residue 1 state S1; 1001 value 9 residue 0 state S0, the last rung highlighted amber as accepting. A top banner states the step rule — reading bit b, value v goes to 2v plus b and residue r to (2r plus b) mod 3 — and two closing lines state the base case and the inductive step that make the invariant a theorem.', parts)
}


export const lessonDm903: Lesson = {
  id: 'dm-finite-state-machines-without-output',
  number: '9.3',
  title: 'Finite-State Machines without Output and Language Recognition',
  concepts: [
    'the deterministic finite automaton',
    'acceptance and rejection',
    'Kleene’s theorem named',
    'the pumping lemma named',
    'the non-regular witness $0^n 1^n$',
    'the Turing doorstep'
  ],
  objectives: [
    'Define the deterministic finite automaton as a five-part object — states, input alphabet, total transition function, start state, accepting set — and run words through it to the verdict census: every word accepted or rejected, no third answer.',
    'Trace the pinned mod-3 recognizer on the census words 0, 1, 10, 11, 110, 111 and 1001, derive its six transitions from the doubling rule, and audit it against int(w, 2) % 3 == 0 on all 512 words up to length 9.',
    'State Kleene’s theorem — a language is regular exactly when some finite automaton recognizes it — completing 9.1’s type-3 bridge, and build the closure census: union, complement and intersection of regular languages are regular.',
    'Name the NFA and its some-path acceptance, run the subset construction to a DFA, and prove the mod-3 machine minimal — three states, no two equivalent, each pair distinguished by some suffix.',
    'State the pumping lemma as the pigeonhole price of finiteness, apply it to the classic witness $0^n 1^n$ — 9.1’s G1 derives it, no automaton recognizes it — and bring down the balanced world with the same argument.',
    'Meet the Turing machine at the doorstep — unbounded tape, read/write head — name the Church–Turing thesis, census the strict chain DFA ⊂ PDA ⊂ TM with each class witnessed, and price the GATE CS register.',
  ],
  prerequisites: ['dm-languages-and-grammars', 'dm-finite-state-machines-with-output'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The ninth chapter closes where it opened: on the bridge between strings and machines. Lesson 9.1 built the generative side — alphabets, grammars, derivations, the Chomsky hierarchy — and named the recognition side forward without crossing it: which machines test which languages? Lesson 9.2 crossed halfway: it built the finite-state machines WITH output — the transducers, Mealy and Moore, that read a string and answer with a string, coin by coin, bit by bit. This lesson drops the output tape and sharpens the question to a verdict: not WHAT does the machine print, but DOES it accept. The machine that answers is the deterministic finite automaton — the finite-state machine without output — and it is the chapter\u2019s most important object, because the question it answers is the oldest question of computation: is this string in the language? The meeting is the chapter\u2019s whole design. The grammars of 9.1 MAKE strings; the machines of this lesson TEST them; and Kleene\u2019s theorem completes the bridge — the type-3 grammars generate exactly what the finite automata recognize. And the lesson owns two honest limits. The first is the wall: the pumping lemma proves that finiteness has a price, and the classic witness is $0^n 1^n$ — the language 9.1\u2019s grammar $G_1$ derives effortlessly and that NO automaton recognizes, the proof that the hierarchy\u2019s bottom edge is genuinely strict. The second is the doorstep: beyond the wall stands the Turing machine, whose unbounded tape recognizes exactly the recursively enumerable languages — ground owned by the Theory of Computation shelf and Mathematical Logic\u2019s computability chapter, named forward and never re-taught. The positioning contract holds to the last line of the chapter: this book owns the discrete meeting — the languages, the machines, the hierarchy; Data Structures owns the parser and the lexer; the Turing ground belongs to the CS shelf.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the engine before the prose existed. First, from transducer to recognizer: the five-part definition — states, input alphabet, transition function, start state, accepting set — the verdict census (every word accepted or rejected, no third answer), and 9.2\u2019s machine recalled: the same diagram, the acceptance question replacing the output. Second, the pinned recognizer: binary strings divisible by 3 — states $S_0$, $S_1$, $S_2$, with $S_0$ accepting — built by the doubling rule, censused on the eight words ($0$, $11$, $110$ and $1001$ accept; $1$, $10$ and $111$ reject; the empty string accepts, for 0 IS divisible by 3), and audited by the engine against the arithmetic $\\text{int}(w, 2) \\,\\%\\, 3 = 0$ on every word up to length 9 — all 512 words. Third, Kleene\u2019s bridge: the regular languages defined, the theorem named, the closure census (union, complement and intersection — one-line constructions), the NFA named with its some-path acceptance and the subset construction that converts it, and the minimal-machine census: three states, no two equivalent, each pair distinguished by some suffix. Fourth, the wall: the pumping lemma stated honestly as the pigeonhole reading of finiteness, the witness $0^n 1^n$, the dead state named, the balanced world brought down with it, and the honest door — pushdown automata, Turing machines. Fifth, the Turing doorstep: the unbounded tape, the Church–Turing thesis, and the strict chain DFA ⊂ PDA ⊂ TM, each class witnessed. Sixth, the exam shape and the book\u2019s closing arc.',
    },
    /* -------------------------------------------------------------- */
    /* 1. FROM TRANSDUCER TO RECOGNIZER                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Transducer to Recognizer' },
    {
      kind: 'para',
      text: 'Drop the output tape, and what remains is almost exactly the machine of 9.2. Recall that machine precisely, because this lesson re-reads it twice. The pinned Mealy register of 9.2 had two states — $A$, holding an even count of 0s read so far, and $B$, holding an odd count — with transitions $A \\xrightarrow{0} B$, $A \\xrightarrow{1} A$, $B \\xrightarrow{0} A$, $B \\xrightarrow{1} B$, and an output function printing $1$ exactly on the transition into odd: on input $0$ it answered $B$ with output $1$; on $1010$ it ended in $A$ printing $0100$; on $1001000$ it ended in $B$ printing $0100101$; and its Moore twin answered $00110$ where the Mealy answered $0100$. Now take away the output alphabet and the output function. What remains: the finite set of states, the input alphabet $\\{0, 1\\}$, the transition function, and the start state $A$. Then add ONE new ingredient — a designated set of ACCEPTING STATES, a subset of the states whose membership is the whole verdict. The two circles and four arrows of the diagram do not change at all; the only new mark is that $A$ is drawn as a DOUBLE circle. The question the machine answers changes from what does it print to where does it end — and that single change turns a transducer into a recognizer.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Deterministic finite automaton (a finite-state machine with no output)',
      text: 'A DETERMINISTIC FINITE AUTOMATON is a five-part object $M = (S, I, f, s_0, A)$: a finite set $S$ of STATES; an INPUT ALPHABET $I$; a TRANSITION FUNCTION $f : S \\times I \\to S$, which is TOTAL — every state\u2013symbol pair has exactly one image, so the machine can never stall; a START STATE $s_0 \\in S$; and a set $A \\subseteq S$ of ACCEPTING STATES (the final states). On a word $w = a_1 a_2 \\cdots a_n$ over $I$ the machine RUNS: it starts in $s_0$ and moves $s_0 \\to f(s_0, a_1) \\to f(f(s_0, a_1), a_2) \\to \\cdots$, one state per symbol read, and $f$ applied $n$ times lands it in a single final state $\\hat{f}(s_0, w)$. Thus the machine\u2019s entire memory at any instant is its state: the next move depends only on the present state and the present symbol, and the whole past is compressed into the present state — exactly the compression 9.2 built, now asked to decide rather than to answer.',
    },
    {
      kind: 'para',
      text: 'The verdict census comes next, and it deserves its name because it is a theorem of the definition rather than a policy choice. After reading a word $w$, the machine stands in exactly one state — totality guarantees the run exists for every word, and determinism guarantees the run is unique, with no choices, no guessing, no backtracking. That final state either belongs to $A$ or it does not. If it does, the machine ACCEPTS $w$; if not, it REJECTS $w$. These are the only two answers — no third verdict, no maybe, no abstention, no timeout — and every word over the input alphabet receives exactly one of them. The set of accepted words is the LANGUAGE RECOGNIZED by the machine: $L(M) = \\{w : \\hat{f}(s_0, w) \\in A\\}$, a genuine language in the exact sense of 9.1 — a set of strings over the alphabet. Recognition is thus the mirror job of generation: a grammar GENERATES a language (membership by derivation, $G_1$ deriving $01$, $0011$, $000111$); an automaton RECOGNIZES one (membership by run). Both answer the same question — is $w$ in the language? — and the two answers meet in Kleene\u2019s theorem, the bridge this lesson crosses in section three.',
    },
    {
      kind: 'example',
      title: 'Illustration — 9.2\u2019s register, re-read as a recognizer',
      steps: [
        'Take the pinned machine of 9.2 — states $A$ (even number of 0s so far) and $B$ (odd), start $A$ — drop the output function, and double-circle $A$: the one accepting state.',
        'Run 1010: $A \\xrightarrow{1} A \\xrightarrow{0} B \\xrightarrow{1} B \\xrightarrow{0} A$ — the run ends in $A$, an accepting state: ACCEPT. The word carries two 0s, an even count, and the verdict matches the property.',
        'Run 1001000: $A \\xrightarrow{1} A \\xrightarrow{0} B \\xrightarrow{0} A \\xrightarrow{1} A \\xrightarrow{0} B \\xrightarrow{0} A \\xrightarrow{0} B$ — the run ends in $B$: REJECT. Three 0s, an odd count.',
        'Run $\\varepsilon$: the run has no steps and ends where it began, in $A$: ACCEPT — the empty string carries zero 0s, and zero is even.',
        'Hence the language recognized: exactly the strings over $\\{0, 1\\}$ with an even number of 0s — the property 9.2\u2019s transducer was tracking all along, now decided by a verdict instead of printed as a tape.',
      ],
      answer: 'The transducer of 9.2, its output tape dropped and $A$ double-circled, recognizes the even-0s language: 1010 and $\\varepsilon$ accept (even counts of 0s), 1001000 rejects (odd count) — the same diagram, the acceptance question replacing the output.',
    },
    {
      kind: 'figure',
      caption: 'The machine of 9.2 re-read as a recognizer. The two circles and four arrows are the pinned Mealy register\u2019s own diagram with the output labels dropped; the one new mark is the double circle on $A$ — the accepting state. Run 1010: the run ends in $A$ — accept (two 0s, an even count). Run 1001000: the run ends in $B$ — reject (three 0s, an odd count). The census: every word over $\\{0, 1\\}$ receives exactly one verdict, accept or reject, no third answer — and the empty string accepts, for its run ends where it begins, in the accepting state.',
      svg: dm903F1(
        'The two-state even-0s machine of 9.2 drawn as a recognizer: states A (double-circled, accepting) and B, four labelled arrows, with the runs 1010 accepting and 1001000 rejecting',
        'A state diagram with two circles. A on the left is drawn as a double circle and marked as the start; B on the right is a plain circle. A loops on 1, B loops on 1, and two arrows labelled 0 run between A and B in both directions. Beneath each state a caption reads the residue: A, the even number of 0s, the accepting state; B, the odd number of 0s, reject. Two run boxes trace the words 1010 (ends in A, accepts, two 0s an even count) and 1001000 (ends in B, rejects, three 0s an odd count). A strip states that the question changed from what does the machine print to where does it end, that every word receives one verdict with no third answer, and that the empty string accepts because it ends in the start state, which is accepting.',
      ),
    },
    {
      kind: 'algorithm',
      title: 'Run a deterministic finite automaton on a word',
      lines: [
        { code: 'state := s0', note: 'the run begins in the start state, before any symbol is read' },
        { code: 'for each input symbol a of w, left to right:', note: 'one pass — the machine never re-reads, never backs up, never skips' },
        { code: '    state := f(state, a)', note: 'the transition function names the destination — exactly one, always, by totality' },
        { code: 'return the final state', note: 'the verdict follows: accept when the final state is in A, reject otherwise' },
      ],
      note: 'Total and deterministic: every word has a run, and exactly one run. The verdict census — accept or reject, no third answer — is not a convention but a consequence of the definition: the run always exists, is always unique, and always ends in exactly one state, which either is or is not accepting.',
    },
    {
      kind: 'para',
      text: 'Two diagram conventions complete the definition, and both earn their keep in every figure that follows. A state is drawn as a circle, and an ACCEPTING state as a double circle — the outer ring is the verdict made visible; the start state receives an incoming arrow from nowhere. Between the states, one arrow leaves every state for every input symbol — the totality of $f$, drawn: the diagram of a DFA is a COMPLETE map, and any diagram that is not complete is not yet a DFA. Completeness is where a new character enters, one that section four will make central: the DEAD STATE (also called the trap state). When a natural partial design has no sensible destination for some state\u2013symbol pair — a machine looking for the pattern 11 that has just fallen off the trail — the honest completion adds one extra non-accepting state whose every transition returns to itself: once the run enters the dead state it can never leave, and it never accepts. The dead state is the diagram\u2019s way of saying the attempt is over. And there is a deeper wall behind it, named now and proved in section four: a machine forced to TRACK UNBOUNDED STRUCTURE — to count without a bound — cannot close its chain of states at all, because every closure is a loop, and loops, as the pumping lemma will prove, can be pumped. Finiteness is not just smallness; it is a genuine mathematical limitation, and the rest of the lesson prices it exactly.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE MOD-3 RECOGNIZER                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Mod-3 Recognizer' },
    {
      kind: 'para',
      text: 'Now build the machine the engine pinned, and build it the honest way — from the property outward. The target language is arithmetic itself: the set of binary strings whose value, read as a binary numeral, is divisible by 3. So $0$ has value $0$ and is in; $11$ has value $3$ and is in; $110$ has value $6$ and is in; $1001$ has value $9$ and is in; while $1$, $10$ and $111$, with values $1$, $2$ and $7$, are out. At first sight the property looks unbounded: the values of binary strings grow without limit — $1001$ already reaches $9$, and nine more bits reach past a thousand — and a machine with a fixed, finite set of states cannot remember an unbounded value. The design move is the lesson\u2019s first genuine idea, and it is worth watching closely: the machine does not need the value — it needs only the value MOD 3. Divisibility by 3 is a property of the residue, and there are exactly three residues: $0$, $1$ and $2$. So give the machine three states — $S_0$ for value $\\equiv 0 \\pmod 3$, $S_1$ for $\\equiv 1$, $S_2$ for $\\equiv 2$ — start it in $S_0$ (nothing read, value $0$, residue $0$), and make $S_0$ the one accepting state, for $0$ IS divisible by $3$. The whole unbounded property has been compressed into three states. What remains is the transitions — and they are not a design choice but an algebra, the doubling rule of the next paragraph.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The pinned recognizer — binary strings divisible by 3',
      text: 'The MOD-3 RECOGNIZER is the deterministic finite automaton $M_3 = (S, I, f, s_0, A)$ with states $S = \\{S_0, S_1, S_2\\}$, input alphabet $I = \\{0, 1\\}$, start state $s_0 = S_0$, accepting set $A = \\{S_0\\}$, and transition function $f$ given by the six arrows $S_0 \\xrightarrow{0} S_0$, $S_0 \\xrightarrow{1} S_1$, $S_1 \\xrightarrow{0} S_2$, $S_1 \\xrightarrow{1} S_0$, $S_2 \\xrightarrow{0} S_1$, $S_2 \\xrightarrow{1} S_2$. Thus each state $S_i$ holds the residue $i$ — the value read so far, taken mod 3 — and the single accepting state is $S_0$: the empty string, whose value is $0$, is accepted, because $0$ IS divisible by $3$; the machine\u2019s language is $L(M_3) = \\{w : \\text{the binary value of } w \\text{ is divisible by } 3\\}$, the language 9.1 could only name on the far side of the grammar bridge.',
    },
    {
      kind: 'figure',
      caption: 'The mod-3 recognizer\u2019s state diagram. Three circles — $S_0$, $S_1$, $S_2$, the three residues mod 3 — and six arrows, one per state\u2013symbol pair: the map is complete. One accepting state, $S_0$, drawn as the double circle: the value read so far is $\\equiv 0 \\pmod 3$. The empty string\u2019s run has no steps and ends in $S_0$, so $\\varepsilon$ IS accepted — its value is $0$, and $0$ IS divisible by $3$.',
      svg: dm903F2(
        'The mod-3 state diagram: three circles S0, S1 and S2 with six labelled arrows, S0 double-circled as the accepting state',
        'A triangle-shaped state diagram. S0 sits at the top drawn as a double circle with an incoming start arrow and a self-loop labelled 0; a caption marks it as residue 0 mod 3 and accepting. S1 sits at the bottom left with caption residue 1; S2 sits at the bottom right with caption residue 2 and a self-loop labelled 1. Two arrows labelled 1 run between S0 and S1 in both directions, and two arrows labelled 0 run between S1 and S2 in both directions. A strip states the census — 3 circles, 6 arrows, 1 accepting state, every state owning exactly one arrow per symbol — and that the empty string is accepted because its run ends in S0 and 0 is divisible by 3.',
      ),
    },
    {
      kind: 'table',
      caption: 'The transition table of the mod-3 recognizer — six entries, three states, one per state\u2013symbol pair. Read each row as a residue: from the state holding $i \\pmod 3$, the listed state is where the machine lands on the bit. Section two\u2019s doubling rule derives every entry from one line of arithmetic.',
      head: ['state', 'reads 0', 'reads 1', 'what the state holds'],
      rows: [
        ['$S_0$', '$S_0$', '$S_1$', 'value so far $\\equiv 0 \\pmod 3$ — the ACCEPTING state'],
        ['$S_1$', '$S_2$', '$S_0$', 'value so far $\\equiv 1 \\pmod 3$'],
        ['$S_2$', '$S_1$', '$S_2$', 'value so far $\\equiv 2 \\pmod 3$'],
      ],
    },
    {
      kind: 'para',
      text: 'Why exactly these six arrows? Because reading a bit is an arithmetic event, and the arithmetic is forced. When a binary numeral of value $v$ reads one more bit $b$, the new numeral is the old one shifted one place left with $b$ appended — and shifting left in base 2 is doubling. The new value is $2v + b$: $101$ has value $5$; append a $1$ and $1011$ has value $2 \\times 5 + 1 = 11$. This is the DOUBLING RULE, and it is the whole design of the machine. Reduce it mod 3: if the state holds the residue $r = v \\bmod 3$, then the new residue is $(2r + b) \\bmod 3$ — the doubling rule on residues, one doubling, one addition, one remainder, nothing else. The six cells of this little table are the six arrows: from $S_0$ (residue $0$): bit $0$ gives $0$ — stay in $S_0$; bit $1$ gives $1$ — move to $S_1$. From $S_1$ (residue $1$): bit $0$ gives $2$ — move to $S_2$; bit $1$ gives $3 \\equiv 0$ — move to $S_0$. From $S_2$ (residue $2$): bit $0$ gives $4 \\equiv 1$ — move to $S_1$; bit $1$ gives $5 \\equiv 2$ — stay in $S_2$. Nobody chose those transitions. They are the arithmetic of doubling, read as a diagram.',
    },
    {
      kind: 'figure',
      caption: 'The doubling rule. Left — the update on the value: appending bit $b$ transforms value $v$ into $2v + b$ (shift left, add the bit; $101 = 5$, append $1$: $1011 = 11 = 2 \\times 5 + 1$), and on the residue $r$: $(2r + b) \\bmod 3$ — the six cells, each landing in the state the engine\u2019s table names. Right — the walk on $1001$: prefix by prefix, value $1, 2, 4, 9$ with residues $1, 2, 1, 0$ and states $S_1, S_2, S_1, S_0$ — the state is always the value mod 3.',
      svg: dm903F3(
        'The doubling-rule panel: the value update 2v + b, the residue update (2r + b) mod 3 in six cells, and the walk on 1001',
        'Left panel: the update new value = 2v + b with the worked example 101 equals 5 and appending 1 gives 1011 equals 11, then a six-cell grid — for each state S0, S1, S2 and each bit 0, 1, the cell 2 times r plus b equals value, congruent mod 3 to the residue, arrow to the resulting state; the two cells landing in S0 are highlighted. Right panel: the walk on 1001 listing each prefix with its value, its value mod 3, and the state — epsilon 0 0 S0, then 1 1 S1, 10 2 S2, 100 4 S1, 1001 9 S0 — the final row highlighted as accepted, with the note that the state is always the value mod 3. A strip states that six cells of arithmetic are the machine\u2019s six arrows: the transition table is the doubling rule worn as a diagram.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The doubling rule derives the table',
      statement: 'The transition table of the pinned machine is not a list to memorize — every entry is one line of arithmetic. Claim: from the state holding $r = $ the value read so far, mod 3, reading bit $b$ must lead to the state holding $(2r + b) \\bmod 3$.',
      steps: [
        {
          label: 'Appending doubles',
          formula: '\\text{value}(wb) = 2\\,\\text{value}(w) + b',
          explanation: 'Reading one more bit $b$ onto a numeral of value $v$ gives value $2v + b$: every old bit shifts one place left (doubling the value it carries) and the new bit rides in at the units place (adding $b$). The example to carry: $101 = 5$ and $1011 = 11 = 2 \\times 5 + 1$.',
        },
        {
          label: 'Reduce mod 3',
          formula: 'v \\equiv r \\pmod 3 \\;\\Longrightarrow\\; 2v + b \\equiv 2r + b \\pmod 3',
          explanation: 'Doubling preserves shared residues and so does adding a constant: if $v$ and $r$ agree mod 3, then $2v + b$ and $2r + b$ agree mod 3. The state needs only the residue, so the update on residues is $r \\mapsto (2r + b) \\bmod 3$ — the mod-3 algebra of the doubling rule.',
        },
        {
          label: 'Compute the six cells',
          formula: '(r, b) \\mapsto (2r + b) \\bmod 3, \\quad r \\in \\{0, 1, 2\\},\\; b \\in \\{0, 1\\}',
          explanation: 'Cell by cell: $(0,0) \\mapsto 0$; $(0,1) \\mapsto 1$; $(1,0) \\mapsto 2$; $(1,1) \\mapsto 3 \\equiv 0$; $(2,0) \\mapsto 4 \\equiv 1$; $(2,1) \\mapsto 5 \\equiv 2$. Six cells, six arrows, two of them loops.',
        },
        {
          label: 'The table is the rule',
          formula: 'f(S_r,\\, b) = S_{(2r + b) \\bmod 3}',
          explanation: 'Each computed cell matches the engine-pinned table exactly — $S_0 \\xrightarrow{0} S_0$, $S_0 \\xrightarrow{1} S_1$, $S_1 \\xrightarrow{0} S_2$, $S_1 \\xrightarrow{1} S_0$, $S_2 \\xrightarrow{0} S_1$, $S_2 \\xrightarrow{1} S_2$ — so nothing was memorized and nothing was guessed: the diagram is the algebra.',
        },
      ],
      result: 'From the state holding residue $r$, reading bit $b$ leads to the state holding $(2r + b) \\bmod 3$ — and the pinned table is exactly these six cells.',
    },
    {
      kind: 'para',
      text: 'Walk the census words through it, prefix by prefix, and the verdicts fall out. $0$: from $S_0$ read $0$ — residue $(2 \\times 0 + 0) \\bmod 3 = 0$ — the run ends in $S_0$: ACCEPT, for the value is $0$ and $0$ IS divisible by $3$. $1$: from $S_0$ read $1$ — residue $1$ — ends in $S_1$: reject, value $1$. $10$: $S_0 \\xrightarrow{1} S_1 \\xrightarrow{0} S_2$ — ends in $S_2$: reject, value $2$. $11$: $S_0 \\xrightarrow{1} S_1 \\xrightarrow{1} S_0$ — ends in $S_0$: ACCEPT, value $3$. $110$: $S_0 \\xrightarrow{1} S_1 \\xrightarrow{1} S_0 \\xrightarrow{0} S_0$ — ACCEPT, value $6$. $111$: $S_0 \\xrightarrow{1} S_1 \\xrightarrow{1} S_0 \\xrightarrow{1} S_1$ — ends in $S_1$: reject, value $7 \\equiv 1$. $1001$: $S_0 \\xrightarrow{1} S_1 \\xrightarrow{0} S_2 \\xrightarrow{0} S_1 \\xrightarrow{1} S_0$ — ACCEPT, value $9$. The engine-pinned census: $0$, $11$, $110$ and $1001$ accept; $1$, $10$ and $111$ reject. Notice what the three states are doing: $111$ ends in $S_1$ (not $S_2$) because $7 \\equiv 1$, and $1001$ ends in $S_0$ because $9 \\equiv 0$ — the states are residues, and residues are all that divisibility ever needed.',
    },
    {
      kind: 'figure',
      caption: 'The accept/reject census, tabled by the engine: the eight pinned words with their lengths, values, final states and verdicts. The accepts — $\\varepsilon$, $0$, $11$, $110$, $1001$ — all end in the double circle $S_0$, and their values $0, 0, 3, 6, 9$ are exactly the multiples of $3$ in the census; the rejects — $1$, $10$, $111$ — end in $S_1$, $S_2$, $S_1$, and their values $1, 2, 7$ are exactly the non-multiples.',
      svg: dm903F4(
        'The accept/reject census table: eight pinned words with lengths, values, final states and verdicts',
        'A table with eight rows, one per pinned word. The header reads word, length, value in decimal, final state, verdict. The rows list the empty string epsilon (length 0, value 0, final state S0, accept), then 0 (1, 0, S0, accept), 1 (1, 1, S1, reject), 10 (2, 2, S2, reject), 11 (2, 3, S0, accept), 110 (3, 6, S0, accept), 111 (3, 7, S1, reject), 1001 (4, 9, S0, accept). Accepting rows are highlighted amber with the verdict in orange; rejecting rows are plain with the verdict in red. A strip summarizes: accepts are epsilon, 0, 11, 110, 1001 — the multiples of 3 — and rejects are 1, 10, 111 with final states S1, S2, S1, none accepting.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration — the full trace of 1001, value by value',
      steps: [
        'Take $w = 1001$ and run it prefix by prefix, carrying the value alongside the state — the two columns the doubling rule keeps in step.',
        'Read $1$: the prefix $1$ has value $1$, and $1 \\bmod 3 = 1$ — the machine moves $S_0 \\to S_1$, the state holding residue $1$.',
        'Read $0$: the prefix $10$ has value $2 = 2 \\times 1 + 0$, and $2 \\bmod 3 = 2$ — the machine moves $S_1 \\to S_2$, residue $2$.',
        'Read $0$: the prefix $100$ has value $4 = 2 \\times 2 + 0$, and $4 \\bmod 3 = 1$ — the machine moves $S_2 \\to S_1$, residue $1$ again: the value grew from $2$ to $4$ while the residue came back around.',
        'Read $1$: the prefix $1001$ has value $9 = 2 \\times 4 + 1$, and $9 \\bmod 3 = 0$ — the machine moves $S_1 \\to S_0$, the accepting state: ACCEPT, for $9 = 3 \\times 3$.',
        'Hence the trace $S_0 \\to S_1 \\to S_2 \\to S_1 \\to S_0$ with values $1, 2, 4, 9$: at every step the state names the value mod 3 — the invariant the L6 proof makes a theorem.',
      ],
      answer: 'On $1001$ the run is $S_0 \\to S_1 \\to S_2 \\to S_1 \\to S_0$ — final state $S_0$, accepting: the value is $9 = 3 \\times 3$, divisible by $3$, and every intermediate state matched its prefix\u2019s value mod 3.',
    },
    {
      kind: 'para',
      text: 'One census word deserves its own paragraph, because it tests the definition rather than the machine: the empty string. A run of $\\varepsilon$ has no steps — the machine starts in $S_0$ and reads nothing — so the final state is the start state, $S_0$. Since $S_0 \\in A$, the machine ACCEPTS $\\varepsilon$, and the engine pins the reason it should: the value of the empty string is $0$ (the empty sum, exactly as 9.1 read the empty string\u2019s length), and $0$ IS divisible by $3$. The convention is not arbitrary bookkeeping — the arithmetic and the machine agree on it, and both agree with the algebra: the strings of value $\\equiv 0 \\pmod 3$ include $\\varepsilon$ because $0 \\equiv 0 \\pmod 3$. This matters for the audit that follows, and it matters for the grammar bridge of section three: the type-3 grammar of 9.1 with the production $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$ generates $0^*1^*$ INCLUDING $\\varepsilon$, and a machine for a language with $\\varepsilon$ in it must accept $\\varepsilon$ — which pins a design rule worth stating once: $\\varepsilon \\in L(M)$ exactly when the start state is accepting.',
    },
    {
      kind: 'para',
      text: 'Now the audit — the engine\u2019s own census, run before the prose existed. A trace on eight words is evidence; it is not a proof, and the engine does the honest thing a census can do: it tries everything in reach. It wrote out the $512$ binary numerals from $0$ to $111111111$ — every binary word up to length $9$ — and ran each one through the recognizer, recording the final state and the verdict; then it ran each one through the arithmetic test $\\text{int}(w, 2) \\,\\%\\, 3 = 0$ — read the string as a binary integer, reduce mod 3 — and compared. The two witnesses agreed on every single word: $512$ checks, $512$ agreements, zero disagreements. The census counted $171$ accepted and $341$ rejected, and the accepted set was, on every word, exactly the set the arithmetic certified. The audit includes $\\varepsilon$ (accepted — value $0$), includes all eight census words, and reaches every word up to length $9$. What the audit does NOT do is prove the machine correct — a census never can, because the words are infinite and the census is finite; the proof is the L6 induction on the input, whose invariant the walk on $1001$ already drew: the state is always the value mod 3. The audit is the engine\u2019s floor of honesty; the theorem is the ceiling.',
    },
    {
      kind: 'figure',
      caption: 'The 512-word engine audit, summarized. Left — the per-length census, computed: for each length $1$ through $9$, the number of words, the accepted and the rejected (length $9$ alone carries $256$ words, $85$ of them accepted). Right — the totals: $512$ words, $171$ accepted, $341$ rejected, and agreement with $\\text{int}(w, 2) \\,\\%\\, 3 = 0$ on all $512$ — the recognizer and the arithmetic never once disagreed.',
      svg: dm903F5(
        'The 512-word engine audit: per-length census of words, accepted and rejected counts, and total agreement with the arithmetic',
        'Left panel: a nine-row table, one row per length from 1 to 9, with columns length, words, accepted, rejected — the word counts grow as 2, 2, 4, 8, 16, 32, 64, 128, 256 and the accepted counts track the multiples of 3 in each range. Right panel: the totals — 512 words, every word up to length 9, described as the 512 binary numerals from 0 to 111111111; 171 accepted and 341 rejected; a highlighted box reads agreement 512 of 512, zero disagreements; and a note that the empty string is in the census and is accepted because its value is 0, which is divisible by 3. A strip explains that the engine ran each word through the machine and through the arithmetic int(w, 2) percent 3 equals 0, with agreement on every one, and that the L6 induction explains why the census could never have failed.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why three states — and why no fewer',
      text: 'The mod-3 machine wears exactly one state per residue, and the count is earned twice. It is ENOUGH: three residues carry the whole unbounded property, because the doubling rule never needs more than the current residue — the update $(2r + b) \\bmod 3$ looks no deeper. And it is NECESSARY: the three words $\\varepsilon$, $1$ and $10$ land the machine in three different states $S_0$, $S_1$, $S_2$, and no two of those states behave alike on every suffix — the suffix $0$ takes $S_0$ to acceptance (the value doubles to a multiple of 3) but takes $S_1$ to $S_2$ and $S_2$ to $S_1$, both rejecting; the suffix $1$ takes $S_1$ to acceptance but leaves $S_2$ rejecting. No two states are equivalent, so no two can merge: three is the floor — the machine is MINIMAL, and section three turns the observation into a method: distinguish every pair of states with a suffix, and the unmergeable survivors are the whole machine.',
    },
    /* -------------------------------------------------------------- */
    /* 3. REGULAR LANGUAGES AND KLEENE'S BRIDGE                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Regular Languages and Kleene\u2019s Bridge' },
    {
      kind: 'para',
      text: 'The recognizer built, a class question appears: which languages can a finite automaton recognize at all? The answer is a definition wearing a theorem. In 9.1 the REGULAR languages were carved out by the grammars: type 3, the right-linear grammars whose productions never let the variable stray leftward — $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$, deriving $0^*1^*$ — and 9.1 named the bridge without crossing it: each grammar type pairs with an automaton class, and type 3\u2019s partner is the finite automaton. This lesson crosses. The class defined by the machines and the class defined by the grammars turn out to be THE SAME CLASS — not by coincidence but by theorem, and the theorem has a name the exam register prices: Kleene\u2019s theorem. Before stating it, notice how much it settles. It says the bottom storey of 9.1\u2019s hierarchy — type 3, the smallest class — is exactly the reach of the smallest machine; and it says the two descriptions are interchangeable: a grammar can be read off a machine and a machine can be read off a grammar, so GENERATION and RECOGNITION meet at the bottom of the hierarchy. Every higher storey keeps its own, larger machine class — the pushdown automata and Turing machines of section five — and the pairing becomes the whole chapter\u2019s map.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Regular language',
      text: 'A language is REGULAR when some finite automaton recognizes it — when there exists a deterministic finite automaton $M$ with $L(M) = L$, so that membership in $L$ is decided, word by word, by running a fixed finite machine and reading its final state\u2019s verdict. Thus regular is the machine-side name for the type-3 storey of 9.1\u2019s hierarchy: the mod-3 language (divisible by 3) is regular, witnessed by the three-state machine of section two; $0^*1^*$ is regular, witnessed by its type-3 grammar and by a small machine; and the even-0s language of section one is regular, witnessed by 9.2\u2019s re-read register. The definition is honest about its own shape: it is an existence claim — SOME machine — and the theorem that makes the grammar-side description equivalent is Kleene\u2019s theorem, next.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Kleene\u2019s theorem',
      text: 'A LANGUAGE IS REGULAR EXACTLY WHEN SOME FINITE AUTOMATON RECOGNIZES IT. The type-3 grammars of 9.1 generate precisely the languages the finite automata recognize: the right-linear grammars and the finite machines carve the same class from the two sides — generation and recognition agree at the bottom storey of the hierarchy. Thus the bridge 9.1 named is crossed: every type-3 grammar converts into an automaton that recognizes its language, and every automaton converts into a type-3 grammar that generates its language, so neither description outruns the other. The theorem is named for Stephen Cole Kleene, who proved it in 1956 in the costume of regular expressions — the algebra of union, concatenation and the star (the Kleene star, the $*$ of $0^*1^*$) — and the three costumes (grammar, machine, expression) describe one class.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Kleene 1956 — nerve nets, and the star',
      text: 'Stephen Cole Kleene — a logician, Church\u2019s student at Princeton, and the eponym of the Kleene star that 9.1 met in $0^*1^*$ — published Representation of Events in Nerve Nets and Finite Automata in 1956. The question behind the paper was early mathematical neuroscience: Warren McCulloch and Walter Pitts had proposed a 1943 model of nerve nets as on/off units wired in circuits, and Kleene, analyzing what such nets could represent, invented the regular expressions and proved that their languages and the finite automata\u2019s languages coincide. The result became a foundation stone of theoretical computer science: it is why lexical analyzers are built on regular expressions, why the GATE CS register prices it every year, and why this lesson names it on the grammar bridge it completes. The deeper ground — the proofs in full, the algorithmic conversions, the state of the art — belongs to the CS shelf\u2019s Theory of Computation; this book owns the meeting.',
    },
    {
      kind: 'para',
      text: 'Kleene\u2019s theorem equips the regular class with a second inheritance: closure. If $L_1$ and $L_2$ are regular — witnessed by machines $M_1$ and $M_2$ — then three new languages are regular, and each witness is a ONE-LINE CONSTRUCTION. UNION: run both machines at once. Build the PRODUCT machine whose states are pairs $(p, q)$ — $p$ a state of $M_1$, $q$ a state of $M_2$ — moving on each symbol by running both components; the new machine accepts when $p$ accepts OR $q$ accepts. It has at most $|S_1| \\times |S_2|$ states, still finite, and it recognizes $L_1 \\cup L_2$. COMPLEMENT: the same machine, one swap. Keep every state and every transition of $M$ and replace $A$ with $S \\setminus A$ — the accepting and rejecting states trade places, and the modified machine accepts exactly where the original rejected, recognizing the complement $\\overline{L}$. INTERSECTION: the product machine again, accepting when BOTH components accept — or, if you prefer the algebraic route, De Morgan: $L_1 \\cap L_2 = \\overline{\\overline{L_1} \\cup \\overline{L_2}}$, two closures and three one-liners. Each construction is finite, and the moral is worth boxing: the regular languages form a Boolean algebra — closed under union, complement and intersection — and the proof of each closure is a construction you can draw.',
    },
    {
      kind: 'figure',
      caption: 'The closure constructions. Left — union: the product machine runs $M_1$ and $M_2$ in parallel, its states the pairs $(p, q)$, accepting when either component accepts; finite $\\times$ finite stays finite. Right — complement on the pinned machine: the same three circles and six arrows with the accepting set swapped from $\\{S_0\\}$ to $\\{S_1, S_2\\}$ — the machine for binary strings NOT divisible by 3. Union, complement, intersection: each a one-line construction, each still finite.',
      svg: dm903F6(
        'The closure constructions: the product machine for union, and the swapped accepting set for complement',
        'Left panel, union: two rows of small state circles — a machine of p-states and a machine of q-states, some double-circled — with an arrow down to a band reading the pair (p, q), one state of the product machine; a highlighted chip reads accept when p is in A1 OR q is in A2, with the note that at most the product of the state counts is needed, finite times finite is finite. Right panel, complement: the mod-3 machine drawn small with the same six arrows but the double circles moved to S1 and S2 instead of S0 — accepting set A equals S1 and S2 — with the caption that it accepts exactly the strings not divisible by 3, same states, same arrows, one flipped set. A strip states all three closures as one-line constructions and that the regular languages are closed under union, complement and intersection.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration — the complement, on the pinned machine',
      steps: [
        'Take the mod-3 recognizer: three states, $A = \\{S_0\\}$ — the language of binary strings divisible by 3, $\\varepsilon$ included.',
        'Swap the accepting set: $A\u2019 = S \\setminus A = \\{S_1, S_2\\}$ — same states, same six arrows, only the double circles move.',
        'Run the census words through the flipped machine: $1$ (value 1) ends in $S_1$ — ACCEPT; $10$ (2) ends in $S_2$ — ACCEPT; $111$ (7) ends in $S_1$ — ACCEPT.',
        'Check the flips: $0$ (0), $11$ (3), $110$ (6), $1001$ (9) all end in $S_0$ — now rejecting; and $\\varepsilon$ ends in $S_0$ — now rejecting too.',
        'Hence the flipped machine recognizes the strings NOT divisible by 3 — the exact complement, values $\\equiv 1$ or $2 \\pmod 3$ — and the construction was one swap.',
      ],
      answer: 'The complement of the mod-3 language is regular by the one-line construction: swap $A = \\{S_0\\}$ for $\\{S_1, S_2\\}$ — the flipped machine accepts $1$, $10$, $111$ (values 1, 2, 7) and rejects $\\varepsilon$, $0$, $11$, $110$, $1001$ (the multiples of 3).',
    },
    {
      kind: 'para',
      text: 'One more species of machine must be named before the section closes, because the exam register and the CS shelf both lean on it: the NONDETERMINISTIC FINITE AUTOMATON. Designing a DFA is bookkeeping — the machine must track every possibility at once, and the design errors are missed cases. The NFA relaxes exactly that: a state\u2013symbol pair may carry SEVERAL moves, or none; on reading a symbol the machine branches, all branches running at once; and the word is ACCEPTED IF SOME PATH ACCEPTS — one accepting branch suffices, no matter how many others die. The canonical small example: strings ending in $01$. Three states suffice for the guess — $q_0$ looping on both symbols, a $0$-branch from $q_0$ to $q_1$, a $1$-branch from $q_1$ to the accepting $q_2$ — and the design reads exactly like the English: guess that THIS 0 is the one before the final 1. The deterministic machine for the same language needs no guessing but more care: it tracks what the last two symbols were. The two models recognize EXACTLY the same languages — the SUBSET CONSTRUCTION converts any NFA into a DFA whose states are SETS of NFA states (the reachable subsets), at most $2^n$ of them — so nondeterminism buys no new language, only shorter designs. The construction, its cost analysis, and the simulations beyond it are the CS shelf\u2019s Theory of Computation ground — named forward, never re-taught.',
    },
    {
      kind: 'figure',
      caption: 'The NFA for strings ending in $01$, and the subset construction. Left — three states: $q_0$ loops on $0, 1$; on $0$ from $q_0$ the machine takes BOTH the loop and the advance to $q_1$ (the nondeterminism, amber); $q_1$ advances to the accepting $q_2$ on $1$. Run $1001$: the reachable set ends $\\{q_0, q_2\\}$ — some path accepts — ACCEPT; run $11$: the reachable set ends $\\{q_0\\}$ — reject. Right — the subset construction, computed: three reachable subsets $\\{q_0\\}$, $\\{q_0, q_1\\}$, $\\{q_0, q_2\\}$, the last accepting — a three-state DFA for the same language.',
      svg: dm903F7(
        'The NFA for strings ending in 01 with some-path acceptance, and the subset construction computing its DFA',
        'Left panel: a three-state machine — q0 with a loop labelled 0, 1 and a start arrow; an arrow labelled 0 from q0 to q1; an arrow labelled 1 from q1 to q2, drawn as a double circle; a note highlights that on 0 from q0 the machine takes both the loop and the advance, and that a word is accepted when some branch ends in the double circle. Two run boxes: run 1001, the reachable set ends q0 and q2 — ends in 01, accept; run 11, the reachable set ends q0 — no path reaches q2, reject. Right panel: the subset construction as a three-row table — state, on 0, on 1 — the set q0 going to q0 q1 on 0 and q0 on 1; the set q0 q1 going to q0 q1 on 0 and q0 q2 on 1; the set q0 q2 going to q0 q1 on 0 and q0 on 1, highlighted as accepting because it contains q2 — three reachable subsets, a three-state DFA for the same language. A strip states that the NFA is easier to design, the DFA easier to run, that the two models recognize exactly the same languages, and that the depth belongs to the CS shelf.',
      ),
    },
    {
      kind: 'para',
      text: 'Close the section with the question every engineer asks of a machine: can it be smaller? Two states of a DFA are EQUIVALENT when no suffix separates them — when every continuation leads both to the same verdict, accept together or reject together. Equivalent states are redundant: merge them and the language does not change, so the honest machine has no two of them. The census for the pinned recognizer: NO TWO STATES ARE EQUIVALENT, each pair distinguished by some suffix — the suffix $0$ separates $S_0$ from $S_1$ (from $S_0$ it ends accepting in $S_0$; from $S_1$ it ends rejecting in $S_2$) and also $S_0$ from $S_2$ (from $S_2$ it ends rejecting in $S_1$); the suffix $1$ separates $S_1$ from $S_2$ (from $S_1$ it ends accepting in $S_0$; from $S_2$ it ends rejecting in $S_2$). So the mod-3 machine is MINIMAL — three states, no two equivalent, no merge survives — and the minimal-machine census is exactly what its name says: the fewest states any recognizer of the language can carry, priced by the pairwise suffix witnesses. The general method — test every pair, merge the indistinguishable, keep the survivors — is machine minimization, and the theorem behind it (the Myhill–Nerode theorem) is the CS shelf\u2019s register, named forward. One caution the exam loves: minimality is about STATES, not arrows — the three-state census is earned by distinguishability, never by counting edges.',
    },
    {
      kind: 'figure',
      caption: 'The minimal-machine census, computed. Each pair of states, run on its separating suffix: $0$ separates $S_0$ from $S_1$ ($S_0 \\to S_0$ accept, $S_1 \\to S_2$ reject) and $S_0$ from $S_2$ ($S_2 \\to S_1$ reject); $1$ separates $S_1$ from $S_2$ ($S_1 \\to S_0$ accept, $S_2 \\to S_2$ reject). No two states equivalent — each pair distinguished by some suffix of length 1 — so no merge survives: the mod-3 machine is minimal, three states, and that is the census.',
      svg: dm903F8(
        'The pairwise suffix witnesses: each of the three state pairs distinguished by a one-symbol suffix, proving the mod-3 machine minimal',
        'A table of three rows, one per state pair. Row one, the pair S0 and S1, suffix 0: from S0 the suffix ends in S0, accept; from S1 it ends in S2, reject. Row two, the pair S0 and S2, suffix 0: from S0 the suffix ends in S0, accept; from S2 it ends in S1, reject. Row three, the pair S1 and S2, suffix 1: from S1 the suffix ends in S0, accept; from S2 it ends in S2, reject. Each row notes that the same suffix gives two different verdicts, so the states are not equivalent. A side panel defines equivalent states as mergeable and distinguishable states as keep-both, and concludes that here no two are equivalent, so three states is the census and the machine is minimal. A strip states the minimization method and names Myhill-Nerode as the CS shelf\u2019s register.',
      ),
    },
    /* -------------------------------------------------------------- */
    /* 4. THE WALL: WHAT FINITENESS CANNOT DO                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Wall: What Finiteness Cannot Do' },
    {
      kind: 'para',
      text: 'Three states recognized divisibility by 3 — an unbounded arithmetic property — and the natural next question is: can a finite machine recognize EVERYTHING? The answer is no, and the proof is one of the most beautiful pigeonhole arguments in the undergraduate canon. Fix any deterministic finite automaton and call its number of states $p$. Run any word $w$ with $|w| \\geq p$: the run visits $|w| + 1$ states — the start state, plus one more per symbol — which is more states than the machine owns. So SOME STATE REPEATS along the run: pigeonhole, nothing deeper. Now read the repeat as a loop: the segment $y$ of the word between the two visits starts and ends in the same state, which means the machine cannot tell $y$ from no $y$ or from two copies of $y$ — after the loop it is exactly where it was, and the rest of the run proceeds identically. Write $w = xyz$ with $x$ before the loop, $y$ the loop, $z$ the remainder: then the whole family $xz$, $xyz$, $xyyz$, $xyyyz$, $\\ldots$ — the loop cut out, the word itself, the loop twice, three times — shares ONE verdict. If $w$ is accepted, every pumped variant is accepted; if $w$ is rejected, every variant is rejected. A regular language cannot contain one long word without containing its whole pumped family. That is the price of finiteness, and it has a name.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The pumping lemma (for regular languages)',
      text: 'If $L$ is a regular language, then there exists a PUMPING LENGTH $p$ such that every word $w \\in L$ with $|w| \\geq p$ can be written $w = xyz$ with three properties: (1) $|xy| \\leq p$ — the loop lives in the first $p$ symbols; (2) $|y| \\geq 1$ — the loop is nonempty; (3) $xy^i z \\in L$ for every $i \\geq 0$ — the loop can be cut out ($i = 0$), left alone ($i = 1$) or repeated ($i = 2, 3, \\ldots$). Thus every sufficiently long word of a regular language carries, near its head, a pumpable loop whose every repetition stays in the language. The lemma\u2019s direction is ONE WAY — regular implies pumpable — and that single direction is exactly what a non-regularity proof needs, as the classic witness is about to show.',
    },
    {
      kind: 'equation',
      latex: 'L \\text{ regular} \\;\\Longrightarrow\\; \\exists p \\geq 1 \\;\\forall w \\in L,\\; |w| \\geq p:\\; \\exists x, y, z \\;\\big( w = xyz \\;\\wedge\\; |xy| \\leq p \\;\\wedge\\; |y| \\geq 1 \\;\\wedge\\; xy^i z \\in L \\;\\forall i \\geq 0 \\big)',
      note: 'The pumping lemma as one sentence. Contrapositive (the working form): if for every $p$ some word $w \\in L$ with $|w| \\geq p$ has NO valid split — every candidate $y$ fails some $i$ — then $L$ is NOT regular.',
    },
    {
      kind: 'figure',
      caption: 'The pumping lemma, drawn. Top — a run of $|w| \\geq p$ symbols through $p$ states: some state repeats (here $q_2$, at positions 2 and 5 — the amber circles), and the segment between the two visits is the loop $y$. Beneath the brackets: $x$ before the loop, $y$ the loop, at least one symbol, within the first $p$ symbols, $z$ the remainder. The pumped family: $i = 0$ cuts the loop out, $i = 1$ is the word itself, $i = 2, 3, \\ldots$ repeat it — every variant lands the machine in the SAME final state, so every variant is accepted.',
      svg: dm903F9(
        'The pumping-lemma panel: a repeated state along a long run, the loop between the two visits, and the pumped family all accepted',
        'Top: a row of eight small state circles connected by arrows, with the third and sixth drawn in amber and labelled the same state q2 revisited; a dashed amber arc spans them, labelled the loop y. Brackets beneath split the word into x before the loop, y the loop of at least one symbol, and z after the loop, with a note that p states and a word of length at least p force a repeated state by pigeonhole. Below: four bars labelled i = 0, 1, 2, 3, each a strip with a teal x-block, amber y-blocks (none, one, two, three), and a teal z-block, each ending with the note that the variant is in L — cut out, the word itself, the loop twice, the loop three times. A strip states that every pumped variant lands the machine in the same final state, so all are accepted together, and gives the pigeonhole reading of finiteness.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the classic witness — the language 9.1 has carried since its first section: $0^n 1^n$, the equal blocks, all the 0s then all the 1s, in equal number — $01$, $0011$, $000111$, derived by 9.1\u2019s grammar $G_1$ with productions $S \\to 0S1 \\mid 01$, one derivation per $n$, the unique parse. The grammar makes the language look easy; the wall says no automaton recognizes it. The proof, sketched here in full costume and proved carefully at the top of the exercise ladder: suppose, for contradiction, that some DFA with $p$ states recognized $0^n 1^n$. Take $w = 0^p 1^p$ — in the language, and of length $2p \\geq p$. The pumping lemma\u2019s split forces $y$ inside the first $p$ symbols — and the first $p$ symbols of $w$ are all 0s — so $y = 0^k$ for some $1 \\leq k \\leq p$. Pump with $i = 0$: the word $0^{p-k} 1^p$ has fewer 0s than 1s, so it is NOT in the language. But the lemma demands $xy^0 z \\in L$ for ALL $i$ — contradiction. No split survives; no machine exists. And the dead state returns to explain the failure in engineering terms: to recognize the equal blocks, a machine must track HOW MANY 0s it has seen — one fresh state per count, an unbounded chain — and any attempt to reuse a state (to close the chain) creates a loop, and the loop pumps: the machine that must track unbounded structure CANNOT CLOSE. Every closure is a lie about the count.',
    },
    {
      kind: 'derivation',
      title: 'The witness falls — $0^n 1^n$ is not regular',
      statement: 'Claim: no finite automaton recognizes $L = \\{0^n 1^n : n \\geq 1\\}$. The proof is the pumping lemma run as a contradiction, and every step is forced.',
      steps: [
        {
          label: 'Suppose a machine exists',
          formula: '\\text{assume } L \\text{ regular, with pumping length } p',
          explanation: 'For contradiction: if $L$ were regular, Kleene\u2019s theorem would hand us a finite automaton, and the pumping lemma would hand us its pumping length $p$ — the state count works.',
        },
        {
          label: 'Choose the word',
          formula: 'w = 0^p 1^p \\in L, \\quad |w| = 2p \\geq p',
          explanation: 'The witness word: equal blocks of length $p$, genuinely in the language, and long enough for the lemma to apply.',
        },
        {
          label: 'Force the split',
          formula: '|xy| \\leq p \\;\\wedge\\; |y| \\geq 1 \\;\\Longrightarrow\\; y = 0^k,\\; 1 \\leq k \\leq p',
          explanation: 'The first $p$ symbols of $w$ are all 0s, so both $x$ and $y$ sit entirely in the 0-block: $y$ is a nonempty block of 0s. This is the step the witness was built for.',
        },
        {
          label: 'Pump and break',
          formula: 'xy^0 z = 0^{p-k} 1^p \\notin L \\;\\text{ but the lemma demands } xy^0 z \\in L',
          explanation: 'Cutting the loop removes $k$ zeros: the counts go unequal, $p - k \\neq p$, and an unequal-count word is not in $L$. The lemma\u2019s all-$i$ guarantee fails at $i = 0$.',
        },
      ],
      result: 'The assumed machine cannot exist: $0^n 1^n$ is NOT regular — the classic witness, engine-pinned and derived by 9.1\u2019s $G_1$, recognized by no automaton.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The regular/non-regular confusion — three traps',
      text: '(1) NOT REGULAR IS NOT NON-COMPUTABLE. $0^n 1^n$ is not regular but IS context-free — 9.1\u2019s $G_1$ derives it — and it is recognized easily by a machine with a stack. The pumping lemma kills the FINITE machine, never the grammar and never the computability. (2) THE LEMMA RUNS ONE WAY. Regular implies pumpable — but pumpable does NOT imply regular: there exist non-regular languages all of whose long words pump. So the lemma proves NON-regularity (by contrapositive) and can never prove regularity; the exam\u2019s classic distractor claims the reverse direction. To prove a language regular, EXHIBIT a machine — the mod-3 register is the model answer. (3) NON-REGULARITY IS CLOSED UNDER COMPLEMENT. If $L$ is non-regular and $\\overline{L}$ were regular, then the complement of $\\overline{L}$ — which is $L$ itself — would be regular by the closure census, a contradiction. So the complement of $0^n 1^n$ is non-regular too, and any distractor that calls it regular dies on one line of closure.',
    },
    {
      kind: 'para',
      text: 'The balanced world falls with it. Lesson 9.1\u2019s second pinned grammar, $G_2$ with productions $S \\to aSb \\mid bSa \\mid SS \\mid \\varepsilon$, derives the balanced strings — ab, ba, abab, abba, baab, baba, aabb, bbaa engine-enumerated at length 4 — and the balanced world contains $a^p b^p$ (derive it: $S \\Rightarrow aSb$ taken $p$ times, then $S \\to \\varepsilon$ — all the $a$s, then all the $b$s, equal counts). The pumping argument transfers without modification: any split of $w = a^p b^p$ with $|xy| \\leq p$ puts $y = a^k$ in the $a$-block, pumping at $i = 0$ gives $a^{p-k} b^p$, the counts go unequal, and no balanced string has unequal counts — contradiction. The balanced world is NOT regular, and the honest consequence lands where the compiler lives: the parenthesis matcher — the heart of every parser — needs a STACK, not a finite memory, because matching counts is tracking unbounded structure. That is the pushdown automaton, 9.1\u2019s type-2 partner, and Data Structures owns the parser that implements it, named forward. A DFA cannot parse parentheses; this is not an engineering shortcoming but a theorem.',
    },
    {
      kind: 'para',
      text: 'Stand at the wall and look over it honestly, because the map matters as much as the limit. Beyond the regular languages the hierarchy of 9.1 continues upward, and every storey has its own machine: the CONTEXT-FREE languages (type 2) are recognized by the PUSHDOWN AUTOMATON — a finite automaton plus one unbounded stack, exactly the counter the parenthesis matcher needs; the CONTEXT-SENSITIVE languages (type 1) by the linear bounded automaton, 9.1\u2019s named forward register; and at the top, the RECURSIVELY ENUMERABLE languages (type 0) by the Turing machine, whose unbounded tape is the doorstep of the next section. The wall this section proved is the hierarchy\u2019s first strict edge made machine-visible: finite memory recognizes exactly the regular storey, no more — $0^n 1^n$ is over the wall, and a stack lifts a machine over it. What the machines over the wall are, what they can and cannot do, and the proofs about them belong to the Theory of Computation shelf and Mathematical Logic\u2019s computability chapter — the no-duplication contract of this book, named forward, never re-taught. This section\u2019s own ground is the wall itself: stated, proved, and walked on the classic witness.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE TURING DOORSTEP                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Turing Doorstep' },
    {
      kind: 'para',
      text: 'Meet, in one paragraph, the machine that lives over the wall. A TURING MACHINE is a finite automaton with two promotions. First, the memory: instead of a fixed set of states alone, the machine owns a TAPE of cells stretching without bound in both directions, each cell holding one symbol, and a READ/WRITE HEAD scanning exactly one cell. Second, the step: on each move the machine READS the scanned symbol, WRITES a symbol into that cell (possibly the same one), moves the head ONE CELL LEFT or ONE CELL RIGHT, and changes state — all four acts in one step, governed by the transition function on the present state and the scanned symbol. The finite control is a DFA\u2019s soul; the tape is the difference. Where the finite automaton\u2019s memory is its state and nothing else — the wall of section four — the Turing machine writes its memory on the tape as it goes: it can COUNT without limit, tally without limit, remember without limit, because the tape never runs out. The wall falls: matched blocks of every height — the $0^n 1^n$ register the pumping lemma closed to finite machines — are writable, countable and checkable by a machine with tape. What such machines recognize is pinned exactly: the RECURSIVELY ENUMERABLE languages, 9.1\u2019s type-0 storey — the top of the grammar hierarchy, the top of the machine hierarchy, and the top of this book\u2019s ambition.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Turing machine (a compact meeting)',
      text: 'A TURING MACHINE is a five-part object $M = (S, I, \\Gamma, f, s_0)$: a finite set $S$ of states; an input alphabet $I$; a TAPE ALPHABET $\\Gamma \\supseteq I$ containing a distinguished BLANK symbol; a transition function $f : S \\times \\Gamma \\to S \\times \\Gamma \\times \\{L, R\\}$ — read the scanned symbol, write a symbol, move one cell left or right, change state, all at once; and the start state. The machine recognizes the words on which some run reaches an accepting state. Thus a Turing machine recognizes exactly the RECURSIVELY ENUMERABLE languages — the type-0 storey of 9.1\u2019s Chomsky hierarchy — and the recognition is honest about halting: a word outside the language may be rejected or may run forever; decidability (always halting) is the sharper register the CS shelf owns, named forward with the rest.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Turing 1936 — and the Church\u2013Turing thesis',
      text: 'Alan Turing, at twenty-three, published On Computable Numbers, with an Application to the Entscheidungsproblem in 1936 — before any stored-program computer existed. The paper defined the machine now called the Turing machine, proved the universal machine exists (one machine that simulates any other, given its description on tape — the mathematical seed of the stored-program computer), and answered Hilbert\u2019s decision problem in the negative. Alonzo Church, Turing\u2019s doctoral supervisor, had reached the same negative answer through the lambda calculus months earlier, and the equivalence of the two models is stated as the CHURCH\u2013TURING THESIS: every effectively computable function — every computation a human or machine can carry out by mechanical rule — is computable by a Turing machine. A thesis, not a theorem: it pins a definition, not a proof, and the exam register respects the distinction. The war years at Bletchley Park, the ACE, and the founding of computer science itself are Mathematical Logic\u2019s and the CS shelf\u2019s story to tell — this book names them at the door and stops.',
    },
    {
      kind: 'para',
      text: 'Now the census, drawn once and named honestly: the strict chain of machines, DFA ⊂ PDA ⊂ TM — each inclusion strict, each class witnessed. At the bottom, the FINITE AUTOMATA of this lesson: finite memory only, recognizing exactly the REGULAR languages (type 3) — $0^*1^*$, the even-0s language, the mod-3 register, every machine this chapter drew. One step up, the PUSHDOWN AUTOMATA: a finite control plus one unbounded stack, recognizing the CONTEXT-FREE languages (type 2) — and the strictness of the first inclusion is witnessed by $0^n 1^n$ itself: context-free (9.1\u2019s $G_1$ derives it), not regular (this lesson\u2019s pumping lemma), so the stack genuinely beats the finite memory. At the top, the TURING MACHINES: finite control plus unbounded tape, recognizing the RECURSIVELY ENUMERABLE languages (type 0) — and the second strictness is witnessed by $a^n b^n c^n$, the three matched blocks: context-sensitive, not context-free (9.1 named it forward), recognized by a Turing machine, so the tape genuinely beats the stack. And there is honest ground beyond even the top: there exist languages NO Turing machine recognizes — the counting argument (countably many machines, uncountably many languages) — and the halting problem lives on that boundary; both are the Theory of Computation\u2019s and Mathematical Logic\u2019s computability chapter\u2019s own ground, named forward, never re-taught.',
    },
    {
      kind: 'table',
      caption: 'The machine\u2013language hierarchy census — 9.1\u2019s grammar types and this chapter\u2019s machine classes, one row per storey, with the boundary witness that proves each inclusion strict. The bottom row is this lesson\u2019s own ground; the two above it are named forward to the CS shelf.',
      head: ['the machine', 'its memory', 'the languages it recognizes', 'grammar type (9.1)', 'the boundary witness'],
      rows: [
        ['finite automaton (DFA / NFA)', 'a finite set of states', 'the regular languages', 'type 3', '0ⁿ1ⁿ — context-free, NOT regular (this lesson\u2019s pumping lemma)'],
        ['pushdown automaton', 'states + one unbounded stack', 'the context-free languages', 'type 2', 'aⁿbⁿcⁿ — context-sensitive, NOT context-free (named forward)'],
        ['Turing machine', 'states + an unbounded tape', 'the recursively enumerable languages', 'type 0', 'beyond: languages no TM recognizes — the counting argument (CS shelf)'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The strict chain. Inner box — the finite automata, this lesson\u2019s machines: $0^*1^*$, the mod-3 language, even length, ends in 01, contains 11 — all regular. The first boundary witness, in the annulus: $0^n 1^n$ — context-free ($G_1$ derives it), not regular — over the finite wall. Middle box — the pushdown automata and the context-free languages. The second boundary witness: $a^n b^n c^n$ — context-sensitive, not context-free — over the stack wall. Outer box — the Turing machines and the recursively enumerable languages. Each inclusion strict, each class witnessed.',
      svg: dm903F10(
        'The strict chain drawn as nested boxes: finite automata inside pushdown automata inside Turing machines, each boundary witnessed',
        'Three nested rounded boxes. The outer box is labelled Turing machines, unbounded tape, read/write head, the recursively enumerable languages, type 0. The middle box is labelled pushdown automata, finite control plus one unbounded stack, the context-free languages, type 2. The inner box is labelled finite automata, DFA and NFA, finite memory only, the regular languages, type 3, and lists the regular registers: 0 star 1 star, the mod-3 language divisible by 3, even length, strings ending in 01, strings containing 11 — with a badge reading this lesson\u2019s machines. Between the inner and middle boxes, a witness strip reads 0 to the n 1 to the n — context-free, not regular — over the finite wall by this lesson\u2019s pumping lemma. Between the middle and outer boxes, a second witness strip reads a to the n b to the n c to the n — context-sensitive, not context-free — over the stack wall. A strip states that each inclusion is strict and each class witnessed, and that the proofs above the wall belong to the CS shelf, named forward.',
      ),
    },
    {
      kind: 'figure',
      caption: 'The Turing doorstep. The unbounded tape with the read/write head scanning one cell; the finite control — a DFA\u2019s soul — driving it; each step: read the scanned cell, write a symbol, move left or right, change state. The census of the three machines beneath — DFA: finite memory, regular; PDA: plus a stack, context-free; TM: plus unbounded tape, recursively enumerable — with the Church\u2013Turing thesis named: every effectively computable function is Turing-computable. This book stops at the door.',
      svg: dm903F11(
        'The Turing doorstep panel: the unbounded tape, the read/write head, the finite control, and the census of the three machine classes',
        'A row of eight tape cells holding the symbols 1 0 1 1 0 1 0 0, with ellipses on both sides and a note that the tape is unbounded in both directions; an arrow labelled the read/write head points into one cell. Below, a rounded box labelled the finite control, a DFA\u2019s soul of states and transitions, with the step rule: read the scanned cell, write a symbol, move left or right, change state. Three chips census the machines: DFA with finite memory and the regular languages; PDA plus a stack and the context-free languages; TM plus unbounded tape and the recursively enumerable. A highlighted band names the Church-Turing thesis — every effectively computable function is Turing-computable, named, not proved — and a line states that this book stops at the door, with Theory of Computation and Mathematical Logic\u2019s computability chapter owning the room. A strip notes that the Turing machine recognizes exactly the recursively enumerable languages and that the unbounded tape falls the finite wall.',
      ),
    },
    {
      kind: 'para',
      text: 'The doorstep metaphor earns one paragraph of honesty about this book\u2019s arc. Chapter 1 assembled the logic toolkit; chapters 2 through 8 built the discrete structures — sets and functions, sequences and sums, induction, counting, relations, graphs, trees, Boolean algebra, combinatorial arguments — and chapter 9 has now turned them on computation itself: 9.1 the languages and the grammars that generate them, 9.2 the transducers that answer, and this lesson the recognizers that decide, the wall that bounds them, and the doorstep where the bigger machines begin. Everything on this side of the door — the DFA, the verdict census, the doubling rule, Kleene\u2019s bridge, the closure constructions, the pumping lemma, the witness — is discrete mathematics: finite structures, total functions, induction, pigeonhole. Everything on the far side — the Turing machine\u2019s theory, decidability and the halting problem, computability and its limits — is the Theory of Computation shelf\u2019s and Mathematical Logic\u2019s computability chapter\u2019s own ground, and this book hands it over the threshold with the table and the two figures above. Chapter 10, The Synthesis and the Doorstep, closes the book: the craft census — which structure, which proof — the book in one page, from toolkit to circuits and machines, and the doorsteps named honestly, computation among them. This lesson is the last technical door of chapter 9, and the quiz and the ladder that follow are the keys.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE AND THE CLOSING ARC                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape and the Closing Arc' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS register — four costumes, every number engine-pinned',
      text: '(1) TRACE-THE-DFA. Given the diagram and a word, give the final state and the verdict — the pinned register is the model answer: on the mod-3 machine, run $10101$: $S_0 \\to S_1 \\to S_2 \\to S_2 \\to S_1 \\to S_0$ — value $21 = 3 \\times 7$, ACCEPT; run $1110$: $S_0 \\to S_1 \\to S_0 \\to S_1 \\to S_2$ — value $14 \\equiv 2$, reject; and the census words 0, 1, 10, 11, 110, 111, 1001 are the drills to run cold. (2) REGULAR-OR-NOT. The standing pairs: even length — REGULAR, two states alternating; contains 11 — REGULAR, three states with a dead-state sink; $0^n 1^n$ — NOT regular (pump); the balanced world — NOT regular (pump $a^p b^p$); $0^*1^*$ — REGULAR, the type-3 grammar of 9.1. The two-step discipline: try to build the machine; if the property forces unbounded counting, pump. (3) THE MINIMAL-MACHINE CENSUS. Distinguish every state pair with a suffix — the mod-3 register: $0$ separates $S_0$ from $S_1$ and from $S_2$; $1$ separates $S_1$ from $S_2$ — three states, no two equivalent, MINIMAL. (4) STATEMENT-MATCHING. Kleene\u2019s theorem (regular iff recognizable — both directions), the pumping lemma (regular implies pumpable — ONE direction only), the closure census (union, complement, intersection — all three closed): each is matched against near-miss distractors that swap a direction or drop a complement.',
    },
    {
      kind: 'para',
      text: 'Name the chapter\u2019s arc one last time, because the placement question is the exam\u2019s final costume and the book\u2019s own census. Lesson 9.1 owned the generative side: alphabets, strings, grammars, derivations, the Chomsky hierarchy with the strict inclusions and the witness pair, ambiguity named. Lesson 9.2 owned the transducers: Mealy and Moore, output on transitions and on states, the unit-delay register, the vending machine, the census $|\\text{output}| = |\\text{input}|$ versus $+1$. This lesson owned the recognizers and the meeting itself: the DFA and the verdict census, the mod-3 machine with its doubling rule, its census and its 512-word audit, Kleene\u2019s theorem completing the grammar bridge, the closure constructions, the NFA and the subset construction, minimality, and the wall — the pumping lemma, the witness $0^n 1^n$, the dead state, the balanced world, the honest door. The chapter\u2019s contract held at every line: this book owns the discrete meeting; Theory of Computation owns the Turing ground and the proofs; Mathematical Logic owns computability; Data Structures owns the parser; Digital Logic Design owns the sequential circuit. The book\u2019s closing arc stands behind the chapter: next comes chapter 10, The Synthesis and the Doorstep — the craft census, the book in one page, the doorsteps named honestly — and the mathematics you carry there is the mathematics this lesson just finished building: a finite machine, an honest verdict, and a proof that the wall is real.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 4, 1, 3]                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the recognizer, censused',
      items: [
        {
          q: 'The pinned mod-3 recognizer — which census of verdicts is the engine-pinned one?',
          options: [
            '0, 11, 110 and 1001 accept — 1, 10 and 111 reject — and the empty string accepts too, for its value is 0 and 0 IS divisible by 3',
            '0, 10, 111 and 1001 accept — 1, 11 and 110 reject — the census of even values',
            'every word ending in 0 accepts — divisibility by 3 reads straight off the last bit, as it does for mod 2',
            'all seven non-empty census words accept — three states remember the whole value, so nothing is refused',
            'none of the eight census words accepts — the machine recognizes only the empty string',
          ],
          answer: 0,
          explain: 'The engine ran the census before the prose: reading each word as a binary numeral, 0 has value 0, 11 has 3, 110 has 6 and 1001 has 9 — all divisible by 3, all ending in the accepting state S0, the double circle — while 1 (value 1, final state S1), 10 (value 2, final state S2) and 111 (value 7 ≡ 1, final state S1) all reject — and the empty string is accepted because its run ends where it starts, in S0, with value 0. So option (a) is the pinned register. Option (b) swaps the classes: 10 is 2 (rejects in S2) and 111 is 7 (rejects in S1), while 11 = 3 and 110 = 6 accept — the option reads an even-value census that the mod-3 machine never produces. Option (c) is the MOD-2 machine\u2019s law: for divisibility by 2 the last bit IS the verdict, but for mod 3 the doubling rule couples all three states, and 10 ends in 0 yet rejects. Option (d) forgets finiteness: three states hold three residues, not unbounded values — the census pins four acceptors among the seven non-empty words, not seven. Option (e) inverts the register: the machine accepts exactly the multiples of 3, ε among them — 0, 11, 110 and 1001 are all accepted.',
        },
        {
          q: 'The doubling rule: a state holds r, the value read so far taken mod 3. The machine reads the next bit b. Which residue does the new state hold?',
          options: [
            '(r + b) mod 3 — the bit is added to the residue, with no doubling',
            '(2r + b) mod 3 — appending a bit doubles the value and adds the bit',
            '(2b + r) mod 3 — the bit doubles and the residue rides along',
            '(3r + b) mod 3 — appending triples the residue in this base',
            'r — one bit cannot change the residue',
          ],
          answer: 1,
          explain: 'Appending a bit b to a binary numeral of value v gives the new value 2v + b — the old bits shift one place left and the new bit rides in at the units place (101 = 5; append 1: 1011 = 11 = 2 × 5 + 1). Reducing mod 3, if v ≡ r then 2v + b ≡ 2r + b, so the residue update is r → (2r + b) mod 3 — option (b) — and its six cells ARE the machine\u2019s six transitions. Option (a) forgets the doubling: (r + b) mod 3 would send the prefix 10 to residue 1, but 10 has value 2 and the census pins it rejecting in S2, the residue-2 state. Option (c) doubles the wrong quantity — the bit is the addend, not the factor; (2b + r) mod 3 would make both states after 0 and 1 read the same on the next bit, collapsing the census the engine audited. Option (d) trips over the base: appending triples nothing — in base 2, appending is doubling — and (3r + b) mod 3 = b mod 3 collapses the machine to the last bit, which is the mod-2 story. Option (e) freezes the machine: residues change on every bit — 111 walks S0 → S1 → S0 → S1 — and a frozen machine would contradict the 512-word audit, on which residues change constantly.',
        },
        {
          q: 'The engine audit of the pinned recognizer — what exactly did it verify?',
          options: [
            'agreement with int(w, 2) % 3 == 0 on all 128 words up to length 7',
            'agreement on all 256 words up to length 8, with the empty string excluded as having no value',
            'that every accepted word has even length — the audit\u2019s census of lengths',
            'that the machine halts on every input — no transition is ever undefined',
            'agreement with int(w, 2) % 3 == 0 on every word up to length 9 — all 512 words, the empty string included',
          ],
          answer: 4,
          explain: 'The pin: the engine ran the recognizer against the arithmetic test int(w, 2) % 3 == 0 on every word up to length 9 — all 512 of them, the binary numerals from 0 to 111111111 — and the two witnesses agreed on every one: 512 checks, 512 agreements, 171 accepted, 341 rejected. Option (e) states exactly this. Option (a) undercounts the census twice — length 9, not 7, and 512 words, not 128. Option (b) is doubly wrong: the census reaches length 9 with 512 words, and the empty string is not an exception — its value is 0 and 0 IS divisible by 3, so ε is accepted, matching S0\u2019s double circle. Option (c) misprices what was audited: the audit compares the machine to arithmetic, not word to length — the accepted words include 11 and 1001 (even length) but also 0 and 110 (odd length). Option (d) is true of every DFA by definition — the transition function is total, so halting is never in question — but it is not the audit, which tested arithmetic agreement on all 512 words.',
        },
        {
          q: 'Kleene\u2019s theorem — which statement is the theorem, the way the engine pins it?',
          options: [
            'Every language is recognized by some finite automaton — finitely many states always suffice',
            'A language is regular exactly when some finite automaton recognizes it — the type-3 grammars and the machines carve the same class',
            'A language is regular exactly when some context-free grammar generates it — the hierarchy\u2019s middle storey',
            'If every sufficiently long word of a language can be pumped, the language is regular — the pumping lemma, reversed',
            'The regular languages are closed under union and intersection but not complement — the closure census',
          ],
          answer: 1,
          explain: 'Kleene\u2019s theorem (Stephen Cole Kleene, 1956): a language is regular EXACTLY when some finite automaton recognizes it — an iff with both directions, completing the bridge 9.1 named: the type-3 grammars generate precisely the recognizable languages, so generation and recognition agree at the hierarchy\u2019s bottom storey. Option (b) is the pinned statement. Option (a) is the wall this lesson proves false: $0^n 1^n$ is derived by 9.1\u2019s G1 yet NO automaton recognizes it — the pumping lemma\u2019s classic witness. Option (c) misprices the storey: context-free grammars reach the whole type-2 class, which is strictly larger — the regular languages are type 3, and G1 itself witnesses the gap. Option (d) runs the pumping lemma BACKWARDS: the lemma says regular implies pumpable, one direction only — pumpability does not force regularity, which is why the lemma proves non-regularity and never regularity. Option (e) breaks the closure census: the regular languages are closed under union, intersection AND complement — the complement construction is the one-line swap of the accepting set.',
        },
        {
          q: 'The mod-3 machine is minimal — 3 states, no two equivalent. What does that mean, and why does it hold here?',
          options: [
            'It has the fewest arrows of any equivalent machine — six is the floor',
            'Its states are pairwise inequivalent because S0 is the only accepting state — one accepting state forces minimality',
            'It cannot be minimized because its states are unreachable — every minimization stalls',
            'No two states are equivalent: each pair is distinguished by some suffix — 0 separates S0 from S1 and from S2, and 1 separates S1 from S2 — so no merge survives',
            'It is minimal because it recognizes a finite language — finite languages need exactly three states',
          ],
          answer: 3,
          explain: 'Two states are equivalent when no suffix leads one to accept and the other to reject; equivalent states could merge without changing the language. The census here, computed by running the suffixes: the suffix 0 takes S0 to S0 (accept) but takes S1 to S2 (reject) and S2 to S1 (reject) — so 0 separates S0 from both partners; the suffix 1 takes S1 to S0 (accept) but leaves S2 in S2 (reject) — so 1 separates the last pair. No two states equivalent, each pair distinguished by some suffix: no merge survives, and three states is the floor — option (d). Option (a) counts arrows, not states — minimality is priced by distinguishability, never by the edge count. Option (b) has it backwards: one accepting state forces nothing — a machine can carry one accepting state and still have mergeable rejecting states; it is the suffix witnesses that earn the census. Option (c) is the opposite of the truth: all three states are reachable (ε reaches S0, 1 reaches S1, 10 reaches S2), and minimization is exactly the merge that succeeds between EQUIVALENT states — here no pair qualifies. Option (d) misprices the language: the mod-3 language is infinite — infinitely many binary multiples of 3 — and the state count tracks the three residues, not any finiteness.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Recognizer Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the five-part definition of a deterministic finite automaton; then run the mod-3 recognizer on the census words 1 and 10, giving the final state and the verdict for each.',
            solution: [
              'Split the definition: $M = (S, I, f, s_0, A)$ — a finite set $S$ of states, an input alphabet $I$, a transition function $f : S \\times I \\to S$ (total — every state\u2013symbol pair has an image), a start state $s_0$, and an accepting set $A \\subseteq S$.',
              'Check what changed from 9.2\u2019s transducer: the output alphabet and output function are gone, and the accepting set is new — the verdict replaces the tape.',
              'Run $1$: from the start state $S_0$ read the bit 1 — the table sends $S_0 \\xrightarrow{1} S_1$ — final state $S_1 \\notin A$: REJECT (the value is 1, not divisible by 3).',
              'Run $10$: $S_0 \\xrightarrow{1} S_1 \\xrightarrow{0} S_2$ — final state $S_2 \\notin A$: REJECT (the value is 2).',
              'Hence both census words reject — one final state per non-zero residue, and the verdict census holds: two words in, two verdicts out, no third answer.',
            ],
            answer: 'A DFA is $M = (S, I, f, s_0, A)$ with $f$ total; on 1 the mod-3 machine ends in $S_1$ (reject — value 1); on 10 it ends in $S_2$ (reject — value 2).',
          },
          {
            q: 'Explain why a deterministic finite automaton gives every word exactly one of two verdicts — no third answer — and why the empty string receives a verdict at all; then state the verdict the mod-3 machine gives ε and why.',
            solution: [
              'Take any word $w = a_1 a_2 \\cdots a_n$: the run starts at $s_0$ and applies $f$ once per symbol — totality guarantees the run exists for every word, determinism guarantees it is unique.',
              'Check where it ends: in exactly one state, $\\hat{f}(s_0, w)$ — the run is a function of the word, so it has one value.',
              'So the verdict is one fact: that final state either belongs to $A$ (ACCEPT) or does not (REJECT) — two answers, and no third: no maybe, no abstention, no timeout.',
              'Now $\\varepsilon$: its run has $n = 0$ steps, so it ends where it begins, in the start state — the empty string is judged by the start state\u2019s membership in $A$.',
              'Hence on the mod-3 machine $\\varepsilon$ ends in $S_0 \\in A$ — ACCEPT — and the engine pins the reason: its value is 0, and 0 IS divisible by 3; the machine and the arithmetic agree on the convention.',
            ],
            answer: 'Every word has exactly one run (totality + determinism) ending in exactly one state, which either is or is not accepting — accept or reject, no third answer; ε ends in the start state, and on the mod-3 machine that is the accepting S0, so ε is accepted: its value is 0, and 0 IS divisible by 3.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Classify the new word 10010: trace it through the mod-3 recognizer prefix by prefix (value, residue, state), give the final state and verdict, and confirm the verdict by arithmetic.',
            solution: [
              'Take $w = 10010$ and read the prefixes: $1$, $10$, $100$, $1001$, $10010$, carrying the value: $1, 2, 4, 9, 18$.',

              'Check each residue: $1 \\bmod 3 = 1$ — $S_0 \\to S_1$; $2 \\bmod 3 = 2$ — $S_1 \\to S_2$; $4 \\bmod 3 = 1$ — $S_2 \\to S_1$; $9 \\bmod 3 = 0$ — $S_1 \\to S_0$; $18 \\bmod 3 = 0$ — $S_0 \\to S_0$ on the 0-loop.',
              'Check the final state: $S_0 \\in A$ — ACCEPT.',
              'Confirm by arithmetic: $10010 = 16 + 2 = 18 = 3 \\times 6$ — divisible by 3, so the language and the machine agree, exactly as the 512-word audit guarantees for every word in reach.',
              'Hence the classification: 10010 is IN the mod-3 language — accepted, final state S0.',
            ],
            answer: '10010 traces $S_0 \\to S_1 \\to S_2 \\to S_1 \\to S_0 \\to S_0$ with prefix values 1, 2, 4, 9, 18 — final state S0, accepting: 18 = 3 × 6 is divisible by 3.',
            figures: [
              {
                caption: 'Solved on the figure: the word 10010 walked through the mod-3 machine — each prefix with its value and residue, the final loop into the double circle S0, and the verdict: 18 = 3 × 6, divisible by 3, ACCEPT.',
                svg: dm903S1(),
              },
            ],
          },
          {
            q: 'Build the mod-2 recognizer for binary strings divisible by 2 by the same residue design: give its states and transition table, trace 1010 and 1011, and explain why mod 2 decouples where mod 3 couples.',
            solution: [
              'Design by the residue move: two residues mod 2, so two states — $T_0$ (value $\\equiv 0$, ACCEPTING) and $T_1$ (value $\\equiv 1$), start $T_0$ (nothing read, value 0, even).',
              'Apply the doubling rule: new residue $= (2r + b) \\bmod 2 = b \\bmod 2 = b$, because $2r \\equiv 0 \\pmod 2$ whatever $r$ is — the doubling term VANISHES mod 2.',
              'So the table is $T_0 \\xrightarrow{0} T_0$, $T_0 \\xrightarrow{1} T_1$, $T_1 \\xrightarrow{0} T_0$, $T_1 \\xrightarrow{1} T_1$ — the state IS the last bit read: the machine forgets everything but it.',
              'Run $1010$: $T_0 \\to T_1 \\to T_1 \\to T_0 \\to T_0$ — ends in $T_0$: ACCEPT (value 10, even). Run $1011$: $T_0 \\to T_1 \\to T_1 \\to T_0 \\to T_1$ — ends in $T_1$: reject (value 11, odd).',
              'Hence the contrast: mod 2 decouples — the update reads only the new bit — while mod 3 couples — $(2r + b) \\bmod 3$ needs the old residue, so all three states interlock; same design move, different algebra.',
            ],
            answer: 'States T0 (even, accepting) and T1 (odd); table $T_0$–0→$T_0$, $T_0$–1→$T_1$, $T_1$–0→$T_0$, $T_1$–1→$T_1$ — the state is the last bit; 1010 ends T0, accept (10 even); 1011 ends T1, reject (11 odd); mod 2 decouples because 2r ≡ 0 (mod 2), mod 3 couples because 2r ≠ 0 (mod 3).',
            figures: [
              {
                caption: 'Solved on the figure: the mod-2 recognizer — T0 accepting, T1 rejecting, the state the last bit read — traced on 1010 (accept, even) and 1011 (reject, odd), with the decoupled doubling rule $2r \\equiv 0 \\pmod 2$ stated.',
                svg: dm903S2(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Derive the entire transition table of the mod-3 recognizer from the doubling rule: state the value update, reduce it mod 3, compute all six cells, and check each cell against the engine-pinned table.',
            solution: [
              'State the value update: appending bit $b$ to a numeral of value $v$ gives $2v + b$ — the old bits shift one place left (doubling), the new bit rides in at the units place.',
              'Reduce mod 3: if $v \\equiv r \\pmod 3$ then $2v + b \\equiv 2r + b \\pmod 3$ — doubling and adding both respect shared residues, so the update on residues is $r \\mapsto (2r + b) \\bmod 3$.',
              'Compute the six cells: $(0,0) \\mapsto 0$; $(0,1) \\mapsto 1$; $(1,0) \\mapsto 2$; $(1,1) \\mapsto 3 \\equiv 0$; $(2,0) \\mapsto 4 \\equiv 1$; $(2,1) \\mapsto 5 \\equiv 2$.',
              'Check against the engine\u2019s table: $S_0 \\xrightarrow{0} S_0$, $S_0 \\xrightarrow{1} S_1$, $S_1 \\xrightarrow{0} S_2$, $S_1 \\xrightarrow{1} S_0$, $S_2 \\xrightarrow{0} S_1$, $S_2 \\xrightarrow{1} S_2$ — all six match, cell for cell.',
              'Hence the table is the rule worn as a diagram: nothing memorized, nothing guessed — the six arrows ARE six lines of arithmetic.',
            ],
            answer: 'From $r \\mapsto (2r + b) \\bmod 3$: $(0,0) \\to 0$, $(0,1) \\to 1$, $(1,0) \\to 2$, $(1,1) \\to 3 \\equiv 0$, $(2,0) \\to 4 \\equiv 1$, $(2,1) \\to 5 \\equiv 2$ — exactly the engine-pinned table, six cells, six arrows.',
          },
          {
            q: 'State the closure census of the regular languages (union, complement, intersection) as one-line constructions, apply the complement construction to the mod-3 machine, and run the eight census words through the flipped machine.',
            solution: [
              'State the constructions: UNION — the product machine on pairs $(p, q)$, accepting when either component accepts; COMPLEMENT — the SAME machine with $A$ swapped for $S \\setminus A$; INTERSECTION — the product with both components accepting, or De Morgan on the other two.',
              'Apply the complement to the mod-3 machine: replace $A = \\{S_0\\}$ with $\\{S_1, S_2\\}$ — same three states, same six arrows, the double circles moved.',
              'Run the former rejects: $1$ ends in $S_1$ — ACCEPT; $10$ ends in $S_2$ — ACCEPT; $111$ ends in $S_1$ — ACCEPT — values 1, 2, 7, none divisible by 3.',
              'Run the former accepts: $\\varepsilon$, $0$, $11$, $110$, $1001$ all end in $S_0$ — now REJECT — values 0, 0, 3, 6, 9, all divisible by 3.',
              'Hence the flipped machine recognizes exactly the binary strings NOT divisible by 3 — the complement, by one line of construction, and regular by the census.',
            ],
            answer: 'Union: the product machine (pairs, either-accepts); complement: swap $A$ with $S \\setminus A$; intersection: the product with both, or De Morgan. The flipped mod-3 machine accepts 1, 10, 111 (values 1, 2, 7) and rejects ε, 0, 11, 110, 1001 (the multiples of 3) — the language of strings NOT divisible by 3.',
          },
          {
            q: 'The NFA for strings ending in 01 has three states — q0 looping on both symbols, a 0-branch from q0 to q1, and a 1-branch from q1 to the accepting q2. Run 1001 through it by tracking sets of states, run 11, then build the subset-construction DFA.',
            solution: [
              'Take the NFA\u2019s rule: a word is accepted when SOME path ends accepting — the machine does not choose; every branch runs, and one accepting branch suffices.',
              'Run $1001$ by sets: $\\{q_0\\} \\xrightarrow{1} \\{q_0\\} \\xrightarrow{0} \\{q_0, q_1\\} \\xrightarrow{0} \\{q_0, q_1\\} \\xrightarrow{1} \\{q_0, q_2\\}$ — the final set contains $q_2$: ACCEPT (1001 does end in 01).',
              'Run $11$: $\\{q_0\\} \\xrightarrow{1} \\{q_0\\} \\xrightarrow{1} \\{q_0\\}$ — no $q_2$ in reach: reject.',
              'Now the subset construction: from $\\{q_0\\}$: on 0 → $\\{q_0, q_1\\}$, on 1 → $\\{q_0\\}$; from $\\{q_0, q_1\\}$: on 0 → $\\{q_0, q_1\\}$, on 1 → $\\{q_0, q_2\\}$; from $\\{q_0, q_2\\}$: on 0 → $\\{q_0, q_1\\}$, on 1 → $\\{q_0\\}$.',
              'Hence three reachable subsets — $\\{q_0\\}$, $\\{q_0, q_1\\}$, $\\{q_0, q_2\\}$, the last accepting — a three-state DFA recognizing the same language: nondeterminism bought a shorter design, not a new language.',
            ],
            answer: '1001: $\\{q_0\\} \\to \\{q_0\\} \\to \\{q_0,q_1\\} \\to \\{q_0,q_1\\} \\to \\{q_0,q_2\\}$ — accept; 11: $\\{q_0\\} \\to \\{q_0\\} \\to \\{q_0\\}$ — reject. The subset DFA has three states $\\{q_0\\}$, $\\{q_0,q_1\\}$, $\\{q_0,q_2\\}$ with $\\{q_0,q_2\\}$ accepting — the same language, no more, no less.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). Run the mod-3 recognizer on the words 10101, 10110, 110011 and 1110: give each final state, each verdict, and the decimal value that justifies it.',
            solution: [
              'Convert first, check later: $10101 = 16 + 4 + 1 = 21$; $10110 = 22$; $110011 = 32 + 16 + 2 + 1 = 51$; $1110 = 14$.',
              'Trace $10101$ (bits 1, 0, 1, 0, 1): $S_0 \\xrightarrow{1} S_1 \\xrightarrow{0} S_2 \\xrightarrow{1} S_2 \\xrightarrow{0} S_1 \\xrightarrow{1} S_0$ — final state $S_0$, accepting: ACCEPT ($21 = 3 \\times 7$).',
              'Trace $10110$ (1, 0, 1, 1, 0): $S_0 \\to S_1 \\to S_2 \\to S_2 \\to S_2 \\to S_1$ — final state $S_1$: reject ($22 = 3 \\times 7 + 1$).',
              'Trace $110011$ (1, 1, 0, 0, 1, 1): $S_0 \\to S_1 \\to S_0 \\to S_0 \\to S_0 \\to S_1 \\to S_0$ — final state $S_0$: ACCEPT ($51 = 3 \\times 17$).',
              'Trace $1110$ (1, 1, 1, 0): $S_0 \\to S_1 \\to S_0 \\to S_1 \\to S_2$ — final state $S_2$: reject ($14 = 3 \\times 4 + 2$). Hence: accepts 10101 and 110011; rejects 10110 and 1110 — the final states are the residues, one look each.',
            ],
            answer: '10101 → S0, accept (21 = 3 × 7); 10110 → S1, reject (22 ≡ 1); 110011 → S0, accept (51 = 3 × 17); 1110 → S2, reject (14 ≡ 2) — final states are the residues mod 3.',
          },
          {
            q: 'Exam-style (GATE CS register). Classify each language over {0, 1} as regular or not, with a one-line witness: (i) strings of even length; (ii) $0^n 1^n$; (iii) strings containing 11 as a substring; (iv) 9.1\u2019s balanced world; (v) $0^*1^*$.',
            solution: [
              'Take (i) even length: REGULAR — two states $E$ (accepting) and $O$ alternating on every symbol; a word has even length exactly when it ends in $E$.',
              'Take (ii) $0^n 1^n$: NOT regular — the pumping lemma\u2019s classic witness: on $w = 0^p 1^p$ any split forces $y = 0^k$ inside the 0-block, and $i = 0$ breaks the equal counts.',
              'Take (iii) contains 11: REGULAR — three states tracking the recent 1s ($a$: no recent 1; $b$: one; $c$: seen 11, accepting and absorbing on both symbols) — the dead state\u2019s accepting mirror.',
              'Take (iv) the balanced world: NOT regular — $a^p b^p$ is balanced (derive $S \\Rightarrow aSb$ $p$ times, then $S \\to \\varepsilon$), and the same pump breaks the counts: $a^{p-k} b^p$ is not balanced.',
              'Take (v) $0^*1^*$: REGULAR — 9.1\u2019s type-3 grammar $S \\to 0S \\mid T$, $T \\to 1T \\mid \\varepsilon$ derives it, and a three-state machine recognizes it (0-loop, one-way 0-door, 1-loop). Hence the discipline: build the machine first; when the property forces unbounded counting, pump.',
            ],
            answer: '(i) Regular — 2-state alternator. (ii) Not regular — pump $0^p 1^p$. (iii) Regular — 3-state matcher with an absorbing accepting state. (iv) Not regular — pump the balanced $a^p b^p$. (v) Regular — the type-3 register of 9.1, three states.',
          },
          {
            q: 'Exam-style (GATE CS register). Prove the mod-3 machine minimal: give a distinguishing suffix for each pair of states with the verdict it produces from each state, and argue that no two-state machine can recognize the language.',
            solution: [
              'Test the pair $(S_0, S_1)$ with the suffix 0: from $S_0$, run 0 — ends in $S_0$, accepting; from $S_1$, run 0 — ends in $S_2$, rejecting — one suffix, two verdicts: distinguished.',
              'Test $(S_0, S_2)$ with the suffix 0: from $S_0$ — accept (ends $S_0$); from $S_2$, run 0 — ends in $S_1$, rejecting: distinguished.',
              'Test $(S_1, S_2)$ with the suffix 1: from $S_1$, run 1 — ends in $S_0$, accepting; from $S_2$, run 1 — ends in $S_2$ (the 1-loop), rejecting: distinguished.',
              'So no two states are equivalent — every pair has a suffix witness, no merge survives, and 3 states is the census: the machine is minimal.',
              'Now the two-state bound: the three prefixes $\\varepsilon$, $1$, $10$ end in the three pairwise-distinguishable states $S_0$, $S_1$, $S_2$ (the suffix 0 separates $S_0$ from the other two; the suffix 1 separates $S_1$ from $S_2$) — so ANY recognizer of the language needs at least three states, and a two-state machine is impossible.',
            ],
            answer: 'Suffix 0 distinguishes (S0, S1): S0 → S0 accept, S1 → S2 reject; and (S0, S2): S2 → S1 reject. Suffix 1 distinguishes (S1, S2): S1 → S0 accept, S2 → S2 reject. No two equivalent — minimal; and since ε, 1, 10 land in three pairwise-distinguishable states, no two-state machine recognizes the language.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). Use the pumping lemma to prove that the language of strings with an equal number of 0s and 1s is not regular: state the lemma\u2019s working form, choose the witness word, force the split, and derive the contradiction.',
            solution: [
              'State the working form: if $L$ is regular, some pumping length $p$ exists such that every $w \\in L$ with $|w| \\geq p$ splits as $w = xyz$ with $|xy| \\leq p$, $|y| \\geq 1$, and $xy^i z \\in L$ for all $i \\geq 0$.',
              'Choose the witness: $w = 0^p 1^p$ — equal counts, so $w \\in L$, and $|w| = 2p \\geq p$, so the lemma applies to it.',
              'Force the split: $|xy| \\leq p$ keeps $x$ and $y$ inside the first $p$ symbols, which are all 0s; with $|y| \\geq 1$, necessarily $y = 0^k$ for some $1 \\leq k \\leq p$.',
              'Pump at $i = 0$: $xy^0 z = 0^{p-k} 1^p$ carries $p - k$ zeros against $p$ ones — unequal counts, so it is NOT in $L$: the all-$i$ guarantee fails at the very first step.',
              'Hence the language is NOT regular — and note the economy: the argument used only the witness word, never the rest of the language; the exam\u2019s follow-up asks exactly this — which sub-languages the witness needed.',
            ],
            answer: 'Assume regularity with pumping length $p$; take $w = 0^p 1^p \\in L$, $|w| \\geq p$; the split forces $y = 0^k$ ($1 \\leq k \\leq p$); pumping at $i = 0$ gives $0^{p-k} 1^p$ with unequal counts, not in $L$ — contradiction: the equal-count language is not regular.',
          },
          {
            q: 'Exam-style (GATE CS register). Prove that the balanced world of 9.1\u2019s G2 is not regular: exhibit the balanced witness word inside it, force the pumping split, and conclude honestly about the compiler\u2019s parser.',
            solution: [
              'Exhibit the witness: $a^p b^p$ IS balanced — derive it in $G_2$: $S \\Rightarrow aSb$ taken $p$ times, then $S \\to \\varepsilon$, giving all the $a$s, then all the $b$s, in equal counts.',
              'Suppose the balanced world were regular, with pumping length $p$; apply the lemma to $w = a^p b^p \\in L(G_2)$, $|w| = 2p \\geq p$.',
              'Force the split: $|xy| \\leq p$ keeps $y$ inside the $a$-block, and $|y| \\geq 1$ makes $y = a^k$, $1 \\leq k \\leq p$.',
              'Pump at $i = 0$: $a^{p-k} b^p$ has unequal counts, and every balanced string has equal counts — NOT in the language: the contradiction.',
              'Hence the balanced world is NOT regular, and the honest conclusion: the parenthesis matcher — the compiler\u2019s parser core — needs a STACK, the pushdown automaton; a DFA cannot parse parentheses, and Data Structures owns the parser at the door, named forward.',
            ],
            answer: '$a^p b^p$ is balanced ($S \\Rightarrow aSb$ $p$ times, then $S \\to \\varepsilon$); any split with $|xy| \\leq p$ forces $y = a^k$; pumping at $i = 0$ yields $a^{p-k} b^p$ — unequal counts, not balanced — contradiction: the balanced world is not regular, and the parser needs a stack (the pushdown automaton), named forward.',
            figures: [
              {
                caption: 'Solved on the figure: the balanced witness $a^p b^p$ with the pumpable $y = a^k$ highlighted inside the $a$-block, the pumped word $a^{p-k} b^p$ refused for unequal counts, and the honest conclusion — the parenthesis matcher needs a stack.',
                svg: dm903S4(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). Build the product machine recognizing binary strings divisible by 3 AND even — that is, divisible by 6: census its states, name its accepting set, and run the words 110, 1110, 1001 and 10010 through it.',
            solution: [
              'Set up the product: states are the pairs $(S_i, T_j)$ — the mod-3 state and the mod-2 (last-bit) state — moving on each symbol in both components at once: $3 \\times 2 = 6$ states.',
              'Name the accepting set: both components accepting — $(S_0, T_0)$ — the value is $\\equiv 0 \\pmod 3$ AND even, i.e. divisible by 6; regular by the closure census (intersection of regular languages).',
              'Run $110$ (value 6): mod-3 ends $S_0$ ($6 = 2 \\times 3$), mod-2 ends $T_0$ (last bit 0) — the pair $(S_0, T_0)$: ACCEPT ($6 = 6 \\times 1$).',
              'Run $1110$ (14): mod-3 ends $S_2$ — reject, though even; run $1001$ (9): mod-2 ends $T_1$ (last bit 1, odd) — reject, though divisible by 3; run $10010$ (18): mod-3 ends $S_0$, mod-2 ends $T_0$ — ACCEPT ($18 = 6 \\times 3$).',
              'Hence the intersection language is the binary multiples of 6 — a 6-state machine, and one accepting pair: the product census at work, both filters in one run.',
            ],
            answer: 'Six states $(S_i, T_j)$, accepting exactly $(S_0, T_0)$: divisible by 3 and even = divisible by 6. Runs: 110 (6) — accept; 1110 (14, even but $\\equiv 2$) — reject; 1001 (9, divisible by 3 but odd) — reject; 10010 (18) — accept.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research proof. Prove the mod-3 recognizer correct by induction on the input length, with the invariant: after reading any prefix, the machine\u2019s state is the value of that prefix, taken mod 3 — and conclude that the machine accepts exactly the words with int(w, 2) % 3 == 0.',
            solution: [
              'State the invariant $P(k)$: after reading any prefix $u$ with $|u| = k$, the state is $S_{\\text{value}(u) \\bmod 3}$ — the residue state of the prefix\u2019s binary value.',
              'Prove the base $P(0)$: the only prefix of length 0 is $\\varepsilon$; its value is 0 (the empty sum), $0 \\bmod 3 = 0$, and the machine stands in the start state $S_0$ — the residue-0 state: the invariant holds before any bit is read.',
              'Set up the step: assume $P(k)$ for an arbitrary prefix $u$ of length $k$, with value $v$ and residue $r = v \\bmod 3$, so the machine stands in $S_r$; read one more bit $b$.',
              'Apply the arithmetic: the new prefix $ub$ has value $\\text{value}(ub) = 2v + b$ — the doubling rule — so $\\text{value}(ub) \\bmod 3 = (2v + b) \\bmod 3 = (2r + b) \\bmod 3$ by the hypothesis $v \\equiv r$.',
              'Apply the table: from $S_r$ on bit $b$ the transition table lands in $S_{(2r + b) \\bmod 3}$ — verified on all six cells $(r, b)$, $r \\in \\{0, 1, 2\\}$, $b \\in \\{0, 1\\}$ — which is exactly $S_{\\text{value}(ub) \\bmod 3}$: $P(k+1)$ holds, and the induction climbs.',
              'Conclude: after the whole word $w$, the state is $S_{\\text{value}(w) \\bmod 3}$, so the machine accepts exactly when $\\text{value}(w) \\equiv 0 \\pmod 3$ — when $\\text{int}(w, 2) \\,\\%\\, 3 = 0$: the 512-word audit is a theorem, not a sample, and the empty string\u2019s acceptance (value 0) is the base case wearing its verdict.',
            ],
            answer: 'Invariant: after any prefix $u$, state $= S_{\\text{value}(u) \\bmod 3}$. Base: $\\varepsilon$ has value 0 and the machine starts in $S_0$. Step: from $S_r$ on bit $b$ the table lands in $S_{(2r+b) \\bmod 3}$, and $\\text{value}(ub) = 2v + b \\equiv 2r + b \\pmod 3$ — so the invariant climbs every rung. Hence the machine accepts exactly the $w$ with $\\text{int}(w, 2) \\,\\%\\, 3 = 0$.',
            figures: [
              {
                caption: 'Solved on the figure: the induction ladder on 1001 — each prefix with its value, residue and state, from the ε-base to the accepting 9 ≡ 0 rung, with the doubling-rule step stated as the rung-climber.',
                svg: dm903S5(),
              },
            ],
          },
          {
            q: 'Research proof. Prove that $0^n 1^n$ is not regular by the pumping lemma — the full argument: state the lemma, assume regularity, choose the witness, force every split, pump, and draw the contradiction, naming where the language nevertheless lives in the hierarchy.',
            solution: [
              'State the lemma (working form): if $L$ is regular, there is a pumping length $p$ such that every $w \\in L$ with $|w| \\geq p$ splits as $w = xyz$ with $|xy| \\leq p$, $|y| \\geq 1$, and $xy^i z \\in L$ for ALL $i \\geq 0$.',
              'Assume for contradiction that $L = \\{0^n 1^n : n \\geq 1\\}$ is regular, and let $p$ be its pumping length.',
              'Choose the witness: $w = 0^p 1^p$ — in $L$ (equal blocks; $G_1$ derives it: $S \\Rightarrow 0S1$ $p-1$ times, then $S \\to 01$), and $|w| = 2p \\geq p$, so the lemma applies to it.',
              'Force every split: $|xy| \\leq p$ confines $x$ and $y$ to the first $p$ symbols, which are all 0s — so whatever the split, $y = 0^k$ for some $1 \\leq k \\leq p$; there is no other shape a valid split can take.',
              'Pump at $i = 0$: $xy^0 z = 0^{p-k} 1^p$ carries $p - k$ zeros against $p$ ones — unequal counts, and every word of $L$ has equal counts — so $xy^0 z \\notin L$: the all-$i$ guarantee fails at its first test.',
              'Conclude the contradiction: the assumed regularity is impossible — $0^n 1^n$ is NOT regular — and the honest placement stands: $G_1$ derives it, so it IS context-free, the first strict edge of 9.1\u2019s hierarchy, engine-pinned and now proved in full: the finite machine cannot track the unbounded count, the stack can, and the closed chain of 0-reading states was never there to close.',
            ],
            answer: 'If $0^n 1^n$ were regular with pumping length $p$, then $w = 0^p 1^p \\in L$ with $|w| \\geq p$ would split with $y = 0^k$ ($1 \\leq k \\leq p$) forced by $|xy| \\leq p$; pumping at $i = 0$ gives $0^{p-k} 1^p$ with unequal counts, not in $L$ — contradiction. So $0^n 1^n$ is not regular; it is context-free ($G_1$), the hierarchy\u2019s first strict edge.',
            figures: [
              {
                caption: 'Solved on the figure: the pumping application walked — $y$ forced into the 0-block by the $|xy| \\leq p$ window, the pumped word $0^{p-k} 1^p$ refused for unequal counts, and the contradiction that leaves no machine standing.',
                svg: dm903S3(),
              },
            ],
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The deterministic finite automaton',
      latex: 'M = (S, I, f, s_0, A), \\qquad f : S \\times I \\to S \\text{ total}, \\qquad A \\subseteq S',
      note: 'Five parts: states, input alphabet, total transition function, start state, accepting set. The pinned register: $S = \\{S_0, S_1, S_2\\}$, $I = \\{0, 1\\}$, $s_0 = S_0$, $A = \\{S_0\\}$ — the machine for binary strings divisible by 3. Word-register: a finite map, read left to right, one move per symbol, never a choice.',
    },
    {
      kind: 'formula',
      name: 'The acceptance rule — the verdict census',
      latex: 'M \\text{ accepts } w \\iff \\hat{f}(s_0, w) \\in A; \\qquad L(M) = \\{w : \\hat{f}(s_0, w) \\in A\\}',
      note: 'The extended transition $\\hat{f}$ runs the word to its unique final state; the verdict is membership in $A$ — accept or reject, no third answer, every word judged. The empty string is judged by the start state: ε is accepted exactly when $s_0 \\in A$ (the pinned machine: yes — value 0, and 0 IS divisible by 3).',
    },
    {
      kind: 'formula',
      name: 'The doubling rule (the mod-3 update)',
      latex: '\\text{value}(wb) = 2\\,\\text{value}(w) + b \\quad\\Longrightarrow\\quad r \\mapsto (2r + b) \\bmod 3',
      note: 'Appending a bit doubles the value and adds the bit (101 = 5; append 1: 1011 = 11 = 2 × 5 + 1); reduced mod 3, the whole update needs only the current residue — six cells of arithmetic ARE the six arrows: $f(S_r, b) = S_{(2r+b) \\bmod 3}$. Mod 2 the same rule decouples: $2r \\equiv 0$, so the state is the last bit.',
    },
    {
      kind: 'formula',
      name: 'Kleene\u2019s theorem',
      latex: 'L \\text{ is regular} \\iff \\text{some finite automaton recognizes } L',
      note: 'Both directions: the type-3 grammars of 9.1 generate exactly what the finite automata recognize — generation and recognition agree at the bottom storey of the hierarchy. Named for Stephen Cole Kleene (1956), proved in the regular-expression costume; the GATE CS register prices the iff — a distractor that drops a direction dies on $0^n 1^n$ (context-free, not regular).',
    },
    {
      kind: 'formula',
      name: 'The closure census',
      latex: 'L_1, L_2 \\text{ regular} \\;\\Longrightarrow\\; L_1 \\cup L_2,\\; \\overline{L_1},\\; L_1 \\cap L_2 \\text{ regular}',
      note: 'One-line constructions: union — the product machine on pairs, either-accepts; complement — the SAME machine with $A$ swapped for $S \\setminus A$; intersection — the product with both, or De Morgan. Finite × finite is finite, so the constructions close. The regular languages form a Boolean algebra — and non-regularity is closed under complement too.',
    },
    {
      kind: 'formula',
      name: 'The pumping lemma (regular languages)',
      latex: 'L \\text{ regular} \\Rightarrow \\exists p: \\; w = xyz,\\; |xy| \\leq p,\\; |y| \\geq 1,\\; xy^i z \\in L \\;\\forall i \\geq 0',
      note: 'The pigeonhole price of finiteness: p states, an accepted word of length at least p, a repeated state — the loop between the two visits pumps. ONE direction only: the lemma proves NON-regularity (contrapositive), never regularity. The classic witness: $w = 0^p 1^p$ forces $y = 0^k$, and $i = 0$ breaks the equal counts — no split survives, no machine exists.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'deterministic finite automaton (DFA)', def: 'The finite-state machine with no output: a five-part object $M = (S, I, f, s_0, A)$ — a finite set of states, an input alphabet, a TOTAL transition function $f : S \\times I \\to S$ (every state\u2013symbol pair has exactly one image, so the machine never stalls), a start state, and an accepting set. On each word the machine makes exactly one run — no choices, no backtracking — ending in one final state whose membership in $A$ is the verdict. The pinned register: the mod-3 machine with states $S_0, S_1, S_2$, start $S_0$, accepting $\\{S_0\\}$, recognizing the binary strings divisible by 3.' },
        { term: 'accepting state (final state)', def: 'A member of the accepting set $A \\subseteq S$, drawn as a DOUBLE circle in the state diagram. The verdict is one fact: the run\u2019s final state is or is not accepting. The mod-3 machine\u2019s single accepting state is $S_0$ — the residue-0 state — and its double circle is earned by arithmetic: the empty string, value 0, is accepted because 0 IS divisible by 3. A DFA\u2019s diagram census counts them: the pinned machine has 3 circles, 6 arrows, 1 accepting state.' },
        { term: 'acceptance and rejection — the verdict census', def: 'The two-answer census that replaces the output tape: every word over the input alphabet receives exactly one verdict — ACCEPT when the run ends in $A$, REJECT when it does not — with no third answer. Totality gives every word a run; determinism gives it exactly one; the final state is unique; membership in $A$ is a yes-or-no fact. The language recognized is the set of accepted words, $L(M) = \\{w : \\hat{f}(s_0, w) \\in A\\}$.' },
        { term: 'the recognized language', def: 'The set $L(M)$ of exactly those words whose runs end in accepting states — a language in 9.1\u2019s exact sense, decided word by word by a finite machine. The mod-3 machine recognizes the binary multiples of 3 ($\\varepsilon$ included); its flipped twin (accepting set $\\{S_1, S_2\\}$) recognizes the complement. Recognition is the mirror of generation: grammars make strings, machines test them; Kleene\u2019s theorem says the two jobs meet exactly at the regular storey.' },
        { term: 'regular language', def: 'A language recognized by some finite automaton — equivalently (Kleene\u2019s theorem) generated by some type-3, right-linear grammar. The regular languages are the bottom storey of the Chomsky hierarchy and the exact reach of finite memory: $0^*1^*$, even length, contains-11, the mod-3 register; NOT $0^n 1^n$, NOT the balanced world. Closed under union, complement and intersection — a Boolean algebra of languages, each closure a one-line construction.' },
        { term: 'Kleene\u2019s theorem', def: 'A language is regular EXACTLY when some finite automaton recognizes it — the grammar/automaton bridge completed: type-3 grammars and finite machines carve the same class from both sides, generation meeting recognition at the hierarchy\u2019s bottom storey. Stephen Cole Kleene, 1956, Representation of Events in Nerve Nets and Finite Automata — the regular-expression costume (union, concatenation, the Kleene star) proved equivalent to the machines. The exam prices the iff: both directions, never one.' },
        { term: 'the doubling rule', def: 'Reading a bit b onto a binary numeral of value v gives the new value 2v + b — the old bits shift left (doubling) and the new bit rides in at the units place. Reduced mod 3 the update is r → (2r + b) mod 3, six cells of arithmetic that ARE the mod-3 machine\u2019s six arrows — nothing memorized. Mod 2 the same rule decouples (2r ≡ 0): the state is the last bit, the mod-2 machine\u2019s whole secret.' },
        { term: 'nondeterministic finite automaton (NFA)', def: 'The DFA\u2019s relaxed cousin: a state\u2013symbol pair may carry SEVERAL moves, or none; on each symbol every branch runs; the word is ACCEPTED IF SOME PATH ACCEPTS — one accepting branch suffices. The canonical small register: strings ending in 01 — three states, guess-and-check. Easier to design, no stronger: the subset construction converts any NFA to a DFA over sets of NFA states, so the two models recognize exactly the same languages. The deeper ground is the CS shelf\u2019s.' },
        { term: 'the subset construction', def: 'The conversion that pays for nondeterminism: given an NFA, build the DFA whose states are SETS of NFA states — on symbol a, the set moves to the union of the members\u2019 moves — with a set accepting when it contains an accepting NFA state. At most 2 to the n states, only the reachable ones built; on the ending-in-01 register, three reachable subsets give a three-state DFA. The census: same languages, finite cost, deterministic output — the theory\u2019s standard move.' },
        { term: 'equivalent states and the minimal machine', def: 'Two DFA states are EQUIVALENT when no suffix leads one to accept and the other to reject — mergeable without changing the language; DISTINGUISHABLE when some suffix separates them. The mod-3 machine\u2019s census: no two equivalent — the suffix 0 separates $S_0$ from $S_1$ and from $S_2$, the suffix 1 separates $S_1$ from $S_2$ — so 3 states is the floor: the machine is MINIMAL. Minimization (distinguish, merge, keep) is the CS shelf\u2019s method, Myhill–Nerode its theorem.' },
        { term: 'the dead state (trap state)', def: 'The non-accepting state whose every transition returns to itself: once a run enters it, the run can never leave and never accept — the honest completion that makes a partial design total, the diagram\u2019s way of saying the attempt is over. The deeper wall it names: a machine forced to track UNBOUNDED STRUCTURE cannot close its chain of states at all — every closure is a loop, and loops pump; the $0^n 1^n$ machine was never there to build.' },
        { term: 'the pumping lemma', def: 'The pigeonhole price of finiteness, stated for regular languages: if L is regular there is a pumping length p such that every word $w \\in L$ with $|w| \\geq p$ splits as w = xyz with $|xy| \\leq p$, $|y| \\geq 1$, and $xy^i z \\in L$ for all $i \\geq 0$ — the segment between a repeated state pumps up or cuts out without the machine noticing. ONE direction only: regular implies pumpable. The working form is the contrapositive — no valid split, no regularity — and the classic witness is $0^n 1^n$: G1 derives it, no automaton recognizes it.' },
        { term: 'pushdown automaton (PDA)', def: 'A finite automaton plus one unbounded STACK: the pushdown store that recognizes exactly the CONTEXT-FREE languages (9.1\u2019s type-2 storey) — the machine the parenthesis matcher needs, since matching counts is tracking unbounded structure. The strict chain\u2019s middle term: stronger than any DFA (it recognizes $0^n 1^n$), weaker than a Turing machine ($a^n b^n c^n$ is over its wall). The parser that implements it is Data Structures\u2019 ground, named forward.' },
        { term: 'Turing machine', def: 'A finite control plus an UNBOUNDED TAPE of cells with a read/write head: each step reads the scanned symbol, writes a symbol, moves one cell left or right, and changes state. The tape removes the finite wall — the machine can count, tally and remember without limit — and what it recognizes is pinned exactly: the RECURSIVELY ENUMERABLE languages, 9.1\u2019s type-0 storey. Named forward: the theory, decidability and the halting problem belong to Theory of Computation and Mathematical Logic\u2019s computability chapter — this book stops at the doorstep.' },
        { term: 'recursively enumerable language', def: 'A language recognized by some Turing machine — a word is in the language exactly when some run of the machine accepts it (a non-member may be rejected or may run forever: recognition, not always decision). The top storey of the Chomsky hierarchy (type 0) and of the machine hierarchy: regular ⊂ context-free ⊂ recursively enumerable, each inclusion strict and witnessed. Beyond it, honestly: there are languages no Turing machine recognizes — the counting argument — and that ground is the CS shelf\u2019s.' },
        { term: 'Church\u2013Turing thesis', def: 'The claim that every effectively computable function — every computation carryable out by mechanical rule — is computable by a Turing machine. A THESIS, not a theorem: it pins a definition of computable rather than proving one, proposed as Church\u2019s lambda calculus and Turing\u2019s machine were proving equivalent in 1936. The exam register prices the distinction — named, not proved — and the deeper computability ground belongs to Mathematical Logic\u2019s computability chapter, named forward.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one dropped the output tape: the DFA defined as five parts, the verdict census — accept or reject, no third answer — and 9.2\u2019s machine recalled with the acceptance question replacing the output. Section two built the pinned recognizer: binary strings divisible by 3, three states for three residues, the doubling rule deriving all six arrows, the census walked ($0$, $11$, $110$, $1001$ accept; $1$, $10$, $111$ reject), the empty string accepted for its value is 0, and the engine\u2019s audit — all 512 words up to length 9 agreeing with int(w, 2) % 3 == 0. Section three crossed Kleene\u2019s bridge: regular defined, the theorem named — a language is regular exactly when some finite automaton recognizes it — the closure census with its one-line constructions, the NFA with some-path acceptance and the subset construction, and the minimal-machine census — three states, no two equivalent, each pair distinguished by a suffix. Section four proved the wall: the pumping lemma as the pigeonhole price of finiteness, the classic witness $0^n 1^n$ — G1 derives it, no automaton recognizes it — the dead state named, the balanced world fallen with it, and the honest door to the pushdown automaton and the Turing machine. Section five stood on the Turing doorstep: the unbounded tape and the read/write head, the Church\u2013Turing thesis named, and the strict chain DFA ⊂ PDA ⊂ TM, each class witnessed. Section six priced the GATE CS register and named the book\u2019s closing arc. The recognizer is built, audited and proved; the wall is proved real; the doorstep is named. Lesson 9.3 was the last technical door of the chapter — chapter 10, The Synthesis and the Doorstep, closes the book, and the machines you built here are the ones it will census.',
    },
  ],
}
