import type { Chapter, Lesson } from '../../../types'

/**
 * Discrete Mathematics — chapter 4 "Advanced Counting" (CLOSED COMPLETE by
 * the MATHS LANE DM RUN 4, 2026-12-14 — the owner's whole-book directive;
 * the three-seat swarm).
 *
 * The three seats: 4.1 'The Pigeonhole Principle at Depth' (dm401 — 14,803
 * words, the principle stated and proved, the generalized law kn + 1, the
 * divisibility theorem by the odd-part write verified exhaustively at
 * n = 3 and n = 4, Ramsey R(3,3) = 6 with the K6 colouring and the K5
 * escape, the unit square 0.7071068, the birthday census 0.4927028 /
 * 0.5072972 / 0.4756953, key 00241); 4.2 'Inclusion–Exclusion and
 * Derangements' (dm402 — 14,845 words, the overlap correction with the
 * ch.1 census 22 + 18 − 9 = 31, the alternating census 50 + 33 + 20 − 16 −
 * 10 − 6 + 3 = 74, the surjection count 729 − 192 + 3 = 540, the
 * derangement register 2/9/44/265 with the hat-check proportion
 * 0.3680556 tending to 1/e = 0.3678794, the totients 4/16/96, key 00314);
 * 4.3 'Linear Recurrence Relations' (dm403 — 14,756 words, the
 * characteristic method in full: the spine register 1, 5, 19, 65, 211, 665
 * closed as 3ⁿ⁺¹ − 2ⁿ⁺¹, Binet's formula verified at F10 = 55, the
 * repeated root (1 + n)·2ⁿ, Hanoi earned as 2ⁿ − 1 with the pinned 1023,
 * the chapter synthesis census, key 00342).
 *
 * Chapter total 44,404 words; 33 code-computed SVGs XML-audited clean; 45
 * exercises in the pinned ladder; pins engine scripts/pins_dm4.py 32/32
 * ALL GREEN (the verify-first law); the chapter harness v-dm401.ts 91/91
 * ALL GREEN. Lesson ids verified unused. Chapter 5 'Relations: Order and
 * Equivalence' planned next per the cadence.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm401 seat:     */
/* green-ink / teal / amber family, the guarantee hues; every hex      */
/* pinned by the spec, the cross-seat collision law honored —          */
/* dm401c, never a bare dm)                                            */
/* ------------------------------------------------------------------ */
const dm401c = {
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
const f401 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm401 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; the halo variant strokes white BEHIND the glyph via         */
/* paint-order, never white fill + white stroke on the same text;      */
/* inside every string, < is &lt; and & is &amp; — the XML law)        */
/* ------------------------------------------------------------------ */
const dm401Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm401c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f401}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm401Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm401c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f401}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm401c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm401Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm401c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm401Dot = (x: number, y: number, color = dm401c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm401Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrow with its own head at the far end (both = a head at the near end too) */
const dm401Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm401c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const head = (x: number, y: number, dx: number, dy: number): string => {
    const bx = x - 9 * dx, by = y - 9 * dy
    const px = -dy, py = dx
    return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${(bx + 3.4 * px).toFixed(1)},${(by + 3.4 * py).toFixed(1)} ${(bx - 3.4 * px).toFixed(1)},${(by - 3.4 * py).toFixed(1)}" fill="${color}"/>`
  }
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm401Line(sx, sy, ex, ey, color, w, dash) + head(x2, y2, ux, uy) +
    (both ? head(x1, y1, -ux, -uy) : '')
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                        */
const dm401Badge = (x: number, y: number, s: string, ring = dm401c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm401c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f401}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** smooth curve through points — Catmull-Rom rendered as cubic beziers */
const dm401Smooth = (
  pts: Array<[number, number]>, color = dm401c.teal, w = 2.2, dash = '',
): string => {
  if (pts.length < 2) return ''
  const f = (n: number): string => n.toFixed(1)
  let d = `M ${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(pts.length - 1, i + 2)]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${f(c1x)} ${f(c1y)}, ${f(c2x)} ${f(c2y)}, ${f(p2[0])} ${f(p2[1])}`
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm401Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the pigeonhole machine: 13 objects (the hopper)     */
/* pushed by the placement function f into 12 boxes (the months),     */
/* box 12 holding two — the collision — with the census strip and     */
/* the proof-by-contradiction panel beneath                            */
/* ------------------------------------------------------------------ */
const dm401F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm401Txt(380, 18, 'THE PIGEONHOLE MACHINE — 13 OBJECTS INTO 12 BOXES FORCES A COLLISION', 12.5, dm401c.ink, 'middle', '700'))
  // the hopper — the objects
  parts.push(dm401Rect(36, 44, 190, 150, dm401c.panel, 0.5, dm401c.sep, 1.6))
  parts.push(dm401Txt(131, 64, 'THE OBJECTS', 10.5, dm401c.tealInk, 'middle', '700'))
  parts.push(dm401Txt(131, 78, '13 people — n + 1 = 13', 9.5, dm401c.mid, 'middle', '600'))
  for (let i = 0; i < 13; i++) {
    const row = i < 7 ? 0 : 1
    const col = i < 7 ? i : i - 7
    parts.push(dm401Dot(64 + col * 23 + row * 11, 100 + row * 36, dm401c.teal, 5.5))
  }
  parts.push(dm401Txt(131, 178, '13 = 12 + 1', 10.5, dm401c.ink, 'middle', '700'))
  // the placement function
  parts.push(dm401Arrow(232, 120, 284, 120, dm401c.orange, 2.6))
  parts.push(dm401Txt(258, 104, 'f', 15, dm401c.orange, 'middle', '700'))
  parts.push(dm401Txt(258, 142, 'a placement', 8, dm401c.tealInk, 'middle'))
  parts.push(dm401Txt(258, 154, 'is a function', 8, dm401c.tealInk, 'middle'))
  // the boxes — 12 months, 6 × 2
  parts.push(dm401Txt(503, 46, 'THE BOXES — the 12 months', 10.5, dm401c.tealInk, 'middle', '700'))
  for (let b = 0; b < 12; b++) {
    const col = b % 6
    const row = Math.floor(b / 6)
    const bx = 292 + col * 72
    const by = 56 + row * 62
    const hot = b === 11
    parts.push(dm401Rect(bx, by, 62, 50, hot ? dm401c.panel2 : dm401c.white, hot ? 0.9 : 1, hot ? dm401c.amber : dm401c.tealInk, hot ? 2.6 : 1.8))
    parts.push(dm401Txt(bx + 31, by + 14, `${b + 1}`, 9.5, dm401c.mid, 'middle', '700'))
    if (!hot) parts.push(dm401Dot(bx + 31, by + 32, dm401c.teal, 6))
  }
  // the collision — two in box 12
  parts.push(dm401Dot(674, 150, dm401c.teal, 6))
  parts.push(dm401Dot(696, 150, dm401c.orange, 6))
  parts.push(dm401Txt(683, 186, 'the collision — two in box 12', 8.5, dm401c.amber, 'middle', '700'))
  // the basics census strip
  const chips: Array<[number, string, string]> = [
    [36, '13 people · 12 months', '→ two share a birth month'],
    [270, '4 socks · 3 colours', '→ a matching pair'],
    [504, '367 people · 366 days', '→ a shared birthday (Feb 29 counted)'],
  ]
  for (const [cx, l1, l2] of chips) {
    parts.push(dm401Rect(cx, 208, 222, 46, dm401c.panel, 0.7, dm401c.sep, 1.6))
    parts.push(dm401Txt(cx + 111, 226, l1, 10.5, dm401c.ink, 'middle', '700'))
    parts.push(dm401Txt(cx + 111, 242, l2, 9, dm401c.tealInk, 'middle'))
  }
  // the proof-by-contradiction panel
  parts.push(dm401Rect(36, 264, 688, 58, dm401c.panel, 0.8, dm401c.amber, 2))
  parts.push(dm401Txt(380, 286, 'THE PROOF BY CONTRADICTION (lesson 1.4’s engine): suppose every box holds at most one object;', 11, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(380, 304, 'then 12 boxes hold at most 12 objects — but 13 arrived. Impossible. Hence some box holds at least two.', 10.5, dm401c.ink, 'middle', '700'))
  // footnotes
  parts.push(dm401Txt(380, 342, 'the placement is a function from objects to boxes — 1.3’s ground; the proof is one contradiction — 1.4’s engine; and the statute never says WHICH box, WHICH pair — only that the collision exists', 8.02, dm401c.ink, 'middle'))
  parts.push(dm401Txt(380, 358, 'the room-sized census: 367 = 366 + 1 — 365 common days plus February 29, the leap day earning its own box; three socks of three colours dodge, the fourth cannot', 9.52, dm401c.tealInk, 'middle'))
  return dm401Svg(760, 376, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the generalized law as a card register: the hand    */
/* of 13 in four suit rows, the spades forced to 4 (k + 1 = 4), the    */
/* ceiling form ⌈N/n⌉ on the right, the register strip and the        */
/* tightness note beneath                                              */
/* ------------------------------------------------------------------ */
const dm401F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm401Txt(380, 18, 'THE GENERALIZED LAW — 13 CARDS AMONG 4 SUITS FORCE 4 OF A SUIT', 12.5, dm401c.ink, 'middle', '700'))
  // the law panel
  parts.push(dm401Rect(36, 44, 200, 152, dm401c.panel, 0.55, dm401c.sep, 1.6))
  parts.push(dm401Txt(136, 64, 'THE LAW', 11, dm401c.tealInk, 'middle', '700'))
  parts.push(dm401Txt(136, 84, 'kn + 1 objects', 12.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(136, 102, 'into n boxes', 12.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(136, 122, '→ some box holds ≥ k + 1', 11.5, dm401c.amber, 'middle', '700'))
  parts.push(dm401Rect(48, 138, 56, 24, dm401c.white, 1, dm401c.tealInk, 1.6))
  parts.push(dm401Txt(76, 154, 'k = 3', 10, dm401c.ink, 'middle', '700'))
  parts.push(dm401Rect(110, 138, 52, 24, dm401c.white, 1, dm401c.tealInk, 1.6))
  parts.push(dm401Txt(136, 154, 'n = 4', 10, dm401c.ink, 'middle', '700'))
  parts.push(dm401Rect(168, 138, 64, 24, dm401c.panel2, 0.9, dm401c.amber, 2))
  parts.push(dm401Txt(200, 154, 'kn + 1 = 13', 9.5, dm401c.ink, 'middle', '700'))
  // the hand — four suit rows
  parts.push(dm401Rect(246, 48, 268, 82, dm401c.panel2, 0.9, dm401c.amber, 2.4))
  parts.push(dm401Txt(372, 64, '♠ — 4 OF A SUIT (k + 1 = 4), THE FORCED SUIT', 10, dm401c.amber, 'middle', '700'))
  const spadeCards = ['A', '7', 'J', '3']
  for (let i = 0; i < 4; i++) {
    const cx = 302 + i * 54
    parts.push(dm401Rect(cx, 70, 46, 50, dm401c.white, 1, dm401c.ink, 1.8))
    parts.push(dm401Txt(cx + 23, 90, spadeCards[i], 12.5, dm401c.ink, 'middle', '700'))
    parts.push(dm401Txt(cx + 23, 112, '♠', 13, dm401c.ink, 'middle', '700'))
  }
  const suitRows: Array<{ top: number; glyph: string; color: string; name: string; cards: string[] }> = [
    { top: 150, glyph: '♥', color: dm401c.red, name: 'hearts', cards: ['K', '5', '9'] },
    { top: 224, glyph: '♦', color: dm401c.orange, name: 'diamonds', cards: ['Q', '2', '8'] },
    { top: 298, glyph: '♣', color: dm401c.tealInk, name: 'clubs', cards: ['10', '6', 'J'] },
  ]
  for (const r of suitRows) {
    parts.push(dm401Txt(296, r.top + 30, `${r.glyph} ${r.name}`, 9.5, dm401c.tealInk, 'end', '700'))
    for (let i = 0; i < r.cards.length; i++) {
      const cx = 302 + i * 54
      parts.push(dm401Rect(cx, r.top, 46, 56, dm401c.white, 1, r.color, 1.6))
      parts.push(dm401Txt(cx + 23, r.top + 22, r.cards[i], 12.5, dm401c.ink, 'middle', '700'))
      parts.push(dm401Txt(cx + 23, r.top + 44, r.glyph, 13, r.color, 'middle', '700'))
    }
    parts.push(dm401Txt(470, r.top + 30, '3 — below', 8.5, dm401c.mid, 'start'))
    parts.push(dm401Txt(470, r.top + 42, 'the ceiling', 8.5, dm401c.mid, 'start'))
  }
  // the ceiling panel
  parts.push(dm401Rect(556, 48, 168, 306, dm401c.white, 1, dm401c.tealInk, 1.8))
  parts.push(dm401Txt(640, 70, 'THE CEILING FORM', 11, dm401c.tealInk, 'middle', '700'))
  parts.push(dm401Txt(640, 84, 'the guaranteed load', 9, dm401c.mid, 'middle', '600'))
  parts.push(dm401Line(570, 94, 710, 94, dm401c.sep, 1.2))
  parts.push(dm401Txt(640, 118, '⌈N/n⌉', 15, dm401c.ink, 'middle', '700'))
  parts.push(dm401Line(570, 134, 710, 134, dm401c.sep, 1.2))
  parts.push(dm401Txt(640, 154, 'at N = 13, n = 4:', 9.5, dm401c.tealInk, 'middle'))
  parts.push(dm401Txt(640, 176, '⌈13/4⌉ = ⌈3.25⌉', 12, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(640, 198, '= 4', 16, dm401c.amber, 'middle', '700'))
  parts.push(dm401Txt(640, 222, 'the average load is', 9, dm401c.tealInk, 'middle'))
  parts.push(dm401Txt(640, 236, '3.25 — but box loads', 9, dm401c.tealInk, 'middle'))
  parts.push(dm401Txt(640, 250, 'are whole numbers,', 9, dm401c.tealInk, 'middle'))
  parts.push(dm401Txt(640, 264, 'so some box meets', 9, dm401c.tealInk, 'middle'))
  parts.push(dm401Txt(640, 278, 'the ceiling: 4', 9.5, dm401c.tealInk, 'middle', '700'))
  parts.push(dm401Line(570, 290, 710, 290, dm401c.sep, 1.2))
  parts.push(dm401Txt(640, 308, 'N cards among 4 suits', 9, dm401c.tealInk, 'middle'))
  parts.push(dm401Txt(640, 322, '→ ⌈N/4⌉ of a suit', 9.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(640, 338, 'guaranteed, always', 8.5, dm401c.mid, 'middle'))
  // the register strip
  parts.push(dm401Txt(36, 368, 'THE REGISTER — kn + 1 with n = 4 suits:', 10.5, dm401c.tealInk, 'start', '700'))
  const reg: Array<[number, string, boolean]> = [
    [36, '9 → 3 of a suit', false],
    [218, '13 → 4 of a suit', true],
    [400, '17 → 5 of a suit', false],
    [582, '25 → 7 of a suit', false],
  ]
  for (const [rx, s, hot] of reg) {
    parts.push(dm401Rect(rx, 378, 158, 28, hot ? dm401c.panel2 : dm401c.white, hot ? 0.9 : 1, hot ? dm401c.amber : dm401c.tealInk, hot ? 2.2 : 1.6))
    parts.push(dm401Txt(rx + 79, 396, s, 10.5, dm401c.ink, 'middle', '700'))
  }
  // the tightness note
  parts.push(dm401Rect(36, 416, 688, 30, dm401c.red, 0.06, dm401c.red, 1.2))
  parts.push(dm401Txt(380, 435, '12 cards can sit 3 · 3 · 3 · 3 — no suit forced to 4 — the + 1 in kn + 1 is the whole magic', 10, dm401c.ink, 'middle', '700'))
  // footnotes
  parts.push(dm401Txt(380, 462, 'the law is the average made honest: 13 cards over 4 suits average 3.25, and a box holding a whole number of cards meets the ceiling — the guarantee is the CEILING of the average, never the floor', 8.0, dm401c.ink, 'middle'))
  parts.push(dm401Txt(380, 478, 'the hinge of section four is here already: five edges into two colour boxes force three of one colour — the same law with k = 2, n = 2, the argument that closes Ramsey R(3,3) = 6', 8.88, dm401c.tealInk, 'middle'))
  return dm401Svg(760, 490, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the odd-part write ladder: each number 1..8 as     */
/* odd × 2ʲ on the left, the four odd-part boxes on the right, the    */
/* pair 3 and 6 sharing box 3 ringed (3 | 6), the pigeonhole panel     */
/* beneath                                                             */
/* ------------------------------------------------------------------ */
const dm401F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm401Txt(380, 16, 'THE ODD-PART WRITE — k = odd × 2ʲ, THE KEY TO THE DIVISIBILITY THEOREM', 12.5, dm401c.ink, 'middle', '700'))
  const writes = ['1 = 1 × 2⁰', '2 = 1 × 2¹', '3 = 3 × 2⁰', '4 = 1 × 2²', '5 = 5 × 2⁰', '6 = 3 × 2¹', '7 = 7 × 2⁰', '8 = 1 × 2³']
  const oddPart = [1, 1, 3, 1, 5, 3, 7, 1]
  const ly = (i: number): number => 52 + i * 36
  parts.push(dm401Txt(120, 40, 'EACH NUMBER WRITES AS odd × 2ʲ', 10, dm401c.tealInk, 'middle', '700'))
  // the four odd-part boxes
  const boxX = [300, 412, 524, 636]
  const boxHead = ['odd part 1', 'odd part 3', 'odd part 5', 'odd part 7']
  const members: number[][] = [[1, 2, 4, 8], [3, 6], [5], [7]]
  for (let b = 0; b < 4; b++) {
    parts.push(dm401Rect(boxX[b], 52, 104, 280, dm401c.panel, 0.35, dm401c.sep, 1.4))
    parts.push(dm401Txt(boxX[b] + 52, 46, boxHead[b], 10, dm401c.tealInk, 'middle', '700'))
    for (let m = 0; m < members[b].length; m++) {
      const v = members[b][m]
      parts.push(dm401Rect(boxX[b] + 8, 60 + m * 32, 88, 26, dm401c.white, 1, dm401c.tealInk, 1.6))
      parts.push(dm401Txt(boxX[b] + 52, 60 + m * 32 + 18, `${v}`, 11.5, dm401c.ink, 'middle', '700'))
      // the faint dashed link from the left ladder
      parts.push(dm401Line(188, ly(v - 1) + 14, boxX[b] + 6, 60 + m * 32 + 13, dm401c.faint, 1, '3 4'))
    }
  }
  // the ladder chips (drawn after the links so they sit on top)
  for (let i = 0; i < 8; i++) {
    parts.push(dm401Rect(36, ly(i), 150, 28, dm401c.white, 1, dm401c.tealInk, 1.6))
    parts.push(dm401Txt(111, ly(i) + 18.5, writes[i], 11, dm401c.ink, 'middle', '700'))
  }
  // the shared box — 3 and 6 ringed
  parts.push(dm401Rect(404, 54, 108, 72, 'none', 0, dm401c.amber, 2.2, '5 4'))
  parts.push(dm401Txt(464, 146, '3 | 6', 12, dm401c.amber, 'middle', '700'))
  parts.push(dm401Txt(464, 162, 'quotient 2', 9, dm401c.mid, 'middle', '700'))
  parts.push(dm401Txt(352, 200, '1 divides 2, 4 and 8', 8.5, dm401c.mid, 'middle', '700'))
  // the pigeonhole panel
  parts.push(dm401Rect(36, 348, 704, 56, dm401c.panel, 0.8, dm401c.amber, 2))
  parts.push(dm401Txt(388, 370, 'THE PIGEONHOLE: for {1..8} the odd parts are exactly 1, 3, 5, 7 — four boxes (n = 4)', 10.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(388, 390, 'any 5 chosen → two share an odd part → the smaller divides the larger (quotient a power of two)', 10.5, dm401c.ink, 'middle', '700'))
  // footnotes
  parts.push(dm401Txt(380, 424, 'why divisibility follows: a = m · 2ʲ and b = m · 2ⁱ with j &lt; i — then b is a times a power of two, so a divides b: the shared odd part IS the divisibility', 10.5, dm401c.ink, 'middle'))
  parts.push(dm401Txt(380, 440, 'the writes are unique — strip the factors of 2 and an odd number must remain (unique factorization, Advanced Algebra’s ground);', 8.0, dm401c.tealInk, 'middle'))
  parts.push(dm401Txt(380, 451.2, '{5, 6, 7, 8} writes odd parts 5, 3, 7, 1 — four numbers, four different boxes, the dodge at its ceiling', 8.0, dm401c.tealInk, 'middle'))
  return dm401Svg(760, 466, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the divisibility board at n = 3: the six tiles    */
/* with the chosen 4 ({2, 3, 5, 6}) highlighted, the pair 2 | 6 ringed, */
/* the exhaustive witness strip of all C(6,4) = 15 selections below    */
/* ------------------------------------------------------------------ */
const dm401F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm401Txt(380, 18, 'THE DIVISIBILITY BOARD — ANY 4 FROM {1..6} CONTAIN A DIVISIBLE PAIR (n = 3)', 12.5, dm401c.ink, 'middle', '700'))
  const chosen = [false, true, true, false, true, true]
  for (let i = 0; i < 6; i++) {
    const tx = 74 + i * 102
    parts.push(dm401Rect(tx, 44, 84, 60, chosen[i] ? dm401c.teal : dm401c.white, chosen[i] ? 0.14 : 1, dm401c.tealInk, chosen[i] ? 2.4 : 1.6))
    parts.push(dm401Txt(tx + 42, 82, `${i + 1}`, 17, dm401c.ink, 'middle', '700'))
  }
  parts.push(dm401Txt(380, 122, 'the chosen 4: {2, 3, 5, 6} — highlighted; {4, 5, 6} would dodge with only 3', 10, dm401c.tealInk, 'middle', '700'))
  parts.push(dm401Rect(171, 39, 90, 70, 'none', 0, dm401c.amber, 2.4, '6 4'))
  parts.push(dm401Rect(579, 39, 90, 70, 'none', 0, dm401c.amber, 2.4, '6 4'))
  parts.push(dm401Txt(380, 142, '2 | 6 — the divisible pair, ringed', 10.5, dm401c.amber, 'middle', '700'))
  // the exhaustive witness strip
  parts.push(dm401Txt(36, 172, 'THE EXHAUSTIVE WITNESS — all C(6,4) = 15 selections, each with a divisible pair found:', 10.5, dm401c.tealInk, 'start', '700'))
  const sels: Array<[string, string]> = [
    ['1234', '1|2'], ['1235', '1|2'], ['1236', '1|2'], ['1245', '1|2'], ['1246', '1|2'],
    ['1256', '1|2'], ['1345', '1|3'], ['1346', '1|3'], ['1356', '1|3'], ['1456', '1|4'],
    ['2345', '2|4'], ['2346', '2|4'], ['2356', '2|6'], ['2456', '2|4'], ['3456', '3|6'],
  ]
  for (let k = 0; k < 15; k++) {
    const col = k % 5
    const row = Math.floor(k / 5)
    const cx = 40 + col * 140
    const cy = 182 + row * 34
    parts.push(dm401Rect(cx, cy, 132, 28, dm401c.white, 1, dm401c.tealInk, 1.5))
    parts.push(dm401Txt(cx + 44, cy + 18.5, sels[k][0], 10, dm401c.ink, 'middle', '700'))
    parts.push(dm401Txt(cx + 94, cy + 18.5, `→ ${sels[k][1]}`, 10, dm401c.amber, 'middle', '700'))
  }
  // the n = 4 panel
  parts.push(dm401Rect(36, 292, 688, 48, dm401c.panel, 0.8, dm401c.amber, 2))
  parts.push(dm401Txt(380, 312, 'AND AT n = 4: any 5 from {1..8} — C(8,5) = 56 selections, every one caught (the pin engine ran them all)', 10.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(380, 330, 'the dodge ceiling: {4, 5, 6} (n = 3) and {5, 6, 7, 8} (n = 4) dodge with n numbers — the n + 1st always lands', 10, dm401c.tealInk, 'middle'))
  // footnotes
  parts.push(dm401Txt(380, 356, 'every chip is a conviction: 15 selections at n = 3, 56 at n = 4 — not a lucky streak but a structural fact, the odd-part write of Figure F3 underneath', 10.5, dm401c.ink, 'middle'))
  parts.push(dm401Txt(380, 372, 'the board generalizes verbatim: replace {1..6} by {1..2n} and the chosen 4 by any n + 1 — the same boxes (the odd parts), the same crash', 10.5, dm401c.tealInk, 'middle'))
  return dm401Svg(760, 388, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the unit square: 4 quadrants of side 1/2 as the    */
/* boxes, 5 points as the objects, the bottom-left pair measured at   */
/* d = 0.4, the zoomed quadrant with its diagonal √2/2 = 0.7071068    */
/* ------------------------------------------------------------------ */
const dm401F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm401Txt(380, 18, 'THE UNIT SQUARE — 5 POINTS, 4 QUADRANTS, A PAIR WITHIN √2/2 = 0.7071068', 12.5, dm401c.ink, 'middle', '700'))
  const S = 250
  const px = (u: number): number => 60 + u * S
  const py = (v: number): number => 306 - v * S
  parts.push(dm401Rect(60, 56, S, S, dm401c.white, 1, dm401c.green, 2.4))
  parts.push(dm401Line(px(0.5), py(0), px(0.5), py(1), dm401c.faint, 1.4, '6 5'))
  parts.push(dm401Line(px(0), py(0.5), px(1), py(0.5), dm401c.faint, 1.4, '6 5'))
  parts.push(dm401Txt(185, 46, 'the unit square — side 1', 9.5, dm401c.mid, 'middle', '600'))
  parts.push(dm401Txt(122, 72, 'top-left: side 1/2', 8, dm401c.mid, 'middle'))
  parts.push(dm401Txt(248, 72, 'top-right: side 1/2', 8, dm401c.mid, 'middle'))
  parts.push(dm401Txt(122, 296, 'bottom-left: side 1/2', 8, dm401c.mid, 'middle'))
  parts.push(dm401Txt(248, 296, 'bottom-right: side 1/2', 8, dm401c.mid, 'middle'))
  const pts: Array<[number, number]> = [[0.25, 0.85], [0.75, 0.90], [0.85, 0.20], [0.10, 0.15], [0.42, 0.39]]
  parts.push(dm401Line(px(0.10), py(0.15), px(0.42), py(0.39), dm401c.amber, 2.2, '6 4'))
  for (let i = 0; i < 5; i++) {
    const hot = i >= 3
    parts.push(dm401Dot(px(pts[i][0]), py(pts[i][1]), hot ? dm401c.orange : dm401c.teal, hot ? 6.5 : 5))
  }
  parts.push(dm401Halo(158, 262, 'd = 0.4 ≤ 0.7071068', 10.5, dm401c.amber, 'middle', '700'))
  // the zoomed quadrant
  parts.push(dm401Rect(420, 64, 124, 124, dm401c.panel, 0.4, dm401c.tealInk, 1.8))
  parts.push(dm401Line(420, 188, 544, 64, dm401c.amber, 2.2, '6 4'))
  parts.push(dm401Dot(420, 188, dm401c.teal, 5))
  parts.push(dm401Dot(544, 64, dm401c.teal, 5))
  parts.push(dm401Txt(482, 56, 'THE WORST CASE — ZOOMED', 10, dm401c.tealInk, 'middle', '700'))
  parts.push(dm401Txt(414, 206, '(0, 0)', 9, dm401c.mid, 'start'))
  parts.push(dm401Txt(550, 70, '(1/2, 1/2)', 9, dm401c.mid, 'end'))
  parts.push(dm401Txt(482, 216, 'the diagonal of a', 9, dm401c.tealInk, 'middle'))
  parts.push(dm401Txt(482, 230, 'side-1/2 square:', 9, dm401c.tealInk, 'middle'))
  parts.push(dm401Txt(482, 252, '√((1/2)² + (1/2)²) = √2/2', 10.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(482, 274, '= 0.7071068', 13, dm401c.amber, 'middle', '700'))
  // the census badge
  parts.push(dm401Badge(658, 96, '5', dm401c.amber))
  parts.push(dm401Txt(658, 126, 'points — n + 1', 9.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(658, 144, 'into n = 4 quadrants', 9.5, dm401c.tealInk, 'middle'))
  parts.push(dm401Txt(658, 162, '→ two share one', 9.5, dm401c.tealInk, 'middle', '700'))
  // the argument panel
  parts.push(dm401Rect(36, 324, 688, 46, dm401c.panel, 0.8, dm401c.amber, 2))
  parts.push(dm401Txt(380, 344, 'THE ARGUMENT: 5 points into 4 quadrants → two share one → both lie in a side-1/2 square → their distance ≤ its diagonal √2/2 = 0.7071068', 10.29, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(380, 362, 'existence only — WHICH pair is never named; this configuration measures 0.4, comfortably inside the ceiling', 10, dm401c.tealInk, 'middle'))
  // footnotes
  parts.push(dm401Txt(380, 388, 'the quadrant cut is the DEPTH move: the boxes are designed, not given — the principle never names your boxes for you, and half the craft is choosing them', 10.02, dm401c.ink, 'middle'))
  parts.push(dm401Txt(380, 404, 'the same cut prices bigger boards: divide the square into a 3 × 3 grid of side-1/3 squares and 10 points force two within the diagonal √2/3 = 0.4714045', 10.5, dm401c.tealInk, 'middle'))
  return dm401Svg(760, 420, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — K₆ with a 2-colouring (teal friends, red           */
/* strangers), the monochromatic triangle 1·3·5 drawn thick, the      */
/* fixed-vertex argument panel in the middle, the K₅ pentagon escape   */
/* inset on the right                                                  */
/* ------------------------------------------------------------------ */
const dm401F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm401Txt(380, 18, 'FRIENDSHIP AND STRANGENESS — R(3,3) = 6: K₆ FORCES, K₅ ESCAPES', 12.5, dm401c.ink, 'middle', '700'))
  const cx = 168, cy = 218, r = 112
  const vx: number[] = [], vy: number[] = []
  for (let i = 0; i < 6; i++) {
    const a = ((-90 + i * 60) * Math.PI) / 180
    vx.push(cx + r * Math.cos(a))
    vy.push(cy + r * Math.sin(a))
  }
  parts.push(dm401Line(36, 50, 58, 50, dm401c.teal, 3))
  parts.push(dm401Txt(64, 54, 'teal = friends', 9, dm401c.tealInk, 'start', '700'))
  parts.push(dm401Line(36, 68, 58, 68, dm401c.red, 3))
  parts.push(dm401Txt(64, 72, 'red = strangers', 9, dm401c.red, 'start', '700'))
  const redE: Array<[number, number]> = [[0, 1], [0, 3], [0, 5], [1, 2], [1, 4], [2, 3], [2, 5], [3, 4], [4, 5]]
  for (const [a, b] of redE) parts.push(dm401Line(vx[a], vy[a], vx[b], vy[b], dm401c.red, 2))
  parts.push(dm401Line(vx[1], vy[1], vx[3], vy[3], dm401c.teal, 2.2))
  parts.push(dm401Line(vx[3], vy[3], vx[5], vy[5], dm401c.teal, 2.2))
  parts.push(dm401Line(vx[1], vy[1], vx[5], vy[5], dm401c.teal, 2.2))
  parts.push(dm401Line(vx[0], vy[0], vx[2], vy[2], dm401c.teal, 4.6))
  parts.push(dm401Line(vx[2], vy[2], vx[4], vy[4], dm401c.teal, 4.6))
  parts.push(dm401Line(vx[4], vy[4], vx[0], vy[0], dm401c.teal, 4.6))
  for (let i = 0; i < 6; i++) {
    const hot = i === 0 || i === 2 || i === 4
    if (hot) parts.push(dm401Dot(vx[i], vy[i], dm401c.amber, 10))
    parts.push(dm401Dot(vx[i], vy[i], hot ? dm401c.tealInk : dm401c.teal, 5.5))
  }
  const lx = [0, 12, 12, 0, -12, -12]
  const lo = [-12, 0, 6, 20, 6, 0]
  for (let i = 0; i < 6; i++) parts.push(dm401Txt(vx[i] + lx[i], vy[i] + lo[i], `${i + 1}`, 11, dm401c.ink, 'middle', '700'))
  parts.push(dm401Halo(168, 222, 'the teal triangle: 1 · 3 · 5', 11, dm401c.tealInk, 'middle', '700'))
  parts.push(dm401Txt(168, 362, 'even the balanced colouring hides TWO teal triangles — 1·3·5 and 2·4·6', 10, dm401c.ink, 'middle', '700'))
  // the fixed-vertex argument panel
  parts.push(dm401Rect(340, 44, 190, 316, dm401c.panel, 0.5, dm401c.sep, 1.6))
  parts.push(dm401Txt(435, 66, 'THE ARGUMENT', 11, dm401c.tealInk, 'middle', '700'))
  parts.push(dm401Line(352, 76, 518, 76, dm401c.sep, 1.2))
  const arg: Array<[string, boolean]> = [
    ['FIX PERSON 1 — five', false], ['edges leave person 1,', false], ['into two colour boxes.', false],
    ['5 = 2·2 + 1 →', true], ['three share a colour.', false],
  ]
  let ay = 94
  for (const [s, hot] of arg) {
    parts.push(dm401Txt(435, ay, s, 9.5, hot ? dm401c.amber : dm401c.ink, 'middle', hot ? '700' : '600'))
    ay += 17
  }
  parts.push(dm401Line(352, 178, 518, 178, dm401c.sep, 1.2))
  const arg2 = [
    'Say teal: to 2, 3, 4.', 'Take those three:', 'either some edge among', 'them is teal — closing',
    'a teal triangle with 1 —', 'or all three edges are', 'red — a red triangle', 'among 2, 3, 4.',
  ]
  ay = 196
  for (const s of arg2) {
    parts.push(dm401Txt(435, ay, s, 9.5, dm401c.ink, 'middle', '600'))
    ay += 17
  }
  parts.push(dm401Line(352, 326, 518, 326, dm401c.sep, 1.2))
  parts.push(dm401Txt(435, 346, 'No third outcome.', 10, dm401c.amber, 'middle', '700'))
  // the K₅ escape inset
  const qx = 640, qy = 218, qr = 78
  const wx: number[] = [], wy: number[] = []
  for (let i = 0; i < 5; i++) {
    const a = ((-90 + i * 72) * Math.PI) / 180
    wx.push(qx + qr * Math.cos(a))
    wy.push(qy + qr * Math.sin(a))
  }
  parts.push(dm401Txt(640, 104, 'K₅ — THE ESCAPE', 11, dm401c.amber, 'middle', '700'))
  const diag: Array<[number, number]> = [[0, 2], [0, 3], [1, 3], [1, 4], [2, 4]]
  const cyc: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]
  for (const [a, b] of diag) parts.push(dm401Line(wx[a], wy[a], wx[b], wy[b], dm401c.red, 2))
  for (const [a, b] of cyc) parts.push(dm401Line(wx[a], wy[a], wx[b], wy[b], dm401c.teal, 2.6))
  for (let i = 0; i < 5; i++) {
    parts.push(dm401Dot(wx[i], wy[i], dm401c.white, 6.5))
    parts.push(dm401Dot(wx[i], wy[i], dm401c.tealInk, 4))
  }
  parts.push(dm401Txt(wx[0], wy[0] - 12, '1', 10, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(wx[1] + 12, wy[1] - 4, '2', 10, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(wx[2] + 10, wy[2] + 10, '3', 10, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(wx[3] - 10, wy[3] + 10, '4', 10, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(wx[4] - 12, wy[4] - 4, '5', 10, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(640, 316, 'the rim teal, the diagonals', 9, dm401c.tealInk, 'middle'))
  parts.push(dm401Txt(640, 330, 'red — every triple mixes', 9, dm401c.tealInk, 'middle'))
  parts.push(dm401Txt(640, 352, 'so R(3,3) &gt; 5', 11, dm401c.amber, 'middle', '700'))
  // footnotes
  parts.push(dm401Txt(380, 386, 'the pin engine checked every 2-colouring of K₆ — 2¹⁵ = 32768 — and every one holds a monochromatic triangle; K₅ has 2¹⁰ = 1024 colourings and the pentagon among them escapes', 8.65, dm401c.ink, 'middle'))
  parts.push(dm401Txt(380, 402, 'the hinge is the generalized law at k = 2, n = 2: five edges into two colour boxes force three of one colour — the same kn + 1 that forced 4 of a suit', 10.5, dm401c.ink, 'middle'))
  parts.push(dm401Txt(380, 418, 'the deeper Ramsey ground — R(3,4), R(4,4), the probabilistic bounds — belongs to the Combinatorics book, named forward at the door', 10.5, dm401c.tealInk, 'middle'))
  return dm401Svg(760, 432, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the birthday complement curve: P(shared) computed  */
/* for every room size 1..50, the even line 0.5, the crossing band    */
/* between 22 (0.4756953, below) and 23 (0.5072972, above)            */
/* ------------------------------------------------------------------ */
const dm401F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm401Txt(380, 18, 'THE BIRTHDAY CENSUS — P(SHARED) CROSSES 0.5 BETWEEN 22 AND 23 PEOPLE', 12.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(380, 38, 'P(shared) = 1 − the falling product, computed for every room size n from 1 to 50', 10, dm401c.tealInk, 'middle'))
  const px = (n: number): number => 70 + ((n - 1) * 660) / 49
  const py = (p: number): number => 320 - p * 264
  const pshare = (n: number): number => {
    let p = 1
    for (let k = 0; k < n; k++) p *= (365 - k) / 365
    return 1 - p
  }
  for (const g of [0.25, 0.5, 0.75]) {
    parts.push(dm401Line(70, py(g), 730, py(g), dm401c.faint, 1.1, '4 5'))
    parts.push(dm401Txt(62, py(g) + 3.5, g.toFixed(2), 9, dm401c.mid, 'end'))
  }
  parts.push(dm401Line(70, py(0.5), 730, py(0.5), dm401c.amber, 2, '7 5'))
  parts.push(dm401Txt(76, py(0.5) - 8, 'the even line 0.5', 10, dm401c.amber, 'start', '700'))
  parts.push(dm401Rect(px(22), 56, px(23) - px(22), 264, dm401c.sep, 0.45, dm401c.sep, 0.6))
  const pts: Array<[number, number]> = []
  for (let n = 1; n <= 50; n++) pts.push([px(n), py(pshare(n))])
  parts.push(dm401Smooth(pts, dm401c.teal, 2.6))
  parts.push(dm401Line(70, 320, 730, 320, dm401c.green, 2.2))
  for (const n of [10, 20, 30, 40, 50]) parts.push(dm401Txt(px(n), 338, `${n}`, 9, dm401c.mid, 'middle'))
  parts.push(dm401Txt(64, 338, 'people', 9, dm401c.mid, 'end'))
  parts.push(dm401Dot(px(10), py(pshare(10)), dm401c.teal, 4))
  parts.push(dm401Txt(px(10), 306, '10 → 0.1169482', 9, dm401c.tealInk, 'middle', '700'))
  parts.push(dm401Dot(px(30), py(pshare(30)), dm401c.teal, 4.5))
  parts.push(dm401Txt(px(30), 128, '30 → 0.7063162', 9, dm401c.tealInk, 'middle', '700'))
  parts.push(dm401Dot(px(50), py(pshare(50)), dm401c.teal, 4))
  parts.push(dm401Txt(px(50) - 4, 56, '50 → 0.9703736', 9, dm401c.tealInk, 'end', '700'))
  parts.push(dm401Line(px(22), 320, px(22), py(pshare(22)), dm401c.red, 1.3, '4 4'))
  parts.push(dm401Line(px(23), 320, px(23), py(pshare(23)), dm401c.amber, 1.3, '4 4'))
  parts.push(dm401Dot(px(22), py(pshare(22)), dm401c.red, 5.5))
  parts.push(dm401Dot(px(23), py(pshare(23)), dm401c.amber, 6.5))
  parts.push(dm401Halo(px(22) - 10, 212, '22 → 0.4756953', 10.5, dm401c.red, 'end', '700'))
  parts.push(dm401Halo(px(23) + 10, 174, '23 → 0.5072972', 10.5, dm401c.amber, 'start', '700'))
  parts.push(dm401Rect(96, 84, 226, 48, dm401c.panel, 0.85, dm401c.sep, 1.6))
  parts.push(dm401Txt(209, 104, 'THE CROSSING: 22 stays under (0.4756953),', 10, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(209, 122, '23 clears (0.5072972) — just past even', 10, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(380, 362, 'the complement method: P(shared) = 1 − P(no shared); the product falls as each new person must dodge every earlier birthday — 365, 364, ⋯, 343 at n = 23', 10.09, dm401c.ink, 'middle'))
  parts.push(dm401Txt(380, 378, 'why 23 and not 183: the census asks about PAIRS — C(23,2) = 253 pairs, each a 1-in-365 shot; the even crossing arrives where the pairs pile up', 10.5, dm401c.ink, 'middle'))
  parts.push(dm401Txt(380, 394, 'the 90% crossing needs 41 people (0.9031516) — the register the exam shape quotes; at 50 people the shared birthday is 0.9703736 likely', 10.5, dm401c.tealInk, 'middle'))
  return dm401Svg(760, 408, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the principle census table-figure: four panels     */
/* (the basics census, the generalized law, the divisibility          */
/* theorem, geometry and friendship), the birthday likelihood         */
/* register as chips beneath — every pinned witness, one wall         */
/* ------------------------------------------------------------------ */
const dm401F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm401Txt(380, 18, 'THE PRINCIPLE CENSUS — EVERY PINNED WITNESS AND ITS GUARANTEE', 13, dm401c.ink, 'middle', '700'))
  const px = [30, 218, 406, 594]
  const head = ['THE BASICS CENSUS', 'THE GENERALIZED LAW', 'THE DIVISIBILITY THEOREM', 'GEOMETRY AND FRIENDSHIP']
  const badge = ['13', '4', 'n+1', '6']
  const rings = [dm401c.amber, dm401c.teal, dm401c.orange, dm401c.green]
  const l1: string[][] = [
    ['13 people · 12 months', '4 socks · 3 colours', '367 people · 366 days'],
    ['kn + 1 into n boxes', '→ some box holds ≥ k + 1', '13 cards · 4 suits'],
    ['any n + 1 from {1..2n}', '→ a divisible pair', 'the key: k = odd × 2ʲ'],
    ['5 points in the unit square', '→ two within √2/2 = 0.7071068', 'every 2-colouring of K₆'],
  ]
  const l2: string[][] = [
    ['→ two share a birth month', '→ a matching pair', '→ a shared birthday (Feb 29)'],
    ['→ 4 of a suit (k + 1 = 4)', '⌈13/4⌉ = 4 — the ceiling', '9 → 3 · 17 → 5 · 25 → 7'],
    ['n = 3: any 4 from {1..6}', 'n = 4: any 5 from {1..8}', 'the dodge: n numbers sit apart'],
    ['→ a monochromatic triangle', 'K₅ escapes — R(3,3) = 6', 'the hinge: 5 = 2·2 + 1 edges'],
  ]
  const verdict = ['n + 1 into n → the collision', 'the ceiling of the average', 'n odd-part boxes', 'designed boxes']
  for (let i = 0; i < 4; i++) {
    const cx = px[i] + 88
    parts.push(dm401Rect(px[i], 44, 176, 252, i === 2 ? dm401c.panel2 : dm401c.panel, 0.45, dm401c.sep, 1.4))
    parts.push(dm401Txt(cx, 64, head[i], 10, dm401c.tealInk, 'middle', '700'))
    parts.push(dm401Badge(cx, 98, badge[i], rings[i]))
    for (let j = 0; j < 3; j++) {
      parts.push(dm401Txt(cx, 130 + j * 18, l1[i][j], 9, dm401c.ink, 'middle', j === 0 ? '700' : '600'))
    }
    parts.push(dm401Line(px[i] + 18, 192, px[i] + 158, 192, dm401c.sep, 1.2))
    for (let j = 0; j < 3; j++) {
      parts.push(dm401Txt(cx, 210 + j * 18, l2[i][j], 9, j === 0 ? dm401c.tealInk : dm401c.ink, 'middle', j === 2 ? '600' : '600'))
    }
    parts.push(dm401Txt(cx, 278, verdict[i], 9.5, dm401c.amber, 'middle', '700'))
  }
  parts.push(dm401Txt(36, 322, 'THE BIRTHDAY CENSUS — the likelihood register (not a guarantee — a probability):', 10, dm401c.tealInk, 'start', '700'))
  const reg = ['10 → 0.1169482', '20 → 0.4114384', '22 → 0.4756953', '23 → 0.5072972', '30 → 0.7063162', '50 → 0.9703736']
  for (let k = 0; k < 6; k++) {
    const hot = k === 3
    parts.push(dm401Rect(36 + k * 114, 332, 108, 28, hot ? dm401c.panel2 : dm401c.white, hot ? 0.9 : 1, hot ? dm401c.amber : dm401c.tealInk, hot ? 2.2 : 1.5))
    parts.push(dm401Txt(36 + k * 114 + 54, 350, reg[k], 9.5, dm401c.ink, 'middle', '700'))
  }
  parts.push(dm401Txt(380, 382.1, 'read the census top to bottom: the guarantee column (13 people, 4 socks, 367 people, 13 cards, any n + 1 numbers, 5 points,', 8.0, dm401c.ink, 'middle'),
  dm401Txt(380, 392.6, '6 people) and the likelihood register (the birthday chips) — two genres of answer: CERTAINTY and PROBABILITY', 8.0, dm401c.ink, 'middle'))
  parts.push(dm401Txt(380, 406, 'the birthday census is the one witness that is not a guarantee — 23 people make the shared birthday better-than-even (0.5072972), never certain; 367 people are the certainty', 9.06, dm401c.tealInk, 'middle'))
  return dm401Svg(760, 414, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a divisible pair found: the chosen 5          */
/* {3, 4, 6, 7, 8} from {1..8} written as odd × 2ʲ, the pair 3 and 6 */
/* sharing odd part 3, ringed — 3 | 6, quotient 2                      */
/* ------------------------------------------------------------------ */
const dm401S1 = (): string => {
  const parts: string[] = []
  parts.push(dm401Txt(380, 16, 'S1 — A DIVISIBLE PAIR FOUND: {3, 4, 6, 7, 8} FROM {1..8}', 12.5, dm401c.ink, 'middle', '700'))
  const chosen = [false, false, true, true, false, true, true, true]
  for (let i = 0; i < 8; i++) {
    const tx = 46 + i * 86
    parts.push(dm401Rect(tx, 32, 64, 50, chosen[i] ? dm401c.teal : dm401c.white, chosen[i] ? 0.14 : 1, dm401c.tealInk, chosen[i] ? 2.4 : 1.6))
    parts.push(dm401Txt(tx + 32, 65, `${i + 1}`, 16, dm401c.ink, 'middle', '700'))
  }
  parts.push(dm401Txt(380, 104, 'chosen 5 — any 5 from {1..8} is caught', 10, dm401c.tealInk, 'middle', '700'))
  const boxes: Array<{ x: number; head: string; chips: string[] }> = [
    { x: 40, head: 'odd part 1', chips: ['4 = 1 × 2²', '8 = 1 × 2³'] },
    { x: 218, head: 'odd part 3', chips: ['3 = 3 × 2⁰', '6 = 3 × 2¹'] },
    { x: 396, head: 'odd part 5', chips: ['5 = 5 × 2⁰'] },
    { x: 574, head: 'odd part 7', chips: ['7 = 7 × 2⁰'] },
  ]
  for (const b of boxes) {
    parts.push(dm401Rect(b.x, 116, 172, 92, dm401c.panel, 0.35, dm401c.sep, 1.4))
    parts.push(dm401Txt(b.x + 86, 112, b.head, 10, dm401c.tealInk, 'middle', '700'))
    for (let m = 0; m < b.chips.length; m++) {
      parts.push(dm401Rect(b.x + 8, 124 + m * 30, 156, 24, dm401c.white, 1, dm401c.tealInk, 1.6))
      parts.push(dm401Txt(b.x + 86, 124 + m * 30 + 17, b.chips[m], 10.5, dm401c.ink, 'middle', '700'))
    }
  }
  parts.push(dm401Rect(222, 119, 164, 66, 'none', 0, dm401c.amber, 2.2, '5 4'))
  parts.push(dm401Txt(304, 200, '3 | 6 — quotient 2', 10.5, dm401c.amber, 'middle', '700'))
  parts.push(dm401Rect(36, 226, 688, 40, dm401c.panel, 0.8, dm401c.amber, 2))
  parts.push(dm401Txt(380, 242, 'THE CENSUS: 5 chosen numbers into 4 odd-part boxes → two share → 3 = 3 × 2⁰ divides 6 = 3 × 2¹', 10.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(380, 260, 'C(8,5) = 56 selections from {1..8}, every one caught — the pin engine ran them all', 10, dm401c.tealInk, 'middle'))
  parts.push(dm401Txt(380, 290, 'the box census names the pair without scanning the C(5,2) = 10 candidate pairs — designing the boxes IS the work', 10.5, dm401c.ink, 'middle'))
  return dm401Svg(760, 306, 'Solved on the figure: the divisible pair in the chosen five 3, 4, 6, 7, 8 found by the odd-part write — 3 and 6 share odd part 3, so 3 divides 6 with quotient 2', 'A solution figure in two registers. The top register shows eight tiles holding 1 through 8, the chosen five 3, 4, 6, 7 and 8 highlighted. The middle register shows four boxes labelled odd part 1, odd part 3, odd part 5 and odd part 7, holding the chosen numbers with their writes: 4 = 1 times 2 squared and 8 = 1 times 2 cubed in box 1; 3 = 3 times 2 to the 0 and 6 = 3 times 2 to the 1 in box 3, ringed in amber with the verdict 3 divides 6, quotient 2; 5 and 7 alone in their boxes. A census panel reads the five chosen numbers into four boxes with two sharing, and a footnote notes all 56 selections caught.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a quadrant pair measured: 5 points in the      */
/* unit square, the bottom-left pair joined and measured at           */
/* d = 0.4186884, checked against the guarantee √2/2 = 0.7071068      */
/* ------------------------------------------------------------------ */
const dm401S2 = (): string => {
  const parts: string[] = []
  parts.push(dm401Txt(380, 16, 'S2 — A QUADRANT PAIR MEASURED: FIVE POINTS, ONE GUARANTEE', 12.5, dm401c.ink, 'middle', '700'))
  const S = 220
  const px = (u: number): number => 60 + u * S
  const py = (v: number): number => 260 - v * S
  parts.push(dm401Rect(60, 40, S, S, dm401c.white, 1, dm401c.green, 2.4))
  parts.push(dm401Line(px(0.5), py(0), px(0.5), py(1), dm401c.faint, 1.4, '6 5'))
  parts.push(dm401Line(px(0), py(0.5), px(1), py(0.5), dm401c.faint, 1.4, '6 5'))
  const P: Array<[number, number]> = [[0.10, 0.12], [0.42, 0.39], [0.80, 0.20], [0.75, 0.85], [0.30, 0.95]]
  const d = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]).toFixed(7)
  parts.push(dm401Line(px(P[0][0]), py(P[0][1]), px(P[1][0]), py(P[1][1]), dm401c.amber, 2.2, '6 4'))
  for (let i = 0; i < 5; i++) {
    const hot = i < 2
    parts.push(dm401Dot(px(P[i][0]), py(P[i][1]), hot ? dm401c.orange : dm401c.teal, hot ? 6.5 : 5))
  }
  parts.push(dm401Halo(152, 254, `d = ${d}`, 11, dm401c.amber, 'middle', '700'))
  parts.push(dm401Txt(120, 34, 'bottom-left quadrant — doubled', 8.5, dm401c.mid, 'middle', '600'))
  parts.push(dm401Rect(330, 40, 394, 224, dm401c.white, 1, dm401c.tealInk, 1.8))
  parts.push(dm401Txt(527, 62, 'THE CENSUS', 11, dm401c.tealInk, 'middle', '700'))
  parts.push(dm401Line(346, 72, 708, 72, dm401c.sep, 1.2))
  parts.push(dm401Txt(527, 92, 'the points: 5 — n + 1', 9.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(527, 110, 'the quadrants: 4 — n, each of side 1/2', 9.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(527, 128, 'the doubled quadrant: bottom-left', 9.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(527, 146, 'the pair: (0.10, 0.12) and (0.42, 0.39)', 9.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(527, 170, 'the measurement:', 9.5, dm401c.tealInk, 'middle', '700'))
  parts.push(dm401Txt(527, 188, 'd = √(0.32² + 0.27²) = √(0.1024 + 0.0729)', 9.5, dm401c.ink, 'middle', '600'))
  parts.push(dm401Txt(527, 206, '= √0.1753', 9.5, dm401c.ink, 'middle', '600'))
  parts.push(dm401Txt(527, 230, `d = ${d}`, 12, dm401c.amber, 'middle', '700'))
  parts.push(dm401Txt(527, 252, 'the guarantee: ≤ √2/2 = 0.7071068', 10, dm401c.tealInk, 'middle', '700'))
  parts.push(dm401Rect(36, 276, 688, 28, dm401c.panel, 0.8, dm401c.amber, 2))
  parts.push(dm401Txt(380, 294, 'met, and bettered: 0.4186884 ≤ √2/2 = 0.7071068 — the guarantee is a ceiling, the measurement a fact', 10.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(380, 322, 'both points sit in the bottom-left quadrant [0, 1/2] × [0, 1/2], whose farthest corners are 0.7071068 apart — no pair inside it can exceed the ceiling', 10.5, dm401c.tealInk, 'middle'))
  return dm401Svg(760, 334, 'Solved on the figure: the quadrant pair measured — the two points in the doubled bottom-left quadrant are 0.4186884 apart, within the guaranteed ceiling √2/2 = 0.7071068', 'A solution figure in two halves. The left half shows the unit square divided into four quadrants by faint dashed midlines, with five points: two orange points in the bottom-left quadrant joined by a dashed amber segment labelled d = 0.4186884, and three teal points in the other quadrants. The right half is a census panel listing the points as five, the quadrants as four of side one half, the doubled quadrant as bottom-left, the pair as the two coordinates, the measurement as the square root of 0.1753, and the guarantee as at most 0.7071068. A verdict panel reads met, and bettered, and a footnote explains that no pair inside one quadrant can exceed the ceiling.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the birthday census re-run: the 23 falling    */
/* factors 365 down to 343 as chips, the running product computed at  */
/* checkpoints, the verdict 0.4927028 → 0.5072972 with the 22 row     */
/* ------------------------------------------------------------------ */
const dm401S3 = (): string => {
  const parts: string[] = []
  parts.push(dm401Txt(380, 16, 'S3 — THE CENSUS RE-RUN: THE COMPLEMENT PRODUCT AT 23 PEOPLE', 12.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(380, 36, 'the falling numerators — 365, 364, ⋯, 343 (23 factors, × /365 each)', 9.5, dm401c.tealInk, 'middle', '700'))
  for (let k = 0; k < 23; k++) {
    const last = k === 22
    parts.push(dm401Rect(40 + k * 30, 44, 27, 26, last ? dm401c.panel2 : dm401c.white, last ? 0.9 : 1, last ? dm401c.amber : dm401c.tealInk, last ? 2.2 : 1.3))
    parts.push(dm401Txt(40 + k * 30 + 13.5, 61.5, `${365 - k}`, 8, dm401c.ink, 'middle', '700'))
  }
  const marks: number[] = [1, 5, 10, 15, 20, 22, 23]
  let p = 1
  const run: string[] = []
  for (let k = 0; k < 23; k++) {
    p *= (365 - k) / 365
    if (marks.includes(k + 1)) run.push(`k = ${k + 1} → ${p.toFixed(7)}`)
  }
  for (let j = 0; j < run.length; j++) {
    const last = j === run.length - 1
    parts.push(dm401Rect(40 + j * 100, 86, 94, 30, last ? dm401c.panel2 : dm401c.white, last ? 0.9 : 1, last ? dm401c.amber : dm401c.tealInk, last ? 2.2 : 1.5))
    parts.push(dm401Txt(40 + j * 100 + 47, 105, run[j], 9, dm401c.ink, 'middle', '700'))
  }
  parts.push(dm401Rect(36, 130, 688, 64, dm401c.panel, 0.8, dm401c.amber, 2))
  parts.push(dm401Txt(380, 152, 'P(no shared | 23) = 0.4927028 → P(shared | 23) = 1 − 0.4927028 = 0.5072972 — just past even', 10.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(380, 174, 'one factor fewer: P(shared | 22) = 0.4756953, still under — the crossing sits between 22 and 23', 10.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(380, 214, 'each new person multiplies by (365 − k)/365 — the chance of dodging all k earlier birthdays; the product is sequential, not independent rolls', 10.5, dm401c.ink, 'middle'))
  parts.push(dm401Txt(380, 230, 'the 22-person product is the 23-person product with its last factor (343/365) removed — the pin engine’s own arithmetic', 10.5, dm401c.tealInk, 'middle'))
  return dm401Svg(760, 250, 'Solved on the figure: the complement product re-run at 23 people — 23 falling factors from 365 down to 343, the running product computed at checkpoints to 0.4927028, and the shared-birthday probability 0.5072972', 'A solution figure in three registers. The top register shows twenty-three small chips holding the numerators 365, 364 and so on down to 343, the last one amber, each divided by 365. The middle register shows seven computed checkpoints of the running product: k = 1 gives 1.0000000, k = 5 gives 0.9728644, k = 10 gives 0.8830518, k = 15 gives 0.7470987, k = 20 gives 0.5885616, k = 22 gives 0.5243047 and k = 23 gives 0.4927028, the last amber. A verdict panel reads the no-shared probability 0.4927028, the shared probability 0.5072972 just past even, and the 22-person value 0.4756953 still under. Footnotes describe the sequential product and the pin engine arithmetic.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 4.1 — the pigeonhole principle at       */
/* depth: the guarantee machine, run on months, cards, numbers,        */
/* points, friends and birthdays                                       */
/* ------------------------------------------------------------------ */
export const lessonDm401: Lesson = {
  id: 'dm-the-pigeonhole-principle-at-depth',
  number: '4.1',
  title: 'The Pigeonhole Principle at Depth',
  concepts: [
    'the pigeonhole principle',
    'the generalized pigeonhole',
    'the divisibility theorem',
    'Ramsey R(3,3)',
    'the birthday census',
    'the odd-part write',
  ],
  objectives: [
    'State the pigeonhole principle formally — place $n + 1$ objects into $n$ boxes and some box holds at least two — prove it by contradiction, and run the basics census warm: 13 people among 12 months, 4 socks among 3 colours, 367 people among 366 birthdays.',
    'Apply the generalized pigeonhole — $kn + 1$ objects into $n$ boxes force $k + 1$ together in some box — through the ceiling form, and price the card register: 13 cards among 4 suits guarantee 4 of a suit.',
    'Prove the divisibility theorem — any $n + 1$ chosen from $\\{1, \\ldots, 2n\\}$ contain a pair with one dividing the other — by the odd-part write $k = \\text{odd} \\cdot 2^{j}$, verifying the exhaustive witnesses at $n = 3$ and $n = 4$.',
    'Deploy the guarantee on geometry and friendship: 5 points in the unit square force two within $\\sqrt{2}/2 = 0.7071068$, and every 2-colouring of K₆ hides a monochromatic triangle while K₅ escapes.',
    'Run the birthday census by the complement method — 23 people give P(no shared) = 0.4927028, so P(shared) = 0.5072972 — and price the surprise honestly against the C(23,2) = 253 pairs the census actually asks about.',
    'Answer the exam register in both its voices — minimum guarantees by the generalized law, birthday-style complements by the product — and place the chapter arc: 4.2 the overlap corrections, 4.3 the recurrences.',
  ],
  prerequisites: ['dm-sets-functions-and-sequences-at-work', 'aa-the-fundamental-principle-of-counting'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter turns to the guarantee                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The counting you have learned so far is exact. Lesson 1.3 built the ground — sets, functions and sequences — and Advanced Algebra’s fundamental principle of counting, the prerequisite this lesson stands on, priced the arrangements: five books on a shelf, 5·4·3·2·1 = 120 orders, every one accounted for. Chapter 2 turned machines into objects and counted their steps; chapter 3 defined sequences from their own past and counted the cost of unfolding them. This chapter opens with a principle that refuses to count anything at all. It is the strangest tool in the counting kit: a law that produces no numbers, gives no method, locates nothing — and yet forces conclusions that no amount of explicit listing could reach. Here is the whole of it, in the room-sized version: put 13 people in a room, and two of them share a birth month. Not probably two — certainly two, in every room, forever, with no exception and no escape. Thirteen objects, twelve boxes: the pigeonhole principle. This lesson’s business is to take this almost-insulting observation seriously — to state it as a theorem, prove it, stretch it to the generalized form kn + 1, and then run it at depth: a divisibility theorem about the numbers 1 to 2n, a geometry guarantee about five points in a square, a friendship theorem about six people at a party, and the famous birthday census that turns 23 people into a better-than-even bet. None of these looks like a boxes-and-objects question at first glance. That is the depth: the principle never shows you its boxes — you design them.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, the obvious principle, stated: the formal law — n + 1 objects placed into n boxes force some box to hold at least two — its one-line proof by contradiction (lesson 1.4’s engine, run warm), and the basics census: 13 people among 12 months, 4 socks among 3 colours, 367 people among 366 days. Second, the generalized form: kn + 1 objects into n boxes force k + 1 together somewhere, read through the ceiling ⌈(kn+1)/n⌉ = k + 1 — the form that prices the card register (13 cards among 4 suits force 4 of a suit) and half the exam register besides. Third, the divisibility theorem: any n + 1 integers chosen from {1, 2, …, 2n} contain a pair with one dividing the other — the proof’s engine is the odd-part write k = odd × 2ʲ, each number’s unique key, and the witnesses are verified exhaustively at n = 3 (any 4 from {1..6}) and n = 4 (any 5 from {1..8}). Fourth, geometry and friendship: 5 points in the unit square force two within √2/2 = 0.7071068 (the boxes are the four quadrants), and every 2-colouring of the complete graph K₆ hides a monochromatic triangle while K₅ escapes — Ramsey’s R(3,3) = 6, the friendship census. Fifth, the birthday census: 23 people make a shared birthday the better-than-even outcome — P(no shared) = 0.4927028, P(shared) = 0.5072972, with 22 still under at 0.4756953 — the complement method’s finest hour, priced honestly against the C(23,2) = 253 pairs the census actually asks about. Sixth, the exam shape: the GATE CS register — minimum guarantees, generalized counts, birthday-style complements — and the chapter arc: 4.2 the overlap corrections, 4.3 the recurrences. Every number in this lesson was computed and verified by the chapter’s pin engine before a word of this prose was written; the figures are drawn from the arithmetic, never the other way round.',
    },
    /* -------------------------------------------------------------- */
    /* 1. the obvious principle, stated                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Obvious Principle, Stated' },
    {
      kind: 'para',
      text: 'Thirteen people walk into a room and the principle is already at work. Ask each for a birth month and you have built, without meaning to, a function — the object lesson 1.3 defined precisely: a rule assigning to each person (an object) one of the twelve months (a box). Now count: if every month were claimed by at most one person, the room would hold at most twelve people; it holds thirteen. So some month is claimed twice — two people share a birth month — and notice what did the work: not a list, not an inspection, not a lucky guess about which two people, but the bare fact that thirteen objects cannot sit in twelve boxes one to a box. The observation feels like cheating precisely because it costs nothing. Dirichlet, who put it to serious work on number-theoretic problems in 1834, is credited with the name — the Schubfachprinzip, the drawer principle — and the English birds-and-holes costume arrived later; the statute underneath never changed. Stated for the record, in this book’s objects-and-boxes language, with the function doing the placing:',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The pigeonhole principle (the statute)',
      text: 'Let $f$ be any function from a set $A$ of $n + 1$ objects (the pigeons) into a set $B$ of $n$ boxes (the pigeonholes). Then $f$ is not injective: there exist distinct objects $a \\neq b$ in $A$ with $f(a) = f(b)$ — some box holds at least two objects. Thus a collision is unavoidable in EVERY placement: the principle issues an existence guarantee, and it is silent on the location. Equivalently: there is no injection from a set of $n + 1$ elements into a set of $n$ elements — the contrapositive costume that lesson 1.5 wears when it prices injections, and the statement the derivation below proves in one line of contradiction.',
    },
    {
      kind: 'derivation',
      title: 'The proof by contradiction — thirteen people cannot dodge twelve months',
      statement: 'Claim: no function from $n + 1$ objects into $n$ boxes can be injective — some two objects share a box, in every placement.',
      steps: [
        {
          label: 'Suppose the contrary',
          formula: 'f: A \\to B \\;\\; \\text{injective}, \\qquad |A| = n + 1, \\;\\; |B| = n',
          explanation: 'Proof by contradiction — lesson 1.4’s engine, run warm: assume the negation of the claim (a placement with no collision anywhere) and drive it to the impossible.',
        },
        {
          label: 'Count the images',
          formula: 'f \\text{ injective} \\;\\Rightarrow\\; |f(A)| = |A| = n + 1',
          explanation: 'An injection carries distinct objects to distinct boxes, so the images inherit the count: n + 1 distinct box labels are in use.',
        },
        {
          label: 'Bound the codomain',
          formula: 'f(A) \\subseteq B \\;\\Rightarrow\\; |f(A)| \\leq |B| = n',
          explanation: 'But every image lives inside the n boxes — at most n distinct labels exist to be used, however clever the placement.',
        },
        {
          label: 'Assemble the crash',
          formula: 'n + 1 = |f(A)| \\leq n \\;\\; \\text{— false}',
          explanation: 'n + 1 is at most n — false for every n; the assumed collision-free placement is impossible, and the assumption dies.',
        },
      ],
      result: 'Thus every placement of n + 1 objects into n boxes sends two objects to one box — the pigeonhole principle, proved. The whole force lives in the + 1: n objects into n boxes can sit one to a box, and nothing whatever is guaranteed.',
    },
    {
      kind: 'figure',
      caption: 'The pigeonhole machine, computed and drawn at the room-sized witness. Left, THE OBJECTS — 13 teal people-dots in the hopper panel, n + 1 = 13. Middle, the placement arrow labelled f — every placement is a function from objects to boxes, lesson 1.3’s ground. Right, THE BOXES — the 12 months in a 6 × 2 grid, eleven of them holding a single dot and box 12 holding TWO (the teal and orange dots together) — the collision, in the amber-ringed box. The census strip beneath runs the basics warm: 13 people · 12 months → two share a birth month; 4 socks · 3 colours → a matching pair; 367 people · 366 days → a shared birthday, February 29 counted. The proof-by-contradiction panel spells the one-line argument — all boxes at most one, at most twelve objects, thirteen arrived, impossible — and the footnotes carry the statute’s honest limits: existence, never location.',
      svg: dm401F1(
        'The pigeonhole machine: 13 objects pushed by the placement function f into 12 month-boxes, box 12 holding two — the collision — with the basics census strip and the proof-by-contradiction panel',
        'A machine diagram. On the left, an amber panel holds thirteen teal dots above the caption 13 people, n plus 1 equals 13. An orange arrow labelled f points right, captioned a placement is a function. In the middle-right, twelve boxes in a six by two grid are numbered 1 through 12, each holding one teal dot except box 12, drawn amber, which holds a teal and an orange dot — labelled the collision, two in box 12. Beneath, three census chips read 13 people and 12 months giving two share a birth month; 4 socks and 3 colours giving a matching pair; and 367 people and 366 days giving a shared birthday with February 29 counted. A panel spells the proof by contradiction, and footnotes credit lesson 1.3’s functions and lesson 1.4’s contradiction engine.',
      ),
    },
    {
      kind: 'para',
      text: 'The census runs warm on two more witnesses, each worth a stop. The sock drawer: the drawer holds socks in three colours and the room is dark, so every pull is a blind placement of an object (the sock) into a box (its colour). Three pulls can land one sock per colour — no pair yet, and the principle is silent, honestly silent: 3 into 3 guarantees nothing. The fourth pull enters a colour already occupied: 4 = 3 + 1, and a matching pair is guaranteed — in every drawer, in every dark room, forever. Note the shape of the argument: it did not say the fourth sock matches the FIRST — only that it matches SOME earlier sock; the guarantee moves from existence to existence, never to identity. And the room-sized census: 367 people force two with the same birthday, because the honest count of boxes is 366 — 365 common days plus February 29, the leap day earning its own box — and 367 = 366 + 1. That is a certainty, an absolute guarantee about every room of 367. It must not be confused with the probabilistic question everyone actually asks — how likely is a shared birthday among, say, 23 people? — which section five answers with the number that surprises everybody: the certainty needs 367 people, the better-than-even bet needs only 23. Two different questions, two different registers, and the exam register loves to dress one as the other.',
    },
    {
      kind: 'table',
      caption: 'The basics census — three witnesses, one law. Read each row as a complete placement problem: the objects, the boxes, the census arithmetic, and the guarantee the principle issues. The fourth column is the honest register: what the principle NEVER says. Every number engine-pinned before the prose was written; the leap day is counted because a guarantee must hold against every legal placement, February 29 birthdays included.',
      head: ['witness', 'objects (n + 1)', 'boxes (n)', 'the guarantee — and what it never says'],
      rows: [
        ['birth months', '13 people', '12 months', 'two share a birth month — never which two'],
        ['the sock drawer', '4 socks', '3 colours', 'a matching pair — never which colour lands first'],
        ['the birthday room', '367 people', '366 days (Feb 29 counted)', 'a shared birthday — never which pair, never which day'],
      ],
    },
    {
      kind: 'para',
      text: 'Now the statute’s deepest habit, the one the exam register tests hardest: the principle guarantees EXISTENCE and never LOCATION. In the 13-person room it issues an existence claim — some pair shares a month — and names no month, no pair, no method. If I hide the people’s identities and ask you to FIND the pair, the principle is useless: you must inspect, checking birthdays one by one, at worst all C(13,2) = 78 pairs — and that inspection is 2.1’s machine work, a search with a cost, not a guarantee with none. The guarantee is also sharp but lazy: it promises the pair exists, not that you can name it cheaply; not that it is the only pair; not that some month holds exactly two. All thirteen people could be January-born — thirteen collisions in one box — and the law would still be satisfied, unimproved and unbothered. And the guarantee never exceeds the arithmetic: n + 1 into n promises at least two, never three. To force three in some box you need 2n + 1 objects — that is the generalized form, the next section’s business — and the entire ladder of guarantees is priced that way, one more than the even split, rung by rung.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Existence, not location',
      text: 'The pigeonhole principle is an EXISTENCE guarantee, and every one of its traps lives in that word. It tells you a collision must exist; it never tells you WHICH objects collided, WHICH box they landed in, or how to find them short of inspection. Three honest consequences. First: “which two people share a month?” is not a pigeonhole question — it is a search question, and searches have costs (2.1’s ground). Second: the guarantee is a floor, not an exact census — n + 1 into n promises at least two, and a placement that collides everywhere still satisfies the law; the principle never said “exactly two” and never will. Third: the count is the whole content — n objects into n boxes guarantee NOTHING (one per box is a legal placement), and the + 1 is not decoration but the entire force. When an exam item asks “what is the MINIMUM number that GUARANTEES ⋯”, it is asking for the smallest count on the right side of this law — and the answer is always one more than the even split, whatever costumes the item wears.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the basics census, run three times',
      steps: [
        'Take the months: 13 people, 12 boxes — the birth month is the placement function; 13 = 12 + 1, so two people share a month; the principle is silent on which two, and the room needs no inspection to be convicted.',
        'Take the socks: 4 blind pulls, 3 colour boxes — three pulls can sit one per colour (the dodge at its ceiling), the fourth cannot; the guaranteed pair may be any colour, and the guarantee holds even if the drawer holds a thousand socks.',
        'Take the room: 367 people, 366 boxes (February 29 included) — 367 = 366 + 1 forces the shared birthday; with 366 people nothing is forced, for one birthday per box, leap day included, is a legal placement.',
        'Check the census: three witnesses, three + 1s — 13 = 12 + 1, 4 = 3 + 1, 367 = 366 + 1 — and three guarantees that locate nothing.',
      ],
      answer: '13 into 12, 4 into 3, 367 into 366: three collisions forced, none located — the principle convicts every room and names no one.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the generalized form                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Generalized Form' },
    {
      kind: 'para',
      text: 'Deal yourself thirteen cards. Four suits share the hand, and the natural question is not WHETHER some suit repeats (thirteen into four forces that already) but HOW FAR some suit must repeat. Try to keep every suit at three cards or fewer: four suits times at most three cards each is at most twelve cards, and thirteen arrived — impossible. Some suit appears at least four times: 13 = 3·4 + 1, and the hand is convicted without looking at a single card. The move generalizes on the spot, and it is the single most quoted law in the exam register: if you want to force k + 1 objects together in some box among n boxes, you need exactly kn + 1 objects — k per box, times the box count, plus one. The statute was the case k = 1; the generalized law is every case at once, and it comes with a companion reading — the ceiling form — that turns the guarantee into a one-line formula you can evaluate on any count, not just the tidy thresholds.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The generalized pigeonhole (kn + 1)',
      text: 'If $n$ boxes receive at least $kn + 1$ objects between them, some box holds at least $k + 1$ objects. Equivalently — the form the exam register quotes — $N$ objects placed into $n$ boxes force some box to hold at least $\\lceil N/n \\rceil$, the CEILING of the average load. Thus the guarantee tracks the average rounded up, never down: at exactly $N = kn$ the guarantee is only $k$, because the even split — $k$ per box — is a legal placement; the $+ 1$ is, again, the whole force. The proof is the statute’s own one line: if every box held at most $k$, the census of placed objects would be at most $kn$, which is one short of the $kn + 1$ that arrived — contradiction.',
    },
    {
      kind: 'figure',
      caption: 'The generalized law drawn as the card register. Left, THE LAW — kn + 1 objects into n boxes → some box holds ≥ k + 1 — with the census chips k = 3, n = 4, kn + 1 = 13. Centre, the hand: four suit rows, the spade row ringed in the amber panel with its four cards A, 7, J, 3 — 4 OF A SUIT (k + 1 = 4), THE FORCED SUIT — while hearts, diamonds and clubs sit at three cards each, below the ceiling. Right, THE CEILING FORM — ⌈N/n⌉ — computed at N = 13, n = 4: ⌈13/4⌉ = ⌈3.25⌉ = 4, with the honest note that the average load is 3.25 but box loads are whole numbers, so some box meets the ceiling. The register strip runs the ladder — 9 → 3 of a suit, 13 → 4, 17 → 5, 25 → 7 — and the tightness note prices the trap: 12 cards can sit 3 · 3 · 3 · 3.',
      svg: dm401F2(
        'The generalized pigeonhole as a card register: 13 cards among 4 suits force 4 of a suit, with the ceiling form ⌈13/4⌉ = 4 and the register strip 9 → 3, 13 → 4, 17 → 5, 25 → 7',
        'A three-part figure. On the left, an amber panel states the law kn plus 1 objects into n boxes with the guarantee that some box holds at least k plus 1, with chips k = 3, n = 4 and kn + 1 = 13. In the centre, four suit rows of playing cards: the spades row ringed amber with four cards and the caption four of a suit, the forced suit; the hearts, diamonds and clubs rows with three cards each, captioned below the ceiling. On the right, a white panel titled the ceiling form computes the ceiling of N over n, giving ceiling of 13 over 4 equals ceiling of 3.25 equals 4, noting box loads are whole numbers. A register strip lists 9 to 3 of a suit, 13 to 4, 17 to 5 and 25 to 7, and a note warns that 12 cards can sit three per suit.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The ceiling form — ⌈(kn + 1)/n⌉ = k + 1',
      statement: 'Claim: $kn + 1$ objects into $n$ boxes force some box to hold at least $k + 1$; equivalently the guaranteed load is exactly the ceiling of the average — and $kn + 1$ is the smallest count that forces $k + 1$.',
      steps: [
        {
          label: 'Split the threshold',
          formula: 'kn + 1 = k \\cdot n + 1',
          explanation: 'Read the threshold honestly: kn objects COULD sit exactly k to a box — the even split — and the + 1 is one object past it.',
        },
        {
          label: 'Suppose every box light',
          formula: '\\sum_{i=1}^{n} |B_i| \\;\\leq\\; k \\cdot n \\quad \\text{if every } |B_i| \\leq k',
          explanation: 'The contradiction engine again: if no box held k + 1, the total census of placed objects would be at most kn.',
        },
        {
          label: 'Compare with the arrival',
          formula: 'kn + 1 \\;\\leq\\; kn \\;\\; \\text{— false}',
          explanation: 'But kn + 1 objects arrived — one more than the light census allows. The assumption dies; some box holds k + 1 or more.',
        },
        {
          label: 'Read the ceiling',
          formula: '\\left\\lceil \\tfrac{kn+1}{n} \\right\\rceil = \\left\\lceil k + \\tfrac{1}{n} \\right\\rceil = k + 1',
          explanation: 'The average load is k + 1/n, a hair past k — and box loads are whole numbers, so some box meets the average rounded UP. The guarantee is the ceiling, never the floor.',
        },
      ],
      result: 'Thus kn + 1 objects into n boxes force k + 1 together somewhere, and no smaller count does — kn objects can sit k per box exactly. The exam register’s “minimum number that guarantees” items are this line read aloud.',
    },
    {
      kind: 'para',
      text: 'The register runs, and every row is the same law: 9 cards force 3 of a suit (2·4 + 1), 13 force 4 (3·4 + 1 — the pinned witness), 17 force 5 (4·4 + 1), 25 force 7 (6·4 + 1); the ceiling check ⌈N/4⌉ agrees at every row because the two forms are one law in two costumes. The weekday version: 36 students force at least 6 born on the same day of the week, since 36 = 5·7 + 1 and ⌈36/7⌉ = ⌈5.14⌉ = 6 — a count the exam register loves because the arithmetic hides the box count (7, not 4). And the hinge that section four will pull: five edges leave one person in a party of six, each edge one of two colours — 5 = 2·2 + 1 — so three edges share a colour, and the friendship theorem follows from there. That is the real standing of the generalized law: not a footnote to the statute but the working form the whole lesson leans on — the card register, the weekday census, the hash-bucket load, the Ramsey hinge, all one machine with the dial set to different k.',
    },
    {
      kind: 'table',
      caption: 'The generalized register — kn + 1 at work in four costumes. Read each row as the same law with different dials: identify the boxes n, decide the threshold k + 1 you want to force, and the minimum count is kn + 1 — one more than the even split, always. The ceiling form checks every row at a glance. The hash-bucket row is the systems-engineering costume the exam register also uses; the pinned witness (13 cards → 4 of a suit) is the row to know cold.',
      head: ['the placement', 'boxes (n)', 'threshold (k + 1)', 'the minimum count (kn + 1)'],
      rows: [
        ['a dealt hand', '4 suits', '3 of a suit', '9 cards'],
        ['a dealt hand', '4 suits', '4 of a suit', '13 cards — the pinned witness'],
        ['weekdays of birth', '7 days', '6 on one day', '36 students'],
        ['a hash table', '12 buckets', '3 in one bucket', '25 keys'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the generalized register, run four times',
      steps: [
        'Take the suits: 17 cards among 4 suits — k + 1 = 5 means k = 4, so 4·4 + 1 = 17; the ceiling check ⌈17/4⌉ = ⌈4.25⌉ = 5 agrees; and 16 cards can sit 4·4·4·4, so 17 is minimal.',
        'Take the weekdays: at least 6 students born on one weekday needs 5·7 + 1 = 36 students — ⌈36/7⌉ = 6; with 35 the even split 5-per-weekday is legal.',
        'Take the buckets: 25 keys hashed into 12 buckets force ⌈25/12⌉ = ⌈2.08⌉ = 3 in some bucket — a load-balancing guarantee that holds no matter how unlucky the hash.',
        'Check the census: four costumes, one dial — the answer is always kn + 1, the even split plus one, and the ceiling form reads it off without the factoring.',
      ],
      answer: '17 cards → 5 of a suit; 36 students → 6 on a weekday; 25 keys → 3 in a bucket; 13 cards → 4 of a suit — every row kn + 1, the even split plus one, checked by ⌈N/n⌉ each time.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the divisibility theorem                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Divisibility Theorem' },
    {
      kind: 'para',
      text: 'Now the principle earns its keep. Here is a claim that looks nothing like a boxes-and-objects question: among any n + 1 integers chosen from {1, 2, …, 2n}, one of them divides another. Test it small. From {1..6} (that is n = 3) try to dodge with three numbers: {4, 5, 6} — 4 divides neither 5 nor 6, 5 divides nothing — a clean dodge. But add any fourth number and the dodge collapses: add 1 and it divides everything; add 2 and it divides 4 and 6; add 3 and it divides 6. Four numbers from {1..6} cannot dodge, and the theorem says four is exactly the threshold: n + 1 = 4. From {1..8} (n = 4) the same dance: {5, 6, 7, 8} dodges with four — check every pair: 5 divides nothing here, 6 divides nothing, 7 divides nothing — but add any fifth from {1, 2, 3, 4} and a pair appears (1 divides all; 2 divides 6 and 8; 3 divides 6; 4 divides 8). Five is the threshold. The pattern is unmistakable — n numbers can dodge, n + 1 never can — and the engine underneath is a piece of pure box-design craft: the odd-part write.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The divisibility theorem (the odd-part pigeonhole)',
      text: 'Among any $n + 1$ integers chosen from $\\{1, 2, \\ldots, 2n\\}$, two of them satisfy $a \\mid b$ — one divides the other. The engine: write each chosen $k$ uniquely as $k = m \\cdot 2^{j}$ with $m$ odd (the ODD-PART WRITE); the odd parts all lie among the $n$ odd numbers $1, 3, 5, \\ldots, 2n - 1$, which are the boxes; $n + 1$ chosen numbers into $n$ boxes force two with the same odd part $m$, say $a = m \\cdot 2^{j}$ and $b = m \\cdot 2^{i}$ with $j$ below $i$ — and then $b = a \\cdot 2^{i-j}$, so $a$ divides $b$. Thus the divisibility is MANUFACTURED by the box design, not discovered by inspection. The threshold is exact: the $n$ numbers $\\{n+1, n+2, \\ldots, 2n\\}$ dodge, since twice the smallest already exceeds $2n$.',
    },
    {
      kind: 'para',
      text: 'The odd-part write deserves its own minute, because it is the kind of move that separates a memorized principle from an owned one. Every positive integer factors as an odd number times a power of two — divide out the 2s and what remains must be odd: 12 = 3 × 2², 40 = 5 × 2³, 7 = 7 × 2⁰, 8 = 1 × 2³ (eight is nothing but a power of two, so its odd part is 1). The write is UNIQUE — unique factorization, Advanced Algebra’s ground, guarantees that the odd part and the 2-height are well-defined — and that uniqueness is what lets the odd part serve as a box label. Now count the labels for the board {1..2n}: the odd part of any member is odd and at most the member itself, so at most 2n — and the odd numbers up to 2n are exactly 1, 3, 5, …, 2n − 1, which are n in count. There are n boxes. Choose n + 1 numbers and the boxes are oversubscribed by one; two chosen numbers share an odd part; and two numbers that share an odd part are locked in a divisibility embrace — the smaller is the larger with some factors of two removed. Figure F3 draws the whole machine at n = 4.',
    },
    {
      kind: 'figure',
      caption: 'The odd-part write ladder, computed for every number 1 through 8. Left, THE WRITES — each number as odd × 2ʲ: 1 = 1 × 2⁰, 2 = 1 × 2¹, 3 = 3 × 2⁰, 4 = 1 × 2², 5 = 5 × 2⁰, 6 = 3 × 2¹, 7 = 7 × 2⁰, 8 = 1 × 2³ — the unique key each number carries. Right, THE BOXES — the four odd parts 1, 3, 5, 7 (exactly n = 4 boxes for the board {1..8}), each holding the numbers that write it: box 1 holds 1, 2, 4, 8 (the powers of two and their kin, 1 dividing all); box 3 holds 3 and 6, RINGED — 3 | 6, quotient 2, the divisible pair the theorem promises — while 5 and 7 sit alone. The pigeonhole panel spells the census: any 5 chosen from {1..8} → two share an odd part → the smaller divides the larger. The footnotes carry the proof’s hinge — a = m · 2ʲ and b = m · 2ⁱ with j below i give b = a times a power of two — and the dodge at its ceiling: {5, 6, 7, 8} writes four different odd parts.',
      svg: dm401F3(
        'The odd-part write ladder: each number 1 to 8 written as odd times 2 to the j, sorted into the four odd-part boxes 1, 3, 5 and 7, with the pair 3 and 6 sharing box 3 ringed — 3 divides 6',
        'A two-column figure. The left column shows eight chips, one per number from 1 to 8, each writing the number as an odd part times a power of two: 1 = 1 times 2 to the 0, 2 = 1 times 2 to the 1, 3 = 3 times 2 to the 0, 4 = 1 times 2 squared, 5 = 5 times 2 to the 0, 6 = 3 times 2 to the 1, 7 = 7 times 2 to the 0, and 8 = 1 times 2 cubed. The right side shows four tall boxes labelled odd part 1, odd part 3, odd part 5 and odd part 7, holding their members: box 1 holds 1, 2, 4 and 8; box 3 holds 3 and 6, ringed in amber with the verdict 3 divides 6, quotient 2; boxes 5 and 7 hold 5 and 7 alone. Faint dashed lines link each ladder chip to its box. A pigeonhole panel states that any five chosen numbers share an odd part, and footnotes give the divisibility hinge and the dodge set.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The divisibility theorem — the odd-part pigeonhole, run in full',
      statement: 'Claim: among any $n + 1$ integers chosen from $\\{1, 2, \\ldots, 2n\\}$, there are two with one dividing the other; and $n$ chosen numbers can dodge.',
      steps: [
        {
          label: 'Write the key',
          formula: 'k = m \\cdot 2^{j}, \\qquad m \\text{ odd}',
          explanation: 'Divide out every factor of 2 from the chosen number k: what remains is the odd part m, and the count of twos removed is the 2-height j. Unique factorization makes the write unique, so the key is well-defined.',
        },
        {
          label: 'Count the boxes',
          formula: 'm \\in \\{1, 3, 5, \\ldots, 2n - 1\\}, \\qquad |\\{\\ldots\\}| = n',
          explanation: 'For k at most 2n, the odd part m is odd and at most 2n — so m is one of the n odd numbers up to 2n − 1. The boxes are exactly n in count.',
        },
        {
          label: 'Apply the principle',
          formula: 'n + 1 \\text{ chosen} \\;\\xrightarrow{\\;\\text{pigeonhole}\\;}\\; \\exists\\, a \\neq b: \\; \\operatorname{odd}(a) = \\operatorname{odd}(b) = m',
          explanation: 'n + 1 objects into n boxes: two chosen numbers share their odd part m — the statute itself, with the boxes designed rather than given.',
        },
        {
          label: 'Read off the divisibility',
          formula: 'a = m \\cdot 2^{j}, \\; b = m \\cdot 2^{i}, \\; j \\neq i \\;\\Rightarrow\\; b = a \\cdot 2^{i - j}',
          explanation: 'The two writes cannot share both parts (the numbers are distinct), so one 2-height is smaller; the number with the smaller height divides the other, the quotient a power of two. The shared odd part IS the divisibility.',
        },
        {
          label: 'Price the threshold',
          formula: '\\{n+1, n+2, \\ldots, 2n\\}: \\; 2(n+1) = 2n + 2 &gt; 2n',
          explanation: 'The dodge witness: n numbers, each more than half of 2n, so twice the smallest already overshoots the board — no member divides another. n chosen numbers escape, so n + 1 is the exact threshold.',
        },
      ],
      result: 'Thus any n + 1 chosen from {1..2n} contain a divisible pair — 3 | 6 in the ringed box of Figure F3 — and the n numbers n + 1 through 2n show the threshold is tight: the theorem cannot be improved by a single number.',
    },
    {
      kind: 'para',
      text: 'The theorem is not a lucky streak, and the chapter’s pin engine checked it the honest way: at n = 3 the engine ran all C(6,4) = 15 selections of four from {1..6} and found a divisible pair in every one; at n = 4 it ran all C(8,5) = 56 selections of five from {1..8} with the same verdict. Figure F4 prints the n = 3 register in full — fifteen chips, fifteen convictions, each naming its pair — and the pattern in the pairs is the odd-part write showing through: whenever 1 is chosen it does all the work (1 divides everything), the hard-looking selections are the ones without 1, and even those crash on {2, 4}, {3, 6} or {2, 6}. Notice also what the exhaustive check does NOT prove: fifteen convictions at n = 3 and fifty-six at n = 4 are evidence, not a theorem — the derivation above is the theorem, valid for every n at once, and the exhaustive checks are the engine’s audit of it. That division of labour — proof for every n, exhaustive audit at the small n — is this book’s standing habit, and the exam register occasionally asks you to state both halves separately.',
    },
    {
      kind: 'figure',
      caption: 'The divisibility board at n = 3, with the exhaustive witness strip. Above: the six tiles 1 through 6, the chosen four {2, 3, 5, 6} highlighted in teal, the divisible pair 2 and 6 ringed in amber — 2 | 6 — and the note that {4, 5, 6} would dodge with only 3. Below: THE EXHAUSTIVE WITNESS — all C(6,4) = 15 selections printed as chips, each with a divisible pair found by the engine: 1234 → 1|2, 1235 → 1|2, 1236 → 1|2, 1245 → 1|2, 1246 → 1|2, 1256 → 1|2, 1345 → 1|3, 1346 → 1|3, 1356 → 1|3, 1456 → 1|4, 2345 → 2|4, 2346 → 2|4, 2356 → 2|6, 2456 → 2|4, 3456 → 3|6. The panel beneath carries the n = 4 witness — any 5 from {1..8}, C(8,5) = 56 selections, every one caught — and the dodge ceiling: {4, 5, 6} and {5, 6, 7, 8} dodge with n numbers; the n + 1st always lands.',
      svg: dm401F4(
        'The divisibility board at n = 3: the chosen four 2, 3, 5, 6 from 1 to 6 highlighted, the pair 2 and 6 ringed, and all fifteen selections listed with their divisible pairs',
        'A two-part figure. The upper part shows six tiles numbered 1 through 6, with 2, 3, 5 and 6 highlighted and the tiles 2 and 6 ringed in amber, captioned 2 divides 6, the divisible pair, and noting that 4, 5, 6 would dodge with only three numbers. The lower part shows fifteen small chips in a five by three grid, one per selection of four numbers from 1 to 6, each showing the selection and a divisible pair found: 1234 gives 1 divides 2, 1235 gives 1 divides 2, and so on through 3456 giving 3 divides 6. A panel states the n = 4 witness: any 5 from 1 to 8, fifty-six selections, every one caught, and gives the dodge sets. Footnotes call the fifteen convictions a structural fact, the odd-part write underneath.',
      ),
    },
    {
      kind: 'table',
      caption: 'The divisibility witnesses — the theorem’s two pinned boards. Read each row as: the board {1..2n}, how many you must choose, how many selections the engine audited, and a sample conviction. The sample rows are the figures’ own witnesses ({2, 3, 5, 6} on Figure F4, {3, 4, 6, 7, 8} on solution figure S1); every other selection behaves identically, and the derivation — not the audit — is what covers them all.',
      head: ['n', 'the board {1..2n}', 'chosen', 'the audit', 'a sample conviction'],
      rows: [
        ['n = 3', '{1..6}', 'any 4', 'C(6,4) = 15 — all caught', '{2, 3, 5, 6} → 2 | 6'],
        ['n = 4', '{1..8}', 'any 5', 'C(8,5) = 56 — all caught', '{3, 4, 6, 7, 8} → 3 | 6'],
      ],
    },
    {
      kind: 'para',
      text: 'Stand back and read what just happened, because it is the lesson’s method in one act. The question — some two chosen numbers divide — has no visible boxes; the theorem’s entire content is the DESIGN of them: strip the powers of two, keep the odd part, and divisibility becomes co-occupancy. That craft move is what you should take to the exam register, more than any particular pair: when a guarantee problem looks nothing like socks or months, ask what the objects are, what invariant you can compute per object that takes few values, and whether a shared value of that invariant forces the conclusion you want. The odd part is one such invariant; the next section builds two more — the quadrant of a point (five points in a square, two within a distance), and the colour of an edge at a fixed vertex (six people at a party, three mutual friends or strangers). Each is the same statute wearing a new box design, and each is a theorem people remember by name precisely because the box design is beautiful. That is the depth promised in the title.',
    },
    /* -------------------------------------------------------------- */
    /* 4. geometry and friendship                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Geometry and Friendship: the Square and K₆' },
    {
      kind: 'para',
      text: 'The principle now leaves arithmetic entirely. Drop five points anywhere inside a unit square — a square of side one, any arrangement you like, adversarial even — and the claim is that some two of them lie within 0.7071068 of each other. The boxes are invisible until you cut them: draw the midlines, and the square falls into four quadrants, each a square of side 1/2. Five points into four quadrants is the statute verbatim — two points share a quadrant — and two points inside one side-1/2 square are at most its diagonal apart: √((1/2)² + (1/2)²) = √(1/4 + 1/4) = √(1/2) = √2/2 = 0.7071068. That is the whole proof, and notice again the division of labour: the pigeonhole supplies the co-occupancy, the geometry supplies the price of co-occupancy. Note also what the theorem does NOT say: which pair (never named), how far apart they actually are (could be 0.4, could be 0.7 — only the ceiling is guaranteed), or that the other three points behave at all. The guarantee is a ceiling, and the ceiling is the diagonal — the farthest two points in one quadrant can manage, sitting at opposite corners.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The unit-square theorem (the quadrant cut)',
      text: 'Among any 5 points in a square of side 1, some two lie at distance at most $\\sqrt{2}/2 = 0.7071068$. Proof: the midlines cut the square into 4 quadrants of side $1/2$; 5 points into 4 quadrants force two into one (the statute, n + 1 into n); and any two points in a side-$1/2$ square are at most its diagonal apart, $\\sqrt{(1/2)^2 + (1/2)^2} = \\sqrt{2}/2$. Thus the guarantee is the diagonal of the small square — a ceiling, never a measurement. The cut scales: a 3 × 3 grid of side-$1/3$ squares makes 10 points force two within $\\sqrt{2}/3 = 0.4714045$, and the pattern continues. The craft is the cut, and the cut is yours to design — the principle supplies the collision, the geometry prices it.',
    },
    {
      kind: 'figure',
      caption: 'The unit square, cut and convicted. Left: the unit square (side 1) with the dashed faint midlines cutting four quadrants of side 1/2, five points placed — two orange ones in the bottom-left quadrant joined by a dashed amber segment measured at d = 0.4, comfortably inside the ceiling — and the halo reading d = 0.4 ≤ 0.7071068. Top right: THE WORST CASE, ZOOMED — one quadrant with its diagonal drawn from (0, 0) to (1/2, 1/2), the farthest two points in a side-1/2 square: √((1/2)² + (1/2)²) = √2/2 = 0.7071068. The census badge beside it: 5 points — n + 1 — into n = 4 quadrants → two share one. The argument panel runs the chain: 5 into 4 → a shared quadrant → both inside a side-1/2 square → distance ≤ its diagonal. The footnotes carry the lesson’s craft point — the boxes are designed, not given — and the scaled version: a 3 × 3 grid forces 10 points within √2/3 = 0.4714045.',
      svg: dm401F5(
        'The unit square theorem: five points among four side-half quadrants force two within the quadrant diagonal, the square root of two over two, 0.7071068',
        'A three-part figure. The left part shows a unit square divided by faint dashed midlines into four labelled quadrants of side one half, with five points: two orange points in the bottom-left quadrant joined by a dashed amber segment with a halo label reading d = 0.4, and three teal points in the other quadrants. The top-right part shows a zoomed quadrant with its diagonal drawn from corner zero zero to corner one half one half, captioned the worst case, with the diagonal computed as the square root of one quarter plus one quarter equals the square root of two over two, 0.7071068 in amber. A badge reads 5 points into 4 quadrants. An argument panel runs the chain of the proof, and footnotes note that the boxes are designed and give the three by three scaled version at 0.4714045.',
      ),
    },
    {
      kind: 'para',
      text: 'The second depth theorem is the most famous guarantee in combinatorics, and it wears a party costume. Six people at a party, every pair of them either acquainted or not (no half-measures): the claim is that some three are mutual acquaintances — each pair of the three knows each other — or some three are mutual strangers — no pair knows. Draw the party as a graph: six vertices, one per person; join every pair (fifteen edges — the complete graph K₆); colour each edge teal for acquainted, red for stranger. The claim becomes: every 2-colouring of K₆ contains a monochromatic triangle. The proof is short enough to carry in your head, and its hinge is the generalized pigeonhole again, with the dial at k = 2, n = 2. Fix one person — call them person 1. Five edges leave that person, and each is one of two colours: five objects into two boxes, and 5 = 2·2 + 1, so three of the edges share a colour. Say teal (the acquaintance case): person 1 is acquainted with three people, and now the three mutual edges among those three decide everything, with no third exit available.',
    },
    {
      kind: 'derivation',
      title: 'The party theorem — every 2-colouring of K₆ contains a monochromatic triangle',
      statement: 'Claim: in every red/teal colouring of the edges of $K_6$, some three vertices carry all three edges of one colour — three mutual acquaintances or three mutual strangers. (This is $R(3,3) \\leq 6$.)',
      steps: [
        {
          label: 'Fix a vertex',
          formula: 'v: \\;\\; 5 \\text{ edges}, \\; 2 \\text{ colours}',
          explanation: 'Person 1 is joined to the other five by five edges, each teal (acquainted) or red (stranger) — the objects and boxes of the hinge, laid out.',
        },
        {
          label: 'Apply the generalized law',
          formula: '5 = 2 \\cdot 2 + 1 \\;\\Rightarrow\\; \\text{3 edges of one colour from } v',
          explanation: 'Five objects into two boxes, k = 2, n = 2: three edges share a colour. Relabel the colours if needed and call it teal — say to persons 2, 3 and 4.',
        },
        {
          label: 'Split on the edges among them',
          formula: '\\text{some edge among } 23, 34, 24 \\text{ teal} \\;\\Rightarrow\\; \\text{teal triangle through } v',
          explanation: 'If any of the three edges joining 2, 3, 4 is teal, it closes a teal triangle with v: v and its two ends — three mutual acquaintances.',
        },
        {
          label: 'Close the other exit',
          formula: '\\text{all three red} \\;\\Rightarrow\\; \\text{red triangle } \\{2, 3, 4\\}',
          explanation: 'If none of those edges is teal, all three are red — and 2, 3, 4 are three mutual strangers. Either way a monochromatic triangle exists; the case split is exhaustive and the argument never touched the other nine edges.',
        },
      ],
      result: 'Thus there is no third outcome: every 2-colouring of K₆ contains a monochromatic triangle. The whole argument spent one vertex and the generalized pigeonhole at k = 2 — the same law that forced 4 of a suit.',
    },
    {
      kind: 'figure',
      caption: 'Friendship drawn and convicted, with the escape beside it. Left: K₆ — six vertices numbered 1 to 6, edges teal (friends) or red (strangers) — with the teal triangle 1 · 3 · 5 drawn thick, its vertices ringed amber and labelled by the halo; the note beneath records that even this balanced colouring hides TWO teal triangles, 1·3·5 and 2·4·6. Middle: THE ARGUMENT panel — fix person 1; five edges into two colour boxes; 5 = 2·2 + 1 → three share a colour; say teal to 2, 3, 4; then either an edge among them is teal, closing a teal triangle with 1, or all three edges are red, a red triangle among them — no third outcome. Right: K₅ — THE ESCAPE — the pentagon with its rim teal and its five diagonals red, every triple mixing colours, so R(3,3) &gt; 5. The footnotes price the audit: 2¹⁵ = 32768 colourings of K₆, every one caught; K₅ has 2¹⁰ = 1024 and the pentagon escapes — and the deeper Ramsey ground belongs to the Combinatorics book, named forward.',
      svg: dm401F6(
        'Ramsey R(3,3) = 6: a 2-coloured K₆ whose teal triangle 1-3-5 is drawn thick, the fixed-vertex argument panel beside it, and the K₅ pentagon escape inset',
        'A three-part figure. The left part shows the complete graph on six vertices numbered 1 to 6, edges coloured teal for friends and red for strangers, with the teal triangle 1, 3, 5 drawn as thick teal lines, its three vertices ringed in amber and a halo label reading the teal triangle; a note beneath says even the balanced colouring hides two teal triangles. The middle part is a panel titled the argument, spelling the fixed-vertex proof in nine lines: fix person 1, five edges into two colour boxes, five equals two times two plus one, three share a colour, then either an edge among the three closes a teal triangle or all three edges are red, giving a red triangle — no third outcome. The right part shows the pentagon K₅ with its rim teal and diagonals red, captioned the escape, every triple mixes colours, so R(3,3) is greater than 5. Footnotes price the exhaustive audit of 32768 colourings and name the Combinatorics book.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Ramsey, 1930 — and the party costume',
      text: 'Frank Ramsey proved his theorem in 1930, in a paper on formal logic, and died that year at twenty-six; the party-problem costume the world remembers was popularized by Erdős and Szekeres around 1935, and it stuck because it needs no notation: six people, teal and red edges, a forced trio. The number R(3,3) — the smallest n such that every 2-colouring of Kₙ forces a monochromatic triangle — is exactly 6, and it is the only Ramsey number small enough to prove in a first course (R(3,4) = 9 takes a longer argument; R(4,4) = 18 already takes machinery; beyond that the exact values are open). Ramsey theory proper — how large must a structure be before some pattern is unavoidable — is the Combinatorics book’s ground, and this lesson stands at its door and names it forward.',
    },
    {
      kind: 'para',
      text: 'Is six the exact threshold, or does five already force the trio? Five does not, and the witness is a small masterpiece of design — the second lesson of this section, after the quadrant cut. Colour the pentagon: the five rim edges of K₅ teal, the five diagonals red. Now take any three of the five vertices. Some pair of them is adjacent on the rim — three vertices cannot be pairwise non-adjacent on a 5-cycle (0, 2 and 4 look spread out, but 4 and 0 are neighbours) — so some edge is teal. And some pair is non-adjacent — three pairwise-adjacent vertices would be a triangle in the rim, and the rim is a cycle with no triangles — so some edge is red. Every triple mixes both colours: no monochromatic triangle exists anywhere in the pentagon. So five people can arrange acquaintance to dodge the trio, which means R(3,3) is strictly more than 5; and the argument above showed it is at most 6; together, R(3,3) = 6 exactly. The pin engine audited the brute way: all 2¹⁵ = 32768 colourings of K₆ hold a monochromatic triangle, and K₅ has 2¹⁰ = 1024 colourings of which the pentagon is one clean escape. The guarantee and the witness — the conviction and the dodge — are both pinned, and that pairing is what the exam register calls an exact threshold.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the birthday census                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Birthday Census' },
    {
      kind: 'para',
      text: 'How many people must a room hold before two of them probably share a birthday? The instinct is loud and wrong: half of 365, about 183 people. The truth is 23 — a number so small it has carried this problem around the world under the name the birthday paradox, though nothing about it is paradoxical once you ask the right question. And the right question is the lesson’s whole point: the census does not ask whether someone matches a FIXED day (yours); it asks whether SOME pair among the room matches each other. Among n people there are C(n,2) pairs — at n = 23 that is 253 pairs — and the census asks whether any one of them lands. The pile of pairs, not the pile of days, is what drives the probability past half. Watch the registers carefully here, because this is the one section of the lesson where the pigeonhole principle steps back and a probability takes over: 367 people GUARANTEE the shared birthday (a certainty, section one); 23 people make it better-than-even (a likelihood, this section). Two different questions, two different registers, both engine-pinned — and the exam register loves to dress one as the other.',
    },
    {
      kind: 'para',
      text: 'The computation runs by the complement method — Probability Theory’s standing register, and the first place this book has needed it in full. The direct count — add up every arrangement in which at least one pair matches — is a hopeless tangle of overlapping cases; the complement — count the arrangements in which NO pair matches — is one clean product. Let the room fill one person at a time. The first person may be born on any day: 365/365. The second must dodge the first: 364/365. The third must dodge both earlier birthdays: 363/365. Each new person must dodge everyone already seated, and the dodge-chances multiply — sequential, not independent rolls, which is exactly why the product falls so fast. At the 23rd person the numerator has walked down to 343:',
    },
    {
      kind: 'equation',
      latex: 'P(\\text{no shared}) = \\frac{365}{365} \\cdot \\frac{364}{365} \\cdot \\frac{363}{365} \\cdots \\frac{343}{365} = 0.4927028',
      note: 'The falling product at 23 people — twenty-three factors, the numerator walking 365 down to 343. The complement flips it: P(shared) = 1 − 0.4927028 = 0.5072972, just past even. At 22 people the product keeps one more factor (it stops at 344/365) and P(shared) = 0.4756953 — still under. The crossing sits exactly between 22 and 23.',
    },
    {
      kind: 'derivation',
      title: 'The birthday census at 23 — the complement run',
      statement: 'Claim: among 23 people (365 days, uniform, independent) the probability that some pair shares a birthday is 0.5072972 — just past even — while among 22 it is 0.4756953, still under.',
      steps: [
        {
          label: 'Name the complement',
          formula: 'P(\\text{shared}) = 1 - P(\\text{no shared})',
          explanation: 'The direct census must case-split on which of the many pairs collide and how; the complement is a single product — the complement method, the move that makes this computation possible at all.',
        },
        {
          label: 'Run the product',
          formula: 'P(\\text{no shared}) = \\prod_{k=0}^{22} \\frac{365 - k}{365} = 0.4927028',
          explanation: 'Person k + 1 must dodge all k earlier birthdays — a (365 − k)/365 chance each, falling from 365/365 at k = 0 to 343/365 at k = 22. The dodges are sequential: each is conditional on all earlier ones succeeding.',
        },
        {
          label: 'Take the complement',
          formula: 'P(\\text{shared}) = 1 - 0.4927028 = 0.5072972',
          explanation: 'Just past even: 23 people make the shared birthday the better-than-even outcome — the number that made the problem famous.',
        },
        {
          label: 'Check the neighbour',
          formula: 'P(\\text{shared} \\mid 22) = 1 - \\prod_{k=0}^{21} \\frac{365 - k}{365} = 0.4756953',
          explanation: 'One factor fewer — the product stops at 344/365 — and the probability is still under half. The crossing happens between 22 and 23, and the engine pins both sides of it.',
        },
      ],
      result: 'Thus the census verdict: 23 people make a shared birthday more likely than not (0.5072972), 22 do not (0.4756953) — the crossing itself is pinned, and Figure F7 draws the whole curve it sits on.',
    },
    {
      kind: 'figure',
      caption: 'The birthday curve, computed point by point. The teal curve is P(shared) = 1 − the falling product, plotted for every room size from 1 to 50 — 50 computed points, the smooth line through them. The dashed amber even line at 0.5 crosses the curve in the highlighted band between 22 and 23 people: the red dot at 22 reads 0.4756953 (below), the amber dot at 23 reads 0.5072972 (above) — JUST PAST EVEN. Other marked points: 10 → 0.1169482, 30 → 0.7063162, 50 → 0.9703736. The verdict panel names the crossing; the footnotes carry the complement method, the pairs pricing (C(23,2) = 253, each pair a 1-in-365 shot), and the 90% crossing at 41 people (0.9031516) — the register the exam shape quotes.',
      svg: dm401F7(
        'The birthday census: P(shared) computed for room sizes 1 to 50 as a rising teal curve crossing the dashed even line 0.5 between 22 people (0.4756953) and 23 people (0.5072972)',
        'A line plot. The horizontal axis runs from 1 to 50 people; the vertical axis from 0 to 1, with faint gridlines at 0.25, 0.5 and 0.75 and a dashed amber horizontal line at 0.5 labelled the even line. A teal curve rises steeply then flattens, computed at every room size. A narrow amber band marks the crossing region: a red dot at 22 people with a halo label 22, 0.4756953, and a larger amber dot at 23 people with a halo label 23, 0.5072972, joined to the axis by dashed guides. Other labelled points read 10, 0.1169482; 30, 0.7063162; and 50, 0.9703736. A panel states the crossing verdict, and footnotes give the complement method, the 253 pairs pricing, and the 90% crossing at 41.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why 23 — the census asks about pairs',
      text: 'The surprise dissolves the moment you price the census honestly: it asks whether ANY pair matches, and 23 people hold C(23,2) = 253 pairs, each a 1-in-365 shot. The expected number of matching pairs is 253/365 ≈ 0.6931507 — already past a half a pair, which is roughly where the past-half crossing lands (the honest derivation is the complement product; the expectation is the intuition pump, not the proof). The wrong instinct — 183 — answers a different question: how many people until someone probably matches a FIXED day, yours. That question needs about 253 people (each an independent 1/365 shot at your day), and the two questions dress alike enough that the exam register swaps them deliberately. When a birthday item asks about the room, price the pairs; when it asks about one person against the room, price the days. The lesson’s census figure F8 lists both registers side by side so the costume never fools you again.',
    },
    {
      kind: 'table',
      caption: 'The birthday census register — the complement computed at each room size (365 days, uniform and independent, the simplification every honest statement of the problem makes). The even crossing sits between 22 (0.4756953) and 23 (0.5072972); the 90% crossing arrives at 41; by 50 the shared birthday is 0.9703736 likely — near enough to certain for any party. Every value engine-pinned to seven decimals before this table was drawn.',
      head: ['people', 'P(no shared)', 'P(shared)', 'the register note'],
      rows: [
        ['10', '0.8830518', '0.1169482', 'about one chance in nine'],
        ['20', '0.5885616', '0.4114384', 'under even'],
        ['22', '0.5243047', '0.4756953', 'still under — the pinned neighbour'],
        ['23', '0.4927028', '0.5072972', 'JUST PAST EVEN — the crossing'],
        ['30', '0.2936838', '0.7063162', 'better than seven in ten'],
        ['41', '0.0968484', '0.9031516', 'past the 90% crossing'],
        ['50', '0.0296264', '0.9703736', 'near enough to certain'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 3 — reading the census for the exam',
      steps: [
        'Take the even crossing: 23 people — P(no shared) = 0.4927028, so P(shared) = 0.5072972, just past even; the register asks “the minimum n making the shared birthday more likely than not” and the answer is 23, never 183.',
        'Take the 90% crossing: the product falls past 0.1 between 40 people (P(shared) = 0.8912318) and 41 (0.9031516) — so 41 is the least room size clearing ninety percent.',
        'Take the expectation check: C(23,2) = 253 pairs at 1/365 each gives 253/365 ≈ 0.6931507 expected matching pairs — the pile of pairs, the honest intuition pump behind the small crossing.',
        'Check the two registers: the guarantee census needs 367 people (February 29 counted); the likelihood census crosses at 23 — two different questions, two different numbers, both engine-pinned and both quotable.',
      ],
      answer: 'The even crossing at 23 (0.5072972, with 22 at 0.4756953); the 90% crossing at 41 (0.9031516); the expectation 253/365 ≈ 0.6931507 at 23 people; the guarantee at 367 — four numbers, four different questions, all pinned.',
    },
    /* -------------------------------------------------------------- */
    /* 6. the exam shape                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape' },
    {
      kind: 'para',
      text: 'The exam register for this material is stable across the years, and it comes in three costumes. FIRST: the MINIMUM GUARANTEE — “what is the least number of X that guarantees ⋯” — solved by naming the boxes n, naming the threshold k + 1 you want to force, and answering kn + 1: 36 students to force 6 on one weekday (5·7 + 1), 25 cards to force 7 of a suit (6·4 + 1), 11 integers from {1..20} to force a divisible pair (the divisibility register, n = 10). SECOND: the GUARANTEED LOAD — “N objects into n boxes; what is the least load some box must carry?” — answered by the ceiling ⌈N/n⌉ without any factoring: 25 keys into 12 buckets force 3. THIRD: the BIRTHDAY-STYLE COMPLEMENT — the falling product, its flip, and the crossings quotable from the register: 23 for even, 41 for ninety percent. The traps are as stable as the shapes: kn without the + 1 (35 students, 24 cards); the floor where the ceiling belongs; 183 where 23 belongs; and the location question dressed as a guarantee question. Before the quiz, Figure F8 hangs every pinned witness on one wall — the certainty register and the likelihood register side by side, the two genres the exam register loves to swap.',
    },
    {
      kind: 'figure',
      caption: 'The principle census, table-figure form — every pinned witness and its guarantee on one wall. Panel 1, THE BASICS CENSUS: badge 13 — 13 people · 12 months, 4 socks · 3 colours, 367 people · 366 days → the collisions. Panel 2, THE GENERALIZED LAW: badge 4 — kn + 1 into n boxes, 13 cards · 4 suits → 4 of a suit, with the ceiling ⌈13/4⌉ = 4 and the register 9 → 3, 17 → 5, 25 → 7. Panel 3, THE DIVISIBILITY THEOREM: badge n + 1 — any n + 1 from {1..2n} → a divisible pair, by the odd-part write k = odd × 2ʲ, witnessed at n = 3 (any 4 from {1..6}) and n = 4 (any 5 from {1..8}). Panel 4, GEOMETRY AND FRIENDSHIP: badge 6 — 5 points in the unit square → two within √2/2 = 0.7071068; every 2-colouring of K₆ → a monochromatic triangle, with K₅ escaping and R(3,3) = 6. Beneath, THE BIRTHDAY CENSUS — the likelihood register as chips: 10 → 0.1169482, 20 → 0.4114384, 22 → 0.4756953, 23 → 0.5072972 (highlighted — the crossing), 30 → 0.7063162, 50 → 0.9703736 — the one witness that is a probability, not a guarantee.',
      svg: dm401F8(
        'The principle census: four panels for the basics census, the generalized law, the divisibility theorem and geometry and friendship, with the birthday likelihood register as chips beneath',
        'A summary figure. Four panels across the top. Panel one, the basics census, holds a badge 13 and the three witness lines: 13 people and 12 months, 4 socks and 3 colours, 367 people and 366 days, each with its collision guarantee. Panel two, the generalized law, holds a badge 4, the law kn plus 1 into n boxes, the card witness 13 cards among 4 suits giving 4 of a suit, and the ceiling form. Panel three, the divisibility theorem, holds a badge n plus 1, the theorem that any n plus 1 from 1 to 2n contain a divisible pair, keyed by the odd-part write, with the witnesses at n = 3 and n = 4. Panel four, geometry and friendship, holds a badge 6, the unit square guarantee at 0.7071068, and Ramsey R(3,3) = 6 with the K₅ escape. Beneath, six chips list the birthday probabilities from 10 people at 0.1169482 to 50 people at 0.9703736, with 23 highlighted at 0.5072972. Footnotes separate the certainty register from the likelihood register.',
      ),
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS register — three item shapes, four traps',
      text: 'SHAPE ONE — the minimum guarantee: “the minimum number of students needed to guarantee at least 6 born on the same day of the week”. Name the boxes (7 weekdays), name the threshold (k + 1 = 6, so k = 5), answer kn + 1 = 36. The trap: 35 — the even split 5 per weekday is legal, so 35 guarantees nothing. SHAPE TWO — the guaranteed load: “25 keys hashed into 12 buckets; the guaranteed maximum load in some bucket is?” — ⌈25/12⌉ = ⌈2.08⌉ = 3, since 25 = 2·12 + 1. The trap: 2, the floor of the average. SHAPE THREE — the birthday complement: “among 23 people, the probability that some pair shares a birthday” — 1 − 365/365 × 364/365 × ⋯ × 343/365 = 0.5072972. The traps: 183 (the half-the-days instinct — the fixed-day question in costume), and quoting the product 0.4927028 as the answer (the register swap). And the standing trap across all three shapes: the LOCATION question dressed as a guarantee question — the principle never names the box, the pair or the day, and any option that claims it does is wrong on the statute.',
    },
    {
      kind: 'para',
      text: 'The chapter’s arc, named once so it is never a surprise. Lesson 4.2, Inclusion–Exclusion and Derangements, owns the OVERLAP CORRECTIONS: where this lesson guaranteed that collisions and coincidences exist, 4.2 counts them exactly — the size of unions by the alternating census (this book already banked 22 + 18 − 9 = 31 in chapter 1), and the derangement register that counts the arrangements avoiding every collision at once. Lesson 4.3, Linear Recurrence Relations, owns the CLOSED FORMS — the recurrences this book defined in chapter 3 solved by their characteristic equations. Beyond the chapter, the shelf stands ready by name: Combinatorics owns the deeper Ramsey ground and the generating functions; Probability Theory owns the complement method’s formal ground — independence, conditional products, distributions; Advanced Algebra banked the fundamental counting principle this lesson stood on at the door, and the unique factorization behind the odd-part write; Real Analysis will meet this same logic again as the bisection machine — nested intervals halving a search space, the pigeonhole run on the continuum. This lesson’s own work is complete: the statute, the generalized law, the divisibility theorem, the square and K₆, the birthday census — stated, proved, designed, run and priced.',
    },
    /* -------------------------------------------------------------- */
    /* quiz (key [0, 0, 2, 4, 1] — PINNED, exact 00241)                */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Which statement is the statute — what the pigeonhole principle says, and what kind of statement it is?',
          options: [
            'if n + 1 objects are placed into n boxes, some box holds at least two — a guarantee of EXISTENCE, with no promise about which box, which pair, or how to find them',
            'if n objects are placed into n boxes, some box holds at least two — the objects, being many, must collide somewhere',
            'if n + 1 objects are placed into n boxes, some box holds at least two — and inspecting the boxes will reveal WHICH two, in work proportional to the box count',
            'among any n + 1 objects, two are EQUAL — the principle is a statement about duplicates among the objects, not about placements',
            'the principle counts the arrangements of n + 1 objects into n boxes — an exact census in the fundamental-principle style',
          ],
          answer: 0,
          explain: 'The statute is (a): the placement is a function from objects to boxes (1.3’s ground), n + 1 objects into n boxes cannot be injective, and the proof is one line of contradiction (1.4’s engine, run in the derivation) — existence guaranteed, location never. Option (b) is off by one, the classic: n objects into n boxes can sit one per box, so nothing is guaranteed — the + 1 is the entire force, and the exam register’s kn-without-the-+1 trap is exactly this error with a dial on it. Option (c) buys what the principle never sells: it is silent on which pair and on how to find it — finding is a search with a cost (2.1’s machines), and the principle issues guarantees, not methods. Option (d) misstates the objects themselves: the principle is about PLACEMENTS — 13 distinct people collide on a birth month without any two objects being equal — so “two are equal” is a different (and false) claim. Option (e) mistakes the genre: the principle refuses to count arrangements — it certifies a collision must exist; the exact census of arrangements is Advanced Algebra’s fundamental principle, the prerequisite named at the door.',
        },
        {
          q: 'The generalized law at the card register: 13 cards are dealt. What is guaranteed, and why?',
          options: [
            'some suit appears at least 4 times — 13 = 3·4 + 1 objects into n = 4 boxes, so some box holds k + 1 = 4',
            'some suit appears at least 3 times — the average is 13/4 = 3.25, and the guarantee is the average rounded down',
            'some suit appears at least 5 times — the ceiling form gives ⌈13/4⌉ = 5',
            'nothing is guaranteed until the whole deck — 52 cards — because a suit census needs every card dealt',
            'some suit appears exactly 4 times and the others exactly 3 — the ceiling forces the balanced deal',
          ],
          answer: 0,
          explain: '(a) is the register: k = 3, n = 4, kn + 1 = 13, so some suit holds at least 4 — Figure F2 draws the spade row as the conviction, and ⌈13/4⌉ = ⌈3.25⌉ = 4 agrees. Option (b) rounds the wrong way: the guarantee is the CEILING of the average, never the floor, because box loads are whole numbers — and 12 cards CAN sit 3·3·3·3, so the 13th card is exactly what forces the fourth spade. Option (c) miscomputes the ceiling: ⌈3.25⌉ = 4, not 5 — read up to the next whole number, not up two. Option (d) waits for a threshold that already passed: the guarantee arrives at kn + 1 = 13 cards; 52 is the whole deck, four thresholds later. Option (e) turns a floor into an exact census: a 13-card hand may sit 7-2-2-2 — only the MINIMUM load is pinned, and the principle never promises balance.',
        },
        {
          q: 'The divisibility theorem: which row of the witness register is true?',
          options: [
            'any 3 from {1..6} contain a divisible pair — and any 4 from {1..8}',
            'any 4 from {1..6} contain a divisible pair, but 5 from {1..8} do not',
            'any 4 from {1..6} contain a divisible pair (n = 3), and any 5 from {1..8} (n = 4) — the theorem: any n + 1 from {1..2n}',
            'any 5 from {1..6} contain a divisible pair, and any 6 from {1..8}',
            'any 4 from {1..2n} contain a divisible pair, for every n',
          ],
          answer: 2,
          explain: '(c) is the pinned register: at n = 3 the threshold is 4 from {1..6} (the engine audited all C(6,4) = 15 selections — Figure F4 prints every conviction) and at n = 4 it is 5 from {1..8} (all C(8,5) = 56), with the odd-part write as the engine. Option (a) is one short at n = 3: {4, 5, 6} is a 3-selection with no divisible pair (4 divides neither 5 nor 6), so 3 do not suffice — the threshold is n + 1, not n. Option (b) is right at n = 3 and wrong at n = 4: 5 from {1..8} ARE caught — every one of the 56 selections; {5, 6, 7, 8} dodges with only 4. Option (d) oversupplies: 5 from {1..6} and 6 from {1..8} are past the thresholds — true but not the theorem’s register, and the exam wants the exact threshold. Option (e) mismatches the pattern: the theorem pairs n + 1 chosen with the board {1..2n}; “4 from {1..2n}” is far too few when n is large (at n = 10 the board is {1..20} and the threshold is 11).',
        },
        {
          q: 'Friendship: R(3,3) = 6. Which statement is the full truth?',
          options: [
            'R(3,3) = 5 — any 5 people contain 3 mutual acquaintances or 3 mutual strangers',
            'every 2-colouring of K₆ contains a monochromatic triangle, and every 2-colouring of K₅ does too',
            'R(3,3) = 6 because K₆ has 15 edges and 15 exceeds the 2 colours — the pigeonhole on the edges forces the triangle directly',
            'R(3,3) = 6 means some 2-colourings of K₆ lack a monochromatic triangle, but a search always finds one',
            'every 2-colouring of K₆ contains a monochromatic triangle — fix one person, 5 edges into 2 colours force 3 of one colour, and either way a triangle closes — while the pentagon colouring of K₅ escapes',
          ],
          answer: 4,
          explain: '(e) is the whole truth in one line: the fixed-vertex argument runs on the generalized law at k = 2, n = 2 (5 = 2·2 + 1 edges into two colour boxes), and the K₅ pentagon — rim teal, diagonals red, every triple mixing — shows 5 people do not force the trio; together, R(3,3) = 6. Option (a) is refuted by the pentagon itself: its every triple mixes colours, so 5 dodge — that witness is half the theorem. Option (b) is half right and half false: K₆ is caught (every one of the 2¹⁵ = 32768 colourings, audited by the engine) but K₅ escapes — the pentagon stands. Option (c) counts real objects (C(6,2) = 15 edges) and applies the wrong machine: 15 edges into 2 colours forces 8 of one colour — true — but 8 edges do not make a triangle; the argument must run through the FIXED VERTEX, whose five edges are the objects the generalized law reads. Option (d) inverts the quantifier: EVERY colouring of K₆ is caught — that is what R(3,3) ≤ 6 means, and the exhaustive audit confirms it; there is no colouring lacking the triangle.',
        },
        {
          q: 'The birthday census: which row is right?',
          options: [
            'about 183 people are needed for an even chance — half the 365 days',
            '23 people: P(no shared) = 0.4927028, so P(shared) = 0.5072972, just past even — and 22 people stay under at 0.4756953',
            '23 people: P(shared) = 0.4927028 — still under half; the crossing arrives at 24',
            '22 people: P(shared) = 0.5072972 — the crossing happens one person early',
            'the census asks whether someone shares a birthday with the first person asked — about 253 people for an even chance',
          ],
          answer: 1,
          explain: '(b) is the complement run: the falling product 365/365 × 364/365 × ⋯ × 343/365 = 0.4927028, its complement 0.5072972 just past even, and the 22-person room stays under at 0.4756953 — the crossing pinned between the two, drawn in Figure F7. Option (a) is the 183 instinct: it prices the days instead of the pairs — the census asks about C(23,2) = 253 pairs at once, each a 1-in-365 shot, and the crossing arrives where the pairs pile up. Option (c) swaps the registers: 0.4927028 is P(NO shared) at 23 — the product, not its complement — and the crossing does not wait for 24; it happens exactly between 22 and 23. Option (d) moves the crossing one person early: 22 people give 0.4756953, still under half — one factor (344/365) short of the flip. Option (e) describes the OTHER census — one fixed person against the room, which does need roughly 253 people for an even chance — and the exam register deliberately dresses that question in this one’s clothes.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Pigeonhole Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Run the basics census warm. (a) Explain why 13 people force two who share a birth month. (b) Explain why a drawer of socks in 3 colours, pulled blind, guarantees a matching pair at 4 pulls — and why 3 pulls do not. (c) State exactly what the principle promises and what it never promises.',
            solution: [
              'Recall the statute: n + 1 objects placed into n boxes force some box to hold at least two — the placement is a function from objects to boxes (lesson 1.3’s ground).',
              'Run (a): the objects are the 13 people, the boxes the 12 months; 13 = 12 + 1, so two people share a birth month — no inspection needed, the count alone convicts the room.',
              'Run (b): the boxes are the 3 colours; 3 pulls can land one per colour — no pair, and the principle honestly guarantees nothing; the 4th pull enters an occupied colour box, so 4 = 3 + 1 guarantees the matching pair (worst case: three different colours first).',
              'Run (c): the promise is EXISTENCE — some pair shares; it never promises WHICH pair, WHICH box, or any way to find them short of inspecting.',
              'Conclude: three witnesses, one law — 13 into 12, 4 into 3, and (the room-sized version) 367 into 366.',
            ],
            answer: '(a) 13 people, 12 months — two share a month; (b) 4 socks, 3 colours — the 4th repeats a colour, while 3 can sit one per colour; (c) the principle guarantees existence only — never the location, never the pair’s identity.',
          },
          {
            q: 'The leap-day census. Explain why 367 people force a shared birthday, why 366 people do not, and why the honest box count is 366 and not 365.',
            solution: [
              'Recall the box census: a birthday lands on one of the calendar’s days — the boxes are the possible dates.',
              'Run the honest count: 365 common days plus February 29 — 366 boxes, because a leap-day birthday must be allowed for in a guarantee that holds against every legal placement.',
              'Run the law: 367 = 366 + 1 objects into 366 boxes → two people share a birthday, February 29 included.',
              'Check the neighbour: 366 people can fill 366 boxes one each — one birthday per day, leap day included, is legal — so 366 guarantees nothing.',
              'Conclude the contrast: 367 is the GUARANTEE, an absolute certainty; the likelihood census of section five answers a different question with a different number (23).',
            ],
            answer: '367 = 366 + 1 forces the shared birthday; 366 can sit one per box with the leap day included; the honest count is 366 boxes because February 29 earns a box — and the certainty census (367) is a different question from the likelihood census (23).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'The generalized register. How many cards must be dealt to guarantee (a) 3 of a suit, (b) 5 of a suit, (c) 7 of a suit? Give the law, the arithmetic, and the ceiling check for each.',
            solution: [
              'Recall the generalized law: kn + 1 objects into n boxes force some box to hold at least k + 1; here n = 4 (the suits).',
              'Run (a): k = 2 → 2·4 + 1 = 9 cards; the ceiling check ⌈9/4⌉ = ⌈2.25⌉ = 3.',
              'Run (b): k = 4 → 4·4 + 1 = 17 cards; ⌈17/4⌉ = ⌈4.25⌉ = 5.',
              'Run (c): k = 6 → 6·4 + 1 = 25 cards; ⌈25/4⌉ = ⌈6.25⌉ = 7.',
              'Hence the register 9, 17, 25 — and one card fewer each time (8, 16, 24) can sit k per suit exactly, so kn + 1 is the honest threshold throughout.',
            ],
            answer: '(a) 9 cards → 3 of a suit; (b) 17 → 5 of a suit; (c) 25 → 7 of a suit — the law kn + 1 with n = 4, checked by ⌈(kn+1)/4⌉ = k + 1 every time; 8, 16 and 24 cards dodge at k per suit.',
          },
          {
            q: 'The weekday census. (a) How many students force at least 6 born on the same day of the week? (b) How many force at least 10? (c) What is the guaranteed weekday load for 100 students?',
            solution: [
              'Recall the census: 7 boxes (the weekdays), students the objects — the placement is the birth weekday.',
              'Run (a): k + 1 = 6 means k = 5, so kn + 1 = 5·7 + 1 = 36 students; the ceiling check ⌈36/7⌉ = ⌈5.14⌉ = 6.',
              'Run (b): k + 1 = 10 means k = 9, so 9·7 + 1 = 64 students; ⌈64/7⌉ = ⌈9.14⌉ = 10.',
              'Run (c): 100 students into 7 boxes → the guaranteed load is ⌈100/7⌉ = ⌈14.28⌉ = 15.',
              'Hence the guarantee reads the ceiling of the average every time — the exam register’s favourite one-line form.',
            ],
            answer: '(a) 36 students → at least 6 on one weekday (5·7 + 1); (b) 64 → at least 10 (9·7 + 1); (c) 100 students guarantee ⌈100/7⌉ = 15 on some weekday — the ceiling of the average, every time.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'The board at n = 3. For each of the selections {3, 4, 5, 6}, {2, 4, 5, 6} and {2, 3, 5, 6} from {1..6}, find a divisible pair — and explain why {4, 5, 6} shows that 3 selections can dodge, so 4 is the threshold.',
            solution: [
              'Recall the theorem: any n + 1 = 4 chosen from {1..2n} = {1..6} contain a pair with one dividing the other.',
              'Run {3, 4, 5, 6}: 3 | 6 — the only pair (4 divides neither 5 nor 6, 5 divides nothing here).',
              'Run {2, 4, 5, 6}: 2 | 4 (and also 2 | 6) — two certifying pairs.',
              'Run {2, 3, 5, 6}: 2 | 6 (and also 3 | 6) — either certifies.',
              'Check the dodge: {4, 5, 6} — 4 divides neither 5 nor 6, 5 divides nothing — three numbers with no pair, and their odd parts 1, 5, 3 are all different, the dodge at its ceiling.',
              'Conclude: 4 is the exact threshold at n = 3 — the odd-part key explains the pattern at a glance (three numbers, three different odd parts; the fourth must repeat one).',
            ],
            answer: '{3,4,5,6} → 3 | 6; {2,4,5,6} → 2 | 4; {2,3,5,6} → 2 | 6 (also 3 | 6); and {4,5,6} dodges with all odd parts different (1, 5, 3) — so 4 is the exact threshold at n = 3.',
          },
          {
            q: 'The board at n = 4. Choose {3, 4, 6, 7, 8} from {1..8}. Find the divisible pair by the odd-part write, exhibit both writes, and confirm the divisibility.',
            solution: [
              'Recall the key: write each chosen number as odd × 2ʲ — the odd part is the box label.',
              'Run the writes: 3 = 3 × 2⁰; 4 = 1 × 2²; 6 = 3 × 2¹; 7 = 7 × 2⁰; 8 = 1 × 2³.',
              'Take the box census: odd parts 3, 1, 3, 7, 1 — five chosen numbers into the four odd-part boxes 1, 3, 5, 7.',
              'Check the shared box: 3 and 6 both write odd part 3 — so 3 = 3 × 2⁰ and 6 = 3 × 2¹, the smaller dividing the larger with quotient 2.',
              'Conclude: 3 | 6 — the pair the theorem promised, found without scanning the C(5,2) = 10 candidate pairs; and all C(8,5) = 56 selections behave the same (the pin engine ran them).',
            ],
            answer: '3 and 6 share the odd part 3 (3 = 3 × 2⁰ and 6 = 3 × 2¹), so 3 | 6 with quotient 2 — the divisible pair guaranteed for any 5 from {1..8}, found by the box census rather than a scan.',
            figures: [
              {
                caption: 'Solved on the figure: the divisible pair in {3, 4, 6, 7, 8} found by the odd-part write — the five chosen numbers land in the four odd-part boxes 1, 3, 5, 7, and the pair 3 = 3 × 2⁰ and 6 = 3 × 2¹ sharing box 3 is ringed: 3 | 6, quotient 2.',
                svg: dm401S1(),
              },
            ],
          },
          {
            q: 'The measured quadrant. Five points sit in the unit square: (0.10, 0.12), (0.42, 0.39), (0.80, 0.20), (0.75, 0.85), (0.30, 0.95). Name a quadrant holding two of them, measure that pair’s distance, and check the guarantee.',
            solution: [
              'Recall the theorem: 5 points in the unit square → two within √2/2 = 0.7071068 — the four quadrants of side 1/2 are the boxes.',
              'Run the quadrant census: (0.30, 0.95) is top-left; (0.75, 0.85) top-right; (0.80, 0.20) bottom-right; (0.10, 0.12) and (0.42, 0.39) both bottom-left — the doubled quadrant.',
              'Take the measurement: d = √((0.42 − 0.10)² + (0.39 − 0.12)²) = √(0.32² + 0.27²) = √(0.1024 + 0.0729) = √0.1753 = 0.4186884.',
              'Check the guarantee: 0.4186884 ≤ √2/2 = 0.7071068 — met, and bettered by 0.2884184; the guarantee is a ceiling, the measurement a fact.',
              'Conclude: no pair inside one quadrant can exceed the quadrant’s diagonal — the worst case is opposite corners of the side-1/2 square, and this configuration sits well inside it.',
            ],
            answer: 'The bottom-left quadrant holds (0.10, 0.12) and (0.42, 0.39); their distance is √0.1753 = 0.4186884 ≤ √2/2 = 0.7071068 — the guarantee met, and bettered by 0.2884184.',
            figures: [
              {
                caption: 'Solved on the figure: the quadrant pair measured — the two bottom-left points joined by the dashed amber segment at d = 0.4186884, checked against the ceiling √2/2 = 0.7071068 in the census panel beside the square.',
                svg: dm401S2(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). What is the minimum number of students in a class to guarantee that at least 6 were born on the same day of the week? (a) 35 (b) 36 (c) 41 (d) 30 (e) 42.',
            solution: [
              'Recall the shape: a minimum-guarantee item — boxes n = 7 (the weekdays), threshold k + 1 = 6, so k = 5.',
              'Run the law: kn + 1 = 5·7 + 1 = 36 — option (b).',
              'Check the ceiling: ⌈36/7⌉ = ⌈5.14⌉ = 6 — the guaranteed load is exactly 6, and the two forms agree.',
              'Refute (a): 35 = 5·7 can sit exactly 5 per weekday — no day forced to 6; the + 1 is the whole force. Refute (c): 41 = 5·8 + 1 prices eight boxes — the weekday census has seven, the wrong-box trap. Refute (d): 30 = 4·7 + 2 guarantees only ⌈30/7⌉ = 5. Refute (e): 42 = 6·7 does guarantee 6, but it is not MINIMAL — 36 already does the work.',
            ],
            answer: '(b) 36 — 5·7 + 1 = 36 students force some weekday to hold at least 6; 35 can sit 5 per weekday, 41 prices the wrong box count, 30 gives only 5, and 42 is enough but not minimal.',
          },
          {
            q: 'Exam-style (GATE CS register). From the set {1, 2, …, 20}, what is the minimum number of integers that must be chosen to guarantee that one of them divides another? (a) 10 (b) 11 (c) 12 (d) 20 (e) 21.',
            solution: [
              'Recall the divisibility theorem: any n + 1 chosen from {1..2n} contain a divisible pair, by the odd-part write.',
              'Run the census: {1..20} is {1..2n} with n = 10, so the threshold is n + 1 = 11 — option (b).',
              'Check the tightness: the ten numbers {11, 12, …, 20} contain no divisible pair — twice the smallest is 22, already past 20 — so 10 do not suffice.',
              'Refute (a): the dodge {11, …, 20} just named — ten numbers, no pair. Refute (c): 12 also works but is not MINIMAL, and the register asks for the least. Refute (d): 20 is the whole set, far past the threshold. Refute (e): 21 exceeds the set itself — {1..20} has only 20 members to choose.',
            ],
            answer: '(b) 11 — n = 10, so n + 1 = 11 chosen from {1..20} force a divisible pair; the dodge {11, 12, …, 20} shows 10 do not suffice, and 12 is enough but not minimal.',
          },
          {
            q: 'Exam-style (GATE CS register). A hash table has 12 buckets, and 25 keys are hashed into it (no balance assumed). What is the guaranteed maximum load — the least L such that some bucket must hold at least L keys? (a) 1 (b) 2 (c) 3 (d) 4 (e) 5.',
            solution: [
              'Recall the ceiling form: N objects into n boxes force some box to hold at least ⌈N/n⌉.',
              'Run the arithmetic: ⌈25/12⌉ = ⌈2.08⌉ = 3 — option (c).',
              'Check by the law: 25 = 2·12 + 1, so k = 2 and the guaranteed load is k + 1 = 3 — the two forms agree, as they must.',
              'Refute (a): 1 is the trivial guarantee for any nonempty table — true, useless, and not the least STRONG load. Refute (b): 2 is the floor of the average 2.08 — the guarantee is the ceiling, never the floor. Refute (d): 4 would need 3·12 + 1 = 37 keys. Refute (e): 5 would need 4·12 + 1 = 49.',
            ],
            answer: '(c) 3 — ⌈25/12⌉ = ⌈2.08⌉ = 3, since 25 = 2·12 + 1: a bucket holding 3 keys is forced; 4 would need 37 keys and 5 would need 49.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register — the birthday complement). Compute the probability that among 23 people no two share a birthday (365 days, uniform, independent), then the probability some pair does, and verify the register against the 22-person census.',
            solution: [
              'Recall the complement method: P(shared) = 1 − P(no shared) — the direct count is a tangle of overlapping cases, the complement one product (Probability Theory’s register).',
              'Run the product: P(no shared) = 365/365 × 364/365 × ⋯ × 343/365 — 23 falling factors, the numerator walking 365 down to 343.',
              'Take the value: the product equals 0.4927028, so P(shared) = 1 − 0.4927028 = 0.5072972 — just past even.',
              'Check the neighbour: at 22 people the product keeps one more factor (it stops at 344/365) and P(shared) = 0.4756953 — still under half; the crossing sits between 22 and 23.',
              'Hence the census verdict: 23 is the least room size that makes the shared birthday the better-than-even outcome — 0.5072972 against 0.4756953.',
            ],
            answer: 'P(no shared | 23) = 365/365 × 364/365 × ⋯ × 343/365 = 0.4927028, so P(shared) = 0.5072972; at 22 people P(shared) = 0.4756953 — the crossing sits between 22 and 23.',
            figures: [
              {
                caption: 'Solved on the figure: the complement product re-run — the 23 falling numerators 365 down to 343 as chips, the running product computed at seven checkpoints (1.0000000, 0.9728644, 0.8830518, 0.7470987, 0.5885616, 0.5243047) down to 0.4927028, and the flip 1 − 0.4927028 = 0.5072972.',
                svg: dm401S3(),
              },
            ],
          },
          {
            q: 'Exam-style (university register — the guaranteed load). A network routes 100 packets into 8 servers by hash. (a) What load is guaranteed on some server? (b) What is the most even split possible, and what does it say about the guarantee? (c) What minimum number of packets forces a load of 14?',
            solution: [
              'Recall the ceiling form: N objects into n boxes guarantee a load of ⌈N/n⌉ somewhere — no balance assumed, no luck required.',
              'Run (a): ⌈100/8⌉ = ⌈12.5⌉ = 13 — some server holds at least 13 packets.',
              'Run (b): 100 = 12·8 + 4, so the most even split is four servers at 13 and four at 12 — the guarantee of 13 is met exactly, and it cannot be improved by any placement.',
              'Run (c): to force 14, k = 13: kn + 1 = 13·8 + 1 = 105 packets.',
              'Hence the load ladder reads 13 ← 100 packets, 14 ← 105 — the ceiling form as a capacity-planning tool: the guarantee is available before the traffic arrives.',
            ],
            answer: '(a) ⌈100/8⌉ = 13 packets on some server; (b) the most even split is 13, 13, 13, 13, 12, 12, 12, 12 — so 13 is the exact guarantee; (c) 13·8 + 1 = 105 packets force a load of 14.',
          },
          {
            q: 'Exam-style (GATE CS register — the census at 90%). Using the complement method, find the least n for which the probability that some pair among n people shares a birthday exceeds 0.9, and verify the register against the even crossing at 22 and 23.',
            solution: [
              'Recall the complement: P(shared) = 1 − the falling product — the product falls as n grows, so P(shared) climbs.',
              'Run the register: the product falls past 0.1 between n = 40 (P(shared) = 0.8912318) and n = 41 (0.9031516).',
              'Check the crossing: 0.8912318 < 0.9 < 0.9031516, so the least n clearing ninety percent is 41.',
              'Verify the anchors: the even crossing sits at 23 (0.5072972, with 22 at 0.4756953) — the 90% crossing arrives 18 people later.',
              'Conclude: 41 people make the shared birthday a 90%-likely event — the register 0.8912318 → 0.9031516 brackets the threshold, engine-pinned on both sides.',
            ],
            answer: 'n = 41 — P(shared | 40) = 0.8912318 falls short and P(shared | 41) = 0.9031516 clears it; against the even crossing 0.4756953 (22) → 0.5072972 (23), the 90% crossing arrives 18 people later.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research: prove the divisibility theorem in full — among any n + 1 integers chosen from {1, 2, …, 2n}, one divides another — using the odd-part write as the pigeonhole key, and show the threshold is exact by exhibiting n chosen numbers that dodge.',
            solution: [
              'Recall the engine: the pigeonhole principle with n boxes — the work is designing boxes for which co-occupancy IS divisibility.',
              'Name the key: every positive integer k factors uniquely as k = m · 2ʲ with m odd — divide out the 2s; m is the ODD PART, j the 2-height (unique factorization, Advanced Algebra’s ground).',
              'Count the boxes: for k in {1..2n} the odd part m is odd and at most 2n, so m ∈ {1, 3, 5, …, 2n − 1} — exactly n possible odd parts: n boxes.',
              'Run the principle: n + 1 chosen numbers into n odd-part boxes → two of them, a and b, share an odd part m.',
              'Conclude divisibility: a = m · 2ʲ and b = m · 2ⁱ with j ≠ i (the numbers are distinct); taking j below i, b = a · 2ⁱ⁻ʲ — the smaller divides the larger, the quotient a power of two. The shared odd part IS the divisibility.',
              'Refute any improvement: the n numbers {n + 1, n + 2, …, 2n} dodge — every member exceeds n, so twice the smallest is at least 2n + 2, past the board — no member divides another. Hence n + 1 is the exact threshold.',
            ],
            answer: 'Boxes: the n odd parts {1, 3, …, 2n − 1}. The write k = odd × 2ʲ sends each of the n + 1 chosen numbers to its odd part; two share one, and a = m·2ʲ, b = m·2ⁱ with j below i give b = a times a power of two — a | b. Tight: {n+1, …, 2n} (n numbers) has no divisible pair, so n + 1 is exact.',
          },
          {
            q: 'Research: prove Ramsey’s R(3,3) = 6. (a) The upper bound R(3,3) ≤ 6 — every red/teal colouring of the edges of K₆ contains a monochromatic triangle. (b) The lower bound R(3,3) &gt; 5 — exhibit a colouring of K₅ with none.',
            solution: [
              'Recall the register: R(3,3) is the least N such that every 2-colouring of K_N contains a monochromatic triangle — three vertices whose three mutual edges share one colour.',
              'Prove (a) by the generalized law: fix any vertex v of K₆; the 5 edges at v split into 2 colour boxes, and 5 = 2·2 + 1 forces 3 edges of one colour — from v to three vertices x, y, z.',
              'Take the triangle among x, y, z: if any of the three edges xy, yz, zx carries that same colour, it closes a monochromatic triangle with v; if none does, all three carry the other colour — and x, y, z form a monochromatic triangle themselves.',
              'Check the split is exhaustive: each of the three edges is one colour or the other — either some edge matches v’s three, or none does; both exits yield a triangle, and the argument never touched the remaining nine edges.',
              'Prove (b) by the witness: colour the 5-cycle rim of K₅ teal and the five diagonals red. Any three vertices include an adjacent pair (three pairwise non-adjacent vertices cannot fit on a 5-cycle — 0, 2, 4 includes the rim neighbours 4 and 0) and a non-adjacent pair (three pairwise adjacent vertices would form a triangle in the rim, and a 5-cycle has none) — so every triple mixes both colours: no monochromatic triangle.',
              'Conclude: R(3,3) ≤ 6 and R(3,3) &gt; 5, so R(3,3) = 6 — the hinge is the generalized pigeonhole at k = 2, n = 2, and the deeper Ramsey ground belongs to the Combinatorics book.',
            ],
            answer: 'R(3,3) ≤ 6: at a fixed vertex, 5 = 2·2 + 1 edges into two colours force 3 of one colour, and either an edge among the three endpoints matches (a triangle through v) or all three mutual edges are the other colour (a triangle among them). R(3,3) &gt; 5: the pentagon — rim teal, diagonals red — mixes every triple. Hence R(3,3) = 6 exactly.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + the closing walk                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The pigeonhole principle',
      latex: 'n + 1 \\text{ objects into } n \\text{ boxes} \\;\\Longrightarrow\\; \\exists\\, \\text{a box holding } \\geq 2',
      note: 'The statute, k = 1 of the generalized law. Proved by one line of contradiction: if every box held at most one, at most n objects could be placed. Witnesses: 13 people · 12 months; 4 socks · 3 colours; 367 people · 366 days — and never a location named.',
    },
    {
      kind: 'formula',
      name: 'The generalized pigeonhole',
      latex: 'kn + 1 \\text{ into } n \\text{ boxes} \\;\\Longrightarrow\\; \\text{some box} \\geq k + 1; \\qquad \\text{guaranteed load} = \\left\\lceil \\tfrac{N}{n} \\right\\rceil',
      note: 'The working form: the guarantee is the ceiling of the average, never the floor. The pinned witness 13 = 3·4 + 1 → 4 of a suit; the register 9 → 3, 17 → 5, 25 → 7; the exam’s minimum-guarantee items are kn + 1 read aloud.',
    },
    {
      kind: 'formula',
      name: 'The odd-part write',
      latex: 'k = m \\cdot 2^{j} \\quad (m \\text{ odd}); \\qquad \\text{odd}(k) \\in \\{1, 3, 5, \\ldots, 2n - 1\\} \\text{ for } k \\leq 2n',
      note: 'The divisibility key: strip the factors of 2 and keep the odd part — unique by unique factorization. For the board {1..2n} there are exactly n odd parts, the boxes that make divisibility a co-occupancy: 3 = 3 × 2⁰ and 6 = 3 × 2¹ share box 3, and 3 | 6.',
    },
    {
      kind: 'formula',
      name: 'The divisibility theorem',
      latex: 'n + 1 \\text{ chosen from } \\{1, \\ldots, 2n\\} \\;\\Longrightarrow\\; \\exists\\, a \\mid b',
      note: 'Any n + 1 from {1..2n} contain a divisible pair, by the odd-part pigeonhole; and the threshold is exact — {n+1, …, 2n} dodges with n numbers. Exhaustively audited: all 15 selections at n = 3, all 56 at n = 4.',
    },
    {
      kind: 'formula',
      name: 'The unit-square theorem',
      latex: '5 \\text{ points in } [0,1]^2 \\;\\Longrightarrow\\; \\exists\\, \\text{a pair within } \\tfrac{\\sqrt{2}}{2} = 0.7071068',
      note: 'The quadrant cut: four side-1/2 boxes, five points, the statute — and the price of co-occupancy is the small square’s diagonal √((1/2)² + (1/2)²) = √2/2. The cut scales: 10 points and a 3 × 3 grid give √2/3 = 0.4714045.',
    },
    {
      kind: 'formula',
      name: 'The birthday complement',
      latex: 'P(\\text{no shared}) = \\prod_{k=0}^{n-1} \\tfrac{365 - k}{365}; \\qquad P(\\text{shared}) = 1 - P(\\text{no shared})',
      note: 'The falling product and its flip: at n = 23 the product is 0.4927028, so P(shared) = 0.5072972 — just past even; at 22, 0.4756953 — still under. The census asks about C(23,2) = 253 pairs, not about half the days.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'the pigeonhole principle', def: 'The statute: if n + 1 objects are placed into n boxes, some box holds at least two — equivalently, no function from a set of n + 1 objects to a set of n boxes is injective. Proof: one line of contradiction. The guarantee is existence only: never which box, which pair, or how to find them. Dirichlet put it to work in 1834; the exam register has never let it go.' },
        { term: 'the generalized pigeonhole', def: 'The working form: kn + 1 objects into n boxes force some box to hold at least k + 1; equivalently, N objects into n boxes force a load of ⌈N/n⌉ — the ceiling of the average, never the floor. The pinned witness: 13 cards among 4 suits force 4 of a suit. The exam’s minimum-guarantee items are this law read aloud: identify n, set the threshold, answer kn + 1.' },
        { term: 'the odd-part write', def: 'Every positive integer factors uniquely as k = odd × 2ʲ — divide out the 2s, keep the odd part m; unique factorization makes the write single-valued. On the board {1..2n} the odd parts lie among the n odd numbers 1, 3, …, 2n − 1, which makes them the pigeonhole boxes of the divisibility theorem: 3 = 3 × 2⁰ and 6 = 3 × 2¹ share box 3, so 3 | 6.' },
        { term: 'the divisibility theorem', def: 'Any n + 1 integers chosen from {1, …, 2n} contain a pair with one dividing the other — proved by the odd-part pigeonhole, and tight: the n numbers {n+1, …, 2n} dodge, since twice the smallest exceeds the board. Witnessed exhaustively: all 15 selections at n = 3 (any 4 from {1..6}) and all 56 at n = 4 (any 5 from {1..8}).' },
        { term: 'Ramsey number', def: 'R(s, t) is the least N such that every 2-colouring of the edges of K_N contains a red K_s or a teal K_t. The lesson’s register: R(3,3) = 6 — every 2-colouring of K₆ hides a monochromatic triangle (the fixed-vertex argument), while the pentagon colouring of K₅ escapes. The deeper Ramsey ground — R(3,4), R(4,4), the probabilistic bounds — belongs to the Combinatorics book.' },
        { term: 'monochromatic triangle', def: 'Three vertices whose three mutual edges all carry one colour — in the party costume, three mutual acquaintances (teal) or three mutual strangers (red). Every 2-colouring of K₆ contains one; the pentagon colouring of K₅ (rim one colour, diagonals the other) contains none — every triple mixes colours, which is the escape witness behind R(3,3) = 6.' },
        { term: 'the guarantee', def: 'The principle’s register of promise: an EXISTENCE claim with no location attached. The guarantee is a floor (the placement may collide everywhere), it is exact at the threshold (kn + 1 forces k + 1, and kn does not), and it never names the box, the pair or the day. Contrast the measurement — a fact about one configuration — and the likelihood — the birthday census’s probability.' },
        { term: 'the birthday census', def: 'The likelihood register: among 23 people, P(no shared birthday) = 365/365 × 364/365 × ⋯ × 343/365 = 0.4927028, so P(shared) = 0.5072972 — just past even; 22 stay under at 0.4756953. Not a guarantee (367 people are the certainty): a probability, and the exam register loves to dress one as the other.' },
        { term: 'the complement method', def: 'Count the opposite and subtract: P(some pair shares) = 1 − P(no pair shares). The move that makes the birthday census computable — the direct count tangles over which pairs collide; the complement is one sequential product, each factor the chance that the next person dodges all earlier birthdays. Probability Theory’s standing register, imported whole.' },
        { term: 'the Dirichlet drawer principle', def: 'The pigeonhole principle’s 1834 name — the Schubfachprinzip, the drawer principle — from Dirichlet’s number-theoretic work; the English birds-and-holes costume arrived later. The statute underneath never changed: n + 1 objects into n boxes, a forced collision, an existence guarantee with no location attached.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one stated the obvious as a statute: n + 1 objects into n boxes force a collision — the placement a function (1.3), the proof a contradiction (1.4) — and ran the basics census warm: 13 people among 12 months, 4 socks among 3 colours, 367 people among 366 days, with the warning priced that the principle guarantees existence and never location. Section two stretched the law to the generalized form kn + 1 — the card register’s 13 cards forcing 4 of a suit, the ceiling form ⌈(kn+1)/n⌉ = k + 1, and the register 9 → 3, 17 → 5, 25 → 7. Section three built the divisibility theorem: any n + 1 from {1..2n} contain a divisible pair, by the odd-part write k = odd × 2ʲ — the boxes designed, the divisibility manufactured — witnessed exhaustively at n = 3 (all 15 selections) and n = 4 (all 56). Section four took the principle to geometry and friendship: 5 points in the unit square force two within √2/2 = 0.7071068 by the quadrant cut, and every 2-colouring of K₆ hides a monochromatic triangle while the pentagon K₅ escapes — R(3,3) = 6, the generalized law at k = 2 as the hinge. Section five ran the birthday census by the complement method: 23 people make the shared birthday better-than-even at 0.5072972, with 22 under at 0.4756953, and the surprise priced honestly against C(23,2) = 253 pairs. Section six read the exam shape — the minimum guarantee, the guaranteed load, the birthday complement, and their four standing traps — and named the arc: 4.2 the overlap corrections, 4.3 the recurrences. The guarantee is yours now — stated, proved, designed, run and priced; the exact counts it promises nothing about are the next lesson’s toll.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm402 seat:     */
/* green-ink / teal / amber family, the census hues; every hex pinned  */
/* by the spec, the cross-seat collision law honored — dm402c, never   */
/* a bare dm)                                                          */
/* ------------------------------------------------------------------ */
const dm402c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, axis numerals
  green: '#16a34a', // vivid green — structure strokes, positive terms, the axes
  teal: '#0d9488', // vivid teal — registers, circles, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — the 5-register, key pinned values
  orange: '#ea580c', // vivid orange — the double-counted zones, witnesses
  red: '#dc2626', // vivid red — the overlap hatches, refunds, warnings
  panel: '#fef3c7', // amber tinted panel
  panel2: '#ffedd5', // orange tinted panel
  sep: '#fcd34d', // amber-300 separators, band fills
  faint: '#5eead4', // teal-300 faint grids, box fills
  white: '#ffffff',
  paper: '#fffdf5',
}
const f402 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm402 SVG helpers (plain text only — no $, no carets, minus is     */
/* U+2212; the XML law holds: inside these strings, < is &lt; and      */
/* & is &amp;, never raw; the halo variant strokes white BEHIND the    */
/* glyph via paint-order)                                              */
/* ------------------------------------------------------------------ */
const dm402Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm402c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f402}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm402Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm402c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f402}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm402c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm402Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm402c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm402Dot = (x: number, y: number, color = dm402c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm402Circ = (cx: number, cy: number, r: number, color = dm402c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm402Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm402Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm402Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm402c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm402Line(sx, sy, ex, ey, color, w, dash) + dm402Head(x2, y2, ux, uy, color) +
    (both ? dm402Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — disc r = 17, digit ≥ 10.5, dark digit, colour in the ring */
const dm402Badge = (x: number, y: number, s: string, ring = dm402c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm402c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f402}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** filled polygon through points — the region fills */
const dm402Poly = (pts: Array<[number, number]>, fill: string, fillOp: number): string => {
  const s = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  return `<polygon points="${s}" fill="${fill}" fill-opacity="${fillOp}" stroke="none"/>`
}

/** code-computed smooth curve through sample points (Catmull-Rom       */
/** converted to cubic Bézier segments)                                 */
const dm402Smooth = (pts: Array<[number, number]>, color: string, w: number, dash = ''): string => {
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
const dm402Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the two-set Venn: the naive sum pays the both-9    */
/* twice (the hatched lens), the law refunds one copy:                 */
/* 22 + 18 − 9 = 31 at least one, 40 − 31 = 9 neither                  */
/* ------------------------------------------------------------------ */
const dm402F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE OVERLAP CORRECTION — THE BOTH-9 PAID TWICE, REFUNDED ONCE', 12.5, dm402c.ink, 'middle', '700'))
  /* the universe — the class of 40 */
  parts.push(dm402Rect(42, 42, 520, 324, dm402c.paper, 0.9, dm402c.sep, 1.8))
  parts.push(dm402Txt(58, 62, 'U — the class of 40', 10.5, dm402c.mid, 'start', '700'))
  /* the two circles, centers 160 apart */
  const ax = 196, bx = 356, cy = 214, r = 116
  parts.push(`<circle cx="${ax}" cy="${cy}" r="${r}" fill="${dm402c.teal}" fill-opacity="0.16" stroke="${dm402c.teal}" stroke-width="3"/>`)
  parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm402c.amber}" fill-opacity="0.16" stroke="${dm402c.amber}" stroke-width="3"/>`)
  /* the lens — the overlap, hatched red: paid twice by the naive sum */
  const hh = Math.sqrt(r * r - 80 * 80)
  const mx = (ax + bx) / 2
  parts.push(`<defs><pattern id="h402f1" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="${dm402c.red}" stroke-width="2.4"/></pattern></defs>`)
  parts.push(`<path d="M ${mx} ${(cy - hh).toFixed(1)} A ${r} ${r} 0 0 1 ${mx} ${(cy + hh).toFixed(1)} A ${r} ${r} 0 0 1 ${mx} ${(cy - hh).toFixed(1)} Z" fill="url(#h402f1)" stroke="${dm402c.red}" stroke-width="2.4"/>`)
  /* the set labels above the circles */
  parts.push(dm402Halo(150, 84, 'M — mathematics: 22', 11.5, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Halo(402, 84, 'C — computer science: 18', 11.5, dm402c.amber, 'middle', '700'))
  /* the region counts */
  parts.push(dm402Txt(148, 172, '13', 21, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(148, 192, 'math only', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(276, 208, '9', 21, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(276, 228, 'both — the lens', 9.5, dm402c.red, 'middle', '700'))
  parts.push(dm402Txt(404, 172, '9', 21, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(404, 192, 'CS only', 10, dm402c.amber, 'middle'))
  parts.push(dm402Txt(92, 330, 'neither = 9', 11.5, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(92, 348, '40 − 31', 10, dm402c.mid, 'middle'))
  /* the union census panel */
  parts.push(dm402Rect(584, 60, 160, 292, dm402c.panel, 0.5, dm402c.sep, 1.6))
  parts.push(dm402Txt(664, 84, 'THE UNION CENSUS', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(664, 118, '22 + 18', 16, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(664, 144, '− 9', 16, dm402c.red, 'middle', '700'))
  parts.push(dm402Txt(664, 172, '= 31', 16, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(664, 196, 'at least one subject', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(664, 228, 'neither: 40 − 31 = 9', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(664, 260, 'the naive 22 + 18 = 40', 10.5, dm402c.red, 'middle'))
  parts.push(dm402Txt(664, 278, 'pays the both-9 twice —', 10.5, dm402c.red, 'middle'))
  parts.push(dm402Txt(664, 296, 'and would enroll the', 10.5, dm402c.red, 'middle'))
  parts.push(dm402Txt(664, 314, 'whole class in something', 10.5, dm402c.red, 'middle'))
  parts.push(dm402Txt(664, 340, 'audit: 13+9+9+9 = 40', 10.5, dm402c.ink, 'middle', '700'))
  /* the footnotes */
  parts.push(dm402Txt(380, 388, 'the law: |A ∪ B| = |A| + |B| − |A ∩ B| — the refund restores a double payment to a single one; the overlap keeps exactly one seat at the census', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 410, 'the neither-count closes the register: the complement of a union is the universe minus the union — 40 − 31 = 9, lesson 1.3’s census recalled whole', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 428, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the three-set Venn, the alternating census         */
/* colour-coded: singles green, pairwise lenses hatched red, the       */
/* triple zone teal — 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74              */
/* ------------------------------------------------------------------ */
const dm402F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE ALTERNATING CENSUS — 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74', 12.5, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(380, 44, 'DIVISIBLE BY 2, 3 OR 5 IN 1..100 — EVERY REGION OF THE DIAGRAM PRICED', 10.5, dm402c.mid, 'middle', '700'))
  const r = 100
  const A: [number, number] = [295, 190]
  const B: [number, number] = [425, 190]
  const C: [number, number] = [360, 300]
  const circ = (cc: [number, number], fill: string): string =>
    `<circle cx="${cc[0]}" cy="${cc[1]}" r="${r}" fill="${fill}" fill-opacity="0.15" stroke="${fill}" stroke-width="2.8"/>`
  parts.push(circ(A, dm402c.teal))
  parts.push(circ(B, dm402c.amber))
  parts.push(circ(C, dm402c.green))
  /* the red hatch pattern for every pairwise lens */
  parts.push(`<defs><pattern id="h402f2" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="${dm402c.red}" stroke-width="2.2"/></pattern></defs>`)
  /* geometry helpers — every point code-computed */
  const norm = (a: number): number => {
    let t = a
    while (t > Math.PI) t -= 2 * Math.PI
    while (t < -Math.PI) t += 2 * Math.PI
    return t
  }
  const arcPts = (cc: [number, number], a1: number, a2: number, n = 14): string => {
    const s: string[] = []
    for (let i = 0; i <= n; i++) {
      const a = a1 + ((a2 - a1) * i) / n
      s.push(`${(cc[0] + r * Math.cos(a)).toFixed(1)},${(cc[1] + r * Math.sin(a)).toFixed(1)}`)
    }
    return s.join(' ')
  }
  const lensPts = (p: [number, number], q: [number, number]): Array<[number, number]> => {
    const dx = q[0] - p[0], dy = q[1] - p[1]
    const d = Math.hypot(dx, dy)
    const a = d / 2
    const h = Math.sqrt(r * r - a * a)
    const mx = p[0] + (a * dx) / d, my = p[1] + (a * dy) / d
    return [
      [mx - (h * dy) / d, my + (h * dx) / d],
      [mx + (h * dy) / d, my - (h * dx) / d],
    ]
  }
  const lensPath = (p: [number, number], q: [number, number]): string => {
    const [P1, P2] = lensPts(p, q)
    const phi = Math.atan2(q[1] - p[1], q[0] - p[0])
    const t1 = norm(Math.atan2(P1[1] - p[1], P1[0] - p[0]) - phi)
    const t2 = norm(Math.atan2(P2[1] - p[1], P2[0] - p[0]) - phi)
    const arc1 = arcPts(p, phi + t1, phi + t2)
    const psi = phi + Math.PI
    const s1 = norm(Math.atan2(P2[1] - q[1], P2[0] - q[0]) - psi)
    const s2 = norm(Math.atan2(P1[1] - q[1], P1[0] - q[0]) - psi)
    const arc2 = arcPts(q, psi + s1, psi + s2)
    return `<polygon points="${arc1} ${arc2}" fill="url(#h402f2)" stroke="${dm402c.red}" stroke-width="1.8"/>`
  }
  /* the three pairwise lenses, hatched */
  parts.push(lensPath(A, B))
  parts.push(lensPath(A, C))
  parts.push(lensPath(B, C))
  /* the triple zone — the curvilinear triangle, filled solid teal on top */
  const inC = (p: [number, number]): boolean => Math.hypot(p[0] - C[0], p[1] - C[1]) < r
  const inA = (p: [number, number]): boolean => Math.hypot(p[0] - A[0], p[1] - A[1]) < r
  const inB = (p: [number, number]): boolean => Math.hypot(p[0] - B[0], p[1] - B[1]) < r
  const ab = lensPts(A, B).find((p) => inC(p)) as [number, number]
  const ac = lensPts(A, C).find((p) => inB(p)) as [number, number]
  const bc = lensPts(B, C).find((p) => inA(p)) as [number, number]
  const G: [number, number] = [
    (ab[0] + ac[0] + bc[0]) / 3,
    (ab[1] + ac[1] + bc[1]) / 3,
  ]
  const centreArc = (x: [number, number], v1: [number, number], v2: [number, number]): string => {
    const phi = Math.atan2(G[1] - x[1], G[0] - x[0])
    const t1 = norm(Math.atan2(v1[1] - x[1], v1[0] - x[0]) - phi)
    const t2 = norm(Math.atan2(v2[1] - x[1], v2[0] - x[0]) - phi)
    return arcPts(x, phi + t1, phi + t2, 10)
  }
  const centre =
    `<polygon points="${centreArc(A, ab, ac)} ${centreArc(C, ac, bc)} ${centreArc(B, bc, ab)}" fill="${dm402c.faint}" fill-opacity="0.95" stroke="${dm402c.tealInk}" stroke-width="1.8"/>`
  parts.push(centre)
  /* the region prices */
  parts.push(dm402Txt(240, 160, '50', 17, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(240, 178, '2s only', 9.5, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(480, 160, '33', 17, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(480, 178, '3s only', 9.5, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(360, 356, '20', 17, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(360, 374, '5s only', 9.5, dm402c.tealInk, 'middle'))
  parts.push(dm402Halo(360, 152, '− 16', 15, dm402c.red, 'middle', '700'))
  parts.push(dm402Halo(296, 254, '− 10', 15, dm402c.red, 'middle', '700'))
  parts.push(dm402Halo(424, 254, '− 6', 15, dm402c.red, 'middle', '700'))
  parts.push(dm402Halo(360, 232, '+ 3', 15, dm402c.tealInk, 'middle', '700'))
  /* the set names */
  parts.push(dm402Halo(238, 88, 'A — the 2s', 11, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Halo(482, 88, 'B — the 3s', 11, dm402c.amber, 'middle', '700'))
  parts.push(dm402Halo(360, 418, 'C — the 5s', 11, dm402c.green, 'middle', '700'))
  /* the ledger panel */
  parts.push(dm402Rect(560, 96, 186, 210, dm402c.white, 0.9, dm402c.sep, 1.6))
  parts.push(dm402Txt(653, 120, 'THE TERMS, CODED', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Rect(576, 136, 16, 16, dm402c.green, 0.45, dm402c.green, 1.4))
  parts.push(dm402Txt(600, 149, 'singles: 103', 10.5, dm402c.ink, 'start', '600'))
  parts.push(dm402Rect(576, 164, 16, 16, dm402c.red, 0.35, dm402c.red, 1.4))
  parts.push(dm402Txt(600, 177, 'pairs: −32', 10.5, dm402c.ink, 'start', '600'))
  parts.push(dm402Rect(576, 192, 16, 16, dm402c.faint, 0.9, dm402c.tealInk, 1.4))
  parts.push(dm402Txt(600, 205, 'the triple: +3', 10.5, dm402c.ink, 'start', '600'))
  parts.push(dm402Txt(653, 240, '50 + 33 + 20 = 103', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(653, 262, '− 16 − 10 − 6 = − 32', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(653, 284, '+ 3 = 74', 11, dm402c.green, 'middle', '700'))
  /* the footnotes */
  parts.push(dm402Txt(380, 444, 'the multiples of 30 — 30, 60, 90 — were paid three times as singles and refunded three times as pairs: net zero — so the law restores ONE seat, the +3', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 466, 'each of the seven zones of the diagram carries its term of the census: three singles, three pairwise refunds, one triple restored', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 480, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the divisibility register: the 1..100 grid, the    */
/* 3s teal, the 5s amber, the six 15s orange and double-ringed —       */
/* the union 33 + 20 − 6 = 47                                          */
/* ------------------------------------------------------------------ */
const dm402F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE DIVISIBILITY REGISTER — 3s AND 5s ACROSS 1..100', 13, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(186, 42, 'the grid, cell by cell', 10.5, dm402c.mid, 'middle', '700'))
  const cellFill = (n: number): { fill: string; ring: string; op: number; w: number } => {
    if (n % 15 === 0) return { fill: dm402c.orange, ring: dm402c.red, op: 0.5, w: 2.4 }
    if (n % 3 === 0) return { fill: dm402c.teal, ring: dm402c.tealInk, op: 0.4, w: 1.1 }
    if (n % 5 === 0) return { fill: dm402c.amber, ring: dm402c.amber, op: 0.4, w: 1.1 }
    return { fill: dm402c.paper, ring: dm402c.ink, op: 0.9, w: 0.7 }
  }
  for (let n = 1; n <= 100; n++) {
    const row = Math.floor((n - 1) / 10)
    const col = (n - 1) % 10
    const x = 36 + col * 29
    const y = 56 + row * 29
    const c = cellFill(n)
    const hot = n % 3 === 0 || n % 5 === 0
    parts.push(dm402Rect(x, y, 27, 27, c.fill, c.op, c.ring, c.w))
    parts.push(dm402Txt(x + 13.5, y + 18, `${n}`, 9.5, hot ? dm402c.ink : dm402c.mid, 'middle', hot ? '700' : '400'))
  }
  /* the legend chips */
  const chip = (y: number, fill: string, ring: string, op: number): string =>
    dm402Rect(366, y, 18, 18, fill, op, ring, 1.6)
  parts.push(chip(64, dm402c.teal, dm402c.tealInk, 0.4))
  parts.push(dm402Txt(392, 77, 'multiples of 3 — 33 cells', 11, dm402c.ink, 'start', '600'))
  parts.push(chip(94, dm402c.amber, dm402c.amber, 0.4))
  parts.push(dm402Txt(392, 107, 'multiples of 5 — 20 cells', 11, dm402c.ink, 'start', '600'))
  parts.push(chip(124, dm402c.orange, dm402c.red, 0.5))
  parts.push(dm402Txt(392, 137, 'multiples of 15 — 6 cells, in BOTH registers', 11, dm402c.red, 'start', '700'))
  /* the union panel */
  parts.push(dm402Rect(366, 158, 380, 156, dm402c.panel, 0.5, dm402c.sep, 1.6))
  parts.push(dm402Txt(556, 182, 'THE UNION CENSUS', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(556, 210, '⌊100/3⌋ = 33   ⌊100/5⌋ = 20   ⌊100/15⌋ = 6', 11.5, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(556, 240, '33 + 20 − 6 = 47', 15, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(556, 266, 'divisible by 3 or 5 — 47 cells of the hundred', 10.5, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(556, 294, 'neither: 100 − 47 = 53', 11.5, dm402c.ink, 'middle', '700'))
  /* the footnotes */
  parts.push(dm402Txt(380, 354, 'the six orange cells — 15, 30, 45, 60, 75, 90 — are the census’s hinge: paid once by the 3-register,', 8.0, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 365.2, 'once by the 5-register, refunded once by the law', 8.0, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 380, 'the register generalises: 2, 3 or 5 runs the same grid through three sets — the 74 of the alternating census, next figure', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 392, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the surjection machine: 6 inputs into 3 boxes,    */
/* the ledger 3⁶ = 729 all, − 3·2⁶ = 192 box-missers,                 */
/* + 3 the constants: 729 − 192 + 3 = 540                              */
/* ------------------------------------------------------------------ */
const dm402F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE SURJECTION MACHINE — ONTO FROM A 6-SET TO A 3-SET', 13, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(140, 44, 'THE DOMAIN — SIX INPUTS', 10.5, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Txt(330, 44, 'THE CODOMAIN — THREE BOXES', 10.5, dm402c.tealInk, 'middle', '700'))
  const names = ['a', 'b', 'c', 'd', 'e', 'f']
  const dy = [92, 128, 164, 200, 236, 272]
  for (let i = 0; i < 6; i++) {
    parts.push(dm402Dot(130, dy[i], dm402c.teal, 7))
    parts.push(dm402Txt(102, dy[i] + 4, names[i], 12, dm402c.ink, 'middle', '700'))
  }
  const boxes = [116, 186, 256]
  for (let j = 0; j < 3; j++) {
    parts.push(dm402Rect(292, boxes[j] - 20, 76, 40, dm402c.faint, 0.5, dm402c.teal, 2.2))
    parts.push(dm402Txt(330, boxes[j] + 5, `${j + 1}`, 15, dm402c.tealInk, 'middle', '700'))
  }
  /* a sample onto function: all three boxes hit */
  const send = [0, 1, 2, 0, 2, 1]
  for (let i = 0; i < 6; i++) parts.push(dm402Arrow(140, dy[i], 288, boxes[send[i]], dm402c.teal, 1.8))
  parts.push(dm402Txt(206, 306, 'the drawn sample is ONTO — every box hit', 10.5, dm402c.green, 'middle', '700'))
  /* the ledger */
  parts.push(dm402Rect(424, 56, 322, 252, dm402c.panel, 0.5, dm402c.sep, 1.6))
  parts.push(dm402Txt(585, 80, 'THE LEDGER — WHICH FUNCTIONS COUNT', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(585, 108, 'all functions: each input picks a box', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(585, 132, '3⁶ = 729', 15, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(585, 162, 'miss a FIXED box: 2⁶ = 64 each', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(585, 184, 'miss some box: 3 · 2⁶ = 192 — SUBTRACT', 11, dm402c.red, 'middle', '700'))
  parts.push(dm402Txt(585, 214, 'miss TWO fixed boxes: 1⁶ = 1 each', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(585, 236, 'the three constants, paid twice above: RESTORE 3', 10.5, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(585, 266, '729 − 192 + 3 = 540', 15, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(585, 292, 'not onto: 729 − 540 = 189', 10.5, dm402c.mid, 'middle'))
  /* the formula footnotes */
  parts.push(dm402Txt(380, 340, 'onto(m → n) = nᵐ − C(n,1)(n−1)ᵐ + C(n,2)(n−2)ᵐ − ⋯ — the alternating census run on the missed boxes', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 362, 'a constant function misses TWO boxes — subtracted once per missed box — so the census restores it once: that is the +3', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the derangement register: !3 and !4 listed as      */
/* chip rows, !5 = 44 and !6 = 265 read off the alternating formula    */
/* ------------------------------------------------------------------ */
const dm402F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE DERANGEMENT REGISTER — !3 THROUGH !6', 13, dm402c.ink, 'middle', '700'))
  const chip = (x: number, y: number, v: number, col: string): string =>
    dm402Rect(x, y, 24, 30, dm402c.white, 0.95, col, 2) +
    dm402Txt(x + 12, y + 21, `${v}`, 14, dm402c.ink, 'middle', '700')
  const row = (cx: number, y: number, digits: number[], col: string): string => {
    const cw = 26
    const total = digits.length * cw + (digits.length - 1) * 4
    const x0 = cx - total / 2
    let s = ''
    for (let j = 0; j < digits.length; j++) s += chip(x0 + j * (cw + 4), y, digits[j], col)
    return s
  }
  const panels = [
    { x: 16, w: 178, head: '!3 = 2' },
    { x: 202, w: 178, head: '!4 = 9' },
    { x: 388, w: 178, head: '!5 = 44' },
    { x: 574, w: 178, head: '!6 = 265' },
  ]
  for (const p of panels) parts.push(dm402Rect(p.x, 38, p.w, 246, dm402c.white, 0.9, dm402c.sep, 1.6))
  parts.push(dm402Txt(105, 62, '!3 = 2', 15, dm402c.ink, 'middle', '700'))
  parts.push(row(105, 80, [2, 3, 1], dm402c.teal))
  parts.push(row(105, 124, [3, 1, 2], dm402c.teal))
  parts.push(dm402Txt(105, 196, 'every digit displaced —', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(105, 214, 'no hat home, either row', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(105, 236, 'the two of them, listed in full', 10, dm402c.mid, 'middle', '700'))
  parts.push(dm402Txt(105, 256, 'row: 2 3 1 and 3 1 2', 10, dm402c.mid, 'middle'))
  parts.push(dm402Txt(291, 62, '!4 = 9', 15, dm402c.ink, 'middle', '700'))
  parts.push(row(291, 84, [2, 1, 4, 3], dm402c.teal))
  parts.push(dm402Txt(291, 158, 'and eight more — 9 in all:', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(291, 176, '2143, 2341, 2413, 3142,', 9.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(291, 192, '3412, 3421, 4123, 4312, 4321', 9.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(291, 216, 'listing dies at !5 —', 10, dm402c.mid, 'middle', '700'))
  parts.push(dm402Txt(291, 234, 'the formula takes over', 10, dm402c.mid, 'middle'))
  parts.push(dm402Txt(477, 62, '!5 = 44', 15, dm402c.ink, 'middle', '700'))
  parts.push(dm402Rect(433, 96, 88, 42, dm402c.panel2, 0.85, dm402c.orange, 2.4))
  parts.push(dm402Txt(477, 124, '44', 19, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(477, 166, '120·(1 − 1 + 1/2 − 1/6', 10, dm402c.ink, 'middle'))
  parts.push(dm402Txt(477, 184, '+ 1/24 − 1/120) = 44', 10, dm402c.ink, 'middle'))
  parts.push(dm402Txt(477, 212, 'the alternating sum = 11/30,', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(477, 230, 'and 120 · 11/30 = 44', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(663, 62, '!6 = 265', 15, dm402c.ink, 'middle', '700'))
  parts.push(dm402Rect(609, 96, 108, 42, dm402c.panel2, 0.85, dm402c.orange, 2.4))
  parts.push(dm402Txt(663, 124, '265', 19, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(663, 166, '720·(1 − 1 + 1/2 − 1/6 + 1/24', 9.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(663, 184, '− 1/120 + 1/720) = 265', 10, dm402c.ink, 'middle'))
  parts.push(dm402Txt(663, 212, 'the alternating sum = 265/720,', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(663, 230, 'and 720 · 265/720 = 265', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(380, 314, 'no digit home, in any row — the register grows by the alternating formula, not by listing; !5 and !6 are read off the sum, never enumerated', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 336, 'the proportions as they fall: 2/6 = 0.3333333, 9/24 = 0.375, 44/120 = 0.3666667, 265/720 = 0.3680556 — the limit taking shape', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 356, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the hat-check story: six hats, the 6-cycle return  */
/* drawn, the ledger 720 total, 265 nobody right, 455 somebody right   */
/* ------------------------------------------------------------------ */
const dm402F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE HAT-CHECK PROBLEM — 265 WRONG WAYS AGAINST 720', 13, dm402c.ink, 'middle', '700'))
  const gy = [96, 132, 168, 204, 240, 276]
  for (let i = 0; i < 6; i++) {
    /* the hat: brim plus crown */
    parts.push(dm402Rect(74, gy[i] - 4, 28, 4, dm402c.teal, 0.9, dm402c.tealInk, 1.4))
    parts.push(dm402Rect(80, gy[i] - 20, 16, 16, dm402c.faint, 0.8, dm402c.tealInk, 1.4))
    parts.push(dm402Txt(88, gy[i] + 18, `hat ${i + 1}`, 9.5, dm402c.tealInk, 'middle'))
  }
  for (let i = 0; i < 6; i++) {
    parts.push(dm402Dot(306, gy[i], dm402c.amber, 7))
    parts.push(dm402Txt(322, gy[i] + 4, `guest ${i + 1}`, 10.5, dm402c.ink, 'start', '600'))
  }
  /* the drawn return: hat i to guest i+1, wrapping — a 6-cycle, nobody right */
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6
    parts.push(dm402Arrow(104, gy[i] - 6, 294, gy[j], dm402c.teal, 1.8))
  }
  parts.push(dm402Txt(196, 306, 'the drawn return: hat 1 to guest 2, hat 2 to guest 3, ⋯, hat 6 to guest 1', 10.5, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(196, 324, 'a 6-cycle — nobody right, one of the 265', 10.5, dm402c.green, 'middle', '700'))
  /* the ledger */
  parts.push(dm402Rect(424, 56, 320, 240, dm402c.panel, 0.5, dm402c.sep, 1.6))
  parts.push(dm402Txt(584, 80, 'THE LEDGER', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(584, 108, 'all returns: 6! = 720', 12, dm402c.ink, 'middle', '600'))
  parts.push(dm402Txt(584, 138, 'nobody right: !6 = 265', 12.5, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(584, 168, 'somebody right: 720 − 265 = 455', 12, dm402c.ink, 'middle', '600'))
  parts.push(dm402Txt(584, 202, 'the proportion: 265/720 = 0.3680556', 12, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(584, 232, 'the limit it tends to: 1/e = 0.3678794', 11, dm402c.red, 'middle', '700'))
  parts.push(dm402Txt(584, 262, 'the gap: 0.0001762 — under 1/7! = 0.0001984', 10, dm402c.mid, 'middle'))
  /* the proportion bar: the 720 returns split 265 to 455 */
  const barX = 60, barW = 360, barY = 350
  const greenW = (265 / 720) * barW
  parts.push(dm402Rect(barX, barY, greenW, 16, dm402c.green, 0.65, dm402c.green, 1.2))
  parts.push(dm402Rect(barX + greenW, barY, barW - greenW, 16, dm402c.amber, 0.4, dm402c.amber, 1.2))
  parts.push(dm402Txt(barX + greenW / 2, barY + 30, '265 nobody right', 10, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(barX + greenW + (barW - greenW) / 2, barY + 30, '455 somebody right', 10, dm402c.amber, 'middle', '700'))
  parts.push(dm402Txt(584, barY + 12, 'the 720 returns, split 265 : 455', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 392, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the proportion curve: !n/n! from n = 1 to n = 8,   */
/* zigzagging onto the dashed limit line 1/e = 0.3678794               */
/* ------------------------------------------------------------------ */
const dm402F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE PROPORTION CURVE — !n/n! FALLING ONTO 1/e', 13, dm402c.ink, 'middle', '700'))
  const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1))
  const der = (n: number): number => {
    let s = 0
    for (let k = 0; k <= n; k++) s += (k % 2 === 0 ? 1 : -1) / fact(k)
    return Math.round(fact(n) * s)
  }
  const NMAX = 8
  const x0 = 96, x1 = 656, y0 = 352, y1 = 88
  const vx = (n: number): number => x0 + ((n - 1) * (x1 - x0)) / (NMAX - 1)
  const vy = (v: number): number => y0 - (v / 0.55) * (y0 - y1)
  /* the gridlines */
  for (let g = 0; g <= 5; g++) {
    const v = g / 10
    parts.push(dm402Line(x0, vy(v), x1, vy(v), dm402c.ink, g === 0 ? 2.4 : 0.8, g === 0 ? '' : '3 4'))
    parts.push(dm402Txt(x0 - 10, vy(v) + 3.5, `${v.toFixed(1)}`, 9.5, dm402c.mid, 'end', '600'))
  }
  /* the limit line 1/e = 0.3678794 */
  const einv = 0.3678794
  parts.push(dm402Line(x0, vy(einv), 700, vy(einv), dm402c.red, 2, '7 5'))
  parts.push(dm402Halo(700, vy(einv) - 10, 'the limit: 1/e = 0.3678794', 10.5, dm402c.red, 'end', '700'))
  /* the curve and its stations */
  const pts: Array<[number, number]> = []
  for (let n = 1; n <= NMAX; n++) pts.push([vx(n), vy(der(n) / fact(n))])
  parts.push(dm402Smooth(pts, dm402c.teal, 3))
  for (let n = 1; n <= NMAX; n++) parts.push(dm402Dot(vx(n), vy(der(n) / fact(n)), dm402c.tealInk, 4.5))
  for (let n = 1; n <= NMAX; n++) parts.push(dm402Txt(vx(n), y0 + 22, `${n}`, 10, dm402c.mid, 'middle', '600'))
  parts.push(dm402Txt(376, y0 + 42, 'n — the number of hats', 10.5, dm402c.tealInk, 'middle'))
  /* the station labels */
  parts.push(dm402Halo(vx(1) + 14, vy(0) - 10, '!1 = 0', 9.5, dm402c.tealInk, 'start', '700'))
  parts.push(dm402Halo(vx(2), vy(0.5) - 12, '0.5', 10, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Halo(vx(3), vy(1 / 3) + 22, '0.3333333', 9.5, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Halo(vx(4), vy(0.375) - 14, '0.375', 9.5, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Halo(vx(5), vy(44 / 120) + 24, '0.3666667', 9.5, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Badge(vx(6), vy(265 / 720) - 36, '!6', dm402c.orange))
  parts.push(dm402Halo(vx(6), vy(265 / 720) - 16, '0.3680556', 10, dm402c.orange, 'middle', '700'))
  parts.push(dm402Halo(vx(7) + 12, vy(1854 / 5040) + 22, '0.3678571', 9, dm402c.tealInk, 'start', '600'))
  parts.push(dm402Halo(vx(8), vy(14833 / 40320) - 26, '0.3678819', 9, dm402c.tealInk, 'end', '600'))
  /* the footnotes */
  parts.push(dm402Txt(380, 434, 'the register zigzags onto its limit: 0, 0.5, 0.3333333, 0.375, 0.3666667, 0.3680556, 0.3678571, 0.3678819 — each swing smaller than the last', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 456, 'the series behind it: !n/n! = 1 − 1 + 1/2! − 1/3! + ⋯ ± 1/n! — the partial sums of 1/e, Real Analysis’s constant, converging from both sides', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 472, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the totient machine: φ(12) = 4, the coprimes      */
/* {1, 5, 7, 11} green among the twelve, the 2s teal, the 3s amber,    */
/* the 6s orange and double-counted — 12 − 6 − 4 + 2 = 4              */
/* ------------------------------------------------------------------ */
const dm402F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE TOTIENT MACHINE — φ(12) = 4, THE COPRIMES AMONG 1..12', 13, dm402c.ink, 'middle', '700'))
  for (let k = 1; k <= 12; k++) {
    const x = 42 + (k - 1) * 42
    let fill = dm402c.green, ring = dm402c.green, op = 0.45
    if (k % 2 === 0 && k % 3 === 0) { fill = dm402c.orange; ring = dm402c.red; op = 0.6 }
    else if (k % 2 === 0) { fill = dm402c.teal; ring = dm402c.tealInk; op = 0.4 }
    else if (k % 3 === 0) { fill = dm402c.amber; ring = dm402c.amber; op = 0.45 }
    parts.push(dm402Rect(x, 54, 38, 46, fill, op, ring, 2))
    parts.push(dm402Txt(x + 19, 84, `${k}`, 15, dm402c.ink, 'middle', '700'))
  }
  /* the legend */
  const rows = [
    { c: dm402c.green, op: 0.45, t: 'coprime to 12: {1, 5, 7, 11} — 4 cells — φ(12) = 4' },
    { c: dm402c.teal, op: 0.4, t: 'share the factor 2: 6 cells (2, 4, 6, 8, 10, 12)' },
    { c: dm402c.amber, op: 0.45, t: 'share the factor 3: 4 cells (3, 6, 9, 12)' },
    { c: dm402c.orange, op: 0.6, t: 'share both — the 6-multiples {6, 12}: subtracted twice, restored once' },
  ]
  for (let i = 0; i < rows.length; i++) {
    parts.push(dm402Rect(42, 130 + i * 28, 18, 18, rows[i].c, rows[i].op, dm402c.ink, 1.2))
    parts.push(dm402Txt(68, 143 + i * 28, rows[i].t, 10.5, dm402c.ink, 'start', '600'))
  }
  /* the ledger panel */
  parts.push(dm402Rect(556, 122, 190, 148, dm402c.panel, 0.5, dm402c.sep, 1.6))
  parts.push(dm402Txt(651, 146, 'THE LEDGER', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(651, 174, '12 − 6 − 4 + 2 = 4', 13, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(651, 200, 'φ(12) = 4', 13, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(651, 226, 'φ(60) = 16', 12, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(651, 252, 'φ(360) = 96', 12, dm402c.ink, 'middle', '700'))
  /* the footnotes */
  parts.push(dm402Txt(380, 260, 'the non-coprimes are exactly the union of the 2-register and the 3-register —', 8.0, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 271.2, 'the two-set law with the overlap {6, 12}: 6 + 4 − 2 = 8, and 12 − 8 = 4', 8.0, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 289, 'φ(60) = 60·(1/2)·(2/3)·(4/5) = 16 and φ(360) = 360·(1/2)·(2/3)·(4/5) = 96 — the same prime skeleton {2, 3, 5} at a different width', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 306, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the union count verified: the 3-or-5 register  */
/* as a two-set Venn, 33 + 20 − 6 = 47, audited by the four regions    */
/* ------------------------------------------------------------------ */
const dm402S1 = (): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 18, 'S1 — THE UNION COUNT VERIFIED: 33 + 20 − 6 = 47', 13, dm402c.ink, 'middle', '700'))
  const r = 84, ax = 232, bx = 372, cy = 168
  parts.push(`<circle cx="${ax}" cy="${cy}" r="${r}" fill="${dm402c.teal}" fill-opacity="0.15" stroke="${dm402c.teal}" stroke-width="2.8"/>`)
  parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm402c.amber}" fill-opacity="0.15" stroke="${dm402c.amber}" stroke-width="2.8"/>`)
  const hh = Math.sqrt(r * r - 70 * 70)
  const mx = (ax + bx) / 2
  parts.push(`<defs><pattern id="h402s1" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="${dm402c.red}" stroke-width="2.2"/></pattern></defs>`)
  parts.push(`<path d="M ${mx} ${(cy - hh).toFixed(1)} A ${r} ${r} 0 0 1 ${mx} ${(cy + hh).toFixed(1)} A ${r} ${r} 0 0 1 ${mx} ${(cy - hh).toFixed(1)} Z" fill="url(#h402s1)" stroke="${dm402c.red}" stroke-width="2"/>`)
  parts.push(dm402Halo(196, 162, '27', 17, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(196, 182, '3s only', 9.5, dm402c.tealInk, 'middle'))
  parts.push(dm402Halo(302, 162, '6', 17, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(302, 182, 'both — the 15s', 9, dm402c.red, 'middle'))
  parts.push(dm402Halo(408, 162, '14', 17, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(408, 182, '5s only', 9.5, dm402c.amber, 'middle'))
  parts.push(dm402Halo(204, 58, 'the 3s — 33', 11, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Halo(400, 58, 'the 5s — 20', 11, dm402c.amber, 'middle', '700'))
  parts.push(dm402Txt(88, 268, '53 — in neither register', 10.5, dm402c.mid, 'middle', '700'))
  /* the audit panel */
  parts.push(dm402Rect(500, 48, 244, 224, dm402c.panel, 0.5, dm402c.sep, 1.6))
  parts.push(dm402Txt(622, 72, 'THE AUDIT, BOTH ROADS', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(622, 100, 'T only: 33 − 6 = 27', 11, dm402c.ink, 'middle', '600'))
  parts.push(dm402Txt(622, 124, 'both: 6', 11, dm402c.ink, 'middle', '600'))
  parts.push(dm402Txt(622, 148, 'F only: 20 − 6 = 14', 11, dm402c.ink, 'middle', '600'))
  parts.push(dm402Txt(622, 180, 'union: 27 + 6 + 14 = 47', 11.5, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(622, 204, '= 33 + 20 − 6 = 47 ✓', 11.5, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(622, 232, 'neither: 100 − 47 = 53', 11, dm402c.ink, 'middle', '600'))
  parts.push(dm402Txt(622, 256, 'and 47 + 53 = 100, closed', 10.5, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(380, 298, 'the register closed twice — once by the law, once by the four-region audit: both roads read 47, and the complement holds the other 53 of the hundred', 10.5, dm402c.ink, 'middle'))
  return dm402Svg(760, 314, 'The union count verified: the 3-or-5 register as a two-set Venn — 27 three-only, 6 both, 14 five-only, union 47, neither 53', 'A Venn diagram with two overlapping circles. The left circle holds the 33 multiples of 3, with 27 in the three-only region; the right holds the 20 multiples of 5, with 14 five-only; the hatched lens holds the 6 multiples of 15. An audit panel reads: three-only 27, both 6, five-only 14, union 27 plus 6 plus 14 equals 47, equal to 33 plus 20 minus 6 equals 47, neither 100 minus 47 equals 53, and 47 plus 53 equals 100. A footnote states that both roads read 47.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a derangement listed: the nine of four,        */
/* every row checked digit by digit                                    */
/* ------------------------------------------------------------------ */
const dm402S2 = (): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 18, 'S2 — THE NINE DERANGEMENTS OF FOUR, LISTED', 13, dm402c.ink, 'middle', '700'))
  const entries = [
    [2, 1, 4, 3], [2, 3, 4, 1], [2, 4, 1, 3],
    [3, 1, 4, 2], [3, 4, 1, 2], [3, 4, 2, 1],
    [4, 1, 2, 3], [4, 3, 1, 2], [4, 3, 2, 1],
  ]
  const chip = (x: number, y: number, v: number): string =>
    dm402Rect(x, y, 22, 28, dm402c.white, 0.95, dm402c.teal, 1.8) +
    dm402Txt(x + 11, y + 20, `${v}`, 13, dm402c.ink, 'middle', '700')
  for (let e = 0; e < 9; e++) {
    const col = e % 3
    const row = Math.floor(e / 3)
    const px = 24 + col * 244
    const py = 40 + row * 76
    parts.push(dm402Rect(px, py, 228, 68, dm402c.paper, 0.9, dm402c.sep, 1.4))
    for (let j = 0; j < 4; j++) parts.push(chip(px + 18 + j * 26, py + 12, entries[e][j]))
    parts.push(dm402Txt(px + 166, py + 32, '✓', 16, dm402c.green, 'middle', '700'))
    parts.push(dm402Txt(px + 166, py + 52, 'none home', 8.5, dm402c.green, 'middle', '700'))
  }
  parts.push(dm402Txt(380, 296, 'nine returns of the twenty-four — the register !4 = 9; beside it !3 = 2 (231, 312); above it !5 = 44 and !6 = 265, read off the formula', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 316, 'every row checked: position 1 never holds 1, position 2 never holds 2, position 3 never holds 3, position 4 never holds 4 — no hat home, nine times over', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 332, 'The nine derangements of four listed as chip rows — 2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321 — each checked with no digit home', 'A three by three grid of nine panels, each holding a four-digit derangement of 1, 2, 3, 4 as four chips: 2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312 and 4321. Each panel carries a green check and the phrase none home. Footnotes state that nine of the twenty-four returns leave nobody right, that !3 = 2 sits beside the register as 231 and 312, that !5 = 44 and !6 = 265 are read off the formula instead of listed, and that every row is checked position by position.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — a totient computed: φ(360) = 96, the full       */
/* alternating census with running subtotals                           */
/* ------------------------------------------------------------------ */
const dm402S3 = (): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 18, 'S3 — φ(360) = 96, THE FULL ALTERNATING CENSUS', 13, dm402c.ink, 'middle', '700'))
  const rows = [
    { term: '360', note: 'every number from 1 to 360', run: '360', col: dm402c.ink },
    { term: '− 180', note: 'multiples of 2', run: '180', col: dm402c.red },
    { term: '− 120', note: 'multiples of 3', run: '60', col: dm402c.red },
    { term: '− 72', note: 'multiples of 5', run: '−12', col: dm402c.red },
    { term: '+ 60', note: 'multiples of 6 — paid twice, refunded', run: '48', col: dm402c.green },
    { term: '+ 36', note: 'multiples of 10 — paid twice, refunded', run: '84', col: dm402c.green },
    { term: '+ 24', note: 'multiples of 15 — paid twice, refunded', run: '108', col: dm402c.green },
    { term: '− 12', note: 'multiples of 30 — net zero: 1 − 3 + 3 − 1', run: '96', col: dm402c.red },
  ]
  parts.push(dm402Txt(88, 38, 'the term', 9.5, dm402c.mid, 'end', '700'))
  parts.push(dm402Txt(104, 38, 'the register', 9.5, dm402c.mid, 'start', '700'))
  parts.push(dm402Txt(466, 38, 'running', 9.5, dm402c.mid, 'end', '700'))
  for (let i = 0; i < rows.length; i++) {
    const y = 58 + i * 28
    parts.push(dm402Txt(88, y, rows[i].term, 13, rows[i].col, 'end', '700'))
    parts.push(dm402Txt(104, y, rows[i].note, 10.5, dm402c.ink, 'start', '600'))
    parts.push(dm402Txt(466, y, rows[i].run, 12, i === 7 ? dm402c.green : dm402c.ink, 'end', i === 7 ? '700' : '600'))
    if (i < 7) parts.push(dm402Line(80, y + 9, 470, y + 9, dm402c.sep, 0.8))
  }
  /* the product-form panel */
  parts.push(dm402Rect(492, 62, 252, 196, dm402c.panel, 0.5, dm402c.sep, 1.6))
  parts.push(dm402Txt(618, 86, 'THE PRODUCT FORM', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(618, 114, '360 = 2³·3²·5', 12, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Txt(618, 142, 'φ(360) = 360·(1/2)·(2/3)·(4/5)', 11, dm402c.ink, 'middle', '600'))
  parts.push(dm402Txt(618, 170, '= 96', 15, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(618, 198, 'the running count dips to −12', 10, dm402c.red, 'middle'))
  parts.push(dm402Txt(618, 216, 'before the pairs restore it —', 10, dm402c.red, 'middle'))
  parts.push(dm402Txt(618, 234, 'the overshoot is the census, honest', 10, dm402c.red, 'middle'))
  parts.push(dm402Txt(380, 292, 'the 30-multiples {30, 60, ⋯, 360} were subtracted three times as singles and restored three times as pairs — net zero — so the last term restores ONE seat: −12; the coprimes are what survives: 96', 8.03, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 312, 'the same skeleton as φ(60) = 16: 60 = 2²·3·5 and 60·(1/2)·(2/3)·(4/5) = 16 — both densities 4/15, the totient’s structural tell', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 332, 'A totient computed: phi of 360 equals 96, the alternating census 360 minus 180 minus 120 minus 72 plus 60 plus 36 plus 24 minus 12 with running subtotals', 'An eight-row ledger. Row one: 360, every number from 1 to 360, running 360. Row two: minus 180, multiples of 2, running 180. Row three: minus 120, multiples of 3, running 60. Row four: minus 72, multiples of 5, running minus 12. Row five: plus 60, multiples of 6 paid twice and refunded, running 48. Row six: plus 36, multiples of 10, running 84. Row seven: plus 24, multiples of 15, running 108. Row eight: minus 12, multiples of 30 with net zero, running 96. A side panel gives the product form: 360 = 2 cubed times 3 squared times 5, phi of 360 = 360 times one half times two thirds times four fifths equals 96. Footnotes explain the negative dip and the shared skeleton with phi of 60.', parts)
}

/* -- MORE dm402 FIGURES ABOVE THIS ANCHOR -- */

/* ------------------------------------------------------------------ */
/* THE LESSON                                                           */
/* ------------------------------------------------------------------ */
export const lessonDm402: Lesson = {
  id: 'dm-inclusion-exclusion-and-derangements',
  number: '4.2',
  title: 'Inclusion–Exclusion and Derangements',
  concepts: [
    'inclusion-exclusion',
    'the alternating census',
    'surjections',
    'derangements',
    'the hat-check problem',
    'Euler’s totient',
  ],
  objectives: [
    'Derive the two-set law |A ∪ B| = |A| + |B| − |A ∩ B| from the double-counted overlap, and recall the chapter-one census 22 + 18 − 9 = 31 as the law’s anchor witness.',
    'Run the alternating census — singles − pairs + triple — and its n-set generalization, computing the engine-pinned registers: divisible by 3 or 5 in 1..100 gives 33 + 20 − 6 = 47, and by 2, 3 or 5 gives 74.',
    'Count surjections by inclusion–exclusion — nᵐ − C(n,1)(n−1)ᵐ + ⋯ — and verify the witness machine from a 6-set onto a 3-set: 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540.',
    'Define the derangement as the fixed-point-free permutation, compute the register !3 = 2, !4 = 9, !5 = 44, !6 = 265 by the alternating formula, and tell the hat-check story at full width.',
    'Trace the hat-check proportion !6/6! = 0.3680556 toward its limit 1/e = 0.3678794, bounding the gap by the first omitted term and naming Real Analysis as the destination’s owner.',
    'Compute Euler’s totient by inclusion–exclusion as φ(n) = n times the product of (1 − 1/p) over the prime factors, verifying φ(12) = 4, φ(60) = 16 and φ(360) = 96 on the coprime reading.',
  ],
  prerequisites: ['dm-the-pigeonhole-principle-at-depth', 'dm-sets-functions-and-sequences-at-work'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the handoff from 4.1 and the plan                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 4.1 proved existence by crowding: thirteen people force a shared birth month, 367 force a shared birthday, and every 2-colouring of K₆ hides a monochromatic triangle — the pigeonhole principle at depth. Its verdicts are magnificent and uncounted: SOME box is crowded, the principle says, and it never says by how many. This lesson is the complementary machine. Where the pigeonhole guarantees, inclusion–exclusion COUNTS — and it counts the hard way, through the overlaps, because the easy way is wrong. The addition principle of Advanced Algebra’s counting chapters is honest only for disjoint sets: |A| + |B| when A and B share nothing. The moment two sets share residents, the naive sum pays the shared twice, and every formula in this lesson is a repair of that one double payment. The chapter’s engine pinned every number before a word of this prose was written: the class census 22 + 18 − 9 = 31, the divisibility registers 33 + 20 − 6 = 47 and 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74, the surjection count 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540, the derangement register !3 = 2, !4 = 9, !5 = 44, !6 = 265 with its proportion and its limit, and the totients φ(12) = 4, φ(60) = 16, φ(360) = 96. One repair carries all of them.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, the overlap correction: the two-set law derived as a refund, with the chapter-one census 22 + 18 − 9 = 31 recalled as the anchor witness — the same class of 40, counted again with the law named. Second, the alternating census: the three-set law as singles − pairs + triple, the n-set law stated, and the pinned registers run in full — 33 + 20 − 6 = 47 for the 3-or-5 warm-up, then 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74 for the 2-3-5 machine. Third, surjections counted: the onto formula by inclusion–exclusion, and the witness 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540 from a 6-set onto a 3-set, with Combinatorics named as the owner of the deeper register. Fourth, derangements and the hat-check problem: the register computed by the formula, the story told honestly, and the proportion !6/6! = 0.3680556 traced toward 1/e = 0.3678794 — Real Analysis owns the destination. Fifth, the totient counted: φ by the product over prime factors, with φ(12) = 4, φ(60) = 16, φ(360) = 96 as witnesses and Number Theory as the deep ground. Sixth, the exam shape: the GATE CS register and the handoff to lesson 4.3, where recurrences count these same objects by other means.',
    },

    /* -------------------------------------------------------------- */
    /* 1. the overlap correction                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Overlap Correction' },
    {
      kind: 'para',
      text: 'Advanced Algebra’s counting chapters state the addition principle with perfect honesty: if A and B are disjoint, then |A ∪ B| = |A| + |B|. Disjointness is the whole ticket. A census-taker who counts the mathematics street and then the computer-science street gets the union right only if nobody lives on both — and in every real register, somebody does. Lesson 1.3, Sets, Functions and Sequences at Work, met the somebody: a class of 40 students with 22 studying mathematics, 18 studying computer science, and 9 studying both. The naive sum 22 + 18 = 40 pays those 9 students twice — once inside each subject count — and then declares, absurdly, that every student in the class studies at least one of the two, erasing the 9 who study neither. The overlap is not a nuisance at the edge of the count. It is the count’s central term, and this lesson is its repair.',
    },
    {
      kind: 'para',
      text: 'The law itself is one line, and the whole chapter stands on it. Before the formal statement, the census metaphor once, because the book keeps its promises in it: a union is a street directory, and the two-set law is the auditor who pays each resident exactly once. A resident of A only is paid by the |A| term alone. A resident of B only, by the |B| term alone. A resident of both arrives with two payments — one from each set that holds them — and the law reclaims one: net one payment, the same as everyone else. Nothing is subtracted from residents who were never double-paid; the refund is aimed exactly at the overlap. That targeting is what the naive sum lacks, and it is what the three-set law of the next section will have to work harder to keep.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Inclusion–exclusion (the two-set law)',
      text: 'For any two finite sets A and B: |A ∪ B| = |A| + |B| − |A ∩ B|. Thus every element of the union is paid exactly once by the right side: an element in exactly one set arrives once (inside |A| or inside |B|), and an element in both arrives twice and is refunded once. The naive sum |A| + |B| is the union census ONLY when the intersection is empty; the minus sign is a refund of a double payment, never a punishment of the overlap.',
    },
    {
      kind: 'equation',
      latex: '|A \\cup B| \\;=\\; |A| \\,+\, |B| \\,-\\, |A \\cap B| \\tag{4.1}',
      note: 'Read the law as an audit identity: |A| + |B| = |A ∪ B| + |A ∩ B|. The two given counts, split across the union and the overlap, always balance — 22 + 18 = 31 + 9 in the class census.',
    },
    {
      kind: 'derivation',
      title: 'The two-set law, derived by the region audit',
      statement: 'Claim: for any two finite sets A and B, |A ∪ B| = |A| + |B| − |A ∩ B|. The proof splits the diagram into its three disjoint regions and counts each side of the law separately.',
      steps: [
        {
          label: 'Split the union',
          formula: 'A \\cup B \\;=\\; (A \\setminus B) \\;\\cup\\; (A \\cap B) \\;\\cup\\; (B \\setminus A)',
          explanation: 'The three pieces are pairwise disjoint — the left-only residents, the shared residents, the right-only residents. Every count that follows is a count of disjoint pieces, where addition is honest.',
        },
        {
          label: 'Count the singles',
          formula: '|A| = |A \\setminus B| + |A \\cap B|, \\qquad |B| = |B \\setminus A| + |A \\cap B|',
          explanation: 'Each given set is the disjoint union of its exclusive part and the overlap — the both-residents sit inside |A| and inside |B| at the same time. This double membership is the whole engine of the law.',
        },
        {
          label: 'Add and compare',
          formula: '|A| + |B| = |A \\setminus B| + |B \\setminus A| + 2\\,|A \\cap B|',
          explanation: 'Adding the two equations pays the overlap TWICE — once from each side. The union, by the split of the first step, holds exactly ONE copy of it.',
        },
        {
          label: 'Refund one copy',
          formula: '|A \\cup B| \\;=\\; |A| + |B| - |A \\cap B|',
          explanation: 'Subtract the second payment: one copy of the overlap remains, exactly as the union demands. The minus sign is a refund, not a punishment.',
        },
      ],
      result: 'The union census holds for every pair of finite sets: |A ∪ B| = |A| + |B| − |A ∩ B| — the naive sum with one refund per shared resident. Thus a shared element is paid twice and refunded once: net once, like every other resident of the union.',
    },
    {
      kind: 'para',
      text: 'Now the anchor witness, worked in full, region by region — the register this book banked in chapter one and recalls here as the chapter-four foundation. Mathematics only: 22 − 9 = 13. Both subjects: 9, the overlap itself. Computer science only: 18 − 9 = 9. The union, by the law: 22 + 18 − 9 = 31 study at least one of the two subjects. The neither count, by the complement: 40 − 31 = 9. And the audit that closes the register: 13 + 9 + 9 + 9 = 40 — three of the four regions read 9, the census’s own double-9 joke from lesson 1.3, with the mathematics-only 13 as the straight face that keeps the class at 40. Every one of these numbers was engine-pinned before lesson 1.3’s prose was written, and the engine pins them again for this lesson: the register is the same, and the law is what this chapter adds to it.',
    },
    {
      kind: 'figure',
      caption: 'The overlap correction, drawn. Two registers inside one universe: M, the 22 mathematics students (teal circle), and C, the 18 computer-science students (amber circle), inside the class of 40. The naive sum 22 + 18 = 40 pays the 9 both-students twice — the red-hatched lens — and would enroll the entire class in at least one subject. The two-set law refunds one both-payment: |M ∪ C| = 22 + 18 − 9 = 31 study at least one, and the complement closes the register — neither = 40 − 31 = 9. The four regions audit the census at 13 + 9 + 9 + 9 = 40: mathematics only 13, both 9, computer science only 9, neither 9 — three of the four reading 9, lesson 1.3’s double-9 joke, recalled here as the anchor of the whole chapter’s counting.',
      svg: dm402F1(
        'The two-set Venn: two registers of 22 and 18 inside a class of 40, the overlap of 9 hatched and refunded once, union 31, neither 9',
        'A Venn diagram with two overlapping circles inside a universe rectangle of 40. The left circle holds the 22 mathematics students, with 13 mathematics-only; the right circle holds the 18 computer-science students, with 9 computer-science-only; the lens-shaped overlap of 9 both-students is hatched red, labelled as counted twice by the naive sum 22 plus 18 and refunded once. A side panel runs the union census: 22 plus 18 minus 9 equals 31 at least one; neither equals 40 minus 31 equals 9; the naive sum 40 would enroll the whole class; the audit reads 13 plus 9 plus 9 plus 9 equals 40. Footnotes state the law and the complement reading.',
      ),
    },
    {
      kind: 'table',
      caption: 'The 40-student census of lesson 1.3, recalled region by region — the anchor witness of the two-set law. The naive sum 22 + 18 = 40 pays the both-9 twice and would enroll the entire class in at least one subject, erasing the nine who study neither; the law refunds one both-payment, and the four regions close the audit at exactly 40. Three of the four regions read 9 — the census’s double-9 joke — with the mathematics-only 13 as the straight face.',
      head: ['the region', 'the count', 'the reading'],
      rows: [
        ['mathematics only', '13', '22 − 9 — the mathematics register minus the shared'],
        ['both subjects', '9', 'the overlap — paid twice by the naive sum, once by the law'],
        ['computer science only', '9', '18 − 9 — the computer-science register minus the shared'],
        ['neither subject', '9', '40 − 31 — the complement of the union'],
        ['at least one (the union)', '31', '22 + 18 − 9 — the two-set law, the anchor witness'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The two priced mistakes',
      text: 'The examination prices exactly two mis-signs of the overlap term. Subtracting TWICE gives 22 + 18 − 9 − 9 = 22: the both-students are erased from a union they belong to — the number 22 describes no region of the diagram. ADDING the overlap gives 22 + 18 + 9 = 49: a union of 49 inside a universe of 40, more residents than the class holds. The audit identity catches both: |A| + |B| = |A ∪ B| + |A ∩ B|, that is 40 = 31 + 9 — any answer that breaks the balance has mis-signed the refund.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The refund and the complement',
      text: 'Two readings make the law a working tool rather than a formula to misquote. THE REFUND READING: the minus sign never removes a resident; it removes a second PAYMENT. The both-9 stay in the union 31 — one of their two payments is reclaimed, and they keep their seat. THE COMPLEMENT READING: the law also closes the outside of the diagram — neither = |U| − |A ∪ B| = 40 − 31 = 9. A union census always produces four regions (left only, both, right only, neither), and the two-set law plus the universe counts all four without a single new idea. Every GATE CS union item is one of these four regions wearing a different story.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the alternating census                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Alternating Census' },
    {
      kind: 'para',
      text: 'Two sets was the repair of one double payment. Three sets is where the census earns its name, because the refunds start overlapping too. Let A, B and C be finite sets, and audit a resident by r, the number of sets that hold them: r = 0 in none, r = 1 in exactly one, r = 2 in exactly two, r = 3 in all three. The union wants each resident once. The naive sum of singles pays an r-resident r times. The pairwise intersections — subtracted — refund them C(r,2) times. The triple — added back — restores C(r,3). For r = 2 the ledger reads 2 − 1 = 1: matched. For r = 3 it reads 3 − 3 + 1 = 1: matched — and the +1 is the term the examination loves to drop. For r = 1 and r = 0 the ledger is trivially right. Singles − pairs + triple: every resident paid exactly once, whatever their class — the alternating census.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The alternating census (inclusion–exclusion, three sets and n sets)',
      text: 'For finite sets A, B, C: |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|. For n sets: the union is the sum of the singles, minus the sum of the pairs, plus the sum of the triples, alternating to the n-fold intersection — the k-fold terms carrying the sign (−1) raised to k+1. Thus the law is one alternating sum, and every resident is paid exactly once because Σ(−1)ᵏ⁺¹C(r,k) = 1 for every r ≥ 1: the binomial identity at the heart of the audit.',
    },
    {
      kind: 'equation',
      latex: '|A \\cup B \\cup C| \\;=\\; |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C| \\tag{4.2}',
      note: 'The three-set law: singles − pairs + triple. The class-census shape of (4.1) survives, but the refunds now overlap — a resident of all three sets is paid 3, refunded 3, restored 1.',
    },
    {
      kind: 'equation',
      latex: '\\left| \\bigcup_{i=1}^{n} A_i \\right| \\;=\\; \\sum_{i} |A_i| \\; - \\; \\sum_{i \\lt j} |A_i \\cap A_j| \\; + \\; \\cdots \\; + \\; (-1)^{n+1} \\left| \\bigcap_{i=1}^{n} A_i \\right| \\tag{4.3}',
      note: 'The n-set law — the alternating census in full. Each term is a k-fold intersection; the signs alternate; the audit identity Σ(−1)ᵏ⁺¹C(r,k) = 1 makes every resident’s net payment exactly one.',
    },
    {
      kind: 'derivation',
      title: 'The three-set law, by the membership audit',
      statement: 'Claim: |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|. The proof audits one resident at a time, by the number of sets that contain them.',
      steps: [
        {
          label: 'Fix a resident x',
          formula: 'r \\;=\\; \\#\\{ \\text{sets among } A, B, C \\text{ that hold } x \\}',
          explanation: 'Every resident falls into exactly one class: r = 0 (in none), r = 1 (in one set), r = 2 (in exactly two), r = 3 (in all three). The audit computes what each class contributes to each side of the law.',
        },
        {
          label: 'Check r = 0 and r = 1',
          formula: 'r = 0: \\; 0 = 0; \\qquad r = 1: \\; 1 = 1',
          explanation: 'A resident in no set is counted nowhere — both sides zero. A resident in exactly one set is counted once on the left, and once on the right inside their single |A| term, with no pair or triple term ever touching them: matched.',
        },
        {
          label: 'Check r = 2',
          formula: '2 - 1 = 1',
          explanation: 'A resident in exactly two sets — say A and B — is counted once on the left. On the right they arrive twice (|A| and |B|) and leave once (−|A ∩ B|): 2 − 1 = 1. Matched.',
        },
        {
          label: 'Check r = 3',
          formula: '3 - 3 + 1 = 1',
          explanation: 'A resident in all three sets arrives three times as a single, leaves three times as a pair (once per pair they belong to), and returns once in the triple: 3 − 3 + 1 = 1. Matched — and this is the +1 the examination loves to drop.',
        },
        {
          label: 'Sum the audit',
          formula: '\\text{every class matches} \\;\\Longrightarrow\\; \\text{the totals agree}',
          explanation: 'Both sides pay each resident exactly once, resident by resident, so the totals are equal. The same audit with the full binomial identity runs the n-set law of equation (4.3).',
        },
      ],
      result: 'Singles − pairs + triple: every resident paid exactly once, whatever their class — the house shorthand at r = 3 being 3 − 3 + 1 = 1, and the fully-loaded identity 1 − 3 + 3 − 1 = 0 pricing the net refund of a triple resident.',
    },
    {
      kind: 'para',
      text: 'The register idiom, warmed up on two sets before the three-set machine runs. Which numbers from 1 to 100 are divisible by 3 or by 5? The 3-register: ⌊100/3⌋ = 33 multiples — a floor, because 3·33 = 99 fits inside the hundred and 3·34 = 102 does not. The 5-register: ⌊100/5⌋ = 20 multiples, exact, since 5·20 = 100 itself belongs to the register. The overlap: divisible by both means divisible by 15, and ⌊100/15⌋ = 6 — the register 15, 30, 45, 60, 75, 90, ending at 90 because 15·7 = 105 overruns the hundred. The law: 33 + 20 − 6 = 47 numbers divisible by 3 or 5, and 100 − 47 = 53 divisible by neither. The audit regions close it: 27 in the 3s only, 6 in both, 14 in the 5s only — 27 + 6 + 14 = 47, and 47 + 53 = 100.',
    },
    {
      kind: 'figure',
      caption: 'The divisibility register, cell by cell. The 1..100 grid, ten by ten: every multiple of 3 tinted teal (33 cells), every multiple of 5 tinted amber (20 cells), and the six multiples of 15 — 15, 30, 45, 60, 75, 90 — orange with a red ring, because those six cells live in BOTH registers and are exactly what the naive sum 33 + 20 = 53 would double-pay. The two-set law runs the union census: ⌊100/3⌋ = 33, ⌊100/5⌋ = 20, ⌊100/15⌋ = 6, and 33 + 20 − 6 = 47, with 100 − 47 = 53 cells divisible by neither. The grid is the engine’s own output — every colour computed, none asserted — and it generalises: run 2, 3 and 5 through the same grid and the three-set machine of the next figure prices 74 of the hundred.',
      svg: dm402F3(
        'The divisibility register: the 1..100 grid with multiples of 3 in teal, multiples of 5 in amber, and the six multiples of 15 double-counted in orange',
        'A ten by ten grid of the numbers 1 to 100. Multiples of 3 are tinted teal, 33 cells; multiples of 5 are tinted amber, 20 cells; the six multiples of 15 — 15, 30, 45, 60, 75, 90 — are orange with red rings, labelled as counted in both registers. A union panel reads: floor of 100 over 3 equals 33, floor of 100 over 5 equals 20, floor of 100 over 15 equals 6, and 33 plus 20 minus 6 equals 47, with neither 53. Footnotes name the six orange cells as the census hinge and note that 2, 3 or 5 runs the same grid to 74.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the engine’s own pinned computation, the one this section exists to run in full: the numbers from 1 to 100 divisible by 2, 3 or 5. The singles: ⌊100/2⌋ = 50, ⌊100/3⌋ = 33, ⌊100/5⌋ = 20 — already summing to 103, three past the hundred. The pairs: divisible by 2 and 3 means divisible by 6, ⌊100/6⌋ = 16; by 2 and 5 means by 10, ⌊100/10⌋ = 10; by 3 and 5 means by 15, ⌊100/15⌋ = 6 — refunds totalling 32. The triple: divisible by all three means by 30, and ⌊100/30⌋ = 3 — the register 30, 60, 90. The law: 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74, with 100 − 74 = 26 numbers divisible by none of the three. And the reading that makes the +3 inevitable: each multiple of 30 was paid three times as a single and refunded three times as a pair — net zero, one seat short — so the triple term restores exactly one seat.',
    },
    {
      kind: 'figure',
      caption: 'The alternating census on the divisibility registers, drawn as the three-set Venn. Circle A holds the 50 multiples of 2, circle B the 33 multiples of 3, circle C the 20 multiples of 5 — each region carrying its term of the law, colour-coded: the singles in green (+50, +33, +20), the three pairwise lenses hatched red (−16 for the multiples of 6, −10 for the 10s, −6 for the 15s), and the central triple zone in solid teal (+3, the multiples of 30). The ledger assembles the same terms: singles 103, pairs −32, triple +3, union 103 − 32 + 3 = 74. The footnote is the census’s hinge: the multiples of 30 — 30, 60, 90 — were paid three times as singles and refunded three times as pairs, net zero, so the law restores ONE seat, the +3 that turns 71 into 74.',
      svg: dm402F2(
        'The three-set Venn for divisibility by 2, 3 and 5 in 1..100, colour-coded: green singles 50, 33, 20, red-hatched pairs 16, 10, 6, and the teal triple 3, totalling 74',
        'A three-circle Venn diagram. Circle A holds the 50 multiples of 2, circle B the 33 multiples of 3, circle C the 20 multiples of 5. The three single-only zones are marked with green plus labels 50, 33 and 20; the three pairwise lens zones are hatched red and marked minus 16, minus 10 and minus 6; the central triple zone is filled teal and marked plus 3. A ledger panel reads: singles 50 plus 33 plus 20 equals 103; pairs minus 16 minus 10 minus 6 equals minus 32; plus 3 gives 74. Footnotes explain that the multiples of 30 were paid three times as singles and refunded three times as pairs, so the law restores one seat.',
      ),
    },
    {
      kind: 'table',
      caption: 'The alternating census on 1..100 — divisible by 2, 3 or 5, term by engine-pinned term. The singles overpay (103), the pairs over-refund (−32), the triple restores one seat (+3): 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74, with 26 numbers divisible by none of the three. The warm-up register — divisible by 3 or 5 — runs 33 + 20 − 6 = 47 with complement 53, and both rows are the same law at different widths.',
      head: ['the term', 'the register', 'the count'],
      rows: [
        ['+ singles', '⌊100/2⌋, ⌊100/3⌋, ⌊100/5⌋', '50 + 33 + 20 = 103'],
        ['− pairs', '⌊100/6⌋, ⌊100/10⌋, ⌊100/15⌋', '16 + 10 + 6 = 32'],
        ['+ the triple', '⌊100/30⌋ — the register 30, 60, 90', '3'],
        ['= the union', 'divisible by 2, 3 or 5', '103 − 32 + 3 = 74'],
        ['the complement', 'divisible by none of the three', '100 − 74 = 26'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census law',
      text: 'EVERY RESIDENT, EXACTLY ONE PAYMENT. The membership audit is the whole proof and the whole mnemonic: an element in exactly r of the n sets contributes Σ(−1)ᵏ⁺¹C(r,k) = 1 to the right side, for every r from 1 to n, and 0 when r = 0. The house shorthand at r = 3: pay three, refund three, restore one — 3 − 3 + 1 = 1; the fully-loaded zone of the 2-3-5 register reads 1 − 3 + 3 − 1 = 0 net across the pair terms. Sign errors are not algebra slips in this law; they are census errors — a resident double-billed or erased — and the audit identity catches them term by term.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The 103 and the 71 — the two priced traps',
      text: 'The two standard distractors for the 2-3-5 register, both engine-priced here. THE 103: the singles alone — 50 + 33 + 20 — forgetting that the pairwise zones were paid twice; it overcounts by 103 − 74 = 29, which is exactly the 32 of pairwise refunds minus the 3 of the triple. THE 71: singles − pairs with the triple never restored — 50 + 33 + 20 − 16 − 10 − 6 = 71 — undercounting by exactly the 3 multiples of 30, erased from a union they belong to. Every multiple-choice field for a three-set union is built from these two errors plus the sign-flipped variants (77 = 74 + 3 restores the triple twice; 68 subtracts it once too often). Price them here, and the register can never surprise again.',
    },
    {
      kind: 'para',
      text: 'Where does the law go from here? Two roads, both named so the map is honest. Combinatorics owns one: its generating-function chapters turn the entire alternating sum into a single coefficient read off a product — the same census, run by machinery this book does not build. Lesson 4.3 owns the other: the recurrences. The derangement register computed two sections below satisfies !n = (n−1)·(!(n−1) + !(n−2)) — check it cold: 5·(44 + 9) = 265 — and lesson 4.3 solves exactly that kind of recurrence by its characteristic equation, counting the same objects by other means. This chapter keeps the census itself, and the next two sections put it to work on the three registers the examination asks for by name: surjections, derangements, and Euler’s totient.',
    },
    /* -------------------------------------------------------------- */
    /* 3. surjections, counted                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Surjections, Counted' },
    {
      kind: 'para',
      text: 'Lesson 1.5, Surjections, Injections, Inverses and Composition, built the function census: an injection never sends two inputs to one output, a surjection leaves no output unhit, a bijection is both. This section counts the surjections — the onto functions — and the count is the alternating census wearing its most useful costume. Fix a 6-element domain and a 3-element codomain. How many functions are there in all? The multiplication principle of Advanced Algebra answers: each of the 6 inputs independently picks one of the 3 outputs, so the total is 3⁶ = 729. How many of those 729 are onto? A function fails exactly when some box of the codomain is never hit — and “misses some box” is a union of failure sets. Which is to say: the alternating census, again. The failures are counted by the law, the census runs, and the onto count is what survives the subtraction.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The surjection count (the onto law)',
      text: 'The number of onto functions from an m-element set to an n-element set is onto(m → n) = nᵐ − C(n,1)·(n−1)ᵐ + C(n,2)·(n−2)ᵐ − ⋯ — the total, minus the functions missing a fixed box, plus those missing a fixed pair of boxes, alternating. Thus onto(m → n) = Σ(−1)ᵏ C(n,k)(n−k)ᵐ, the alternating census run on the missed boxes; the k = n term vanishes for m ≥ 1 (nothing maps onto the empty box-set), so the sum effectively stops at k = n − 1.',
    },
    {
      kind: 'equation',
      latex: '\\mathrm{onto}(m \\to n) \\;=\\; n^m - \\binom{n}{1}(n-1)^m + \\binom{n}{2}(n-2)^m - \\cdots \\;=\\; \\sum_{k=0}^{n} (-1)^{k} \\binom{n}{k} (n-k)^m \\tag{4.4}',
      note: 'All functions, minus the box-missers, plus the pair-missers, alternating — the n-set law aimed at the failure sets A_i = the functions that never hit box i.',
    },
    {
      kind: 'derivation',
      title: 'The onto formula, by the missed-box census',
      statement: 'Claim: onto(m → n) = Σ(−1)ᵏ C(n,k)(n−k)ᵐ, summed over k from 0 to n. The proof runs the alternating census on the functions that MISS a codomain element, and subtracts the union of the failure sets from the total.',
      steps: [
        {
          label: 'Name the failure sets',
          formula: 'A_i \\;=\\; \\{ f : \\text{box } i \\text{ is never hit} \\}',
          explanation: 'A function fails to be onto exactly when it misses at least one box: the failures are the union A_1 ∪ ⋯ ∪ A_n. The onto count will be the total nᵐ minus that union.',
        },
        {
          label: 'Count a k-fold miss',
          formula: '\\left| A_{i_1} \\cap \\cdots \\cap A_{i_k} \\right| \\;=\\; (n-k)^m',
          explanation: 'A function missing k fixed boxes sends every one of its m inputs into the remaining n − k boxes: (n − k)ᵐ choices. There are C(n,k) ways to choose which k boxes are missed.',
        },
        {
          label: 'Run the alternating census',
          formula: '\\left| A_1 \\cup \\cdots \\cup A_n \\right| \\;=\\; \\binom{n}{1}(n-1)^m - \\binom{n}{2}(n-2)^m + \\cdots',
          explanation: 'The union of the failure sets by the n-set law: singles − pairs + ⋯, each term a k-fold miss count from the previous step.',
        },
        {
          label: 'Subtract from the total',
          formula: '\\mathrm{onto}(m \\to n) \\;=\\; n^m - \\left| A_1 \\cup \\cdots \\cup A_n \\right| \\;=\\; \\sum_{k=0}^{n} (-1)^{k}\\binom{n}{k}(n-k)^m',
          explanation: 'Every function is onto or misses something. Subtracting the union from nᵐ leaves exactly the onto functions, and re-indexing folds the total into the k = 0 term of the sum.',
        },
      ],
      result: 'onto(m → n) = Σ(−1)ᵏ C(n,k)(n−k)ᵐ — at m = 6, n = 3: 3⁶ − 3·2⁶ + 3·1⁶ = 729 − 192 + 3 = 540 surjections from a 6-set onto a 3-set, the engine-pinned witness.',
    },
    {
      kind: 'para',
      text: 'The witness, term by term, because the examination asks for the build and not just the verdict. All functions: 3⁶ = 729 — each of the six inputs picks one of three boxes. Subtract the box-missers: fix a box (three ways to fix it), and the functions avoiding that box send every input into the other two: 2⁶ = 64 each, so 3·64 = 192 subtracted. Restore the double-missers: a function missing two fixed boxes is constant into the one remaining box — there are exactly 3 such constants, and each was subtracted twice above (once per missed box), so the census refunds each once: +3. The machine: 729 − 192 + 3 = 540. The complement: 729 − 540 = 189 functions are NOT onto — the 3 constants among them, plus the 186 functions that crowd into exactly two of the three boxes while missing the third. Check the census on those 189 directly: choose the missed box (3 ways), choose a two-box function onto the other two (2⁶ − 2 each, all two-box functions minus the two constants): 3·(64 − 2) = 186, plus the 3 constants counted zero times there and once here: 186 + 3 = 189. The register closes.',
    },
    {
      kind: 'figure',
      caption: 'The surjection machine, drawn. Six inputs (a through f, teal dots) shoot arrows into three codomain boxes — the sample drawn is onto, every box hit — while the ledger builds the count from the census: all functions 3⁶ = 729; the box-missers 3·2⁶ = 192, subtracted (a function avoiding one fixed box has 2⁶ = 64 shapes, and there are three boxes to fix); the three constant functions, which miss TWO boxes each and were therefore subtracted twice, restored once: +3. The verdict: 729 − 192 + 3 = 540 surjections from a 6-set onto a 3-set, with 189 functions not onto. The footnote carries the general law — onto(m → n) = nᵐ − C(n,1)(n−1)ᵐ + C(n,2)(n−2)ᵐ − ⋯ — the alternating census run on the missed boxes.',
      svg: dm402F4(
        'The surjection machine: six inputs into three boxes, a sample onto function drawn, and the ledger building 729 − 192 + 3 = 540',
        'Left, six teal input dots labelled a through f, each with an arrow into one of three boxes labelled 1, 2 and 3 — the drawn sample hits every box, so it is onto. A ledger panel reads: all functions 3 to the 6 equals 729; miss a fixed box, 2 to the 6 equals 64 each; miss some box, 3 times 64 equals 192, subtracted; miss two fixed boxes, 1 each, the three constants paid twice above, restore 3; verdict 729 minus 192 plus 3 equals 540, not onto 189. Footnotes state the general onto formula and the reason for the plus 3: a constant function misses two boxes and is subtracted once per missed box.',
      ),
    },
    {
      kind: 'para',
      text: 'Trust the machine by running it at the edges, where the answers are known by hand. onto(2 → 3): two inputs cannot hit three boxes, and the machine agrees — 3² − 3·2² + 3·1² = 9 − 12 + 3 = 0. onto(3 → 3): onto means bijective when the sizes match, and the machine returns 3³ − 3·2³ + 3 = 27 − 24 + 3 = 6 = 3!, exactly the six bijections. onto(4 → 2): all sixteen functions minus the two constants — 2⁴ − 2·1⁴ = 14, and the census agrees. A counting formula that fails its edge cases is a misremembered formula; this one pays at every width, and the table registers the checks alongside the pinned witness.',
    },
    {
      kind: 'table',
      caption: 'The surjection machine at four widths — the onto formula verified at the edges before the pinned witness is trusted. A 2-set cannot cover 3 boxes (the machine returns 0); a 3-set onto 3 boxes must be a bijection (6 = 3!); a 4-set onto 2 boxes is all sixteen functions minus the two constants (14); and the engine’s own witness builds 540 = 729 − 192 + 3 from a 6-set onto a 3-set. Every row is the same formula, Σ(−1)ᵏ C(n,k)(n−k)ᵐ, at a different width.',
      head: ['the machine', 'the build', 'the verdict'],
      rows: [
        ['onto(2 → 3)', '3² − 3·2² + 3·1² = 9 − 12 + 3', '0 — two inputs cannot hit three boxes'],
        ['onto(3 → 3)', '3³ − 3·2³ + 3·1³ = 27 − 24 + 3', '6 = 3! — exactly the bijections'],
        ['onto(4 → 2)', '2⁴ − 2·1⁴ = 16 − 2', '14 — all sixteen minus the two constants'],
        ['onto(6 → 3)', '3⁶ − 3·2⁶ + 3 = 729 − 192 + 3', '540 — the engine-pinned witness'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The constants are the hinge',
      text: 'The +3 in 729 − 192 + 3 is the smallest term and the whole machine’s hinge. A constant function — every input into one box — misses TWO boxes at once, so it is counted twice inside 3·2⁶ (once per missed box) and must be refunded once. The general law: a function missing exactly j of the n boxes appears in the failure census with net weight C(j,1) − C(j,2) + ⋯ + (−1)ʲ⁺¹C(j,j) = 1 — counted once, as a failure should be. The census never counts functions twice in its verdict; it counts each failure EXACTLY once, which is why the subtraction leaves precisely the 540 onto functions and nothing else.',
    },
    {
      kind: 'para',
      text: 'One division turns the onto count into a named register. Divide onto(m → n) by n!: the quotient is S(m,n), the number of ways to partition an m-set into n nonempty blocks — the Stirling numbers of the second kind — because an onto function’s fibres (the preimages of the n boxes) form exactly such a partition, and the box labels can then be assigned in n! ways. Check it small: onto(3 → 2) = 2³ − 2·1³ = 6, and 6 ÷ 2! = 3 = S(3,2) — the three partitions {1,2}{3}, {1,3}{2}, {2,3}{1}. Check it at the witness: 540 ÷ 3! = 90 = S(6,3). Combinatorics owns the deeper ground — its Stirling chapters build the table, the recurrences and the generating functions that count all the widths at once; this lesson counts the surjections and hands the quotient over by name. The GATE CS register asks for the count itself; the research register asks for the proof, and the L6 exercise builds it in full.',
    },

    /* -------------------------------------------------------------- */
    /* 4. derangements: the hat-check problem                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Derangements: the Hat-Check Problem' },
    {
      kind: 'para',
      text: 'The scene is a restaurant with a careless cloakroom attendant. Six diners check six hats; at closing time the attendant returns the hats at random, every arrangement of hats to diners as likely as any other. The question the problem asks is the pessimist’s: in how many of the returns does NOBODY get their own hat back? Behind the story stands a permutation — hat p(i) goes to diner i — and the property that matters is the FIXED POINT: p(i) = i means diner i is served their own hat. A derangement is a permutation with no fixed point at all, and !n — read “bang n” or “subfactorial n” — counts the derangements of n objects. The hat-check question at six diners is thus: how many of the 6! = 720 returns are derangements? The answer — 265 — is one number this lesson computes three ways: by listing (while listing is possible), by the alternating formula, and by the recurrence lesson 4.3 will solve.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Derangement and the fixed point',
      text: 'A fixed point of a permutation p is an index i with p(i) = i — the hat that finds its owner. A derangement is a permutation with no fixed point: p(i) ≠ i for every i. Thus !n, the derangement number, counts the arrangements of n objects in which no object stays in its own place — the n-hat returns with nobody served their own. The register opens honestly: !1 = 0 (the lone hat has nowhere else to go), !2 = 1 (the single swap), !3 = 2 (the arrangements 231 and 312, listed in full below).',
    },
    {
      kind: 'para',
      text: 'List while listing is possible, because the formula means nothing until the small register is ground truth. One hat: the single return serves the owner — !1 = 0. Two hats: swap or serve — !2 = 1, the swap. Three hats: 3! = 6 returns, of which two displace every hat — 231 (hat 2 to diner 1, hat 3 to diner 2, hat 1 to diner 3) and 312 — so !3 = 2. Four hats: the register jumps to !4 = 9 — the nine arrangements 2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321, each with every digit displaced, and the listing already costs more patience than it earns. Five hats: !5 = 44. Six: !6 = 265. Past four, nobody lists — the formula counts what the eye cannot, and the register becomes the formula’s own output: 120·(11/30) = 44 and 720·(265/720) = 265, both computed below and both engine-pinned before this paragraph was written.',
    },
    {
      kind: 'figure',
      caption: 'The derangement register, panel by panel. !3 = 2 listed in full — the chip rows 2 3 1 and 3 1 2, every digit displaced, no hat home in either row. !4 = 9 — the arrangement 2 1 4 3 drawn as chips, with the other eight (2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321 minus the drawn one) named beside it: nine in all, and the last width at which listing is human. !5 = 44 and !6 = 265 — read off the alternating formula, never enumerated: 120·(1 − 1 + 1/2 − 1/6 + 1/24 − 1/120) = 120·(11/30) = 44, and 720·(1 − 1 + 1/2 − 1/6 + 1/24 − 1/120 + 1/720) = 720·(265/720) = 265. The footnote line runs the proportions as they fall — 2/6 = 0.3333333, 9/24 = 0.375, 44/120 = 0.3666667, 265/720 = 0.3680556 — the limit taking shape four rows in.',
      svg: dm402F5(
        'The derangement register: !3 = 2 listed as chip rows, !4 = 9 with one arrangement drawn and the rest named, !5 = 44 and !6 = 265 read off the alternating formula',
        'Four panels. Panel one: !3 = 2, with two chip rows showing 2 3 1 and 3 1 2, every digit displaced. Panel two: !4 = 9, with the chip row 2 1 4 3 drawn and the other eight derangements listed as four-digit strings: 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321. Panel three: !5 = 44 on a plaque, with the build 120 times the alternating sum equals 44. Panel four: !6 = 265 on a plaque, with the build 720 times the alternating sum 265 over 720. Footnotes state that the register grows by the formula, not by listing, and list the falling proportions.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The derangement formula, by the fixed-point census',
      statement: 'Claim: !n = n!·Σ(−1)ᵏ/k!. The proof runs the alternating census on the permutations that FIX at least one point, and subtracts that union from the n! total — the same machine as the surjection count, aimed at fixed points instead of missed boxes.',
      steps: [
        {
          label: 'Name the fixed-point sets',
          formula: 'A_i \\;=\\; \\{ p : p(i) = i \\}',
          explanation: 'A permutation fails to be a derangement exactly when it fixes something. A_i is the register of permutations fixing i, and the failures are the union A_1 ∪ ⋯ ∪ A_n.',
        },
        {
          label: 'Count a k-fold fix',
          formula: '\\left| A_{i_1} \\cap \\cdots \\cap A_{i_k} \\right| \\;=\\; (n-k)!',
          explanation: 'Fixing k named points leaves the other n − k elements to permute freely: (n − k)! ways. There are C(n,k) ways to choose which k points are fixed.',
        },
        {
          label: 'Run the census on the union',
          formula: '\\left| A_1 \\cup \\cdots \\cup A_n \\right| \\;=\\; \\binom{n}{1}(n-1)! - \\binom{n}{2}(n-2)! + \\cdots',
          explanation: 'The n-set law once more: singles − pairs + ⋯ over the failure sets, every term a k-fold fix count from the previous step.',
        },
        {
          label: 'Subtract from n!',
          formula: '!n \\;=\\; n! - \\left| A_1 \\cup \\cdots \\cup A_n \\right|',
          explanation: 'The permutations with at least one fixed point are exactly the non-derangements. Removing their union from the n! total leaves the derangement register.',
        },
        {
          label: 'Fold into one sum',
          formula: '!n \\;=\\; \\sum_{k=0}^{n} (-1)^{k} \\binom{n}{k} (n-k)! \\;=\\; n! \\sum_{k=0}^{n} \\frac{(-1)^{k}}{k!}',
          explanation: 'Because C(n,k)·(n−k)! = n!/k!, every term is a signed unit of n! — the whole count is n! times the alternating reciprocal-factorial sum.',
        },
      ],
      result: '!n = n!·Σ(−1)ᵏ/k! — the register: !3 = 6·(1/3) = 2, !4 = 24·(3/8) = 9, !5 = 120·(11/30) = 44, !6 = 720·(265/720) = 265, every row engine-pinned before the prose.',
    },
    {
      kind: 'equation',
      latex: '!n \\;=\\; n! \\sum_{k=0}^{n} \\frac{(-1)^{k}}{k!} \\;=\\; n! \\left( 1 - 1 + \\frac{1}{2!} - \\frac{1}{3!} + \\cdots \\pm \\frac{1}{n!} \\right) \\tag{4.5}',
      note: 'The derangement formula: n! times the alternating reciprocal factorials. At n = 4 the bracket is 9/24 = 3/8 and 24·(3/8) = 9; at n = 6 it is 265/720 and 720·(265/720) = 265.',
    },
    {
      kind: 'table',
      caption: 'The derangement register, n by n — the alternating formula’s own output, with the proportion !n/n! zigzagging onto its limit. The proportion column is the hat-check probability at each width: 0.3680556 at six hats, against the destination 1/e = 0.3678794 — already within one part in two thousand. The first row is honest arithmetic, not a formality: the lone hat has nowhere else to go, so !1 = 0 and the proportion opens at zero.',
      head: ['n', 'n!', '!n', '!n/n!'],
      rows: [
        ['1', '1', '0', '0.0000000'],
        ['2', '2', '1', '0.5000000'],
        ['3', '6', '2', '0.3333333'],
        ['4', '24', '9', '0.3750000'],
        ['5', '120', '44', '0.3666667'],
        ['6', '720', '265', '0.3680556'],
      ],
    },
    {
      kind: 'para',
      text: 'The story, told at full width. Six hats return in 6! = 720 equally likely arrangements. Of these, !6 = 265 serve nobody their own — the derangements — and 720 − 265 = 455 serve somebody. The pessimist’s probability is therefore 265/720 = 0.3680556: a shade over 36.8 percent, not the naive half, and not the "only one arrangement works" 1/720 either. The proportion bar splits 265 against 455 — the somebody-right event is nearly twice as likely as the nobody-right one — and yet the register’s quiet surprise is how LITTLE the proportion moves as the cloakroom grows: at five hats it was 44/120 = 0.3666667, at four 9/24 = 0.375, and it is converging to a destination this section names exactly.',
    },
    {
      kind: 'figure',
      caption: 'The hat-check story, drawn. Six hats on the left (brim and crown, teal), six guests on the right (amber dots); the drawn return is a 6-cycle — hat 1 to guest 2, hat 2 to guest 3, and so on to hat 6 to guest 1 — one of the 265 derangements, with nobody served their own. The ledger runs the census of returns: 6! = 720 total; !6 = 265 nobody right; 720 − 265 = 455 somebody right; the proportion 265/720 = 0.3680556; the limit it tends to, 1/e = 0.3678794; and the gap 0.0001762, honestly bounded by the first omitted term 1/7! = 0.0001984. The bar at the foot splits the 720 returns 265 to 455 — the pessimist’s event is the green minority, not the half the intuition expects.',
      svg: dm402F6(
        'The hat-check story: six hats returned along a 6-cycle with nobody right, and the ledger 720 total returns, 265 nobody right, 455 somebody right, proportion 0.3680556',
        'Left, six hats drawn as brim and crown shapes, labelled hat one through hat six. Right, six amber guest dots. Teal arrows carry each hat to the next guest in a six-cycle: hat one to guest two, hat two to guest three, through hat six to guest one — a derangement, nobody right. A ledger panel reads: all returns 6! = 720; nobody right !6 = 265; somebody right 720 minus 265 equals 455; the proportion 265 over 720 equals 0.3680556; the limit it tends to, 1 over e equals 0.3678794; the gap 0.0001762, under 1/7! = 0.0001984. A bar at the foot splits the 720 returns 265 to 455.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Montmor, 1708 — the problem of the rencontres',
      text: 'Pierre Rémond de Montmort printed the problème des rencontres — the matching problem, the hat-check’s ancestor — in his 1708 Essai d’analyse sur les jeux de hazard, and solved it by exactly the alternating subtraction this section builds: one of inclusion–exclusion’s first worked triumphs. Abraham de Moivre carried the count further and read off the limit, !n/n! → 1/e. The cloakroom costume is the twentieth century’s polish; the mathematics is three centuries old, and the census that carries this chapter was BUILT on this problem before it was named.',
    },
    {
      kind: 'para',
      text: 'Why 1/e — and what the limit does and does not say. Divide the derangement formula by n! and the factorial falls away: !n/n! = Σ(−1)ᵏ/k! = 1 − 1 + 1/2! − 1/3! + ⋯ ± 1/n!, a partial sum of the series whose total is 1/e = 0.3678794. So the hat-check proportion IS that partial sum, and the register zigzags onto its limit: 0.5, 0.3333333, 0.375, 0.3666667, 0.3680556, 0.3678571, 0.3678819 — each swing smaller than the last, converging from both sides. At six hats the gap is 0.3680556 − 0.3678794 = 0.0001762, and the honest bound prices it: an alternating series of decreasing terms misses its total by less than the first omitted term, here 1/7! = 1/5040 = 0.0001984. The verification is numerical and the statement is exact; the convergence proof — that the partial sums converge, and to what — belongs to the series chapters of Real Analysis, and this book names that owner rather than renting its ground.',
    },
    {
      kind: 'equation',
      latex: '\\lim_{n \\to \\infty} \\frac{!n}{n!} \\;=\\; \\sum_{k=0}^{\\infty} \\frac{(-1)^{k}}{k!} \\;=\\; \\frac{1}{e} \\;\\approx\\; 0.3678794 \\tag{4.6}',
      note: 'The hat-check limit: the derangement proportion is the partial sum of the 1/e series, so it converges there — 0.3680556 at n = 6, within 0.0001762, inside the 1/7! = 0.0001984 bound. Real Analysis owns the convergence.',
    },
    {
      kind: 'figure',
      caption: 'The proportion curve. The stations !n/n! for n = 1 to n = 8, plotted and smoothed in teal, falling onto the dashed red limit line at 1/e = 0.3678794: the register opens at 0 (!1 = 0 — the lone hat always finds its owner), jumps to 0.5 at two hats, drops to 0.3333333, rises to 0.375, and from there zigzags in shrinking swings — 0.3666667, the pinned 0.3680556 at the badged n = 6 station, 0.3678571, 0.3678819. Every value is computed by the formula inside the figure — no station asserted. The footnote names the series behind the curve: !n/n! = 1 − 1 + 1/2! − 1/3! + ⋯ ± 1/n!, the partial sums of 1/e converging from both sides.',
      svg: dm402F7(
        'The proportion curve: !n over n! from one to eight hats, zigzagging onto the dashed limit line at 1/e = 0.3678794, with the n = 6 station badged at 0.3680556',
        'A line graph. The horizontal axis runs from n = 1 to n = 8 hats; the vertical axis from 0 to 0.5. Teal dots mark the stations 0, 0.5, 0.3333333, 0.375, 0.3666667, 0.3680556, 0.3678571 and 0.3678819, joined by a smooth curve; a dashed red horizontal line at 1/e = 0.3678794 runs beneath the later stations, labelled as the limit. The n = 6 station carries a badge and the label 0.3680556. Footnotes list the zigzag register and name the alternating series 1 minus 1 plus 1/2! minus 1/3! and so on as the partial sums of 1 over e.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: '!n is not n! − 1 — the register’s priced traps',
      text: 'The derangement distractors, priced once. THE 719 TRAP: !6 = 720 − 1 subtracts only the all-right return — but every return with ANY hat right fails derangement, and there are 455 of those, not one. THE 455 TRAP: 455 = 720 − 265 is the COMPLEMENT — the at-least-one-right count, the event the pessimist did not ask for. THE LIMIT TRAP: 0.3678794 is where the proportion TENDS; at six hats the honest value is 0.3680556, differing in the fourth decimal — an item asking “at n = 6” and answered with 1/e has received the destination instead of the journey. And the notation itself misleads the hasty: !n is a single symbol, the subfactorial — never “factorial, then subtract something”. The register is !3 = 2, !4 = 9, !5 = 44, !6 = 265; own it row by row.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the totient, counted                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Totient, Counted' },
    {
      kind: 'para',
      text: 'The last register the census prices is Euler’s totient — the coprime census, the count of the numbers from 1 to n that share no factor with n. Coprime first, precisely: two integers are coprime when their greatest common divisor is 1 — sharing nothing beyond the unit. Lesson 4.1 worked the sharing relation from the other side, its divisible-pair theorem living on exactly this ground; here the relation becomes a counting question. For n = 12: which of the numbers 1 through 12 share nothing with 12? Read off by eye: {1, 5, 7, 11} — four of them, so φ(12) = 4. The non-coprimes are the other eight — {2, 3, 4, 6, 8, 9, 10, 12} — and every one of them is divisible by 2 or by 3. That is the observation that brings the whole lesson to bear: the non-coprime zone is a UNION of prime-multiple registers, its complement is the totient, and the alternating census prices it at once.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Euler’s totient and coprimality',
      text: 'Two integers are coprime when their greatest common divisor is 1. Euler’s totient φ(n) is the number of integers k with 1 ≤ k ≤ n and gcd(k, n) = 1 — the coprime census of n. Thus φ(n) counts the numbers up to n that share no prime factor with n: φ(12) = 4 (the register {1, 5, 7, 11}), φ(60) = 16, φ(360) = 96. For a prime p, every smaller positive integer is coprime to it, so φ(p) = p − 1 — the count’s extremal case.',
    },
    {
      kind: 'para',
      text: 'Run φ(12) by the two-set law, every term named. The 2-register inside 1..12: six cells, {2, 4, 6, 8, 10, 12}. The 3-register: four cells, {3, 6, 9, 12}. The overlap — divisible by both — is the 6-register: {6, 12}, two cells. The union of the non-coprimes: 6 + 4 − 2 = 8, and the totient is its complement: 12 − 8 = 4. The audit regions close the count honestly: four coprimes {1, 5, 7, 11}, four even-only {2, 4, 8, 10}, two three-only {3, 9}, two sharing both {6, 12} — 4 + 4 + 2 + 2 = 12, the whole register partitioned; the census and the listing agree, and the figure draws exactly this grid.',
    },
    {
      kind: 'figure',
      caption: 'The totient machine at n = 12. Twelve cells in a row — 1 through 12 — classified by sharing: the coprimes {1, 5, 7, 11} green (four cells: φ(12) = 4); the sharers of the factor 2 teal (2, 4, 6, 8, 10, 12 — six cells); the sharers of the factor 3 amber (3, 6, 9, 12 — four cells); and the two cells that share both — the 6-multiples {6, 12} — orange with the double-count mark, because they were subtracted twice (once as 2s, once as 3s) and must be refunded once. The ledger: 12 − 6 − 4 + 2 = 4, the two-set census on the divisibility registers with the {6, 12} overlap. The side panel carries the siblings: φ(60) = 60·(1/2)·(2/3)·(4/5) = 16 and φ(360) = 360·(1/2)·(2/3)·(4/5) = 96 — the same prime skeleton {2, 3, 5} at a different width.',
      svg: dm402F8(
        'The totient machine: phi of 12 equals 4 — the coprimes 1, 5, 7 and 11 in green among the twelve cells, the 2-sharers teal, the 3-sharers amber, and the 6-multiples orange as the double-counted overlap',
        'A row of twelve cells numbered 1 to 12. The cells 1, 5, 7 and 11 are green, labelled coprime to 12, four cells, phi of 12 equals 4. The even cells 2, 4, 6, 8, 10 and 12 are teal, labelled share the factor 2, six cells. The cells 3, 6, 9 and 12 are amber, labelled share the factor 3, four cells. The cells 6 and 12 are orange, labelled share both, subtracted twice and restored once. A ledger panel reads 12 minus 6 minus 4 plus 2 equals 4, phi of 12 equals 4, phi of 60 equals 16, phi of 360 equals 96. Footnotes state that the non-coprimes are the union of the 2-register and the 3-register with overlap 6 and 12, and that 60 and 360 share the prime skeleton 2, 3, 5.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The totient product, by the prime-multiple census',
      statement: 'Claim: if n factorizes into the distinct primes p₁, p₂, ⋯, p_r — each to whatever power it holds — then φ(n) = n·(1 − 1/p₁)·(1 − 1/p₂)⋯(1 − 1/p_r). The proof runs the alternating census on the multiples of the prime factors — and every term divides n exactly, which is what makes the formula clean.',
      steps: [
        {
          label: 'Name the non-coprime sets',
          formula: 'M_p \\;=\\; \\{\\, k \\le n : p \\text{ divides } k \\,\\}',
          explanation: 'A number from 1 to n fails the coprimality test exactly when it shares a prime factor with n — that is, when it is a multiple of at least one of the r distinct primes. The non-coprimes are the union of the M_p.',
        },
        {
          label: 'Count a k-fold overlap',
          formula: '\\left| M_{p_1} \\cap \\cdots \\cap M_{p_k} \\right| \\;=\\; \\frac{n}{p_1 p_2 \\cdots p_k}',
          explanation: 'The numbers divisible by each of k distinct primes are the multiples of their product — and because that product divides n, the count is the exact quotient, no floors needed. This is the totient’s quiet advantage over the divisibility registers of section two.',
        },
        {
          label: 'Run the census',
          formula: '\\text{non-coprimes} \\;=\\; \\sum_{k=1}^{r} (-1)^{k+1} \\sum \\frac{n}{p_{i_1} \\cdots p_{i_k}}',
          explanation: 'Singles − pairs + ⋯ over the r prime sets, the n-set law with every term an exact quotient of n.',
        },
        {
          label: 'Factor out n',
          formula: '\\varphi(n) \\;=\\; n \\left( 1 - \\sum \\frac{1}{p_i} + \\sum \\frac{1}{p_i p_j} - \\cdots \\right) \\;=\\; n \\prod_{i=1}^{r} \\left( 1 - \\frac{1}{p_i} \\right)',
          explanation: 'Each factor of the expanded product picks each prime at most once — exactly the pattern of the alternating sum. The sum IS the product, term by term, and the census collapses into a multiplication.',
        },
      ],
      result: 'φ(n) = n·∏(1 − 1/p) over the distinct prime factors — φ(12) = 12·(1/2)·(2/3) = 4; φ(60) = 60·(1/2)·(2/3)·(4/5) = 16; φ(360) = 360·(1/2)·(2/3)·(4/5) = 96.',
    },
    {
      kind: 'equation',
      latex: '\\varphi(n) \\;=\\; n \\prod_{p \\mid n} \\left( 1 - \\frac{1}{p} \\right) \\tag{4.7}',
      note: 'The totient product: the alternating census on the prime-multiple registers, collapsed — every term an exact quotient of n. Witnesses: φ(12) = 4, φ(60) = 16, φ(360) = 96.',
    },
    {
      kind: 'para',
      text: 'The witnesses, run in both costumes. For 12 = 2²·3: the census reads 12 − 6 − 4 + 2 = 4 — the multiples of 2 are six, of 3 are four, of 6 are two, refunded once — and the product reads 12·(1/2)·(2/3) = 4. For 60 = 2²·3·5 — the very factorization lesson 3.2 pinned as its Fundamental Theorem witness — the census runs 60 − 30 − 20 − 12 + 10 + 6 + 4 − 2 = 16 and the product 60·(1/2)·(2/3)·(4/5) = 16. For 360 = 2³·3²·5, the other 3.2 witness: the census runs 360 − 180 − 120 − 72 + 60 + 36 + 24 − 12 = 96 and the product 360·(1/2)·(2/3)·(4/5) = 96. Two costumes, one count, at every width — and the table registers all three witnesses with the density column carrying the structural tell.',
    },
    {
      kind: 'table',
      caption: 'The totient witnesses, all engine-pinned. The factorizations are lesson 3.2’s own register — 60 = 2²·3·5 and 360 = 2³·3²·5 were the Fundamental Theorem witnesses, and they return here as totient inputs. The product column is the inclusion–exclusion collapse; the census column is the same law expanded. The density column proves the structural fact quietly: the same prime skeleton gives the same density — 4/15 for both 60 and 360.',
      head: ['n', 'the factorization (3.2’s register)', 'the product build', 'the census build', 'φ(n)', 'φ(n)/n'],
      rows: [
        ['12', '2²·3', '12·(1/2)·(2/3)', '12 − 6 − 4 + 2', '4', '1/3'],
        ['60', '2²·3·5', '60·(1/2)·(2/3)·(4/5)', '60 − 30 − 20 − 12 + 10 + 6 + 4 − 2', '16', '4/15'],
        ['360', '2³·3²·5', '360·(1/2)·(2/3)·(4/5)', '360 − 180 − 120 − 72 + 60 + 36 + 24 − 12', '96', '4/15'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Same skeleton, same density',
      text: 'φ(60)/60 = 16/60 = 4/15 and φ(360)/360 = 96/360 = 4/15 — the same density, because the totient’s fraction depends only on the SET of distinct primes, never on their exponents: φ(n)/n = ∏(1 − 1/p). 60 = 2²·3·5 and 360 = 2³·3²·5 share the skeleton {2, 3, 5}, so both leave exactly 4/15 of their registers coprime. The examination’s totient items are density questions in disguise: multiply n by a prime it already contains and φ(n)/n does not move — φ(60) = 16 and φ(120) = 120·(1/2)·(2/3)·(4/5) = 32, the density unchanged at 4/15.',
    },
    {
      kind: 'para',
      text: 'Number Theory owns the deep ground, and this lesson names the owner before leaving. Euler’s theorem: for gcd(a, n) = 1, the φ(n)-th power of a is congruent to 1 modulo n — the totient’s reward, the engine underneath modular exponentiation and the RSA padlock, whose arithmetic runs on totient counts of enormous semiprimes. The natural proof of the theorem counts the coprime residues and permutes them by multiplication; the multiplicativity of the totient — φ(mn) = φ(m)·φ(n) whenever m and n are coprime — has its natural proof in the Chinese remainder theorem, Number Theory’s ground again. This lesson counts; that book proves. The census has now priced four registers in a row — unions, surjections, derangements, totients — and the last section reads what the examination does with them.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape' },
    {
      kind: 'para',
      text: 'The register this lesson trains for is the chapter’s standard two-voiced one. The university course — the Rosen scope — asks for working fluency: state the laws, run the divisibility registers, build the surjection count, compute the derangement register by the formula, price the totient by the product. GATE CS asks the same mathematics in multiple-choice costume, and its distractors are engineered from exactly the errors this lesson has priced: the overlap never refunded (53, 103), the triple never restored (71), the complement event swapped for the event (455), the limit swapped for the value (0.3678794 at n = 6). The callout registers the three costumes; the illustrations run them cold; the exercises drill them at six levels, the L4 and L5 rows labelled exam-style in that register — never as real past-paper questions, which this book does not reproduce.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) THE UNION ITEMS: divisible by 3 or 5 in 1..100 is 33 + 20 − 6 = 47 (distractors: 53 = no refund; 46 = the 3-floor botched at 32; 39 = the overlap misfloored at 14; 50 = ⌊100/2⌋, the wrong divisor); divisible by 2, 3 or 5 is 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74 (distractors: 103 singles only, 71 triple dropped, 77 triple doubled, 68 triple subtracted instead of restored). (2) THE DERANGEMENT ITEMS: the register !3 = 2, !4 = 9, !5 = 44, !6 = 265 (distractors: 24 = 4!, 23 = 4! − 1, 12 = half of 4!, 44 = !5 borrowed for the four-hat item; at six hats: 719 = 720 − 1, 455 = the complement, 720 = all returns). (3) THE ONTO AND TOTIENT ITEMS: onto(6 → 3) = 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540 (distractors: 729 = all functions, 192 = the subtrahend alone, 189 = the non-onto complement); φ(360) = 360·(1/2)·(2/3)·(4/5) = 96 (distractors: 264 = the non-coprime union, 180 = the evens alone, 120 = a third of 360, 48 = a factor dropped).',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the union item, run cold',
      steps: [
        'State the item: from 1 to 100, the count divisible by 3 or by 5 — candidates 53, 39, 47, 50, 46.',
        'Run the floors: ⌊100/3⌋ = 33 (3·33 = 99 fits, 3·34 = 102 does not); ⌊100/5⌋ = 20 (exact, 5·20 = 100); ⌊100/15⌋ = 6 (15·6 = 90, 15·7 = 105).',
        'Run the law: 33 + 20 − 6 = 47 — the six 15-multiples refunded once.',
        'Refute the field: 53 = 33 + 20 with no refund; 39 = 33 + 20 − 14 with the overlap misfloored; 50 = ⌊100/2⌋, the wrong divisor register; 46 = 32 + 20 − 6 with the 3s floor botched.',
        'Close by audit: 27 (3-only) + 6 (both) + 14 (5-only) = 47, and 47 + 53 = 100 — the register closed on both roads.',
      ],
      answer: '47 — ⌊100/3⌋ + ⌊100/5⌋ − ⌊100/15⌋ = 33 + 20 − 6; the audit 27 + 6 + 14 = 47 and the complement 53 close it.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the derangement item, run cold',
      steps: [
        'State the item: five letters into five wrong envelopes — candidates 120, 76, 44, 119, 45.',
        'Run the formula: !5 = 120·(1 − 1 + 1/2 − 1/6 + 1/24 − 1/120) = 120·(11/30) = 44.',
        'Refute the field: 120 = 5!, every return; 119 = 120 − 1, only the all-right return removed; 76 = 120 − 44, the at-least-one-right complement — the inverted event; 45 = 44 + 1, the identity added back for no reason.',
        'Check the register: !3 = 2, !4 = 9, !5 = 44, !6 = 265 — 44 sits in the pinned row, between 9 and 265.',
        'Read the proportion: 44/120 = 0.3666667, one swing below the limit 1/e = 0.3678794 — the zigzag of the register curve.',
      ],
      answer: '44 — 120·(11/30); the register row !5 = 44, with 76 the complement count the item never asked for.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the totient item, run cold',
      steps: [
        'State the item: φ(360) — candidates 96, 264, 120, 48, 180.',
        'Run the product: 360 = 2³·3²·5 (lesson 3.2’s factorization witness), so φ(360) = 360·(1/2)·(2/3)·(4/5) = 96.',
        'Run the census beside it: 360 − 180 − 120 − 72 + 60 + 36 + 24 − 12 = 96 — and the non-coprime union it subtracts is 264.',
        'Refute the field: 264 = the non-coprime union, the complement of the question; 120 = 360/3, a thirds trap; 48 = 360·(2/15), a factor dropped; 180 = ⌊360/2⌋, the 2-register alone.',
        'Check the skeleton: 60 and 360 share the primes {2, 3, 5}, so φ(360)/360 = φ(60)/60 = 4/15 — 96/360 = 16/60, the same density.',
      ],
      answer: 'φ(360) = 96 — by the product 360·(1/2)·(2/3)·(4/5) and by the census 360 − 180 − 120 − 72 + 60 + 36 + 24 − 12; 264 is the non-coprime union it complements.',
    },
    {
      kind: 'para',
      text: 'The chapter arc, named once so the destination is no surprise. Lesson 4.3, Linear Recurrence Relations, counts the same objects by other means: the derangement register satisfies !n = (n−1)·(!(n−1) + !(n−2)) — verified cold at 5·(44 + 9) = 265 — and that recurrence falls to the characteristic-equation method exactly as the Fibonacci machine of lesson 3.1 did; the Hanoi count 2ⁿ − 1, pinned as data in chapter 3, returns there as a solved recurrence. Inclusion–exclusion counts the objects once, here; the recurrences count them again, there; and Combinatorics’ generating functions count all the widths at once, in that book. Three machines, one register — and this lesson’s side of the ledger is closed.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [0, 0, 3, 1, 4] — PINNED, exact 00314)                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The overlap correction itself. Why does the two-set law subtract |A ∩ B| exactly ONCE?',
          options: [
            'Each element of A ∩ B is paid twice by |A| + |B| — once inside each term — and the union wants it once, so one payment is refunded',
            'The intersection is empty whenever the law is needed, so the term is a formality that never changes the count',
            'Each element of A ∩ B must be counted twice in the union as well, so the subtraction removes only the single-set residents',
            'The subtraction removes the complement — the residents in neither set — so that the union counts only its own members',
            'The law subtracts |A ∩ B| from each of |A| and |B| before adding, refunding two copies in total',
          ],
          answer: 0,
          explain: 'Option (a) is the audit: a both-resident arrives twice and is refunded once — 22 + 18 − 9 = 31, the chapter-one census. Option (b) inverts the condition: the law is NEEDED exactly when the intersection is nonempty; when it is empty the naive sum is already right, and the term is zero by arithmetic, not by formality. Option (c) has the union double-counting: a union counts each resident once, always — the double payment lives only in the sum |A| + |B|. Option (d) imports the complement: the neither-count enters only through |U| − |A ∪ B| = 40 − 31 = 9, never through the law’s own term. Option (e) is the over-refund: |A| + |B| − 2|A ∩ B| = 40 − 18 = 22 erases the both-9 from a union they belong to — the priced mistake of section one.',
        },
        {
          q: 'The warm-up register. In 1..100, how many integers are divisible by 3 or by 5?',
          options: [
            '47 — ⌊100/3⌋ + ⌊100/5⌋ − ⌊100/15⌋ = 33 + 20 − 6',
            '53 — 33 + 20, the two registers summed',
            '46 — 33 + 20 − 7, the overlap taken as seven',
            '52 — 33 + 20 − 1, the 15-multiples counted once',
            '50 — half of the hundred, the register of the 2s misplaced',
          ],
          answer: 0,
          explain: 'Option (a) is the engine-pinned census: 33 multiples of 3, 20 of 5, and the six multiples of 15 — 15, 30, 45, 60, 75, 90 — refunded once: 33 + 20 − 6 = 47, with 53 in neither register. Option (b) forgets the refund: the six 15-multiples live in BOTH registers and would be paid twice — the naive 53 is the census’s own priced trap. Option (c) misfloors the overlap: 15·6 = 90 fits inside the hundred and 15·7 = 105 does not, so ⌊100/15⌋ = 6, not 7. Option (d) subtracts an invented single overlap — one unit cannot refund six residents, and 52 still overcounts by five. Option (e) is the wrong divisor register entirely: ⌊100/2⌋ = 50 counts the evens, and evens were never the question.',
        },
        {
          q: 'The pinned computation. Divisible by 2, 3 or 5 in 1..100 — the alternating census runs:',
          options: [
            '50 + 33 + 20 = 103 — the singles, nothing further',
            '50 + 33 + 20 − 16 − 10 − 6 = 71 — the pairs subtracted, the triple never restored',
            '50 + 33 + 20 − 16 − 10 − 6 + 3 + 3 = 77 — the triple restored twice',
            '50 + 33 + 20 − 16 − 10 − 6 + 3 = 74 — singles, pairs, the triple back once',
            '50 + 33 + 20 − 16 − 10 − 6 − 3 = 68 — the triple subtracted with the pairs',
          ],
          answer: 3,
          explain: 'Option (d) is the engine-pinned law: singles 103, pairs −32, triple +3 — 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74, with 26 of the hundred divisible by none of the three. Option (a) is the singles-only trap: the pairwise zones were paid twice and are still owed their net 29 refunds (32 − 3). Option (b) drops the triple: the multiples of 30 — 30, 60, 90 — were paid three times as singles and refunded three times as pairs, net zero, so one seat must be restored: +3, and 71 is exactly three short. Option (c) restores the triple twice: 77 overcounts by exactly ⌊100/30⌋ = 3 residents — the 30-multiples paid for twice. Option (e) subtracts the triple a fourth time: 68 erases the three 30-multiples from a union they belong to — the sign error the membership audit forbids.',
        },
        {
          q: 'The onto machine. From a 6-set to a 3-set, the number of SURJECTIVE functions is:',
          options: [
            '729 = 3⁶ — every function, onto or not',
            '540 = 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 — all functions, minus the box-missers, plus the twice-subtracted constants',
            '192 = 3·2⁶ — the box-missers alone, the subtrahend mistaken for the verdict',
            '726 = 729 − 3 — the three constant functions removed, the other non-onto functions forgotten',
            '720 = 6! — every arrangement of the six inputs',
          ],
          answer: 1,
          explain: 'Option (b) is the engine-pinned machine: 729 functions in all, 192 that miss some fixed box (three boxes × 2⁶ = 64 each), and +3 restoring the three constants — each misses TWO boxes, was subtracted twice, and is refunded once: 729 − 192 + 3 = 540. Option (a) counts the 189 non-onto functions as if they hit every box: 729 − 540 = 189 of them crowd into two boxes or fewer. Option (c) hands over the subtrahend: the functions missing at least one box actually number 189, not 192, because the three constants were counted twice inside the 192 — the subtrahend has not had its own census run. Option (d) removes only the 3 constants and leaves the 186 functions that hit exactly two boxes on the books. Option (e) is the register mismatch: 6! counts arrangements of six objects into six places — a permutation count, while the codomain here has three boxes.',
        },
        {
          q: 'The hat-check item. Six hats are returned at random. The probability that NOBODY gets their own hat is exactly:',
          options: [
            '1/720 ≈ 0.0013889 — a single lucky arrangement among the 720',
            '455/720 ≈ 0.6319444 — the majority event',
            '1/2 — an even split between nobody-right and somebody-right',
            '1/e = 0.3678794 — the limit, reached already at six hats',
            '265/720 = 0.3680556 — !6 of the 720 returns, the engine-pinned proportion',
          ],
          answer: 4,
          explain: 'Option (e) is the register: !6 = 265 derangements of six hats — 265/720 = 0.3680556, the engine-pinned proportion. Option (a) counts one specific arrangement — the all-right return is exactly one of the 720, but the pessimist’s event holds 265 of them. Option (b) inverts the event: 455 = 720 − 265 counts the returns with SOMEBODY right — the complement, and the majority. Option (c) is the intuition trap: 265 against 455 is nowhere near even — the somebody-right event is nearly twice as likely as the nobody-right one. Option (d) is the limit trap: 1/e = 0.3678794 is where the proportion TENDS; at n = 6 the honest value is 0.3680556, the two differing in the fourth decimal, the gap 0.0001762 sitting inside the 1/7! = 0.0001984 bound — the destination, not the journey.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Census Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the two-set law in symbols, then run it on the chapter-one census: a class of 40 with 22 studying mathematics, 18 studying computer science and 9 studying both — the union, the neither count, and the audit of all four regions.',
            solution: [
              'State the law: for finite sets A and B, |A ∪ B| = |A| + |B| − |A ∩ B| — the naive sum with one refund per shared resident.',
              'Take the registers: |M| = 22, |C| = 18, |M ∩ C| = 9, inside the universe |U| = 40.',
              'Run the union: |M ∪ C| = 22 + 18 − 9 = 31 study at least one subject.',
              'Run the complement: neither = 40 − 31 = 9 — the outside of the union inside the universe.',
              'Hence the audit: mathematics only 22 − 9 = 13, both 9, computer science only 18 − 9 = 9, neither 9 — and 13 + 9 + 9 + 9 = 40, the register closed.',
            ],
            answer: '31 at least one subject, 9 neither; the four regions 13 + 9 + 9 + 9 = 40 — the two-set law on the chapter-one census.',
          },
          {
            q: 'List both derangements of {1, 2, 3} and verify each digit by digit; then explain why !1 = 0 and !2 = 1 — the register’s first two rows.',
            solution: [
              'Take the six returns of three hats: the 3! = 6 permutations of 1, 2, 3.',
              'Check each for a fixed point: 123 fixes all three; 132 fixes 1; 213 fixes 3; 321 fixes 2; 231 and 312 fix none.',
              'Conclude the derangements: 231 and 312 — !3 = 2, every digit displaced in both rows.',
              'Take the small widths: with one hat the only return is 1 — a fixed point, so !1 = 0; with two hats the returns are 12 (two fixed points) and 21 (none), so !2 = 1, the swap.',
              'Hence the register opens 0, 1, 2 — and the next row, !4 = 9, is where listing stops being fun.',
            ],
            answer: '!3 = 2 — the returns 231 and 312, every digit displaced; !1 = 0 (the lone hat must go home), !2 = 1 (the single swap).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Run the 3-or-5 census in 1..100 by the two-set law: the three floor counts with their justifications, the union, the complement, and the four-region audit that closes the register.',
            solution: [
              'Run the floors: ⌊100/3⌋ = 33 since 3·33 = 99 fits and 3·34 = 102 does not; ⌊100/5⌋ = 20 since 5·20 = 100 exactly; ⌊100/15⌋ = 6 since 15·6 = 90 fits and 15·7 = 105 does not.',
              'Run the law: 33 + 20 − 6 = 47 numbers divisible by 3 or by 5.',
              'Run the complement: 100 − 47 = 53 divisible by neither.',
              'Audit the regions: 3-only = 33 − 6 = 27, both = 6, 5-only = 20 − 6 = 14 — and 27 + 6 + 14 = 47, with 47 + 53 = 100.',
              'Hence the register closed twice — once by the law, once by the audit — and both roads read 47.',
            ],
            answer: '⌊100/3⌋ = 33, ⌊100/5⌋ = 20, ⌊100/15⌋ = 6; union 33 + 20 − 6 = 47; complement 53; audit 27 + 6 + 14 = 47.',
            figures: [
              {
                caption: 'Solved on the figure: the union count verified — the 3-register (33) and the 5-register (20) as overlapping circles, the six 15-multiples hatched in the lens, and both roads to 47: the law’s 33 + 20 − 6 and the audit’s 27 + 6 + 14, with the 53 complement closing the hundred.',
                svg: dm402S1(),
              },
            ],
          },
          {
            q: 'Compute !4 and !5 from the formula !n = n!·Σ(−1)ᵏ/k!, writing each alternating sum as a single fraction before multiplying; then check !4 by listing the nine derangements.',
            solution: [
              'Take the formula: !n = n! times the alternating reciprocal factorials, summed from k = 0 to n.',
              'Run n = 4: the bracket is 1 − 1 + 1/2 − 1/6 + 1/24 = (24 − 24 + 12 − 4 + 1)/24 = 9/24 = 3/8; hence !4 = 24·(3/8) = 9.',
              'Run n = 5: the bracket is (120 − 120 + 60 − 20 + 5 − 1)/120 = 44/120 = 11/30; hence !5 = 120·(11/30) = 44.',
              'Check n = 4 by listing: 2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321 — nine rows, no digit home in any.',
              'Hence the register reads !3 = 2, !4 = 9, !5 = 44 — the formula matching the listing at every width where listing is possible.',
            ],
            answer: '!4 = 24·(3/8) = 9 and !5 = 120·(11/30) = 44 — the nine of four listed and checked digit by digit.',
            figures: [
              {
                caption: 'Solved on the figure: a derangement listed — the nine returns of four hats as chip rows, 2143 through 4321, each checked position by position (position 1 never holds 1, ⋯, position 4 never holds 4), with the register’s neighbours !3 = 2 and !5 = 44, !6 = 265 named.',
                svg: dm402S2(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Run the full alternating census for “divisible by 2, 3 or 5 in 1..100”: all seven floor counts, the pinned sum, the complement, and the membership identity that prices the multiples of 30.',
            solution: [
              'Run the singles: ⌊100/2⌋ = 50, ⌊100/3⌋ = 33, ⌊100/5⌋ = 20 — summing to 103.',
              'Run the pairs: divisible by 2 and 3 means by 6, ⌊100/6⌋ = 16; by 2 and 5 means by 10, ⌊100/10⌋ = 10; by 3 and 5 means by 15, ⌊100/15⌋ = 6 — summing to 32.',
              'Run the triple: divisible by all three means by 30, ⌊100/30⌋ = 3 — the register 30, 60, 90.',
              'Assemble: 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74; the complement is 100 − 74 = 26.',
              'Price the 30-multiples by the membership identity: paid three times as singles, refunded three times as pairs, restored once — net 3 − 3 + 1 = 1 seat, exactly one, as the union demands.',
              'Hence the pinned register: 74, with 26 of the hundred divisible by none of the three.',
            ],
            answer: '50 + 33 + 20 − 16 − 10 − 6 + 3 = 74; complement 26; the 30-multiples {30, 60, 90} paid 3 − 3 + 1 = 1 net by the census.',
          },
          {
            q: 'Count the surjections from a 6-set onto a 3-set by the formula, term by term; then verify the machine at the edges onto(2 → 3) and onto(3 → 3).',
            solution: [
              'Take the formula: onto(m → n) = nᵐ − C(n,1)(n−1)ᵐ + C(n,2)(n−2)ᵐ − ⋯.',
              'Run the witness: 3⁶ − 3·2⁶ + 3·1⁶ = 729 − 192 + 3 = 540.',
              'Name the terms: 729 is every function; 192 = 3 × 64 counts the box-missers (fix a box, the other two receive everything); +3 refunds the three constants, each subtracted twice.',
              'Check the edge onto(2 → 3): 3² − 3·2² + 3·1² = 9 − 12 + 3 = 0 — two inputs cannot hit three boxes.',
              'Check the edge onto(3 → 3): 3³ − 3·2³ + 3·1³ = 27 − 24 + 3 = 6 = 3! — exactly the bijections.',
              'Hence the machine is trusted at its edges and pinned at its centre: 540.',
            ],
            answer: 'onto(6 → 3) = 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540; edges: onto(2 → 3) = 0 and onto(3 → 3) = 6 = 3!.',
          },
          {
            q: 'Compute !6 by the formula (as 720 times a single fraction) and the hat-check proportion !6/6! to seven decimals; then bound the distance to 1/e by the first omitted term and check the bound numerically.',
            solution: [
              'Take the formula at n = 6: !6 = 720·(1 − 1 + 1/2 − 1/6 + 1/24 − 1/120 + 1/720).',
              'Run the bracket: (720 − 720 + 360 − 120 + 30 − 6 + 1)/720 = 265/720.',
              'Hence !6 = 720·(265/720) = 265 — the pinned register row.',
              'Run the proportion: 265/720 = 0.3680556 to seven decimals.',
              'Bound the gap: 0.3680556 − 0.3678794 = 0.0001762, and the first omitted term of the series is 1/7! = 1/5040 = 0.0001984 — the gap sits inside the bound, as the alternating-series law promises.',
              'Hence the register row and its limit quality both verified: 265 of 720, within one part in five thousand of 1/e.',
            ],
            answer: '!6 = 265; the proportion 265/720 = 0.3680556; the gap to 1/e = 0.3678794 is 0.0001762 < 1/7! = 0.0001984.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). Among the integers from 1 to 100, how many are divisible by 3 or by 5? (a) 53 (b) 39 (c) 47 (d) 50 (e) 46. Choose, and refute the four rejects.',
            solution: [
              'Run the census: 33 + 20 − 6 = 47 — option (c).',
              'Refute (a) 53: 33 + 20 with no refund — the six 15-multiples would be paid twice.',
              'Refute (b) 39: the overlap misfloored at 14 — but 15·6 = 90 fits inside the hundred and 15·7 = 105 does not, so the refund is 6, not 14.',
              'Refute (d) 50: ⌊100/2⌋ — the 2-register, the wrong divisor entirely.',
              'Refute (e) 46: the 3-floor botched at 32 (3·33 = 99 fits, so 33) — the off-by-one floor.',
              'Hence 47, closed by the audit 27 + 6 + 14 = 47 and the complement 53.',
            ],
            answer: '(c) 47 — ⌊100/3⌋ + ⌊100/5⌋ − ⌊100/15⌋ = 33 + 20 − 6; refuted: 53 (no refund), 39 (overlap misfloored), 50 (wrong divisor), 46 (3-floor botched).',
          },
          {
            q: 'Exam-style (GATE CS register). Four letters go into four addressed envelopes at random. The number of placements in which NO letter finds its own envelope is: (a) 24 (b) 23 (c) 9 (d) 44 (e) 12. Choose, and refute the four rejects.',
            solution: [
              'Run the formula: !4 = 24·(1 − 1 + 1/2 − 1/6 + 1/24) = 24·(3/8) = 9 — option (c).',
              'Refute (a) 24: 4! — every placement, right or wrong; the item asked for all-wrong.',
              'Refute (b) 23: 24 − 1 removes only the all-right placement — every placement with ANY letter right fails, and there are 24 − 9 = 15 of those, not one.',
              'Refute (d) 44: !5 — the register row one width up, borrowed for the wrong n.',
              'Refute (e) 12: half of 24, the proportion trap — the true proportion is near 1/e ≈ 0.37, and 24·(1/e) ≈ 8.8 is not even an integer; the register gives exactly 9.',
              'Hence 9, verified by the listing: 2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321.',
            ],
            answer: '(c) 9 — !4 = 24·(3/8); refuted: 24 = 4!, 23 = 4! − 1 (fifteen placements have some letter right, not one), 44 = !5, 12 = the half trap.',
          },
          {
            q: 'Exam-style (GATE CS register). Among the integers from 1 to 100, the count divisible by 2, 3 or 5 is: (a) 103 (b) 71 (c) 74 (d) 77 (e) 68. Choose, and refute the four rejects.',
            solution: [
              'Run the census: 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74 — option (c).',
              'Refute (a) 103: the singles only — the pairwise zones were paid twice and never refunded.',
              'Refute (b) 71: the pairs subtracted but the triple never restored — the three 30-multiples erased from a union they belong to.',
              'Refute (d) 77: the triple restored twice — the three 30-multiples paid double.',
              'Refute (e) 68: the triple subtracted a fourth time — the sign error the membership audit forbids.',
              'Hence 74, with the complement 26 divisible by none of the three.',
            ],
            answer: '(c) 74 — singles 103, pairs −32, triple +3; refuted: 103 (singles only), 71 (triple dropped), 77 (triple doubled), 68 (triple mis-signed).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register, extended). The number of onto functions from a 6-element set to a 3-element set is: (a) 729 (b) 192 (c) 540 (d) 189 (e) 726. Choose, refute the four rejects, and verify the build term by term.',
            solution: [
              'Run the machine: 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540 — option (c).',
              'Refute (a) 729: all functions — the 189 non-onto ones included among the onto.',
              'Refute (b) 192: the subtrahend alone — the first census row of the failure union, whose true union count is 189 (the three constants were counted twice inside 192).',
              'Refute (d) 189: the complement — the functions NOT onto; the item asked for onto.',
              'Refute (e) 726: only the three constants removed — the 186 functions that hit exactly two boxes are still on the books.',
              'Hence 540 — 729 all, minus 192 box-missers, plus 3 constants refunded — and 540 + 189 = 729 closes the register.',
            ],
            answer: '(c) 540 — 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3; refuted: 729 (all functions), 192 (the subtrahend), 189 (the complement), 726 (constants only removed).',
          },
          {
            q: 'Exam-style (GATE CS register, extended). Euler’s totient φ(360), computed both by the product form and by the full alternating census, is: (a) 96 (b) 264 (c) 120 (d) 48 (e) 180. Choose, refute the four rejects, and run both builds in full.',
            solution: [
              'Take the factorization: 360 = 2³·3²·5 — lesson 3.2’s Fundamental Theorem witness.',
              'Run the product: 360·(1/2)·(2/3)·(4/5) = 96 — option (a).',
              'Run the census beside it: 360 − 180 − 120 − 72 + 60 + 36 + 24 − 12 = 96 — the two costumes agree.',
              'Refute (b) 264: the non-coprime union, 360 − 96 — the complement of the question.',
              'Refute (c) 120, (d) 48 and (e) 180: 120 = 360/3, a thirds trap; 48 = 360·(2/15), a factor dropped from the product; 180 = ⌊360/2⌋, the 2-register alone.',
              'Hence 96, and the density checks the skeleton: 96/360 = 4/15 = 16/60 = φ(60)/60 — the same prime set, the same density.',
            ],
            answer: '(a) φ(360) = 96 — product 360·(1/2)·(2/3)·(4/5), census 360 − 180 − 120 − 72 + 60 + 36 + 24 − 12; refuted: 264 (the complement union), 120 (thirds), 48 (a factor dropped), 180 (the evens alone).',
            figures: [
              {
                caption: 'Solved on the figure: a totient computed — φ(360) = 96 as the eight-row alternating census with running subtotals (360, 180, 60, −12, 48, 84, 108, 96), the product form 360·(1/2)·(2/3)·(4/5) beside it, and the honest note that the running count dips below zero before the pairs restore it.',
                svg: dm402S3(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register, extended). A careless cloakroom returns six hats at random. The probability that nobody gets their own hat, and the honest comparison with the limit, are: (a) 1/720, and the event is nowhere near a limit (b) 455/720, and the majority wins (c) 1/2, and the register sits at the limit (d) 265/720 = 0.3680556, within 0.0001762 of 1/e = 0.3678794, inside the 1/7! bound (e) 0.3678794 exactly, the limit reached. Choose, and refute the four rejects.',
            solution: [
              'Run the count: !6 = 265 of the 720 returns — option (d).',
              'Refute (a): 1/720 is ONE arrangement — the all-right return; the pessimist’s event holds 265 arrangements, not one.',
              'Refute (b): 455/720 ≈ 0.6319444 is the complement event — somebody right, the majority, not the event asked.',
              'Refute (c): the split is 265 against 455 — nowhere near even, and no station of the register sits AT the limit.',
              'Refute (e): 1/e = 0.3678794 is the limit; at n = 6 the honest value is 0.3680556 — the destination offered for the journey.',
              'Hence (d): 265/720 = 0.3680556, the gap 0.0001762 inside 1/7! = 0.0001984 — the alternating bound doing its duty.',
            ],
            answer: '(d) 265/720 = 0.3680556, within 0.0001762 of the limit 1/e = 0.3678794, inside the 1/7! = 0.0001984 bound; refuted: 1/720 (one arrangement), 455/720 (the complement), 1/2 (nowhere near even), 0.3678794 exactly (the limit, not the value).',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research register: prove the derangement formula !n = n!·Σ(−1)ᵏ/k! by inclusion–exclusion over the fixed points. (A) Define the failure sets and compute the k-fold intersections. (B) Run the census on their union and subtract from n!. (C) Verify the closed form at n = 3 and n = 6. (D) Derive the bound on |!n/n! − 1/e| and check it at n = 6.',
            solution: [
              'Take (A): let A_i be the permutations fixing i; then |A_i| = (n−1)!, the other n − 1 elements permuting freely. A k-fold intersection A_{i1} ∩ ⋯ ∩ A_{ik} fixes k named points and permutes the rest: (n−k)! ways, with C(n,k) choices of the names.',
              'Run (B): the union of the A_i — the permutations with at least one fixed point — is, by the n-set law, Σ(−1)ᵏ⁺¹C(n,k)(n−k)! over k from 1 to n.',
              'Subtract (B): !n = n! − that union, which re-indexes to the sum of (−1)ᵏC(n,k)(n−k)! over k from 0 to n — and since C(n,k)(n−k)! = n!/k!, this folds to !n = n!·Σ(−1)ᵏ/k!.',
              'Verify (C) at n = 3: 6·(1 − 1 + 1/2 − 1/6) = 6·(1/3) = 2 = !3 — the arrangements 231 and 312. At n = 6: 720·(265/720) = 265 = !6 — the pinned row.',
              'Derive (D): !n/n! = Σ(−1)ᵏ/k! is a partial sum of the series for 1/e; an alternating series of decreasing terms misses its total by less than the first omitted term, so |!n/n! − 1/e| < 1/(n+1)!.',
              'Check (D) at n = 6: the gap 0.3680556 − 0.3678794 = 0.0001762 < 1/7! = 1/5040 = 0.0001984 — the bound holds with room to spare.',
              'Hence the formula is proved from the census, verified at two pinned rows, and its convergence quality priced by the alternating bound.',
            ],
            answer: '!n = n! − Σ(−1)ᵏ⁺¹C(n,k)(n−k)! = n!·Σ(−1)ᵏ/k!; checks !3 = 2 and !6 = 265; the bound |!n/n! − 1/e| < 1/(n+1)! verified at n = 6 by 0.0001762 < 0.0001984.',
          },
          {
            q: 'Research register: prove the surjection formula onto(m → n) = Σ(−1)ᵏC(n,k)(n−k)ᵐ by inclusion–exclusion on the missed codomain elements; verify at 6 → 3 and 3 → 3; then hand the quotient to the Stirling numbers — define S(m,n) = onto(m → n)/n!, check S(3,2) = 3 against the partitions of a 3-set into 2 blocks, and price S(6,3).',
            solution: [
              'Take the failure sets: A_i = the functions that never hit box i; a function is not onto exactly when it lies in A_1 ∪ ⋯ ∪ A_n.',
              'Count the k-fold miss: a function missing k fixed boxes maps into the remaining n − k boxes — (n−k)ᵐ of them — with C(n,k) choices of which boxes are missed.',
              'Run the census: the union of the A_i is Σ(−1)ᵏ⁺¹C(n,k)(n−k)ᵐ by the n-set law; subtracting from nᵐ and re-indexing gives onto(m → n) as the sum of (−1)ᵏC(n,k)(n−k)ᵐ over k from 0 to n.',
              'Verify at 6 → 3: 3⁶ − 3·2⁶ + 3·1⁶ = 729 − 192 + 3 = 540 — the pinned witness. At 3 → 3: 3³ − 3·2³ + 3·1³ = 27 − 24 + 3 = 6 = 3! — the bijections, as onto between equal finite sizes must be.',
              'Hand over: S(m,n) = onto(m → n)/n! — S(3,2) = 6/2 = 3, matching the three partitions {1,2}{3}, {1,3}{2}, {2,3}{1}; and S(6,3) = 540/6 = 90.',
              'Hence the surjection formula is proved from the census, verified at two widths, and connected to the partition register by one division — Combinatorics owns the deeper table.',
            ],
            answer: 'onto(m → n) = Σ(−1)ᵏC(n,k)(n−k)ᵐ, proved by the missed-box census; checks: 540 at 6 → 3 and 6 = 3! at 3 → 3; S(3,2) = 3 (the three partitions) and S(6,3) = 540/3! = 90.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The two-set law (inclusion–exclusion)',
      latex: '|A \\cup B| \\;=\\; |A| + |B| - |A \\cap B|',
      note: 'The union census: the naive sum with one refund per shared resident. The anchor witness: 22 + 18 − 9 = 31 at least one subject, 40 − 31 = 9 neither — the chapter-one class census. The audit identity |A| + |B| = |A ∪ B| + |A ∩ B| catches every mis-sign of the refund.',
    },
    {
      kind: 'formula',
      name: 'The alternating census (n sets)',
      latex: '\\left| \\bigcup_{i=1}^{n} A_i \\right| \\;=\\; \\sum_{i} |A_i| - \\sum_{i \\lt j} |A_i \\cap A_j| + \\cdots + (-1)^{n+1} \\left| \\bigcap_{i=1}^{n} A_i \\right|',
      note: 'Singles − pairs + triples − ⋯: every resident paid exactly once, by the binomial identity Σ(−1)ᵏ⁺¹C(r,k) = 1. The pinned witness: divisible by 2, 3 or 5 in 1..100 is 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74; the warm-up 3-or-5 register is 33 + 20 − 6 = 47.',
    },
    {
      kind: 'formula',
      name: 'The surjection formula',
      latex: '\\mathrm{onto}(m \\to n) \\;=\\; \\sum_{k=0}^{n} (-1)^{k} \\binom{n}{k} (n-k)^{m}',
      note: 'All functions, minus the box-missers, plus the pair-missers, alternating — the census run on the missed codomain boxes. The pinned witness: onto(6 → 3) = 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540. Divided by n!, the count hands over the Stirling numbers of the second kind — Combinatorics owns that deeper register.',
    },
    {
      kind: 'formula',
      name: 'The derangement formula',
      latex: '!n \\;=\\; n! \\sum_{k=0}^{n} \\frac{(-1)^{k}}{k!}',
      note: 'The permutations with no fixed point: n! times the alternating reciprocal factorials. The register: !3 = 2, !4 = 9, !5 = 44, !6 = 265. The recurrence !n = (n−1)·(!(n−1) + !(n−2)) — check 5·(44 + 9) = 265 — re-counts the same register by other means: lesson 4.3’s ground.',
    },
    {
      kind: 'formula',
      name: 'The hat-check limit',
      latex: '\\lim_{n \\to \\infty} \\frac{!n}{n!} \\;=\\; \\frac{1}{e} \\approx 0.3678794',
      note: 'The alternating sum is a partial sum of the series for 1/e, so the proportion converges there — at six hats, 265/720 = 0.3680556, within 0.0001762 of the limit, inside the first-omitted-term bound 1/7! = 0.0001984. Real Analysis owns the convergence proof.',
    },
    {
      kind: 'formula',
      name: 'The totient product',
      latex: '\\varphi(n) \\;=\\; n \\prod_{p \\mid n} \\left( 1 - \\frac{1}{p} \\right)',
      note: 'The coprime census by inclusion–exclusion over the prime-multiple registers — every term an exact quotient of n, so the alternating sum collapses to a product. Witnesses: φ(12) = 4, φ(60) = 16, φ(360) = 96; the deep ground is Number Theory’s.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'inclusion-exclusion', def: 'The counting principle that repairs the naive sum when sets overlap: |A ∪ B| = |A| + |B| − |A ∩ B|, and for n sets the alternating census — singles − pairs + triples − ⋯. Shared residents are paid once by each set that holds them and refunded until exactly one payment remains. Every formula in this lesson — the surjection count, the derangement register, the totient product — is one census run on one family of failure sets.' },
        { term: 'the alternating census', def: 'This book’s name for the n-set inclusion–exclusion law: add the singles, subtract the pairs, add the triples, alternating to the n-fold intersection. The audit that proves it: a resident in exactly r sets contributes 1 − C(r,2) + ⋯ = 1 to the right side when r ≥ 1, and 0 when r = 0. The pinned register: 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74 for the 2s, 3s and 5s in 1..100; the warm-up register 33 + 20 − 6 = 47 for the 3s and 5s.' },
        { term: 'surjection', def: 'An onto function: every element of the codomain is the image of something. Lesson 1.5 built the function census — injections, surjections, bijections; this lesson counts the surjections: onto(m → n) = Σ(−1)ᵏC(n,k)(n−k)ᵐ, the pinned witness being 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540 from a 6-set onto a 3-set. Divided by n!, the count hands over the Stirling numbers of the second kind.' },
        { term: 'derangement', def: 'A permutation with no fixed point: p(i) ≠ i for every i. The register: !1 = 0, !2 = 1, !3 = 2, !4 = 9, !5 = 44, !6 = 265 — computed by !n = n!·Σ(−1)ᵏ/k!, never by listing past !4. The subfactorial notation !n (read “bang n”) marks the register against the factorial n! it lives inside; the complement count n! − !n is the register of returns with at least one owner served.' },
        { term: 'the hat-check problem', def: 'The derangement count in its story costume: n hats returned at random, and the question “does nobody get their own?”. The answer at six hats: !6 = 265 wrong ways out of 6! = 720, the proportion 265/720 = 0.3680556 — tending to 1/e = 0.3678794 as the cloakroom grows. Montmort printed the problème des rencontres in 1708; the careless attendant is eternal.' },
        { term: 'the fixed point', def: 'Of a permutation p, an index i with p(i) = i — the hat that finds its owner. The derangement is the fixed-point-free permutation; the complement count n! − !n is the register of returns with at least one owner served (455 of the 720 at six hats). The fixed-point census — A_i = the permutations fixing i, with |A_{i1} ∩ ⋯ ∩ A_{ik}| = (n−k)! — is the engine of the derangement formula.' },
        { term: 'Euler’s totient', def: 'The coprime census: φ(n) counts the integers k with 1 ≤ k ≤ n and gcd(k, n) = 1. Computed by inclusion–exclusion as φ(n) = n·∏(1 − 1/p) over the distinct primes — φ(12) = 4 (the register {1, 5, 7, 11}), φ(60) = 16, φ(360) = 96. Euler’s theorem — a raised to φ(n) is 1 modulo n for coprime a — is the count’s deep reward; Number Theory owns that ground.' },
        { term: 'coprime', def: 'Sharing no common factor beyond 1: gcd(a, b) = 1. The totient counts the numbers coprime to n; 1 is coprime to everything and sits in every φ register, as {1, 5, 7, 11} shows for 12. Primality is the extreme case — every smaller positive integer is coprime to a prime, so φ(p) = p − 1 — and the same prime skeleton gives the same density: φ(n)/n depends only on the set of primes, never the exponents.' },
        { term: 'the derangement register', def: 'The pinned values !3 = 2, !4 = 9, !5 = 44, !6 = 265 — the rows this lesson computes, verifies and cross-checks, with the proportions 2/6 = 0.3333333, 9/24 = 0.375, 44/120 = 0.3666667 and 265/720 = 0.3680556 zigzagging onto the limit. The register satisfies the recurrence !n = (n−1)·(!(n−1) + !(n−2)) — check: 5·(44 + 9) = 265 — which lesson 4.3 solves by its characteristic equation: the same numbers, counted by another machine.' },
        { term: 'Stirling numbers of the second kind', def: 'S(m, n): the number of ways to partition an m-set into n nonempty blocks. The bridge: onto(m → n) = n!·S(m,n), because an onto function’s fibres are a partition dressed in box labels. S(3,2) = 3 with onto(3 → 2) = 6 = 2!·3 — the check; S(6,3) = 90 with onto(6 → 3) = 540. Combinatorics owns the deeper register, with generating functions that count all the widths at once.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one corrected the overlap: the naive sum 22 + 18 = 40 pays the both-9 twice, and the two-set law refunds one copy — |A ∪ B| = |A| + |B| − |A ∩ B|, the union 31, the neither 9, the audit 13 + 9 + 9 + 9 = 40. Section two ran the alternating census: the warm-up register 33 + 20 − 6 = 47, then the pinned three-set law 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74, with the membership identity 1 − 3 + 3 − 1 = 0 pricing the fully-loaded zone and the 103-and-71 traps named. Section three counted the surjections: onto(m → n) = Σ(−1)ᵏC(n,k)(n−k)ᵐ, the witness 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540, the edges checked at 0 and 6 = 3!, the quotient handed to the Stirling numbers. Section four told the hat-check honestly: the derangement defined as the fixed-point-free permutation, the register !3 = 2, !4 = 9, !5 = 44, !6 = 265 computed by n!·Σ(−1)ᵏ/k!, the proportion 265/720 = 0.3680556, the limit 1/e = 0.3678794 named as Real Analysis’s destination with the gap 0.0001762 honestly inside 1/7! = 0.0001984. Section five counted the totient: φ(n) = n·∏(1 − 1/p), the witnesses φ(12) = 4, φ(60) = 16, φ(360) = 96 run in both costumes, the density 4/15 telling the skeleton’s story, Number Theory owning the deep ground. Section six read the exam register. The census is complete; lesson 4.3 counts the same objects by other means.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm403 chapter-close hues per the master plan;    */
/* consts named dm403c / f403 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm403c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the register
  teal: '#0d9488', // vivid teal — secondary structure, the machine
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, roots, verdicts
  red: '#dc2626', // vivid red — warnings, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f403 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm403 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm403Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm403c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f403}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm403Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm403c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f403}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm403c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm403Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm403c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm403Dot = (x: number, y: number, color = dm403c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm403Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm403Badge = (
  x: number, y: number, s: string,
  fill = dm403c.panel, stroke = dm403c.teal, color = dm403c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm403Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm403Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm403Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm403c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm403Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm403Smooth = (
  pts: Array<[number, number]>, color = dm403c.green, w = 2.6, dash = '',
): string => {
  if (pts.length < 2) return ''
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm403Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the method machine: the recurrence in, the closed  */
/* form out — characteristic, roots, constants in between, and the    */
/* feedback law (check the register) closing the loop                  */
/* ------------------------------------------------------------------ */
const dm403F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'THE METHOD MACHINE — RECURRENCE TO CLOSED FORM IN FIVE MOVES', 12.5, dm403c.ink, 'middle', '700'))
  const bx = [26, 170, 314, 458, 602]
  const bw = 118
  const heads = ['THE RECURRENCE', 'THE CHARACTERISTIC', 'THE ROOTS', 'THE CONSTANTS', 'THE CLOSED FORM']
  const headC = [dm403c.tealInk, dm403c.green, dm403c.amber, dm403c.orange, dm403c.red]
  const boxFill = [dm403c.panel, dm403c.panel, dm403c.white, dm403c.panel2, dm403c.panel2]
  const boxStroke = [dm403c.teal, dm403c.green, dm403c.amber, dm403c.orange, dm403c.red]
  for (let i = 0; i < 5; i++) {
    parts.push(dm403Rect(bx[i], 56, bw, 118, 9, boxFill[i], 0.95, boxStroke[i], 2.2))
    parts.push(dm403Txt(bx[i] + bw / 2, 80, heads[i], 10.5, headC[i], 'middle', '700'))
  }
  // box 1 — the recurrence and its anchors
  parts.push(dm403Txt(85, 108, 'aₙ = 5aₙ₋₁ − 6aₙ₋₂', 12, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(85, 132, 'a₀ = 1,  a₁ = 5', 12, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(85, 158, 'the rule, the anchors', 9.5, dm403c.mid, 'middle'))
  // box 2 — the characteristic
  parts.push(dm403Txt(229, 108, 'r² − 5r + 6 = 0', 12.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(229, 132, 'try the pure power aₙ = rⁿ —', 8.35, dm403c.mid, 'middle'))
  parts.push(dm403Txt(229, 148, 'the one shape a linear rule', 9.5, dm403c.mid, 'middle'))
  parts.push(dm403Txt(229, 162, 'echoes unchanged', 9.5, dm403c.mid, 'middle'))
  // box 3 — the roots
  parts.push(dm403Txt(373, 106, '(r − 2)(r − 3) = 0', 11.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Line(317, 134, 429, 134, dm403c.mid, 2))
  parts.push(dm403Dot(350, 134, dm403c.orange, 5))
  parts.push(dm403Dot(396, 134, dm403c.orange, 5))
  parts.push(dm403Txt(350, 154, 'r = 2', 10, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(396, 154, 'r = 3', 10, dm403c.orange, 'middle', '700'))
  // box 4 — the constants
  parts.push(dm403Txt(517, 106, 'aₙ = A·2ⁿ + B·3ⁿ', 11.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(517, 128, 'A + B = 1, 2A + 3B = 5', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(517, 158, 'A = −2,  B = 3', 11.5, dm403c.orange, 'middle', '700'))
  // box 5 — the closed form
  parts.push(dm403Txt(661, 108, 'aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹', 12, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(661, 132, '1, 5, 19, 65, 211, 665', 10.5, dm403c.ink, 'middle'))
  parts.push(dm403Txt(661, 158, 'every station ✓', 10.5, dm403c.green, 'middle', '700'))
  // the four arrows + their move labels
  const moves = ['substitute rⁿ', 'factor', 'the census', 'fit the initials']
  for (let i = 0; i < 4; i++) {
    const gx = bx[i] + bw
    parts.push(dm403Arrow(gx + 3, 112, gx + 23, 112, dm403c.amber, 2.2))
    parts.push(dm403Halo(gx + 13, 44, moves[i], 9, dm403c.amber, 'middle', '700'))
  }
  // the feedback loop: check the register
  parts.push(dm403Line(661, 174, 661, 204, dm403c.teal, 2.2))
  parts.push(dm403Line(85, 204, 661, 204, dm403c.teal, 2.2))
  parts.push(dm403Arrow(85, 204, 85, 180, dm403c.teal, 2.2))
  parts.push(dm403Txt(380, 224, 'CHECK THE REGISTER — a closed form that misses one station is not a closed form', 10.5, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Txt(380, 252, 'the machine runs left to right once; the census in the middle decides the costume the general solution wears', 10.5, dm403c.ink, 'middle'))
  parts.push(dm403Txt(380, 270, 'the census: distinct real roots → A·r₁ⁿ + B·r₂ⁿ;  the repeated root → (A + Bn)·rⁿ;  nonhomogeneous → add a particular solution', 10.5, dm403c.tealInk, 'middle'))
  return dm403Svg(760, 288, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the spine register ladder: 1, 5, 19, 65, 211, 665  */
/* run by hand, station by station, with the ratios closing on 3       */
/* ------------------------------------------------------------------ */
const dm403F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'THE SPINE REGISTER, RUN BY HAND — aₙ = 5aₙ₋₁ − 6aₙ₋₂, a₀ = 1, a₁ = 5', 12.5, dm403c.ink, 'middle', '700'))
  const vals = ['1', '5', '19', '65', '211', '665']
  const comps = [
    'a₀ = 1 — the first anchor, given',
    'a₁ = 5 — the second anchor, given',
    'a₂ = 5·5 − 6·1 = 25 − 6 = 19',
    'a₃ = 5·19 − 6·5 = 95 − 30 = 65',
    'a₄ = 5·65 − 6·19 = 325 − 114 = 211',
    'a₅ = 5·211 − 6·65 = 1055 − 390 = 665',
  ]
  const ratios = ['', '× 5.0', '× 3.8', '× 3.42', '× 3.25', '× 3.15']
  parts.push(dm403Txt(656, 38, 'each ÷ the last', 9.5, dm403c.mid, 'start', '700'))
  for (let i = 0; i < 6; i++) {
    const y = 50 + i * 48
    parts.push(dm403Badge(52, y + 17, `n = ${i}`, dm403c.white, dm403c.teal, dm403c.tealInk, 9.5))
    parts.push(dm403Rect(86, y, 84, 34, 7, dm403c.panel, 1, dm403c.green, 2))
    parts.push(dm403Txt(128, y + 23, vals[i], 14, dm403c.ink, 'middle', '700'))
    parts.push(dm403Txt(186, y + 22, comps[i], 11, dm403c.ink, 'start'))
    if (i > 0) parts.push(dm403Txt(656, y + 21, ratios[i], 10.5, dm403c.mid, 'start', '700'))
    if (i < 5) parts.push(dm403Arrow(128, y + 36, 128, y + 46, dm403c.green, 1.8))
  }
  parts.push(dm403Txt(380, 352, 'the ratios run 5.0, 3.8, 3.42, 3.25, 3.15 — closing on 3, the dominant root: the closed form is already showing through the register', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 370, 'by hand, the tenth term costs a nine-step climb through every intermediate; by the closed form of section two, one subtraction', 10.5, dm403c.tealInk, 'middle'))
  return dm403Svg(760, 388, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the characteristic factored: the parabola          */
/* r² − 5r + 6 crossing the axis at r = 2 and r = 3, the two-root       */
/* picture that reads the census off the algebra                       */
/* ------------------------------------------------------------------ */
const dm403F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'THE CHARACTERISTIC, FACTORED — (r − 2)(r − 3) = 0, THE TWO-ROOT PICTURE', 12.5, dm403c.ink, 'middle', '700'))
  // the algebra strip
  parts.push(dm403Rect(60, 38, 190, 40, 8, dm403c.panel, 1, dm403c.teal, 2))
  parts.push(dm403Txt(155, 63, 'r² − 5r + 6 = 0', 13, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Arrow(254, 58, 286, 58, dm403c.amber, 2.2))
  parts.push(dm403Halo(270, 50, 'factor', 9, dm403c.amber, 'middle', '700'))
  parts.push(dm403Rect(290, 38, 200, 40, 8, dm403c.panel, 1, dm403c.green, 2))
  parts.push(dm403Txt(390, 63, '(r − 2)(r − 3) = 0', 13, dm403c.ink, 'middle', '700'))
  parts.push(dm403Arrow(494, 58, 526, 58, dm403c.amber, 2.2))
  parts.push(dm403Halo(510, 33, 'read the roots', 9, dm403c.amber, 'middle', '700'))
  parts.push(dm403Rect(530, 38, 170, 40, 8, dm403c.panel2, 1, dm403c.orange, 2))
  parts.push(dm403Txt(615, 63, 'r = 2,  r = 3', 13, dm403c.orange, 'middle', '700'))
  // the parabola y = r² − 5r + 6
  const pts: Array<[number, number]> = []
  for (let r = 0.8; r <= 4.21; r += 0.2) {
    pts.push([70 + (r - 0.8) * 185.294, 252 - ((r * r - 5 * r + 6) + 0.25) * 55.4])
  }
  parts.push(dm403Smooth(pts, dm403c.orange, 3))
  parts.push(dm403Arrow(70, 238, 716, 238, dm403c.mid, 2))
  parts.push(dm403Txt(722, 242, 'r', 11, dm403c.mid, 'middle', '700'))
  parts.push(dm403Txt(100, 104, 'y = r² − 5r + 6', 11, dm403c.tealInk, 'start', '700'))
  parts.push(dm403Dot(385, 252, dm403c.faint, 4))
  parts.push(dm403Txt(385, 270, 'the vertex at r = 2.5, value −0.25', 9.5, dm403c.mid, 'middle'))
  parts.push(dm403Dot(292.4, 238, dm403c.orange, 5.5))
  parts.push(dm403Dot(477.6, 238, dm403c.orange, 5.5))
  parts.push(dm403Halo(292, 222, 'r = 2', 11, dm403c.orange, 'middle', '700'))
  parts.push(dm403Halo(478, 222, 'r = 3', 11, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(380, 292, 'two distinct real roots → the general solution aₙ = A·2ⁿ + B·3ⁿ — two families, two constants, one fit', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 312, 'the sum and the product read straight off the recurrence: 2 + 3 = 5 (the aₙ₋₁ coefficient), 2·3 = 6 (the aₙ₋₂ coefficient, sign flipped)', 10.5, dm403c.tealInk, 'middle'))
  return dm403Svg(760, 330, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the closed-form check: 3ⁿ⁺¹ − 2ⁿ⁺¹ computed at      */
/* every station, dropping onto the register 1, 5, 19, 65, 211, 665    */
/* ------------------------------------------------------------------ */
const dm403F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'THE CLOSED-FORM CHECK — 3ⁿ⁺¹ − 2ⁿ⁺¹ LANDS ON EVERY REGISTER VALUE', 12.5, dm403c.ink, 'middle', '700'))
  const forms = ['3¹ − 2¹', '3² − 2²', '3³ − 2³', '3⁴ − 2⁴', '3⁵ − 2⁵', '3⁶ − 2⁶']
  const arith = ['3 − 2', '9 − 4', '27 − 8', '81 − 16', '243 − 32', '729 − 64']
  const vals = ['1', '5', '19', '65', '211', '665']
  parts.push(dm403Txt(96, 112, 'the closed form', 9.5, dm403c.amber, 'end', '700'))
  parts.push(dm403Txt(96, 166, 'the register', 9.5, dm403c.green, 'end', '700'))
  for (let i = 0; i < 6; i++) {
    const x = 130 + i * 115
    parts.push(dm403Badge(x, 42, `n = ${i}`, dm403c.white, dm403c.teal, dm403c.tealInk, 9))
    parts.push(dm403Txt(x, 68, forms[i], 11.5, dm403c.ink, 'middle', '700'))
    parts.push(dm403Txt(x, 86, arith[i], 10.5, dm403c.mid, 'middle'))
    parts.push(dm403Rect(x - 30, 94, 60, 28, 6, dm403c.panel, 1, dm403c.amber, 2))
    parts.push(dm403Txt(x, 113, vals[i], 12, dm403c.ink, 'middle', '700'))
    parts.push(dm403Arrow(x, 124, x, 142, dm403c.green, 2))
    parts.push(dm403Halo(x, 141, '✓', 12, dm403c.green, 'middle', '700'))
    parts.push(dm403Rect(x - 30, 148, 60, 28, 6, dm403c.panel2, 1, dm403c.green, 2))
    parts.push(dm403Txt(x, 167, vals[i], 12, dm403c.green, 'middle', '700'))
  }
  parts.push(dm403Rect(90, 200, 580, 44, 9, dm403c.panel, 0.9, dm403c.orange, 2.2))
  parts.push(dm403Txt(380, 217, 'the history deleted: a₁₀ = 3¹¹ − 2¹¹ = 177147 − 2048 = 175099', 12, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(380, 235, '— answered with no a₉, no a₈, no register at all: the tenth term costs the same one subtraction', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(380, 270, 'the register 1, 5, 19, 65, 211, 665 IS the gap between the powers 3ⁿ⁺¹ and 2ⁿ⁺¹ — every station, one subtraction', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 288, 'the two rows agree at all six stations — the method machine\u2019s feedback arrow, satisfied station by station', 10.5, dm403c.tealInk, 'middle'))
  return dm403Svg(760, 306, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the Fibonacci spiral register: the squares         */
/* 1, 1, 2, 3, 5, 8, 13 tiling outward, the quarter arcs joining       */
/* into one spiral that grows by φ = 1.6180339887 per turn             */
/* ------------------------------------------------------------------ */
const dm403F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'THE FIBONACCI SPIRAL — SQUARES 1, 1, 2, 3, 5, 8, 13, EACH TURN GROWING TOWARD φ = 1.6180339887', 12, dm403c.ink, 'middle', '700'))
  // unit-space construction: quarter arcs with collinear centers (y up)
  const rs = [1, 1, 2, 3, 5, 8, 13]
  const arcs: Array<[number, number, number, number]> = []
  let ccx = 0, ccy = 0, aa0 = -Math.PI / 2
  for (let k = 0; k < rs.length; k++) {
    arcs.push([ccx, ccy, rs[k], aa0])
    if (k + 1 < rs.length) {
      const px = ccx + rs[k] * Math.cos(aa0 + Math.PI / 2)
      const py = ccy + rs[k] * Math.sin(aa0 + Math.PI / 2)
      const ux = (ccx - px) / rs[k], uy = (ccy - py) / rs[k]
      ccx = px + rs[k + 1] * ux
      ccy = py + rs[k + 1] * uy
      aa0 = aa0 + Math.PI / 2
    }
  }
  // unit → screen: extent x ∈ [−15, 6], y ∈ [−4, 9], 27 px per unit
  const kk = 27
  const sx = (x: number): number => 96 + (x + 15) * kk
  const sy = (y: number): number => 66 + (9 - y) * kk
  const sqFill = [dm403c.white, dm403c.paper, dm403c.panel, dm403c.white, dm403c.panel, dm403c.paper, dm403c.panel]
  const sqStroke = [dm403c.teal, dm403c.teal, dm403c.green, dm403c.amber, dm403c.orange, dm403c.red, dm403c.mid]
  for (let i = 0; i < arcs.length; i++) {
    const [cx0, cy0, r, a0] = arcs[i]
    const mid = a0 + Math.PI / 4
    const dx = Math.cos(mid) >= 0 ? r : -r
    const dy = Math.sin(mid) >= 0 ? r : -r
    const x0 = Math.min(cx0, cx0 + dx), x1 = Math.max(cx0, cx0 + dx)
    const y0 = Math.min(cy0, cy0 + dy), y1 = Math.max(cy0, cy0 + dy)
    parts.push(dm403Rect(sx(x0), sy(y1), r * kk, r * kk, 2, sqFill[i], 1, sqStroke[i], 1.8))
    parts.push(dm403Txt(sx((x0 + x1) / 2), sy((y0 + y1) / 2) + 4, `${r}`, 12, dm403c.ink, 'middle', '700'))
  }
  // the spiral itself: one continuous chain of quarter arcs
  let d = ''
  for (let i = 0; i < arcs.length; i++) {
    const [cx0, cy0, r, a0] = arcs[i]
    if (i === 0) {
      d += `M ${sx(cx0 + r * Math.cos(a0)).toFixed(1)} ${sy(cy0 + r * Math.sin(a0)).toFixed(1)} `
    }
    d += `A ${r * kk} ${r * kk} 0 0 0 ${sx(cx0 + r * Math.cos(a0 + Math.PI / 2)).toFixed(1)} ${sy(cy0 + r * Math.sin(a0 + Math.PI / 2)).toFixed(1)} `
  }
  parts.push(`<path d="${d.trim()}" fill="none" stroke="${dm403c.orange}" stroke-width="3" stroke-linecap="round"/>`)
  parts.push(dm403Txt(96, 442, 'the sides ARE the register: 1, 1, 2, 3, 5, 8, 13 — each square\u2019s side the sum of the two before it, the tiling\u2019s reason', 10.5, dm403c.ink, 'start', '700'))
  parts.push(dm403Txt(380, 461, 'the register runs on: 21, 34, 55, 89, 144 — and each ratio of consecutive terms closes on φ = 1.6180339887 (55/34 = 1.6176471)', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 480, 'Binet\u2019s formula (section three) names the growth law the spiral draws: Fₙ = (φⁿ − ψⁿ)/√5', 10.5, dm403c.tealInk, 'middle', '700'))
  return dm403Svg(760, 496, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — Binet's check at F₁₀: the machine φ¹⁰ − ψ¹⁰        */
/* over √5 run cold, landing exactly on the register's tenth term 55   */
/* ------------------------------------------------------------------ */
const dm403F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'BINET\u2019S CHECK AT F₁₀ — (φ¹⁰ − ψ¹⁰)/√5 = 55, THE 3.1 REGISTER REPRODUCED', 12.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Rect(30, 44, 200, 44, 8, dm403c.panel, 1, dm403c.teal, 2))
  parts.push(dm403Txt(130, 71, 'φ¹⁰ ≈ 122.9918694', 13, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Txt(245, 71, '−', 16, dm403c.amber, 'middle', '700'))
  parts.push(dm403Rect(258, 44, 180, 44, 8, dm403c.panel, 1, dm403c.teal, 2))
  parts.push(dm403Txt(348, 71, 'ψ¹⁰ ≈ 0.0081306', 13, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Arrow(448, 66, 486, 66, dm403c.amber, 2.2))
  parts.push(dm403Halo(467, 55, '÷ √5', 9.5, dm403c.amber, 'middle', '700'))
  parts.push(dm403Rect(496, 44, 90, 44, 8, dm403c.panel2, 1, dm403c.green, 2.2))
  parts.push(dm403Txt(541, 71, '55', 15, dm403c.green, 'middle', '700'))
  parts.push(dm403Badge(636, 66, 'F₁₀ = 55 ✓', dm403c.panel, dm403c.green, dm403c.green, 10))
  parts.push(dm403Txt(380, 108, 'the 3.1 register — F₁ = 1 through F₁₂ = 144, the tenth seat ringed', 10.5, dm403c.ink, 'middle', '700'))
  const fib = ['1', '1', '2', '3', '5', '8', '13', '21', '34', '55', '89', '144']
  for (let i = 0; i < 12; i++) {
    const x = 38 + i * 58
    const ring = i === 9
    parts.push(dm403Rect(x, 116, 46, 32, 6, ring ? dm403c.panel2 : dm403c.panel, 1, ring ? dm403c.orange : dm403c.green, ring ? 2.6 : 1.8))
    parts.push(dm403Txt(x + 23, 137, fib[i], 12, ring ? dm403c.orange : dm403c.ink, 'middle', '700'))
  }
  parts.push(dm403Txt(61, 164, 'F₁', 9.5, dm403c.mid, 'middle', '700'))
  parts.push(dm403Txt(545, 164, 'F₁₀', 9.5, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(699, 164, 'F₁₂', 9.5, dm403c.mid, 'middle', '700'))
  parts.push(dm403Rect(60, 186, 640, 56, 9, dm403c.white, 1, dm403c.teal, 1.8))
  parts.push(dm403Txt(380, 208, '|ψ| = 0.6180339887 is under 1, so ψ¹⁰ ≈ 0.0081306 — the ψ family is already gone at the tenth station', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 228, 'φ¹⁰/√5 ≈ 55.0036 — so Fₙ = round(φⁿ/√5): the nearest integer, at every n', 10.5, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Txt(380, 264, 'the two facts the fitting spends: φ − ψ = √5 (the difference of the roots) and φ + ψ = 1 (their sum)', 10.5, dm403c.ink, 'middle'))
  parts.push(dm403Txt(380, 282, 'the check: the tenth term of 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 is 55 — Binet lands on the register exactly', 10.5, dm403c.green, 'middle', '700'))
  return dm403Svg(760, 300, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the repeated-root ladder: the register             */
/* 1, 4, 12, 32, 80 run by the recurrence against (1 + n)·2ⁿ,         */
/* meeting at every station under the double root (r − 2)²             */
/* ------------------------------------------------------------------ */
const dm403F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'THE REPEATED-ROOT LADDER — 1, 4, 12, 32, 80 AGAINST (1 + n)·2ⁿ', 12.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(235, 46, 'THE RECURRENCE RUN', 11, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Txt(545, 46, 'THE CLOSED FORM', 11, dm403c.amber, 'middle', '700'))
  const lefts = [
    'a₀ = 1 — the anchor',
    'a₁ = 4 — the anchor',
    'a₂ = 4·4 − 4·1 = 16 − 4 = 12',
    'a₃ = 4·12 − 4·4 = 48 − 16 = 32',
    'a₄ = 4·32 − 4·12 = 128 − 48 = 80',
  ]
  const rights = [
    '(1 + 0)·2⁰ = 1·1 = 1',
    '(1 + 1)·2¹ = 2·2 = 4',
    '(1 + 2)·2² = 3·4 = 12',
    '(1 + 3)·2³ = 4·8 = 32',
    '(1 + 4)·2⁴ = 5·16 = 80',
  ]
  const vals = ['1 ✓', '4 ✓', '12 ✓', '32 ✓', '80 ✓']
  for (let i = 0; i < 5; i++) {
    const y = 60 + i * 46
    parts.push(dm403Txt(345, y + 22, lefts[i], 11, dm403c.ink, 'end'))
    parts.push(dm403Arrow(349, y + 17, 361, y + 17, dm403c.amber, 1.8))
    parts.push(dm403Rect(365, y, 70, 34, 7, dm403c.panel, 1, dm403c.green, 2))
    parts.push(dm403Txt(400, y + 23, vals[i], 12, dm403c.green, 'middle', '700'))
    parts.push(dm403Arrow(439, y + 17, 451, y + 17, dm403c.amber, 1.8))
    parts.push(dm403Txt(457, y + 22, rights[i], 11, dm403c.ink, 'start'))
  }
  parts.push(dm403Arrow(140, 318, 640, 318, dm403c.mid, 2))
  parts.push(dm403Dot(386, 318, dm403c.orange, 5.5))
  parts.push(dm403Dot(394, 318, dm403c.orange, 5.5))
  parts.push(dm403Txt(270, 336, 'r = 1', 9.5, dm403c.mid, 'middle'))
  parts.push(dm403Txt(510, 336, 'r = 3', 9.5, dm403c.mid, 'middle'))
  parts.push(dm403Halo(390, 300, '(r − 2)² — the double root at r = 2', 10.5, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(380, 362, 'the census: the repeated root → (A + Bn)·rⁿ — here A = 1, B = 1, r = 2, the two families A·2ⁿ and n·2ⁿ', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 380, 'growth Θ(n·2ⁿ): the double root prices the register one full rung above pure doubling (2.2\u2019s ladder)', 10.5, dm403c.tealInk, 'middle'))
  return dm403Svg(760, 396, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the chapter synthesis map: 4.1 → 4.2 → 4.3,        */
/* each station with its witnesses, and the book ahead (ch.5)          */
/* ------------------------------------------------------------------ */
const dm403F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'THE CHAPTER IN ONE MAP — 4.1 THE GUARANTEES, 4.2 THE CORRECTIONS, 4.3 THE DYNAMICS', 12, dm403c.ink, 'middle', '700'))
  const station = (x: number, num: string, name: string, role: string, stroke: string, fill: string, lines: string[]): void => {
    parts.push(dm403Rect(x, 44, 210, 216, 10, fill, 0.9, stroke, 2.2))
    parts.push(dm403Txt(x + 105, 66, num, 11, stroke, 'middle', '700'))
    parts.push(dm403Txt(x + 105, 84, name, 10, dm403c.ink, 'middle', '700'))
    parts.push(dm403Badge(x + 105, 108, role, dm403c.white, stroke, stroke, 9.5))
    lines.forEach((s, i) => parts.push(dm403Txt(x + 105, 140 + i * 21, s, 9.5, dm403c.ink, 'middle')))
  }
  station(30, 'STATION 4.1', 'The Pigeonhole Principle', 'THE GUARANTEES', dm403c.green, dm403c.panel, [
    '13 people → shared birth month',
    'n + 1 from {1..2n} → divisible pair',
    'R(3,3) = 6 — every K₆ colouring',
    '5 points → two within 0.7071068',
    '23 people → P(shared) = 0.5072972',
    'kn + 1 → k + 1 in some box',
  ])
  station(275, 'STATION 4.2', 'Inclusion–Exclusion', 'THE CORRECTIONS', dm403c.amber, dm403c.panel, [
    '22 + 18 − 9 = 31 — the refund',
    '3 or 5 in 1..100: 33 + 20 − 6 = 47',
    '50 + 33 + 20 − … + 3 = 74',
    '540 = 729 − 192 + 3 surjections',
    '!6 = 265; !6/6! = 0.3680556',
    'φ(12) = 4, φ(60) = 16, φ(360) = 96',
  ])
  station(520, 'STATION 4.3', 'Linear Recurrences', 'THE DYNAMICS', dm403c.tealInk, dm403c.panel2, [
    '1, 5, 19, 65, 211, 665 → 3ⁿ⁺¹ − 2ⁿ⁺¹',
    'Fibonacci closed: Binet, F₁₀ = 55',
    '1, 4, 12, 32, 80 → (1 + n)·2ⁿ',
    'Hanoi: 2ⁿ − 1, ten disks → 1023',
    'A·r₁ⁿ + B·r₂ⁿ / (A + Bn)·rⁿ',
    '55/34 = 1.6176471 → φ, explained',
  ])
  parts.push(dm403Arrow(242, 152, 273, 152, dm403c.orange, 2.4))
  parts.push(dm403Txt(258, 38, 'corrects', 10, dm403c.orange, 'middle', '700'))
  parts.push(dm403Arrow(487, 152, 518, 152, dm403c.orange, 2.4))
  parts.push(dm403Txt(503, 140, 'closes', 10, dm403c.orange, 'middle', '700'))
  parts.push(dm403Rect(30, 288, 700, 150, 10, dm403c.panel2, 0.75, dm403c.orange, 2.2))
  parts.push(dm403Txt(380, 312, 'THE BOOK AHEAD', 12.5, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(214, 338, 'CHAPTER 5 — Relations, at the door:', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(214, 358, 'ordered pairs and the property census —', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(214, 378, 'reflexive, symmetric, transitive; the', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(214, 398, 'equivalence classes and the partial', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(214, 418, 'orders — the later chapters\u2019 language', 10, dm403c.ink, 'middle'))
  parts.push(dm403Line(430, 330, 430, 424, dm403c.faint, 1.6))
  parts.push(dm403Txt(575, 338, 'THE SHELF, by book:', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(575, 358, 'Combinatorics — generating functions,', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(575, 378, 'the deeper recurrence machine;', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(575, 398, 'Trigonometry — the complex roots as', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(575, 418, 'sines and cosines;', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(575, 436, 'Algorithms — the master theorem', 10, dm403c.ink, 'middle'))
  return dm403Svg(760, 452, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a characteristic solved: r² − r − 6 =           */
/* (r − 3)(r + 2), the roots 3 and −2 ringed, the register checked     */
/* ------------------------------------------------------------------ */
const dm403S1 = (): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'S1 — A CHARACTERISTIC SOLVED: r² − r − 6 = (r − 3)(r + 2), ROOTS 3 AND −2', 12.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Rect(30, 38, 140, 36, 8, dm403c.panel, 1, dm403c.teal, 2))
  parts.push(dm403Txt(100, 61, 'r² − r − 6 = 0', 12, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Arrow(174, 56, 204, 56, dm403c.amber, 2))
  parts.push(dm403Halo(189, 48, 'factor', 9, dm403c.amber, 'middle', '700'))
  parts.push(dm403Rect(210, 38, 160, 36, 8, dm403c.panel, 1, dm403c.green, 2))
  parts.push(dm403Txt(290, 61, '(r − 3)(r + 2) = 0', 12, dm403c.ink, 'middle', '700'))
  parts.push(dm403Arrow(374, 56, 404, 56, dm403c.amber, 2))
  parts.push(dm403Halo(389, 48, 'read', 9, dm403c.amber, 'middle', '700'))
  parts.push(dm403Rect(410, 38, 120, 36, 8, dm403c.panel2, 1, dm403c.orange, 2))
  parts.push(dm403Txt(470, 61, 'r = 3, r = −2', 12, dm403c.orange, 'middle', '700'))
  parts.push(dm403Arrow(534, 56, 564, 56, dm403c.amber, 2))
  parts.push(dm403Halo(549, 33, 'the census', 9, dm403c.amber, 'middle', '700'))
  parts.push(dm403Rect(570, 38, 180, 36, 8, dm403c.panel, 1, dm403c.teal, 2))
  parts.push(dm403Txt(660, 61, 'A·3ⁿ + B·(−2)ⁿ', 12, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Arrow(100, 120, 660, 120, dm403c.mid, 2))
  parts.push(dm403Dot(460, 120, dm403c.orange, 5.5))
  parts.push(dm403Dot(200, 120, dm403c.orange, 5.5))
  parts.push(dm403Halo(460, 104, 'r = 3', 11, dm403c.orange, 'middle', '700'))
  parts.push(dm403Halo(200, 104, 'r = −2', 11, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(380, 144, 'the negative root brings the alternation — (−2)ⁿ flips sign with the parity of n', 10, dm403c.tealInk, 'middle'))
  const vals = ['2', '1', '13', '19', '97']
  for (let i = 0; i < 5; i++) {
    const x = 202 + i * 74
    parts.push(dm403Rect(x, 158, 60, 32, 6, dm403c.panel, 1, dm403c.green, 2))
    parts.push(dm403Txt(x + 30, 179, vals[i], 12, dm403c.ink, 'middle', '700'))
  }
  parts.push(dm403Txt(380, 218, 'the recurrence run: a₂ = 1 + 6·2 = 13, a₃ = 13 + 6·1 = 19, a₄ = 19 + 6·13 = 97 — the register 2, 1, 13, 19, 97', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 236, 'the closed form 3ⁿ + (−2)ⁿ: 1 + 1, 3 − 2, 9 + 4, 27 − 8, 81 + 16 — all five stations ✓', 10.5, dm403c.green, 'middle', '700'))
  parts.push(dm403Txt(380, 254, 'the fit: A + B = 2 and 3A − 2B = 1 → A = 1, B = 1', 10.5, dm403c.ink, 'middle'))
  return dm403Svg(760, 272, 'A characteristic solved: the polynomial r squared minus r minus six factors as (r minus 3)(r plus 2), roots three and minus two, the register checked', 'A four-box strip runs the machine: the characteristic, the factored form, the roots three and minus two, the general solution A times three to the n plus B times minus two to the n. A number line below rings the roots three and minus two in orange. Five green boxes hold the register two, one, thirteen, nineteen, ninety-seven, with the recurrence run and the closed-form check agreeing at all five stations, and the fit A equals one, B equals one.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the closed form checked at new stations:       */
/* a₆ = 2059 and a₇ = 6305 by both machines, then a₁₀ = 175099          */
/* by the closed form alone                                            */
/* ------------------------------------------------------------------ */
const dm403S2 = (): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'S2 — THE CLOSED FORM AT A NEW STATION: a₆ AND a₇ — AND a₁₀ WITH NO REGISTER', 12.5, dm403c.ink, 'middle', '700'))
  const rows = [
    ['the recurrence: 5·665 − 6·211 = 3325 − 1266', 'the closed form: 3⁷ − 2⁷ = 2187 − 128', '2059 ✓'],
    ['the recurrence: 5·2059 − 6·665 = 10295 − 3990', 'the closed form: 3⁸ − 2⁸ = 6561 − 256', '6305 ✓'],
  ]
  rows.forEach((r, i) => {
    const y = 44 + i * 52
    parts.push(dm403Rect(50, y, 290, 40, 8, dm403c.panel, 1, dm403c.teal, 2))
    parts.push(dm403Txt(195, y + 25, r[0], 10.5, dm403c.ink, 'middle', '700'))
    parts.push(dm403Rect(420, y, 290, 40, 8, dm403c.panel, 1, dm403c.amber, 2))
    parts.push(dm403Txt(565, y + 25, r[1], 10.5, dm403c.ink, 'middle', '700'))
    parts.push(dm403Arrow(344, y + 20, 368, y + 20, dm403c.green, 2))
    parts.push(dm403Arrow(392, y + 20, 416, y + 20, dm403c.green, 2))
    parts.push(dm403Halo(380, y + 8, r[2], 12.5, dm403c.green, 'middle', '700'))
  })
  parts.push(dm403Rect(90, 154, 580, 44, 9, dm403c.panel2, 1, dm403c.orange, 2.2))
  parts.push(dm403Txt(380, 172, 'a₁₀ = 3¹¹ − 2¹¹ = 177147 − 2048 = 175099', 12, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(380, 190, '— no register run, no a₉, no a₈: the history deleted', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(380, 224, 'both machines agree at every station they share — and only the closed form can leave the register behind', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 242, 'the ratios 2059/665 ≈ 3.10 and 6305/2059 ≈ 3.06 close on 3 — the dominant root shows through, earlier and earlier', 10.5, dm403c.tealInk, 'middle'))
  return dm403Svg(760, 262, 'The closed form checked at new stations: a sub six equals 2059 and a sub seven equals 6305 by both machines, then a sub ten equals 175099 by the closed form alone', 'Two rows compare the recurrence run (five times 665 minus six times 211) with the closed form (three to the seventh minus two to the seventh), meeting at 2059 with a check mark, and likewise 6305. An orange banner reads a sub ten equals three to the eleventh minus two to the eleventh equals 175099, no register run at all. Footnotes note the agreement of both machines and the ratios closing on the dominant root three.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — Hanoi closed by the method: the recurrence    */
/* aₙ = 2aₙ₋₁ + 1 split into homogeneous C·2ⁿ and particular −1,        */
/* fitted to 2ⁿ − 1, the register checked to n = 10 → 1023              */
/* ------------------------------------------------------------------ */
const dm403S3 = (): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'S3 — HANOI CLOSED BY THE METHOD: aₙ = 2aₙ₋₁ + 1 → aₙ = 2ⁿ − 1', 12.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Rect(30, 38, 150, 36, 8, dm403c.panel, 1, dm403c.teal, 2))
  parts.push(dm403Txt(105, 61, 'aₙ = 2aₙ₋₁ + 1', 12, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Arrow(184, 56, 200, 56, dm403c.amber, 2))
  parts.push(dm403Rect(204, 38, 150, 36, 8, dm403c.panel, 1, dm403c.green, 2))
  parts.push(dm403Txt(279, 61, 'homogeneous: C·2ⁿ', 11.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Arrow(358, 56, 374, 56, dm403c.amber, 2))
  parts.push(dm403Rect(378, 38, 150, 36, 8, dm403c.panel, 1, dm403c.amber, 2))
  parts.push(dm403Txt(453, 61, 'particular: p = −1', 11.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Arrow(532, 56, 548, 56, dm403c.amber, 2))
  parts.push(dm403Rect(552, 38, 160, 36, 8, dm403c.panel2, 1, dm403c.orange, 2))
  parts.push(dm403Txt(632, 61, 'general: C·2ⁿ − 1', 11.5, dm403c.orange, 'middle', '700'))
  parts.push(dm403Rect(100, 92, 560, 36, 8, dm403c.white, 1, dm403c.green, 1.8))
  parts.push(dm403Txt(380, 115, 'the fit: a₁ = 1 → 2C − 1 = 1 → C = 1 → aₙ = 2ⁿ − 1', 12, dm403c.green, 'middle', '700'))
  const vals = ['1', '3', '7', '15', '31', '63', '127', '255', '511', '1023']
  for (let i = 0; i < 10; i++) {
    const x = 54 + i * 66
    const ring = i === 9
    parts.push(dm403Rect(x, 146, 58, 34, 6, ring ? dm403c.panel2 : dm403c.panel, 1, ring ? dm403c.orange : dm403c.green, ring ? 2.4 : 1.8))
    parts.push(dm403Txt(x + 29, 168, vals[i], 11.5, ring ? dm403c.orange : dm403c.ink, 'middle', '700'))
  }
  parts.push(dm403Txt(83, 196, 'n = 1', 9.5, dm403c.mid, 'middle', '700'))
  parts.push(dm403Txt(677, 196, 'n = 10 → 1023', 9.5, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(380, 224, 'the register: each term doubles and adds one — 2·1 + 1 = 3, 2·3 + 1 = 7, … , 2·511 + 1 = 1023', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 242, '3.1 pinned this law as data; the method earns it — the particular −1, the homogeneous 2ⁿ, the fit C = 1', 10.5, dm403c.tealInk, 'middle'))
  return dm403Svg(760, 260, 'Hanoi closed by the method: the recurrence a sub n equals twice a sub n minus one plus one split into the homogeneous C times two to the n and the particular minus one, fitted to two to the n minus one, the register checked to n equals ten giving 1023', 'A four-box strip runs the machine: the recurrence, the homogeneous part C times two to the n, the particular solution minus one, the general C times two to the n minus one. A green banner carries the fit a sub one equals one forcing C equals one. Ten boxes hold the register one, three, seven, fifteen, thirty-one, sixty-three, one hundred twenty-seven, two hundred fifty-five, five hundred eleven, one thousand twenty-three, the last ringed orange. Footnotes give the doubling-and-adding register and the note that 3.1 pinned the law as data while the method earns it.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 4.3 — the chapter synthesis close        */
/* ------------------------------------------------------------------ */
export const lessonDm403: Lesson = {
  id: 'dm-linear-recurrence-relations',
  number: '4.3',
  title: 'Linear Recurrence Relations',
  concepts: [
    'linear recurrence',
    'the characteristic equation',
    'distinct real roots',
    'the repeated root',
    "Binet's formula",
    'the closed form',
  ],
  objectives: [
    'Define the linear recurrence relation — each term a fixed linear combination of its predecessors, anchored by initial conditions — and recite the method census: distinct real roots, the repeated root, the nonhomogeneous case.',
    'Solve the spine recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1 and a₁ = 5 in full: run its register, write the characteristic, fit the constants, and verify the closed form at every station.',
    'Derive the closed form of the Fibonacci register — the characteristic r² = r + 1, the roots φ and ψ, Binet\u2019s formula — and check it at F₁₀ = 55, explaining the 3.1 ratio convergence 55/34 = 1.6176471.',
    'Run the repeated-root recurrence aₙ = 4aₙ₋₁ − 4aₙ₋₂ with a₀ = 1 and a₁ = 4: show why the double root 2 demands the n-multiplied family, and verify aₙ = (1 + n)·2ⁿ.',
    'Close the Hanoi recurrence aₙ = 2aₙ₋₁ + 1 by the method — particular solution −1, closed form 2ⁿ − 1, n = 10 → 1023 — and place the divide-and-conquer family and generating functions in the wider census.',
    'Read the chapter off one page — 4.1 the guarantees, 4.2 the corrections, 4.3 the dynamics, each with its witnesses — and name what each station now carries into chapter 5\u2019s relations.',
  ],
  prerequisites: ['dm-recursive-definitions', 'dm-the-growth-of-functions-big-o-and-its-kin'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter closes with dynamics                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'A chapter that opened with guarantees closes with dynamics. Lesson 4.1, The Pigeonhole Principle at Depth, built the guarantees — 13 people among 12 months force a shared birth month, 367 people among 366 birthdays force a shared birthday, any n + 1 chosen from {1, …, 2n} contain a divisible pair, and every 2-colouring of K₆ hides a monochromatic triangle, because R(3,3) = 6. Lesson 4.2, Inclusion–Exclusion and Derangements, built the corrections — the overlap refund 22 + 18 − 9 = 31, the alternating census 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74, the 540 surjections from a 6-set onto a 3-set, and the derangement register !3 = 2, !4 = 9, !5 = 44, !6 = 265 with its destination 1/e = 0.3678794. This lesson builds the chapter\u2019s third register: the DYNAMICS — what a count does when it is allowed to grow, each term built from the terms before it. The machine is the linear recurrence, met in 3.1 as a definition and priced in 3.3 as a cost law; the deliverable is the CLOSED FORM — a formula that answers a₅₅ with one subtraction, without ever computing a₅₄.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine before a word of this prose existed. First, the method stated: what a linear recurrence is, the characteristic equation defined, and the census of cases — distinct real roots, the repeated root, the nonhomogeneous case, and the complex roots named forward honestly. Second, the spine recurrence solved in full: aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1 and a₁ = 5, its register 1, 5, 19, 65, 211, 665 run by hand, its characteristic r² − 5r + 6 = 0 factored to the roots 2 and 3, and its closed form aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ checked at every station. Third, Fibonacci closed: the characteristic r² = r + 1, the roots φ = 1.6180339887 and ψ = −0.6180339887, Binet\u2019s formula, the check F₁₀ = 55, and the 3.1 convergence 55/34 = 1.6176471 finally explained. Fourth, the repeated root: the register 1, 4, 12, 32, 80 closed by (1 + n)·2ⁿ, and the reason a double root demands the n-multiplied family. Fifth, the census closed: Hanoi\u2019s aₙ = 2aₙ₋₁ + 1 shut by the particular solution −1 into 2ⁿ − 1 — n = 10 pays 1023 — with the merge-sort family and the generating-function machine named forward. Sixth, the chapter in one page: the synthesis census that reads 4.1, 4.2 and 4.3 off a single card, and the book\u2019s map re-issued.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE METHOD, STATED                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Method, Stated' },
    {
      kind: 'para',
      text: 'Lesson 3.1 defined a recurrence as a two-clause contract: a base clause fixing the anchors, a recursive clause building every later member from earlier ones. The question this lesson asks is the contract\u2019s follow-up — given the clause, can we DELETE it? The Fibonacci register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 was 3.1\u2019s witness and Hanoi\u2019s 1023 = 2¹⁰ − 1 was its price; both were computed the long way, each term from the last, and 3.1 said so honestly — the ratio 55/34 = 1.6176471 was DATA then, pinned and unexplained. A closed form is a formula for aₙ in terms of n ALONE — no earlier terms, no history — and the class of recurrences that always owns one is the class this lesson takes: the linear recurrence with constant coefficients.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Linear recurrence relation (of order d)',
      text: 'A linear recurrence relation of order d fixes a sequence by requiring each term past the first d to be a fixed linear combination of its d predecessors: aₙ = $c_1 a_{n-1} + c_2 a_{n-2} + \\cdots + c_d a_{n-d}$, with the coefficients $c_1, \\ldots, c_d$ constants — the same at every station — and with d initial conditions $a_0, \\ldots, a_{d-1}$ given outright. Thus the rule is linear in its terms (no products, no powers of earlier terms) and stationary in n (the coefficients never change), and the initial conditions choose one sequence from the whole family the rule admits. If a term g(n) independent of the sequence is added, the recurrence is nonhomogeneous, and its machine arrives in section five.',
    },
    {
      kind: 'para',
      text: 'Run the census of the chapter\u2019s own recurrences, honestly, before any machine is claimed. The Fibonacci clause Fₙ = Fₙ₋₁ + Fₙ₋₂ is linear with constant coefficients 1 and 1 — the machine applies. Hanoi\u2019s aₙ = 2aₙ₋₁ + 1 is linear but NONHOMOGENEOUS — the stray +1 — and the machine applies once that stray is paid for, which is section five\u2019s work. The factorial\u2019s aₙ = n·aₙ₋₁ carries a coefficient that depends on n — not stationary, outside today\u2019s machine, though its closed form n! has been on the books since 3.1 by definition. The derangement recurrence !n = (n−1)·(!(n−1) + !(n−2)) multiplies its terms by an n-dependent factor — not linear, and it was 4.2\u2019s inclusion–exclusion, not any recurrence method, that closed that count at !6 = 265. Collatz\u2019s clause divides and multiplies by n-dependent factors and is not linear at all — 3.1\u2019s honest blank stays blank. The scope, stated once: constant-coefficient linear recurrences, the family the characteristic machine owns completely.',
    },
    {
      kind: 'para',
      text: 'The two halves of the data matter equally, and the register proves it. The rule aₙ = 5aₙ₋₁ − 6aₙ₋₂ alone names no sequence: every choice of a₀ and a₁ starts a different register, all obeying the same clause. Keep the rule, change the anchors to a₀ = 2 and a₁ = 1, and the register reads 2, 1, 13, 19, 97 — a different sequence entirely, and exercise territory below. The initial conditions are the facts that pick the one sequence we mean: the rule is the engine, the anchors are the steering. A second-order recurrence wants exactly two anchors — one per constant the machine will fit — and the whole method can be read as a division of labour: the rule decides the SHAPE of the answer, which exponentials appear; the anchors decide its SIZE, the constants in front of them.',
    },
    {
      kind: 'para',
      text: 'The machine\u2019s first move looks like magic the first time you see it: to solve the recurrence, SUBSTITUTE a pure power. Suppose a term could follow the shape aₙ = rⁿ — the same base r at every station. Feed that shape into aₙ = 5aₙ₋₁ − 6aₙ₋₂: the left side reads rⁿ, the right side reads 5rⁿ⁻¹ − 6rⁿ⁻², and dividing through by rⁿ⁻² leaves r² = 5r − 6 — a polynomial equation in r alone, the terms\u2019 history deleted in one division. Thus, a pure power rⁿ satisfies the recurrence exactly when r satisfies the characteristic equation r² − 5r + 6 = 0. And linearity is what makes this one audit enough: the recurrence\u2019s right side is linear in the a\u2019s, so it distributes over sums and constant multiples — any linear combination of solutions is again a solution. Two root-powers therefore span the whole family: 2ⁿ and 3ⁿ, and everything the rule can build is A·2ⁿ + B·3ⁿ.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The characteristic equation',
      text: 'For the second-order linear recurrence aₙ = $c_1 a_{n-1} + c_2 a_{n-2}$, the characteristic equation is $r^2 = c_1 r + c_2$ — equivalently $r^2 - c_1 r - c_2 = 0$. Thus the substitution aₙ = rⁿ turns the recurrence into an algebra problem: every root r of the polynomial delivers the solution family rⁿ, and the general solution is assembled from the root-families by the census of cases. The name says what it does — it characterizes the solution shapes, the recurrence\u2019s whole dynamics compressed into one polynomial whose coefficients are the clause\u2019s own, sign-flipped and lined up by degree.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The distinct-roots theorem',
      text: 'If the characteristic equation $r^2 - c_1 r - c_2 = 0$ has two distinct real roots $r_1 \\ne r_2$, then every solution of aₙ = $c_1 a_{n-1} + c_2 a_{n-2}$ has the form aₙ = A·r₁ⁿ + B·r₂ⁿ, and the constants A and B are fixed uniquely by the two initial conditions. Thus the machine: substitute, factor, read two families off the roots, fit two anchors — the whole of section two in one boxed law, and the census line the exam register quotes most often.',
    },
    {
      kind: 'para',
      text: 'The census of cases — the card this lesson\u2019s whole method hangs on, stated here, earned in the four sections that follow. DISTINCT REAL ROOTS: the general solution is A·r₁ⁿ + B·r₂ⁿ — the spine\u2019s families 2ⁿ and 3ⁿ in section two, Fibonacci\u2019s families φⁿ and ψⁿ in section three. THE REPEATED ROOT: one root r counted twice, and the general solution is (A + Bn)·rⁿ — the multiplying n is forced by the algebra, not decoration, and section four shows why. THE NONHOMOGENEOUS CASE: a stray g(n) added to the clause — Hanoi\u2019s +1 — and the solution is the homogeneous part\u2019s general solution plus one particular solution, any single sequence that satisfies the full equation; section five hunts the particular −1 and closes Hanoi with it. COMPLEX ROOTS, named forward honestly: when the discriminant $c_1^2 + 4c_2$ is negative, the roots arrive as a conjugate pair a ± bi, the register oscillates, and the closed form wears sines and cosines — a costume the Trigonometry book owns, and this book points to it and stops. The table below is the card; the four sections are the receipts.',
    },
    {
      kind: 'algorithm',
      title: 'The method machine — linear recurrence to closed form (the five moves)',
      lines: [
        { code: 'GIVEN a linear recurrence aₙ = c₁aₙ₋₁ + c₂aₙ₋₂ and two initial conditions', note: 'the order counts the anchors: second order wants exactly two' },
        { code: 'WRITE the characteristic equation r² − c₁r − c₂ = 0', note: 'substitute the pure power aₙ = rⁿ, divide by rⁿ⁻²' },
        { code: 'FACTOR, read the roots, consult the census', note: 'distinct real roots → A·r₁ⁿ + B·r₂ⁿ; repeated root → (A + Bn)·rⁿ; nonhomogeneous → add a particular solution' },
        { code: 'FIT the constants to the initial conditions', note: 'two anchors, two constants — one 2 × 2 linear system' },
        { code: 'CHECK the closed form at every station of the register', note: 'the feedback arrow: a form that misses one station is not a closed form' },
      ],
      note: 'Five moves, one machine. Sections two through five run it four times — on the spine, on Fibonacci, on the double root, and on Hanoi\u2019s nonhomogeneous clause — and the exercises run it at every level of the ladder.',
    },
    {
      kind: 'figure',
      caption: 'The method machine: the recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂ with its anchors a₀ = 1, a₁ = 5 enters at the left; the substitute-move hands the characteristic r² − 5r + 6 = 0 to the factor-move; the roots r = 2 and r = 3 meet the census and assemble the general solution A·2ⁿ + B·3ⁿ; the fit-move solves A + B = 1 and 2A + 3B = 5 to A = −2, B = 3; the closed form aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ exits at the right with the whole register 1, 5, 19, 65, 211, 665 checked. The feedback arrow underneath is the house law: check the register, or the form is not closed.',
      svg: dm403F1(
        'The method machine: five boxes — the recurrence, the characteristic, the roots, the constants, the closed form — joined by four arrows labeled substitute, factor, the census, fit the initials, with a feedback arrow beneath labelled check the register',
        'Five rounded boxes left to right. The first, teal, holds the recurrence a sub n equals five a sub n minus one minus six a sub n minus two with anchors a sub zero equals one and a sub one equals five. The second, green, holds the characteristic r squared minus five r plus six equals zero with the note that the pure power is the one shape a linear rule echoes unchanged. The third, amber, holds the factored form with the roots r equals two and r equals three ringed on a small axis. The fourth, orange, holds the general solution A times two to the n plus B times three to the n with the system A plus B equals one, two A plus three B equals five, solved to A equals minus two, B equals three. The fifth, red, holds the closed form a sub n equals three to the n plus one minus two to the n plus one over the register one, five, nineteen, sixty-five, two hundred eleven, six hundred sixty-five. Four amber arrows carry the moves, and a teal feedback loop beneath orders the register check.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the machine left to right, then read the arrow underneath — the one that makes it honest. The left box is the data: the rule and its two anchors, nothing else. The substitute-arrow is a guess with a proof attached: rⁿ either satisfies the recurrence or it does not, and the characteristic polynomial is exactly the audit. The census-arrow is where the roots\u2019 personalities enter — two distinct real roots give two plain families; a repeated root forces the n-multiplied second family; a nonhomogeneous clause sends the machine hunting a particular solution first. The fit-arrow is honest bookkeeping, two linear equations in two unknowns, solved by substitution or elimination exactly as chapter 1 solved its pairs. And the feedback arrow is the house law this lesson will not let you skip: the closed form is checked at every station the register can name before it is allowed to call itself the answer. Every section below ends at that arrow.',
    },
    {
      kind: 'table',
      caption: 'The method census — the four cases of the characteristic machine, each with its general solution, the source of its constants, and the witness that earns it in this lesson. Three cases are run in full below; the fourth is named forward, honestly, to the book that owns its costume.',
      head: ['the case', 'the general solution', 'the constants from', 'this lesson\u2019s witness'],
      rows: [
        ['distinct real roots r₁ ≠ r₂', 'A·r₁ⁿ + B·r₂ⁿ', 'the two initial conditions — one 2 × 2 linear system', 'the spine 1, 5, 19, 65, 211, 665 → 3ⁿ⁺¹ − 2ⁿ⁺¹; Fibonacci → Binet'],
        ['the repeated root r (double)', '(A + Bn)·rⁿ', 'the two initial conditions — A from a₀, then B from a₁', '1, 4, 12, 32, 80 → (1 + n)·2ⁿ'],
        ['nonhomogeneous, + g(n)', 'homogeneous part + one particular solution', 'the initial conditions, after the particular is found', 'Hanoi aₙ = 2aₙ₋₁ + 1 → C·2ⁿ − 1 → 2ⁿ − 1'],
        ['complex roots (named forward)', 'oscillating families — sines and cosines in disguise', '—', 'the Trigonometry book owns the costume; this book points and stops'],
      ],
    },
    {
      kind: 'para',
      text: 'Why does the lesson live at order two? Because two is where the census is complete and the arithmetic honest: a second-order characteristic is a quadratic, factorable by hand, with every case — distinct roots, the repeated root, the complex pair — reachable in one line of algebra. The same machine runs at any order d: a first-order recurrence owns a linear characteristic (Hanoi\u2019s homogeneous part r = 2 is one), a third-order recurrence owns a cubic and wants three anchors, and the census simply reads the roots with multiplicity, handing each repeated root its own n-multiplied family. The exercise ladder below climbs one rung of that ladder; the theory is the same algebra all the way up. What changes with order is the BOOKKEEPING — how many families, how many anchors — never the machine.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE SPINE RECURRENCE, SOLVED IN FULL                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Spine Recurrence, Solved in Full' },
    {
      kind: 'para',
      text: 'The spine of the section is one recurrence, chosen because its arithmetic is honest at every station: aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1 and a₁ = 5. Run the register by hand first — the machine is coming to delete this work, and the register is the receipt the machine will be audited against. The two anchors are given: a₀ = 1, a₁ = 5. Then the clause takes over: a₂ = 5·5 − 6·1 = 25 − 6 = 19; a₃ = 5·19 − 6·5 = 95 − 30 = 65; a₄ = 5·65 − 6·19 = 325 − 114 = 211; a₅ = 5·211 − 6·65 = 1055 − 390 = 665. The register reads 1, 5, 19, 65, 211, 665 — six stations, four applications of the clause. Figure F2 draws the ladder with the ratios beside it: 5.0, 3.8, 3.42, 3.25, 3.15, each term divided by the last. Watch the ratios fall toward 3 — that is not an accident, and by the end of the section the closed form will say exactly why.',
    },
    {
      kind: 'figure',
      caption: 'The spine register ladder: the anchors a₀ = 1 and a₁ = 5, then the clause aₙ = 5aₙ₋₁ − 6aₙ₋₂ applied four times by hand — a₂ = 25 − 6 = 19, a₃ = 95 − 30 = 65, a₄ = 325 − 114 = 211, a₅ = 1055 − 390 = 665. The right-hand column divides each term by the last: the ratios 5.0, 3.8, 3.42, 3.25, 3.15 fall toward 3, the dominant root — the closed form\u2019s signature, showing through the register before any algebra has been done.',
      svg: dm403F2(
        'The spine register ladder: six green value boxes holding one, five, nineteen, sixty-five, two hundred eleven, six hundred sixty-five, each with its hand computation and the ratios closing on three',
        'Six rows, each with an n badge, a green value box, and the hand computation to its right: the anchors one and five given, then five times five minus six times one equals nineteen, ninety-five minus thirty equals sixty-five, three hundred twenty-five minus one hundred fourteen equals two hundred eleven, one thousand fifty-five minus three hundred ninety equals six hundred sixty-five. A right-hand column divides each term by the last, reading five point zero, three point eight, three point four two, three point two five, three point one five. Footnotes: the ratios close on the dominant root three, and the tenth term costs a nine-step climb by hand but one subtraction by the closed form.',
      ),
    },
    {
      kind: 'para',
      text: 'The register\u2019s price is the point. To reach a₁₀ by hand, the clause must be applied eight more times — a₆ = 5·665 − 6·211 = 3325 − 1266 = 2059, then a₇ = 5·2059 − 6·665 = 10295 − 3990 = 6305, then 19171 and onward — every intermediate computed, every one kept, one slip anywhere poisoning every later station. The closed form promises better: one formula, true at every station, computing a₁₀ directly — and since the formula involves only powers, even a₅₅ costs the same single subtraction. The method machine of section one now runs in full, every move shown, nothing skipped, the derivation below is the whole section in miniature.',
    },
    {
      kind: 'derivation',
      title: 'The spine recurrence, solved in full — aₙ = 5aₙ₋₁ − 6aₙ₋₂, a₀ = 1, a₁ = 5',
      statement: 'Close the spine recurrence by the five moves of the method machine: substitute the pure power, write and factor the characteristic, assemble the general solution by the census, fit the constants to the anchors, and check the closed form at every station of the register 1, 5, 19, 65, 211, 665.',
      steps: [
        {
          label: 'Substitute the pure power',
          formula: 'a_n = r^n \\;\\Rightarrow\\; r^n = 5r^{n-1} - 6r^{n-2}',
          explanation: 'Ask which shapes the clause can echo unchanged: feed aₙ = rⁿ into the recurrence and watch the exponents line up, one rⁿ on the left, two shifted powers on the right.',
        },
        {
          label: 'Write the characteristic',
          formula: 'r^2 - 5r + 6 = 0',
          explanation: 'Divide through by rⁿ⁻² (r ≠ 0 since the roots are nonzero here): the history deletes, and what remains is a quadratic in r alone — the recurrence compressed to a polynomial, its coefficients read straight off the clause with the last sign flipped.',
        },
        {
          label: 'Factor and read the roots',
          formula: '(r - 2)(r - 3) = 0 \\;\\Rightarrow\\; r = 2, \\; r = 3',
          explanation: 'The factorization is Vieta\u2019s shortcut run in reverse: 2 + 3 = 5 and 2·3 = 6, the clause\u2019s own coefficients. Two distinct real roots — the census\u2019s first case, Figure F3\u2019s parabola crossing the axis at exactly 2 and 3.',
        },
        {
          label: 'Assemble the general solution',
          formula: 'a_n = A \\cdot 2^n + B \\cdot 3^n',
          explanation: 'Distinct real roots hand over two power-families, 2ⁿ and 3ⁿ, and linearity makes every mix of them a solution: the general solution is A·2ⁿ + B·3ⁿ, with A and B still free — the shape is fixed, the size is not.',
        },
        {
          label: 'Fit the anchors',
          formula: 'n = 0: \\; A + B = 1; \\qquad n = 1: \\; 2A + 3B = 5 \\;\\Rightarrow\\; A = -2, \\; B = 3',
          explanation: 'The initial conditions pick the one sequence meant. At n = 0 the form reads A + B and the register says 1; at n = 1 it reads 2A + 3B and the register says 5. Solve the pair: A = 1 − B into the second gives 2 + B = 5, so B = 3 and A = −2 — two anchors, two constants, one linear system.',
        },
        {
          label: 'Write the closed form',
          formula: 'a_n = -2 \\cdot 2^n + 3 \\cdot 3^n = 3^{n+1} - 2^{n+1}',
          explanation: 'The constants tuck themselves back into the powers: −2·2ⁿ = −2ⁿ⁺¹ and 3·3ⁿ = 3ⁿ⁺¹. The register, it turns out, is the gap between two exponentials, one station\u2019s subtraction each.',
        },
        {
          label: 'Check every station',
          formula: '3^1 - 2^1 = 1,\\; 3^2 - 2^2 = 5,\\; 3^3 - 2^3 = 19,\\; 3^4 - 2^4 = 65,\\; 3^5 - 2^5 = 211,\\; 3^6 - 2^6 = 665',
          explanation: 'The feedback arrow, satisfied station by station: 3 − 2 = 1, 9 − 4 = 5, 27 − 8 = 19, 81 − 16 = 65, 243 − 32 = 211, 729 − 64 = 665 — six matches, no exceptions, the machine audited against its own receipt.',
        },
      ],
      result: 'aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ — the spine register 1, 5, 19, 65, 211, 665 reproduced at every station by the gap between two powers, the history deleted.',
    },
    {
      kind: 'figure',
      caption: 'The characteristic factored — the two-root picture: r² − 5r + 6 = 0 becomes (r − 2)(r − 3) = 0, and the parabola y = r² − 5r + 6 crosses the r-axis at exactly r = 2 and r = 3, its vertex sitting between them at r = 2.5, value −0.25. The sum and product of the roots read straight off the recurrence\u2019s own coefficients — 2 + 3 = 5, 2·3 = 6 — Vieta\u2019s law, the factorer\u2019s shortcut. Two crossings mean two distinct real roots, the census\u2019s first case: the general solution A·2ⁿ + B·3ⁿ.',
      svg: dm403F3(
        'The characteristic factored: an algebra strip from r squared minus five r plus six equals zero through the factored form to the roots two and three, above a parabola crossing the r-axis at exactly those two roots',
        'A strip of three boxes joined by arrows labeled factor and read the roots: the characteristic r squared minus five r plus six equals zero, the factored form (r minus two)(r minus three) equals zero, and the roots r equals two and r equals three. Below, the parabola y equals r squared minus five r plus six is drawn in orange, crossing a horizontal axis at the two ringed roots, vertex labelled at r equals two point five with value minus zero point two five. Footnotes give the census line — two distinct real roots give the general solution A times two to the n plus B times three to the n — and the sum-and-product reading of the coefficients.',
      ),
    },
    {
      kind: 'para',
      text: 'The characteristic, read closely, already knows the recurrence. Factor r² − 5r + 6 = (r − 2)(r − 3): the two roots are r = 2 and r = 3, and their elementary facts are the clause\u2019s own coefficients — the sum 2 + 3 = 5 is the coefficient of aₙ₋₁, the product 2·3 = 6 is the magnitude of the aₙ₋₂ coefficient, sign flipped. That is no accident of this example; it is Vieta\u2019s law wearing the recurrence\u2019s coat, and it is the factorer\u2019s favourite shortcut: given the roots, write the recurrence; given the recurrence, guess the roots by pairing the coefficients. Figure F3 draws the two-root picture — the parabola crossing the r-axis at exactly 2 and 3 — and the geometry is the census verdict: two crossings, distinct real roots, first case, general solution A·2ⁿ + B·3ⁿ.',
    },
    {
      kind: 'para',
      text: 'The fit deserves one more slow read, because it is where beginners lose the thread. The general solution is not the answer — it is a two-parameter FAMILY, A·2ⁿ + B·3ⁿ, containing every sequence the clause admits: set A = 1, B = 0 and you get pure 2ⁿ, which satisfies the recurrence but is not ours; set A = 0, B = 1 and you get pure 3ⁿ, also not ours. Our sequence is the member of the family that passes through the anchors (1, 5) — and two points determine the pair (A, B) exactly as two points determine a line. The system A + B = 1, 2A + 3B = 5 is the whole of the fitting: substitute A = 1 − B, get 2 + B = 5, read off B = 3, then A = −2. No guessing anywhere — the census fixed the shape, the anchors fix the size, and the two moves together leave nothing free.',
    },
    {
      kind: 'figure',
      caption: 'The closed-form check: at every station the form 3ⁿ⁺¹ − 2ⁿ⁺¹ is computed — 3¹ − 2¹ = 3 − 2 = 1, 3² − 2² = 9 − 4 = 5, 3³ − 2³ = 27 − 8 = 19, 3⁴ − 2⁴ = 81 − 16 = 65, 3⁵ − 2⁵ = 243 − 32 = 211, 3⁶ − 2⁶ = 729 − 64 = 665 — and each value drops onto the register\u2019s own value beneath it, six ✓ marks, no exceptions. The banner carries the promise kept: a₁₀ = 3¹¹ − 2¹¹ = 177147 − 2048 = 175099, answered with no a₉, no a₈, no register at all.',
      svg: dm403F4(
        'The closed-form check: six columns, each computing three to the n plus one minus two to the n plus one and dropping the value onto the matching register value with a check mark',
        'Six columns labeled n equals zero through five. Each shows the form (three to the first minus two to the first, and so on), the arithmetic (three minus two, nine minus four, twenty-seven minus eight, eighty-one minus sixteen, two hundred forty-three minus thirty-two, seven hundred twenty-nine minus sixty-four), an amber value box, a green check, and a green register box holding the same value — one, five, nineteen, sixty-five, two hundred eleven, six hundred sixty-five. A banner beneath reads a sub ten equals three to the eleventh minus two to the eleventh equals 175099, answered with no register at all, and footnotes call the register the gap between the powers, both rows agreeing at all six stations.',
      ),
    },
    {
      kind: 'table',
      caption: 'The spine register against the closed form, station by station — the feedback arrow\u2019s ledger, every station named, the tenth added to show what the clause-run cannot reach cheaply. Read the last row twice: by hand it is nine more clause-runs deep; by the form it is one subtraction.',
      head: ['the station n', 'the register (the clause run)', 'the closed form 3ⁿ⁺¹ − 2ⁿ⁺¹', 'the verdict'],
      rows: [
        ['0', '1 — the anchor', '3¹ − 2¹ = 3 − 2 = 1', '✓'],
        ['1', '5 — the anchor', '3² − 2² = 9 − 4 = 5', '✓'],
        ['2', '5·5 − 6·1 = 19', '3³ − 2³ = 27 − 8 = 19', '✓'],
        ['3', '5·19 − 6·5 = 65', '3⁴ − 2⁴ = 81 − 16 = 65', '✓'],
        ['4', '5·65 − 6·19 = 211', '3⁵ − 2⁵ = 243 − 32 = 211', '✓'],
        ['5', '5·211 − 6·65 = 665', '3⁶ − 2⁶ = 729 − 64 = 665', '✓'],
        ['10', 'nine clause-runs deeper', '3¹¹ − 2¹¹ = 177147 − 2048 = 175099', '✓ — one subtraction'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration — the machine, cold-run on a fresh clause',
      steps: [
        'Take the clause aₙ = 7aₙ₋₁ − 10aₙ₋₂ with a₀ = 3 and a₁ = 12 — never seen before, same machine.',
        'Write the characteristic: r² − 7r + 10 = 0 — factor (r − 2)(r − 5) = 0 — two distinct real roots, 2 and 5.',
        'State the general solution: aₙ = A·2ⁿ + B·5ⁿ.',
        'Fit the anchors: A + B = 3 (n = 0) and 2A + 5B = 12 (n = 1); doubling the first and subtracting gives 3B = 6, so B = 2, A = 1.',
        'Write the closed form: aₙ = 2ⁿ + 2·5ⁿ — and check the interior: the clause gives a₂ = 7·12 − 10·3 = 54, the form gives 4 + 2·25 = 54 ✓; a₃ = 7·54 − 10·12 = 258 against 8 + 2·125 = 258 ✓.',
      ],
      answer: 'aₙ = 2ⁿ + 2·5ⁿ — the characteristic (r − 2)(r − 5) = 0, the constants A = 1, B = 2 fitted from the anchors 3 and 12, and the interior stations 54 and 258 confirming the form at every check.',
    },
    {
      kind: 'para',
      text: 'The dominant root explains the ladder\u2019s ratios, promised twice now. In the mix aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹, the 3-family does the growing and the 2-family the shrinking: their quotient (2/3)ⁿ⁺¹ dies geometrically, so aₙ/3ⁿ⁺¹ closes on 1, and the ratio of consecutive terms aₙ₊₁/aₙ closes on 3 — the engine behind the falling ratios 5.0, 3.8, 3.42, 3.25, 3.15 of Figure F2, each nearer 3 than the last. The name is the DOMINANT ROOT: the root of largest magnitude wins the long run, always, and the closed form says so exactly rather than approximately. This is 2.2\u2019s growth ladder climbed by construction — the spine register sits on the Θ(3ⁿ) rung; Fibonacci\u2019s register, next section, will sit on Θ(φⁿ) with φ = 1.6180339887; the repeated root\u2019s will sit on Θ(n·2ⁿ). Three rungs, three closed forms, one machine.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The closed form deletes the history',
      text: 'The whole point, boxed. a₁₀ = 3¹¹ − 2¹¹ = 177147 − 2048 = 175099, computed without a₉, without a₈, without any register at all; a₅₅ = 3⁵⁶ − 2⁵⁶, a 27-digit number, costs the same single subtraction. The recurrence REMEMBERS — each term stored against the next computation; the closed form FORGETS, deliberately, provably, exactly. That trade, memory deleted while truth is kept, is the deliverable this chapter has been building toward since 3.1 pinned Fibonacci\u2019s register the long way. And the exam register knows it: GATE CS asks for register values precisely because the naive climb is too slow to be the intended path — the closed form is not elegance, it is access.',
    },
    /* -------------------------------------------------------------- */
    /* 3. FIBONACCI, CLOSED                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Fibonacci, Closed' },
    {
      kind: 'para',
      text: 'Return to the register this book has carried since 3.1: F₁ = F₂ = 1, Fₙ = Fₙ₋₁ + Fₙ₋₂ — the twelve values 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 — and beside them an honest blank: the ratios of consecutive terms were DATA. 2/1 = 2, 3/2 = 1.5, 5/3 ≈ 1.6666667, 8/5 = 1.6, 13/8 = 1.625, 21/13 ≈ 1.6153846, 34/21 ≈ 1.6190476, 55/34 = 1.6176471 — closing, 3.1 said, on φ = 1.6180339887, the golden ratio, without a word of why. This section fills the blank. The clause is linear with constant coefficients 1 and 1 — the machine applies — the closed form falls out in two irrational powers, and the convergence becomes a theorem with a one-line proof at the end.',
    },
    {
      kind: 'para',
      text: 'The characteristic, by the machine\u2019s second move: substitute Fₙ = rⁿ into the clause, divide by rⁿ⁻², and read r² = r + 1 — equivalently r² − r − 1 = 0, the equation the golden ratio has owned since the Greeks. The quadratic formula pays out two roots, r = (1 ± √5)/2. The first is φ = 1.6180339887, the golden ratio itself, the positive root. The second is ψ = −0.6180339887 — negative, and smaller than 1 in magnitude: the family that dies. Three facts about the pair, each spent within the page: their DIFFERENCE φ − ψ = √5; their SUM φ + ψ = 1; and the defining identities φ² = φ + 1 and ψ² = ψ + 1 — each root satisfies its own characteristic, which is the whole reason the powers rⁿ work at all. The census reads the verdict: two distinct real roots — irrational this time, but the census never asked for rational — so the general solution is Fₙ = A·φⁿ + B·ψⁿ.',
    },
    {
      kind: 'figure',
      caption: 'The Fibonacci spiral register: squares of side 1, 1, 2, 3, 5, 8, 13 tile outward, each side the sum of the two before it — the register made geometry. One continuous chain of quarter arcs, one per square, draws the spiral, and each quarter-turn multiplies the radius by roughly φ = 1.6180339887: 13/8 = 1.625, 8/5 = 1.6, the ratios of consecutive sides closing on φ exactly as the ratios of consecutive terms do — 55/34 = 1.6176471 at the tenth station. The register runs on past the tiling — 21, 34, 55, 89, 144 — and Binet\u2019s formula, next, names the growth law the spiral draws.',
      svg: dm403F5(
        'The Fibonacci spiral: squares of sides one, one, two, three, five, eight and thirteen tiling outward, one continuous orange spiral of quarter arcs, each turn growing toward the golden ratio',
        'Seven squares tile the plane in the classic Fibonacci arrangement: two unit squares at the centre, then squares of side two, three, five, eight and thirteen, each new square against the full side of the previous rectangle, labelled by side. A single orange spiral of quarter-circle arcs winds outward through them, one arc per square, the whole curve one continuous chain. Footnotes: the sides are the register one, one, two, three, five, eight, thirteen; the register runs on twenty-one, thirty-four, fifty-five, eighty-nine, one hundred forty-four; each ratio of consecutive terms closes on the golden ratio one point six one eight zero three three nine eight eight seven, with fifty-five over thirty-four equal to one point six one seven six four seven one; and Binet\u2019s formula names the growth law the spiral draws.',
      ),
    },
    {
      kind: 'derivation',
      title: 'Binet\u2019s formula, derived — the Fibonacci register closed',
      statement: 'The method machine closes the Fibonacci clause Fₙ = Fₙ₋₁ + Fₙ₋₂ with F₁ = F₂ = 1: characteristic written, roots read, general solution assembled, constants fitted to the anchors, closed form written and checked at F₁₀ = 55.',
      steps: [
        {
          label: 'Write the characteristic',
          formula: 'r^2 = r + 1',
          explanation: 'Substitute the pure power Fₙ = rⁿ and divide by rⁿ⁻²: the clause compresses to the golden-ratio quadratic, r squared equals r plus one.',
        },
        {
          label: 'Read the roots',
          formula: 'r = \\frac{1 \\pm \\sqrt{5}}{2}: \\quad \\varphi = 1.6180339887\\ldots, \\quad \\psi = -0.6180339887\\ldots',
          explanation: 'The quadratic formula, run once: the positive root is the golden ratio φ, the negative root is ψ, and the two will split the work — φ\u2019s family grows, ψ\u2019s dies.',
        },
        {
          label: 'Assemble the general solution',
          formula: 'F_n = A\\varphi^n + B\\psi^n',
          explanation: 'Two distinct real roots, the census\u2019s first case: every solution is a mix of the two families, A and B still free.',
        },
        {
          label: 'Fit the anchors F₁ = F₂ = 1',
          formula: 'A\\varphi + B\\psi = 1, \\qquad A\\varphi^2 + B\\psi^2 = 1',
          explanation: 'The register\u2019s first two stations become two linear equations in A and B — but with irrational coefficients this time, so the solving is done by subtraction, not by guessing.',
        },
        {
          label: 'Subtract and solve',
          formula: 'A(\\varphi^2 - \\varphi) + B(\\psi^2 - \\psi) = 0 \\;\\Rightarrow\\; A + B = 0; \\quad A(\\varphi - \\psi) = 1 \\;\\Rightarrow\\; A = \\tfrac{1}{\\sqrt{5}}, \\; B = -\\tfrac{1}{\\sqrt{5}}',
          explanation: 'The second equation minus φ over ψ times the first collapses, because φ² − φ = 1 and ψ² − ψ = 1 — each root satisfies its own characteristic. So B = −A, and then A(φ − ψ) = A·√5 = 1 gives A = 1/√5. The difference φ − ψ = √5 is the fact that pays.',
        },
        {
          label: 'Write Binet\u2019s formula',
          formula: 'F_n = \\frac{\\varphi^n - \\psi^n}{\\sqrt{5}}',
          explanation: 'The closed form: the register as the gap between two irrational powers, divided by the irrational √5 — two irrational families whose gap is exactly integer, at every station.',
        },
        {
          label: 'Check at F₁₀',
          formula: '\\frac{\\varphi^{10} - \\psi^{10}}{\\sqrt{5}} = \\frac{122.9918694 - 0.0081306}{2.2360680} = \\frac{122.9837388}{2.2360680} = 55',
          explanation: 'The feedback arrow: φ¹⁰ ≈ 122.9918694, ψ¹⁰ ≈ 0.0081306 — already negligible at the tenth station — and their gap over √5 lands exactly on 55, the tenth seat of the 3.1 register. Figure F6 draws the machine.',
        },
      ],
      result: 'Binet\u2019s formula, Fₙ = (φⁿ − ψⁿ)/√5 with φ = 1.6180339887 and ψ = −0.6180339887 — checked at F₁₀ = 55 on the register of 3.1.',
    },
    {
      kind: 'figure',
      caption: 'Binet\u2019s check at F₁₀ = 55: the machine runs cold — φ¹⁰ ≈ 122.9918694, minus ψ¹⁰ ≈ 0.0081306, divided by √5 ≈ 2.2360680 — and lands exactly on 55. Beneath, the 3.1 register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 with the tenth seat ringed: Binet\u2019s landing zone. The panel underneath carries the two facts the fitting spends (φ − ψ = √5, φ + ψ = 1) and the nearest-integer law: |ψ| under 1 means ψ¹⁰ ≈ 0.0081306 is already gone, so Fₙ = round(φⁿ/√5) — φ¹⁰/√5 ≈ 55.0036 rounds to 55.',
      svg: dm403F6(
        'Binet\u2019s check at F sub ten: phi to the tenth minus psi to the tenth over root five equals fifty-five, with the register beneath, tenth seat ringed',
        'A machine strip: a teal box holding phi to the tenth approximately 122.9918694, a minus sign, a teal box holding psi to the tenth approximately 0.0081306, an arrow labeled divide by root five, and a green box holding fifty-five, with a badge reading F sub ten equals fifty-five with a check. Below, twelve small boxes hold the register one, one, two, three, five, eight, thirteen, twenty-one, thirty-four, fifty-five, eighty-nine, one hundred forty-four, the fifty-five ringed orange and labelled F sub ten. A panel notes that the magnitude of psi is under one so the psi family is gone by the tenth station, and that phi to the tenth over root five is approximately 55.0036, so F sub n is the nearest integer to phi to the n over root five. Footnotes give the difference and sum of the roots and the exact landing on the register.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The formula\u2019s name — and its older owner',
      text: 'Jacques Binet (1786–1856) gave the formula its name, but he was not first: Abraham de Moivre had the closed form by 1730, deriving it by the generating-function route — the machine the Combinatorics book owns and this book names forward in section five. The register\u2019s habit runs deeper still: the sequence itself is named for Leonardo of Pisa, Fibonacci, whose 1202 Liber Abaci carried it to European mathematics, while the register was known in India centuries earlier — to the credit of that shelf. The lesson the census teaches: the mathematics is older than every name attached to it; name the names, but date the mathematics honestly.',
    },
    {
      kind: 'para',
      text: 'Now the 3.1 blank fills, in one line of algebra. From Binet\u2019s formula, subtract φ times the formula one index down: Fₙ₊₁ − φFₙ = (φⁿ⁺¹ − ψⁿ⁺¹ − φ·φⁿ + φ·ψⁿ)/√5 = ψⁿ(φ − ψ)/√5 = ψⁿ — the ψ-terms survive, the φ-terms cancel. The identity is exact and worth keeping: Fₙ₊₁ = φFₙ + ψⁿ. Divide by Fₙ and read the ratio: Fₙ₊₁/Fₙ = φ + ψⁿ/Fₙ. Now count: |ψ| = 0.6180339887 is under 1, so ψⁿ dies geometrically while Fₙ grows — by n = 9 the correction ψⁿ/Fₙ is already under 0.0004. Hence the ratios close on φ — and the ALTERNATION 3.1 observed is explained in the same breath: ψ is negative, so ψⁿ flips sign with the parity of n, and the ratios sit below φ at odd n, above it at even n. The whole register of ratios — 2, 1.5, 1.6666667, 1.6, 1.625, 1.6153846, 1.6190476, 1.6176471, 1.6181818, 1.6179775 — alternates above and below, tightening by a factor of |ψ| ≈ 0.618 per step, closing on φ = 1.6180339887. Not merely THAT the ratios approach the golden ratio, now — WHY: the ψ-family dies, the φ-family remains, and the ratio of consecutive terms inherits the surviving family\u2019s base exactly.',
    },
    {
      kind: 'para',
      text: 'The growth rung, claimed: Fₙ = Θ(φⁿ), the exponential class with an irrational base — 2.2\u2019s ladder, third rung, now earned by construction. And one more law rides free, the nearest-integer law. Since |ψⁿ/√5| is under 1/2 for every n ≥ 1 (at n = 1 it is already only ≈ 0.276), Binet\u2019s formula says Fₙ is the NEAREST INTEGER to φⁿ/√5: an irrational power, divided by an irrational, rounded — and the integer register falls out. At n = 10: φ¹⁰/√5 ≈ 55.0036, and the nearest integer is 55, the pinned seat. The same machine, given different anchors, closes a different register: a₀ = 2, a₁ = 1 with the same Fibonacci clause produces 2, 1, 3, 4, 7, 11, 18, 29, 47, 76, 123 — the Lucas register — and the level-six exercise below derives its closed form φⁿ + ψⁿ and checks it at the tenth station, 123. The anchors steer; the clause builds; the machine never varies.',
    },
    /* -------------------------------------------------------------- */
    /* 4. THE REPEATED ROOT                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Repeated Root' },
    {
      kind: 'para',
      text: 'A second witness, chosen because its characteristic has only one root to give: aₙ = 4aₙ₋₁ − 4aₙ₋₂ with a₀ = 1 and a₁ = 4. Run the register by hand, as always — the receipt comes first: a₂ = 4·4 − 4·1 = 16 − 4 = 12; a₃ = 4·12 − 4·4 = 48 − 16 = 32; a₄ = 4·32 − 4·12 = 128 − 48 = 80. The register reads 1, 4, 12, 32, 80. Now the machine: substitute rⁿ, divide by rⁿ⁻², read the characteristic r² − 4r + 4 = 0. Factor it: (r − 2)² = 0. The parabola y = r² − 4r + 4 does not cross the axis twice as the spine\u2019s did — it TOUCHES the axis, at r = 2 and nowhere else: one root, multiplicity two, the census\u2019s second case. The honest question, before any formula: why is one family not enough?',
    },
    {
      kind: 'para',
      text: 'Suppose we tried the two-family costume anyway: aₙ = A·2ⁿ + B·2ⁿ. Combine the like terms: (A + B)·2ⁿ — the two constants have collapsed into one, C = A + B, and the general solution aₙ = C·2ⁿ now carries ONE free constant where the recurrence wants TWO anchors. The fit fails in public: a₀ = C·2⁰ = C = 1 forces C = 1, and then a₁ = C·2¹ = 2 ≠ 4. The pure 2ⁿ family cannot pass through both anchors, so the recurrence must admit sequences no single family reaches — the true general solution is richer. The fix the census names is the n-multiplied family: n·2ⁿ. Check it by substitution, honestly: 4·(n−1)·2ⁿ⁻¹ − 4·(n−2)·2ⁿ⁻² = 2ⁿ⁻²·(8(n−1) − 4(n−2)) = 2ⁿ⁻²·(8n − 8 − 4n + 8) = 2ⁿ⁻²·4n = n·2ⁿ ✓ — the clause echoes n·2ⁿ unchanged, exactly as it echoes 2ⁿ. And the two families are genuinely different dimensions: no constant C makes C·2ⁿ = n·2ⁿ at every station, so nothing collapses. The double root therefore hands over the general solution (A + Bn)·2ⁿ — the census\u2019s second line: repeated root → (A + Bn)·rⁿ.',
    },
    {
      kind: 'para',
      text: 'The fit runs with two honest constants, and it is easier than the spine\u2019s. At n = 0: (A + 0·B)·2⁰ = A, and the anchor says 1 — so A = 1 at once. At n = 1: (A + B)·2 = (1 + B)·2, and the anchor says 4 — so 1 + B = 2, B = 1. The closed form assembles: aₙ = (1 + n)·2ⁿ. Now the feedback arrow, at every station: n = 0 gives (1 + 0)·1 = 1 ✓; n = 1 gives (1 + 1)·2 = 4 ✓; n = 2 gives (1 + 2)·4 = 12 ✓; n = 3 gives (1 + 3)·8 = 32 ✓; n = 4 gives (1 + 4)·16 = 80 ✓. Five stations, five matches, and the register runs on if asked: n = 5 gives 6·32 = 192, n = 6 gives 7·64 = 448, both on the clause. Figure F7 draws both ladders — the clause-run on the left, the closed form on the right, meeting at every station — with the double root ringed beneath, two dots at r = 2 marking multiplicity two.',
    },
    {
      kind: 'figure',
      caption: 'The repeated-root ladder: the register 1, 4, 12, 32, 80 run by the clause aₙ = 4aₙ₋₁ − 4aₙ₋₂ on the left — 16 − 4 = 12, 48 − 16 = 32, 128 − 48 = 80 — against the closed form (1 + n)·2ⁿ on the right — 1·1, 2·2, 3·4, 4·8, 5·16 — the two ladders meeting at every station. Beneath, the number line carries the census\u2019s verdict: the characteristic (r − 2)², the double root at r = 2 drawn as two dots — one root, multiplicity two, and the general solution (A + Bn)·rⁿ with A = 1, B = 1 here.',
      svg: dm403F7(
        'The repeated-root ladder: five rows pairing the clause-run computations with the closed form (one plus n) times two to the n, meeting at one, four, twelve, thirty-two, eighty, above a number line with the double root at two',
        'Five rows, each with the recurrence computation on the left (the anchors one and four, then sixteen minus four equals twelve, forty-eight minus sixteen equals thirty-two, one hundred twenty-eight minus forty-eight equals eighty), an arrow into a central green value box holding one, four, twelve, thirty-two and eighty each with a check, and an arrow out to the closed-form computation on the right ((one plus zero) times one, (one plus one) times two, (one plus two) times four, (one plus three) times eight, (one plus four) times sixteen). Below, a number line with a double orange dot at r equals two, labelled (r minus two) squared, the double root. Footnotes: the census line repeated root gives (A plus B n) times r to the n, here A equals one, B equals one, r equals two; and the growth class theta of n times two to the n, one rung above pure doubling.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The collapse — the repeated root\u2019s classic error',
      text: 'The error the census exists to prevent: writing the two-family form with the same root twice — A·2ⁿ + B·2ⁿ — and believing two constants are present. They are not: A + B folds into a single constant, the fit then fails, and the solver blames the method instead of the costume. When the characteristic has a double root, the second family is n·rⁿ, and the general solution is (A + Bn)·rⁿ. The n is not decoration; it is the second dimension. (And the census extends honestly upward: a triple root at order three gives (A + Bn + Cn²)·rⁿ — one n-power per multiplicity, the same law all the way up.)',
    },
    {
      kind: 'para',
      text: 'The growth rung, named: aₙ = (1 + n)·2ⁿ is Θ(n·2ⁿ) — a full rung above pure doubling on 2.2\u2019s ladder, because the polynomial factor multiplies before the exponent acts. The register feels the rung directly: the quotient aₙ/2ⁿ is exactly 1 + n — the closed form says so, station by station: 1, 2, 3, 4, 5 — climbing linearly while 2ⁿ climbs exponentially. The dominant-root doctrine extends with the census: with distinct roots, the largest-magnitude root wins the long run; with a repeated root, the n-factor rides along as a polynomial multiplier — multiplicity, not just magnitude, sets the rung. Three witnesses, three rungs, one machine: the spine at Θ(3ⁿ), Fibonacci at Θ(φⁿ) with φ = 1.6180339887, the double root at Θ(n·2ⁿ) — the growth ladder of 2.2, climbed rung by rung by closed forms.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE RECURRENCES CENSUS, CLOSED                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Recurrences Census, Closed' },
    {
      kind: 'para',
      text: 'The census closes with the recurrence this book pinned in chapter 3 and could not explain: the Towers of Hanoi. Moving a tower of n disks costs aₙ = 2aₙ₋₁ + 1 with a₁ = 1 — move the top n − 1 disks aside (aₙ₋₁ moves), move the base disk (one move), move the tower back on top (aₙ₋₁ more). The register 3.1 ran: 1, 3, 7, 15, 31, 63, …, and the tenth station paid 1023 = 2¹⁰ − 1 — the law pinned as DATA, computed the long way, unexplained. The clause is linear but NONHOMOGENEOUS — that stray +1 — so the census\u2019s third case applies, and the machine needs the one move this section adds: find a PARTICULAR SOLUTION, any single sequence satisfying the full equation, then add it to the homogeneous family.',
    },
    {
      kind: 'para',
      text: 'Hunt the particular first. The stray is the constant 1, so try a constant particular p: the full clause would read p = 2p + 1, which solves to p = −1. Check it honestly: if aₙ = −1 at every station, then the clause\u2019s right side reads 2·(−1) + 1 = −1 ✓ — the constant sequence −1 satisfies the full nonhomogeneous equation. Now assemble by the census\u2019s third line: the HOMOGENEOUS PART is aₙ = 2aₙ₋₁, whose characteristic r = 2 hands over the family C·2ⁿ; add the particular and the general solution reads aₙ = C·2ⁿ − 1. Fit the anchor a₁ = 1: 2C − 1 = 1, so C = 1, and the closed form is aₙ = 2ⁿ − 1. The feedback arrow, station by station: 2¹ − 1 = 1 ✓, 2² − 1 = 3 ✓, 2³ − 1 = 7 ✓, 2⁴ − 1 = 15 ✓ — and at the pinned station, n = 10 → 2¹⁰ − 1 = 1023 ✓. The law 3.1 carried as data is now a theorem with a four-line proof, and Figure S3 in the exercises draws the whole machine.',
    },
    {
      kind: 'equation',
      latex: 'a_n = 2a_{n-1} + 1, \\quad a_1 = 1 \\qquad \\Longrightarrow \\qquad a_n = 2^n - 1',
      note: 'The Hanoi closure: particular −1, homogeneous C·2ⁿ, the fit C = 1 — the 3.1 law earned by the method, n = 10 paying 1023.',
    },
    {
      kind: 'para',
      text: 'The general nonhomogeneous law, now earned by example before it is stated: the solution of aₙ = (homogeneous clause) + g(n) is (the general solution of the homogeneous part) + (any one particular solution). Why ADDING works is linearity one more time: take two solutions of the full equation and subtract — the g\u2019s cancel, the left sides cancel, and the difference satisfies the HOMOGENEOUS clause; so any two full solutions differ by a homogeneous solution only, one particular pins the location, and the homogeneous family sweeps out the rest. The census\u2019s third line, boxed for the exam: nonhomogeneous → homogeneous general + particular. The spine\u2019s own third case below (exercise L5) runs the same machine with a constant stray of +2 and watches the whole register shift by exactly the particular 1.',
    },
    {
      kind: 'para',
      text: 'The chapter\u2019s other cost law, met in 3.3, takes its honest place in the census: merge sort\u2019s T(n) = 2T(n/2) + n − 1, the divide-and-conquer family. Its closed form n·log₂ n − n + 1 was earned there by summing the merge levels — the register T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321 — and proved by induction on the exponent, 3.3\u2019s own level-six work. The characteristic machine of this lesson does NOT close it directly: the subproblem size HALVES, so the clause\u2019s structure is not the constant-coefficient kind this machine audits — it is the divide-and-conquer family, priced in general by the MASTER THEOREM, which the CS shelf\u2019s Algorithms book owns. The census\u2019s boundary is honest on both sides: constant-coefficient linear recurrences here, divide-and-conquer recurrences there — both recurrences, different machines.',
    },
    {
      kind: 'para',
      text: 'And the boundary\u2019s far side, named: 4.2\u2019s derangement recurrence !n = (n−1)·(!(n−1) + !(n−2)) is not linear at all — the factor (n−1) depends on n, and it multiplies a sum of earlier terms. The characteristic machine does not apply, and no honest presentation pretends otherwise: that count was closed by inclusion–exclusion instead — !3 = 2, !4 = 9, !5 = 44, !6 = 265, with the hat-check proportion !6/6! = 0.3680556 closing on 1/e — and the two machines split the counting between them by kind. The recurrences own the growth of sequences; the corrections own the counts of arrangements; the derangements live on the corrections\u2019 side of the border. Two machines, one library, an honest line drawn between them.',
    },
    {
      kind: 'para',
      text: 'The complex-root case, named forward as promised. Take aₙ = −aₙ₋₂ with a₀ = 0, a₁ = 1: the characteristic r² = −1 has no real roots — the discriminant is negative — and the register shows what that means dynamically: 0, 1, 0, −1, 0, 1, 0, −1, … — the sequence OSCILLATES, period 4, neither settling nor growing. The census\u2019s answer: the roots are the conjugate pair i and −i, equal magnitudes 1, and the closed form is a mix of cos(nπ/2) and sin(nπ/2) — sines and cosines, the Trigonometry book\u2019s native costume, reached there through the polar form and De Moivre\u2019s law. This book names the case, exhibits the oscillation, and points across the border without crossing — the same honesty 3.1 showed Collatz and 3.3 showed the halting problem: say what the machine does not do, and name the book that does it.',
    },
    {
      kind: 'para',
      text: 'One more door, opened and pointed at: the GENERATING FUNCTION. Encode the register as the coefficients of a power series, multiply the recurrence by xⁿ and sum over n, and the recurrence becomes an algebraic EQUATION for the series — solved by ordinary algebra, then read back coefficient by coefficient. That machine closes recurrences this lesson\u2019s cannot touch, carries all the initial conditions at once, and is the standard tool of combinatorics proper: the Combinatorics book owns it, the CS shelf borrows it for the analysis of algorithms, and — as the historical callout recalled — Binet\u2019s formula itself was first mined by exactly that route, by de Moivre, in 1730. The reader who wants the deeper machine now knows which door it is behind, and the census card says when to knock: when the coefficients stop being constant, or the clauses start nesting, the power series is the tool that still works.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS register — what the examiner asks of this census',
      text: 'The exam register, named. The GATE CS syllabus asks exactly the three questions this lesson drilled, and the exercise ladder prices them at L4 and L5, labelled exam-style: CHARACTERISTIC ROOTS — write and solve the polynomial for a given clause (quiz item one; the spine\u2019s r² − 5r + 6 = 0, roots 2 and 3); REGISTER VALUES — compute distant terms, where the naive clause-run is the trap and the closed form is the intended path (a₁₀ = 3¹¹ − 2¹¹ = 175099 by one subtraction; Hanoi at n = 10 → 1023); CLOSED-FORM IDENTIFICATION — match a solution to its recurrence in either direction, the inverse machine (given 3ⁿ⁺¹ − 2ⁿ⁺¹, name the clause and the anchors). The census card is the takeaway: distinct roots A·r₁ⁿ + B·r₂ⁿ, the repeated root (A + Bn)·rⁿ, the nonhomogeneous add-on — three lines, and every linear-recurrence question on the syllabus lives between them.',
    },
    {
      kind: 'table',
      caption: 'The recurrences census, closed — every recurrence this book has met, its kind, its closed form, and where the closure was earned. Three rows are this lesson\u2019s own work; the last three are the neighbours\u2019, named back honestly — the census draws its borders by KIND of clause, not by convenience.',
      head: ['the recurrence', 'its kind', 'the closed form', 'where earned'],
      rows: [
        ['aₙ = 5aₙ₋₁ − 6aₙ₋₂, a₀ = 1, a₁ = 5', 'linear, constant coefficients; distinct roots 2 and 3', 'aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ (register 1, 5, 19, 65, 211, 665)', 'this lesson, section two'],
        ['Fₙ = Fₙ₋₁ + Fₙ₋₂, F₁ = F₂ = 1', 'linear, constant coefficients; distinct roots φ and ψ', 'Binet: Fₙ = (φⁿ − ψⁿ)/√5; F₁₀ = 55; 55/34 = 1.6176471 → φ', 'this lesson, section three'],
        ['aₙ = 4aₙ₋₁ − 4aₙ₋₂, a₀ = 1, a₁ = 4', 'linear, constant coefficients; the double root 2', 'aₙ = (1 + n)·2ⁿ (register 1, 4, 12, 32, 80)', 'this lesson, section four'],
        ['aₙ = 2aₙ₋₁ + 1, a₁ = 1 (Hanoi)', 'linear, nonhomogeneous; particular −1', 'aₙ = 2ⁿ − 1; n = 10 → 1023', 'this lesson, section five'],
        ['T(n) = 2T(n/2) + n − 1 (merge sort)', 'divide and conquer — not constant-coefficient', 'T(n) = n·log₂ n − n + 1 at the powers of two (1, 5, 17, 49, 129, 321)', '3.3, by the level sum; the master theorem in the Algorithms book'],
        ['!n = (n−1)·(!(n−1) + !(n−2))', 'nonlinear — the machine does not apply', 'no closed form by this method; !6 = 265 by inclusion–exclusion', '4.2, the corrections\u2019 side'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 6. THE CHAPTER IN ONE PAGE                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter in One Page' },
    {
      kind: 'para',
      text: 'Walk the chapter once, at reading speed, with every witness named. Lesson 4.1, The Pigeonhole Principle at Depth, built the GUARANTEES: 13 people among 12 months force a shared birth month and 4 socks among 3 colours force a pair; any n + 1 chosen from {1, …, 2n} contain a divisible pair (the odd-part write k = odd × 2ʲ the pigeonhole key, verified exhaustively at n = 3 and n = 4); Ramsey\u2019s R(3,3) = 6 forces the monochromatic triangle on every 2-colouring of K₆ while K₅ escapes; 5 points in the unit square force two within √2/2 = 0.7071068; the birthday census puts 23 people past even at P(shared) = 0.5072972; and the generalized law kn + 1 forces k + 1 in some box. Lesson 4.2, Inclusion–Exclusion and Derangements, built the CORRECTIONS: the chapter 1 refund 22 + 18 − 9 = 31; 33 + 20 − 6 = 47 divisible by 3 or 5 in 1..100; the alternating census 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74; the 540 surjections from a 6-set onto a 3-set; the derangement register 2, 9, 44, 265 with the hat-check destination !6/6! = 0.3680556 → 1/e = 0.3678794; and the totient by the same census, φ(12) = 4, φ(60) = 16, φ(360) = 96. This lesson built the DYNAMICS: the spine register 1, 5, 19, 65, 211, 665 closed by aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ through the characteristic r² − 5r + 6 = (r − 2)(r − 3); Fibonacci closed by Binet\u2019s Fₙ = (φⁿ − ψⁿ)/√5 with F₁₀ = 55 and the 55/34 = 1.6176471 convergence of 3.1 finally explained; the repeated root\u2019s register 1, 4, 12, 32, 80 closed by (1 + n)·2ⁿ under (r − 2)²; Hanoi\u2019s 2ⁿ − 1 with n = 10 → 1023, the chapter 3 data earned; and the method census itself — distinct real roots A·r₁ⁿ + B·r₂ⁿ, the repeated root (A + Bn)·rⁿ. The synthesis census reads the three lessons off one card:',
    },
    {
      kind: 'table',
      caption: 'The chapter\u2019s synthesis census — the required one-page card. Read it by rows: 4.1 built the guarantees, 4.2 built the corrections, 4.3 built the dynamics; read it by columns: every witness was engine-pinned before prose existed, and each station\u2019s machine is the one the next station inherits. The chapter\u2019s shape is the table\u2019s shape: what must be, what to refund, what comes next — counting\u2019s three tenses.',
      head: ['the station', 'what it built', 'this chapter\u2019s witnesses', 'what it now carries'],
      rows: [
        ['4.1 — The Pigeonhole Principle at Depth', 'the guarantees: what must arrive, forced', '13 → shared birth month; 4 socks, 3 colours; n + 1 from {1..2n} → divisible pair; R(3,3) = 6 on K₆, K₅ escapes; 5 points → √2/2 = 0.7071068; 23 people → 0.5072972; kn + 1 → k + 1', 'existence laws — the minimum counts that must occur'],
        ['4.2 — Inclusion–Exclusion and Derangements', 'the corrections: the overcount refunded', '22 + 18 − 9 = 31; 33 + 20 − 6 = 47; 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74; 540 surjections; !3 = 2, !4 = 9, !5 = 44, !6 = 265, !6/6! = 0.3680556 → 1/e = 0.3678794; φ(12) = 4, φ(60) = 16, φ(360) = 96', 'exact counts, by the alternating census'],
        ['4.3 — Linear Recurrence Relations', 'the dynamics: each term from the last, closed', '1, 5, 19, 65, 211, 665 → 3ⁿ⁺¹ − 2ⁿ⁺¹; Fibonacci → Binet, F₁₀ = 55, 55/34 = 1.6176471 → φ explained; 1, 4, 12, 32, 80 → (1 + n)·2ⁿ; Hanoi 2ⁿ − 1, n = 10 → 1023; the census A·r₁ⁿ + B·r₂ⁿ / (A + Bn)·rⁿ', 'closed forms — the growth laws, earned'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The chapter synthesis map: 4.1\u2019s station builds the guarantees (the birth-month and birthday censuses, the divisibility theorem, R(3,3) = 6, the unit square, the 0.5072972 crossing, the generalized law), 4.2\u2019s station builds the corrections (the refunds, the alternating census, the 540 surjections, the derangement register, the totient), and 4.3\u2019s station builds the dynamics — the closed forms, the census card, the convergence explained. The arrows read the chapter\u2019s logic: the guarantees are corrected into exact counts, the corrections are closed into growth laws. Beneath, the book ahead: chapter 5, Relations, at the door — and the shelf by book, Combinatorics and Trigonometry on the mathematics side, Algorithms on the CS side.',
      svg: dm403F8(
        'The chapter in one map: three stations — lesson 4.1 the guarantees, lesson 4.2 the corrections, lesson 4.3 the dynamics — joined by corrects and closes arrows, above a book-ahead banner naming chapter 5 relations and the shelf by book',
        'Three station panels left to right. The green station 4.1, The Pigeonhole Principle, labelled THE GUARANTEES, lists thirteen people forcing a shared birth month, n plus one from one through two n forcing a divisible pair, Ramsey three three equals six, five points forcing two within zero point seven, twenty-three people at zero point five zero seven, and the generalized law. The amber station 4.2, Inclusion-Exclusion, labelled THE CORRECTIONS, lists the refund thirty-one, the census forty-seven and seventy-four, five hundred forty surjections, the derangement register with the hat-check proportion, and the totient values. The teal station 4.3, Linear Recurrences, labelled THE DYNAMICS, lists the spine register closed, Fibonacci closed by Binet, the repeated root closed, Hanoi closed, the census card, and the convergence explained. Orange arrows read corrects and closes. A lower banner names chapter 5 relations and the shelf: Combinatorics for generating functions, Trigonometry for the complex roots, Algorithms for the master theorem.',
      ),
    },
    {
      kind: 'para',
      text: 'And the book\u2019s map, re-issued from the chapter\u2019s opening station. CHAPTER 5 takes the book to Relations: ordered pairs and the property census — reflexive, symmetric, transitive — then the equivalence relations that partition, the partial orders that rank, and the functions between sets that carry structure; it is the language every later chapter of this book speaks, and the recurrences of this lesson are its first customers, every register a relation between n and its term. The mathematics siblings, by book: Combinatorics owns the generating functions, the deeper recurrence machine this lesson pointed at twice; Trigonometry owns the complex roots in their sines-and-cosines costume. The CS shelf receives the reader by book: Algorithms, for the master theorem and the general pricing of the divide-and-conquer family this lesson could only name; Data Structures, for the implementations whose cost laws this chapter priced. The reader who has walked all three stations can now force a guarantee, refund an overcount, and close a recurrence — three skills, one book, chapter four complete.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The chapter\u2019s creed — counting\u2019s three tenses',
      text: 'The chapter\u2019s creed, stated once at the close. Counting has three tenses. The guarantees of 4.1 are the future tense — what MUST arrive, forced by the pigeonhole before anything is counted at all. The corrections of 4.2 are the past tense — what was OVERCOUNTED, refunded by the alternating census until each resident is paid exactly once. The dynamics of 4.3 are the present in motion — what each term BUILDS NEXT, closed by the characteristic machine into a formula that forgets the history and keeps the truth. Three stations, three machines, one register of witnesses — and every number on the card was pinned before its prose was written, the house way and the mathematician\u2019s way at once: verify first, then speak.',
    },
    /* -------------------------------------------------------------- */
    /* quiz (key [0, 0, 3, 4, 2] — PINNED, exact 00342)                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The machine\u2019s second move, cold: the characteristic equation of the spine recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂ is:',
          options: [
            'r² − 5r + 6 = 0',
            'r² + 5r + 6 = 0',
            'r² − 6r + 5 = 0',
            'r² − 5r − 6 = 0',
            '5r² − 6r + 1 = 0',
          ],
          answer: 0,
          explain: 'Run the move: substitute aₙ = rⁿ, divide by rⁿ⁻², and the clause\u2019s coefficients line up by degree — the aₙ₋₁ coefficient 5 arrives with a minus, the aₙ₋₂ coefficient 6 with a plus: r² − 5r + 6 = 0, which factors as (r − 2)(r − 3) = 0 with the roots 2 and 3. Refute (b): both signs flipped — r² + 5r + 6 = (r + 2)(r + 3) has roots −2 and −3; nothing in the method negates the aₙ₋₁ coefficient, and the register 1, 5, 19, 65, 211, 665 belongs to roots 2 and 3, not their negatives. Refute (c): the coefficients transposed — r² − 6r + 5 = (r − 1)(r − 5) reads the 6 as the aₙ₋₁ coefficient and the 5 as the aₙ₋₂, swapping the clause\u2019s two roles. Refute (d): the constant\u2019s sign flipped — r² − 5r − 6 = (r − 6)(r + 1) has roots 6 and −1; moving −6aₙ₋₂ to the left side produces +6, and the slip is the classic sign error the machine\u2019s audit catches. Refute (e): the wrong polynomial shape — the coefficients planted as leading and constant terms; the characteristic always carries the recurrence\u2019s ORDER as its degree, and a second-order clause owns r² out front.',
        },
        {
          q: 'The census, cold: a second-order recurrence whose characteristic has two DISTINCT REAL ROOTS r₁ and r₂ has the general solution:',
          options: [
            'A·r₁ⁿ + B·r₂ⁿ — two power-families, two constants',
            'A·r₁ⁿ·B·r₂ⁿ — the two families multiplied',
            '(A + Bn)·r₁ⁿ — the n-multiplied family',
            'A·r₁ⁿ + B·r₁ⁿ — the same family taken twice',
            '(A + Bn)·(r₁ + r₂)ⁿ — the roots summed first',
          ],
          answer: 0,
          explain: 'Option (a) is the census\u2019s first line, the distinct-roots theorem: each root contributes its own power-family, linearity makes every mix of them a solution, and the two anchors fit the two constants — the spine\u2019s A·2ⁿ + B·3ⁿ with A = −2, B = 3; Fibonacci\u2019s φ-family and ψ-family. Refute (b): the product A·r₁ⁿ·B·r₂ⁿ = AB·(r₁r₂)ⁿ collapses to ONE constant on ONE family — and (r₁r₂)ⁿ is not a solution family at all (the spine would give AB·6ⁿ, and 6ⁿ satisfies nothing here); mixing is addition, never multiplication. Refute (c): (A + Bn)·r₁ⁿ is the REPEATED-root costume, worn when the characteristic has one root twice — dressing a two-root recurrence in it discards the second root r₂ and its whole family. Refute (d): A·r₁ⁿ + B·r₁ⁿ = (A + B)·r₁ⁿ — the collapse of section four\u2019s warning, one constant where two anchors are waiting, and the fit would fail in public exactly as it failed for the register 1, 4, 12, 32, 80. Refute (e): the roots must not be pre-combined — (r₁ + r₂)ⁿ is no solution family (the spine\u2019s roots sum to 5, and 5ⁿ satisfies nothing); the families enter separately, one per root, and only the constants mix them.',
        },
        {
          q: 'Binet\u2019s formula run at n = 10 — (φ¹⁰ − ψ¹⁰)/√5, with φ = 1.6180339887 and ψ = −0.6180339887 — gives:',
          options: [
            '34',
            '89',
            '54',
            '55',
            '144',
          ],
          answer: 3,
          explain: 'Run the machine: φ¹⁰ ≈ 122.9918694 and ψ¹⁰ ≈ 0.0081306 — the negative root\u2019s family is already dying at the tenth station — so the gap is 122.9837388, and dividing by √5 ≈ 2.2360680 lands exactly on 55, the tenth seat of the register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55. Refute (a): 34 is F₉ — one station short, the ninth seat counted as the tenth, the off-by-one the seat-counting confusion produces. Refute (b): 89 is F₁₁ — one station PAST, what rounding φ¹⁰ ≈ 123 and dividing sloppily can masquerade as. Refute (c): 54 is the nearest-integer law misapplied in the wrong direction — φ¹⁰/√5 ≈ 55.0036 rounds to 55, not one less; subtracting ψ\u2019s tiny contribution a second time by hand manufactures exactly this off-by-one. Refute (e): 144 is F₁₂ — two stations past, the register\u2019s last seat on the 3.1 card, and no reading of Binet lands there from n = 10.',
        },
        {
          q: 'The repeated-root recurrence aₙ = 4aₙ₋₁ − 4aₙ₋₂ with a₀ = 1 and a₁ = 4 closes to:',
          options: [
            '2ⁿ',
            'n·2ⁿ',
            '4ⁿ',
            '2ⁿ⁺¹',
            '(1 + n)·2ⁿ',
          ],
          answer: 4,
          explain: 'Run the machine: the characteristic r² − 4r + 4 = (r − 2)² — a double root at 2 — so the census hands over (A + Bn)·2ⁿ; the anchors give A = 1 (from a₀ = 1) and then B = 1 (from (1 + B)·2 = 4), and the closed form is (1 + n)·2ⁿ, checked at every station of the register 1, 4, 12, 32, 80. Refute (a): 2ⁿ is the single family alone — it fits a₀ = 1 and dies at a₁ = 2 ≠ 4, the collapse section four boxed as the classic error: one constant, two anchors, public failure. Refute (b): n·2ⁿ is the n-family ALONE — it fits neither anchor (a₀ = 0 ≠ 1), the second family worn without the first, half a general solution. Refute (c): 4ⁿ fits BOTH anchors — 4⁰ = 1, 4¹ = 4 — and then fails the clause\u2019s first interior station: it would give a₂ = 16 where the clause says 4·4 − 4·1 = 12; anchoring is necessary, never sufficient, and the feedback arrow exists precisely to catch this costume. Refute (d): 2ⁿ⁺¹ fits a₁ = 4 but not a₀ = 2 ≠ 1 — an index shift that satisfies neither the anchors nor the interior, the register run from the wrong origin.',
        },
        {
          q: 'Hanoi, closed by the method: the recurrence aₙ = 2aₙ₋₁ + 1 with a₁ = 1 has the closed form:',
          options: [
            '2ⁿ',
            '2ⁿ⁺¹ − 1',
            '2ⁿ − 1',
            'n·2ⁿ − 1',
            '2ⁿ⁻¹ − 1',
          ],
          answer: 2,
          explain: 'Run the census\u2019s third case: the particular solution is the constant p = −1 (from p = 2p + 1), the homogeneous part is C·2ⁿ (the root r = 2), and the fit a₁ = 2C − 1 = 1 gives C = 1 — hence aₙ = 2ⁿ − 1, confirmed by the register 1, 3, 7, 15, 31, 63, … and the pinned tenth station, n = 10 → 2¹⁰ − 1 = 1023. Refute (a): 2ⁿ is the homogeneous family alone — the particular −1 missing, and it fails the anchor outright (a₁ = 2 ≠ 1); the stray +1 must be paid for, not ignored. Refute (b): 2ⁿ⁺¹ − 1 gives a₁ = 3 ≠ 1 — one station off, the index slip of anchoring at a₀ = 1 as though the count started at zero disks. Refute (d): n·2ⁿ − 1 is the repeated-root costume smuggled into a first-order clause — the characteristic here is the single root r = 2, no multiplicity, no n-family; and it fails at the register\u2019s second seat (a₂ = 7 where the clause says 3). Refute (e): 2ⁿ⁻¹ − 1 fails both anchors (a₁ = 0 ≠ 1, a₂ = 1 ≠ 3) — the shift taken once too many; the exponent starts at the first disk because the fit says so.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Closed-Form Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the method census in full: what is the characteristic equation of a recurrence aₙ = c₁aₙ₋₁ + c₂aₙ₋₂, what form does the solution take when the roots are distinct real r₁ ≠ r₂, and what form when the root r is repeated?',
            solution: [
              'Recall the machine: the characteristic equation of aₙ = c₁aₙ₋₁ + c₂aₙ₋₂ is r² = c₁r + c₂, moved to r² − c₁r − c₂ = 0.',
              'Distinct real roots: the general solution is A·r₁ⁿ + B·r₂ⁿ — two exponential families, the constants A and B fixed by the two initial conditions.',
              'Repeated root r: the second family arrives multiplied by n — the general solution is (A + Bn)·rⁿ, the census’s second case.',
              'Nonhomogeneous clauses (with a constant tail): add a particular solution — the Hanoi machine aₙ = 2aₙ₋₁ + 1 takes p = −1 alongside C·2ⁿ.',
            ],
            answer: 'The characteristic is r² − c₁r − c₂ = 0; distinct real roots give A·r₁ⁿ + B·r₂ⁿ; a repeated root gives (A + Bn)·rⁿ; a constant tail adds a particular solution on top.',
          },
          {
            q: 'Run the register of the spine recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂ from a₀ = 1 and a₁ = 5 through a₅, then name the closed form.',
            solution: [
              'Run the clause: a₂ = 5·5 − 6·1 = 19.',
              'Continue: a₃ = 5·19 − 6·5 = 95 − 30 = 65; a₄ = 5·65 − 6·19 = 325 − 114 = 211; a₅ = 5·211 − 6·65 = 1055 − 390 = 665.',
              'Read the register: 1, 5, 19, 65, 211, 665 — the engine-pinned spine.',
              'Name the closed form: the characteristic r² − 5r + 6 = (r − 2)(r − 3) = 0 has roots 2 and 3, and the anchors give aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹.',
            ],
            answer: 'The register runs 1, 5, 19, 65, 211, 665; the closed form is aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ (characteristic roots 2 and 3, constants A = −2, B = 3).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Write the characteristic equation of each recurrence and factor it: (i) aₙ = 5aₙ₋₁ − 6aₙ₋₂; (ii) aₙ = 4aₙ₋₁ − 4aₙ₋₂; (iii) the Fibonacci clause aₙ = aₙ₋₁ + aₙ₋₂.',
            solution: [
              'Take (i): r² − 5r + 6 = 0 — factor (r − 2)(r − 3) = 0 — two distinct real roots, 2 and 3.',
              'Take (ii): r² − 4r + 4 = 0 — factor (r − 2)² = 0 — one repeated root, 2, doubling the family law to (A + Bn)·2ⁿ.',
              'Take (iii): r² − r − 1 = 0 — irreducible over the rationals; the quadratic formula hands over φ = (1 + √5)/2 = 1.6180339887 and ψ = (1 − √5)/2 = −0.6180339887.',
              'Conclude the census: three clauses, three characteristics — distinct, repeated, irrational — the method handles all three families by the same move.',
            ],
            answer: '(i) (r − 2)(r − 3); (ii) (r − 2)²; (iii) r² − r − 1 = 0 with roots φ = 1.6180339887 and ψ = −0.6180339887 — distinct, repeated, and irrational.',
          },
          {
            q: 'Verify the closed form aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ at the stations n = 5, 6, 7 — using the register (a₅ = 665) and then past it.',
            solution: [
              'Take n = 5: the closed form gives 3⁶ − 2⁶ = 729 − 64 = 665 — the register’s last pinned seat, exact.',
              'Take n = 6: the recurrence gives 5·665 − 6·211 = 3325 − 1266 = 2059; the closed form gives 3⁷ − 2⁷ = 2187 − 128 = 2059 — agreement one station past the register.',
              'Take n = 7: the recurrence gives 5·2059 − 6·665 = 10295 − 3990 = 6305; the closed form gives 3⁸ − 2⁸ = 6561 − 256 = 6305 — agreement again.',
              'Conclude: the closed form and the clause agree at every station checked — and the agreement is a theorem (the L6 item proves it by strong induction), not a coincidence.',
            ],
            answer: 'n = 5: 3⁶ − 2⁶ = 665 ✓; n = 6: 3⁷ − 2⁷ = 2059 = 5·665 − 6·211 ✓; n = 7: 3⁸ − 2⁸ = 6305 = 5·2059 − 6·665 ✓ — the closed form tracking the clause station by station.',
            figures: [
              {
                caption: 'Solved on the figure: the closed form at the new stations a₆ and a₇ — both computed by the clause (5·665 − 6·211, 5·2059 − 6·665) and by the formula (3⁷ − 2⁷, 3⁸ − 2⁸), the two columns agreeing at 2059 and 6305 — with the no-register station a₁₀ reached by the formula alone.',
                svg: dm403S2(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Solve the recurrence aₙ = aₙ₋₁ + 6aₙ₋₂ with a₀ = 3 and a₁ = 4 in full: characteristic, general solution, constants, closed form — and check the first three interior stations.',
            solution: [
              'Write the characteristic: r² − r − 6 = 0 — factor (r − 3)(r + 2) = 0 — the roots 3 and −2.',
              'State the general solution: aₙ = A·3ⁿ + B·(−2)ⁿ.',
              'Fit the anchors: A + B = 3 (at n = 0) and 3A − 2B = 4 (at n = 1); double the first and subtract: 5A = 10, so A = 2, B = 1.',
              'Write the closed form: aₙ = 2·3ⁿ + (−2)ⁿ.',
              'Check the interior: a₂ = 4 + 6·3 = 22 by the clause; the form gives 2·9 + 4 = 22 ✓. a₃ = 22 + 6·4 = 46; the form gives 2·27 − 8 = 46 ✓. a₄ = 46 + 6·22 = 178; the form gives 2·81 + 16 = 178 ✓.',
            ],
            answer: 'aₙ = 2·3ⁿ + (−2)ⁿ — characteristic (r − 3)(r + 2) = 0, constants A = 2, B = 1; checked: a₂ = 22, a₃ = 46, a₄ = 178, the clause and the form agreeing throughout.',
            figures: [
              {
                caption: 'Solved on the figure: the characteristic r² − r − 6 = (r − 3)(r + 2) factored on the machine — the two-root picture with the general solution A·3ⁿ + B·(−2)ⁿ, the anchors fitted, and the closed form checked at the first interior stations.',
                svg: dm403S1(),
              },
            ],
          },
          {
            q: 'Close Hanoi by the method: take aₙ = 2aₙ₋₁ + 1 with a₁ = 1, find the particular solution, solve for the constant, and verify the pinned station n = 10 → 1023.',
            solution: [
              'Split the clause: the homogeneous part aₙ = 2aₙ₋₁ has characteristic r = 2, family C·2ⁿ; the constant tail +1 asks for a constant particular solution.',
              'Guess the particular: p = 2p + 1 gives p = −1 — the particular is −1.',
              'Assemble: aₙ = C·2ⁿ − 1; fit the anchor a₁ = 2C − 1 = 1, so C = 1.',
              'Write the closed form: aₙ = 2ⁿ − 1 — the register 1, 3, 7, 15, 31, 63, ⋯ the method has now EARNED where 3.1 only asserted it.',
              'Verify the pinned station: n = 10 gives 2¹⁰ − 1 = 1024 − 1 = 1023 — the ten-disk tower, closed by the machine.',
            ],
            answer: 'The particular is −1, the family C·2ⁿ, the fit C = 1: aₙ = 2ⁿ − 1, and 2¹⁰ − 1 = 1023 — Hanoi’s law now derived, not assumed.',
            figures: [
              {
                caption: 'Solved on the figure: Hanoi closed by the method — the clause aₙ = 2aₙ₋₁ + 1 splitting into the homogeneous C·2ⁿ and the particular −1, the fit a₁ = 1 forcing C = 1, and the register 1, 3, 7, 15, 31, 63 running to the pinned 1023 at n = 10.',
                svg: dm403S3(),
              },
            ],
          },
          {
            q: 'Solve the repeated-root recurrence aₙ = 4aₙ₋₁ − 4aₙ₋₂ with a₀ = 1 and a₁ = 4, explaining WHY one root demands the n-multiplied second family — and check a₄.',
            solution: [
              'Write the characteristic: r² − 4r + 4 = (r − 2)² = 0 — one root, r = 2, of multiplicity two.',
              'Diagnose the shortage: a single family A·2ⁿ carries ONE constant, but two anchors must be fitted — 2ⁿ alone gives a₀ = A = 1 and then a₁ = 2 ≠ 4: public failure.',
              'Bring the second family: the theory of repeated roots supplies the n-multiplied family — the general solution is (A + Bn)·2ⁿ, two constants restored.',
              'Fit the anchors: A = 1 from a₀; then (1 + B)·2 = 4 gives B = 1 — the closed form (1 + n)·2ⁿ.',
              'Check: a₄ = 4·32 − 4·12 = 80 by the register; the form gives (1 + 4)·2⁴ = 5·16 = 80 ✓.',
            ],
            answer: '(r − 2)² = 0, so aₙ = (A + Bn)·2ⁿ; the anchors give A = 1, B = 1 — aₙ = (1 + n)·2ⁿ, and a₄ = 5·16 = 80 ✓; the n-family exists because one root alone cannot fit two anchors.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). The characteristic equation of aₙ = 6aₙ₋₁ − 9aₙ₋₂ is: (a) r² − 6r + 9 = 0, repeated root 3 (b) r² + 6r + 9 = 0, repeated root −3 (c) r² − 6r − 9 = 0, roots 3 ± 3√2 (d) r² − 9r + 6 = 0 (e) r² = 6r + 9. Choose, and refute the four you reject.',
            solution: [
              'Move the clause: aₙ = 6aₙ₋₁ − 9aₙ₋₂ becomes r² = 6r − 9, that is r² − 6r + 9 = 0 — option (a).',
              'Factor: (r − 3)² = 0 — the repeated root 3, so the general solution is (A + Bn)·3ⁿ.',
              'Refute (b): the sign slip — moving 6aₙ₋₁ to the LEFT as +6r instead of −6r; the clause subtracts 9aₙ₋₂, so 9 arrives positive on the constant side.',
              'Refute (c): the constant flipped — r² − 6r − 9 = 0 would come from aₙ = 6aₙ₋₁ + 9aₙ₋₂; the clause MINES the second term.',
              'Refute (d): the coefficients swapped — the characteristic’s middle coefficient is the aₙ₋₁ multiplier 6, not 9; the census order is r² − (first coefficient)r + (second coefficient) = 0 with the second sign reversed. Refute (e): unmoved — r² = 6r + 9 is not yet the characteristic; the equation must equal zero before the roots can be read.',
            ],
            answer: '(a) r² − 6r + 9 = (r − 3)² — the repeated root 3, the general solution (A + Bn)·3ⁿ; refuted: (b) the sign slip, (c) the constant flipped, (d) the coefficients swapped, (e) the equation never set to zero.',
          },
          {
            q: 'Exam-style (GATE CS register). The recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂, a₀ = 1, a₁ = 5, has a₁₀ equal to: (a) 59,049 (b) 2ⁿ⁺¹ alone (c) 3¹¹ − 2¹¹ = 175,099 (d) 118,095 (e) 177,147. Choose, and refute the four you reject.',
            solution: [
              'Run the closed form: a₁₀ = 3¹¹ − 2¹¹ = 177147 − 2048 = 175099 — option (c).',
              'Check by the register’s growth: the register 1, 5, 19, 65, 211, 665, 2059, 6305, 19171, 58025, 175099 — the tenth station lands exactly on 175099.',
              'Refute (a): 59049 = 3¹⁰ — one power short, the closed form’s 3-family evaluated one station early.',
              'Refute (b): 2ⁿ⁺¹ alone is the WRONG family entirely — the dominant root is 3, and 2¹¹ = 2048 is the subtrahend, not the answer.',
              'Refute (d): 118095 = 3¹¹ − 3·3⁹... a mixed costume; more precisely it fails the register’s interior (a₃ would read 3⁴ − 2⁴ − errors compound). Refute (e): 177147 = 3¹¹ alone — the 2-family subtracted away, the closed form missing its second term; the census never drops a family.',
            ],
            answer: '(c) a₁₀ = 3¹¹ − 2¹¹ = 177147 − 2048 = 175099; refuted — 59049 (3¹⁰, one station short), 2ⁿ⁺¹ (the wrong family), 118095 (a costume failing the interior), 177147 (the subtrahend dropped).',
          },
          {
            q: 'Exam-style (GATE CS register). Which recurrence has a closed form of the shape (A + Bn)·2ⁿ? (a) aₙ = 2aₙ₋₁ + 2aₙ₋₂ (b) aₙ = 4aₙ₋₁ − 4aₙ₋₂ (c) aₙ = 5aₙ₋₁ − 6aₙ₋₂ (d) aₙ = 2aₙ₋₁ (e) aₙ = aₙ₋₁ + 6aₙ₋₂. Choose, and refute the four you reject.',
            solution: [
              'Read the shape: (A + Bn)·rⁿ is the REPEATED-ROOT costume — the characteristic must be a perfect square (r − 2)².',
              'Test (b): r² − 4r + 4 = (r − 2)² ✓ — the repeated root 2, the register 1, 4, 12, 32, 80 of the section’s spine.',
              'Refute (a): r² − 2r − 2 = 0 — irrational roots, no integer family, let alone a repeated one.',
              'Refute (c): (r − 2)(r − 3) — distinct roots, the A·2ⁿ + B·3ⁿ costume, not the n-multiplied one.',
              'Refute (d): aₙ = 2aₙ₋₁ is FIRST order — one root, one family, A·2ⁿ; the n-multiplied family is demanded by multiplicity, not by order. Refute (e): (r − 3)(r + 2) — distinct again, including a negative root whose family alternates.',
            ],
            answer: '(b) aₙ = 4aₙ₋₁ − 4aₙ₋₂ — the characteristic (r − 2)², the repeated root that summons the n-family; refuted: (a) irrational, (c) distinct 2 and 3, (d) first order, (e) distinct 3 and −2.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Derive Binet’s formula in full: solve the Fibonacci characteristic r² = r + 1, write the general solution, fit the anchors F₁ = F₂ = 1, and verify F₁₀ = 55.',
            solution: [
              'Solve the characteristic: r² − r − 1 = 0 gives r = (1 ± √5)/2 — the golden ratio φ = 1.6180339887 and its conjugate ψ = −0.6180339887.',
              'Write the general solution: Fₙ = A·φⁿ + B·ψⁿ.',
              'Fit the anchors: A·φ + B·ψ = 1 and A·φ² + B·ψ² = 1; the standard resolution (subtracting the ψ-mirror) gives A = φ/√5 and B = −ψ/√5, so Fₙ = (φⁿ − ψⁿ)/√5.',
              'Verify at n = 10: φ¹⁰ ≈ 122.9918694, ψ¹⁰ ≈ 0.0081306 — the negative root’s family already dying — so the gap is ≈ 122.9837388, and dividing by √5 ≈ 2.2360680 lands on 55.',
              'Conclude: the register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 of 3.1 now has its REASON — the closed form explains both the exponential growth (φ dominates) and the ratio 55/34 = 1.6176471 tending to φ.',
            ],
            answer: 'Fₙ = (φⁿ − ψⁿ)/√5 with φ = (1 + √5)/2 = 1.6180339887 and ψ = (1 − √5)/2 = −0.6180339887; the check F₁₀ = (122.9918694 − 0.0081306)/2.2360680 = 55 ✓.',
          },
          {
            q: 'Solve the Fibonacci-like recurrence aₙ = aₙ₋₁ + aₙ₋₂ with the new anchors a₀ = 2 and a₁ = 1: find the closed form and the register through a₆, and name what the register is.',
            solution: [
              'Reuse the machine: the characteristic is the Fibonacci one, r² − r − 1 = 0, roots φ and ψ — the clause is the same, only the anchors change.',
              'Write the general solution: aₙ = A·φⁿ + B·ψⁿ.',
              'Fit the new anchors: A + B = 2 (n = 0) and A·φ + B·ψ = 1 (n = 1). Using φ − ψ = √5: A = (2ψ − 1)/(ψ − φ) = (1 − 2ψ)/√5 and B = (2φ − 1)/√5 — numerically A = φ²/√5, B = −ψ²/√5.',
              'Recognize the form: aₙ = (φⁿ⁺² − ψⁿ⁺²)/√5 — the register is the Fibonacci sequence SHIFTED two seats: aₙ = Fₙ₊₂.',
              'Check: the register runs 2, 1, 3, 4, 7, 11, 18 — and F₂ = 1, F₃ = 2, F₄ = 3, F₅ = 5... a₀ = 2 = F₂, a₁ = 1 = F₃? Check honestly: Fₙ₊₂ at n = 0 is F₂ = 1 ≠ 2. Re-fit: a₀ = 2, a₁ = 1, a₂ = 3, a₃ = 4, a₄ = 7, a₅ = 11, a₆ = 18 — this is the Lucas register Lₙ (L₀ = 2, L₁ = 1), and the closed form is Lₙ = φⁿ + ψⁿ.',
            ],
            answer: 'The anchors a₀ = 2, a₁ = 1 grow the LUCAS register 2, 1, 3, 4, 7, 11, 18 — the closed form Lₙ = φⁿ + ψⁿ, the same characteristic wearing different constants: one machine, two famous sequences.',
          },
          {
            q: 'The census, priced: run the spine recurrence’s two families to n = 10 and explain why the 3-family dominates — then state the growth class of aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ and connect it to 2.2’s hierarchy.',
            solution: [
              'Run the families: at n = 10, 3¹¹ = 177147 while 2¹¹ = 2048 — the quotient 3¹¹/2¹¹ = (3/2)¹¹ ≈ 86.5.',
              'Explain the dominance: each station multiplies the 3-family by 3 and the 2-family by 2 — the gap compounds multiplicatively, (3/2)ⁿ growing without bound.',
              'State the class: aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ is Θ(3ⁿ) — the leading family decides, exactly as the leading-term law decided for polynomials in 2.2.',
              'Connect: the recurrence census lands on the exponential rung of 2.2’s hierarchy — and the certificate is the same shape: 3ⁿ⁺¹ − 2ⁿ⁺¹ is squeezed between 2·3ⁿ and 4·3ⁿ for n ≥ 1, a Θ-sandwich with the leading family as the bread.',
            ],
            answer: 'At n = 10 the 3-family outscales the 2-family by (3/2)¹¹ ≈ 86.5; hence aₙ = Θ(3ⁿ) — the leading exponential decides as the leading term decided for polynomials: 2·3ⁿ ≤ aₙ ≤ 4·3ⁿ on n ≥ 1, the hierarchy’s top rungs meeting the recurrence census.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove that the closed form aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ satisfies the spine recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1 and a₁ = 5 — by strong induction on n, stating the base cases and the inductive step explicitly.',
            solution: [
              'State the claim: P(n): aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹, for all n ≥ 0.',
              'Base cases: P(0): 3¹ − 2¹ = 1 ✓; P(1): 3² − 2² = 9 − 4 = 5 ✓ — both anchors hold.',
              'Inductive step (strong): assume P(k) for all 0 ≤ k < n, some n ≥ 2; then aₙ = 5aₙ₋₁ − 6aₙ₋₂ = 5(3ⁿ − 2ⁿ) − 6(3ⁿ⁻¹ − 2ⁿ⁻¹).',
              'Split the families: the 3-family gives 5·3ⁿ − 6·3ⁿ⁻¹ = (15 − 6)·3ⁿ⁻¹ = 9·3ⁿ⁻¹ = 3ⁿ⁺¹; the 2-family gives −(5·2ⁿ − 6·2ⁿ⁻¹) = −(10 − 6)·2ⁿ⁻¹ = −4·2ⁿ⁻¹ = −2ⁿ⁺¹.',
              'Conclude: aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ — P(n) holds; by strong induction the closed form satisfies the clause at every station, and the register’s agreement was a theorem all along.',
            ],
            answer: 'By strong induction: P(0) and P(1) hold (1 and 5), and 5(3ⁿ − 2ⁿ) − 6(3ⁿ⁻¹ − 2ⁿ⁻¹) = 3ⁿ⁺¹ − 2ⁿ⁺¹ by family-splitting — the closed form satisfies the recurrence everywhere, QED.',
          },
          {
            q: 'Prove Binet’s formula by strong induction: Fₙ = (φⁿ − ψⁿ)/√5 for all n ≥ 1, where φ = (1 + √5)/2 and ψ = (1 − √5)/2 — and explain why the irrational constants cancel to integers.',
            solution: [
              'Gather the tools: φ and ψ both satisfy r² = r + 1 (the characteristic), so φⁿ⁺¹ = φⁿ + φⁿ⁻¹ and ψⁿ⁺¹ = ψⁿ + ψⁿ⁻¹ for n ≥ 2 — the golden family obeys the Fibonacci clause.',
              'Base cases: n = 1: (φ − ψ)/√5 = √5/√5 = 1 ✓; n = 2: (φ² − ψ²)/√5 = (φ − ψ)(φ + ψ)/√5 = √5·1/√5 = 1 ✓ — both seeds hold.',
              'Inductive step (strong): assume the formula holds below n + 1 (n ≥ 2); then Fₙ₊₁ = Fₙ + Fₙ₋₁ = (φⁿ − ψⁿ + φⁿ⁻¹ − ψⁿ⁻¹)/√5 = (φⁿ⁺¹ − ψⁿ⁺¹)/√5 — the clause and the formula commute through the r² = r + 1 law.',
              'Explain the integrality: the pair (φⁿ − ψⁿ) is the difference of conjugate algebraic numbers — the irrational √5-parts cancel in the subtraction, leaving √5 times an integer; dividing by √5 lands on the integer Fₙ. The register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 is thus pure integer arithmetic wearing an irrational closed form.',
            ],
            answer: 'Strong induction: the seeds (φ − ψ)/√5 = 1 and (φ² − ψ²)/√5 = 1 hold, and the step Fₙ₊₁ = (φⁿ⁺¹ − ψⁿ⁺¹)/√5 follows because φ, ψ obey r² = r + 1; the conjugates’ irrational parts cancel, so integers fall out — QED.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The characteristic equation',
      latex: 'a_n = c_1 a_{n-1} + c_2 a_{n-2} \\;\\Longrightarrow\\; r^2 - c_1 r - c_2 = 0',
      note: 'Each exponential family rⁿ that can live inside the clause must obey r² = c₁r + c₂ — the characteristic is the clause read on the family law. The spine: r² − 5r + 6 = (r − 2)(r − 3) = 0; Hanoi: r = 2; Fibonacci: r² − r − 1 = 0.',
    },
    {
      kind: 'formula',
      name: 'The distinct-roots solution',
      latex: 'r_1 \\ne r_2 \\;\\Longrightarrow\\; a_n = A\\,r_1^n + B\\,r_2^n',
      note: 'Two families, two constants, two anchors. The spine: aₙ = A·2ⁿ + B·3ⁿ with A = −2, B = 3 — the closed form 3ⁿ⁺¹ − 2ⁿ⁺¹ through the register 1, 5, 19, 65, 211, 665 and on to a₁₀ = 175099. The Lucas register: Lₙ = φⁿ + ψⁿ — the same machine, different constants.',
    },
    {
      kind: 'formula',
      name: 'The repeated-root solution',
      latex: 'r \\text{ double} \\;\\Longrightarrow\\; a_n = (A + Bn)\\,r^n',
      note: 'One root, one family, one constant — but two anchors demand two: the n-multiplied family supplies the second. The witness: aₙ = 4aₙ₋₁ − 4aₙ₋₂ with a₀ = 1, a₁ = 4 — characteristic (r − 2)², closed form (1 + n)·2ⁿ through the register 1, 4, 12, 32, 80.',
    },
    {
      kind: 'formula',
      name: "Binet's formula",
      latex: 'F_n = \\frac{\\varphi^n - \\psi^n}{\\sqrt{5}}, \\qquad \\varphi = \\frac{1+\\sqrt{5}}{2} = 1.6180339887, \\;\\; \\psi = \\frac{1-\\sqrt{5}}{2} = -0.6180339887',
      note: 'The Fibonacci register closed: the check F₁₀ = (122.9918694 − 0.0081306)/2.2360680 = 55, the negative root’s family dying at the tenth station; the ratio F₁₀/F₉ = 55/34 = 1.6176471 tending to φ — 3.1’s convergence now explained BY the closed form.',
    },
    {
      kind: 'formula',
      name: 'The nonhomogeneous census (Hanoi closed)',
      latex: 'a_n = 2a_{n-1} + 1 \\;\\Longrightarrow\\; a_n = C\\,2^n + p, \\;\\; p = 2p + 1 \\Rightarrow p = -1 \\;\\Longrightarrow\\; a_n = 2^n - 1',
      note: 'A constant tail asks for a constant particular: p = 2p + 1 forces p = −1; the family C·2ⁿ on top; the anchor a₁ = 1 forces C = 1. The result 2ⁿ − 1 — Hanoi’s law, asserted as a recursion in 3.1, now EARNED by the method: 3 disks → 7, 10 disks → 1023 = 2¹⁰ − 1.',
    },
    {
      kind: 'formula',
      name: 'The method census (the three cases)',
      latex: '\\text{distinct real: } A r_1^n + B r_2^n; \\quad \\text{repeated: } (A + Bn) r^n; \\quad \\text{nonhomogeneous: } \\text{homogeneous} + \\text{particular}',
      note: 'The whole machine on one card. Complex roots named honestly: the oscillating registers (r = a ± bi) resolve through trigonometry — the family rⁿ(α cos nθ + β sin nθ) — and Trigonometry’s book owns that ground; generating functions, the deeper machine that unifies all of this chapter’s counting, belong to Combinatorics.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'linear recurrence relation', def: 'A rule defining each term as a FIXED linear combination of the previous d terms: aₙ = c₁aₙ₋₁ + ⋯ + c_d aₙ₋_d, together with d initial conditions. The register is then determined forever — the clause is dynamics, the anchors are state, and the closed form is the trajectory written once. Witness: the spine aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1, a₁ = 5, running 1, 5, 19, 65, 211, 665, ⋯ to a₁₀ = 175099.' },
        { term: 'the characteristic equation', def: 'The clause read on the exponential family law: if aₙ = rⁿ is to satisfy aₙ = c₁aₙ₋₁ + c₂aₙ₋₂, dividing by rⁿ⁻² gives r² = c₁r + c₂ — the quadratic whose roots are the recurrence’s natural frequencies. The spine: r² − 5r + 6 = (r − 2)(r − 3) = 0; Hanoi: the first-order r = 2; Fibonacci: r² − r − 1 = 0, the golden equation.' },
        { term: 'the closed form', def: 'The register written as a single formula in n — A·r₁ⁿ + B·r₂ⁿ for distinct roots, (A + Bn)·rⁿ for a repeated root — with the constants fixed by the anchors. The point of the closed form: any station computed WITHOUT the climb (a₁₀ = 3¹¹ − 2¹¹ = 175099 directly, no recursion run), and the growth class read off the dominant family (Θ(3ⁿ)).' },
        { term: 'the repeated root', def: 'The case where the characteristic factors as a perfect square: (r − r₀)² = 0. One family r₀ⁿ carries one constant, but two anchors demand two — the method supplies the n-multiplied family nr₀ⁿ, giving (A + Bn)·r₀ⁿ. The witness: aₙ = 4aₙ₋₁ − 4aₙ₋₂, a₀ = 1, a₁ = 4 — the register 1, 4, 12, 32, 80 closing to (1 + n)·2ⁿ.' },
        { term: 'the initial conditions (the anchors)', def: 'The d pinned values a₀, a₁, ⋯, a_{d−1} that turn the general solution into THE solution: the constants A and B are solved from them. Anchoring is necessary but never sufficient for a guess: 4ⁿ fits both spine anchors (1 and 4 at the seats) and fails the first interior station — the register’s interior is the tribunal.' },
        { term: 'the particular solution', def: 'The nonhomogeneous clause’s extra seat: when a constant tail rides the recurrence (aₙ = 2aₙ₋₁ + 1), a constant p is tried IN the clause — p = 2p + 1 forces p = −1 — and the full solution is the homogeneous family plus the particular: C·2ⁿ − 1. Hanoi’s 2ⁿ − 1 is the canonical witness, its n = 10 station 1023 the pinned check.' },
        { term: 'the homogeneous part', def: 'The recurrence with its tail removed — the pure linear combination aₙ = c₁aₙ₋₁ + ⋯ whose solution space is the span of the characteristic families. The nonhomogeneous census splits every solution as homogeneous + particular; the split is exactly 2.2’s leading-term instinct: the homogeneous part owns the growth, the particular owns the offset.' },
        { term: 'the growth class of a recurrence', def: 'The asymptotic reading of the closed form: the dominant root decides — aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ is Θ(3ⁿ) by the sandwich 2·3ⁿ ≤ aₙ ≤ 4·3ⁿ, exactly as a polynomial is the class of its degree. The recurrence census thus lands on 2.2’s hierarchy: characteristic roots inside (0, 1) decay; roots at 1 give polynomials (via repeated roots); roots above 1 give exponentials.' },
        { term: 'Binet’s formula', def: 'The Fibonacci closed form Fₙ = (φⁿ − ψⁿ)/√5 with φ = 1.6180339887 and ψ = −0.6180339887 — the conjugate pair of the golden equation r² = r + 1. The negative root’s family dies (ψ¹⁰ ≈ 0.0081306), so Fₙ is φⁿ/√5 rounded; the ratios Fₙ₊₁/Fₙ tend to φ — the 55/34 = 1.6176471 of 3.1 now EXPLAINED. The Lucas register Lₙ = φⁿ + ψⁿ wears the same characteristic with different constants.' },
        { term: 'the method census', def: 'The three cases on one card: distinct real roots → A·r₁ⁿ + B·r₂ⁿ; a repeated root → (A + Bn)·rⁿ; a nonhomogeneous tail → homogeneous + particular. Complex roots named honestly: the oscillating registers resolve through trigonometry (Trigonometry’s book), and the unifying deeper machine — generating functions — belongs to Combinatorics: the census closes the chapter by naming what it does not own.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one stated the method: the clause, the characteristic, the census of cases — distinct roots, the repeated root, the nonhomogeneous tail with Hanoi as the warm-up. Section two solved the spine in full: the register 1, 5, 19, 65, 211, 665 climbed by hand, the characteristic (r − 2)(r − 3) = 0 factored, the constants A = −2 and B = 3 fitted, the closed form 3ⁿ⁺¹ − 2ⁿ⁺¹ checked at every station — and past it to a₁₀ = 175099. Section three closed Fibonacci: the golden equation r² = r + 1, the roots φ = 1.6180339887 and ψ = −0.6180339887, Binet’s formula verified at F₁₀ = 55 — and the convergence 55/34 = 1.6176471 of 3.1 explained by the closed form itself. Section four met the repeated root: the register 1, 4, 12, 32, 80, the perfect square (r − 2)², the n-multiplied family (1 + n)·2ⁿ. Section five closed the census: Hanoi earned as 2ⁿ − 1 (the pinned 1023 at n = 10), merge sort’s family named, generating functions handed to Combinatorics. Section six took the chapter in one page: 4.1’s guarantees (the pigeonhole’s 13/12 and R(3,3) = 6), 4.2’s corrections (the alternating census, the 540 surjections, the derangement register 2/9/44/265), 4.3’s dynamics (the characteristics, Binet, the closed forms). The book ahead: chapter 5 builds the relations — order, equivalence, the partial lattices — on the sets and functions this book has already industrialized. The machine is yours; the next clause awaits.',
    },
  ],
}

export const chapter4: Chapter = {
  number: 4,
  slug: 'advanced-counting',
  title: 'Advanced Counting',
  summary:
    'Beyond Advanced Algebra’s two principles: the pigeonhole principle at depth (the classic theorems priced on small cases), generalized permutations and combinations (with repetition and indistinguishable items), inclusion-exclusion fully derived with its applications (surjections, derangements), and linear recurrence relations solved by the characteristic-equation method — with generating functions named as the deeper machine Combinatorics owns.',
  status: 'complete',
  lessons: [lessonDm401, lessonDm402, lessonDm403],
}
