import type { Chapter, Lesson } from '../../../types'

/**
 * Discrete Mathematics — chapter 2 "Algorithms and Their Growth" (CLOSED
 * COMPLETE by the MATHS LANE DM RUN 2, 2026-12-14 — the owner's whole-book
 * directive; the three-seat swarm: two launched, then one, the dm203 seat
 * completing the pre-recycle partial).
 *
 * The three seats: 2.1 'Algorithms as Objects' (dm201 — 15,481 words, the
 * formal definition with the five-property census, the search register
 * [17, 23, 8, 41, 15, 29] traced by hand, the maximum register's story
 * 7 → 12 → 12 → 19 → 19, the Gauss pairing 50 × 101 = 5050, the halving
 * chain and the Collatz path of 6, the halting question named to
 * Mathematical Logic, key 01412); 2.2 'The Growth of Functions: Big-O and
 * Its Kin' (dm202 — 14,306 words, the spine certificate 3x² + 7x + 2 ≤
 * 12x² with C = 12, k = 1 worked in full, the Ω and Θ kin with the
 * sandwich, the census stations n = 10 and n = 20 with the factorial wall
 * 20!/2²⁰ = 2,320,196,159,531, the sum/product/leading-term laws, key
 * 30242, completed by the orchestrator after the seat died mid-file);
 * 2.3 'The Complexity Census' (dm203 — 15,329 words, the eight classes on
 * one wall, binary search's probe census ⌊log₂ n⌋ + 1 with the four
 * witnesses 16 → 5, 100 → 7, 1000 → 10, 10⁶ → 20, bubble sort's
 * comparison census 10/45/4,950, the doubling-law quartet, the
 * tractability wall 2⁵⁰ ≈ 13.0 days and 2⁶⁰ ≈ 36.53 years, the
 * chapter-synthesis close, key 31242).
 *
 * Chapter total 45,116 words; 33 code-computed SVGs XML-audited clean;
 * 45 exercises in the pinned ladder; pins engine scripts/pins_dm2.py
 * 52/52 ALL GREEN (the verify-first law); the chapter harness v-dm201.ts
 * 94/94 ALL GREEN; the eaten-latex audit swept (zero single-backslash
 * LaTeX commands). Lesson ids verified unused. Chapter 3 'Recursion and
 * Induction at Work' planned next per the cadence.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm201 seat:     */
/* green-ink / teal / amber family, the algorithm-ground hues; every   */
/* hex pinned by the spec, the cross-seat collision law honored —      */
/* dm201c, never a bare dm)                                            */
/* ------------------------------------------------------------------ */
const dm201c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the rails
  teal: '#0d9488', // vivid teal — registers, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, probes, moving points
  red: '#dc2626', // vivid red — warnings, verdicts, traps
  panel: '#fef3c7', // amber tinted panel
  panel2: '#ffedd5', // orange tinted panel
  sep: '#fcd34d', // amber-300 separators, band fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f201 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm201 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; the halo variant strokes white BEHIND the glyph via         */
/* paint-order, never white fill + white stroke on the same text)      */
/* ------------------------------------------------------------------ */
const dm201Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm201c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f201}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm201Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm201c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f201}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm201c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm201Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm201c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm201Dot = (x: number, y: number, color = dm201c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm201Circ = (cx: number, cy: number, r: number, color = dm201c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm201Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm201Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm201Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm201c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm201Line(sx, sy, ex, ey, color, w, dash) + dm201Head(x2, y2, ux, uy, color) +
    (both ? dm201Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const dm201Badge = (x: number, y: number, s: string, ring = dm201c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm201c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f201}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm201Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the algorithm gate: an input panel, the            */
/* five-property machine (five badge rows), an output panel — the      */
/* statute drawn as a gate every instruction list must pass           */
/* ------------------------------------------------------------------ */
const dm201F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm201Txt(380, 18, 'THE ALGORITHM GATE — INPUT, THE FIVE-PROPERTY MACHINE, OUTPUT', 13, dm201c.ink, 'middle', '700'))
  // input panel
  parts.push(dm201Rect(36, 64, 148, 152, dm201c.panel, 0.55, dm201c.sep, 1.4))
  parts.push(dm201Txt(110, 88, 'INPUT', 12, dm201c.tealInk, 'middle', '700'))
  parts.push(dm201Txt(110, 112, 'the register', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(110, 128, '[17, 23, 8,', 9.5, dm201c.mid, 'middle', '700'))
  parts.push(dm201Txt(110, 142, '41, 15, 29]', 9.5, dm201c.mid, 'middle', '700'))
  parts.push(dm201Txt(110, 166, 'the target 41 —', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(110, 182, 'the quantities given', 9.5, dm201c.tealInk, 'middle'))
  parts.push(dm201Txt(110, 196, 'before the run starts', 9.5, dm201c.tealInk, 'middle'))
  // the five-property machine
  parts.push(dm201Rect(214, 56, 332, 300, dm201c.white, 1, dm201c.green, 2.4))
  parts.push(dm201Txt(380, 78, 'THE FIVE-PROPERTY MACHINE', 12, dm201c.ink, 'middle', '700'))
  parts.push(dm201Txt(380, 94, 'every instruction list must pass all five', 10, dm201c.mid, 'middle', '600'))
  const rows: Array<{ y: number; n: string; ring: string; l1: string; l2: string }> = [
    { y: 126, n: '1', ring: dm201c.amber, l1: 'INPUT', l2: 'zero or more quantities are given up front' },
    { y: 174, n: '2', ring: dm201c.teal, l1: 'OUTPUT', l2: 'at least one quantity is returned — the answer' },
    { y: 222, n: '3', ring: dm201c.green, l1: 'DEFINITENESS', l2: 'every step precise — no judgement anywhere' },
    { y: 270, n: '4', ring: dm201c.red, l1: 'FINITENESS', l2: 'the run ends after finitely many steps, always' },
    { y: 318, n: '5', ring: dm201c.tealInk, l1: 'EFFECTIVENESS', l2: 'each step basic enough to be done exactly' },
  ]
  for (const r of rows) {
    parts.push(dm201Badge(248, r.y + 6, r.n, r.ring))
    parts.push(dm201Txt(280, r.y, r.l1, 11.5, dm201c.ink, 'start', '700'))
    parts.push(dm201Txt(280, r.y + 17, r.l2, 9.5, dm201c.tealInk, 'start', '600'))
  }
  // output panel
  parts.push(dm201Rect(576, 64, 148, 152, dm201c.panel2, 0.55, dm201c.sep, 1.4))
  parts.push(dm201Txt(650, 88, 'OUTPUT', 12, dm201c.tealInk, 'middle', '700'))
  parts.push(dm201Txt(650, 112, 'the answer returned', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(650, 134, 'position 4', 11.5, dm201c.amber, 'middle', '700'))
  parts.push(dm201Txt(650, 156, '— or the verdict', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(650, 172, 'not-found', 10.5, dm201c.red, 'middle', '700'))
  // the flow arrows
  parts.push(dm201Arrow(184, 140, 214, 140, dm201c.orange, 2.6))
  parts.push(dm201Arrow(546, 140, 576, 140, dm201c.orange, 2.6))
  // the gate law
  parts.push(dm201Halo(380, 348, 'PASS ALL FIVE OR YOU ARE NOT AN ALGORITHM — THE GATE', 10.53, dm201c.red, 'middle', '700'))
  // footnotes
  parts.push(dm201Txt(380, 372, 'input and output are the contract’s two ends; definiteness, finiteness and effectiveness are the three demands on every instruction between them', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 388, 'the recipe fails definiteness — "a pinch" and "until done" are judgements, not instructions; the endless loop fails finiteness — it never returns at all', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 404, 'an algorithm is a DISCRETE object: a finite list of instructions you can count line by line — the census habit this whole chapter runs', 10.5, dm201c.tealInk, 'middle'))
  return dm201Svg(760, 412, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the linear-search trace: the pinned register       */
/* [17, 23, 8, 41, 15, 29] drawn three times — the 41 hunt (4         */
/* comparisons, hit at position 4), the 29 hunt (6 = n, the worst     */
/* present case), the absent 99 (all six, not-found certified)        */
/* ------------------------------------------------------------------ */
const dm201F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm201Txt(380, 18, 'THE LINEAR-SEARCH TRACE — THREE HUNTS ON THE PINNED REGISTER', 13, dm201c.ink, 'middle', '700'))
  const A = [17, 23, 8, 41, 15, 29]
  const bx = (i: number): number => 76 + i * 103 // box left, boxes 94 wide, gaps 9
  const cx = (i: number): number => bx(i) + 47
  const hunt = (
    top: number, label: string, verdict: string, vColor: string,
    probes: Array<'miss' | 'hit'>, hitAt: number,
  ): void => {
    parts.push(dm201Txt(76, top, label, 11, dm201c.tealInk, 'start', '700'))
    parts.push(dm201Txt(724, top, verdict, 11, vColor, 'end', '700'))
    for (let k = 0; k < probes.length; k++) {
      const hit = probes[k] === 'hit'
      parts.push(dm201Rect(cx(k) - 17, top + 14, 34, 15, hit ? dm201c.green : dm201c.red, 0.14, hit ? dm201c.green : dm201c.red, 1.1))
      parts.push(dm201Txt(cx(k), top + 25.5, `${k + 1} ${hit ? '✓' : '✗'}`, 9, hit ? dm201c.green : dm201c.red, 'middle', '700'))
      parts.push(dm201Line(cx(k), top + 29, cx(k), top + 38, hit ? dm201c.green : dm201c.red, 1.4))
    }
    for (let i = 0; i < 6; i++) {
      const hit = i === hitAt
      parts.push(dm201Rect(bx(i), top + 40, 94, 38, hit ? dm201c.amber : dm201c.white, hit ? 0.28 : 1, hit ? dm201c.amber : dm201c.tealInk, hit ? 2.6 : 1.8))
      parts.push(dm201Txt(cx(i), top + 64, `${A[i]}`, 13, dm201c.ink, 'middle', '700'))
      if (hit) parts.push(dm201Circ(cx(i), top + 59, 26, dm201c.orange, 2))
      parts.push(dm201Txt(cx(i), top + 96, `${i + 1}`, 10, dm201c.mid, 'middle'))
    }
    parts.push(dm201Txt(66, top + 96, 'position', 9.5, dm201c.mid, 'end'))
  }
  hunt(44, 'HUNT 1 — the target 41 (present, position 4)', '4 comparisons', dm201c.amber,
    ['miss', 'miss', 'miss', 'hit'], 3)
  hunt(168, 'HUNT 2 — the target 29 (present, LAST — the worst present case)', '6 = n comparisons', dm201c.orange,
    ['miss', 'miss', 'miss', 'miss', 'miss', 'hit'], 5)
  hunt(292, 'HUNT 3 — the target 99 (ABSENT)', '6 = n, then NOT FOUND', dm201c.red,
    ['miss', 'miss', 'miss', 'miss', 'miss', 'miss'], -1)
  parts.push(dm201Txt(380, 404, 'after all six comparisons the register is exhausted — absence is CERTIFIED, not-found returned', 10.5, dm201c.red, 'middle', '700'))
  // footnotes
  parts.push(dm201Txt(380, 428, 'the census of the hunt: a hit at position p costs p comparisons — the 41 at position 4 costs 4; the last-placed 29 costs 6 = n; the absent 99 costs all six', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 444, 'the probe advances one box per comparison and exits the moment it hits — but no early exit exists for absence: only the exhausted register certifies a miss', 10.05, dm201c.tealInk, 'middle'))
  return dm201Svg(760, 456, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the maximum register's story: the register        */
/* [7, 12, 3, 19, 8] read by read, the champion cells running         */
/* 7 → 12 → 12 → 19 → 19 below, four comparisons, final maximum 19    */
/* ------------------------------------------------------------------ */
const dm201F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm201Txt(380, 18, 'THE MAXIMUM REGISTER — THE CHAMPION’S STORY, READ BY READ', 13, dm201c.ink, 'middle', '700'))
  const M = [7, 12, 3, 19, 8]
  const story = [7, 12, 12, 19, 19]
  const bx = (i: number): number => 76 + i * 124 // boxes 112 wide, gaps 12
  const cx = (i: number): number => bx(i) + 56
  // the register row
  for (let i = 0; i < 5; i++) {
    parts.push(dm201Rect(bx(i), 54, 112, 36, dm201c.white, 1, dm201c.tealInk, 1.8))
    parts.push(dm201Txt(cx(i), 77, `${M[i]}`, 13, dm201c.ink, 'middle', '700'))
    parts.push(dm201Txt(cx(i), 106, `${i + 1}`, 10, dm201c.mid, 'middle'))
  }
  parts.push(dm201Txt(64, 77, 'register', 9.5, dm201c.tealInk, 'end', '700'))
  parts.push(dm201Txt(64, 106, 'position', 9.5, dm201c.mid, 'end'))
  // arrows down to the champion cells
  for (let i = 0; i < 5; i++) parts.push(dm201Arrow(cx(i), 96, cx(i), 144, dm201c.orange, 1.8))
  // the champion cells
  for (let i = 0; i < 5; i++) {
    const crowned = i === 1 || i === 3
    parts.push(dm201Rect(bx(i), 148, 112, 34, crowned ? dm201c.amber : dm201c.teal, crowned ? 0.22 : 0.12, crowned ? dm201c.amber : dm201c.teal, crowned ? 2.4 : 1.8))
    parts.push(dm201Txt(cx(i), 170, `${story[i]}`, 13, dm201c.ink, 'middle', '700'))
  }
  parts.push(dm201Txt(64, 170, 'champion', 9.5, dm201c.tealInk, 'end', '700'))
  // the per-column step notes
  const notes: Array<[string, string]> = [
    ['read 1: champion ← 7', 'no comparison — free'],
    ['compare 1: 12 &gt; 7', 'champion ← 12'],
    ['compare 2: 3 &lt; 12', 'champion stays 12'],
    ['compare 3: 19 &gt; 12', 'champion ← 19'],
    ['compare 4: 8 &lt; 19', 'champion stays 19'],
  ]
  for (let i = 0; i < 5; i++) {
    parts.push(dm201Txt(cx(i), 202, notes[i][0], 9, dm201c.ink, 'middle', '700'))
    parts.push(dm201Txt(cx(i), 215, notes[i][1], 9, dm201c.tealInk, 'middle'))
  }
  // the verdict panel
  parts.push(dm201Rect(210, 234, 340, 44, dm201c.panel, 0.8, dm201c.amber, 2))
  parts.push(dm201Txt(380, 252, 'FINAL MAXIMUM: 19', 13, dm201c.ink, 'middle', '700'))
  parts.push(dm201Txt(380, 270, 'in 4 = n − 1 comparisons', 11, dm201c.tealInk, 'middle', '700'))
  parts.push(dm201Halo(380, 304, 'the champion’s story: 7 → 12 → 12 → 19 → 19', 11.5, dm201c.amber, 'middle', '700'))
  // footnotes
  parts.push(dm201Txt(380, 334, 'the first read is free: the champion begins as element 1, and every later element fights exactly once — 5 elements, 4 = n − 1 comparisons', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 350, 'the champion updates only on victory: 3 never beats 12 and 8 never beats 19 — the story records the fights, not the reads', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 366, 'every comparison produces exactly one loser, and every non-champion must lose once — the scan attains the minimum, an exercise proves it', 10.5, dm201c.tealInk, 'middle'))
  return dm201Svg(760, 384, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the accumulator rail: the AP 3, 7, 11, …, 39 on   */
/* a rail, the pairing brackets folding it beneath, and the running   */
/* sums as a bar chart scaled true to the terminal 210                */
/* ------------------------------------------------------------------ */
const dm201F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm201Txt(380, 18, 'THE ACCUMULATOR RAIL — 3 + 7 + 11 + ⋯ + 39 BUILDING TO 210', 13, dm201c.ink, 'middle', '700'))
  const T = [3, 7, 11, 15, 19, 23, 27, 31, 35, 39]
  const S = [3, 10, 21, 36, 55, 78, 105, 136, 171, 210]
  const xc = (i: number): number => 92 + i * 62.4
  // the rail of terms
  parts.push(dm201Txt(380, 44, 'the arithmetic progression — ten terms, first 3, common difference 4, last 39', 10.5, dm201c.tealInk, 'middle', '700'))
  parts.push(dm201Line(70, 78, 694, 78, dm201c.green, 2.4))
  parts.push(dm201Head(698, 78, 1, 0, dm201c.green))
  for (let i = 0; i < 10; i++) {
    parts.push(dm201Dot(xc(i), 78, dm201c.teal, 5))
    parts.push(dm201Txt(xc(i), 64, `${T[i]}`, 10.5, dm201c.ink, 'middle', '700'))
  }
  // the pairing brackets: fold the rail, 3 with 39, 7 with 35, …
  for (let i = 0; i < 5; i++) {
    const yb = 96 + i * 9
    parts.push(dm201Line(xc(i), yb, xc(9 - i), yb, dm201c.amber, 1.4))
    parts.push(dm201Line(xc(i), 84, xc(i), yb, dm201c.amber, 1.4))
    parts.push(dm201Line(xc(9 - i), 84, xc(9 - i), yb, dm201c.amber, 1.4))
    parts.push(dm201Txt(xc(9 - i) + 12, yb + 3.5, '42', 9, dm201c.amber, 'start', '700'))
  }
  // the running sums as bars, scaled true to 210
  const base = 420
  for (let i = 0; i < 10; i++) {
    const h = (S[i] / 210) * 240
    parts.push(dm201Rect(xc(i) - 17, base - h, 34, h, i === 9 ? dm201c.orange : dm201c.teal, 0.8, dm201c.tealInk, 1))
    parts.push(dm201Txt(xc(i), base - h - 6, `${S[i]}`, 9.5, i === 9 ? dm201c.orange : dm201c.ink, 'middle', '700'))
    parts.push(dm201Txt(xc(i), base + 18, `${i + 1}`, 10, dm201c.mid, 'middle'))
  }
  parts.push(dm201Txt(380, base + 36, 'term index — the running sum after each addition', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Halo(xc(9) - 10, 156, 'the terminal sum: 210', 11, dm201c.orange, 'end', '700'))
  // footnotes
  parts.push(dm201Txt(380, 472, 'the accumulator builds the running sum one term at a time: 3, 10, 21, 36, 55, 78, 105, 136, 171, 210 — nine = n − 1 additions for ten terms, the first term entering free', 9.61, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 488, 'the amber brackets are the fold: 3 + 39 = 42, 7 + 35 = 42, 11 + 31 = 42, 15 + 27 = 42, 19 + 23 = 42 — five pair-sums of 42, so 5 × 42 = 210 (the derivation below)', 10.09, dm201c.tealInk, 'middle'))
  return dm201Svg(760, 502, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the Gauss pairing: the forward column 1..50, the   */
/* reverse column 100..51, fifty amber connectors, three 101 badges,  */
/* and the verdict 50 × 101 = 5050                                    */
/* ------------------------------------------------------------------ */
const dm201F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm201Txt(380, 18, 'THE GAUSS PAIRING — 50 COLUMNS, EACH SUMMING TO 101', 13, dm201c.ink, 'middle', '700'))
  parts.push(dm201Txt(170, 48, 'the forward column', 10.5, dm201c.tealInk, 'end', '700'))
  parts.push(dm201Txt(590, 48, 'the reverse column', 10.5, dm201c.tealInk, 'start', '700'))
  parts.push(dm201Txt(380, 48, 'every pair sums to 101', 10.5, dm201c.amber, 'middle', '700'))
  const ry = (i: number): number => 78 + i * 6.6
  const labelled = [0, 2, 4, 45, 47, 49]
  for (let i = 0; i < 50; i++) {
    const hot = labelled.includes(i)
    parts.push(dm201Line(200, ry(i), 560, ry(i), dm201c.amber, hot ? 1.7 : 0.9))
    if (hot) {
      parts.push(dm201Txt(192, ry(i) + 3, `${i + 1}`, 9, dm201c.ink, 'end', '700'))
      parts.push(dm201Txt(568, ry(i) + 3, `${100 - i}`, 9, dm201c.ink, 'start', '700'))
    }
    if (i === 0 || i === 24 || i === 49) {
      parts.push(dm201Halo(380, ry(i) + 3, '101', 10, dm201c.amber, 'middle', '700'))
    }
  }
  parts.push(dm201Halo(380, 250, '⋮ the forty middle pairings, every one 101 ⋮', 10.5, dm201c.tealInk, 'middle', '700'))
  // the verdict panel
  parts.push(dm201Rect(140, 424, 480, 46, dm201c.panel, 0.8, dm201c.amber, 2))
  parts.push(dm201Txt(380, 443, '50 pair-sums × 101 = 5050', 13, dm201c.ink, 'middle', '700'))
  parts.push(dm201Txt(380, 461, 'the same total the accumulator would take 99 additions to build', 10.5, dm201c.tealInk, 'middle'))
  // footnote
  parts.push(dm201Txt(380, 490, 'the fold: write 1 + 2 + ⋯ + 100 forwards, write it again reversed underneath, and read the columns — fifty columns, each 101, so the pairing census is 50 × 101 = 5050', 9.51, dm201c.ink, 'middle'))
  return dm201Svg(760, 502, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the step-census table-figure: search (6 dots),     */
/* maximum (4 dots), pairing (a 50-dot grid) side by side, each with   */
/* its count badge and its census as a function of n                  */
/* ------------------------------------------------------------------ */
const dm201F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm201Txt(380, 18, 'THE STEP CENSUS — SEARCH, MAXIMUM, PAIRING, SIDE BY SIDE', 13, dm201c.ink, 'middle', '700'))
  // panel A — linear search
  parts.push(dm201Rect(36, 44, 216, 260, dm201c.panel, 0.4, dm201c.sep, 1.4))
  parts.push(dm201Txt(144, 64, 'LINEAR SEARCH', 11.5, dm201c.tealInk, 'middle', '700'))
  parts.push(dm201Txt(144, 80, 'worst present: the last-placed 29', 9.5, dm201c.mid, 'middle'))
  for (let k = 0; k < 6; k++) parts.push(dm201Dot(144, 106 + k * 26, dm201c.orange, 5))
  parts.push(dm201Badge(144, 256, '6', dm201c.amber))
  parts.push(dm201Txt(144, 284, '6 = n comparisons', 10.5, dm201c.ink, 'middle', '700'))
  parts.push(dm201Txt(144, 298, 'the absent 99 costs 6 too', 9.5, dm201c.red, 'middle'))
  // panel B — the maximum
  parts.push(dm201Rect(280, 44, 216, 260, dm201c.panel, 0.4, dm201c.sep, 1.4))
  parts.push(dm201Txt(388, 64, 'MAXIMUM', 11.5, dm201c.tealInk, 'middle', '700'))
  parts.push(dm201Txt(388, 80, 'the tournament on [7, 12, 3, 19, 8]', 9.5, dm201c.mid, 'middle'))
  for (let k = 0; k < 4; k++) parts.push(dm201Dot(388, 106 + k * 26, dm201c.teal, 5))
  parts.push(dm201Badge(388, 256, '4', dm201c.teal))
  parts.push(dm201Txt(388, 284, '4 = n − 1 comparisons', 10.5, dm201c.ink, 'middle', '700'))
  parts.push(dm201Txt(388, 298, 'final maximum 19', 9.5, dm201c.amber, 'middle'))
  // panel C — the Gauss pairing
  parts.push(dm201Rect(524, 44, 200, 260, dm201c.panel, 0.4, dm201c.sep, 1.4))
  parts.push(dm201Txt(624, 64, 'GAUSS PAIRING', 11.5, dm201c.tealInk, 'middle', '700'))
  parts.push(dm201Txt(624, 80, '1 + 2 + ⋯ + 100, folded', 9.5, dm201c.mid, 'middle'))
  for (let c = 0; c < 10; c++) {
    for (let r = 0; r < 5; r++) parts.push(dm201Dot(547.5 + c * 17, 106 + r * 17, dm201c.amber, 3.2))
  }
  parts.push(dm201Badge(624, 256, '50', dm201c.amber))
  parts.push(dm201Txt(624, 284, '50 = n/2 pair-sums', 10.5, dm201c.ink, 'middle', '700'))
  parts.push(dm201Txt(624, 298, 'each 101, so 5050', 9.5, dm201c.amber, 'middle'))
  // the function-of-n strip
  parts.push(dm201Txt(380, 330, 'the count as a function of the input size n', 10, dm201c.mid, 'middle', '700'))
  const chip = (x: number, w: number, s: string): void => {
    parts.push(dm201Rect(x, 340, w, 26, dm201c.teal, 0.12, dm201c.teal, 1.4))
    parts.push(dm201Txt(x + w / 2, 357.5, s, 10.5, dm201c.tealInk, 'middle', '700'))
  }
  chip(84, 120, 'f(n) = n')
  chip(328, 120, 'f(n) = n − 1')
  chip(556, 136, 'f(n) = n/2')
  // footnotes
  parts.push(dm201Txt(380, 386, 'read the picture as the census table it replaces: search worst present 6, absent 6, maximum 4, pairing 50 — every count engine-pinned before the figure was drawn', 9.61, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 402, 'the counts are FUNCTIONS OF THE INPUT SIZE n — double the register and the search doubles, the maximum doubles, the pairing halves — the growth question 2.2 owns', 9.16, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 418, 'seconds depend on the shop; steps belong to the mathematics — the census is the machine’s own, and it is discrete all the way down', 10.5, dm201c.tealInk, 'middle'))
  return dm201Svg(760, 430, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the halving idea: the 64 floor loop (6 steps)     */
/* above the divider, the 100 ceiling chain (7 steps) below, with      */
/* step badges 1..7 under every arrow                                   */
/* ------------------------------------------------------------------ */
const dm201F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm201Txt(380, 18, 'THE HALVING IDEA — 64 IN SIX STEPS, 100 IN SEVEN', 13, dm201c.ink, 'middle', '700'))
  // top: the 64 floor loop
  parts.push(dm201Txt(380, 44, 'the halving loop on 64 — a power of two, every division exact', 10.5, dm201c.tealInk, 'middle', '700'))
  const loop = [64, 32, 16, 8, 4, 2, 1]
  for (let k = 0; k < 7; k++) {
    const x = 82 + k * 90
    const last = k === 6
    parts.push(dm201Rect(x, 56, 56, 36, last ? dm201c.panel2 : dm201c.white, last ? 0.6 : 1, last ? dm201c.amber : dm201c.tealInk, last ? 2.2 : 1.6))
    parts.push(dm201Txt(x + 28, 79, `${loop[k]}`, 13, dm201c.ink, 'middle', '700'))
    if (!last) {
      parts.push(dm201Arrow(x + 58, 74, x + 88, 74, dm201c.teal, 1.8))
      parts.push(dm201Txt(x + 73, 66, '÷2', 9, dm201c.tealInk, 'middle', '700'))
    }
  }
  parts.push(dm201Halo(380, 116, 'six steps = log₂ 64 — 2⁶ = 64 exactly, so no step is ever wasted', 11, dm201c.amber, 'middle', '700'))
  parts.push(dm201Line(56, 138, 704, 138, dm201c.sep, 2))
  // bottom: the 100 ceiling chain
  parts.push(dm201Txt(380, 160, 'the ceiling chain on 100 — each split keeps the LARGER half (binary search’s teaser)', 10.5, dm201c.tealInk, 'middle', '700'))
  const chain = [100, 50, 25, 13, 7, 4, 2, 1]
  const exact = [true, true, false, false, false, true, true]
  for (let k = 0; k < 8; k++) {
    const x = 40 + k * 88
    const last = k === 7
    parts.push(dm201Rect(x, 176, 64, 38, last ? dm201c.panel2 : dm201c.white, last ? 0.6 : 1, last ? dm201c.amber : dm201c.tealInk, last ? 2.2 : 1.6))
    parts.push(dm201Txt(x + 32, 200, `${chain[k]}`, 13, dm201c.ink, 'middle', '700'))
    if (!last) {
      parts.push(dm201Arrow(x + 66, 195, x + 86, 195, dm201c.orange, 1.8))
      parts.push(dm201Txt(x + 76, 232, exact[k] ? '÷2' : '÷2 ↑', 9, exact[k] ? dm201c.tealInk : dm201c.red, 'middle', '700'))
      parts.push(dm201Badge(x + 76, 260, `${k + 1}`, k % 2 === 0 ? dm201c.amber : dm201c.teal))
    }
  }
  parts.push(dm201Halo(380, 302, 'seven halvings = ⌈log₂ 100⌉ — the ceiling earned between powers of two', 11, dm201c.amber, 'middle', '700'))
  // footnotes
  parts.push(dm201Txt(380, 332, 'the small case: 16 elements halve 16 → 8 → 4 → 2 → 1 in 4 = log₂ 16 steps — 2⁴ = 16 exactly', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 348, 'the straight floor loop on 100 would take 6 = ⌊log₂ 100⌋; the CEILING chain keeps the larger half and takes 7 — the form 2.3 plants', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 364, 'a different animal of speed: the linear walk costs n steps, the halving machine ⌈log₂ n⌉ — at n = 1,000,000 that is 1,000,000 versus 20', 10.5, dm201c.tealInk, 'middle'))
  return dm201Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the Collatz path of 6 as an arc: the values       */
/* 6, 3, 10, 5, 16, 8, 4, 2, 1 plotted by value, even moves teal,      */
/* odd moves orange, the peak 16 ringed, the power-of-two tail        */
/* bracketed, and the eight step chips beneath                         */
/* ------------------------------------------------------------------ */
const dm201F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm201Txt(380, 18, 'THE COLLATZ PATH OF 6 — EIGHT STEPS TO HALT', 13, dm201c.ink, 'middle', '700'))
  parts.push(dm201Txt(380, 44, 'the rule: x even → x/2; x odd → 3x + 1 — repeat until x = 1', 11, dm201c.tealInk, 'middle', '700'))
  const P = [6, 3, 10, 5, 16, 8, 4, 2, 1]
  const px = (i: number): number => 80 + i * 76
  const py = (v: number): number => 330 - (v / 16) * 200
  // the moves first, so the nodes sit on top
  for (let i = 0; i < 8; i++) {
    const even = P[i] % 2 === 0
    const x1 = px(i), y1 = py(P[i]), x2 = px(i + 1), y2 = py(P[i + 1])
    parts.push(dm201Arrow(x1, y1, x2, y2, even ? dm201c.teal : dm201c.orange, 2.2))
    const len = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len
    parts.push(dm201Halo((x1 + x2) / 2 + uy * 17, (y1 + y2) / 2 - ux * 17, even ? '÷2' : '3x+1', 9.5, even ? dm201c.tealInk : dm201c.orange, 'middle', '700'))
  }
  // the nodes
  for (let i = 0; i < 9; i++) {
    const peak = P[i] === 16
    parts.push(dm201Dot(px(i), py(P[i]), peak ? dm201c.amber : dm201c.ink, peak ? 7 : 5.5))
    if (peak) parts.push(dm201Circ(px(i), py(P[i]), 12, dm201c.orange, 2.2))
    parts.push(dm201Halo(px(i), py(P[i]) - 16, `${P[i]}`, 11.5, dm201c.ink, 'middle', '700'))
  }
  parts.push(dm201Txt(px(4), py(16) - 34, 'the peak 16 = 2⁴ — a power of two', 9.5, dm201c.amber, 'middle', '700'))
  // the power-of-two tail bracket
  parts.push(dm201Line(px(4) - 6, 352, 706, 352, dm201c.amber, 1.8, '6 4'))
  parts.push(dm201Txt((px(4) + 706) / 2, 368, 'the power-of-two tail: 16 → 8 → 4 → 2 → 1 — four exact halvings, the halt forced', 10, dm201c.amber, 'middle', '700'))
  // the step chips
  const ops = ['÷2', '3x+1', '÷2', '3x+1', '÷2', '÷2', '÷2', '÷2']
  for (let k = 0; k < 8; k++) {
    const x = 32 + k * 88
    const odd = ops[k] === '3x+1'
    parts.push(dm201Rect(x, 384, 80, 22, odd ? dm201c.orange : dm201c.teal, odd ? 0.14 : 0.12, odd ? dm201c.orange : dm201c.teal, 1.2))
    parts.push(dm201Txt(x + 40, 399, `${k + 1} · ${ops[k]}`, 9.5, odd ? dm201c.red : dm201c.tealInk, 'middle', '700'))
  }
  // verdict + footnote
  parts.push(dm201Txt(380, 428, 'HALTS at 1 in 8 steps — the path [6, 3, 10, 5, 16, 8, 4, 2, 1]: nine values, eight arrows', 10.5, dm201c.green, 'middle', '700'))
  parts.push(dm201Txt(380, 446, 'no proof is known that every start halts — the honest limit, named to the Mathematical Logic book’s computability chapter', 10.5, dm201c.tealInk, 'middle'))
  return dm201Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the absent-99 trace: the register probed     */
/* six times, six red misses, the certified not-found verdict         */
/* ------------------------------------------------------------------ */
const dm201S1 = (): string => {
  const parts: string[] = []
  parts.push(dm201Txt(380, 18, 'S1 — THE ABSENT-99 TRACE: SIX MISSES, THEN THE VERDICT', 13, dm201c.ink, 'middle', '700'))
  const A = [17, 23, 8, 41, 15, 29]
  const bx = (i: number): number => 76 + i * 103
  const cx = (i: number): number => bx(i) + 47
  parts.push(dm201Txt(76, 44, 'the target 99 — ABSENT from the register', 11, dm201c.tealInk, 'start', '700'))
  parts.push(dm201Txt(724, 44, '6 = n comparisons', 11, dm201c.red, 'end', '700'))
  for (let k = 0; k < 6; k++) {
    parts.push(dm201Rect(cx(k) - 17, 58, 34, 15, dm201c.red, 0.14, dm201c.red, 1.1))
    parts.push(dm201Txt(cx(k), 69.5, `${k + 1} ✗`, 9, dm201c.red, 'middle', '700'))
    parts.push(dm201Line(cx(k), 73, cx(k), 82, dm201c.red, 1.4))
  }
  for (let i = 0; i < 6; i++) {
    parts.push(dm201Rect(bx(i), 84, 94, 38, dm201c.white, 1, dm201c.tealInk, 1.8))
    parts.push(dm201Txt(cx(i), 108, `${A[i]}`, 13, dm201c.ink, 'middle', '700'))
    parts.push(dm201Txt(cx(i), 140, `${i + 1}`, 10, dm201c.mid, 'middle'))
  }
  parts.push(dm201Txt(66, 140, 'position', 9.5, dm201c.mid, 'end'))
  parts.push(dm201Rect(120, 162, 520, 42, dm201c.panel2, 0.75, dm201c.red, 2))
  parts.push(dm201Txt(380, 180, 'NOT FOUND — the register is exhausted, absence CERTIFIED', 11.5, dm201c.red, 'middle', '700'))
  parts.push(dm201Txt(380, 197, 'returned after exactly 6 = n comparisons', 10, dm201c.ink, 'middle', '600'))
  parts.push(dm201Txt(380, 226, 'why no early exit: after five probes, position 6 remained unexamined — 99 might have lived there', 10.5, dm201c.tealInk, 'middle'))
  parts.push(dm201Txt(380, 250, 'a hit at position p costs p — the 41 at position 4 cost 4 — but absence has no position, so it costs everything: n', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 266, 'the worst present case (the last-placed 29) and the absent case tie at n = 6 — on an unsorted register the walk cannot do better', 10.5, dm201c.ink, 'middle'))
  return dm201Svg(760, 282, 'The absent-target trace: the register 17, 23, 8, 41, 15, 29 probed six times with six red misses, then the certified not-found verdict', 'Six register boxes hold 17, 23, 8, 41, 15 and 29, each with a red probe chip above reading 1 cross through 6 cross. A verdict panel reads NOT FOUND, the register exhausted, absence certified, returned after exactly 6 = n comparisons. A note explains that after five probes position 6 remained unexamined, and footnotes state that a hit at position p costs p while absence has no position and costs n.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the maximum on a new register [12, 19, 7,      */
/* 25, 21]: the champion cells 12 → 19 → 19 → 25 → 25, the final 25    */
/* ------------------------------------------------------------------ */
const dm201S2 = (): string => {
  const parts: string[] = []
  parts.push(dm201Txt(380, 18, 'S2 — THE MAXIMUM ON A NEW REGISTER: 12, 19, 7, 25, 21', 13, dm201c.ink, 'middle', '700'))
  const M = [12, 19, 7, 25, 21]
  const story = [12, 19, 19, 25, 25]
  const bx = (i: number): number => 76 + i * 124
  const cx = (i: number): number => bx(i) + 56
  for (let i = 0; i < 5; i++) {
    parts.push(dm201Rect(bx(i), 52, 112, 36, dm201c.white, 1, dm201c.tealInk, 1.8))
    parts.push(dm201Txt(cx(i), 75, `${M[i]}`, 13, dm201c.ink, 'middle', '700'))
    parts.push(dm201Txt(cx(i), 104, `${i + 1}`, 10, dm201c.mid, 'middle'))
    parts.push(dm201Arrow(cx(i), 94, cx(i), 136, dm201c.orange, 1.8))
  }
  for (let i = 0; i < 5; i++) {
    const crowned = i === 1 || i === 3
    parts.push(dm201Rect(bx(i), 140, 112, 34, crowned ? dm201c.amber : dm201c.teal, crowned ? 0.22 : 0.12, crowned ? dm201c.amber : dm201c.teal, crowned ? 2.4 : 1.8))
    parts.push(dm201Txt(cx(i), 162, `${story[i]}`, 13, dm201c.ink, 'middle', '700'))
  }
  const notes: Array<[string, string]> = [
    ['read 1: champion ← 12', 'no comparison — free'],
    ['compare 1: 19 &gt; 12', 'champion ← 19'],
    ['compare 2: 7 &lt; 19', 'champion stays 19'],
    ['compare 3: 25 &gt; 19', 'champion ← 25'],
    ['compare 4: 21 &lt; 25', 'champion stays 25'],
  ]
  for (let i = 0; i < 5; i++) {
    parts.push(dm201Txt(cx(i), 194, notes[i][0], 9, dm201c.ink, 'middle', '700'))
    parts.push(dm201Txt(cx(i), 207, notes[i][1], 9, dm201c.tealInk, 'middle'))
  }
  parts.push(dm201Halo(380, 236, 'FINAL MAXIMUM: 25 — in 4 = n − 1 comparisons', 11.5, dm201c.amber, 'middle', '700'))
  parts.push(dm201Txt(380, 262, 'the story: 12 → 19 → 19 → 25 → 25', 10.5, dm201c.tealInk, 'middle', '700'))
  parts.push(dm201Txt(380, 288, 'the census is the same on every five-entry register: four comparisons, the first read free — the story differs, the count never does', 10.5, dm201c.ink, 'middle'))
  return dm201Svg(760, 304, 'The maximum on a new register: 12, 19, 7, 25, 21 drawn as five boxes over champion cells reading 12, 19, 19, 25, 25, with the final maximum 25 in four comparisons', 'Two rows of five boxes. The top row shows the register 12, 19, 7, 25, 21; orange arrows lead down to champion cells reading 12, 19, 19, 25 and 25, the second and fourth amber for the crownings. Step notes describe the free first read and the four comparisons, a halo verdict reads final maximum 25 in 4 = n minus 1 comparisons, and a footnote states that the census is the same on every five-entry register.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the step count verified: the 16 chain in      */
/* four halvings above, the 17 chain in five below — the boundary      */
/* ------------------------------------------------------------------ */
const dm201S3 = (): string => {
  const parts: string[] = []
  parts.push(dm201Txt(380, 18, 'S3 — THE HALVING COUNT VERIFIED: 16 IN FOUR, 17 IN FIVE', 13, dm201c.ink, 'middle', '700'))
  const row = (top: number, vals: number[]): void => {
    for (let k = 0; k < vals.length; k++) {
      const x = 76 + k * 106
      const last = k === vals.length - 1
      parts.push(dm201Rect(x, top, 72, 36, last ? dm201c.panel2 : dm201c.white, last ? 0.6 : 1, last ? dm201c.amber : dm201c.tealInk, last ? 2.2 : 1.6))
      parts.push(dm201Txt(x + 36, top + 23, `${vals[k]}`, 12.5, dm201c.ink, 'middle', '700'))
      if (!last) parts.push(dm201Arrow(x + 74, top + 18, x + 104, top + 18, dm201c.orange, 1.8))
    }
  }
  parts.push(dm201Txt(76, 44, 'the 16 chain — a power of two, every division exact', 10.5, dm201c.tealInk, 'start', '700'))
  row(52, [16, 8, 4, 2, 1])
  parts.push(dm201Txt(380, 106, 'four halvings = log₂ 16 — 2⁴ = 16 exactly', 10.5, dm201c.amber, 'middle', '700'))
  parts.push(dm201Txt(76, 132, 'the 17 chain — one past the boundary, the ceiling earns a fifth', 10.5, dm201c.tealInk, 'start', '700'))
  row(140, [17, 9, 5, 3, 2, 1])
  parts.push(dm201Txt(380, 196, 'five halvings = ⌈log₂ 17⌉ — 2⁴ = 16 &lt; 17 ≤ 32 = 2⁵', 10.5, dm201c.red, 'middle', '700'))
  parts.push(dm201Txt(380, 226, 'the boundary law: 16 is the LAST size costing 4 halvings — every size 17 through 32 costs 5', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 242, 'check the 17 chain step by step: 17 → 9 → 5 → 3 → 2 → 1 — five arrows, each split keeping the larger half', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 258, 'the power-of-two staircase: sizes 1–2 cost 1 halving, 3–4 cost 2, 5–8 cost 3, 9–16 cost 4, 17–32 cost 5', 10.5, dm201c.tealInk, 'middle'))
  return dm201Svg(760, 274, 'The halving count verified: the 16 chain 16 to 8 to 4 to 2 to 1 in four exact steps above, and the 17 chain 17 to 9 to 5 to 3 to 2 to 1 in five steps below', 'Two horizontal chains of chips. The upper chain shows 16, 8, 4, 2 and 1 joined by orange arrows, with a verdict reading four halvings equals log base 2 of 16, since 2 to the 4 is 16 exactly. The lower chain shows 17, 9, 5, 3, 2 and 1 joined by orange arrows, with a red verdict reading five halvings equals the ceiling of log base 2 of 17. Footnotes state the boundary law — 16 is the last size costing four halvings, every size 17 through 32 costs five — and describe the power-of-two staircase.', parts)
}

/* -- APPEND FIGURE BUILDERS ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 2.1 — algorithms become objects:       */
/* written, read, traced, counted                                      */
/* ------------------------------------------------------------------ */
export const lessonDm201: Lesson = {
  id: 'dm-algorithms-as-objects',
  number: '2.1',
  title: 'Algorithms as Objects',
  concepts: [
    'algorithm',
    'pseudocode',
    'linear search',
    'the maximum register',
    'step counting',
    'the halting question',
  ],
  objectives: [
    'Define the algorithm as a mathematical object — a finite sequence of precise instructions — and run the five-properties census (input, output, definiteness, finiteness, effectiveness) on genuine algorithms and on recipe-like impostors alike',
    'Read the house pseudocode fluently — assignment, if/then/else, for, while, return — and trace any given fragment by hand, honouring its language-independent, machine-independent honesty and reporting outputs exactly',
    'Execute linear search by hand on the register [17, 23, 8, 41, 15, 29]: four comparisons to the 41 at position 4, six to the last-placed 29, and the full six that certifies 99 absent',
    'Run the maximum finder on [7, 12, 3, 19, 8] — the champion’s story 7 → 12 → 12 → 19 → 19 in n − 1 = 4 comparisons, final maximum 19 — and the accumulator on 3, 7, 11, …, 39 to its 210',
    'Count steps, not seconds: assemble the census of comparisons and additions as a function of the input size n, and meet the halving animal — 6 halvings of 64, 7 of 100, the Collatz path of 6 in 8 steps',
    'Answer the exam register honestly — trace pseudocode outputs, comparison censuses and halting questions in the GATE CS style — and place the chapter arc: 2.2 the growth machine, 2.3 the complexity census',
  ],
  prerequisites: ['dm-continuous-versus-discrete', 'dm-sets-functions-and-sequences-at-work'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter turns to the machines                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Every lesson you have met so far in this book has studied WHAT is counted. Continuous versus Discrete installed the viewpoint itself — measuring on one side, counting on the other, the word BETWEEN as referee — and Sets, Functions and Sequences at Work put the counted things through their paces: sets, functions, sequences, the registers this chapter will run its machines along. Advanced Algebra banked the series formulas, Arithmetic and Number Systems built the staircase they climb. This chapter changes the question. Henceforth the object of study is not the counted thing but the MACHINE THAT DOES THE COUNTING — the algorithm: the step-by-step procedure that walks a register, hunts a target, crowns a maximum, sums a progression, halves a problem until it disappears. And the first, decisive move of the chapter is the one this lesson’s title names: we make the algorithm itself an OBJECT — a thing you can write down, read line by line, criticise, correct, and above all COUNT. An algorithm is a list of instructions, and a list is the most discrete object there is; discrete mathematics studying algorithms is the census turning round to study its own census-takers.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, what an algorithm IS: a statute-grade definition and the five properties — input, output, definiteness, finiteness, effectiveness — the census every instruction list must pass, plus the honest catalogue of what is NOT an algorithm. Second, the house notation: pseudocode — assignment, if/then/else, for, while, return — the language-independent, machine-independent script this book writes its machines in. Third, the first algorithms, each written as a formal object and worked by hand on engine-pinned registers: the linear search that walks [17, 23, 8, 41, 15, 29] and finds its 41 in four comparisons, the maximum finder that crowns 19 through the story 7 → 12 → 12 → 19 → 19 in four comparisons, the accumulator that builds 3 + 7 + 11 + ⋯ + 39 into 210, and the Gauss pairing that runs 50 pair-sums of 101 into 5050. Fourth, counting steps, not seconds — the census that turns a machine into a function of its input’s size. Fifth, the halving idea: 64 halved to 1 in six steps, 100 in seven, and the Collatz path of 6 — eight steps to halt, and the one question this book cannot yet answer. Sixth, the exam shape: the GATE CS register and the chapter arc ahead. Every number in this lesson was computed and verified by the chapter’s pin engine before a word of this prose was written; the figures are drawn from the arithmetic, never the other way round.',
    },

    /* -------------------------------------------------------------- */
    /* 1. what an algorithm is                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'What an Algorithm Is' },
    {
      kind: 'para',
      text: 'Set a recipe beside a register and ask what separates them. "Add a pinch of salt. Heat until the flavour is right." Every cook has met instructions like these, and every cook more or less knows what to do — and the phrase MORE OR LESS is the entire problem. Two cooks, two pinches; one pan, two versions of "right". Mathematics cannot run on instructions like that, and neither, as it happens, can a computer: a machine has no judgement to exercise, no sense of flavour, no way to execute "about right" at all. An algorithm is a different kind of object — a list of instructions so exact that nothing is left to judgement: every step says precisely what happens next, on every input, to every reader. The word itself is old and its road is long (the story belongs to a history callout below in this chapter’s siblings), but the object is modern and simple: the algorithm is the mathematical machine made of words — and this chapter’s first duty is to give it a statute, because "a finite sequence of precise instructions" only earns its precision when its five clauses are named and tested one by one.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Algorithm',
      text: 'An algorithm is said to be a finite sequence of precise instructions that, receiving zero or more input quantities, produces at least one output quantity, with every instruction sufficiently unambiguous to preclude judgement (definiteness), with the run ending after finitely many steps on every input (finiteness), and with every instruction basic enough to be carried out exactly and in finite time (effectiveness). Thus an instruction list is an algorithm exactly when it passes the five-property census — input, output, definiteness, finiteness, effectiveness — and it fails the census, it is something else: a recipe, a heuristic, a suggestion, a loop that never finishes. The five are Knuth’s classic list, and this book runs the census on every machine it meets, the way chapter 1 ran BETWEEN on every quantity.',
    },
    {
      kind: 'list',
      marker: 'decimal',
      items: [
        'INPUT — zero or more quantities are given to the algorithm before it starts: a register of numbers, a target to hunt, a bound to reach — the inputs are the question’s raw material',
        'OUTPUT — at least one quantity is returned when the run ends: a position, a verdict, a total — an instruction list that returns nothing computes nothing',
        'DEFINITENESS — every step is stated precisely enough that no judgement is needed anywhere: "add a pinch" fails the census; "SET champion ← a[1]" passes it',
        'FINITENESS — the run stops after finitely many steps on every input: the endless loop is the classic failure, and the Collatz process is the classic open question — precise steps, termination unproven',
        'EFFECTIVENESS — every step is basic enough to be done exactly, in finite time, with pencil and paper if need be: "use the exact decimal expansion of π" fails, because no finite hand ever finishes writing it',
      ],
    },
    {
      kind: 'para',
      text: 'Run the census on the failures, because the failures teach the clauses fastest. A RECIPE fails definiteness twice over: "a pinch" is a quantity no scale can read, and "until the flavour is right" is a stopping condition no instrument can test — different cooks halt at different moments, so the same input produces different outputs, which is the precise opposite of what an algorithm promises. A HINT fails effectiveness: "to find the maximum, look for the biggest number" names the goal without naming a single step that gets you there — inspiring, perhaps, but unexecutable. And a NON-TERMINATING LOOP fails finiteness in the purest way: SET x ← 1; WHILE x > 0: SET x ← x + 1; RETURN x is definite (every step is precise) and effective (adding one is basic) and it even has input and output clauses — but on every input the run never reaches the RETURN at all, so the output property is a promise the machine never keeps. Figure F1 draws the gate these five guards.',
    },
    {
      kind: 'figure',
      caption: 'The algorithm gate, computed and drawn as a contract: on the left the INPUT panel — the register [17, 23, 8, 41, 15, 29] and the target 41, the quantities given before the run starts; in the centre THE FIVE-PROPERTY MACHINE, five badge-rows — input, output, definiteness, finiteness, effectiveness — each carrying its one-line clause, with finiteness ringed in red because it is the clause the endless loop and the open Collatz question live on; on the right the OUTPUT panel — position 4, or the verdict not-found, the answer the machine owes. The gate law runs beneath in red: PASS ALL FIVE OR YOU ARE NOT AN ALGORITHM. This figure is the lesson’s statute made visible — every machine this chapter meets will be asked to walk through it.',
      svg: dm201F1(
        'The algorithm gate: an input panel feeding the five-property machine — input, output, definiteness, finiteness, effectiveness — which returns an output panel, with the gate law pass all five beneath',
        'Three panels joined by orange arrows. The left panel, INPUT, shows the register 17, 23, 8, 41, 15, 29 and the target 41 as the quantities given before the run starts. The centre panel, THE FIVE-PROPERTY MACHINE, holds five badge rows numbered 1 to 5: input, zero or more quantities given up front; output, at least one quantity returned; definiteness, every step precise with no judgement anywhere; finiteness, the run ends after finitely many steps always; effectiveness, each step basic enough to be done exactly. The right panel, OUTPUT, shows position 4 or the verdict not-found. A red banner beneath the machine reads pass all five or you are not an algorithm — the gate. Footnotes state that the recipe fails definiteness, the endless loop fails finiteness, and that an algorithm is a discrete object — a finite list of instructions you can count line by line.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'What is NOT an algorithm — the two classic failures, priced once',
      text: 'The first failure is VAGUENESS: "sort these numbers somehow", "search until it feels right", "add a pinch" — instruction lists whose steps defer to judgement. They fail definiteness (and usually effectiveness), and no amount of good intentions repairs them: the census is pass-or-fail, per clause, with no partial credit. The second failure is NON-TERMINATION: the loop that never ends — precise, effective, and endless — which fails finiteness and therefore never delivers its output. The examination register’s version of this trap is subtle: a pseudocode fragment is handed to you, and the question is not "what does it return?" but "DOES it return?" — always read the loop’s exit condition before tracing a single line, because a fragment that cannot halt has no output to report at all. The Collatz process at the end of this lesson will make the distinction sting in a way no textbook trap can: there, halting is not a clause you can check — it is a mathematical question still open after a century of trying.',
    },
    {
      kind: 'para',
      text: 'One more clause of the viewpoint, and it is the one that tells you why this lesson lives in THIS book and not on the programming shelf. An algorithm is a DISCRETE object — a finite list of instructions, each one a countable thing. Continuous versus Discrete spent its first section separating measuring from counting, with the referee BETWEEN: a duration is a measurement — 0.04 seconds on this processor, 0.02 on that one, a continuous quantity read through an instrument — but a STEP COUNT is a census: 4 comparisons, 6 comparisons, 50 pair-sums, integers the way integers are, with nothing between 4 and 5. When this chapter asks how fast an algorithm is, it will not ask how many seconds; it will ask HOW MANY STEPS — a count that belongs to the machine itself, independent of every clock and every brand of hardware. That independence is the entire scientific value of the step census: seconds depend on the shop, steps belong to the mathematics. Lesson 2.2 builds the growth machine that compares those counts; lesson 2.3 hangs every machine on the census wall. Here we only learn to take the count.',
    },

    /* -------------------------------------------------------------- */
    /* 2. pseudocode: the house notation                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Pseudocode: The House Notation' },
    {
      kind: 'para',
      text: 'To study an algorithm as an object you must first WRITE it, and the choice of script matters more than beginners expect. Write it in Python and the lesson becomes a lesson about Python; write it in C and it becomes a lesson about semicolons; write it in the machine’s own language and it becomes a lesson nobody can read at all. This book writes its algorithms in PSEUDOCODE — notation with exactly five moving parts, designed to be read by humans and traced by hand: the assignment that gives a variable a value, the if/then/else that chooses between branches, the for loop that repeats a counted number of times, the while loop that repeats as long as a condition holds, and the return that stops the machine and hands back its answer. Five constructs, no syntax disputes, no installation — the same five you will meet in every algorithms textbook and every examination hall that asks this subject. The table is the census of the notation; the warn callout beneath it states the honesty that keeps the notation trustworthy.',
    },
    {
      kind: 'table',
      caption: 'The house notation — five constructs, every one carried by an example from this lesson’s own machines. Read the third column as what the construct DOES (the semantics), and the fourth as a live instance from the registers the pin engine pinned. The while row is flagged deliberately: it is the only construct that can run forever, which makes it the natural home of the finiteness clause — every while loop in this book will be asked, explicitly, why it halts.',
      head: ['construct', 'form', 'what it does', 'a live instance'],
      rows: [
        ['assignment', 'SET x ← v', 'x becomes v — the old value of x is forgotten; one assignment is one step', 'SET champion ← 7'],
        ['if/then/else', 'IF c THEN … ELSE …', 'test the condition c once; run the THEN branch if it holds, the ELSE branch if not — exactly one branch runs', 'IF a[i] &gt; champion THEN crown ELSE keep'],
        ['for', 'FOR i FROM 1 TO n: …', 'run the body for i = 1, then 2, …, then n, in order — a counted loop: n runs, known before it starts', 'FOR i FROM 1 TO 6: probe position i'],
        ['while', 'WHILE c: …', 'repeat the body as long as c holds — an uncounted loop: the number of runs is discovered by running', 'WHILE x ≠ 1: SET x ← ⌊x/2⌋'],
        ['return', 'RETURN v', 'stop the machine at once and hand back v — the output clause made visible', 'RETURN i  (the position of the hit)'],
      ],
    },
    {
      kind: 'para',
      text: 'The reading discipline is as simple as the notation, and it is the discipline the examination register actually tests. To TRACE a fragment is to become the machine: keep a small table of the variables, execute the constructs one at a time in order, and never — never — execute what the fragment SHOULD have said rather than what it DOES say. A comparison costs one step; an assignment costs one step; an arithmetic operation costs one step; a test costs one step. When this lesson counts a machine’s steps it will count exactly these: the comparisons of a search, the additions of an accumulator, the halvings of a loop. And notice what the for loop buys you for free: its body runs exactly n times, counted before the first step — whereas the while loop’s repetitions are only known by running it, which is precisely why the finiteness clause lives next door. Every while loop deserves one question, asked out loud: WHY does this loop stop? The halving loop will answer with arithmetic; the Collatz loop will answer with silence.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Pseudocode honesty — language-independent, machine-independent',
      text: 'Pseudocode is not a programming language. It compiles nowhere, runs nowhere, and has no standard — and that is not its weakness but its entire value: a pseudocode algorithm is the SAME OBJECT to a Python programmer, a C programmer, an examination candidate with a pencil, and a theorem prover. Because the notation carries no machine, its step counts carry no machine either: "4 comparisons" is true of the linear search in every language ever written and every language yet to be invented. Two cautions follow. First, grade the STEPS, not the spelling — a candidate who writes x = 7 instead of SET x ← 7 has lost nothing; a candidate who loses count of the loop runs has lost everything. Second, never trust a fragment you have not traced: pseudocode honesty runs BOTH ways — the notation tells the truth about the machine, but only to the reader who executes it line by line. In the GATE CS register, "trace this pseudocode" questions are won precisely by the candidates who become the machine, on paper, one line at a time.',
    },
    {
      kind: 'para',
      text: 'The instruments are on the table — the statute, the five properties, the notation. What remains is to build machines with them, and the machines this lesson builds are the three oldest in the catalogue and the fourth that beats them all at one game: the SEARCH that asks whether a target lives in a register, the MAXIMUM that crowns the register’s champion, the ACCUMULATOR that totals a progression term by term, and the PAIRING that totals the same progression in half the work. Each gets the same treatment, in the same order: written as an algorithm object, run by hand on an engine-pinned register, then counted. By the fourth machine you will see the pattern this whole chapter exists to teach — the count is not a fact about the register; it is a fact about the MACHINE, and it grows with the input in a way the machine’s own shape dictates.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the first algorithms — written, run, and ready to be counted  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The First Algorithms' },
    {
      kind: 'para',
      text: 'Sets, Functions and Sequences at Work closed its registers with a promise: a sequence is a list with an order, and a finite sequence is exactly what this chapter calls a REGISTER — a[1], a[2], …, a[n], a finite shelf of numbered entries. Three questions about a register are as old as computing itself, and each is answered by one of the oldest algorithms on record. MEMBERSHIP: does the value t live somewhere in the register — and if so, where? The machine is the linear search. THE EXTREME: which entry outranks every other? The machine is the maximum finder. THE TOTAL: what do the entries add up to? The machine is the accumulator. A fourth machine — the pairing — answers the same total question a different way, and the competition between them is the first census this chapter runs. Each machine now gets the same treatment, in the same order: written as an object in the house notation, run by hand on a register the pin engine pinned, and then — in the next section — counted. Watch how much of the counting you can do yourself before the section does it for you.',
    },
    {
      kind: 'algorithm',
      title: 'Linear search — the walk down the register',
      lines: [
        { code: 'GIVEN a register a[1], a[2], …, a[n] and a target t', note: 'the inputs: the list to walk and the value to find — the question’s raw material' },
        { code: 'FOR i FROM 1 TO n:', note: 'a counted loop: at most n probes, the positions visited in order' },
        { code: '    IF a[i] = t: RETURN i', note: 'the hit — the machine stops at once and returns the position; the comparison count equals i' },
        { code: 'RETURN not-found', note: 'the register is exhausted — absence is certified only now, after all n comparisons' },
      ],
      note: 'On the pinned register [17, 23, 8, 41, 15, 29]: the 41 is found at position 4 in 4 comparisons; the last-placed 29 takes 6 = n (the worst present case); the absent 99 takes all six and returns not-found. The census: a hit at position p costs p comparisons; absence costs n.',
    },
    {
      kind: 'para',
      text: 'The hunt for 41 in [17, 23, 8, 41, 15, 29] runs like this. The probe starts at position 1: is a[1] = 41? — 17 ≠ 41, comparison 1, miss; advance. Position 2: 23 ≠ 41, comparison 2, miss; advance. Position 3: 8 ≠ 41, comparison 3, miss; advance. Position 4: 41 = 41 — comparison 4, HIT — and the machine stops at once and returns the position: 4. Four comparisons, because the target sat fourth; the linear search is honest enough that its cost is legible straight off the register — a hit at position p costs exactly p comparisons. The extremes pin the law. Hunt the LAST-placed 29 instead, and the probe must walk the whole register: five misses, then the hit at position 6 — six comparisons = n, the WORST PRESENT case, because no present target can sit further right than the last box. Hunt 99 — absent — and the walk cannot stop at all: six misses, the register exhausted, and only then the verdict not-found: six comparisons again, this time certifying an absence. Figure F2 draws all three hunts on the one register; the illustration runs the first of them as an exam candidate would.',
    },
    {
      kind: 'figure',
      caption: 'The linear-search trace, computed and drawn from the pinned register [17, 23, 8, 41, 15, 29] as three stacked hunts. Hunt 1 — the target 41: the probe chips read 1 ✗, 2 ✗, 3 ✗, 4 ✓, the hit box at position 4 ringed in orange and filled amber, the verdict 4 comparisons. Hunt 2 — the target 29, present at the LAST position: five miss chips then the hit at 6 ✓, the verdict 6 = n comparisons — the worst present case, the engine’s own pin. Hunt 3 — the target 99, ABSENT: six miss chips, all six boxes scanned, the red verdict strip reading that after all six comparisons the register is exhausted and absence is CERTIFIED, not-found returned. The footnotes carry the census of the hunt: a hit at position p costs p; the last-placed costs n; absence costs n.',
      svg: dm201F2(
        'The linear-search trace: three hunts on the register 17, 23, 8, 41, 15, 29 — the 41 found at position 4 in four comparisons, the last-placed 29 in six, the absent 99 certified after all six',
        'Three stacked hunt rows on six-box registers. In the first, probe chips above the boxes read 1 cross, 2 cross, 3 cross, 4 tick, with the fourth box amber and ringed in orange holding 41, labelled 4 comparisons. In the second, five crosses then a tick on the sixth box holding 29, labelled 6 = n comparisons. In the third, six red crosses with no hit box and a red verdict that after all six comparisons the register is exhausted and not-found is certified. Position numbers 1 to 6 run beneath the boxes of each row, and footnotes state the census: a hit at position p costs p comparisons, the last-placed costs n, absence costs n.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the hunt for 41, run as the machine runs it',
      steps: [
        'State the inputs: the register [17, 23, 8, 41, 15, 29] — six entries, n = 6 — and the target t = 41.',
        'Run the loop: position 1: a[1] = 17 ≠ 41 — comparison 1, miss; position 2: a[2] = 23 ≠ 41 — comparison 2, miss; position 3: a[3] = 8 ≠ 41 — comparison 3, miss.',
        'Hit at position 4: a[4] = 41 = t — comparison 4 succeeds, the machine RETURNs 4 at once, and the count equals the position.',
        'Contrast the extremes: the last-placed 29 needs all 6 = n comparisons — the worst present case — while the absent 99 needs all six and then the not-found verdict.',
      ],
      answer: 'RETURN 4 after 4 comparisons; a successful hunt costs exactly its target’s position — 41 at position 4 costs 4, 29 at position 6 costs 6 = n, and absence costs 6 too.',
    },
    {
      kind: 'para',
      text: 'The second question. Membership asked WHERE; the maximum asks WHO — which entry outranks every other. The machine that answers it is a tournament in a single pass: crown the first entry champion, then march down the register and let each later entry challenge the throne once — a victory crowns a new champion, a defeat changes nothing, and when the march ends the champion on the throne is the maximum, the one entry that never lost. The elegance is in the bookkeeping: the machine never looks back, never re-reads an entry, never needs the register sorted — and its cost is fixed before it starts: n entries means exactly n − 1 challenges, each challenge exactly one comparison. The first read is free, precisely as the accumulator’s first term will be: the crown and the running sum both start somewhere, and only the steps after the first are counted.',
    },
    {
      kind: 'algorithm',
      title: 'The maximum finder — the tournament in one pass',
      lines: [
        { code: 'GIVEN a register a[1], a[2], …, a[n] (n ≥ 1)', note: 'at least one entry — an empty register has no champion to crown' },
        { code: 'SET champion ← a[1]', note: 'the first read is free: the crown enters the ring before any comparison is spent' },
        { code: 'FOR i FROM 2 TO n:', note: 'every later element fights exactly once — n − 1 challengers' },
        { code: '    IF a[i] > champion: SET champion ← a[i]', note: 'a victory crowns a new champion; a defeat changes nothing' },
        { code: 'RETURN champion', note: 'after exactly n − 1 comparisons — the maximum is the entry that never lost' },
      ],
      note: 'On [7, 12, 3, 19, 8] the champion’s story runs 7 → 12 → 12 → 19 → 19 and returns 19 in 4 = n − 1 comparisons — the exact minimum for any comparison-based method, as an exercise proves.',
    },
    {
      kind: 'para',
      text: 'On the engine-pinned register [7, 12, 3, 19, 8] the tournament runs five reads and four comparisons. Read 1: champion ← 7 — the first read is free, the crown goes to the first entry before any comparison is spent. Compare 1: 12 > 7, so 12 is crowned — champion ← 12. Compare 2: 3 < 12, the challenger loses, the throne holds 12. Compare 3: 19 > 12, so 19 is crowned — champion ← 19. Compare 4: 8 < 19, the last challenger loses, the throne holds 19. RETURN 19. The champion’s story — the value on the throne after each read — runs 7 → 12 → 12 → 19 → 19, and the final maximum is 19, decided in 4 = n − 1 comparisons. Figure F3 draws the tournament; the exercise ladder proves that n − 1 is the exact census — no comparison-based machine can crown a maximum with fewer.',
    },
    {
      kind: 'figure',
      caption: 'The maximum register’s story, drawn read by read on [7, 12, 3, 19, 8]: the five register boxes on top (positions 1 to 5), orange arrows down to the champion cells — the value on the throne after each read — running 7 → 12 → 12 → 19 → 19, with the two crownings (12 at compare 1, 19 at compare 3) filled amber against the pale teal of the holds. Under each column the step note: read 1 free; compare 1: 12 > 7, champion ← 12; compare 2: 3 < 12, stays; compare 3: 19 > 12, champion ← 19; compare 4: 8 < 19, stays. The verdict panel reads FINAL MAXIMUM: 19 in 4 = n − 1 comparisons; the story strip runs beneath; the footnotes carry the census law — every comparison produces exactly one loser, and every non-champion must lose once.',
      svg: dm201F3(
        'The maximum register: the champion’s story 7 → 12 → 12 → 19 → 19 drawn as five register boxes over five champion cells, with per-column step notes and the final maximum 19 in four comparisons',
        'Two rows of five boxes. The top row shows the register 7, 12, 3, 19, 8 at positions 1 to 5. Orange arrows run down to the bottom row of champion cells reading 7, 12, 12, 19, 19, with the second and fourth cells amber to mark the crownings. Step notes under each column describe the free first read, the comparisons 12 greater than 7, 3 less than 12, 19 greater than 12, and 8 less than 19. A verdict panel reads final maximum 19 in 4 = n minus 1 comparisons, a story strip reads the champion’s story 7 to 12 to 12 to 19 to 19, and footnotes state the census law that every comparison produces one loser and every non-champion must lose once.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the champion’s story, told by the machine',
      steps: [
        'Start the tournament: champion ← a[1] = 7 — the first read is free, no comparison spent.',
        'Compare 1: a[2] = 12 > 7 — 12 is crowned, champion ← 12.',
        'Compare 2: a[3] = 3 < 12 — the challenger loses, the throne holds 12.',
        'Compare 3: a[4] = 19 > 12 — 19 is crowned, champion ← 19.',
        'Compare 4: a[5] = 8 < 19 — the last challenger loses, the throne holds 19; RETURN 19.',
      ],
      answer: 'The story 7 → 12 → 12 → 19 → 19 in 4 = n − 1 comparisons; the final maximum is 19.',
    },
    {
      kind: 'para',
      text: 'The third question. The total: what do the entries add up to? The machine is the oldest and humblest in the catalogue — the accumulator, the running sum: start the total at the first term, then add each later term, one addition per term after the first. There is no cleverness in it whatsoever, and that is its virtue: the accumulator is the baseline machine against which every faster summer will be measured. The register it runs here is chapter 1’s own arithmetic progression — 3, 7, 11, …, 39: ten terms, first term 3, common difference 4, last term 39 — a sequence Sets, Functions and Sequences at Work already paid attention to, and whose total the pin engine fixed at 210 before a word of this prose existed. The accumulator reaches that total in the most literal way possible: by accumulating.',
    },
    {
      kind: 'algorithm',
      title: 'The accumulator — the running sum, term by term',
      lines: [
        { code: 'GIVEN n terms t[1], t[2], …, t[n]', note: 'any register of numbers — here the progression 3, 7, 11, …, 39' },
        { code: 'SET total ← t[1]', note: 'the running sum starts at the first term — like the champion, the first read is free' },
        { code: 'FOR i FROM 2 TO n:', note: 'n − 1 passes, one per remaining term' },
        { code: '    SET total ← total + t[i]', note: 'one addition per pass — the census unit of this machine' },
        { code: 'RETURN total', note: 'after exactly n − 1 additions' },
      ],
      note: 'On 3, 7, 11, …, 39 (ten terms) the running sums read 3, 10, 21, 36, 55, 78, 105, 136, 171, 210 — the accumulator returns 210 after 9 = n − 1 additions.',
    },
    {
      kind: 'para',
      text: 'The run reads off like a rail timetable: 3; add 7 to get 10; add 11 to get 21; add 15 to get 36; add 19 to get 55; add 23 to get 78; add 27 to get 105; add 31 to get 136; add 35 to get 171; add 39 to get 210. Ten terms, nine additions — the census n − 1 again, because the first term enters free, exactly as the champion did. The running sums climb 3, 10, 21, 36, 55, 78, 105, 136, 171, 210, and the terminal sum is 210. Figure F4 draws the rail and the climb. But before the section moves on, do what this whole chapter exists to train you to do: look at the rail and ask whether a different machine could reach 210 with fewer steps. Fold the rail in half — pair the first term with the last, the second with the second-last — and the derivation below shows what the schoolboy Gauss saw when his class was told to add the whole numbers.',
    },
    {
      kind: 'figure',
      caption: 'The accumulator rail, computed and drawn from the progression itself: the ten terms 3, 7, 11, 15, 19, 23, 27, 31, 35, 39 on the top rail as teal dots, and the running sums below as a bar chart scaled true to 210 — every bar’s height exactly its share, so the climb steepens as the added terms grow — with the terminal bar in orange and the halo verdict the terminal sum: 210. Between rail and bars the amber pairing brackets fold the progression — 3 with 39, 7 with 35, 11 with 31, 15 with 27, 19 with 23 — each bracket labelled 42: five pair-sums of 42, the derivation’s shortcut visible before it is proved. The footnotes carry the census: nine = n − 1 additions for the accumulator; five pair-sums for the fold.',
      svg: dm201F4(
        'The accumulator rail: the arithmetic progression 3 to 39 on a rail above, its running sums as a bar chart reaching 210 below, and amber pairing brackets folding the rail into five pairs each summing 42',
        'A green rail at the top carries ten teal dots labelled 3, 7, 11, 15, 19, 23, 27, 31, 35 and 39. Amber bracket lines beneath the rail pair the first term with the last, the second with the second-last, and so on, each labelled 42. Below, a bar chart of ten bars with heights proportional to the running sums 3, 10, 21, 36, 55, 78, 105, 136, 171 and 210, the last bar orange with a halo reading the terminal sum 210. Footnotes state that the accumulator spends nine additions on ten terms and that the fold runs five pair-sums of 42.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The AP pairing — 5 pair-sums of 42 give 210',
      statement: 'Claim: the accumulator’s total on the progression 3, 7, 11, …, 39 — ten terms — is 210, and the pairing machine reproduces that total in five pair-sums.',
      steps: [
        {
          label: 'Split the rail',
          formula: '3,\; 7,\; 11,\; \\ldots,\; 39 \\quad (10 \\text{ terms, common difference } 4)',
          explanation: 'The progression is chapter 1’s ground: first term 3, last term 39, ten terms in arithmetic step — the register the accumulator walked in nine additions.',
        },
        {
          label: 'Fold the list',
          formula: '(3+39),\; (7+35),\; (11+31),\; (15+27),\; (19+23)',
          explanation: 'Pair the first term with the last, the second with the second-last, and so on: five pairs, because ten terms halve into five pairings with no term left over.',
        },
        {
          label: 'Every pair sums alike',
          formula: '3+39 \;=\; 7+35 \;=\; 11+31 \;=\; 15+27 \;=\; 19+23 \;=\; 42',
          explanation: 'Walking in from both ends, one term gains 4 while its partner loses 4, so every pair sums to first + last = 3 + 39 = 42 — the pair-sum is invariant, exactly as 101 was invariant in Gauss’s columns.',
        },
        {
          label: 'Count the pairs',
          formula: '\\text{pairs} = \\tfrac{n}{2} = \\tfrac{10}{2} = 5',
          explanation: 'An even number of terms folds perfectly: ten terms make five pairs. (An odd count would leave the middle term alone — the odd case is an exercise below.)',
        },
        {
          label: 'Multiply',
          formula: '5 \\times 42 = 210',
          explanation: 'Five pair-sums of 42 give 210 — the value the accumulator reached after nine additions, reached here by five additions and one multiplication. The engine pinned both routes before this prose existed.',
        },
      ],
      result: 'The accumulator’s total is 210, and the pairing machine reproduces it as 5 pair-sums of 42: n/2 pair-additions against the accumulator’s n − 1 — the first machine-beats-machine census of the chapter.',
    },
    {
      kind: 'para',
      text: 'The pairing deserves its own algorithm block, because it is a genuine machine — the one the story credits to the boy Gauss, and the one chapter 1 told exactly once (Continuous versus Discrete, the historical callout: Brunswick, the teacher, the near-instant 5050) and promised never to retell. What is new here is not the anecdote but the OBJECT: the pairing is now a precise procedure — fold the register, add each column, multiply by the number of columns — and an object can be counted. At n = 100 the machine performs 50 pair-sums, every column summing to 101, and hands over 50 × 101 = 5050. Set beside the accumulator’s 99 additions, the pairing’s census is n/2 pair-additions — HALF the work, on the same register, for the same answer. And the closed formula n(n+1)/2 — read n, add one, multiply, halve — goes further still: a fixed handful of operations whose count does not grow with n at all. Three machines, one answer, three different censuses: that comparison — the count as a function of the input — is the door to lesson 2.2, and the next section walks through it carrying a stopwatch made of integers.',
    },
    {
      kind: 'algorithm',
      title: 'The Gauss pairing — the fold that halves the work',
      lines: [
        { code: 'GIVEN the register 1, 2, 3, …, n (n even)', note: 'the first n whole numbers — the pinned run is n = 100' },
        { code: 'SET sum ← 0', note: 'the total starts empty' },
        { code: 'FOR i FROM 1 TO n/2:', note: 'n/2 pairings — half the register’s length' },
        { code: '    SET sum ← sum + (i + (n + 1 − i))', note: 'column i pairs the i-th term from the front with the i-th from the back — every column sums to n + 1' },
        { code: 'RETURN sum', note: 'the shortcut reads it at once: sum = (n/2) × (n + 1)' },
      ],
      note: 'At n = 100: 50 pair-sums, each 101, so 50 × 101 = 5050 — against the accumulator’s 99 additions. The pairing halves the additions; the closed formula n(n+1)/2 removes them — 2.2’s opening exhibit.',
    },
    {
      kind: 'figure',
      caption: 'The Gauss pairing drawn as the fold: the forward column 1, 2, 3, …, 50 on the left, the reverse column 100, 99, 98, …, 51 on the right, and fifty amber connectors between them — the first and last pairings labelled (1 above 100, 2 above 99, 3 above 98, 5 above 96, and mirrored at the bottom 46 above 55, 48 above 53, 50 above 51), the three 101 badges marking the invariant, and the middle band carrying the forty unlabelled pairings, every one of them 101. The verdict panel reads 50 pair-sums × 101 = 5050 — the same total the accumulator would take 99 additions to build. This is the machine chapter 1 told as a story and this chapter finally writes as an object.',
      svg: dm201F5(
        'The Gauss pairing: the forward column 1 to 50 beside the reverse column 100 down to 51, fifty amber connectors each summing to 101, and the verdict 50 pair-sums times 101 equals 5050',
        'Two labelled columns flank fifty horizontal amber lines: the left column lists 1, 3, 5 and other forward terms, the right column lists 100, 98, 96 and other reverse terms, with a central band noting the forty middle pairings each summing to 101, and three halo badges reading 101 on the first, middle and last lines. A verdict panel reads 50 pair-sums times 101 equals 5050, the same total the accumulator would take 99 additions to build, and a footnote describes the fold: write the sum forwards, write it reversed underneath, read the columns.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 3 — three machines, one total, three censuses',
      steps: [
        'Price the accumulator on 1 + 2 + ⋯ + 100: one addition per term after the first — 99 = n − 1 additions, a count that grows with n.',
        'Price the pairing: fifty columns, each summed to 101 — 50 = n/2 pair-sums, then one multiplication, 50 × 101.',
        'Price the closed formula n(n+1)/2: read n, add one, multiply, halve — a fixed handful of operations whose count does not grow at all.',
        'Check that all three agree: 5050, by three different censuses — 99 additions, 50 pair-sums plus a multiplication, and a fixed handful.',
      ],
      answer: '5050 by all three machines, at costs 99, 50 + 1, and a fixed handful — the count is a property of the MACHINE, not of the sum; “which machine” is the whole subject of 2.2 and 2.3.',
    },

    /* -------------------------------------------------------------- */
    /* 4. counting steps, not seconds                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Counting Steps, Not Seconds' },
    {
      kind: 'para',
      text: 'How fast is an algorithm? The question as usually asked has a wrong answer built into its grammar, and the wrong answer is “seconds”. A second is a DURATION — a measurement, continuous, read through an instrument — and its reading depends on the shop: this processor, this clock speed, this weather over the data centre. Continuous versus Discrete spent a whole lesson on quantities like that, and the referee BETWEEN applies to a duration exactly as it applied to 24.7 °C. The house answer counts instead: a STEP is one execution of one construct — one comparison, one assignment, one addition, one halving — and the step census is a COUNT: 4, 6, 50, integers the way integers are, with nothing between 4 and 5 and no instrument in sight. Counting steps instead of measuring seconds buys the one property a science of algorithms needs: machine independence. Six comparisons is six comparisons on a supercomputer, a pocket calculator and a pencil — the count belongs to the MACHINE, not to the shop that runs it. This section takes the census of the four machines the lesson has built, on the registers the engine pinned.',
    },
    {
      kind: 'table',
      caption: 'The step census — six engine-pinned runs, three machines, every count honest. Read the columns left to right: the machine, the pinned run it executed, the count it spent, and the count as a function of the input size n — the column this whole chapter grows from. The three search rows are the same machine on three targets: a lucky hit (4), the worst present case (6 = n), and the absent case (6 = n again — absence cannot be certified early). The maximum and accumulator rows share the n − 1 census because both start free at the first entry; the pairing row halves the work again. The counts are census objects — integers with nothing between them — and the last column is where 2.2 begins.',
      head: ['machine', 'the pinned run', 'the count', 'the census as a function of n'],
      rows: [
        ['linear search — the 41', '[17, 23, 8, 41, 15, 29], hit at position 4', '4 comparisons', 'a hit at position p costs p'],
        ['linear search — the 29', 'hit at the LAST position, 6', '6 comparisons', 'worst present case: n'],
        ['linear search — the 99', 'absent — register exhausted, not-found', '6 comparisons', 'absent case: n'],
        ['the maximum', '[7, 12, 3, 19, 8], story 7 → 12 → 12 → 19 → 19', '4 comparisons, final 19', 'n − 1'],
        ['the accumulator', '3, 7, 11, …, 39 — ten terms', '9 additions, total 210', 'n − 1 additions'],
        ['the Gauss pairing', '1 + 2 + ⋯ + 100, fifty columns', '50 pair-sums of 101, so 5050', 'n/2 pair-sums'],
      ],
    },
    {
      kind: 'para',
      text: 'Now read the last column slowly, because it is the birth certificate of the whole discipline. Each count is a FUNCTION OF THE INPUT SIZE n. The search’s worst present case costs n — six comparisons on a six-entry register, a hundred on a hundred-entry, a million on a million-entry: double the register and the work doubles. Absence costs n too, for the structural reason the trace showed: no early exit exists for a miss. The maximum costs n − 1 — the first read is free and every later entry fights once — and the accumulator the same, n − 1 additions, for the same reason. The pairing costs n/2 pair-sums: half the accumulator’s work on the same register, a constant-factor improvement the closed formula then abolishes altogether. And with the functions named, the real question appears: WHICH FUNCTION WINS AS n GROWS? At n = 6 the search’s 6 and the pairing’s 3 are neighbours; at n = 100 the pairing’s 50 stands against the accumulator’s 99; at n = 1,000,000 the comparisons are 999,999 against 500,000 — the gap widens with n, and ranking the gap-curves is a mathematics of its own. That mathematics is the very next lesson: 2.2, The Growth of Functions: Big-O and Its Kin — the growth machine. Its sequel, 2.3, The Complexity Census, hangs every machine in this book on one wall of eight rungs and names the wall’s two unclimbable steps. This lesson’s four machines all sit on the same rung — the straight-line rung — and the next section builds the first machine that does not.',
    },
    {
      kind: 'figure',
      caption: 'The step census as a picture — three panels, side by side, every dot a spent step. Left, LINEAR SEARCH: six orange dots — the six comparisons of the worst present hunt (the last-placed 29) — with the count badge 6 and the red note that the absent 99 costs 6 too; the census chip reads f(n) = n. Middle, MAXIMUM: four teal dots for the tournament’s four comparisons on [7, 12, 3, 19, 8], badge 4, final maximum 19; the chip reads f(n) = n − 1. Right, GAUSS PAIRING: the fifty pair-sums as a 10 × 5 grid of amber dots — fifty steps drawn honestly — badge 50, each column 101, so 5050; the chip reads f(n) = n/2. The footnotes carry the law: the counts are functions of the input size n, and 2.2 owns the growth question they raise.',
      svg: dm201F8(
        'The step census side by side: six comparison dots for linear search, four for the maximum, and a fifty-dot grid for the Gauss pairing, each with its count badge and its census as a function of n',
        'Three tinted panels. The left panel, linear search, shows six orange dots with a badge 6, the label 6 = n comparisons and a note that the absent target costs 6 too. The middle panel, maximum, shows four teal dots with a badge 4, the label 4 = n minus 1 comparisons and final maximum 19. The right panel, Gauss pairing, shows a grid of fifty small amber dots in ten columns of five with a badge 50, the label 50 = n/2 pair-sums and each 101, so 5050. Beneath the panels, three chips read f of n equals n, f of n equals n minus 1, and f of n equals n over 2, and footnotes state that the counts are functions of the input size and that steps, unlike seconds, belong to the mathematics.',
      ),
    },
    {
      kind: 'para',
      text: 'The census habit is now installed, and it is the idiom the rest of this book speaks. Every machine this chapter meets will be asked the same three questions, in the same order: WHAT does it return (the trace), HOW MANY steps does it spend (the census), and HOW does that count grow with the input (the growth — 2.2’s ground, then 2.3’s wall). The formula cards at the end of this lesson carry the four censuses as revision laws — the search’s n, the maximum’s n − 1, the accumulator’s n − 1 additions, the pairing’s n/2 — and the exercise ladder drills them in the GATE CS register, where “how many comparisons” is asked as a number to be computed, not a phenomenon to be described. One register of machines remains, and it is the strangest and most consequential of the lot: the machine that does not walk its input but HALVES it — the register shrinking by half at every step, so that the step count grows not with n but with its logarithm. To a hundred-entry register that difference is invisible; to a million-entry register it is the difference between a million steps and twenty. That machine is where the section turns.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the halving idea — and the honest halting question            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Halving Idea' },
    {
      kind: 'para',
      text: 'Every machine so far is a WALKER: it pays one step per entry, and its census grows in a straight line with n. This section builds the first machine of a different animal — one that does not walk its input but HALVES it, so that each step cuts the problem down by half and the census grows with the logarithm of n instead of n itself. The simplest specimen is barely a machine at all: take a number and halve it until it reaches 1. Run it on 64: 64 → 32 → 16 → 8 → 4 → 2 → 1 — six steps, and the count is no accident: 2⁶ = 64 exactly, so log₂ 64 = 6, and every division along the way is exact, no remainder ever wasted. Run it on 16: 16 → 8 → 4 → 2 → 1 — four steps = log₂ 16, since 2⁴ = 16. The law hiding in the two runs is the entire miracle of the logarithmic family: DOUBLING THE INPUT ADDS ONE STEP. From 16 to 32 to 64 the register doubles and doubles, and the machine’s cost climbs 4, 5, 6 — a staircase, not a slope. The walker that costs a million steps on a million entries will, when its input merely halves, cost twenty.',
    },
    {
      kind: 'algorithm',
      title: 'The halving loop — shrink until it disappears',
      lines: [
        { code: 'GIVEN a positive integer x', note: 'a single input — the size to shrink' },
        { code: 'WHILE x ≠ 1:', note: 'the loop the whole machine lives in — and the loop the finiteness clause asks about' },
        { code: '    SET x ← ⌊x/2⌋', note: 'halve and keep the whole part: 64 → 32 → 16 → ⋯ — one step' },
        { code: 'RETURN 1', note: 'reached in log₂ x steps when x is a power of two — six from 64, four from 16' },
      ],
      note: 'On 64: the chain 64 → 32 → 16 → 8 → 4 → 2 → 1 — 6 steps = log₂ 64, every division exact. On 16: 4 = log₂ 16. The census grows with the LOGARITHM of the input: doubling the input adds one step.',
    },
    {
      kind: 'para',
      text: 'Now the chain the pin engine actually pinned — and the detail that makes it interesting. Halve 100 by the straight floor rule and the run is 100 → 50 → 25 → 12 → 6 → 3 → 1: six steps = ⌊log₂ 100⌋, since 2⁶ = 64 ≤ 100 < 128 = 2⁷. But suppose each split KEEPS THE LARGER HALF — the rule a search obeys when it discards half the register and keeps the side where the target might still live: then 25 keeps 13 rather than 12, 13 keeps 7, 7 keeps 4, and the chain reads 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1 — SEVEN halvings = ⌈log₂ 100⌉. That ceiling chain is the engine-pinned teaser of binary search, the machine that owns this chapter’s second act: lesson 2.3, The Complexity Census, writes binary search as a formal object and proves its probe census — twenty probes worst case on a million sorted items, against the linear walk’s million. Figure F6 draws both chains; the derivation beneath prices the ceiling exactly.',
    },
    {
      kind: 'figure',
      caption: 'The halving idea, drawn as two chains. Above the divider, the HALVING LOOP ON 64 — the chain 64 → 32 → 16 → 8 → 4 → 2 → 1 as seven chips joined by teal ÷2 arrows, the verdict halo reading six steps = log₂ 64 (2⁶ = 64 exactly, no step ever wasted). Below, THE CEILING CHAIN ON 100 — 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1 as eight chips joined by orange arrows, each arrow labelled ÷2 where the split is exact and ÷2 ↑ in red where the larger half is kept (25 → 13, 13 → 7, 7 → 4), the step badges 1 through 7 beneath the arrows, and the verdict seven halvings = ⌈log₂ 100⌉. The footnotes carry the small case 16 → 4 = log₂ 16, the floor-versus-ceiling contrast on 100 (6 against 7), and the census headline: the linear walk costs n, the halving machine ⌈log₂ n⌉ — a million versus twenty at a million entries.',
      svg: dm201F6(
        'The halving idea: the 64 chain 64 to 32 to 16 to 8 to 4 to 2 to 1 in six exact steps above, and the 100 ceiling chain 100 to 50 to 25 to 13 to 7 to 4 to 2 to 1 in seven steps below',
        'Two horizontal chains of numbered chips. The upper chain shows 64, 32, 16, 8, 4, 2 and 1 joined by teal arrows labelled halve, with a halo reading six steps equals log base 2 of 64, since 2 to the 6 is 64 exactly. The lower chain shows 100, 50, 25, 13, 7, 4, 2 and 1 joined by orange arrows, three of them marked in red as keep the larger half, with step badges 1 through 7 under the arrows and a halo reading seven halvings equals the ceiling of log base 2 of 100. Footnotes state the small case 16 taking 4 steps, the floor chain on 100 taking 6, and the contrast of n against the logarithm — a million versus twenty at a million entries.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The halving bound — the ceiling chain takes exactly ⌈log₂ n⌉ steps',
      statement: 'Claim: the ceiling-halving chain n → ⌈n/2⌉ → ⌈n/4⌉ → ⋯ reaches 1 in exactly ⌈log₂ n⌉ steps — witnessed at 16 (4 steps), 64 (6) and 100 (7).',
      steps: [
        {
          label: 'The ceiling identity',
          formula: '\\left\\lceil \\frac{\\lceil n/2 \\rceil}{2} \\right\\rceil = \\left\\lceil \\frac{n}{4} \\right\\rceil',
          explanation: 'Ceilings compose under division: check at n = 25 — ⌈25/2⌉ = 13, then ⌈13/2⌉ = 7, and ⌈25/4⌉ = ⌈6.25⌉ = 7. Both parities behave, so the identity holds for every n, and it is the load-bearing step of the whole count.',
        },
        {
          label: 'After k steps',
          formula: '\\text{value}_k = \\left\\lceil \\frac{n}{2^{k}} \\right\\rceil',
          explanation: 'By the identity, iterating the ceiling-halving k times leaves exactly ⌈n/2ᵏ⌉ — check the pinned chain: ⌈100/2⌉ = 50, ⌈100/4⌉ = 25, ⌈100/8⌉ = 13, ⌈100/16⌉ = 7, ⌈100/32⌉ = 4, ⌈100/64⌉ = 2, ⌈100/128⌉ = 1.',
        },
        {
          label: 'The chain reaches 1',
          formula: '\\left\\lceil \\frac{n}{2^{k}} \\right\\rceil = 1 \;\\Longleftrightarrow\; 2^{k} \\ge n',
          explanation: 'A ceiling equals 1 exactly when the quantity underneath is at most 1 (and still positive) — so the chain halts at 1 precisely when 2ᵏ has grown to cover n.',
        },
        {
          label: 'Count the least k',
          formula: 'k \;=\; \\lceil \\log_2 n \\rceil',
          explanation: 'The least k with 2ᵏ ≥ n is the ceiling of log₂ n — the three witnesses: 16 → 4 (2⁴ = 16 exact), 64 → 6 (2⁶ = 64), 100 → 7 (2⁶ = 64 < 100 ≤ 128 = 2⁷).',
        },
        {
          label: 'Where the ceiling is earned',
          formula: '16 \\to 4 \\text{ steps}, \\qquad 17 \\to 5, \\qquad 100 \\to 7',
          explanation: 'At a power of two the count is exact and the ceiling equals the floor; the moment n passes 2ᵏ, one more halving is owed — 16 costs 4 but 17 costs 5, and 100 sits between 64 and 128, so 7.',
        },
      ],
      result: 'The ceiling-halving chain reaches 1 in exactly ⌈log₂ n⌉ steps: 16 → 4, 64 → 6, 100 → 7 — the logarithmic census, pinned here as the teaser 2.3’s binary search will own as its probe machine.',
    },
    {
      kind: 'table',
      caption: 'The halving census — four chains, every count engine-verified, the law in the last column. Read the 16 and 17 rows together: they are the whole ceiling story in two lines — the power of two 16 costs 4 exact halvings, and one single extra element past the boundary costs a fifth, because 2⁴ = 16 < 17 ≤ 32 = 2⁵. The 64 row is the pinned floor loop; the 100 row is the pinned ceiling chain, the binary-search teaser this lesson plants and 2.3 owns.',
      head: ['input n', 'the chain', 'halvings', 'the law'],
      rows: [
        ['16', '16 → 8 → 4 → 2 → 1', '4', 'log₂ 16 = 4 — exact, a power of two'],
        ['17', '17 → 9 → 5 → 3 → 2 → 1', '5', '⌈log₂ 17⌉ = 5 — one element past 16 buys one step'],
        ['64', '64 → 32 → 16 → 8 → 4 → 2 → 1', '6', 'log₂ 64 = 6 — the pinned halving loop'],
        ['100', '100 → 50 → 25 → 13 → 7 → 4 → 2 → 1', '7', '⌈log₂ 100⌉ = 7 — the ceiling earned, the 2.3 teaser'],
      ],
    },
    {
      kind: 'para',
      text: 'The halving idea has a shadow, and this lesson would be lying by omission to leave it out. Consider the most innocent-looking rule in this whole book: if a number is even, halve it; if it is odd, triple it and add one; repeat until you reach 1. That is the COLLATZ process, and on the start 6 it runs: 6 is even → 3; 3 is odd → 10; 10 is even → 5; 5 is odd → 16; and from 16 the arithmetic is a power of two, so the rest is the cascade 16 → 8 → 4 → 2 → 1. The whole path is [6, 3, 10, 5, 16, 8, 4, 2, 1] — nine values, eight steps, halting at 1. Every step is precise, every step is basic, the start is given and the answer is returned. And yet the fifth property — finiteness, for EVERY start — is not known to hold: after a century of trying, no one has proved that every Collatz path reaches 1. The process passes four of the five clauses on inspection; the fifth is a live mathematical question, and the lesson writes it down as such.',
    },
    {
      kind: 'algorithm',
      title: 'The Collatz process — precise, effective, halting unproven',
      lines: [
        { code: 'GIVEN a positive integer x', note: 'the start — 6 in the pinned run' },
        { code: 'WHILE x ≠ 1:', note: 'the loop nobody has proved finite — read this line twice' },
        { code: '    IF x is even: SET x ← x/2', note: 'the even step: halve — 6 → 3, 10 → 5, 16 → 8' },
        { code: '    ELSE: SET x ← 3x + 1', note: 'the odd step: grow — 3 → 10, 5 → 16' },
        { code: 'RETURN 1', note: 'halted — IF the loop ever ends' },
      ],
      note: 'On 6: the path [6, 3, 10, 5, 16, 8, 4, 2, 1] in 8 steps, halting at 1 — the engine pinned every value. Whether every start halts is the open Collatz question: precise, effective, and not known to be finite — the five properties are not free gifts.',
    },
    {
      kind: 'figure',
      caption: 'The Collatz path of 6, drawn as the eight-step arc: the values 6, 3, 10, 5, 16, 8, 4, 2, 1 plotted at true relative heights (the peak 16 ringed in orange and set in amber, the cascade descending to 1 at the right), every move an arrow — teal ÷2 for the six even steps, orange 3x+1 for the two odd steps (3 → 10 and 5 → 16). Beneath the plot the amber bracket marks the power-of-two tail — 16 → 8 → 4 → 2 → 1, four exact halvings, the halt forced — and the eight step chips carry the parity of each move in order. The verdict: HALTS at 1 in 8 steps; the footnote carries the honest limit, named to the Mathematical Logic book’s computability chapter.',
      svg: dm201F7(
        'The Collatz path of 6 as an arc: 6 to 3 to 10 to 5 to 16 to 8 to 4 to 2 to 1, with even halving moves in teal, odd tripling moves in orange, the peak 16 ringed, and the power-of-two tail bracketed',
        'Nine dots at heights proportional to the values 6, 3, 10, 5, 16, 8, 4, 2 and 1, joined left to right by arrows: teal arrows labelled halve for the even moves, orange arrows labelled 3x plus 1 for the two odd moves. The peak dot 16 is amber and ringed in orange, with a note calling it a power of two. A dashed amber bracket beneath the final five dots marks the tail 16 to 8 to 4 to 2 to 1 as four exact halvings with the halt forced. Eight chips below label the eight steps with their operations, a verdict reads that the path halts at 1 in 8 steps, and a footnote states that no proof is known that every start halts, naming the Mathematical Logic book’s computability chapter.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The honest limit — halting is a question, not a clause',
      text: 'Run the five-property census on the Collatz process and watch it pass four clauses cleanly: input (the start), output (1, if reached), definiteness (the two steps are perfectly precise) and effectiveness (halving and tripling-and-adding are basic). The fifth — finiteness, on every input — is exactly what nobody knows: every start ever tested, up into the hundreds of digits, has halted, and no proof exists that every start must. That is not a scandal; it is a boundary marker, and discrete mathematics draws it honestly. One question up the slope is provably beyond every algorithm: the HALTING PROBLEM — deciding, for every program, whether it halts — whose undecidability is a theorem of computability, owned by the Mathematical Logic book on the logic shelf and named here, not duplicated. What this lesson can honestly certify: the path of 6 halts, in 8 steps, because it reaches the power of two 16, and from a power of two the tail 16 → 8 → 4 → 2 → 1 is forced — an argument the Level 6 exercise makes general. What no one can yet certify: that every start reaches a power of two. The census teaches humility along with the counting.',
    },
    {
      kind: 'para',
      text: 'Step back and price the two families the section has built. The WALKERS — search, maximum, accumulator, pairing — cost n, n − 1 or n/2 steps: counts that grow in a straight line, doubling when the input doubles. The HALVER costs ⌈log₂ n⌉: at n = 100 it spends 7 steps against the walker’s 100; at n = 1,000,000 it spends 20 against a million — the gap between the families is not a constant but a widening canyon, and the entire discipline of algorithm analysis exists in that canyon. Lesson 2.2 builds the instrument that measures such gaps honestly — the growth machine, with its certificates O, Ω and Θ; lesson 2.3 runs the census of the whole bestiary and mounts the eight canonical growth rates on one wall. This lesson’s duty was the foundations: the algorithm as an object, the notation that writes it, the trace that runs it, and the census that counts it. One section remains — the register in which all of it is examined.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape — the register and the arc                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape' },
    {
      kind: 'para',
      text: 'The register this book trains you for is two-voiced, and both voices examine this lesson’s numbers. The UNIVERSITY COURSE — the first discrete mathematics course of a computer science degree, taught worldwide on the Rosen scope — asks for working fluency: write the algorithm, trace the fragment, count the comparisons, prove the loop halts, with full working shown. GATE CS — the graduate examination for computer science, the most examined discrete syllabus there is — asks the same material in multiple-choice costume, where the trap options are engineered from exactly the errors this lesson has priced: the off-by-one that forgets the hit comparison, the miscount that charges for the first read, the sign flip that counts the wrong entries, the floor confused with the ceiling, the overclaim that the open Collatz question is settled. Three question species dominate, in both voices: TRACE the pseudocode and report the output; COUNT the steps a machine spends on a pinned register; SETTLE the halting question — does this loop end, and in how many steps? The callout lists the five costumes; the two illustrations run them at full length; the fifteen exercises drill them at six levels, the L4 and L5 rows labelled exam-style in that register — never as real past-paper questions, which this book does not reproduce.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The five costumes, every number engine-pinned',
      text: '(1) THE TRACE: a pseudocode fragment walks a pinned register — count the entries below a bound, sum the selected, tally the hits — and the distractors are off-by-ones and sign flips. (2) THE COMPARISON CENSUS: how many comparisons does the hunt cost — the 41 at position 4 costs 4; the last-placed 29 costs 6 = n, the worst present case; the absent 99 costs 6 too, because absence cannot be certified early. (3) THE CHAMPION STORY: run the maximum on [7, 12, 3, 19, 8] — the story 7 → 12 → 12 → 19 → 19 in 4 = n − 1 comparisons, final maximum 19; the distractors misdate a crowning or charge a comparison for the first read. (4) THE HALVING CENSUS: 64 halves to 1 in 6 = log₂ 64 steps, 16 in 4 = log₂ 16, and 100 keeps the larger half in 7 = ⌈log₂ 100⌉; the distractors swap floor for ceiling or count values instead of steps. (5) THE HALTING QUESTION: the Collatz path of 6 — [6, 3, 10, 5, 16, 8, 4, 2, 1] — halts in 8 steps, and the honest distractor is the overclaim that every start is known to halt. In the GATE register all five arrive as options; in the university course as working problems — the same mathematics wearing two coats.',
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the GATE trace, run line by line',
      steps: [
        'Take the fragment: SET s ← 0; FOR i FROM 1 TO 4: SET s ← s + i × i; RETURN s — a counted loop and one accumulator line.',
        'Become the machine: pass 1: s ← 0 + 1 × 1 = 1; pass 2: s ← 1 + 2 × 2 = 5; pass 3: s ← 5 + 3 × 3 = 14; pass 4: s ← 14 + 4 × 4 = 30.',
        'End of the loop: i has run 1, 2, 3, 4 exactly, and RETURN hands back s — never execute what the fragment should have said, only what it says.',
        'Price the census: four passes, one multiplication and one addition per pass — eight arithmetic steps and four assignments, all counted before the return.',
      ],
      answer: 'RETURN 30 — the running sum of the first four squares, 1 + 4 + 9 + 16 = 30, traced in four counted passes with the loop ending on schedule.',
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the step-count and halting dossier',
      steps: [
        'Count the hunts: the 41 sits at position 4, so the hit costs 4 comparisons; the last-placed 29 costs 6 = n — the worst present case; the absent 99 costs 6 too, and only the exhausted register certifies it.',
        'Count the crown: on [7, 12, 3, 19, 8] the tournament spends 4 = n − 1 comparisons and returns 19 — the first read free, every later entry fighting once.',
        'Count the halvings: 64 halves to 1 in 6 = log₂ 64 steps, 16 in 4 = log₂ 16, and the ceiling chain on 100 keeps the larger half in 7 = ⌈log₂ 100⌉.',
        'Settle the halting: the Collatz path of 6 is [6, 3, 10, 5, 16, 8, 4, 2, 1] — it halts in 8 steps; what is NOT known is whether every start halts.',
      ],
      answer: '4, 6 and 6 comparisons for the three hunts; 4 comparisons, final maximum 19; 6, 4 and 7 halvings; the path of 6 halts in 8 steps — with the open question stated honestly.',
    },
    {
      kind: 'para',
      text: 'The chapter’s arc, named once so it is never a surprise. Lesson 2.2, The Growth of Functions: Big-O and Its Kin, builds the instrument this lesson’s census table demands — the comparison of step counts as n grows, with the certificates O, Ω and Θ pinning a machine between constant multiples of a reference curve, and the leading term doing almost all the talking. Lesson 2.3, The Complexity Census, runs the instrument over the whole bestiary — the eight canonical growth rates from the constant floor to the factorial wall — writes binary search as a formal object at last, and prices the wall in days and years: 2⁵⁰ operations at one per nanosecond is about thirteen days, and 2⁶⁰ is about thirty-six and a half years. Beyond the chapter, the arc continues on the rails chapter 1 named: chapter 3 industrialises the proof methods — induction above all, the machine that will prove termination claims this chapter only checks — and the counting chapters take the censuses to depth, with Combinatorics owning the full listing machinery and the Data Structures book on the computer-science shelf owning the implementations. This lesson laid the foundations: the object, the notation, the trace, the count, and the honest halting question. The quiz and the ladder below are its toll.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [0, 1, 4, 1, 2] — PINNED, exact 01412)                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Which statement is the statute: what an algorithm is, and the census it must pass?',
          options: [
            'a finite sequence of precise instructions, receiving zero or more inputs and returning at least one output, that passes all five properties — input, output, definiteness, finiteness, effectiveness',
            'any list of suggestions that usually produces a result — the five properties are aspirations, and passing most of them is enough',
            'a program written in a specific programming language — its value and its step count depend on the machine it runs on',
            'a finite sequence of steps that need not be effective, because effectiveness is the hardware’s business, not the algorithm’s',
            'any procedure that promises a value, whether or not it halts — the return clause alone makes it an algorithm',
          ],
          answer: 0,
          explain: 'The statute: an algorithm is a finite sequence of precise instructions that takes inputs, returns outputs, and passes the five-property census — input, output, definiteness, finiteness, effectiveness — option (a), and Figure F1 draws the gate it guards. Option (b) prices the census as a suggestion: it is pass-or-fail, per clause, with no partial credit — the recipe fails definiteness outright, and one failed clause is enough. Option (c) has the dependence backwards: pseudocode is language-independent and machine-independent by design, and the step COUNT belongs to the machine, not to the shop that runs it — that independence is the entire scientific value of counting steps. Option (d) outsources effectiveness to hardware, but the clause demands steps basic enough to be done exactly with pencil and paper — "use the exact decimal expansion of π" fails on every machine ever built. Option (e) forgets that an endless loop never delivers its promise: finiteness is a clause of the definition, not a bonus feature.',
        },
        {
          q: 'The register is [17, 23, 8, 41, 15, 29]. How many comparisons does linear search spend to find 41, and where?',
          options: [
            'position 3, 3 comparisons — the register is numbered from 0',
            'position 4, 4 comparisons — one probe per position until the hit',
            'position 4, 5 comparisons — the hit must be confirmed by a second comparison',
            'position 5, 4 comparisons — the first comparison is free, so the hit lands one later',
            'position 6, 6 comparisons — every search must scan the whole register',
          ],
          answer: 1,
          explain: 'Trace the hunt: 17 ≠ 41 (comparison 1, miss), 23 ≠ 41 (2, miss), 8 ≠ 41 (3, miss), then a[4] = 41 — comparison 4, HIT, and the machine RETURNs 4 at once — option (b). Option (a) misnumbers the register and miscounts the probes: positions here run 1 to 6, and three probes only reach the 8. Option (c) double-charges the hit: the equality test IS the hit — the machine stops the moment it succeeds, and no confirmation pass exists. Option (d) invents a free comparison: the free read belongs to the MAXIMUM’s first champion, not to the search’s first probe — every probe, hit or miss, costs one. Option (e) confuses the hit with the absent case: early exit is exactly what a hit buys — the full six comparisons belong to the last-placed 29 (the worst present case) and to the absent 99.',
        },
        {
          q: 'Run the maximum finder on [7, 12, 3, 19, 8]. What is the champion’s story, the comparison count, and the final maximum?',
          options: [
            '7 → 12 → 19 → 19 → 19 in 5 = n comparisons — every later entry beats the champion',
            '7 → 12 → 12 → 12 → 19 in 4 comparisons — the champion only updates on the last read',
            '12 → 19 → 19 → 25 → 25 in 4 = n − 1 comparisons, final maximum 25',
            '7 → 12 → 12 → 19 → 19 in 5 = n comparisons — the first read costs one too, final maximum 19',
            '7 → 12 → 12 → 19 → 19 in 4 = n − 1 comparisons, final maximum 19',
          ],
          answer: 4,
          explain: 'Run the tournament: champion ← 7 (the first read free); 12 > 7 crowns 12; 3 < 12 holds 12; 19 > 12 crowns 19; 8 < 19 holds 19 — the story 7 → 12 → 12 → 19 → 19, four comparisons = n − 1, final maximum 19: option (e). Option (a) lets the losers win: 3 never beats 12 and 8 never beats 19 — the champion updates only on victory, and it also overcharges by counting the free first read. Option (b) misdates the second crowning: 19 arrives on the fourth read, not the fifth, and the story must show 19 twice. Option (c) runs the right census on the wrong register — 12 → 19 → 19 → 25 → 25 belongs to [12, 19, 7, 25, 21], the exercise register, not the pinned one. Option (d) charges a comparison for the first read: the crown enters the ring free, which is precisely why the census is n − 1 and not n.',
        },
        {
          q: 'The halving loop runs SET x ← ⌊x/2⌋ while x ≠ 1, starting from 64. Does it halt, and in how many steps?',
          options: [
            'it halts in 5 steps — the machine quarters at each pass',
            'it halts in 6 steps — 64 → 32 → 16 → 8 → 4 → 2 → 1, and log₂ 64 = 6',
            'it halts in 7 steps — 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1',
            'it halts in 64 steps — one halving per unit of input',
            'it never halts — halving a positive integer never reaches 1',
          ],
          answer: 1,
          explain: 'The chain is 64 → 32 → 16 → 8 → 4 → 2 → 1 — six arrows — and since 2⁶ = 64 exactly, log₂ 64 = 6: option (b), the engine-pinned count. Option (a) quarters instead of halves: the instruction divides by 2 each pass, so the chain loses half its size per step, not three quarters. Option (c) is a different machine on a different input — the CEILING chain on 100, which keeps the larger half and takes 7 = ⌈log₂ 100⌉ steps; on 64 that ceiling rule takes 6 too, every division being exact at a power of two. Option (d) counts the input’s VALUE instead of the steps SPENT — the whole point of the census is that the two live on different scales. Option (e) forgets the floor: a positive integer halves down to 1 (64 → 32 → ⋯ → 1), and at 1 the loop’s condition x ≠ 1 fails, so the run stops — halting here is a fact of arithmetic, not a hope.',
        },
        {
          q: 'Which is the Collatz path of 6 — the values it visits, and the step count to halt?',
          options: [
            '[6, 12, 24, 48, …] — the rule doubles even numbers',
            '[6, 3, 10, 5, 16, 8, 4, 2, 1] in 7 steps — the right values, miscounted',
            '[6, 3, 10, 5, 16, 8, 4, 2, 1] in 8 steps — halting at 1',
            '[6, 3, 10, 5, 15, 16, 8, 4, 2, 1] in 9 steps — the odd rule is 3x',
            'no path is known — the Collatz question is open, so even 6’s fate is unproven',
          ],
          answer: 2,
          explain: 'Run the rule: 6 is even → 3; 3 is odd → 3 × 3 + 1 = 10; 10 is even → 5; 5 is odd → 16; then the power-of-two cascade 16 → 8 → 4 → 2 → 1 — the path [6, 3, 10, 5, 16, 8, 4, 2, 1]: nine values, EIGHT arrows, halted: option (c). Option (a) runs the wrong rule entirely — even numbers halve, odd numbers triple-and-add-one, and nothing ever doubles. Option (b) counts the values instead of the moves: nine values make eight arrows, and the step count is the arrow count. Option (d) drops the +1 from the odd rule: 5 is odd, so it goes to 3 × 5 + 1 = 16, never to 15 — the plus one is not optional, and 15 is odd besides. Option (e) overclaims the open question: what is open is whether EVERY start halts; 6’s path is fully computed, fully pinned, and settles at 1 in eight steps — the honest boundary is drawn per start, and this start is on the settled side of it.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Machine Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Run the five-property census on each instruction list, naming every property that fails. List A: “given three numbers a, b, c — compare a with b and keep the larger, compare that with c and keep the larger, report what survives”. List B: “make good tea — add a pinch of salt, heat until the flavour is right, serve”.',
            solution: [
              'Split the census into its five clauses and test each list clause by clause: input, output, definiteness, finiteness, effectiveness.',
              'Take list A: the inputs (a, b, c) are given; an output (the survivor) is reported; every step is a definite comparison; the run ends after two comparisons; comparisons are basic — all five pass.',
              'Take list B: no quantities are fixed as input and no value is returned — input and output fail at once.',
              'Check the fatal clause: “a pinch” is not a definite quantity and “until the flavour is right” is not a definite test — definiteness fails.',
              'Hence list A is an algorithm and list B is not, though both are instruction lists — the census, not the subject matter, decides.',
            ],
            answer: 'List A passes all five — an algorithm; list B fails input, output and definiteness (its stopping condition is unmeasurable) — a recipe, not an algorithm.',
          },
          {
            q: 'On the register [17, 23, 8, 41, 15, 29], trace linear search for the target 23 and then for the target 15. Report each position found and each comparison count, then state the general law the two runs illustrate.',
            solution: [
              'Run the hunt for 23: probe 17 (comparison 1, miss), probe 23 (comparison 2, hit) — found at position 2 in 2 comparisons.',
              'Run the hunt for 15: probe 17 (1, miss), 23 (2, miss), 8 (3, miss), 41 (4, miss), 15 (5, hit) — position 5 in 5 comparisons.',
              'So, the count of a successful hunt equals the target’s position: a hit at position p costs exactly p comparisons.',
              'Check the law against the pinned extremes: the 41 at position 4 costs 4; the last-placed 29 costs 6 = n; the absent 99 costs 6 as well.',
            ],
            answer: '23 → position 2, 2 comparisons; 15 → position 5, 5 comparisons; the law: a hit at position p costs p comparisons, so the worst present case is n (the last-placed target) and absence costs n too.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Run the maximum finder on the register [12, 19, 7, 25, 21]: write the champion’s story, count the comparisons, and report the final maximum.',
            solution: [
              'Take the first read: champion ← 12 — free, no comparison spent, exactly as the pinned register’s 7 was.',
              'Read 19: 19 > 12, so 19 is crowned — comparison 1.',
              'Read 7: 7 < 19, the challenger loses, the throne holds — comparison 2.',
              'Read 25: 25 > 19, so 25 is crowned — comparison 3.',
              'Read 21: 21 < 25, the last challenger loses — comparison 4; RETURN 25.',
              'Hence the story 12 → 19 → 19 → 25 → 25 in 4 = n − 1 comparisons, final maximum 25.',
            ],
            answer: 'The story 12 → 19 → 19 → 25 → 25 in 4 = n − 1 comparisons; final maximum 25.',
            figures: [
              {
                caption: 'Solved on the figure: the tournament on the new register — five register boxes over the champion cells 12 → 19 → 19 → 25 → 25, the two crownings (19 at compare 1, 25 at compare 3) filled amber, the per-column step notes, and the verdict FINAL MAXIMUM 25 in 4 = n − 1 comparisons.',
                svg: dm201S2(),
              },
            ],
          },
          {
            q: 'Run the accumulator on the progression 5, 10, 15, …, 50: list the running sums, count the additions, and verify the total by the pairing.',
            solution: [
              'Split the progression: ten terms, first 5, common difference 5, last 50.',
              'Run the accumulator: 5; +10 → 15; +15 → 30; +20 → 50; +25 → 75; +30 → 105; +35 → 140; +40 → 180; +45 → 225; +50 → 275 — nine = n − 1 additions.',
              'Check by the fold: 5 + 50 = 55, 10 + 45 = 55, 15 + 40 = 55, 20 + 35 = 55, 25 + 30 = 55 — five pair-sums of 55.',
              'So, 5 × 55 = 275 — the pairing agrees with the accumulator, at half the additions.',
            ],
            answer: 'Running sums 5, 15, 30, 50, 75, 105, 140, 180, 225, 275 — nine additions, total 275; the pairing confirms: 5 pair-sums × 55 = 275.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Hunt the target 99 on the register [17, 23, 8, 41, 15, 29]: trace every probe, state the verdict and its comparison count, and explain why no earlier point could have certified the absence.',
            solution: [
              'Split the hunt: 99 is absent, but the machine cannot know that without evidence — every probe must run.',
              'Trace: 17 ≠ 99 (comparison 1), 23 ≠ 99 (2), 8 ≠ 99 (3), 41 ≠ 99 (4), 15 ≠ 99 (5), 29 ≠ 99 (6) — six misses, the register exhausted.',
              'Now, only exhaustion certifies absence: after five probes, position 6 was still unexamined, and 99 might have lived there — no earlier verdict was honest.',
              'So, the machine returns not-found after exactly 6 = n comparisons — absence costs the full census.',
              'Hence the absent case ties the worst present case: the last-placed 29 also costs 6, and no variant of the search can do better on an unsorted register.',
            ],
            answer: 'All six positions probed, six comparisons spent, verdict not-found returned after 6 = n comparisons — absence cannot be certified before the register is exhausted.',
            figures: [
              {
                caption: 'Solved on the figure: the absent-99 trace — six red miss chips over the register, the verdict panel NOT FOUND (the register exhausted, absence CERTIFIED, after exactly 6 = n comparisons), and the no-early-exit note: after five probes, position 6 remained unexamined.',
                svg: dm201S1(),
              },
            ],
          },
          {
            q: 'Prove that the maximum of n entries cannot be certified with fewer than n − 1 comparisons, and that the tournament attains exactly n − 1 — so the census is exact. Witness the argument on [7, 12, 3, 19, 8].',
            solution: [
              'Split the claim into two bounds: at most n − 1 (the tournament spends one comparison per later element) and at least n − 1 (no comparison-based method whatsoever can spend fewer).',
              'Take the upper bound: the finder compares each element after the first exactly once — n − 1 comparisons on n entries; on [7, 12, 3, 19, 8] that is the story 7 → 12 → 12 → 19 → 19 in 4 comparisons.',
              'Now, the lower bound: any element that never loses a comparison could still be the maximum — its claim is undefeated — so before any verdict is possible, every non-champion must have lost at least once.',
              'Check the arithmetic: each comparison produces at most one loser, and n − 1 elements must lose, so at least n − 1 comparisons are unavoidable — whatever the method.',
              'Hence the census is exactly n − 1: the tournament attains the bound and no comparison-based machine can beat it.',
            ],
            answer: 'Exactly n − 1 comparisons: the tournament spends one per later element, and at least n − 1 are necessary because each comparison eliminates at most one non-champion and all n − 1 non-champions must be eliminated — witnessed 7 → 12 → 12 → 19 → 19 in 4.',
          },
          {
            q: 'Run the pairing on 1 + 2 + ⋯ + 10 and again on 3 + 7 + 11 + ⋯ + 39: count the pair-sums in each, verify both totals, and compare each pairing’s count with its accumulator’s.',
            solution: [
              'Split the first register: 1 pairs with 10, 2 with 9, 3 with 8, 4 with 7, 5 with 6 — five pair-sums, each 11, so 5 × 11 = 55.',
              'Split the second: 3 with 39, 7 with 35, 11 with 31, 15 with 27, 19 with 23 — five pair-sums, each 42, so 5 × 42 = 210.',
              'Check both against the accumulators: ten terms cost 9 = n − 1 additions term by term, against the pairing’s 5 = n/2 pair-additions and one multiplication.',
              'So, both pairings halve the work: 55 and 210 arrive in five pair-sums each — and on 1 + 2 + ⋯ + 100 the same machine runs 50 pair-sums of 101 into 5050.',
            ],
            answer: '55 = 5 × 11 and 210 = 5 × 42; each pairing costs 5 = n/2 pair-sums against the accumulator’s 9 = n − 1 additions — and at n = 100, 50 pair-sums of 101 give 5050.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). A fragment runs on the register [17, 23, 8, 41, 15, 29]: SET c ← 0; FOR each x in the register: IF x < 20 THEN SET c ← c + 1; RETURN c. What does it return? (a) 2 (b) 3 (c) 4 (d) 5 (e) 6.',
            solution: [
              'Become the machine: the loop visits the six entries in order, and c increments exactly when an entry is below 20.',
              'Trace: 17 < 20 → c = 1; 23 ≥ 20 → no change; 8 < 20 → c = 2; 41 ≥ 20 → no; 15 < 20 → c = 3; 29 ≥ 20 → no.',
              'So, the machine counts the entries below 20 — the witnesses 17, 8 and 15 — and returns 3: option (b).',
              'Refute (a): 2 drops the 15 — an off-by-one on the scan; (c): 4 would need a fourth sub-20 entry — counting 23, 41 or 29 is a sign flip of the test; (d): 5 counts two of the over-20 entries — a double error; (e): 6 is the register’s length — the number of PROBES, not the number of hits.',
            ],
            answer: '(b) 3 — the entries 17, 8 and 15 lie below 20; refuted: 2 (drops the 15), 4 and 5 (sign flips on the test), 6 (counts probes, not hits).',
          },
          {
            q: 'Exam-style (GATE CS register). On [17, 23, 8, 41, 15, 29], how many comparisons does linear search spend hunting the 29, and how many hunting the 99? (a) 5 and 6 (b) 6 and 5 (c) 6 and 6 (d) 4 and 6 (e) 6 and 4.',
            solution: [
              'Run the 29 hunt: 29 sits at position 6, the last — the probe walks 17, 23, 8, 41, 15 (five misses) and hits on the sixth comparison: 6 = n, the worst present case.',
              'Run the 99 hunt: 99 is absent, so every position must be tested before not-found can be certified — 6 comparisons again.',
              'So, both hunts cost the full register: (c), 6 and 6 — the worst present case and the absent case tie at n.',
              'Refute (a) and (b): the swaps — the 29’s hunt cannot end at 5 (position 6 would be untested), and absence cannot end early at all; (d) and (e): the 4 belongs to the 41 at position 4 — a different target entirely.',
            ],
            answer: '(c) 6 and 6 — the last-placed present target and the absent target both force the full register; the 4 belongs to the 41.',
          },
          {
            q: 'Exam-style (GATE CS register). The halving loop SET x ← ⌊x/2⌋ (while x ≠ 1) starts at 64; the ceiling chain (keep the larger half) starts at 100. Which row of step counts is right? (a) 5 and 6 (b) 6 and 6 (c) 6 and 7 (d) 7 and 7 (e) 5 and 7.',
            solution: [
              'Take the 64 run: 64 → 32 → 16 → 8 → 4 → 2 → 1 — six arrows, and 2⁶ = 64 exactly, so 6 = log₂ 64.',
              'Take the 100 run: the ceiling chain 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1 — seven arrows = ⌈log₂ 100⌉.',
              'So, the pair is 6 and 7: option (c).',
              'Refute (a) and (e): the 5 fits neither run — it would quarter 64 instead of halving it; (b) gives the FLOOR loop’s count on 100 (6 = ⌊log₂ 100⌋), the straight-halving chain, not the keep-the-larger-half chain the question pins; (d) overcharges the 64 run — at a power of two every division is exact and the ceiling adds nothing.',
            ],
            answer: '(c) 6 and 7 — log₂ 64 = 6 exactly, and the ceiling chain on 100 costs ⌈log₂ 100⌉ = 7; the floor-versus-ceiling distinction is the trap.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). Verify the halving counts on 16 and on 17 elements: write both ceiling chains out in full, count the arrows, and explain why one extra element buys one extra step.',
            solution: [
              'Run the 16 chain: 16 → 8 → 4 → 2 → 1 — four arrows, and 2⁴ = 16 exactly, so 4 = log₂ 16.',
              'Run the 17 chain: 17 → 9 → 5 → 3 → 2 → 1 — five arrows, each split keeping the larger half (17 keeps 9, 9 keeps 5, 5 keeps 3, 3 keeps 2).',
              'Check the boundary: 2⁴ = 16 < 17 ≤ 32 = 2⁵, so ⌈log₂ 17⌉ = 5 — the least k with 2ᵏ ≥ 17 is one more than for 16.',
              'So, one extra element buys one extra halving exactly at the power-of-two boundary: 16 is the last size costing 4, and every size 17 through 32 costs 5.',
            ],
            answer: '16 → 8 → 4 → 2 → 1: 4 halvings = log₂ 16; 17 → 9 → 5 → 3 → 2 → 1: 5 = ⌈log₂ 17⌉ — the boundary sits at the powers of two.',
            figures: [
              {
                caption: 'Solved on the figure: the step count verified — the 16 chain in four exact halvings above, the 17 chain in five below, the red boundary verdict 2⁴ = 16 < 17 ≤ 32 = 2⁵, and the power-of-two staircase spelled out in the footnote.',
                svg: dm201S3(),
              },
            ],
          },
          {
            q: 'Exam-style (university register). Price all three summing machines on 1 + 2 + ⋯ + 100: the accumulator term by term, the Gauss pairing, and the closed formula n(n+1)/2 — the answer, and the step count, of each.',
            solution: [
              'Take the accumulator: one addition per term after the first — 99 = n − 1 additions, total 5050.',
              'Take the pairing: fifty columns, each summed to 101 — 50 = n/2 pair-additions and one multiplication, 50 × 101 = 5050.',
              'Take the formula: read n, add one, multiply, halve — a fixed handful of operations, 100 × 101/2 = 5050, a count that does not grow with n at all.',
              'Check the agreement: three machines, one answer — 5050 — at three different counts: 99, 50 + 1, and a fixed handful.',
              'Hence the count is a property of the machine, not of the sum — the ranking of such counts as n grows is 2.2’s machine, and the fixed handful is 2.3’s census floor.',
            ],
            answer: '5050 by all three machines, at costs 99 additions (accumulator), 50 pair-additions + 1 multiplication (pairing), and a fixed handful (formula) — the count belongs to the machine.',
          },
          {
            q: 'Exam-style (university register). The Collatz process starts at 6: write the full path, count the steps, split them by parity, and certify the halt — then state exactly what remains unknown.',
            solution: [
              'Trace the path: 6 even → 3; 3 odd → 3 × 3 + 1 = 10; 10 even → 5; 5 odd → 3 × 5 + 1 = 16; then 16 → 8 → 4 → 2 → 1.',
              'So, the path is [6, 3, 10, 5, 16, 8, 4, 2, 1] — nine values, eight arrows: 8 steps.',
              'Split the parities: two odd moves (3 → 10 and 5 → 16) and six even moves — check: 2 + 6 = 8 ✓.',
              'Certify the halt: the path reaches 16 = 2⁴, and halving a power of two cascades 16 → 8 → 4 → 2 → 1 in exactly four further steps — the halt is forced, total 8.',
              'State the limit: what is unknown is whether EVERY start halts — no proof exists, and the general halting question belongs to computability, on the Mathematical Logic shelf.',
            ],
            answer: '[6, 3, 10, 5, 16, 8, 4, 2, 1] in 8 steps — 2 odd moves and 6 even; the halt is certified by the power-of-two tail 16 → 8 → 4 → 2 → 1; open: whether every start halts.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Argue that every Collatz path which reaches a power of two must halt: show that the tail from 2ᵏ is forced, apply the argument to the pinned path of 6, and state precisely what the argument does not cover.',
            solution: [
              'Take a path that has just reached 2ᵏ for some k ≥ 1.',
              'Now, powers of two are even, and halving one gives the next power down: 2ᵏ → 2ᵏ⁻¹ → ⋯ → 2 → 1, with no odd number ever appearing on the tail — every value is even until 1, so the rule never switches to the 3x + 1 branch.',
              'Check the count: the tail takes exactly k further steps, one per halving — from 16 = 2⁴, four steps: 16 → 8 → 4 → 2 → 1.',
              'Apply to the pinned path: 6’s path reaches 16 at step 4 (6 → 3 → 10 → 5 → 16), and the forced tail takes 4 more — halting at 1 after 4 + 4 = 8 steps, exactly the engine’s count.',
              'Hence any start whose path meets a power of two halts — the power-of-two tail is a certified exit, and 6 used it.',
              'State the honest gap: the argument does not show that every start REACHES a power of two — that is the open Collatz question, and this argument is silent on it.',
            ],
            answer: 'A path reaching 2ᵏ halts in exactly k further halvings (2ᵏ → 2ᵏ⁻¹ → ⋯ → 2 → 1, all even until 1); 6 reaches 16 = 2⁴ after 4 steps and halts 4 steps later — 8 in all; uncovered: whether every start ever reaches a power of two.',
          },
          {
            q: 'Prove that the ceiling-halving chain reaches 1 in exactly ⌈log₂ n⌉ steps for every n ≥ 1: establish the ceiling identity, evaluate the value after k steps, count the least k, and verify at 16, 64 and 100.',
            solution: [
              'Split the argument into three moves: the identity (ceilings compose), the k-step value, and the least k.',
              'Take the identity ⌈⌈n/2⌉/2⌉ = ⌈n/4⌉: write n = 4q + r with r in {0, 1, 2, 3} and check each residue — for r = 0 both sides give q + 0, and for r = 1, 2, 3 both sides give q + 1 — so the identity holds in every case.',
              'Now, iterate: after k steps the value is exactly ⌈n/2ᵏ⌉, by k applications of the identity — the pinned chain checks it: ⌈100/2⌉ = 50, ⌈100/4⌉ = 25, ⌈100/8⌉ = 13, ⌈100/16⌉ = 7, ⌈100/32⌉ = 4, ⌈100/64⌉ = 2, ⌈100/128⌉ = 1.',
              'Take the halting condition: ⌈n/2ᵏ⌉ = 1 exactly when 2ᵏ ≥ n (with n positive), so the chain first reaches 1 at the least k with 2ᵏ ≥ n.',
              'So, that least k is ⌈log₂ n⌉ — verify the pins: 16 → 4 (2⁴ = 16 exact), 64 → 6 (2⁶ = 64), 100 → 7 (2⁶ = 64 < 100 ≤ 128 = 2⁷).',
              'Hence the halving census is exact, not merely a bound: the ceiling chain costs ⌈log₂ n⌉ steps, with the ceiling earned strictly between powers of two — 16 costs 4 but 17 costs 5.',
            ],
            answer: 'After k steps the value is ⌈n/2ᵏ⌉ (ceilings compose: ⌈⌈n/2⌉/2⌉ = ⌈n/4⌉, checked on all four residues), and ⌈n/2ᵏ⌉ = 1 exactly when 2ᵏ ≥ n — so the chain takes exactly ⌈log₂ n⌉ steps: 16 → 4, 64 → 6, 100 → 7.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + the closing walk                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The linear-search census',
      latex: '\\text{hit at position } p \\;\\Rightarrow\\; p \\text{ comparisons}, \\qquad \\text{absent} \\;\\Rightarrow\\; n \\text{ comparisons}',
      note: 'The engine-pinned witnesses: the 41 at position 4 costs 4; the last-placed 29 costs 6 = n — the worst present case; the absent 99 costs all six and then the not-found verdict. Absence has no early exit: only the exhausted register certifies a miss.',
    },
    {
      kind: 'formula',
      name: 'The maximum census',
      latex: '\\text{maximum of } n \\text{ entries} \\;\\Longrightarrow\\; n - 1 \\text{ comparisons, and no fewer}',
      note: 'Witnessed on [7, 12, 3, 19, 8]: the champion’s story 7 → 12 → 12 → 19 → 19, final maximum 19, in 4 = n − 1 comparisons. Each comparison eliminates at most one non-champion and all n − 1 non-champions must lose — the census is exact.',
    },
    {
      kind: 'formula',
      name: 'The accumulator census',
      latex: 'n \\text{ terms} \\;\\Longrightarrow\\; n - 1 \\text{ additions}, \\qquad 3 + 7 + \\cdots + 39 = 210',
      note: 'The running sums 3, 10, 21, 36, 55, 78, 105, 136, 171, 210 — nine = n − 1 additions on ten terms, the first term entering free. On 1 + 2 + ⋯ + 100 the same machine spends 99 additions for its 5050.',
    },
    {
      kind: 'formula',
      name: 'The Gauss pairing',
      latex: '1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}, \\qquad 1 + 2 + \\cdots + 100 = 50 \\times 101 = 5050',
      note: 'Fifty columns, each summing to 101 — 50 = n/2 pair-sums, against the accumulator’s 99 additions. The closed formula n(n+1)/2 removes the growth entirely: a fixed handful of operations — the census floor 2.3 names O(1).',
    },
    {
      kind: 'formula',
      name: 'The halving bound',
      latex: '\\text{the ceiling chain from } n \\text{ reaches } 1 \\text{ in } \\lceil \\log_2 n \\rceil \\text{ steps}',
      note: 'The witnesses: 16 → 4 = log₂ 16, 64 → 6 = log₂ 64, and 100 → 7 = ⌈log₂ 100⌉ (the chain 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1, each split keeping the larger half). Doubling the input adds one step.',
    },
    {
      kind: 'formula',
      name: 'The Collatz step',
      latex: 'x \\text{ even} \\;\\to\\; x/2, \\qquad x \\text{ odd} \\;\\to\\; 3x + 1',
      note: 'The path of 6: [6, 3, 10, 5, 16, 8, 4, 2, 1] in 8 steps — halting certified by the power-of-two tail 16 → 8 → 4 → 2 → 1. Whether every start halts is open; the general halting problem belongs to Mathematical Logic’s computability chapter.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'algorithm', def: 'A finite sequence of precise instructions that passes the five-property census — input, output, definiteness, finiteness, effectiveness — and so can be written, read, traced and counted. The object of this whole chapter: a discrete thing, a finite list of steps, whose cost is a census of integers rather than a duration of seconds.' },
        { term: 'the five properties', def: 'The census every instruction list must pass: input (quantities given up front), output (at least one value returned), definiteness (no judgement anywhere in the steps), finiteness (the run ends, on every input), effectiveness (each step basic enough to be done exactly, in finite time). Miss one clause and the list is a recipe, a heuristic or an endless loop — not an algorithm.' },
        { term: 'pseudocode', def: 'The house notation: assignment (SET x ← v), if/then/else, for, while, return — five constructs, no more. Language-independent and machine-independent: a pseudocode algorithm is the same object to every reader, in every language, on every machine — and its step counts belong to the machine, not to any shop that runs it.' },
        { term: 'linear search', def: 'The membership machine: walk the register a[1], a[2], …, a[n] one probe at a time until the target is hit — cost: its position p — or the register is exhausted — cost: n, because absence cannot be certified early. On [17, 23, 8, 41, 15, 29]: the 41 costs 4, the last-placed 29 costs 6 = n (the worst present case), the absent 99 costs 6 and returns not-found.' },
        { term: 'the maximum register', def: 'The register on which the tournament runs — here [7, 12, 3, 19, 8], whose champion’s story runs 7 → 12 → 12 → 19 → 19 and crowns the final maximum 19 in 4 = n − 1 comparisons. The first read is free, every later entry fights once, and the champion is the entry that never lost.' },
        { term: 'the accumulator', def: 'The running-sum machine: start at the first term, add each later term — one addition per term after the first, n − 1 additions on n terms. On 3, 7, 11, …, 39 the running sums climb 3, 10, 21, 36, 55, 78, 105, 136, 171, 210 to the terminal 210 — the baseline every faster summer is measured against.' },
        { term: 'the Gauss pairing', def: 'The fold: pair the first term with the last, the second with the second-last — n/2 pair-sums, each the same — and multiply. On 1 + 2 + ⋯ + 100: 50 pair-sums of 101, so 5050; on 3 + 7 + ⋯ + 39: 5 pair-sums of 42, so 210. The chapter 1 story, written at last as an algorithm object that halves the accumulator’s work.' },
        { term: 'step census', def: 'The machine-independent cost of a run: the number of steps — comparisons, additions, halvings — spent, counted in integers with nothing between them. Seconds depend on the shop; steps belong to the mathematics. The count as a function of the input size n is the growth question — 2.2’s machine, 2.3’s wall.' },
        { term: 'the halving loop', def: 'The machine that shrinks its input by half at every step: SET x ← ⌊x/2⌋ while x ≠ 1. On 64: 64 → 32 → 16 → 8 → 4 → 2 → 1 in 6 = log₂ 64 steps; on 16: 4 = log₂ 16 steps. Doubling the input adds one step — the logarithmic family, a different animal from the walkers.' },
        { term: 'the ceiling-halving chain', def: 'The variant that keeps the larger half at every split — the teaser of binary search: 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1, seven halvings = ⌈log₂ 100⌉. The general law: exactly ⌈log₂ n⌉ steps to reach 1, with the ceiling earned strictly between powers of two — 16 costs 4 but 17 costs 5.' },
        { term: 'halting', def: 'The finiteness question asked of a loop: does the run end, and in how many steps? The halving loop halts by arithmetic (log₂ x steps from x); the Collatz path of 6 halts in 8 steps, certified by its power-of-two tail 16 → 8 → 4 → 2 → 1. Whether every Collatz start halts is open, and the general halting problem — deciding halting for every program — is undecidable, a theorem of computability owned by the Mathematical Logic book.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one defined the object: an algorithm is a finite sequence of precise instructions, and the five-property census — input, output, definiteness, finiteness, effectiveness — is the gate it must pass, with the recipe’s vagueness and the endless loop priced as the two classic failures. Section two installed the house notation — SET, if/then/else, for, while, return — with the honesty that keeps it language-independent and machine-independent. Section three built the first machines: the linear search walking [17, 23, 8, 41, 15, 29] to its 41 in four comparisons (its last-placed 29 in six, its absent 99 in six as well), the maximum crowning 19 through the story 7 → 12 → 12 → 19 → 19 in four comparisons, the accumulator building 3 + 7 + 11 + ⋯ + 39 into 210 through nine additions, and the Gauss pairing running 50 pair-sums of 101 into 5050. Section four took the census — steps, not seconds: worst present n, absent n, maximum n − 1, accumulator n − 1, pairing n/2 — counts as functions of the input size, the growth question 2.2 owns. Section five met the different animal: the halving loop on 64 in six steps, the ceiling chain 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1 in seven, the Collatz path [6, 3, 10, 5, 16, 8, 4, 2, 1] in eight — and the honest limit: halting is a question, named in its generality to the Mathematical Logic book. Section six read the exam register, GATE CS and the university course, and named the arc. The chapter’s door stands open: algorithms are objects now — things you can write, trace and count. Lesson 2.2 teaches what the counts are worth, and the machines are yours.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm202 seat:     */
/* green-ink / teal / amber family, the growth-census hues; every      */
/* hex pinned by the spec, the cross-seat collision law honored —      */
/* dm202c, never a bare dm)                                            */
/* ------------------------------------------------------------------ */
const dm202c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the axes themselves
  teal: '#0d9488', // vivid teal — curves, census dots, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, witnesses, moving points
  red: '#dc2626', // vivid red — warnings, verdicts, traps
  panel: '#fef3c7', // amber tinted panel
  panel2: '#ffedd5', // orange tinted panel
  sep: '#fcd34d', // amber-300 separators, band fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f202 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm202 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; the XML law holds: inside these strings, < is &lt; and      */
/* & is &amp;, never raw; the halo variant strokes white BEHIND the    */
/* glyph via paint-order)                                              */
/* ------------------------------------------------------------------ */
const dm202Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm202c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f202}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm202Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm202c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f202}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm202c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm202Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm202c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm202Dot = (x: number, y: number, color = dm202c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm202Circ = (cx: number, cy: number, r: number, color = dm202c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm202Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm202Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm202Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm202c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm202Line(sx, sy, ex, ey, color, w, dash) + dm202Head(x2, y2, ux, uy, color) +
    (both ? dm202Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — disc r = 17, digit ≥ 10.5, dark digit, colour in the ring */
const dm202Badge = (x: number, y: number, s: string, ring = dm202c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm202c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f202}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** filled polygon through points — the cone and band fills */
const dm202Poly = (pts: Array<[number, number]>, fill: string, fillOp: number): string => {
  const s = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  return `<polygon points="${s}" fill="${fill}" fill-opacity="${fillOp}" stroke="none"/>`
}

/** code-computed smooth curve through sample points (Catmull-Rom      */
/** converted to cubic Bézier segments — the growth curves, drawn;      */
/** optional dash separates the braided pair on the census chart)      */
const dm202Smooth = (pts: Array<[number, number]>, color: string, w: number, dash = ''): string => {
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(pts.length - 1, i + 2)]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm202Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the certificate picture: the spine polynomial      */
/* f(x) = 3x² + 7x + 2 drawn against the ceiling 12x² and the floor    */
/* 3x² — the sandwich cone, every point computed from the arithmetic   */
/* ------------------------------------------------------------------ */
const dm202F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE CERTIFICATE PICTURE — THE SPINE INSIDE THE 3x²..12x² CONE', 13, dm202c.ink, 'middle', '700'))
  const px = (x: number): number => 80 + x * 61
  const py = (y: number): number => 350 - y * (290 / 1200)
  // gridlines and axis
  for (const gv of [0, 300, 600, 900, 1200]) {
    parts.push(dm202Line(px(0), py(gv), px(10), py(gv), gv === 0 ? dm202c.green : dm202c.faint, gv === 0 ? 2.4 : 1.3))
    parts.push(dm202Txt(70, py(gv) + 4, `${gv}`, 10, dm202c.mid, 'end'))
  }
  for (const gx of [1, 5, 10]) {
    parts.push(dm202Line(px(gx), py(0), px(gx), py(0) + 6, dm202c.faint, 1.5))
    parts.push(dm202Txt(px(gx), py(0) + 20, `x = ${gx}`, 10, dm202c.mid, 'middle'))
  }
  // the cone fill between 3x² and 12x²
  const cone: Array<[number, number]> = []
  for (let x = 0; x <= 10.001; x += 0.5) cone.push([px(x), py(3 * x * x)])
  for (let x = 10; x >= -0.001; x -= 0.5) cone.push([px(x), py(12 * x * x)])
  parts.push(dm202Poly(cone, dm202c.faint, 0.28))
  // the three curves, code-computed
  const ceil: Array<[number, number]> = []
  const spine: Array<[number, number]> = []
  const floor: Array<[number, number]> = []
  for (let x = 0; x <= 10.001; x += 0.5) {
    ceil.push([px(x), py(12 * x * x)])
    spine.push([px(x), py(3 * x * x + 7 * x + 2)])
    floor.push([px(x), py(3 * x * x)])
  }
  parts.push(dm202Smooth(ceil, dm202c.amber, 3))
  parts.push(dm202Smooth(floor, dm202c.teal, 3))
  parts.push(dm202Smooth(spine, dm202c.green, 3.6))
  // labels
  parts.push(dm202Halo(688, 54, 'the ceiling: 12x² (C = 12)', 11, dm202c.amber, 'end', '700'))
  parts.push(dm202Halo(600, 226, 'f(x) = 3x² + 7x + 2', 11.5, dm202c.green, 'end', '700'))
  parts.push(dm202Halo(688, 298, 'the floor: 3x² (C = 3)', 11, dm202c.teal, 'end', '700'))
  // the spread at x = 10
  parts.push(dm202Line(px(10), py(1200), px(10), py(300), dm202c.red, 1.6, '5 4'))
  parts.push(dm202Halo(672, 168, 'at x = 10: 300 ≤ 372 ≤ 1200', 10.5, dm202c.red, 'end', '700'))
  // the pinned witnesses
  parts.push(dm202Dot(px(1), py(12), dm202c.orange, 5))
  parts.push(dm202Halo(152, 332, 'f(1) = 12 = 12·1² — the k = 1 witness', 10.5, dm202c.orange, 'start', '700'))
  parts.push(dm202Dot(px(10), py(372), dm202c.orange, 5))
  parts.push(dm202Halo(672, 262, 'f(10) = 372', 10.5, dm202c.orange, 'end', '700'))
  // footnotes
  parts.push(dm202Txt(380, 388, 'the O-certificate: 3x² + 7x + 2 ≤ 12x² for all x ≥ 1, since 7x ≤ 7x² and 2 ≤ 2x² — big-O with C = 12, k = 1', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 404, 'the Ω floor: 3x² ≤ 3x² + 7x + 2 for x ≥ 0 (C = 3) — hence Θ(x²) by the sandwich 3x² ≤ f(x) ≤ 12x²', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 418, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the definition machine: the C, k gate — small      */
/* inputs exempt, the bound holding for every x beyond the gate,       */
/* with the spine checked at x = 0, x = 1 and x = 10                   */
/* ------------------------------------------------------------------ */
const dm202F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE DEFINITION MACHINE — THE C, k GATE', 13, dm202c.ink, 'middle', '700'))
  // the C dial
  parts.push(dm202Badge(600, 74, 'C', dm202c.amber))
  parts.push(dm202Txt(600, 104, 'the constant C — how many copies of g cover f', 10.5, dm202c.amber, 'middle'))
  // the exempt zone
  parts.push(dm202Rect(60, 144, 180, 52, dm202c.panel2, 0.6, dm202c.sep, 1.4))
  parts.push(dm202Txt(150, 164, 'the small inputs (x ≤ k)', 10.5, dm202c.red, 'middle', '700'))
  parts.push(dm202Txt(150, 181, 'finitely many — EXEMPT', 10, dm202c.red, 'middle', '700'))
  // the promise zone
  parts.push(dm202Rect(250, 144, 450, 52, dm202c.faint, 0.35, dm202c.green, 1.6))
  parts.push(dm202Txt(475, 164, 'beyond the gate (x > k): |f(x)| ≤ C|g(x)| for EVERY x', 11, dm202c.tealInk, 'middle', '700'))
  parts.push(dm202Txt(475, 182, 'no exceptions, no gaps — the promise zone', 10, dm202c.tealInk, 'middle'))
  // the belt
  parts.push(dm202Line(60, 222, 700, 222, dm202c.green, 2.6))
  parts.push(dm202Head(706, 222, 1, 0, dm202c.green))
  parts.push(dm202Txt(380, 244, 'the input x grows to the right — the gate stands at k = 1', 10, dm202c.mid, 'middle'))
  // the gate badge
  parts.push(dm202Badge(240, 170, 'k', dm202c.orange))
  parts.push(dm202Txt(240, 132, 'the gate: k = 1', 11, dm202c.orange, 'middle', '700'))
  // the three check columns
  parts.push(dm202Rect(60, 262, 200, 116, dm202c.panel2, 0.5, dm202c.sep, 1.4))
  parts.push(dm202Txt(160, 284, 'x = 0 — inside the exempt zone', 10.5, dm202c.red, 'middle', '700'))
  parts.push(dm202Txt(160, 306, 'f(0) = 2, but 12·0² = 0', 11, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(160, 328, '2 ≤ 0 FALSE — and no problem:', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(160, 348, 'x = 0 ≤ k = 1: no promise was made', 10, dm202c.ink, 'middle'))
  parts.push(dm202Rect(280, 262, 200, 116, dm202c.panel, 0.6, dm202c.sep, 1.4))
  parts.push(dm202Txt(380, 284, 'x = 1 — at the gate itself', 10.5, dm202c.green, 'middle', '700'))
  parts.push(dm202Txt(380, 306, 'f(1) = 3 + 7 + 2 = 12', 11, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(380, 328, '12·1² = 12 — so 12 ≤ 12 TRUE', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 348, 'equality: the TIGHT witness', 10, dm202c.green, 'middle', '700'))
  parts.push(dm202Rect(500, 262, 200, 116, dm202c.faint, 0.4, dm202c.green, 1.4))
  parts.push(dm202Txt(600, 284, 'x = 10 — deep in the zone', 10.5, dm202c.tealInk, 'middle', '700'))
  parts.push(dm202Txt(600, 306, 'f(10) = 300 + 70 + 2 = 372', 11, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(600, 328, '12·10² = 1200: 372 ≤ 1200 TRUE', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(600, 348, 'the slack only widens as x grows', 10, dm202c.tealInk, 'middle'))
  // footnotes
  parts.push(dm202Txt(380, 402, 'why the gate must exist: with k = 0 the ratio f(x)/x² = 3 + 7/x + 2/x² blows up as x runs toward 0 — no finite C covers it', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 420, 'the definition asks for SOME pair (C, k): one exhibited witness pair settles the claim — here C = 12, k = 1', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 434, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the log ladder: log₂(1024) = 10 rungs, each rung   */
/* doubling n; the kilo note and the million rung, with fifty living   */
/* between rungs 5 and 6                                               */
/* ------------------------------------------------------------------ */
const dm202F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE LOG LADDER — log₂(1024) = 10 RUNGS TO A THOUSAND', 13, dm202c.ink, 'middle', '700'))
  const railL = 300, railR = 450
  parts.push(dm202Line(railL, 56, railL, 376, dm202c.green, 3))
  parts.push(dm202Line(railR, 56, railR, 376, dm202c.green, 3))
  let n = 1
  for (let i = 0; i <= 10; i++) {
    const y = 370 - i * 30
    const hot = i === 10
    parts.push(dm202Line(railL, y, railR, y, hot ? dm202c.orange : dm202c.teal, hot ? 4 : 2.6))
    parts.push(dm202Dot(railL, y, hot ? dm202c.orange : dm202c.teal, hot ? 5 : 4))
    parts.push(dm202Dot(railR, y, hot ? dm202c.orange : dm202c.teal, hot ? 5 : 4))
    parts.push(dm202Txt(railL - 14, y + 4, `${n}`, 11, hot ? dm202c.orange : dm202c.ink, 'end', '700'))
    parts.push(dm202Txt(railR + 14, y + 4, `${i}`, 11, dm202c.mid, 'start', '700'))
    n *= 2
  }
  parts.push(dm202Txt(railR + 14, 44, 'rung = log₂ n', 10.5, dm202c.mid, 'start', '700'))
  // the ×2 chain
  for (let i = 0; i < 9; i++) {
    parts.push(dm202Arrow(250, 370 - i * 30 - 5, 250, 370 - (i + 1) * 30 + 7, dm202c.faint, 1.6))
  }
  parts.push(dm202Txt(238, 222, '×2 each rung', 10.5, dm202c.tealInk, 'end', '700'))
  // the left law
  parts.push(dm202Txt(96, 96, 'the ladder law:', 11, dm202c.ink, 'start', '700'))
  parts.push(dm202Txt(96, 116, 'each rung DOUBLES n,', 10.5, dm202c.ink, 'start'))
  parts.push(dm202Txt(96, 134, 'so the rung count', 10.5, dm202c.ink, 'start'))
  parts.push(dm202Txt(96, 152, 'IS the logarithm', 10.5, dm202c.tealInk, 'start', '700'))
  // right callouts
  parts.push(dm202Txt(500, 96, 'log₂(1024) = 10 — ten rungs buy a thousand', 10.5, dm202c.orange, 'start', '700'))
  parts.push(dm202Txt(500, 136, 'the kilo note: 2¹⁰ = 1024, within 2.4% of 10³ = 1000', 10.5, dm202c.ink, 'start'))
  parts.push(dm202Txt(500, 176, 'twenty rungs buy a million: log₂(1,048,576) = 20', 10.5, dm202c.tealInk, 'start', '700'))
  parts.push(dm202Txt(500, 216, 'between rungs: log₂(50) = 5.6438562 — fifty', 10.5, dm202c.mid, 'start'))
  parts.push(dm202Txt(500, 234, 'lives between rung 5 (32) and rung 6 (64)', 10.5, dm202c.mid, 'start'))
  parts.push(dm202Txt(500, 274, 'the next station down: log₂(1000) ≈ 9.97 —', 10.5, dm202c.ink, 'start'))
  parts.push(dm202Txt(500, 292, 'just under ten, since 1000 &lt; 1024', 10.5, dm202c.ink, 'start'))
  // footnotes
  parts.push(dm202Txt(380, 400, 'the ladder reads both ways: n = 2 multiplied by itself rung-count times — the rung count IS the logarithm, base 2', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 418, 'the flattening: ten rungs reach 1024, ten more reach 1,048,576 — a thousand times higher for the same ten steps', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 434, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the growth hierarchy chart: the census classes     */
/* as curves on one grid, log-scale honest, with the n = 10 census    */
/* line and the factorial leaving the frame                            */
/* ------------------------------------------------------------------ */
const dm202F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE GROWTH CENSUS ON ONE GRID — LOG SCALE, HONEST', 13, dm202c.ink, 'middle', '700'))
  const px = (n: number): number => 100 + (n - 2) * 20
  const py = (v: number): number => 360 - v * 30
  const pows = ['1', '10', '10²', '10³', '10⁴', '10⁵', '10⁶', '10⁷', '10⁸', '10⁹', '10¹⁰']
  for (let i = 0; i <= 10; i++) {
    parts.push(dm202Line(100, py(i), 712, py(i), i === 0 ? dm202c.green : dm202c.faint, i === 0 ? 2.2 : 1.2))
    parts.push(dm202Txt(92, py(i) + 4, pows[i], 9.5, dm202c.mid, 'end'))
  }
  for (const gx of [2, 10, 20, 30]) {
    parts.push(dm202Line(px(gx), 360, px(gx), 366, dm202c.faint, 1.4))
    parts.push(dm202Txt(px(gx), 380, `n = ${gx}`, 10, dm202c.mid, 'middle'))
  }
  // the n = 10 census line
  parts.push(dm202Line(px(10), 60, px(10), 360, dm202c.amber, 1.6, '6 4'))
  parts.push(dm202Halo(px(10) + 8, 74, 'the n = 10 census line', 10, dm202c.amber, 'start', '700'))
  // the nine curves, code-computed on the log scale
  const lg = (v: number): number => py(Math.log10(v))
  const curve = (fn: (n: number) => number, from: number, to: number): Array<[number, number]> => {
    const pts: Array<[number, number]> = []
    for (let n = from; n <= to + 0.001; n += 0.5) pts.push([px(n), lg(fn(n))])
    return pts
  }
  parts.push(dm202Line(100, py(0), 712, py(0), dm202c.ink, 1.8))
  parts.push(dm202Smooth(curve((n) => Math.log2(n), 2, 32), dm202c.teal, 2.6))
  parts.push(dm202Smooth(curve((n) => Math.sqrt(n), 2, 32), dm202c.green, 2.6, '7 5'))
  parts.push(dm202Smooth(curve((n) => n, 2, 32), dm202c.mid, 2.6))
  parts.push(dm202Smooth(curve((n) => n * Math.log2(n), 2, 32), dm202c.tealInk, 2.6))
  parts.push(dm202Smooth(curve((n) => n * n, 2, 32), dm202c.amber, 2.6))
  parts.push(dm202Smooth(curve((n) => n * n * n, 2, 32), dm202c.orange, 2.6))
  parts.push(dm202Smooth(curve((n) => Math.pow(2, n), 2, 32), dm202c.red, 2.8))
  // the factorial: only while it fits the frame
  const fact: Array<[number, number]> = []
  let acc = 1
  for (let n = 2; n <= 13; n++) {
    acc *= n
    fact.push([px(n), lg(acc)])
  }
  parts.push(dm202Smooth(fact, dm202c.ink, 3.2))
  parts.push(dm202Arrow(px(13), 64, px(13), 48, dm202c.ink, 2.6))
  parts.push(dm202Halo(px(13) - 4, 42, 'n! — leaves the frame (13! ≈ 6.2 × 10⁹)', 10.5, dm202c.ink, 'end', '700'))
  // right-edge labels, staggered
  parts.push(dm202Txt(716, 74, '2ⁿ', 11, dm202c.red, 'start', '700'))
  parts.push(dm202Txt(716, 228, 'n³', 11, dm202c.orange, 'start', '700'))
  parts.push(dm202Txt(716, 273, 'n²', 11, dm202c.amber, 'start', '700'))
  parts.push(dm202Txt(716, 297, 'n log₂ n', 10.5, dm202c.tealInk, 'start', '700'))
  parts.push(dm202Txt(716, 318, 'n', 11, dm202c.mid, 'start', '700'))
  parts.push(dm202Txt(716, 331, '√n', 10.5, dm202c.green, 'start', '700'))
  parts.push(dm202Txt(716, 352, 'log₂ n', 10.5, dm202c.teal, 'start', '700'))
  parts.push(dm202Txt(716, 363, '1', 10.5, dm202c.ink, 'start', '700'))
  // the n = 10 census dots
  const fac10 = 3628800
  const dots10: Array<{ v: number }> = [
    { v: 1 },
    { v: Math.log2(10) },
    { v: Math.sqrt(10) },
    { v: 10 },
    { v: 10 * Math.log2(10) },
    { v: 100 },
    { v: 1000 },
    { v: 1024 },
    { v: fac10 },
  ]
  for (const d of dots10) parts.push(dm202Dot(px(10), lg(d.v), dm202c.orange, 3.6))
  parts.push(dm202Halo(px(10) + 10, lg(fac10) - 4, 'n! = 3,628,800', 10, dm202c.ink, 'start', '700'))
  parts.push(dm202Halo(px(10) + 10, lg(1024) + 12, 'n³ = 1000 and 2ⁿ = 1024 — the 2.4% pair', 10, dm202c.red, 'start', '700'))
  // footnotes
  parts.push(dm202Txt(380, 398, 'log scale, honest: each gridline a factor of ten — the SLOPE of a curve is its class; the flattest (log₂ n) climbs slowest, and n! leaves the frame before n = 14', 10.09, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 414, 'the braided pair: log₂ n (teal) and √n (dashed green) run within a hair of each other on this scale — they cross at n = 16; the census order between them is an eventual promise', 8.97, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 426, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the factorial wall: 2²⁰ against 20! as bars on an   */
/* honest log scale, with the pinned quotient callout                  */
/* ------------------------------------------------------------------ */
const dm202F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE FACTORIAL WALL — 2²⁰ AGAINST 20!', 13, dm202c.ink, 'middle', '700'))
  const py = (v: number): number => 370 - v * (310 / 18.38635)
  const pows = ['10⁰', '10³', '10⁶', '10⁹', '10¹²', '10¹⁵', '10¹⁸']
  for (let i = 0; i <= 6; i++) {
    const v = i * 3
    parts.push(dm202Line(60, py(v), 700, py(v), v === 0 ? dm202c.green : dm202c.faint, v === 0 ? 2.4 : 1.3))
    parts.push(dm202Txt(52, py(v) + 4, pows[i], 9.5, dm202c.mid, 'end'))
  }
  const bars: Array<{ x: number; v: number; top: string; label: string; color: string }> = [
    { x: 120, v: Math.log10(1024), top: '1024', label: '2¹⁰', color: dm202c.teal },
    { x: 220, v: Math.log10(3628800), top: '3,628,800', label: '10!', color: dm202c.green },
    { x: 420, v: Math.log10(400), top: '400', label: 'n²', color: dm202c.mid },
    { x: 510, v: Math.log10(1048576), top: '1,048,576', label: '2²⁰', color: dm202c.teal },
    { x: 600, v: Math.log10(2432902008176640000), top: '20!', label: '20!', color: dm202c.red },
  ]
  for (const b of bars) {
    parts.push(dm202Rect(b.x, py(b.v), 70, 370 - py(b.v), b.color, 0.85, dm202c.ink, 1.6))
    if (b.label === '20!') {
      parts.push(dm202Txt(b.x + 35, 40, '20!', 12, dm202c.red, 'middle', '700'))
      parts.push(dm202Txt(b.x + 35, 54, '2,432,902,008,176,640,000', 10.5, dm202c.red, 'middle', '700'))
    } else {
      parts.push(dm202Txt(b.x + 35, py(b.v) - 8, b.top, 10.5, dm202c.ink, 'middle', '700'))
    }
    parts.push(dm202Txt(b.x + 35, 392, b.label, 11, dm202c.tealInk, 'middle', '700'))
  }
  parts.push(dm202Txt(205, 412, 'the n = 10 pair', 11, dm202c.tealInk, 'middle', '700'))
  parts.push(dm202Txt(545, 412, 'the n = 20 pair — the wall', 11, dm202c.red, 'middle', '700'))
  // the pinned quotient callout
  parts.push(dm202Rect(290, 120, 282, 76, dm202c.panel2, 0.85, dm202c.sep, 1.6))
  parts.push(dm202Txt(431, 142, 'the quotient callout:', 10.5, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(431, 164, '20! ÷ 2²⁰ = 2,320,196,159,531', 12, dm202c.red, 'middle', '700'))
  parts.push(dm202Txt(431, 184, '≈ 2.32 trillion copies of the exponential', 10, dm202c.ink, 'middle'))
  parts.push(dm202Arrow(574, 158, 596, 158, dm202c.red, 2))
  // footnotes
  parts.push(dm202Txt(380, 434, 'heights on an honest log₁₀ scale — each gridline a factor of ten; drawn linearly, the 20! bar would stand about 2.32 trillion times taller than the 2²⁰ bar and no page could hold it', 8.95, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 452, 'the quotient is exact integer arithmetic, engine-computed: 20! ÷ 2²⁰ = 2,320,196,159,531 — the factorial dwarfs the exponential by twelve orders of magnitude', 10.03, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 464, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the sandwich cone zoomed: 3x² below, 12x² above,   */
/* the spine between — the Θ sandwich at reading scale                 */
/* ------------------------------------------------------------------ */
const dm202F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE Θ SANDWICH, ZOOMED — 3x² BELOW, 12x² ABOVE, f BETWEEN', 13, dm202c.ink, 'middle', '700'))
  const px = (x: number): number => 90 + (x - 0.4) * 230.769
  const py = (y: number): number => 340 - y * 2.25
  for (const gv of [0, 30, 60, 90, 120]) {
    parts.push(dm202Line(px(0.4), py(gv), px(3), py(gv), gv === 0 ? dm202c.green : dm202c.faint, gv === 0 ? 2.4 : 1.3))
    parts.push(dm202Txt(82, py(gv) + 4, `${gv}`, 10, dm202c.mid, 'end'))
  }
  for (const gx of [1, 2, 3]) {
    parts.push(dm202Line(px(gx), py(0), px(gx), py(0) + 6, dm202c.faint, 1.5))
    parts.push(dm202Txt(px(gx), py(0) + 20, `x = ${gx}`, 10, dm202c.mid, 'middle'))
  }
  // the cone band
  const band: Array<[number, number]> = []
  for (let x = 0.4; x <= 3.001; x += 0.1) band.push([px(x), py(3 * x * x)])
  for (let x = 3; x >= 0.399; x -= 0.1) band.push([px(x), py(12 * x * x)])
  parts.push(dm202Poly(band, dm202c.faint, 0.3))
  // the three curves
  const ceil: Array<[number, number]> = []
  const spine: Array<[number, number]> = []
  const floor: Array<[number, number]> = []
  for (let x = 0.4; x <= 3.001; x += 0.1) {
    ceil.push([px(x), py(12 * x * x)])
    spine.push([px(x), py(3 * x * x + 7 * x + 2)])
    floor.push([px(x), py(3 * x * x)])
  }
  parts.push(dm202Smooth(ceil, dm202c.amber, 3))
  parts.push(dm202Smooth(floor, dm202c.teal, 3))
  parts.push(dm202Smooth(spine, dm202c.green, 3.6))
  // labels
  parts.push(dm202Halo(704, 96, 'the ceiling: 12x² (C = 12)', 11, dm202c.amber, 'end', '700'))
  parts.push(dm202Halo(704, 226, 'f(x) = 3x² + 7x + 2', 11.5, dm202c.green, 'end', '700'))
  parts.push(dm202Halo(704, 284, 'the floor: 3x² (C = 3)', 11, dm202c.teal, 'end', '700'))
  // the witness columns
  parts.push(dm202Line(px(1), py(12), px(1), py(3), dm202c.orange, 1.6, '4 3'))
  parts.push(dm202Dot(px(1), py(12), dm202c.orange, 5))
  parts.push(dm202Halo(150, 306, 'x = 1: f(1) = 12 = 12·1² — the ceiling TIGHT', 10.5, dm202c.orange, 'start', '700'))
  parts.push(dm202Line(px(2), py(48), px(2), py(12), dm202c.red, 1.6, '4 3'))
  parts.push(dm202Dot(px(2), py(28), dm202c.orange, 5))
  parts.push(dm202Halo(381, 278, 'x = 2: 12 ≤ 28 ≤ 48', 10.5, dm202c.ink, 'start', '700'))
  // footnotes
  parts.push(dm202Txt(380, 372, 'the sandwich live on the zone: 3x² ≤ 3x² + 7x + 2 ≤ 12x² for all x ≥ 1 — Ω below (C = 3), O above (C = 12, k = 1)', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 390, 'hence Θ(x²) by the theorem — Θ is O and Ω together; zoomed here to x ≤ 3, Figure F1 draws the full cone to x = 10', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 402, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the leading-term law: the ratio 7 + 2/n drawn,      */
/* the gap halving at every doubling of n, the limit line at 7         */
/* ------------------------------------------------------------------ */
const dm202F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE LEADING-TERM LAW — 7 + 2/n, THE GAP HALVING AS n DOUBLES', 13, dm202c.ink, 'middle', '700'))
  const px = (n: number): number => 90 + (n - 1) * (610 / 63)
  const py = (v: number): number => 330 - (v - 6.9) * (270 / 2.4)
  for (const gv of [7, 7.5, 8, 8.5, 9]) {
    parts.push(dm202Line(px(1), py(gv), px(64), py(gv), gv === 7 ? dm202c.amber : dm202c.faint, gv === 7 ? 2 : 1.3))
    parts.push(dm202Txt(82, py(gv) + 4, `${gv}`, 10, dm202c.mid, 'end'))
  }
  for (const gx of [1, 2, 4, 8, 16, 32, 64]) {
    parts.push(dm202Line(px(gx), py(6.9), px(gx), py(6.9) + 5, dm202c.faint, 1.3))
  }
  parts.push(dm202Txt(px(64), py(6.9) + 20, 'n = 64', 10, dm202c.mid, 'middle'))
  parts.push(dm202Txt(px(1), py(6.9) + 20, 'n = 1', 10, dm202c.mid, 'middle'))
  // the identity panel
  parts.push(dm202Rect(120, 40, 340, 56, dm202c.panel, 0.6, dm202c.sep, 1.4))
  parts.push(dm202Txt(290, 62, 'the exact ratio: (7n³ + 2n²)/n³ = 7 + 2/n', 11.5, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(290, 84, 'valid for every n — no rounding, no limit taken', 10.5, dm202c.tealInk, 'middle'))
  // the curve
  const pts: Array<[number, number]> = []
  for (let n = 1; n <= 64; n += 1) pts.push([px(n), py(7 + 2 / n)])
  parts.push(dm202Smooth(pts, dm202c.green, 3.4))
  // the limit line at 7, amber dashed, drawn under the gridline at 7
  parts.push(dm202Txt(688, 306, 'the leading term 7n³ — the ratio runs to 7', 10.5, dm202c.amber, 'end', '700'))
  // the doubling dots and gap arrows
  const gaps: Array<{ n: number; g: number }> = [
    { n: 1, g: 2 }, { n: 2, g: 1 }, { n: 4, g: 0.5 }, { n: 8, g: 0.25 },
    { n: 16, g: 0.125 }, { n: 32, g: 0.0625 }, { n: 64, g: 0.03125 },
  ]
  for (const d of gaps) {
    parts.push(dm202Arrow(px(d.n), py(7), px(d.n), py(7 + d.g) + 7, dm202c.red, 1.6))
    parts.push(dm202Dot(px(d.n), py(7 + d.g), dm202c.orange, 4.5))
  }
  parts.push(dm202Halo(100, 100, 'gap 2', 10.5, dm202c.red, 'start', '700'))
  parts.push(dm202Halo(110, 212, 'gap 1', 10.5, dm202c.red, 'start', '700'))
  parts.push(dm202Halo(130, 268, 'gap 0.5', 10.5, dm202c.red, 'start', '700'))
  parts.push(dm202Halo(169, 296, 'gap 0.25', 10.5, dm202c.red, 'start', '700'))
  parts.push(dm202Halo(246, 310, 'gap 0.125', 10.5, dm202c.red, 'start', '700'))
  parts.push(dm202Halo(402, 316, 'gap 0.0625', 10.5, dm202c.red, 'start', '700'))
  parts.push(dm202Halo(692, 330, 'gap 0.03125', 10.5, dm202c.red, 'end', '700'))
  // footnotes
  parts.push(dm202Txt(380, 372, 'the cascade: 2, 1, 0.5, 0.25, 0.125, 0.0625, 0.03125 — each doubling of n buys exactly half the remaining distance to 7', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 390, 'the class is decided by the lead: 7n³ ≤ 7n³ + 2n² ≤ 9n³ for n ≥ 1 — Θ(n³); the tail is real arithmetic but asymptotically silent', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 404, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the sum-rule machine: two O(x²) inputs merging     */
/* at Σ, the constants adding (C = 24 = 12 + 12), the class unchanged  */
/* ------------------------------------------------------------------ */
const dm202F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE SUM-RULE MACHINE — O(x²) + O(x²) = O(x²)', 13, dm202c.ink, 'middle', '700'))
  // input A
  parts.push(dm202Rect(56, 56, 240, 84, dm202c.panel, 0.6, dm202c.sep, 1.6))
  parts.push(dm202Txt(76, 76, 'input A', 10.5, dm202c.mid, 'start', '700'))
  parts.push(dm202Txt(176, 100, 'f(x) = 3x² + 7x + 2', 12, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(176, 124, 'O(x²) with C = 12, k = 1', 10.5, dm202c.amber, 'middle', '700'))
  // input B (raised clear of the check panel below)
  parts.push(dm202Rect(56, 196, 240, 84, dm202c.panel2, 0.6, dm202c.sep, 1.6))
  parts.push(dm202Txt(76, 216, 'input B', 10.5, dm202c.mid, 'start', '700'))
  parts.push(dm202Txt(176, 240, 'x² + x + 1', 12, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(176, 264, 'O(x²) with C = 12, k = 1', 10.5, dm202c.amber, 'middle', '700'))
  // the Σ node
  parts.push(dm202Circ(410, 190, 26, dm202c.teal, 3.5))
  parts.push(dm202Txt(410, 198, 'Σ', 20, dm202c.tealInk, 'middle', '700'))
  parts.push(dm202Arrow(298, 98, 386, 172, dm202c.orange, 2.4))
  parts.push(dm202Arrow(298, 238, 386, 208, dm202c.orange, 2.4))
  // the output pipe
  parts.push(dm202Arrow(438, 190, 466, 190, dm202c.orange, 2.4))
  parts.push(dm202Rect(470, 146, 234, 88, dm202c.faint, 0.4, dm202c.green, 1.6))
  parts.push(dm202Txt(587, 168, 'the sum', 10.5, dm202c.mid, 'middle', '700'))
  parts.push(dm202Txt(587, 192, 'f(x) + (x² + x + 1) = 4x² + 8x + 3', 11, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(587, 216, 'O(x²) with C = 24 = 12 + 12', 11, dm202c.red, 'middle', '700'))
  // the law (first line of the check panel)
  parts.push(dm202Rect(120, 288, 520, 60, dm202c.panel, 0.5, dm202c.sep, 1.4))
  parts.push(dm202Txt(380, 302, 'the machine’s law: 4x² + 8x + 3 ≤ 24x² for all x ≥ 1 — the constants ADD, the class stays', 8.0, dm202c.tealInk, 'middle', '700'))
  parts.push(dm202Txt(380, 320, 'run it at x = 10: the exact pair sum (f + g)(10) = 372 + 110 = 482 with the partner g(x) = x² + x —', 8.0, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 340, 'and the engine’s witness polynomial 4x² + 8x + 3 runs 483 there — both inside the allowance 24·10² = 2400', 8.0, dm202c.ink, 'middle'))
  // footnotes
  parts.push(dm202Txt(380, 374, 'the sum rule in one line: f ≤ C₁g and h ≤ C₂g beyond k give f + h ≤ (C₁ + C₂)g — sums add constants, never classes', 10.5, dm202c.ink, 'middle'))
  return dm202Svg(760, 390, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the k = 1 witness verified at x = 1: the      */
/* bound failing (exempt) at x = 0, tight at x = 1, slack at x = 10   */
/* ------------------------------------------------------------------ */
const dm202S1 = (): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'S1 — THE k = 1 WITNESS, VERIFIED AT x = 1', 13, dm202c.ink, 'middle', '700'))
  parts.push(dm202Rect(60, 40, 200, 180, dm202c.panel2, 0.5, dm202c.sep, 1.4))
  parts.push(dm202Txt(160, 62, 'x = 0 — exempt, honestly', 10.5, dm202c.red, 'middle', '700'))
  parts.push(dm202Txt(160, 88, 'f(0) = 3·0 + 7·0 + 2 = 2', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(160, 110, '12·0² = 0', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(160, 132, '2 ≤ 0 FALSE — and fine:', 10.5, dm202c.red, 'middle'))
  parts.push(dm202Txt(160, 154, 'x = 0 sits inside the gate k = 1;', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(160, 172, 'no promise covers it,', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(160, 190, 'and none is needed', 10, dm202c.ink, 'middle'))
  parts.push(dm202Rect(280, 40, 200, 180, dm202c.panel, 0.6, dm202c.sep, 1.4))
  parts.push(dm202Txt(380, 62, 'x = 1 — the witness', 10.5, dm202c.green, 'middle', '700'))
  parts.push(dm202Txt(380, 88, 'f(1) = 3 + 7 + 2 = 12', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 110, '12·1² = 12', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 132, '12 ≤ 12 TRUE — EQUALITY', 10.5, dm202c.green, 'middle', '700'))
  parts.push(dm202Txt(380, 154, 'C = 12 is the smallest constant', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 172, 'the gate k = 1 permits:', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 190, 'f(1)/1² = 12 forces it', 10, dm202c.ink, 'middle'))
  parts.push(dm202Rect(500, 40, 200, 180, dm202c.faint, 0.4, dm202c.green, 1.4))
  parts.push(dm202Txt(600, 62, 'x = 10 — the promise zone', 10.5, dm202c.tealInk, 'middle', '700'))
  parts.push(dm202Txt(600, 88, 'f(10) = 300 + 70 + 2 = 372', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(600, 110, '12·10² = 1200', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(600, 132, '372 ≤ 1200 TRUE', 10.5, dm202c.tealInk, 'middle', '700'))
  parts.push(dm202Txt(600, 154, 'slack 828 and widening:', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(600, 172, 'the certificate holds for', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(600, 190, 'every x ≥ 1 by the split', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 250, 'smaller C at this gate? the ratio f(1)/1² = 12 forbids it — C = 11 must move the gate to k = 2 (f(2) = 28 ≤ 11·4 = 44 holds)', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 268, 'witness pairs are not unique: (C, k) = (12, 1), (13, 1), (11, 2) all certify — the definition asks for SOME pair; the leanest tells the tightest story', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 284, 'The k = 1 witness verified at x = 1: the bound fails exempt at x = 0, holds with equality at x = 1, and holds with slack at x = 10', 'Three check panels. At x = 0 the polynomial value 2 exceeds the allowance 0, but x = 0 sits inside the gate k = 1, so the failure is exempt. At x = 1 the value is 12 against the allowance 12 — equality, the tight witness, and C = 12 is the smallest constant this gate permits. At x = 10 the value is 372 against 1200 with slack 828. Footnotes note that C = 11 would need the gate moved to k = 2 and that witness pairs are not unique.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the census row at n = 10, computed class by    */
/* class, with the honest log/√ wrinkle flagged                        */
/* ------------------------------------------------------------------ */
const dm202S2 = (): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'S2 — THE CENSUS ROW AT n = 10, COMPUTED', 13, dm202c.ink, 'middle', '700'))
  const cells: Array<{ c: string; v: string; sub: string; hot: boolean }> = [
    { c: '1', v: '1', sub: 'the floor', hot: false },
    { c: 'log₂ n', v: '≈ 3.32', sub: 'between 2³ and 2⁴', hot: false },
    { c: '√n', v: '≈ 3.16', sub: 'THE WRINKLE', hot: true },
    { c: 'n', v: '10', sub: 'the line', hot: false },
    { c: 'n log₂ n', v: '≈ 33.22', sub: '10 × 3.32', hot: false },
    { c: 'n²', v: '100', sub: '10·10', hot: false },
    { c: 'n³', v: '1000', sub: '10·10·10', hot: false },
    { c: '2ⁿ', v: '1024', sub: 'the tenth doubling', hot: false },
    { c: 'n!', v: '3,628,800', sub: '1·2·⋯·10', hot: true },
  ]
  for (let i = 0; i < cells.length; i++) {
    const x = 24 + i * 80
    const cell = cells[i]
    parts.push(dm202Rect(x, 44, 72, 100, cell.hot ? dm202c.panel2 : dm202c.panel, cell.hot ? 0.7 : 0.55, cell.hot ? dm202c.orange : dm202c.sep, 1.4))
    parts.push(dm202Txt(x + 36, 66, cell.c, 10.5, dm202c.tealInk, 'middle', '700'))
    parts.push(dm202Txt(x + 36, 92, cell.v, 11, cell.hot ? dm202c.red : dm202c.ink, 'middle', '700'))
    parts.push(dm202Txt(x + 36, 114, cell.sub, 8.5, cell.hot ? dm202c.red : dm202c.mid, 'middle', '600'))
  }
  parts.push(dm202Txt(380, 172, 'in census order the row runs 1, 3.32, 3.16, 10, 33.22, 100, 1000, 1024, 3,628,800 — every step rises except ONE:', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 190, '√10 ≈ 3.16 sits BELOW log₂ 10 ≈ 3.32 — the pair swaps for good at n = 16 (4 = 4 there), and the chain is eventual', 10.5, dm202c.red, 'middle', '700'))
  parts.push(dm202Txt(380, 222, 'computations: log₂ 10 = 3.3219281; 10 × log₂ 10 = 33.219281 ≈ 33.22; √10 = 3.1622777; 2¹⁰ by ten doublings; 10! = 3,628,800 by the product', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 240, 'the census chain is an EVENTUAL order — read at a small station it can invert locally, which is exactly how the examination builds its distractors', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 258, 'The hierarchy row at n = 10 computed class by class: 1, about 3.32, about 3.16, 10, about 33.22, 100, 1000, 1024 and 3,628,800, with the log and root wrinkle flagged', 'Nine small panels, one per growth class, each with the class name, its value at n = 10 and a computation note. The square root panel and the factorial panel are highlighted. Text below states that the row rises at every step except the square root, which sits below log base 2 of 10 at this station, swapping for good at n = 16; the computations are listed, and a footnote states that the census chain is an eventual order.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — a bound checked at specific points: the        */
/* sum-rule witness 4x² + 8x + 3 ≤ 24x² at x = 1, 5, 10                */
/* ------------------------------------------------------------------ */
const dm202S3 = (): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'S3 — THE SUM-RULE BOUND, CHECKED AT THREE POINTS', 13, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(380, 44, 'the bound: 4x² + 8x + 3 ≤ 24x² for all x ≥ 1 — C = 24 = 12 + 12, the sum rule', 11.5, dm202c.ink, 'middle', '700'))
  const cols: Array<{ x: number; poly: string; allow: string; verdict: string; margin: string }> = [
    { x: 160, poly: '4 + 8 + 3 = 15', allow: '24·1² = 24', verdict: '15 ≤ 24 — HOLDS', margin: 'margin 9' },
    { x: 380, poly: '100 + 40 + 3 = 143', allow: '24·5² = 600', verdict: '143 ≤ 600 — HOLDS', margin: 'margin 457' },
    { x: 600, poly: '400 + 80 + 3 = 483', allow: '24·10² = 2400', verdict: '483 ≤ 2400 — HOLDS', margin: 'margin 1917' },
  ]
  for (let i = 0; i < cols.length; i++) {
    const c = cols[i]
    parts.push(dm202Rect(c.x - 100, 62, 200, 150, i === 2 ? dm202c.panel : dm202c.panel, i === 2 ? 0.65 : 0.5, dm202c.sep, 1.4))
    parts.push(dm202Txt(c.x, 84, `x = ${[1, 5, 10][i]}`, 11, dm202c.tealInk, 'middle', '700'))
    parts.push(dm202Txt(c.x, 108, `4x² + 8x + 3 = ${['15', '143', '483'][i]}`, 10.5, dm202c.ink, 'middle'))
    parts.push(dm202Txt(c.x, 126, `the polynomial: ${c.poly.split('= ')[1]}`, 10.5, dm202c.ink, 'middle'))
    parts.push(dm202Txt(c.x, 148, c.allow, 10.5, dm202c.ink, 'middle'))
    parts.push(dm202Txt(c.x, 172, c.verdict, 10.5, dm202c.green, 'middle', '700'))
    parts.push(dm202Txt(c.x, 196, c.margin, 10, dm202c.mid, 'middle'))
  }
  parts.push(dm202Txt(380, 240, 'and the exact pair-sum at x = 10: (f + g)(10) = 372 + 110 = 482 with g(x) = x² + x — one below the witness polynomial’s 483: the stray constant', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 268, 'three checks verify three points — the PROOF is the algebra: 8x ≤ 8x² and 3 ≤ 3x² for x ≥ 1, so 4x² + 8x + 3 ≤ 15x² ≤ 24x²', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 286, 'The sum-rule bound 4x² + 8x + 3 at most 24x² checked at x = 1, x = 5 and x = 10, each holding with a widening margin', 'Three check panels. At x = 1 the polynomial value is 15 against the allowance 24, margin 9. At x = 5 the value is 143 against 600, margin 457. At x = 10 the value is 483 against 2400, margin 1917. A note gives the exact pair-sum 372 + 110 = 482 with the partner x² + x, one below the witness polynomial value; a footnote states that the proof is the algebra 8x at most 8x² and 3 at most 3x², giving 15x² at most 24x².', parts)
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                           */
/* ------------------------------------------------------------------ */
export const lessonDm202: Lesson = {
  id: 'dm-the-growth-of-functions-big-o-and-its-kin',
  number: '2.2',
  title: 'The Growth of Functions: Big-O and Its Kin',
  concepts: [
    'big-O',
    'big-Omega',
    'big-Theta',
    'witness constants C and k',
    'the growth hierarchy',
    'the leading-term law',
  ],
  objectives: [
    'Define big-O formally and read it as a certificate carried by the two constants C and k, verifying that 3x² + 7x + 2 ≤ 12x² for all x ≥ 1 because 7x ≤ 7x² and 2 ≤ 2x²',
    'Define big-Ω and big-Θ with matching honesty, certify the sandwich 3x² ≤ 3x² + 7x + 2 ≤ 12x², and apply the theorem that Θ is exactly O together with Ω',
    'Recite the growth census 1 < log₂ n < √n < n < n log₂ n < n² < n³ < 2ⁿ < n!, evaluate it at the stations n = 10 and n = 20, and honour the 2.4% kilo note',
    'Compute the log ladder without a calculator — log₂(1024) = 10, log₂(1,048,576) = 20, log₂(50) = 5.6438562 — and use rung counting to price any power of two',
    'Run the arithmetic of growth: the sum rule with C = 24 = 12 + 12, the product rule x²·x³ = x⁵, and the leading-term law 7 + 2/n with its halving gap',
    'Classify polynomial growth by degree, refuse the O-means-equality trap, and read the GATE CS register: find O, Ω and Θ of a polynomial, order function lists, run the log tricks',
  ],
  prerequisites: ['dm-algorithms-as-objects', 'dm-sets-functions-and-sequences-at-work'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the handoff from 2.1 and the plan                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 2.1 closed with a ledger of step counts, and every entry in it was a function of the input size. Searching the register [17, 23, 8, 41, 15, 29] for 41 cost 4 comparisons, because 41 sat in the fourth seat; searching for 29 cost 6, the whole register — the worst case, the count n itself. Finding the maximum of [7, 12, 3, 19, 8] cost exactly n − 1 = 4 comparisons, one per challenger after the first. The halving loop brought 64 down to 1 in 6 steps and 100 down in 7 — counts shaped like log₂ n. In other words: the answer to "how many steps does this algorithm take?" is not a number but a FUNCTION, its graph rising (or flatlining) as n grows. This lesson builds the scale on which those functions get weighed. The question stops being "how many steps?" and becomes "how does the count GROW?" — and the answer, it turns out, does not depend on the machine that runs the algorithm at all.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, the case for a scale at all: why raw step counts are incomparable across machines, and what "roughly the same growth" must mean if it is to mean anything. Second, big-O itself, defined honestly — a formal definition with two constants, a certificate worked in full for the chapter’s spine polynomial 3x² + 7x + 2, and the warning that O is a ceiling and never an equality. Third, the kin: big-Ω for lower bounds, big-Θ for the exact class, and the sandwich theorem that welds them. Fourth, the hierarchy — the census 1 < log n < √n < n < n log n < n² < n³ < 2ⁿ < n!, read at the pinned stations n = 10 and n = 20, with the factorial wall at the top of it. Fifth, the arithmetic of growth: the sum rule, the product rule and the leading-term law. Sixth, the examination register — the GATE CS costumes this material wears — and the handoff to lesson 2.3, where the census goes to work on real algorithms. Every number in this lesson was computed and re-checked by the chapter’s pin engine before a word of the prose was written; the figures are drawn from the arithmetic, never the other way round.',
    },

    /* -------------------------------------------------------------- */
    /* 1. why step counts need a scale                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why Step Counts Need a Scale' },
    {
      kind: 'para',
      text: 'Begin with an embarrassment. Suppose the linear search of lesson 2.1 is run twice: once on a laptop from 1996, once on one from today. On the old machine each comparison costs, say, a microsecond; on the new one, twenty nanoseconds — the new machine is fifty times faster. The worst-case search over the six-seat register takes 6 microseconds there and 120 nanoseconds here: as MEASURED times, the two runs are not even close. Yet every programmer says the two runs cost "the same thing", and every computer scientist agrees. The reconciliation is that the cost being compared is not the time but the SHAPE of the growth: both searches scan one seat per comparison, so both counts are the identity function c(n) = n; doubling the register doubles both counts; a fiftyfold speedup moves the graph by a constant factor and nothing more. The honest comparison of algorithms therefore ignores constant factors — deliberately, systematically, by statute — and the statute is what this lesson writes down. Machines differ; growth does not.',
    },
    {
      kind: 'para',
      text: 'But "ignore constants" is easier said than defined, and three candidate readings die on inspection. Rounding is no scale: 372 is "about" 400 to an engineer and "about" 500 to an optimist, and no mathematics can live on that. Percentages are no better: they are constants in disguise — a 5% change is a constant factor of 1.05, and we have just agreed to ignore those. And exact equality of formulas is far too strict: is n − 1 the same size as n? Intuitively yes — one seat saved at a stadium — yet the formulas differ. What survives is a relation between functions that ignores, first, constant multiples and, second, the finitely many small inputs where any algorithm may sputter on start-up costs. That relation — "eventually, up to a constant factor, f stays below g" — is big-O, and it is one of the most successful notations ever written down.',
    },
    {
      kind: 'list',
      items: [
        'linear search, worst case: the count is c(n) = n — the hunted value sits in the last seat, or nowhere (lesson 2.1 ran 29 → 6 comparisons on the six-seat register)',
        'finding the maximum: c(n) = n − 1 — one comparison per challenger after the first (4 comparisons on [7, 12, 3, 19, 8])',
        'the halving loop: c(n) ≈ log₂ n — 6 steps for 64, and 7 = ⌈log₂ 100⌉ for 100',
        'the Gauss formula 1 + 2 + ⋯ + 100 = 5050: a fixed handful of operations whatever n is — the constant class, which lesson 2.3 names O(1)',
      ],
    },
    {
      kind: 'para',
      text: 'This lesson needs a polynomial to interrogate, and the chapter has pinned one: the spine f(x) = 3x² + 7x + 2 — a quadratic leading term with a linear tail and a constant start, exactly the shape of a step count that scans pairs, wearing three different coats. The engine has already computed its stations: f(1) = 12 and f(10) = 372. The question this lesson answers is: what is the CLASS of this function? The candidates are easy to state — is it like 3x² (its own leading term), like 12x² (four copies of that), like x³ (a class up), like 7x + 2 (a class down)? The scale must return ONE verdict, and the verdict must be checkable by arithmetic rather than by taste.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census question',
      text: 'The metaphor this book uses for growth classes is a census: not "how heavy is this resident?" (a constant-factor question, machine-dependent, ignorable) but "which street do they live on?" (a class question, machine-independent, decisive). The streets of the growth census are named 1, log₂ n, √n, n, n log₂ n, n², n³, 2ⁿ, n! — nine addresses, one hierarchy, section fou’s whole subject. Big-O, big-Ω and big-Θ are the registra’s instruments: O certifies an upper address, Ω a lower one, and Θ the exact street. When this lesson says the spine is Θ(x²), it is a census verdict: the resident lives on the quadratic street, between three copies and twelve copies of the street itself.',
    },

    /* -------------------------------------------------------------- */
    /* 2. big-O, defined honestly                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Big-O, Defined Honestly' },
    {
      kind: 'para',
      text: 'The definition is a statute, and the statute deserves its exact words. Recall from lesson 1.3, Sets, Functions and Sequences at Work, that a function is a machine with inputs and outputs; big-O is then a RELATION between two such machines, written with a constant C (how many copies of the second machine cover the first) and a gate k (beyond which the covering must hold). Here is the statute, once in words with the quantifiers showing, and once in symbols.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Big-O',
      text: 'A function f is said to be O(g) — "big-O of g", an UPPER bound — if there exist constants C and k such that |f(x)| ≤ C|g(x)| for every x with x > k. Thus 3x² + 7x + 2 is O(x²), witnessed by C = 12 and k = 1: for every x beyond the gate 1, the polynomial stays under twelve copies of x². The two constants are the CERTIFICATE — produce one pair that works and the claim is proved: no limit, no calculus, one exhibited pair. Thus the grammar is always "f is AT WORST of the order of g" — never "f equals g".',
    },
    {
      kind: 'equation',
      latex: 'f(x) \\text{ is } O(g(x)) \\;\\Longleftrightarrow\\; \\exists\\, C, k: \\; |f(x)| \\le C\\,|g(x)| \\;\\text{ for all } x > k \\tag{2.1}',
      note: 'Read the quantifiers in order: there exist (the existential pair — one witness suffices) constants C and k such that for every x beyond k, the size of f is at most C copies of the size of g. The absolute values are honesty for functions that dip negative; on step counts, which are never negative, they are silent.',
    },
    {
      kind: 'para',
      text: 'Three remarks before the machine. First, the gate k is not a loophole but a necessity: it exempts the finitely many small inputs, and it is what lets n − 1 be O(n) and lets a polynomia’s constant start be paid for once x grows. Second, the pair (C, k) is existential: the definition asks for SOME pair, not a best pair — different pairs certify the same claim, and the leanest tells the tightest story. Third, the inequality must hold for EVERY x beyond the gate — infinitely many of them — which is why certificates are proved by algebra (a three-term split, below) and never by test runs, however long: a loop over x can only ever falsify. Figure F2 draws the whole arrangement as a machine with a gate.',
    },
    {
      kind: 'figure',
      caption: 'The definition machine, drawn from the spin’s own arithmetic. The input x rides the belt rightward; the orange gate badge at k = 1 splits the belt into the exempt zone (finitely many small inputs, where the definition promises nothing) and the promise zone (every x beyond the gate, where |f(x)| ≤ C|g(x)| must hold without exception); the amber badge is the constant C — how many copies of g must be stacked to cover f. The three check columns run the spine at x = 0, x = 1 and x = 10: at x = 0 the bound fails (f(0) = 2 against 12·0² = 0) and that is fine, for x = 0 sits inside the gate; at x = 1 the bound holds with equality, f(1) = 12 = 12·1² — the tight witness; at x = 10 it holds with room, 372 ≤ 1200. The footnotes carry the two quiet theorems: no finite C works with k = 0 (the ratio f(x)/x² blows up as x runs to 0), and the definition needs only SOME exhibited pair.',
      svg: dm202F2(
        'The definition machine: the C and k gate, with the spine polynomial checked at x = 0, x = 1 and x = 10',
        'A machine diagram. A belt with an exempt zone for x at most k and a promise zone for x beyond k, separated by an orange gate badge marked k = 1; an amber badge marked C stands above. Three check panels below: at x = 0 the bound fails and is exempt; at x = 1 the bound holds with equality, f(1) = 12 = 12 times 1 squared, the tight witness; at x = 10 it holds, 372 at most 1200. Footnotes state that no finite C works with k = 0 and that one exhibited witness pair settles the claim.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the spin’s certificate, worked in full — every inequality named, checked and tight. The claim is that f(x) = 3x² + 7x + 2 is O(x²) with C = 12 and k = 1; the proof pays each minor term of the polynomial with copies of the square, and the arithmetic at the gate is an equality, f(1) = 12 = 12·1² — the engin’s pinned witness — which is exactly as tight as a certificate can be.',
    },
    {
      kind: 'derivation',
      title: 'The spine certificate, worked in full',
      statement: 'Claim: f(x) = 3x² + 7x + 2 is O(x²). A certificate is a pair (C, k); we exhibit C = 12, k = 1 and prove it by the three-term split.',
      steps: [
        {
          label: 'State the target',
          formula: '3x^2 + 7x + 2 \\;\\le\\; C\\,x^2 \\quad \\text{for all } x \\ge 1',
          explanation: 'We must dominate two minor terms — the linear tail 7x and the constant 2 — using multiples of x² alone. The gate k = 1 is chosen because at x = 1 every term is at most its own square-multiple, as the next two steps show.',
        },
        {
          label: 'Bound the linear tail',
          formula: '7x \\le 7x^2 \\quad (x \\ge 1)',
          explanation: 'Divide by 7: the claim is x ≤ x², that is x² − x = x(x − 1) ≥ 0, which holds for x ≥ 1 (and for x ≤ 0). On the promise zone the linear tail is paid for with seven copies of x².',
        },
        {
          label: 'Bound the constant',
          formula: '2 \\le 2x^2 \\quad (x \\ge 1)',
          explanation: 'Divide by 2: the claim is 1 ≤ x², true whenever |x| ≥ 1 — in particular on the whole promise zone. Even the constant start of the polynomial is paid for with two copies of x².',
        },
        {
          label: 'Add the three bounds',
          formula: '3x^2 + 7x + 2 \\;\\le\\; 3x^2 + 7x^2 + 2x^2 \\;=\\; 12x^2',
          explanation: 'Sum the three inequalities term by term: the polynomial never exceeds twelve copies of x² anywhere on the zone — the certificate closes with C = 12, k = 1.',
        },
        {
          label: 'Check the tightness',
          formula: 'f(1) = 3 + 7 + 2 = 12 = 12 \\cdot 1^2',
          explanation: 'At the gate the bound is an equality — 12 against 12 — so C = 12 is the smallest constant this gate permits: any C below 12 fails at x = 1 itself. And the slack only grows: at x = 10 the polynomial stands at 372 against the allowance 12·10² = 1200.',
        },
      ],
      result: '3x² + 7x + 2 ≤ 12x² for all x ≥ 1 — the spine is O(x²) with C = 12, k = 1, tight at the witness x = 1 where f(1) = 12 = 12·1² exactly.',
    },
    {
      kind: 'equation',
      latex: '3x^2 + 7x + 2 \\;\\le\\; 3x^2 + 7x^2 + 2x^2 \\;=\\; 12x^2 \\qquad (x \\ge 1) \\tag{2.2}',
      note: 'The certificate in one line: the linear tail 7x is paid with seven squares (7x ≤ 7x² for x ≥ 1), the constant 2 with two squares (2 ≤ 2x²), and the leading term pays itself. At the gate, f(1) = 12 = 12·1² — equality, the k = 1 witness; at x = 10, f(10) = 372 against the allowance 1200.',
    },
    {
      kind: 'figure',
      caption: 'The certificate picture, every point computed from the arithmetic. The amber ceiling 12x² and the teal floor 3x² open into a cone (filled faint) that never closes; the green spine f(x) = 3x² + 7x + 2 runs between them for the whole visible range — touching the ceiling exactly once, at x = 1, where f(1) = 12 = 12·1² (the orange witness dot with its halo), and reaching 372 against the ceilin’s 1200 at x = 10. The dashed red spread line at x = 10 reads the sandwich at that station: 300 ≤ 372 ≤ 1200. The footnotes carry both certificates: the O-certificate above (C = 12, k = 1, by the 7x ≤ 7x² and 2 ≤ 2x² split) and the Ω floor below (C = 3), whose union — the sandwich — section three welds into Θ(x²).',
      svg: dm202F1(
        'The certificate picture: f(x) = 3x² + 7x + 2 drawn against the ceiling 12x² and the floor 3x², the sandwich cone',
        'A line chart from x = 0 to 10 and y = 0 to 1200. A faint teal cone opens between the teal floor curve 3x² and the amber ceiling curve 12x²; a thick green curve f(x) = 3x² + 7x + 2 runs between them, with orange witness dots at x = 1 (labelled f(1) = 12 = 12 times 1 squared, the k = 1 witness) and at x = 10 (labelled f(10) = 372). A dashed red line at x = 10 marks the spread 300 at most 372 at most 1200. Footnotes state the O-certificate with C = 12, k = 1, and the Ω floor with C = 3, hence Θ(x²) by the sandwich.',
      ),
    },
    {
      kind: 'algorithm',
      title: 'Certifying O — the witness search',
      lines: [
        { code: 'given f, g: choose the gate k (exempt every x ≤ k)', note: 'the gate is a budget of free small inputs' },
        { code: 'for each minor term of f: bound it by a multiple of the lead term', note: 'on the spine: 7x ≤ 7x², then 2 ≤ 2x² — each tail paid in squares' },
        { code: 'add the multiples: C = the coefficient sum', note: '3 + 7 + 2 = 12 on the spine: C = 12' },
        { code: 'check tightness at the gate: compute f(k) and C·g(k)', note: 'f(1) = 12 = 12·1² — equality: as lean as this gate allows' },
        { code: 'verify by ALGEBRA, never by sampling', note: 'a loop over x can only falsify; the inequality must hold for every x beyond k at once' },
      ],
      note: 'The last line is the machin’s honesty clause: infinitely many x live beyond any gate, so the check is a proof — the three-term split — and not a test run. The engine that pinned this lesson checked the certificate for x = 1 through 199, but the mathematics holds for every x ≥ 1.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'O is an upper bound, never an equality',
      text: 'The classic misread, priced once: treating O as "equals". The spine is O(x²) — and equally O(x³), O(x⁴), O(2ⁿ): every upper address certifies, because a function under twelve copies of x² is surely under twelve copies of anything bigger. Big-O is a CEILING, the grammar is "f is AT WORST of the order of g", and the equals sign in f = O(g) is a hundred-year-old abuse of notation — an arrow, not an equation. The examination traps are built on this: an option that says "f is O(n³), therefore f is not O(n²)" is exactly backwards — the weaker claim (the higher address) is always implied by the stronger. And what O does not promise is any lower bound at all; for the floor of the scale you need the kin of the next section.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Bachmann, Landau, Knuth',
      text: 'The O symbol first appeared in Paul Bachman’s 1894 treatise on analytic number theory, and Edmund Landau popularized it so thoroughly that the whole family is often called Landau notation. The algorithmic senses of Ω and Θ are younger: Donald Knut’s 1976 essay "Big Omicron and big Omega and big Theta" fixed the meanings this lesson uses and argued for their adoption in the analysis of algorithms — which the field duly did. The notation is thus a working mathematicia’s tool, a century old, borrowed whole into computer science: when the CS shel’s books Algorithms and Data Structures classify a sort or a search, they are speaking Landau with Knut’s accent.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the kin: Ω and Θ                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Kin: Ω and Θ' },
    {
      kind: 'para',
      text: 'A ceiling alone is half a scale. If the spine is certified O(x²) — at worst quadratic — the natural complements are the mirror question (at BEST how fast does it grow? what is the floor?) and the combination (is the ceiling honest, or wildly loose?). Big-Omega answers the first, big-Theta the second, and both are defined with exactly the same honesty as big-O: constants, a gate, an inequality — only the direction of the inequality turns.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Big-Omega',
      text: 'A function f is said to be Ω(g) — "big-Omega of g", a LOWER bound — if there exist constants C and k such that |f(x)| ≥ C|g(x)| for every x with x > k. Thus 3x² + 7x + 2 is Ω(x²), witnessed by C = 3 and k = 0: for every non-negative x the polynomial stays above three copies of x², because its tail terms 7x and 2 never go negative there. The reading is "f is AT LEAST of the order of g": Ω certifies that beyond the gate the work never falls below C copies of g — a floor the function never digs through.',
    },
    {
      kind: 'equation',
      latex: 'f(x) \\text{ is } \\Omega(g(x)) \\;\\Longleftrightarrow\\; \\exists\\, C, k: \\; |f(x)| \\ge C\\,|g(x)| \\;\\text{ for all } x > k \\tag{2.3}',
      note: 'The mirror statute: the same existential pair, the same gate, the inequality flipped. On the spine the lower certificate needs no gate at all — 3x² ≤ 3x² + 7x + 2 holds for every x ≥ 0 (C = 3, k = 0), because the leading term is a floor the tail never digs through.',
    },
    {
      kind: 'derivation',
      title: 'The Ω certificate and the sandwich',
      statement: 'Claim: f(x) = 3x² + 7x + 2 is Ω(x²) with C = 3, k = 0 — and hence, with the O-certificate already in hand, Θ(x²).',
      steps: [
        {
          label: 'Read the definition downward',
          formula: '3x^2 \\;\\le\\; 3x^2 + 7x + 2',
          explanation: 'For x ≥ 0 both tail terms are non-negative — 7x ≥ 0 and 2 > 0 — so the leading term never exceeds the whole polynomial: three copies of x² are already below f. No gate is needed: k = 0 serves.',
        },
        {
          label: 'Invoke the theorem',
          formula: 'f = O(x^2) \\;\\wedge\\; f = \\Omega(x^2) \\;\\Longrightarrow\\; f = \\Theta(x^2)',
          explanation: 'The upper certificate of the previous section and the lower certificate just exhibited close the sandwich; the theorem below welds the two into the exact class.',
        },
        {
          label: 'Write the sandwich',
          formula: '3x^2 \\;\\le\\; 3x^2 + 7x + 2 \\;\\le\\; 12x^2 \\qquad (x \\ge 1)',
          explanation: 'Both bounds live on the common zone x ≥ 1: the polynomial is trapped between three copies of x² and twelve copies of it — never below the floor class, never above the ceiling class.',
        },
        {
          label: 'Name the verdict',
          formula: 'f(x) = \\Theta(x^2)',
          explanation: 'Exactly quadratic growth: the class of 3x², of 12x², of every ax² with a > 0 — one class, many constants. That is the Θ-census: same street, house numbers irrelevant.',
        },
      ],
      result: '3x² ≤ f(x) ≤ 12x² for all x ≥ 1, with the Ω side living even at k = 0 — hence f = Θ(x²): the spine is exactly a quadratic.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Big-Theta',
      text: 'A function f is said to be Θ(g) — "big-Theta of g", the EXACT class — if f is both O(g) and Ω(g): there exist constants C₁, C₂ and k such that C₁|g(x)| ≤ |f(x)| ≤ C₂|g(x)| for every x > k. Thus the spine is Θ(x²) by the sandwich 3x² ≤ 3x² + 7x + 2 ≤ 12x², live for x ≥ 1: three copies of the square below, twelve above, the polynomial between them forever. Θ is the census verdict — same street, constants irrelevant — and the strongest of the three claims: it says the ceiling was honest, not merely legal.',
    },
    {
      kind: 'equation',
      latex: 'C_1\\,|g(x)| \\;\\le\\; |f(x)| \\;\\le\\; C_2\\,|g(x)| \\;\\; (x > k) \\qquad\\Longleftrightarrow\\qquad f = \\Theta(g) \\tag{2.4}',
      note: 'The sandwich form of Θ. On the spine: 3x² ≤ 3x² + 7x + 2 ≤ 12x² for x ≥ 1, with C₁ = 3 and C₂ = 12 — the two constants may differ, and here they differ by a factor of four, which bothers nobody and should not: the class is the street, not the house number.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Θ theorem: f = Θ(g) if and only if f = O(g) AND f = Ω(g)',
      text: 'The theorem that welds the kin. If f is both O(g) and Ω(g), then some pair of certificates gives C₁|g| ≤ |f| ≤ C₂|g| beyond a common gate — take k to be the larger of the two gates and the sandwich closes. Conversely, a sandwich is an upper certificate and a lower certificate at once, so Θ immediately yields both. Thus Θ is not a third scale but the MEETING of the two: ceiling and floor at the same address. The spine demonstrates the theorem end to end — the O-certificate (C = 12, k = 1) and the Ω-certificate (C = 3, k = 0) close to 3x² ≤ f(x) ≤ 12x² on x ≥ 1, which is Θ(x²): the exact class, the census verdict.',
    },
    {
      kind: 'figure',
      caption: 'The sandwich, zoomed to where the eye can part the curves (Figure F1 drew the full cone to x = 10; here x runs only to 3, y to 120). The faint cone between the teal floor 3x² and the amber ceiling 12x² opens from the origin; the green spine f(x) = 3x² + 7x + 2 runs inside it — touching the ceiling exactly once, at the witness column x = 1, where f(1) = 12 = 12·1² and the certificate is tight (orange); at the column x = 2 the sandwich reads 12 ≤ 28 ≤ 48 (red dashes). Both walls are the same SHAPE, quadratic, differing only by constants — and constants are the one thing the census forgives; that is what a growth class is: a family, f between C₁g and C₂g, all residents of one street.',
      svg: dm202F8(
        'The sandwich cone zoomed: 3x² below, 12x² above, and the spine polynomial f(x) = 3x² + 7x + 2 between them',
        'A line chart from x = 0.4 to 3 and y = 0 to 120. A faint teal cone opens between the teal floor curve 3x² and the amber ceiling curve 12x²; the thick green spine curve runs between them. At x = 1 an orange witness dot marks f(1) = 12 = 12 times 1 squared, where the ceiling touches the spine; at x = 2 a dashed red column reads 12 at most 28 at most 48. Footnotes state the sandwich 3x² at most f(x) at most 12x² for x at least 1, hence Θ(x²) by the theorem, and that Figure F1 draws the full cone to x = 10.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the sandwich once more as a picture, because Figure F8 is what Θ feels like: the floor rising as 3x², the ceiling rising faster as 12x², and the spine trapped between them — touching the ceiling exactly once, at the gate x = 1, and pulling away from it ever after (at x = 10 the gap between spine and ceiling is 1200 − 372 = 828, and it only widens). The polynomial never escapes the cone because both walls are quadratic, the same shape, differing only by constants. This is the precise sense in which 3x², f and 12x² are THE SAME FUNCTION for census purposes: kin, not clones — and the examination’s phrase for it is "the same order of growth".',
    },

    /* -------------------------------------------------------------- */
    /* 4. the hierarchy                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Hierarchy' },
    {
      kind: 'para',
      text: 'With three instruments — O for ceilings, Ω for floors, Θ for streets — the census can be taken. The standard addresses, in order, are the constant class, the logarithm, the square root, the line, the linearithm n log n, the square, the cube, the exponential, and the factorial. Equation (2.5) is the chain, and it is the single most quoted line in the analysis of algorithms: every inequality in it is a promise about LARGE n, certified by algebra — ratios that run to infinity decide each link, and the engine pinned the stations where the promises come true. The table reads the chain at the two stations this chapter owns, n = 10 and n = 20; the chart draws it; the wall at the top deserves its own figure.',
    },
    {
      kind: 'equation',
      latex: '1 \\;<\\; \\log_2 n \\;<\\; \\sqrt{n} \\;<\\; n \\;<\\; n \\log_2 n \\;<\\; n^2 \\;<\\; n^3 \\;<\\; 2^n \\;<\\; n! \\tag{2.5}',
      note: 'The census chain, read left to right: each class eventually dominates the one before it — nine addresses, from the constant class (work independent of n) to the factorial (work that multiplies as it goes). Every inequality is eventual: the wrinkle at the √n link is priced in the warning below.',
    },
    {
      kind: 'figure',
      caption: 'The growth census on one grid, log-scale honest: no linear page could hold n² and n! on the same axis, so the vertical axis counts powers of ten — each gridline a factor of ten, labelled 1, 10, 10², …, 10¹⁰ — and on such a grid the SLOPE of a curve is its class. All nine classes are drawn as code-computed curves from n = 2 to n = 32: the flat 1, the slow climb of log₂ n, the braided pair log₂ n (teal) and √n (dashed green — they cross at n = 16, the wrinkle priced below), the line n, the linearithm n log₂ n, then n², n³, and the red exponential 2ⁿ already at four billion at n = 32. The factorial does not stay in the frame: the ink curve leaves through the roof at n = 13 (13! ≈ 6.2 × 10⁹), its exit arrow labelled — the undrawability is the lesson. The dashed amber line at n = 10 is the census station, with orange dots marking every class at that station: n³ = 1000 and 2ⁿ = 1024 sit 2.4% apart there, and n! = 3,628,800 stands alone.',
      svg: dm202F4(
        'The growth hierarchy chart: the census classes as curves on one log-scale grid, with the n = 10 census line and the factorial leaving the frame',
        'A line chart with a logarithmic vertical axis from 1 to ten billion, n running from 2 to 32. Nine curves are drawn: the constant 1 flat on the axis; log₂ n in teal and √n in dashed green braided close; n in lime; n log₂ n in teal ink; n² in amber; n³ in orange; 2ⁿ in red; and the factorial in ink, which exits the top of the frame at n = 13 with an arrow. A dashed amber census line at n = 10 carries orange dots on every class, with labels n! = 3,628,800 and the pair n³ = 1000 and 2ⁿ = 1024 within 2.4 percent. Footnotes state that the slope of a curve is its class and that the log and root pair cross at n = 16.',
      ),
    },
    {
      kind: 'table',
      caption: 'The growth census at the two pinned stations — every value engine-computed before this prose was written. Read the columns as stations on the same line: at n = 10 the exponential 2ⁿ edges past the cubic n³ for the first time (1024 against 1000 — the 2.4% echo), while the factorial already stands about 3,543 times taller; at n = 20 the factorial has left every other class twelve orders of magnitude behind. The √n row carries the chain’s one honest wrinkle, priced in the warning after the table.',
      head: ['the class', 'at n = 10', 'at n = 20', 'the reading'],
      rows: [
        ['1', '1', '1', 'the constant class — work independent of n'],
        ['log₂ n', '≈ 3.32', '≈ 4.32', 'ten rungs a thousand, twenty a million'],
        ['√n', '≈ 3.16 — below log₂ 10!', '≈ 4.47', 'crosses log₂ n at n = 4 and n = 16; above for good from n = 17'],
        ['n', '10', '20', 'the linear class — doubling n doubles the work'],
        ['n log₂ n', '≈ 33.22', '≈ 86.44', 'a linear climb priced by a logarithm'],
        ['n²', '100', '400', 'the quadratic census — doubling n quadruples it'],
        ['n³', '1000', '8000', 'the cubic class — ×8 per doubling'],
        ['2ⁿ', '1024', '1,048,576', 'the exponential — doubling n squares it'],
        ['n!', '3,628,800', '2,432,902,008,176,640,000', 'the factorial wall — quotient 20! ÷ 2²⁰ = 2,320,196,159,531'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the n = 10 column as a story. The constant 1 and the logarithm ≈ 3.32 are the cheap seats — a search that halved its way to one item in ten would pay three or four probes. The line costs 10, the linearithm ≈ 33.22, the square 100, the cube 1000. Then the first cliff: 2¹⁰ = 1024 edges past n³ = 1000 for the first time — the census’s closest race, decided by 2.4% (1024 against 1000, the binary kilo against the decimal one). At n = 9 the race still belongs to the cube (729 against 512); at n = 10 the exponential takes a lead it never again loses. And the factorial has already left: 10! = 3,628,800 — three and a half million against the exponential’s thousand, the two top classes a factor of 3,543 apart at this small station.',
    },
    {
      kind: 'para',
      text: 'The n = 20 column tells it again, louder. The square has climbed only to 400 — doubling n quadrupled it, as squares do. The exponential has squared, exactly as exponentials do under doubling: 2²⁰ = 1,048,576, a million. And the factorial has gone to 2,432,902,008,176,640,000 — 2.4 quintillion, twelve orders of magnitude past the exponential. The quotient 20! ÷ 2²⁰ = 2,320,196,159,531 — about 2.32 trillion — is the engine’s pinned callout, and it deserves its slow reading: for every single copy of the exponential you could afford at n = 20, the factorial bill runs to over two trillion copies. Figure F5 draws the wall on an honest log scale — a linear drawing would need a bar about 2.32-trillion times taller than its neighbour, and the impossibility of the honest drawing IS the point.',
    },
    {
      kind: 'figure',
      caption: 'The factorial wall, drawn as bars on an honest log₁₀ scale — each gridline a factor of ten, the true values printed at every bar top. Left, the n = 10 pair: 2¹⁰ = 1024 (teal) against 10! = 3,628,800 (green), already 3,543 apart. Right, the n = 20 pair: the quadratic n² = 400 (lime), the exponential 2²⁰ = 1,048,576 (teal), and the red wall itself — 20! = 2,432,902,008,176,640,000, running the full height of the frame. The callout panel carries the pinned quotient, 20! ÷ 2²⁰ = 2,320,196,159,531 — about 2.32 trillion copies of the exponential stacked inside the factorial — with the arrow pointing at the wall. The footnotes repeat the honesty: on a linear scale no page could hold the pair, and the quotient is exact integer arithmetic.',
      svg: dm202F5(
        'The factorial wall: 2 to the 20th against 20 factorial as bars on a log scale, with the quotient callout 2,320,196,159,531',
        'A bar chart on a logarithmic height scale from 1 to 10 to the 18th. In the n = 10 group, a teal bar 1024 and a green bar 3,628,800. In the n = 20 group, a lime bar 400, a teal bar 1,048,576, and a red bar 20 factorial running the full height, labelled 2,432,902,008,176,640,000 at the top. A callout panel reads 20 factorial divided by 2 to the 20th equals 2,320,196,159,531, about 2.32 trillion copies of the exponential, with an arrow to the wall. Footnotes state that heights are log scale and that a linear drawing would need the 20 factorial bar about 2.32 trillion times taller than the exponential bar.',
      ),
    },
    {
      kind: 'para',
      text: 'Back down the chain, the logarithm deserves its own picture, because its arithmetic is the one the examination drills hardest. The log₂ of n counts DOUBLINGS: how many times must 1 double to reach n? Figure F3 draws the ladder — rungs at 1, 2, 4, 8, …, 1024 — and the count of rungs is the answer: log₂(1024) = 10, ten rungs to a thousand. Ten more rungs buy the next factor of a thousand: log₂(1,048,576) = 20, twenty rungs to a million — the flattening of the ladder is its whole charm, the second thousand as cheap as the first. Between rungs five and six lives fifty: log₂(50) = 5.6438562 to seven decimals, a value the census meets again at the n = 50 station in the exercises; and the root at that same station reads √50 = 7.0710678 to seven decimals — already past the log, as the chain promises past n = 16 where the pair last met at 4 = 4. And the kilo note belongs here too: 2¹⁰ = 1024 sits within 2.4% of 10³ — close enough that "a kilobyte is about a thousand bytes" is everyday speech, and the same 2.4% that decided the 2ⁿ-versus-n³ race at n = 10.',
    },
    {
      kind: 'figure',
      caption: 'The log ladder, rung by engine-pinned rung. Two green rails carry eleven rungs — n = 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — each rung labelled with its n on the left and its rung count on the right (the rung count IS log₂ n); the ×2 arrows between rungs show the ladder law: each rung doubles n. The top rung is hot orange — log₂(1024) = 10, ten rungs to a thousand. The right column carries the pinned callouts: the kilo note (2¹⁰ = 1024, within 2.4% of 10³ = 1000), the million rung (log₂(1,048,576) = 20), the between-rungs reading (log₂(50) = 5.6438562, fifty living between rung 5 at 32 and rung 6 at 64), and the next station down (log₂(1000) ≈ 9.97, just under ten, since 1000 < 1024).',
      svg: dm202F3(
        'The log ladder: ten rungs double 1 to 1024, so log₂(1024) = 10, with the kilo note and the million rung',
        'A ladder with two green rails and eleven rungs labelled 1, 2, 4, 8, 16, 32, 64, 128, 256, 512 and 1024 on the left, and rung counts 0 through 10 on the right; small arrows between rungs are each marked times 2. The top rung is orange. Side notes state that log base 2 of 1024 equals 10, that 2 to the 10th equals 1024 within 2.4 percent of 1000, that log base 2 of 1,048,576 equals 20, that log base 2 of 50 equals 5.6438562 between rungs 5 and 6, and that log base 2 of 1000 is about 9.97. Footnotes state that the rung count is the logarithm and that the ladder flattens as it climbs.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The census is eventual — small-n crossings are real',
      text: 'The chain of equation (2.5) is a promise about LARGE n, and at small stations the promise can read backwards. The pinned example: at n = 10 the square root √10 ≈ 3.16 sits BELOW the logarithm log₂ 10 ≈ 3.32 — the chain says log₂ n < √n, and at n = 10 it is false. The two curves meet twice, at n = 4 (2 = 2) and n = 16 (4 = 4) — the equation $2^t = t^2$ has exactly the solutions $t = 2$ and $t = 4$ — and from n = 17 onward the root leads for good. The same happened between 2ⁿ and n³: below n = 10 the cube wins (729 > 512 at n = 9), from n = 10 the exponential does. The lesson for the examination: NEVER order a list of functions by evaluating them at a favourite small station; order by the census (asymptotic algebra), and expect distractors engineered from the stations where the chain is locally inverted.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the arithmetic of growth                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Arithmetic of Growth' },
    {
      kind: 'para',
      text: 'Real costs combine. An algorithm that runs phase one and then phase two spends the SUM of two counts; one that runs an inner pass for each of n outer steps spends a PRODUCT; a polynomial with several terms is a sum of monomials. If every combination demanded a fresh certificate from scratch, the census would be unusable — the point of this section is that three small rules do almost all the work: the sum rule (classes never climb under addition), the product rule (exponents add under multiplication) and the leading-term law (one term decides a polynomial). Each rule is proved by certificate arithmetic — constants meeting constants — and each is pinned to a witness the engine checked before this prose existed.',
    },
    {
      kind: 'para',
      text: 'The sum rule first, on the spine. Take f(x) = 3x² + 7x + 2 — certified O(x²) with C = 12, k = 1 — and add a second quadratic, the machine partner x² + x + 1, likewise coverable by twelve copies of x² (indeed by three: x² + x + 1 ≤ 3x² for x ≥ 1, so C = 12 is legal cover). The sum f(x) + (x² + x + 1) = 4x² + 8x + 3 is then bounded by the sum of the bounds: 4x² + 8x + 3 ≤ 24x² for all x ≥ 1 — the certificate constants ADD, C = 24 = 12 + 12, and the class does not budge: still O(x²), still Θ(x²). The engine pinned the arithmetic twice over. With the plainer partner g(x) = x² + x the exact sum is f + g = 4x² + 8x + 2, and at x = 10 it runs (f + g)(10) = 372 + 110 = 482; the witness polynomial 4x² + 8x + 3 — that sum plus one stray constant — runs 483 at the same station; both sit comfortably inside the allowance 24·10² = 2400. Figure F7 draws the machine: two pipes, two stamps, one merger, the constants adding at the join.',
    },
    {
      kind: 'equation',
      latex: 'f(x) \\le C_1\\,g(x), \\;\\; h(x) \\le C_2\\,g(x) \\;\\; (x > k) \\;\\;\\Longrightarrow\\;\\; f(x) + h(x) \\;\\le\\; (C_1 + C_2)\\,g(x) \\tag{2.6}',
      note: 'The sum rule: beyond the common gate, the bounds add. Witness: 4x² + 8x + 3 ≤ 24x² for x ≥ 1, with C = 24 = 12 + 12; the exact pair-sum (f + g)(10) = 372 + 110 = 482 against the allowance 2400. Sums add constants — never classes.',
    },
    {
      kind: 'figure',
      caption: 'The sum-rule machine, drawn from the certificates. Two input pipes feed the merger: input A carries the spine f(x) = 3x² + 7x + 2 stamped O(x²) with C = 12, k = 1; input B carries x² + x + 1 stamped with the same C = 12 (three copies would do, but twelve is legal cover); the Σ node merges them, and the output pipe carries the sum 4x² + 8x + 3 stamped O(x²) with C = 24 = 12 + 12 — the constants added at the join, the class unchanged. The check panel beneath runs both arithmetics at x = 10: the exact pair sum with the partner g(x) = x² + x reads (f + g)(10) = 372 + 110 = 482, and the witness polynomial 4x² + 8x + 3 reads 483 — both inside the allowance 24·10² = 2400, the whole point of a certificate being slack.',
      svg: dm202F7(
        'The sum-rule machine: two O(x²) inputs merging at a sigma node, the constants adding to C = 24 = 12 + 12, the class unchanged',
        'A machine diagram. Two input boxes, f(x) = 3x² + 7x + 2 and x² + x + 1, each stamped O(x²) with C = 12, feed arrows into a large sigma node, whose output arrow enters a box labelled the sum, 4x² + 8x + 3, stamped O(x²) with C = 24 = 12 + 12. A law line states 4x² + 8x + 3 at most 24x² for x at least 1 — the constants add, the class stays; a check panel gives the exact pair sum 372 + 110 = 482 with the partner x² + x, and the witness polynomial at 483, both inside the allowance 2400.',
      ),
    },
    {
      kind: 'para',
      text: 'The product rule is a one-line law from Advanced Algebra wearing census clothes: powers multiply by ADDING exponents — x²·x³ = x⁵, five factors of x, because (x·x)·(x·x·x) — and the certificate arithmetic multiplies: if f ≤ C₁x² and h ≤ C₂x³ beyond a gate, then f·h ≤ C₁C₂x⁵ beyond it. Constants multiply, exponents add, the class climbs by exactly the sum of the climbers: O(x²)·O(x³) = O(x⁵), and the engine witness is the monomial identity itself, x²·x³ = x⁵, checked at x = 2 as 4·8 = 32 = 2⁵. This is the rule behind nested loops: an outer n-times loop around an inner n²-times pass costs n·n² = n³ — nesting multiplies work, while stacking passes only adds it, and the census hears the difference.',
    },
    {
      kind: 'equation',
      latex: 'x^2 \\cdot x^3 = x^5 \\qquad (2 + 3 = 5: \\text{ exponents add}) \\tag{2.7}',
      note: 'The product rule at the pinned witness. Certificate constants multiply (C = C₁C₂) while classes climb by addition: $O(x^a) \\cdot O(x^b) = O(x^{a+b})$ — the reason an n-loop around an n²-loop costs n³, and an n-sort inside an n-scan costs n² log n.',
    },
    {
      kind: 'para',
      text: 'The leading-term law is the workhorse. A polynomial class is its degree, and the reason is a division you can run in your head on the spine cubic cousin p(n) = 7n³ + 2n²: divide by the leading term and the ratio is EXACT — (7n³ + 2n²)/n³ = 7 + 2/n for every n ≥ 1, no rounding, no limit taken (Real Analysis will later call the destination of 7 + 2/n a limit; the census gets there with bare algebra). The first part is a positive constant; the second is a gap that shrinks — and not smoothly: DOUBLE n and the gap HALVES, running 2, 1, 0.5, 0.25, 0.125, 0.0625, 0.03125 at n = 1, 2, 4, 8, 16, 32, 64, the engine-pinned cascade. The sandwich closes instantly: 7n³ ≤ 7n³ + 2n² ≤ 9n³ for n ≥ 1, so p = Θ(n³) — the leading term owns the class, and the tail owns nothing that survives a few doublings. Figure F6 draws the halving.',
    },
    {
      kind: 'derivation',
      title: 'The leading-term law, run on 7n³ + 2n²',
      statement: 'Claim: a polynomial class is set by its leading term — witnessed on p(n) = 7n³ + 2n² by the exact ratio 7 + 2/n, whose gap halves as n doubles.',
      steps: [
        {
          label: 'Divide by the leading term',
          formula: '\\frac{7n^3 + 2n^2}{n^3} = \\frac{7n^3}{n^3} + \\frac{2n^2}{n^3} = 7 + \\frac{2}{n}',
          explanation: 'Split the fraction — Advanced Algebra term-by-term division. The identity is EXACT for every n ≥ 1: no limit is taken, no rounding done; the gap 2/n is the whole tail measured in units of the lead.',
        },
        {
          label: 'Watch the gap halve',
          formula: '\\frac{2}{2n} = \\frac{1}{2} \\cdot \\frac{2}{n}',
          explanation: 'Double n and the gap halves: 2, 1, 0.5, 0.25, 0.125, 0.0625, 0.03125 at n = 1, 2, 4, 8, 16, 32, 64 — the engine checked the cascade digit by digit. Each doubling buys exactly half the remaining distance to 7.',
        },
        {
          label: 'Close the sandwich',
          formula: '7n^3 \\;\\le\\; 7n^3 + 2n^2 \\;\\le\\; 9n^3 \\qquad (n \\ge 1)',
          explanation: 'The constant part gives Ω (7n³ ≤ p(n), C = 7, k = 0); the gap gives O: 2n² ≤ 2n³ on n ≥ 1, so p(n) ≤ 9n³ (C = 9, k = 1). Sandwich closed: Θ(n³).',
        },
      ],
      result: 'p(n)/n³ = 7 + 2/n exactly, the gap halving with every doubling of n — so 7n³ + 2n² = Θ(n³): the leading term owns the class, the tail asymptotically silent.',
    },
    {
      kind: 'equation',
      latex: '\\frac{7n^3 + 2n^2}{n^3} = 7 + \\frac{2}{n} \\qquad (n \\ge 1) \\tag{2.8}',
      note: 'The leading-term law in one line: the ratio of polynomial to leading term is a constant plus a gap, and the gap halves with every doubling of n. Hence 7n³ + 2n² = Θ(n³) — degree three, class cubic, tail silent.',
    },
    {
      kind: 'figure',
      caption: 'The leading-term law as a picture: the curve 7 + 2/n (green, code-computed at every integer n from 1 to 64) falling toward the amber level 7 — the leading term 7n³, which owns the horizon. The orange dots mark the doublings n = 1, 2, 4, 8, 16, 32, 64, each carrying a red gap-arrow down to the level 7, labelled with the pinned cascade: gap 2, gap 1, gap 0.5, gap 0.25, gap 0.125, gap 0.0625, gap 0.03125 — each doubling of n buying exactly half the remaining distance. The panel states the exact identity, (7n³ + 2n²)/n³ = 7 + 2/n, valid for every n; the footnotes close the sandwich 7n³ ≤ p(n) ≤ 9n³ — Θ(n³), degree deciding, tail silent.',
      svg: dm202F6(
        'The leading-term law: the ratio 7 + 2/n falling toward 7, the gap halving at every doubling of n',
        'A line chart of the ratio 7 plus 2 over n for n from 1 to 64, falling from 9 toward the level line at 7. Orange dots at n = 1, 2, 4, 8, 16, 32, 64 each carry a red arrow down to the level 7, labelled gap 2, gap 1, gap 0.5, gap 0.25, gap 0.125, gap 0.0625 and gap 0.03125 — each doubling of n halves the gap. A panel states the exact identity (7n³ + 2n²)/n³ = 7 + 2/n. Footnotes state the cascade and the sandwich 7n³ at most p(n) at most 9n³, hence Θ(n³).',
      ),
    },
    {
      kind: 'para',
      text: 'The classification of polynomials follows at once, degree by degree: every polynomial $p(n) = a_d n^d + (\\text{lower terms})$ with $a_d > 0$ is $\\Theta(n^d)$, and the leading-term law is the proof — run the division once against the lead and once with it. The spine quadratic family (3x², 12x², everything between) is ONE class; its cubic cousin is another; a degree-zero polynomial is the constant class itself, the O(1) that lesson 2.3 will pin on the Gauss formula. Beyond the polynomials the census keeps sorting honestly but with finer distinctions: exponentials are touchy — 2ⁿ and 3ⁿ differ by the factor (3/2)ⁿ, which no constant covers, so each base is a class of its own — and at the top the factorial outruns them all, n! against 2ⁿ separated by the trillion-fold quotient of Figure F5. The census is a hierarchy of streets, and the arithmetic of this section is the traffic law.',
    },
    {
      kind: 'para',
      text: 'The classification deserves its own one-page census, and the table below is it: one row per degree, each sandwich an engine-checkable certificate, each class read off the degree alone. Read the middle column as the actual working tool: to certify any polynomial, split its tails into copies of the leading power (each tail k ≤ n·k = the house move of every certificate in this lesson), add the constants, and close the floor with the leading coefficient itself. The pattern is the SAME at every degree — which is exactly the claim the leading-term law makes: degree decides, tail silent.',
    },
    {
      kind: 'table',
      caption: 'The classification census — every polynomial is the class of its degree, and every row is a checkable certificate. The witnesses are engine-pinned: the spine quadratic of this lesson, the cubic cousin of the leading-term derivation, and the quartic dossier of the exam section. The general row is the theorem itself: a polynomial with leading coefficient $a_d$ and degree $d$ is $\\Theta(n^d)$, certified by the sandwich $a_d n^d \\le p(n) \\le B\\,n^d$ (the tail coefficients paid in copies of the leading power) — constants only ever adjust the bread of the sandwich, never the class it names.',
      head: ['degree', 'the polynomial', 'the sandwich (n ≥ 1)', 'the class'],
      rows: [
        ['0', '42 (a constant)', '42 ≤ 42 ≤ 42', 'Θ(1) — the constant class'],
        ['1', '9n + 3', '9n ≤ 9n + 3 ≤ 12n', 'Θ(n) — the line'],
        ['2', '3x² + 7x + 2 (the spine)', '3x² ≤ f(x) ≤ 12x²', 'Θ(x²) — the square'],
        ['3', '7n³ + 2n² (the cousin)', '7n³ ≤ p(n) ≤ 9n³', 'Θ(n³) — the cube'],
        ['4', '5n⁴ + 3n³ + 20n + 7', '5n⁴ ≤ h(n) ≤ 35n⁴', 'Θ(n⁴) — the quartic'],
        ['d (general)', '$a_d n^d$ + (lower terms)', '$a_d n^d \\le p(n) \\le B\\,n^d$ for some B', '$\\Theta(n^d)$ — the degree decides'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Asymptotics ignores constants — on purpose',
      text: 'The honesty note every course owes its readers. The census DELIBERATELY throws away information: it ignores constant factors (a 50× machine speedup, the 3 versus the 12 in the spine sandwich) and small inputs (the gate k), because those are exactly the things that vary with hardware, compilers and implementation cleverness — while the class is the property that survives them all. This is a trade, not an oversight: when the constants DO matter (a 2× improvement worth millions), the census is the wrong instrument and the constants must be measured. But for the scale question — will this algorithm survive a tenfold larger input? — no constant saves the quadratic from the linear, or anything at all from the factorial. Real Analysis makes the same trade with epsilon and limits; the census makes it with C and k, algebraically — the same honesty, and no calculus required.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape' },
    {
      kind: 'para',
      text: 'The register this lesson trains for is the two-voiced one the chapter announced. The university discrete-mathematics course — the Rosen scope — asks for working fluency: state the definition, exhibit certificates, classify polynomials, show the algebra. GATE CS asks the same mathematics in multiple-choice costume, and the distractors are engineered from exactly the errors this lesson has priced: reading O as equality, ordering at a favourite small station, the decimal kilo, the constant mistaken for a class. The callout lists the three costumes; the illustrations run them; the exercises drill them at six levels, the L4 and L5 rows labelled exam-style in that register — never as real past-paper questions, which this book does not reproduce.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) FIND THE CLASS OF A POLYNOMIAL: the leading-term law — 5n⁴ + 3n³ + 20n + 7 is Θ(n⁴) via 5n⁴ ≤ p(n) ≤ 35n⁴; the distractors pick the wrong degree or price a constant as a class (Θ(20n) for a polynomial carrying a 20). (2) ORDER THE LIST: the census chain 1 < log₂ n < √n < n < n log₂ n < n² < n³ < 2ⁿ < n!; the distractors are built at the crossing stations — √n below log₂ n (true only up to n = 4, and again only until 16), 2ⁿ below n³ (true up to n = 9), n log₂ n below 1000·n (true until n passes 2¹⁰⁰⁰ — a constant never lifts a class, but it can delay an overtake). (3) THE LOG TRICKS: log₂(1024) = 10, log₂(1,048,576) = 20, the kilo note 2¹⁰ = 1024 within 2.4% of 10³; the distractors swap the rung counts (20 for 10), round the kilo to 1000, or hand log₂(1000) — honestly 9.97 — the value 10. In the GATE register all three arrive as five-option multiple choice; in the university course as working problems — the same mathematics wearing two coats.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the polynomial dossier, examined',
      steps: [
        'State the polynomial: h(n) = 5n⁴ + 3n³ + 20n + 7 — leading term 5n⁴, three tails below it.',
        'Split the tails: for n ≥ 1, 3n³ ≤ 3n⁴, 20n ≤ 20n⁴, 7 ≤ 7n⁴ — each tail paid in fourth powers.',
        'Add: h(n) ≤ (5 + 3 + 20 + 7)n⁴ = 35n⁴ — O(n⁴) with C = 35, k = 1.',
        'Floor it: 5n⁴ ≤ h(n) for n ≥ 0 — Ω(n⁴) with C = 5; the sandwich 5n⁴ ≤ h(n) ≤ 35n⁴ closes: Θ(n⁴).',
      ],
      answer: 'Θ(n⁴): 5n⁴ ≤ 5n⁴ + 3n³ + 20n + 7 ≤ 35n⁴ for n ≥ 1 — the leading term sets the class, the tails are asymptotically silent.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the ordering run',
      steps: [
        'List the candidates: log₂ n, 1000·n, n log₂ n, n², 2ⁿ, n!.',
        'Sort by the census chain: log below every power; 1000·n linear (a constant, however large, never lifts a class); n log₂ n above n and below n²; then the exponential; then the factorial.',
        'Check at the station n = 10: ≈ 3.32, 10,000, ≈ 33.22, 100, 1024, 3,628,800 — the linear giant leads early, but the census is an EVENTUAL promise: once log₂ n passes 1000, n log₂ n overtakes 1000·n forever.',
        'Refuse the small-n trap: at n = 9 the exponential sits BELOW the cube (512 < 729) and only takes the lead at n = 10 (1024 > 1000) — orderings are read at large n, never at a favourite station.',
      ],
      answer: 'log₂ n < 1000·n < n log₂ n < n² < 2ⁿ < n! — eventually; the constant 1000 delays the second overtake past 2¹⁰⁰⁰ but changes no class.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the log tricks, run cold',
      steps: [
        'Count rungs: 1024 = 2¹⁰, so log₂(1024) = 10; 1,048,576 = 2²⁰, so log₂(1,048,576) = 20.',
        'Price the kilo: 2¹⁰ = 1024 sits within 2.4% of 10³ = 1000 — (1024 − 1000)/1000 = 0.024 exactly; close, never equal.',
        'Read between rungs: 50 lives between 32 = 2⁵ and 64 = 2⁶, so log₂(50) = 5.6438562 to seven decimals — between five and six rungs.',
        'Refuse the traps: 1000 is the decimal kilo (the binary one is 1024); the rung count 20 belongs to the million; and log₂(1000) ≈ 9.97 — just under ten, since 1000 < 1024.',
      ],
      answer: 'log₂(1024) = 10, log₂(1,048,576) = 20, log₂(50) = 5.6438562; 2¹⁰ = 1024 within 2.4% of 10³; log₂(1000) ≈ 9.97 — the rungs belong to powers of two, the 2.4% to the kilo note.',
    },
    {
      kind: 'para',
      text: 'The chapter arc, named once so the destination is no surprise. Lesson 2.3, The Complexity Census, takes the classes of this lesson to the algorithms of 2.1: the linear search Θ(n), the maximum Θ(n), the halving loop logarithm made precise as the binary-search probe count ⌊log₂ n⌋ + 1, the quadratic census of the bubble sort at n(n−1)/2, and the Gauss formula constant class O(1) — then adds the doubling law (what each class costs when n doubles: the logarithm adds one probe, the line doubles, the square quadruples, the exponential squares) and the tractability wall (what 2⁵⁰ steps cost in days). The census is not idle bookkeeping: it is the instrument that decides which algorithms survive their inputs. This lesson built the scale; the next one weighs the algorithms on it.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [3, 0, 2, 4, 2] — PINNED, exact 30242)                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The definition clause. To say f(x) is O(g(x)) is to say precisely that:',
          options: [
            'f(x) ≤ g(x) for every x — the bound holds bare, with no constants admitted',
            'the ratio f(x)/g(x) tends to 1 — the two functions agree eventually',
            'f grows faster than g beyond some point — O certifies a race win',
            'there exist constants C and k such that |f(x)| ≤ C|g(x)| for all x > k — a ceiling, certified beyond a gate',
            'f(x) and g(x) agree at all sufficiently large inputs — the classes coincide pointwise',
          ],
          answer: 3,
          explain: 'The definition carries TWO constants: a multiplier C (the ceiling’s height) and a gate k (beyond which the promise runs). Option (a) forgets the constant C — f(x) = 3x² + 7x + 2 is O(x²) yet exceeds x² itself by 7x + 2 forever; only 12x² covers it. Option (b) describes asymptotic EQUALITY — a far stronger claim: 3x² + 7x + 2 is O(x²) while its ratio to x² runs to 3, not 1. Option (c) inverts the reading — O is an upper bound on f, a ceiling, never a race win. Option (e) mistakes a bound for an agreement: the two functions never need to meet at all. Option (d) is the clause itself — the certificate (C, k) = (12, 1) witnesses the spine quadratic exactly this way.',
        },
        {
          q: 'The spine certificate, examined. For f(x) = 3x² + 7x + 2, which witness pair certifies f = O(x²)?',
          options: [
            'C = 12, k = 1 — because 7x ≤ 7x² and 2 ≤ 2x² for x ≥ 1, so f(x) ≤ 12x² throughout the promise zone',
            'C = 3, k = 1 — because the leading coefficient alone is enough for a ceiling',
            'C = 1, k = 10 — because by x = 10 the tail has shrunk to nothing',
            'C = 12, k = 0 — the same ceiling, promised from the origin outward',
            'no pair certifies — the 7x term disqualifies every constant ceiling',
          ],
          answer: 0,
          explain: 'The certificate is the pair (C, k) = (12, 1), checked in full: for x ≥ 1 both 7x ≤ 7x² and 2 ≤ 2x² hold, so f(x) = 3x² + 7x + 2 ≤ 3x² + 7x² + 2x² = 12x² — option (a), with equality at the witness x = 1: f(1) = 12 = 12·1² exactly. Option (b) confuses the ceiling with the floor: 3 is the Ω constant (3x² ≤ f(x)), not an O constant — f(10) = 372 runs well past 3·10² = 300. Option (c) misprices the tail: at x = 10 the 7x term still contributes 70, and C = 1 would need f(x) ≤ x², which fails at every x. Option (d) dies at the origin: f(0) = 2 while 12·0² = 0, and no promise covers x = 0 unless k < 0 is paid. Option (e) forgets that constants ABSORB tails: the whole point of the C is to buy the 7x and the 2 their copies of x².',
        },
        {
          q: 'The census station n = 10. Which statement reads the station exactly right?',
          options: [
            'n³ = 1000 still exceeds 2ⁿ = 1024 — the cube leads the exponential at this station',
            '√10 ≈ 3.16 sits above log₂ 10 ≈ 3.32 — the root leads the log, as the chain promises',
            '2¹⁰ = 1024 passes n³ = 1000 for the first time — within 2.4%, the kilo note deciding the race — while 10! = 3,628,800 already stands about 3,543 above 2¹⁰',
            'n² = 100 passes 2ⁿ = 1024 at this station — the square overtakes the exponential at n = 10',
            'all nine census classes sit within a factor of ten of each other at n = 10 — the hierarchy tightens before it spreads',
          ],
          answer: 2,
          explain: 'At n = 10 the exponential takes its first lead over the cube: 2¹⁰ = 1024 against n³ = 1000, a 2.4% margin — the same 2.4% by which the binary kilo 1024 exceeds the decimal kilo 1000 — while the factorial is already 3,628,800 ÷ 1024 ≈ 3,543 times taller than the exponential: option (c). Option (a) reverses the closest race in the census — at n = 9 the cube does lead (729 against 512), but the station is n = 10. Option (b) reads the chain’s one honest wrinkle backwards: at n = 10 the LOG leads the root (3.32 > 3.16); the root takes over for good only past n = 16, where the pair meets at 4 = 4. Option (d) is not even close: the square 100 trails the exponential 1024 by a factor of ten at this station, and the gap only widens. Option (e) forgets the wall: the factorial stands three and a half million tall while the constant class stands at 1 — a factor of 3.6 million across the census at this small station alone.',
        },
        {
          q: 'The leading-term law, run on p(n) = 7n³ + 2n². Which reading is exact?',
          options: [
            'the class is Θ(n²) — the lowest term in the polynomial decides it',
            'the class is Θ(7n³) — the leading coefficient belongs to the class address',
            'the ratio p(n)/n³ equals 7 + 2/n only in the limit — at finite n it is an approximation',
            'the class is Θ(n³ + n²) — a class may be addressed by a sum of terms',
            'p(n)/n³ = 7 + 2/n exactly for every n ≥ 1, and the gap 2/n halves each time n doubles — so p = Θ(n³)',
          ],
          answer: 4,
          explain: 'The division is exact algebra, not a limit: (7n³ + 2n²)/n³ = 7 + 2/n for every n ≥ 1, the gap running 2, 1, 0.5, 0.25, 0.125 at n = 1, 2, 4, 8, 16 — each doubling of n buys exactly half the remaining distance to 7 — and the sandwich 7n³ ≤ p(n) ≤ 9n³ closes the class: option (e). Option (a) lets the tail vote — the tail is asymptotically silent, 2n² ≤ 2n³ on n ≥ 1. Option (b) writes a constant into the address — classes ignore constants by design; the address is n³, and Θ(7n³) names the same street as Θ(n³) by a redundant signpost. Option (c) mistakes bare algebra for analysis: no limit is taken, no rounding done; Real Analysis will later call the destination of the gap a limit, but the identity itself holds at every n. Option (d) is legal but unidiomatic — a class is named by its leanest member, and n³ already covers n³ + n² by the sum rule.',
        },
        {
          q: 'The kin. Which statement about Ω, Θ and the sandwich is the theorem?',
          options: [
            'f = Ω(g) if and only if f = O(g) — the two clauses are mirror readings of the same inequality',
            'f = Θ(g) if and only if f = O(g) OR f = Ω(g) — one bound suffices for exact order',
            'f = Θ(g) if and only if f = O(g) AND f = Ω(g) — a floor and a ceiling together, witnessed by the spine sandwich 3x² ≤ f(x) ≤ 12x²',
            'Θ is a ceiling only — it names upper bounds and never floors',
            'the sandwich theorem requires the same constant above and below — one C must serve both inequalities',
          ],
          answer: 2,
          explain: 'Exact order is a two-sided promise: Θ demands a floor AND a ceiling on the same g — hence the sandwich, witnessed by the spine: 3x² ≤ 3x² + 7x + 2 ≤ 12x² for x ≥ 1, floor constant 3, ceiling constant 12: option (c). Option (a) swaps the clauses: Ω is the lower bound (g at most a constant times f), O the upper (f at most a constant times g) — they coincide only when f and g are within a constant factor of each other, which is precisely Θ. Option (b) is the OR-trap: O alone allows f to be far SMALLER than g (n is O(n²) but not Θ(n²)); Ω alone allows far larger — neither single clause pins the exact order. Option (d) forgets the floor: Θ is the tightest of the three kin, both ceiling and floor. Option (e) invents a constraint the definition never states — the spine sandwich itself uses 3 below and 12 above, two different constants, and certifies Θ(x²) regardless.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Certificate Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the three census clauses in full — big-O, big-Ω, big-Θ — naming the role each constant plays (the ceiling C, the floor C, the gate k), and say which of the three the spine sandwich 3x² ≤ 3x² + 7x + 2 ≤ 12x² certifies.',
            solution: [
              'Recall big-O: f is O(g) when constants C and k exist with |f(x)| ≤ C|g(x)| for all x > k — C is the ceiling’s height, k the gate beyond which the promise runs.',
              'Recall big-Ω: f is Ω(g) when constants C′ and k′ exist with |f(x)| ≥ C′|g(x)| for all x > k′ — C′ a floor’s depth.',
              'Recall big-Θ: f is Θ(g) when BOTH clauses hold on the same g — a floor and a ceiling together, the exact order.',
              'Read the spine sandwich: 3x² ≤ f(x) is the Ω clause with C′ = 3, k′ = 0; f(x) ≤ 12x² is the O clause with C = 12, k = 1 — together they certify Θ(x²).',
            ],
            answer: 'O: |f| ≤ C|g| beyond k (a ceiling); Ω: |f| ≥ C′|g| beyond k′ (a floor); Θ: both on the same g (the exact order). The spine sandwich 3x² ≤ f ≤ 12x² certifies Θ(x²).',
          },
          {
            q: 'Classify by the leading-term law alone, stating the degree each time: (i) 42; (ii) 9n + 3; (iii) 5n⁴ + 3n³ + 20n + 7; (iv) 7n³ + 2n².',
            solution: [
              'Recall the law: a polynomial is the class of its degree — the leading term decides, the tails are asymptotically silent.',
              'Take (i): 42 is degree zero — a constant, Θ(1), work independent of n.',
              'Take (ii): 9n + 3 is degree one — Θ(n), the line; the 3 is silent.',
              'Take (iii): 5n⁴ + 3n³ + 20n + 7 is degree four — Θ(n⁴); the exam dossier certified 5n⁴ ≤ h ≤ 35n⁴.',
              'Take (iv): 7n³ + 2n² is degree three — Θ(n³); the exact ratio 7 + 2/n ran the derivation in full.',
            ],
            answer: '(i) Θ(1) — degree 0; (ii) Θ(n) — degree 1; (iii) Θ(n⁴) — degree 4; (iv) Θ(n³) — degree 3 — degree decides, tail silent.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Compute the full census row at n = 10 — 1, log₂ 10, √10, 10, 10·log₂ 10, 10², 10³, 2¹⁰, 10! — and state exactly where the row fails to rise, naming the station where that pair swaps for good.',
            solution: [
              'Run each class: 1; log₂ 10 ≈ 3.32 (between 2³ = 8 and 2⁴ = 16); √10 ≈ 3.16; 10; 10·log₂ 10 ≈ 33.22; 10² = 100; 10³ = 1000; 2¹⁰ = 1024; 10! = 3,628,800.',
              'Read the row in census order: 1, 3.32, 3.16, 10, 33.22, 100, 1000, 1024, 3,628,800 — it rises at every step except ONE.',
              'Name the failure: √10 ≈ 3.16 sits BELOW log₂ 10 ≈ 3.32 — at this small station the root trails the log, though the chain promises log₂ n < √n.',
              'Name the swap: the pair meets at n = 4 (2 = 2) and again at n = 16 (4 = 4), and from n = 17 the root leads for good — the census chain is an EVENTUAL order.',
            ],
            answer: '1, ≈ 3.32, ≈ 3.16, 10, ≈ 33.22, 100, 1000, 1024, 3,628,800; the row fails to rise only between log₂ 10 ≈ 3.32 and √10 ≈ 3.16 — the pair swaps for good past n = 16.',
            figures: [
              {
                caption: 'Solved on the figure: the census row at n = 10 computed class by class — nine panels with the log and root wrinkle flagged in orange (3.32 above 3.16 at this station), the swap stations named (n = 4 and n = 16), and the computations printed under each value.',
                svg: dm202S2(),
              },
            ],
          },
          {
            q: 'Run the log ladder cold: log₂(1024), log₂(1,048,576), log₂(50) to seven decimals, and log₂(1000) — then price the kilo note as an exact percentage.',
            solution: [
              'Count rungs to 1024: 1 doubling to 2, then ten doublings reach 1024 — 2¹⁰ = 1024, so log₂(1024) = 10.',
              'Count rungs to a million: 2²⁰ = 1,048,576, so log₂(1,048,576) = 20 — the second factor of a thousand costs the same ten rungs again.',
              'Read between rungs: 50 lives between 32 = 2⁵ and 64 = 2⁶, so log₂(50) = 5.6438562 to seven decimals.',
              'Read the decimal kilo: 1000 < 1024, so log₂(1000) ≈ 9.97 — just under ten rungs.',
              'Price the kilo note: (1024 − 1000)/1000 = 0.024 exactly — 2¹⁰ sits within 2.4% of 10³.',
            ],
            answer: 'log₂(1024) = 10; log₂(1,048,576) = 20; log₂(50) = 5.6438562; log₂(1000) ≈ 9.97; the kilo note: 2¹⁰ = 1024 within 2.4% of 10³ — 0.024 exactly.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Verify the spine certificate at the three stations x = 0, x = 1 and x = 10 — showing the exemption at 0, the equality at 1, and the slack at 10 — and then argue that C = 11 is impossible at gate k = 1 but legal at k = 2.',
            solution: [
              'Check x = 0: f(0) = 2 while 12·0² = 0 — the bound FAILS at the origin; but x = 0 sits inside the gate k = 1, so no promise covers it, and none is needed.',
              'Check x = 1: f(1) = 3 + 7 + 2 = 12 and 12·1² = 12 — EQUALITY holds: the witness, and C = 12 is the smallest constant this gate permits, since f(1)/1² = 12 forces it.',
              'Check x = 10: f(10) = 372 against 12·10² = 1200 — the bound holds with slack 828, widening forever.',
              'Argue the gate move: at gate k = 1, C = 11 would need f(x) ≤ 11x² for all x ≥ 1 — but f(1) = 12 > 11 — refused. At gate k = 2 the promise starts later: f(2) = 28 ≤ 11·4 = 44 holds, and the ratio f(x)/x² = 3 + 7/x + 2/x² is decreasing for x ≥ 1, so it only tightens — C = 11, k = 2 is a legal certificate.',
              'Conclude: witness pairs are not unique — (12, 1), (13, 1) and (11, 2) all certify — the definition asks for SOME pair, and the leanest tells the tightest story.',
            ],
            answer: 'x = 0 exempt (inside the gate, f(0) = 2 > 0); x = 1 equality (f(1) = 12 = 12·1², forcing C = 12 at this gate); x = 10 slack (372 ≤ 1200, margin 828); C = 11 impossible at k = 1 (12 > 11), legal at k = 2 (f(2) = 28 ≤ 44, ratio decreasing).',
            figures: [
              {
                caption: 'Solved on the figure: the three-station check of the certificate — the exemption panel at x = 0, the equality panel at x = 1 (12 ≤ 12, the tightest witness), the promise-zone panel at x = 10 (slack 828), with the C = 11 gate-move footnote.',
                svg: dm202S1(),
              },
            ],
          },
          {
            q: 'The sum-rule witness, worked and checked: form f(x) + (x² + x + 1) for the spine f(x) = 3x² + 7x + 2, certify the sum as O(x²) with the additive constant, and check the bound at x = 1, x = 5 and x = 10 — then run the exact pair-sum (f + g)(10) with the plainer partner g(x) = x² + x.',
            solution: [
              'Form the sum: f(x) + (x² + x + 1) = 3x² + 7x + 2 + x² + x + 1 = 4x² + 8x + 3.',
              'Certify each input: the spine carries C = 12 (f ≤ 12x² for x ≥ 1); the partner x² + x + 1 carries C = 12 as well — indeed 3 would do (x² + x + 1 ≤ 3x² for x ≥ 1) — but 12 is legal cover.',
              'Add the bounds: 4x² + 8x + 3 ≤ 24x² for x ≥ 1 — the constants ADD, C = 24 = 12 + 12, and the class does not budge: O(x²), in fact Θ(x²).',
              'Check at the stations: x = 1 gives 15 ≤ 24 (margin 9); x = 5 gives 143 ≤ 600 (margin 457); x = 10 gives 483 ≤ 2400 (margin 1917) — the slack widens forever.',
              'Run the plainer pair: g(x) = x² + x gives the exact sum f + g = 4x² + 8x + 2, and (f + g)(10) = 372 + 110 = 482 — one below the witness polynomial’s 483: the stray constant.',
            ],
            answer: 'The sum is 4x² + 8x + 3 ≤ 24x² for x ≥ 1 — C = 24 = 12 + 12, the constants adding, the class staying O(x²); checks 15 ≤ 24, 143 ≤ 600, 483 ≤ 2400 with margins 9, 457, 1917; the exact pair-sum (f + g)(10) = 372 + 110 = 482.',
            figures: [
              {
                caption: 'Solved on the figure: the sum-rule bound 4x² + 8x + 3 ≤ 24x² checked at the three stations x = 1, 5 and 10 — margins 9, 457 and 1917 printed per panel, the algebra proof footnoted (8x ≤ 8x², 3 ≤ 3x²), and the exact pair-sum 372 + 110 = 482 called out.',
                svg: dm202S3(),
              },
            ],
          },
          {
            q: 'Price the wrinkle in full: solve $2^t = t^2$ over the positive integers, use the solutions to name every station where √n and log₂ n change leadership, and state exactly from where the census chain 1 < log₂ n < √n < n < ⋯ is a true promise.',
            solution: [
              'Set the meeting condition: √n = log₂ n — squaring both sides gives n = (log₂ n)²; substituting t = √n the equation becomes $2^t = t^2$.',
              'Solve over the positive integers: t = 2 gives 4 = 4 ✓; t = 4 gives 16 = 16 ✓ — the only integer solutions (between them t = 3 gives 8 < 9, and past t = 4 the exponential wins the race for good).',
              'Translate to stations: √n = log₂ n at n = 4 (2 = 2) and n = 16 (4 = 4) — the two meetings.',
              'Read the leadership: at n = 2 they tie (1 = 1 at the origin of the race); for 2 < n < 4 the root leads; at n = 4 they tie; for 4 < n < 16 the LOG leads (witness n = 10: 3.32 > 3.16); at n = 16 they tie (4 = 4); for n ≥ 17 the root leads for good.',
              'State the honest promise: the chain link log₂ n < √n holds for all n ≥ 17 — the census chain is a promise about LARGE n, and every crossing below is a real feature of small stations, never a refutation.',
            ],
            answer: '$2^t = t^2$ has the integer solutions t = 2 and t = 4 — meetings at n = 4 (2 = 2) and n = 16 (4 = 4); the log leads on 4 < n < 16, the root for all n ≥ 17; the chain is a promise about large n, true link-by-link eventually.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). The polynomial h(n) = 5n⁴ + 3n³ + 20n + 7 is: (a) Θ(n³) (b) Θ(20n) (c) Θ(n⁴) (d) Θ(4ⁿ) (e) Θ(n⁷). Choose, and refute the four you reject.',
            solution: [
              'Run the leading-term law: the leading term is 5n⁴, degree four — Θ(n⁴): option (c).',
              'Certify: 3n³ ≤ 3n⁴, 20n ≤ 20n⁴, 7 ≤ 7n⁴ for n ≥ 1, so h ≤ 35n⁴ (O, C = 35, k = 1); and 5n⁴ ≤ h (Ω, C = 5) — the sandwich 5n⁴ ≤ h ≤ 35n⁴ closes Θ(n⁴).',
              'Refute (a): degree three underreads — the 5n⁴ term outruns every cubic bound, 5n⁴/n³ = 5n → ∞.',
              'Refute (b): a constant coefficient is never a class address — 20n is a TERM of h, and Θ(20n) is Θ(n), the linear class, which h outruns by n³ factors.',
              'Refute (d): 4ⁿ overreads — the exponential dwarfs any polynomial: h(n)/4ⁿ → 0; h is O(4ⁿ) but never Θ(4ⁿ). Refute (e): n⁷ overshoots the ceiling — h/n⁷ → 0, so h is O(n⁷) but not Ω(n⁷); Θ demands both sides.',
            ],
            answer: '(c) Θ(n⁴) via 5n⁴ ≤ h(n) ≤ 35n⁴; refuted — Θ(n³) (wrong degree), Θ(20n) (a constant is not an address), Θ(4ⁿ) (overread, no floor), Θ(n⁷) (overshoot, no floor).',
          },
          {
            q: 'Exam-style (GATE CS register). Order the list by EVENTUAL class — log₂ n, 1000·n, n log₂ n, n², 2ⁿ, n! — and explain why a naive evaluation at n = 10 misorders the first three, naming the station where the delayed overtake finally happens.',
            solution: [
              'Sort by the census chain: the log sits below every power of n; 1000·n is LINEAR (a constant, however large, never lifts a class); n log₂ n sits above n and below n²; then n², then the exponential, then the factorial.',
              'Write the eventual order: log₂ n < 1000·n < n log₂ n < n² < 2ⁿ < n!.',
              'Explain the misordering: at n = 10 the values run ≈ 3.32, 10,000, ≈ 33.22 — the linear giant 1000·n LEADS the linearithm by a factor of 300, and the naive reading reverses the middle pair.',
              'Name the overtake: n log₂ n passes 1000·n exactly when log₂ n passes 1000 — at n = 2¹⁰⁰⁰ — a real, computable, astronomically distant station: the constant delays the overtake but changes no class.',
              'Conclude: orderings are read by the census (asymptotic algebra), never by evaluation at a favourite station — the favourite station is where the distractors are built.',
            ],
            answer: 'log₂ n < 1000·n < n log₂ n < n² < 2ⁿ < n! — eventually; at n = 10 the constant-loaded line (10,000) still leads the linearithm (≈ 33.22), the overtake arriving only at n = 2¹⁰⁰⁰ — a constant delays an overtake, never a class.',
          },
          {
            q: 'Exam-style (GATE CS register). log₂(1,048,576) equals: (a) 10 (b) 20 (c) 100 (d) 1,048,576 (e) approximately 20 but never exactly. Choose, and refute the four you reject — then price the kilo note in the same breath.',
            solution: [
              'Count rungs: 1,048,576 = 2²⁰ — twenty doublings of 1, checked by two blocks of ten (2¹⁰ = 1024, then 1024² = 1,048,576) — so log₂(1,048,576) = 20 exactly: option (b).',
              'Refute (a): 10 rungs reach only 1024 — the first thousand, not the second; the rung count 10 belongs to the binary kilo.',
              'Refute (c): 100 rungs reach 2¹⁰⁰ ≈ 1.27 × 10³⁰ — a number thirty orders of magnitude past the million.',
              'Refute (d): the confusion of value with logarithm — a million is the DESTINATION, 20 the rung count; the log is a count of doublings, never the number itself.',
              'Refute (e): the exactness trap — 1,048,576 is EXACTLY a power of two (2²⁰), so the rung count is exact: 20, no approximation involved. The kilo note prices the near-miss: 2¹⁰ = 1024 within 2.4% of 10³ = 1000 — close, never equal.',
            ],
            answer: '(b) 20 — 1,048,576 = 2²⁰, the rung count exact because the destination is exactly a power of two; refuted — 10 (the kilo’s rungs), 100 (2¹⁰⁰ rungs), 1,048,576 (destination mistaken for count), "approximately" (exactness refused); kilo note: 1024 within 2.4% of 1000.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Certify the spine completely — both clauses, in full algebra: prove 3x² + 7x + 2 = O(x²) with the tightest gate-one constant, prove 3x² + 7x + 2 = Ω(x²), and assemble the Θ sandwich with both constants named.',
            solution: [
              'Upper clause: for x ≥ 1 both 7x ≤ 7x² (divide by x > 0) and 2 ≤ 2x² hold, so f(x) = 3x² + 7x + 2 ≤ 3x² + 7x² + 2x² = 12x² — O(x²) with C = 12, k = 1.',
              'Tightness at the gate: f(1) = 12 = 12·1² — equality — so no smaller C works at k = 1; C = 12 is forced.',
              'Lower clause: for x ≥ 0, 7x + 2 ≥ 0, so f(x) = 3x² + 7x + 2 ≥ 3x² — Ω(x²) with C′ = 3, k′ = 0.',
              'Assemble the sandwich: 3x² ≤ 3x² + 7x + 2 ≤ 12x² for x ≥ 1 — floor 3, ceiling 12, both on the same g(x) = x².',
              'Conclude: Θ(x²) by the iff theorem — O AND Ω on the same g is exactly Θ.',
            ],
            answer: 'O(x²): C = 12, k = 1 via 7x ≤ 7x² and 2 ≤ 2x² (tight — f(1) = 12 = 12·1²); Ω(x²): C′ = 3, k′ = 0 via 3x² ≤ f(x); sandwich 3x² ≤ f(x) ≤ 12x² — hence Θ(x²).',
          },
          {
            q: 'Price the factorial wall at n = 20: compute 2²⁰, n² and 20!, form the exact integer quotient 20!/2²⁰, and read the quotient aloud as a sentence about copies — then say what the quotient does to the claim "factorial and exponential are close cousins".',
            solution: [
              'Compute the square: 20² = 400 — doubling n from 10 quadrupled the quadratic, as squares do.',
              'Compute the exponential: 2²⁰ = 1,048,576 — a million, squared from 2¹⁰ = 1024 exactly as exponentials square under doubling.',
              'Compute the factorial: 20! = 2,432,902,008,176,640,000 — 2.4 quintillion, twelve orders of magnitude past the exponential.',
              'Form the quotient: 20!/2²⁰ = 2,320,196,159,531 — exact integer arithmetic, about 2.32 trillion.',
              'Read it aloud: for every ONE copy of the exponential bill at n = 20, the factorial bill runs to over two TRILLION copies. The claim of close cousinship dies at the arithmetic: the factorial leaves the exponential behind by a factor that itself grows without bound — n!/2ⁿ = (n/2)·((n−1)/2)·⋯·(2/2)·(1/2)·(n/2) — past n = 4 every factor above the fold exceeds 1, and the quotient climbs forever.',
            ],
            answer: '2²⁰ = 1,048,576; n² = 400; 20! = 2,432,902,008,176,640,000; the exact quotient 20!/2²⁰ = 2,320,196,159,531 — about 2.32 trillion exponential copies inside one factorial bill; the cousins diverge without bound.',
          },
          {
            q: 'The census row at n = 20, computed and read: evaluate log₂ 20, 20·log₂ 20, 20², 20³, 2²⁰ and 20! — then write the one-sentence story the row tells about doubling the station from 10 to 20.',
            solution: [
              'Run the log: log₂ 20 = 4.3219281 to seven decimals — 20 lives between 16 = 2⁴ and 32 = 2⁵.',
              'Run the linearithm: 20·log₂ 20 ≈ 86.44 (20 × 4.3219281 = 86.438562).',
              'Run the powers: 20² = 400 and 20³ = 8000 — the square quadrupled (100 → 400) and the cube octupled (1000 → 8000), as the census promises under doubling.',
              'Run the exponential and the factorial: 2²⁰ = 1,048,576 — SQUARED from 1024 — and 20! = 2,432,902,008,176,640,000 — a factor of 670,442,572,800 above its own n = 10 value 3,628,800.',
              'Write the story: doubling the station doubles the line, quadruples the square, octuples the cube, SQUARES the exponential, and multiplies the factorial by every new factor from 11 to 20 — the census’s response to doubling is the fingerprint of the class.',
            ],
            answer: 'log₂ 20 ≈ 4.32; 20 log₂ 20 ≈ 86.44; 20² = 400; 20³ = 8000; 2²⁰ = 1,048,576; 20! = 2,432,902,008,176,640,000 — the row doubles the line, quadruples the square, octuples the cube, squares the exponential: the doubling response IS the class.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove that n! = O(nⁿ) by the pairing argument — each factor of the factorial against the ceiling n — and state the honest bound on the quotient nⁿ/n! that the proof leaves behind.',
            solution: [
              'State the target: exhibit C and k with n! ≤ C·nⁿ for all n > k.',
              'Pair each factor: the factorial n! = 1·2·⋯·n has exactly n factors, and EVERY one of them is at most n — each factor k satisfies 1 ≤ k ≤ n.',
              'Multiply the comparisons: n! = ∏(k) ≤ ∏(n) = n·n·⋯·n = nⁿ — the product of n terms each at most n is at most nⁿ.',
              'Read the certificate: C = 1, k = 1 — the tightest constant there is, and the bound needs no slack at all.',
              'Bound the quotient honestly: nⁿ/n! = ∏(n/k) — every factor n/k ≥ 1, and the factors at k = 1 and k = 2 alone contribute n and n/2, so the quotient is at least n²/2 — the proof leaves the factorial within nⁿ but the gap between them grows at least quadratically: O is an upper bound, never an equality.',
            ],
            answer: 'n! = 1·2·⋯·n ≤ n·n·⋯·n = nⁿ with C = 1, k = 1 — each of the n factors is at most n; the quotient nⁿ/n! ≥ n²/2 grows without bound, so the O-relation is honest containment, never closeness.',
          },
          {
            q: 'Prove honestly that 2ⁿ = O(n!) — exhibiting the constants — and then prove the converse containment is FALSE by exhibiting the pinned quotient at n = 20, stating precisely which clause of Θ fails.',
            solution: [
              'Target the ceiling: exhibit C and k with 2ⁿ ≤ C·n! beyond k.',
              'Underestimate the factorial: in n! = 1·2·3·⋯·n, the last n − 1 factors (2 through n) are each at least 2, so n! ≥ $2^{n-1}$.',
              'Double it: 2ⁿ = 2·$2^{n-1}$ ≤ 2·n! for every n ≥ 1 — C = 2, k = 1, an honest certificate.',
              'Refute the converse: n! = O(2ⁿ) would need C with n! ≤ C·2ⁿ beyond some k — but the pinned quotient at n = 20 reads 20!/2²⁰ = 2,320,196,159,531, already past two trillion, and the ratio n!/2ⁿ only grows (each new factor (n+1)/2 exceeds 1 once n ≥ 2). No constant survives.',
              'State the failed clause: Θ needs O AND Ω — the Ω clause holds (2ⁿ ≤ 2·n!), but the O clause dies at the trillion-fold quotient; hence 2ⁿ = O(n!) is true, n! = O(2ⁿ) is false, and Θ(2ⁿ) = Θ(n!) is refused on the arithmetic.',
            ],
            answer: '2ⁿ = O(n!): n! ≥ 2·2·⋯·2 = $2^{n-1}$ (the last n − 1 factors), so 2ⁿ ≤ 2·n! — C = 2, k = 1. The converse dies: 20!/2²⁰ = 2,320,196,159,531 and growing — the O clause of Θ fails, so no Θ despite the honest one-way bound.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The big-O clause (a ceiling, certified)',
      latex: 'f(x) = O(g(x)) \\iff \\exists\\, C, k > 0: \\; |f(x)| \\le C|g(x)| \\;\\; (x > k)',
      note: 'Two constants carry the certificate: C the ceiling’s height, k the gate beyond which the promise runs. The spine witness: 3x² + 7x + 2 ≤ 12x² for x ≥ 1 (C = 12, k = 1), since 7x ≤ 7x² and 2 ≤ 2x² — with equality at x = 1, f(1) = 12 = 12·1², forcing C = 12 at that gate; C = 11 must move to k = 2 (f(2) = 28 ≤ 44). O is an upper bound, never an equality.',
    },
    {
      kind: 'formula',
      name: 'The big-Ω clause (a floor, certified)',
      latex: 'f(x) = \\Omega(g(x)) \\iff \\exists\\, C, k > 0: \\; |f(x)| \\ge C|g(x)| \\;\\; (x > k)',
      note: 'The mirror kin: g is at most a constant times f beyond a gate. The spine witness: 3x² ≤ 3x² + 7x + 2 for x ≥ 0 — C′ = 3, k′ = 0, the leading term paying the floor. Ω certifies that f does at least this much work — a lower bound on the growth.',
    },
    {
      kind: 'formula',
      name: 'The big-Θ clause and the sandwich theorem',
      latex: 'f = \\Theta(g) \\iff f = O(g) \\;\\text{and}\\; f = \\Omega(g); \\qquad 3x^2 \\le 3x^2 + 7x + 2 \\le 12x^2',
      note: 'Exact order is two-sided: a floor AND a ceiling on the same g — the sandwich. The spine: floor 3 (Ω), ceiling 12 (O), both on x², so 3x² + 7x + 2 = Θ(x²). The constants above and below may differ — the sandwich never demands one C for both jobs.',
    },
    {
      kind: 'formula',
      name: 'The sum rule (constants add, classes do not)',
      latex: 'f \\le C_1 g, \\; h \\le C_2 g \\;\\Longrightarrow\\; f + h \\le (C_1 + C_2)\\, g; \\qquad 4x^2 + 8x + 3 \\le 24x^2',
      note: 'Stacking passes ADDS work, never climbs class: the witness f + (x² + x + 1) = 4x² + 8x + 3 ≤ 24x² for x ≥ 1, C = 24 = 12 + 12. The exact pair-sum with the plainer partner g(x) = x² + x: (f + g)(10) = 372 + 110 = 482, both sums inside the allowance 2400 at x = 10.',
    },
    {
      kind: 'formula',
      name: 'The product rule (exponents add)',
      latex: 'x^a \\cdot x^b = x^{a+b}; \\qquad x^2 \\cdot x^3 = x^5 \\;\\; (2 + 3 = 5), \\quad O(x^a) \\cdot O(x^b) = O(x^{a+b})',
      note: 'NESTING multiplies work: an n-loop around an n²-pass costs n³, checked at the monomial identity x²·x³ = x⁵ (at x = 2: 4·8 = 32 = 2⁵). Certificate constants multiply (C = C₁C₂) while classes climb by addition of exponents — the census’s traffic law for composed costs.',
    },
    {
      kind: 'formula',
      name: 'The leading-term law and the census chain',
      latex: '\\frac{7n^3 + 2n^2}{n^3} = 7 + \\frac{2}{n}; \\qquad 1 < \\log_2 n < \\sqrt{n} < n < n\\log_2 n < n^2 < n^3 < 2^n < n!',
      note: 'A polynomial is the class of its degree: the ratio to the lead is a constant plus a gap, and the gap HALVES at every doubling of n — 2, 1, 0.5, 0.25, 0.125 at n = 1, 2, 4, 8, 16 — closing 7n³ ≤ p ≤ 9n³, so Θ(n³). The chain is the map of streets, read at the stations n = 10 (3.32, 3.16, 10, 33.22, 100, 1000, 1024, 3,628,800) and n = 20 (400, 1,048,576, 20! = 2,432,902,008,176,640,000) — an EVENTUAL order: the √n link inverts below n = 17, and the 2ⁿ link below n = 10.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'big-O', def: 'The ceiling clause: f is O(g) when constants C and k exist with |f(x)| ≤ C|g(x)| for all x > k — f is AT WORST of the order of g, an upper bound certified by a witness pair. The spine: 3x² + 7x + 2 ≤ 12x² for x ≥ 1 (C = 12, k = 1; equality at x = 1 forces the 12). O is read "at worst of the order of", never as equality — n² is O(n³) though the two never run together.' },
        { term: 'big-Ω', def: 'The floor clause: f is Ω(g) when constants C′ and k′ exist with |f(x)| ≥ C′|g(x)| beyond the gate — f does at least this much work. The spine: 3x² ≤ 3x² + 7x + 2 for x ≥ 0 (C′ = 3, k′ = 0), the leading term paying the floor. Together with O on the same g, it welds into Θ — the sandwich theorem.' },
        { term: 'big-Θ', def: 'The exact-order clause: f is Θ(g) when f is O(g) AND Ω(g) on the same g — a floor and a ceiling together, hence the sandwich 3x² ≤ f(x) ≤ 12x². Θ is the class address in the census: Θ(1), Θ(log n), Θ(n), Θ(n²), and so on up the hierarchy; constants never enter the address — Θ(7n³) and Θ(n³) name the same street.' },
        { term: 'witness constants C and k', def: 'The two numbers that CARRY an asymptotic claim: C the multiplier (how many copies of g cover f), k the gate (from where the promise runs). Not unique — (12, 1), (13, 1) and (11, 2) all certify the spine — the definition asks for SOME pair; the leanest tells the tightest story. A proof exhibit, never a computation: certificates are algebra, checked at stations.' },
        { term: 'the growth hierarchy', def: 'The census chain 1 < log₂ n < √n < n < n log₂ n < n² < n³ < 2ⁿ < n! — nine addresses from the constant class to the factorial, each eventually dominating the one before. Read at the stations n = 10 (1024 against 1000 — the 2.4% race) and n = 20 (20! = 2,432,902,008,176,640,000 against 2²⁰ = 1,048,576 — the trillion-fold quotient 2,320,196,159,531). The map on which every algorithm in this book is placed.' },
        { term: 'the leading-term law', def: 'A polynomial is the class of its degree: dividing by the leading power gives a constant plus a gap — (7n³ + 2n²)/n³ = 7 + 2/n exactly — and the gap halves at every doubling of n, so the tail is asymptotically silent and the sandwich closes (7n³ ≤ p ≤ 9n³, Θ(n³)). The workhorse of the census: classify by degree, certify by the split-and-add move.' },
        { term: 'asymptotics', def: 'The deliberate trade of the census: ignoring constant factors and small inputs (the gate k) because they vary with hardware and implementation, while the class is the property that survives them all. Not an oversight — when constants matter (a 2× speedup worth millions) the census is the wrong instrument and the constants must be measured. Real Analysis makes the same trade with epsilon and limits; the census makes it with C and k, algebraically.' },
        { term: 'the sandwich', def: 'The Θ picture: a floor function below, a ceiling function above, f between — 3x² ≤ 3x² + 7x + 2 ≤ 12x². The two constants may differ (3 below, 12 above); what matters is both sides on the SAME g. Closing a sandwich is the standard form of an exact-order proof: certify the ceiling, certify the floor, invoke the iff theorem.' },
        { term: 'eventual order', def: 'The census chain’s honesty clause: every inequality is a promise about LARGE n, and at small stations the promise can read backwards — √10 ≈ 3.16 sits below log₂ 10 ≈ 3.32, the pair meeting at n = 4 (2 = 2) and n = 16 (4 = 4) before the root leads for good from n = 17; likewise 2ⁿ trails n³ until n = 10. Orderings are read by asymptotic algebra, never by evaluation at a favourite station — the favourite station is where exam distractors are built.' },
        { term: 'the kilo note', def: 'The 2.4% echo: 2¹⁰ = 1024 sits within 2.4% of 10³ = 1000 ((1024 − 1000)/1000 = 0.024 exactly) — close enough that "a kilobyte is about a thousand bytes" is everyday speech, and the same 2.4% that decides the census’s closest race, 2¹⁰ against n³ at n = 10. Binary and decimal kilometres differ; the census always names which one it means.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one built the case for a scale: 2.1’s step counts are functions of the input size — 4 comparisons for the 41, 6 for the last-placed 29, n − 1 for the maximum — and machines differ while growth does not. Section two defined big-O honestly: the clause with its two constants, the spine certificate worked in full (7x ≤ 7x² and 2 ≤ 2x², so 3x² + 7x + 2 ≤ 12x² with C = 12, k = 1 — equality at f(1) = 12, slack 828 at f(10) = 372), and the warning that O is a ceiling and never an equality. Section three introduced the kin: Ω with its floor 3x² ≤ f(x), the iff theorem — Θ is O AND Ω — and the sandwich that welds them. Section four took the census at the pinned stations: at n = 10 the row 3.32, 3.16, 10, 33.22, 100, 1000, 1024, 3,628,800 with the 2.4% kilo race and the wrinkle (√10 below log₂ 10, swapping for good past n = 16); at n = 20 the wall — 400, 1,048,576 and 20! = 2,432,902,008,176,640,000, the quotient 2,320,196,159,531. Section five ran the arithmetic of growth: the sum rule with C = 24 = 12 + 12 and the exact pair-sum 372 + 110 = 482, the product rule x²·x³ = x⁵, and the leading-term law with its halving gap 2, 1, 0.5, 0.25, 0.125. Section six read the exam register — the three costumes, the polynomial dossier 5n⁴ ≤ h ≤ 35n⁴, the eventual ordering, the log tricks log₂(1024) = 10 and log₂(1,048,576) = 20. The scale is built; lesson 2.3 weighs the algorithms on it.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm203 census-ground hues per the master plan;   */
/* consts named dm203c / f203 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm203c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the axes themselves
  teal: '#0d9488', // vivid teal — secondary structure, halving moves
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, worst paths, moving points
  red: '#dc2626', // vivid red — warnings, the tractability wall, verdicts
  panel: '#d1fae5', // emerald tinted fill
  panel2: '#fef3c7', // amber tinted fill
  panel3: '#ffedd5', // orange tinted fill
  sep: '#ccfbf1', // teal-100 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f203 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm203 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm203Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm203c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f203}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm203Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm203c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f203}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm203c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm203Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm203c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm203Dot = (x: number, y: number, color = dm203c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm203Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm203Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm203RRect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm203Circ = (cx: number, cy: number, r: number, color = dm203c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);      */
/** sweep 1 = clockwise on screen, ccw = true flips to counterclockwise  */
const dm203Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = dm203c.amber, w = 1.8, ccw = false,
): string => {
  const p = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = p(a1)
  const [x2, y2] = p(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const dm203Badge = (x: number, y: number, s: string, ring = dm203c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm203c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f203}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm203Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm203Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm203c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm203Line(sx, sy, ex, ey, color, w, dash) + dm203Head(x2, y2, ux, uy, color) +
    (both ? dm203Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm203Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the census tower: eight rungs, bottom O(1) up to    */
/* O(n!), each labelled with its class, its canonical chapter          */
/* algorithm and its doubling signature                                */
/* ------------------------------------------------------------------ */
const dm203F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'THE CENSUS TOWER — EIGHT CLASSES, EIGHT CANONICAL ALGORITHMS', 13, dm203c.ink, 'middle', '700'))
  const rungs: Array<{ cls: string; alg: string; sig: string; fill: string; stroke: string }> = [
    { cls: 'O(1)', alg: 'the Gauss formula n(n+1)/2 — a fixed handful of operations', sig: 'doubling: unchanged', fill: dm203c.panel, stroke: dm203c.green },
    { cls: 'O(log n)', alg: 'binary search — the halving machine of this lesson', sig: 'doubling: +1 probe', fill: dm203c.panel, stroke: dm203c.teal },
    { cls: 'O(n)', alg: 'linear search, the maximum — one pass down the register', sig: 'doubling: work ×2', fill: dm203c.panel, stroke: dm203c.tealInk },
    { cls: 'O(n log n)', alg: 'merge sort — named; the CS shelf owns the code', sig: 'doubling: ×2 and a little', fill: dm203c.panel2, stroke: dm203c.amber },
    { cls: 'O(n²)', alg: 'bubble sort — the comparison census n(n−1)/2', sig: 'doubling: work ×4', fill: dm203c.panel2, stroke: dm203c.orange },
    { cls: 'O(n³)', alg: 'naive matrix multiply — three nested loops', sig: 'doubling: work ×8', fill: dm203c.panel3, stroke: dm203c.orange },
    { cls: 'O(2ⁿ)', alg: 'subset enumeration — the ch.1 bit-string census grown', sig: 'doubling: work squares', fill: dm203c.panel3, stroke: dm203c.red },
    { cls: 'O(n!)', alg: 'permutation enumeration — the 3! = 6 of ch.1 grown', sig: 'doubling: beyond the wall', fill: dm203c.panel3, stroke: dm203c.red },
  ]
  rungs.forEach((r, i) => {
    const y = 424 - i * 46
    parts.push(dm203RRect(88, y, 576, 40, 10, r.fill, 0.92, r.stroke, 2.4))
    parts.push(dm203Txt(104, y + 25, r.cls, 14.5, r.stroke, 'start', '700'))
    parts.push(dm203Txt(212, y + 25, r.alg, 10.5, dm203c.ink, 'start'))
    parts.push(dm203Txt(650, y + 25, r.sig, 10.5, dm203c.tealInk, 'end', '700'))
  })
  // the left rail: cost climbs upward
  parts.push(dm203Line(64, 464, 64, 98, dm203c.green, 2.4))
  parts.push(dm203Head(64, 92, 0, -1, dm203c.green))
  parts.push(dm203Txt(64, 482, 'cheapest', 10, dm203c.mid, 'middle'))
  parts.push(dm203Txt(64, 82, 'dearest', 10, dm203c.mid, 'middle'))
  // the wall bracket over the top two rungs
  parts.push(dm203Line(678, 104, 678, 186, dm203c.red, 2.6))
  parts.push(dm203Line(672, 104, 684, 104, dm203c.red, 2.6))
  parts.push(dm203Line(672, 186, 684, 186, dm203c.red, 2.6))
  parts.push(dm203Txt(680, 98, 'THE WALL', 10, dm203c.red, 'middle', '700'))
  parts.push(dm203Txt(380, 496, 'each rung eventually dominates every rung below it — at n = 50 the cubic rung reads 125,000 while 2⁵⁰ reads 1,125,899,906,842,624', 10.5, dm203c.ink, 'middle'))
  parts.push(dm203Txt(380, 516, 'the top two rungs are the tractability wall of this lesson: 2⁵⁰ operations at one per nanosecond ≈ 13.0 days; 2⁶⁰ ≈ 36.53 years', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 526, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the binary-search probe tree on 16 elements: the    */
/* probed position at every node, the 5-probe worst path 8 → 12 →      */
/* 14 → 15 → 16 highlighted in orange                                  */
/* ------------------------------------------------------------------ */
const dm203F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'THE PROBE TREE — 16 ELEMENTS, THE 5-PROBE WORST PATH IN ORANGE', 13, dm203c.ink, 'middle', '700'))
  const levels: number[][] = [[8], [4, 12], [2, 6, 10, 14], [1, 3, 5, 7, 9, 11, 13, 15], [16]]
  const ly = [72, 146, 220, 294, 368]
  const lx: number[][] = [[380], [230, 530], [155, 305, 455, 605], [117.5, 192.5, 267.5, 342.5, 417.5, 492.5, 567.5, 642.5], [680]]
  const pos: Record<number, [number, number]> = {}
  levels.forEach((lv, i) => lv.forEach((v, j) => { pos[v] = [lx[i][j], ly[i]] }))
  const edges: Array<[number, number]> = [[8, 4], [8, 12], [4, 2], [4, 6], [12, 10], [12, 14], [2, 1], [2, 3], [6, 5], [6, 7], [10, 9], [10, 11], [14, 13], [14, 15], [15, 16]]
  const pathEdges = new Set(['8-12', '12-14', '14-15', '15-16'])
  const onPath = new Set([8, 12, 14, 15, 16])
  for (const [a, b] of edges) {
    const [x1, y1] = pos[a], [x2, y2] = pos[b]
    const on = pathEdges.has(`${a}-${b}`)
    parts.push(dm203Line(x1, y1, x2, y2, on ? dm203c.orange : dm203c.faint, on ? 3.4 : 1.8))
  }
  levels.forEach((lv) => lv.forEach((v) => {
    const [x, y] = pos[v]
    const on = onPath.has(v)
    parts.push(`<circle cx="${x}" cy="${y}" r="17" fill="${dm203c.white}" stroke="${on ? dm203c.orange : dm203c.green}" stroke-width="${on ? 3.4 : 2.2}"/>`)
    parts.push(dm203Txt(x, y + 4.5, `${v}`, 11.5, '#1c1917', 'middle', '700'))
  }))
  const probeTags: Array<[number, string, string]> = [
    [8, 'probe 1', 'middle'],
    [12, 'probe 2', 'start'],
    [14, 'probe 3', 'start'],
    [15, 'probe 4', 'start'],
    [16, 'probe 5', 'middle'],
  ]
  for (const [v, s, a] of probeTags) {
    const [x, y] = pos[v]
    const tx = a === 'start' ? x + 24 : x
    parts.push(dm203Halo(tx, y - 26, s, 10.5, dm203c.orange, a, '700'))
  }
  for (let i = 0; i < 5; i++) {
    parts.push(dm203Halo(40, ly[i], `probe ${i + 1}`, 10.5, dm203c.tealInk, 'middle', '700'))
  }
  parts.push(dm203Txt(380, 402, 'every position 1–16 is probed on exactly one path; the deepest path costs 5 = ⌊log₂ 16⌋ + 1 — the power-of-two case where the +1 earns its keep', 10.5, dm203c.ink, 'middle'))
  parts.push(dm203Txt(380, 420, 'the live intervals on the worst path: [1..16] → [9..16] → [13..16] → [15..16] → [16..16] — four halvings reach the last candidate, the fifth probe tests it', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 432, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the probe census chart: the four pinned stations    */
/* n = 16 / 100 / 1000 / 10⁶ against their probe counts 5 / 7 / 10 /   */
/* 20 — the flattening curve, with the linear scan leaving the chart   */
/* ------------------------------------------------------------------ */
const dm203F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'THE PROBE CENSUS — ⌊log₂ n⌋ + 1 FLATTENS WHILE THE LINEAR SCAN CLIMBS', 12.5, dm203c.ink, 'middle', '700'))
  const base = 316, top = 64
  const X = [140, 300, 460, 620]
  const N = ['n = 16', 'n = 100', 'n = 1000', 'n = 10⁶']
  const P = [5, 7, 10, 20]
  const y = (p: number) => base - p * 10.2
  parts.push(dm203Line(96, base, 706, base, dm203c.green, 2.6))
  parts.push(dm203Head(712, base, 1, 0, dm203c.green))
  parts.push(dm203Line(96, base, 96, top - 6, dm203c.green, 2.6))
  parts.push(dm203Head(96, top - 12, 0, -1, dm203c.green))
  for (let p = 0; p <= 20; p += 5) {
    parts.push(dm203Line(90, y(p), 96, y(p), dm203c.faint, 1.6))
    parts.push(dm203Txt(82, y(p) + 4, `${p}`, 10, dm203c.mid, 'end'))
  }
  parts.push(dm203Txt(96, 46, 'worst-case probes', 10.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Poly(X.map((x, i) => [x, y(P[i])]), 'none', 0, dm203c.amber, 2.8))
  X.forEach((x, i) => {
    parts.push(dm203Line(x, base, x, base + 6, dm203c.faint, 1.6))
    parts.push(dm203Txt(x, base + 22, N[i], 11, dm203c.ink, 'middle', '700'))
    parts.push(dm203Dot(x, y(P[i]), dm203c.amber, 6))
    parts.push(dm203Halo(x, y(P[i]) - 14, `${P[i]}`, 12.5, dm203c.amber, 'middle', '700'))
  })
  parts.push(dm203Halo(228, 268, 'the census curve: ⌊log₂ n⌋ + 1', 11, dm203c.amber, 'middle', '700'))
  // the linear scan leaves the chart between the first two stations
  const l1 = y(16)
  parts.push(dm203Line(140, l1, 244, 70, dm203c.green, 2.2, '7 5'))
  parts.push(dm203Head(252, 65, 0.849, -0.531, dm203c.green))
  parts.push(dm203Dot(140, l1, dm203c.green, 5))
  parts.push(dm203Halo(152, l1 + 22, 'the linear scan: 16 here, 100 at the next station — off the chart', 10.5, dm203c.green, 'start', '700'))
  parts.push(dm203Line(246, 78, 254, 70, dm203c.ink, 1.8))
  parts.push(dm203Line(252, 82, 260, 74, dm203c.ink, 1.8))
  parts.push(dm203Txt(400, 358, 'input size n — the four stations at the pinned values 16, 100, 1000 and 10⁶', 10.5, dm203c.ink, 'middle'))
  parts.push(dm203Txt(380, 378, 'the headline census: one million items — 20 binary probes against 1,000,000 linear scans, a factor of 50,000', 10.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(380, 396, 'each doubling of n adds ONE probe to the binary search while it doubles the linear scan — the logarithm\u2019s mercy', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 404, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the bubble-sort pass register [5, 2, 8, 1, 9]     */
/* worked pass by pass: the register after each pass, the locked      */
/* sorted tail tinted, the running comparison count at the right     */
/* ------------------------------------------------------------------ */
const dm203F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'THE PASS REGISTER [5, 2, 8, 1, 9] — BUBBLE SORT PASS BY PASS', 13, dm203c.ink, 'middle', '700'))
  const passes: Array<{ label: string; comps: string; arr: number[]; locked: number; run: string }> = [
    { label: 'input', comps: 'the register', arr: [5, 2, 8, 1, 9], locked: 0, run: '' },
    { label: 'pass 1', comps: '4 comparisons', arr: [2, 5, 1, 8, 9], locked: 1, run: '4' },
    { label: 'pass 2', comps: '3 comparisons', arr: [2, 1, 5, 8, 9], locked: 2, run: '4 + 3 = 7' },
    { label: 'pass 3', comps: '2 comparisons', arr: [1, 2, 5, 8, 9], locked: 3, run: '4 + 3 + 2 = 9' },
    { label: 'pass 4', comps: '1 comparison', arr: [1, 2, 5, 8, 9], locked: 5, run: '4 + 3 + 2 + 1 = 10' },
  ]
  passes.forEach((p, r) => {
    const y = 56 + r * 74
    parts.push(dm203Txt(96, y + 22, p.label, 12.5, dm203c.ink, 'end', '700'))
    parts.push(dm203Txt(96, y + 40, p.comps, 10.5, dm203c.tealInk, 'end'))
    p.arr.forEach((v, i) => {
      const cx = 150 + i * 56
      const isLocked = i >= 5 - p.locked
      parts.push(dm203Rect(cx, y, 44, 36, isLocked ? dm203c.panel : dm203c.white, isLocked ? 0.95 : 1, isLocked ? dm203c.green : dm203c.ink, isLocked ? 2.4 : 1.8))
      parts.push(dm203Txt(cx + 22, y + 24, `${v}`, 14, isLocked ? dm203c.green : dm203c.ink, 'middle', '700'))
    })
    if (p.run) parts.push(dm203Txt(560, y + 22, p.run, 12.5, dm203c.amber, 'start', '700'))
    if (p.locked > 0 && p.locked < 5) {
      const lx = 150 + (5 - p.locked) * 56 + 22
      parts.push(dm203Txt(lx, y + 52, '↑ locked', 9.5, dm203c.green, 'middle', '700'))
    }
    if (p.locked === 5) parts.push(dm203Txt(278, y + 52, 'sorted — every element locked', 9.5, dm203c.green, 'middle', '700'))
  })
  parts.push(dm203Txt(380, 446, 'each pass costs one fewer comparison: the frontier shrinks as the largest survivors lock into place at the right end', 10.5, dm203c.ink, 'middle'))
  parts.push(dm203Txt(380, 464, 'the census: 4 + 3 + 2 + 1 = 10 = n(n−1)/2 comparisons at n = 5 — and the law scales: 45 at n = 10, 4,950 at n = 100', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 474, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the comparison census: bubble sort's n(n−1)/2      */
/* curve drawn point by point against the near-flat linear scan,      */
/* with the pinned witnesses 10 / 45 / 4,950 marked                    */
/* ------------------------------------------------------------------ */
const dm203F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'THE COMPARISON CENSUS — n(n−1)/2 AGAINST THE LINEAR SCAN', 13, dm203c.ink, 'middle', '700'))
  const X0 = 100, X1 = 700, Y0 = 316, Y1 = 56
  const nx = (n: number) => X0 + (n / 100) * (X1 - X0)
  const cy = (c: number) => Y0 - (c / 5000) * (Y0 - Y1)
  for (const c of [1250, 2500, 3750, 5000]) {
    parts.push(dm203Line(X0, cy(c), X1, cy(c), dm203c.sep, 1.2))
    parts.push(dm203Txt(X0 - 8, cy(c) + 4, `${c.toLocaleString('en-US')}`, 10, dm203c.mid, 'end'))
  }
  for (const n of [0, 20, 40, 60, 80, 100]) {
    parts.push(dm203Txt(nx(n), Y0 + 20, `${n}`, 10, dm203c.mid, 'middle'))
  }
  parts.push(dm203Line(X0, Y0, 706, Y0, dm203c.green, 2.4))
  parts.push(dm203Head(712, Y0, 1, 0, dm203c.green))
  parts.push(dm203Line(X0, Y0, X0, Y1 - 4, dm203c.green, 2.4))
  parts.push(dm203Head(X0, Y1 - 10, 0, -1, dm203c.green))
  // the quadratic census curve, computed point by point
  const pts: Array<[number, number]> = []
  for (let n = 0; n <= 100; n += 2) pts.push([nx(n), cy((n * (n - 1)) / 2)])
  parts.push(dm203Poly(pts, 'none', 0, dm203c.orange, 3))
  // the linear scan, nearly flat on this scale
  parts.push(dm203Line(X0, cy(0), X1, cy(100), dm203c.green, 2.2, '7 5'))
  const W: Array<[number, number, string, string]> = [
    [5, 10, 'n = 5: 10', 'start'],
    [10, 45, 'n = 10: 45', 'start'],
    [100, 4950, 'n = 100: 4,950', 'end'],
  ]
  for (const [n, c, s, a] of W) {
    parts.push(dm203Dot(nx(n), cy(c), dm203c.amber, 6))
    parts.push(dm203Dot(nx(n), cy(n), dm203c.green, 4))
    const wy = n === 5 ? Y0 + 14 : cy(c) - 12
    parts.push(dm203Halo(nx(n) + (a === 'end' ? -12 : 12), wy, s, 11.5, dm203c.amber, a, '700'))
  }
  parts.push(dm203Halo(nx(46), cy(40) - 10, 'the linear scan: n comparisons', 11, dm203c.green, 'middle', '700'))
  parts.push(dm203Halo(nx(64), cy(2016) - 12, 'bubble sort: n(n−1)/2 comparisons', 11.5, dm203c.orange, 'middle', '700'))
  parts.push(dm203Txt(400, Y0 + 42, 'input size n (0 to 100)', 11, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(66, 40, 'comparisons', 10.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(380, 388, 'at n = 100 the register costs 4,950 comparisons to sort and 100 to scan once — sorting is the dearer census by a factor of about 50', 10.5, dm203c.ink, 'middle'))
  parts.push(dm203Txt(380, 406, 'the curve is n(n−1)/2 drawn point by point from the engine: 10 at n = 5, 45 at n = 10, 1,225 at n = 50, 4,950 at n = 100', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 416, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the doubling-law dial: four gauges, one per        */
/* response class — ×2 (linear), ×4 (quadratic), +1 (logarithmic),     */
/* squares (exponential, off the dial) — with the pinned witnesses     */
/* ------------------------------------------------------------------ */
const dm203F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 16, 'THE DOUBLING-LAW DIAL — DOUBLE THE INPUT, READ THE CLASS', 13, dm203c.ink, 'middle', '700'))
  const gauges: Array<{ cx: number; name: string; verdict: string; witness: string; needle: number; color: string }> = [
    { cx: 110, name: 'LINEAR', verdict: 'work ×2', witness: 'n: 100 → 200', needle: 270, color: dm203c.green },
    { cx: 290, name: 'QUADRATIC', verdict: 'work ×4', witness: 'n²: 10² = 100 → 20² = 400', needle: 315, color: dm203c.amber },
    { cx: 470, name: 'LOGARITHMIC', verdict: 'work +1', witness: '⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8', needle: 200, color: dm203c.teal },
    { cx: 650, name: 'EXPONENTIAL', verdict: 'work squares', witness: '2¹⁰⁰ → 2²⁰⁰ = (2¹⁰⁰)²', needle: 352, color: dm203c.red },
  ]
  const gy = 150, r = 72
  for (const g of gauges) {
    parts.push(dm203Arc(g.cx, gy, r, 180, 360, g.color, 3))
    for (const a of [180, 225, 270, 315, 360]) {
      const t1x = g.cx + (r - 7) * Math.cos((a * Math.PI) / 180), t1y = gy + (r - 7) * Math.sin((a * Math.PI) / 180)
      const t2x = g.cx + r * Math.cos((a * Math.PI) / 180), t2y = gy + r * Math.sin((a * Math.PI) / 180)
      parts.push(dm203Line(t1x, t1y, t2x, t2y, g.color, 1.8))
    }
    const nxp = g.cx + (r - 14) * Math.cos((g.needle * Math.PI) / 180)
    const nyp = gy + (r - 14) * Math.sin((g.needle * Math.PI) / 180)
    parts.push(dm203Line(g.cx, gy, nxp, nyp, dm203c.ink, 3))
    parts.push(dm203Dot(g.cx, gy, dm203c.ink, 5))
    parts.push(dm203Txt(g.cx, gy + r + 26, g.name, 12.5, g.color, 'middle', '700'))
    parts.push(dm203Txt(g.cx, gy + r + 46, g.verdict, 12.5, dm203c.ink, 'middle', '700'))
    parts.push(dm203Txt(g.cx, gy + r + 66, g.witness, 10.5, dm203c.tealInk, 'middle'))
  }
  const offx = 650 + (r + 10) * Math.cos((352 * Math.PI) / 180)
  const offy = gy + (r + 10) * Math.sin((352 * Math.PI) / 180)
  parts.push(dm203Dot(offx, offy, dm203c.red, 5))
  parts.push(dm203Txt(650, gy - r - 14, 'off the dial', 9.5, dm203c.red, 'middle', '700'))
  parts.push(dm203Txt(380, 322, 'the diagnostic: double the input, watch the clock — the four responses name the class', 11, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(380, 340, 'the exponential needle runs off the arc: its response to a doubling GROWS with n — 2ⁿ → 2²ⁿ squares the work', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 354, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the tractability wall as a stack of calendar       */
/* bands: 2³⁰ ≈ 1.07 s, 2⁴⁰ ≈ 18.3 min, 2⁵⁰ = 13.0 days (the pinned    */
/* raw 1,125,899,906,842,624 ns), 2⁶⁰ ≈ 36.53 years — ×1024 rungs     */
/* ------------------------------------------------------------------ */
const dm203F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 16, 'THE TRACTABILITY WALL — ONE OPERATION PER NANOSECOND', 13, dm203c.ink, 'middle', '700'))
  const bands: Array<{ exp: string; raw: string; time: string; fill: string; stroke: string; note: string }> = [
    { exp: '2³⁰', raw: '1,073,741,824 ns', time: '≈ 1.07 seconds', fill: dm203c.panel, stroke: dm203c.green, note: 'the 1 GHz second' },
    { exp: '2⁴⁰', raw: '1,099,511,627,776 ns', time: '≈ 18.3 minutes', fill: dm203c.sep, stroke: dm203c.teal, note: 'a coffee break' },
    { exp: '2⁵⁰', raw: '1,125,899,906,842,624 ns', time: '≈ 13.0 days', fill: dm203c.panel2, stroke: dm203c.amber, note: 'the pinned rung' },
    { exp: '2⁶⁰', raw: '1,152,921,504,606,846,976 ns', time: '≈ 36.53 years', fill: dm203c.panel3, stroke: dm203c.red, note: 'the wall' },
  ]
  bands.forEach((b, i) => {
    const y = 88 + i * 74
    parts.push(dm203RRect(88, y, 556, 58, 10, b.fill, 0.95, b.stroke, 2.6))
    parts.push(dm203Txt(132, y + 37, b.exp, 21, b.stroke, 'middle', '700'))
    parts.push(dm203Txt(196, y + 26, b.raw, 11.5, dm203c.ink, 'start', '700'))
    parts.push(dm203Txt(196, y + 45, b.note, 10, dm203c.tealInk, 'start'))
    parts.push(dm203Txt(630, y + 37, b.time, 14.5, b.stroke, 'end', '700'))
    if (i < 3) {
      parts.push(dm203Arrow(672, y + 60, 672, y + 72, dm203c.red, 2.2))
      parts.push(dm203Halo(700, y + 68, '×1024', 10.5, dm203c.red, 'middle', '700'))
    }
  })
  parts.push(dm203Txt(88, 74, 'the wall: subset enumeration of a 60-element set, one subset per nanosecond', 10.5, dm203c.red, 'start', '700'))
  parts.push(dm203Txt(380, 396, 'each rung of ten on the exponent multiplies the time by 2¹⁰ = 1024 — the wall climbs a thousandfold per rung', 10.5, dm203c.ink, 'middle'))
  parts.push(dm203Txt(380, 414, 'at n = 50 the exponential rung 2⁵⁰ = 1,125,899,906,842,624 dwarfs the cubic rung n³ = 125,000 by a factor of about 9 billion', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 428, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the chapter synthesis map: the three stations on    */
/* one spine (2.1 → 2.2 → 2.3) with the book ahead (ch.3 induction,   */
/* ch.4 counting) connected by dashed arrows                           */
/* ------------------------------------------------------------------ */
const dm203F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 16, 'THE CHAPTER IN ONE MAP — 2.1 → 2.2 → 2.3, AND THE BOOK AHEAD', 13, dm203c.ink, 'middle', '700'))
  const stations: Array<{ x: number; num: string; title: string; fill: string; stroke: string; lines: string[] }> = [
    {
      x: 60, num: '2.1', title: 'ALGORITHMS AS OBJECTS', fill: dm203c.panel, stroke: dm203c.green,
      lines: ['built: the algorithm object —', 'input, output, definiteness,', 'finiteness, effectiveness', 'witness: the halving chain', '100 → 50 → ⋯ → 1 (7 halvings)'],
    },
    {
      x: 280, num: '2.2', title: 'THE GROWTH MACHINE', fill: dm203c.panel2, stroke: dm203c.amber,
      lines: ['built: the certificates O, Ω, Θ —', 'the leading term, the sandwich', '3x² ≤ 3x²+7x+2 ≤ 12x²', 'witness: the hierarchy census', 'n³ = 1000 vs 2ⁿ = 1024 at n = 10'],
    },
    {
      x: 500, num: '2.3', title: 'THE COMPLEXITY CENSUS', fill: dm203c.panel3, stroke: dm203c.orange,
      lines: ['built: the census table, the probe', 'census, the comparison census,', 'the doubling dial, the wall', 'witness: 20 probes vs', '1,000,000 scans — the headline'],
    },
  ]
  stations.forEach((s) => {
    parts.push(dm203RRect(s.x, 64, 200, 170, 12, s.fill, 0.92, s.stroke, 2.6))
    parts.push(dm203Badge(s.x + 30, 98, s.num, s.stroke))
    parts.push(dm203Txt(s.x + 122, 94, s.title, 11, s.stroke, 'middle', '700'))
    s.lines.forEach((ln, i) => {
      parts.push(dm203Txt(s.x + 16, 132 + i * 20, ln, 10, dm203c.ink, 'start'))
    })
  })
  parts.push(dm203Arrow(262, 149, 278, 149, dm203c.green, 3))
  parts.push(dm203Arrow(482, 149, 498, 149, dm203c.green, 3))
  const ahead: Array<{ x: number; title: string; lines: string[] }> = [
    {
      x: 100, title: 'CHAPTER 3 — INDUCTION INDUSTRIALISED',
      lines: ['the proofs for the algorithms —', 'the halving pigeonhole, grown'],
    },
    {
      x: 410, title: 'CHAPTER 4 — COUNTING AT DEPTH',
      lines: ['the subset census 2ⁿ and the', 'permutation census n!, owned'],
    },
  ]
  ahead.forEach((a) => {
    parts.push(dm203RRect(a.x, 300, 250, 88, 10, dm203c.white, 1, dm203c.teal, 2.2, ))
    parts.push(dm203Txt(a.x + 125, 322, a.title, 11, dm203c.tealInk, 'middle', '700'))
    a.lines.forEach((ln, i) => {
      parts.push(dm203Txt(a.x + 125, 344 + i * 18, ln, 10, dm203c.ink, 'middle'))
    })
  })
  parts.push(dm203Arrow(560, 238, 330, 294, dm203c.teal, 2.2, '6 4'))
  parts.push(dm203Arrow(620, 238, 535, 294, dm203c.teal, 2.2, '6 4'))
  parts.push(dm203Txt(380, 404, 'the census closes the chapter: every algorithm 2.1 built is priced by 2.2’s machine and hung on 2.3’s wall — the proofs wait in chapter 3', 10.5, dm203c.ink, 'middle'))
  return dm203Svg(760, 414, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the Gauss formula against the accumulator:     */
/* the same 5050 both ways, priced Θ(n) on the left and O(1) on the    */
/* right — the census reads the machine, never the answer             */
/* ------------------------------------------------------------------ */
const dm203S1 = (): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'S1 — 5050 BOTH WAYS: THE ACCUMULATOR Θ(n) AGAINST THE GAUSS FORMULA O(1)', 12.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Rect(36, 44, 330, 206, dm203c.panel, 0.55, dm203c.green, 1.6))
  parts.push(dm203Txt(201, 68, 'THE ACCUMULATOR — term by term', 11.5, dm203c.green, 'middle', '700'))
  parts.push(dm203Txt(201, 92, '1 + 2 + 3 + ⋯ + 99 + 100', 11.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(201, 116, 'run: hold the total, add each', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(201, 133, 'term — 99 additions, one per', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(201, 150, 'gap between the hundred terms', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(201, 176, 'the price GROWS: the sum to 200', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(201, 193, 'costs 199 additions, the sum to', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(201, 210, 'a million costs 999,999 — Θ(n)', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(201, 236, 'answer 5050 — class Θ(n)', 12.5, dm203c.green, 'middle', '700'))
  parts.push(dm203Rect(394, 44, 330, 206, dm203c.panel2, 0.7, dm203c.amber, 1.6))
  parts.push(dm203Txt(559, 68, 'THE GAUSS FORMULA — closed', 11.5, dm203c.amber, 'middle', '700'))
  parts.push(dm203Txt(559, 92, 'n(n+1)/2 = 100 × 101 ÷ 2 = 5050', 11.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(559, 116, 'run: read n, add one, multiply,', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(559, 133, 'halve — four operations, a fixed', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(559, 150, 'handful whatever n is', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(559, 176, 'the price NEVER moves: the sum to', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(559, 193, '200 is 200 × 201 ÷ 2 in the same', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(559, 210, 'four operations — O(1), the floor', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(559, 236, 'answer 5050 — class O(1)', 12.5, dm203c.amber, 'middle', '700'))
  parts.push(dm203Txt(380, 278, 'the same answer both ways — the census prices the MACHINE, never the answer', 10.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(380, 296, 'at n = 1,000,000 the accumulator pays 999,999 additions while the formula pays its same four — the rungs pull apart forever', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 308, 'The Gauss formula against the accumulator: both compute the one-to-hundred sum as 5050, the accumulator in 99 growing additions at class Θ(n), the closed formula in a fixed handful of four operations at O(1)', 'Two panels. The left, emerald, is the accumulator: the sum one plus two up to one hundred run as 99 additions that grow with n, class Θ(n). The right, amber, is the Gauss formula n times n plus one over two, evaluated as 100 times 101 over 2 equals 5050, in a fixed handful of four operations, class O(1). Footnotes state that the census prices the machine rather than the answer, and that at one million terms the accumulator pays 999,999 additions while the formula pays the same four.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a bubble pass counted: the pass register      */
/* [5, 2, 8, 1, 9] pass by pass with the running census 4, 7, 9, 10    */
/* and the Gauss pairing that closes the law n(n−1)/2                 */
/* ------------------------------------------------------------------ */
const dm203S2 = (): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'S2 — THE PASS REGISTER [5, 2, 8, 1, 9], COUNTED PASS BY PASS', 13, dm203c.ink, 'middle', '700'))
  const rows: Array<{ label: string; arr: number[]; cost: string; run: string }> = [
    { label: 'input', arr: [5, 2, 8, 1, 9], cost: 'the register', run: '' },
    { label: 'pass 1', arr: [2, 5, 1, 8, 9], cost: '4 comparisons — 9 locked', run: '4' },
    { label: 'pass 2', arr: [2, 1, 5, 8, 9], cost: '3 comparisons — 8 locked', run: '4 + 3 = 7' },
    { label: 'pass 3', arr: [1, 2, 5, 8, 9], cost: '2 comparisons — 5 locked', run: '4 + 3 + 2 = 9' },
    { label: 'pass 4', arr: [1, 2, 5, 8, 9], cost: '1 comparison — settled', run: '4 + 3 + 2 + 1 = 10' },
  ]
  rows.forEach((r, i) => {
    const y = 40 + i * 44
    parts.push(dm203Txt(52, y + 21, r.label, 11.5, dm203c.ink, 'end', '700'))
    r.arr.forEach((v, j) => {
      const cx = 70 + j * 46
      const locked = i === 4 || (i > 0 && j >= 5 - i)
      parts.push(dm203Rect(cx, y, 36, 30, locked ? dm203c.panel : dm203c.white, locked ? 0.95 : 1, locked ? dm203c.green : dm203c.ink, locked ? 2 : 1.5))
      parts.push(dm203Txt(cx + 18, y + 20, `${v}`, 12.5, locked ? dm203c.green : dm203c.ink, 'middle', '700'))
    })
    parts.push(dm203Txt(316, y + 21, r.cost, 10.5, dm203c.tealInk, 'start'))
    parts.push(dm203Txt(556, y + 21, r.run, 12, dm203c.amber, 'start', '700'))
  })
  parts.push(dm203Txt(380, 280, 'the Gauss pairing closes the law: 4 + 3 + 2 + 1 = (4 + 1) + (3 + 2) = 5 + 5 = 10 = 5 × 4 ÷ 2 = n(n−1)/2 at n = 5', 11, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(380, 300, 'the law scales: 45 comparisons at n = 10 (9 + 8 + ⋯ + 1), 4,950 at n = 100 (99 + 98 + ⋯ + 1) — the quadratic census', 10.5, dm203c.tealInk, 'middle'))
  parts.push(dm203Txt(380, 318, 'pass k costs n − k because k − 1 seats are already locked — the frontier shrinks by one per pass', 10.5, dm203c.ink, 'middle'))
  return dm203Svg(760, 330, 'The bubble-sort pass register five, two, eight, one, nine counted pass by pass: four comparisons, then three, two and one, the running census 4, 7, 9 and 10 closed by the Gauss pairing as n times n minus one over two', 'Five rows of five boxes showing the register as given and after each of four passes, the locked tail tinted green as it grows. Each pass row is labelled with its comparison cost — four, three, two, one — and the running totals 4, then 7, then 9, then 10 at the right. Footnotes give the Gauss pairing of the sum four plus three plus two plus one as five plus five equals ten, the witnesses 45 at n = 10 and 4,950 at n = 100, and the frontier law that pass k costs n minus k.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — a probe count verified by halving: the n =     */
/* 1000 survivor chain drawn arrow by arrow to its ten probes, with   */
/* the rung check 2⁹ = 512 ≤ 1000 &lt; 1024 = 2¹⁰                        */
/* ------------------------------------------------------------------ */
const dm203S3 = (): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'S3 — n = 1000 VERIFIED BY HALVING: TEN ARROWS TO AN EMPTY INTERVAL', 12.5, dm203c.ink, 'middle', '700'))
  const top: number[] = [1000, 500, 250, 125, 62]
  const bot: number[] = [31, 15, 7, 3, 1, 0]
  top.forEach((v, i) => {
    const x = 127 + i * 106
    parts.push(dm203RRect(x, 40, 72, 32, 8, dm203c.panel, 0.9, dm203c.teal, 2.2))
    parts.push(dm203Txt(x + 36, 61, `${v}`, 12.5, dm203c.ink, 'middle', '700'))
    if (i < 4) {
      parts.push(dm203Arrow(x + 72, 56, x + 106, 56, dm203c.orange, 2.2))
      parts.push(dm203Halo(x + 89, 32, `probe ${i + 1}`, 9, dm203c.orange, 'middle', '700'))
    }
  })
  bot.forEach((v, i) => {
    const x = 76 + i * 106
    parts.push(dm203RRect(x, 140, 72, 32, 8, v === 0 ? dm203c.panel2 : dm203c.panel, 0.9, v === 0 ? dm203c.amber : dm203c.teal, 2.2))
    parts.push(dm203Txt(x + 36, 161, `${v}`, 12.5, dm203c.ink, 'middle', '700'))
    if (i < 5) {
      parts.push(dm203Arrow(x + 72, 156, x + 106, 156, dm203c.orange, 2.2))
      parts.push(dm203Halo(x + 89, 132, `probe ${i + 6}`, 9, dm203c.orange, 'middle', '700'))
    }
  })
  parts.push(dm203Line(587, 74, 587, 106, dm203c.teal, 2, '5 4'))
  parts.push(dm203Line(587, 106, 112, 106, dm203c.teal, 2, '5 4'))
  parts.push(dm203Arrow(112, 106, 112, 138, dm203c.teal, 2))
  parts.push(dm203Txt(349, 99, 'probe 5: 62 → 31 — the chain wraps', 9.5, dm203c.tealInk, 'middle', '700'))
  parts.push(dm203Txt(380, 200, 'the rung check: 2⁹ = 512 ≤ 1000 &lt; 1024 = 2¹⁰, so ⌊log₂ 1000⌋ = 9 and the census reads ⌊log₂ 1000⌋ + 1 = 10 probes', 10.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(380, 219, 'the ceiling reading agrees — ⌈log₂ 1000⌉ = 10, since 1000 is no power of two — and each arrow is one probe: m → ⌊m/2⌋ until empty', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 230, 'The n = 1000 halving chain verified arrow by arrow: 1000 to 500 to 250 to 125 to 62, then 31 to 15 to 7 to 3 to 1 to 0 — ten arrows, ten probes, the floor of log base 2 of 1000 plus one', 'Two rows of rounded boxes joined by orange arrows labelled probe 1 through probe 10, following the survivor counts 1000, 500, 250, 125 and 62 in the first row, then 31, 15, 7, 3, 1 and an amber 0 in the second, with a dashed teal wrap between the rows at probe 5. Footnotes give the rung check — two to the ninth is 512, at most 1000, below 1024, so the floor of log base 2 of 1000 is 9 and the census reads 10 — and note that the ceiling reading also gives 10 because 1000 is not a power of two.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 2.3 — the chapter synthesis close        */
/* ------------------------------------------------------------------ */
export const lessonDm203: Lesson = {
  id: 'dm-the-complexity-census',
  number: '2.3',
  title: 'The Complexity Census',
  concepts: ['the complexity classes', 'binary search', 'the doubling law', 'the quadratic census', 'the tractability wall', 'the algorithmic census table'],
  objectives: [
    'Hang the chapter\u2019s algorithms on one census wall, matching each of the eight classes — 1, log n, n, n log n, n², n³, 2ⁿ, n! — to its canonical algorithm, from the Gauss formula\u2019s fixed handful of operations to permutation enumeration beyond the wall',
    'Own binary search formally: state the sorted-input precondition, run the algorithm block, and certify the worst-case probe census ⌊log₂ n⌋ + 1 with the four witnesses 16 → 5, 100 → 7, 1000 → 10 and 1,000,000 → 20 probes',
    'Count the quadratic census: trace bubble sort\u2019s pass register [5, 2, 8, 1, 9] pass by pass through its 10 = 4 + 3 + 2 + 1 comparisons, derive the n(n−1)/2 law, and verify the 45 and 4,950 witnesses',
    'Run the doubling-law diagnostic on the pinned quartet — linear 100 → 200 doubles the work, quadratic 10² = 100 → 20² = 400 quadruples it, logarithmic ⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8 adds one probe, exponential 2¹⁰⁰ → 2²⁰⁰ squares it',
    'Price the tractability wall: convert 2⁵⁰ and 2⁶⁰ operations at one per nanosecond into 13.0 days and 36.53 years, witness 2⁵⁰ dwarfing n³ = 125,000 by roughly nine billion, and name the class P honestly',
    'Assemble the chapter synthesis in one census table — 2.1\u2019s algorithms priced by 2.2\u2019s asymptotic machine — and re-issue the book\u2019s map: induction industrialised in chapter 3, counting at depth in chapter 4',
  ],
  prerequisites: ['dm-algorithms-as-objects', 'dm-the-growth-of-functions-big-o-and-its-kin'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter closes with a bill                     */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'A chapter that opened with a question closes with a bill. Lesson 2.1, Algorithms as Objects, asked what an algorithm IS and answered with the five properties — input, output, definiteness, finiteness, effectiveness — and with a shelf of working machines: the linear search that walked the register [17, 23, 8, 41, 15, 29] and found 41 in four comparisons, the maximum scan that traced 7 → 12 → 12 → 19 → 19 in four comparisons, the halving chain that cut 100 down to 1 in seven steps, and the Collatz path that raised the one question this book cannot yet answer. Lesson 2.2, The Growth of Functions: Big-O and Its Kin, built the pricing machine itself — the certificates O, Ω and Θ, the leading term, the sandwich $3x^2 \\le 3x^2 + 7x + 2 \\le 12x^2$ that pins a polynomial between constant multiples of its leading term. This lesson spends it all. The complexity census takes every algorithm the chapter has met, prices it, and hangs it on one wall of eight rungs — and the wall\u2019s headline is already famous: one million sorted items cost a binary search twenty probes in the worst case, and cost a linear scan one million comparisons in its own worst case. Every number on that wall was computed by the chapter\u2019s pin engine before a word of this prose existed — the figures are drawn from the arithmetic, never the other way round.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and the last one gathers the chapter whole. First, the census itself: the eight classes — 1, log n, n, n log n, n², n³, 2ⁿ, n! — each mounted on its canonical algorithm and read off a single reference table evaluated at n = 50. Second, binary search owned at last: 2.1 planted it as a teaser and this lesson gives it its algorithm block, its precondition, its worst-case probe census ⌊log₂ n⌋ + 1, and the halving argument that proves the census tight. Third, the quadratic census: bubble sort\u2019s pass register [5, 2, 8, 1, 9] worked pass by pass to its 10 = 4 + 3 + 2 + 1 comparisons, and the law n(n−1)/2 that scales those ten comparisons to 45 and to 4,950. Fourth, the doubling law — the reader\u2019s own diagnostic instrument, run on a pinned quartet of responses to a doubled input. Fifth, the tractability wall, where 2⁵⁰ operations cost 13.0 days and 2⁶⁰ operations cost 36.53 years at one operation per nanosecond. And sixth, the chapter in one page: the synthesis table, the map of the book ahead — chapter 3 industrialises the proofs, chapter 4 takes the censuses to depth — and the census taker\u2019s creed, stated once, at the end.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE CENSUS — the eight classes on one wall                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Census — Eight Classes on One Wall' },
    {
      kind: 'para',
      text: 'What does an algorithm COST? The question sounds managerial, and it is in fact the most mathematical question the chapter has asked. Lesson 2.2 answered it in general: the cost of a machine is a function of the input size n, and two functions cost the same when they are Θ-of one another — when each is bounded above and below by constant multiples of the other, exactly as the spine polynomial $3x^2 + 7x + 2$ is bounded below by $3x^2$ and above by $12x^2$ for every $x \\ge 1$. The certificates were built there; the algebra of the leading term was built there. What 2.2 did not do — what only a census can do — is line the chapter’s own algorithms up against one another and price them all on one scale, the way a market prices goods in one currency. That is this lesson’s first move. The scale has eight rungs, it is drawn once in Figure F1 and tabulated once in Table 1, and every algorithm the chapter has met lands on exactly one of the eight. No algorithm lands between rungs, because Θ-classes have no gaps at the top: whatever a machine’s worst-case count is, some rung of this ladder eventually contains it.',
    },
    {
      kind: 'para',
      text: 'Walk the rungs from the floor to the wall, each carrying its canonical algorithm. The floor rung O(1) — constant time — belongs to the Gauss formula, and there is a distinction to honor at once because the chapter met the same sum twice. 2.1’s accumulator adds term by term: 99 additions for the sum 1 + 2 + ⋯ + 100, and the count of additions GROWS with n — the accumulator is Θ(n), one rung up. The closed formula n(n+1)/2 computes the same 5050 with a fixed handful of arithmetic — read n, add one, multiply, halve — a count that does not grow at all: the Gauss formula is O(1), the census floor. The second rung, O(log n), is binary search’s home, and this lesson’s second section owns it formally. The third, O(n), carries the chapter’s scanners: linear search, which in the worst case walks all n entries of the register (2.1’s hunt for 29, the last of six, took all six comparisons), and the maximum, which takes n − 1 comparisons and no more. The fourth rung, O(n log n), is named for merge sort, the divide-and-conquer sorter whose deeper implementations belong to the Data Structures book on the computer-science shelf; this chapter names the rung and leaves the code on that shelf. The fifth, O(n²), is bubble sort’s, and section three works its bill to the last comparison. The sixth, O(n³), is named for the naive matrix multiply — three nested loops over the n × n entries. And the top two rungs are pure enumeration: O(2ⁿ) counts every subset of an n-element set — the bit-string census that the chapter 1 lesson Continuous versus Discrete grew to 2²⁰ = 1,048,576 — and O(n!) counts every ordering, the 3! = 6 permutations of a three-object shelf grown beyond every power.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The complexity classes',
      text: 'The complexity class of an algorithm is the Θ-family of its worst-case operation count as a function of the input size n: two algorithms sit on the same class when their worst-case counts are big-Theta of one another. The census recognizes eight classes, in rising order: 1 (constant), log n (logarithmic), n (linear), n log n (linearithmic), n² (quadratic), n³ (cubic), 2ⁿ (exponential) and n! (factorial). Thus, $f(n) \\in \\Theta(g(n))$ when constants $c, C > 0$ exist with $c\\,g(n) \\le f(n) \\le C\\,g(n)$ for all large enough n — and the census reads one class off each algorithm: the Gauss formula O(1), binary search Θ(log n), linear search and the maximum Θ(n), bubble sort Θ(n²), subset enumeration Θ(2ⁿ), permutation enumeration Θ(n!).',
    },
    {
      kind: 'figure',
      caption: 'The census tower: eight rungs from the cheapest class to the factorial wall. Each rung carries its class on the left in the rung’s colour, its canonical chapter algorithm in the middle, and its doubling signature on the right — the Gauss formula on O(1), binary search on O(log n), the linear search and maximum scans on O(n), merge sort named on O(n log n), bubble sort on O(n²), the naive matrix multiply on O(n³), subset enumeration on O(2ⁿ) and permutation enumeration on O(n!). The red bracket over the top two rungs is THE WALL — the tractability wall that section five prices in days and years: 2⁵⁰ operations at one per nanosecond already cost 13.0 days, 2⁶⁰ cost 36.53 years, and the factorial rung is beyond every calendar.',
      svg: dm203F1(
        'The census tower: eight rungs, each labelled with its complexity class, its canonical chapter algorithm and its doubling signature, with the top two rungs bracketed as the tractability wall',
        'Eight stacked rounded panels from bottom to top labelled O(1), O(log n), O(n), O(n log n), O(n²), O(n³), O(2ⁿ) and O(n!), the bottom three emerald, the middle three amber and orange, the top two orange-red and bracketed in red as the wall. Each panel names its algorithm — the Gauss formula, binary search, linear search and the maximum, merge sort, bubble sort, naive matrix multiply, subset enumeration and permutation enumeration — and its doubling signature such as work ×2, work ×4, +1 probe or work squares. A green arrow on the left marks cost climbing upward.',
      ),
    },
    {
      kind: 'table',
      caption: 'The algorithmic census table — the eight classes, each with its canonical chapter algorithm, its value at n = 50, and its signature when the input doubles.',
      head: ['class', 'canonical algorithm (this chapter’s witness)', 'value at n = 50', 'doubling signature'],
      rows: [
        ['O(1)', 'the Gauss formula n(n+1)/2 — 5050 in a fixed handful of operations', 'a fixed handful', 'unchanged'],
        ['O(log n)', 'binary search — the halving machine of this lesson', 'log₂ 50 ≈ 5.64 (6 probes worst case)', 'work +1 step'],
        ['O(n)', 'linear search, the maximum — one pass down the register', '50', 'work ×2'],
        ['O(n log n)', 'merge sort — named; the CS shelf owns the code', '≈ 282.19', 'work ×2 and a little'],
        ['O(n²)', 'bubble sort — the comparison census n(n−1)/2', '2,500', 'work ×4'],
        ['O(n³)', 'naive matrix multiply — three nested loops', '125,000', 'work ×8'],
        ['O(2ⁿ)', 'subset enumeration — the ch.1 bit-string census grown', '1,125,899,906,842,624', 'work squares'],
        ['O(n!)', 'permutation enumeration — the 3! = 6 of ch.1 grown', '≈ 3.04 × 10⁶⁴', 'beyond the wall'],
      ],
    },
    {
      kind: 'para',
      text: 'Now read the table’s third column — the n = 50 row the engine pinned before this prose existed. The bottom six rungs climb within sight: a fixed handful, 5.64, 50, 282.19, 2,500, 125,000. Even the cubic rung’s 125,000 operations is about an eighth of a millisecond at one operation per nanosecond — a cost a practitioner pays without noticing. Then the step change: 2⁵⁰ = 1,125,899,906,842,624, more than a quadrillion, which dwarfs the cubic rung directly beneath it by a factor of roughly nine billion — the exact floor quotient is 9,007,199,254. And the factorial rung does not climb so much as detonate: 50! ≈ 3.04 × 10⁶⁴, a number with sixty-five digits. The census’s most important structural fact sits in this one column: the gaps between neighbouring rungs WIDEN as n grows. Between n and n² at n = 50 the factor is 50; between n³ and 2ⁿ it is already nine billion; and 2.2’s hierarchy census told the same story at n = 20, where the factorial out-scales the exponential by the quotient 20!/2²⁰ = 2,320,196,159,531 — more than two trillion times.',
    },
    {
      kind: 'equation',
      latex: '\\text{at } n = 50: \\quad \\log_2 50 \\approx 5.64, \\;\\; n = 50, \\;\\; n\\log_2 n \\approx 282.19, \\;\\; n^2 = 2{,}500, \\;\\; n^3 = 125{,}000, \\;\\; 2^{50} = 1{,}125{,}899{,}906{,}842{,}624, \\;\\; 50! \\approx 3.04 \\times 10^{64} \\tag{2.1}',
      note: 'The census row at n = 50, every value engine-pinned before a word of this prose existed: the classes read left to right from logarithmic to factorial, with the constant rung reading 1 — a fixed handful of operations whatever n is. The two neighbours that matter for section five are the last two before the factorial: n³ = 125,000 against 2⁵⁰ = 1,125,899,906,842,624 — a factor of about 9 billion between one rung and the next (the exact floor quotient 9,007,199,254).',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A wall, not a ladder',
      text: 'The census’s rungs are not equally spaced — they pull apart as n grows. For small n the classes are near neighbours: 2.2’s hierarchy census at n = 10 read log n ≈ 3.32, n = 10, n log n ≈ 33.22, n² = 100, n³ = 1000, 2ⁿ = 1024 — the cubic and exponential rungs nearly tied, a factor of barely 1.024 apart. A careless programmer reading n = 10 concludes that the choice of algorithm is a matter of taste. It is not. At n = 20 the near-tie is already a factor of 131 (8,000 against 1,048,576); at n = 50 it is nine billion. Each census rung eventually dominates every rung below it, and the domination arrives earlier than intuition expects. The class you choose is a promise about the future of your input sizes — the eight-class census is the vocabulary of that promise, and the doubling law of section four is how you hear it knocking.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — pricing four chapter algorithms',
      steps: [
        'Price the Gauss formula: the closed form n(n+1)/2 evaluates 1 + 2 + ⋯ + 100 as 100 × 101 ÷ 2 = 5050 in a fixed handful of operations — O(1), the census floor. (The accumulator’s 99 additions sit one rung up, Θ(n): the same answer at a growing price.)',
        'Price linear search: the worst case scans all n entries — 2.1’s register [17, 23, 8, 41, 15, 29] gave all six comparisons for the last-placed 29, exactly n — Θ(n).',
        'Price bubble sort: the pass register [5, 2, 8, 1, 9] costs 4 + 3 + 2 + 1 = 10 = n(n−1)/2 comparisons at n = 5 — Θ(n²), the quadratic census this lesson works in full below.',
        'Price subset enumeration: an n-element set carries 2ⁿ subsets — already 2²⁰ = 1,048,576 at n = 20 — Θ(2ⁿ), on the wrong side of the wall.',
      ],
      answer: 'O(1), Θ(n), Θ(n²), Θ(2ⁿ) — four rungs, four futures: the same chapter priced from its floor to its wall.',
    },

    /* -------------------------------------------------------------- */
    /* 2. BINARY SEARCH, OWNED — the probe census                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Binary Search, Owned — The Probe Census' },
    {
      kind: 'para',
      text: '2.1 planted binary search as a teaser and 2.2 named its class; this section takes ownership. The teaser ran the halving chain 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1 and counted seven halvings — ⌈log₂ 100⌉ = 7, the ceiling form, because each arrow keeps the larger half of a shrinking interval and rounds up. The growth machine of 2.2 then certified the class: binary search is Θ(log n), the census’s second rung. What is still missing is the formal object — the algorithm written to the chapter’s pseudocode discipline, its precondition stated as part of its contract, and the exact worst-case probe count with its four pinned witnesses. That count is the probe census, the sharpest exact formula this chapter owns: ⌊log₂ n⌋ + 1. Read it once with the witnesses the engine pinned: a register of 16 items asks 5 probes in the worst case, 100 items ask 7, 1000 items ask 10, and 1,000,000 items ask 20.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Binary search',
      text: 'Binary search is the algorithm that, given a SORTED register $a_1 \\le a_2 \\le \\cdots \\le a_n$ and a target t, repeatedly probes the middle element of the live interval and keeps only the half in which t must lie if it is present — declaring t found when a probe returns it, and absent when the interval empties. Thus, each probe removes the probed element and discards the smaller side, so a live interval of m candidates falls to at most $\\lfloor m/2 \\rfloor$: the worst path on 16 candidates runs 16 → 8 → 4 → 2 → 1 → 0 — five probes, ⌊log₂ 16⌋ + 1.',
    },
    {
      kind: 'algorithm',
      title: 'Binary search — the halving machine (precondition: the register is SORTED)',
      lines: [
        { code: 'GIVEN a sorted register a₁ ≤ a₂ ≤ ⋯ ≤ aₙ and a target t', note: 'the precondition is part of the contract: on an unsorted register the machine is not slow, it is WRONG' },
        { code: 'SET low ← 1, high ← n' },
        { code: 'WHILE low ≤ high:' },
        { code: '    SET mid ← ⌊(low + high)/2⌋            // probe the middle element' },
        { code: '    IF a[mid] = t: RETURN mid              // found, at this probe' },
        { code: '    ELSE IF a[mid] < t: SET low ← mid + 1  // t, if present, lives right' },
        { code: '    ELSE: SET high ← mid − 1               // t, if present, lives left' },
        { code: 'RETURN not-found                          // the interval is empty: t is absent' },
      ],
      note: 'Worst case ⌊log₂ n⌋ + 1 probes: each probe tests one element and keeps the larger half of the rest, so the survivor count follows m → ⌊m/2⌋ until it reaches 0. On 1,000,000 sorted items the loop runs at most 20 times — the census headline against the linear scan’s million.',
    },
    {
      kind: 'para',
      text: 'Now the census itself, and the honest accounting of one arrow. When a probe tests the middle of an interval of m candidates, three things leave at once — the probed element itself, everything to its left, and everything to its right — and the algorithm keeps the larger of the two sides. The larger side of the m − 1 remaining candidates has size ⌈(m−1)/2⌉, and the identity ⌈(m−1)/2⌉ = ⌊m/2⌋ (check both parities: m even gives m/2 either way, m odd gives (m−1)/2 either way) makes the survivor rule a clean floor halving, m → ⌊m/2⌋. The worst case is the ABSENT target, because absence forces the interval all the way to 0 — every survivor must be eliminated before not-found can be certified. The probe count is therefore the number of arrows in the chain n → ⌊n/2⌋ → ⋯ → 0, and the derivation below counts it exactly. The reconciliation with 2.1’s teaser deserves one careful sentence: the teaser’s ceiling chain counted halvings needed to REACH a single survivor — ⌈log₂ n⌉ of them — while the probe census counts probes needed to EMPTY the interval — ⌊log₂ n⌋ + 1 — and the two agree everywhere except at exact powers of two, where the census’s +1 is precisely the probe that tests the last survivor. At n = 16: four halvings reach the last candidate, and the fifth probe tests it. At n = 100 both readings give 7 — which is why the teaser could foreshadow without lying.',
    },
    {
      kind: 'derivation',
      title: 'The probe census ⌊log₂ n⌋ + 1, proved by the halving argument',
      statement: 'Claim: binary search on n sorted items takes at most ⌊log₂ n⌋ + 1 probes in the worst case, and the four pinned witnesses are exact: 16 → 5, 100 → 7, 1000 → 10, 1,000,000 → 20.',
      steps: [
        {
          label: 'The survivor rule',
          formula: 'm \\;\\longrightarrow\\; \\left\\lceil \\tfrac{m-1}{2} \\right\\rceil \\;=\\; \\lfloor m/2 \\rfloor',
          explanation: 'A probe tests one element and discards the smaller side, so of m candidates at most ⌊m/2⌋ survive — an identity in both parities, not an inequality. This single rule is the load-bearing halving of the whole census.',
        },
        {
          label: 'After k probes',
          formula: 'm_k \\;\\le\\; \\left\\lfloor \\frac{n}{2^{k}} \\right\\rfloor',
          explanation: 'Iterating floor-halving k times leaves at most ⌊n/2ᵏ⌋ candidates: nested floor divisions compose exactly, ⌊⌊n/2⌋/2⌋ = ⌊n/4⌋, and so on down — the 2.1 halving loop reached 1 from 64 in six steps by the same arithmetic.',
        },
        {
          label: 'The interval empties',
          formula: '\\left\\lfloor \\frac{n}{2^{k}} \\right\\rfloor = 0 \\;\\Longleftrightarrow\\; 2^{k} > n \\;\\Longleftrightarrow\\; k \\,\\ge\\, \\lfloor \\log_2 n \\rfloor + 1',
          explanation: 'The interval is empty exactly when 2ᵏ outgrows n, and the least k with 2ᵏ > n is one more than the largest k with 2ᵏ ≤ n — which is the definition of ⌊log₂ n⌋ + 1. Five probes therefore cover every register up to 31 = 2⁵ − 1 items; the thirty-second forces a sixth.',
        },
        {
          label: 'The four witnesses verified',
          formula: '16 \\to 5, \\quad 100 \\to 7, \\quad 1000 \\to 10, \\quad 10^{6} \\to 20',
          explanation: '⌊log₂ 16⌋ + 1 = 4 + 1 = 5; ⌊log₂ 100⌋ + 1 = 6 + 1 = 7; ⌊log₂ 1000⌋ + 1 = 9 + 1 = 10; ⌊log₂ 1,000,000⌋ + 1 = 19 + 1 = 20. The engine ran each halving chain to 0 to confirm them — the n = 1000 chain is 1000 → 500 → 250 → 125 → 62 → 31 → 15 → 7 → 3 → 1 → 0, ten arrows, ten probes.',
        },
      ],
      result: 'Binary search’s worst case is at most ⌊log₂ n⌋ + 1 probes, and the ceiling chain of 2.1’s teaser agrees with it everywhere except at the powers of two, where the +1 is the probe that tests the last survivor. The matching lower bound — no comparison-based halving search can do better — is the Level 6 exercise: the halving pigeonhole.',
    },
    {
      kind: 'table',
      caption: 'The probe census — the four engine-pinned witnesses of ⌊log₂ n⌋ + 1.',
      head: ['register size n', '⌊log₂ n⌋', 'worst-case probes ⌊log₂ n⌋ + 1', 'the halving chain begins'],
      rows: [
        ['16', '4', '5', '16 → 8 → 4 → 2 → 1 → 0'],
        ['100', '6', '7', '100 → 50 → 25 → 12 → 6 → 3 → 1 → 0'],
        ['1000', '9', '10', '1000 → 500 → 250 → 125 → 62 → 31 → ⋯'],
        ['1,000,000', '19', '20', '1,000,000 → 500,000 → 250,000 → 125,000 → ⋯'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The binary-search probe tree on sixteen elements. Every node is a probe — the position it tests — and every element 1 through 16 is probed on exactly one path from the root: the root probes 8, its children 4 and 12, then 2, 6, 10, 14, then the eight odd positions, with 16 hanging one level deeper below 15. The orange path 8 → 12 → 14 → 15 → 16 is the worst case: five probes, ⌊log₂ 16⌋ + 1, walking the live intervals [1..16] → [9..16] → [13..16] → [15..16] → [16..16]. Four halvings reach the last candidate; the fifth probe tests it — the power-of-two case where the +1 earns its keep.',
      svg: dm203F2(
        'The binary-search probe tree on 16 elements with the five-probe worst path 8 to 12 to 14 to 15 to 16 highlighted in orange',
        'A decision tree of sixteen circular nodes labelled 1 through 16 in five levels: the root 8, then 4 and 12, then 2, 6, 10 and 14, then the odd positions 1, 3, 5, 7, 9, 11, 13, 15, with 16 as the deepest node below 15. Faint green edges join every node to its children, and an orange path runs 8, 12, 14, 15, 16 with probe 1 through probe 5 labels. Notes state that every position is probed on exactly one path and that the deepest path costs five probes, the floor of log base two of 16 plus one.',
      ),
    },
    {
      kind: 'para',
      text: 'The tree makes the census visible. Binary search on a sorted register IS a decision tree: each internal node is a probe, each root-to-node path is one possible run, and the worst case is the deepest path. Because the middle probe splits the live interval as evenly as the arithmetic allows, the tree is as shallow as a sixteen-element tree can be — depth five, with room to spare, since five probes cover every register up to 31 = 2⁵ − 1 items and the thirty-second item is the first to force a sixth. A crooked search — one that probes off the middle — builds a lopsided tree, and a lopsided tree has a deeper worst path: the census’s ⌊log₂ n⌋ + 1 is a guarantee about the middle-probing DISCIPLINE, not a law of nature. The Data Structures book on the computer-science shelf makes the same point at length for balanced search trees, where rotations are the machinery that enforces the halving discipline; this chapter states the principle and leaves the rotations to the shelf.',
    },
    {
      kind: 'figure',
      caption: 'The probe census against the linear scan, on one axis. The amber curve is ⌊log₂ n⌋ + 1 at the four pinned stations: 5 probes at n = 16, 7 at n = 100, 10 at n = 1000, 20 at n = 10⁶ — flattening almost immediately. The dashed green line is the linear scan’s worst case — the register size itself — leaving the chart between the first two stations: 16 comparisons at n = 16 is still on the page, 100 at n = 100 is not, and a million at the last station is a factor of 50,000 above the 20 probes. Each doubling of n adds ONE probe to the binary search while it doubles the linear scan — the logarithm’s mercy, drawn.',
      svg: dm203F3(
        'The probe census chart: the flattening curve of binary-search probes 5, 7, 10 and 20 at the pinned register sizes 16, 100, 1000 and one million, against the linear scan leaving the chart',
        'A chart with a green axis, four evenly spaced stations labelled n = 16, n = 100, n = 1000 and n = 10⁶, and an amber curve through amber dots at heights 5, 7, 10 and 20 labelled by their values. A dashed green line rises steeply from the first station and exits the top of the chart with a break mark, labelled as the linear scan: 16 comparisons at n = 16 and already off the chart at n = 100. Footnotes state the headline — one million items, 20 binary probes against 1,000,000 linear scans, a factor of 50,000.',
      ),
    },
    {
      kind: 'para',
      text: 'This is the lesson’s headline, and it deserves its own paragraph: one million items cost a binary search twenty probes and a linear scan one million comparisons — a factor of 50,000, pinned by the engine before this prose existed. The reason is structural, not lucky. Each doubling of the register adds one probe to the binary search and doubles the linear scan’s work: from a hundred to a thousand items — better than three doublings — the probes go from 7 to 10 while the scan goes from 100 to 1000. The logarithm is the only census class whose response to doubling is ADDITIVE rather than multiplicative; that mercy is what the doubling law of the next section formalises as a diagnostic, and it is why 2.2 spent a whole lesson on the log function before this one could take its census.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The precondition is the contract — unsorted means wrong, not slow',
      text: 'Binary search on an unsorted register is not slow — it is WRONG. Every probe’s conclusion, “t, if present, lives to the right”, is a theorem in a sorted register and a mere guess in an unsorted one. Run the machine honestly on 2.1’s own register [17, 23, 8, 41, 15, 29] — which happens not to be sorted — hunting for 23, an element that IS there at position 2: the first probe tests position 3 (value 8), concludes 23 lives to the right, and sets low to 4; the second tests position 5 (value 15), same conclusion, low = 6; the third tests position 6 (value 29), concludes 23 lives to the left, high = 5 — and the interval empties with the verdict NOT FOUND. The sortedness precondition is part of the algorithm’s contract exactly as the input specification was one of 2.1’s five properties; honoring it costs the comparison census of the next section, because a register that is not born sorted must be sorted by an algorithm that pays for it.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Bentley’s audit — sixteen years to a correct publication',
      text: 'The census’s favourite cautionary tale is documented, not folklore. Jon Bentley, in his Programming Pearls columns (collected 1986), reported that binary search was first published in 1946 — and that the first published version demonstrably free of boundary errors appeared only in 1962, sixteen years later. Bentley’s own audits of professional programmers kept finding the same bugs: the off-by-one interval, the midpoint that never moves, the loop that cannot finish. The lesson for this chapter is exact: the algorithm is six lines long, its correctness is a theorem about boundaries, and theorems about algorithms are chapter 3’s business — the proofs, industrialised.',
    },
    {
      kind: 'para',
      text: 'One honest question closes the section. If twenty probes beat a million scans, why does anyone ever run a linear scan? Because the sorted register is not free. On an unsorted register the sort must be paid for first — bubble sort pays the comparison census n(n−1)/2, which is 4,950 comparisons for a hundred items — and only then do the 7-probe searches begin. The linear scan pays 100 comparisons per search and nothing up front. The break-even is a real, computable number, and the exercise set computes it exactly: the sort is paid for by the 54th search. The census never says binary search is always better; it says the trade has a price, the price is arithmetic, and honest arithmetic is the chapter’s whole method. The next section works that method on bubble sort’s own bill.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE QUADRATIC CENSUS — bubble sort's bill                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Quadratic Census — Bubble Sort’s Bill' },
    {
      kind: 'para',
      text: 'The last section priced searching on a register that was already sorted; this one prices the sorting itself, and the bill is a whole rung higher. Bubble sort is the chapter’s simplest sorter — simple enough to count to the last comparison — and its idea is one repeated move: walk the register from left to right, compare each neighbouring pair, and swap any pair that stands in the wrong order. Each full walk — each PASS — carries the largest unsorted element to its final seat at the right end, the way a bubble rises through water; pass after pass, the register settles. The machine demands no precondition, and that honesty is exactly what it pays for: unlike binary search, which inherits the theorem “t, if present, lives to the right” from sortedness, bubble sort may conclude NOTHING from any single comparison — every neighbouring pair must be examined. The census question is exact: how many comparisons does the full sort take on n items, worst case? The answer is the comparison census n(n−1)/2, and the engine pinned its own pass register [5, 2, 8, 1, 9] for this section to work in full.',
    },
    {
      kind: 'algorithm',
      title: 'Bubble sort — the comparison census (each pass locks the largest survivor at the right end)',
      lines: [
        { code: 'GIVEN a register a₁, a₂, ⋯, aₙ', note: 'no precondition — any register is accepted, and the honesty is paid for below' },
        { code: 'FOR pass ← 1 TO n − 1:' },
        { code: '    FOR j ← 1 TO n − pass:' },
        { code: '        IF a[j] > a[j+1]: SWAP a[j], a[j+1]    // the larger value bubbles right' },
        { code: 'RETURN the register — sorted, every seat final' },
      ],
      note: 'Pass 1 sweeps all n − 1 neighbouring pairs and locks the largest element at the far right; each later pass sweeps one fewer pair, because the locked tail no longer moves. The comparison count is therefore exactly (n − 1) + (n − 2) + ⋯ + 1 = n(n−1)/2 — 10 comparisons at n = 5, 45 at n = 10, 4,950 at n = 100: the quadratic census.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the pass register [5, 2, 8, 1, 9], worked pass by pass',
      steps: [
        'Pass 1 — four comparisons, 9 locked. Walk the pairs: 5 > 2 swaps to [2, 5, 8, 1, 9]; 5 < 8 holds; 8 > 1 swaps to [2, 5, 1, 8, 9]; 8 < 9 holds. The largest element has bubbled to the last seat and never moves again — running count 4.',
        'Pass 2 — three comparisons, 8 locked. The frontier has shrunk by one: 2 < 5 holds; 5 > 1 swaps to [2, 1, 5, 8, 9]; 5 < 8 holds. Running count 4 + 3 = 7.',
        'Pass 3 — two comparisons, 5 locked. 2 > 1 swaps to [1, 2, 5, 8, 9]; 2 < 5 holds. Running count 4 + 3 + 2 = 9.',
        'Pass 4 — one comparison, the register settles. 1 < 2 holds, the last frontier pair agrees, and [1, 2, 5, 8, 9] stands sorted — total 4 + 3 + 2 + 1 = 10 = 5 × 4 ÷ 2 = n(n−1)/2 at n = 5.',
      ],
      answer: 'Ten comparisons exactly — 4 + 3 + 2 + 1 = 10 = n(n−1)/2 at n = 5: the pass register’s full bill, every comparison named, the tail locking one seat per pass until nothing is left to swap.',
    },
    {
      kind: 'figure',
      caption: 'The pass register [5, 2, 8, 1, 9] worked pass by pass. Row by row: the input register; pass 1 costs 4 comparisons and locks 9 at the right end; pass 2 costs 3 and locks 8; pass 3 costs 2 and locks 5; pass 4 costs the final 1 and the register stands sorted as [1, 2, 5, 8, 9]. The locked tail tints green as it grows — one seat per pass — and the running count climbs the pinned ladder 4, 4 + 3 = 7, 4 + 3 + 2 = 9, 4 + 3 + 2 + 1 = 10: the comparison census n(n−1)/2 at n = 5, drawn as it is earned. The same ladder scales to 45 comparisons at n = 10 and 4,950 at n = 100.',
      svg: dm203F4(
        'The bubble-sort pass register five, two, eight, one, nine worked pass by pass to the sorted register one, two, five, eight, nine, with the running comparison count 4, 7, 9 and 10 and the locked tail growing one seat per pass',
        'Five rows of five numbered boxes. The input row shows five, two, eight, one, nine in white boxes. Each pass row shows the register after that pass with a growing green-tinted locked tail at the right end: after pass 1 the register is two, five, one, eight, nine with nine locked; after pass 2 it is two, one, five, eight, nine with eight and nine locked; after pass 3 it is one, two, five, eight, nine; after pass 4 the whole register is locked and sorted. The right column shows the running counts 4, then 4 plus 3 equals 7, then 4 plus 3 plus 2 equals 9, then 4 plus 3 plus 2 plus 1 equals 10, and footnotes state the law n times n minus one over 2 with the witnesses 45 at n = 10 and 4,950 at n = 100.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The comparison census n(n−1)/2, derived by the Gauss pairing',
      statement: 'Claim: bubble sort performs exactly (n − 1) + (n − 2) + ⋯ + 2 + 1 = n(n−1)/2 comparisons on any register of n items — 10 at n = 5, 45 at n = 10, 4,950 at n = 100.',
      steps: [
        {
          label: 'Count each pass',
          formula: '\\text{pass } k \\text{ costs } n - k \\text{ comparisons}',
          explanation: 'When pass k begins, the k − 1 largest survivors have already been locked at the right end, so the live frontier is n − (k − 1) seats long and carries n − (k − 1) − 1 = n − k neighbouring pairs. Pass 1 costs n − 1, pass 2 costs n − 2, and the last pass costs 1.',
        },
        {
          label: 'Write the total',
          formula: 'S \\;=\\; (n-1) + (n-2) + \\cdots + 2 + 1',
          explanation: 'The passes are counted by the shrinking frontier, and the total is the sum of the whole descending ladder — the same shape as the Gauss sum of chapter 1, stopped one rung earlier.',
        },
        {
          label: 'Pair outside in',
          formula: '2S \\;=\\; \\big[(n-1) + 1\\big] + \\big[(n-2) + 2\\big] + \\cdots \\;=\\; n\\,(n-1)',
          explanation: 'Write S once forward and once backward and add column by column: each outside-in pair sums to n — the first term plus the last, the second plus the second-last — and there are n − 1 terms, so the doubled sum is n(n−1). Halve it: S = n(n−1)/2. This is the Gauss pairing of chapter 1’s lesson Gauss and 5050, told exactly once, relocated one rung down.',
        },
        {
          label: 'Read the class',
          formula: '\\frac{n(n-1)}{2} = \\frac{n^2 - n}{2} \\;\\in\\; \\Theta(n^2)',
          explanation: 'By the leading-term law of 2.2, the quotient (n² − n)/2 is sandwiched between n²/4 and n²/2 for n ≥ 2: degree two, the quadratic rung — one above merge sort’s linearithmic home, one below the naive matrix multiply’s cube.',
        },
        {
          label: 'Verify the witnesses',
          formula: 'n = 5: 10; \\quad n = 10: 45; \\quad n = 100: 4{,}950; \\quad n = 1000: 499{,}500',
          explanation: 'The engine ran the pass register [5, 2, 8, 1, 9] through the machine and counted 10 comparisons exactly; the law then scales the count — 45 at n = 10, 4,950 at n = 100, 499,500 at n = 1000, each of them n(n−1)/2 to the digit.',
        },
      ],
      result: 'Bubble sort’s comparison census is exactly n(n−1)/2 — the passes pay the descending ladder n − 1 down to 1, the Gauss pairing sums the ladder, and the leading-term law reads the class Θ(n²). Sorting is a rung dearer than searching: the same hundred items that cost 7 binary probes to SEARCH cost 4,950 comparisons to SORT.',
    },
    {
      kind: 'equation',
      latex: '(n-1) + (n-2) + \\cdots + 1 = \\frac{n(n-1)}{2}; \\qquad \\frac{n(n-1)}{2} = \\frac{n^2 - n}{2} \\in \\Theta(n^2) \\tag{2.2}',
      note: 'The comparison census, closed by the Gauss pairing: the passes pay n − 1, n − 2, …, 1 comparisons, the outside-in pairs each sum to n, and the halved total n(n−1)/2 reads as the quadratic class by the leading-term law. The witnesses: 10 = 4 + 3 + 2 + 1 at n = 5, 45 at n = 10, 4,950 at n = 100, 499,500 at n = 1000.',
    },
    {
      kind: 'para',
      text: 'A hundred-item register makes the rungs visible side by side. Searching it costs, worst case, 100 comparisons linear or 7 probes binary — the sorted-input precondition already paid. Sorting it costs 4,950 comparisons — bubble sort’s census at n = 100, more than forty-nine linear searches’ worth of work before the first query is even asked. And the census curve in Figure F5 shows why the rung matters more than any constant: at n = 10 the quadratic census reads a modest 45; at n = 100 it reads 4,950 — a hundredfold jump for a tenfold input; at n = 1000 it reads 499,500, another hundredfold for another tenfold. Each tenfold growth of the register multiplies the quadratic bill by roughly a hundred — the census’s own doubling law, squared and squared again. Meanwhile the linear scan’s bill grows as n itself, and on the figure’s scale it barely lifts off the floor: the two curves are not in the same business.',
    },
    {
      kind: 'figure',
      caption: 'The comparison census drawn against the linear scan, on one axis. The orange curve is bubble sort’s n(n−1)/2, computed point by point from the engine: 10 comparisons at n = 5, 45 at n = 10, 1,225 at n = 50, 4,950 at n = 100 — the witnesses marked in amber. The dashed green line is the linear scan, nearly flat on this scale: n comparisons, 100 at the right edge of the chart. The two are not in the same business — sorting is the dearer census by a factor of about fifty at n = 100 (4,950 against 100), and the factor grows without bound: the quadratic curve pulls away from the line exactly as the doubling law promises, ×4 against ×2 at every doubling.',
      svg: dm203F5(
        'The comparison census: the quadratic curve n times n minus one over two drawn point by point against the near-flat linear scan, with the pinned witnesses 10, 45 and 4,950 marked',
        'A chart with a green axis from n = 0 to 100 on the horizontal and comparisons up to 5,000 on the vertical. An orange curve rises gently then steeply, passing amber dots at n = 5 with value 10, n = 10 with value 45 and n = 100 with value 4,950. A dashed green line labelled the linear scan runs almost flat from the origin to 100 at the right edge. Notes state that sorting the hundred-item register costs 4,950 comparisons against 100 to scan it once, and that the curve reads 1,225 at n = 50.',
      ),
    },
    {
      kind: 'para',
      text: 'The comparison census settles the honest question the last section left open: WHEN is binary search worth its sort? Price a hundred-item register that must answer many queries, and price both routes to the same answer. The linear route pays 100 comparisons per query and nothing up front. The sorted route pays bubble sort’s 4,950 comparisons ONCE, then ⌊log₂ 100⌋ + 1 = 7 probes per query. After k queries the bills read 100k against 4,950 + 7k, and the sorted route takes the lead for good at the first k where 93k exceeds 4,950 — that is, where k exceeds 4,950 ÷ 93 = 53.2…. The break-even is the 54th search, exactly as the last section promised: at fifty-three queries the linear route still leads, 5,300 against 5,321; at fifty-four the sorted route passes it, 5,328 against 5,400; and every later query widens the sorted lead by a further 93 comparisons. The census never says binary search is always better — for a single lookup the linear scan is nearly fifty times cheaper, and for a handful of lookups it stays ahead. The census says the trade has a PRICE, the price is arithmetic, and the arithmetic names the winner: fewer than fifty-four searches, scan; fifty-four or more, sort. The exercise set runs the same bill on other registers, and the general law is worth one sentence now: the sort is a ONE-TIME cost, the scan is a PER-QUERY cost, and the break-even is the quotient of the two.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The comparison census (the quadratic census)',
      text: 'The comparison census of a sorting algorithm is the exact worst-case number of comparisons it performs, as a function of the register size n. Bubble sort’s census is n(n−1)/2: pass k costs n − k comparisons and the passes run k = 1 through n − 1, so the total is the descending ladder (n − 1) + (n − 2) + ⋯ + 1, closed by the Gauss pairing as n(n−1)/2. Thus the pinned witnesses — 10 comparisons on the five-item register [5, 2, 8, 1, 9], 45 at n = 10, 4,950 at n = 100 — and thus the class, by the leading-term law: n(n−1)/2 = (n² − n)/2 is Θ(n²), the quadratic rung. The QUADRATIC CENSUS is this rung seen from the sorting side: the bill every naive neighbour-swapping sorter pays, and the bill merge sort’s linearithmic rung undercuts.',
    },

    /* -------------------------------------------------------------- */
    /* 4. THE DOUBLING LAW — the reader's diagnostic                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Doubling Law — The Reader’s Diagnostic' },
    {
      kind: 'para',
      text: 'Everything so far has been read from the inside: the reader who knows the algorithm counts its steps. The doubling law reads the census from the OUTSIDE, and it is the instrument a working programmer actually holds. You did not write the library; you cannot see its code; but you can double the input and watch the clock. The response names the class — four pinned signatures, one per rung of practical interest. A linear scan of a 100-item register costs 100 comparisons; double the register to 200 and the cost is 200 — the work DOUBLED. A quadratic pass costs 10² = 100; double the side to 20 and the cost is 20² = 400 — the work QUADRUPLED. A binary search of a 100-item register makes ⌈log₂ 100⌉ = 7 probes; double the register to 200 and it makes ⌈log₂ 200⌉ = 8 — the work ADDED ONE. And an exponential enumeration of a 100-element set costs 2¹⁰⁰ operations; double the set to 200 elements and the cost is 2²⁰⁰ = (2¹⁰⁰)² — the work SQUARED. Double, quadruple, add one, square: four responses, four classes, one dial — and Figure F6 draws the dial.',
    },
    {
      kind: 'figure',
      caption: 'The doubling-law dial: four gauges, one per response class, each with its pinned witness on the face. LINEAR — work ×2 when the input doubles (100 → 200). QUADRATIC — work ×4 (10² = 100 → 20² = 400). LOGARITHMIC — work +1 (⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8): the needle barely moves, the only additive response on the dial. EXPONENTIAL — work squares (2¹⁰⁰ → 2²⁰⁰ = (2¹⁰⁰)²): the needle runs off the arc, because the exponential response to doubling itself GROWS with n — there is no gauge face large enough to hold it. Double the input, read the needle: the class answers.',
      svg: dm203F6(
        'The doubling-law dial: four gauges for the four responses — linear doubles the work, quadratic quadruples it, logarithmic adds one probe, exponential squares it off the dial — each with its pinned witness',
        'Four semicircular gauges side by side. The first, green, is labelled LINEAR, verdict work times 2, witness n from 100 to 200. The second, amber, is labelled QUADRATIC, verdict work times 4, witness ten squared equals 100 to twenty squared equals 400. The third, teal, is labelled LOGARITHMIC, verdict work plus 1, witness the ceiling of log base 2 of 100 is 7 to the ceiling of log base 2 of 200 is 8. The fourth, red, is labelled EXPONENTIAL, verdict work squares, witness 2 to the 100 becoming 2 to the 200, with its needle marked off the dial. Footnotes state the diagnostic — double the input, watch the clock — and that the exponential response grows with n.',
      ),
    },
    {
      kind: 'table',
      caption: 'The doubling quartet — the four pinned responses that name the class from the outside.',
      head: ['the class', 'when n doubles', 'the pinned witness', 'why the class must answer so'],
      rows: [
        ['linear — Θ(n)', 'the work ×2', '100 → 200', 'f(2n) = 2n = 2f(n) — doubling the input doubles the count'],
        ['quadratic — Θ(n²)', 'the work ×4', '10² = 100 → 20² = 400', '(2n)² = 4n² — two factors of two multiply'],
        ['logarithmic — Θ(log n)', 'the work +1', '⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8', 'log₂(2n) = 1 + log₂ n — one new rung on the ladder'],
        ['exponential — Θ(2ⁿ)', 'the work squares', '2¹⁰⁰ → (2¹⁰⁰)² = 2²⁰⁰', '2²ⁿ = (2ⁿ)² — the doubling enters the exponent'],
      ],
    },
    {
      kind: 'para',
      text: 'One honesty clause is built into the dial: it reads the CLASS, never the constant. A linear scan whose loop body performs a hundred bookkeeping operations costs 10,000 operation-units on the hundred-item register and 20,000 on the two-hundred-item one: the response is ×2, the dial says LINEAR, and the dial is right about the class and silent about the hundred — 2.2’s exercise set ran exactly this loaded line, and the census’s answer stands: a constant, however large, never lifts a class. In the other direction, a tuned quadratic sorter that skips settled passes can halve its constant, and the dial still reads ×4 under doubling — the tune is real money on a fixed input size and invisible to the census. This is not a defect; it is the instrument’s design. The census exists because constants change with hardware, compilers and languages, while the doubling response survives them all. When the constant IS the question — a twofold speedup worth millions — put the census away and measure. When the future of growing inputs is the question, double something and read the needle.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The dial in the examination register (GATE CS)',
      text: 'The GATE CS paper asks the doubling law in both directions. Response to class: “a program’s running time went from 100 units at n = 10 to 400 units at n = 20 — the growth is” — ×4, the quadratic response, Θ(n²). Class to response: “binary search on a sorted array of 200 items makes how many more probes than on 100 items?” — ONE: ⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8, the logarithm’s signature. And the trap the register loves: “a program whose time went from 1,000,000 units to 2,000,000 units when n doubled from 500,000 to 1,000,000 is exponential” — refuse it: ×2 under doubling is the LINEAR response; the raw SIZE of the numbers is the constant’s business, and the census’s dial never reads constants. Own the quartet until it is reflex — ×2 linear, ×4 quadratic, +1 logarithmic, squares exponential — and keep the neighbours in reach: the cubic octuples (10³ = 1000 → 20³ = 8000), and the factorial multiplies by every new factor from n + 1 to 2n.',
    },

    /* -------------------------------------------------------------- */
    /* 5. THE TRACTABILITY WALL                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Tractability Wall' },
    {
      kind: 'para',
      text: 'Fix a machine: one operation per nanosecond, a billion operations per second — the honest register speed of a modern processor. The census’s bottom rungs live comfortably inside it: a billion operations is one second; 125,000 operations — the cubic rung at n = 50 — is an eighth of a millisecond. Then climb the exponential rung and watch the calendar take over. 2⁵⁰ is not a metaphor: it is 1,125,899,906,842,624 operations — one quadrillion and change — and at one operation per nanosecond that is 1,125,899.9 seconds, which is ≈ 13.0 days of unbroken computation. Ten more on the exponent multiplies the bill by 2¹⁰ = 1024: 2⁶⁰ is 1,152,921,504,606,846,976 operations, ≈ 36.53 years — a working life, spent enumerating the subsets of a sixty-element set. This is the tractability wall: the rung where the arithmetic stops being an engineering budget and starts being a human calendar, and no cleverness on the rungs below it changes which side of the wall an algorithm lives on.',
    },
    {
      kind: 'figure',
      caption: 'The tractability wall as a calendar, one operation per nanosecond. The rungs of ten on the exponent: 2³⁰ = 1,073,741,824 operations ≈ 1.07 seconds — the 1 GHz second itself; 2⁴⁰ ≈ 18.3 minutes — a coffee break; 2⁵⁰ = 1,125,899,906,842,624 ns ≈ 13.0 days — the pinned rung, a fortnight of unbroken computation; 2⁶⁰ ≈ 36.53 years — the wall, a working life. Each rung multiplies the time by 2¹⁰ = 1024, and the wall’s own footnote is the census’s sharpest contrast: at n = 50 the exponential rung 2⁵⁰ = 1,125,899,906,842,624 dwarfs the cubic rung n³ = 125,000 by a factor of about nine billion. Subset enumeration of a sixty-element set — 2⁶⁰ subsets, one per nanosecond — stands on the wrong side of every deadline.',
      svg: dm203F7(
        'The tractability wall as a stack of calendar bands: 2 to the 30 ≈ 1.07 seconds, 2 to the 40 ≈ 18.3 minutes, 2 to the 50 = 13.0 days, 2 to the 60 ≈ 36.53 years, one operation per nanosecond, each rung times 1024',
        'Four rounded bands, each with its power of two on the left, its raw nanosecond count, and its calendar time on the right: 2 to the 30 is 1,073,741,824 nanoseconds, about 1.07 seconds; 2 to the 40 is about 18.3 minutes, a coffee break; 2 to the 50 is 1,125,899,906,842,624 nanoseconds, about 13.0 days, the pinned rung; 2 to the 60 is about 36.53 years, the wall. Red arrows marked times 1024 connect the bands, and footnotes state the thousandfold climb per rung and the nine-billionfold gap between the exponential and cubic rungs at n = 50.',
      ),
    },
    {
      kind: 'equation',
      latex: '2^{50} \\text{ ns} = 1{,}125{,}899.9 \\text{ s} \\approx 13.0 \\text{ days}; \\qquad 2^{60} \\text{ ns} = 1{,}152{,}921{,}504.6 \\text{ s} \\approx 36.53 \\text{ years} \\tag{2.3}',
      note: 'The wall’s toll, converted honestly: divide by 10⁹ for seconds, by 86,400 for days, by 31,557,600 (a 365.25-day year) for years. The rung law checks the pair — 13.03 days × 1024 ≈ 13,340 days ≈ 36.53 years — and each further rung of ten on the exponent costs another thousandfold: 2⁷⁰ would be about 37,400 years, past every calendar that matters.',
    },
    {
      kind: 'para',
      text: 'Now set the wall against the rest of the census at the engine’s own station, n = 50, and read the row in one breath: log₂ 50 ≈ 5.64 (six probes, worst case, to search fifty sorted items), n log n ≈ 282.19, n² = 2,500, n³ = 125,000 — and then 2⁵⁰ ≈ 1.13 × 10¹⁵, eleven orders of magnitude past the cubic rung in a single step of the ladder. The exact floor quotient 2⁵⁰ ÷ 125,000 is 9,007,199,254: the exponential rung costs about NINE BILLION cubic rungs at n = 50 — or, in time, an eighth of a millisecond against 13.0 days. And the quotient GROWS with n: at n = 60 the exponential rung is 2⁶⁰ ≈ 1.15 × 10¹⁸ against n³ = 216,000 — a factor past five trillion — while the polynomial rungs have merely ticked up by percentages. This is what the census means by a WALL rather than a slope: between neighbouring polynomial rungs the factor is n or n² — a cost you can budget; between the last polynomial rung and the exponential rung the factor is itself exponential in n, and no constant you tune, no machine you buy, no decade of hardware speedups closes it.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Tractability and the class P, named honestly',
      text: 'The census’s working creed, stated once: POLYNOMIAL IS TRACTABLE, EXPONENTIAL IS THE WALL. The computer scientist’s name for the tractable side is P — the class of problems that admit an algorithm running in polynomial time, on some rung $n^k$ for a fixed k: the constant class, the linear, the linearithmic, the quadratic, the cubic, and every higher fixed power. The creed is a working hypothesis, not a theorem: a polynomial with an astronomical constant can lose in practice, and an exponential algorithm with a small base can win on tiny inputs. But the wall’s arithmetic is why the hypothesis holds the field: an exponential bill multiplies by 1024 every ten items of input, and no engineering budget survives that curve, while every polynomial bill scales with hardware. The formal ground — the precise definitions of P and NP, the question of their equality, the completeness of the canonical hard problems — is not this book’s to own: it belongs to the Theory of Computation book on the computer-science shelf, whose Complexity Classes chapter builds it in full. This chapter’s honest share is the arithmetic above: 2⁵⁰ ≈ 13.0 days, 2⁶⁰ ≈ 36.53 years, and the census table that says which side of the wall every algorithm in these three lessons lives on.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The wall in the examination register (GATE CS, university level)',
      text: 'Complexity items at this level convert counts into calendars and class algorithms cold. The conversions to own outright: at one operation per nanosecond, a thousand operations ≈ one microsecond, a million ≈ one millisecond, a billion ≈ one second; then the rung ladder 2³⁰ ≈ 1.07 s, 2⁴⁰ ≈ 18.3 min, 2⁵⁰ ≈ 13.0 days, 2⁶⁰ ≈ 36.53 years — each rung ×1024. The classifications to answer cold: linear search Θ(n), the maximum Θ(n), the Gauss formula O(1), binary search Θ(log n) with ⌊log₂ n⌋ + 1 probes, bubble sort Θ(n²) with n(n−1)/2 comparisons, merge sort Θ(n log n), the naive matrix multiply Θ(n³), subset enumeration Θ(2ⁿ), permutation enumeration Θ(n!). And the diagnosis to run on sight: a time that doubles when n doubles is linear, quadruples when quadratic, gains one step when logarithmic, squares when exponential. The wall makes one more appearance on the paper: the question WHY an exponential algorithm is “infeasible in principle” is answered with the conversion — 2⁵⁰ operations ≈ 13.0 days, 2⁶⁰ ≈ 36.53 years — and the census’s n = 50 row, where 2⁵⁰ stands 9,007,199,254 cubics tall.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE CHAPTER IN ONE PAGE                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter in One Page' },
    {
      kind: 'para',
      text: 'A chapter that asked “what IS an algorithm?” owes its reader a single page on which the whole answer lies priced. Table 2 is that page: every machine the three lessons built or named, its lesson of origin, its witness, and its seat on the census wall. Read it as the chapter’s account book — 2.1 built the objects and paid their step counts in raw comparisons; 2.2 built the scale that makes those counts comparable, the certificates O, Ω and Θ with the leading-term law; 2.3 hung every price on the wall and taught the reader to read new prices from the outside, with the doubling dial. Nothing in the table is new information; ALL of it is the chapter, seen at once — which is what a synthesis is for.',
    },
    {
      kind: 'table',
      caption: 'The chapter synthesis — every algorithm of 2.1–2.3, priced by 2.2’s machine and hung on 2.3’s wall.',
      head: ['the algorithm (origin)', 'what it does', 'census class', 'the chapter’s witness'],
      rows: [
        ['the Gauss formula (2.1, priced 2.3)', 'computes 1 + 2 + ⋯ + n closed', 'O(1) — the floor', 'n(n+1)/2 = 100 × 101 ÷ 2 = 5050, a fixed handful'],
        ['the accumulator (2.1)', 'adds the same sum term by term', 'Θ(n) — the line', '99 additions for the same 5050'],
        ['linear search (2.1)', 'walks the register for the target', 'Θ(n) — the line', 'all six comparisons for the last-placed 29'],
        ['the maximum (2.1)', 'runs the champion forward', 'Θ(n) — the line', 'n − 1 comparisons: 7 → 12 → 12 → 19 → 19'],
        ['binary search (2.1 teaser, owned 2.3)', 'halves the live interval', 'Θ(log n) — the log rung', '⌊log₂ n⌋ + 1: 5, 7, 10 and 20 probes; 20 against 1,000,000 scans'],
        ['bubble sort (2.3)', 'locks the largest survivor each pass', 'Θ(n²) — the quadratic census', 'n(n−1)/2: 10 on [5, 2, 8, 1, 9], 45, 4,950'],
        ['merge sort (named, 2.3)', 'divides, then merges', 'Θ(n log n) — the linearithmic rung', 'the Data Structures and Algorithms books on the CS shelf own the code'],
        ['naive matrix multiply (named, 2.3)', 'three nested loops over the entries', 'Θ(n³) — the cubic rung', '125,000 at n = 50'],
        ['subset enumeration (ch.1 grown, 2.3)', 'lists every subset of an n-set', 'Θ(2ⁿ) — past the wall', '2²⁰ = 1,048,576 at n = 20; 2⁵⁰ ≈ 13.0 days'],
        ['permutation enumeration (ch.1 grown, 2.3)', 'lists every ordering', 'Θ(n!) — beyond the wall', 'the 3! = 6 of chapter 1, grown'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The chapter as one map: three stations on a spine and the book ahead. 2.1 ALGORITHMS AS OBJECTS — the five properties, the machines, the halving chain 100 → 50 → ⋯ → 1 in seven halvings. 2.2 THE GROWTH MACHINE — the certificates O, Ω, Θ, the sandwich $3x^2 \\le 3x^2 + 7x + 2 \\le 12x^2$, the hierarchy census. 2.3 THE COMPLEXITY CENSUS — the census table, the probe census, the comparison census, the doubling dial, the wall: 20 probes against 1,000,000 scans, the headline. Dashed arrows run ahead to the rest of the book: CHAPTER 3 INDUCTION INDUSTRIALISED — the proofs for the algorithms, the halving pigeonhole grown into a method; CHAPTER 4 COUNTING AT DEPTH — the subset census 2ⁿ and the permutation census n!, owned. Every algorithm 2.1 built is priced by 2.2’s machine and hung on 2.3’s wall; the proofs wait in chapter 3.',
      svg: dm203F8(
        'The chapter synthesis map: the three stations 2.1 algorithms as objects, 2.2 the growth machine and 2.3 the complexity census on one spine, with dashed arrows to chapter 3 induction industrialised and chapter 4 counting at depth',
        'Three rounded panels on a horizontal spine. 2.1, emerald, is titled Algorithms as Objects and lists the algorithm object, its properties and the halving chain witness. 2.2, amber, is titled The Growth Machine and lists the certificates O, Omega and Theta, the sandwich, and the hierarchy census witness. 2.3, orange, is titled The Complexity Census and lists the census table, the probe census, the comparison census, the doubling dial and the wall, with the headline twenty probes against one million scans. Two dashed teal arrows run from 2.3 down to two outline panels for chapter 3, induction industrialised — the proofs for the algorithms — and chapter 4, counting at depth — the subset and permutation censuses owned. A footnote states that the proofs wait in chapter 3.',
      ),
    },
    {
      kind: 'para',
      text: 'Walk the chapter once, at reading speed. Lesson 2.1 asked what an algorithm is and answered with five properties and a shelf of machines: the searches and scans and the halving chain, counted comparison by comparison. Lesson 2.2 asked what those counts MEAN and built the scale — O, Ω, Θ, the leading-term law, the hierarchy census at n = 10 and n = 20. Lesson 2.3 — this lesson — asked what the scale is FOR and answered with the census: the eight rungs priced and tabulated; binary search owned at ⌊log₂ n⌋ + 1 probes with its four witnesses; the quadratic census n(n−1)/2 counted on a five-item register and scaled to 4,950; the doubling dial handed to the reader; the wall priced at 13.0 days and 36.53 years; and the whole account book laid on one page. The book ahead re-issues its map: CHAPTER 3 industrialises induction — the proof method that will certify the halving pigeonhole, the comparison census and every other count this chapter asserted; CHAPTER 4 takes counting to depth — the permutation and combination censuses that own the 2ⁿ and n! rungs. The census taker’s creed, stated once at the wall and worth carrying forward: the class of an algorithm is a promise about the future of your inputs, and the arithmetic that names the class is the most honest budget in computer science.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [3, 1, 2, 4, 2] — PINNED 31242)                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The probe census, read cold. Binary search on a sorted register of 1,000,000 items makes, in the worst case:',
          options: [
            '1,000,000 probes — every item must be examined in the worst case, as the linear scan’s census demands',
            '999,999 probes — one fewer than the register, as the maximum scan’s census demands',
            '6 probes — one per decimal digit, the base-10 rung count of a million',
            '20 probes — ⌊log₂ 1,000,000⌋ + 1 = 19 + 1, the halving chain run to an empty interval',
            '19 probes — ⌊log₂ 1,000,000⌋, the halvings needed to reach the last candidate',
          ],
          answer: 3,
          explain: 'The census is ⌊log₂ n⌋ + 1: 2¹⁹ = 524,288 ≤ 1,000,000 < 1,048,576 = 2²⁰, so ⌊log₂ 1,000,000⌋ = 19 and the worst case is 20 — option (d), the lesson’s headline: twenty probes against the linear scan’s million, a factor of 50,000. Option (a) prices the LINEAR scan — Θ(n), the third rung; the whole point of sortedness is that one probe discards half the register at once. Option (b) borrows the maximum’s census n − 1: the champion scan walks 999,999 comparisons on a million-item register, but binary search never walks the register. Option (c) counts rungs in the wrong BASE: log₁₀(10⁶) = 6 decimal rungs, but the halving machine runs on base 2 — twenty doublings build a million (2²⁰ = 1,048,576), so twenty unbuild it. Option (e) counts the halvings to the last candidate and forgets the +1 — the probe that TESTS that candidate: nineteen probes cover every register up to 2¹⁹ − 1 = 524,287 items, and the 524,288th forces the twentieth.',
        },
        {
          q: 'The comparison census. Bubble sort on a register of ten items performs, in the worst case:',
          options: [
            '10 comparisons — one per item, the linear census',
            '45 comparisons — 9 + 8 + ⋯ + 1 = n(n−1)/2 at n = 10',
            '90 comparisons — n(n−1), every ordered pair compared once',
            '100 comparisons — n², the quadratic class address itself',
            '55 comparisons — n(n+1)/2, the Gauss form of the pass sum',
          ],
          answer: 1,
          explain: 'Each pass costs one fewer comparison than the last: pass 1 sweeps 9 neighbouring pairs, pass 2 sweeps 8, and so on down to 1 — the total is 9 + 8 + ⋯ + 1 = 45 = 10 × 9 ÷ 2 = n(n−1)/2 at n = 10: option (b), the quadratic census with its pinned witnesses 10 (n = 5), 45 (n = 10) and 4,950 (n = 100). Option (a) prices a single scan, not a sort: searching LOOKS for one target, sorting must settle every neighbour. Option (c) double-counts: comparing a[j] with a[k] also settles a[k] with a[j] — n(n−1) counts every unordered pair twice, and the honest frontier count is n(n−1)/2. Option (d) confuses the class with the count: n² = 100 is the Θ-ADDRESS of the quadratic rung; the exact bill is 45 — the class names the shape, the census names the number. Option (e) misremembers the Gauss pairing: n(n+1)/2 = 55 sums 1 + 2 + ⋯ + 10, one row too many — the pass frontier starts at n − 1 because a ten-item register has only nine neighbouring pairs.',
        },
        {
          q: 'The doubling diagnostic. A program takes 7 operations at input size n = 100 and 8 operations at n = 200. The census class of the program is:',
          options: [
            'linear — the work followed the input up',
            'quadratic — the work rose on a curve',
            'logarithmic — the work added ONE step under a doubled input, ⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8',
            'exponential — the work grew without bound',
            'constant — the work barely moved',
          ],
          answer: 2,
          explain: 'The quartet’s third signature: doubling the input ADDS ONE to a logarithmic cost, because log₂(2n) = 1 + log₂ n — one new rung on the ladder, exactly the pinned witness pair ⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8: option (c), binary search’s own response, whose probe count on 100 items is 7 and on 200 is 8. Option (a) is the wrong signature: a linear program doubles — the pinned witness 100 → 200 — and 7 → 8 is nowhere near a doubling. Option (b): a quadratic program quadruples under doubling — the pinned witness 10² = 100 → 20² = 400 — not one more. Option (d): an exponential program squares under doubling — 2¹⁰⁰ → (2¹⁰⁰)² = 2²⁰⁰ — the most violent response the census knows. Option (e): a constant program does not move AT ALL — the Gauss formula’s fixed handful pays the same four operations whatever n is, and one added probe is a move. The diagnostic reads the RESPONSE, and +1 is the logarithm’s signature.',
        },
        {
          q: 'The tractability wall. At one operation per nanosecond, 2⁶⁰ operations take approximately:',
          options: [
            '36.53 days — the wall measured on a calendar',
            '13.0 years — the 2⁵⁰ rung’s figure, scaled up',
            '1024 years — the rung law applied to the year count',
            '1,152,921,504,606,846,976 years — the raw count read as years',
            '36.53 years — the wall measured on a human calendar',
          ],
          answer: 4,
          explain: 'Convert honestly: 2⁶⁰ = 1,152,921,504,606,846,976 nanoseconds = 1,152,921,504.6 seconds, and 1,152,921,504.6 ÷ 31,557,600 (the seconds in a 365.25-day year) ≈ 36.53 years — option (e): a working life, one operation per nanosecond, one rung of the wall. Option (a) misplaces the unit: 36.53 is YEARS — in days the wall reads about 13,340 of them, and no honest calendar calls that “36.53 days”. Option (b) misquotes the neighbouring rung: 2⁵⁰ operations cost ≈ 13.0 DAYS, and the rung law ×1024 turns those 13.0 days into ≈ 36.5 years — option (b) has read the 2⁵⁰ figure and renamed its unit. Option (c) over-applies the rung law: the ×1024 belongs to the exponent’s rungs (50 → 60 → 70), not stacked again onto the converted count — 2⁷⁰ is the rung that reads ≈ 37,400 years. Option (d) forgets the nanosecond entirely: 1,152,921,504,606,846,976 is the number of OPERATIONS; the years figure divides out the billion-per-second and the 31,557,600 seconds per year, and 36.53 of them remain.',
        },
        {
          q: 'The census classification. Merge sort — the divide-and-conquer sorter this chapter names but does not build — sits on the rung:',
          options: [
            'Θ(n²) — sorting is the quadratic census, and every sorter pays it',
            'Θ(n³) — the divide-and-conquer recursion cubes the register',
            'Θ(n log n) — the linearithmic rung, named for merge sort; the CS shelf owns the code',
            'Θ(2ⁿ) — dividing again and again enumerates the register’s subsets',
            'Θ(log n) — halving like binary search, rung after rung',
          ],
          answer: 2,
          explain: 'The census table pins the linearithmic rung to merge sort — Θ(n log n): dividing halves the register (the log) and merging walks the pieces (the n), and the product sits between the linear and quadratic rungs — at n = 50 it reads ≈ 282.19 against n’s 50 and n²’s 2,500: option (c). The chapter names the rung and leaves the code to the Data Structures and Algorithms books on the computer-science shelf. Option (a) is bubble sort’s rung: the comparison census n(n−1)/2 = 4,950 at n = 100, which merge sort undercuts — its own rung at n = 100 reads ≈ 664 — and undercutting it is the whole point of divide-and-conquer. Option (b) is the naive matrix multiply’s rung — three nested loops, 125,000 at n = 50 — and a sorter has no third loop to pay. Option (d) is subset enumeration’s rung: 2⁵⁰ = 1,125,899,906,842,624 at n = 50, past the wall — merge sort divides, it does not enumerate. Option (e) is binary search’s rung — log₂ 50 ≈ 5.64 at n = 50 — but a sort must at least VISIT every element, and the log rung cannot even read a whole register.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Wall Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Recite the census in full: the eight classes in rising order, each with its canonical algorithm, and read the whole row at n = 50 — then name the rungs the census brackets as the wall.',
            solution: [
              'Recall the eight rungs, bottom to top: 1, log n, n, n log n, n², n³, 2ⁿ, n!.',
              'Name the residents: the Gauss formula on 1; binary search on log n; linear search and the maximum on n; merge sort on n log n (the CS shelf owns the code); bubble sort on n²; the naive matrix multiply on n³; subset enumeration on 2ⁿ; permutation enumeration on n!.',
              'Read the n = 50 column: a fixed handful; log₂ 50 ≈ 5.64; 50; n log n ≈ 282.19; 2,500; 125,000; 2⁵⁰ = 1,125,899,906,842,624; 50! ≈ 3.04 × 10⁶⁴.',
              'Name the wall: the top two rungs, 2ⁿ and n! — 2⁵⁰ operations already cost ≈ 13.0 days at one operation per nanosecond, and 2⁶⁰ costs ≈ 36.53 years.',
            ],
            answer: '1, log n, n, n log n, n², n³, 2ⁿ, n! — the Gauss formula, binary search, linear search and the maximum, merge sort, bubble sort, naive matrix multiply, subset enumeration, permutation enumeration; at n = 50: a fixed handful, 5.64, 50, 282.19, 2,500, 125,000, 1,125,899,906,842,624, ≈ 3.04 × 10⁶⁴; the wall is the top pair.',
          },
          {
            q: 'State the worst-case probe census for binary search and evaluate it cold at the four pinned registers: n = 16, n = 100, n = 1000 and n = 1,000,000.',
            solution: [
              'Recall the census: binary search’s worst case is ⌊log₂ n⌋ + 1 probes — each probe tests one element and keeps the larger half, m → ⌊m/2⌋, until the interval empties.',
              'Run n = 16: 16 = 2⁴, so ⌊log₂ 16⌋ = 4 and the census reads 5 — the chain 16 → 8 → 4 → 2 → 1 → 0, four halvings and the fifth probe to test the last survivor.',
              'Run n = 100: 2⁶ = 64 ≤ 100 < 128 = 2⁷, so ⌊log₂ 100⌋ = 6 and the census reads 7.',
              'Run n = 1000: 2⁹ = 512 ≤ 1000 < 1024 = 2¹⁰, so ⌊log₂ 1000⌋ = 9 and the census reads 10.',
              'Run n = 1,000,000: 2¹⁹ = 524,288 ≤ 1,000,000 < 1,048,576 = 2²⁰, so ⌊log₂ 1,000,000⌋ = 19 and the census reads 20 — the headline against the linear scan’s million.',
            ],
            answer: '⌊log₂ n⌋ + 1 probes: 5 at n = 16, 7 at n = 100, 10 at n = 1000, 20 at n = 1,000,000 — each read off the rungs 2⁴, 2⁶, 2⁹ and 2¹⁹ that bracket the register.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Run the doubling quartet cold, showing each arithmetic: the linear response 100 → 200, the quadratic 10² = 100 → 20² = 400, the logarithmic ⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8, and the exponential 2¹⁰⁰ → 2²⁰⁰.',
            solution: [
              'Take the linear class: the work is proportional to n, and f(2n) = 2n = 2f(n) — doubling the input doubles the work: 100 → 200, a factor of exactly 2.',
              'Take the quadratic: (2n)² = 4n² — doubling the side squares two factors of two at once: 10² = 100 → 20² = 400, a factor of exactly 4.',
              'Take the logarithmic: log₂(2n) = 1 + log₂ n — doubling adds one rung: 64 ≤ 100 ≤ 128 gives ⌈log₂ 100⌉ = 7, and 128 < 200 ≤ 256 gives ⌈log₂ 200⌉ = 8 — ONE probe added.',
              'Take the exponential: 2²ⁿ = (2ⁿ)² — the doubling enters the exponent and squares the work: 2¹⁰⁰ → (2¹⁰⁰)² = 2²⁰⁰.',
              'Conclude the quartet: ×2, ×4, +1, squares — the four responses that name the four classes from the outside, constants invisible by design.',
            ],
            answer: '×2 (100 → 200), ×4 (10² = 100 → 20² = 400), +1 (⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8), squares (2¹⁰⁰ → 2²⁰⁰ = (2¹⁰⁰)²) — the doubling quartet, each response the signature of its class.',
          },
          {
            q: 'Compute the sum 1 + 2 + ⋯ + 100 BOTH ways and price both machines: run the accumulator term by term and count its additions, then run the Gauss formula n(n+1)/2 and count its operations — classify each on the census and say what the pair of classifications teaches.',
            solution: [
              'Run the accumulator: 1 + 2 + ⋯ + 100 = 5050, one addition per gap — 99 additions, and the count GROWS with n: 199 additions for the sum to 200, 999,999 for the sum to a million.',
              'Classify the accumulator: the addition count is n − 1, which is Θ(n) — the linear rung, one above the floor.',
              'Run the Gauss formula: n(n+1)/2 = 100 × 101 ÷ 2 = 5050 — read n, add one, multiply, halve: a fixed handful of operations that never grows.',
              'Classify the formula: the operation count is a constant — O(1), the census floor.',
              'Conclude the lesson: the ANSWER is 5050 both ways; the CLASS differs, because the census prices the machine, never the answer — the same number, two rungs apart.',
            ],
            answer: '5050 both ways — the accumulator pays 99 growing additions (Θ(n), the linear rung), the Gauss formula pays a fixed handful of four (O(1), the floor); the census prices the machine, never the answer.',
            figures: [
              {
                caption: 'Solved on the figure: the two machines side by side — the accumulator’s 99 growing additions on the linear rung against the Gauss formula’s fixed handful of four on the floor, both delivering 5050.',
                svg: dm203S1(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Work bubble sort on the pass register [5, 2, 8, 1, 9] pass by pass, naming every comparison, and total the census — then scale the law to n = 10 and n = 100.',
            solution: [
              'Run pass 1 (four comparisons): 5 > 2 swaps to [2, 5, 8, 1, 9]; 5 < 8 holds; 8 > 1 swaps to [2, 5, 1, 8, 9]; 8 < 9 holds — 9 locked at the right end. Running count 4.',
              'Run pass 2 (three comparisons): 2 < 5 holds; 5 > 1 swaps to [2, 1, 5, 8, 9]; 5 < 8 holds — 8 locked. Running count 4 + 3 = 7.',
              'Run pass 3 (two comparisons): 2 > 1 swaps to [1, 2, 5, 8, 9]; 2 < 5 holds — 5 locked. Running count 4 + 3 + 2 = 9.',
              'Run pass 4 (one comparison): 1 < 2 holds, and the register [1, 2, 5, 8, 9] is settled — total 4 + 3 + 2 + 1 = 10 = n(n−1)/2 at n = 5, closed by the pairing (4 + 1) + (3 + 2) = 5 + 5 = 10.',
              'Scale the law: at n = 10 the census reads 9 + 8 + ⋯ + 1 = 45; at n = 100 it reads 99 + 98 + ⋯ + 1 = 4,950.',
            ],
            answer: '4 + 3 + 2 + 1 = 10 = 5 × 4 ÷ 2 comparisons — n(n−1)/2 at n = 5 — and the law scales to 45 at n = 10 and 4,950 at n = 100.',
            figures: [
              {
                caption: 'Solved on the figure: the pass register counted pass by pass — the running census 4, 4 + 3 = 7, 4 + 3 + 2 = 9, 4 + 3 + 2 + 1 = 10 climbing beside the locking tail, with the Gauss pairing that closes the law.',
                svg: dm203S2(),
              },
            ],
          },
          {
            q: 'Price the trade honestly: a hundred-item register answers many queries — the linear route at 100 comparisons per query, or bubble sort once (4,950 comparisons) then binary search at 7 probes per query. Find the break-even search, and check both totals on the searches either side of it.',
            solution: [
              'Set the bills: after k queries the linear route has paid 100k; the sorted route has paid 4,950 + 7k.',
              'Solve the crossing: the sorted route wins when 4,950 + 7k < 100k, that is 93k > 4,950, that is k > 4,950 ÷ 93 = 53.2… — so the first winning k is 54.',
              'Check k = 53: linear 100 × 53 = 5,300 against sorted 4,950 + 7 × 53 = 4,950 + 371 = 5,321 — the linear route still leads by 21.',
              'Check k = 54: linear 5,400 against sorted 4,950 + 7 × 54 = 4,950 + 378 = 5,328 — the sorted route passes for the first time, by 72, and every later query widens its lead by 93.',
              'Conclude: the sort is a ONE-TIME cost, the scan a PER-QUERY cost — the break-even is the 54th search, exactly as the section named it.',
            ],
            answer: 'The break-even is the 54th search: at 53 queries the linear route leads 5,300 to 5,321; at 54 the sorted route leads 5,328 to 5,400, widening by 93 comparisons (100 − 7 = 93) per further query.',
          },
          {
            q: 'Verify the probe census at n = 1000 three ways: run the full halving chain and count the arrows, check the count by the rung method ⌊log₂ 1000⌋ + 1, and check it again by the ceiling reading ⌈log₂ 1000⌉.',
            solution: [
              'Run the chain: 1000 → 500 → 250 → 125 → 62 → 31 → 15 → 7 → 3 → 1 → 0 — count the arrows: ten, so ten probes worst case.',
              'Check by the rungs: 2⁹ = 512 ≤ 1000 < 1024 = 2¹⁰, so ⌊log₂ 1000⌋ = 9 and the census reads 9 + 1 = 10 — agreed.',
              'Check by the ceiling: 512 < 1000 ≤ 1024 gives ⌈log₂ 1000⌉ = 10 — agreed again, because 1000 is not a power of two; the ceiling and the floor-plus-one forms part company only at exact powers of two, where the +1 is the probe that tests the last survivor.',
              'Conclude: three readings, one census — the halving chain, the floor rungs and the ceiling rungs all read 10 probes at n = 1000.',
            ],
            answer: 'Ten probes: the chain 1000 → 500 → 250 → 125 → 62 → 31 → 15 → 7 → 3 → 1 → 0 has ten arrows; ⌊log₂ 1000⌋ + 1 = 9 + 1 = 10; and ⌈log₂ 1000⌉ = 10 agrees, since 1000 is no power of two.',
            figures: [
              {
                caption: 'Solved on the figure: the n = 1000 survivor chain drawn arrow by arrow — probes 1 through 10 from 1000 down to the empty interval, with the rung check 2⁹ = 512 ≤ 1000 < 1024 = 2¹⁰ printed beneath.',
                svg: dm203S3(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). The worst-case number of comparisons for binary search on a sorted array of 1,024 = 2¹⁰ elements is: (a) 10 (b) 11 (c) 20 (d) 1,024 (e) 1,023. Choose, and refute the four you reject.',
            solution: [
              'Run the census: ⌊log₂ 1024⌋ + 1 = 10 + 1 = 11 — option (b): ten halvings reach the last candidate, and the eleventh probe tests it.',
              'Refute (a): 10 = ⌊log₂ 1024⌋ counts the HALVINGS and forgets the +1 — the power-of-two case where the final probe earns its keep; ten probes cover every register only up to 2¹⁰ − 1 = 1,023 items.',
              'Refute (c): 20 is the million-item census (⌊log₂ 1,000,000⌋ + 1 = 20) — the wrong register by a factor of 977.',
              'Refute (d): 1,024 is the linear scan’s worst case — the whole register, Θ(n) — and the question asks the halving machine’s census, Θ(log n).',
              'Refute (e): 1,023 is a CAPACITY, not a cost — the number of items ten probes can cover — and it is off by exactly the one probe that makes 1,024 coverable.',
            ],
            answer: '(b) 11 — ⌊log₂ 1024⌋ + 1 = 11; refuted: (a) the halvings without the testing probe, (c) the million-item census, (d) the linear scan’s register walk, (e) a capacity mistaken for a cost.',
          },
          {
            q: 'Exam-style (GATE CS register). The comparison count of bubble sort, n(n−1)/2, is: (a) Θ(n) (b) Θ(n log n) (c) Θ(n²) (d) Θ(n³) (e) O(n²) but never Θ(n²). Choose, and refute the four you reject.',
            solution: [
              'Run the leading-term law of 2.2: n(n−1)/2 = (n² − n)/2 — degree two, so the class is Θ(n²): option (c).',
              'Certify the sandwich: for n ≥ 2, both n² − n ≥ n²/2 and n² − n ≤ n², so n²/4 ≤ n(n−1)/2 ≤ n²/2 — the constants differ (a quarter below, a half above) but the address is n².',
              'Refute (a): the count grows past every constant multiple of n — 45 against 10 at n = 10, 4,950 against 100 at n = 100 — the ratio to n is (n − 1)/2, unbounded.',
              'Refute (b): n log n underreads — at n = 100 the linearithmic rung reads ≈ 664 against bubble sort’s 4,950, and the gap widens without bound.',
              'Refute (d) and (e): the cube overreads — at n = 100 it reads 1,000,000 against 4,950, so bubble sort is O(n³) but never Ω(n³); and (e) refuses the floor that the sandwich plainly pays — Θ means BOTH sides, and the floor n²/4 is a floor.',
            ],
            answer: '(c) Θ(n²) by the leading-term law — (n² − n)/2, sandwiched n²/4 ≤ n(n−1)/2 ≤ n²/2 for n ≥ 2; refuted: Θ(n) (unbounded ratio (n−1)/2), Θ(n log n) (underread, ≈ 664 against 4,950 at n = 100), Θ(n³) (overread, no floor), “never Θ” (the floor is paid).',
          },
          {
            q: 'Exam-style (GATE CS register). A program’s measured running time is 100 operations at input size n = 10 and 400 operations at n = 20. The census class of the program is: (a) Θ(log n) (b) Θ(n) (c) Θ(n²) (d) Θ(n³) (e) Θ(2ⁿ). Choose, refute the rest, and name the pinned witness pair the measurement reproduces.',
            solution: [
              'Run the diagnostic: the input doubled (10 → 20) and the work QUADRUPLED (100 → 400) — the quadratic response: option (c).',
              'Name the pinned pair: 10² = 100 and 20² = 400 — the census’s own quadratic doubling witness, reproduced exactly by the measurement.',
              'Refute (a): the logarithmic response to doubling is ADDITIVE — the pinned pair ⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8 adds one probe, not three hundred operations.',
              'Refute (b): the linear response doubles — the pinned pair 100 → 200 — and 400 is double the double.',
              'Refute (d) and (e): the cubic response octuples (10³ = 1000 → 20³ = 8000) and the exponential response squares (2¹⁰⁰ → 2²⁰⁰ = (2¹⁰⁰)²) — a squaring from 100 would read 10,000, not 400.',
            ],
            answer: '(c) Θ(n²) — the work quadrupled under a doubled input, reproducing the pinned witness pair 10² = 100 → 20² = 400 exactly; refuted: log (+1 probe, 7 → 8), linear (×2, 100 → 200), cubic (×8, 1000 → 8000), exponential (squares, 2¹⁰⁰ → 2²⁰⁰).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'University register. Convert the wall honestly, showing every division: (i) 2⁵⁰ operations at one operation per nanosecond into days; (ii) 2⁶⁰ operations into years; (iii) the rung law that connects the two, and the rung above them.',
            solution: [
              'Take (i): 2⁵⁰ = 1,125,899,906,842,624 ns ÷ 10⁹ = 1,125,899.9 s, and ÷ 86,400 = 13.03… days — the census rounds it to ≈ 13.0 days.',
              'Take (ii): 2⁶⁰ = 1,152,921,504,606,846,976 ns ÷ 10⁹ = 1,152,921,504.6 s, and ÷ 31,557,600 (a 365.25-day year) = 36.53… years.',
              'Take (iii), the rung law: ten more on the exponent multiplies the time by 2¹⁰ = 1024 — 13.03 days × 1024 ≈ 13,340 days ≈ 36.53 years, the law reproducing the division.',
              'Take the rung above: one more rung, 2⁷⁰, costs another ×1024 — about 37,400 years, past every calendar that matters.',
              'Conclude: the wall is a unit conversion away — 2⁵⁰ ≈ 13.0 days, 2⁶⁰ ≈ 36.53 years, 2⁷⁰ ≈ 37,400 years — and every rung is a thousandfold.',
            ],
            answer: '2⁵⁰ ns = 1,125,899.9 s ≈ 13.0 days; 2⁶⁰ ns = 1,152,921,504.6 s ≈ 36.53 years; the rung law ×1024 per ten exponents checks the pair (13.03 × 1024 ≈ 36.53), and 2⁷⁰ ≈ 37,400 years stands one rung higher.',
          },
          {
            q: 'University register. Compute the n = 50 census row — log₂ 50, 50 · log₂ 50, 50², 50³, 2⁵⁰ — then read the row as the story of the wall: exactly how many times dearer is the exponential rung than the cubic, and what does that quotient do as n grows?',
            solution: [
              'Run the row: log₂ 50 ≈ 5.64 (50 sits between 2⁵ = 32 and 2⁶ = 64, nearer 64); 50 × 5.64 ≈ 282.19; 50² = 2,500; 50³ = 125,000; 2⁵⁰ = 1,125,899,906,842,624 ≈ 1.13 × 10¹⁵.',
              'Read the polynomial rungs: 5.64, 50, 282.19, 2,500, 125,000 — every one of them finishes in milliseconds at a billion operations per second; even the cubic rung is an eighth of a millisecond.',
              'Read the exponential rung: 2⁵⁰ operations ≈ 13.0 days at one operation per nanosecond — the wall.',
              'Form the quotient: 2⁵⁰ ÷ 125,000 = 9,007,199,254.74…, so the exact floor quotient is 9,007,199,254 — the exponential rung is about NINE BILLION cubics at n = 50.',
              'Conclude: the quotient GROWS with n — at n = 60 it is already past five trillion — so the wall is not a steep slope but a divergence: the gap between the last polynomial rung and the exponential rung is itself exponential in n.',
            ],
            answer: 'The row: ≈ 5.64, 50, ≈ 282.19, 2,500, 125,000, 1,125,899,906,842,624 — and 2⁵⁰ dwarfs 50³ by the exact floor quotient 9,007,199,254 ≈ 9 billion, a quotient that grows with n (past five trillion at n = 60).',
          },
          {
            q: 'University register. Classify the chapter’s five machines on the census, certifying each with its witness and its doubling response: (i) the Gauss formula; (ii) the accumulator; (iii) binary search; (iv) bubble sort; (v) subset enumeration.',
            solution: [
              'Take (i), the Gauss formula: read n, add one, multiply, halve — a fixed handful: O(1); doubling response UNCHANGED; witness n(n+1)/2 = 100 × 101 ÷ 2 = 5050 for the 1-to-100 sum.',
              'Take (ii), the accumulator: one addition per gap — n − 1 additions: Θ(n); doubling response ×2; witness 99 additions for the same 5050, 199 for the sum to 200.',
              'Take (iii), binary search: each probe halves the live interval — m → ⌊m/2⌋: Θ(log n); doubling response +1 probe (⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8); witnesses 5, 7, 10 and 20 probes at 16, 100, 1000 and 10⁶ items.',
              'Take (iv), bubble sort: the comparison census n(n−1)/2: Θ(n²); doubling response ×4 (10² = 100 → 20² = 400); witnesses 10 on [5, 2, 8, 1, 9], 45, 4,950.',
              'Take (v), subset enumeration: 2ⁿ subsets, one per item added: Θ(2ⁿ); doubling response squares (2¹⁰⁰ → 2²⁰⁰ = (2¹⁰⁰)²); witness 2²⁰ = 1,048,576 at n = 20 — already past a million.',
              'Conclude: five machines, five rungs — floor, linear, logarithmic, quadratic, exponential — one census, read from both sides.',
            ],
            answer: 'O(1) (unchanged; 5050 in a fixed handful), Θ(n) (×2; 99 additions), Θ(log n) (+1; 5/7/10/20 probes), Θ(n²) (×4; 10/45/4,950 comparisons), Θ(2ⁿ) (squares; 2²⁰ = 1,048,576) — the chapter priced from its floor to its wall.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research register. Prove BOTH halves of the probe census: (a) ⌊log₂ n⌋ + 1 probes SUFFICE for binary search on n sorted items; (b) they are NECESSARY — no comparison-based search can guarantee fewer. (For (b), run the halving pigeonhole: along any hitless run each probe branches at most two ways, so k probes distinguish at most $2^k$ outcomes — and a correct search must distinguish the n found-verdicts plus the not-found verdict.)',
            solution: [
              'Prove (a), sufficiency, by the survivor chain: each probe tests one element and keeps the larger side, so the survivor count follows m → ⌊m/2⌋; nested floor divisions compose exactly ($\\lfloor \\lfloor n/2 \\rfloor / 2 \\rfloor = \\lfloor n/4 \\rfloor$), so after k probes at most $\\lfloor n/2^k \\rfloor$ candidates remain, and the interval is empty exactly when $2^k > n$ — whose least such k is $\\lfloor \\log_2 n \\rfloor + 1$. That many probes always finish the search.',
              'Set up (b), necessity, as the pigeonhole: draw any comparison-based search as a decision tree. A verdict “found at position i” requires a probe that HITS position i — otherwise the same left/right answers are consistent with the target sitting in a gap, and a correct algorithm cannot claim a find it never verified.',
              'Count the transcripts: before the hit, every probe answers left or right — a binary branch — so a run of at most k probes ending in a hit at depth j has one of $2^{j-1}$ possible left/right histories. Summing over j = 1 through k: at most $1 + 2 + 4 + \\cdots + 2^{k-1} = 2^k - 1$ distinguishable found-verdicts.',
              'Force the inequality: n positions need n distinct found-transcripts, so $2^k - 1 \\ge n$, that is $2^k \\ge n + 1$ — and since k is an integer, $k \\ge \\lceil \\log_2(n+1) \\rceil$.',
              'Close with the rung identity: write $2^t \\le n < 2^{t+1}$; then $2^t < n + 1 \\le 2^{t+1}$, so $\\lceil \\log_2(n+1) \\rceil = t + 1 = \\lfloor \\log_2 n \\rfloor + 1$ — the floor of the census. Check it on the witnesses: n = 16 gives ⌈log₂ 17⌉ = 5, n = 100 gives ⌈log₂ 101⌉ = 7, n = 1000 gives ⌈log₂ 1001⌉ = 10 — all three agree with the census, so the bound is TIGHT: the halving machine meets the pigeonhole floor exactly.',
            ],
            answer: 'Sufficiency: the survivor chain m → ⌊m/2⌋ empties any n-item interval in ⌊log₂ n⌋ + 1 probes (⌊n/2ᵏ⌋ reaches 0 exactly when 2ᵏ > n). Necessity: k probes give at most 2ᵏ − 1 distinguishable found-transcripts, a correct search needs n, so 2ᵏ ≥ n + 1 and k ≥ ⌈log₂(n+1)⌉ = ⌊log₂ n⌋ + 1 — tight, as the witnesses confirm (⌈log₂ 17⌉ = 5, ⌈log₂ 101⌉ = 7, ⌈log₂ 1001⌉ = 10).',
          },
          {
            q: 'Research register. The sorting floor: prove that any comparison-based sort of n items needs at least ⌈log₂ n!⌉ comparisons in the worst case — the permutation pigeonhole — and read the floor at n = 5 and n = 10 against bubble sort’s census n(n−1)/2, naming the rung the floor lives on.',
            solution: [
              'Set up the pigeonhole: a comparison sort must return one of the n! orderings of the register, and each ordering is demanded by some input — so a correct sort must distinguish all n! outcomes.',
              'Count the transcripts: each comparison answers at most two ways (≤ or >), so a run of k comparisons distinguishes at most $2^k$ outcomes.',
              'Force the inequality: $2^k \\ge n!$, and since k is an integer, $k \\ge \\lceil \\log_2 n! \\rceil$ — the sorting floor.',
              'Read the floor at n = 5: 5! = 120, and $2^6 = 64 < 120 \\le 128 = 2^7$, so the floor is 7 comparisons — bubble sort pays 10 on the same register.',
              'Read the floor at n = 10: 10! = 3,628,800, and $2^{21} = 2{,}097{,}152 < 3{,}628{,}800 \\le 4{,}194{,}304 = 2^{22}$, so the floor is 22 — bubble sort pays 45. Asymptotically $\\log_2 n! \\approx n \\log_2 n - 1.44n$ (Stirling’s register — the Combinatorics book owns the depth), so the floor lives on the LINEARITHMIC rung Θ(n log n): the rung the census named for merge sort, and the reason no comparison sort can climb down to the linear rung. Reaching the floor’s neighbourhood is the Data Structures book’s business.',
            ],
            answer: 'Any comparison sort needs k ≥ ⌈log₂ n!⌉ comparisons: 2ᵏ transcripts must cover n! orderings. The floor reads 7 at n = 5 (bubble pays 10) and 22 at n = 10 (bubble pays 45) — an n log n floor, the linearithmic rung named for merge sort.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The probe census (binary search, worst case)',
      latex: '\\lfloor \\log_2 n \\rfloor + 1 \\quad (n \\ge 1)',
      note: 'The exact worst-case probe count on n sorted items: each probe tests one element and keeps the larger half, m → ⌊m/2⌋, until the interval empties — which takes ⌊log₂ n⌋ + 1 steps. The four witnesses: n = 16 → 5, n = 100 → 7, n = 1000 → 10, n = 1,000,000 → 20. The headline: one million items, 20 binary probes against 1,000,000 linear scans — a factor of 50,000. Precondition: the register is SORTED; unsorted means wrong, not slow.',
    },
    {
      kind: 'formula',
      name: 'The comparison census (bubble sort, worst case)',
      latex: '(n-1) + (n-2) + \\cdots + 1 = \\frac{n(n-1)}{2} \\in \\Theta(n^2)',
      note: 'Pass k costs n − k comparisons — the frontier shrinks one seat per pass — and the Gauss pairing sums the ladder: 10 comparisons on [5, 2, 8, 1, 9] (4 + 3 + 2 + 1 at n = 5), 45 at n = 10, 4,950 at n = 100, 499,500 at n = 1000. The break-even against the linear scan on a hundred-item register is the 54th search: 100k against 4,950 + 7k crosses at k = 54 (5,328 against 5,400), a lead that widens by 93 per further query.',
    },
    {
      kind: 'formula',
      name: 'The Gauss formula (the constant class)',
      latex: '1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}; \\qquad \\frac{100 \\cdot 101}{2} = 5050 \\text{ in } O(1)',
      note: 'The closed sum in a fixed handful — read n, add one, multiply, halve: O(1), the census floor. The term-by-term accumulator pays n − 1 growing additions for the same 5050 — Θ(n), the linear rung. The census prices the machine, never the answer: the same number, two rungs apart, and the gap widens forever (999,999 additions against four at n = 1,000,000).',
    },
    {
      kind: 'formula',
      name: 'The doubling law (the reader’s diagnostic)',
      latex: 'f(2n) = 2f(n) \\;\\text{(linear)}, \\; 4f(n) \\;\\text{(quadratic)}, \\; f(n) + 1 \\;\\text{(logarithmic)}, \\; f(n)^2 \\;\\text{(exponential)}',
      note: 'Double the input, read the response: ×2 linear (100 → 200), ×4 quadratic (10² = 100 → 20² = 400), +1 logarithmic (⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8), squares exponential (2¹⁰⁰ → (2¹⁰⁰)² = 2²⁰⁰). The cubic octuples (10³ = 1000 → 20³ = 8000). The dial reads the CLASS, never the constant — that is its design, not its defect.',
    },
    {
      kind: 'formula',
      name: 'The tractability wall (one operation per nanosecond)',
      latex: '2^{50} = 1{,}125{,}899{,}906{,}842{,}624 \\text{ ns} \\approx 13.0 \\text{ days}; \\qquad 2^{60} \\text{ ns} \\approx 36.53 \\text{ years}',
      note: 'The wall’s toll: 2⁵⁰ nanoseconds = 1,125,899.9 s ≈ 13.0 days; 2⁶⁰ = 1,152,921,504.6 s ≈ 36.53 years — each rung of ten on the exponent costs 2¹⁰ = 1024 times more (2³⁰ ≈ 1.07 s, 2⁴⁰ ≈ 18.3 min, 2⁷⁰ ≈ 37,400 years). At n = 50 the exponential rung dwarfs the cubic rung n³ = 125,000 by the exact floor quotient 9,007,199,254 ≈ 9 billion — and the quotient grows with n.',
    },
    {
      kind: 'formula',
      name: 'The census table (eight classes, eight canonical algorithms)',
      latex: '1, \\; \\log n, \\; n, \\; n\\log n, \\; n^2, \\; n^3, \\; 2^n, \\; n!',
      note: 'The census wall, bottom to top: the Gauss formula O(1); binary search Θ(log n); linear search and the maximum Θ(n); merge sort Θ(n log n) — the Data Structures and Algorithms books on the CS shelf own the code; bubble sort Θ(n²); the naive matrix multiply Θ(n³); subset enumeration Θ(2ⁿ); permutation enumeration Θ(n!). At n = 50 the row reads: a fixed handful, 5.64, 50, 282.19, 2,500, 125,000, 1,125,899,906,842,624, 50! ≈ 3.04 × 10⁶⁴.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'complexity class', def: 'The Θ-family of an algorithm’s worst-case operation count as a function of the input size n: two machines sit on the same class when their counts are big-Theta of one another. The census recognizes eight classes in rising order — 1, log n, n, n log n, n², n³, 2ⁿ, n! — and every algorithm of this chapter lands on exactly one rung. The class is a promise about the future of your inputs, not a measurement of today’s.' },
        { term: 'binary search', def: 'The algorithm that, given a SORTED register and a target, repeatedly probes the middle of the live interval and keeps only the half in which the target must lie if present — found when a probe returns it, absent when the interval empties. Worst case exactly ⌊log₂ n⌋ + 1 probes: 5 on 16 items, 7 on 100, 10 on 1000, 20 on 1,000,000. The sortedness is a precondition, part of the contract: on an unsorted register the machine is not slow, it is WRONG.' },
        { term: 'the probe census', def: 'The exact worst-case probe count of binary search, ⌊log₂ n⌋ + 1: each probe removes the tested element and keeps the larger side, so the survivor count follows m → ⌊m/2⌋ until the interval empties — the number of arrows in the chain n → ⌊n/2⌋ → ⋯ → 0. Four engine-pinned witnesses: 16 → 5, 100 → 7, 1000 → 10, 1,000,000 → 20; the census is tight (the Level 6 halving pigeonhole proves both halves).' },
        { term: 'the comparison census', def: 'The exact worst-case comparison count of a sorting algorithm as a function of n. Bubble sort’s census is n(n−1)/2 — pass k costs n − k, the passes run 1 through n − 1, and the Gauss pairing closes the ladder: 10 comparisons on [5, 2, 8, 1, 9], 45 at n = 10, 4,950 at n = 100, 499,500 at n = 1000. The class of the census is Θ(n²) by the leading-term law: (n² − n)/2.' },
        { term: 'the quadratic census', def: 'The n² rung of the wall, seen from the sorting side: the bill every naive neighbour-swapping sorter pays. Its signature under the doubling law is ×4 — 10² = 100 comparisons become 20² = 400 when the input doubles — and its curve against the linear scan is the census’s sharpest early lesson: at n = 100 the sort costs 4,950 comparisons against the scan’s 100, a factor of about fifty that grows without bound. Merge sort’s linearithmic rung Θ(n log n) undercuts it.' },
        { term: 'the doubling law', def: 'The reader’s diagnostic: double the input, watch the clock, read the class off the response. The pinned quartet — linear ×2 (100 → 200), quadratic ×4 (10² = 100 → 20² = 400), logarithmic +1 (⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8), exponential squares (2¹⁰⁰ → (2¹⁰⁰)² = 2²⁰⁰). The dial reads the CLASS, never the constant — a loaded line 1000·n still answers ×2 — and that blindness is the instrument’s design.' },
        { term: 'tractability', def: 'The census’s working creed: polynomial is tractable, exponential is the wall. The class P — problems solvable in polynomial time, on some rung $n^k$ for fixed k — is the tractable side; the formal ground (P, NP, completeness, the equality question) belongs to the Theory of Computation book on the computer-science shelf, whose Complexity Classes chapter owns it. This chapter’s share is the arithmetic: at one operation per nanosecond, every polynomial rung at n = 50 finishes in fractions of a millisecond, and 2⁵⁰ takes 13.0 days.' },
        { term: 'the tractability wall', def: 'The rung where arithmetic becomes a calendar: at one operation per nanosecond, 2⁵⁰ = 1,125,899,906,842,624 operations ≈ 13.0 days and 2⁶⁰ ≈ 36.53 years — each rung of ten on the exponent multiplying the time by 2¹⁰ = 1024. At n = 50 the wall stands 9,007,199,254 cubics tall (the exact floor quotient of 2⁵⁰ by 125,000), and the quotient grows with n — the wall is a divergence, not a slope.' },
        { term: 'the census table', def: 'The eight-class reference table with each rung’s canonical algorithm — the Gauss formula, binary search, linear search and the maximum, merge sort, bubble sort, the naive matrix multiply, subset enumeration, permutation enumeration — and its value at n = 50: a fixed handful, ≈ 5.64, 50, ≈ 282.19, 2,500, 125,000, 1,125,899,906,842,624, ≈ 3.04 × 10⁶⁴. One page on which the whole chapter lies priced; the gaps between neighbouring rungs widen as n grows.' },
        { term: 'the halving pigeonhole', def: 'The counting argument that proves the probe census TIGHT. Sufficiency: the survivor chain m → ⌊m/2⌋ empties any n-item interval in ⌊log₂ n⌋ + 1 probes. Necessity: along a hitless run each probe branches at most two ways, so k probes distinguish at most $2^k$ outcomes — $2^k - 1$ found-transcripts plus the not-found verdict — while a correct search must distinguish n + 1; hence $2^k \\ge n + 1$ and $k \\ge \\lceil \\log_2(n+1) \\rceil = \\lfloor \\log_2 n \\rfloor + 1$.' },
        { term: 'the break-even (the 54th search)', def: 'The honest price of the sorted route: a hundred-item register pays 4,950 comparisons to sort once and 7 probes per binary query, against the linear scan’s 100 per query. The bills 100k and 4,950 + 7k cross at k = 54 (5,400 against 5,328, after the linear route led 5,300 to 5,321 at k = 53), and every further query widens the sorted lead by 93. The census never says binary search is always better; it says the trade has a computable price.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one built the census wall: eight classes — 1, log n, n, n log n, n², n³, 2ⁿ, n! — each mounted on its canonical algorithm, with the n = 50 row reading 5.64, 50, 282.19, 2,500, 125,000 before the exponential rung detonates to 2⁵⁰ = 1,125,899,906,842,624. Section two owned binary search: the algorithm block with its sorted-input precondition, the probe census ⌊log₂ n⌋ + 1 with its four witnesses — 5 probes on 16 items, 7 on 100, 10 on 1000, 20 on 1,000,000 — and the halving argument, with the honest warning that an unsorted register makes the machine wrong, not slow. Section three counted the quadratic census: the pass register [5, 2, 8, 1, 9] sorted in 4 + 3 + 2 + 1 = 10 = n(n−1)/2 comparisons, the law scaled to 45 and 4,950, and the trade priced honestly — binary search beats the linear scan only from the 54th search, after the sort is paid. Section four handed the reader the doubling dial: ×2 linear (100 → 200), ×4 quadratic (10² = 100 → 20² = 400), +1 logarithmic (⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8), squares exponential (2¹⁰⁰ → 2²⁰⁰) — the class read from the outside, constants invisible by design. Section five priced the wall: 2⁵⁰ operations ≈ 13.0 days and 2⁶⁰ ≈ 36.53 years at one operation per nanosecond, with the cubic rung at n = 50 dwarfed nine billionfold — the exact floor quotient 9,007,199,254 — and the class P named honestly, its formal theory owned by the Theory of Computation book on the computer-science shelf. Section six closed the chapter: 2.1 built the algorithm objects, 2.2 built the growth machine, 2.3 hung every price on one wall — and re-issued the book’s map: chapter 3 industrialises induction, the proofs for every count this chapter asserted; chapter 4 takes the censuses to depth, the subset census 2ⁿ and the permutation census n! owned. The headline rides home with the reader: one million sorted items — twenty probes against one million scans, a factor of 50,000 — because the logarithm’s mercy is the only mercy the census offers, and it is enough.',
    },
  ],
}

export const chapter2: Chapter = {
  number: 2,
  slug: 'algorithms-and-their-growth',
  title: 'Algorithms and Their Growth',
  summary:
    'The computer-science doorstep: algorithms as discrete objects written in pseudocode, the growth of functions (big-O, big-Ω, big-Θ), the complexity census (constant through factorial), and the craft of counting an algorithm\u2019s steps — the ground every later algorithmic chapter (graph traversals, dynamic programming, network flows in Operations Research) stands on.',
  status: 'complete',
  lessons: [lessonDm201, lessonDm202, lessonDm203],
}
