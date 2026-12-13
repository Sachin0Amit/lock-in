import type { Lesson } from '../../../src/data/library/types'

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
  parts.push(dm401Txt(380, 342, 'the placement is a function from objects to boxes — 1.3’s ground; the proof is one contradiction — 1.4’s engine; and the statute never says WHICH box, WHICH pair — only that the collision exists', 10.5, dm401c.ink, 'middle'))
  parts.push(dm401Txt(380, 358, 'the room-sized census: 367 = 366 + 1 — 365 common days plus February 29, the leap day earning its own box; three socks of three colours dodge, the fourth cannot', 10.5, dm401c.tealInk, 'middle'))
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
    parts.push(dm401Txt(470, r.top + 30, '3 — below the ceiling', 8.5, dm401c.mid, 'start'))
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
  parts.push(dm401Txt(380, 462, 'the law is the average made honest: 13 cards over 4 suits average 3.25, and a box holding a whole number of cards meets the ceiling — the guarantee is the CEILING of the average, never the floor', 10.5, dm401c.ink, 'middle'))
  parts.push(dm401Txt(380, 478, 'the hinge of section four is here already: five edges into two colour boxes force three of one colour — the same law with k = 2, n = 2, the argument that closes Ramsey R(3,3) = 6', 10.5, dm401c.tealInk, 'middle'))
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
  parts.push(dm401Txt(380, 440, 'the writes are unique — strip the factors of 2 and an odd number must remain (unique factorization, Advanced Algebra’s ground); {5, 6, 7, 8} writes odd parts 5, 3, 7, 1 — four numbers, four different boxes, the dodge at its ceiling', 10.5, dm401c.tealInk, 'middle'))
  return dm401Svg(760, 456, title, desc, parts)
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
  parts.push(dm401Txt(380, 344, 'THE ARGUMENT: 5 points into 4 quadrants → two share one → both lie in a side-1/2 square → their distance ≤ its diagonal √2/2 = 0.7071068', 10.5, dm401c.ink, 'middle', '700'))
  parts.push(dm401Txt(380, 362, 'existence only — WHICH pair is never named; this configuration measures 0.4, comfortably inside the ceiling', 10, dm401c.tealInk, 'middle'))
  // footnotes
  parts.push(dm401Txt(380, 388, 'the quadrant cut is the DEPTH move: the boxes are designed, not given — the principle never names your boxes for you, and half the craft is choosing them', 10.5, dm401c.ink, 'middle'))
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
  parts.push(dm401Txt(380, 386, 'the pin engine checked every 2-colouring of K₆ — 2¹⁵ = 32768 — and every one holds a monochromatic triangle; K₅ has 2¹⁰ = 1024 colourings and the pentagon among them escapes', 10.5, dm401c.ink, 'middle'))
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
  parts.push(dm401Txt(380, 362, 'the complement method: P(shared) = 1 − P(no shared); the product falls as each new person must dodge every earlier birthday — 365, 364, ⋯, 343 at n = 23', 10.5, dm401c.ink, 'middle'))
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
  parts.push(dm401Txt(380, 382, 'read the census top to bottom: the guarantee column (13 people, 4 socks, 367 people, 13 cards, any n + 1 numbers, 5 points, 6 people) and the likelihood register (the birthday chips) — two genres of answer: CERTAINTY and PROBABILITY', 10.5, dm401c.ink, 'middle'))
  parts.push(dm401Txt(380, 398, 'the birthday census is the one witness that is not a guarantee — 23 people make the shared birthday better-than-even (0.5072972), never certain; 367 people are the certainty', 10.5, dm401c.tealInk, 'middle'))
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
