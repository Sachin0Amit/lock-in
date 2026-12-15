import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm604.ts — DM RUN 6 seat D: lesson 6.4 “Connectivity, Euler and
 * Hamilton” (spec-dm604.md; every number pinned by scripts/pins_dm6.py
 * before a word of prose). Staged-saves protocol per the seat law: the
 * file on disk is always complete valid TypeScript.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm604 walk-world hues per the master plan;      */
/* consts named dm604c / f604 — the cross-seat collision law)         */
/* ------------------------------------------------------------------ */
const dm604c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the register
  teal: '#0d9488', // vivid teal — secondary structure, the machine
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, verdicts, traced walks
  red: '#dc2626', // vivid red — warnings, odd vertices, refusals
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides, water
  white: '#ffffff',
  paper: '#fffdf5',
}
const f604 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm604 SVG helpers (plain text only — no carets, no raw < or &,      */
/* minus is U+2212; the halo variant strokes white BEHIND the glyph    */
/* via paint-order)                                                    */
/* ------------------------------------------------------------------ */
const dm604Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm604c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f604}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm604Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm604c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f604}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm604c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm604Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm604c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm604Dot = (x: number, y: number, color = dm604c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm604Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm604Badge = (
  x: number, y: number, s: string,
  fill = dm604c.panel, stroke = dm604c.teal, color = dm604c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm604Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm604Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm604Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm604c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm604Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** curved (parallel) edge — a quadratic Bézier bowing off the chord */
const dm604Curve = (
  x1: number, y1: number, x2: number, y2: number, bow: number,
  color = dm604c.green, w = 2.5, dash = '',
): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const len = Math.hypot(x2 - x1, y2 - y1) || 1
  const cx = mx + (bow * (-(y2 - y1))) / len, cy = my + (bow * (x2 - x1)) / len
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** small numbered step-chip for traced walks */
const dm604Num = (x: number, y: number, s: string, color = dm604c.orange, r = 8.6): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${dm604c.white}" stroke="${color}" stroke-width="2.2"/>` +
  dm604Txt(x, y + 3.6, s, 10, color, 'middle', '700')

/** vertex chip carrying its letter and its degree (red = odd, green = even) */
const dm604V = (x: number, y: number, s: string, deg: number, odd: boolean): string => {
  const col = odd ? dm604c.red : dm604c.green
  return dm604Rect(x - 17, y - 17, 34, 34, 9, odd ? dm604c.panel2 : dm604c.white, 1, col, 2.2) +
    dm604Txt(x, y + 0.5, s, 12.5, dm604c.ink, 'middle', '700') +
    dm604Txt(x, y + 13, 'deg ' + deg, 7.5, col, 'middle', '700')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm604Smooth = (
  pts: Array<[number, number]>, color = dm604c.green, w = 2.6, dash = '',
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

/** svg wrapper: role="img" + aria-label + <title> + <desc> */
const dm604Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the path P5: the cut vertex C, its two interior    */
/* bridges highlighted, and the removal panel — P5 minus C leaves      */
/* the 2 components {A, B} and {D, E}                                  */
/* ------------------------------------------------------------------ */
const dm604F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm604Txt(380, 18, 'THE PATH P5 — THE CUT VERTEX C, THE BRIDGES, AND WHAT REMOVAL LEAVES', 12.5, dm604c.ink, 'middle', '700'))
  // left panel — the path register
  parts.push(dm604Rect(26, 38, 434, 316, 10, dm604c.panel, 0.4, dm604c.sep, 1.6))
  parts.push(dm604Txt(243, 58, 'P5 = A–B–C–D–E — FIVE VERTICES, FOUR EDGES, ONE LINE', 10, dm604c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = { A: [88, 214], B: [166, 214], C: [244, 214], D: [322, 214], E: [400, 214] }
  parts.push(dm604Line(pos.A[0], pos.A[1], pos.B[0], pos.B[1], dm604c.green, 3))
  parts.push(dm604Line(pos.B[0], pos.B[1], pos.C[0], pos.C[1], dm604c.orange, 4))
  parts.push(dm604Line(pos.C[0], pos.C[1], pos.D[0], pos.D[1], dm604c.orange, 4))
  parts.push(dm604Line(pos.D[0], pos.D[1], pos.E[0], pos.E[1], dm604c.green, 3))
  parts.push(dm604Arrow(244, 148, 244, 194, dm604c.red, 1.8))
  parts.push(dm604Halo(244, 136, 'THE CUT VERTEX', 9.5, dm604c.red, 'middle', '700'))
  parts.push(dm604Halo(205, 186, 'BRIDGE', 8.5, dm604c.orange, 'middle', '700'))
  parts.push(dm604Halo(283, 186, 'BRIDGE', 8.5, dm604c.orange, 'middle', '700'))
  const deg: Record<string, number> = { A: 1, B: 2, C: 2, D: 2, E: 1 }
  for (const s of ['A', 'B', 'C', 'D', 'E']) {
    const [x, y] = pos[s]
    const isC = s === 'C'
    parts.push(dm604Rect(x - 15, y - 15, 30, 30, 9, isC ? dm604c.panel2 : dm604c.white, 1, isC ? dm604c.red : dm604c.green, 2.2))
    parts.push(dm604Txt(x, y + 5.5, s, 13.5, dm604c.ink, 'middle', '700'))
    parts.push(dm604Txt(x, y + 32, 'deg ' + deg[s], 9, isC ? dm604c.red : dm604c.green, 'middle', '700'))
  }
  parts.push(dm604Txt(243, 294, 'no cycle catches any edge — every edge of P5 is a bridge', 9, dm604c.mid, 'middle', '700'))
  parts.push(dm604Txt(243, 312, 'remove any interior vertex and the line falls into pieces', 9, dm604c.mid, 'middle'))
  // right panel — the removal census
  parts.push(dm604Rect(478, 38, 256, 316, 10, dm604c.white, 0.9, dm604c.sep, 1.6))
  parts.push(dm604Txt(606, 58, 'THE REMOVAL PANEL — P5 MINUS C', 10, dm604c.tealInk, 'middle', '700'))
  parts.push(dm604Line(546, 112, 666, 112, dm604c.green, 3))
  parts.push(dm604Rect(531, 97, 30, 30, 9, dm604c.white, 1, dm604c.green, 2.2))
  parts.push(dm604Txt(546, 117.5, 'A', 13.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Rect(651, 97, 30, 30, 9, dm604c.white, 1, dm604c.green, 2.2))
  parts.push(dm604Txt(666, 117.5, 'B', 13.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(606, 148, 'COMPONENT 1 — {A, B}', 9.5, dm604c.green, 'middle', '700'))
  parts.push('<circle cx="606" cy="210" r="17" fill="none" stroke="#5eead4" stroke-width="2" stroke-dasharray="4 3"/>')
  parts.push(dm604Txt(606, 214, 'C', 12, dm604c.mid, 'middle', '700'))
  parts.push(dm604Txt(606, 240, 'C deleted — no path from {A, B} to {D, E}', 8.5, dm604c.red, 'middle', '700'))
  parts.push(dm604Line(546, 292, 666, 292, dm604c.green, 3))
  parts.push(dm604Rect(531, 277, 30, 30, 9, dm604c.white, 1, dm604c.green, 2.2))
  parts.push(dm604Txt(546, 297.5, 'D', 13.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Rect(651, 277, 30, 30, 9, dm604c.white, 1, dm604c.green, 2.2))
  parts.push(dm604Txt(666, 297.5, 'E', 13.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(606, 328, 'COMPONENT 2 — {D, E}', 9.5, dm604c.green, 'middle', '700'))
  // census strip
  parts.push(dm604Rect(26, 372, 708, 56, 8, dm604c.panel2, 0.9, dm604c.amber, 1.8))
  parts.push(dm604Txt(380, 390, 'the removal census: delete the middle vertex C and the path falls into two pieces — {A, B} and {D, E} — 2 components: C is the cut vertex, engine-verified', 9.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(380, 408, 'the interior edges BC and CD are bridges — and in fact every edge of P5 is a bridge: the path is a tree, and no cycle catches any edge to save it', 9.5, dm604c.tealInk, 'middle'))
  parts.push(dm604Txt(380, 426, 'the prices: κ(K5) = 4 — all but one vertex must go — while κ(path) = 1: one vertex, the middle, disconnects', 10, dm604c.ink, 'middle'))
  return dm604Svg(760, 444, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — Königsberg: the city map (four lands, seven        */
/* bridges) beside the multigraph abstraction — degrees 3, 5, 3, 3    */
/* ------------------------------------------------------------------ */
const dm604F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm604Txt(380, 18, 'KÖNIGSBERG, 1736 — FOUR LANDS, SEVEN BRIDGES, ONE MULTIGRAPH', 12.5, dm604c.ink, 'middle', '700'))
  // left panel — the city map (water tint, paper lands)
  parts.push(dm604Rect(26, 38, 430, 380, 10, dm604c.faint, 0.3, dm604c.sep, 1.6))
  parts.push(dm604Txt(241, 58, 'THE CITY — THE RIVER PREGEL SPLIT AROUND THE ISLAND', 10, dm604c.tealInk, 'middle', '700'))
  parts.push(dm604Rect(44, 68, 216, 62, 8, dm604c.paper, 1, dm604c.sep, 1.8))
  parts.push(dm604Txt(152, 92, 'NORTH BANK', 10.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(152, 110, 'bridge-ends: 3', 9, dm604c.mid, 'middle', '700'))
  parts.push(dm604Rect(122, 168, 84, 88, 16, dm604c.paper, 1, dm604c.sep, 1.8))
  parts.push(dm604Txt(164, 196, 'KNEIPHOF', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(164, 212, 'ISLAND', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(164, 234, '5 ends', 9, dm604c.mid, 'middle', '700'))
  parts.push(dm604Rect(44, 294, 216, 62, 8, dm604c.paper, 1, dm604c.sep, 1.8))
  parts.push(dm604Txt(152, 318, 'SOUTH BANK', 10.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(152, 336, 'bridge-ends: 3', 9, dm604c.mid, 'middle', '700'))
  parts.push(dm604Rect(318, 116, 96, 190, 12, dm604c.paper, 1, dm604c.sep, 1.8))
  parts.push(dm604Txt(366, 196, 'THE', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(366, 212, 'LOMSE', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(366, 234, '3 ends', 9, dm604c.mid, 'middle', '700'))
  parts.push(dm604Txt(80, 152, 'the Pregel', 8, dm604c.tealInk, 'middle', '600'))
  const br: Array<[number, number, number, number]> = [
    [146, 130, 146, 168], [182, 130, 182, 168],
    [260, 99, 318, 148], [206, 212, 318, 212],
    [146, 294, 146, 256], [182, 294, 182, 256],
    [260, 325, 318, 268],
  ]
  const brMid: Array<[number, number]> = [
    [132, 149], [196, 149], [283, 114], [262, 199], [132, 275], [196, 275], [283, 306],
  ]
  br.forEach(([x1, y1, x2, y2]) => parts.push(dm604Line(x1, y1, x2, y2, dm604c.orange, 3)))
  brMid.forEach(([mx, my], i) => parts.push(dm604Halo(mx, my, String(i + 1), 9.5, dm604c.orange, 'middle', '700')))
  parts.push(dm604Txt(241, 380, 'four lands, seven bridges — TWO of the seven join the same pair of lands', 9, dm604c.ink, 'middle', '700'))
  // right panel — the multigraph
  parts.push(dm604Rect(478, 38, 256, 380, 10, dm604c.white, 0.9, dm604c.sep, 1.6))
  parts.push(dm604Txt(606, 58, 'THE MULTIGRAPH — LANDS AS VERTICES', 10, dm604c.tealInk, 'middle', '700'))
  const V: Record<string, [number, number]> = { N: [538, 100], I: [538, 198], S: [538, 296], L: [700, 198] }
  parts.push(dm604Curve(V.N[0], V.N[1], V.I[0], V.I[1], 14, dm604c.green, 2.4))
  parts.push(dm604Curve(V.N[0], V.N[1], V.I[0], V.I[1], -14, dm604c.green, 2.4))
  parts.push(dm604Curve(V.S[0], V.S[1], V.I[0], V.I[1], 14, dm604c.green, 2.4))
  parts.push(dm604Curve(V.S[0], V.S[1], V.I[0], V.I[1], -14, dm604c.green, 2.4))
  parts.push(dm604Curve(V.N[0], V.N[1], V.L[0], V.L[1], -14, dm604c.green, 2.4))
  parts.push(dm604Line(V.I[0], V.I[1], V.L[0], V.L[1], dm604c.green, 2.4))
  parts.push(dm604Curve(V.S[0], V.S[1], V.L[0], V.L[1], -14, dm604c.green, 2.4))
  for (const s of ['N', 'I', 'S', 'L']) {
    const [x, y] = V[s]
    parts.push(dm604Rect(x - 16, y - 16, 32, 32, 9, dm604c.panel2, 1, dm604c.red, 2.2))
    parts.push(dm604Txt(x, y + 5, s, 13.5, dm604c.ink, 'middle', '700'))
  }
  parts.push(dm604Txt(538, 76, 'deg 3', 9, dm604c.red, 'middle', '700'))
  parts.push(dm604Txt(482, 202, 'deg 5', 9, dm604c.red, 'start', '700'))
  parts.push(dm604Txt(538, 324, 'deg 3', 9, dm604c.red, 'middle', '700'))
  parts.push(dm604Txt(700, 174, 'deg 3', 9, dm604c.red, 'middle', '700'))
  parts.push(dm604Txt(606, 348, 'degrees 3, 5, 3, 3 — sum 14 = 2 × 7', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(606, 366, 'parallel pairs: N–I twice, S–I twice', 9, dm604c.tealInk, 'middle', '700'))
  parts.push(dm604Txt(606, 384, 'FOUR odd vertices — more than two', 10, dm604c.red, 'middle', '700'))
  parts.push(dm604Badge(606, 408, 'NO EULER CIRCUIT, NO EULER PATH', dm604c.panel2, dm604c.red, dm604c.red, 8))
  // census strip
  parts.push(dm604Rect(26, 434, 708, 56, 8, dm604c.panel2, 0.9, dm604c.amber, 1.8))
  parts.push(dm604Txt(380, 452, 'the modelling move: only the lands and the bridge-pairs matter — not the street lengths, not the walks between bridges — so lands become vertices and bridges become edges', 9.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(380, 470, 'two bridges join the same pair of lands, so the honest register is a MULTIGRAPH with parallel edges — the lift 6.1 registered when the vocabulary was first pinned', 9.5, dm604c.tealInk, 'middle'))
  parts.push(dm604Txt(380, 488, 'the census: north bank 3, island 5, south bank 3, the Lomse 3 — sum 14 = 2 × 7 — and ALL FOUR lands are odd: the count the next section refuses', 10, dm604c.ink, 'middle'))
  return dm604Svg(760, 498, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the entry-exit parity panel: a degree-3 land, the  */
/* visit consuming two bridge-ends, and the third end as the trap      */
/* ------------------------------------------------------------------ */
const dm604F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm604Txt(380, 18, 'THE ENTRY–EXIT ARGUMENT — EVERY VISIT CONSUMES TWO BRIDGE-ENDS', 12.5, dm604c.ink, 'middle', '700'))
  // left panel — the trap
  parts.push(dm604Rect(26, 38, 356, 316, 10, dm604c.panel, 0.45, dm604c.sep, 1.6))
  parts.push(dm604Txt(204, 58, 'A LAND OF DEGREE 3 — THE THIRD END IS THE TRAP', 10, dm604c.tealInk, 'middle', '700'))
  parts.push(dm604Line(74, 140, 174, 188, dm604c.orange, 3))
  parts.push(dm604Line(74, 262, 174, 214, dm604c.orange, 3))
  parts.push(dm604Line(238, 201, 330, 201, dm604c.red, 3.2))
  parts.push(dm604Rect(174, 178, 64, 46, 12, dm604c.white, 1, dm604c.tealInk, 2.4))
  parts.push(dm604Txt(206, 199, 'THE LAND', 9.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(206, 215, 'deg 3', 9.5, dm604c.tealInk, 'middle', '700'))
  parts.push(dm604Arrow(84, 146, 160, 186, dm604c.teal, 2.2))
  parts.push(dm604Arrow(160, 220, 84, 256, dm604c.teal, 2.2))
  parts.push(dm604Halo(66, 130, 'ENTER — 1 end', 8.5, dm604c.tealInk, 'start', '700'))
  parts.push(dm604Halo(66, 282, 'EXIT — 1 end', 8.5, dm604c.tealInk, 'start', '700'))
  parts.push('<circle cx="330" cy="201" r="12" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>')
  parts.push(dm604Halo(330, 172, 'THE THIRD END — no partner', 8.5, dm604c.red, 'middle', '700'))
  parts.push(dm604Txt(204, 296, 'one visit = arrive (1 end) + leave (1 end) = 2 ends', 9.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(204, 314, 'a land visited k times spends 2k of its ends — EVEN', 9.5, dm604c.tealInk, 'middle', '700'))
  parts.push(dm604Txt(204, 332, 'degree 3 is odd: one end can never pair off — the trap', 9.5, dm604c.red, 'middle', '700'))
  // right panel — the verdict ladder
  parts.push(dm604Rect(402, 38, 332, 316, 10, dm604c.white, 0.9, dm604c.sep, 1.6))
  parts.push(dm604Txt(568, 58, 'THE VERDICT LADDER — THE ODD COUNT DECIDES', 10, dm604c.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string, number]> = [
    ['0 odd', 'EULER CIRCUIT — start equals end', dm604c.green, 84],
    ['exactly 2 odd', 'EULER PATH — the odd two are its ends', dm604c.orange, 122],
    ['4 or more odd', 'NO circuit, NO path — refused', dm604c.red, 160],
    ['Königsberg', '3, 5, 3, 3 — FOUR odd — NOTHING', dm604c.red, 200],
    ['K5', '4, 4, 4, 4, 4 — zero odd — CIRCUIT', dm604c.green, 238],
    ['the envelope', '3, 2, 3, 2, 2 — TWO odd — PATH A to C', dm604c.orange, 276],
  ]
  rows.forEach(([k, t, col, y]) => {
    parts.push(dm604Rect(416, y - 13, 112, 26, 6, dm604c.panel, 0.9, col, 1.6))
    parts.push(dm604Txt(472, y + 4.5, k, 8.5, col, 'middle', '700'))
    parts.push(dm604Txt(536, y + 4.5, t, 9.5, col, 'start', '700'))
  })
  parts.push(dm604Badge(568, 318, 'COUNT THE ODD DEGREES — THAT IS THE WHOLE CHECK', dm604c.panel, dm604c.green, dm604c.green, 8))
  // census strip
  parts.push(dm604Rect(26, 372, 708, 56, 8, dm604c.panel2, 0.9, dm604c.amber, 1.8))
  parts.push(dm604Txt(380, 390, 'run the argument once: write the walk as a sequence of bridge-crossings; each time the walk passes THROUGH a land it burns one bridge-end arriving and one leaving — two ends per visit', 9.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(380, 408, 'so every land that is not the start or the end must contribute an even number of ends; only the walk’s two door-ends may burn an unpaired one — the only two odd degrees allowed', 9.5, dm604c.tealInk, 'middle'))
  parts.push(dm604Txt(380, 426, 'four odd lands — 3, 5, 3, 3 — is two too many: Königsberg admits no cross-every-bridge-once walk at all, the 1736 verdict the whole subject grew from', 10, dm604c.ink, 'middle'))
  return dm604Svg(760, 444, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — K5 with an Euler circuit traced: the 4-regular     */
/* register, the ten edges numbered 1..10 along A-B-C-D-E-A-C-E-B-D-A  */
/* ------------------------------------------------------------------ */
const dm604F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm604Txt(380, 18, 'K5 — DEGREES 4, 4, 4, 4, 4, ALL EVEN: AN EULER CIRCUIT EXISTS', 12.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Rect(26, 38, 430, 380, 10, dm604c.panel, 0.4, dm604c.sep, 1.6))
  parts.push(dm604Txt(241, 58, 'THE CIRCUIT, NUMBERED 1..10 — EVERY EDGE EXACTLY ONCE', 10, dm604c.tealInk, 'middle', '700'))
  const cx = 241, cy = 232, R = 124
  const ring = (a: number): [number, number] => {
    const rad = (a * Math.PI) / 180
    return [cx + R * Math.cos(rad), cy - R * Math.sin(rad)]
  }
  const P: Record<string, [number, number]> = { A: ring(90), B: ring(18), C: ring(-54), D: ring(-126), E: ring(162) }
  const mid = (u: string, v: string): [number, number] =>
    [(P[u][0] + P[v][0]) / 2, (P[u][1] + P[v][1]) / 2]
  const chords: Array<[string, string]> = [['A', 'C'], ['B', 'D'], ['C', 'E'], ['D', 'A'], ['E', 'B']]
  for (const [u, v] of chords) parts.push(dm604Line(P[u][0], P[u][1], P[v][0], P[v][1], dm604c.green, 1.9))
  const ringE: Array<[string, string]> = [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'E'], ['E', 'A']]
  for (const [u, v] of ringE) parts.push(dm604Line(P[u][0], P[u][1], P[v][0], P[v][1], dm604c.green, 2.6))
  const steps: Array<[string, string, string]> = [
    ['A', 'B', '1'], ['B', 'C', '2'], ['C', 'D', '3'], ['D', 'E', '4'], ['E', 'A', '5'],
    ['A', 'C', '6'], ['C', 'E', '7'], ['E', 'B', '8'], ['B', 'D', '9'], ['D', 'A', '10'],
  ]
  for (const [u, v, n] of steps) {
    const [mx, my] = mid(u, v)
    parts.push(dm604Num(mx, my, n))
  }
  for (const s of ['A', 'B', 'C', 'D', 'E']) {
    const [x, y] = P[s]
    parts.push(dm604Rect(x - 15, y - 15, 30, 30, 9, dm604c.white, 1, dm604c.green, 2.2))
    parts.push(dm604Txt(x, y + 5.5, s, 13.5, dm604c.ink, 'middle', '700'))
    const dx = x - cx, dy = y - cy
    const L = Math.hypot(dx, dy)
    parts.push(dm604Txt(x + (36 * dx) / L, y + (36 * dy) / L + 3, 'deg 4', 9, dm604c.green, 'middle', '700'))
  }
  parts.push(dm604Halo(336, 102, 'START = END = A', 9, dm604c.orange, 'middle', '700'))
  // right panel — the circuit written
  parts.push(dm604Rect(478, 38, 256, 380, 10, dm604c.white, 0.9, dm604c.sep, 1.6))
  parts.push(dm604Txt(606, 58, 'THE CIRCUIT, WRITTEN', 10.5, dm604c.tealInk, 'middle', '700'))
  parts.push(dm604Txt(606, 88, 'A → B → C → D → E → A →', 11.5, dm604c.orange, 'middle', '700'))
  parts.push(dm604Txt(606, 110, 'C → E → B → D → A', 11.5, dm604c.orange, 'middle', '700'))
  parts.push(dm604Txt(606, 138, 'starts at A, closes at A', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Line(498, 156, 714, 156, dm604c.sep, 1.4))
  parts.push(dm604Txt(606, 178, 'steps: AB, BC, CD, DE, EA,', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(606, 196, 'AC, CE, EB, BD, DA — all ten', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(606, 220, 'each edge exactly once', 9.5, dm604c.mid, 'middle', '700'))
  parts.push(dm604Txt(606, 246, 'degrees 4, 4, 4, 4, 4 — ALL EVEN', 10.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(606, 268, 'handshake audit: 5 × 4 = 20 = 2 × 10', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Badge(606, 302, 'EULER CIRCUIT EXISTS', dm604c.panel, dm604c.green, dm604c.green, 9))
  parts.push(dm604Txt(606, 334, 'the 0-odd case of the path law:', 9, dm604c.mid, 'middle', '700'))
  parts.push(dm604Txt(606, 350, 'a circuit is a path that comes home', 9, dm604c.mid, 'middle'))
  parts.push(dm604Txt(606, 380, 'finding one is linear time — the CS shelf', 9, dm604c.tealInk, 'middle'))
  // census strip
  parts.push(dm604Rect(26, 434, 708, 56, 8, dm604c.panel2, 0.9, dm604c.amber, 1.8))
  parts.push(dm604Txt(380, 452, 'K5 joins every pair of its five vertices — C(5, 2) = 10 edges — and each vertex touches the other four: 4-regular, the degrees read 4, 4, 4, 4, 4, every one even, connected', 9.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(380, 470, 'connected plus all even is the circuit side of Euler’s law: the ten steps A-B-C-D-E-A-C-E-B-D-A cross all ten edges exactly once and close — five around the rim, five across the chords', 9.5, dm604c.tealInk, 'middle'))
  parts.push(dm604Txt(380, 488, 'the audit: degree sum 5 × 4 = 20 = 2 × 10, the handshake lemma of 6.1 pricing the register, and the even-degree law sealing the verdict the census promised', 10, dm604c.ink, 'middle'))
  return dm604Svg(760, 498, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the envelope graph: square A-B-C-D-A + crease      */
/* A-E-C, exactly two odd vertices (A and C), the Euler path A→C       */
/* traced A-B-C-D-A-E-C with steps 1..6                                */
/* ------------------------------------------------------------------ */
const dm604F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm604Txt(380, 18, 'THE ENVELOPE — SQUARE A–B–C–D PLUS CREASE A–E–C: TWO ODD, ONE PATH', 12, dm604c.ink, 'middle', '700'))
  parts.push(dm604Rect(26, 38, 430, 380, 10, dm604c.panel, 0.4, dm604c.sep, 1.6))
  parts.push(dm604Txt(241, 58, 'THE REGISTER — 5 VERTICES, 6 EDGES, THE CREASE THROUGH E', 10, dm604c.tealInk, 'middle', '700'))
  const V: Record<string, [number, number]> = { A: [96, 330], B: [356, 330], C: [356, 130], D: [96, 130], E: [226, 230] }
  parts.push(dm604Line(V.A[0], V.A[1], V.B[0], V.B[1], dm604c.green, 2.8))
  parts.push(dm604Line(V.B[0], V.B[1], V.C[0], V.C[1], dm604c.green, 2.8))
  parts.push(dm604Line(V.C[0], V.C[1], V.D[0], V.D[1], dm604c.green, 2.8))
  parts.push(dm604Line(V.D[0], V.D[1], V.A[0], V.A[1], dm604c.green, 2.8))
  parts.push(dm604Line(V.A[0], V.A[1], V.E[0], V.E[1], dm604c.orange, 2.8))
  parts.push(dm604Line(V.E[0], V.E[1], V.C[0], V.C[1], dm604c.orange, 2.8))
  const walk: Array<[string, string, string]> = [
    ['A', 'B', '1'], ['B', 'C', '2'], ['C', 'D', '3'], ['D', 'A', '4'], ['A', 'E', '5'], ['E', 'C', '6'],
  ]
  for (const [u, v, n] of walk) {
    parts.push(dm604Num((V[u][0] + V[v][0]) / 2, (V[u][1] + V[v][1]) / 2, n))
  }
  parts.push(dm604V(V.A[0], V.A[1], 'A', 3, true))
  parts.push(dm604V(V.B[0], V.B[1], 'B', 2, false))
  parts.push(dm604V(V.C[0], V.C[1], 'C', 3, true))
  parts.push(dm604V(V.D[0], V.D[1], 'D', 2, false))
  parts.push(dm604V(V.E[0], V.E[1], 'E', 2, false))
  parts.push(dm604Halo(96, 378, 'START: A — odd', 9, dm604c.red, 'middle', '700'))
  parts.push(dm604Halo(356, 96, 'END: C — odd', 9, dm604c.red, 'middle', '700'))
  // right panel — the census
  parts.push(dm604Rect(478, 38, 256, 380, 10, dm604c.white, 0.9, dm604c.sep, 1.6))
  parts.push(dm604Txt(606, 58, 'THE CENSUS AND THE PATH', 10.5, dm604c.tealInk, 'middle', '700'))
  parts.push(dm604Txt(606, 86, 'V = {A, B, C, D, E}', 10.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(606, 106, 'E = {AB, BC, CD, DA, AE, EC}', 10.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(606, 130, 'degrees: A 3, B 2, C 3, D 2, E 2', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(606, 152, 'sum 12 = 2 × 6 — the handshake audit', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(606, 176, 'exactly TWO odd: A and C, both degree 3', 10, dm604c.red, 'middle', '700'))
  parts.push(dm604Badge(606, 210, 'EULER PATH A → C — NO CIRCUIT', dm604c.panel2, dm604c.orange, dm604c.orange, 8))
  parts.push(dm604Txt(606, 244, 'the path: A–B–C–D–A–E–C', 11, dm604c.orange, 'middle', '700'))
  parts.push(dm604Txt(606, 264, 'around the square, then up the crease', 9.5, dm604c.mid, 'middle'))
  parts.push(dm604Txt(606, 292, 'every Euler path of this register MUST', 9, dm604c.mid, 'middle'))
  parts.push(dm604Txt(606, 308, 'start at one odd vertex and end at the other', 9, dm604c.mid, 'middle'))
  parts.push(dm604Txt(606, 336, 'A and C are the door-ends; B, D and E are', 9, dm604c.tealInk, 'middle'))
  parts.push(dm604Txt(606, 352, 'pass-through lands — their degrees are even', 9, dm604c.tealInk, 'middle'))
  // census strip
  parts.push(dm604Rect(26, 434, 708, 56, 8, dm604c.panel2, 0.9, dm604c.amber, 1.8))
  parts.push(dm604Txt(380, 452, 'the envelope: the square A-B-C-D-A plus the crease A-E-C — degrees A 3, B 2, C 3, D 2, E 2, sum 12 = 2 × 6 — exactly two odd vertices, A and C, both degree 3', 9.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(380, 470, 'the path side of Euler’s law: exactly two odd — an Euler path exists from one odd vertex to the other, and no circuit (a circuit would need zero odd)', 9.5, dm604c.tealInk, 'middle'))
  parts.push(dm604Txt(380, 488, 'the traced walk A-B-C-D-A-E-C: around the square then up the crease — six edges, each exactly once, from the odd A to the odd C', 10, dm604c.ink, 'middle'))
  return dm604Svg(760, 498, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the envelope's Hamilton failure: E pinned between */
/* A and C (its only neighbours), and the closure that needs the      */
/* missing edge D-B — the engine's exhaustive verdict                  */
/* ------------------------------------------------------------------ */
const dm604F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm604Txt(380, 18, 'THE ENVELOPE HAS NO HAMILTON CIRCUIT — E PINNED, D–B MISSING', 12.5, dm604c.ink, 'middle', '700'))
  // left panel — E pinned
  parts.push(dm604Rect(26, 38, 430, 380, 10, dm604c.panel, 0.4, dm604c.sep, 1.6))
  parts.push(dm604Txt(241, 58, 'STEP 1 — E TOUCHES ONLY A AND C', 10.5, dm604c.tealInk, 'middle', '700'))
  const V: Record<string, [number, number]> = { A: [96, 320], B: [356, 320], C: [356, 140], D: [96, 140], E: [226, 230] }
  parts.push(dm604Line(V.A[0], V.A[1], V.B[0], V.B[1], dm604c.green, 2.6))
  parts.push(dm604Line(V.B[0], V.B[1], V.C[0], V.C[1], dm604c.green, 2.6))
  parts.push(dm604Line(V.C[0], V.C[1], V.D[0], V.D[1], dm604c.green, 2.6))
  parts.push(dm604Line(V.D[0], V.D[1], V.A[0], V.A[1], dm604c.green, 2.6))
  parts.push(dm604Line(V.A[0], V.A[1], V.E[0], V.E[1], dm604c.red, 3.2))
  parts.push(dm604Line(V.E[0], V.E[1], V.C[0], V.C[1], dm604c.red, 3.2))
  parts.push(dm604V(V.A[0], V.A[1], 'A', 3, true))
  parts.push(dm604V(V.B[0], V.B[1], 'B', 2, false))
  parts.push(dm604V(V.C[0], V.C[1], 'C', 3, true))
  parts.push(dm604V(V.D[0], V.D[1], 'D', 2, false))
  parts.push(dm604V(V.E[0], V.E[1], 'E', 2, true))
  parts.push(dm604Halo(226, 190, 'the forced block A–E–C', 9.5, dm604c.red, 'middle', '700'))
  parts.push(dm604Txt(241, 366, 'a circuit must enter E and leave E — through A and C, its only edges', 9, dm604c.ink, 'middle', '700'))
  parts.push(dm604Badge(241, 396, 'E’S CIRCUIT-NEIGHBOURS ARE A AND C', dm604c.panel2, dm604c.red, dm604c.red, 8.5))
  // right panel — the forced closure
  parts.push(dm604Rect(478, 38, 256, 380, 10, dm604c.white, 0.9, dm604c.sep, 1.6))
  parts.push(dm604Txt(606, 58, 'STEP 2 — THE CLOSURE NEEDS D–B', 10.5, dm604c.tealInk, 'middle', '700'))
  const W: Record<string, [number, number]> = { A: [512, 300], B: [700, 300], C: [700, 132], D: [512, 132] }
  parts.push(dm604Line(W.A[0], W.A[1], W.B[0], W.B[1], dm604c.green, 2.4))
  parts.push(dm604Line(W.B[0], W.B[1], W.C[0], W.C[1], dm604c.green, 2.4))
  parts.push(dm604Line(W.C[0], W.C[1], W.D[0], W.D[1], dm604c.green, 2.4))
  parts.push(dm604Line(W.D[0], W.D[1], W.A[0], W.A[1], dm604c.green, 2.4))
  parts.push(dm604Line(W.B[0], W.B[1], W.D[0], W.D[1], dm604c.red, 3, '7 5'))
  parts.push(dm604Line(612, 220, 628, 236, dm604c.red, 3.4))
  parts.push(dm604Line(612, 236, 628, 220, dm604c.red, 3.4))
  parts.push(dm604Txt(620, 262, 'D–B: NOT AN EDGE', 9.5, dm604c.red, 'middle', '700'))
  for (const s of ['A', 'B', 'C', 'D']) {
    const [x, y] = W[s]
    parts.push(dm604Rect(x - 15, y - 15, 30, 30, 9, dm604c.white, 1, dm604c.green, 2.2))
    parts.push(dm604Txt(x, y + 5.5, s, 13.5, dm604c.ink, 'middle', '700'))
  }
  parts.push(dm604Txt(606, 330, 'delete E: the circuit must still close', 9, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(606, 346, 'A to C through B and D on square edges:', 9, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(606, 366, 'A–B–D–C or A–D–B–C', 10.5, dm604c.orange, 'middle', '700'))
  parts.push(dm604Txt(606, 386, 'both demand D–B — refused', 9.5, dm604c.red, 'middle', '700'))
  parts.push(dm604Badge(606, 408, 'NO HAMILTON CIRCUIT', dm604c.panel2, dm604c.red, dm604c.red, 9))
  // census strip
  parts.push(dm604Rect(26, 434, 708, 56, 8, dm604c.panel2, 0.9, dm604c.amber, 1.8))
  parts.push(dm604Txt(380, 452, 'the engine ran every candidate ordering — all 24 that start at A — and none closes: the negative verdict is a proof, not a guess; no Hamilton circuit on the envelope', 9.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(380, 470, 'the two arguments, priced: (1) E has degree 2, so its circuit-neighbours must be A and C; (2) the remaining chain from A to C through B and D must be A-B-D-C or A-D-B-C — and both demand D-B, which the register refuses', 9.5, dm604c.tealInk, 'middle'))
  parts.push(dm604Txt(380, 488, 'the honest positive: the square A-B-C-D-A alone IS a 4-circuit on four of the five vertices, and Hamilton paths exist (D-A-E-C-B) — what fails is only the circuit through all five', 10, dm604c.ink, 'middle'))
  return dm604Svg(760, 498, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — Dirac's bound panel: the envelope's five degrees   */
/* (3, 2, 3, 2, 2) as bars against the n/2 = 2.5 line — B and D fail   */
/* ------------------------------------------------------------------ */
const dm604F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm604Txt(380, 18, 'DIRAC’S BOUND — FIVE DEGREES AGAINST THE LINE n/2 = 2.5', 12.5, dm604c.ink, 'middle', '700'))
  // left panel — the bar chart
  parts.push(dm604Rect(26, 38, 434, 380, 10, dm604c.white, 0.9, dm604c.sep, 1.6))
  parts.push(dm604Txt(243, 58, 'THE ENVELOPE’S FIVE DEGREES vs THE DIRAC LINE (n = 5)', 10, dm604c.tealInk, 'middle', '700'))
  const base = 340, unit = 60
  for (let d = 0; d <= 4; d++) {
    const y = base - d * unit
    parts.push(dm604Line(56, y, 448, y, dm604c.faint, 1, '3 4'))
    parts.push(dm604Txt(48, y + 3.5, String(d), 9, dm604c.mid, 'end', '700'))
  }
  const y25 = base - 2.5 * unit
  parts.push(dm604Line(56, y25, 448, y25, dm604c.red, 2.2, '8 5'))
  parts.push(dm604Txt(446, y25 - 8, 'n/2 = 2.5', 10, dm604c.red, 'end', '700'))
  const bars: Array<[string, number, string]> = [
    ['A', 3, dm604c.green], ['B', 2, dm604c.red], ['C', 3, dm604c.green],
    ['D', 2, dm604c.red], ['E', 2, dm604c.amber],
  ]
  bars.forEach(([s, d, col], i) => {
    const x = 84 + i * 72
    const h = d * unit
    parts.push(dm604Rect(x, base - h, 48, h, 4, col, 0.85, col, 1.6))
    parts.push(dm604Txt(x + 24, base + 18, s + ' (' + d + ')', 9.5, dm604c.ink, 'middle', '700'))
    parts.push(dm604Txt(x + 24, base - h - 10, d >= 3 ? '✓' : '✗', 11, col, 'middle', '700'))
  })
  parts.push(dm604Line(56, base, 448, base, dm604c.ink, 1.6))
  parts.push(dm604Txt(243, 400, 'Dirac needs EVERY degree to clear the line: 3, 2, 3, 2, 2 — three of the five sit below', 9, dm604c.ink, 'middle', '700'))
  // right panel — the check walked
  parts.push(dm604Rect(478, 38, 256, 380, 10, dm604c.white, 0.9, dm604c.sep, 1.6))
  parts.push(dm604Txt(606, 58, 'THE CHECK, WALKED', 10.5, dm604c.tealInk, 'middle', '700'))
  parts.push(dm604Txt(606, 88, 'n = 5 → the bound n/2 = 2.5', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(606, 106, '→ every degree must reach 3', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Line(498, 124, 714, 124, dm604c.sep, 1.4))
  parts.push(dm604Txt(606, 148, 'A: degree 3 — clears ✓', 10, dm604c.green, 'middle', '700'))
  parts.push(dm604Txt(606, 168, 'C: degree 3 — clears ✓', 10, dm604c.green, 'middle', '700'))
  parts.push(dm604Txt(606, 192, 'B: degree 2 — FAILS (2 below 2.5)', 10, dm604c.red, 'middle', '700'))
  parts.push(dm604Txt(606, 212, 'D: degree 2 — FAILS (2 below 2.5)', 10, dm604c.red, 'middle', '700'))
  parts.push(dm604Txt(606, 232, 'E: degree 2 — below as well', 10, dm604c.amber, 'middle', '700'))
  parts.push(dm604Badge(606, 264, 'DIRAC DOES NOT APPLY', dm604c.panel, dm604c.amber, dm604c.amber, 9))
  parts.push(dm604Txt(606, 296, 'the hypothesis is unmet — Dirac is SILENT,', 9, dm604c.mid, 'middle'))
  parts.push(dm604Txt(606, 312, 'and silence never refuses: C6 fails too', 9, dm604c.mid, 'middle'))
  parts.push(dm604Txt(606, 328, 'and owns a circuit — the ring itself', 9, dm604c.mid, 'middle'))
  parts.push(dm604Line(498, 344, 714, 344, dm604c.sep, 1.4))
  parts.push(dm604Txt(606, 366, 'here the census agrees: no circuit exists', 9, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(606, 384, '(the previous figure’s argument) — silence, then proof', 9, dm604c.tealInk, 'middle'))
  // census strip
  parts.push(dm604Rect(26, 434, 708, 56, 8, dm604c.panel2, 0.9, dm604c.amber, 1.8))
  parts.push(dm604Txt(380, 452, 'Dirac’s theorem (1952): a simple graph on n ≥ 3 vertices in which EVERY vertex has degree at least n/2 has a Hamilton circuit — a sufficient bound, checked in one pass over the degree list', 9.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(380, 470, 'the envelope (n = 5, degrees A 3, B 2, C 3, D 2, E 2) fails Dirac at B and D — degree 2, below the 2.5 line — with E below as well: the hypothesis is not met, and the theorem says nothing', 9.5, dm604c.tealInk, 'middle'))
  parts.push(dm604Txt(380, 488, 'the honest census: no Hamilton circuit exists on the envelope anyway — Dirac silent, the argument decisive; on C6 Dirac is silent the other way, and the ring is itself a circuit', 10, dm604c.ink, 'middle'))
  return dm604Svg(760, 498, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the two traversals side by side: the two banners,  */
/* the same envelope answering Euler YES and Hamilton NO, and the     */
/* census table-figure                                                 */
/* ------------------------------------------------------------------ */
const dm604F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm604Txt(380, 18, 'THE TWO TRAVERSALS, SIDE BY SIDE — ONE REGISTER, TWO QUESTIONS', 12, dm604c.ink, 'middle', '700'))
  // top banners
  parts.push(dm604Rect(26, 34, 354, 56, 10, dm604c.panel, 0.95, dm604c.green, 2))
  parts.push(dm604Txt(203, 58, 'EULER — CROSS EVERY EDGE EXACTLY ONCE', 11.5, dm604c.green, 'middle', '700'))
  parts.push(dm604Txt(203, 76, 'the 1736 question — the bridges', 9, dm604c.mid, 'middle', '700'))
  parts.push(dm604Rect(400, 34, 354, 56, 10, dm604c.panel2, 0.95, dm604c.orange, 2))
  parts.push(dm604Txt(577, 58, 'HAMILTON — VISIT EVERY VERTEX ONCE', 11.5, dm604c.orange, 'middle', '700'))
  parts.push(dm604Txt(577, 76, 'the 1857 question — the lands', 9, dm604c.mid, 'middle', '700'))
  // left — Euler's answer on the envelope
  parts.push(dm604Rect(26, 102, 354, 264, 10, dm604c.panel, 0.4, dm604c.sep, 1.6))
  parts.push(dm604Txt(203, 122, 'EULER’S ANSWER: YES — A PATH FROM A TO C', 10, dm604c.tealInk, 'middle', '700'))
  const L: Record<string, [number, number]> = { A: [66, 322], B: [300, 322], C: [300, 142], D: [66, 142], E: [183, 232] }
  parts.push(dm604Line(L.A[0], L.A[1], L.B[0], L.B[1], dm604c.green, 2.2))
  parts.push(dm604Line(L.B[0], L.B[1], L.C[0], L.C[1], dm604c.green, 2.2))
  parts.push(dm604Line(L.C[0], L.C[1], L.D[0], L.D[1], dm604c.green, 2.2))
  parts.push(dm604Line(L.D[0], L.D[1], L.A[0], L.A[1], dm604c.green, 2.2))
  parts.push(dm604Line(L.A[0], L.A[1], L.E[0], L.E[1], dm604c.orange, 2.4))
  parts.push(dm604Line(L.E[0], L.E[1], L.C[0], L.C[1], dm604c.orange, 2.4))
  const walkL: Array<[string, string, string]> = [
    ['A', 'B', '1'], ['B', 'C', '2'], ['C', 'D', '3'], ['D', 'A', '4'], ['A', 'E', '5'], ['E', 'C', '6'],
  ]
  for (const [u, v, n] of walkL) {
    parts.push(dm604Num((L[u][0] + L[v][0]) / 2, (L[u][1] + L[v][1]) / 2, n, dm604c.orange, 7.4))
  }
  for (const [s, d, odd] of [['A', 3, true], ['B', 2, false], ['C', 3, true], ['D', 2, false], ['E', 2, false]] as Array<[string, number, boolean]>) {
    const [x, y] = L[s]
    const col = odd ? dm604c.red : dm604c.green
    parts.push(dm604Rect(x - 13, y - 13, 26, 26, 8, odd ? dm604c.panel2 : dm604c.white, 1, col, 2))
    parts.push(dm604Txt(x, y + 4.5, s, 11.5, dm604c.ink, 'middle', '700'))
  }
  parts.push(dm604Txt(203, 352, 'A–B–C–D–A–E–C — all six edges, once each', 9, dm604c.ink, 'middle', '700'))
  // right — Hamilton's answer on the same register
  parts.push(dm604Rect(400, 102, 354, 264, 10, dm604c.white, 0.9, dm604c.sep, 1.6))
  parts.push(dm604Txt(577, 122, 'HAMILTON’S ANSWER: NO CIRCUIT — D–B MISSING', 10, dm604c.tealInk, 'middle', '700'))
  const W: Record<string, [number, number]> = { A: [440, 322], B: [674, 322], C: [674, 142], D: [440, 142], E: [557, 232] }
  parts.push(dm604Line(W.A[0], W.A[1], W.B[0], W.B[1], dm604c.green, 2.2))
  parts.push(dm604Line(W.B[0], W.B[1], W.C[0], W.C[1], dm604c.green, 2.2))
  parts.push(dm604Line(W.C[0], W.C[1], W.D[0], W.D[1], dm604c.green, 2.2))
  parts.push(dm604Line(W.D[0], W.D[1], W.A[0], W.A[1], dm604c.green, 2.2))
  parts.push(dm604Line(W.B[0], W.B[1], W.D[0], W.D[1], dm604c.red, 3, '7 5'))
  parts.push(dm604Line(586, 250, 602, 266, dm604c.red, 3.4))
  parts.push(dm604Line(586, 266, 602, 250, dm604c.red, 3.4))
  parts.push(dm604Txt(594, 292, 'D–B: NOT AN EDGE', 8.5, dm604c.red, 'middle', '700'))
  for (const [s, odd] of [['A', true], ['B', false], ['C', true], ['D', false], ['E', true]] as Array<[string, boolean]>) {
    const [x, y] = W[s]
    const col = odd ? dm604c.red : dm604c.green
    parts.push(dm604Rect(x - 13, y - 13, 26, 26, 8, odd ? dm604c.panel2 : dm604c.white, 1, col, 2))
    parts.push(dm604Txt(x, y + 4.5, s, 11.5, dm604c.ink, 'middle', '700'))
  }
  parts.push(dm604Txt(577, 352, 'the square runs 4 of the 5 — E strands the closure', 9, dm604c.red, 'middle', '700'))
  // bottom census table
  parts.push(dm604Rect(26, 380, 708, 186, 10, dm604c.white, 0.9, dm604c.sep, 1.6))
  parts.push(dm604Txt(44, 406, 'THE CENSUS', 10, dm604c.tealInk, 'start', '700'))
  parts.push(dm604Txt(355, 406, 'EULER — EDGES', 10, dm604c.green, 'middle', '700'))
  parts.push(dm604Txt(602, 406, 'HAMILTON — VERTICES', 10, dm604c.orange, 'middle', '700'))
  parts.push(dm604Line(240, 392, 240, 556, dm604c.sep, 1.2))
  parts.push(dm604Line(470, 392, 470, 556, dm604c.sep, 1.2))
  const rows: Array<[string, string, string]> = [
    ['must be used once', 'every EDGE', 'every VERTEX'],
    ['the existence check', 'count odd degrees — polynomial', 'no census known — NP-complete'],
    ['the exact theorem', 'iff 0 or 2 odd, and connected', 'none known — Dirac, Ore sufficient'],
    ['the named algorithms', 'Fleury, Hierholzer — linear time', 'none fast — the CS shelf hunts'],
    ['the history', 'solved 1736, Königsberg', 'the icosian game, 1857'],
  ]
  rows.forEach(([a, b, c], i) => {
    const y = 434 + i * 28
    if (i % 2 === 0) parts.push(dm604Rect(32, y - 13, 696, 26, 4, dm604c.panel, 0.4, dm604c.sep, 1))
    parts.push(dm604Txt(44, y + 4, a, 9.5, dm604c.tealInk, 'start', '700'))
    parts.push(dm604Txt(355, y + 4, b, 9.5, dm604c.ink, 'middle', '700'))
    parts.push(dm604Txt(602, y + 4, c, 9.5, dm604c.ink, 'middle', '700'))
  })
  return dm604Svg(760, 574, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the estate multigraph: four grounds, seven    */
/* footbridges (W–X twice, Y–Z twice), degrees 3, 4, 3, 4 — exactly    */
/* two odd (W, Y) — and the Euler path W-X-Z-W-X-Y-Z-Y traced         */
/* ------------------------------------------------------------------ */
const dm604S1 = (): string => {
  const parts: string[] = []
  parts.push(dm604Txt(380, 16, 'S1 — THE ESTATE CENSUS: FOUR GROUNDS, SEVEN FOOTBRIDGES, TWO ODD', 12, dm604c.ink, 'middle', '700'))
  // left panel — the multigraph
  parts.push(dm604Rect(26, 34, 400, 280, 10, dm604c.panel, 0.45, dm604c.sep, 1.6))
  parts.push(dm604Txt(226, 54, 'THE MULTIGRAPH — GROUNDS W, X, Y, Z', 10, dm604c.tealInk, 'middle', '700'))
  const V: Record<string, [number, number]> = { W: [106, 116], X: [346, 116], Y: [346, 244], Z: [106, 244] }
  parts.push(dm604Curve(V.W[0], V.W[1], V.X[0], V.X[1], 16, dm604c.green, 2.4))
  parts.push(dm604Curve(V.W[0], V.W[1], V.X[0], V.X[1], -16, dm604c.green, 2.4))
  parts.push(dm604Line(V.X[0], V.X[1], V.Y[0], V.Y[1], dm604c.green, 2.4))
  parts.push(dm604Curve(V.Y[0], V.Y[1], V.Z[0], V.Z[1], 16, dm604c.green, 2.4))
  parts.push(dm604Curve(V.Y[0], V.Y[1], V.Z[0], V.Z[1], -16, dm604c.green, 2.4))
  parts.push(dm604Line(V.Z[0], V.Z[1], V.W[0], V.W[1], dm604c.green, 2.4))
  parts.push(dm604Line(V.X[0], V.X[1], V.Z[0], V.Z[1], dm604c.green, 2.4))
  parts.push(dm604Num(190, 106, '1'))
  parts.push(dm604Num(262, 126, '4'))
  parts.push(dm604Num(226, 180, '2'))
  parts.push(dm604Num(106, 180, '3'))
  parts.push(dm604Num(346, 180, '5'))
  parts.push(dm604Num(190, 234, '6'))
  parts.push(dm604Num(262, 254, '7'))
  parts.push(dm604V(V.W[0], V.W[1], 'W', 3, true))
  parts.push(dm604V(V.X[0], V.X[1], 'X', 4, false))
  parts.push(dm604V(V.Y[0], V.Y[1], 'Y', 3, true))
  parts.push(dm604V(V.Z[0], V.Z[1], 'Z', 4, false))
  parts.push(dm604Txt(226, 306, 'the traced path: W–X–Z–W–X–Y–Z–Y', 9.5, dm604c.orange, 'middle', '700'))
  // right panel — the census
  parts.push(dm604Rect(446, 34, 288, 280, 10, dm604c.white, 0.9, dm604c.sep, 1.6))
  parts.push(dm604Txt(590, 54, 'THE CENSUS', 10.5, dm604c.tealInk, 'middle', '700'))
  parts.push(dm604Txt(590, 82, 'grounds W, X, Y, Z — 7 footbridges', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(590, 106, 'degrees: W 3, X 4, Y 3, Z 4', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(590, 130, 'sum 14 = 2 × 7 — the handshake audit', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(590, 156, 'odd: W and Y — exactly TWO', 10, dm604c.red, 'middle', '700'))
  parts.push(dm604Txt(590, 182, 'verdict: an Euler PATH from W to Y', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(590, 202, 'no Euler circuit (two odd, not zero)', 9.5, dm604c.mid, 'middle', '700'))
  parts.push(dm604Badge(590, 236, 'PATH EXISTS — START W, END Y', dm604c.panel2, dm604c.orange, dm604c.orange, 8.5))
  parts.push(dm604Txt(590, 268, 'every Euler path must run odd-to-odd;', 9, dm604c.mid, 'middle'))
  parts.push(dm604Txt(590, 284, 'the parallel footbridges count twice', 9, dm604c.mid, 'middle'))
  // strip
  parts.push(dm604Rect(26, 326, 708, 34, 8, dm604c.panel2, 0.9, dm604c.amber, 1.8))
  parts.push(dm604Txt(380, 348, 'the census decides before any walking: count the odd degrees first — W and Y are the only odd grounds, so an Euler path must start at one and end at the other, and W-X-Z-W-X-Y-Z-Y delivers all seven crossings', 9.5, dm604c.ink, 'middle', '700'))
  return dm604Svg(760, 372, 'The estate census: a four-vertex multigraph with seven footbridges, degrees three, four, three, four, an Euler path from W to Y traced in seven steps', 'Left panel: four grounds W, X, Y, Z as chips — W and Y red with degree three, X and Z green with degree four. Seven bridges: two parallel curves W to X, the right side X to Y, two parallel curves Y to Z, the left side Z to W, and the diagonal X to Z. Numbered chips one to seven trace the path W to X to Z to W to X to Y to Z to Y. Right panel: the census — degrees three, four, three, four, sum fourteen equals two times seven, exactly two odd grounds W and Y, verdict an Euler path from W to Y and no circuit.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the pentagon register P-Q-R-S-T with chord    */
/* P-R: degrees 3, 2, 3, 2, 2 — two odd (P, R) — the Euler path       */
/* P-T-S-R-Q-P-R traced with steps 1..6                                */
/* ------------------------------------------------------------------ */
const dm604S2 = (): string => {
  const parts: string[] = []
  parts.push(dm604Txt(380, 16, 'S2 — THE PENTAGON PLUS CHORD: TWO ODD, THE PATH P TO R TRACED', 12, dm604c.ink, 'middle', '700'))
  // left panel — the register
  parts.push(dm604Rect(26, 34, 400, 280, 10, dm604c.panel, 0.45, dm604c.sep, 1.6))
  parts.push(dm604Txt(226, 54, 'THE REGISTER — P, Q, R, S, T + CHORD P–R', 10, dm604c.tealInk, 'middle', '700'))
  const cx = 226, cy = 196, R = 100
  const ring = (a: number): [number, number] => {
    const rad = (a * Math.PI) / 180
    return [cx + R * Math.cos(rad), cy - R * Math.sin(rad)]
  }
  const V: Record<string, [number, number]> = { P: ring(90), Q: ring(18), R: ring(-54), S: ring(-126), T: ring(162) }
  const cyc: Array<[string, string]> = [['P', 'Q'], ['Q', 'R'], ['R', 'S'], ['S', 'T'], ['T', 'P']]
  for (const [u, v] of cyc) parts.push(dm604Line(V[u][0], V[u][1], V[v][0], V[v][1], dm604c.green, 2.4))
  parts.push(dm604Line(V.P[0], V.P[1], V.R[0], V.R[1], dm604c.orange, 2.6))
  const steps: Array<[string, string, string]> = [
    ['P', 'T', '1'], ['T', 'S', '2'], ['S', 'R', '3'], ['R', 'Q', '4'], ['Q', 'P', '5'], ['P', 'R', '6'],
  ]
  for (const [u, v, n] of steps) {
    parts.push(dm604Num((V[u][0] + V[v][0]) / 2, (V[u][1] + V[v][1]) / 2, n))
  }
  parts.push(dm604V(V.P[0], V.P[1], 'P', 3, true))
  parts.push(dm604V(V.Q[0], V.Q[1], 'Q', 2, false))
  parts.push(dm604V(V.R[0], V.R[1], 'R', 3, true))
  parts.push(dm604V(V.S[0], V.S[1], 'S', 2, false))
  parts.push(dm604V(V.T[0], V.T[1], 'T', 2, false))
  parts.push(dm604Txt(226, 306, 'the traced path: P–T–S–R–Q–P–R', 9.5, dm604c.orange, 'middle', '700'))
  // right panel — the census
  parts.push(dm604Rect(446, 34, 288, 280, 10, dm604c.white, 0.9, dm604c.sep, 1.6))
  parts.push(dm604Txt(590, 54, 'THE CENSUS', 10.5, dm604c.tealInk, 'middle', '700'))
  parts.push(dm604Txt(590, 82, 'vertices P, Q, R, S, T — 6 edges', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(590, 106, 'degrees: P 3, Q 2, R 3, S 2, T 2', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(590, 130, 'sum 12 = 2 × 6 — the handshake audit', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(590, 156, 'odd: P and R — exactly TWO', 10, dm604c.red, 'middle', '700'))
  parts.push(dm604Txt(590, 182, 'verdict: Euler PATH P → R, no circuit', 10, dm604c.ink, 'middle', '700'))
  parts.push(dm604Badge(590, 214, 'START P (odd) — END R (odd)', dm604c.panel2, dm604c.orange, dm604c.orange, 8.5))
  parts.push(dm604Txt(590, 246, 'P–T–S–R–Q–P–R: ring first, chord last', 9.5, dm604c.orange, 'middle', '700'))
  parts.push(dm604Txt(590, 272, 'the chord lifted both its ends to 3 —', 9, dm604c.mid, 'middle'))
  parts.push(dm604Txt(590, 288, 'the classic two-odd shape, priced', 9, dm604c.mid, 'middle'))
  // strip
  parts.push(dm604Rect(26, 326, 708, 34, 8, dm604c.panel2, 0.9, dm604c.amber, 1.8))
  parts.push(dm604Txt(380, 348, 'count first, walk second: the two odd vertices P and R are the forced door-ends — every Euler path starts at one and ends at the other, and the census takes three seconds where trial walks take hours', 9.5, dm604c.ink, 'middle', '700'))
  return dm604Svg(760, 372, 'The pentagon register with one chord: degrees three, two, three, two, two, an Euler path from P to R traced in six steps', 'Left panel: a pentagon P, Q, R, S, T with an orange chord from P to R. Numbered chips one to six trace the path P to T to S to R to Q to P to R. P and R are red chips with degree three; Q, S and T are green chips with degree two. Right panel: the census — six edges, degrees three, two, three, two, two, sum twelve equals two times six, exactly two odd P and R, verdict an Euler path P to R and no circuit, traced P-T-S-R-Q-P-R.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the Dirac check walked twice: K(3,3) passes    */
/* (every degree 3 ≥ 3) with the circuit x1-y1-x2-y2-x3-y3-x1 traced;  */
/* C6 fails the bound (2 below 3) yet the ring is itself a Hamilton    */
/* circuit — sufficiency, not necessity                                */
/* ------------------------------------------------------------------ */
const dm604S3 = (): string => {
  const parts: string[] = []
  parts.push(dm604Txt(380, 16, 'S3 — THE DIRAC CHECK, WALKED: K(3, 3) PASSES, C6 STAYS SILENT', 12, dm604c.ink, 'middle', '700'))
  // left panel — K(3,3)
  parts.push(dm604Rect(26, 34, 360, 290, 10, dm604c.panel, 0.45, dm604c.sep, 1.6))
  parts.push(dm604Txt(206, 54, 'K(3, 3) — EVERY DEGREE 3, n = 6', 10, dm604c.tealInk, 'middle', '700'))
  const X: Array<[number, number]> = [[116, 110], [116, 202], [116, 294]]
  const Y: Array<[number, number]> = [[322, 110], [322, 202], [322, 294]]
  for (const [x1, y1] of X) for (const [x2, y2] of Y) parts.push(dm604Line(x1, y1, x2, y2, dm604c.green, 1.6))
  const tour: Array<[number, number]> = [
    [0.35, 0], [0.35, 1], [0.35, 2], [0.35, 3], [0.35, 4], [0.35, 5],
  ]
  // circuit x1-y1-x2-y2-x3-y3-x1, chips at t=0.35 along each leg
  const leg = (a: [number, number], b: [number, number], t: number): [number, number] =>
    [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const legs: Array<[[number, number], [number, number]]> = [
    [X[0], Y[0]], [Y[0], X[1]], [X[1], Y[1]], [Y[1], X[2]], [X[2], Y[2]], [Y[2], X[0]],
  ]
  legs.forEach(([a, b], i) => {
    const [mx, my] = leg(a, b, tour[i][0])
    parts.push(dm604Num(mx, my, String(i + 1), dm604c.orange, 8))
  })
  const xNames = ['x₁', 'x₂', 'x₃'], yNames = ['y₁', 'y₂', 'y₃']
  X.forEach(([x, y], i) => {
    parts.push(dm604Rect(x - 16, y - 16, 32, 32, 9, dm604c.white, 1, dm604c.tealInk, 2.2))
    parts.push(dm604Txt(x, y + 5, xNames[i], 12, dm604c.ink, 'middle', '700'))
  })
  Y.forEach(([x, y], i) => {
    parts.push(dm604Rect(x - 16, y - 16, 32, 32, 9, dm604c.white, 1, dm604c.tealInk, 2.2))
    parts.push(dm604Txt(x, y + 5, yNames[i], 12, dm604c.ink, 'middle', '700'))
  })
  parts.push(dm604Txt(206, 316, 'every degree 3 clears 6/2 = 3 ✓', 9, dm604c.green, 'middle', '700'))
  // right panel — C6
  parts.push(dm604Rect(394, 34, 340, 290, 10, dm604c.white, 0.9, dm604c.sep, 1.6))
  parts.push(dm604Txt(564, 54, 'C6 — EVERY DEGREE 2, n = 6', 10, dm604c.tealInk, 'middle', '700'))
  const cx = 564, cy = 198, R = 94
  const hexRing = (a: number): [number, number] => {
    const rad = (a * Math.PI) / 180
    return [cx + R * Math.cos(rad), cy - R * Math.sin(rad)]
  }
  const H: Array<[number, number]> = [hexRing(90), hexRing(30), hexRing(-30), hexRing(-90), hexRing(-150), hexRing(150)]
  for (let i = 0; i < 6; i++) {
    const [x1, y1] = H[i], [x2, y2] = H[(i + 1) % 6]
    parts.push(dm604Line(x1, y1, x2, y2, dm604c.green, 2.4))
    parts.push(dm604Num((x1 + x2) / 2, (y1 + y2) / 2, String(i + 1), dm604c.orange, 8))
  }
  H.forEach(([x, y], i) => {
    parts.push(dm604Rect(x - 14, y - 14, 28, 28, 8, dm604c.white, 1, dm604c.tealInk, 2.2))
    parts.push(dm604Txt(x, y + 4.5, 'v' + (i + 1), 10.5, dm604c.ink, 'middle', '700'))
  })
  parts.push(dm604Txt(564, 316, 'every degree 2 sits below 3 — Dirac fails', 9, dm604c.red, 'middle', '700'))
  // badges
  parts.push(dm604Badge(206, 348, 'DIRAC APPLIES → A HAMILTON CIRCUIT EXISTS', dm604c.panel, dm604c.green, dm604c.green, 8.5))
  parts.push(dm604Badge(572, 348, 'DIRAC SILENT — YET THE RING IS A CIRCUIT', dm604c.panel2, dm604c.amber, dm604c.amber, 8.5))
  // strip
  parts.push(dm604Rect(26, 372, 708, 46, 8, dm604c.panel2, 0.9, dm604c.amber, 1.8))
  parts.push(dm604Txt(380, 392, 'the check, walked twice: K(3, 3) has n = 6 and every degree 3 clears the bound — Dirac applies, and x1-y1-x2-y2-x3-y3-x1 is the certified circuit', 9.5, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(380, 410, 'C6 has every degree 2 below the bound of 3 — Dirac is silent — yet the ring v1-v2-v3-v4-v5-v6-v1 IS a Hamilton circuit: the bound is sufficient, never necessary, and its failure decides nothing', 9.5, dm604c.tealInk, 'middle'))
  return dm604Svg(760, 430, 'The Dirac check walked twice: K(3,3) passes the bound with a Hamilton circuit traced, C6 fails the bound yet is its own Hamilton circuit', 'Left panel: the complete bipartite graph K(3,3) with parts x one, x two, x three and y one, y two, y three, all nine cross edges drawn, and numbered chips one to six tracing the circuit x one, y one, x two, y two, x three, y three, back to x one; every degree is three, which clears the bound six over two. Right panel: the hexagon v one to v six with its six ring edges numbered one to six; every degree is two, below the bound of three, yet the ring is itself a Hamilton circuit. A strip states sufficiency, not necessity.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 6.4 — connectivity and the two great   */
/* walk questions: Euler's edges, Hamilton's vertices                 */
/* ------------------------------------------------------------------ */
export const lessonDm604: Lesson = {
  id: 'dm-connectivity-euler-and-hamilton',
  number: '6.4',
  title: 'Connectivity, Euler and Hamilton',
  concepts: [
    'paths, circuits, connectivity',
    'cut vertices and bridges',
    'Euler circuits and paths — the even-degree law',
    'Hamilton circuits',
    "Dirac's theorem",
    'the Königsberg verdict',
  ],
  objectives: [
    'Define paths, circuits and connected graphs as walks without repetition, identify cut vertices and bridges on the path register P5, and price the removal census with vertex connectivity, κ(K5) = 4 and κ(path) = 1.',
    'Tell the Königsberg story once — four lands, seven bridges, degrees 3, 5, 3, 3 summing 14 = 2 × 7 — and derive Euler’s verdict honestly: four odd vertices force no circuit and no path.',
    'State and prove the even-degree law for Euler circuits and the 0-or-2 law for Euler paths, then trace a full Euler circuit on K5 edge by edge and an Euler path on the envelope from A to C.',
    'Define Hamilton circuits as visits through every vertex exactly once, run the envelope’s negative verdict slowly — E touches only A and C, and D-B is not an edge — and exhibit the square’s 4-circuit on four of the five vertices.',
    "State Dirac's theorem with its maximal-path proof idea, check the envelope against the n/2 = 2.5 bound and its failure at B and D, and name Ore's generalization and the Gray-code register.",
    'Contrast the two traversals — Euler asks about edges and is settled by a polynomial degree census, Hamilton asks about vertices and is NP-complete — and read the GATE CS exam costumes that price the split.',
  ],
  prerequisites: [
    'dm-graphs-and-their-vocabulary',
    'dm-representation-and-isomorphism',
    'dm-properties-and-closures',
  ],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the lesson gate                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Chapter 6 has spent three lessons building the warehouse. Lesson 6.1 named the objects — vertices, edges, degrees — and proved the one law every graph obeys, the handshake lemma. Lesson 6.2 stored the objects as matrices and lists and asked when two drawings are the same object. Lesson 6.3 split the world into two camps and matched them through Hall’s theorem. This lesson opens the warehouse doors and asks the questions the objects were built for: can you WALK it? Three questions, one register apart. Is the graph CONNECTED — does a path join every pair of vertices, and if so, what holds it together when things are deleted? Can you traverse every EDGE exactly once and come home — Euler’s question, the bridges of Königsberg, the question that created the entire subject in 1736? Can you visit every VERTEX exactly once and come home — Hamilton’s question, the icosian game, the question that refuses to be answered the same way? The three questions look nearly interchangeable. They are not, and the whole lesson is the study of how differently they behave — one settled by a three-second census, one silent to this day.',
    },
    {
      kind: 'para',
      text: 'Every number in the plan was pinned by the chapter’s engine before a word of this prose existed — the discipline that keeps claims honest. First, connectivity itself: paths and circuits defined as walks without repetition, the CUT VERTEX and the BRIDGE isolated on the path register P5 — removing the middle vertex C leaves 2 components — and the removal census priced with vertex connectivity, κ(K5) = 4 and κ(path) = 1. Second, Königsberg: four lands, seven bridges, the multigraph with degrees 3, 5, 3, 3 summing 14 = 2 × 7, and Euler’s verdict — FOUR odd vertices, two more than the law allows, so no Euler circuit and no Euler path. Third, the law behind the verdict: a connected multigraph has an Euler circuit exactly when every degree is even, and an Euler path exactly when the odd count is 0 or 2 — witnessed by K5, whose degrees 4, 4, 4, 4, 4 carry a full circuit, and by the envelope graph — the square A-B-C-D-A plus the crease A-E-C — whose exactly two odd vertices A and C carry a path but no circuit. Fourth, Hamilton: the same envelope refuses a Hamilton circuit — E touches only A and C, and D-B is not an edge — while the square A-B-C-D-A alone runs a 4-circuit on four of the five vertices. Fifth, Dirac’s bound: a simple graph on n ≥ 3 vertices with every degree at least n/2 has a Hamilton circuit, and the envelope fails the bound at B and D, degree 2 below 2.5. Sixth, the exam shape and the arc to come.',
    },
    {
      kind: 'para',
      text: 'Two habits carry you through, and both are the chapter’s standing discipline. REGISTERS BEFORE LAWS: every definition lands on a small named graph — the path P5, the multigraph of Königsberg, K5, the envelope — and every law is checked on the register before it is believed. COUNT BEFORE YOU WALK: the great discovery of this lesson is that you can answer the first two walking questions by CENSUS — counting degrees — without taking a single step. Euler’s question collapses entirely to a degree count, and the reason Hamilton’s question does not is the deepest thing in the chapter. The CS shelf is the standing customer again: Data Structures owns the traversals and their linear-time engines, Algorithms owns the complexity story that splits the two questions apart, and Operations Research takes the weighted world at 6.6. Set out with the vocabulary of 6.1 warm — vertex, edge, degree, multigraph, the handshake lemma — because every theorem below is a census of exactly those objects.',
    },
    /* -------------------------------------------------------------- */
    /* 1. CONNECTED, AND WHAT SEPARATES                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Connected, and What Separates' },
    {
      kind: 'para',
      text: 'The first question is older than the vocabulary. Lesson 6.2 defined a WALK as an alternating sequence of vertices and edges — $v_0, e_1, v_1, e_2, v_2, \\ldots, e_k, v_k$ — each edge joining its two neighbours in the sequence; the squared adjacency matrix counted the 2-walks of the friendship register. A walk may wander, revisit and repeat. The two disciplined refinements this lesson needs are the PATH — a walk that repeats NO vertex, and hence no edge either — and the CIRCUIT — a walk that returns to its own start, $v_0 = v_k$, with no other repetition. Repetition is the entire distinction: a path is a walk with a perfect memory, a circuit is a closed walk with one, and every question ahead is a question about whether a walk of one flavour or the other exists with an extra demand attached — every edge, or every vertex.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Walk, path, circuit',
      text: 'A WALK of length $k$ from $u$ to $v$ is an alternating sequence $v_0, e_1, v_1, \\ldots, e_k, v_k$ of vertices and edges with each edge $e_i$ joining $v_{i-1}$ to $v_i$, $v_0 = u$ and $v_k = v$. A PATH is a walk in which no VERTEX repeats — and therefore no edge repeats either. A CIRCUIT is a walk with $v_0 = v_k$ and no other repetition of vertex or edge — a closed path. Thus a path never crosses itself, a circuit closes exactly once, and both are refinements of the walk: drop the repetition discipline and you are merely wandering, which no theorem in this lesson will reward.',
    },
    {
      kind: 'para',
      text: 'Connectedness is defined by the path, not the picture. A graph is CONNECTED when every pair of distinct vertices is joined by a path — and the definition deserves its second clause read aloud: the path IS the certificate, a finite list of edges you could actually walk. On the path register $P_5$ — the path A-B-C-D-E on vertices $A$, $B$, $C$, $D$, $E$ — any two vertices are joined by the sub-path between them; $A$ reaches $E$ by the whole line. On 6.2’s pinned non-isomorphic pair the invariant WAS connectivity: $C_6$ is one piece, $C_3 + C_3$ is two, with the same degree sequence 2, 2, 2, 2, 2, 2 — no path runs from one triangle to the other, because no edge joins the pieces. The pieces deserve their own name: a COMPONENT is a maximal connected subgraph, and every graph falls into components the way an archipelago falls into islands. The exam register asks the reverse question — how much can you delete before the islands separate? — and that census is the work of the next paragraph.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Connected graph, component',
      text: 'A graph $G$ is CONNECTED when every pair of distinct vertices of $G$ is joined by a path in $G$. A COMPONENT of $G$ is a maximal connected subgraph — connected itself, and contained in no larger connected subgraph of $G$. Thus one component means connected; two or more components mean the register is disconnected, with no path from one island to another, however many edges each island carries. Connectivity is an isomorphism invariant (6.2’s witness: $C_6$ against $C_3 + C_3$, same degrees, different component counts), and every traversal theorem in this lesson demands it as a hypothesis — a walk cannot leap between components, because a walk is made of edges.',
    },
    {
      kind: 'para',
      text: 'Now measure the fragility. Take the path register $P_5$ = the path A-B-C-D-E — five vertices, four edges, degrees 1, 2, 2, 2, 1 with sum 8 = 2 × 4. Delete the middle vertex $C$ — and its two edges BC, CD with it. What remains: the vertices $A$, $B$, $D$, $E$ with the edges AB, DE — TWO components, {A, B} and {D, E}, and no path from one to the other, because every such path once ran through $C$. That is the load-bearing signature: a vertex whose removal increases the number of components is a CUT VERTEX, and an edge whose removal does the same is a BRIDGE. The engine pinned the census exactly — removing $C$ from $P_5$ leaves 2 components — and the completion is honest: $B$ and $D$ are cut vertices too (removing $B$ strands $A$ alone against the rest), because EVERY interior vertex of a path is a cut vertex, and every interior edge is a bridge. Figure F1 draws the whole census — the pinned witness $C$, its two interior bridges BC and CD highlighted, and the removal panel showing the two components the deletion leaves.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Cut vertex, bridge',
      text: 'A CUT VERTEX of a connected graph $G$ is a vertex $v$ such that $G - v$ has more components than $G$; a BRIDGE (cut edge) is an edge $e$ such that $G - e$ has more components than $G$ — the edge is deleted alone, its endpoints staying. Thus a cut vertex is a load-bearing vertex and a bridge a load-bearing edge: delete one and the register falls into pieces that were joined only through it. On $P_5$: removing the middle $C$ leaves the 2 components {A, B} and {D, E} — $C$ is the pinned cut-vertex witness — and the interior edges BC, CD are bridges; the honest completion is that every edge of $P_5$ is a bridge, for a path owns no cycle to catch any edge.',
    },
    {
      kind: 'figure',
      caption: 'The path P5 and its removal panel. Left — the register A-B-C-D-E with the middle vertex C marked as THE cut vertex and the two interior edges BC, CD highlighted as bridges; every degree is labelled (1, 2, 2, 2, 1). Right — the removal panel: P5 minus C leaves the 2 components {A, B} and {D, E}, with C a ghost and no path between the pieces. The strip prices the census: 2 components after deleting C; every edge of P5 is a bridge; κ(K5) = 4 against κ(path) = 1.',
      svg: dm604F1(
        'The path P5 with its cut vertex C, its bridges, and the removal panel showing two components',
        'Left panel: five lettered chips A to E in a horizontal line, joined by four edges — AB and DE in green, the interior BC and CD in thick orange labelled BRIDGE. The middle chip C is red with a tag reading THE CUT VERTEX. Degree labels read deg 1, deg 2, deg 2, deg 2, deg 1. Right panel: the removal panel — component one holds A and B joined by the surviving edge AB; component two holds D and E joined by DE; between them a dashed ghost circle marks C as deleted. A strip notes that removing C leaves 2 components, every edge of the path is a bridge, and the connectivity prices are kappa of K5 equal to four and kappa of a path equal to one.',
      ),
    },
    {
      kind: 'para',
      text: 'The removal census can be priced, and the prices carry Greek names. The VERTEX CONNECTIVITY $\\kappa(G)$ is the fewest vertices whose removal disconnects $G$ or reduces it to the trivial one-vertex register; the EDGE CONNECTIVITY $\\lambda(G)$ is the fewest edges that do the same. Two prices from the engine: $\\kappa(K_5) = 4$ — delete any three vertices of $K_5$ and the survivors are still mutually joined, every pair carrying its edge, so nothing under four removals, which leave the trivial register, can split the complete graph — and $\\kappa(\\text{path}) = 1$, the middle vertex alone sufficing, its removal leaving the pinned 2 components. For the edges, the same census reads $\\lambda(P_5) = 1$ (every edge of the path is a bridge) and $\\lambda(K_5) = 4$ (no edge of $K_5$ is a bridge — each sits on triangles — but deleting the four edges at one vertex isolates it). The standing inequality, Whitney’s bound of 1932, ties the three measurements together: $\\kappa \\le \\lambda \\le \\delta$, where $\\delta$ is the minimum degree — no graph can be harder to disconnect by vertices than by edges than by the degree of its most fragile vertex. $K_5$ reads 4 ≤ 4 ≤ 4; $P_5$ reads 1 ≤ 1 ≤ 1; both ends honest.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The bridge-cycle law',
      text: 'An edge of a graph is a bridge if and only if it lies on no cycle. Thus a bridge is never on a cycle, and every cycle edge is 2-edge-connected — deleting a cycle edge leaves the graph connected, because the rest of the cycle still joins its endpoints by an alternative route. The law partitions the edge set of every connected graph into the bridges, which hold pieces together alone, and the cycle edges, which survive their own deletion. On $P_5$: no cycle catches any edge, so all four edges are bridges — the tree signature. On the envelope: the square edges lie on A-B-C-D-A and the crease edges on A-E-C-D-A, so no edge is a bridge at all. The proof below is two contradictions of two lines each — the shortest theorem of the chapter.',
    },
    {
      kind: 'derivation',
      title: 'The bridge-cycle law, proved — two directions, two lines each',
      statement: 'Claim: an edge $e = \\{u, v\\}$ of a connected graph is a bridge exactly when no cycle of the graph contains $e$. Both directions run by contradiction, and each is two lines of honest work.',
      steps: [
        {
          label: 'Direction 1 — a bridge lies on no cycle',
          formula: 'e \\text{ a bridge}, \\quad \\text{suppose } e \\text{ lies on a cycle } C',
          explanation: 'Delete $e$: any walk that had used $e$ can reroute along the OTHER arc of $C$ between $u$ and $v$, so every pair of vertices stays joined and $G - e$ is connected — contradicting that $e$ was a bridge. Two lines: bridge, cycle, reroute, still connected.',
        },
        {
          label: 'Direction 2 — an edge on no cycle is a bridge',
          formula: 'e \\text{ on no cycle}, \\quad \\text{suppose } G - e \\text{ is still connected}',
          explanation: 'Then $G - e$ contains a path from $u$ to $v$ avoiding $e$; that path together with $e$ itself closes a cycle through $e$ — contradicting the assumption that $e$ lay on no cycle.',
        },
        {
          label: 'The equivalence, assembled',
          formula: 'e \\text{ is a bridge} \\iff e \\text{ lies on no cycle}',
          explanation: 'Both directions are proved, so the two failure modes coincide: bridging and cycle-freeness are the same property of an edge, read from two sides. This is the engine’s pinned law: a bridge is never on a cycle, and every cycle edge is 2-edge-connected.',
        },
      ],
      result: 'Thus the edge set splits cleanly: cycle edges survive their own deletion (the rest of the cycle reroutes), while bridges — like all four edges of $P_5$, and unlike any edge of the envelope — hold the graph together alone.',
    },
    /* -------------------------------------------------------------- */
    /* 2. KÖNIGSBERG, 1736                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Königsberg, 1736' },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Königsberg, 1736 — the story, told once',
      text: 'The city of Königsberg sat on the river Pregel, whose branches split the town into four lands — the north bank, the island of Kneiphof, the south bank, and the sandbank called the Lomse — joined by SEVEN bridges. The citizens asked the Sunday question: can a walker cross every bridge exactly once and return home? The puzzle reached Leonhard Euler by letter — the 1735 correspondence that carried the citizens’ question to St Petersburg — and his answer, published in 1736 as the Solutio problematis ad geometriam situs pertinentis, founded graph theory by refusing to walk at all: Euler counted. The verdict: no such walk exists — not merely hard to find, but IMPOSSIBLE — and the counting argument he used, parity at the lands, is the first theorem of the subject. This is the chapter’s one telling of the story, every number engine-verified: four lands, seven bridges, degrees 3, 5, 3, 3, and a refusal.',
    },
    {
      kind: 'para',
      text: 'Euler’s first move is the modelling move, and it is worth watching because it created the entire register this book works in. The Sunday walk, he saw, does not depend on the length of the bridges, the width of the river, or the streets of the town — only on WHICH lands are joined to WHICH, and how many bridges each joining uses. So: the lands become VERTICES, the bridges become EDGES, and the city becomes a graph. The register is honestly a MULTIGRAPH, because two distinct bridges join the same pair of lands — the parallel-edge lift that lesson 6.1 registered when the vocabulary was first pinned — and parallel edges count separately in every degree. The four lands: the north bank, the island of Kneiphof, the south bank, the Lomse. The seven bridges, drawn in Figure F2 with the map beside the abstraction: two join north bank to island, two join south bank to island, one joins north bank to Lomse, one the island to Lomse, one south bank to Lomse. Every bridge is a real crossing; every crossing is an edge; the walk question is now a question about a multigraph on four vertices and seven edges.',
    },
    {
      kind: 'figure',
      caption: 'Königsberg, 1736. Left — the city: the river Pregel tinted, the four lands as paper shapes (north bank, Kneiphof island, south bank, the Lomse), and the seven bridges numbered 1..7 in orange. Right — the multigraph abstraction: lands as vertices N, I, S, L with degrees 3, 5, 3, 3 labelled, the parallel pairs drawn as curved double edges (N–I twice, S–I twice), the census sum 14 = 2 × 7, and the verdict badge: NO Euler circuit, NO Euler path — four odd vertices is two too many.',
      svg: dm604F2(
        'The Königsberg register: the four-land city map beside its multigraph, degrees 3, 5, 3, 3',
        'Left panel: a water-tinted city map. Four land shapes in paper colour — a north bank labelled with three bridge-ends, a central island Kneiphof labelled with five, a south bank with three, and a right-hand sandbank called the Lomse with three. Seven orange bridge segments cross the water, each numbered one to seven. Right panel: the multigraph — four vertex chips N, I, S, L, all red, with degrees three, five, three, three; two curved parallel edges join N to I, two curved parallel edges join S to I, and single edges join N to L, I to L and S to L. The census lists degrees three, five, three, three with sum fourteen equals two times seven, notes the parallel pairs, and stamps the verdict: no Euler circuit, no Euler path.',
      ),
    },
    {
      kind: 'para',
      text: 'Run the census. Count the bridge-ends landing on each land: the north bank carries three, the island of Kneiphof carries five, the south bank carries three, the Lomse carries three — so the four degrees are 3, 5, 3, 3. The handshake audit from 6.1 still prices the multigraph honestly — every bridge pays one end to each of its two banks, so the degree sum is $3 + 5 + 3 + 3 = 14 = 2 \\times 7$, exactly twice the bridge count. Now count the odd degrees, the census this whole lesson runs on: ALL FOUR lands are odd — 3, 5, 3, 3 — and four is an even number, so 6.1’s odd-vertex corollary is satisfied: the register itself is perfectly legal, the parity of its degree sum holds. Nothing about the GRAPH is impossible. What is about to fail is the WALK — and that is the discovery of 1736: the walk question has its own parity law, stricter than the graph’s.',
    },
    {
      kind: 'table',
      caption: 'The Königsberg census — four lands, seven bridges, every row of the walk’s law checked',
      head: ['The land', 'Bridge-ends at it', 'Degree', 'Parity', 'What the walk demands'],
      rows: [
        ['North bank', '3', '3', 'odd', 'even — refused'],
        ['Kneiphof island', '5', '5', 'odd', 'even — refused'],
        ['South bank', '3', '3', 'odd', 'even — refused'],
        ['The Lomse', '3', '3', 'odd', 'even — refused'],
        ['The four lands', '14 = 2 × 7', '3, 5, 3, 3', 'FOUR odd', '0 or 2 allowed — refused'],
      ],
    },
    {
      kind: 'para',
      text: 'Here is the entry-exit argument, run slowly, because it is the proof of everything that follows. Write any candidate walk as a sequence of bridge-crossings, and watch ONE land — say a land where $d$ bridge-ends land. Each time the walk passes THROUGH that land, it burns one bridge-end arriving and one bridge-end leaving: two ends per visit. A land the walk passes through $k$ times therefore consumes $2k$ of its bridge-ends — an EVEN number. So every land that is not the walk’s start or its end must have an even number of its bridge-ends consumed; if the walk uses every bridge exactly once, that means every intermediate land must have EVEN degree. The start (when it differs from the end) burns one unmatched end departing without arriving, and the end burns one arriving without departing — so exactly the two door-ends may carry odd degree, and nobody else. A circuit — start equals end — allows no odd degree anywhere: every land is entered exactly as often as it is left. Figure F3 draws the trap on a degree-3 land: two of the three ends pair into a visit, and the third end has no partner.',
    },
    {
      kind: 'figure',
      caption: 'The entry-exit parity panel. Left — a land of degree 3: one visit consumes two bridge-ends (ENTER one end, EXIT one end), and the THIRD END is the trap — it has no partner, since a land visited k times spends 2k ends, an even number, and degree 3 is odd. Right — the verdict ladder: 0 odd → Euler circuit; exactly 2 odd → Euler path between the odd pair; 4 or more odd → nothing, with Königsberg (3, 5, 3, 3 — FOUR odd), K5 (4, 4, 4, 4, 4 — zero odd) and the envelope (3, 2, 3, 2, 2 — TWO odd) as the three pinned registers on the ladder.',
      svg: dm604F3(
        'The entry-exit parity argument: a degree-3 land whose third bridge-end can never pair off',
        'Left panel: a land chip labelled THE LAND, degree three, with three orange stubs radiating — one to the upper left, one to the lower left, one to the right. Teal arrows mark an ENTER along the first stub and an EXIT along the second, each consuming one end; the third stub on the right is red with a dashed ring and the label THE THIRD END — no partner. Text lines state that one visit consumes two ends and a land visited k times spends an even number. Right panel: the verdict ladder — six rows reading: zero odd gives an Euler circuit with start equal to end; exactly two odd gives an Euler path whose odd two are its ends; four or more odd gives no circuit and no path; Koenigsberg three five three three gives nothing; K5 four four four four four gives a circuit; the envelope three two three two two gives a path from A to C.',
      ),
    },
    {
      kind: 'para',
      text: 'Now read the verdict. Königsberg’s census is 3, 5, 3, 3 — FOUR odd lands. A circuit demands zero odd; a path demands exactly two. Four is neither, so the Sunday walk is impossible in both forms: no route crosses every bridge exactly once and returns, and none crosses every bridge exactly once without returning. This is the first impossibility theorem in the history of the subject — not “we have not found the walk yet”, but “no such walk exists, and here is a three-second census that proves it”. Euler extracted the general law from the argument, and the law is the subject’s first theorem pair: a connected multigraph has an Euler circuit if and only if every degree is even, and an Euler path if and only if the odd count is exactly 0 or exactly 2. The derivation below proves both halves honestly — necessity is the entry-exit count you just watched, and sufficiency is a splicing argument that builds the walk instead of merely permitting it.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Euler’s theorem — the even-degree law, both sides',
      text: '(1) CIRCUIT: a connected multigraph has an Euler circuit — a closed walk using every edge exactly once — if and only if every vertex has even degree. (2) PATH: a connected multigraph has an Euler path — a walk using every edge exactly once — if and only if it has exactly 0 or exactly 2 vertices of odd degree; with 0 the path is already a circuit, and with 2 the walk must start at one odd vertex and end at the other. Thus the entire question is a CENSUS: check connectedness, count the odd degrees, read the verdict. Königsberg’s four odd lands (3, 5, 3, 3) earn the historic refusal; K5’s 4, 4, 4, 4, 4 earns a full circuit; the envelope’s exactly two odd vertices earn an open path from A to C.',
    },
    {
      kind: 'derivation',
      title: 'The even-degree law, proved — entry-exit for necessity, splicing for sufficiency',
      statement: 'Claim: for a connected multigraph, an Euler circuit exists iff every degree is even, and an Euler path exists iff the odd count is 0 or 2. Necessity is the counting Königsberg refused by; sufficiency builds the walk by hand, splicing circuits until every edge is used.',
      steps: [
        {
          label: 'Necessity for circuits — the entry-exit count',
          formula: '\\text{each visit to } v \\text{ consumes 2 ends} \\;\\Rightarrow\\; \\deg(v) \\text{ even}',
          explanation: 'An Euler circuit enters and leaves every vertex equally often, pairing off the edges at $v$ into arrival-departure pairs — so $\\deg(v)$ is even for every vertex. The walk uses every edge exactly once, so there is no unpaired end anywhere: the census must read all even.',
        },
        {
          label: 'Sufficiency — walk until stuck, then splice (outlined honestly)',
          formula: '\\text{stuck only at the start} \\rightarrow \\text{a closed circuit}; \\quad \\text{splice; repeat}',
          explanation: 'Start walking from any vertex, never repeating an edge; parity lets you get stuck only at the start (entering any other vertex leaves you an unused exit), so the maximal walk closes into a circuit. If edges remain, some vertex of the circuit touches an unused edge — walk a new circuit from there and splice it in at that vertex. Finitely many edges, finitely many splices: the process ends with every edge used, an Euler circuit.',
        },
        {
          label: 'The 0-or-2 law from the circuit law',
          formula: '\\text{add edge } e_0 = \\{x, y\\} \\text{ between the two odd vertices}',
          explanation: 'With exactly two odd vertices $x$ and $y$, add a temporary edge between them: every degree is now even, and the register stays connected, so the circuit law yields an Euler circuit — which uses $e_0$ exactly once. Deleting $e_0$ from that circuit leaves a walk using every ORIGINAL edge exactly once, running from $x$ to $y$: an Euler path. Conversely, the entry-exit count shows any Euler path’s endpoints must be exactly the odd pair — the two directions close the equivalence.',
        },
      ],
      result: 'Thus the census is complete and decisive: 0 odd gives a circuit, exactly 2 gives a path between the odd pair, and 4 or more — Königsberg’s four — gives nothing at all. Count first; walk second.',
    },
    {
      kind: 'para',
      text: 'Price what the theorem buys, because the price is the deepest fact in the chapter. The Euler question — does a walk use every edge once? — is answered by a CENSUS: list the degrees, count the odd ones, check connectedness. That is polynomial work, a single pass over the degree list; and finding an actual walk is no harder — Hierholzer’s algorithm builds one in time linear in the edges, and the CS shelf’s Data Structures course stores it. This is why Euler’s question is EASY — not by luck, but because a small local measurement (the degree at each vertex) completely controls a global walking property. Hold that thought against the lesson’s second half, where the analogous question about vertices has no census at all: no degree count decides Hamilton’s question, and the difference between the two traversals is the difference between a solved subject and an open one.',
    },
    /* -------------------------------------------------------------- */
    /* 3. EULER CIRCUITS AND PATHS AT WORK                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Euler Circuits and Paths at Work' },
    {
      kind: 'para',
      text: 'From the historic refusal to the positive registers — the law grants YES answers too, and the first witness is the complete graph. $K_5$, the family member 6.1 censused at ten edges, is 4-REGULAR: every vertex touches the other four, so the degree census reads 4, 4, 4, 4, 4 — every degree even — and the register is connected, as connected as graphs get: every pair of vertices is joined by a one-edge path. The circuit side of Euler’s law applies at once: an Euler circuit EXISTS, and the theorem promises it without walking a step. The handshake audit prices the register before the walk: degree sum $5 \\times 4 = 20 = 2 \\times 10$, exactly twice the edge count, as the lemma of 6.1 demands. What the census cannot do is hand you the ORDER of the steps — that is the work of the next paragraph, and it is shorter than you fear.',
    },
    {
      kind: 'para',
      text: 'Here is the circuit, written edge by edge. Start at $A$ and run the rim: $A \\to B \\to C \\to D \\to E \\to A$ — five edges, AB, BC, CD, DE, EA, each used once, the walk already home. Then cross the chords: $A \\to C \\to E \\to B \\to D \\to A$ — five more, AC, CE, EB, BD, DA, and the walk closes where it began. Ten steps, ten edges, start $=$ end $=$ $A$: the full circuit reads A-B-C-D-E-A-C-E-B-D-A. The audit is honest and worth running: $K_5$ owns exactly the ten pairs AB, AC, AD, AE, BC, BD, BE, CD, CE, DE, and each appears exactly once in the step list — AD arrives as D-A, AE as E-A, BE as E-B — with no repetition and no refusal. Figure F4 numbers the ten steps on the drawing: five around the rim, five across the chords, and the START = END = A badge on the vertex where the walk lives.',
    },
    {
      kind: 'figure',
      caption: 'K5 with an Euler circuit traced. Left — the complete graph on A, B, C, D, E with every edge drawn, the ten circuit steps numbered 1..10: the rim AB, BC, CD, DE, EA (steps 1..5), then the chords AC, CE, EB, BD, DA (steps 6..10). Right — the circuit written out: A → B → C → D → E → A → C → E → B → D → A, the degrees 4, 4, 4, 4, 4 all even, the handshake audit 5 × 4 = 20 = 2 × 10, and the verdict badge: EULER CIRCUIT EXISTS.',
      svg: dm604F4(
        'K5 with its Euler circuit traced: the ten edges numbered along the walk A-B-C-D-E-A-C-E-B-D-A',
        'Left panel: the complete graph K5 drawn as five lettered chips on a ring — A at top, then B, C, D, E clockwise — with all ten edges drawn green, ring edges thicker than chords. Ten numbered orange chips sit at edge midpoints: one on AB, two on BC, three on CD, four on DE, five on EA, six on AC, seven on CE, eight on EB, nine on BD, ten on DA. A badge reads start equals end equals A. Right panel: the circuit written out in two lines, the ten steps listed, the degrees four four four four four all even, the handshake audit twenty equals two times ten, and a verdict badge: Euler circuit exists.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration — the K5 circuit audited, edge by edge',
      steps: [
        'Take the rim first: AB, BC, CD, DE, EA — five edges, all distinct, the walk home at A after five steps with five edges still unused.',
        'Now, the chords: AC, CE, EB, BD, DA — five more, all distinct, the walk closing at A after ten steps.',
        'Check against the census: the ten pairs of K5 are AB, AC, AD, AE, BC, BD, BE, CD, CE, DE — each appears exactly once in the step list (AD as D-A, AE as E-A, BE as E-B), with no repetition and no leftover.',
        'So, the audit closes: 10 edges used of 10 available, start A, end A, no edge repeated — an Euler circuit delivered, not merely promised by the census.',
      ],
      answer: 'The circuit A-B-C-D-E-A-C-E-B-D-A uses all ten edges of K5 exactly once and returns to A — the 0-odd census (degrees 4, 4, 4, 4, 4) honoured in ten visible steps.',
    },
    {
      kind: 'para',
      text: 'The second witness is new to this lesson, and the whole second half audits it — the ENVELOPE graph. Take the square A-B-C-D-A and add the crease A-E-C: a fifth vertex $E$ set inside the square, joined to the two opposite corners $A$ and $C$. Drawn — square with a crease through the middle — it is the back of an envelope, and the register is five vertices with six edges: the square’s AB, BC, CD, DA plus the crease’s AE, EC. Run the census: $A$ carries AB, DA, AE — degree 3; $B$ carries AB, BC — 2; $C$ carries BC, CD, CE — 3; $D$ carries CD, DA — 2; $E$ carries AE, EC — 2. The sum is $3 + 2 + 3 + 2 + 2 = 12 = 2 \\times 6$, the handshake audit clean. And the odd count is exactly TWO — $A$ and $C$, both degree 3 — so the path side of the law applies: an Euler path exists from $A$ to $C$, and no circuit (a circuit would need zero odd).',
    },
    {
      kind: 'para',
      text: 'Trace it. The walk A-B-C-D-A-E-C runs around the square first — AB, BC, CD, DA — then up the crease — AE, EC — using all six edges exactly once, from the odd vertex $A$ to the odd vertex $C$. And the door-ends are forced by parity, not preference: EVERY Euler path of this register must start at one of the two odd vertices and end at the other, because the even vertices $B$, $D$ and $E$ are pass-through lands — the entry-exit argument pairs off all their edge-ends, so a walk that tried to start at $B$ would leave one of $B$’s ends unpaired with no way home. This is the theorem working twice at once: the census says YES a path exists, and the same census says WHERE the path must begin and end. Figure F5 numbers the six steps on the envelope, with the two odd vertices marked red — the door-ends the law pinned before anyone walked.',
    },
    {
      kind: 'figure',
      caption: 'The envelope graph with its Euler path traced. Left — the square A-B-C-D-A plus the crease A-E-C: the six steps numbered 1..6 along A-B-C-D-A-E-C, the two odd vertices A and C marked red (both degree 3), the even vertices B, D, E green (degree 2), with START: A and END: C badged. Right — the census: V = {A, B, C, D, E}, E = {AB, BC, CD, DA, AE, EC}, degrees 3, 2, 3, 2, 2 summing 12 = 2 × 6, exactly two odd — the verdict badge: EULER PATH A → C, NO CIRCUIT.',
      svg: dm604F5(
        'The envelope graph: square plus crease, two odd vertices, the Euler path from A to C traced in six steps',
        'Left panel: the envelope — a square with A bottom-left, B bottom-right, C top-right, D top-left, and E in the centre joined by an orange crease to A and to C. Six numbered orange chips trace the path: one on AB, two on BC, three on CD, four on DA, five on AE, six on EC. A and C are red chips with degree three; B, D and E are green chips with degree two. Badges read start A, odd and end C, odd. Right panel: the census — the vertex set, the edge set, the degrees three, two, three, two, two with sum twelve equals two times six, exactly two odd vertices A and C, the verdict badge an Euler path from A to C and no circuit, and the traced walk written out.',
      ),
    },
    {
      kind: 'para',
      text: 'The theorem says a walk exists; the exam and the engineer want the walk itself. The named hand method is FLEURY’S RULE, and its whole content is caution: walk freely, but never cross a BRIDGE of the unused part unless no other choice remains — because burning a bridge early can strand the edges on the far side, leaving them unreachable for the rest of the walk. The cautious walker is never stranded: as long as unused edges remain connected to the current vertex, there is always a safe crossing, and when the census was honest the process ends with every edge used. Fleury is the exam-safe method — slow, deliberate, never wrong. The industrial versions belong to the CS shelf: HIERHOLZER’S algorithm (1871) builds Euler circuits by splicing — exactly the sufficiency argument of the derivation, mechanized — in time LINEAR in the edges, and Data Structures stores it; Algorithms prices it. So Euler’s question is doubly easy: existence is a census, construction is linear, and both are taught one shelf over.',
    },
    {
      kind: 'algorithm',
      title: 'Fleury’s rule — build an Euler circuit cautiously',
      lines: [
        { code: 'start at any vertex v (if exactly two are odd, start at one of them)', note: 'the two odd vertices are the only possible door-ends of an open walk' },
        { code: 'from the current vertex, list the unused incident edges', note: 'the walk may never repeat an edge — used edges are dead' },
        { code: 'cross any unused edge that is NOT a bridge of the unused part', note: 'burning a bridge early can strand the far side forever' },
        { code: 'if every unused edge here is a bridge, cross one anyway', note: 'at the end of the walk there is no choice left to protect' },
        { code: 'mark the crossed edge used; move; repeat until no edges remain', note: 'each pass consumes one edge — the loop runs |E| times and ends' },
      ],
      note: 'Why the caution works: crossing a non-bridge never disconnects the unused part, so the walker can always come back for what remains. Fleury is the hand method; the CS shelf stores linear-time engines (Hierholzer, 1871) in Data Structures — the theorem guarantees the walk exists, the algorithm finds it.',
    },
    {
      kind: 'para',
      text: 'Where does the question earn its keep? Two registers, both CS-facing, both censused in the table. THE POSTAL ROUTE: a carrier must walk every street of the district — every EDGE — and return to the depot. When the street graph is all-even, an Euler circuit is the route outright; when odd intersections appear (dead-ends and one-way pairs), the ROUTE INSPECTION problem — the Chinese postman problem, Mei-Ko Kwan, 1962 — asks for the least repeated walking, and Operations Research owns the weighted machinery at 6.6 and beyond. THE DE BRUIJN REGISTER: a cyclic bit string in which every length-3 window appears exactly once — 00010111, whose eight cyclic windows are 000, 001, 010, 101, 011, 111, 110, 100 — is exactly an Euler circuit on the de Bruijn graph whose vertices are the 2-bit strings and whose edges are the shifts; the shift-register, coding and sequencing worlds read it. The same law, two costumes: count the degrees, find the walk, close the cycle.',
    },
    {
      kind: 'table',
      caption: 'The two Euler applications, censused',
      head: ['The register', 'The question', 'The Euler machine at work'],
      rows: [
        ['The postal route', 'walk every street at least once, return to the depot', 'all-even street graph → an Euler circuit is the route outright; odd intersections → the route inspection problem (the Chinese postman, Kwan 1962) repeats the least — OR owns the weighted depth'],
        ['The de Bruijn register', 'one cyclic string in which every length-3 window appears exactly once', '00010111 is an Euler circuit on the de Bruijn graph — eight windows, eight edges, one cycle; the shift-register and coding doorstep, stored on the CS shelf'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 4. HAMILTON — ONCE THROUGH EVERY DOOR                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Hamilton — Once Through Every Door' },
    {
      kind: 'para',
      text: 'Turn the question around. Euler’s walker asks to cross every BRIDGE exactly once; the other great question asks to visit every LAND exactly once: a circuit through every VERTEX of the graph, each visited a single time, returning home at the end. That is the HAMILTON CIRCUIT, named after William Rowan Hamilton, whose icosian game — invented around 1857 and marketed as a parlour game — asked the player to tour the twenty vertices of a dodecahedron, stepping along edges, visiting each vertex once. The definitions mirror Euler’s exactly, with one word swapped: a HAMILTON PATH is a path that contains every VERTEX of the graph exactly once; a HAMILTON CIRCUIT is a Hamilton path that closes — the start equals the end. Euler asks every EDGE once and does not care how often a vertex is revisited; Hamilton asks every VERTEX once and does not care how many edges are skipped. That single swap — edge for vertex — changes everything, and this section is the study of how much.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Hamilton path, Hamilton circuit',
      text: 'A HAMILTON PATH in a graph $G$ is a path that contains every vertex of $G$ exactly once — a visit through all the lands, in Hamilton’s costume. A HAMILTON CIRCUIT is a Hamilton path whose final edge returns to the start, making a closed tour through every vertex exactly once. Thus Hamilton demands VERTEX coverage where Euler demands EDGE coverage: the two traversals ask different questions about the same register, and neither implies the other — the envelope owns an Euler path and no Hamilton circuit, while a star-shaped register owns Hamilton paths galore and no Euler anything. Finding one is not censused: see the warn box, then the theorem.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The great confusion — Euler asks edges, Hamilton asks vertices',
      text: 'The one confusion the exam prices every single year. EULER: every EDGE exactly once — the Königsberg bridges, the postal route — decided by the degree census (circuit iff 0 odd; path iff exactly 2 odd; connected, always). HAMILTON: every VERTEX exactly once — the traveller’s tour, the Gray code — with NO degree census deciding it; Dirac’s and Ore’s bounds are sufficient conditions, never refusals. The memory hook that never fails: Euler = Every Edge (both start with E); Hamilton = the tourist visiting every town once. So “an Euler circuit exists” is a three-second count; “a Hamilton circuit exists” is, in general, an open hunt — and a question that hands you degrees and asks about HAMILTON is pricing the confusion itself, not a count.',
    },
    {
      kind: 'para',
      text: 'Here is the honesty the CS shelf demands before any theorem. No degree census decides Hamilton’s question. Witness the split in both directions: the envelope has an Euler path (exactly two odd) yet no Hamilton circuit; $C_5$ has an Euler circuit (all degrees 2, connected) and a Hamilton circuit (the ring itself); a figure-eight register — two squares sharing one vertex — has an Euler circuit and no Hamilton circuit; a star has Hamilton paths by the handful and no Euler anything. What the theory owns instead is hardness and sufficiency. HARDNESS: deciding whether a Hamilton circuit exists is NP-COMPLETE — Karp’s 1972 list — so each candidate tour is verified fast, but the number of candidates grows explosively and no known census shortcuts the search (the P versus NP question, owned by the theory world and priced on the Algorithms shelf). SUFFICIENCY: a family of degree BOUNDS — Dirac’s theorem, Ore’s theorem — that GUARANTEE a Hamilton circuit when the degrees run high enough. The bounds are this section’s second half, and the envelope audits every one of them.',
    },
    {
      kind: 'para',
      text: 'Run the envelope’s negative verdict slowly — this is the engine’s exhaustive result, priced as a proof you can carry to the exam. STEP ONE — E IS PINNED. The vertex $E$ has degree 2: its only edges are EA and EC; it touches only $A$ and $C$. A Hamilton circuit visits every vertex exactly once, so it must arrive at $E$ along one incident edge and depart along another — and exactly two incident edges exist. Therefore E’s circuit-neighbours ARE $A$ and $C$, forced: the circuit must contain the block A-E-C (or its reverse C-E-A), using both crease edges. There is no escape and no alternative — any imagined ordering that skips a crease edge fails to visit $E$ at all, and any that uses an edge $E$ does not own is not a circuit of this register.',
    },
    {
      kind: 'para',
      text: 'STEP TWO — THE CLOSURE DEMANDS D-B. Delete $E$ from the imagined circuit, its two crease edges now spent: what remains must still close the tour — a chain from $A$ to $C$ through $B$ and $D$ using square edges only. The candidates are exactly two: A-B-D-C and A-D-B-C. Read the square’s edge list honestly — AB, BC, CD, DA, four edges, no diagonals — and both candidates demand the edge DB: the first as B-D, the second as D-B. And D-B is not an edge: the register refuses. Both candidates die, no ordering closes, and the verdict is sealed: NO Hamilton circuit on the envelope. The engine checked it exhaustively — every one of the 24 candidate orderings that start at $A$ — and none closes; the two-step argument is the reason, and Figure F6 draws both steps: $E$ pinned between $A$ and $C$ on the left, the missing diagonal marked NOT AN EDGE on the right.',
    },
    {
      kind: 'figure',
      caption: 'The envelope’s Hamilton failure, both steps drawn. Left — STEP 1: E touches only A and C (its two edges drawn red), so any Hamilton circuit must contain the forced block A-E-C — E’s circuit-neighbours are A and C. Right — STEP 2: the closure — deleting E, the tour must still run from A to C through B and D on square edges alone, A-B-D-C or A-D-B-C, and both demand the dashed red diagonal marked D-B: NOT AN EDGE — the verdict badge: NO HAMILTON CIRCUIT. The strip adds the engine’s exhaustive check of all 24 orderings, plus the honest positive: the square A-B-C-D-A alone IS a 4-circuit on four of the five vertices, and Hamilton paths exist.',
      svg: dm604F6(
        'The envelope has no Hamilton circuit: E pinned between A and C, and the missing edge D-B',
        'Left panel: the envelope with square AB, BC, CD, DA in green and the two crease edges AE and EC in thick red; E is a red chip labelled degree two, with the halo note the forced block A-E-C. A badge reads E’s circuit-neighbours are A and C. Right panel: the square A, B, C, D in green with a dashed red diagonal from B to D, crossed out and labelled D-B not an edge; text explains the closure must run A to C through B and D, candidates A-B-D-C or A-D-B-C, both demanding D-B which the register refuses; a badge reads no Hamilton circuit. A strip notes the exhaustive check of all 24 orderings and the honest positive: the square alone is a 4-circuit on four of the five vertices, and Hamilton paths exist, for example D-A-E-C-B.',
      ),
    },
    {
      kind: 'para',
      text: 'The honest positive, priced alongside the refusal — because the exam trades on the gap between them. The square A-B-C-D-A alone IS a circuit through four of the five vertices — a Hamilton cycle of the square subregister, one vertex short of the full demand, with $E$ left standing. And Hamilton PATHS exist on the envelope: D-A-E-C-B walks DA, AE, EC, CB — every edge real — and visits all five vertices exactly once, from $D$ to $B$. What fails is exactly the circuit through all five — the closure, not the coverage: the envelope can be threaded vertex-by-vertex, but the thread cannot be tied into a loop. This path-yes-circuit-no split is the family’s exam signature, and it returns in the quiz and the exercise ladder; notice it is precisely the split Euler’s census could never produce, since for Euler the path question and the circuit question are decided by the same degree count two numbers apart.',
    },
    {
      kind: 'para',
      text: 'What the theory can guarantee is a bound, and the bound carries Dirac’s name. DIRAC’S THEOREM (1952): a simple graph on $n \\ge 3$ vertices in which EVERY vertex has degree at least $n/2$ has a Hamilton circuit. The check is one pass over the degree list — the census habit again, though the conclusion is now only a promise of existence, not an exhibited tour. Run it on the envelope: $n = 5$, so the bound is $n/2 = 2.5$, and since degrees are whole numbers every vertex must reach 3. The census reads A 3 (clears), C 3 (clears) — but B 2 and D 2: the envelope FAILS Dirac at B and D, degree 2 < 2.5, with $E$ sitting at 2 below the line as well. The hypothesis is not met, and Dirac says NOTHING about the envelope. Silence is not refusal — $C_6$, with every degree 2 below its bound of 3, fails Dirac and owns a Hamilton circuit anyway: the ring is one. Here the silence happens to align with the truth (the E-pinning argument proves no circuit exists), but the alignment is luck of the register, not law: a failed Dirac test never decides anything. Figure F7 draws the five degrees against the 2.5 line.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Dirac’s theorem (1952)',
      text: 'If $G$ is a simple graph on $n \\ge 3$ vertices with $\\deg(v) \\ge n/2$ for EVERY vertex $v$, then $G$ has a Hamilton circuit. Thus a single pass over the degree list guarantees a full vertex tour — no exhibit required. The bound is SUFFICIENT, never necessary: the envelope (n = 5, degrees 3, 2, 3, 2, 2) fails it at B and D, degree 2 below 2.5, and truly has no circuit; C6 (degrees all 2, below 3) fails it and owns one — the ring. The proof idea is the maximal-path closing argument of the derivation below: high degree at the endpoints of a longest path forces the path to fold into a cycle.',
    },
    {
      kind: 'derivation',
      title: 'Dirac’s closing argument, outlined honestly',
      statement: 'Claim: if every vertex of a simple graph on $n \\ge 3$ vertices has degree at least $n/2$, a Hamilton circuit exists. The proof folds a longest path into a cycle and then shows the cycle must be everything.',
      steps: [
        {
          label: 'Take a longest path',
          formula: 'P = v_1 v_2 \\cdots v_k \\text{ maximal}',
          explanation: 'Choose a longest path $v_1, v_2, \\ldots, v_k$. Maximality forces every neighbour of $v_1$ and of $v_k$ to lie ON the path — otherwise the path could be extended at an end, contradicting longest.',
        },
        {
          label: 'Count the endpoints’ neighbours',
          formula: 'N(v_1) \\subseteq \\{v_2, \\ldots, v_k\\}, \\quad |N(v_1)| \\ge n/2, \\quad |N(v_k)| \\ge n/2',
          explanation: 'Both endpoints carry at least $n/2$ neighbours each, all among the path’s interior positions — at most $k - 1 \\le n - 1$ positions can hold them.',
        },
        {
          label: 'Pigeonhole — the sets overlap',
          formula: '\\exists\\, i: \\; v_1 \\sim v_{i+1} \\text{ and } v_k \\sim v_i',
          explanation: 'The positions $i$ where $v_1$ is adjacent to $v_{i+1}$ are at least $n/2$ many; the positions where $v_k$ is adjacent to $v_i$ are at least $n/2$ many; among at most $n - 1$ positions, two sets that large must overlap.',
        },
        {
          label: 'Close the cycle',
          formula: 'v_1 v_2 \\cdots v_i v_k v_{k-1} \\cdots v_{i+1} v_1',
          explanation: 'At an overlapping $i$, the edges $v_1$–$v_{i+1}$ and $v_k$–$v_i$ fold the path into a cycle through all $k$ of its vertices: run forward to $v_i$, jump to $v_k$, run back to $v_{i+1}$, jump home to $v_1$.',
        },
        {
          label: 'Maximality forces the cycle to be everything',
          formula: 'k < n \\;\\Rightarrow\\; \\text{an off-cycle vertex extends the path — contradiction}',
          explanation: 'If $k < n$, some vertex lies off the cycle, and the graph is connected (degrees at least $n/2$ force one giant component), so an off-cycle vertex touches the cycle — and splicing it in would build a LONGER path, contradicting maximality. So $k = n$, and the folded cycle is a Hamilton circuit.',
        },
      ],
      result: 'Thus $n \\ge 3$ and every degree at least $n/2$ fold any longest path into a Hamilton circuit. The envelope’s degrees 2 at B and D — below the 2.5 line — never enter the argument, which is exactly why Dirac is silent about it.',
    },
    {
      kind: 'figure',
      caption: 'Dirac’s bound panel. Left — the envelope’s five degrees as bars against the dashed red line n/2 = 2.5 (n = 5): A and C at 3 clear the line in green, B and D at 2 sit below it in red (the pinned failures), E at 2 below in amber — three of the five bars fail. Right — the check walked: the bound 2.5 means every degree must reach 3; A and C clear, B and D fail at degree 2, E below as well — the badge: DIRAC DOES NOT APPLY — and the strip’s honesty: silence never refuses (C6 fails the bound and owns a circuit), though here the independent census agrees that no circuit exists.',
      svg: dm604F7(
        'Dirac’s bound: the envelope’s five degrees as bars against the n over 2 equals 2.5 line',
        'Left panel: a bar chart with degrees zero to four on the vertical axis, five bars labelled A three, B two, C three, D two, E two — A and C in green clearing a dashed red line drawn at 2.5, B and D in red below it, E in amber below it; each bar carries a check or cross mark. Right panel: the check walked — n equals five so the bound is 2.5 and every degree must reach three; A and C clear, B and D fail at degree two, E sits below as well; a badge reads Dirac does not apply, and notes follow on silence never refusing. A strip states the theorem, the envelope’s failure at B and D, and the honest comparison with C6.',
      ),
    },
    {
      kind: 'para',
      text: 'Dirac’s bound generalizes, and the generalization is worth naming because the exam uses it as the harder costume. ORE’S THEOREM (1960): if $\\deg(u) + \\deg(v) \\ge n$ for every pair of NON-ADJACENT vertices $u$, $v$, then the graph has a Hamilton circuit. Dirac is the special case in disguise: if every degree is at least $n/2$, then every pair — adjacent or not — sums to at least $n$, so Ore’s hypothesis holds automatically. Run Ore on the envelope: the non-adjacent pairs are B–D (2 + 2 = 4, below 5), B–E (2 + 2 = 4), and D–E (2 + 2 = 4) — every one below the bound of $n = 5$, so Ore is silent too, exactly as silent as Dirac. Both theorems share the same honesty: SUFFICIENT, never necessary. $C_6$ fails both bounds (each non-adjacent pair sums to 4 below 6) and wears a Hamilton circuit anyway; the bounds promise tours when degrees run high, and say nothing at all when they run low.',
    },
    {
      kind: 'para',
      text: 'Close the section on the positive register the CS doorstep owns: the Gray code. $Q_3$ — the hypercube of 6.1, eight bit-string vertices, twelve edges, 3-regular — carries a Hamilton cycle through all eight vertices: $000 \\to 001 \\to 011 \\to 010 \\to 110 \\to 111 \\to 101 \\to 100$, back to $000$. Verify it the way the machine would: each step flips exactly ONE bit — 000–001 (the last bit), 001–011 (the middle), 011–010 (the last), 010–110 (the first), 110–111 (the last), 111–101 (the middle), 101–100 (the last), 100–000 (the first) — so every step is an edge of $Q_3$; all eight vertices appear exactly once; the last edge closes the ring. This cyclic order is the REFLECTED GRAY CODE, the sequence Frank Gray patented at Bell Labs in 1953 for pulse-code communication: rotating dials and shaft encoders step through it so that adjacent positions differ in a single bit — no phantom intermediate readings. And note the theory’s silence around it: $n = 8$, the Dirac bound is 4, every degree of $Q_3$ is 3 — the hypothesis fails, yet the circuit exists — sufficiency, not necessity, demonstrated on the CS doorstep itself.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE TWO TRAVERSALS, SIDE BY SIDE                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Two Traversals, Side by Side' },
    {
      kind: 'para',
      text: 'Put the two questions on one register and watch them split. The envelope graph — the square A-B-C-D-A plus the crease A-E-C, five vertices, six edges, degrees A 3, B 2, C 3, D 2, E 2 — answers EULER\u2019S question with a YES: exactly two odd vertices, A and C, so an Euler PATH runs from A to C, and A-B-C-D-A-E-C delivers all six edges once each. The SAME register answers HAMILTON\u2019S question with a NO: a Hamilton circuit would have to thread E between its only neighbours A and C and then close the remaining square — but the closure demands the D-B edge, which the register refuses. One drawing, two verdicts, and the census that settles them is different in KIND, not merely in value: Euler\u2019s verdict falls out of a degree count you can do in three seconds; Hamilton\u2019s verdict here needed the E-degree-2 argument, and in general no census is known that settles it.',
    },
    {
      kind: 'figure',
      caption: 'The two traversals, side by side, on the one envelope register. Left — Euler\u2019s answer: YES, a path from A to C, the six edges traced A-B-C-D-A-E-C with the two odd vertices A and C flagged. Right — Hamilton\u2019s answer: NO circuit, the missing D-B edge crossed in red where the closure would need it, E stranded between its only two neighbours, and the square A-B-C-D-A running a 4-circuit on four of the five vertices. Below — the five-row census table: what each question demands, what settles it, and what history did with each.',
      svg: dm604F8(
        'The two traversals side by side: Euler answers yes on the envelope, Hamilton answers no, and a five-row census table separates the questions',
        'Two banners over two panels. Left banner: Euler, cross every edge exactly once, the 1736 question. Right banner: Hamilton, visit every vertex once, the 1857 question. Left panel: the envelope square A B C D with the crease A E C, chips A and C red for odd degree, the walk A-B-C-D-A-E-C numbered one to six, caption: all six edges once each. Right panel: the same envelope, the diagonal D to B drawn dashed with a red cross and labelled not an edge, E flagged red, caption: the square runs four of the five, E strands the closure. Bottom: a census table with five rows — what must be used once (edges versus vertices), the existence check (count odd degrees polynomial versus no census known NP-complete), the exact theorem (iff zero or two odd and connected, versus none known with Dirac and Ore sufficient), the named algorithms (Fleury and Hierholzer linear, versus none fast), and the history (solved 1736 Konigsberg, versus the icosian game 1857).',
      ),
    },
    {
      kind: 'para',
      text: 'The historical irony deserves its own paragraph, because it inverts every expectation. EULER\u2019S problem — the one that CREATED the subject, the 1736 K\u00f6nigsberg letter — turned out to be the easy one: fully settled by a degree census, with linear-time algorithms (Hierholzer\u2019s 1873 construction, Fleury\u2019s careful rule) that Data Structures teaches as warm-up exercises. HAMILTON\u2019S problem arrived 121 years later as a COMMODITY — the icosian game, marketed around 1857 as a wooden puzzle of dodecahedron vertices, priced at a few shillings, and no buyer ever solved the general question by playing. That general question — does THIS graph own a Hamilton circuit? — is NP-complete, the complexity wall the CS shelf\u2019s Algorithms book owns formally: no polynomial census is known, every known method is a disguised search, and the theory price is exactly what makes the two rows of Figure F8\u2019s table sit so far apart. The lesson this teaches is the chapter\u2019s deepest: problems that look like twins can live on opposite sides of a complexity cliff, and the only way to know which side you are on is to find the census or fail to.',
    },
    {
      kind: 'para',
      text: 'Read the register\u2019s two verdicts once more as a single lesson in METHOD. When the postal carrier asks Euler\u2019s question — walk every street of the delivery round exactly once — you count the odd street-ends: zero, a circuit; two, a path between them; four or more, the round needs retracing, and Operations Research\u2019s Chinese-postman machinery prices the retracing. When the circuit-board driller asks Hamilton\u2019s question — visit every hole exactly once and return, so the drill never lifts — you cannot count your way to the answer; you either exhibit the tour (a Gray code when the holes are a hypercube) or you lean on Dirac and Ore when the degrees run high, and when the degrees run low you are searching. De Bruijn\u2019s sequences — the two-row application census of the last section — are Euler\u2019s question in disguise, settled by parity. The exam costume the GATE CS register loves is precisely this split: a degree census handed to you in a drawing, and the question Euler-or-Hamilton riding on which census the numbers came from.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS register (L4/L5)',
      text: 'The exam loves three costumes. THE ODD-DEGREE CENSUS: count the odd vertices of a drawn multigraph and name the verdict — four odd means no Euler anything, two odd means a path between them, zero odd means a circuit (and the handshake lemma from 6.1 lets the examiner check your counting against 2|E|). THE EXISTENCE CHECK: given vertex degrees, does an Euler circuit exist? an Euler path? a Hamilton circuit by Dirac? — each a three-second census when the numbers are handed over. THE CONNECTIVITY PRICE: κ and λ questions — κ(K₅) = 4 because removing any three vertices leaves two vertices joined; κ of a path is 1 because one interior vertex severs it. Every one of these is answered by COUNTING FIRST and arguing second; the marks are lost by walking before counting. University exams add the two proof items this lesson\u2019s L6 ladder owns: the 0-or-2 law both directions, and the bridge-cycle law both directions.',
    },
    {
      kind: 'para',
      text: 'The arc to come, named once. Lesson 6.5 takes the planar gates: Euler\u2019s FORMULA V \u2212 E + F = 2 on the drawn registers, the two obstructions K₅ and K₃,₃ that cannot be drawn without crossings, and the chromatic number that colours maps — the four-colour theorem\u2019s computer-assisted story included. Lesson 6.6 takes the weighted world: Dijkstra\u2019s algorithm met on the pinned road network, owned formally by Operations Research\u2019s network chapter, with the CS shelf\u2019s BFS and DFS named as the unweighted special cases of the traversal engine this lesson built. The vocabulary you carry forward: connected, cut vertex, bridge, the parity census — every later lesson of the chapter assumes them cold, and the two proof laws of the exercise ladder (the 0-or-2 law, the bridge-cycle law) are the machinery the planar gates are proved with.',
    },

    /* -------------------------------------------------------------- */
    /* terms                                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'path', def: 'A walk with no repeated edges and no repeated vertices — a sequence v\u2080, e\u2081, v\u2081, \u2026, e\u2096, v\u2096 where each edge joins its neighbours in the list and nothing recurs. The length of a path is its edge count. On P₅ the run 1-2-3-4-5 is the whole graph; the walk 1-2-3-2 is a walk but not a path — the vertex 2 repeats.' },
        { term: 'circuit', def: 'A path that closes: a path of length at least one whose final vertex is its first vertex — usually stated as a closed path. The square A-B-C-D-A is a 4-circuit on the envelope register; the triangle A-B-C-A is a 3-circuit on the friendship register. Circuits are also called cycles; the two words are interchangeable in this book.' },
        { term: 'connected graph', def: 'A graph in which every pair of vertices is joined by a path — there are no stranded pieces. Connectedness is an invariant (6.2\u2019s census): C₆ is connected, C₃+C₃ is not, and that difference is exactly what makes their identical degree sequences 2,2,2,2,2,2 non-isomorphic.' },
        { term: 'cut vertex', def: 'A vertex whose removal disconnects the graph (or deletes it to a single vertex). On the path P₅ the middle vertex C is the cut vertex: P₅ minus C leaves two components, the edge 2-3-4 gone and 1 alone with 2, 5 alone with 4. Complete graphs have none: removing any vertex of K₅ still leaves K₄, connected.' },
        { term: 'bridge', def: 'An edge whose removal disconnects the graph. On P₅ every interior edge is a bridge — remove 3-4 and vertex 5 strands. The bridge-cycle law: an edge is a bridge if and only if it lies on no circuit — bridges and cycles are complementary structures, proved both ways by contradiction.' },
        { term: 'Euler circuit', def: 'A circuit that uses EVERY edge of the graph exactly once. The theorem: a connected multigraph has an Euler circuit if and only if every vertex has even degree. K₅ — degrees 4, 4, 4, 4, 4, all even — owns one; K\u00f6nigsberg — degrees 3, 5, 3, 3, four odd — owns none, which is why nobody ever walked the seven bridges and came home.' },
        { term: 'Euler path', def: 'A path that uses every edge exactly once, without closing. The theorem: a connected multigraph has an Euler path if and only if exactly 0 or exactly 2 vertices have odd degree — with 0 it closes into a circuit; with 2 the path must start at one odd vertex and end at the other. The envelope: exactly A and C odd, so every Euler path runs A to C or C to A.' },
        { term: 'Hamilton circuit', def: 'A circuit that visits every VERTEX exactly once and returns — Hamilton\u2019s 1857 question. No census settles it in general (NP-complete, the CS shelf owns the theory); sufficient conditions exist — Dirac\u2019s degree bound, Ore\u2019s pair-sum bound — but no necessary-and-sufficient degree condition is known. The envelope owns none: E touches only A and C, and the closure would need the missing D-B edge.' },
        { term: "Dirac's theorem", def: 'If a simple graph on n \u2265 3 vertices has every degree at least n/2, then it has a Hamilton circuit. The envelope fails the bound: n = 5 asks degrees of 2.5, and B and D sit at 2 — the theorem is silent, and silence never refuses: C₆ fails every degree bound (2 < 3) and is itself a Hamilton circuit. Sufficient, never necessary.' },
        { term: 'vertex connectivity', def: 'The minimum number of vertices whose removal disconnects the graph (or leaves one vertex): κ(K₅) = 4 — any three removed still leaves two vertices joined — and κ(path) = 1 — one interior vertex severs it. The edge analogue λ counts edges, and the standing chain κ \u2264 λ \u2264 minimum degree holds for every graph.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The Euler circuit law',
      latex: '\\text{connected } G: \\; \\text{Euler circuit} \\iff \\deg(v) \\text{ even for every } v \\in V',
      note: 'A connected multigraph owns a closed walk through every edge exactly once if and only if no vertex has odd degree. K\u00f6nigsberg\u2019s verdict: degrees 3, 5, 3, 3 — four odd — so no circuit and no path. K₅: degrees 4, 4, 4, 4, 4 — all even — so a full circuit exists. The proof\u2019s two halves: parity forbids (each pass through a vertex consumes two edge-ends) and the even case builds by Hierholzer\u2019s splicing.',
    },
    {
      kind: 'formula',
      name: 'The Euler path law (the 0-or-2 law)',
      latex: '\\text{connected } G: \\; \\text{Euler path} \\iff \\big| \\{ v : \\deg(v) \\text{ odd} \\} \\big| \\in \\{0, 2\\}',
      note: 'Exactly 0 odd vertices: the path closes into a circuit. Exactly 2: the path must START at one odd vertex and END at the other — every intermediate visit consumes two edge-ends. The envelope\u2019s register: A and C odd, so every Euler path runs A to C; A-B-C-D-A-E-C is one. Four or more odd (K\u00f6nigsberg): nothing exists, circuit or path.',
    },
    {
      kind: 'formula',
      name: "Dirac's bound",
      latex: 'n \\ge 3 \\;\\text{ and }\\; \\deg(v) \\ge \\frac{n}{2} \\text{ for every } v \\implies \\text{Hamilton circuit exists}',
      note: 'The degree bound that certifies Hamilton tours. The envelope on n = 5: the bound asks degrees of 2.5, and B and D sit at 2 — the hypothesis FAILS at exactly B and D, so Dirac is silent (and the register indeed owns no circuit, though the silence alone decides nothing: C₆ fails every bound and owns one).',
    },
    {
      kind: 'formula',
      name: "Ore's bound (the generalization)",
      latex: '\\deg(u) + \\deg(v) \\ge n \\text{ for every non-adjacent pair } u, v \\implies \\text{Hamilton circuit exists}',
      note: 'Ore 1960: sum the degrees of every NON-ADJACENT pair instead of bounding each degree. Dirac is the special case — every degree at least n/2 makes every pair sum to at least n. The envelope\u2019s non-adjacent pairs: B-D at 2+2 = 4, B-E at 2+2 = 4, D-E at 2+2 = 4 — all below n = 5, so Ore is silent too, in company with Dirac.',
    },
    {
      kind: 'formula',
      name: 'The connectivity prices',
      latex: '\\kappa(K_n) = n - 1, \\qquad \\kappa(P_n) = 1, \\qquad \\kappa(G) \\le \\lambda(G) \\le \\delta(G)',
      note: 'Vertex connectivity κ counts vertices removed, edge connectivity λ counts edges, and δ is the minimum degree — the standing chain holds for every graph. κ(K₅) = 4: removing any three still leaves two vertices joined. κ of a path is 1: the middle vertex C of P₅ alone severs it into 2 components.',
    },
    {
      kind: 'formula',
      name: 'The bridge-cycle law',
      latex: '\\text{edge } e \\text{ is a bridge} \\iff e \\text{ lies on no circuit}',
      note: 'Bridges and cycles are complementary: an edge whose removal disconnects the graph can never sit on a circuit, and an edge on a circuit never disconnects when removed — the circuit offers the detour. Both directions proved by two-line contradictions. On P₅ every interior edge is a bridge (no circuits exist to host them); on the envelope no edge is a bridge (the square hosts all four sides, and the crease A-E-C sits on the triangle A-E-C plus the path A-D-C).',
    },
    /* -------------------------------------------------------------- */
    /* quiz — the pinned key [0, 0, 4, 3, 1]                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the two walk questions, censused',
      items: [
        {
          q: 'K\u00f6nigsberg, 1736: four lands joined by seven bridges, the multigraph reading degrees 3, 5, 3, 3. What is Euler\u2019s verdict?',
          options: [
            'Four odd vertices — no Euler circuit and no Euler path exists',
            'Two odd vertices — an Euler path exists between them',
            'All degrees even — an Euler circuit exists',
            'Four odd vertices — an Euler circuit exists but no path',
            'The handshake lemma fails on multigraphs, so no verdict follows',
          ],
          answer: 0,
          explain: 'The census: degrees 3, 5, 3, 3 — FOUR odd vertices, one more than the 0-or-2 law allows. A circuit needs every degree even (each visit consumes two bridge-ends); a path allows exactly 0 or 2 odd; four is fatal to both. Option (b) miscounts — only degree 5 is even among the four; the others (3, 3, 3) are odd. Option (c) is the K₅ verdict, the all-even register. Option (d) inverts the law — a circuit is the STRICTER demand, not the looser one. Option (e) is false: the handshake lemma holds for multigraphs too — 3 + 5 + 3 + 3 = 14 = 2 × 7, and the parallel bridges pay 2 each.',
        },
        {
          q: 'A connected multigraph has an Euler CIRCUIT precisely when:',
          options: [
            'Every vertex has even degree',
            'Exactly two vertices have odd degree',
            'At most four vertices have odd degree',
            'The graph is complete',
            'Every vertex has the same degree',
        ],
          answer: 0,
          explain: 'The circuit closes, so every entry is matched by a departure — each pass through a vertex consumes two edge-ends, forcing every degree even; and the even case builds constructively (Hierholzer\u2019s splicing). Option (b) is the Euler PATH condition — the open walk\u2019s law, one end apiece at the two odd vertices. Option (c) has no theorem behind it — four odd is K\u00f6nigsberg\u2019s fatal census. Option (d): K₅ is complete AND all-even, but completeness is neither necessary (C₆ is not complete and owns a circuit) nor sufficient (K₄ with one edge removed is not even a candidate — it fails evenness at two vertices). Option (e) confuses regularity with evenness — C₅ is 2-regular with five odd degrees and owns nothing.',
        },
        {
          q: 'The envelope register — the square A-B-C-D-A plus the crease A-E-C, degrees A 3, B 2, C 3, D 2, E 2. Which statement is TRUE?',
          options: [
            'An Euler circuit exists because the graph is connected',
            'No Euler path exists because three degrees are odd',
            'An Euler circuit exists because only two degrees are odd',
            'A Hamilton circuit exists because the square closes',
            'An Euler path from A to C exists — and no Hamilton circuit',
          ],
          answer: 4,
          explain: 'The census: A and C odd (degree 3), B, D, E even — exactly TWO odd, so the 0-or-2 law grants an Euler PATH whose forced ends are A and C (A-B-C-D-A-E-C is one), while a circuit needs all-even. And the engine\u2019s exhaustive verdict is NO Hamilton circuit: E touches only A and C, so a circuit through E spends A-E-C consecutively, and the remaining closure needs the D-B edge — which is not an edge of the register. Option (a): connectedness is necessary but nowhere near sufficient. Option (b) miscounts — only TWO degrees are odd, not three. Option (c) inverts the law — two odd grants a PATH, and forbids a circuit. Option (d): the square A-B-C-D-A is only a 4-circuit on four of the FIVE vertices — a Hamilton circuit must visit E too.',
        },
        {
          q: 'Dirac\u2019s theorem says a Hamilton circuit exists in a simple graph on n \u2265 3 vertices whenever:',
          options: [
            'the graph is connected and n is even',
            'exactly two vertices have odd degree',
            'every vertex has degree at least 2',
            'every vertex has degree at least n/2',
            'the degree sequence is nondecreasing',
        ],
          answer: 3,
          explain: 'Dirac 1952: n \u2265 3 and deg(v) \u2265 n/2 for EVERY vertex implies a Hamilton circuit — the maximal-path endpoint argument closes it. Option (a): parity of n and connectedness alone decide nothing — the envelope is connected with n = 5 and owns no circuit. Option (b) is the Euler path law, Hamilton\u2019s neighbour\u2019s clothing — the two theorems are constantly confused and constantly different. Option (c): degree 2 is the cycle level — C₆ has it and owns a circuit, but the path P₅\u2019s ends have degree 1 and the interior only 2 with no circuit; the bound n/2 is what gives the proof traction. Option (e): the degree sequence\u2019s sort order carries no content — the sequence exists for every graph.',
        },
        {
          q: 'On the path P₅ (five vertices in a line), the cut vertex and the component census after its removal are:',
          options: [
            'No vertex is a cut vertex — P₅ is connected',
            'The middle vertex C; removing it leaves 2 components',
            'The middle vertex C; removing it leaves 3 components',
            'Both end vertices are cut vertices',
            'The middle vertex C; removing it leaves P₅ connected',
          ],
          answer: 1,
          explain: 'Removing the middle vertex C deletes its two edges (to B and to D) and strands A-B from D-E: TWO components — C is the cut vertex, and every interior edge (B-C, C-D) is a bridge. Option (a) confuses connectedness with robustustness — connected graphs can have cut vertices; that is the entire point of the removal census. Option (c) miscounts: two removals of edges produce two sides, not three pieces. Option (d): removing an END vertex of P₅ leaves P₄, connected — ends are never cut vertices. Option (e) is the definition inverted — removal that keeps the graph connected certifies the vertex is NOT a cut vertex; the engine verifies the 2-component census exactly.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — the 15-question pinned ladder                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Traversal Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Define path and circuit, then read both off the path register P₅ (vertices 1-2-3-4-5 in a line): exhibit one path that is not a circuit, one walk that is neither, and confirm P₅ owns no circuit at all.',
            solution: [
              'Recall the definitions: a PATH is a walk with no repeated vertex (hence no repeated edge); a CIRCUIT is a path of length at least one that closes — its last vertex is its first.',
              'Exhibit the path: 1-2-3-4-5 — five distinct vertices, four edges, nothing repeated, and it does not close.',
              'Exhibit the failed walk: 1-2-3-2 — the vertex 2 repeats, so it is a walk but not a path.',
              'Now, check for circuits: a circuit needs a closed path, and P₅ is a tree-shaped line — removing ANY edge disconnects it, so every edge is a bridge.',
              'Conclude by the bridge-cycle law: an edge on a circuit is never a bridge; P₅\u2019s edges are all bridges, so P₅ hosts no circuit at all.',
            ],
            answer: 'A path is a walk with no repeated vertices; a circuit is a closed path. On P₅: the run 1-2-3-4-5 is a path, 1-2-3-2 is a walk that is not, and P₅ owns no circuit — every edge is a bridge, and a bridge never sits on a circuit.',
          },
          {
            q: 'The K\u00f6nigsberg census, done cold: four lands with degrees 3, 5, 3, 3 across seven bridges. Verify the handshake audit, count the odd vertices, and state Euler\u2019s complete verdict (circuit? path?).',
            solution: [
              'Run the handshake audit first: 3 + 5 + 3 + 3 = 14, and 2 × 7 = 14 — the degree sum is twice the bridge count, as the lemma demands even for multigraphs.',
              'Count the odd degrees: 3, 5, 3, 3 — all four lands are odd; FOUR odd vertices.',
              'Apply the circuit law: an Euler circuit needs every degree even — four odd is fatal.',
              'Apply the path law: an Euler path allows exactly 0 or 2 odd — four is fatal again.',
              'State the verdict: no walk crosses all seven bridges exactly once, open or closed — Euler\u2019s 1736 answer, delivered by a three-second census.',
            ],
            answer: 'Sum 14 = 2 × 7 audits the census; four odd vertices (all four lands) exceed the 0-or-2 allowance — no Euler circuit and no Euler path exists on the K\u00f6nigsberg multigraph.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'State the even-degree law for Euler circuits, then run it on K₅ (degrees 4, 4, 4, 4, 4) and on the pentagon C₅ (degrees 2, 2, 2, 2, 2) — and name which register owns a circuit and why the other\u2019s census differs.',
            solution: [
              'State the law: a CONNECTED multigraph has an Euler circuit if and only if every vertex has even degree.',
              'Run it on K₅: degrees 4, 4, 4, 4, 4 — all even, and K₅ is connected — so a full Euler circuit exists (F4 traces all ten edges).',
              'Run it on C₅: degrees 2, 2, 2, 2, 2 — all even as well, and the ring is connected — so C₅ owns an Euler circuit too: the ring itself, closed.',
              'Compare honestly: BOTH registers pass the census — evenness is the criterion, not the size of the degrees; C₅\u2019s circuit is simply its own ring.',
              'Conclude with the trap the comparison exposes: the law says NOTHING about Hamilton — K₅ owns a Hamilton circuit (any 5-cycle plus the return), but the census you ran was Euler\u2019s, and the two questions must never share an answer sheet.',
            ],
            answer: 'Both K₅ (degrees 4, 4, 4, 4, 4) and C₅ (degrees 2, 2, 2, 2, 2) are connected and all-even, so both own Euler circuits — evenness, not degree size, is the criterion; the census is Euler\u2019s alone and never settles Hamilton\u2019s question.',
          },
          {
            q: 'On P₅, name every cut vertex and every bridge, verify that removing the middle vertex C leaves exactly 2 components, and price the register with κ and the standing chain κ \u2264 λ \u2264 δ.',
            solution: [
              'Find the cut vertices: remove C (the middle) — the edges 2-3 and 3-4 die with it, leaving {1, 2} and {4, 5} stranded apart — 2 components. The ends and their neighbours: removing 1, 2, 4 or 5 leaves the rest connected (4 leaves P₄; 2 leaves 1 alone with P₃ — still one component each).',
              'So the cut-vertex census: C ALONE — κ(P₅) = 1.',
              'Find the bridges: EVERY interior edge qualifies — remove 2-3 or 3-4 and the line snaps; remove 1-2 or 4-5 and an end strands. In a path, every edge is a bridge.',
              'Price it: λ(P₅) = 1 (one edge removal suffices) and δ(P₅) = 1 (the end degrees) — so the chain reads κ = 1 \u2264 λ = 1 \u2264 δ = 1, tight at every link.',
              'Compare the complete register: κ(K₅) = 4 — remove any three vertices and two remain, still joined; the complete graphs are the connectivity ceiling.',
            ],
            answer: 'On P₅ the single cut vertex is C (removal leaves exactly 2 components: {1, 2} and {4, 5}); every edge is a bridge; κ(P₅) = λ(P₅) = δ(P₅) = 1, against κ(K₅) = 4 — the two registers price the connectivity spectrum\u2019s ends.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'THE ESTATE CENSUS. Four grounds W, X, Y, Z are joined by seven footbridges: two parallel bridges W-X, one X-Y, two parallel Y-Z, one Z-W, and one diagonal X-Z. Compute every degree, audit the handshake sum, and deliver the complete Euler verdict with a traced walk.',
            solution: [
              'Split the bridges by endpoint: W touches the two parallel W-X bridges and Z-W — deg(W) = 3. X touches the two W-X bridges, X-Y, and X-Z — deg(X) = 4. Y touches X-Y and the two Y-Z bridges — deg(Y) = 3. Z touches the two Y-Z bridges, Z-W, X-Z — deg(Z) = 4.',
              'Audit: 3 + 4 + 3 + 4 = 14 = 2 × 7 — the handshake lemma holds, parallel bridges paying 2 each.',
              'Count odd: W and Y — exactly TWO odd grounds.',
              'Apply the 0-or-2 law: two odd grants an Euler PATH, and its ends are forced — start at one odd ground, end at the other: W to Y (or Y to W).',
              'Trace it: W-X-Z-W-X-Y-Z-Y — check each bridge once: W-X (first of the parallels), X-Z, Z-W, W-X (the second parallel), X-Y, Y-Z (first), Y-Z (second) — all seven, no circuit (two odd, not zero).',
            ],
            answer: 'Degrees W 3, X 4, Y 3, Z 4 with sum 14 = 2 × 7; exactly two odd (W, Y), so an Euler PATH exists from W to Y — W-X-Z-W-X-Y-Z-Y crosses all seven footbridges exactly once; no Euler circuit.',
            figures: [
              {
                caption: 'The estate census: grounds W, X, Y, Z with seven footbridges (the W-X and Y-Z pairs drawn as parallel curves), degrees 3, 4, 3, 4 — exactly two odd grounds — and the Euler path W-X-Z-W-X-Y-Z-Y traced with numbered steps 1..7.',
                svg: dm604S1(),
              },
            ],
          },
          {
            q: 'THE PENTAGON PLUS CHORD. The cycle P-Q-R-S-T-P carries one chord P-R. Compute every degree, name the odd vertices, and trace a full Euler path with its forced door-ends identified.',
            solution: [
              'Take the register: the ring gives every vertex degree 2; the chord P-R adds 1 to each of its ends — deg(P) = 3, deg(Q) = 2, deg(R) = 3, deg(S) = 2, deg(T) = 2.',
              'Audit the handshake sum: 3 + 2 + 3 + 2 + 2 = 12 = 2 × 6 — six edges (five ring edges plus the chord).',
              'Count odd: P and R — exactly TWO, the chord\u2019s two ends.',
              'Apply the law: an Euler PATH exists, and it must run odd-to-odd — P to R or R to P; a circuit is refused (two odd, not zero).',
              'Trace it ring first, chord last: P-T-S-R-Q-P-R — check: P-T, T-S, S-R, R-Q, Q-P (the ring closed minus the used edges), then the chord P-R — all six edges once, starting at odd P, ending at odd R.',
            ],
            answer: 'Degrees P 3, Q 2, R 3, S 2, T 2 — exactly the chord\u2019s ends P and R are odd — so an Euler path exists from P to R: P-T-S-R-Q-P-R, all six edges exactly once; no circuit.',
            figures: [
              {
                caption: 'The pentagon register P-Q-R-S-T with the chord P-R in orange: degrees 3, 2, 3, 2, 2 — two odd (P, R) — and the Euler path P-T-S-R-Q-P-R traced with steps 1..6, ring first, chord last.',
                svg: dm604S2(),
              },
            ],
          },
          {
            q: 'THE ENVELOPE, TRACED. On the envelope (square A-B-C-D-A plus crease A-E-C), exhibit the full Euler path A-B-C-D-A-E-C, verify every edge exactly once, and then show why swapping the start to B produces an equal-length path that still must end at an odd vertex.',
            solution: [
              'Recall the census: degrees A 3, B 2, C 3, D 2, E 2 — A and C odd, the rest even; the law forces the path\u2019s ends to be A and C.',
              'Trace the exhibited path: A-B (1), B-C (2), C-D (3), D-A (4) — the square closed — then A-E (5), E-C (6): all six edges, each exactly once, starting at odd A and ending at odd C.',
              'Now, attempt the B start: B-A (1), A-E (2), E-C (3) — C is odd, so C must be an END; but the walk needs to continue through C-D (4), D-A (5), A-... — the edge A-B is spent, so A-B cannot recur; continue C-B? spent at the start.',
              'Enumerate honestly: from B the path B-C-D-A-E-C-... — at C the remaining edge is C-B, spent; dead end at C with the edge A-B unspent. Every full walk from B fails: B is EVEN, and an Euler path\u2019s ends are exactly the odd vertices — a non-odd start can never be an end.',
              'Conclude the lesson: the door-ends are not a preference — the parity census DICTATES them; count first, walk second.',
            ],
            answer: 'A-B-C-D-A-E-C uses all six edges exactly once, from odd A to odd C; every attempted start at the even vertex B dead-ends, because an Euler path\u2019s two ends are exactly the two odd vertices — the census dictates the door-ends before any step is taken.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'GATE-style. Run Dirac\u2019s check on BOTH registers: (i) K(3,3), every degree 3, n = 6; (ii) C₆, every degree 2, n = 6. For each, state whether the hypothesis holds, what the theorem then certifies, and — where the hypothesis fails — what the register nevertheless owns.',
            solution: [
              'Fix the bound: n = 6 gives n/2 = 3 — Dirac demands every degree at least 3.',
              'Run (i) on K(3,3): every degree is exactly 3, which clears the bound — the hypothesis HOLDS, so a Hamilton circuit is certified; exhibit it: x\u2081-y\u2081-x\u2082-y\u2082-x\u2083-y\u2083-x\u2081, six vertices, six edges, each part alternately visited.',
              'Run (ii) on C₆: every degree is 2, below the bound of 3 — the hypothesis FAILS, and Dirac says NOTHING.',
              'Read the silence correctly: failure is not refusal — the ring v\u2081-v\u2082-v\u2083-v\u2084-v\u2085-v\u2086-v\u2081 is ITSELF a Hamilton circuit, every vertex exactly once.',
              'State the two-sided moral: Dirac is SUFFICIENT, never necessary — a passing check certifies a tour; a failing check leaves you exhibiting one or searching.',
            ],
            answer: 'K(3,3): every degree 3 \u2265 3 — Dirac applies, and x\u2081-y\u2081-x\u2082-y\u2082-x\u2083-y\u2083-x\u2081 is a certified Hamilton circuit. C₆: every degree 2 < 3 — Dirac is silent, yet the ring is its own Hamilton circuit: sufficiency, not necessity.',
            figures: [
              {
                caption: 'The Dirac check, walked twice: K(3,3) clears the bound (every degree 3 \u2265 6/2 = 3) with the circuit x\u2081-y\u2081-x\u2082-y\u2082-x\u2083-y\u2083-x\u2081 traced; C₆ fails the bound (2 < 3) yet its ring IS a Hamilton circuit — the bound is sufficient, never necessary.',
                svg: dm604S3(),
              },
            ],
          },
          {
            q: 'GATE-style. A connected multigraph has vertex degrees 2, 4, 4, 3, 3, 2 across 9 edges. Without drawing, decide: does an Euler circuit exist? an Euler path? Justify each verdict from the census alone.',
            solution: [
              'Audit first: 2 + 4 + 4 + 3 + 3 + 2 = 18 = 2 × 9 — the handshake sum checks, so the census is internally consistent.',
              'Count the odd degrees: 3 and 3 — exactly TWO odd vertices.',
              'Euler circuit: needs EVERY degree even — two odd vertices refuse it. NO circuit.',
              'Euler path: the 0-or-2 law allows exactly 2 — YES, a path exists, and its ends are forced: it must start at one degree-3 vertex and end at the other.',
              'Close with the honesty clause: nothing here settles Hamilton\u2019s question — a degree census decides only Euler\u2019s; if the exam asks Hamilton, you exhibit a tour or cite Dirac/Ore, never the parity census.',
            ],
            answer: 'Audit 18 = 2 × 9; exactly two odd vertices (the two 3s) — no Euler circuit, but an Euler PATH exists, forced to run from one degree-3 vertex to the other; the census says nothing about Hamilton.',
          },
          {
            q: 'GATE-style. Justify κ(K₅) = 4 in both directions: why does removing any three vertices of K₅ leave it connected, and why do four removals suffice to disconnect it? Contrast with κ of the envelope register.',
            solution: [
              'Take the forward direction: remove any three vertices of K₅ — two vertices remain, and K₅\u2019s edge between them survives every removal that spares both endpoints — still connected.',
              'Take the sufficiency: remove four vertices — ONE vertex remains, a single vertex is the disconnected floor by convention (or equivalently, K₅ has no vertex cut smaller than 4).',
              'Generalize: κ(K\u2099) = n \u2212 1 — the complete graphs are the connectivity ceiling, since every surviving pair stays directly joined.',
              'Contrast the envelope (square A-B-C-D-A + crease A-E-C): remove B — the remaining A, C, D, E still connect through A-D, D-C and the crease. Remove B and D — A and C still join via A-E-C. Remove E and D — A-B-C remains, connected. Remove A — B strands (B\u2019s only other neighbour was D, not an edge) — so κ(envelope) = 1: ONE removal (A, or any square corner\u2019s diagonal partner pattern) suffices.',
              'Price both: the chain κ \u2264 λ \u2264 δ reads 1 \u2264 1 \u2264 2 on the envelope — and the gap between κ = 1 and κ(K₅) = 4 is the robustness spectrum the exam prices.',
            ],
            answer: 'κ(K₅) = 4: any three removals leave two directly-joined vertices (connected), while four removals leave a single vertex; κ(K\u2099) = n \u2212 1. The envelope sits at κ = 1 — removing A strands B — so the chain reads 1 \u2264 1 \u2264 2 there.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Trace a full Euler circuit on K₅ — all ten edges, returning to the start — writing the vertex sequence out, and audit the walk against the census (why K₅ is the natural all-even register).',
            solution: [
              'Recall the census: K₅ has five vertices, every pair joined — degrees 4, 4, 4, 4, 4, all even, connected — the Euler circuit law grants the tour.',
              'Lay the register: label the vertices 1, 2, 3, 4, 5 with every C(5, 2) = 10 pair an edge.',
              'Trace: 1-2-3-4-5-1 — the ring, five edges — then 1-3-5-2-4-1 — the star walk, five more: 1-3, 3-5, 5-2, 2-4, 4-1.',
              'Audit the edges: ring edges 12, 23, 34, 45, 51; star edges 13, 35, 25, 24, 14 — all ten pairs exactly once, no repeats, and the walk closes 4-1 back at the start.',
              'Verify the census story: start = 1, and the walk leaves 1 as often as it enters (twice each way) — the even degree is exactly the entry-exit balance the circuit demands, which is the theorem\u2019s proof idea made visible.',
            ],
            answer: '1-2-3-4-5-1-3-5-2-4-1: the five ring edges then the five star edges — all ten edges of K₅ exactly once, closing at the start; the all-even census 4, 4, 4, 4, 4 is the entry-exit balance the circuit needs.',
          },
          {
            q: 'Argue the envelope\u2019s NO-Hamilton verdict BOTH ways: (i) the E-degree-2 argument (E touches only A and C — its two circuit-neighbours must be A and C, so the circuit spends A-E-C consecutively); (ii) the missing-edge argument (after A-E-C, the tour must close the remaining four vertices with the D-B edge — which is not an edge). Exhibit the partial 4-circuit that exists.',
            solution: [
              'Fix the register: the square A-B-C-D-A plus the crease A-E-C; E\u2019s neighbours are exactly A and C — nothing else.',
              'Run argument (i): in a Hamilton circuit, every vertex is entered once and left once — so E\u2019s circuit-neighbours (the vertex before and after E in the tour) must be its graph-neighbours A and C, and the circuit contains the consecutive stretch A-E-C (or C-E-A).',
              'Run argument (ii): remove E from consideration — the tour must also visit B and D, entering and leaving each once; with A and C both already used as E\u2019s brackets, the remaining stretch must run from A\u2019s other side to C\u2019s other side through B and D — B and D must be consecutive — demanding the edge D-B (or B-D), which the register refuses: D\u2019s neighbours are A and C only.',
              'Exhibit the partial: the square A-B-C-D-A IS a 4-circuit through four of the five vertices — a Hamilton circuit on the envelope minus E — the best the register offers.',
              'Conclude: both arguments are the engine\u2019s exhaustive verdict in prose — no tour threads all five, and each argument alone suffices; the pair teaches the two standard refutation moves (pinned low-degree vertex; missing forced edge).',
            ],
            answer: 'E\u2019s degree-2 pins the stretch A-E-C into any Hamilton circuit; the remaining closure needs the B-D edge, which does not exist — so no Hamilton circuit exists; the square A-B-C-D-A is the maximal 4-circuit on four of the five vertices.',
          },
          {
            q: 'Run Ore\u2019s check on the envelope (non-adjacent pairs and their degree sums), run Dirac\u2019s check beside it, and explain — with the C₆ counterexample — why BOTH failures leave the Hamilton question genuinely open, then settle the envelope by the argument of the previous item.',
            solution: [
              'List the non-adjacent pairs of the envelope: B-D, B-E, D-E — every other pair (A-B, B-C, C-D, D-A, A-E, E-C) is an edge.',
              'Run Ore on each: deg(B) + deg(D) = 2 + 2 = 4; deg(B) + deg(E) = 2 + 2 = 4; deg(D) + deg(E) = 2 + 2 = 4 — every non-adjacent sum sits below n = 5, so the hypothesis fails at all three pairs.',
              'Run Dirac beside it: n/2 = 2.5, and B, D, E all sit at degree 2 below the bound — the hypothesis fails at exactly B and D (and E).',
              'Explain the openness: both theorems are SUFFICIENT — their failure certifies nothing. The C₆ counterexample: every degree 2 < 3 = n/2 and every non-adjacent pair sums to 4 < 6, both hypotheses failing — yet the ring v\u2081-v\u2082-v\u2083-v\u2084-v\u2085-v\u2086-v\u2081 IS a Hamilton circuit.',
              'Settle the envelope independently: the E-degree-2 argument and the missing D-B edge (the previous item\u2019s two moves) prove NO circuit exists — the bounds\u2019 silence resolved by direct argument, which is the standing method: cite the bound when it applies, argue directly when it is silent.',
            ],
            answer: 'Ore fails on all three non-adjacent pairs (each sums to 4 < 5) and Dirac fails at B, D, E — but failure is silence, as C₆ (both hypotheses failing, circuit existing) proves; the envelope is settled by argument: A-E-C forced, B-D missing — no Hamilton circuit.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'RESEARCH. Prove the 0-or-2 law both directions: a connected multigraph G has an Euler path if and only if exactly 0 or exactly 2 vertices have odd degree.',
            solution: [
              'Set up the forward direction (necessity): let P be an Euler path from s to t. Every INTERIOR vertex v (v \u2260 s, t) is entered exactly as often as it is left — and since every edge is used exactly once, the entries and departures pair up all of v\u2019s edge-ends two at a time — so deg(v) is even.',
              'Handle the ends: if s = t the walk is closed and the same pairing forces deg(s) even — the 0-odd circuit case. If s \u2260 t, then s is left once more than it is entered and t entered once more than left — deg(s) and deg(t) are odd, and they are the ONLY odd vertices: exactly 2.',
              'Set up the backward direction (sufficiency): if exactly 2 vertices are odd — call them s and t — ADD the temporary edge s-t: every degree is now even (s and t each gain one), and the augmented graph stays connected.',
              'Build the circuit: by the even-degree law (the circuit half, proved in the lesson), the augmented graph owns an Euler circuit; start walking it from s along the temporary edge s-t — the rest of the circuit is a closed walk through every ORIGINAL edge, read as a path from s to t.',
              'Verify and conclude: the constructed walk uses every original edge exactly once, opens at s, closes at t — an Euler path. Thus both directions are proved, and the 0-odd case is the circuit case: 0 or 2, nothing else, exactly as the handshake lemma\u2019s parity (6.1\u2019s corollary — the odd count is always even) anticipates.',
            ],
            answer: 'Necessity: interior vertices pair their edge-ends two at a time (even degrees); the two ends of an open Euler path are the only odd vertices. Sufficiency: add a temporary edge between the two odd vertices, take the Euler circuit the even-law grants, and read it minus that edge — an Euler path between them. Exactly 0 or 2 odd, proved both ways.',
          },
          {
            q: 'RESEARCH. Prove the bridge-cycle law both directions by contradiction: an edge of a connected graph is a bridge if and only if it lies on no circuit.',
            solution: [
              'Set up direction 1 (bridge \u21d2 no circuit): suppose, for contradiction, that the bridge e = uv lies on a circuit C. Remove e from the graph: the circuit C minus e still connects u to v through its other side (a circuit broken at one edge leaves a path between the edge\u2019s endpoints).',
              'Push the contradiction: then u and v are still connected after e\u2019s removal, and so is every other pair — any pre-removal path using e re-routes through the C-minus-e path — so e did NOT disconnect the graph, contradicting that e is a bridge. Hence a bridge lies on no circuit.',
              'Set up direction 2 (no circuit \u21d2 bridge): suppose e = uv lies on no circuit but is not a bridge — so after removing e, the graph stays connected, and u and v are joined by some path P in G \u2212 e.',
              'Push the contradiction: but then P together with e forms a circuit — the path P from u to v closed by the edge e back to u — so e LIES on a circuit, contradicting the hypothesis. Hence an edge on no circuit is a bridge.',
              'Conclude the equivalence and cash the standing insight: bridges are exactly the circuit-free edges — the two structures partition the edge set of every graph, which is why P₅ (no circuits) is all bridges while the envelope (every edge on a circuit) owns none.',
            ],
            answer: 'Direction 1: a bridge on a circuit would not disconnect — the circuit\u2019s other side re-routes — contradiction. Direction 2: a non-bridge e leaves u-v connected without e, and that path plus e IS a circuit — contradiction. Hence bridge \u27fa no circuit: bridges and cycles partition the edges, P₅ all bridges, the envelope none.',
          },
        ] },
      ],
    },
  ],
}
