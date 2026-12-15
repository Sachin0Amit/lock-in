import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm605 planarity world hues per the master plan;  */
/* consts named dm605c / f605 — the cross-seat collision law)           */
/* ------------------------------------------------------------------ */
const dm605c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the register
  teal: '#0d9488', // vivid teal — secondary structure, the machine
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, verdicts
  red: '#dc2626', // vivid red — warnings, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f605 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm605 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm605Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm605c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f605}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm605Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm605c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f605}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm605c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm605Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm605c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm605Dot = (x: number, y: number, color = dm605c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm605Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm605Badge = (
  x: number, y: number, s: string,
  fill = dm605c.panel, stroke = dm605c.teal, color = dm605c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm605Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm605Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm605Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm605c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  const q1x = x1 + 11 * ux - 4.5 * uy, q1y = y1 + 11 * uy + 4.5 * ux
  const q2x = x1 + 11 * ux + 4.5 * uy, q2y = y1 + 11 * uy - 4.5 * ux
  return dm605Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${q1x.toFixed(1)},${q1y.toFixed(1)} ${q2x.toFixed(1)},${q2y.toFixed(1)}" fill="${color}"/>`
      : '')
}

/** curved (parallel) edge — a quadratic Bézier bowing off the chord */
const dm605Curve = (
  x1: number, y1: number, x2: number, y2: number, bow: number,
  color = dm605c.green, w = 2.5, dash = '',
): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const len = Math.hypot(x2 - x1, y2 - y1) || 1
  const cx = mx + (bow * (-(y2 - y1))) / len, cy = my + (bow * (x2 - x1)) / len
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm605Smooth = (
  pts: Array<[number, number]>, color = dm605c.green, w = 2.6, dash = '',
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

/** tinted face region (no stroke) */
const dm605Fill = (d: string, fill: string, op: number): string =>
  `<path d="${d}" fill="${fill}" fill-opacity="${op}"/>`

/** stroked path (edges that bend) */
const dm605Path = (
  d: string, color = dm605c.green, w = 3, dash = '',
): string =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** lettered vertex chip */
const dm605V = (x: number, y: number, s: string, stroke = dm605c.green, fill = dm605c.white, r = 15): string =>
  dm605Rect(x - r, y - r, 2 * r, 2 * r, 8, fill, 1, stroke, 2.2) +
  dm605Txt(x, y + 5, s, 13, dm605c.ink, 'middle', '700')

/** colored vertex chip (the coloring figures) — white letter on a hue */
const dm605CV = (x: number, y: number, s: string, fill: string, r = 13): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${dm605c.white}" stroke-width="2.2"/>` +
  dm605Txt(x, y + 4.4, s, 11.5, dm605c.white, 'middle', '700')

/** tinted lettered chip with colored stroke (maps and greedy walks) */
const dm605TV = (x: number, y: number, s: string, color: string, size = 9.5): string =>
  dm605Rect(x - 17, y - 12, 34, 24, 7, color, 0.22, color, 2.2) +
  dm605Txt(x, y + 3.6, s, size, dm605c.ink, 'middle', '700')

/** small numbered step-chip for ordered walks */
const dm605Num = (x: number, y: number, s: string, color = dm605c.orange, r = 8.6): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${dm605c.white}" stroke="${color}" stroke-width="2.2"/>` +
  dm605Txt(x, y + 3.6, s, 10, color, 'middle', '700')

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm605Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — K4 drawn planar: the square with one diagonal      */
/* inside and the other curved outside — the opening register with    */
/* all four faces visible and V − E + F annotated                        */
/* ------------------------------------------------------------------ */
const dm605F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm605Txt(380, 18, 'K4 DRAWN PLANAR — ONE DIAGONAL INSIDE, THE OTHER CURVED OUTSIDE', 12.5, dm605c.ink, 'middle', '700'))
  // left panel — the planar drawing
  parts.push(dm605Rect(26, 38, 424, 404, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(238, 58, 'THE DRAWING — SIX EDGES, NO CROSSING ANYWHERE', 10, dm605c.tealInk, 'middle', '700'))
  // face tints: f1, f2 inside the square; f3 between square and outer arc
  parts.push(dm605Fill('M 100 130 L 300 130 L 300 310 Z', dm605c.panel, 0.55))
  parts.push(dm605Fill('M 100 130 L 300 310 L 100 310 Z', dm605c.panel2, 0.6))
  parts.push(dm605Fill('M 300 130 L 300 310 L 100 310 C 430 350 435 140 300 130 Z', dm605c.faint, 0.28))
  // edges: the square, the inner diagonal (curved), the outer arc
  parts.push(dm605Line(100, 130, 300, 130, dm605c.green, 3))
  parts.push(dm605Line(300, 130, 300, 310, dm605c.green, 3))
  parts.push(dm605Line(300, 310, 100, 310, dm605c.green, 3))
  parts.push(dm605Line(100, 310, 100, 130, dm605c.green, 3))
  parts.push(dm605Curve(100, 130, 300, 310, -22, dm605c.teal, 3))
  parts.push(dm605Path('M 300 130 C 435 140 430 350 100 310', dm605c.orange, 3.2))
  // vertices
  parts.push(dm605V(100, 130, 'A'))
  parts.push(dm605V(300, 130, 'B'))
  parts.push(dm605V(300, 310, 'C'))
  parts.push(dm605V(100, 310, 'D'))
  parts.push(dm605Txt(100, 100, 'deg 3', 8.5, dm605c.mid, 'middle', '700'))
  parts.push(dm605Txt(300, 100, 'deg 3', 8.5, dm605c.mid, 'middle', '700'))
  parts.push(dm605Txt(300, 342, 'deg 3', 8.5, dm605c.mid, 'middle', '700'))
  parts.push(dm605Txt(100, 342, 'deg 3', 8.5, dm605c.mid, 'middle', '700'))
  // face labels
  parts.push(dm605Halo(238, 198, 'f1', 10.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Halo(163, 258, 'f2', 10.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Halo(352, 240, 'f3', 10.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(352, 258, 'outside the square,', 7.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(352, 270, 'inside the arc', 7.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(48, 100, 'f4 — the unbounded outer region', 9, dm605c.mid, 'start', '700'))
  // edge labels
  parts.push(dm605Halo(206, 186, 'AC — inside', 8.5, dm605c.teal, 'middle', '700'))
  parts.push(dm605Halo(392, 138, 'BD — curved outside', 8.5, dm605c.orange, 'middle', '700'))
  // census rows
  parts.push(dm605Txt(238, 400, 'V = 4, E = 6, F = 4 (f1, f2, f3, f4)', 9.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(238, 420, '4 − 6 + 4 = 2 — every vertex degree 3', 9.5, dm605c.tealInk, 'middle', '700'))
  // right panel — the ledger
  parts.push(dm605Rect(464, 38, 270, 404, 10, dm605c.white, 0.9, dm605c.sep, 1.6))
  parts.push(dm605Txt(599, 58, 'THE CENSUS, ENGINE-PINNED', 10, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(480, 86, 'V = 4 — the vertices A, B, C, D', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(480, 108, 'E = 6 — AB, BC, CD, DA + AC + BD', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(480, 130, 'F = 4 — f1, f2 inside the square;', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(480, 150, 'f3 outside it but inside the arc;', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(480, 170, 'f4 unbounded', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(480, 196, '4 − 6 + 4 = 2 — the audit holds', 10.5, dm605c.green, 'start', '700'))
  parts.push(dm605Line(480, 212, 718, 212, dm605c.sep, 1.6))
  parts.push(dm605Txt(480, 234, 'the naive drawing — a square with', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(480, 250, 'both diagonals straight — crosses', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(480, 266, 'once; this drawing acquits K4:', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(480, 282, 'planarity asks whether SOME', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(480, 298, 'drawing avoids crossings', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Badge(599, 336, 'K4 IS PLANAR — THE OPENING REGISTER', dm605c.panel, dm605c.green, dm605c.green, 8.5))
  parts.push(dm605Badge(599, 372, 'F COUNTS THE OUTER REGION f4', dm605c.panel2, dm605c.amber, dm605c.ink, 8.5))
  // census strip
  parts.push(dm605Rect(26, 456, 708, 44, 8, dm605c.panel2, 0.9, dm605c.amber, 1.8))
  parts.push(dm605Txt(380, 474, 'both diagonals fitted — AC inside the square, BD curved around it: six edges, zero crossings, four faces', 9.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(380, 492, 'V − E + F = 4 − 6 + 4 = 2 — the opening register the whole lesson audits', 10, dm605c.tealInk, 'middle', '700'))
  return dm605Svg(760, 508, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the face census on C3: the inside counted, then    */
/* the outer region counted — F = 2, not 1, the trap priced once       */
/* ------------------------------------------------------------------ */
const dm605F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm605Txt(380, 18, 'THE FACE CENSUS ON C3 — F = 2, NOT 1: THE OUTER REGION COUNTS', 12.5, dm605c.ink, 'middle', '700'))
  // left panel — the naive census
  parts.push(dm605Rect(26, 38, 344, 330, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(198, 58, 'PANEL 1 — COUNT ONLY THE INSIDE', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Fill('M 100 110 L 300 110 L 200 290 Z', dm605c.panel, 0.7))
  parts.push(dm605Line(100, 110, 300, 110, dm605c.green, 3))
  parts.push(dm605Line(300, 110, 200, 290, dm605c.green, 3))
  parts.push(dm605Line(200, 290, 100, 110, dm605c.green, 3))
  parts.push(dm605V(100, 110, 'A'))
  parts.push(dm605V(300, 110, 'B'))
  parts.push(dm605V(200, 290, 'C'))
  parts.push(dm605Halo(200, 195, 'f1 — the inside', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(198, 318, 'V = 3, E = 3', 9.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(198, 338, 'counting only the inside: F = 1', 9, dm605c.red, 'middle', '700'))
  parts.push(dm605Txt(198, 356, '3 − 3 + 1 = 1 — the formula breaks', 9.5, dm605c.red, 'middle', '700'))
  // right panel — the honest census (outer region tinted)
  parts.push(dm605Rect(384, 38, 350, 330, 10, dm605c.white, 0.9, dm605c.sep, 1.6))
  parts.push(dm605Txt(559, 58, 'PANEL 2 — COUNT THE OUTER REGION TOO', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Rect(396, 70, 326, 262, 10, dm605c.faint, 0.28, dm605c.sep, 1.2))
  parts.push(dm605Fill('M 470 100 L 640 100 L 555 270 Z', dm605c.paper, 1))
  parts.push(dm605Line(470, 100, 640, 100, dm605c.green, 3))
  parts.push(dm605Line(640, 100, 555, 270, dm605c.green, 3))
  parts.push(dm605Line(555, 270, 470, 100, dm605c.green, 3))
  parts.push(dm605V(470, 100, 'A'))
  parts.push(dm605V(640, 100, 'B'))
  parts.push(dm605V(555, 270, 'C'))
  parts.push(dm605Halo(555, 178, 'f1 — the inside', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(559, 310, 'f2 — the OUTER REGION (unbounded)', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(559, 348, 'V = 3, E = 3, F = 2 — 3 − 3 + 2 = 2 ✓', 10.5, dm605c.green, 'middle', '700'))
  // census strip
  parts.push(dm605Rect(26, 382, 708, 48, 8, dm605c.panel2, 0.9, dm605c.amber, 1.8))
  parts.push(dm605Txt(380, 402, 'the honest trap, priced once: a face is a maximal region of the plane the drawing leaves over — the unbounded outer region is one of them', 9.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(380, 422, 'C3: F = 2; K4: F = 4; the cube: F = 6 — every honest census counts the outside', 9.5, dm605c.tealInk, 'middle', '700'))
  return dm605Svg(760, 448, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the cube graph drawn planar: a square within a      */
/* square, V = 8, E = 12, F = 6, every face tinted, the tight           */
/* bipartite register                                                 */
/* ------------------------------------------------------------------ */
const dm605F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm605Txt(380, 18, 'THE CUBE GRAPH DRAWN PLANAR — V = 8, E = 12, F = 6, EVERY FACE TINTED', 12, dm605c.ink, 'middle', '700'))
  // left panel — the drawing
  parts.push(dm605Rect(26, 38, 424, 440, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(238, 58, 'THE DRAWING — A SQUARE WITHIN A SQUARE', 10, dm605c.tealInk, 'middle', '700'))
  // face tints: four ring faces, the inner face
  parts.push(dm605Fill('M 100 110 L 380 110 L 285 180 L 205 180 Z', dm605c.panel, 0.5))
  parts.push(dm605Fill('M 380 110 L 380 340 L 285 260 L 285 180 Z', dm605c.panel2, 0.6))
  parts.push(dm605Fill('M 380 340 L 100 340 L 205 260 L 285 260 Z', dm605c.faint, 0.3))
  parts.push(dm605Fill('M 100 340 L 100 110 L 205 180 L 205 260 Z', dm605c.panel, 0.35))
  parts.push(dm605Fill('M 205 180 L 285 180 L 285 260 L 205 260 Z', dm605c.panel2, 0.4))
  // edges: outer square, inner square, four spokes
  parts.push(dm605Line(100, 110, 380, 110, dm605c.green, 3.2))
  parts.push(dm605Line(380, 110, 380, 340, dm605c.green, 3.2))
  parts.push(dm605Line(380, 340, 100, 340, dm605c.green, 3.2))
  parts.push(dm605Line(100, 340, 100, 110, dm605c.green, 3.2))
  parts.push(dm605Line(205, 180, 285, 180, dm605c.green, 2.8))
  parts.push(dm605Line(285, 180, 285, 260, dm605c.green, 2.8))
  parts.push(dm605Line(285, 260, 205, 260, dm605c.green, 2.8))
  parts.push(dm605Line(205, 260, 205, 180, dm605c.green, 2.8))
  parts.push(dm605Line(100, 110, 205, 180, dm605c.green, 2.8))
  parts.push(dm605Line(380, 110, 285, 180, dm605c.green, 2.8))
  parts.push(dm605Line(380, 340, 285, 260, dm605c.green, 2.8))
  parts.push(dm605Line(100, 340, 205, 260, dm605c.green, 2.8))
  // face labels
  parts.push(dm605Halo(242, 152, 'f1', 10.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Halo(342, 225, 'f2', 10.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Halo(242, 308, 'f3', 10.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Halo(138, 225, 'f4', 10.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Halo(245, 225, 'f5', 10.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(46, 96, 'f6 — the outer region', 9, dm605c.mid, 'start', '700'))
  // vertices: outer 1..4, inner 5..8
  parts.push(dm605V(100, 110, '1', dm605c.teal, dm605c.white, 13))
  parts.push(dm605V(380, 110, '2', dm605c.teal, dm605c.white, 13))
  parts.push(dm605V(380, 340, '3', dm605c.teal, dm605c.white, 13))
  parts.push(dm605V(100, 340, '4', dm605c.teal, dm605c.white, 13))
  parts.push(dm605V(205, 180, '5', dm605c.teal, dm605c.white, 13))
  parts.push(dm605V(285, 180, '6', dm605c.teal, dm605c.white, 13))
  parts.push(dm605V(285, 260, '7', dm605c.teal, dm605c.white, 13))
  parts.push(dm605V(205, 260, '8', dm605c.teal, dm605c.white, 13))
  parts.push(dm605Txt(100, 86, 'deg 3', 7.5, dm605c.mid, 'middle', '700'))
  parts.push(dm605Txt(380, 86, 'deg 3', 7.5, dm605c.mid, 'middle', '700'))
  parts.push(dm605Txt(380, 366, 'deg 3', 7.5, dm605c.mid, 'middle', '700'))
  parts.push(dm605Txt(100, 366, 'deg 3', 7.5, dm605c.mid, 'middle', '700'))
  parts.push(dm605Txt(238, 446, 'every face a quadrilateral — the cube has no triangles', 9, dm605c.mid, 'middle', '700'))
  parts.push(dm605Txt(238, 466, '8 − 12 + 6 = 2 ✓', 11, dm605c.green, 'middle', '700'))
  // right panel — the census
  parts.push(dm605Rect(464, 38, 270, 440, 10, dm605c.white, 0.9, dm605c.sep, 1.6))
  parts.push(dm605Txt(599, 58, 'THE CENSUS', 10, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(480, 86, 'V = 8 — 4 outer corners + 4 inner', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(480, 106, 'E = 12 — 4 outer + 4 inner + 4 spokes', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(480, 126, 'F = 6 — f1–f4 ring faces, f5 inner,', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(480, 146, 'f6 the outer region', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(480, 172, '8 − 12 + 6 = 2 ✓', 11, dm605c.green, 'start', '700'))
  parts.push(dm605Line(480, 190, 718, 190, dm605c.sep, 1.6))
  parts.push(dm605Txt(480, 212, 'the cube is bipartite (6.3): no odd', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(480, 228, 'cycles — so the tighter bound applies:', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(480, 246, 'E ≤ 2V − 4 = 2 × 8 − 4 = 12', 9.5, dm605c.amber, 'start', '700'))
  parts.push(dm605Txt(480, 270, 'and E = 12 — TIGHT: the cube is the', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(480, 286, 'bipartite bound’s tight witness', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(480, 310, 'the simple bound: 12 ≤ 3 × 8 − 6 = 18', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(480, 330, 'with room to spare — no triangles', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(480, 354, 'Q3 = the cube (6.1): 8 bit-string', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(480, 370, 'vertices, 3-regular, degree sum 24', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Badge(599, 420, 'THE PLANAR CUBE — TIGHT AT 12 ≤ 12', dm605c.panel, dm605c.green, dm605c.green, 8.5))
  // census strip
  parts.push(dm605Rect(26, 492, 708, 36, 8, dm605c.panel2, 0.9, dm605c.amber, 1.8))
  parts.push(dm605Txt(380, 514, 'the square-within-square: 8 vertices, 12 edges, 6 faces — 8 − 12 + 6 = 2, and the bipartite ceiling 2V − 4 = 12 is met exactly', 9.5, dm605c.ink, 'middle', '700'))
  return dm605Svg(760, 540, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the induction step panel: the tree base, and the   */
/* delete-a-cycle-edge move where E and F both fall by 1               */
/* ------------------------------------------------------------------ */
const dm605F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm605Txt(380, 18, 'THE INDUCTION — DELETE A CYCLE EDGE: E AND F BOTH FALL BY 1', 12.5, dm605c.ink, 'middle', '700'))
  // panel 1 — the tree base
  parts.push(dm605Rect(26, 38, 214, 310, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(133, 58, 'BASE — A TREE', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(133, 74, 'connected, no cycles', 8, dm605c.mid, 'middle', '600'))
  parts.push(dm605Line(133, 180, 70, 100, dm605c.green, 2.8))
  parts.push(dm605Line(133, 180, 196, 100, dm605c.green, 2.8))
  parts.push(dm605Line(133, 180, 64, 258, dm605c.green, 2.8))
  parts.push(dm605Line(133, 180, 202, 258, dm605c.green, 2.8))
  parts.push(dm605V(133, 180, 'c'))
  parts.push(dm605V(70, 100, 'a', dm605c.teal, dm605c.white, 12))
  parts.push(dm605V(196, 100, 'b', dm605c.teal, dm605c.white, 12))
  parts.push(dm605V(64, 258, 'd', dm605c.teal, dm605c.white, 12))
  parts.push(dm605V(202, 258, 'e', dm605c.teal, dm605c.white, 12))
  parts.push(dm605Txt(133, 290, 'F = 1 — one face, the unbounded one', 8.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(133, 312, 'V − E + F = 5 − 4 + 1 = 2 ✓', 9, dm605c.green, 'middle', '700'))
  parts.push(dm605Txt(133, 330, 'E = V − 1 by leaf-peeling', 8, dm605c.mid, 'middle', '600'))
  // panel 2 — before the deletion
  parts.push(dm605Rect(250, 38, 218, 310, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(359, 58, 'BEFORE — E = 5, F = 3', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Fill('M 295 110 L 410 110 L 410 270 Z', dm605c.panel, 0.5))
  parts.push(dm605Fill('M 295 110 L 410 270 L 295 270 Z', dm605c.panel2, 0.55))
  parts.push(dm605Line(295, 110, 410, 110, dm605c.green, 2.8))
  parts.push(dm605Line(410, 110, 410, 270, dm605c.orange, 4))
  parts.push(dm605Line(410, 270, 295, 270, dm605c.green, 2.8))
  parts.push(dm605Line(295, 270, 295, 110, dm605c.green, 2.8))
  parts.push(dm605Line(295, 110, 410, 270, dm605c.teal, 2.8))
  parts.push(dm605V(295, 110, 'A', dm605c.teal, dm605c.white, 12))
  parts.push(dm605V(410, 110, 'B', dm605c.teal, dm605c.white, 12))
  parts.push(dm605V(410, 270, 'C', dm605c.teal, dm605c.white, 12))
  parts.push(dm605V(295, 270, 'D', dm605c.teal, dm605c.white, 12))
  parts.push(dm605Halo(368, 158, 'f1', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Halo(330, 220, 'f2', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(352, 94, 'f3 — outer', 8, dm605c.mid, 'middle', '700'))
  parts.push(dm605Halo(430, 192, 'e', 10, dm605c.orange, 'middle', '700'))
  parts.push(dm605Txt(359, 296, 'the cycle edge e, marked orange', 8.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(359, 316, '4 − 5 + 3 = 2 ✓', 9, dm605c.green, 'middle', '700'))
  parts.push(dm605Txt(359, 334, 'V = 4, E = 5, F = 3', 8, dm605c.mid, 'middle', '600'))
  // panel 3 — after the deletion
  parts.push(dm605Rect(482, 38, 252, 310, 10, dm605c.panel2, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(608, 58, 'AFTER — THE TWO FACES MERGE', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Fill('M 495 110 L 610 270 L 495 270 Z', dm605c.panel2, 0.55))
  parts.push(dm605Line(495, 110, 610, 110, dm605c.green, 2.8))
  parts.push(dm605Line(610, 270, 495, 270, dm605c.green, 2.8))
  parts.push(dm605Line(495, 270, 495, 110, dm605c.green, 2.8))
  parts.push(dm605Line(495, 110, 610, 270, dm605c.teal, 2.8))
  parts.push(dm605Line(610, 110, 610, 270, dm605c.orange, 2.5, '5 4'))
  parts.push(dm605V(495, 110, 'A', dm605c.teal, dm605c.white, 12))
  parts.push(dm605V(610, 110, 'B', dm605c.teal, dm605c.white, 12))
  parts.push(dm605V(610, 270, 'C', dm605c.teal, dm605c.white, 12))
  parts.push(dm605V(495, 270, 'D', dm605c.teal, dm605c.white, 12))
  parts.push(dm605Halo(530, 222, 'f2', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(560, 150, 'f1 and the outer region', 8, dm605c.mid, 'middle', '700'))
  parts.push(dm605Txt(560, 164, '— now ONE face', 8, dm605c.mid, 'middle', '700'))
  parts.push(dm605Txt(648, 192, 'e deleted', 8.5, dm605c.orange, 'middle', '700'))
  parts.push(dm605Txt(608, 296, 'E falls to 4, F falls to 2', 8.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(608, 316, '4 − 4 + 2 = 2 ✓', 9, dm605c.green, 'middle', '700'))
  parts.push(dm605Txt(608, 334, 'V unchanged — the invariant held', 8, dm605c.mid, 'middle', '600'))
  // census strip
  parts.push(dm605Rect(26, 362, 708, 48, 8, dm605c.panel2, 0.9, dm605c.amber, 1.8))
  parts.push(dm605Txt(380, 382, 'why G − e stays connected: e lies on a cycle, and 6.4’s bridge-cycle law says a cycle edge is never a bridge — the rest of the cycle still joins its ends', 9.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(380, 402, 'V unchanged, E − 1, F − 1 — V − E + F never moved: the invariant that carries the induction down to the tree base', 9.5, dm605c.tealInk, 'middle', '700'))
  return dm605Svg(760, 424, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the sparsity derivation panel: the 2E ≥ 3F double  */
/* count on a face-by-face census, then the algebra chained to         */
/* E ≤ 3V − 6                                                          */
/* ------------------------------------------------------------------ */
const dm605F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm605Txt(380, 18, 'THE DOUBLE COUNT 2E ≥ 3F — THEN EULER: E ≤ 3V − 6', 12.5, dm605c.ink, 'middle', '700'))
  // left panel — a face census on K4 drawn planar
  parts.push(dm605Rect(26, 38, 376, 330, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(214, 58, 'A FACE-BY-FACE CENSUS ON K4', 10, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Fill('M 120 100 L 330 100 L 225 175 Z', dm605c.panel, 0.5))
  parts.push(dm605Fill('M 330 100 L 225 300 L 225 175 Z', dm605c.panel2, 0.5))
  parts.push(dm605Fill('M 120 100 L 225 300 L 225 175 Z', dm605c.faint, 0.25))
  parts.push(dm605Line(120, 100, 330, 100, dm605c.orange, 4.5))
  parts.push(dm605Line(330, 100, 225, 300, dm605c.green, 2.8))
  parts.push(dm605Line(225, 300, 120, 100, dm605c.green, 2.8))
  parts.push(dm605Line(225, 175, 120, 100, dm605c.teal, 2.6))
  parts.push(dm605Line(225, 175, 330, 100, dm605c.teal, 2.6))
  parts.push(dm605Line(225, 175, 225, 300, dm605c.teal, 2.6))
  parts.push(dm605V(120, 100, 'A'))
  parts.push(dm605V(330, 100, 'B'))
  parts.push(dm605V(225, 300, 'C'))
  parts.push(dm605V(225, 175, 'D', dm605c.teal, dm605c.white, 12))
  parts.push(dm605Halo(222, 148, 'f1', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Halo(285, 195, 'f2', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Halo(168, 218, 'f3', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(225, 86, 'f4 — the outer region (a face too)', 8.5, dm605c.mid, 'middle', '700'))
  parts.push(dm605Halo(225, 122, 'AB', 8.5, dm605c.orange, 'middle', '700'))
  parts.push(dm605Txt(214, 330, 'each face’s boundary walk has ≥ 3 edges', 8.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(214, 346, 'each edge lies on ≤ 2 faces — AB on f1 and f4', 8.5, dm605c.amber, 'middle', '700'))
  // right panel — the algebra
  parts.push(dm605Rect(416, 38, 318, 330, 10, dm605c.white, 0.9, dm605c.sep, 1.6))
  parts.push(dm605Txt(575, 58, 'THE ALGEBRA, CHAINED', 10, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(575, 88, 'count edge-face incidences I two ways:', 9.5, dm605c.ink, 'middle', '600'))
  parts.push(dm605Txt(575, 112, 'by faces: I ≥ 3F (each face ≥ 3 edges)', 9.5, dm605c.ink, 'middle', '600'))
  parts.push(dm605Txt(575, 136, 'by edges: I ≤ 2E (each edge on ≤ 2 faces)', 9.5, dm605c.ink, 'middle', '600'))
  parts.push(dm605Txt(575, 162, 'so 3F ≤ 2E — the double count', 10.5, dm605c.green, 'middle', '700'))
  parts.push(dm605Line(436, 182, 714, 182, dm605c.sep, 1.6))
  parts.push(dm605Txt(575, 206, 'Euler: V − E + F = 2, so F = 2 − V + E', 9.5, dm605c.ink, 'middle', '600'))
  parts.push(dm605Txt(575, 232, '3(2 − V + E) ≤ 2E', 10.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(575, 256, '6 − 3V + 3E ≤ 2E', 10.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(575, 282, 'E ≤ 3V − 6', 13, dm605c.green, 'middle', '700'))
  parts.push(dm605Badge(575, 326, 'PLANAR GRAPHS ARE SPARSE', dm605c.panel, dm605c.green, dm605c.green, 9))
  // census strip
  parts.push(dm605Rect(26, 382, 708, 42, 8, dm605c.panel2, 0.9, dm605c.amber, 1.8))
  parts.push(dm605Txt(380, 400, 'the checks: K4 6 ≤ 6 — TIGHT (every face a triangle); C3 3 ≤ 3 — tight; the cube 12 ≤ 18; W5 8 ≤ 9', 9.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(380, 418, 'the tightening: no triangles (bipartite) → every face ≥ 4 edges → 2E ≥ 4F → E ≤ 2V − 4 — the cube tight at 12 ≤ 12', 9.5, dm605c.tealInk, 'middle', '700'))
  return dm605Svg(760, 436, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the obstruction pair: K5 priced at 10 > 9 beside   */
/* K3,3 priced at 9 > 8 — the only two obstructions (Kuratowski)       */
/* ------------------------------------------------------------------ */
const dm605F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm605Txt(380, 18, 'THE TWO OBSTRUCTIONS — PRICED BY THE BOUNDS THEY BREAK', 12.5, dm605c.ink, 'middle', '700'))
  // left panel — K5
  parts.push(dm605Rect(26, 38, 356, 346, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(204, 58, 'K5 — THE FIRST OBSTRUCTION', 9.5, dm605c.tealInk, 'middle', '700'))
  const k5: Array<[number, number]> = [
    [204, 95], [104, 168], [142, 285], [266, 285], [304, 168],
  ]
  const rim: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]
  const diag: Array<[number, number]> = [[0, 2], [0, 3], [1, 3], [1, 4], [2, 4]]
  for (const [a, b] of diag) {
    parts.push(dm605Line(k5[a][0], k5[a][1], k5[b][0], k5[b][1], dm605c.teal, 2))
  }
  for (const [a, b] of rim) {
    parts.push(dm605Line(k5[a][0], k5[a][1], k5[b][0], k5[b][1], dm605c.green, 2.6))
  }
  parts.push('<circle cx="180" cy="168" r="10" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>')
  parts.push(dm605Halo(133, 146, 'a crossing', 8.5, dm605c.red, 'middle', '700'))
  const k5lab = ['a', 'b', 'c', 'd', 'e']
  for (let i = 0; i < 5; i++) {
    parts.push(dm605V(k5[i][0], k5[i][1], k5lab[i], dm605c.teal, dm605c.white, 12))
  }
  parts.push(dm605Txt(204, 318, 'V = 5, E = C(5, 2) = 10 — 5 rim + 5 chords', 9, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(204, 338, 'ceiling 3V − 6 = 3 × 5 − 6 = 9;  10 > 9 — violated', 9.5, dm605c.red, 'middle', '700'))
  parts.push(dm605Badge(204, 364, 'NOT PLANAR', dm605c.panel2, dm605c.red, dm605c.red, 9.5))
  // right panel — K3,3
  parts.push(dm605Rect(396, 38, 338, 346, 10, dm605c.white, 0.9, dm605c.sep, 1.6))
  parts.push(dm605Txt(565, 58, 'K3,3 — THE SECOND OBSTRUCTION', 9.5, dm605c.tealInk, 'middle', '700'))
  const top: Array<[number, number]> = [[450, 110], [565, 110], [680, 110]]
  const bot: Array<[number, number]> = [[450, 300], [565, 300], [680, 300]]
  for (const t of top) {
    for (const b of bot) {
      parts.push(dm605Line(t[0], t[1], b[0], b[1], dm605c.teal, 2))
    }
  }
  parts.push('<circle cx="508" cy="205" r="10" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>')
  parts.push(dm605Halo(575, 205, 'a crossing', 8.5, dm605c.red, 'middle', '700'))
  const tlab = ['a1', 'a2', 'a3'], blab = ['b1', 'b2', 'b3']
  for (let i = 0; i < 3; i++) {
    parts.push(dm605V(top[i][0], top[i][1], tlab[i], dm605c.teal, dm605c.white, 12))
    parts.push(dm605V(bot[i][0], bot[i][1], blab[i], dm605c.amber, dm605c.panel, 12))
  }
  parts.push(dm605Txt(565, 318, 'V = 6, E = 3 × 3 = 9 — bipartite, no triangles', 9, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(565, 338, 'ceiling 2V − 4 = 2 × 6 − 4 = 8;  9 > 8 — violated', 9.5, dm605c.red, 'middle', '700'))
  parts.push(dm605Badge(565, 364, 'NOT PLANAR', dm605c.panel2, dm605c.red, dm605c.red, 9.5))
  // census strip
  parts.push(dm605Rect(26, 398, 708, 44, 8, dm605c.panel2, 0.9, dm605c.amber, 1.8))
  parts.push(dm605Txt(380, 416, 'Kuratowski’s theorem: the ONLY two obstructions — a graph is non-planar iff it contains a subgraph homeomorphic to K5 or to K3,3', 9.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(380, 434, 'each caught by its own bound: K5 breaks the simple ceiling (10 > 9); K3,3 breaks the bipartite ceiling (9 > 8)', 9.5, dm605c.tealInk, 'middle', '700'))
  return dm605Svg(760, 454, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the coloring census: K4 four-colored, C5           */
/* three-colored, C6 two-colored — three mini-panels, engine-verified  */
/* ------------------------------------------------------------------ */
const dm605F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm605Txt(380, 18, 'THE CHROMATIC CENSUS — THREE REGISTERS, THREE VERDICTS', 12.5, dm605c.ink, 'middle', '700'))
  // panel 1 — K4 four-colored
  parts.push(dm605Rect(26, 38, 232, 300, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(142, 58, 'K4 — χ = 4', 10, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Line(66, 110, 218, 110, dm605c.green, 2.6))
  parts.push(dm605Line(218, 110, 142, 290, dm605c.green, 2.6))
  parts.push(dm605Line(142, 290, 66, 110, dm605c.green, 2.6))
  parts.push(dm605Line(142, 195, 66, 110, dm605c.teal, 2.2))
  parts.push(dm605Line(142, 195, 218, 110, dm605c.teal, 2.2))
  parts.push(dm605Line(142, 195, 142, 290, dm605c.teal, 2.2))
  parts.push(dm605CV(66, 110, 'a', dm605c.green))
  parts.push(dm605CV(218, 110, 'b', dm605c.teal))
  parts.push(dm605CV(142, 290, 'c', dm605c.red))
  parts.push(dm605CV(142, 195, 'd', dm605c.amber))
  parts.push(dm605Txt(142, 318, 'every pair adjacent — four colors', 8.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(142, 334, 'forced: χ(K4) = 4', 9.5, dm605c.green, 'middle', '700'))
  // panel 2 — C5 three-colored
  parts.push(dm605Rect(270, 38, 232, 300, 10, dm605c.white, 0.9, dm605c.sep, 1.6))
  parts.push(dm605Txt(386, 58, 'C5 — χ = 3', 10, dm605c.tealInk, 'middle', '700'))
  const c5: Array<[number, number]> = [
    [386, 108], [298, 172], [332, 274], [440, 274], [474, 172],
  ]
  for (let i = 0; i < 5; i++) {
    const a = c5[i], b = c5[(i + 1) % 5]
    parts.push(dm605Line(a[0], a[1], b[0], b[1], dm605c.green, 2.6))
  }
  parts.push(dm605CV(386, 108, '1', dm605c.green))
  parts.push(dm605CV(298, 172, '2', dm605c.teal))
  parts.push(dm605CV(332, 274, '1', dm605c.green))
  parts.push(dm605CV(440, 274, '2', dm605c.teal))
  parts.push(dm605CV(474, 172, '3', dm605c.amber))
  parts.push(dm605Txt(386, 318, 'odd cycle: two colors always', 8.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(386, 334, 'clash — χ(C5) = 3', 9.5, dm605c.green, 'middle', '700'))
  // panel 3 — C6 two-colored
  parts.push(dm605Rect(514, 38, 220, 300, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(624, 58, 'C6 — χ = 2', 10, dm605c.tealInk, 'middle', '700'))
  const c6: Array<[number, number]> = [
    [624, 112], [700, 156], [700, 244], [624, 288], [548, 244], [548, 156],
  ]
  for (let i = 0; i < 6; i++) {
    const a = c6[i], b = c6[(i + 1) % 6]
    parts.push(dm605Line(a[0], a[1], b[0], b[1], dm605c.green, 2.6))
  }
  parts.push(dm605CV(624, 112, '1', dm605c.green))
  parts.push(dm605CV(700, 156, '2', dm605c.teal))
  parts.push(dm605CV(700, 244, '1', dm605c.green))
  parts.push(dm605CV(624, 288, '2', dm605c.teal))
  parts.push(dm605CV(548, 244, '1', dm605c.green))
  parts.push(dm605CV(548, 156, '2', dm605c.teal))
  parts.push(dm605Txt(624, 318, 'even cycle: bipartite — the', 8.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(624, 334, 'colors alternate, χ(C6) = 2', 9.5, dm605c.green, 'middle', '700'))
  // census strip
  parts.push(dm605Rect(26, 354, 708, 36, 8, dm605c.panel2, 0.9, dm605c.amber, 1.8))
  parts.push(dm605Txt(380, 376, 'the engine census: χ(K4) = 4, χ(C5) = 3, χ(C6) = 2, χ(tree) = 2 — and χ(K_n) = n; greedy never needs more than Δ + 1', 9.5, dm605c.ink, 'middle', '700'))
  return dm605Svg(760, 400, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the Platonic census table-figure: five solids,    */
/* every row V − E + F = 2, the dual named, the Diophantine reason    */
/* ------------------------------------------------------------------ */
const dm605F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm605Txt(380, 18, 'THE PLATONIC CENSUS — FIVE SOLIDS, EVERY ROW V − E + F = 2', 12.5, dm605c.ink, 'middle', '700'))
  // header row
  parts.push(dm605Txt(130, 76, 'THE SOLID', 9.5, dm605c.tealInk, 'start', '700'))
  parts.push(dm605Txt(310, 76, 'V', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(390, 76, 'E', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(470, 76, 'F', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(565, 76, 'V − E + F', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(680, 76, 'THE DUAL', 9.5, dm605c.tealInk, 'middle', '700'))
  // rows: [glyph kind, name, V, E, F, dual]
  const rows: Array<[string, string, number, number, number, string]> = [
    ['tetra', 'tetrahedron', 4, 6, 4, 'itself'],
    ['cube', 'cube', 8, 12, 6, 'the octahedron'],
    ['octa', 'octahedron', 6, 12, 8, 'the cube'],
    ['dodeca', 'dodecahedron', 20, 30, 12, 'the icosahedron'],
    ['icosa', 'icosahedron', 12, 30, 20, 'the dodecahedron'],
  ]
  const ys = [118, 176, 234, 292, 350]
  for (let r = 0; r < 5; r++) {
    const y = ys[r]
    parts.push(dm605Rect(26, y - 22, 708, 44, 8, r % 2 === 0 ? dm605c.panel : dm605c.white, r % 2 === 0 ? 0.35 : 0.6, dm605c.sep, 1.2))
    const [, name, V, E, F, dual] = rows[r]
    // glyph
    if (rows[r][0] === 'tetra') {
      parts.push(dm605Line(48, y - 18, 100, y - 18, dm605c.green, 2))
      parts.push(dm605Line(100, y - 18, 74, y + 28, dm605c.green, 2))
      parts.push(dm605Line(74, y + 28, 48, y - 18, dm605c.green, 2))
      parts.push(dm605Line(74, y, 48, y - 18, dm605c.teal, 1.4))
      parts.push(dm605Line(74, y, 100, y - 18, dm605c.teal, 1.4))
      parts.push(dm605Line(74, y, 74, y + 28, dm605c.teal, 1.4))
      parts.push(dm605Dot(74, y, dm605c.orange, 3))
    } else if (rows[r][0] === 'cube') {
      parts.push(dm605Line(46, y - 22, 102, y - 22, dm605c.green, 2))
      parts.push(dm605Line(102, y - 22, 102, y + 22, dm605c.green, 2))
      parts.push(dm605Line(102, y + 22, 46, y + 22, dm605c.green, 2))
      parts.push(dm605Line(46, y + 22, 46, y - 22, dm605c.green, 2))
      parts.push(dm605Line(62, y - 10, 86, y - 10, dm605c.green, 1.6))
      parts.push(dm605Line(86, y - 10, 86, y + 10, dm605c.green, 1.6))
      parts.push(dm605Line(86, y + 10, 62, y + 10, dm605c.green, 1.6))
      parts.push(dm605Line(62, y + 10, 62, y - 10, dm605c.green, 1.6))
      parts.push(dm605Line(46, y - 22, 62, y - 10, dm605c.teal, 1.4))
      parts.push(dm605Line(102, y - 22, 86, y - 10, dm605c.teal, 1.4))
      parts.push(dm605Line(102, y + 22, 86, y + 10, dm605c.teal, 1.4))
      parts.push(dm605Line(46, y + 22, 62, y + 10, dm605c.teal, 1.4))
    } else if (rows[r][0] === 'octa') {
      parts.push(dm605Line(74, y - 30, 104, y, dm605c.green, 2))
      parts.push(dm605Line(104, y, 74, y + 30, dm605c.green, 2))
      parts.push(dm605Line(74, y + 30, 44, y, dm605c.green, 2))
      parts.push(dm605Line(44, y, 74, y - 30, dm605c.green, 2))
      parts.push(dm605Line(44, y, 104, y, dm605c.teal, 1.6))
      parts.push(dm605Dot(74, y, dm605c.orange, 3))
    } else if (rows[r][0] === 'dodeca') {
      const outer: Array<[number, number]> = [
        [74, y - 27], [48.3, y - 8.3], [58, y + 21.8], [90, y + 21.8], [99.7, y - 8.3],
      ]
      const inner: Array<[number, number]> = [
        [74, y - 12], [62.6, y - 3.7], [67, y + 10], [81, y + 10], [85.4, y - 3.7],
      ]
      for (let i = 0; i < 5; i++) {
        const a = outer[i], b = outer[(i + 1) % 5]
        parts.push(dm605Line(a[0], a[1], b[0], b[1], dm605c.green, 2))
        parts.push(dm605Line(outer[i][0], outer[i][1], inner[i][0], inner[i][1], dm605c.teal, 1.3))
      }
      for (let i = 0; i < 5; i++) {
        const a = inner[i], b = inner[(i + 1) % 5]
        parts.push(dm605Line(a[0], a[1], b[0], b[1], dm605c.green, 1.6))
      }
    } else {
      const hex: Array<[number, number]> = [
        [74, y - 28], [49.8, y - 14], [49.8, y + 14], [74, y + 28], [98.2, y + 14], [98.2, y - 14],
      ]
      for (let i = 0; i < 6; i++) {
        const a = hex[i], b = hex[(i + 1) % 6]
        parts.push(dm605Line(a[0], a[1], b[0], b[1], dm605c.green, 2))
      }
      parts.push(dm605Line(74, y - 12, 62, y + 8, dm605c.teal, 1.6))
      parts.push(dm605Line(62, y + 8, 86, y + 8, dm605c.teal, 1.6))
      parts.push(dm605Line(86, y + 8, 74, y - 12, dm605c.teal, 1.6))
      parts.push(dm605Line(74, y - 12, 74, y - 28, dm605c.teal, 1.2))
      parts.push(dm605Line(62, y + 8, 49.8, y + 14, dm605c.teal, 1.2))
      parts.push(dm605Line(86, y + 8, 98.2, y + 14, dm605c.teal, 1.2))
    }
    parts.push(dm605Txt(130, y + 4, name, 10.5, dm605c.ink, 'start', '700'))
    parts.push(dm605Txt(310, y + 4, String(V), 11, dm605c.ink, 'middle', '700'))
    parts.push(dm605Txt(390, y + 4, String(E), 11, dm605c.ink, 'middle', '700'))
    parts.push(dm605Txt(470, y + 4, String(F), 11, dm605c.ink, 'middle', '700'))
    parts.push(dm605Txt(565, y + 4, `${V} − ${E} + ${F} = 2`, 10.5, dm605c.green, 'middle', '700'))
    parts.push(dm605Txt(680, y + 4, dual, 9, dm605c.tealInk, 'middle', '700'))
  }
  // census strip
  parts.push(dm605Rect(26, 384, 708, 48, 8, dm605c.panel2, 0.9, dm605c.amber, 1.8))
  parts.push(dm605Txt(380, 404, 'why exactly five: every face a p-gon and every vertex of degree q forces 1/p + 1/q > 1/2 — only (3,3), (4,3), (3,4), (5,3), (3,5) survive', 9.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(380, 424, 'the tetrahedron is self-dual; the cube pairs with the octahedron, the dodecahedron with the icosahedron — duality swaps V and F, E stays', 9.5, dm605c.tealInk, 'middle', '700'))
  return dm605Svg(760, 448, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — from map to graph: a six-region map register and   */
/* its region adjacency graph — the translation the coloring question  */
/* rides on, with the triangle that forces three colors                */
/* ------------------------------------------------------------------ */
const dm605F9 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm605Txt(380, 18, 'FROM MAP TO GRAPH — THE REGION ADJACENCY REGISTER', 12.5, dm605c.ink, 'middle', '700'))
  // left panel — the map
  parts.push(dm605Rect(26, 38, 424, 340, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(238, 58, 'A SIX-REGION MAP — SHARED BORDERS ONLY', 10, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Rect(48, 74, 380, 266, 12, dm605c.white, 0.6, dm605c.sep, 1.8))
  // region tints (the 3-coloring)
  parts.push(dm605Rect(48, 74, 124, 133, 0, dm605c.green, 0.16, dm605c.green, 0))
  parts.push(dm605Rect(172, 74, 133, 133, 0, dm605c.teal, 0.16, dm605c.teal, 0))
  parts.push(dm605Rect(305, 74, 123, 133, 0, dm605c.green, 0.16, dm605c.green, 0))
  parts.push(dm605Rect(48, 207, 72, 133, 0, dm605c.teal, 0.16, dm605c.teal, 0))
  parts.push(dm605Rect(120, 207, 170, 133, 0, dm605c.amber, 0.16, dm605c.amber, 0))
  parts.push(dm605Rect(290, 207, 138, 133, 0, dm605c.teal, 0.16, dm605c.teal, 0))
  // borders
  parts.push(dm605Line(48, 207, 428, 207, dm605c.sep, 2.4))
  parts.push(dm605Line(172, 74, 172, 207, dm605c.sep, 2.4))
  parts.push(dm605Line(305, 74, 305, 207, dm605c.sep, 2.4))
  parts.push(dm605Line(120, 207, 120, 340, dm605c.sep, 2.4))
  parts.push(dm605Line(290, 207, 290, 340, dm605c.sep, 2.4))
  // region labels
  parts.push(dm605Txt(110, 146, 'R1', 11, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(238, 146, 'R2', 11, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(366, 146, 'R3', 11, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(84, 277, 'R4', 11, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(205, 277, 'R5', 11, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(359, 277, 'R6', 11, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(238, 356, 'adjacency = a shared border SEGMENT — a single', 8.5, dm605c.mid, 'middle', '600'))
  parts.push(dm605Txt(238, 370, 'touch point (the Four Corners trick) is not an edge', 8.5, dm605c.mid, 'middle', '600'))
  // right panel — the adjacency graph
  parts.push(dm605Rect(464, 38, 270, 340, 10, dm605c.white, 0.9, dm605c.sep, 1.6))
  parts.push(dm605Txt(599, 58, 'THE REGION ADJACENCY GRAPH', 10, dm605c.tealInk, 'middle', '700'))
  const P: Record<string, [number, number]> = {
    R1: [520, 120], R2: [610, 100], R3: [700, 120], R4: [510, 290], R5: [610, 220], R6: [700, 300],
  }
  const plain: Array<[string, string]> = [
    ['R3', 'R6'], ['R4', 'R5'], ['R5', 'R6'], ['R4', 'R1'],
  ]
  for (const [u, v] of plain) {
    parts.push(dm605Line(P[u][0], P[u][1], P[v][0], P[v][1], dm605c.green, 2.4))
  }
  const tri: Array<[string, string]> = [['R1', 'R2'], ['R2', 'R5'], ['R1', 'R5']]
  for (const [u, v] of tri) {
    parts.push(dm605Line(P[u][0], P[u][1], P[v][0], P[v][1], dm605c.orange, 3.2))
  }
  parts.push(dm605TV(520, 120, 'R1', dm605c.green))
  parts.push(dm605TV(610, 100, 'R2', dm605c.teal))
  parts.push(dm605TV(700, 120, 'R3', dm605c.green))
  parts.push(dm605TV(510, 290, 'R4', dm605c.teal))
  parts.push(dm605TV(610, 220, 'R5', dm605c.amber))
  parts.push(dm605TV(700, 300, 'R6', dm605c.teal))
  parts.push(dm605Txt(599, 346, 'the orange triangle R1–R2–R5 forces χ ≥ 3', 9.5, dm605c.amber, 'middle', '700'))
  // census strip
  parts.push(dm605Rect(26, 392, 708, 48, 8, dm605c.panel2, 0.9, dm605c.amber, 1.8))
  parts.push(dm605Txt(380, 410, 'the translation: one vertex per region, one edge per shared border segment — the map question becomes the graph question', 9.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(380, 428, 'India’s state map, so translated, is planar and needs 4 colors — the engine’s register', 9.5, dm605c.tealInk, 'middle', '700'))
  return dm605Svg(760, 448, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F10 — greedy walked on the friendship register of 6.1:  */
/* order A, B, C, D, E, smallest free color at each step, 3 colors     */
/* against the Δ + 1 = 4 ceiling                                       */
/* ------------------------------------------------------------------ */
const dm605F10 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm605Txt(380, 18, 'GREEDY ON THE FRIENDSHIP REGISTER — 3 COLORS, Δ + 1 = 4', 12.5, dm605c.ink, 'middle', '700'))
  // left panel — the colored register
  parts.push(dm605Rect(26, 38, 424, 340, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(238, 58, 'THE REGISTER — COLORED IN THE ORDER A, B, C, D, E', 9.5, dm605c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = {
    A: [120, 130], B: [120, 310], D: [360, 310], E: [360, 130], C: [240, 220],
  }
  const edges: Array<[string, string]> = [
    ['A', 'B'], ['B', 'D'], ['D', 'E'], ['A', 'E'], ['A', 'C'], ['B', 'C'], ['C', 'E'],
  ]
  for (const [u, v] of edges) {
    parts.push(dm605Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm605c.green, 2.8))
  }
  parts.push(dm605CV(120, 130, 'A', dm605c.green))
  parts.push(dm605CV(120, 310, 'B', dm605c.teal))
  parts.push(dm605CV(240, 220, 'C', dm605c.amber))
  parts.push(dm605CV(360, 310, 'D', dm605c.green))
  parts.push(dm605CV(360, 130, 'E', dm605c.teal))
  parts.push(dm605Num(92, 108, '1'))
  parts.push(dm605Num(92, 332, '2'))
  parts.push(dm605Num(240, 256, '3'))
  parts.push(dm605Num(388, 332, '4'))
  parts.push(dm605Num(388, 108, '5'))
  parts.push(dm605Txt(238, 358, 'the numbered chips give the order; each vertex takes', 8.5, dm605c.mid, 'middle', '600'))
  parts.push(dm605Txt(238, 372, 'the smallest color its earlier neighbors have not taken', 8.5, dm605c.mid, 'middle', '600'))
  // right panel — the ledger
  parts.push(dm605Rect(464, 38, 270, 340, 10, dm605c.white, 0.9, dm605c.sep, 1.6))
  parts.push(dm605Txt(599, 58, 'THE GREEDY LEDGER', 10, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(478, 84, 'A → color 1 — nothing colored yet', 9, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 106, 'B → color 2 — neighbor A holds 1', 9, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 128, 'C → color 3 — neighbors A(1), B(2)', 9, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 150, 'D → color 1 — neighbor B(2) only', 9, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 172, 'E → color 2 — A(1), C(3), D(1)', 9, dm605c.ink, 'start', '600'))
  parts.push(dm605Line(478, 190, 720, 190, dm605c.sep, 1.6))
  parts.push(dm605Txt(478, 214, 'colors used: 3 — and Δ = 3, so the', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 234, 'greedy bound Δ + 1 = 4 holds', 9.5, dm605c.green, 'start', '700'))
  parts.push(dm605Txt(478, 262, 'the triangle A–B–C forces χ ≥ 3', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(478, 282, 'so χ = 3 — greedy was optimal here', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(478, 310, 'the order matters: a different order can', 8.5, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(478, 326, 'waste colors on other registers — χ never', 8.5, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(478, 342, 'depends on the order, greedy’s count can', 8.5, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(478, 358, '— the register of the Δ + 1 law', 8.5, dm605c.mid, 'start', '600'))
  parts.push(dm605Badge(628, 322, 'χ = 3 ≤ Δ + 1 = 4', dm605c.panel, dm605c.green, dm605c.green, 8.5))
  // census strip
  parts.push(dm605Rect(26, 392, 708, 36, 8, dm605c.panel2, 0.9, dm605c.amber, 1.8))
  parts.push(dm605Txt(380, 414, 'greedy is a certificate machine, not an oracle: it always produces a valid coloring within Δ + 1 — but the count can depend on the order; χ itself never does', 9.5, dm605c.ink, 'middle', '700'))
  return dm605Svg(760, 440, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the V − E + F check on a new register: the     */
/* square with one diagonal (K4 minus an edge), F = 3                  */
/* ------------------------------------------------------------------ */
const dm605S1 = (): string => {
  const parts: string[] = []
  parts.push(dm605Txt(380, 16, 'S1 — THE SQUARE WITH ONE DIAGONAL: V = 4, E = 5, F = 3', 12, dm605c.ink, 'middle', '700'))
  parts.push(dm605Rect(26, 38, 424, 322, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(238, 58, 'THE REGISTER — K4 MINUS THE EDGE BD', 10, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Fill('M 110 110 L 340 110 L 340 300 Z', dm605c.panel, 0.55))
  parts.push(dm605Fill('M 110 110 L 340 300 L 110 300 Z', dm605c.panel2, 0.55))
  parts.push(dm605Line(110, 110, 340, 110, dm605c.green, 3))
  parts.push(dm605Line(340, 110, 340, 300, dm605c.green, 3))
  parts.push(dm605Line(340, 300, 110, 300, dm605c.green, 3))
  parts.push(dm605Line(110, 300, 110, 110, dm605c.green, 3))
  parts.push(dm605Curve(110, 110, 340, 300, -16, dm605c.teal, 3))
  parts.push(dm605V(110, 110, 'A'))
  parts.push(dm605V(340, 110, 'B'))
  parts.push(dm605V(340, 300, 'C'))
  parts.push(dm605V(110, 300, 'D'))
  parts.push(dm605Halo(262, 178, 'f1', 10, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Halo(185, 250, 'f2', 10, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(46, 92, 'f3 — the outer region', 9, dm605c.mid, 'start', '700'))
  parts.push(dm605Halo(234, 156, 'AC', 8.5, dm605c.teal, 'middle', '700'))
  parts.push(dm605Txt(238, 340, 'V = 4, E = 5, F = 3 — 4 − 5 + 3 = 2 ✓', 10.5, dm605c.green, 'middle', '700'))
  // right ledger
  parts.push(dm605Rect(464, 38, 270, 322, 10, dm605c.white, 0.9, dm605c.sep, 1.6))
  parts.push(dm605Txt(599, 58, 'THE LEDGER', 10, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(478, 86, 'V = 4 — A, B, C, D', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 108, 'E = 5 — the square + the diagonal AC', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 130, 'F = 3 — f1, f2 (AC split the inside),', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 150, 'f3 the outer region', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 178, '4 − 5 + 3 = 2 ✓', 11, dm605c.green, 'start', '700'))
  parts.push(dm605Line(478, 196, 720, 196, dm605c.sep, 1.6))
  parts.push(dm605Txt(478, 218, 'this register is K4 minus BD —', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(478, 234, 'reinserting BD outside (F1’s arc) lifts', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(478, 250, 'E and F together to 6 and 4:', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(478, 266, 'the induction’s move, watched live', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Badge(599, 304, 'EULER HOLDS — NO EXCEPTIONS', dm605c.panel, dm605c.green, dm605c.green, 8.5))
  return dm605Svg(760, 376, 'Euler check on the square with one diagonal: V = 4, E = 5, F = 3', 'Left panel: a square A, B, C, D with the diagonal A to C, two tinted triangular faces inside labelled f1 and f2, and the outer region labelled f3; the census reads V = 4, E = 5, F = 3 and 4 − 5 + 3 = 2. Right panel: the ledger lists the counts and notes the register is K4 minus the edge BD.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the sparsity violation caught: a simple graph  */
/* on 6 vertices with 13 edges against the ceiling 3V − 6 = 12         */
/* ------------------------------------------------------------------ */
const dm605S2 = (): string => {
  const parts: string[] = []
  parts.push(dm605Txt(380, 16, 'S2 — THE VIOLATION CAUGHT: E = 13 AGAINST 3V − 6 = 12', 12, dm605c.ink, 'middle', '700'))
  parts.push(dm605Rect(26, 38, 404, 290, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(228, 58, 'THE LEDGER — V = 6, E = 13', 10, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(44, 88, 'the register: a simple graph on', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(44, 106, 'V = 6 vertices with E = 13 edges', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(44, 134, 'the ceiling: 3V − 6 = 3 × 6 − 6 = 12', 10, dm605c.ink, 'start', '700'))
  parts.push(dm605Txt(44, 162, 'the verdict: E = 13 > 12 — violated', 10.5, dm605c.red, 'start', '700'))
  parts.push(dm605Txt(44, 190, 'so NO planar drawing exists —', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(44, 208, 'some pair of edges must cross', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Line(44, 228, 412, 228, dm605c.sep, 1.6))
  parts.push(dm605Txt(44, 250, 'one-way honesty: PASSING the bound', 8.5, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(44, 266, 'proves nothing (the Petersen register:', 8.5, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(44, 282, 'V = 10, E = 15 ≤ 24, still non-planar);', 8.5, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(44, 298, 'FAILING it is decisive', 8.5, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(44, 318, '— the bound is a trap, not a license', 8.5, dm605c.mid, 'start', '600'))
  // right panel — the gauge
  parts.push(dm605Rect(444, 38, 290, 290, 10, dm605c.white, 0.9, dm605c.sep, 1.6))
  parts.push(dm605Txt(589, 58, 'THE GAUGE — EDGES VS THE CEILING', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Rect(490, 222, 180, 28, 4, dm605c.green, 0.85, dm605c.green, 1))
  parts.push(dm605Rect(670, 222, 15, 28, 4, dm605c.red, 1, dm605c.red, 1))
  parts.push(dm605Line(670, 208, 670, 262, dm605c.red, 2, '4 3'))
  parts.push(dm605Txt(670, 198, '12 — the ceiling 3V − 6', 8.5, dm605c.red, 'middle', '700'))
  parts.push(dm605Txt(490, 268, '0', 8.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(690, 268, 'E = 13', 8.5, dm605c.red, 'middle', '700'))
  parts.push(dm605Txt(589, 292, 'the overflow in red — one edge too many for any planar drawing', 8.5, dm605c.red, 'middle', '700'))
  parts.push(dm605Badge(589, 322, 'E > 3V − 6 ⇒ NOT PLANAR — DECISIVE', dm605c.panel2, dm605c.red, dm605c.red, 8.5))
  return dm605Svg(760, 344, 'The sparsity violation caught: 13 edges against the ceiling 12 on 6 vertices', 'Left panel: the ledger — V = 6, E = 13, the ceiling 3V − 6 = 12, the verdict E = 13 > 12 violated, so no planar drawing exists; a note that passing the bound proves nothing while failing it is decisive. Right panel: a gauge bar filled green to 12 and one red unit overflowing to 13, labelled the overflow.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — greedy walked on the committee register of     */
/* 6.3: houses and jobs, two colors, the bipartition landed            */
/* ------------------------------------------------------------------ */
const dm605S3 = (): string => {
  const parts: string[] = []
  parts.push(dm605Txt(380, 16, 'S3 — GREEDY ON THE COMMITTEE REGISTER (6.3): TWO COLORS', 12, dm605c.ink, 'middle', '700'))
  parts.push(dm605Rect(26, 38, 424, 336, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(238, 58, 'HOUSES × JOBS — SIX EDGES, TWO COLORS', 9.5, dm605c.tealInk, 'middle', '700'))
  const H: Record<string, [number, number]> = {
    h1: [120, 130], h2: [250, 130], h3: [360, 130],
  }
  const J: Record<string, [number, number]> = {
    j2: [85, 300], j1: [185, 300], j3: [300, 300], j4: [410, 300],
  }
  const ce: Array<[string, string]> = [
    ['h1', 'j1'], ['h1', 'j2'], ['h2', 'j1'], ['h2', 'j3'], ['h3', 'j3'], ['h3', 'j4'],
  ]
  for (const [u, v] of ce) {
    parts.push(dm605Line(H[u][0], H[u][1], J[v][0], J[v][1], dm605c.green, 2.6))
  }
  parts.push(dm605TV(120, 130, 'h1', dm605c.green))
  parts.push(dm605TV(250, 130, 'h2', dm605c.green))
  parts.push(dm605TV(360, 130, 'h3', dm605c.green))
  parts.push(dm605TV(85, 300, 'j2', dm605c.teal))
  parts.push(dm605TV(185, 300, 'j1', dm605c.teal))
  parts.push(dm605TV(300, 300, 'j3', dm605c.teal))
  parts.push(dm605TV(410, 300, 'j4', dm605c.teal))
  parts.push(dm605Num(94, 106, '1'))
  parts.push(dm605Num(274, 106, '2'))
  parts.push(dm605Num(384, 106, '3'))
  parts.push(dm605Num(161, 324, '4'))
  parts.push(dm605Num(61, 324, '5'))
  parts.push(dm605Num(324, 324, '6'))
  parts.push(dm605Num(434, 324, '7'))
  parts.push(dm605Txt(238, 354, 'houses took color 1 (green), jobs color 2 (teal)', 9, dm605c.mid, 'middle', '600'))
  parts.push(dm605Txt(238, 370, 'the numbered chips give the greedy order', 9, dm605c.mid, 'middle', '600'))
  // right ledger
  parts.push(dm605Rect(464, 38, 270, 336, 10, dm605c.white, 0.9, dm605c.sep, 1.6))
  parts.push(dm605Txt(599, 58, 'THE GREEDY LEDGER', 10, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(478, 84, 'h1 → 1 — neighbors j1, j2 uncolored', 8.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 104, 'h2 → 1 — neighbors j1, j3 uncolored', 8.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 124, 'h3 → 1 — neighbors j3, j4 uncolored', 8.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 144, 'j1 → 2 — h1(1), h2(1) block color 1', 8.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 164, 'j2 → 2 — h1(1) blocks color 1', 8.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 184, 'j3 → 2 — h2(1), h3(1) block color 1', 8.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 204, 'j4 → 2 — h3(1) blocks color 1', 8.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Line(478, 222, 720, 222, dm605c.sep, 1.6))
  parts.push(dm605Txt(478, 246, 'two colors — the bipartition landed:', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 266, 'houses 1, jobs 2 — 6.3’s own register', 9.5, dm605c.ink, 'start', '600'))
  parts.push(dm605Txt(478, 292, 'χ = 2 (an edge forces ≥ 2); Δ = 2,', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(478, 308, 'so Δ + 1 = 3 — greedy under the bound', 9, dm605c.mid, 'start', '600'))
  parts.push(dm605Badge(599, 346, 'BIPARTITE ⇒ 2-COLORABLE', dm605c.panel, dm605c.green, dm605c.green, 8.5))
  return dm605Svg(760, 384, 'Greedy walked on the committee register: two colors land the bipartition', 'Left panel: the committee graph — houses h1, h2, h3 on top, jobs j2, j1, j3, j4 below, six green edges; house chips tinted green, job chips tinted teal, numbered order chips 1 to 7. Right panel: the greedy ledger — each house takes color 1, each job takes color 2, so the bipartition landed; chi equals 2 and Delta plus 1 equals 3.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the six-color induction watched: the lemma's    */
/* degree-5 vertex removed, the smaller graph 6-colored, the vertex    */
/* reinserted against at most 5 blocked colors                         */
/* ------------------------------------------------------------------ */
const dm605S4 = (): string => {
  const parts: string[] = []
  parts.push(dm605Txt(380, 16, 'S4 — THE SIX-COLOR INDUCTION: REMOVE, COLOR, REINSERT', 12, dm605c.ink, 'middle', '700'))
  // panel 1 — the lemma finds v
  parts.push(dm605Rect(26, 38, 232, 300, 10, dm605c.panel, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(142, 58, 'STEP 1 — THE LEMMA FINDS v', 9.5, dm605c.tealInk, 'middle', '700'))
  parts.push(dm605Txt(142, 74, 'the wheel W6: hub + C5 rim', 8, dm605c.mid, 'middle', '600'))
  const q1: Array<[number, number]> = [
    [144, 98], [56.5, 162], [90, 264], [198, 264], [231.5, 162],
  ]
  for (let i = 0; i < 5; i++) {
    const a = q1[i], b = q1[(i + 1) % 5]
    parts.push(dm605Line(a[0], a[1], b[0], b[1], dm605c.green, 2.6))
  }
  for (const p of q1) {
    parts.push(dm605Line(144, 190, p[0], p[1], dm605c.teal, 2.4))
  }
  for (let i = 0; i < 5; i++) {
    parts.push(dm605V(q1[i][0], q1[i][1], String(i + 1), dm605c.teal, dm605c.white, 11))
  }
  parts.push(dm605Rect(128, 174, 32, 32, 8, dm605c.panel2, 1, dm605c.red, 2.2))
  parts.push(dm605Txt(144, 196, 'v', 13, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(144, 226, 'deg(v) = 5', 8.5, dm605c.red, 'middle', '700'))
  parts.push(dm605Txt(142, 296, 'the lemma guarantees such a v', 8.5, dm605c.mid, 'middle', '600'))
  parts.push(dm605Txt(142, 312, 'in EVERY planar graph', 8.5, dm605c.mid, 'middle', '600'))
  // panel 2 — remove and color
  parts.push(dm605Rect(270, 38, 232, 300, 10, dm605c.white, 0.9, dm605c.sep, 1.6))
  parts.push(dm605Txt(386, 58, 'STEP 2 — REMOVE v, COLOR G − v', 9, dm605c.tealInk, 'middle', '700'))
  const q2: Array<[number, number]> = [
    [386, 98], [298.5, 162], [332, 264], [440, 264], [473.5, 162],
  ]
  for (let i = 0; i < 5; i++) {
    const a = q2[i], b = q2[(i + 1) % 5]
    parts.push(dm605Line(a[0], a[1], b[0], b[1], dm605c.green, 2.6))
  }
  parts.push(dm605CV(386, 98, '1', dm605c.green))
  parts.push(dm605CV(298.5, 162, '2', dm605c.teal))
  parts.push(dm605CV(332, 264, '3', dm605c.amber))
  parts.push(dm605CV(440, 264, '4', dm605c.red))
  parts.push(dm605CV(473.5, 162, '5', dm605c.mid))
  parts.push('<circle cx="386" cy="190" r="15" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>')
  parts.push(dm605Txt(386, 194, 'v', 11, dm605c.mid, 'middle', '700'))
  parts.push(dm605Txt(386, 218, 'v removed', 8, dm605c.red, 'middle', '700'))
  parts.push(dm605Txt(386, 296, 'the induction hypothesis colors', 8.5, dm605c.mid, 'middle', '600'))
  parts.push(dm605Txt(386, 312, 'G − v with SIX colors (5 shown)', 8.5, dm605c.mid, 'middle', '600'))
  // panel 3 — reinsert
  parts.push(dm605Rect(514, 38, 220, 300, 10, dm605c.panel2, 0.4, dm605c.sep, 1.6))
  parts.push(dm605Txt(624, 58, 'STEP 3 — REINSERT v', 9.5, dm605c.tealInk, 'middle', '700'))
  const q3: Array<[number, number]> = [
    [624, 98], [536.5, 162], [570, 264], [678, 264], [711.5, 162],
  ]
  for (let i = 0; i < 5; i++) {
    const a = q3[i], b = q3[(i + 1) % 5]
    parts.push(dm605Line(a[0], a[1], b[0], b[1], dm605c.green, 2.6))
  }
  for (const p of q3) {
    parts.push(dm605Line(624, 190, p[0], p[1], dm605c.teal, 2.4))
  }
  parts.push(dm605CV(624, 98, '1', dm605c.green))
  parts.push(dm605CV(536.5, 162, '2', dm605c.teal))
  parts.push(dm605CV(570, 264, '3', dm605c.amber))
  parts.push(dm605CV(678, 264, '4', dm605c.red))
  parts.push(dm605CV(711.5, 162, '5', dm605c.mid))
  parts.push(dm605CV(624, 190, 'v', dm605c.orange))
  parts.push(dm605Txt(624, 296, '5 neighbors — at most 5 colors', 8.5, dm605c.mid, 'middle', '600'))
  parts.push(dm605Txt(624, 312, 'blocked — the 6th is free', 8.5, dm605c.mid, 'middle', '600'))
  // census strip
  parts.push(dm605Rect(26, 352, 708, 44, 8, dm605c.panel2, 0.9, dm605c.amber, 1.8))
  parts.push(dm605Txt(380, 372, 'the degree-≤ 5 lemma (2E ≤ 6V − 12 from E ≤ 3V − 6) finds v in every planar graph; the induction runs on the vertex count', 9.5, dm605c.ink, 'middle', '700'))
  parts.push(dm605Txt(380, 390, 'base: V ≤ 6 — one color each; the six-color theorem closes: χ(G) ≤ 6 for every planar graph', 9.5, dm605c.tealInk, 'middle', '700'))
  return dm605Svg(760, 404, 'The six-color induction watched: remove the degree-5 vertex, six-color the rest, reinsert against at most five blocked colors', 'Panel 1: the wheel W6 with the hub v marked in red at degree 5. Panel 2: v removed, the five rim vertices colored with five distinct colors, a dashed ghost marks where v was. Panel 3: v reinserted in a sixth color against its five neighbors. A strip states the degree at most 5 lemma and the induction base.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 6.5 — planarity, coloring, Euler at work */
/* ------------------------------------------------------------------ */
export const lessonDm605: Lesson = {
  id: 'dm-planarity-and-coloring',
  number: '6.5',
  title: 'Planarity and Coloring: Euler’s Formula at Work',
  concepts: [
    'planar graph',
    'Euler’s formula V − E + F = 2',
    'the sparsity bounds',
    'K5 and K3,3 the obstructions',
    'Kuratowski’s theorem',
    'the chromatic number and the four-color theorem',
  ],
  objectives: [
    'Define planarity honestly — a graph is planar when some drawing of it joins every pair of edges without crossings — and define the face of a planar drawing, counting the unbounded outer region so that the triangle C3 carries F = 2, not 1.',
    'State Euler’s formula V − E + F = 2 for connected planar graphs, verify it on the four pinned registers — K4 with 4 − 6 + 4, the cube 8 − 12 + 6, C3 with 3 − 3 + 2, W5 with 5 − 8 + 5 — and prove it by induction on edges.',
    'Derive the sparsity bounds E ≤ 3V − 6 for simple planar graphs and E ≤ 2V − 4 for bipartite planar graphs by the 2E ≥ 3F double count, then price both obstructions — K5: 10 > 9, K3,3: 9 > 8 — neither planar.',
    'Compute chromatic numbers with the engine census — χ(K4) = 4, χ(C5) = 3, χ(C6) = 2, χ(tree) = 2 — and prove the greedy Δ + 1 bound: order the vertices, give each the smallest color its neighbors have not taken.',
    'Prove the six-color theorem by induction from the degree-≤ 5 lemma — every planar graph has a vertex of degree at most 5 — and tell the four-color story honestly: Appel and Haken 1976, 1,936 configurations, Gonthier 2005.',
    'Read the dual census — vertices swapped with faces, the cube pairing with the octahedron, Euler’s formula self-dual under the swap — and complete the Platonic census: five solids, every row V − E + F = 2.',
  ],
  prerequisites: ['dm-graphs-and-their-vocabulary', 'dm-connectivity-euler-and-hamilton', 'dm-topological-sorting'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The fifth lesson of the chapter asks the question every drawing has been quietly carrying since the first. Lesson 6.1 was careful about it from the start: the picture is not the graph — the graph is two lists, a vertex set and an edge set, and a drawing merely exhibits them, crossings and all. Lesson 6.2 asked which drawings exhibit the same object; 6.3 split the world into two camps and matched them; 6.4 walked the edges and the vertices, Euler circuits and Hamilton cycles on the Königsberg register. This lesson asks the question that was there all along: can the lists ALWAYS be exhibited without crossings? A graph that can is called PLANAR, and planarity is not a property of any one drawing but of the graph itself — the existential question "does some crossing-free drawing exist?" is settled by counting, not by sketching. The counting machine is a single formula, Euler’s formula $V - E + F = 2$, which chains the three censuses of a planar drawing — vertices, edges, faces — into one invariant; and from that formula flow the edge ceilings that convict $K_5$ and $K_{3,3}$, the complete obstruction census that Kuratowski’s theorem names, and the coloring theorems that end, after one hundred and twenty-four years, at four colors. The formula’s author needs no introduction: he is the chapter’s returning figure, the same Euler of the Königsberg bridges — having counted degrees in 1736, he now counts faces.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter’s engine before a word of this prose existed. First, the object: the planar graph and the face, with the outer region counted honestly from the start — the opening register is $K_4$ drawn planar with $V = 4$, $E = 6$, $F = 4$ and $4 - 6 + 4 = 2$, while the triangle $C_3$ prices the classic trap at $F = 2$, not 1. Second, the law: Euler’s formula stated as a theorem and PROVED by induction on edges, then verified by arithmetic on all four pinned registers — $K_4$ at 4 − 6 + 4, the cube at 8 − 12 + 6, $C_3$ at 3 − 3 + 2, and the wheel $W_5$ at 5 − 8 + 5, every row landing on 2. Third, the corollaries: the sparsity bounds $E \\le 3V - 6$ (simple planar) and $E \\le 2V - 4$ (bipartite planar), the two obstructions priced immediately — $K_5$ with 10 > 9, $K_{3,3}$ with 9 > 8, both NOT planar — and Kuratowski’s theorem named as the completion. Fourth, the coloring: the chromatic number defined, the engine census pinned ($\\chi(K_4) = 4$, $\\chi(C_5) = 3$, $\\chi(C_6) = 2$, $\\chi(\\text{tree}) = 2$), the greedy $\\Delta + 1$ bound proved in three lines, the six-color theorem proved honestly by induction from the degree-≤ 5 lemma, the five-color theorem named, and the four-color theorem told as the 1976 Appel–Haken computer-assisted story. Fifth, duality: the dual census, the cube pairing with the octahedron, and the five Platonic solids as the complete register, every row $V - E + F = 2$. Sixth, the exam shape: the GATE CS costumes this lesson arms you for, and the chapter’s close at 6.6, where the edges finally carry weights.',
    },
    /* -------------------------------------------------------------- */
    /* 1. DRAWING WITHOUT CROSSINGS                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Drawing Without Crossings' },
    {
      kind: 'para',
      text: 'Begin with a drawing that fails. Take four vertices in a square and join every pair: the square’s four sides plus the two diagonals — that is $K_4$, six edges, the first special family of 6.1. Drawn naively, both diagonals run straight through the square’s middle, and they CROSS there; the crossing is not a vertex (6.1 priced that trap long ago), it is an artefact of the drawing. But the artefact is not inevitable. Redraw with one diagonal inside and the other curved AROUND the outside: the diagonal AC runs through the square’s interior, the diagonal BD leaves B, sweeps outside the square, and re-enters at D — and now no two edges cross anywhere. The drawing is uglier and the graph is exactly the same object: same four vertices, same six pairs, one exhibition with a crossing and one without. That observation is the whole subject of this section, and it earns its own word.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Planar graph',
      text: 'A graph $G$ is PLANAR when it admits a drawing in the plane in which no two edges cross: every edge is drawn as a curve whose interior meets no other edge’s interior, and edges meet only at shared vertices. Thus planarity is a property of the GRAPH, not of any one drawing — it asks whether SOME crossing-free drawing exists, and a single exhibited crossing-free drawing settles the question in the affirmative, however clumsy that drawing looks. A drawing with crossings settles nothing: the crossings may be artefacts of the exhibition, as the straight-diagonals drawing of $K_4$ showed. A graph that admits no crossing-free drawing is NON-PLANAR, and proving non-planarity — proving that EVERY drawing fails — is the harder half of the subject, priced honestly in section three.',
    },
    {
      kind: 'para',
      text: 'Walk the planar drawing of $K_4$ slowly, because it is the opening register of the whole lesson and every number in it is engine-pinned. The vertex census: $V = 4$ — the square’s corners $A$, $B$, $C$, $D$, every one of degree 3, for $K_4$ is 3-regular. The edge census: $E = 6$ — the four square edges $AB$, $BC$, $CD$, $DA$, plus the inside diagonal $AC$ and the outside arc $BD$. The face census — the new word, defined properly two paragraphs down — counts the regions the drawing carves the plane into, and there are four of them: $f_1$ inside the square above the diagonal, $f_2$ inside the square below it, $f_3$ squeezed between the square and the outside arc, and $f_4$ the unbounded region beyond everything. So the register reads $V = 4$, $E = 6$, $F = 4$, and the arithmetic $4 - 6 + 4 = 2$ is the first entry in the ledger this lesson is named for. Figure F1 draws all of it: the two faces inside, the third outside the square but inside the arc, the fourth unbounded, the audit line below.',
    },
    {
      kind: 'figure',
      caption: 'K4 drawn planar — the opening register. The square A–B–C–D with the diagonal AC running inside (curved, teal) and the diagonal BD curved around outside (orange): six edges, no crossing anywhere. The four faces are tinted — f1 and f2 inside the square, f3 between the square and the outer arc, f4 the unbounded outer region — and the census reads V = 4, E = 6, F = 4, with 4 − 6 + 4 = 2. Right, the ledger: the naive straight-diagonals drawing crosses once, but one crossing-free drawing acquits K4 completely.',
      svg: dm605F1(
        'K4 drawn planar: the diagonal inside, the other curved outside, all four faces labelled',
        'Left panel: a square with vertices A top-left, B top-right, C bottom-right, D bottom-left, its four edges in green, the diagonal A to C as a teal curve inside, and the diagonal B to D as an orange arc sweeping outside the square on the right. Four tinted faces: f1 and f2 inside the square, f3 outside the square but inside the arc, f4 the unbounded region labelled outside. Every vertex carries degree three, and the census line reads V equals four, E equals six, F equals four, four minus six plus four equals two. Right panel: the census ledger with the audit line and the note that one crossing-free drawing acquits the graph.',
      ),
    },
    {
      kind: 'para',
      text: 'A word about the plane versus the sphere, because the honesty here saves trouble later. The definition said "drawn in the plane", but nothing changes if you draw on the surface of a sphere instead — and the correspondence has a classical name. Set a sphere on the plane, touching at one point (the south pole), and remove the north pole; now every point of the punctured sphere maps to exactly one point of the plane by stereographic projection, lines of longitude and all. A planar drawing lifts to the sphere through this correspondence, and a spherical drawing flattens to the plane, so the two notions of crossing-free are the same notion. The instructive part is what happens to the "unbounded" face: on the sphere there is no unbounded region at all — every face is a finite patch, and the face that was outermost in the plane is simply the patch around the north pole you chose to puncture. "Outside" is not intrinsic to the graph; it is an artefact of which point you flattened. On the sphere all faces stand on equal footing, and that equality is the honest reason the census counts the outer region like any other face.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Face (region)',
      text: 'A FACE of a planar drawing is a maximal connected region of the plane left over after the drawing is removed — a region you could flood with one color of paint without crossing any edge. The unbounded OUTER REGION is a face, on the same footing as every bounded one. Thus a tree — connected, no cycles — has exactly one face, the outer region: $F = 1$, whatever its size; the triangle $C_3$ has two — the inside and the outer; the planar $K_4$ of Figure F1 has four. The boundary walk of a face is the closed walk around its rim, and its length — the number of edge-sides it counts — is the number section three double-counts.',
    },
    {
      kind: 'figure',
      caption: 'The face census on C3 — the trap priced once. Left: counting only the bounded inside gives F = 1, and Euler’s arithmetic breaks — 3 − 3 + 1 = 1, not 2. Right: the honest census tints the outer region too — f1 the inside, f2 the unbounded outer region — and F = 2 with 3 − 3 + 2 = 2. The strip prices the law: a face is a maximal region of the plane the drawing leaves over, and the unbounded one counts — C3 F = 2, K4 F = 4, the cube F = 6.',
      svg: dm605F2(
        'The face census on the triangle C3: two faces, the inside and the outer region',
        'Left panel: a triangle A, B, C with the inside tinted and labelled f1, the count reading V equals three, E equals three, and the naive census F equals one breaking the formula at three minus three plus one equals one. Right panel: the same triangle with the surrounding outer region tinted teal and labelled f2, the outer region unbounded; the honest census reads V equals three, E equals three, F equals two, three minus three plus two equals two. A strip states that every honest census counts the outer region.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three face traps, all priced on the register',
      text: '(1) THE OUTER REGION IS A FACE. The beginner’s census on $C_3$ reads $F = 1$ — the inside only — and the formula collapses ($3 - 3 + 1 = 1$); the honest census reads $F = 2$, inside and outer, and $3 - 3 + 2 = 2$ holds. Every face census in this lesson includes the unbounded region. (2) A CROSSING IN ONE DRAWING CONVICTS NOBODY. The straight-diagonals drawing of $K_4$ crosses, yet $K_4$ is planar — Figure F1’s drawing acquits it. Non-planarity is a property of the graph and demands a proof that EVERY drawing fails, which is exactly what the sparsity bounds of section three deliver for $K_5$ and $K_{3,3}$. (3) FACES BELONG TO DRAWINGS, NOT TO GRAPHS. The graph $K_4$ has no faces until you draw it; the drawing has $F = 4$ because the six edges carve the plane into four regions. Euler’s formula says the count is the same in EVERY crossing-free drawing — that invariance is proved, not assumed, in the next section.',
    },
    {
      kind: 'para',
      text: 'So the question "is it planar?" is existential, and its two halves are wildly uneven. To prove a graph PLANAR you exhibit one drawing — a single witness settles it, and the witness may be as curved and ugly as it likes; $K_4$ was acquitted by a drawing whose diagonal leaves the square entirely. To prove a graph NON-PLANAR you must rule out every drawing at once — infinitely many exhibitions, straight and curved, dense and sparse — and no amount of failed sketching will do. The insight that makes the second half possible is arithmetic: a planar drawing is constrained by a formula that every drawing of the graph must satisfy, and a graph whose census numbers cannot satisfy it is convicted without a single sketch. That formula is Euler’s, and it deserves its own section.',
    },
    /* -------------------------------------------------------------- */
    /* 2. EULER'S FORMULA                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Euler’s Formula' },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Euler’s formula (connected planar graphs)',
      text: 'For any drawing of a connected planar graph in the plane, with $V$ vertices, $E$ edges and $F$ faces (the outer region counted), $V - E + F = 2$. Thus the three censuses are chained: fix any two and the third is FORCED — $F = 2 - V + E$, or $V = 2 + E - F$, or $E = V + F - 2$ — so a planar drawing cannot juggle its numbers. The formula holds for EVERY crossing-free drawing of the graph (that is part of what the proof below establishes), and the number 2 — the Euler characteristic of the plane — is the same for every connected planar register: $K_4$ at 4 − 6 + 4, the cube at 8 − 12 + 6, $C_3$ at 3 − 3 + 2, $W_5$ at 5 − 8 + 5, every row landing on 2.',
    },
    {
      kind: 'table',
      caption: 'The four pinned registers of Euler’s formula — every row engine-verified before the prose',
      head: ['Register', 'V', 'E', 'F', 'The arithmetic', 'Where seen'],
      rows: [
        ['K4, the tetrahedron', '4', '6', '4', '4 − 6 + 4 = 2', 'Figure F1 — the square with the outside arc'],
        ['The cube graph Q3', '8', '12', '6', '8 − 12 + 6 = 2', 'Figure F3 — the square within a square'],
        ['The triangle C3', '3', '3', '2', '3 − 3 + 2 = 2', 'Figure F2 — the trap register'],
        ['The wheel W5', '5', '8', '5', '5 − 8 + 5 = 2', 'this section — hub plus C4 rim'],
      ],
    },
    {
      kind: 'para',
      text: 'Two of the four rows are already audited — $K_4$ in Figure F1, $C_3$ in Figure F2 — so walk the wheel $W_5$ as the fresh register, slowly, face by face. The wheel is a hub joined to every vertex of a rim cycle; $W_5$ is the hub plus the rim $C_4$, so $V = 5$ and $E = 4 + 4 = 8$ — four rim edges plus four spokes, the 6.1 census. Now the faces: each rim edge, together with the two spokes at its ends, closes a little triangle with the hub — four triangular faces, one per rim edge — and beyond the rim lies the unbounded outer region, the fifth. So $F = 5$ and the audit reads $5 - 8 + 5 = 2$, as the table promised. Notice what the census does here: nothing was drawn, yet the face count was READ OFF from the structure — rim edges and spokes determine the regions — and that is the normal way these counts are produced on an exam register. The formula then audits the reading for free.',
    },
    {
      kind: 'para',
      text: 'The cube is the fourth register and the richest, and it deserves its drawing. The cube GRAPH is 6.1’s hypercube $Q_3$ — the eight 3-bit strings, each joined to the three strings one flip away — and it is 3-regular with degree sum $24 = 2 \\times 12$. To draw it planar, resist the picture of a box in perspective (that drawing has crossings at the hidden corners) and draw instead a SQUARE WITHIN A SQUARE: four vertices on the outer square, four on the inner, and four spokes joining corner to corresponding corner. No two edges cross; every crossing you were tempted to draw has been routed around, exactly as $K_4$’s second diagonal was. Figure F3 draws the register with every face tinted, and the face census reads off: four ring faces between the squares (the top, right, bottom and left quads), the inner face, and the outer region — $F = 6$ against $V = 8$, $E = 12$: the audit $8 - 12 + 6 = 2$. And one more census hides in this drawing, worth pinning now because section three will need it: every face of the cube drawing is bounded by FOUR edges, never three — the cube is bipartite (6.3: no odd cycles), so it owns no triangle for any face to be bounded by. Keep that observation warm.',
    },
    {
      kind: 'figure',
      caption: 'The cube graph drawn planar — the square-within-a-square register. V = 8 (the numbered corners), E = 12 (4 outer + 4 inner + 4 spokes), F = 6: the four ring faces f1–f4 tinted, the inner face f5, and the outer region f6 — with 8 − 12 + 6 = 2. Right, the census: the cube is bipartite, so the tighter bound E ≤ 2V − 4 = 12 applies and is met EXACTLY — the cube is the bipartite bound’s tight witness — while the simple bound 12 ≤ 18 has room to spare. Q3 = the cube of 6.1, degree sum 24.',
      svg: dm605F3(
        'The cube graph drawn planar: a square within a square, V = 8, E = 12, F = 6',
        'Left panel: an outer square with vertices numbered 1 to 4, an inner square with vertices 5 to 8, and four green spokes joining corresponding corners; six tinted faces — four ring faces labelled f1 to f4, the inner face f5, and the outer region f6 labelled outside. Every vertex carries degree three, and the census line reads eight minus twelve plus six equals two. Right panel: the census ledger — V equals eight, E equals twelve, F equals six; the cube is bipartite so the bound E at most two V minus four equals twelve applies and is met exactly; the simple bound twelve at most eighteen has room to spare.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the proof, and the strategy is worth naming before it runs, because it is the same strategy the whole book rewards: find a quantity that does not change, then argue it was right at the start. The invariant here is $V - E + F$ itself. The move that changes the register is DELETING an edge that lies on a cycle — say edge $e$, running between vertices already joined by the rest of that cycle. Three things happen, and only three: $E$ falls by one; the two faces that sat on either side of $e$ merge into a single face, so $F$ falls by one; $V$ does not move at all. So the combination $V - E + F$ changes by $0 - (-1) + (-1) = 0$ — the invariant never moves. And the deletion never disconnects the graph, by a law this chapter already owns: 6.4’s bridge-cycle law says an edge on a cycle is never a bridge, so the rest of the cycle still joins $e$’s endpoints and $G - e$ stays connected. Keep deleting cycle edges and the cycles must eventually run out — the register lands on a connected graph with no cycles at all, a tree — and a tree has exactly one face. Figure F4 shows the base and the step side by side; the derivation below runs the whole argument formally.',
    },
    {
      kind: 'figure',
      caption: 'The induction panel — base and step. Left: the tree base — a tree on five vertices has F = 1 (the unbounded face alone), and E = V − 1 by leaf-peeling, so V − E + F = 5 − 4 + 1 = 2. Middle: before the move — a square with the diagonal, V = 4, E = 5, F = 3, the cycle edge e marked orange. Right: after deleting e — the dashed ghost marks where it was, E falls to 4, the two faces that met at e merge into one (the outer region absorbs one), F falls to 2, and 4 − 4 + 2 = 2: the invariant never moved. The strip recalls 6.4’s bridge-cycle law: a cycle edge is never a bridge, so G − e stays connected.',
      svg: dm605F4(
        'The induction step: delete a cycle edge and E, F both fall by one — the invariant holds',
        'Panel one: a small tree with centre c joined to leaves a, b, d, e — one unbounded face, reading V minus E plus F equals five minus four plus one equals two. Panel two: a square A, B, C, D with the diagonal A to C drawn, two tinted inner faces f1 and f2 plus the outer f3, the right edge marked e in orange — V equals four, E equals five, F equals three. Panel three: the same register with e deleted (a dashed ghost marks it); the two faces that met at e have merged into one, E equals four, F equals two, four minus four plus two equals two. A strip explains that a cycle edge is never a bridge, so the graph minus e stays connected.',
      ),
    },
    {
      kind: 'derivation',
      title: 'Euler’s formula, proved by induction on edges',
      statement: 'Claim: for every connected planar drawing, $V - E + F = 2$. The induction deletes cycle edges one at a time — each deletion leaving $V - E + F$ untouched — until the register is a tree, where the count is honest arithmetic.',
      steps: [
        {
          label: 'Base — the tree',
          formula: '\\text{tree: } F = 1, \\quad E = V - 1 \\;\\Rightarrow\\; V - E + F = 2',
          explanation: 'A tree is connected and has no cycle, so its drawing has exactly one face — the outer region — and $F = 1$. The edge count is $E = V - 1$: peel leaves (a tree with two or more vertices has a leaf, and deleting a leaf leaves a smaller tree), counting one edge per peel, until one vertex remains. So $V - E + F = V - (V - 1) + 1 = 2$. The base holds for every tree, whatever its size.',
        },
        {
          label: 'Step — delete an edge on a cycle',
          formula: "e \\text{ on a cycle} \\;\\Rightarrow\\; G - e \\text{ connected, planar}, \\; E' = E - 1,\\; F' = F - 1",
          explanation: 'If $G$ still has a cycle, pick an edge $e$ on one. By 6.4’s bridge-cycle law $e$ is no bridge, so $G - e$ is connected; deleting an edge cannot create a crossing, so $G - e$ is planar. The edge $e$ separated two faces — one on each side — and without $e$ those two faces merge into one (Figure F4 watched it happen), so $E$ and $F$ fall together by exactly 1 while $V$ stands.',
        },
        {
          label: 'The invariant, applied',
          formula: "V - E + F \\;=\\; V' - E' + F' \\;=\\; 2 \\text{ (induction)}",
          explanation: 'The smaller drawing $G - e$ is connected and planar with fewer edges, so by the induction hypothesis $V\' - E\' + F\' = 2$. But $V\' - E\' + F\' = V - (E - 1) + (F - 1) = V - E + F$ — the deletion changed nothing. So $V - E + F = 2$ for $G$ as well.',
        },
        {
          label: 'Termination',
          formula: 'E \\to E - 1 \\to E - 2 \\to \\cdots \\to V - 1',
          explanation: 'Each step deletes one edge, the edge count is a nonnegative whole number, so the process must end; it ends exactly when no cycle remains — a connected acyclic register, a tree — where the base case holds. Every connected planar graph descends to the base through invariant-preserving moves, so the formula holds for all of them.',
        },
      ],
      result: 'Thus for every connected planar drawing, $V - E + F = 2$ — and in particular the face count $F$ is the SAME in every crossing-free drawing of the graph, because $F = 2 - V + E$ is fixed by the graph’s own two censuses. The number 2 is the plane’s signature.',
    },
    {
      kind: 'para',
      text: 'The theorem’s hypotheses are load-bearing, and honesty demands both be priced. CONNECTED: if the drawing falls into $C$ components, the formula reads $V - E + F = 1 + C$ — each extra component adds one — and the pinned witness is two disjoint triangles, $C_3 + C_3$: $V = 6$, $E = 6$, and the faces are the two insides plus one shared outer region, $F = 3$, so $6 - 6 + 3 = 3 = 1 + 2$. PLANAR: the formula is about drawings; a non-planar graph has no crossing-free drawing to count faces in at all. Neither hypothesis is decoration — the exam register loves to hand you a disconnected planar graph and hope you compute $F$ as if $C$ were 1.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Euler the man — the formula before the theorem',
      text: 'Leonhard Euler (Basel 1707 – St Petersburg 1783) is the most prolific mathematician in history — the collected works run past eighty volumes, and graph theory’s founding paper was his 1736 Solutio on the Königsberg bridges, told once in 6.4. The formula of this lesson came from his work on polyhedra: around 1750 he noticed that for every convex solid, corners minus edges plus faces equals two, and he announced the claim in 1758, publishing a proof (by deleting vertices) in 1758–59. What his paper could not yet do is say WHAT the number 2 counts — that understanding had to wait for the topologists of the nineteenth century, who named $V - E + F$ the Euler characteristic and found it was a property of the SURFACE: 2 for the sphere, 0 for the torus, which admits no crossing-free drawing of $K_{3,3}$ or $K_5$ precisely because its characteristic is not 2. The graph-theoretic statement — connected planar graphs, faces of a drawing — was sorted out in the twentieth century. This chapter has now met Euler twice: the walk-counting Euler of 1736, and the face-counting Euler of 1750. The two Eulers are one man, and the two formulas are cousins.',
    },
    {
      kind: 'para',
      text: 'It is worth pausing on what kind of statement Euler’s formula is, because the next section weaponises it. The formula is an INVARIANT: it says that of the three censuses $V$, $E$, $F$, only two are free — the third is chained. For the graph theorist that is a source of faces: given $V$ and $E$, every planar drawing MUST carry exactly $F = 2 - V + E$ faces, and you may compute that number without ever lifting a pencil. For the CS shelf it is a source of CONVICTIONS: any graph whose $V$ and $E$ make the required face count impossible — a face count that would violate what faces can look like — cannot be planar at all, no drawing notwithstanding. Turning that vague "what faces can look like" into arithmetic is the entire content of the next section, and the move is a double count — the same double-counting craft that proved the handshake lemma in 6.1.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE SPARSITY BOUNDS                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Sparsity Bounds' },
    {
      kind: 'para',
      text: 'The corollary this section extracts from Euler’s formula is the one the CS shelf quotes daily: planar graphs are SPARSE — their edge count is capped by a linear function of their vertex count, and a graph that breaks the cap is convicted of non-planarity without a single sketch. The derivation is a double count, and it is worth naming the craft again because it is the same move that proved the handshake lemma in 6.1: find one pile of things, count it two ways, and chain the two answers. Here the pile is the set of EDGE-FACE INCIDENCES — pairs (edge, face) where the edge lies on the boundary walk of the face. Counted face by face, the pile has at least three entries per face, because a face of a SIMPLE graph is bounded by a closed walk of length at least 3 — a face bounded by one edge would need a loop, a face bounded by two would need parallel edges, and both are banned by simplicity. Counted edge by edge, the pile has at most two entries per edge, because an edge can have a face on each side at most — on one side only if it is a bridge, on two sides when it separates two regions. So $3F \\le 2E$, and Euler’s formula turns that into a ceiling on $E$ alone. Figure F5 draws both counting routes on $K_4$; the derivation runs the algebra.',
    },
    {
      kind: 'figure',
      caption: 'The sparsity derivation panel. Left: a face-by-face census on K4 drawn planar — every face’s boundary walk has at least 3 edges (f1 is bounded by AB, BD, DA), and the edge AB lies on exactly two faces, f1 and the outer region f4 — the two routes through the incidence pile. Right: the algebra chained — by faces I ≥ 3F, by edges I ≤ 2E, so 3F ≤ 2E; then Euler’s F = 2 − V + E gives 3(2 − V + E) ≤ 2E, hence E ≤ 3V − 6. The strip prices the checks: K4 6 ≤ 6 TIGHT (every face a triangle), C3 3 ≤ 3 tight, the cube 12 ≤ 18, W5 8 ≤ 9 — and the bipartite tightening 2E ≥ 4F → E ≤ 2V − 4, the cube tight at 12 ≤ 12.',
      svg: dm605F5(
        'The double count 2E ≥ 3F and the algebra to E ≤ 3V − 6',
        'Left panel: K4 drawn as a triangle with a centre vertex, three tinted inner faces f1, f2, f3 and the outer region f4; the edge A B is drawn thick orange and labelled as lying on two faces, f1 and f4; notes state each face’s boundary walk has at least three edges and each edge lies on at most two faces. Right panel: the algebra — count edge-face incidences two ways, so three F at most two E; Euler gives F equals two minus V plus E; then three times two minus V plus E at most two E, six minus three V plus three E at most two E, hence E at most three V minus six. A strip lists the checks and the bipartite tightening to E at most two V minus four.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The sparsity bounds',
      text: 'For a simple planar graph with $V \\ge 3$: $E \\le 3V - 6$. If the graph is also bipartite: $E \\le 2V - 4$. Thus a planar graph on a million vertices carries at most $2\\,999\\,994$ edges — sparsity is linear, not quadratic — and the bipartite ceiling is lower still, because a triangle-free planar graph has every face bounded by at least FOUR edges. Both bounds are one-way witnesses: BREAKING one certifies non-planarity (that is how $K_5$ and $K_{3,3}$ are convicted below), while PASSING one proves nothing at all — the Petersen graph passes with room and is non-planar anyway.',
    },
    {
      kind: 'derivation',
      title: 'The sparsity bounds, derived from Euler’s formula',
      statement: 'Claim: a simple planar graph with $V \\ge 3$ has $E \\le 3V - 6$; a bipartite planar graph has the tighter $E \\le 2V - 4$. Both flow from one double count of edge-face incidences plus Euler.',
      steps: [
        {
          label: 'Count the pile by faces',
          formula: 'I \\;=\\; \\sum_{f} (\\text{boundary length of } f) \\;\\ge\\; 3F',
          explanation: 'Walk the boundary of every face and total the lengths. In a SIMPLE graph no face can be bounded by a closed walk of length 1 (that needs a loop) or 2 (that needs parallel edges) — so every face contributes at least 3, and the incidence pile $I$ has at least $3F$ entries.',
        },
        {
          label: 'Count the pile by edges',
          formula: 'I \\;\\le\\; 2E',
          explanation: 'Each edge has a face on each side at most: two faces when it separates two regions, one when the same face sits on both sides (a bridge). So no edge contributes more than 2 incidences, and $I \\le 2E$. Chaining the two counts: $3F \\le I \\le 2E$.',
        },
        {
          label: 'Substitute Euler',
          formula: 'F = 2 - V + E \\;\\Rightarrow\\; 3(2 - V + E) \\le 2E \\;\\Rightarrow\\; E \\le 3V - 6',
          explanation: 'Euler’s formula (connected; a disconnected graph only has fewer edges per component, and each component with at least 3 vertices satisfies the bound) rewrites $F$ as $2 - V + E$. Then $6 - 3V + 3E \\le 2E$, and the arithmetic closes: $E \\le 3V - 6$.',
        },
        {
          label: 'Tighten for bipartite',
          formula: '\\text{no triangles} \\Rightarrow \\text{every face} \\ge 4 \\text{ edges} \\Rightarrow 4F \\le 2E \\Rightarrow E \\le 2V - 4',
          explanation: 'A bipartite graph has no odd cycles (6.3), so it has no triangles, so no face can be bounded by only 3 edges — every face contributes at least 4 incidences: $4F \\le 2E$. Euler then gives $4(2 - V + E) \\le 2E$, that is $8 - 4V + 4E \\le 2E$, hence $E \\le 2V - 4$. The cube witnesses the tight case: $V = 8$, $E = 12 = 2 \\times 8 - 4$, no slack.',
        },
      ],
      result: 'Thus planarity is sparsity: simple planar graphs live under $E \\le 3V - 6$, bipartite planar graphs under the tighter $E \\le 2V - 4$, and any graph that breaks its ceiling is convicted of non-planarity by arithmetic alone.',
    },
    {
      kind: 'para',
      text: 'Audit the bound on the pinned registers before trusting it, because the audit shows what "tight" means. $K_4$: $V = 4$, so the ceiling is $3 \\times 4 - 6 = 6$, and $E = 6$ — TIGHT, every edge the ceiling allows, which is exactly what "every face a triangle" buys (a triangulation spends the maximum). $C_3$: ceiling $3 \\times 3 - 6 = 3$, and $E = 3$ — tight as well, the littlest triangulation. The wheel $W_5$: ceiling $3 \\times 5 - 6 = 9$, and $E = 8 \\le 9$ — one edge of slack, and the slack has a visible cause: the outer face is bounded by the 4-cycle rim, not a triangle, so the register cannot spend the last edge. The cube: simple ceiling $3 \\times 8 - 6 = 18$, and $E = 12 \\le 18$ — six of slack; but run the BIPARTITE ceiling and it reads $2 \\times 8 - 4 = 12 = E$ — TIGHT. That is the register worth remembering twice: the cube is simultaneously a slack witness for the simple bound and the exact witness for the bipartite one, because its faces are all quadrilaterals.',
    },
    {
      kind: 'para',
      text: 'Now convict the two famous graphs, and watch each fall to the bound built for it. First $K_5$, the complete graph on five vertices: $V = 5$ and $E = C(5, 2) = 5 \\times 4 \\div 2 = 10$, while the simple planar ceiling reads $3V - 6 = 3 \\times 5 - 6 = 9$. So $10 > 9$: $K_5$ DEMANDS more edges than any planar graph on five vertices may carry, and the demand is impossible — no drawing of $K_5$, however curved, exists without a crossing. $K_5$ is NOT planar, and the conviction is four numbers and an inequality. Second $K_{3,3}$, the utility graph, two camps of three with every camp-to-camp pair joined: $V = 6$ and $E = 3 \\times 3 = 9$. It is bipartite — 6.3 pinned that register long ago — so the simple ceiling $3 \\times 6 - 6 = 12$ does NOT convict it ($9 \\le 12$, it passes); but the bipartite ceiling reads $2V - 4 = 2 \\times 6 - 4 = 8$, and $9 > 8$: $K_{3,3}$ is NOT planar, convicted by the bound that its triangle-freeness hands the prosecutor. Figure F6 draws the pair with every number annotated — and notice the honest division of labour: each obstruction is caught by its own bound, $K_5$ by the general one, $K_{3,3}$ by the bipartite one.',
    },
    {
      kind: 'figure',
      caption: 'The two obstructions, priced. Left: K5 — the pentagon with all five chords, one crossing circled in red; V = 5, E = C(5, 2) = 10 against the ceiling 3V − 6 = 9 — 10 > 9, NOT planar. Right: K3,3 — two camps of three, all nine camp-to-camp edges, one crossing circled; V = 6, E = 3 × 3 = 9, bipartite so the ceiling is 2V − 4 = 8 — 9 > 8, NOT planar. The strip names the completion: Kuratowski’s theorem — these two are the ONLY obstructions, each caught by its own bound.',
      svg: dm605F6(
        'The two obstructions priced: K5 breaks 10 > 9, K3,3 breaks 9 > 8',
        'Left panel: K5 drawn as a pentagon with all ten edges — five rim edges in green and five chords in teal — one crossing circled in red; the census reads V equals five, E equals ten, the ceiling three V minus six equals nine, ten greater than nine, not planar. Right panel: K3,3 drawn as a top row a1, a2, a3 and bottom row b1, b2, b3 with all nine teal edges, one crossing circled in red; the census reads V equals six, E equals nine, bipartite so the ceiling two V minus four equals eight, nine greater than eight, not planar. A strip states Kuratowski’s theorem — the only two obstructions.',
      ),
    },
    {
      kind: 'para',
      text: 'These two convictions raise the natural question — are there OTHER obstructions, other minimal non-planar graphs beyond the famous pair? The answer is one of the great theorems of the subject, and it needs one more word first. A SUBDIVISION of a graph is what you get by inserting new degree-2 vertices along its edges — stretch an edge into a path, and the graph remembers only the shape. Two graphs are HOMEOMORPHIC when both are subdivisions of a common graph — they differ only by stretched edges, never by rewiring. Subdivision changes $V$ and $E$ but never planarity: stretching an edge cannot create or destroy a crossing that no drawing avoids, because a subdivided edge can be drawn exactly where the original was, and conversely the degree-2 points can be smoothed away. So if $K_5$ is non-planar, every subdivision of $K_5$ is non-planar too, and so is any graph CONTAINING such a subdivision as a subgraph — its drawing would contain a drawing of the obstruction. Kuratowski’s theorem is the stunning converse: those two, up to subdivision, are ALL there is.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Kuratowski’s theorem (1930)',
      text: 'A graph is non-planar if and only if it contains a subgraph homeomorphic to $K_5$ or to $K_{3,3}$ — a subdivision of one of the two obstructions hides inside it. Thus the two registers just priced are a COMPLETE census of non-planarity: every non-planar graph, however innocent its census numbers look, carries a stretched copy of $K_5$ or $K_{3,3}$ somewhere in its structure. The Petersen graph is the standard witness that the census numbers alone do not convict: $V = 10$, $E = 15$, comfortably inside $3V - 6 = 24$ — yet it is non-planar, because a $K_{3,3}$ in subdivision costume lives inside it. The full proof — that every non-planar graph must contain such a subgraph — is a genuine theorem of the deeper theory, and this book prices it honestly as beyond its scope: the CS shelf’s Theory of Computation and graph-algorithms courses own the proof and its algorithmic children.',
    },
    {
      kind: 'para',
      text: 'The CS register for this section is the printed circuit. Wires on a board are edges, components are vertices, and two wires crossing without a junction is either a short or a manufacturing error — so the wiring graph wants to be planar, and where it cannot be, the board pays for a second copper layer (a second plane, on which the whole theory runs again). VLSI layout, schematic drawing, and the design of chip interconnect all consume exactly this lesson’s content: the sparsity bounds say how much wiring a single layer can ever carry, Kuratowski says what hides inside un-routable designs, and the question "can this be laid out without a via?" is planarity verbatim. The exam-register addendum: planarity is not merely decidable but decidable FAST — Hopcroft and Tarjan’s algorithm tests it in time linear in the graph’s size — which is why the shelf treats planarity as a working tool rather than a curiosity. The CS shelf owns the algorithm; this lesson owns the arithmetic the algorithm is built on.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The bound is a trap, not a license',
      text: '(1) FAILING IS DECISIVE: $E > 3V - 6$ certifies non-planarity — that is the whole force of the bound, and $K_5$ ($10 > 9$) and $K_{3,3}$ ($9 > 8$, bipartite) are the canonical convictions. (2) PASSING PROVES NOTHING: the Petersen graph has $V = 10$, $E = 15$, and $15 \\le 24$ passes comfortably — yet it is non-planar, its obstruction a subdivided $K_{3,3}$. A graph that passes the bound may still fail the drawing; only Kuratowski’s census decides. (3) THE BIPARTITE BOUND NEEDS BIPARTITENESS: $E \\le 2V - 4$ is FALSE as a claim about general planar graphs — $K_4$ has $E = 6 > 2 \\times 4 - 4 = 4$ and is planar — because triangles let faces shrink to size 3. Price a graph with the bipartite ceiling only after the bipartiteness is itself established (6.3’s odd-cycle test). (4) PLANARITY IS NOT TRAVERSABILITY: $K_5$ is non-planar yet has an Euler circuit (6.4: every degree 4, all even) — the two questions are independent, and the exam register loves to swap their answers.',
    },
    /* -------------------------------------------------------------- */
    /* 4. COLORING MAPS AND GRAPHS                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Coloring Maps and Graphs' },
    {
      kind: 'para',
      text: 'The second question of this lesson is older than its vocabulary. Take a map — a plane carved into regions, states, counties, countries — and color it so that regions sharing a border get different colors. What is the smallest palette that suffices for EVERY map? The question has a precise date: 1852, when Francis Guthrie, coloring the counties of England, noticed that four colors seemed to be enough and asked his brother Frederick, who carried the question to Augustus De Morgan by letter — the letter that made the problem mathematics. Two colors are visibly not enough (three regions can be pairwise adjacent), three are not enough either (a register with four mutually adjacent regions exists), and for a hundred and twenty-four years nobody could prove that four were — or exhibit a map that demanded five. The answer, when it finally came, was the most controversial proof of the twentieth century, and this section tells that story honestly. But first the translation that makes the question a graph question at all.',
    },
    {
      kind: 'para',
      text: 'A map becomes a graph by the REGION ADJACENCY translation: place one vertex on each region, and join two vertices exactly when their regions share a border SEGMENT. The definition’s emphasis is load-bearing — a shared stretch of border, not a single touch point. Four American states meet at the Four Corners point (Utah, Colorado, Arizona, New Mexico), and each pair touches at that one point; the translation refuses all six "edges", because the states share no border segment — and cartographers agree, since a point-touch on a map is invisible when regions are colored. Under this translation the map question becomes the vertex-coloring question: give the region-adjacency graph a coloring in which adjacent vertices differ, and ask for the smallest palette. Geography hands the graph one more gift: the adjacency graph of any map is PLANAR — draw each vertex inside its own region and route each edge across the border segment it represents, and no two routes cross. So "how many colors does every map need?" becomes "how many colors does every planar graph need?" — and the engine’s own register for the translation is the map of India’s states: translated honestly (adjacent states an edge), it is planar, and its chromatic number is 4.',
    },
    {
      kind: 'figure',
      caption: 'From map to graph — the region adjacency register. Left: a six-region map (R1–R6) with shared borders drawn straight, tinted by a three-coloring — adjacency means a shared border SEGMENT, never a single touch point (the Four Corners trick). Right: the region adjacency graph — one vertex per region, one edge per shared border — with the triangle R1–R2–R5 in orange, which forces at least three colors. The strip prices the translation: one vertex per region, one edge per shared border segment; India’s state map, so translated, is planar and needs 4 colors — the engine’s register.',
      svg: dm605F9(
        'From map to graph: a six-region map and its region adjacency graph',
        'Left panel: a rectangular map split into six regions — R1, R2, R3 along the top and R4, R5, R6 along the bottom, with borders placed so that R1 touches both R2 and R5; regions tinted green, teal or amber in a three-coloring. Right panel: the adjacency graph with vertices R1 to R6 positioned like their regions, edges in green, and the triangle R1, R2, R5 highlighted in orange as forcing three colors. A strip states the translation rule and the India register: four colors.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Proper coloring, chromatic number',
      text: 'A PROPER $k$-COLORING of a graph assigns one of $k$ colors to each vertex so that adjacent vertices always receive different colors. The CHROMATIC NUMBER $\\chi(G)$ is the least $k$ for which a proper $k$-coloring exists. Thus $\\chi$ is a census of the whole graph — the fewest palettes the vertex set can be split into, with no edge inside any one palette. The pinned engine census: $\\chi(K_4) = 4$ (every pair adjacent — all four vertices need their own color); $\\chi(C_5) = 3$ (an odd ring: two colors always clash somewhere, three go around); $\\chi(C_6) = 2$ (an even ring: alternate and never clash); $\\chi(\\text{tree}) = 2$ for any tree with at least one edge (trees are bipartite — 6.3’s census).',
    },
    {
      kind: 'para',
      text: 'Run the census slowly, register by register, because every number in it is engine-computed — the chapter’s engine brute-forced each chromatic number before this prose existed, and the honest way to learn these is to see WHY each is what it is, in both directions. $K_4$: every pair of the four vertices is adjacent, so no two vertices may share a color — four colors necessary; and four trivially suffice — $\\chi(K_4) = 4$. The same argument prices the whole family: $\\chi(K_n) = n$. $C_5$: two colors fail — walk the ring coloring alternately and the fifth vertex, adjacent to the first (color 1) and the fourth (color 2), can take neither — an odd cycle cannot 2-color; and three suffice: 1, 2, 1, 2, 3 around the ring — $\\chi(C_5) = 3$. $C_6$: alternate 1, 2, 1, 2, 1, 2 around and the sixth vertex takes color 2 against the first’s color 1 — two suffice, and one never does (an edge exists) — $\\chi(C_6) = 2$; every EVEN cycle is bipartite, every ODD cycle is not (6.3 again). A tree: pick a root, color by depth — even depth color 1, odd depth color 2 — every edge joins consecutive depths, so the endpoints differ; no tree with an edge manages with one color — $\\chi(\\text{tree}) = 2$. Figure F7 draws the three graphic registers; the table collects them.',
    },
    {
      kind: 'table',
      caption: 'The chromatic census — every row engine-computed before the prose',
      head: ['Register', 'χ', 'Why the floor', 'Why the ceiling'],
      rows: [
        ['K4', '4', 'four mutually adjacent vertices — a clique of size 4', 'four colors, one per vertex'],
        ['C5, the 5-cycle', '3', 'odd ring: two colors clash around the loop', '1, 2, 1, 2, 3 around the ring'],
        ['C6, the 6-cycle', '2', 'an edge forbids one color', 'alternation 1, 2, 1, 2, 1, 2 — bipartite'],
        ['Any tree (n ≥ 2)', '2', 'an edge forbids one color', 'color by depth from any root'],
        ['W5, the wheel', '3', 'the hub touches all four rim vertices — it needs a color beyond the rim’s two', 'hub 1; the even rim C4 alternates 2, 3'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The chromatic census, three registers. Left: K4 four-colored — every pair adjacent, so all four colors meet (χ = 4). Middle: C5 three-colored — the odd ring cannot alternate, colors 1, 2, 1, 2, 3 around (χ = 3). Right: C6 two-colored — the even ring alternates 1 and 2 (χ = 2, bipartite). The strip: the engine census χ(K4) = 4, χ(C5) = 3, χ(C6) = 2, χ(tree) = 2 — and χ(K_n) = n; greedy never needs more than Δ + 1.',
      svg: dm605F7(
        'The chromatic census: K4 needs 4, C5 needs 3, C6 needs 2',
        'Panel one: K4 as a triangle with a centre vertex, its four vertices colored green, teal, amber and red. Panel two: the five-cycle colored green, teal, green, teal, amber around the ring. Panel three: the six-cycle colored alternately green and teal. A strip states the census: chi of K4 equals four, chi of C5 equals three, chi of C6 equals two, chi of a tree equals two, chi of K n equals n, and the greedy bound Delta plus one.',
      ),
    },
    {
      kind: 'para',
      text: 'Computing $\\chi$ exactly is, in general, genuinely hard — it is one of the NP-hard registers on the CS shelf — but there is an algorithm so simple it fits in three lines, and it comes with a GUARANTEED ceiling. The GREEDY algorithm: fix any order of the vertices $v_1, v_2, \\ldots, v_n$; walk the order; hand each vertex the smallest color its already-colored neighbours have not taken. The algorithm never fails to finish (there is always a free color eventually — worst case, a brand-new one), and its count is always a valid coloring. Its quality depends on the order — that honesty is priced two paragraphs down — but its CEILING does not:',
    },
    {
      kind: 'algorithm',
      title: 'Greedy coloring (any vertex order)',
      lines: [
        { code: 'fix an order v1, v2, …, vn of the vertices', note: 'any order at all — the count may vary, validity never does' },
        { code: 'for i = 1 to n:', note: 'walk the order once — one pass, no backtracking' },
        { code: '  give vi the smallest color not used by its colored neighbors', note: 'smallest POSITIVE color — the convention that makes the ceiling provable' },
      ],
      note: 'Guarantee: greedy never uses more than Δ + 1 colors, where Δ is the maximum degree. Proof (three lines): when vi is colored, at most deg(vi) ≤ Δ neighbours are already colored, so at most Δ colors are blocked; among the colors 1, 2, …, Δ + 1 at least one is free; greedy takes one.',
    },
    {
      kind: 'para',
      text: 'That three-line proof is the greedy bound, and it deserves to be read twice because its shape recurs all over the shelf: at the moment of decision, only the PAST can block you, and the past has at most $\\Delta$ neighbours in it — so $\\Delta + 1$ options always survive. Watch it run on the chapter’s own register, the friendship graph of 6.1 ($A$, $B$, $C$, $D$, $E$ with the seven edges AB, AC, BC, BD, CE, DE, AE). Order $A, B, C, D, E$: $A$ takes color 1 (nothing colored); $B$, adjacent to colored $A$, takes 2; $C$, adjacent to $A(1)$ and $B(2)$, takes 3; $D$, adjacent only to colored $B(2)$, takes 1; $E$, adjacent to $A(1)$, $C(3)$ and $D(1)$, takes 2. Three colors used, and the register’s $\\Delta = 3$, so the bound $\\chi \\le \\Delta + 1 = 4$ holds with a color to spare. And greedy was not merely valid here — it was OPTIMAL: the triangle $A$–$B$–$C$ forces $\\chi \\ge 3$, so $\\chi = 3$ exactly, and the greedy count met the truth. Figure F10 draws the walk with the ledger beside it.',
    },
    {
      kind: 'figure',
      caption: 'Greedy walked on the friendship register of 6.1. Left: the five friends with their final colors — A and D green (1), B and E teal (2), C amber (3) — and the numbered order chips 1–5. Right: the greedy ledger — A → 1, B → 2 (A holds 1), C → 3 (A and B hold 1, 2), D → 1 (B holds 2 only), E → 2 (A, C, D hold 1, 3, 1) — with the audit: three colors used, Δ = 3, the bound Δ + 1 = 4 holds; the triangle A–B–C forces χ ≥ 3, so χ = 3 and greedy was optimal here. The strip: greedy is a certificate machine, not an oracle — the count can depend on the order; χ never does.',
      svg: dm605F10(
        'Greedy coloring walked on the friendship register: three colors under the Delta plus one ceiling',
        'Left panel: the friendship graph — A, B, C, D, E with seven edges — colored green, teal and amber, with numbered order chips one to five marking the greedy order. Right panel: the greedy ledger listing each vertex’s choice and its colored neighbours, the audit line reading three colors used, Delta equals three, the bound Delta plus one equals four, and the triangle A B C forcing chi at least three — so chi equals three and greedy was optimal. A strip states that greedy always produces a valid coloring within Delta plus one, though the count can depend on the order.',
      ),
    },
    {
      kind: 'para',
      text: 'Price the honesty now, because the exam register will: greedy is NOT an oracle. On other registers and other orders it wastes colors — on some graphs a poor order makes it spend its full $\\Delta + 1$ allowance even when two colors would do (the crown graphs are the standard register), and the counter in the ledger can swing with the order you happened to fix. But two things never swing: the OUTPUT is always a proper coloring (check: each vertex was verified against its neighbours at insertion), and the CEILING $\\Delta + 1$ always holds (the three-line proof used nothing about the order). The chromatic number itself — the LEAST count over all colorings — is a property of the graph and cannot feel the order; it is greedy’s report that wobbles. That distinction between "an exhibited count" and "the true minimum" is exactly the distinction the four-color story turns on.',
    },
    {
      kind: 'para',
      text: 'Now aim the machinery at planar graphs, and meet the theorem chain this lesson builds towards. The plan is a ladder — six colors, five, four — and every rung but the last is proved on this page. The ladder’s engine is a lemma extracted from the sparsity bound: every planar graph has a vertex of small degree. The handshake lemma said the degrees sum to $2E$; the sparsity bound caps $E$; so the average degree is capped strictly below 6; and no census can have every entry at least 6 while the average is below 6. That is the degree-≤ 5 lemma, and the six-color theorem is its direct child.',
    },
    {
      kind: 'derivation',
      title: 'The degree-≤ 5 lemma, from the sparsity bound',
      statement: 'Claim: every planar graph with $V \\ge 3$ has a vertex of degree at most 5. The proof prices the degree sum by the handshake lemma and the sparsity bound together.',
      steps: [
        {
          label: 'Price the sum',
          formula: '\\sum_v \\deg(v) = 2E \\le 2(3V - 6) = 6V - 12',
          explanation: 'The handshake lemma (6.1) rewrites the degree sum as twice the edge count; the simple sparsity bound (this lesson, section three) caps $E \\le 3V - 6$ for planar $V \\ge 3$. So the sum of all degrees is at most $6V - 12$.',
        },
        {
          label: 'Cap the average',
          formula: '\\frac{1}{V} \\sum_v \\deg(v) \\;\\le\\; 6 - \\frac{12}{V} \\;<\\; 6',
          explanation: 'Divide by $V$: the average degree is at most $6 - 12/V$, which is strictly below 6 for every $V$. Planar graphs cannot afford six edges at every vertex on average — sparsity again, one floor down.',
        },
        {
          label: 'Conclude by contradiction',
          formula: '\\deg(v) \\ge 6 \\text{ for all } v \\;\\Rightarrow\\; \\sum_v \\deg(v) \\ge 6V > 6V - 12',
          explanation: 'If every vertex had degree at least 6, the sum would be at least $6V$ — but the sum is at most $6V - 12$, and $6V > 6V - 12$. Contradiction: some vertex has degree at most 5. (A graph with $V \\le 2$ has all degrees at most 1, so the lemma’s conclusion holds there trivially.)',
        },
      ],
      result: 'Thus every planar graph carries a vertex of degree at most 5 — the load-bearing vertex the six-color induction removes.',
    },
    {
      kind: 'derivation',
      title: 'The six-color theorem, by induction on vertices',
      statement: 'Claim: every planar graph is 6-colorable. The induction removes the degree-≤ 5 vertex, colors the smaller graph by hypothesis, and reinserts the vertex against at most five blocked colors.',
      steps: [
        {
          label: 'Base',
          formula: 'V \\le 6 \\;\\Rightarrow\\; \\text{one color per vertex}',
          explanation: 'With at most six vertices, giving every vertex its own color is a proper 6-coloring. The base is free.',
        },
        {
          label: 'Find and remove the vertex',
          formula: 'v \\text{ with } \\deg(v) \\le 5 \\quad (\\text{the lemma}); \\quad G - v \\text{ planar, smaller}',
          explanation: 'By the degree-≤ 5 lemma, some vertex $v$ has at most five neighbours. Delete it: $G - v$ is still planar (a subgraph of a planar drawing is a planar drawing) and has $V - 1$ vertices.',
        },
        {
          label: 'Color by induction',
          formula: 'G - v \\text{ is } 6\\text{-colored} \\quad (\\text{induction hypothesis})',
          explanation: 'The smaller planar graph inherits a proper 6-coloring from the induction hypothesis.',
        },
        {
          label: 'Reinsert',
          formula: '|N(v)| \\le 5 \\;\\Rightarrow\\; \\text{at most 5 colors blocked} \\Rightarrow \\; \\text{a 6th is free}',
          explanation: 'Put $v$ back. Its at most five neighbours carry at most five distinct colors among them, so of the six available colors at least one never appears on $N(v)$ — give that one to $v$. The coloring stays proper: $v$ differs from every neighbour, and the rest were already proper.',
        },
      ],
      result: 'Thus $\\chi(G) \\le 6$ for every planar graph — the remove-color-reinsert induction closes, and the ladder’s first rung is proved. Figure S4 in the exercises walks it on the wheel W6.',
    },
    {
      kind: 'para',
      text: 'The second rung, the FIVE-color theorem, is named here and its proof is priced forward: Heawood proved it in 1890 using Kempe’s chain-swap technique, and the honest story of that proof is one of the great cautionary tales in mathematics — told in the history box below, because it IS the four-color story’s first act. The third rung, the FOUR-color theorem itself, was the longest-standing open problem the subject had: every planar graph is 4-colorable, so the chromatic number of every planar graph is 1, 2, 3 or 4 — never more. Four is honest as a minimum too: $K_4$ is planar and needs exactly 4, and so does the map of India’s states, so the theorem’s constant cannot be lowered.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The four-color theorem',
      text: 'Every planar graph has a proper 4-coloring: $\\chi(G) \\le 4$ for every planar $G$. Thus no map, however tangled, ever needs a fifth color — the region-adjacency translation turns this into "four colors color every map". The constant 4 is the best possible: $K_4$ (planar — Figure F1) has $\\chi = 4$, so "three colors suffice" is false; and non-planar graphs escape the theorem entirely — $\\chi(K_5) = 5$, $\\chi(K_6) = 6$, and $\\chi(K_n) = n$ generally, the complete graphs being the greediest palettes in mathematics. Proved 1976, Appel and Haken; formally verified 2005, Gonthier.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Appel and Haken, 1976 — the computer-assisted proof, told honestly',
      text: 'The four-color problem outlived everyone who met it young. Guthrie’s 1852 question became Kempe’s 1879 "proof" — celebrated for eleven years until Heawood found the flaw in 1890; Heawood salvaged the FIVE-color theorem from the wreckage, and Kempe’s chain technique survived to power a century of partial results. In 1976 Kenneth Appel and Wolfgang Haken, at the University of Illinois, ended the problem with a new kind of proof: they reduced the theorem to an unavoidable set of 1,936 reducible configurations — shapes that cannot appear in a minimal counterexample — and verified the set’s two properties, unavoidability and reducibility, by computer, over some twelve hundred hours of machine time. It was the first major theorem in history proved this way, and the mathematical world split: is an argument no human being can read by hand a PROOF? The referees ran the code instead of reading the case analysis; the journal published; the debate never fully closed. The epilogue this library runs on: in 2005 Georges Gonthier completed a formal verification of the entire proof inside the Coq proof assistant — every logical step machine-checked, the controversy retired. The theorem stands on arithmetic any machine can audit, which is precisely the standard this book’s engine pins its numbers to: verify first, then write.',
    },
    {
      kind: 'para',
      text: 'What does four colors MEAN, in registers you can hold? Any planar map — India’s states, the counties of England, the nations of any continent — 4-colors; some genuinely need 4, and the engine’s India register is one. Three colors do not suffice in general: the smallest planar witness is $K_4$ itself, four regions each bordering the other three (three regions around a point do not count — the point-touch is not adjacency). And the theorem is a claim about PLANAR graphs specifically: the CS register cares because planar graphs model exactly the layouts — circuits, maps, meshes — where a fifth color would be a real cost. The coloring register of the wider shelf: register allocation in compilers (variables are vertices, interference edges mean "not simultaneously live", colors are registers); timetabling; frequency assignment in cellular networks. All of them consume $\\chi$, all of them are NP-hard in general, and all of them lean on the greedy bound and its relatives — this lesson’s three-line proof is the seed of the heuristics those systems run.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Four coloring traps, priced on the census',
      text: '(1) $\\chi(K_4) = 4$, NOT 3: four mutually adjacent vertices cannot share — the clique of size $k$ forces $\\chi \\ge k$. (2) TWO COLOURS MEANS BIPARTITE: a graph 2-colors exactly when it has no odd cycle — $C_6$ yes ($\\chi = 2$), $C_5$ no ($\\chi = 3$), 6.3’s law wearing colors. (3) THE FOUR-COLOR THEOREM NEEDS PLANARITY: it caps $\\chi$ at 4 for PLANAR graphs only — $\\chi(K_5) = 5$ shows the constant is broken without the hypothesis, and $\\chi(K_n) = n$ shows it can be broken by as much as you like. (4) TREES ARE NOT 1-CHROMATIC: any tree with an edge needs exactly 2 ($\\chi = 1$ only for edgeless registers) — and the greedy bound is not always tight: a star has $\\Delta = n - 1$ and still $\\chi = 2$.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE DUAL CENSUS                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Dual Census' },
    {
      kind: 'para',
      text: 'Euler’s formula has one more gift to give, and it is structural. Look at the formula’s symmetry: $V - E + F = 2$ treats vertices and faces almost interchangeably — swap the symbols $V$ and $F$ and the equation reads $F - E + V = 2$, which is the same statement. That symmetry is not an accident of notation; it is the shadow of a real construction. The DUAL of a connected plane drawing places one new vertex inside each face — one per region, outer region included — and draws one new edge across each OLD edge, joining the two face-vertices on that edge’s two sides. Every old edge gives exactly one new edge (even a bridge, whose two sides belong to the SAME face, contributes its edge by a tail-through-the-bridge convention), so the dual’s censuses swap places with the original’s: vertex count $F$ (a vertex per face), edge count $E$ (an edge per edge), face count $V$ (each OLD vertex sits inside a region of the new drawing). The swap in the formula is the construction in symbols.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Dual graph',
      text: 'The DUAL of a connected plane drawing of a graph $G$ places one vertex per face of the drawing (the outer region included) and one edge per edge of $G$, joining the face-vertices on the two sides. Thus the censuses swap: vertex count $F$, edge count $E$, face count $V$ — and Euler’s formula is SELF-DUAL: $V - E + F = 2$ becomes $F - E + V = 2$, the same equation. For connected drawings, the dual of the dual returns the original register. Duality is a property of the DRAWING for general planar graphs; for 3-connected registers like the Platonic solids below, the dual is the same graph whichever drawing you start from.',
    },
    {
      kind: 'para',
      text: 'Run the census on the register this lesson already owns. The cube drawing of Figure F3 has $V = 8$, $E = 12$, $F = 6$ — four ring faces, the inner face, the outer region. Its dual therefore has vertex count 6 (one vertex per cube face), edge count 12, and face count 8 (the eight cube vertices, each now sitting inside a face) — and the audit reads $6 - 12 + 8 = 2$, the self-dual swap verified in one line. But six vertices and twelve edges with every face a triangle and every vertex of degree 4 is a shape this lesson has already met by NAME: the octahedron. The cube’s dual is the octahedron; the octahedron’s dual — run the swap again, $V = 6 \\leftrightarrow F = 8$ — is the cube. The same exchange pairs the dodecahedron (12 pentagon faces, 20 vertices) with the icosahedron (20 triangle faces, 12 vertices), and leaves one shape fixed: the tetrahedron ($V = F = 4$) is its own dual, self-dual the way the swap demands. This is the DUAL CENSUS — and its most famous exhibit is the complete list of perfectly regular shapes, which closes this section.',
    },
    {
      kind: 'table',
      caption: 'The Platonic census — the five regular solids, every row V − E + F = 2, the dual named',
      head: ['Solid', 'V', 'E', 'F', 'V − E + F', 'Its dual'],
      rows: [
        ['Tetrahedron (4 triangles)', '4', '6', '4', '4 − 6 + 4 = 2', 'itself — self-dual'],
        ['Cube (6 squares)', '8', '12', '6', '8 − 12 + 6 = 2', 'the octahedron'],
        ['Octahedron (8 triangles)', '6', '12', '8', '6 − 12 + 8 = 2', 'the cube'],
        ['Dodecahedron (12 pentagons)', '20', '30', '12', '20 − 30 + 12 = 2', 'the icosahedron'],
        ['Icosahedron (20 triangles)', '12', '30', '20', '12 − 30 + 20 = 2', 'the dodecahedron'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The Platonic census — five solids, every row V − E + F = 2, the dual named in the last column. Tetrahedron {4, 6, 4} — self-dual; cube {8, 12, 6} pairing with octahedron {6, 12, 8}; dodecahedron {20, 30, 12} pairing with icosahedron {12, 30, 20}. The strip prices the WHY: with every face a p-gon and every vertex of degree q, Euler forces 1/p + 1/q > 1/2 — only five pairs (p, q) survive — and duality swaps V and F while E stays.',
      svg: dm605F8(
        'The Platonic census: five solids, every row V − E + F = 2, duals named',
        'Five table rows, each with a small line glyph of the solid — tetrahedron as a triangle with a center point, cube as a square within a square, octahedron as a diamond, dodecahedron as a pentagon within a pentagon, icosahedron as a hexagon with an inner triangle. Columns read the solid’s name, V, E, F, the arithmetic V minus E plus F equals two, and the dual: the tetrahedron itself, the octahedron, the cube, the icosahedron, the dodecahedron. A strip explains that only five pairs survive the Diophantine bound one over p plus one over q greater than one half, and that duality swaps V and F while E stays.',
      ),
    },
    {
      kind: 'para',
      text: 'Why exactly five? Because the Platonic demands are arithmetic, and the arithmetic has only five solutions. A Platonic solid asks that every face be the same $p$-gon ($p \\ge 3$) and that the same number $q \\ge 3$ of faces meet at every vertex. Count the face-edge incidences: each of the $F$ faces owns $p$ edges, and each edge is owned by exactly 2 faces, so $pF = 2E$. Count the vertex-edge incidences: each of the $V$ vertices owns $q$ edge-ends, and each edge owns 2 ends, so $qV = 2E$. Substitute both into Euler: $\\frac{2E}{q} - E + \\frac{2E}{p} = 2$, divide by $2E$, and the census collapses to $\\frac{1}{p} + \\frac{1}{q} = \\frac{1}{2} + \\frac{1}{E}$ — so $\\frac{1}{p} + \\frac{1}{q}$ must be strictly greater than $\\frac{1}{2}$. Now enumerate: $p = 3$ needs $\\frac{1}{q} > \\frac{1}{6}$, so $q \\le 5$; $p = 4$ needs $\\frac{1}{q} > \\frac{1}{4}$, so $q = 3$; $p = 5$ needs $\\frac{1}{q} > \\frac{3}{10}$, so $q = 3$; and $p \\ge 6$ would need $\\frac{1}{q} > \\frac{1}{3}$, impossible since $q \\ge 3$. The survivors: $(p, q) = (3,3), (3,4), (4,3), (3,5), (5,3)$ — the tetrahedron, octahedron, cube, icosahedron and dodecahedron, the five rows of the census. Euler’s formula has censored the universe of regular solids down to five — and the Greeks’ five solids are the whole census, no sixth hiding anywhere.',
    },
    {
      kind: 'para',
      text: 'One last duality observation, and it ties the lesson’s two halves together. The map-coloring question — color the FACES of a planar drawing so adjacent faces differ — translates under duality into the vertex-coloring question on the DUAL: one dual-vertex per face, one dual-edge per shared border. That is why the four-color theorem can be stated either way (every planar map is 4-face-colorable, every planar graph is 4-colorable), and why the theorem is, in this sense, its own dual. It is also why Euler’s formula sits underneath the entire chapter: the formula is the one invariant that the two halves of planar mathematics — the vertex half and the face half — share. The handshake lemma tied degrees to edges; Euler’s formula ties vertices, edges and faces; duality is the symmetry that exchanges the halves while preserving the tie.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'Planarity and coloring are heavyweight registers on the GATE CS exam — this lesson owns three of its favourite costumes, and every distractor in them is imported from a neighboring register. The first costume is EULER ARITHMETIC: hand over two of $V$, $E$, $F$ and demand the third — $F = 2 - V + E$, no drawing required. The second is the SPARSITY VERDICT: give a census and ask whether the graph can be planar — the ceiling $3V - 6$ decides the "cannot" direction outright, and the bipartite ceiling $2V - 4$ decides it for triangle-free registers. The third is the χ COUNT: name a family and demand its chromatic number — the engine census answers from memory, and the wrong options are always a neighboring family’s answer wearing the wrong label. The callout below prices all three costumes with the lesson’s own pinned numbers; the exercise ladder drills them at levels four and five.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) EULER ARITHMETIC: the cube — $V = 8$, $E = 12$ — forces $F = 2 - 8 + 12 = 6$; a connected planar register with $V = 12$, $E = 30$ forces $F = 20$ (and $E = 3V - 6 = 30$ exactly — a triangulation, every face a triangle). Distractors: $E - V = 18$ (the +2 dropped), $E - V + 1 = 19$ (the outer region dropped), $2V = 24$ (faces matched to vertices, imported from nowhere). (2) SPARSITY VERDICTS: $K_5$ has $E = 10 > 3V - 6 = 9$ — NOT planar; $K_{3,3}$ has $E = 9 > 2 \\times 6 - 4 = 8$ — NOT planar; a simple graph with $V = 6$, $E = 13$ exceeds $12$ — NOT planar, decisive; a bipartite planar graph on 10 vertices carries at most $2 \\times 10 - 4 = 16$ edges. Distractors: quoting $C(n, 2)$ (the pair ceiling, not the planarity ceiling), applying $2V - 4$ to a non-bipartite register, or believing a passing bound certifies planarity (the Petersen register refutes that). (3) χ COUNTS: $\\chi(K_4) = 4$, $\\chi(C_5) = 3$, $\\chi(C_6) = 2$, $\\chi(\\text{tree}) = 2$, $\\chi(K_n) = n$, $\\chi(W_5) = 3$ (hub + even rim), and every planar graph caps at 4. Distractors: $\\chi(C_5) = 2$ (the even-cycle answer), $\\chi(\\text{tree}) = 1$ (the trivial register), $\\chi(K_4) = 3$ (the clique bound forgotten).',
    },
    {
      kind: 'para',
      text: 'Name the chapter arc, because the placement question is the exam’s quiet favourite and this lesson is the fifth of six moves. Lesson 6.1 built the vocabulary — vertices, edges, degrees, the handshake lemma, the families. Lesson 6.2 stored the graph — matrices, lists, isomorphism. Lesson 6.3 split the world in two — bipartite registers, matchings, Hall’s theorem. Lesson 6.4 walked the graph — connectivity, Euler circuits, Hamilton cycles, Königsberg. This lesson, 6.5, drew the graph honestly — planarity, Euler’s formula, the sparsity bounds, Kuratowski’s obstructions, the coloring ladder from greedy $\\Delta + 1$ up to four colors, duality and the Platonic census. Lesson 6.6 closes the chapter by putting WEIGHTS on the edges — the road-map register where every edge carries a cost — and meets Dijkstra’s algorithm, which turns this chapter’s drawings into the shortest-path machine the CS shelf and Operations Research share. Six lessons, one spine: the graph, stored, split, walked, drawn, and finally priced.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 0, 4, 3, 2]                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — planarity, Euler’s formula, coloring: censused',
      items: [
        {
          q: 'The cube graph drawn planar carries V = 8 vertices and E = 12 edges. What does Euler’s formula give for the face count, and which faces are they?',
          options: [
            'F = 6 — four ring faces, the inner face and the outer region: 8 − 12 + 6 = 2',
            'F = 5 — the outer region is not a face, so the census drops to five',
            'F = 4 — the cube has four side faces, and nothing else counts',
            'F = 12 — one face per edge, the symmetric census',
            'F = 20 — the icosahedron’s census, imported from the wrong solid',
          ],
          answer: 0,
          explain: 'Euler chains the censuses: F = 2 − V + E = 2 − 8 + 12 = 6, and the planar drawing shows exactly those six — the four ring faces between the squares, the inner face, and the unbounded outer region: option (a). Option (b) is the C3 trap — the outer region IS a face (C3: F = 2, not 1), and without it the register would read 8 − 12 + 5 = 1, a broken formula. Option (c) counts only the ring faces, forgetting both the inner face and the outer region. Option (d) matches faces to edges — no law does that; the cube owns 12 edges and 6 faces, different registers. Option (e) imports the icosahedron’s F = 20 — the icosahedron is the cube-dual’s partner {12, 30, 20}, not the cube’s {8, 12, 6}.',
        },
        {
          q: 'K4 drawn planar — one diagonal inside the square, the other curved outside — carries which census, and how does Euler’s formula audit it?',
          options: [
            'V = 4, E = 6, F = 4 — two faces inside the square, one outside it but inside the arc, one unbounded: 4 − 6 + 4 = 2',
            'V = 4, E = 6, F = 3 — the unbounded region is not a face, so 4 − 6 + 3 = 1',
            'V = 4, E = 5, F = 3 — one diagonal refuses to be drawn, the square-with-one-diagonal register',
            'V = 4, E = 6, F = 2 — only the inside and the outside exist, as on C3: 4 − 6 + 2 = 0',
            'V = 4, E = 4, F = 2 — K4 is the 4-cycle with both diagonals missing: 4 − 4 + 2 = 2',
          ],
          answer: 0,
          explain: 'The planar drawing fits both diagonals — AC inside, BD curved around outside — so E = 6, and the six edges carve the plane into four regions: f1, f2 inside the square, f3 between the square and the arc, f4 unbounded; 4 − 6 + 4 = 2: option (a). Option (b) repeats the outer-region trap — the unbounded region is a face, and dropping it breaks the audit at 1. Option (c) describes a DIFFERENT graph — K4 minus the edge BD, the square with one diagonal (V = 4, E = 5, F = 3, its own honest audit 4 − 5 + 3 = 2); K4 has all six edges. Option (d) prices K4 with C3’s face census — C3 has F = 2 because three edges carve only an inside and an outside. Option (e) describes C4, the bare 4-cycle — K4 is C4 plus both diagonals.',
        },
        {
          q: 'Why does the sparsity bound convict K5 of non-planarity?',
          options: [
            'K5 has E = 10 and the ceiling 3V − 6 = 9, so 10 ≤ 9 — the bound passes and K5 is planar after all',
            'K5 violates the bipartite bound: E = 10 > 2V − 4 = 6, and no graph may do that',
            'K5 contains K3,3 as a subgraph, and K3,3 is non-planar, so K5 inherits the obstruction',
            'K5 is not connected, and Euler’s formula demands connectivity before it applies',
            'E = 10 exceeds the simple planar ceiling 3V − 6 = 9 — a planar K5 would need 10 ≤ 9, impossible: K5 is NOT planar',
          ],
          answer: 4,
          explain: 'Run the arithmetic: V = 5 gives the ceiling 3 × 5 − 6 = 9, but K5 joins every pair of its five vertices, C(5, 2) = 10 edges — and 10 > 9, so no planar drawing of K5 can exist: option (e). Option (a) inverts the inequality — 10 exceeds 9, the violation, not a pass. Option (b) misapplies the bipartite ceiling: K5 is not bipartite (it is full of triangles), and 2V − 4 = 6 is not its ceiling; the bipartite bound is the one that convicts K3,3 (9 > 8). Option (c) is doubly wrong: K3,3 has six vertices, so it cannot be a subgraph of five-vertex K5 — Kuratowski convicts K5 in its own right, as itself. Option (d) is false on the register: K5 is connected — 4-regular, and 6.4 even gave it an Euler circuit — connectivity was never the issue.',
        },
        {
          q: 'The engine census of chromatic numbers — which row is fully honest?',
          options: [
            'χ(K4) = 3, χ(C5) = 3, χ(C6) = 2, χ(tree) = 2',
            'χ(K4) = 4, χ(C5) = 2, χ(C6) = 2, χ(tree) = 1',
            'χ(K4) = 4, χ(C5) = 4, χ(C6) = 3, χ(tree) = 2',
            'χ(K4) = 4, χ(C5) = 3, χ(C6) = 2, χ(tree) = 2',
            'χ(K4) = 4, χ(C5) = 3, χ(C6) = 3, χ(tree) = 1',
          ],
          answer: 3,
          explain: 'Row by row: K4 has all four vertices mutually adjacent, so all four need distinct colors — χ(K4) = 4 (the clique bound); the odd cycle C5 cannot 2-color (the alternation walks around the ring and the fifth vertex clashes with both neighbors), and 1, 2, 1, 2, 3 works — χ(C5) = 3; the even cycle C6 alternates 1, 2, 1, 2, 1, 2 — χ(C6) = 2; any tree with an edge colors by depth, and an edge forbids a single color — χ(tree) = 2: option (d). Option (a) breaks the clique bound on K4 — four mutually adjacent vertices cannot share three colors. Option (b) hands C5 the even-cycle answer and prices the tree at the trivial register’s 1 (a tree with an edge needs 2). Option (c) overshoots twice — C5 manages with 3, C6 with 2. Option (e) hands C6 the odd-cycle answer and repeats the tree error.',
        },
        {
          q: 'Kuratowski’s theorem says a graph is non-planar exactly when — ?',
          options: [
            'it has more than 3V − 6 edges',
            'it contains K5 or K3,3 as a subgraph',
            'it contains a subgraph homeomorphic to K5 or to K3,3 — a subdivision of one of the two obstructions hides inside it',
            'its chromatic number exceeds 4',
            'it is not bipartite and has at least 6 vertices',
          ],
          answer: 2,
          explain: 'The obstruction census is up to SUBDIVISION: insert degree-2 vertices along edges, and the stretched obstruction still cannot be drawn — so a graph is non-planar iff a subgraph homeomorphic to K5 or K3,3 lives inside it: option (c). Option (a) states a sufficient witness, not a characterization — K5 breaks 10 > 9, but the Petersen graph passes (E = 15 ≤ 24 on V = 10) and is still non-planar, its obstruction a subdivided K3,3. Option (b) is too strong — "subgraph" means a literal copy, and plenty of non-planar graphs carry no literal K5 or K3,3 (the Petersen graph again: its six-vertex obstruction is stretched, not literal). Option (d) confuses the registers — planar graphs cap at χ = 4, but non-planar graphs can be cheap to color: K3,3 is bipartite, χ = 2, and non-planar. Option (e) is refuted by the same register: K3,3 is bipartite and non-planar, while C5 is non-bipartite, planar, and five vertices.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Planarity and Coloring Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the definition of a planar graph and the definition of a face, then run both on the triangle C3: give V, E, F — the outer region counted — and verify Euler’s formula on the register.',
            solution: [
              'Recall the definitions: a graph is planar when SOME drawing of it joins every pair of edges without crossings; a face is a maximal region of the plane the drawing leaves over, with the unbounded outer region counted as a face.',
              'Take the register: C3 has V = 3 vertices and E = 3 edges, drawn as a triangle — no crossings, so the drawing itself certifies planarity.',
              'Count the faces honestly: the triangle carves the plane into the bounded inside and the unbounded outer region — F = 2, not 1.',
              'Check Euler: V − E + F = 3 − 3 + 2 = 2 ✓ — and without the outer region the census would read 3 − 3 + 1 = 1, broken.',
            ],
            answer: 'C3: V = 3, E = 3, F = 2 (the inside plus the outer region), and 3 − 3 + 2 = 2 — Euler’s formula verified; forgetting the outer region gives F = 1 and breaks the census.',
          },
          {
            q: 'Name the four faces of the planar K4 drawing (Figure F1: the square with one diagonal inside and the other curved outside), give the census V, E, F, and verify the formula. Then explain why the naive straight-diagonals drawing does not convict K4 of non-planarity.',
            solution: [
              'Take the census from the drawing: V = 4 (A, B, C, D), E = 6 — the four square edges AB, BC, CD, DA, the inside diagonal AC, the outside arc BD.',
              'Count the faces: f1 and f2 inside the square (AC splits the interior), f3 outside the square but inside the BD arc, f4 the unbounded region — F = 4.',
              'Check Euler: 4 − 6 + 4 = 2 ✓.',
              'Now, the conviction question: the naive drawing crosses once, but a crossing is an artefact of a drawing, not of the graph — planarity asks whether SOME drawing has no crossings.',
              'Hence one crossing-free drawing (Figure F1’s) acquits K4 completely: the graph is planar, and the naive sketch proves nothing.',
            ],
            answer: 'V = 4, E = 6, F = 4 with 4 − 6 + 4 = 2; the faces are f1, f2 (inside the square), f3 (outside it, inside the arc) and f4 (unbounded) — and since a single crossing-free drawing exists, K4 is planar: crossings in another drawing are artefacts, not evidence.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'The wheel W5 — a hub joined to every vertex of the rim C4. Count V, E and the faces of the standard drawing, verify Euler’s formula, and check the sparsity bound E ≤ 3V − 6.',
            solution: [
              'Split the register: the rim is the 4-cycle (4 edges) and the hub carries 4 spokes — V = 5, E = 4 + 4 = 8.',
              'Count the faces: each rim edge with the hub closes a triangle — 4 triangular faces — plus the unbounded outer region beyond the rim: F = 5.',
              'Check Euler: V − E + F = 5 − 8 + 5 = 2 ✓.',
              'Now, the bound: 3V − 6 = 3 × 5 − 6 = 9, and E = 8 ≤ 9 — the ceiling holds with one edge to spare, the slack visible as the outer face’s 4-edge rim.',
            ],
            answer: 'W5: V = 5, E = 8, F = 5 (four hub triangles plus the outer region), 5 − 8 + 5 = 2; and 8 ≤ 3 × 5 − 6 = 9 — the sparsity bound holds with slack.',
          },
          {
            q: 'State the greedy bound χ(G) ≤ Δ(G) + 1 and prove it in three lines; then verify it on the pinned census — K4 (χ = 4, Δ = 3), C6 (χ = 2, Δ = 2) and a tree with an edge (χ = 2, Δ arbitrary).',
            solution: [
              'Recall the algorithm: fix any vertex order; give each vertex the smallest color not used by its already-colored neighbors.',
              'Prove the bound: when a vertex is colored, at most Δ of its neighbors are already colored, blocking at most Δ colors; among colors 1, 2, …, Δ + 1 at least one is free — so greedy never opens a (Δ + 2)nd color.',
              'Check K4: χ = 4 and Δ + 1 = 3 + 1 = 4 — the bound is met exactly (every vertex adjacent to every other, nothing to spare).',
              'Check C6: χ = 2, Δ + 1 = 3 — alternation beats the bound by one; and a tree: χ = 2 whatever Δ is — a star has Δ = n − 1 and still colors with 2, the bound at its loosest.',
            ],
            answer: 'χ(G) ≤ Δ + 1: each greedy step has at most Δ colored neighbors, so at most Δ colors are blocked and one of Δ + 1 is always free; K4 meets it exactly (4 = 3 + 1), while C6 (2 ≤ 3) and every tree (2 ≤ Δ + 1 for any Δ) stay under it.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A new register: the square A–B–C–D–A with the single diagonal AC. Count V, E, F (the outer region included), verify Euler’s formula, and relate the register to K4.',
            solution: [
              'Take the census: V = 4 (A, B, C, D) and E = 5 — the four square edges plus the diagonal AC — drawn with no crossings.',
              'Count the faces: the diagonal splits the square’s interior into two triangular faces, and the unbounded outer region is the third — F = 3.',
              'Check Euler: V − E + F = 4 − 5 + 3 = 2 ✓.',
              'Relate to K4: this register is K4 minus the edge BD — and reinserting BD outside (Figure F1’s arc) would lift E and F together to 6 and 4, the induction step’s move watched live: 4 − 6 + 4 = 2 again.',
            ],
            answer: 'V = 4, E = 5, F = 3 — 4 − 5 + 3 = 2; the register is K4 minus the diagonal BD, and adding BD back raises E and F together, exactly the invariant-preserving move of the induction proof.',
            figures: [
              {
                caption: 'Solved on the figure: the square with one diagonal — V = 4, E = 5, F = 3 with the two inside faces f1, f2 tinted and the outer region f3 labelled, the audit 4 − 5 + 3 = 2, and the note that this is K4 minus the edge BD.',
                svg: dm605S1(),
              },
            ],
          },
          {
            q: 'Price both obstructions in full arithmetic: why is K5 not planar, and why is K3,3 not planar? Name the bound that convicts each, and check honestly whether the OTHER bound also convicts it.',
            solution: [
              'Take K5: V = 5, E = C(5, 2) = 10; the simple planar ceiling is 3V − 6 = 3 × 5 − 6 = 9.',
              'So, 10 > 9 — K5 violates E ≤ 3V − 6, and no planar drawing of it exists: NOT planar.',
              'Take K3,3: V = 6, E = 3 × 3 = 9; it is bipartite (two camps of three — 6.3’s register), so the tighter ceiling applies: E ≤ 2V − 4 = 2 × 6 − 4 = 8.',
              'Check the cross-questions: K3,3 passes the simple bound (9 ≤ 3 × 6 − 6 = 12) — only the bipartite bound convicts it; and K5, full of triangles, is not bipartite, so the 2V − 4 ceiling never applies to it.',
              'Hence the division of labour: the general bound nets K5 (10 > 9), the bipartite tightening nets K3,3 (9 > 8) — each caught by its own bound.',
            ],
            answer: 'K5: E = 10 > 3V − 6 = 9 — not planar by the simple bound (K5 is not bipartite, so the other bound does not apply); K3,3: E = 9 > 2V − 4 = 8 — not planar by the bipartite bound (it passes the simple bound 9 ≤ 12, so only the tightening convicts it).',
          },
          {
            q: 'Run greedy coloring on the committee register of 6.3 — houses h1, h2, h3 and jobs j1, j2, j3, j4 with the six edges h1–j1, h1–j2, h2–j1, h2–j3, h3–j3, h3–j4 — in the order h1, h2, h3, j1, j2, j3, j4. Give the count used, χ itself, and the comparison with Δ + 1.',
            solution: [
              'Take the houses first: h1, h2, h3 are pairwise non-adjacent (all six edges run to jobs), so greedy hands each of them color 1.',
              'Now, the jobs: j1 sees h1 and h2, both in color 1 — takes 2; j2 sees h1 (1) — takes 2; j3 sees h2 and h3 (both 1) — takes 2; j4 sees h3 (1) — takes 2.',
              'Check the result: two colors used, both camps monochrome — greedy has landed the bipartition {h1, h2, h3} against {j1, j2, j3, j4}.',
              'So, χ = 2 (an edge forces at least 2) and Δ = 2 (the busiest vertices carry two edges each), giving Δ + 1 = 3 — greedy beat the bound by one.',
            ],
            answer: 'Greedy in the given order uses 2 colors — houses all color 1, jobs all color 2 — so χ = 2 (the graph is bipartite, 6.3’s own register); Δ + 1 = 3, and greedy needed one fewer.',
            figures: [
              {
                caption: 'Solved on the figure: greedy walked on the committee register — houses h1, h2, h3 above, jobs j2, j1, j3, j4 below, six edges, the numbered order chips 1–7, houses green (color 1), jobs teal (color 2), and the ledger with χ = 2 against Δ + 1 = 3.',
                svg: dm605S3(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). A connected planar graph has 12 vertices and 30 edges. The number of faces is: (a) 18 (b) 19 (c) 20 (d) 24 (e) 42. Choose, and refute the four you reject.',
            solution: [
              'Take Euler’s formula: V − E + F = 2, so F = 2 − V + E = 2 − 12 + 30 = 20 — option (c).',
              'Refute (a) 18: that is E − V with the +2 dropped — the most common slip on this register.',
              'Refute (b) 19: E − V + 1 — the count with the outer region forgotten, the C3 trap in arithmetic form.',
              'Refute (d) 24: 2V — faces matched to vertices by doubling, imported from nowhere.',
              'Hence (e) 42 = V + E, a sum of the two registers you were given instead of the chained third — and note the bonus: E = 30 = 3V − 6 exactly, a triangulation, so F = 2V − 4 = 20 confirms the count a second way.',
            ],
            answer: '(c) 20 — F = 2 − V + E = 2 − 12 + 30 = 20; (a) drops the +2, (b) drops the outer region, (d) doubles the vertex count, (e) adds the registers instead of chaining them. Bonus: E = 3V − 6 = 30 exactly — a triangulation — and its F = 2V − 4 = 20 agrees.',
          },
          {
            q: 'Exam-style (GATE CS register). A simple graph has 6 vertices and 13 edges. Which verdict is honest? (a) planar — 13 ≤ 15 available pairs (b) NOT planar — 13 > 3V − 6 = 12 (c) planar — the bound is 3V − 5, and 13 ≤ 13 (d) not decidable from V and E alone (e) NOT planar — 13 > 2V − 4 = 8. Choose, and refute the four you reject.',
            solution: [
              'Take the bound: for simple planar graphs with V ≥ 3, E ≤ 3V − 6 = 3 × 6 − 6 = 12.',
              'So, E = 13 > 12 — the ceiling is broken, and NO planar drawing exists: option (b), decisive.',
              'Refute (a): 15 = C(6, 2) is the SIMPLE-graph pair ceiling — the most edges six vertices can spend at all; it has nothing to do with planarity, a stricter budget.',
              'Refute (c): there is no 3V − 5 mercy — the bound is 3V − 6, and 13 fails it.',
              'Hence the rest: (d) is the honest answer only for graphs that PASS the bound — the Petersen register (V = 10, E = 15 ≤ 24) passes and is still non-planar — but failing is decisive; (e) quotes the BIPARTITE ceiling 2V − 4, which applies only to bipartite planar registers (max 8 edges on 6 vertices), and a 13-edge graph on 6 vertices cannot even be bipartite (bipartite caps at C(3, 3) = 9).',
            ],
            answer: '(b) NOT planar — E = 13 > 3V − 6 = 12, a decisive violation; (a) confuses the pair ceiling with the planarity ceiling, (c) invents mercy, (d) holds only when the bound passes, (e) applies the bipartite bound to a non-bipartite register.',
            figures: [
              {
                caption: 'Solved on the figure: the violation caught — the ledger V = 6, E = 13, the ceiling 3V − 6 = 12, the verdict 13 > 12, and the gauge with the green fill to 12 and the red overflow to 13 — one edge too many for any planar drawing.',
                svg: dm605S2(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). Which chromatic census is fully honest? (a) χ(K4) = 3, χ(C5) = 3, χ(W5) = 3 (b) χ(K4) = 4, χ(C5) = 2, χ(W5) = 3 (c) χ(K4) = 4, χ(C5) = 3, χ(W5) = 4 (d) χ(K4) = 4, χ(C5) = 3, χ(W5) = 3 (e) χ(K4) = 4, χ(C5) = 4, χ(W5) = 3. Choose, and refute the four you reject.',
            solution: [
              'Take K4: all four vertices mutually adjacent — the clique bound forces χ(K4) = 4.',
              'Take C5: the odd ring cannot 2-color (walk the alternation around and the fifth vertex clashes with both neighbors), and 1, 2, 1, 2, 3 goes around — χ(C5) = 3.',
              'Take W5: hub plus the rim C4 — the even rim 2-colors as 2,5-style alternation (2, 3, 2, 3 around), and the hub, adjacent to all four rim vertices, takes a third — χ(W5) = 3: option (d).',
              'Refute (a): χ(K4) = 3 breaks the clique bound — four mutually adjacent vertices cannot fit in three colors.',
              'Hence the rest: (b) hands C5 the even-cycle answer χ = 2; (c) overshoots W5 — three colors work, so four is not the chromatic number; (e) overshoots C5 — 1, 2, 1, 2, 3 witnesses χ = 3, so 4 is a count, not the census.',
            ],
            answer: '(d) χ(K4) = 4, χ(C5) = 3, χ(W5) = 3 — the clique forces 4 on K4, odd parity forces 3 on C5, and the hub over the even rim takes exactly the third color; (a) breaks the clique bound, (b) the odd-cycle parity, (c) and (e) overshoot.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). The largest number of edges a bipartite planar graph on 10 vertices can carry is: (a) 24 (b) 16 (c) 20 (d) 45 (e) 12. Choose, refute the four you reject — and exhibit a register that attains the bound.',
            solution: [
              'Take the bipartite bound: no odd cycles means no triangles, so every face is bounded by at least 4 edges — 4F ≤ 2E — and Euler forces E ≤ 2V − 4 = 2 × 10 − 4 = 16: option (b).',
              'Refute (a): 24 = 3V − 6 is the SIMPLE ceiling — bipartiteness tightens it, and a bipartite planar register cannot spend 24 edges on 10 vertices.',
              'Refute (c): 20 = 2V — the doubled vertex count, a census imported from nowhere.',
              'Hence the rest: (d) 45 = C(10, 2) is the complete graph’s edge count — K10 is neither bipartite nor planar; (e) 12 is the cube’s census at V = 8, imported from the wrong vertex count.',
              'Exhibit the witness: start from the cube (V = 8, E = 12 — tight at 2 × 8 − 4 = 12); patch twice — inside a quadrilateral face, insert a new vertex joined to two OPPOSITE corners: each patch adds 1 vertex and 2 edges, keeps every face a quadrilateral and the graph bipartite; V = 10, E = 16 = 2 × 10 − 4, tight.',
            ],
            answer: '(b) 16 — the bipartite bound E ≤ 2V − 4 = 2 × 10 − 4; 24 is the simple bound bipartiteness tightens, 20 doubles the vertex count, 45 is K10’s census, 12 the cube’s at V = 8 — and a twice-patched cube attains 16: V = 10, E = 16, every face a quadrilateral.',
          },
          {
            q: 'Exam-style (GATE CS register). The dual of the cube graph — its vertex, edge and face counts, and its name — is: (a) V = 6, E = 12, F = 8 — the octahedron (b) V = 8, E = 12, F = 6 — the cube itself (c) V = 12, E = 30, F = 20 — the icosahedron (d) V = 6, E = 12, F = 8 — the dodecahedron (e) V = 8, E = 12, F = 8 — the self-dual pattern. Choose, and refute the four you reject.',
            solution: [
              'Take duality: the dual swaps vertices with faces and keeps edges — the cube’s 6 faces become the dual’s 6 vertices, its 12 edges stay 12, its 8 vertices become the dual’s 8 faces: V = 6, E = 12, F = 8.',
              'Check Euler on the dual: 6 − 12 + 8 = 2 ✓ — the formula is self-dual, so the swap cannot break it.',
              'Name it: six vertices, twelve edges, eight triangular faces, every vertex of degree 4 — the octahedron: option (a).',
              'Refute (b): that is the cube’s own census — the dual is a different register (V and F swapped); only self-dual shapes like the tetrahedron return themselves.',
              'Hence the rest: (c) is the icosahedron {12, 30, 20} — the DODECAHEDRON’s dual, one exchange further out; (d) hands the octahedron’s counts the dodecahedron’s name — the dodecahedron reads {20, 30, 12}; (e) invents a self-duality the cube does not have (V ≠ F: 8 ≠ 6).',
            ],
            answer: '(a) V = 6, E = 12, F = 8 — the octahedron: duality swaps the cube’s 8 vertices and 6 faces and keeps the 12 edges, audited by the self-dual 6 − 12 + 8 = 2; (b) is the cube itself, (c) the icosahedron, (d) the octahedron’s counts with the dodecahedron’s name, (e) a self-duality the cube lacks.',
          },
          {
            q: 'Exam-style (GATE CS register). A connected planar graph in which every face is bounded by exactly three edges (a triangulation) has V = 10 vertices. Its edge and face counts are: (a) E = 24, F = 16 (b) E = 25, F = 17 (c) E = 27, F = 19 (d) E = 24, F = 14 (e) E = 30, F = 20. Choose, and refute the four you reject.',
            solution: [
              'Take the double count at its tight point: every face a triangle means 3F = 2E exactly — each face contributes 3 boundary edges, each edge lies on exactly 2 faces.',
              'Combine with Euler: F = 2E ÷ 3 into V − E + F = 2 gives V − E + 2E ÷ 3 = 2, so E = 3(V − 2) = 3 × 8 = 24.',
              'So, F = 2E ÷ 3 = 16 — or straight from Euler, F = 2 − V + E = 2 − 10 + 24 = 16: option (a).',
              'Refute (b): E = 25 breaks the ceiling 3V − 6 = 24 — no planar graph on 10 vertices spends 25 edges at all.',
              'Hence the rest: (c) 27 overspends further; (d) pairs the right E with a face count that breaks Euler (10 − 24 + 14 = 0); (e) 30 and 20 are the V = 12 census (E = 3 × 12 − 6 = 30, F = 2 × 12 − 4 = 20), imported from the wrong vertex count.',
            ],
            answer: '(a) E = 24, F = 16 — a triangulation is the tight case: 3F = 2E plus Euler forces E = 3V − 6 = 24 and F = 2V − 4 = 16; (b) and (c) break the ceiling, (d) breaks Euler, (e) imports the V = 12 register.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Derive the sparsity bound E ≤ 3V − 6 in full for simple planar graphs with V ≥ 3 — the edge-face incidence double count first, then Euler — and then tighten it to E ≤ 2V − 4 for bipartite planar graphs.',
            solution: [
              'Set up the double count: let I be the number of edge-face incidences — pairs (edge, face) with the edge on the face’s boundary walk.',
              'Count it face by face: every face of a SIMPLE planar graph is bounded by a closed walk of length at least 3 — length 1 needs a loop, length 2 needs parallel edges, both banned — so I ≥ 3F.',
              'Count it edge by edge: every edge lies on the boundary of at most 2 faces — exactly 2 when it separates two regions, 1 when the same face sits on both sides (a bridge) — so I ≤ 2E.',
              'Now, chain: 3F ≤ I ≤ 2E, so 2E ≥ 3F.',
              'Substitute Euler: F = 2 − V + E, so 2E ≥ 3(2 − V + E) = 6 − 3V + 3E, hence E ≤ 3V − 6.',
              'Hence the tightening: a bipartite graph has no odd cycles (6.3), so no triangles, so every face boundary has length at least 4 — 4F ≤ 2E — and Euler gives 4(2 − V + E) ≤ 2E, that is 8 − 4V + 4E ≤ 2E, hence E ≤ 2V − 4.',
            ],
            answer: '3F ≤ I ≤ 2E (each face ≥ 3 boundary edges; each edge on ≤ 2 faces) gives 2E ≥ 3F; Euler’s F = 2 − V + E turns it into E ≤ 3V − 6; bipartite registers — no triangles, every face ≥ 4 edges — give 4F ≤ 2E and the tighter E ≤ 2V − 4.',
          },
          {
            q: 'Prove the six-color theorem by induction: every planar graph is 6-colorable. Prove the degree-≤ 5 lemma first — every planar graph has a vertex of degree at most 5 — then run the remove-color-reinsert induction in full, and name the base case.',
            solution: [
              'Set up the lemma: suppose a planar graph with V ≥ 3 had every vertex of degree ≥ 6; then the degree sum is at least 6V.',
              'Price the sum twice: the handshake lemma gives sum = 2E, and the sparsity bound gives 2E ≤ 2(3V − 6) = 6V − 12 — but 6V − 12 < 6V, a contradiction.',
              'Hence the lemma: some vertex v has deg(v) ≤ 5 — in every planar graph (and for V ≤ 2 all degrees are at most 1, so the conclusion holds trivially).',
              'Now, induct on V. Base: V ≤ 6 — give every vertex its own color; six colors cover six vertices.',
              'Take the step: V ≥ 7 — by the lemma find v with deg(v) ≤ 5; G − v is planar (a subgraph of a planar drawing is a planar drawing) and smaller, so by the induction hypothesis it carries a proper 6-coloring.',
              'Reinsert v: its at most 5 neighbors carry at most 5 distinct colors among them, so of the 6 available colors at least one never appears on N(v) — give that one to v; the coloring stays proper.',
              'Hence every planar graph is 6-colorable: χ(G) ≤ 6 — the remove-color-reinsert induction closes.',
            ],
            answer: 'The degree-≤ 5 lemma: 2E ≤ 6V − 12 forces the average degree below 6, so some vertex has degree at most 5 (if all had degree ≥ 6 the sum would be ≥ 6V > 6V − 12). The induction on V then removes that vertex, 6-colors the smaller planar graph by hypothesis, and reinserts it against at most 5 blocked colors — the sixth is always free: every planar graph is 6-colorable, base V ≤ 6 (one color per vertex).',
            figures: [
              {
                caption: 'Solved on the figure: the six-color induction watched on the wheel W6 — step 1 finds the hub v with degree 5; step 2 removes v and colors the rim with five distinct colors (the induction hypothesis allows six); step 3 reinserts v in the sixth color against its five neighbors — at most 5 colors blocked, one of 6 always free.',
                svg: dm605S4(),
              },
            ],
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: "Euler's formula",
      latex: 'V - E + F = 2 \\quad \\text{(connected planar drawing)}',
      note: 'Vertices minus edges plus faces equals two, for every connected planar drawing. The pinned registers: K4 reads 4 \u2212 6 + 4 = 2; the cube reads 8 \u2212 12 + 6 = 2; C3 reads 3 \u2212 3 + 2 = 2; W5 reads 5 \u2212 8 + 5 = 2. The proof walks every spanning tree twice: each edge removal merges two faces (F drops 1), each addition splits one (F rises 1), and V \u2212 E + F rides invariant from the base case V \u2212 0 + 1 = 2.',
    },
    {
      kind: 'formula',
      name: 'The sparsity bound for simple planar graphs',
      latex: 'V \\ge 3 \\implies E \\le 3V - 6',
      note: 'A simple planar graph on at least three vertices carries at most 3V \u2212 6 edges — every face is bounded by at least three edges, every edge borders at most two faces, so 2E \u2265 3F; substituting F = 2 \u2212 V + E gives 2E \u2265 6 \u2212 3V + 3E, hence E \u2264 3V \u2212 6. The register check: K4 carries 6 = 3 \u00d7 4 \u2212 6 exactly (tight); K5 demands 10 > 3 \u00d7 5 \u2212 6 = 9 — the obstruction that refuses its planarity.',
    },
    {
      kind: 'formula',
      name: 'The sparsity bound for bipartite planar graphs',
      latex: 'V \\ge 3 \\implies E \\le 2V - 4',
      note: 'A bipartite planar graph carries at most 2V \u2212 4 edges — a bipartite graph owns no odd circuit, so every face is bounded by at least FOUR edges: 2E \u2265 4F, hence E \u2264 2V \u2212 4. The register: the cube carries 12 = 2 \u00d7 8 \u2212 4 exactly (tight, every face a square); K\u2083,\u2083 demands 9 > 2 \u00d7 6 \u2212 4 = 8 — the second obstruction, the one Euler\u2019s formula alone cannot see (K\u2083,\u2083 satisfies E \u2264 3V \u2212 6: 9 \u2264 14).',
    },
    {
      kind: 'formula',
      name: 'The greedy coloring bound',
      latex: '\\chi(G) \\le \\Delta(G) + 1',
      note: 'Color greedily in any order and each vertex sees at most \u0394 earlier neighbors, so \u0394 + 1 colors always suffice. The registers: K4 colors with \u0394 + 1 = 4 (tight — every pair adjacent, no color reuse possible); C5 needs 3 though \u0394 = 2 (the odd ring forces the third color); trees need only 2 though \u0394 can be huge — the bound is honest but rarely tight, and Brooks\u2019 theorem (the named refinement) closes the gap except for cliques and odd rings.',
    },
    {
      kind: 'formula',
      name: 'The planar degree census (the degree-\u2264 5 lemma)',
      latex: '2E \\le 6V - 12 \\implies \\text{some } v \\text{ has } \\deg(v) \\le 5',
      note: 'Every planar graph carries a vertex of degree at most 5: the sparsity bound gives E \u2264 3V \u2212 6, so the degree sum is at most 6V \u2212 12, an average strictly below 6 — some vertex sits at 5 or below. The lemma powers the six-color induction: remove that vertex, color the smaller planar graph by hypothesis, reinsert against at most 5 blocked colors, and the sixth is always free — \u03c7(planar) \u2264 6, the honest stepping stone to the four-color ceiling.',
    },
    {
      kind: 'formula',
      name: 'The chromatic ceiling for planar graphs',
      latex: '\\chi(G \\text{ planar}) \\le 4 \\quad \\text{(Appel\\text{--}Haken 1976)}',
      note: 'The four-color theorem: every planar graph is 4-colorable — so every map, however tangled its borders, needs at most four colors. Appel and Haken proved it in 1976 by reducing the infinitude of planar graphs to 1,936 unavoidable configurations and letting a computer check each one reducible — the first major computer-assisted proof, a proof no human has ever fully read by hand. The census the lesson pinned: \u03c7(K4) = 4 (the tight register), \u03c7(C5) = 3, \u03c7(C6) = 2, \u03c7(tree) = 2.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'planar graph', def: 'A graph that can be drawn in the plane with no edge crossings — some drawing of it lets every edge run as a clean curve. K4 is planar (the square plus one diagonal inside, one outside); K5 is not: all ten edges cannot be laid down without a crossing. Planarity is a property of the ABSTRACT graph — of some drawing, not of the first drawing you happened to make.' },
        { term: 'face', def: 'A region of the plane cut out by a planar drawing: the bounded patches plus the one unbounded outside region. K4\u2019s drawing carries 4 faces — three inner triangles and the outer face; the cube\u2019s carries 6 — five visible squares and the outer face. Every edge borders exactly two faces (or the same face twice, on a cut-edge), and the outer face is always counted.' },
        { term: "Euler's formula", def: 'For every connected planar drawing: V \u2212 E + F = 2 — vertices minus edges plus faces equals two. The registers: K4 (4, 6, 4), the cube (8, 12, 6), C3 (3, 3, 2), W5 (5, 8, 5). The proof: remove spanning-tree edges one at a time (each merges two faces, preserving V \u2212 E + F), reach the bare tree (one face), then shed leaves (each removal kills one vertex and one edge, preserving the count) to the single vertex, where V \u2212 E + F = 1 \u2212 0 + 1 = 2.' },
        { term: 'the sparsity bounds', def: 'Two ceilings on planar edge counts: a simple planar graph on V \u2265 3 vertices carries E \u2264 3V \u2212 6; a bipartite one carries E \u2264 2V \u2212 4. The two obstructions are priced by them: K5 demands 10 > 9 (the simple bound refuses it) and K\u2083,\u2083 demands 9 > 8 (the bipartite bound refuses it — the simple bound alone cannot, 9 \u2264 14). Tight registers: K4 at 6 = 3 \u00d7 4 \u2212 6, the cube at 12 = 2 \u00d7 8 \u2212 4.' },
        { term: "Kuratowski's theorem", def: 'A graph is planar if and only if it contains no subgraph that is a SUBDIVISION of K5 or of K\u2083,\u2083 — the two forbidden shapes. A subdivision inserts vertices along edges (stretching an edge into a path), so the theorem says: non-planarity is always witnessed by a K5 or K\u2083,\u2083 skeleton with subdivided bones. K\u00f6nigsberg\u2019s multigraph is planar despite owning no Euler walk — planarity and traversability are independent questions, the chapter\u2019s two great censuses.' },
        { term: 'chromatic number', def: 'The least number of colors that properly colors a graph — colors assigned to vertices so adjacent vertices differ, minimized. The engine\u2019s census: \u03c7(K4) = 4 (every pair adjacent, all four distinct), \u03c7(C5) = 3 (the odd ring beats two colors by one), \u03c7(C6) = 2 (even ring, alternate), \u03c7(tree) = 2 (two-color by depth parity). Lower bounds come from exhibited subgraphs, upper bounds from constructive colorings or the greedy bound \u03c7 \u2264 \u0394 + 1.' },
        { term: 'the four-color theorem', def: 'Every planar graph is 4-colorable — four colors always suffice for every map. Conjectured by Guthrie in 1852, resisted a century, failed proofs by Kempe (1879, the flaw found 1890) and others, finally proved by Appel and Haken in 1976: 1,936 unavoidable configurations, each machine-checked reducible — the first famous computer-assisted proof. The lesson\u2019s stepping stones: \u03c7 \u2264 6 by the degree-5 induction, \u03c7 \u2264 5 by Heawood\u2019s refinement, \u03c7 \u2264 4 by the machine.' },
        { term: 'the greedy bound', def: 'The greedy algorithm — order the vertices arbitrarily, give each the first color its earlier neighbors do not use — never needs more than \u0394 + 1 colors, since a vertex has at most \u0394 neighbors to clash with. Tight for K\u2099 (\u03c7 = n = \u0394 + 1) and for odd rings C\u2082\u2096\u208a\u2081 (\u03c7 = 3 = \u0394 + 1); wasteful for trees (\u03c7 = 2 for any \u0394) and even rings (\u03c7 = 2, \u0394 + 1 = 3). Order matters: a good order can save colors, and the minimum over orders IS the chromatic number.' },
        { term: 'degree-\u2264 5 lemma', def: 'Every planar graph owns a vertex of degree at most 5: E \u2264 3V \u2212 6 forces the degree sum to at most 6V \u2212 12, an average under 6, so some vertex sits at \u2264 5. The lemma is the engine of planar coloring inductions: remove that vertex, color the remainder by hypothesis, reinsert against at most 5 blocked colors — the six-color theorem in one paragraph, and Heawood\u2019s five-color refinement in one more.' },
      ],
    },
  ],
}
