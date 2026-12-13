import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm106 seat:     */
/* green-ink / teal / amber family, the discrete-census hues; every    */
/* hex pinned by the master plan's seat law, the cross-seat collision */
/* law honored — dm106c / f106, never a bare dm / fdm)                */
/* ------------------------------------------------------------------ */
const dm106c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the grid frames
  teal: '#0d9488', // vivid teal — filled cells, census dots, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, witnesses, highlighted pairs
  red: '#dc2626', // vivid red — warnings, verdicts, traps
  panel: '#fef3c7', // amber tinted panel
  panel2: '#ffedd5', // orange tinted panel
  sep: '#fcd34d', // amber-300 separators, band fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f106 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm106 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; NO bare < in text content — use &lt; or reword; the halo    */
/* variant strokes white BEHIND the glyph via paint-order, never       */
/* white fill + white stroke on the same text)                         */
/* ------------------------------------------------------------------ */
const dm106Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm106c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f106}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm106Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm106c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f106}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm106c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm106Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm106c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm106Dot = (x: number, y: number, color = dm106c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm106Circ = (cx: number, cy: number, r: number, color = dm106c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm106Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm106Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm106Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm106c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm106Line(sx, sy, ex, ey, color, w, dash) + dm106Head(x2, y2, ux, uy, color) +
    (both ? dm106Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const dm106Badge = (x: number, y: number, s: string, ring = dm106c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm106c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f106}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm106Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the product grid: the 3 × 2 grid of {1,2,3} ×     */
/* {x,y} with all six (a,b) labels, the pinned witnesses (1,x) and     */
/* (3,y) ringed, and the census |A × B| = 6 = 3·2 as chips             */
/* ------------------------------------------------------------------ */
const dm106F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE PRODUCT GRID — {1,2,3} × {x,y}: SIX ADDRESSES, ONE CENSUS', 13, dm106c.ink, 'middle', '700'))
  const AS = [1, 2, 3]
  const BS = ['x', 'y']
  const x0 = 236, y0 = 118, cw = 148, ch = 94
  // axis names
  parts.push(dm106Txt(x0 + cw, 68, 'B — the second coordinate', 10.5, dm106c.mid, 'middle', '700'))
  parts.push(dm106Txt(x0 - 18, 68, 'A — the first', 10.5, dm106c.mid, 'end', '700'))
  // frame + faint separators
  parts.push(dm106Rect(x0, y0, cw * 2, ch * 3, dm106c.paper, 1, dm106c.green, 2.4))
  parts.push(dm106Line(x0 + cw, y0, x0 + cw, y0 + ch * 3, dm106c.faint, 1.4))
  for (let i = 1; i < 3; i++) parts.push(dm106Line(x0, y0 + ch * i, x0 + cw * 2, y0 + ch * i, dm106c.faint, 1.4))
  // column headers
  for (let j = 0; j < 2; j++) parts.push(dm106Txt(x0 + cw * j + cw / 2, y0 - 16, `b = ${BS[j]}`, 12, dm106c.mid, 'middle', '700'))
  // the six cells
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 2; j++) {
      const cx = x0 + cw * j + cw / 2, cy = y0 + ch * i + ch / 2
      const pinned = (i === 0 && j === 0) || (i === 2 && j === 1)
      parts.push(dm106Dot(cx - 46, cy, pinned ? dm106c.orange : dm106c.teal, pinned ? 7.5 : 6.5))
      if (pinned) parts.push(dm106Circ(cx - 46, cy, 12.5, dm106c.amber, 2.2))
      parts.push(dm106Txt(cx - 28, cy + 5, `(${AS[i]},${BS[j]})`, 14.5, pinned ? dm106c.red : dm106c.ink, 'start', '700'))
    }
    parts.push(dm106Txt(x0 - 14, y0 + ch * i + ch / 2 + 4, `a = ${AS[i]}`, 12, dm106c.mid, 'end', '700'))
  }
  // census panel
  parts.push(dm106Txt(648, 150, '|A × B| = 6 = 3·2', 15, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(648, 176, '3 choices of the first coordinate', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(648, 193, '× 2 choices of the second', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(648, 218, 'one cell per pair — the grid IS the census', 10.5, dm106c.tealInk, 'middle', '700'))
  const chips: Array<[number, string, string]> = [[548, '3', dm106c.teal], [608, '2', dm106c.teal], [668, '6', dm106c.orange]]
  for (const [cxx, s, col] of chips) parts.push(dm106Rect(cxx - 20, 238, 40, 30, col, 0.22, dm106c.tealInk, 1.4))
  for (const [cxx, s] of chips) parts.push(dm106Txt(cxx, 258, s, 13, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(578, 258, '×', 13, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(638, 258, '=', 13, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(648, 292, 'the multiplication principle', 10.5, dm106c.mid, 'middle', '600'))
  parts.push(dm106Txt(648, 326, 'the roster holds (1, x) and (3, y) —', 10, dm106c.ink, 'middle'))
  parts.push(dm106Txt(648, 342, 'engine-pinned members of the six', 10, dm106c.ink, 'middle'))
  // footnotes
  parts.push(dm106Txt(380, 424, 'each cell is ONE ordered pair — the first coordinate names the row (a from A), the second names the column (b from B)', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 440, 'the census is a multiplication: 3 rows × 2 columns = 6 cells — |A × B| = 6 = 3·2, the multiplication principle at witness scale', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 456, 'order is the message: the roster holds (1, x) and (3, y); it does NOT hold (x, 1) — the pair (1, x) ≠ (x, 1)', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 470, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the square grid A × A on {0,1,2}: nine cells,      */
/* the diagonal 3 tinted, the 6 off-diagonal ringed, the census       */
/* 3 + 6 = 9 = 3²                                                     */
/* ------------------------------------------------------------------ */
const dm106F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE SQUARE GRID — A × A ON {0,1,2}: NINE CELLS, DIAGONAL 3, RINGED 6', 13, dm106c.ink, 'middle', '700'))
  const V = [0, 1, 2]
  const x0 = 150, y0 = 108, cw = 132, ch = 88
  parts.push(dm106Txt(x0 + cw * 1.5, 66, 'the second coordinate', 10.5, dm106c.mid, 'middle', '700'))
  for (let j = 0; j < 3; j++) parts.push(dm106Txt(x0 + cw * j + cw / 2, y0 - 14, `b = ${V[j]}`, 11.5, dm106c.mid, 'middle', '700'))
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const cx = x0 + cw * j + cw / 2, cy = y0 + ch * i + ch / 2
      if (i === j) {
        parts.push(dm106Rect(cx - cw / 2 + 3, cy - ch / 2 + 3, cw - 6, ch - 6, dm106c.panel, 0.85, dm106c.sep, 1.4))
        parts.push(dm106Txt(cx, cy + 5, `(${V[i]},${V[j]})`, 14, dm106c.ink, 'middle', '700'))
      } else {
        parts.push(dm106Rect(cx - cw / 2 + 3, cy - ch / 2 + 3, cw - 6, ch - 6, dm106c.paper, 1, dm106c.faint, 1))
        parts.push(dm106Circ(cx, cy, 37, dm106c.red, 2.2, '6 5'))
        parts.push(dm106Txt(cx, cy + 5, `(${V[i]},${V[j]})`, 14, dm106c.ink, 'middle', '700'))
      }
    }
    parts.push(dm106Txt(x0 - 12, y0 + ch * i + ch / 2 + 4, `a = ${V[i]}`, 11.5, dm106c.mid, 'end', '700'))
  }
  // right-hand annotations
  parts.push(dm106Txt(656, 138, 'THE DIAGONAL — 3', 11.5, dm106c.amber, 'middle', '700'))
  parts.push(dm106Txt(656, 157, '(0,0), (1,1), (2,2)', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(656, 173, 'first = second — the identity', 10, dm106c.tealInk, 'middle'))
  parts.push(dm106Txt(656, 212, 'THE RINGED SIX — 6', 11.5, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(656, 231, 'a ≠ b: distinct elements', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(656, 248, '3 × 2 = 6 = 3·2 ordered pairs', 10.5, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(656, 288, '|A × A| = 9 = 3²', 13, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(656, 308, 'the square census', 10.5, dm106c.mid, 'middle'))
  parts.push(dm106Txt(656, 340, '3 + 6 = 9 — the split', 10.5, dm106c.tealInk, 'middle', '700'))
  parts.push(dm106Txt(656, 356, 'is structural, not lucky', 10.5, dm106c.tealInk, 'middle', '700'))
  // footnotes
  parts.push(dm106Txt(380, 424, 'the diagonal three — (0,0), (1,1), (2,2) — are the ordered pairs whose coordinates match: section three names this the IDENTITY relation, one pair per element', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 440, 'the ringed six are the ordered pairs of DISTINCT elements: 3 choices for the first coordinate, then 2 for the second — 6 = 3·2 again', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 456, '3 + 6 = 9 = 3² — the square grid is the census of A × A, and both halves of the split are structural', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 470, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the order law against the set law: (1,2) ≠ (2,1)  */
/* as two different grid dots on the left; {1,2} = {2,1} as one       */
/* blob on the right                                                  */
/* ------------------------------------------------------------------ */
const dm106F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE ORDER LAW AGAINST THE SET LAW — TWO DOTS VERSUS ONE BLOB', 13, dm106c.ink, 'middle', '700'))
  // left panel: ordered pairs
  parts.push(dm106Rect(44, 46, 336, 268, dm106c.panel, 0.5, dm106c.sep, 1.4))
  parts.push(dm106Txt(212, 68, 'ORDERED PAIRS — the grid keeps them apart', 11.5, dm106c.tealInk, 'middle', '700'))
  const x0 = 118, y0 = 100, cw = 96, ch = 78
  for (let j = 0; j < 2; j++) parts.push(dm106Txt(x0 + cw * j + cw / 2, y0 - 8, `a = ${j + 1}`, 10.5, dm106c.mid, 'middle', '700'))
  for (let i = 0; i < 2; i++) parts.push(dm106Txt(x0 - 8, y0 + ch * i + ch / 2 + 4, `b = ${i + 1}`, 10.5, dm106c.mid, 'end', '700'))
  const cells: Array<[number, number, string]> = [[0, 1, '(1,2)'], [1, 0, '(2,1)']]
  for (const [j, i, lab] of cells) {
    const cx = x0 + cw * j + cw / 2, cy = y0 + ch * i + ch / 2
    parts.push(dm106Rect(cx - cw / 2 + 3, cy - ch / 2 + 3, cw - 6, ch - 6, dm106c.white, 1, dm106c.orange, 2))
    parts.push(dm106Dot(cx - 26, cy, dm106c.orange, 7))
    parts.push(dm106Txt(cx - 10, cy + 5, lab, 14, dm106c.ink, 'start', '700'))
  }
  parts.push(dm106Txt(214, 184, '≠', 24, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(212, 290, 'two DIFFERENT pairs — swap the', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(212, 306, 'coordinates, change the address', 10.5, dm106c.ink, 'middle'))
  // right panel: the set
  parts.push(dm106Rect(380, 46, 336, 268, dm106c.panel2, 0.5, dm106c.sep, 1.4))
  parts.push(dm106Txt(548, 68, 'SETS — the braces forget the order', 11.5, dm106c.tealInk, 'middle', '700'))
  parts.push(`<ellipse cx="548" cy="170" rx="104" ry="58" fill="${dm106c.faint}" fill-opacity="0.35" stroke="${dm106c.teal}" stroke-width="2.6"/>`)
  parts.push(dm106Txt(516, 176, '1', 16, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(582, 166, '2', 16, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(548, 258, '{1,2} = {2,1} — ONE set, two listings', 12, dm106c.tealInk, 'middle', '700'))
  parts.push(dm106Txt(548, 278, 'membership keeps a census, not a sequence', 10, dm106c.ink, 'middle'))
  // the two laws
  parts.push(dm106Txt(380, 346, 'the pair law: (a, b) = (c, d) exactly when a = c AND b = d — so (1, 2) ≠ (2, 1), and (1, x) ≠ (x, 1)', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 364, 'the set law: {1, 2} = {2, 1} — one set; order of listing is a courtesy of the writer, not a fact about the set', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 382, 'order is the product’s whole point: the census |A × B| = mn needs the mn pairs DISTINCT, and the pair law is what keeps them so', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 396, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the outfit census: the 2 × 3 × 4 branching tree    */
/* with 24 leaves, one highlighted path, and the chip census          */
/* 2 × 3 × 4 = 24                                                     */
/* ------------------------------------------------------------------ */
const dm106F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE OUTFIT CENSUS — 2 × 3 × 4 = 24, AS A TREE', 13, dm106c.ink, 'middle', '700'))
  const leafY = (i: number): number => 66 + i * 14.6
  const trY = (k: number): number => (leafY(4 * k) + leafY(4 * k + 3)) / 2
  const shY = (s: number): number => (trY(3 * s) + trY(3 * s + 2)) / 2
  const rootY = (shY(0) + shY(1)) / 2
  const RX = 78, SX = 222, TX = 404, LX = 566
  // level headers
  parts.push(dm106Txt(RX, 44, 'start', 10, dm106c.mid, 'middle', '600'))
  parts.push(dm106Txt(SX, 44, '2 shirts', 10, dm106c.mid, 'middle', '600'))
  parts.push(dm106Txt(TX, 44, '6 = 2·3 pairs', 10, dm106c.mid, 'middle', '600'))
  parts.push(dm106Txt(LX, 44, '24 = 2·3·4 leaves', 10, dm106c.mid, 'middle', '600'))
  // edges
  for (let s = 0; s < 2; s++) parts.push(dm106Line(RX, rootY, SX, shY(s), dm106c.teal, 2.2))
  for (let s = 0; s < 2; s++) for (let k = 0; k < 3; k++) parts.push(dm106Line(SX, shY(s), TX, trY(3 * s + k), dm106c.teal, 1.7))
  for (let k = 0; k < 6; k++) for (let c = 0; c < 4; c++) parts.push(dm106Line(TX, trY(k), LX, leafY(4 * k + c), dm106c.teal, 1.1))
  // one highlighted path: start → shirt 1 → trousers → shoes → one leaf
  parts.push(dm106Line(RX, rootY, SX, shY(0), dm106c.amber, 3.2))
  parts.push(dm106Line(SX, shY(0), TX, trY(1), dm106c.amber, 3.2))
  parts.push(dm106Line(TX, trY(1), LX, leafY(5), dm106c.amber, 3.2))
  // nodes
  parts.push(dm106Dot(RX, rootY, dm106c.ink, 6))
  for (let s = 0; s < 2; s++) parts.push(dm106Dot(SX, shY(s), dm106c.teal, 5.5))
  for (let k = 0; k < 6; k++) parts.push(dm106Dot(TX, trY(k), dm106c.teal, 4.5))
  for (let i = 0; i < 24; i++) parts.push(dm106Dot(LX, leafY(i), i === 5 ? dm106c.orange : dm106c.teal, i === 5 ? 6 : 3.2))
  parts.push(dm106Halo(LX + 16, leafY(5) + 4, 'one outfit = one leaf', 10, dm106c.orange, 'start', '700'))
  // the multipliers between levels
  parts.push(dm106Txt(150, 208, '×2', 12, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(313, 208, '×3', 12, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(485, 208, '×4', 12, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(150, 226, 'shirts', 9.5, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(313, 226, 'trousers', 9.5, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(485, 226, 'shoes', 9.5, dm106c.red, 'middle', '700'))
  // the chip census
  const chips: Array<[number, string, string]> = [[268, '2', dm106c.teal], [358, '3', dm106c.teal], [448, '4', dm106c.teal], [548, '24', dm106c.orange]]
  for (const [cxx, s, col] of chips) parts.push(dm106Rect(cxx - 20, 420, 40, 30, col, 0.22, dm106c.tealInk, 1.4))
  for (const [cxx, s] of chips) parts.push(dm106Txt(cxx, 440, s, 13, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(313, 440, '×', 13, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(403, 440, '×', 13, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(498, 440, '=', 13, dm106c.red, 'middle', '700'))
  // footnotes
  parts.push(dm106Txt(380, 462, 'each level multiplies: 2 shirts × 3 trousers × 4 shoes — the census at the leaves is 2·3·4 = 24, one leaf per complete outfit', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 478, 'the tree is the multiplication principle drawn: every choice spawns the next level’s choices, and the leaves are the completed censuses', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 494, '24 outfits — engine-pinned — and the SAME law prices the chessboard 8×8 = 64 and the roster 6 = 3·2: one multiplication principle, every register', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 504, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the divisibility relation on D = {1,2,3,4,6,12}   */
/* as a 6 × 6 zero-one matrix: 18 filled cells, row counts            */
/* 6, 4, 3, 2, 2, 1 annotated, diagonal always filled                  */
/* ------------------------------------------------------------------ */
const dm106F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE DIVISIBILITY RELATION — 18 PAIRS ON D = {1,2,3,4,6,12}', 13, dm106c.ink, 'middle', '700'))
  const D = [1, 2, 3, 4, 6, 12]
  const x0 = 196, y0 = 100, cw = 58, ch = 52
  parts.push(dm106Txt(370, 62, 'b — what gets divided', 10.5, dm106c.mid, 'middle', '700'))
  parts.push(dm106Txt(188, 62, 'a — the divider', 10.5, dm106c.mid, 'end', '700'))
  for (let j = 0; j < 6; j++) parts.push(dm106Txt(x0 + cw * j + cw / 2, 86, `b=${D[j]}`, 10.5, dm106c.mid, 'middle', '700'))
  const counts: number[] = []
  let total = 0
  for (let i = 0; i < 6; i++) {
    let c = 0
    for (let j = 0; j < 6; j++) {
      const cx = x0 + cw * j, cy = y0 + ch * i
      if (D[j] % D[i] === 0) {
        parts.push(dm106Rect(cx + 1, cy + 1, cw - 2, ch - 2, dm106c.teal, 0.82, i === j ? dm106c.amber : dm106c.tealInk, i === j ? 2.2 : 0.8))
        c++
      } else {
        parts.push(dm106Rect(cx + 1, cy + 1, cw - 2, ch - 2, dm106c.paper, 1, dm106c.faint, 0.8))
      }
    }
    counts.push(c)
    total += c
  }
  const mults = ['all of D', '2, 4, 6, 12', '3, 6, 12', '4, 12', '6, 12', '12 alone']
  for (let i = 0; i < 6; i++) {
    const cy = y0 + ch * i + ch / 2
    parts.push(dm106Txt(188, cy + 4, `a=${D[i]}`, 10.5, dm106c.mid, 'end', '700'))
    parts.push(dm106Txt(556, cy + 4, `${counts[i]}`, 13, dm106c.orange, 'start', '700'))
    parts.push(dm106Txt(580, cy + 4, `— ${mults[i]}`, 10, dm106c.ink, 'start', '600'))
  }
  parts.push(dm106Txt(370, 438, `6 + 4 + 3 + 2 + 2 + 1 = ${total} filled cells — |R| = ${total} of the 36 cells of D × D`, 11.5, dm106c.ink, 'middle', '700'))
  // footnotes
  parts.push(dm106Txt(380, 460, 'read a row: 1 divides all 6 elements; 2 divides 4 — the pairs (2,2), (2,4), (2,6), (2,12); 3 divides 3 — (3,3), (3,6), (3,12); 4 divides 2 — (4,4), (4,12)', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 476, 'the last rows: 6 divides 2 — (6,6), (6,12); 12 divides 1 — (12,12) alone; the amber-stroked DIAGONAL is always filled: every element divides itself', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 492, 'a relation is a SUBSET of D × D — 18 of the 36 pairs: the matrix inks exactly its membership, and the row census 6, 4, 3, 2, 2, 1 totals 18', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 502, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the power-set ladder: rungs 1 → 2 → 4 → 8 with    */
/* the full rosters at every rung (∅; ∅,{1}; all four; all eight)     */
/* and ×2 doubling arrows at the right                                  */
/* ------------------------------------------------------------------ */
const dm106F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE POWER-SET LADDER — 1 → 2 → 4 → 8, EVERY ROSTER LISTED', 13, dm106c.ink, 'middle', '700'))
  const chip = (x: number, y: number, w: number, label: string, hot = false): string =>
    dm106Rect(x, y - 13, w, 26, hot ? dm106c.panel2 : dm106c.panel, 0.6, hot ? dm106c.orange : dm106c.tealInk, 1.2) +
    dm106Txt(x + w / 2, y + 4.5, label, 11.5, dm106c.ink, 'middle', '700')
  // headers
  parts.push(dm106Txt(160, 50, 'the set A', 10.5, dm106c.mid, 'end', '700'))
  parts.push(dm106Txt(380, 50, 'the roster of ℘(A) — every subset listed', 10.5, dm106c.mid, 'middle', '700'))
  parts.push(dm106Txt(690, 50, '|℘(A)|', 10.5, dm106c.mid, 'middle', '700'))
  // rung 0: A = ∅
  const y0 = 88
  parts.push(dm106Txt(160, y0 + 4, 'A = ∅', 11.5, dm106c.ink, 'end', '700'))
  parts.push(chip(170, y0, 30, '∅'))
  parts.push(dm106Txt(690, y0 + 5, '1', 13, dm106c.orange, 'middle', '700'))
  // rung 1: A = {1}
  const y1 = 158
  parts.push(dm106Txt(160, y1 + 4, 'A = {1}', 11.5, dm106c.ink, 'end', '700'))
  parts.push(chip(170, y1, 30, '∅'))
  parts.push(chip(208, y1, 36, '{1}'))
  parts.push(dm106Txt(690, y1 + 5, '2', 13, dm106c.orange, 'middle', '700'))
  // rung 2: A = {1,2} — the full four-roster, the pinned display
  const y2 = 252
  parts.push(dm106Txt(160, y2 + 4, 'A = {1,2}', 11.5, dm106c.ink, 'end', '700'))
  parts.push(chip(170, y2, 32, '∅'))
  parts.push(chip(210, y2, 42, '{1}'))
  parts.push(chip(260, y2, 42, '{2}'))
  parts.push(chip(310, y2, 56, '{1,2}', true))
  parts.push(dm106Txt(388, y2 + 4, '— all four, engine-pinned', 10.5, dm106c.tealInk, 'start', '700'))
  parts.push(dm106Txt(690, y2 + 5, '4', 13, dm106c.orange, 'middle', '700'))
  // rung 3: A = {1,2,3} — all eight
  const y3 = 344
  parts.push(dm106Txt(160, y3 + 4, 'A = {1,2,3}', 11.5, dm106c.ink, 'end', '700'))
  const roster: Array<[number, string, boolean]> = [
    [170, '∅', false], [202, '{1}', false], [250, '{2}', false], [298, '{3}', false],
    [346, '{1,2}', false], [410, '{1,3}', true], [474, '{2,3}', false], [538, '{1,2,3}', false],
  ]
  for (const [cxx, lab, hot] of roster) {
    const w = lab.length * 8 + 18
    parts.push(chip(cxx, y3, w, lab, hot))
  }
  parts.push(dm106Txt(380, 378, '— all eight subsets of {1,2,3}, listed in full', 10.5, dm106c.tealInk, 'middle', '700'))
  parts.push(dm106Txt(690, y3 + 5, '8', 13, dm106c.orange, 'middle', '700'))
  // doubling arrows at the right
  const rungY = [y0, y1, y2, y3]
  for (let r = 0; r < 3; r++) {
    parts.push(dm106Arrow(690, rungY[r] + 14, 690, rungY[r + 1] - 14, dm106c.red, 1.8))
    parts.push(dm106Txt(712, (rungY[r] + rungY[r + 1]) / 2 + 4, '×2', 11, dm106c.red, 'middle', '700'))
  }
  // the doubling strip
  parts.push(dm106Txt(380, 410, 'the doubling census: 2⁰, 2¹, 2², 2³ = 1, 2, 4, 8', 12.5, dm106c.ink, 'middle', '700'))
  // footnotes
  parts.push(dm106Txt(380, 438, 'the ladder: 1 → 2 → 4 → 8 — each element added to A DOUBLES the subset census, because every existing subset returns twice: once with the newcomer out, once with it in', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 454, 'rung two carries the full roster: ℘({1,2}) = ∅, {1}, {2}, {1,2} — four subsets of a two-element set; rung three lists all eight, with {1,3} highlighted as the bit-string bridge of Figure F7', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 470, 'the subset census |℘(A)| = 2ⁿ — argued by the bit-string bijection of section five, and proved by induction in chapter 3, the door named forward', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 484, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the bit-string bijection: the 8 subsets of         */
/* {1,2,3} paired one-to-one with the 8 strings 000…111, the four      */
/* pinned pairings highlighted in amber                                */
/* ------------------------------------------------------------------ */
const dm106F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE BIT-STRING BIJECTION — 8 SUBSETS PAIRED WITH 000 … 111', 13, dm106c.ink, 'middle', '700'))
  const subs = ['∅', '{3}', '{2}', '{2,3}', '{1}', '{1,3}', '{1,2}', '{1,2,3}']
  const strs = ['000', '001', '010', '011', '100', '101', '110', '111']
  const pinned = [true, false, true, false, false, true, false, true]
  parts.push(dm106Txt(170, 48, 'the 8 subsets of {1,2,3}', 10.5, dm106c.mid, 'middle', '700'))
  parts.push(dm106Txt(590, 48, 'the 8 bit strings of length 3', 10.5, dm106c.mid, 'middle', '700'))
  for (let i = 0; i < 8; i++) {
    const y = 78 + i * 42
    const hot = pinned[i]
    const wL = subs[i].length * 8 + 18
    parts.push(dm106Rect(170 - wL / 2, y - 13, wL, 26, hot ? dm106c.panel2 : dm106c.panel, 0.6, hot ? dm106c.orange : dm106c.tealInk, 1.2))
    parts.push(dm106Txt(170, y + 4.5, subs[i], 11.5, dm106c.ink, 'middle', '700'))
    parts.push(dm106Arrow(170 + wL / 2 + 8, y, 590 - 30, y, hot ? dm106c.amber : dm106c.teal, hot ? 2.4 : 1.6, '', true))
    parts.push(dm106Rect(590 - 24, y - 13, 48, 26, hot ? dm106c.panel2 : dm106c.panel, 0.6, hot ? dm106c.orange : dm106c.tealInk, 1.2))
    parts.push(dm106Txt(590, y + 4.5, strs[i], 12, hot ? dm106c.red : dm106c.tealInk, 'middle', '700'))
  }
  parts.push(dm106Txt(380, 400, 'a BIJECTION — one arrow per subset, one arrow per string, both directions honest', 11.5, dm106c.tealInk, 'middle', '700'))
  parts.push(dm106Txt(380, 420, 'position 1 · position 2 · position 3 — a 1 means the element is IN the subset, a 0 means it is OUT', 10.5, dm106c.ink, 'middle'))
  // footnotes
  parts.push(dm106Txt(380, 444, 'the dictionary, both directions: ∅ ↔ 000, {2} ↔ 010, {1,3} ↔ 101, {1,2,3} ↔ 111 — four of the eight pairings, engine-pinned; the other four fill the same table', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 460, '8 subsets on the left, 8 strings on the right, ONE pairing between them: the same census 2³ = 8 read on both sides — subsets, functions, strings, one bijection in three costumes', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 476, 'the ch.8 door: the right-hand column is the Boolean algebra of chapter 8 — union is OR, intersection is AND, complement is NOT; 1.2’s connectives return as set operations', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 490, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the chapter synthesis map: the six stations         */
/* 1.1 → 1.6 on the chapter spine above, the book’s ch.2–ch.9 doors     */
/* below, with the ch.5 ground and the ch.8 bridge flagged             */
/* ------------------------------------------------------------------ */
const dm106F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE CHAPTER SYNTHESIS MAP — SIX STATIONS, SEVEN DOORS AHEAD', 13, dm106c.ink, 'middle', '700'))
  // the chapter spine
  const stations: Array<{ x: number; tag: string; l1: string; l2: string; ring: string }> = [
    { x: 85, tag: '1.1', l1: 'the viewpoint', l2: 'BETWEEN the referee', ring: dm106c.teal },
    { x: 195, tag: '1.2', l1: 'logic toolkit', l2: 'the 4-row tables', ring: dm106c.teal },
    { x: 305, tag: '1.3', l1: 'sets, functions', l2: '31 by inclusion-exclusion', ring: dm106c.teal },
    { x: 415, tag: '1.4', l1: 'proof costumes', l2: 'contrapositive, √2', ring: dm106c.teal },
    { x: 525, tag: '1.5', l1: 'the machines', l2: 'g∘f(3) = 16 ≠ 10', ring: dm106c.teal },
    { x: 635, tag: '1.6', l1: 'products &amp; power sets', l2: 'THIS LESSON — the close', ring: dm106c.orange },
  ]
  parts.push(dm106Line(50, 122, 706, 122, dm106c.green, 4))
  parts.push(dm106Head(710, 122, 1, 0, dm106c.green))
  for (const s of stations) {
    parts.push(dm106Badge(s.x, 122, s.tag, s.ring))
    parts.push(dm106Txt(s.x, 88, s.l1, 10.5, dm106c.ink, 'middle', '700'))
    parts.push(dm106Txt(s.x, 104, s.l2, 9.5, dm106c.mid, 'middle', '600'))
  }
  parts.push(dm106Txt(50, 64, 'THE CHAPTER — six stations, one spine', 10.5, dm106c.tealInk, 'start', '700'))
  // the flagged arrows from 1.6 to the ch.5 and ch.8 doors
  parts.push(dm106Arrow(635, 141, 380, 258, dm106c.amber, 1.8, '6 4'))
  parts.push(dm106Halo(492, 196, 'ch.5’s ground is laid HERE', 10, dm106c.amber, 'middle', '700'))
  parts.push(dm106Arrow(635, 141, 572, 258, dm106c.orange, 1.8, '6 4'))
  parts.push(dm106Halo(638, 216, 'the bit strings cashed', 10, dm106c.orange, 'middle', '700'))
  // the doors ahead
  parts.push(dm106Txt(380, 252, 'THE BOOK AHEAD — seven doors, one spine', 10.5, dm106c.tealInk, 'middle', '700'))
  const doors: Array<{ x: number; t1: string; t2: string; ring: string; hot: boolean }> = [
    { x: 92, t1: 'ch.2 — algorithms', t2: 'growth, complexity', ring: dm106c.teal, hot: false },
    { x: 188, t1: 'ch.3 — induction', t2: 'the 2ⁿ proof’s home', ring: dm106c.teal, hot: false },
    { x: 284, t1: 'ch.4 — counting', t2: 'handshakes industrial', ring: dm106c.teal, hot: false },
    { x: 380, t1: 'ch.5 — relations', t2: 'ground: THIS lesson', ring: dm106c.amber, hot: true },
    { x: 476, t1: 'ch.6–7 — graphs', t2: 'vertices, edges, trees', ring: dm106c.teal, hot: false },
    { x: 572, t1: 'ch.8 — Boolean', t2: 'the strings’ algebra', ring: dm106c.orange, hot: true },
    { x: 668, t1: 'ch.9 — machines', t2: 'finite states, gates', ring: dm106c.teal, hot: false },
  ]
  for (const d of doors) {
    parts.push(dm106Rect(d.x - 46, 266, 92, 56, d.hot ? dm106c.panel2 : dm106c.panel, 0.55, d.ring, d.hot ? 2.2 : 1.4))
    parts.push(dm106Txt(d.x, 288, d.t1, 10.5, dm106c.ink, 'middle', '700'))
    parts.push(dm106Txt(d.x, 306, d.t2, 9.5, dm106c.mid, 'middle', '600'))
  }
  // footnotes
  parts.push(dm106Txt(380, 352, 'the chapter in one page: 1.1 the viewpoint, 1.2 the logic, 1.3 the sets and functions, 1.4 the proof costumes, 1.5 the machines, 1.6 the products and power sets — six stations, one spine', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 368, 'the doors: ch.2 algorithms, ch.3 induction (the 2ⁿ proof’s formal home), ch.4 counting, ch.5 relations (ground laid in this lesson), ch.6–7 graphs and trees, ch.8 Boolean algebra, ch.9 machines', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 384, 'the synthesis census table carries the cargoes; the registers 6, 9, 18, 24 and the ladder 1, 2, 4, 8 are the chapter’s cash — every door ahead spends them', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 398, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the 18 worked on the matrix, row by row, with  */
/* the running total 6 → 10 → 13 → 15 → 17 → 18 and the diagonal split  */
/* 6 + 12                                                             */
/* ------------------------------------------------------------------ */
const dm106S1 = (): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'S1 — THE 18 WORKED: ROW BY ROW, WITH THE RUNNING TOTAL', 13, dm106c.ink, 'middle', '700'))
  const D = [1, 2, 3, 4, 6, 12]
  const x0 = 120, y0 = 70, cw = 46, ch = 40
  for (let j = 0; j < 6; j++) parts.push(dm106Txt(x0 + cw * j + cw / 2, 60, `${D[j]}`, 10, dm106c.mid, 'middle', '700'))
  let run = 0
  const adds = [6, 4, 3, 2, 2, 1]
  for (let i = 0; i < 6; i++) {
    let c = 0
    for (let j = 0; j < 6; j++) {
      const cx = x0 + cw * j, cy = y0 + ch * i
      if (D[j] % D[i] === 0) {
        parts.push(dm106Rect(cx + 1, cy + 1, cw - 2, ch - 2, dm106c.teal, 0.82, i === j ? dm106c.amber : dm106c.tealInk, i === j ? 2 : 0.8))
        c++
      } else {
        parts.push(dm106Rect(cx + 1, cy + 1, cw - 2, ch - 2, dm106c.paper, 1, dm106c.faint, 0.8))
      }
    }
    run += c
    const cy = y0 + ch * i + ch / 2
    parts.push(dm106Txt(112, cy + 4, `${D[i]}`, 10, dm106c.mid, 'end', '700'))
    parts.push(dm106Txt(408, cy + 4, `+${adds[i]}`, 11, dm106c.red, 'start', '700'))
    parts.push(dm106Txt(448, cy + 4, `→ ${run}`, 11.5, dm106c.ink, 'start', '700'))
  }
  parts.push(dm106Halo(588, 190, 'the running total:', 10.5, dm106c.tealInk, 'middle', '700'))
  parts.push(dm106Txt(588, 212, '6 → 10 → 13 → 15 → 17 → 18', 11, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(588, 240, '6 + 4 + 3 + 2 + 2 + 1 = 18', 12, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(588, 268, 'the diagonal contributes 6 of', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(588, 284, 'the 18 — every a divides a —', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(588, 300, 'and 12 more pairs off it', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(588, 330, 'identity 3 on a 3-set;', 10.5, dm106c.tealInk, 'middle', '700'))
  parts.push(dm106Txt(588, 346, 'full 9 = |A × A|;', 10.5, dm106c.tealInk, 'middle', '700'))
  parts.push(dm106Txt(588, 362, 'divisibility 18 of 36 on D', 10.5, dm106c.tealInk, 'middle', '700'))
  // footnotes
  parts.push(dm106Txt(380, 392, 'the honest method: take the census row by row — 1 divides all 6; 2 divides 4; 3 divides 3; 4 divides 2; 6 divides 2; 12 divides 1 — and never trust a shortcut over the running total', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 408, '18 is not half of 36 by law: it is the SUM of the row counts — a coincidence worth noticing, and worth refusing as a method', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 424, 'The 18 divisibility pairs worked on the matrix: the running total 6, 10, 13, 15, 17, 18 with row additions and the diagonal split of 6 plus 12', 'A six-by-six zero-one matrix with teal filled cells where the row value divides the column value, the diagonal stroked amber. To the right of each row, a red addition label reads plus 6, plus 4, plus 3, plus 2, plus 2 and plus 1, with the running totals 6, 10, 13, 15, 17 and 18. A right-hand panel states the sum 6 + 4 + 3 + 2 + 2 + 1 = 18, that the diagonal contributes 6 of the 18 with 12 off it, and the extremes identity 3, full 9 and divisibility 18 of 36. Footnotes advise the row-by-row method and warn against the half-of-36 shortcut.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the 8-roster listing against the doubling      */
/* ladder: eight subset chips on the left, 1 → 2 → 4 → 8 on the right  */
/* ------------------------------------------------------------------ */
const dm106S2 = (): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'S2 — THE EIGHT ROSTERS AGAINST THE DOUBLING LADDER', 13, dm106c.ink, 'middle', '700'))
  const chip = (x: number, y: number, label: string, w = 0): string => {
    const wd = w || (label.length * 8 + 18)
    return dm106Rect(x, y - 13, wd, 26, dm106c.panel, 0.6, dm106c.tealInk, 1.2) +
      dm106Txt(x + wd / 2, y + 4.5, label, 11.5, dm106c.ink, 'middle', '700')
  }
  parts.push(dm106Txt(190, 48, 'the roster of ℘({1,2,3}) — all eight', 10.5, dm106c.mid, 'middle', '700'))
  const left: Array<[number, number, string]> = [
    [90, 90, '∅'], [220, 90, '{1}'], [90, 150, '{2}'], [220, 150, '{3}'],
    [90, 210, '{1,2}'], [220, 210, '{1,3}'], [90, 270, '{2,3}'], [220, 270, '{1,2,3}'],
  ]
  for (const [cxx, y, lab] of left) parts.push(chip(cxx, y, lab))
  parts.push(dm106Txt(155, 318, 'eight subsets, listed — nothing skipped', 10.5, dm106c.tealInk, 'middle', '700'))
  // the doubling ladder
  parts.push(dm106Txt(580, 48, 'the doubling ladder', 10.5, dm106c.mid, 'middle', '700'))
  const ladder: Array<[number, string, string]> = [[80, '1', '2⁰'], [160, '2', '2¹'], [240, '4', '2²'], [320, '8', '2³']]
  for (const [y, v, sup] of ladder) {
    parts.push(dm106Rect(548, y - 16, 40, 32, dm106c.teal, 0.2, dm106c.tealInk, 1.4))
    parts.push(dm106Txt(568, y + 5, v, 14, dm106c.ink, 'middle', '700'))
    parts.push(dm106Txt(620, y + 4, `= ${sup}`, 11, dm106c.mid, 'start', '700'))
  }
  for (let k = 0; k < 3; k++) {
    parts.push(dm106Arrow(568, ladder[k][0] + 20, 568, ladder[k + 1][0] - 20, dm106c.red, 1.8))
  }
  parts.push(dm106Txt(646, 200, '×2', 11, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(646, 280, '×2', 11, dm106c.red, 'middle', '700'))
  parts.push(dm106Halo(580, 372, 'eight rosters = 2³ = 8 — one census', 11.5, dm106c.red, 'middle', '700'))
  parts.push(dm106Arrow(400, 330, 470, 356, dm106c.amber, 2))
  parts.push(dm106Arrow(400, 200, 470, 176, dm106c.amber, 2))
  // footnotes
  parts.push(dm106Txt(380, 396, 'the listing is the proof of no-overcounting: eight DISTINCT subsets, each appearing exactly once — the roster and the ladder agree at 8, and the bijection of section five explains WHY they must', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 412, 'each rung doubles: |℘(∅)| = 1, |℘({1})| = 2, |℘({1,2})| = 4, |℘({1,2,3})| = 8 — and the ladder continues 16, 32, 64, ⋯ by the same split', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 428, 'The eight subsets of {1,2,3} listed as chips on the left against the doubling ladder 1, 2, 4, 8 on the right, joined as one census of 8 = 2³', 'A left panel lists the eight subsets as chips: ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}, arranged two by four. A right panel shows a vertical ladder of chips 1, 2, 4 and 8 labelled as 2⁰, 2¹, 2² and 2³, joined by red times-two arrows. Amber arrows connect the two panels, and a haloed line reads eight rosters = 2³ = 8 — one census. Footnotes state that the listing proves no overcounting and that each rung doubles.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the handshakes contrast: the 6 × 6 grid with   */
/* 30 ordered off-diagonal cells against the 15 unordered pair chips   */
/* ------------------------------------------------------------------ */
const dm106S3 = (): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'S3 — THE HANDSHAKES CONTRAST: 30 ORDERED VERSUS 15 UNORDERED', 13, dm106c.ink, 'middle', '700'))
  const P = ['A', 'B', 'C', 'D', 'E', 'F']
  const x0 = 88, y0 = 74, cw = 41, ch = 35
  parts.push(dm106Txt(206, 54, 'ordered pairs — the 6 × 6 grid', 10.5, dm106c.mid, 'middle', '700'))
  for (let j = 0; j < 6; j++) parts.push(dm106Txt(x0 + cw * j + cw / 2, 68, P[j], 10, dm106c.mid, 'middle', '700'))
  for (let i = 0; i < 6; i++) {
    parts.push(dm106Txt(80, y0 + ch * i + ch / 2 + 3, P[i], 10, dm106c.mid, 'end', '700'))
    for (let j = 0; j < 6; j++) {
      const cx = x0 + cw * j, cy = y0 + ch * i
      if (i === j) parts.push(dm106Rect(cx + 1, cy + 1, cw - 2, ch - 2, dm106c.panel, 0.8, dm106c.amber, 1.6))
      else parts.push(dm106Rect(cx + 1, cy + 1, cw - 2, ch - 2, dm106c.orange, 0.55, dm106c.orange, 0.7))
    }
  }
  parts.push(dm106Txt(206, 310, 'off-diagonal: 6·5 = 30 ordered pairs', 11, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(206, 328, 'the diagonal 6 = no self-handshakes', 10.5, dm106c.tealInk, 'middle', '600'))
  // the 15 unordered chips: 3 columns of 5
  parts.push(dm106Txt(578, 54, 'unordered pairs — halved', 10.5, dm106c.mid, 'middle', '700'))
  const pairs = ['AB', 'AC', 'AD', 'AE', 'AF', 'BC', 'BD', 'BE', 'BF', 'CD', 'CE', 'CF', 'DE', 'DF', 'EF']
  for (let k = 0; k < 15; k++) {
    const col = Math.floor(k / 5), row = k % 5
    const cx = 424 + col * 102, cy = 86 + row * 42
    parts.push(dm106Rect(cx, cy - 13, 62, 26, dm106c.panel, 0.6, dm106c.tealInk, 1.2))
    parts.push(dm106Txt(cx + 31, cy + 4.5, pairs[k], 11.5, dm106c.ink, 'middle', '700'))
  }
  parts.push(dm106Txt(578, 310, '30 ÷ 2 = 15 = C(6,2)', 12, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(578, 328, 'one chip per unordered pair', 10.5, dm106c.tealInk, 'middle', '600'))
  // footnotes
  parts.push(dm106Txt(380, 356, 'each unordered pair was counted TWICE in the grid — (A,B) at one cell and (B,A) at its mirror — so the honest unordered census halves the ordered one', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 372, 'the grid is People × People: 36 cells, diagonal 6 (the identity relation in costume), off-diagonal 30 = 6·5 — the product census and the order law doing the counting', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 388, 'divide by 2 exactly when the pair is unordered — the handshake law, chapter 4’s first client and this lesson’s closing contrast', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 402, 'The handshake contrast: a six-by-six ordered grid with 30 orange off-diagonal cells and 6 amber diagonal cells against fifteen unordered pair chips, 30 versus 15', 'Left: a six-by-six grid labelled A through F on both axes, with the thirty off-diagonal cells filled orange and the six diagonal cells filled amber, annotated off-diagonal 6·5 = 30 ordered pairs and the diagonal 6 = no self-handshakes. Right: fifteen chips AB, AC, AD, AE, AF, BC, BD, BE, BF, CD, CE, CF, DE, DF, EF arranged in three columns, annotated 30 ÷ 2 = 15 = C(6,2). Footnotes explain the double counting, the product census reading, and the divide-by-two law for unordered pairs.', parts)
}

/* -- APPEND FIGURE BUILDERS ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 1.6 — the chapter synthesis close       */
/* ------------------------------------------------------------------ */
export const lessonDm106: Lesson = {
  id: 'dm-cartesian-products-and-power-sets',
  number: '1.6',
  title: 'Cartesian Products and Power Sets',
  concepts: [
    'ordered pair',
    'cartesian product',
    'tuples and coordinates',
    'relations as subsets of a product',
    'the power set',
    'the bit-string bijection',
    'the subset census 2ⁿ',
  ],
  objectives: [
    'Define the ordered pair and the cartesian product from their formal clauses, list the six pairs of {1,2,3} × {x,y}, and enforce the order law (1,x) ≠ (x,1) against the set law {1,2} = {2,1}',
    'Run the product censuses: |A × B| = 6 = 3·2 at the pinned roster, the 9 = 3 + 6 diagonal split of A × A on {0,1,2}, and the outfit census 2·3·4 = 24 by the multiplication principle',
    'Read coordinates as addresses on grids — the chessboard’s 8×8 = 64 squares, the plane ℝ × ℝ — and connect the product census to the coordinate-geometry address machine cross-referenced by lesson name',
    'Define a relation from A to B as a subset of A × B, work the divisibility census of 18 pairs on {1,2,3,4,6,12} row by row, and price the extremes — the identity relation’s 3 and the full relation’s 9',
    'Build the power set ℘(A), list every roster up to |℘({1,2,3})| = 8, and argue the subset census |℘(A)| = 2ⁿ through the bit-string bijection {1,3} ↔ 101, ∅ ↔ 000',
    'Harvest the chapter: recite what lessons 1.1 through 1.6 installed, price the handshake contrast 30 versus 15, and name the book’s doors ahead — ch.2 algorithms through ch.8 Boolean algebra',
  ],
  prerequisites: ['dm-sets-functions-and-sequences-at-work', 'dm-surjections-injections-inverses-and-composition', 'aa-the-fundamental-principle-of-counting'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter synthesis close                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Five lessons ago this chapter opened with one question — HOW MUCH or HOW MANY? — and answered it with the discrete viewpoint: the mathematics of what can be listed. Lesson 1.2 assembled the logic toolkit; 1.3 put sets, functions and sequences to work; 1.4 trained the proof costumes — direct, contrapositive, contradiction; 1.5 classified the machines — injections, surjections, inverses, composition. Each lesson installed a tool and drove it on witness numbers, and the whole time one structure waited offstage: the SET OF PAIRS. A relation needs somewhere to live; a coordinate grid needs something to be made of; a database row, a screen pixel, a truth-table line — each is an ordered listing of values drawn from sets. This closing lesson builds the two constructions the rest of the book stands on, and they are dual in an exact sense: the cartesian product A × B makes ONE set out of MANY — all the ordered pairs, first coordinate from A, second from B — while the power set ℘(A) makes MANY sets out of ONE — all the subsets of A. Build them, count them, and chapter 1 is complete: the toolkit, the costumes, the machines, and now the raw material all of it will be applied to.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, the ordered pair and the product: the roster of {1,2,3} × {x,y} — six pairs, |A × B| = 6 = 3·2 — and the order law (1, x) ≠ (x, 1) standing against the set law {1, 2} = {2, 1}. Second, tuples, coordinates and grids: the outfit census 2·3·4 = 24 by the multiplication principle, the chessboard’s 8×8 = 64, and the plane ℝ × ℝ as the continuous neighbour. Third, relations: a relation from A to B defined as a SUBSET of A × B, with the divisibility witness — 18 pairs on D = {1,2,3,4,6,12} — and the extremes, the identity relation’s 3 pairs and the full relation’s 9. Fourth, the power set: the ladder 1, 2, 4, 8 with every roster listed in full. Fifth, the bit-string bijection: the 8 subsets of {1,2,3} paired with the 8 strings 000 through 111 — the bridge to Boolean algebra. Sixth, the chapter in one page: the synthesis census table, the handshake contrast 30 versus 15, and the book’s map re-issued. Every number in this lesson was computed and checked by the chapter’s pin engine before a word of this prose was written; the figures are drawn from the arithmetic, never the other way round.',
    },

    /* -------------------------------------------------------------- */
    /* 1. the ordered pair and the product                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Ordered Pair and the Product' },
    {
      kind: 'para',
      text: 'Sets, as 1.3 built them, are bags without memory: {1, 2} = {2, 1}, and the order in which you list the elements is a courtesy of the writer, not a fact about the set. But half of mathematics cannot afford that courtesy. An address is a FIRST street and a SECOND street; a point on a graph is a FIRST number and a SECOND number; a database record is a FIRST field and a SECOND field. When order carries information you need a new object, one that remembers which value came first: the ORDERED PAIR. The pair (a, b) is fixed by its two coordinates IN ORDER — the fundamental property reads (a, b) = (c, d) exactly when a = c AND b = d, both coordinates matching — and it fails the moment you swap: (1, 2) ≠ (2, 1), two different pairs, because 1 ≠ 2. The law even crosses alphabets: the pair (1, x) — first a number, then a letter — is not the pair (x, 1), any more than the string 12 is the string 21.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Ordered pair and cartesian product',
      text: 'An ordered pair (a, b) is said to be an object with first coordinate a and second coordinate b, governed by the law that (a, b) = (c, d) exactly if a = c and b = d. The cartesian product A × B is said to be the set of all ordered pairs (a, b) with a drawn from A and b drawn from B — in set-builder grammar, A × B = {(a, b) : a ∈ A and b ∈ B}. Thus the product of {1, 2, 3} with {x, y} is the six-pair roster {(1, x), (1, y), (2, x), (2, y), (3, x), (3, y)}: first coordinate from the three numbers, second from the two letters, every combination exactly once.',
    },
    {
      kind: 'para',
      text: 'Run the census on that roster before believing any formula. The first coordinate has 3 choices — 1, 2, 3; each choice leaves the second coordinate 2 choices — x or y; the roster closes at six pairs, and the engine pinned two witnesses inside it: (1, x) and (3, y) are members, while (x, 1) and (y, 3) are not — a pair with a letter in the first slot never belongs to A × B at all. Figure F1 draws the census as a grid: three rows (one per element of A) by two columns (one per element of B), one cell per pair. THE GRID IS THE PRODUCT, made visible — and the count of cells is the count of pairs: |A × B| = 6 = 3·2.',
    },
    {
      kind: 'equation',
      latex: 'A \\times B = \\{(a, b) : a \\in A,\\; b \\in B\\}, \\qquad |A \\times B| = |A| \\cdot |B| \\tag{1.1}',
      note: 'The product clause with its census. At the pinned witness A = {1, 2, 3} and B = {x, y}: 3 · 2 = 6 pairs, one per grid cell in Figure F1 — the roster (1, x), (1, y), (2, x), (2, y), (3, x), (3, y). The census law is proved in the derivation below; the grid is its picture.',
    },
    {
      kind: 'figure',
      caption: 'The product grid, computed and drawn cell by cell: three rows — one per element of {1,2,3} — by two columns — one per element of {x,y} — with every cell carrying its ordered pair: the roster (1,x), (1,y), (2,x), (2,y), (3,x), (3,y), exactly six pairs. The pinned witnesses (1,x) and (3,y) are ringed in amber with orange dots and red labels; the census panel carries |A × B| = 6 = 3·2 as chips — 3 times 2 equals 6 — with the multiplication principle named beneath. The grid IS the product: one cell per pair, and the count of cells is the count of pairs.',
      svg: dm106F1(
        'The product grid for {1,2,3} times {x,y}: a three-row by two-column grid holding the six ordered pairs, with the census 6 = 3·2 as chips at the right',
        'A green-framed grid of three rows labelled a = 1, a = 2, a = 3 and two columns labelled b = x and b = y. Each cell holds a teal dot and its pair label: (1,x), (1,y), (2,x), (2,y), (3,x), (3,y). The cells (1,x) and (3,y) carry orange dots ringed in amber with red labels. A right-hand panel reads |A × B| = 6 = 3·2 with chips 3 times 2 equals 6, the phrase the multiplication principle, and a note that the roster holds (1, x) and (3, y). Footnotes state that each cell is one ordered pair, that the census is a multiplication of 3 rows by 2 columns, and that order is the message since (1, x) is not (x, 1).',
      ),
    },
    {
      kind: 'para',
      text: 'Square the witness. Take A = {0, 1, 2} and form A × A — the product of the set with itself: nine pairs, one square grid of 3 rows by 3 columns, drawn in Figure F2. The nine split along a structural fault line, the DIAGONAL: the three pairs (0, 0), (1, 1), (2, 2) whose coordinates match — tinted in the figure — and the six off-diagonal pairs (a, b) with a ≠ b — ringed. The diagonal three will return in section three as the identity relation, arriving early; the ringed six are the ordered pairs of DISTINCT elements: 3 choices for the first coordinate, then — the first having used up one element — 2 choices left for the second: 6 = 3·2, the multiplication principle counting a second register. The census closes on both halves at once: 3 + 6 = 9 = 3², the square census |A × A| = n².',
    },
    {
      kind: 'figure',
      caption: 'The square grid A × A on {0,1,2}: nine cells — 3 rows by 3 columns — split by the diagonal. The three diagonal pairs (0,0), (1,1), (2,2) sit in amber-tinted cells, first coordinate equal to second; the six off-diagonal pairs are ringed in dashed red: 3 × 2 = 6 = 3·2 ordered pairs of distinct elements. The census closes at 3 + 6 = 9 = 3², the square count |A × A| — and the diagonal three are the identity relation of section three, arriving early.',
      svg: dm106F2(
        'The square grid A times A on {0,1,2}: nine cells with the three diagonal pairs tinted amber and the six off-diagonal pairs ringed in dashed red, totalling 9 = 3²',
        'A three-by-three grid with column headers b = 0, b = 1, b = 2 and row headers a = 0, a = 1, a = 2. The three diagonal cells (0,0), (1,1) and (2,2) are tinted amber; the six off-diagonal cells are ringed in dashed red. Right-hand annotations name the diagonal three as the identity and the ringed six as 3 × 2 = 6 ordered pairs of distinct elements, with the census |A × A| = 9 = 3² and the split 3 + 6 = 9 called structural. Footnotes connect the diagonal to the identity relation and the ringed six to the multiplication principle.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The product census, proved by the multiplication principle',
      statement: 'Claim: for finite sets A and B with |A| = m and |B| = n, the product holds exactly mn pairs — |A × B| = mn. Witnessed at 6 = 3·2 on {1,2,3} × {x,y}, at 9 = 3² on the square grid, and at the chessboard’s 8 × 8 = 64.',
      steps: [
        {
          label: 'Fix the first coordinate',
          formula: 'a \\in A: \\quad m \\text{ choices}',
          explanation: 'Every pair of A × B begins with some a drawn from A — m candidates for the first slot. Think of the grid: choose the row first; there are m rows, one per element of A.',
        },
        {
          label: 'Complete with the second',
          formula: 'b \\in B: \\quad n \\text{ choices per row}',
          explanation: 'With the row fixed, the second coordinate ranges over ALL of B — the row holds exactly n cells, one per element of B. Nothing in the choice of a removed a choice of b: the two coordinates are independent.',
        },
        {
          label: 'Pair the choices',
          formula: '\\text{pairs} = m \\times n',
          explanation: 'Each of the m first choices combines with each of the n second choices, and different choice-pairs give different ordered pairs — if (a, b) and (a′, b′) differ, then either the first coordinates differ or the second do, and the pair law tells the two apart. So no pair is counted twice and none is missed: the census is exactly mn.',
        },
        {
          label: 'Run the witnesses',
          formula: '3 \\cdot 2 = 6, \\quad 3 \\cdot 3 = 9, \\quad 8 \\cdot 8 = 64',
          explanation: 'The pinned registers: {1,2,3} × {x,y} holds 6 = 3·2 pairs; A × A on {0,1,2} holds 9 = 3²; the chessboard holds 8 × 8 = 64 squares. One law, three censuses — and it is exactly Advanced Algebra’s fundamental principle of counting (the lesson aa-the-fundamental-principle-of-counting) wearing a new coat.',
        },
      ],
      result: 'For finite A and B, |A × B| = |A| · |B|: m choices for the first coordinate, n independent choices for the second, mn pairs in all — witnessed at 6 = 3·2, 9 = 3² and 64 = 8·8.',
    },
    {
      kind: 'para',
      text: 'State the contrast once with both laws side by side, because it is the lesson’s first examination trap. AS SETS: {1, 2} = {2, 1} — one set, two listings, membership blind to order. AS PAIRS: (1, 2) ≠ (2, 1) — two pairs, two addresses, the grid keeping them in different cells (Figure F3). The two laws do not fight; they govern different objects. The set law is why 1.3 could write its rosters in any order it pleased; the pair law is why this lesson must not. And the pair law is load-bearing: it is exactly what makes the census |A × B| = mn honest, because it guarantees the mn cells of the grid hold mn DISTINCT pairs — collapse the order and pairs would collide, (a, b) with (b, a), and the census would overcount.',
    },
    {
      kind: 'figure',
      caption: 'The order law against the set law, drawn as a contrast. LEFT: the pair (1,2) and the pair (2,1) as two different grid dots — the grid keeps them in different cells, a red ≠ standing between them; swapping coordinates changes the address. RIGHT: the set {1,2} as one teal blob holding 1 and 2 with no order at all — {1,2} = {2,1}, one set, two listings. The footnotes carry the two laws in one line each: pairs match coordinate for coordinate, sets match member for member.',
      svg: dm106F3(
        'The order law versus the set law: two distinct grid dots for the pairs (1,2) and (2,1) on the left, one blob for the set {1,2} = {2,1} on the right',
        'Two panels. The left panel shows a two-by-two grid with orange-highlighted cells at (1,2) and (2,1), each holding an orange dot and its pair label, with a large red not-equal sign between them. The right panel shows a teal ellipse containing the numerals 1 and 2, labelled {1,2} = {2,1} — one set, two listings. Footlines state the pair law that pairs are equal exactly when both coordinates match, so (1, 2) differs from (2, 1) and (1, x) differs from (x, 1), and the set law that order of listing is not a fact about a set.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Descartes’s name, Kuratowski’s definition',
      text: 'The adjective CARTESIAN honours René Descartes, whose 1637 La Géométrie first paired numbers to plane points and made the pair do the pointing — the ancestor of every grid in this lesson, and of the coordinate plane the Coordinate Geometry book owns. But the ordered pair itself waited three centuries for a set-level definition, and it was Kazimierz Kuratowski who supplied the standard one in 1921: define (a, b) as the set {{a}, {a, b}} — a set of sets, built from 1.3’s materials alone. The definition earns its keep by proving the pair law from the set law: (1, 2) = {{1}, {1, 2}} while (2, 1) = {{2}, {1, 2}}, and these two sets differ — the first contains the singleton {1}, the second contains {2} — so the pairs differ: order recovered, from a world that forgot it. The exercise ladder climbs this construction at Level 6.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The commute trap: A × B ≠ B × A',
      text: 'The product is NOT commutative, and the pinned witness shows it in one line: (1, x) ∈ A × B, but (1, x) ∉ B × A — in B × A the FIRST coordinate must come from B = {x, y}, and 1 is neither x nor y. The swapped product is a different roster, {(x, 1), (x, 2), (x, 3), (y, 1), (y, 2), (y, 3)}: letters first, numbers second. The trap’s profitable half: the SIZES agree — |A × B| = |B × A| = 6 = 3·2 — because the census law only counts, and counting is blind to order. So an option that says A × B = B × A since both have six pairs is half right and wholly wrong: equal censuses, different sets. Test membership, not size, whenever the question asks about the sets themselves.',
    },
    {
      kind: 'para',
      text: 'One boundary law before the tuples. If A is empty, A × B holds no pairs at all — no a exists to start one — so A × B = ∅ and |A × B| = 0; the census law survives at the zero, 0·n = 0, and a single empty factor empties the whole product. The power set will turn out to hold the opposite law: ℘(∅) is never empty — section four pins its census at exactly 1. The two constructions of this lesson disagree about nothing; they simply answer different questions, and the empty set asks each of them a different question first.',
    },

    /* -------------------------------------------------------------- */
    /* 2. tuples, coordinates, grids                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Tuples, Coordinates, Grids' },
    {
      kind: 'para',
      text: 'A pair has two coordinates because a plan needs two. The moment a plan needs three — shirt, trousers, shoes — the pair generalizes to the TUPLE: an ordered list of k coordinates, first to last, each drawn from its own set. The law extends verbatim: two k-tuples are equal exactly when every coordinate matches, so (1, x, 2) and (x, 1, 2) are different 3-tuples just as their front halves were different pairs — the first slot is not the second slot is not the third. Tuples are the grammar of every structured record in computing: a date is a 3-tuple (day, month, year); a colour on this screen is a 3-tuple of channel values; a database row is a k-tuple with one entry per field. Where pairs pair two sets, tuples braid a whole sequence of them — and the product of k sets is the set of all such braids.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Tuples and the k-fold product',
      text: 'An ordered k-tuple (a₁, a₂, …, aₖ) is said to be an object with k coordinates in order — first a₁ from A₁, then a₂ from A₂, and so on to aₖ from Aₖ — governed by the law that two k-tuples are equal exactly when every coordinate matches. The product A₁ × A₂ × ⋯ × Aₖ is said to be the set of all such k-tuples. Thus a wardrobe outfit is a 3-tuple from Shirts × Trousers × Shoes, a truth-table row for three variables is a 3-tuple from {T, F} × {T, F} × {T, F}, and the census of the product multiplies: |A₁ × ⋯ × Aₖ| = n₁·n₂·⋯·nₖ when |Aᵢ| = nᵢ.',
    },
    {
      kind: 'para',
      text: 'Price the census at the wardrobe, the lesson’s pinned witness. A wardrobe holds 2 shirts, 3 trousers and 4 pairs of shoes. An OUTFIT is one choice from each category — a 3-tuple — and the question is how many outfits exist. Build the tuple one coordinate at a time and the multiplication principle does the rest: 2 choices of shirt, each leaving 3 choices of trousers — 2·3 = 6 shirt-and-trouser combinations — each of those leaving 4 choices of shoes: 2·3·4 = 24 outfits, the census pinned by the engine and drawn as a tree in Figure F4. This is Advanced Algebra’s fundamental principle of counting — the lesson aa-the-fundamental-principle-of-counting — stated in its purest form: a census of independent choices MULTIPLIES, never adds. The wrong answer 9 — the sum 2 + 3 + 4 — is the engineered distractor the examination register loves, and it fails because choices combine, they do not queue.',
    },
    {
      kind: 'equation',
      latex: '\\bigl|A_1 \\times A_2 \\times \\cdots \\times A_k\\bigr| = n_1 \\cdot n_2 \\cdots n_k, \\qquad 2 \\cdot 3 \\cdot 4 = 24 \\;\\text{outfits} \\tag{1.2}',
      note: 'The tuple census: k independent coordinates multiply. At the wardrobe: 2 shirts × 3 trousers × 4 shoes = 24 outfits — one leaf per complete 3-tuple on the tree of Figure F4. The same law at two coordinates gives the product census |A × B| = mn of Equation (1.1); the outfit tree is the multiplication principle drawn level by level.',
    },
    {
      kind: 'figure',
      caption: 'The outfit census as a branching tree, computed leaf by leaf. From the start, the 2 shirt choices branch into 2·3 = 6 shirt-and-trouser pairs, and each of those branches into 4 shoe choices — the census multiplies at every level, and the 24 leaves are the 24 complete outfits: 2·3·4 = 24, engine-pinned. One full path is highlighted in amber from start to a single leaf — one outfit is one leaf, one complete 3-tuple — with the red multipliers ×2 shirts, ×3 trousers, ×4 shoes marking the levels and the chip census 2 × 3 × 4 = 24 beneath. The tree is the multiplication principle itself, drawn.',
      svg: dm106F4(
        'The outfit census: a three-level branching tree from start through 2 shirts and 6 shirt-trouser pairs to 24 leaves, with one path highlighted and the census 2 times 3 times 4 equals 24 as chips',
        'A left-to-right tree. An ink root dot labelled start branches in teal to two nodes labelled 2 shirts, which branch to six nodes labelled 6 = 2·3 pairs, which branch to twenty-four small teal leaf dots labelled 24 = 2·3·4 leaves. One amber path runs from the root to a single orange leaf labelled one outfit = one leaf. Red multipliers read times 2 shirts, times 3 trousers, times 4 shoes between the levels, and chips below read 2 times 3 times 4 equals 24. Footnotes state that each level multiplies, that the tree is the multiplication principle drawn, and that the same law prices the chessboard 64 and the roster 6.',
      ),
    },
    {
      kind: 'para',
      text: 'Now read the grid backwards. Every addressing system you have ever used is a cartesian product wearing a costume. THE CHESSBOARD: 8 files by 8 ranks, every square an address like (e, 4) — file first, rank second — and the census is the product census, 8×8 = 64 squares; the board is literally the set Files × Ranks drawn in wood. THE SPREADSHEET: rows × columns, every cell an address (B, 17). THE SCREEN: 1.1’s census 1920 × 1080 = 2,073,600 pixels reread — the pixel set is Columns × Rows, a product all along. THE PLANE: the coordinate plane ℝ × ℝ of the Coordinate Geometry book — the lesson cg-axes-quadrants-and-the-address-of-a-point — where every point is an ordered pair of reals and the address machine is drilled to perfection. That plane is this lesson’s continuous neighbour: its census is not a finite multiplication — the continuum has no last row — but its GRAMMAR is exactly ours: first coordinate, second coordinate, an address is a pair. The discrete grid and the continuous plane differ in census, never in grammar.',
    },
    {
      kind: 'para',
      text: 'One rereading from earlier in the chapter closes the loop. The truth tables of 1.2 were products in disguise: a row of a two-variable table is an assignment (p, q) — a pair from {T, F} × {T, F} — and the four-row census was the product census 2 × 2 = 4 in costume. Three variables give {T, F}³: 2 × 2 × 2 = 8 rows, 1.2’s pinned register; four variables give 2⁴ = 16. The outfit tree of Figure F4 and the truth-table row-count are the same multiplication at different alphabets — wardrobe or truth values, the census multiplies because the coordinates are independent. When chapter 8 returns to the two-valued world with its Boolean algebra, this rereading becomes a construction: the elements of that algebra ARE the tuples of 0s and 1s — which is precisely where the last sections of this lesson are headed.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The grid is everywhere',
      text: 'Stop and count the products you have already met today: the chessboard (8×8 = 64 squares), the spreadsheet (rows × columns), the screen (1920 × 1080 = 2,073,600 pixels), the coordinate plane (ℝ × ℝ), the truth table ({T, F} × {T, F} = 4 rows), the wardrobe (2·3·4 = 24 outfits). Every one of them is a cartesian product, and every census of one of them is a multiplication. This is not a coincidence of examples — it is the definition of an ADDRESSING SYSTEM: to address things by two independent classifications is to build a product, and the size of an addressed world is always the product of its classifiers. The multiplication principle is the toll every grid charges; this lesson is where you learn you have been paying it all along.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A tuple is not a set',
      text: 'The two objects obey different laws, and the examination register prices the confusion. A tuple may REPEAT coordinates — (1, 1, 2) is a perfectly legal 3-tuple, and the diagonal pair (a, a) is how section three builds the identity relation — while a set never repeats: {1, 1, 2} collapses to {1, 2}, one listing of each element. A tuple has POSITIONS — (1, 1, 2) ≠ (1, 2, 1) — while a set has none: {1, 2} = {2, 1}. And the censuses disagree accordingly: the tuple census multiplies because positions are distinguishable, one choice per position; a set from a pool of n elements is chosen once, and its census (the power set, next section) counts differently — 2ⁿ, not n·n·n. Last boundary law: one empty category empties the whole product — Shirts × ∅ × Shoes = ∅, so a wardrobe with zero trousers holds zero outfits, and 2·0·4 = 0. The multiplication principle is honest at the zero.',
    },

    /* -------------------------------------------------------------- */
    /* 3. relations live in products                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Relations Live in Products' },
    {
      kind: 'para',
      text: 'The product is built; now give it its oldest job. Mathematics constantly needs to say that SOME pairs of things stand in a connection and others do not: 2 divides 6 but 2 does not divide 7; point P lies on line ℓ but not on line m; student S enrolled in course C but not in course D. The pattern is always the same — a criterion that some ordered pairs pass and some fail — and the right definition simply DECLARES the passing pairs to be a set. That set lives inside a product, because every pair it holds has a first coordinate from one set and a second from another. The definition is one line, and an entire chapter of this book stands on it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Relation (from a set to a set)',
      text: 'A relation R from A to B is said to be a subset of A × B — a set of ordered pairs, each with first coordinate in A and second in B. A relation ON A is said to be a relation from A to A: a subset of A × A. Thus the divisibility relation on D = {1, 2, 3, 4, 6, 12} is the set of all pairs (a, b) from D × D with a dividing b, and the identity relation on A is the set of pairs (a, a) — the diagonal of the grid, one pair per element. Nothing else is required: ANY subset of A × B is a relation, exactly as any set of numbers is a set.',
    },
    {
      kind: 'para',
      text: 'Run the chapter’s pinned witness in full: DIVISIBILITY on D = {1, 2, 3, 4, 6, 12}, the divisors of 12. The relation R holds the pair (a, b) exactly when a divides b, and the census is best taken row by row, divider first. 1 divides everything: the pairs (1,1), (1,2), (1,3), (1,4), (1,6), (1,12) — 6 pairs. 2 divides the even ones: (2,2), (2,4), (2,6), (2,12) — 4 pairs. 3 divides (3,3), (3,6), (3,12) — 3 pairs. 4 divides (4,4), (4,12) — 2 pairs. 6 divides (6,6), (6,12) — 2 pairs. And 12, the largest, divides only itself: (12,12) — 1 pair. The row census reads 6, 4, 3, 2, 2, 1, and the total is the pinned 18: the divisibility relation on the divisors of 12 holds exactly 18 pairs. Figure F5 draws the whole thing as a zero-one matrix — the grid of D × D with the relation’s 18 cells inked — and the table below lists the census row by row.',
    },
    {
      kind: 'figure',
      caption: 'The divisibility relation on D = {1,2,3,4,6,12} as a 6 × 6 zero-one matrix: rows are dividers a, columns are dividends b, and a cell is filled teal exactly when a divides b — 18 filled cells of the 36, the amber-stroked diagonal always filled since every element divides itself. The row counts are annotated at the right — 6, 4, 3, 2, 2, 1 with their multiple lists (all of D; 2, 4, 6, 12; 3, 6, 12; 4, 12; 6, 12; 12 alone) — and the code-computed total line carries the census: 6 + 4 + 3 + 2 + 2 + 1 = 18 filled cells, |R| = 18 of 36. The matrix is a relation made visible: a subset of D × D, inked cell by cell.',
      svg: dm106F5(
        'The divisibility relation on the set 1, 2, 3, 4, 6, 12 as a six-by-six zero-one matrix with 18 teal filled cells and row counts 6, 4, 3, 2, 2 and 1 annotated at the right',
        'A six-by-six matrix with row headers a = 1, a = 2, a = 3, a = 4, a = 6, a = 12 and matching column headers b = 1 through b = 12. A cell is filled teal when its row value divides its column value: all six cells in row a = 1, four in row a = 2, three in row a = 3, two in row a = 4, two in row a = 6 and one in row a = 12 — eighteen in total, with the diagonal cells stroked amber. Right-hand annotations list the counts and their multiples. A bold line reads 6 + 4 + 3 + 2 + 2 + 1 = 18 filled cells, and footnotes explain the row readings, the always-filled diagonal, and that a relation is a subset of the thirty-six pairs.',
      ),
    },
    {
      kind: 'table',
      caption: 'The divisibility census, row by row — every row engine-pinned, the total the lesson’s 18. Read the divider down the left, what it divides across the middle, and the pair count at the right; the diagonal pairs (a, a) appear in every row because every element divides itself, and the last column sums to |R|. The row census 6, 4, 3, 2, 2, 1 is the register the quiz and the exercise ladder drill.',
      head: ['divider a', 'what a divides in D', 'the pairs of the row', 'row count'],
      rows: [
        ['1', 'all of D — 1, 2, 3, 4, 6, 12', '(1,1), (1,2), (1,3), (1,4), (1,6), (1,12)', '6'],
        ['2', '2, 4, 6, 12', '(2,2), (2,4), (2,6), (2,12)', '4'],
        ['3', '3, 6, 12', '(3,3), (3,6), (3,12)', '3'],
        ['4', '4, 12', '(4,4), (4,12)', '2'],
        ['6', '6, 12', '(6,6), (6,12)', '2'],
        ['12', '12 alone', '(12,12)', '1'],
        ['total', '—', 'the 18 pairs of R', '18'],
      ],
    },
    {
      kind: 'equation',
      latex: 'R \\subseteq A \\times B, \\qquad 0 \\le |R| \\le |A \\times B| = mn \\tag{1.3}',
      note: 'A relation is a SUBSET of the product, so its pair-count runs from 0 (the empty relation) to mn (the full relation). At D × D: between 0 and 36 pairs; divisibility’s 18 sits exactly halfway — a coincidence of this witness, noted honestly, not a law. At a 3-set: between 0 and 9, with the identity relation’s 3 pairs the diagonal minimum that any reflexive relation must contain.',
    },
    {
      kind: 'para',
      text: 'Price the EXTREMES, because they bracket every question the register asks. On a 3-set A = {0, 1, 2}: the EMPTY relation holds no pairs at all — 0, the empty subset; the IDENTITY relation holds exactly the diagonal pairs (0,0), (1,1), (2,2) — 3 pairs, the tinted diagonal of Figure F2 arriving on schedule — and the FULL relation holds all of A × A — 9 pairs, the whole grid, |R| = 9 = |A × A|. Every relation on a 3-set lives between 0 and 9 pairs; every relation on the 6-set D lives between 0 and 36; the divisibility relation’s 18 is one interior point of that range. The identity 3 and the full 9 are the two extremes the examination register quotes as anchors: no relation on a 3-set has fewer than 0 or more than 9 pairs, and the reflexive ones cannot go below the identity’s 3.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The count trap: 18, not 36, not 21, not 6',
      text: 'The engineered distractors for a relation pair-count, priced once each. 36 is the whole product — the answer of a candidate who read “relation on D” as “D × D” and forgot the SUBSET; only the pairs that PASS the criterion belong. 21 is the triangular census 6 + 5 + 4 + 3 + 2 + 1 — the register of an at-most relation, imported where divisibility does not wear it: divisibility is not a comparison of sizes. 6 is the diagonal alone — the reflexive pairs — forgetting that 1, 2, 3, 4 and 6 also divide other elements. And 15 is the unordered handshake C(6,2) — the register of section six, arriving early: a relation on D holds ORDERED pairs (a, b), a first and b second, so the unordered census never applies. The honest method is the row census: 6 + 4 + 3 + 2 + 2 + 1 = 18, one row at a time, exactly as the matrix inks it.',
    },
    {
      kind: 'para',
      text: 'Name the door this section opens, because it is the widest in the book. CHAPTER 5 — RELATIONS — builds its entire theory on the one-line definition above: reflexivity (does the relation hold the diagonal?), symmetry (does (a, b) in R force (b, a) in R?), transitivity (do (a, b) and (b, c) force (a, c)?) — the properties that sort relations into orders and equivalences, the mathematics of databases, of preference, of congruence. Its ground is laid HERE: chapter 5 will not rebuild what a relation is, it will assume this lesson’s subset-of-a-product and spend its pages on what relations DO. The divisibility relation, for the record, will return there wearing a name — a partial order — reflexive, antisymmetric, transitive; those three words are chapter 5’s to define, and this lesson’s to point at. Meanwhile the chapter’s last construction asks the question a relation quietly raises: a relation is a subset of a product — so how many subsets does a set have at all?',
    },

    /* -------------------------------------------------------------- */
    /* 4. the power set                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Power Set' },
    {
      kind: 'para',
      text: 'A relation was a subset of a product, and the product D × D owned 36 pairs of which the relation claimed 18 — a halfway house that raises its own question: how many subsets can a set claim AT ALL? The question deserves a construction of its own, because its answer is not a member count but a count of SETS. Take a set A and gather every subset of A into one new set — the set of sets — and you have built the second great structure of this lesson. Where the cartesian product makes one set out of many (all the pairs from two), the power set makes many sets out of one (all the subsets of A): the two constructions are dual, and the chapter saves the deepest census it owns for this one.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Power set',
      text: 'The power set ℘(A) is said to be the set of all subsets of A — ℘(A) = {S : S ⊆ A}, the set whose elements are exactly the subsets of A, so that S ∈ ℘(A) means S ⊆ A. Thus ℘({1, 2}) = {∅, {1}, {2}, {1,2}}: four elements, each one itself a set — the empty set, the two singletons, and the pair. The empty subset belongs to every power set (∅ ⊆ A always, vacuously — 1.4’s truth), and A itself belongs to its own power set (A ⊆ A): the two extreme subsets bracket all the others.',
    },
    {
      kind: 'para',
      text: 'Climb the ladder rung by rung, roster in hand — the engine pinned every rung, and Figure F6 draws them all. RUNG ZERO: A = ∅. One subset exists — the empty set is a subset of itself, vacuously — so ℘(∅) = {∅} and |℘(∅)| = 1: the power set of the empty set has exactly one element, and that element is the empty set. RUNG ONE: A = {1}. Two subsets — ∅ and {1} — so |℘({1})| = 2. RUNG TWO: A = {1, 2}. Four subsets, all listed: ∅, {1}, {2}, {1,2} — so |℘({1,2})| = 4. RUNG THREE: A = {1, 2, 3}. Eight subsets, all listed: ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3} — so |℘({1,2,3})| = 8. The rung census reads 1, 2, 4, 8 — which is 2⁰, 2¹, 2², 2³, the doubling census — and the ladder is not done: it continues 16, 32, 64, … exactly as far as you care to climb.',
    },
    {
      kind: 'figure',
      caption: 'The power-set ladder, every roster listed: rung zero |℘(∅)| = 1 (the lone subset ∅), rung one |℘({1})| = 2 (∅, {1}), rung two |℘({1,2})| = 4 with the full roster ∅, {1}, {2}, {1,2} drawn in full — the pinned display — and rung three |℘({1,2,3})| = 8 with all eight subsets as chips: ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}, the {1,3} chip highlighted as the bit-string bridge of Figure F7. Red ×2 arrows connect the rung counts 1 → 2 → 4 → 8 at the right, and the doubling strip names the census: 2⁰, 2¹, 2², 2³ = 1, 2, 4, 8.',
      svg: dm106F6(
        'The power-set ladder: four rungs with rosters of one, two, four and eight subsets, doubling arrows between the rung counts, and the census 2 to the n as 1, 2, 4, 8',
        'Four horizontal rungs. Each shows a set A on the left (∅, {1}, {1,2}, {1,2,3}), its power-set roster as chips in the middle — one chip ∅; two chips ∅ and {1}; four chips ∅, {1}, {2}, {1,2}; and eight chips ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3} with {1,3} highlighted — and a count on the right: 1, 2, 4, 8, joined by red times-two arrows. A strip reads the doubling census 2⁰, 2¹, 2², 2³ equals 1, 2, 4, 8. Footnotes state that each element added doubles the census because every existing subset returns twice, and that the induction proof belongs to chapter 3.',
      ),
    },
    {
      kind: 'table',
      caption: 'The power-set ladder as a table — the doubling census 1, 2, 4, 8 with every roster in full, every rung engine-pinned. Read it as the ladder of Figure F6 in rows: the set, its size, its complete power set, and the census |℘(A)| = 2ⁿ. The last column doubles all the way down, which is the theorem; the middle column is the honest evidence that nothing was skipped.',
      head: ['the set A', '|A|', 'the roster of ℘(A), in full', '|℘(A)| = 2ⁿ'],
      rows: [
        ['∅', '0', '{∅} — the empty set alone', '1 = 2⁰'],
        ['{1}', '1', '{∅, {1}}', '2 = 2¹'],
        ['{1,2}', '2', '{∅, {1}, {2}, {1,2}}', '4 = 2²'],
        ['{1,2,3}', '3', '{∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}}', '8 = 2³'],
      ],
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The subset census: |℘(A)| = 2ⁿ',
      text: 'For a finite set A with |A| = n, the power set ℘(A) holds exactly 2ⁿ subsets — witnessed at the ladder 1, 2, 4, 8 for n = 0, 1, 2, 3. The census is structural: a subset S is decided element by element, and each element of A is independently IN or OUT of S — two choices each, n elements, 2 × 2 × ⋯ × 2 = 2ⁿ subsets. The honest bookkeeping is the bijection argument of section five (subsets pair with bit strings); the formal proof by INDUCTION is chapter 3’s ground — the domino chapter exists to certify censuses of exactly this shape, and this one is its first client. Here the chapter owns the census and the witnesses; there it will own the proof.',
    },
    {
      kind: 'equation',
      latex: '\\wp(A) = \\{S : S \\subseteq A\\}, \\qquad |\\wp(A)| = 2^{n} \\;\\text{ for } |A| = n \\tag{1.4}',
      note: 'The power-set clause with its census. The ladder: |℘(∅)| = 1, |℘({1})| = 2, |℘({1,2})| = 4, |℘({1,2,3})| = 8 — the doubling census 2⁰, 2¹, 2², 2³ = 1, 2, 4, 8, every rung engine-pinned and every roster listed in Figure F6 and the table above.',
    },
    {
      kind: 'para',
      text: 'See the doubling happen, because the mechanism explains the theorem. When a newcomer joins A, every OLD subset survives untouched — the newcomer is simply not invited — and every old subset also returns with the newcomer IN. Four subsets of {1,2} become the eight of {1,2,3}: ∅ splits into ∅ and {3}; {1} splits into {1} and {1,3}; {2} into {2} and {2,3}; {1,2} into {1,2} and {1,2,3}. Nothing is lost and everything doubles — 4 → 8 — and the same split runs at every rung: 1 → 2 → 4 → 8 → 16 → ⋯. So the subset census and the outfit census are the same principle at different costumes: independent choices multiply. An outfit was shirt AND trousers AND shoes, 2·3·4 = 24; a subset is element 1 in-or-out AND element 2 in-or-out AND element 3 in-or-out, 2·2·2 = 2³ = 8. The multiplication principle does not care whether the choices come from different categories or the same two-valued switch repeated.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The nested-doll trap: ∅ versus {∅}',
      text: 'The empty set wears two costumes and the register prices the confusion. COSTUME ONE: ∅ is a SUBSET of every set — ∅ ⊆ {1,2,3} — so ∅ ∈ ℘(A) for every A. COSTUME TWO: {∅} is a set with exactly one element, namely ∅ — so {∅} ∈ ℘(A) only when ∅ ∈ A, which almost never happens. The two facts together price the classic traps: |℘(∅)| = 1, NOT 0 — the power set of the empty set is {∅}, one element, not empty, because the empty set is a subset of itself; and ℘(∅) ≠ ∅, the two are different sets with different censuses (1 versus 0). Last caution: the elements of ℘({1,2}) are SETS — 1 ∈ {1,2} but 1 ∉ ℘({1,2}), while {1} ∈ ℘({1,2}); membership changes costume as you cross the ℘. Track the braces and the traps die.',
    },
    {
      kind: 'para',
      text: 'The census runs the whole chapter’s doubling ladder, and 1.1 planted every rung. The subsets of a 4-element set: 2⁴ = 16. Of an 8-element set: 2⁸ = 256 — the byte, 1.1’s information census, reread as a power set: a byte’s 256 patterns are the subsets of an 8-element set, one bit per element. Of a 10-element set: 2¹⁰ = 1024, 1.1’s ten-bit register. The powers-of-two ladder that opened the chapter as the census of BIT PATTERNS returns at its close as the census of SUBSETS — and the next section shows these are not two applications of one number but ONE construction read twice: a subset of an n-element set and a bit string of length n are the same object in two costumes, paired by a bijection. That pairing is the bridge to Boolean algebra, and this lesson ends on it.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the bit-string bijection                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Bit-String Bijection' },
    {
      kind: 'para',
      text: 'Fix A = {1, 2, 3} in that order, take any subset S, and read it off as a STRING of three bits: position 1 holds 1 if 1 ∈ S and 0 if not; position 2 answers for 2; position 3 for 3. The dictionary works both directions — a subset names a string, a string names a subset — and the engine pinned four of the eight pairings: ∅ ↔ 000 (nothing in), {2} ↔ 010 (only 2 in), {1,3} ↔ 101 (1 and 3 in, 2 out), {1,2,3} ↔ 111 (everything in). The other four fill the same table: {3} ↔ 001, {2,3} ↔ 011, {1} ↔ 100, {1,2} ↔ 110. Eight subsets, eight strings, ONE pairing — Figure F7 draws every arrow. A pairing that runs out of neither side and doubles neither is a BIJECTION, and bijections are the honest way to count anything: two sets in bijection own the same census, whatever they look like.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Bit string and the subset dictionary',
      text: 'A bit string of length n is said to be a sequence of n symbols, each 0 or 1. The bit-string dictionary on A = {1, 2, …, n} is said to be the pairing that matches each subset S ⊆ A with the bit string whose i-th position holds 1 exactly when i ∈ S, and 0 otherwise. Thus {1,3} ↔ 101, {2} ↔ 010, ∅ ↔ 000 and {1,2,3} ↔ 111; the pairing is a bijection, and at general n it matches the 2ⁿ subsets of A with the 2ⁿ bit strings of length n — the same census, read on both sides.',
    },
    {
      kind: 'figure',
      caption: 'The bit-string bijection, all eight arrows drawn: the 8 subsets of {1,2,3} on the left — ordered by their strings, ∅, {3}, {2}, {2,3}, {1}, {1,3}, {1,2}, {1,2,3} — paired one-to-one with the 8 bit strings 000 through 111 on the right, with the four engine-pinned pairings ∅ ↔ 000, {2} ↔ 010, {1,3} ↔ 101 and {1,2,3} ↔ 111 highlighted in amber double-headed arrows. The position legend beneath — position 1, position 2, position 3, a 1 means IN and a 0 means OUT — is the whole grammar; the footnotes carry the bijection verdict, the same census 2³ = 8 on both sides, and the ch.8 door: the right column is Boolean algebra’s element set.',
      svg: dm106F7(
        'The bit-string bijection: eight subsets of {1,2,3} paired by double-headed arrows with the eight bit strings 000 through 111, with the pairings for the empty set, {2}, {1,3} and the full set highlighted',
        'Two columns of eight chips joined by horizontal double-headed arrows. Left column, top to bottom: ∅, {3}, {2}, {2,3}, {1}, {1,3}, {1,2}, {1,2,3}; right column: 000, 001, 010, 011, 100, 101, 110, 111. The arrows for ∅ with 000, {2} with 010, {1,3} with 101 and {1,2,3} with 111 are amber and heavier than the teal rest. A caption calls the pairing a bijection, a legend explains that each position answers for one element with 1 meaning in and 0 meaning out, and footnotes name the census 2³ = 8 on both sides and the chapter 8 Boolean algebra door.',
      ),
    },
    {
      kind: 'para',
      text: 'WHY does the dictionary work — why exactly 8 strings, no more, no fewer? Because each of the three positions is an independent two-valued switch: element 1 in or out, element 2 in or out, element 3 in or out — 2 × 2 × 2 = 8, the multiplication principle a THIRD time in this lesson (6 = 3·2 for pairs, 24 = 2·3·4 for outfits, 8 = 2·2·2 for subsets). And the argument has an ancestor: 1.1’s branching tree — the eight three-bit strings as the leaves of a doubling tree — was this census all along, drawn before the subset language existed to receive it. The tree’s eight leaves ARE the eight subsets; the string 101 highlighted in 1.1’s Figure is the subset {1,3} highlighted here. The chapter has been building one bijection since its opening page, and this section finally names it.',
    },
    {
      kind: 'derivation',
      title: 'The subset census, argued by the bijection',
      statement: 'Claim: for a finite set A with |A| = n, the power set holds exactly 2ⁿ subsets. The argument: the bit-string dictionary is a bijection between ℘(A) and the bit strings of length n, and the strings number 2ⁿ.',
      steps: [
        {
          label: 'Fix an order',
          formula: 'A = \\{a_1, a_2, \\ldots, a_n\\}',
          explanation: 'List A once and for all — the dictionary reads every subset against this fixed order, exactly as {1, 2, 3} was fixed above. An ordered listing exists for every finite set: list and stop.',
        },
        {
          label: 'Encode each subset',
          formula: 'S \\;\\mapsto\\; s_1 s_2 \\ldots s_n, \\quad s_i = 1 \\iff a_i \\in S',
          explanation: 'Position i answers for element aᵢ: 1 if it is in S, 0 if it is out. Every subset yields exactly one string — the dictionary is a well-defined rule, no choices left open.',
        },
        {
          label: 'Different subsets, different strings',
          formula: 'S \\neq T \\;\\Rightarrow\\; \\text{strings differ}',
          explanation: 'If S and T differ, some element aᵢ belongs to one and not the other; the strings then differ at position i. So no two subsets share a string — the pairing is INJECTIVE, and the 2ⁿ strings can cover at most 2ⁿ subsets.',
        },
        {
          label: 'Every string is claimed',
          formula: 's \\;\\mapsto\\; S = \\{a_i : s_i = 1\\}',
          explanation: 'Given any string, gather the elements whose positions hold 1: that subset encodes back to the string. No string is unclaimed — the pairing is SURJECTIVE, and the 2ⁿ strings cover at least 2ⁿ subsets.',
        },
        {
          label: 'Count the strings',
          formula: '\\underbrace{2 \\times 2 \\times \\cdots \\times 2}_{n} = 2^{n}',
          explanation: 'n positions, two independent choices each — the multiplication principle, 1.1’s census: 8 = 2³ at n = 3, witnessed by the eight strings 000 through 111 of Figure F7.',
        },
      ],
      result: 'The dictionary is a bijection, and a bijection preserves censuses: |℘(A)| = the number of bit strings of length n = 2ⁿ. At n = 3: 8 subsets pair with 8 strings — the ladder 1, 2, 4, 8 is structural, and the formal induction belongs to chapter 3.',
    },
    {
      kind: 'para',
      text: 'One more costume completes the trio — and it is 1.3’s, not this lesson’s. A subset S ⊆ A defines a FUNCTION χS : A → {0, 1}, the characteristic function of S: χS(a) = 1 if a ∈ S, and 0 if a ∉ S. Read the definition again: the characteristic function IS the bit string with its positions indexed by elements of A rather than by 1, 2, 3 — one object, two notations. And the census closes in a circle: 1.3 pinned that the functions from a 3-set to a 2-set number 2³ = 8, and this lesson has pinned that the subsets of a 3-set number 8. The SAME census, read twice — 8 subsets, 8 characteristic functions, 8 bit strings — one bijection wearing all three coats. When a counting question surprises you with the same answer from two directions, look for the bijection underneath; this one is the friendliest in the book.',
    },
    {
      kind: 'equation',
      latex: '\\chi_S(a) = 1 \\iff a \\in S \\;\\text{ (else } 0\\text{)}, \\qquad \\bigl|\\{f : A \\to \\{0,1\\}\\}\\bigr| = 2^{n} = |\\wp(A)| \\tag{1.5}',
      note: 'The characteristic function clause — 1.3’s object, recalled — with the double census: functions from an n-set to {0, 1} number 2ⁿ (1.3’s register, 2³ = 8 at a 3-set), and subsets of an n-set number 2ⁿ (this lesson’s theorem). The two 2ⁿs are equal because the objects are paired: S ↦ χS is a bijection, the bit-string dictionary in functional dress.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The ch.8 door: bit strings are Boolean algebra’s elements',
      text: 'The right-hand column of Figure F7 is not just a counting device — it is a STRUCTURE, and chapter 8 builds its algebra on it. Take the strings of length n and define: AND (position-wise, both 1), OR (position-wise, either 1), NOT (flip every position) — these are 1.2’s connectives returning, computed digit by digit, and they mirror the set operations exactly: intersection is AND, union is OR, complement is NOT. That mirrored pair of worlds — subsets with ∩ ∪ ᶜ, strings with AND OR NOT — is a BOOLEAN ALGEBRA, chapter 8’s subject and the machine’s home algebra; this lesson’s bijection is the door, and the dictionary is the key. The census 2ⁿ is chapter 8’s first number, the way 6 = 3·2 is this chapter’s; the bridge you just crossed is the one the book will spend a chapter crossing back over.',
    },
    {
      kind: 'para',
      text: 'Take stock, because the chapter’s constructions are now all on the table. The product assembles pairs and tuples — the grammar of addresses; the relation claims a subset of a product — the grammar of connection; the power set gathers every subset — the grammar of choice; the bijection pairs subsets with strings and functions — the grammar of counting things twice and getting the same answer. Four constructions, one multiplication principle underneath them all. What remains is harvest: to set the whole chapter on one page, price its registers one last time, and name the doors ahead.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the chapter in one page — the synthesis close                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter in One Page' },
    {
      kind: 'para',
      text: 'This lesson is the chapter’s synthesis close, and a close should harvest what the whole season grew. Six lessons installed six cargoes, and every one of them is now a tool you have operated, not a word you have met: 1.1 the viewpoint itself — count, do not measure — with the floor/ceiling bridges and the 2ⁿ information census; 1.2 the logic toolkit — connectives as machines, truth tables, quantifiers; 1.3 the working sets — unions, intersections, functions, sequences; 1.4 the proof costumes — direct, contrapositive, contradiction; 1.5 the classified machines — injections, surjections, inverses, composition, the pigeonhole; and this lesson the raw material — products, tuples, relations, power sets, the bijection. The synthesis census table sets all six on one page, with every pinned witness named and every door ahead that will spend it.',
    },
    {
      kind: 'table',
      caption: 'THE CHAPTER SYNTHESIS CENSUS — what lessons 1.1 through 1.6 installed, the engine-pinned witnesses each carries, and where the book ahead cashes each cargo. Read one row per lesson, then read the last column as the chapter’s hand-offs: the proofs certify the censuses, the machines carry them, and this lesson’s constructions are the ground the biggest door (ch. 5) stands on. Every number in the middle column was computed by the pin engine before its lesson was written.',
      head: ['lesson', 'what it installed', 'the pinned witnesses', 'where the book cashes it'],
      rows: [
        ['1.1 Continuous versus Discrete', 'the discrete viewpoint: BETWEEN as referee; floor and ceiling; the 2ⁿ information census', '24.7 °C vs the census of 31; ⌊−2.7⌋ = −3; 2¹⁰ = 1024, the byte 256', 'ch. 2 growth rates; ch. 8’s two-valued world'],
        ['1.2 The Logic Toolkit, Assembled', 'the connectives as machines; truth tables; quantifiers in working form', 'the 4-row table; 8 rows at three variables; 16 binary connectives', 'every proof ahead; ch. 8’s gates'],
        ['1.3 Sets, Functions and Sequences at Work', 'sets, functions, sequences; inclusion-exclusion at witness scale; the function census', '22 + 18 − 9 = 31 of 40; 2³ = 8 functions; 2047 = 2¹¹ − 1', 'ch. 4 counting; this lesson’s subsets'],
        ['1.4 Implication, Contrapositive and Contradiction', 'the proof costumes: direct, contrapositive, contradiction', 'p→q ≡ ¬q→¬p; √2 = 1.4142136 irrational by descent', 'ch. 3 induction; the counting proofs'],
        ['1.5 Surjections, Injections, Inverses and Composition', 'the machines classified; composition; the pigeonhole', 'g∘f(3) = 16 vs f∘g(3) = 10; 4³ = 64 functions; 17 mod 5 = 2', 'ch. 5 functions as relations; ch. 2 analysis'],
        ['1.6 Cartesian Products and Power Sets — THIS lesson', 'products, tuples, relations as subsets of a product, power sets, the bit-string bijection', '6 = 3·2; 24 = 2·3·4; 18 pairs on D; 8 = 2³ subsets; the ladder 1, 2, 4, 8', 'ch. 5’s ground; ch. 8’s bridge; ch. 3’s first theorem'],
      ],
    },
    {
      kind: 'para',
      text: 'The toolkit in one breath, because a synthesis should also be a recitation. THE REFEREE: between any two values of a continuous quantity a third exists; on a discrete register the word BETWEEN fails — that is 1.1, and it is why this book counts. THE MACHINES: the connectives compute, the truth table audits them, the quantifiers range — that is 1.2, the grammar every proof speaks. THE MATERIAL: sets hold, functions map, sequences run — that is 1.3, and its inclusion-exclusion 22 + 18 − 9 = 31 already counted the unions. THE COSTUMES: to prove an implication, prove its contrapositive; to prove a negative, suppose the positive and descend — that is 1.4, √2 its classic witness. THE CLASSIFICATION: one-to-one, onto, invertible, composable — that is 1.5, with composition refusing to commute at g∘f(3) = 16 vs f∘g(3) = 10. And THE CONSTRUCTIONS: the product, the relation, the power set, the bijection — this lesson, whose registers 6, 9, 18, 24 and ladder 1, 2, 4, 8 the quiz below drills one last time.',
    },
    {
      kind: 'para',
      text: 'One contrast remains to be priced, and it belongs to this closing page because it is the door out. Six people meet, and each pair shakes hands exactly once: how many handshakes? Run the chapter’s whole toolkit on it. The grid is People × People — 6 × 6 = 36 cells, this lesson’s square census. The diagonal 6 cells are forbidden: nobody shakes their own hand, and those diagonal pairs (a, a) are exactly the identity relation wearing a party costume. That leaves the off-diagonal 30 = 6·5 — the ordered pairs of distinct people, the product census at the register 6·5 = 30. But a handshake is MUTUAL: the pair (A, B) and the pair (B, A) are one handshake, not two — the ordered grid counted it twice, once at each mirror cell. So the honest unordered census halves: 30 ÷ 2 = 15, written C(6,2) = 15. The ordered law and the unordered law differ by exactly a division by 2, and knowing WHEN to halve — when the pair is unordered — is the entire question.',
    },
    {
      kind: 'equation',
      latex: '\\text{ordered: } n(n-1) = 6 \\cdot 5 = 30, \\qquad \\text{unordered: } \\frac{n(n-1)}{2} = \\frac{30}{2} = 15 = C(6, 2) \\tag{1.6}',
      note: 'The handshake contrast — chapter 4’s first census, previewed at the chapter close. Ordered pairs of distinct people: 6·5 = 30, the off-diagonal of the 6 × 6 grid; unordered pairs: 30 ÷ 2 = 15 = C(6,2), because each mutual pair was counted at both mirror cells. Divide by 2 exactly when the pair is unordered — the law 1.1 first met as C(10,2) = 45, and chapter 4 will industrialize into permutations and combinations.',
    },
    {
      kind: 'figure',
      caption: 'The chapter synthesis map: the six stations of chapter 1 on one green spine — 1.1 the viewpoint, 1.2 the logic toolkit, 1.3 the sets and functions, 1.4 the proof costumes, 1.5 the machines, 1.6 the products and power sets (orange ring — THIS LESSON, the close) — and, beneath, the book’s seven doors: ch.2 algorithms, ch.3 induction (the 2ⁿ proof’s formal home), ch.4 counting, ch.5 relations (amber door — its ground is laid in this lesson), ch.6–7 graphs and trees, ch.8 Boolean algebra (orange door — the bit strings’ algebra), ch.9 machines. Two dashed flags mark the special hand-offs from 1.6: ch.5’s ground and ch.8’s bridge. The footnotes carry the registers 6, 9, 18, 24 and the ladder 1, 2, 4, 8 as the chapter’s cash.',
      svg: dm106F8(
        'The chapter synthesis map: six station badges 1.1 through 1.6 on a spine, with seven door panels for chapters 2 through 9 below, the relations and Boolean doors flagged from this lesson',
        'A horizontal green spine with six white ring-badges labelled 1.1 to 1.6, each with two caption lines: the viewpoint, logic toolkit, sets and functions, proof costumes, the machines, and products and power sets marked this lesson the close. Below, a row of seven door panels: ch.2 algorithms, ch.3 induction, ch.4 counting, ch.5 relations highlighted amber with the note ground: THIS lesson, ch.6–7 graphs, ch.8 Boolean highlighted orange as the strings’ algebra, and ch.9 machines. Dashed arrows from the 1.6 badge flag ch.5’s ground and the bit strings cashed at ch.8. Footlines recite the six stations and the seven doors.',
      ),
    },
    {
      kind: 'list',
      items: [
        'ch. 2 — ALGORITHMS: pseudocode, growth of functions, complexity — the multiplication censuses of chapter 1 priced in running time',
        'ch. 3 — INDUCTION: the domino proof machine; this lesson’s subset census |℘(A)| = 2ⁿ returns with its formal proof',
        'ch. 4 — COUNTING: permutations, combinations, inclusion-exclusion — the handshake contrast 30 versus 15 industrialized',
        'ch. 5 — RELATIONS: reflexivity, symmetry, transitivity, orders, equivalences — built on THIS lesson’s subset-of-a-product; the ground is laid',
        'ch. 6–7 — GRAPHS AND TREES: vertices, edges, connectivity, traversals — products of vertices with vertices, drawn as diagrams',
        'ch. 8 — BOOLEAN ALGEBRA: the bit strings’ algebra — AND, OR, NOT meeting ∩, ∪, complement through this lesson’s bijection',
        'ch. 9 — MACHINES: gates, circuits, finite states — the book ends at the computer-science doorstep, discrete to the last digit',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS register: three censuses, every distractor priced',
      text: '(1) THE PRODUCT CENSUS: |A × B| = mn — witnesses 6 = 3·2, 9 = 3², 64 = 8·8; the engineered distractors are 5 (the off-by-one that forgets a row or column), 9 imported where 6 belongs (the square census dressing as the rectangular one), and 9 = 2 + 3 + 4 (the sum wearing the product’s coat — the outfit register). (2) POWER-SET SIZES: |℘(A)| = 2ⁿ, the ladder 1, 2, 4, 8 at n = 0..3; the distractors are 3 (the set’s own size), 9 (the product census imported), 2n (the linear guess), and 0 for |℘(∅)| (the nested-doll trap — the honest answer is 1, the set {∅}). (3) RELATION PAIR-COUNTS: the divisibility witness holds 18 of 36; the identity on a 3-set has 3 pairs and the full relation 9 = |A × A|; the distractors are 36 (the whole product), 21 (the triangular register), 6 (the diagonal alone) and 15 (the unordered handshake imported). In the GATE register all three arrive as multiple choice with these exact engineered wrong answers; in the university course as working problems with the row census demanded — the same mathematics wearing two coats, and the ladder below drills both.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the product dossier',
      steps: [
        'Take A = {1, 2, 3} and B = {x, y}: the roster is {(1, x), (1, y), (2, x), (2, y), (3, x), (3, y)} — six pairs, |A × B| = 6 = 3·2, with the witnesses (1, x) and (3, y) inside and (x, 1) outside: the pair (1, x) ≠ (x, 1).',
        'Square it: on A = {0, 1, 2}, the product A × A holds 9 = 3² pairs, splitting into the diagonal 3 — (0,0), (1,1), (2,2) — and the off-diagonal 6 = 3·2 of distinct elements.',
        'Scale it: the chessboard is Files × Ranks, 8×8 = 64 squares; the wardrobe is Shirts × Trousers × Shoes, 2·3·4 = 24 outfits; the screen is Columns × Rows, 1920 × 1080 = 2,073,600 pixels.',
        'Refuse the commute trap: A × B ≠ B × A — the roster of B × A reads (x, 1), (x, 2), (x, 3), (y, 1), (y, 2), (y, 3) — but the sizes agree, 6 = 2·3 both ways: equal censuses, different sets.',
      ],
      answer: 'The registers: 6 = 3·2 on the pinned roster; 9 = 3 + 6 on the square; 64 = 8·8 on the board; 24 = 2·3·4 on the wardrobe — one multiplication principle, every product; the order law (1, x) ≠ (x, 1) keeps the cells distinct.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the relation census and its extremes',
      steps: [
        'Define R on D = {1, 2, 3, 4, 6, 12}: R holds (a, b) exactly when a divides b — a subset of the 36-cell grid D × D.',
        'Row census: 1 divides 6 (all of D); 2 divides 4 — 2, 4, 6, 12; 3 divides 3 — 3, 6, 12; 4 divides 2 — 4, 12; 6 divides 2 — 6, 12; 12 divides 1 — 12 alone: the row counts 6, 4, 3, 2, 2, 1.',
        'Total: 6 + 4 + 3 + 2 + 2 + 1 = 18 pairs — the pinned census, drawn cell by cell on the matrix of Figure F5.',
        'Bracket it: on a 3-set the extremes are the empty relation 0, the identity 3 (the diagonal), and the full relation 9 = |A × A| — and every relation on the 6-set D lives between 0 and 36, with 18 one interior point.',
      ],
      answer: '18 pairs on D — the row census 6, 4, 3, 2, 2, 1 totalling 18 of 36; on a 3-set the anchors are identity 3 and full 9, and the halving of 36 is a coincidence, not a law.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the power set and the dictionary',
      steps: [
        'Climb the ladder with rosters: |℘(∅)| = 1 (the roster {∅}); |℘({1})| = 2 (∅, {1}); |℘({1,2})| = 4 (∅, {1}, {2}, {1,2}); |℘({1,2,3})| = 8 — all eight: ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}.',
        'Read the doubling: 1, 2, 4, 8 = 2⁰, 2¹, 2², 2³ — each element added doubles the census, every old subset returning twice.',
        'Run the dictionary: ∅ ↔ 000, {2} ↔ 010, {1,3} ↔ 101, {1,2,3} ↔ 111 — the four pinned pairings, and the other four fill the table.',
        'Read the census twice: 8 subsets, and 1.3’s register says 2³ = 8 functions from {1,2,3} to {0,1} — the same number because the dictionary is a bijection: subsets ARE characteristic functions ARE bit strings.',
      ],
      answer: 'The ladder 1, 2, 4, 8 with every roster listed; the dictionary pinned at ∅ ↔ 000, {2} ↔ 010, {1,3} ↔ 101, {1,2,3} ↔ 111; and the double census 8 = 2³ = 8 — subsets, functions, strings, one bijection.',
    },
    {
      kind: 'para',
      text: 'The chapter walked one last time. 1.1 drew the line between the worlds and priced the byte; 1.2 assembled the logic; 1.3 put the sets to work; 1.4 taught the costumes on √2 = 1.4142136; 1.5 classified the machines at g∘f(3) = 16 vs f∘g(3) = 10; and 1.6 — this lesson — built the product (6 = 3·2, 24 = 2·3·4, 64 = 8·8), housed the relations in it (18 of 36), raised the power set (1, 2, 4, 8) and crossed the bijection to the bit strings ({1,3} ↔ 101), the bridge chapter 8 will spend a chapter crossing back over. The viewpoint is now fully armed: structures to be counted, algorithms to run the counting, proofs to certify it — the continents of 1.1’s map, waiting. Chapter 2 opens with algorithms; the quiz and the ladder below are the chapter’s last toll, and the ticket they buy reads: you can build what mathematics runs on.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [4, 3, 2, 4, 1] — PINNED, exact 43241)                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'What is |{1,2,3} × {x,y}|, and which entries does the roster hold?',
          options: [
            '3 — one pair per element of the first set: the second coordinate is determined by the first',
            '5 — the six grid cells minus the one corner where both coordinates coincide, an invisible cell until you count',
            '9 = 3² — the square census: any product built from a 3-set holds nine pairs',
            '2 — one pair per element of the second set: the first coordinate merely labels the column',
            '6 = 3·2 — the roster (1,x), (1,y), (2,x), (2,y), (3,x), (3,y), one pair per grid cell',
          ],
          answer: 4,
          explain: 'Run the grid: 3 rows for the elements of {1,2,3}, 2 columns for {x,y}, one cell per ordered pair — |A × B| = 6 = 3·2, option (e), and the roster holds the witnesses (1, x) and (3, y). Option (a) counts only the first coordinates: the second coordinate is FREE, one full column per row — the pair census multiplies, it does not take one choice per element. Option (b) is an off-by-one with no census behind it: the grid’s six cells are structural, and none of them “coincides” — the product holds pairs of DIFFERENT sets, so no diagonal is removed. Option (c) imports the square census 9 = 3², which belongs to A × A on {0,1,2} — the wrong product at the wrong register. Option (d) counts the columns alone, the mirror error of (a).',
        },
        {
          q: 'Under the bit-string dictionary on {1,2,3}, which string codes the subset {1,3}?',
          options: [
            '111 — every position switched on: the full set {1,2,3} itself',
            '110 — the subset’s elements read as a run of 1s from the left, then padded',
            '000 — nothing switched on: the empty set ∅',
            '101 — position 1 on (1 is in), position 2 off (2 is out), position 3 on (3 is in)',
            '010 — the middle position only, which codes {2}',
          ],
          answer: 3,
          explain: 'The dictionary answers position by position: 1 ∈ {1,3}, so position 1 holds 1; 2 ∉ {1,3}, so position 2 holds 0; 3 ∈ {1,3}, so position 3 holds 1 — the string is 101, option (d), one of the four engine-pinned pairings, with ∅ ↔ 000, {2} ↔ 010 and {1,2,3} ↔ 111 its siblings. Option (a) is the full set’s string: 111 codes {1,2,3}, all three elements in. Option (b) invents a run-then-pad rule the dictionary does not own — positions answer for FIXED elements, not for “however many are in”. Option (c) is the empty set’s string, the opposite subset. Option (e) is {2}’s string — the dictionary of 1.6’s Figure F7, read on the wrong row.',
        },
        {
          q: 'How many pairs does the divisibility relation hold on D = {1,2,3,4,6,12}?',
          options: [
            '36 = 6·6 — the whole grid D × D: on divisors, everything divides everything',
            '6 — the diagonal alone: every element divides itself and nothing more',
            '18 — the row census 6 + 4 + 3 + 2 + 2 + 1, one row per divider, only the dividing pairs inked',
            '21 = 6 + 5 + 4 + 3 + 2 + 1 — the triangular register of an at-most relation',
            '12 — half of the outfit census 24, since D has six elements and outfits halve',
          ],
          answer: 2,
          explain: 'A relation is a SUBSET of D × D, so count the filled cells row by row: 1 divides all 6 elements; 2 divides 4 — the pairs (2,2), (2,4), (2,6), (2,12); 3 divides 3; 4 divides 2; 6 divides 2; 12 divides 1 — the row census 6, 4, 3, 2, 2, 1 totalling the pinned 18, option (c). Option (a), 36, is the FULL relation |D × D|: it forgets the subset — most pairs fail the criterion (2 does not divide 3). Option (b), 6, is the identity relation — the diagonal — forgetting that 1, 2, 3, 4 and 6 each divide more than themselves. Option (d), 21, is the triangular census of an at-most relation: divisibility compares multiples, not sizes. Option (e), 12, borrows the outfit register 24 = 2·3·4 and halves it — no law connects wardrobes to divisors.',
        },
        {
          q: 'A wardrobe holds 2 shirts, 3 trousers and 4 pairs of shoes. How many distinct outfits — one choice from each category — exist?',
          options: [
            '9 = 2 + 3 + 4 — the categories pool their choices',
            '6 = 2·3 — the shirt and the trousers decide the outfit; the shoes are an accessory',
            '25 = 24 + 1 — the empty outfit, wearing nothing at all, counts as an outfit too',
            '23 = 24 − 1 — the outfit that repeats yesterday’s choice is not an outfit',
            '24 = 2·3·4 — each coordinate chosen independently, so the censuses multiply',
          ],
          answer: 4,
          explain: 'An outfit is a 3-tuple (shirt, trousers, shoes) with one independent choice per coordinate: 2 choices of shirt, 3 of trousers, 4 of shoes — 2·3·4 = 24, option (e), the pinned census drawn as the 24-leaf tree of Figure F4. Option (a), the sum 9, counts the GARMENTS — choices combine, they do not queue; this is the register’s most profitable wrong answer. Option (b), 6 = 2·3, is the shirt-and-trouser census: the shoe coordinate is as independent as the others and cannot be dropped. Option (c) invents an “empty outfit” — an empty coordinate would make the product itself empty (Shirts × Trousers × ∅ = ∅), not add one. Option (d) subtracts a “repeat” the census never counted: the 24 tuples are distinct, and repetition of an OUTFIT is not a member of the product at all.',
        },
        {
          q: 'Six people meet and each pair shakes hands exactly once. What are the ordered and the unordered censuses?',
          options: [
            '30 ordered and 30 unordered — order is irrelevant to a handshake, so both censuses agree',
            '30 ordered and 15 unordered — the grid counts each mutual pair twice, (A,B) and (B,A), so the honest census halves: 6·5 = 30, C(6,2) = 15',
            '15 ordered and 30 unordered — the mutual pairs double when the listing is made',
            '36 ordered and 18 unordered — all 6 × 6 cells count, then halve',
            '6 ordered and 3 unordered — one shake per person, then halve',
          ],
          answer: 1,
          explain: 'Build the grid People × People: 36 cells, of which the diagonal 6 are the identity pairs (a, a) — no self-handshakes — leaving the off-diagonal 30 = 6·5 ordered pairs of distinct people. Each handshake is mutual, so the grid holds it twice, at (A,B) and at its mirror (B,A): the unordered census halves, 30 ÷ 2 = 15 = C(6,2), option (b). Option (a) refuses the halving: the ORDERED census genuinely counts A-shakes-B and B-shakes-A as two pairs — that is what order means, and the pair law (A,B) ≠ (B,A) enforces it. Option (c) inverts the registers. Option (d) keeps the diagonal: (A,A) names nobody shaking hands. Option (e) counts people, not pairs — chapter 4’s door, priced here and industrialized there.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Product and Power-Set Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'List the roster of {1,2,3} × {x,y} in full, count it, and verify that (1,x) and (3,y) belong while (x,1) does not.',
            solution: [
              'State the clause: A × B holds the ordered pairs (a, b) with a from {1,2,3} and b from {x,y} — first coordinate from the numbers, second from the letters.',
              'List by rows: 1 pairs with x and y — (1,x), (1,y); 2 gives (2,x), (2,y); 3 gives (3,x), (3,y).',
              'Count: 3 rows × 2 columns = 6 cells, one pair each — |A × B| = 6 = 3·2.',
              'Check membership: (1,x) and (3,y) sit in the roster, engine-pinned; (x,1) does not — its first coordinate x is not an element of {1,2,3}, and the pair (1,x) ≠ (x,1).',
            ],
            answer: 'The roster {(1,x), (1,y), (2,x), (2,y), (3,x), (3,y)}; |A × B| = 6 = 3·2; (1,x), (3,y) ∈ A × B while (x,1) ∉ A × B.',
          },
          {
            q: 'List every subset of ∅, of {1}, and of {1,2}, and state the three census values as powers of two.',
            solution: [
              '∅: the empty set is a subset of itself, vacuously — ℘(∅) = {∅}, so |℘(∅)| = 1 = 2⁰.',
              '{1}: the subsets are ∅ and {1} — |℘({1})| = 2 = 2¹.',
              '{1,2}: the subsets are ∅, {1}, {2}, {1,2} — all four listed, |℘({1,2})| = 4 = 2².',
              'Read the ladder: 1, 2, 4 — the doubling census, each rung twice the one below.',
            ],
            answer: '|℘(∅)| = 1 with roster {∅}; |℘({1})| = 2 with roster ∅, {1}; |℘({1,2})| = 4 with roster ∅, {1}, {2}, {1,2} — the census 2⁰, 2¹, 2² = 1, 2, 4.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'For A = {0,1,2}, list the nine pairs of A × A, split them into diagonal and off-diagonal, and verify the total 9 = 3².',
            solution: [
              'List by rows: (0,0), (0,1), (0,2); (1,0), (1,1), (1,2); (2,0), (2,1), (2,2) — nine pairs.',
              'Split: the diagonal (0,0), (1,1), (2,2) — 3 pairs, first coordinate equal to second; the remaining six are off-diagonal.',
              'Price the off-diagonal: 3 choices for the first coordinate, then 2 choices left for the second — 6 = 3·2, ordered pairs of distinct elements.',
              'Total: 3 + 6 = 9 = 3² — the square census |A × A| = |A|².',
            ],
            answer: 'Nine pairs; diagonal 3 — (0,0), (1,1), (2,2); off-diagonal 6 = 3·2; total 3 + 6 = 9 = 3².',
          },
          {
            q: 'A wardrobe holds 2 shirts, 3 trousers and 4 pairs of shoes. Count the outfits by the multiplication principle, name the principle’s home lesson, and refute the sum 2 + 3 + 4 = 9.',
            solution: [
              'An outfit is a 3-tuple (shirt, trousers, shoes) — one independent choice per coordinate.',
              'Multiply: 2·3·4 = 24 outfits — the census drawn as the 24-leaf tree of Figure F4.',
              'Name the principle: the fundamental principle of counting, banked in Advanced Algebra as the lesson aa-the-fundamental-principle-of-counting.',
              'Refute the sum: 9 = 2 + 3 + 4 counts the GARMENTS, not the outfits — independent choices combine multiplicatively, never additively; the register’s most profitable wrong answer.',
            ],
            answer: '24 = 2·3·4 outfits, by the multiplication principle (aa-the-fundamental-principle-of-counting); the sum 9 counts clothes, not combinations.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Work the divisibility relation on D = {1,2,3,4,6,12}: give the row census, the total, and — for contrast — the identity and full relations on a 3-set.',
            solution: [
              'Row by row: 1 divides all 6; 2 divides 4 — the pairs (2,2), (2,4), (2,6), (2,12); 3 divides 3 — (3,3), (3,6), (3,12); 4 divides 2 — (4,4), (4,12); 6 divides 2 — (6,6), (6,12); 12 divides 1 — (12,12) alone.',
              'Total: 6 + 4 + 3 + 2 + 2 + 1 = 18 pairs, of the 36 cells of D × D.',
              'Diagonal check: the 6 pairs (a, a) are always present — every element divides itself — with 12 more pairs off the diagonal.',
              'Contrast the extremes: on a 3-set the identity relation holds 3 pairs (the diagonal) and the full relation 9 = |A × A|; the empty relation 0 brackets everything from below.',
            ],
            answer: 'Row census 6, 4, 3, 2, 2, 1 totalling 18; the diagonal 6 within them; on a 3-set the anchors are identity 3 and full 9, with 0 the floor.',
            figures: [
              {
                caption: 'Solved on the figure: the 18 worked on the matrix — the running total 6 → 10 → 13 → 15 → 17 → 18 with the row additions +4, +3, +2, +2, +1, the diagonal split 6 + 12, and the extremes identity 3, full 9, divisibility 18 of 36 set beside it.',
                svg: dm106S1(),
              },
            ],
          },
          {
            q: 'List all eight subsets of {1,2,3}, pair each with its bit string, and verify the census 8 = 2³ against the doubling ladder 1, 2, 4, 8.',
            solution: [
              'List in dictionary order: ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3} — eight subsets, nothing skipped.',
              'Pair: ∅ ↔ 000, {1} ↔ 100, {2} ↔ 010, {3} ↔ 001, {1,2} ↔ 110, {1,3} ↔ 101, {2,3} ↔ 011, {1,2,3} ↔ 111.',
              'Count both sides: 8 subsets, 8 strings — the pairing is a bijection, so the censuses must agree.',
              'Check the ladder: |℘(∅)| = 1, |℘({1})| = 2, |℘({1,2})| = 4, |℘({1,2,3})| = 8 — the doubling 1, 2, 4, 8 = 2⁰, 2¹, 2², 2³.',
            ],
            answer: 'The eight subsets as listed, paired with 000 through 111; 8 = 2³ on both sides — the bijection forces the agreement, and the ladder 1, 2, 4, 8 confirms it.',
            figures: [
              {
                caption: 'Solved on the figure: the eight rosters against the doubling ladder — the full roster of ℘({1,2,3}) on the left, the chips 1 → 2 → 4 → 8 labelled 2⁰ to 2³ on the right, joined as one census: eight rosters = 2³ = 8.',
                svg: dm106S2(),
              },
            ],
          },
          {
            q: 'On A = {1,2,3}: list the identity relation and the full relation, count each, and explain why every reflexive relation must contain the identity — using the order law (1,2) ≠ (2,1) where it matters.',
            solution: [
              'Identity: {(1,1), (2,2), (3,3)} — 3 pairs, the diagonal of the 3 × 3 grid.',
              'Full: A × A itself — all 9 = |A × A| pairs; no relation on A can hold more.',
              'Reflexivity: a relation is reflexive when every pair (a, a) belongs, so the identity’s 3 diagonal pairs are contained in every reflexive relation — the diagonal is the reflexive floor.',
              'Order law: the identity holds (1,1) but never (1,2); and since (1,2) ≠ (2,1), holding (1,2) does not earn (2,1) — containment of mirrors is a property to CHECK, never a given.',
            ],
            answer: 'Identity 3 pairs — the diagonal; full 9 = |A × A|; every reflexive relation contains the identity’s 3 pairs; and (1,2) ≠ (2,1) means no relation automatically contains the mirror of what it holds.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). For |A| = 3 and |B| = 2, evaluate |A × B|, |B × A|, |A × A| and |B × B|, and state which of the products agree as SETS when A ≠ B.',
            solution: [
              'Rectangular censuses: |A × B| = 3·2 = 6 and |B × A| = 2·3 = 6 — the census commutes even though the sets do not.',
              'Square censuses: |A × A| = 3² = 9 and |B × B| = 2² = 4.',
              'Set equality: A × B ≠ B × A whenever A ≠ B — the pinned witness is membership: (1, x) ∈ A × B but (1, x) ∉ B × A, because the first coordinate of a pair in B × A must come from B.',
              'Verdict: the four SIZES are 6, 6, 9, 4; the only genuine set-agreements are the trivial ones (each product with itself) — equal censuses never force equal sets.',
            ],
            answer: '6, 6, 9, 4 — the four censuses; A × B and B × A agree in size (6 = 2·3) but differ as sets when A ≠ B: membership, not size, decides set equality.',
          },
          {
            q: 'Exam-style (GATE CS register). For |A| = 3, the value of |℘(A)| is: (a) 3 (b) 6 (c) 8 (d) 9 (e) 2n = 6. Choose, refute the four you reject, and evaluate |℘(∅)| besides.',
            solution: [
              'Run the ladder: |℘({1,2,3})| = 8 = 2³ — option (c) — all eight subsets listed in Illustration 3 and Figure F6.',
              'Refute (a) 3: that is |A| itself — the set’s own size, not the count of its subsets.',
              'Refute (b) 6: the rectangular register 3·2 — the product census imported into a power-set question; wrong construction.',
              'Refute (d) 9 = 3²: the square census |A × A| — again the wrong construction; the power set counts subsets, not pairs.',
              'Refute (e) 2n = 6: the linear guess — the true law doubles at every rung, and |℘(∅)| = 1 closes the dossier: NOT 0, the roster is {∅}.',
            ],
            answer: '(c) 8 = 2³, with the ladder 1, 2, 4, 8 behind it; refuted — 3 (|A|), 6 (3·2, the product register), 9 (3², the square register), 2n (the linear guess); and |℘(∅)| = 1.',
          },
          {
            q: 'Exam-style (GATE CS register). A relation on a 6-element set can hold at most how many pairs? (a) 6 (b) 15 (c) 18 (d) 30 (e) 36. Choose, and refute the four you reject.',
            solution: [
              'At most the FULL relation: every cell of the 6 × 6 grid, 6·6 = 36 — option (e).',
              'Refute (c) 18: that is the divisibility witness’s census — one interior relation, not a bound; a relation MAY hold all 36 pairs.',
              'Refute (b) 15: C(6,2) = 15 — the unordered handshake register; relations hold ORDERED pairs, and the register belongs to chapter 4’s door.',
              'Refute (d) 30: the ordered handshake 6·5 — it subtracts the diagonal, but (a, a) is a perfectly legal pair and the full relation keeps it.',
              'Refute (a) 6: the identity relation — the diagonal alone, the minimum a reflexive relation can hold, not the maximum.',
            ],
            answer: '(e) 36 = 6·6, the full relation A × A; refuted — 18 (the divisibility witness, an interior point), 15 (the unordered handshake), 30 (the ordered handshake, diagonal subtracted), 6 (the identity).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Six people meet and each pair shakes hands exactly once. Compute the ordered and the unordered censuses, connect both to the grid People × People, and name the chapter that industrializes the halving.',
            solution: [
              'The grid: People × People holds 6 × 6 = 36 cells; the diagonal 6 are the identity pairs (a, a) — nobody shakes their own hand.',
              'Ordered: the off-diagonal 36 − 6 = 30 = 6·5 ordered pairs of distinct people.',
              'Unordered: each handshake was counted twice — (A,B) and its mirror (B,A) — so the honest census halves: 30 ÷ 2 = 15 = C(6,2).',
              'Name the door: chapter 4 — counting — industrializes the halving into permutations and combinations; the law is divide by 2 exactly when the pair is unordered.',
            ],
            answer: 'Ordered 30 = 6·5 — the off-diagonal of the 36-cell grid; unordered 15 = C(6,2) = 30 ÷ 2, halved because each mutual pair was counted twice; ch. 4 owns the industrial version.',
            figures: [
              {
                caption: 'Solved on the figure: the 30 versus 15 contrast — the 6 × 6 ordered grid with its 30 orange off-diagonal cells and 6 amber diagonal cells on the left, the fifteen unordered pair chips AB through EF on the right, and the halving law 30 ÷ 2 = 15 = C(6,2) between them.',
                svg: dm106S3(),
              },
            ],
          },
          {
            q: 'How many relations exist from A = {1,2,3} to B = {x,y}? Verify by the power-set route, and contrast with 1.3’s function census 2³ = 8.',
            solution: [
              'A relation from A to B is ANY subset of A × B — and |A × B| = 6 = 3·2 pairs.',
              'Count subsets: relations number |℘(A × B)| = 2⁶ = 64 — the power set of a 6-element set.',
              'Cross-check by the dictionary: each of the 6 pairs is independently in or out — 2 × 2 × 2 × 2 × 2 × 2 = 64, the multiplication principle at six switches.',
              'Contrast functions: only 2³ = 8 functions from {1,2,3} to {x,y} exist (1.3’s census, one image per input) — a function is a very special relation, 8 of the 64.',
            ],
            answer: '64 = 2⁶ relations — the subsets of the 6-pair product; of these only 8 = 2³ are functions, 1.3’s census now seen as a count inside the relation census.',
          },
          {
            q: 'Compute the four chapter registers — |{1,2,3} × {x,y}|, |{0,1,2} × {0,1,2}|, the outfit census, and the divisibility census — and name the single principle behind all four.',
            solution: [
              'First: |{1,2,3} × {x,y}| = 6 = 3·2 — the roster of six pairs, Figure F1.',
              'Second: |{0,1,2} × {0,1,2}| = 9 = 3² — the square census, diagonal 3 + off-diagonal 6.',
              'Third: the outfit census 24 = 2·3·4 — the 24 leaves of the tree of Figure F4.',
              'Fourth: the divisibility census 18 = 6 + 4 + 3 + 2 + 2 + 1 — the row census of the matrix of Figure F5.',
              'Name the principle: the multiplication principle, the lesson aa-the-fundamental-principle-of-counting — independent choices multiply, whether the register is pairs, cells, leaves or rows.',
            ],
            answer: '6 = 3·2; 9 = 3² (3 + 6); 24 = 2·3·4; 18 = 6 + 4 + 3 + 2 + 2 + 1 — one principle behind all four: the multiplication principle.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research problem. Argue that |℘(A)| = 2ⁿ for every finite set A via the bit-string bijection, and state exactly what a chapter 3 induction proof would ADD to the argument.',
            solution: [
              'Fix an order: list A = {a₁, …, aₙ}; every subset is read against this fixed order.',
              'Encode and decode: S ↦ its string (position i holds 1 exactly when aᵢ ∈ S), and every string ↦ the set of elements whose positions hold 1 — the two maps are mutual inverses.',
              'Conclude the bijection: injective (subsets differing at some element yield strings differing at that position) and surjective (every string decodes), so subsets and strings share one census.',
              'Count the strings: n independent two-valued positions give 2ⁿ strings — hence |℘(A)| = 2ⁿ, witnessed at the ladder 1, 2, 4, 8 for n = 0, 1, 2, 3.',
              'What induction adds: the bijection is already a proof for each FIXED n; chapter 3’s induction certifies the ladder as ONE law for all n — the base case |℘(∅)| = 1 = 2⁰, and the domino step “true at n implies true at n + 1” via the newcomer-doubling argument: each element added doubles the census, 2ⁿ⁺¹ = 2·2ⁿ.',
            ],
            answer: '|℘(A)| = 2ⁿ by the bijection subsets ↔ bit strings (mutual inverse maps, 2ⁿ strings); induction’s addition is the uniform all-n certificate — base |℘(∅)| = 1, doubling step 2ⁿ⁺¹ = 2·2ⁿ — chapter 3’s first client.',
          },
          {
            q: 'Research problem. Using Kuratowski’s definition (a,b) = {{a},{a,b}}, prove the pair law — (a,b) = (c,d) exactly when a = c and b = d — and derive the order law (1,2) ≠ (2,1) from the SET law {1,2} = {2,1}.',
            solution: [
              'Suppose {{a},{a,b}} = {{c},{c,d}} as sets. Case a = b: the left side is the single-element family {{a}}; equality forces {{c},{c,d}} = {{a}} too, so c = d = a — a = c and b = d hold.',
              'Case a ≠ b: the left family has exactly two members, and {a} is its unique SINGLETON; set equality forces the other family’s singleton to be {a} as well, so {a} = {c} and a = c.',
              'Finish the case: with a = c, the remaining members give {a,b} = {c,d} = {a,d}; since b ≠ a, the element b of {a,b} must be d — so b = d. The converse direction is immediate: matching coordinates give identical families.',
              'Derive the order law: (1,2) = {{1},{1,2}} and (2,1) = {{2},{1,2}}; the singleton members {1} and {2} differ (their elements differ), so the families differ — (1,2) ≠ (2,1).',
              'Note the miracle honestly: the set law {1,2} = {2,1} holds throughout — braces are blind to order — yet the construction recovers order from WHICH singleton appears: order built from sets, exactly as 1.3’s materials promised.',
            ],
            answer: 'The pair law holds: (a,b) = (c,d) forces a = c and b = d — the singleton member pins the first coordinate, the remaining member pins the second; hence (1,2) = {{1},{1,2}} ≠ {{2},{1,2}} = (2,1) even though {1,2} = {2,1}: order recovered from set language.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The product census',
      latex: '|A \\times B| = |A| \\cdot |B|, \\qquad 3 \\cdot 2 = 6, \\;\\; 3^{2} = 9, \\;\\; 8 \\cdot 8 = 64',
      note: 'Pairs multiply: m choices for the first coordinate, n for the second, mn pairs — witnessed at 6 = 3·2, at the square 9 = 3² (diagonal 3 + off-diagonal 6), and at the chessboard’s 8×8 = 64. A × B ≠ B × A in general, yet the SIZES agree: the census commutes, the sets do not.',
    },
    {
      kind: 'formula',
      name: 'The tuple census',
      latex: '|A_1 \\times \\cdots \\times A_k| = n_1 n_2 \\cdots n_k, \\qquad 2 \\cdot 3 \\cdot 4 = 24',
      note: 'Independent coordinates multiply: the wardrobe’s 2·3·4 = 24 outfits, the tree’s 24 leaves; one empty factor empties the product (2·0·4 = 0). Advanced Algebra’s fundamental principle of counting (aa-the-fundamental-principle-of-counting) at every register.',
    },
    {
      kind: 'formula',
      name: 'The subset census',
      latex: '|\\wp(A)| = 2^{n} \\;\\; (|A| = n), \\qquad 2^{0}, 2^{1}, 2^{2}, 2^{3} = 1, 2, 4, 8',
      note: 'The power-set ladder: |℘(∅)| = 1 (the roster {∅} — never 0), |℘({1})| = 2, |℘({1,2})| = 4, |℘({1,2,3})| = 8 — each element added doubles the census; the byte 2⁸ = 256 and ten bits 2¹⁰ = 1024 continue the run; the formal induction is chapter 3’s.',
    },
    {
      kind: 'formula',
      name: 'The bit-string dictionary',
      latex: 'S \\;\\mapsto\\; \\chi_S, \\qquad \\{1,3\\} \\leftrightarrow 101, \\;\\; \\{2\\} \\leftrightarrow 010, \\;\\; \\varnothing \\leftrightarrow 000',
      note: 'Subsets, characteristic functions and bit strings are one object in three costumes: 2ⁿ subsets = 2ⁿ functions A → {0,1} = 2ⁿ strings. The pinned pairings: {1,3} ↔ 101, {2} ↔ 010, ∅ ↔ 000, {1,2,3} ↔ 111 — the bridge chapter 8’s Boolean algebra crosses.',
    },
    {
      kind: 'formula',
      name: 'The ordered/unordered contrast',
      latex: '\\text{ordered } n(n-1) = 30, \\qquad \\text{unordered } \\tfrac{n(n-1)}{2} = 15 = C(6,2)',
      note: 'Six people: the off-diagonal of People × People is 6·5 = 30 ordered pairs; halved — because each mutual pair was counted twice, (A,B) and (B,A) — the unordered census is 30 ÷ 2 = 15 = C(6,2). Divide by 2 exactly when the pair is unordered; chapter 4 industrializes.',
    },
    {
      kind: 'formula',
      name: 'The relation extremes',
      latex: '0 \\le |R| \\le |A \\times B| = mn, \\qquad |R_{\\text{id}}| = n, \\;\\; |R_{\\text{full}}| = n^{2}',
      note: 'A relation is a subset of the product: on a 3-set between 0 and 9 pairs — identity 3 (the diagonal), full 9 = |A × A|; on D = {1,2,3,4,6,12} the divisibility witness holds 18 of 36, row census 6, 4, 3, 2, 2, 1. Count the filled cells, never the whole grid.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'ordered pair', def: 'The object (a, b) with first coordinate a and second coordinate b, governed by the law (a, b) = (c, d) exactly when a = c and b = d — so (1, 2) ≠ (2, 1) and (1, x) ≠ (x, 1): order is the message, and the pair law keeps the product census honest. Kuratowski’s definition {{a}, {a,b}} builds order out of set language alone.' },
        { term: 'cartesian product', def: 'The set A × B of all ordered pairs (a, b) with a from A and b from B — the roster of {1,2,3} × {x,y} holds six pairs, |A × B| = 6 = 3·2. Named for Descartes, whose coordinate pairing is every grid’s ancestor; the census law is the multiplication principle, and A × B ≠ B × A even when the sizes agree.' },
        { term: 'tuple', def: 'An ordered list of k coordinates — first to last, each from its own set — equal exactly when every coordinate matches; (1, 1, 2) ≠ (1, 2, 1), and repetition is legal where sets forbid it. The product A₁ × ⋯ × Aₖ holds all k-tuples, and the census multiplies: 2·3·4 = 24 outfits.' },
        { term: 'relation', def: 'A subset R of a product A × B: a set of ordered pairs, the pairs that pass some criterion. The divisibility relation on {1,2,3,4,6,12} holds 18 of the 36 pairs, row census 6, 4, 3, 2, 2, 1; chapter 5 builds its entire theory — reflexivity, symmetry, transitivity, orders — on this one-line definition, whose ground is this lesson.' },
        { term: 'power set', def: 'The set ℘(A) of ALL subsets of A — a set whose elements are sets. The ladder: |℘(∅)| = 1 (the roster {∅}), |℘({1})| = 2, |℘({1,2})| = 4, |℘({1,2,3})| = 8 with every roster listed — the doubling census 2⁰, 2¹, 2², 2³ = 1, 2, 4, 8, and in general |℘(A)| = 2ⁿ.' },
        { term: 'bit string', def: 'A sequence of n symbols from {0, 1} — 000 through 111 at n = 3, eight strings. The dictionary pairs each subset with its string ({1,3} ↔ 101, ∅ ↔ 000), making the string census and the subset census one census: 2ⁿ on both sides, the bridge chapter 8’s Boolean algebra crosses.' },
        { term: 'characteristic function', def: 'The function χS : A → {0, 1} with χS(a) = 1 exactly when a ∈ S — 1.3’s object recalled, and the bit string in functional dress. The census reads twice: 2³ = 8 functions from a 3-set to {0,1} (1.3’s register) and 8 subsets of a 3-set (this lesson) — the same number because the objects are paired.' },
        { term: 'the subset census', def: 'The law |℘(A)| = 2ⁿ for |A| = n: each element independently in or out — 2 × 2 × ⋯ × 2 = 2ⁿ subsets, witnessed at 1, 2, 4, 8 and argued by the bit-string bijection; the formal induction proof (base 1, doubling step 2ⁿ⁺¹ = 2·2ⁿ) is chapter 3’s first client.' },
        { term: 'the identity relation', def: 'The relation {(a, a) : a ∈ A} — the diagonal of the A × A grid, 3 pairs on a 3-set. Every reflexive relation must contain it (the diagonal is the reflexive floor), and it is the smallest relation from which the off-diagonal census runs: |A × A| = n² splits into n on the diagonal and n(n−1) off it.' },
        { term: 'the full relation', def: 'The relation A × A itself — every pair held, 9 = |A × A| on a 3-set, 36 on the six-element D. It is the maximum a relation on A can hold (the minimum, 0, is the empty relation); the divisibility witness’s 18 of 36 is an interior point, and the halving of 36 is a coincidence, not a law.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one built the ordered pair and the product — the roster of six, the order law (1, x) ≠ (x, 1) against the set law {1, 2} = {2, 1}, the census |A × B| = mn. Section two braided tuples and read grids everywhere: 2·3·4 = 24 outfits, the chessboard’s 8×8 = 64, the plane ℝ × ℝ as the continuous neighbour, the truth tables reread as products. Section three housed the relations in products: the divisibility witness’s 18 pairs, the extremes identity 3 and full 9, chapter 5’s ground laid. Section four raised the power set: the ladder 1, 2, 4, 8 with every roster listed, the trap ∅ versus {∅} refused. Section five crossed the bijection: subsets ↔ strings ↔ characteristic functions, 8 = 2³ read twice, chapter 8’s bridge. Section six harvested the chapter — the synthesis census table, the handshake contrast 30 versus 15, the book’s doors — and closed it. Chapter 1 is complete: the viewpoint, the toolkit, the costumes, the machines, and now the raw material. Chapter 2 opens with algorithms, and the mathematics runs on what you have just built.',
    },

    /* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}
