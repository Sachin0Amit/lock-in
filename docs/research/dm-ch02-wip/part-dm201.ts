import type { Lesson } from '../../../src/data/library/types'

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
  parts.push(dm201Halo(380, 348, 'PASS ALL FIVE OR YOU ARE NOT AN ALGORITHM — THE GATE', 11.5, dm201c.red, 'middle', '700'))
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
  parts.push(dm201Txt(380, 444, 'the probe advances one box per comparison and exits the moment it hits — but no early exit exists for absence: only the exhausted register certifies a miss', 10.5, dm201c.tealInk, 'middle'))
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
  parts.push(dm201Txt(380, 472, 'the accumulator builds the running sum one term at a time: 3, 10, 21, 36, 55, 78, 105, 136, 171, 210 — nine = n − 1 additions for ten terms, the first term entering free', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 488, 'the amber brackets are the fold: 3 + 39 = 42, 7 + 35 = 42, 11 + 31 = 42, 15 + 27 = 42, 19 + 23 = 42 — five pair-sums of 42, so 5 × 42 = 210 (the derivation below)', 10.5, dm201c.tealInk, 'middle'))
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
  parts.push(dm201Txt(380, 490, 'the fold: write 1 + 2 + ⋯ + 100 forwards, write it again reversed underneath, and read the columns — fifty columns, each 101, so the pairing census is 50 × 101 = 5050', 10.5, dm201c.ink, 'middle'))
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
  parts.push(dm201Txt(380, 386, 'read the picture as the census table it replaces: search worst present 6, absent 6, maximum 4, pairing 50 — every count engine-pinned before the figure was drawn', 10.5, dm201c.ink, 'middle'))
  parts.push(dm201Txt(380, 402, 'the counts are FUNCTIONS OF THE INPUT SIZE n — double the register and the search doubles, the maximum doubles, the pairing halves — the growth question 2.2 owns', 10.5, dm201c.ink, 'middle'))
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
          formula: '\\left\\lceil \\frac{n}{2^{k}} \\right\\rceil = 1 \;\Longleftrightarrow\; 2^{k} \\ge n',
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
