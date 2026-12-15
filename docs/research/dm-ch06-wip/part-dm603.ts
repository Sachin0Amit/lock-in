import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm603.ts — DM RUN 6 seat C: lesson 6.3, Bipartite Graphs, Matchings
 * and Hall's Theorem. The authored body rides the staged-saves protocol per
 * spec-dm603.md; consts named dm603c / f603 — the cross-seat collision law.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family    */
/* on warm paper, the dm chapter-6 graph-world hues per the master     */
/* plan; same hex register as the sibling seats)                       */
/* ------------------------------------------------------------------ */
const dm603c = {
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
const f603 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm603 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm603Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm603c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f603}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm603Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm603c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f603}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm603c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm603Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm603c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm603Dot = (x: number, y: number, color = dm603c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm603Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm603Badge = (
  x: number, y: number, s: string,
  fill = dm603c.panel, stroke = dm603c.teal, color = dm603c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm603Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm603Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm603Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm603c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm603Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm603Smooth = (
  pts: Array<[number, number]>, color = dm603c.green, w = 2.6, dash = '',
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
const dm603Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** subscripted vertex labels: h1 to h₁, j4 to j₄ — the house convention */
const dm603Subs: Record<string, string> = {
  h1: 'h₁', h2: 'h₂', h3: 'h₃',
  j1: 'j₁', j2: 'j₂', j3: 'j₃', j4: 'j₄',
}
const dm603Lab = (s: string): string => dm603Subs[s] ?? s

/** the committee register layout, shared by F1 / F5 / F9-style panels */
const dm603Committee = (
  hx: number, jx: number, hy0: number, dy: number, jys: number[],
): { H: Record<string, [number, number]>; J: Record<string, [number, number]> } => ({
  H: { h1: [hx, hy0], h2: [hx, hy0 + dy], h3: [hx, hy0 + 2 * dy] },
  J: { j1: [jx, jys[0]], j2: [jx, jys[1]], j3: [jx, jys[2]], j4: [jx, jys[3]] },
})

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the pinned committee register drawn bipartite:     */
/* houses {h1, h2, h3} left, jobs {j1..j4} right, the six pinned       */
/* eligibility edges all crossing — the lesson's running register       */
/* ------------------------------------------------------------------ */
const dm603F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm603Txt(380, 18, 'THE COMMITTEE REGISTER — THREE HOUSES, FOUR JOBS, SIX ELIGIBILITY EDGES', 12.5, dm603c.ink, 'middle', '700'))
  // left panel — the two-camp drawing
  parts.push(dm603Rect(26, 38, 430, 346, 10, dm603c.panel, 0.4, dm603c.sep, 1.6))
  parts.push(dm603Txt(241, 58, 'THE TWO-CAMP DRAWING — EVERY EDGE CROSSES', 10, dm603c.tealInk, 'middle', '700'))
  const { H, J } = dm603Committee(140, 420, 128, 85, [100, 165, 230, 295])
  const E: Array<[string, string]> = [['h1', 'j1'], ['h1', 'j2'], ['h2', 'j1'], ['h2', 'j3'], ['h3', 'j3'], ['h3', 'j4']]
  for (const [a, b] of E) parts.push(dm603Line(H[a][0], H[a][1], J[b][0], J[b][1], dm603c.green, 2.6))
  parts.push(dm603Halo(232, 104, 'h₁–j₁', 9, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Halo(226, 150, 'h₁–j₂', 9, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Halo(334, 146, 'h₂–j₁', 9, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Halo(280, 220, 'h₂–j₃', 9, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Halo(238, 262, 'h₃–j₃', 9, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Halo(334, 292, 'h₃–j₄', 9, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(140, 78, 'THE HOUSES — PART V₁', 10, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(420, 78, 'THE JOBS — PART V₂', 10, dm603c.tealInk, 'middle', '700'))
  for (const s of ['h1', 'h2', 'h3']) {
    const [x, y] = H[s]
    parts.push(dm603Rect(x - 18, y - 15, 36, 30, 8, dm603c.white, 1, dm603c.teal, 2.4))
    parts.push(dm603Txt(x, y + 5.5, dm603Lab(s), 13, dm603c.ink, 'middle', '700'))
  }
  for (const s of ['j1', 'j2', 'j3', 'j4']) {
    const [x, y] = J[s]
    parts.push(dm603Rect(x - 18, y - 15, 36, 30, 8, dm603c.white, 1, dm603c.amber, 2.4))
    parts.push(dm603Txt(x, y + 5.5, dm603Lab(s), 13, dm603c.ink, 'middle', '700'))
  }
  parts.push(dm603Txt(241, 366, 'each edge is a house that can staff a job — nothing joins two houses, nothing joins two jobs', 9, dm603c.mid, 'middle'))
  // right panel — the object as sets
  parts.push(dm603Rect(478, 38, 256, 346, 10, dm603c.white, 0.9, dm603c.sep, 1.6))
  parts.push(dm603Txt(606, 58, 'THE OBJECT, WRITTEN AS SETS', 10.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(606, 84, 'V₁ = {h₁, h₂, h₃} — the houses', 10.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(606, 104, 'V₂ = {j₁, j₂, j₃, j₄} — the jobs', 10.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(606, 134, 'E = {h₁–j₁, h₁–j₂, h₂–j₁,', 11, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(606, 152, 'h₂–j₃, h₃–j₃, h₃–j₄}', 11, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(606, 172, 'six eligibility edges — all crossing', 9.5, dm603c.mid, 'middle'))
  parts.push(dm603Line(498, 190, 714, 190, dm603c.sep, 1.4))
  parts.push(dm603Txt(606, 210, 'THE CENSUS', 10, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(606, 232, '7 vertices · 6 edges · connected', 10, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(606, 254, '6 edges on 7 vertices — a TREE:', 9.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(606, 272, 'no cycle at all — vacuously no odd cycle', 9.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Badge(606, 316, 'BIPARTITE — TWO CAMPS, ALL CROSS', dm603c.panel, dm603c.green, dm603c.green, 8.5))
  parts.push(dm603Txt(606, 352, 'colour houses teal, jobs amber — the', 8.5, dm603c.mid, 'middle'))
  parts.push(dm603Txt(606, 368, 'two-colouring test passes on all six edges', 8.5, dm603c.mid, 'middle'))
  // census strip
  parts.push(dm603Rect(26, 396, 708, 46, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 414, 'the two-camp rule: a BIPARTITE graph splits its vertices into two parts V₁ and V₂ with every edge running between the parts and none within — the register is the fest\u2019s eligibility rolls', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 432, 'h₁ can staff j₁ and j₂; h₂ can staff j₁ and j₃; h₃ can staff j₃ and j₄ — six of the twelve possible house-job pairs, each pair chosen by the rolls', 9.5, dm603c.tealInk, 'middle'))
  parts.push(dm603Txt(380, 462, 'the engine pinned this register before the prose: bipartite with parts {h₁, h₂, h₃} and {j₁, j₂, j₃, j₄} — the two-colouring houses teal, jobs amber', 10, dm603c.ink, 'middle'))
  return dm603Svg(760, 474, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the two-colouring test panel: C6 coloured yes;     */
/* C5 the odd-cycle refusal at the closing edge                        */
/* ------------------------------------------------------------------ */
const dm603F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm603Txt(380, 18, 'THE TWO-COLOURING TEST — C₆ PASSES, C₅ REFUSES AT THE CLOSING EDGE', 12.5, dm603c.ink, 'middle', '700'))
  // left panel — C6, the pass
  parts.push(dm603Rect(26, 38, 354, 346, 10, dm603c.panel, 0.4, dm603c.sep, 1.6))
  parts.push(dm603Txt(203, 58, 'C₆ — ALTERNATE AROUND, CLOSE CLEANLY', 10, dm603c.tealInk, 'middle', '700'))
  const r6 = (a: number): [number, number] => {
    const rad = (a * Math.PI) / 180
    return [203 + 92 * Math.cos(rad), 208 - 94 * Math.sin(rad)]
  }
  const p6: Array<[number, number]> = [r6(90), r6(30), r6(-30), r6(-90), r6(-150), r6(150)]
  const cyc6: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]
  for (const [i, j] of cyc6) parts.push(dm603Line(p6[i][0], p6[i][1], p6[j][0], p6[j][1], dm603c.green, 2.6))
  for (let i = 0; i < 6; i++) {
    const [x, y] = p6[i]
    const teal = i % 2 === 0
    parts.push(dm603Rect(x - 15, y - 15, 30, 30, 9, teal ? dm603c.faint : dm603c.panel, 1, teal ? dm603c.teal : dm603c.amber, 2.4))
    parts.push(dm603Txt(x, y + 5, String(i + 1), 12.5, dm603c.ink, 'middle', '700'))
  }
  parts.push(dm603Halo(140, 208, 'teal–amber ✓', 9, dm603c.green, 'end', '700'))
  parts.push(dm603Txt(203, 330, '6 flips around the ring — an EVEN count —', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(203, 348, 'the closing edge 6–1 joins OPPOSITE colours ✓', 9.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Badge(203, 380, 'C₆ IS BIPARTITE — THE COLOURING EXISTS', dm603c.panel, dm603c.green, dm603c.green, 8.5))
  // right panel — C5, the refusal
  parts.push(dm603Rect(404, 38, 330, 346, 10, dm603c.panel, 0.4, dm603c.sep, 1.6))
  parts.push(dm603Txt(569, 58, 'C₅ — THE ODD REFUSAL', 10, dm603c.tealInk, 'middle', '700'))
  const r5 = (a: number): [number, number] => {
    const rad = (a * Math.PI) / 180
    return [569 + 95 * Math.cos(rad), 208 - 95 * Math.sin(rad)]
  }
  const p5: Array<[number, number]> = [r5(90), r5(162), r5(234), r5(306), r5(18)]
  const ring5: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [3, 4]]
  for (const [i, j] of ring5) parts.push(dm603Line(p5[i][0], p5[i][1], p5[j][0], p5[j][1], dm603c.green, 2.6))
  // the closing edge 5-1 — the clash, drawn red
  parts.push(dm603Line(p5[4][0], p5[4][1], p5[0][0], p5[0][1], dm603c.red, 3.6))
  const col5 = [true, false, true, false, true]
  for (let i = 0; i < 5; i++) {
    const [x, y] = p5[i]
    const teal = col5[i]
    parts.push(dm603Rect(x - 15, y - 15, 30, 30, 9, teal ? dm603c.faint : dm603c.panel, 1, teal ? dm603c.teal : dm603c.amber, 2.4))
    parts.push(dm603Txt(x, y + 5, String(i + 1), 12.5, dm603c.ink, 'middle', '700'))
  }
  parts.push(dm603Halo(636, 152, 'CLASH', 10, dm603c.red, 'start', '700'))
  parts.push(dm603Txt(569, 322, '5 flips around the ring — an ODD count —', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(569, 340, 'the closing edge 5–1 joins SAME colours', 9.5, dm603c.red, 'middle', '700'))
  parts.push(dm603Badge(569, 372, 'C₅ IS NOT BIPARTITE — THE OBSTRUCTION', dm603c.panel2, dm603c.red, dm603c.red, 8.5))
  // census strip
  parts.push(dm603Rect(26, 396, 708, 46, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 414, 'the law, engine-pinned: a graph is bipartite IF AND ONLY IF it contains no odd cycle — C₆\u2019s only cycle has length 6 (even), so it two-colours; C₅ IS an odd cycle, so it cannot', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 432, 'walk any cycle and the colours must alternate step by step: after an odd number of steps you are back at the STARTING colour exactly when the closing edge needed the OTHER one', 9.5, dm603c.tealInk, 'middle'))
  parts.push(dm603Txt(380, 462, 'the exam move: to REFUTE bipartiteness, exhibit one odd cycle; to CERTIFY it, exhibit the two-colouring — C₆ and C₅ are the two canonical witnesses', 10, dm603c.ink, 'middle'))
  return dm603Svg(760, 474, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the complete bipartite family: K(3, 3) with 9      */
/* edges and K(2, 3) with 6, both counted by the mn law                 */
/* ------------------------------------------------------------------ */
const dm603F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm603Txt(380, 18, 'THE COMPLETE BIPARTITE FAMILY — EVERY CROSS PAIR AN EDGE: THE mn LAW', 12.5, dm603c.ink, 'middle', '700'))
  // left panel — K(3,3)
  parts.push(dm603Rect(26, 38, 354, 330, 10, dm603c.panel, 0.4, dm603c.sep, 1.6))
  parts.push(dm603Txt(203, 58, 'K₃,₃ — TWO CAMPS OF THREE', 10.5, dm603c.tealInk, 'middle', '700'))
  const L33: Array<[string, number, number]> = [['a₁', 108, 128], ['a₂', 108, 198], ['a₃', 108, 268]]
  const R33: Array<[string, number, number]> = [['b₁', 298, 128], ['b₂', 298, 198], ['b₃', 298, 268]]
  for (const [, xa, ya] of L33) for (const [, xb, yb] of R33) parts.push(dm603Line(xa, ya, xb, yb, dm603c.green, 1.7))
  for (const [s, x, y] of L33) {
    parts.push(dm603Rect(x - 17, y - 15, 34, 30, 8, dm603c.white, 1, dm603c.teal, 2.2))
    parts.push(dm603Txt(x, y + 5.5, s, 12.5, dm603c.ink, 'middle', '700'))
  }
  for (const [s, x, y] of R33) {
    parts.push(dm603Rect(x - 17, y - 15, 34, 30, 8, dm603c.white, 1, dm603c.amber, 2.2))
    parts.push(dm603Txt(x, y + 5.5, s, 12.5, dm603c.ink, 'middle', '700'))
  }
  parts.push(dm603Txt(108, 100, 'PART OF SIZE 3', 8.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(298, 100, 'PART OF SIZE 3', 8.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Badge(203, 312, 'K₃,₃ — 3 × 3 = 9 EDGES ✓', dm603c.panel, dm603c.green, dm603c.green, 9.5))
  parts.push(dm603Txt(203, 348, 'every vertex degree 3 — sum 18 = 2 × 9', 9.5, dm603c.tealInk, 'middle', '700'))
  // right panel — K(2,3)
  parts.push(dm603Rect(404, 38, 330, 330, 10, dm603c.panel, 0.4, dm603c.sep, 1.6))
  parts.push(dm603Txt(569, 58, 'K₂,₃ — CAMPS OF TWO AND THREE', 10.5, dm603c.tealInk, 'middle', '700'))
  const L23: Array<[string, number, number]> = [['a₁', 478, 160], ['a₂', 478, 250]]
  const R23: Array<[string, number, number]> = [['b₁', 664, 130], ['b₂', 664, 205], ['b₃', 664, 280]]
  for (const [, xa, ya] of L23) for (const [, xb, yb] of R23) parts.push(dm603Line(xa, ya, xb, yb, dm603c.green, 1.9))
  for (const [s, x, y] of L23) {
    parts.push(dm603Rect(x - 17, y - 15, 34, 30, 8, dm603c.white, 1, dm603c.teal, 2.2))
    parts.push(dm603Txt(x, y + 5.5, s, 12.5, dm603c.ink, 'middle', '700'))
  }
  for (const [s, x, y] of R23) {
    parts.push(dm603Rect(x - 17, y - 15, 34, 30, 8, dm603c.white, 1, dm603c.amber, 2.2))
    parts.push(dm603Txt(x, y + 5.5, s, 12.5, dm603c.ink, 'middle', '700'))
  }
  parts.push(dm603Txt(478, 128, 'CAMP OF 2', 8.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(664, 100, 'CAMP OF 3', 8.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Badge(569, 312, 'K₂,₃ — 2 × 3 = 6 EDGES ✓', dm603c.panel, dm603c.green, dm603c.green, 9.5))
  parts.push(dm603Txt(569, 348, 'degrees 3, 3 and 2, 2, 2 — sum 12 = 2 × 6', 9.5, dm603c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm603Rect(26, 388, 708, 44, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 406, 'the mn law: K(m, n) joins EVERY cross pair — m vertices times n partners each — and no pair is ever counted twice, so the census is exactly m × n with no halving', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 424, 'K₃,₃ carries 3 × 3 = 9 edges, every degree 3, degree sum 18 = 2 × 9; K₂,₃ carries 2 × 3 = 6 edges, the 2-camp of degree 3 and the 3-camp of degree 2, sum 12 = 2 × 6', 9.5, dm603c.tealInk, 'middle'))
  parts.push(dm603Txt(380, 450, 'in K(m, n) the camp sizes SWAP into the degrees: every vertex of the m-camp has degree n, every vertex of the n-camp has degree m — the handshake lemma audits both counts', 10, dm603c.ink, 'middle'))
  return dm603Svg(760, 462, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the bipartite adjacency matrix in block form:      */
/* zero diagonal blocks, the register in the 3 x 4 biadjacency B       */
/* ------------------------------------------------------------------ */
const dm603F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm603Txt(380, 18, 'THE BIPARTITE MATRIX — ZERO DIAGONAL BLOCKS, THE WHOLE REGISTER IN B', 12.5, dm603c.ink, 'middle', '700'))
  // left panel — the 7 x 7 block form
  parts.push(dm603Rect(26, 38, 354, 352, 10, dm603c.panel, 0.4, dm603c.sep, 1.6))
  parts.push(dm603Txt(203, 58, 'THE 7 × 7 BLOCK FORM', 10.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Rect(86, 92, 99, 99, 4, dm603c.faint, 0.5, dm603c.sep, 1.4))
  parts.push(dm603Txt(135, 147, '0', 17, dm603c.mid, 'middle', '700'))
  parts.push(dm603Rect(185, 92, 131, 99, 4, dm603c.white, 0.95, dm603c.green, 2.2))
  parts.push(dm603Txt(250, 148, 'B', 20, dm603c.green, 'middle', '700'))
  parts.push(dm603Rect(86, 191, 99, 131, 4, dm603c.white, 0.95, dm603c.teal, 2.2))
  parts.push(dm603Txt(135, 261, 'Bᵀ', 18, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Rect(185, 191, 131, 131, 4, dm603c.faint, 0.5, dm603c.sep, 1.4))
  parts.push(dm603Txt(250, 261, '0', 17, dm603c.mid, 'middle', '700'))
  parts.push(dm603Txt(66, 145, 'V₁', 11, dm603c.tealInk, 'end', '700'))
  parts.push(dm603Txt(66, 258, 'V₂', 11, dm603c.tealInk, 'end', '700'))
  parts.push(dm603Txt(135, 82, 'V₁', 11, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(250, 82, 'V₂', 11, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(203, 346, 'rows h₁, h₂, h₃ then j₁..j₄ — columns the same', 8.5, dm603c.mid, 'middle'))
  parts.push(dm603Txt(203, 368, 'the diagonal blocks are ALL-ZERO: no inside edges', 9, dm603c.ink, 'middle', '700'))
  // right panel — the biadjacency register B
  parts.push(dm603Rect(404, 38, 330, 352, 10, dm603c.white, 0.9, dm603c.sep, 1.6))
  parts.push(dm603Txt(569, 58, 'THE BIADJACENCY REGISTER B — 3 × 4', 10.5, dm603c.tealInk, 'middle', '700'))
  const bx = [486, 537, 588, 639]
  const by = [92, 122, 152]
  const heads = ['j₁', 'j₂', 'j₃', 'j₄']
  heads.forEach((s, i) => parts.push(dm603Txt(bx[i] + 25, 86, s, 10, dm603c.tealInk, 'middle', '700')))
  const rowsB = ['h₁', 'h₂', 'h₃']
  const ones: Array<[number, number]> = [[0, 0], [0, 1], [1, 0], [1, 2], [2, 2], [2, 3]]
  const isOne = (r: number, c: number): boolean => ones.some(([a, b]) => a === r && b === c)
  for (let r = 0; r < 3; r++) {
    parts.push(dm603Txt(470, by[r] + 20, rowsB[r], 10.5, dm603c.tealInk, 'end', '700'))
    for (let c = 0; c < 4; c++) {
      const one = isOne(r, c)
      parts.push(dm603Rect(bx[c], by[r], 50, 30, 4, one ? dm603c.panel : dm603c.white, 1, one ? dm603c.amber : dm603c.sep, one ? 1.9 : 1.2))
      parts.push(dm603Txt(bx[c] + 25, by[r] + 21, one ? '1' : '0', 12, one ? dm603c.ink : dm603c.mid, 'middle', '700'))
    }
  }
  const colSums = ['2', '1', '2', '1']
  colSums.forEach((s, i) => parts.push(dm603Txt(bx[i] + 25, 196, s, 10.5, dm603c.tealInk, 'middle', '700')))
  parts.push(dm603Txt(470, 196, 'Σcol', 8.5, dm603c.tealInk, 'end', '700'))
  for (let r = 0; r < 3; r++) parts.push(dm603Txt(700, by[r] + 20, ['2', '2', '2'][r], 10.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(716, by[1] + 20, 'Σrow', 8.5, dm603c.tealInk, 'start', '700'))
  parts.push(dm603Badge(569, 240, 'SIX 1s — SIX EDGES', dm603c.panel, dm603c.green, dm603c.green, 9.5))
  parts.push(dm603Txt(569, 268, 'row sums = house degrees 2, 2, 2', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(569, 288, 'column sums = job degrees 2, 1, 2, 1', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(569, 312, 'Bᵀ is B mirrored — one block', 9, dm603c.mid, 'middle'))
  parts.push(dm603Txt(569, 328, 'determines the whole matrix', 9, dm603c.mid, 'middle'))
  parts.push(dm603Txt(569, 356, '12 cells store what 49 once did', 9.5, dm603c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm603Rect(26, 402, 708, 44, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 420, 'order the vertices V₁ first, V₂ second, and the adjacency matrix of 6.2 falls into the block shape: the two diagonal blocks all-zero (no edge inside a camp), the off-diagonal blocks B and Bᵀ', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 438, 'the zero diagonal blocks ARE the bipartite law made storable — hand a matrix in this form and you have PROVEN the graph bipartite, the parts being the index blocks', 9.5, dm603c.tealInk, 'middle'))
  parts.push(dm603Txt(380, 464, 'the storage economy is real: Data Structures stores the register by B alone — 3 × 4 = 12 cells for the committee world, against 7 × 7 = 49 in full adjacency', 10, dm603c.ink, 'middle'))
  return dm603Svg(760, 476, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the pinned matching drawn bold: h1-j2, h2-j1,      */
/* h3-j3 (size 3, every house paired), j4 unmatched and free          */
/* ------------------------------------------------------------------ */
const dm603F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm603Txt(380, 18, 'THE PINNED MATCHING — h₁–j₂, h₂–j₁, h₃–j₃: SIZE 3, ALL HOUSES PAIRED', 12.5, dm603c.ink, 'middle', '700'))
  // left panel — the drawing with matched edges bold
  parts.push(dm603Rect(26, 38, 430, 346, 10, dm603c.panel, 0.4, dm603c.sep, 1.6))
  parts.push(dm603Txt(241, 58, 'BOLD = CHOSEN — NO TWO SHARE A VERTEX', 10, dm603c.tealInk, 'middle', '700'))
  const { H, J } = dm603Committee(140, 420, 128, 85, [100, 165, 230, 295])
  const E: Array<[string, string]> = [['h1', 'j1'], ['h1', 'j2'], ['h2', 'j1'], ['h2', 'j3'], ['h3', 'j3'], ['h3', 'j4']]
  const matched: Array<[string, string]> = [['h1', 'j2'], ['h2', 'j1'], ['h3', 'j3']]
  const inMatch = (a: string, b: string): boolean => matched.some(([x, y]) => x === a && y === b)
  for (const [a, b] of E) {
    parts.push(dm603Line(H[a][0], H[a][1], J[b][0], J[b][1], inMatch(a, b) ? dm603c.orange : dm603c.green, inMatch(a, b) ? 5 : 1.6))
  }
  parts.push(dm603Halo(226, 150, 'h₁–j₂', 10, dm603c.orange, 'middle', '700'))
  parts.push(dm603Halo(334, 146, 'h₂–j₁', 10, dm603c.orange, 'middle', '700'))
  parts.push(dm603Halo(238, 262, 'h₃–j₃', 10, dm603c.orange, 'middle', '700'))
  parts.push(dm603Txt(140, 78, 'EVERY HOUSE MATCHED', 9.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(420, 78, 'j₄ UNMATCHED', 9.5, dm603c.red, 'middle', '700'))
  for (const s of ['h1', 'h2', 'h3']) {
    const [x, y] = H[s]
    parts.push(dm603Rect(x - 18, y - 15, 36, 30, 8, dm603c.panel2, 1, dm603c.orange, 2.4))
    parts.push(dm603Txt(x, y + 5.5, dm603Lab(s), 13, dm603c.ink, 'middle', '700'))
  }
  for (const s of ['j1', 'j2', 'j3', 'j4']) {
    const [x, y] = J[s]
    const free = s === 'j4'
    parts.push(dm603Rect(x - 18, y - 15, 36, 30, 8, free ? dm603c.white : dm603c.panel2, 1, free ? dm603c.red : dm603c.orange, 2.4))
    parts.push(dm603Txt(x, y + 5.5, dm603Lab(s), 13, dm603c.ink, 'middle', '700'))
  }
  parts.push(dm603Badge(420, 330, 'FREE — NO HOUSE LEFT', dm603c.panel2, dm603c.red, dm603c.red, 7.5))
  parts.push(dm603Txt(241, 366, 'the chosen three: houses distinct, jobs j₂, j₁, j₃ distinct — a matching of size 3', 9, dm603c.mid, 'middle'))
  // right panel — the assignment ledger
  parts.push(dm603Rect(478, 38, 256, 346, 10, dm603c.white, 0.9, dm603c.sep, 1.6))
  parts.push(dm603Txt(606, 58, 'THE ASSIGNMENT LEDGER', 10.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(606, 88, 'h₁ → j₂', 13, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(606, 112, 'h₂ → j₁', 13, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(606, 136, 'h₃ → j₃', 13, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(606, 164, 'three edges — six vertices busy', 9.5, dm603c.mid, 'middle'))
  parts.push(dm603Txt(606, 190, 'every house matched — PERFECT on V₁', 9.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(606, 212, 'j₄ unmatched — imperfect on V₂', 9.5, dm603c.red, 'middle', '700'))
  parts.push(dm603Txt(606, 238, 'no job serves two houses — the rule', 9.5, dm603c.mid, 'middle'))
  parts.push(dm603Txt(606, 256, 'holds on every chosen edge', 9.5, dm603c.mid, 'middle'))
  parts.push(dm603Badge(606, 296, 'MAXIMUM — SIZE 3 = min(3, 4)', dm603c.panel, dm603c.green, dm603c.green, 8.5))
  parts.push(dm603Txt(606, 330, 'the ceiling is honest arithmetic:', 9, dm603c.mid, 'middle'))
  parts.push(dm603Txt(606, 348, 'one edge per house at most — 3 houses', 9, dm603c.mid, 'middle'))
  // census strip
  parts.push(dm603Rect(26, 396, 708, 46, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 414, 'a MATCHING is a set of edges no two of which share an endpoint — each house staffs at most one job, each job is staffed by at most one house: an assignment in the everyday sense', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 432, 'the pinned triple {h₁–j₂, h₂–j₁, h₃–j₃} has size 3 — it is maximum (the ceiling min(3, 4) = 3 attained) and complete on the houses, with j₄ the unavoidable leftover', 9.5, dm603c.tealInk, 'middle'))
  parts.push(dm603Txt(380, 462, 'j₄\u2019s only eligible house is h₃, already busy at j₃ — so the fourth job goes unstaffed: the smaller camp served whole, the larger camp with leftovers', 10, dm603c.ink, 'middle'))
  return dm603Svg(760, 474, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — maximal versus maximum side by side: the maximal   */
/* {h1-j1, h3-j3} of size 2 that cannot grow, beside the maximum 3     */
/* ------------------------------------------------------------------ */
const dm603F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm603Txt(380, 18, 'MAXIMAL VERSUS MAXIMUM — A SIZE-2 MATCHING THAT CANNOT GROW', 12.5, dm603c.ink, 'middle', '700'))
  // left panel — the maximal size 2
  parts.push(dm603Rect(26, 38, 354, 352, 10, dm603c.panel, 0.4, dm603c.sep, 1.6))
  parts.push(dm603Txt(203, 58, 'MAXIMAL — SIZE 2, STUCK', 10.5, dm603c.tealInk, 'middle', '700'))
  {
    const { H, J } = dm603Committee(96, 310, 130, 90, [105, 165, 225, 285])
    const E: Array<[string, string]> = [['h1', 'j1'], ['h1', 'j2'], ['h2', 'j1'], ['h2', 'j3'], ['h3', 'j3'], ['h3', 'j4']]
    const m = (a: string, b: string): boolean => (a === 'h1' && b === 'j1') || (a === 'h3' && b === 'j3')
    for (const [a, b] of E) parts.push(dm603Line(H[a][0], H[a][1], J[b][0], J[b][1], m(a, b) ? dm603c.green : dm603c.sep, m(a, b) ? 4.5 : 1.5))
    parts.push(dm603Halo(203, 116, '×', 12, dm603c.red, 'middle', '700'))
    parts.push(dm603Halo(150, 132, '×', 12, dm603c.red, 'end', '700'))
    parts.push(dm603Halo(256, 178, '×', 12, dm603c.red, 'middle', '700'))
    parts.push(dm603Halo(256, 282, '×', 12, dm603c.red, 'middle', '700'))
    for (const s of ['h1', 'h2', 'h3']) {
      const [x, y] = H[s]
      const stranded = s === 'h2'
      parts.push(dm603Rect(x - 16, y - 14, 32, 28, 8, stranded ? dm603c.panel2 : dm603c.white, 1, stranded ? dm603c.red : dm603c.green, 2.2))
      parts.push(dm603Txt(x, y + 5, dm603Lab(s), 12, dm603c.ink, 'middle', '700'))
    }
    for (const s of ['j1', 'j2', 'j3', 'j4']) {
      const [x, y] = J[s]
      parts.push(dm603Rect(x - 16, y - 14, 32, 28, 8, dm603c.white, 1, dm603c.green, 2.2))
      parts.push(dm603Txt(x, y + 5, dm603Lab(s), 12, dm603c.ink, 'middle', '700'))
    }
    parts.push(dm603Txt(96, 316, 'h₂ stranded — j₁ and j₃ both taken', 9, dm603c.red, 'start', '700'))
    parts.push(dm603Txt(96, 334, '× = blocked: an endpoint already matched', 8.5, dm603c.mid, 'start'))
    parts.push(dm603Badge(203, 366, 'NOTHING FITS — MAXIMAL, SIZE 2', dm603c.panel2, dm603c.orange, dm603c.ink, 8.5))
  }
  // right panel — the maximum size 3
  parts.push(dm603Rect(404, 38, 330, 352, 10, dm603c.panel, 0.4, dm603c.sep, 1.6))
  parts.push(dm603Txt(569, 58, 'MAXIMUM — SIZE 3, THE CEILING', 10.5, dm603c.tealInk, 'middle', '700'))
  {
    const { H, J } = dm603Committee(474, 688, 130, 90, [105, 165, 225, 285])
    const E: Array<[string, string]> = [['h1', 'j1'], ['h1', 'j2'], ['h2', 'j1'], ['h2', 'j3'], ['h3', 'j3'], ['h3', 'j4']]
    const m = (a: string, b: string): boolean => (a === 'h1' && b === 'j2') || (a === 'h2' && b === 'j1') || (a === 'h3' && b === 'j3')
    for (const [a, b] of E) parts.push(dm603Line(H[a][0], H[a][1], J[b][0], J[b][1], m(a, b) ? dm603c.orange : dm603c.sep, m(a, b) ? 4.5 : 1.5))
    for (const s of ['h1', 'h2', 'h3']) {
      const [x, y] = H[s]
      parts.push(dm603Rect(x - 16, y - 14, 32, 28, 8, dm603c.panel2, 1, dm603c.orange, 2.2))
      parts.push(dm603Txt(x, y + 5, dm603Lab(s), 12, dm603c.ink, 'middle', '700'))
    }
    for (const s of ['j1', 'j2', 'j3', 'j4']) {
      const [x, y] = J[s]
      parts.push(dm603Rect(x - 16, y - 14, 32, 28, 8, dm603c.white, 1, s === 'j4' ? dm603c.red : dm603c.orange, 2.2))
      parts.push(dm603Txt(x, y + 5, dm603Lab(s), 12, dm603c.ink, 'middle', '700'))
    }
    parts.push(dm603Badge(688, 322, 'FREE', dm603c.panel2, dm603c.red, dm603c.red, 7.5))
    parts.push(dm603Txt(569, 348, 'h₁–j₂, h₂–j₁, h₃–j₃ — every house paired', 9, dm603c.mid, 'middle'))
    parts.push(dm603Badge(569, 376, 'THE MAXIMUM, SIZE 3', dm603c.panel, dm603c.green, dm603c.green, 9))
  }
  // census strip
  parts.push(dm603Rect(26, 410, 708, 44, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 428, 'the distinction priced: MAXIMAL is local — no single edge can be added; MAXIMUM is global — no larger matching exists anywhere in the register; here the 2 is maximal while the maximum is 3', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 446, 'check maximality by exhaustion: h₁–j₂ blocked (h₁ busy), h₂–j₁ blocked (j₁ busy), h₂–j₃ blocked (j₃ busy), h₃–j₄ blocked (h₃ busy) — every edge of the register touches the size-2 choice', 9.5, dm603c.tealInk, 'middle'))
  parts.push(dm603Txt(380, 472, 'the ceiling: a matching uses at most one edge per vertex of each camp, so the size can never exceed min(|V₁|, |V₂|) — here min(3, 4) = 3, attained by the pinned triple', 10, dm603c.ink, 'middle'))
  return dm603Svg(760, 484, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the Hall verification table: the seven non-empty   */
/* subsets of {h1, h2, h3}, their neighbour sets, sizes, all passing    */
/* ------------------------------------------------------------------ */
const dm603F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm603Txt(380, 18, 'HALL\u2019S CONDITION ON THE COMMITTEE REGISTER — SEVEN SUBSETS, SEVEN PASSES', 12.5, dm603c.ink, 'middle', '700'))
  // the table
  const cell = (x: number, y: number, w: number, h: number, fill: string, op: number): string =>
    dm603Rect(x, y, w, h, 0, fill, op, dm603c.sep, 1.2)
  parts.push(cell(26, 40, 144, 32, dm603c.panel, 1))
  parts.push(cell(170, 40, 186, 32, dm603c.panel, 1))
  parts.push(cell(356, 40, 56, 32, dm603c.panel, 1))
  parts.push(cell(412, 40, 62, 32, dm603c.panel, 1))
  parts.push(cell(474, 40, 70, 32, dm603c.panel, 1))
  parts.push(dm603Txt(98, 61, 'the subset S', 9.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(263, 61, 'the neighbour set N(S)', 9.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(384, 61, '|S|', 10, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(443, 61, '|N(S)|', 9.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(509, 61, 'verdict', 9.5, dm603c.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string, string]> = [
    ['{h₁}', '{j₁, j₂}', '1', '2'],
    ['{h₂}', '{j₁, j₃}', '1', '2'],
    ['{h₃}', '{j₃, j₄}', '1', '2'],
    ['{h₁, h₂}', '{j₁, j₂, j₃}', '2', '3'],
    ['{h₁, h₃}', '{j₁, j₂, j₃, j₄}', '2', '4'],
    ['{h₂, h₃}', '{j₁, j₃, j₄}', '2', '3'],
    ['{h₁, h₂, h₃}', '{j₁, j₂, j₃, j₄}', '3', '4'],
  ]
  rows.forEach((r, i) => {
    const y = 72 + i * 42
    const fill = i % 2 === 0 ? dm603c.white : dm603c.panel
    const op = i % 2 === 0 ? 1 : 0.45
    parts.push(cell(26, y, 144, 42, fill, op))
    parts.push(cell(170, y, 186, 42, fill, op))
    parts.push(cell(356, y, 56, 42, fill, op))
    parts.push(cell(412, y, 62, 42, fill, op))
    parts.push(cell(474, y, 70, 42, dm603c.white, 1))
    parts.push(dm603Txt(98, y + 26, r[0], 11, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(263, y + 26, r[1], 11, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(384, y + 26, r[2], 11, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(443, y + 26, r[3], 11, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(509, y + 26, '✓ ' + r[3] + ' ≥ ' + r[2], 10.5, dm603c.green, 'middle', '700'))
  })
  parts.push(dm603Txt(285, 386, 'seven rows, seven passes — the union grows at least as fast as the set', 9.5, dm603c.tealInk, 'middle', '700'))
  // right panel — the verdict
  parts.push(dm603Rect(556, 40, 178, 372, 10, dm603c.white, 0.9, dm603c.sep, 1.6))
  parts.push(dm603Txt(645, 66, 'THE VERDICT', 10.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(645, 92, 'all seven rows pass —', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(645, 110, 'the engine checked every', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(645, 128, 'subset exhaustively: green', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Badge(645, 164, 'HALL SATISFIED', dm603c.panel, dm603c.green, dm603c.green, 10))
  parts.push(dm603Txt(645, 198, 'so a COMPLETE matching', 9.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(645, 216, 'of the houses exists —', 9.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(645, 234, 'Hall\u2019s theorem is the bridge', 9.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Line(576, 254, 714, 254, dm603c.sep, 1.4))
  parts.push(dm603Txt(645, 280, 'h₁ → j₂', 12, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(645, 302, 'h₂ → j₁', 12, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(645, 324, 'h₃ → j₃', 12, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(645, 354, 'size 3 — the pinned triple,', 9, dm603c.mid, 'middle'))
  parts.push(dm603Txt(645, 370, 'one witness of the theorem', 9, dm603c.mid, 'middle'))
  parts.push(dm603Txt(645, 398, 'every job sees a house:', 9, dm603c.mid, 'middle'))
  parts.push(dm603Txt(645, 412, 'no stranded cluster', 9, dm603c.mid, 'middle'))
  // census strip
  parts.push(dm603Rect(26, 422, 708, 44, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 440, 'how to run the check: list the non-empty subsets of the house camp in size order; compute N(S) as a UNION (duplicates die — j₁ appears in two neighbourhoods but counts once); compare sizes', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 458, 'the seven rows here: singles 2 ≥ 1 three times; pairs 3, 4, 3 against 2; the full set 4 ≥ 3 — every row green, so the complete matching exists', 9.5, dm603c.tealInk, 'middle'))
  parts.push(dm603Txt(380, 484, 'one failing row anywhere kills the verdict — the violation register of the next figure dies on its {a, b} row, and with it every hope of matching all three houses', 10, dm603c.ink, 'middle'))
  return dm603Svg(760, 494, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the Hall violation register: houses a, b, c; jobs  */
/* x, y; edges a-x, b-x, c-x, c-y — N({a,b}) = {x} highlighted         */
/* ------------------------------------------------------------------ */
const dm603F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm603Txt(380, 18, 'THE VIOLATION REGISTER — N({a, b}) = {x}: TWO HOUSES, ONE NEIGHBOUR', 12.5, dm603c.ink, 'middle', '700'))
  // left panel — the register with the culprit edges highlighted
  parts.push(dm603Rect(26, 38, 354, 352, 10, dm603c.panel, 0.4, dm603c.sep, 1.6))
  parts.push(dm603Txt(203, 58, 'THE REGISTER THAT CANNOT MATCH', 10.5, dm603c.tealInk, 'middle', '700'))
  const A: Record<string, [number, number]> = { a: [120, 120], b: [120, 200], c: [120, 280] }
  const X: Record<string, [number, number]> = { x: [300, 160], y: [300, 260] }
  parts.push(dm603Line(A.a[0], A.a[1], X.x[0], X.x[1], dm603c.red, 3.4))
  parts.push(dm603Line(A.b[0], A.b[1], X.x[0], X.x[1], dm603c.red, 3.4))
  parts.push(dm603Line(A.c[0], A.c[1], X.x[0], X.x[1], dm603c.sep, 2.2))
  parts.push(dm603Line(A.c[0], A.c[1], X.y[0], X.y[1], dm603c.green, 2.6))
  parts.push(dm603Halo(206, 130, 'a–x', 9.5, dm603c.red, 'middle', '700'))
  parts.push(dm603Halo(206, 184, 'b–x', 9.5, dm603c.red, 'middle', '700'))
  parts.push(dm603Halo(196, 218, 'c–x', 9, dm603c.mid, 'middle', '700'))
  parts.push(dm603Halo(206, 276, 'c–y', 9.5, dm603c.green, 'middle', '700'))
  parts.push(dm603Rect(X.x[0] - 19, X.x[1] - 17, 38, 34, 9, dm603c.panel2, 1, dm603c.red, 2.6))
  parts.push(dm603Txt(X.x[0], X.x[1] + 5.5, 'x', 13.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Rect(X.y[0] - 19, X.y[1] - 17, 38, 34, 9, dm603c.white, 1, dm603c.green, 2.4))
  parts.push(dm603Txt(X.y[0], X.y[1] + 5.5, 'y', 13.5, dm603c.ink, 'middle', '700'))
  for (const s of ['a', 'b', 'c']) {
    const [x, y] = A[s]
    const bad = s !== 'c'
    parts.push(dm603Rect(x - 17, y - 15, 34, 30, 8, bad ? dm603c.panel2 : dm603c.white, 1, bad ? dm603c.red : dm603c.green, 2.4))
    parts.push(dm603Txt(x, y + 5.5, s, 13, dm603c.ink, 'middle', '700'))
  }
  parts.push(dm603Txt(300, 116, 'both a and b reach ONLY x', 9, dm603c.red, 'middle', '700'))
  parts.push(dm603Badge(203, 330, 'N({a, b}) = {x} — 2 HOUSES, 1 JOB', dm603c.panel2, dm603c.red, dm603c.red, 8.5))
  parts.push(dm603Txt(203, 360, 'the union of {x} and {x} never grew — still {x}', 9, dm603c.mid, 'middle'))
  // right panel — why no matching of all three
  parts.push(dm603Rect(404, 38, 330, 352, 10, dm603c.white, 0.9, dm603c.sep, 1.6))
  parts.push(dm603Txt(569, 58, 'WHY NO MATCHING OF ALL THREE', 10.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(569, 88, 'three houses: a, b, c — two jobs: x, y', 10, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(569, 112, 'a reaches {x}; b reaches {x}; c reaches {x, y}', 10, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(569, 142, 'a matching gives each house its OWN job —', 10, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(569, 162, 'no two edges may share an endpoint', 10, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(569, 192, 'so a and b both need x — pigeonhole:', 10, dm603c.red, 'middle', '700'))
  parts.push(dm603Txt(569, 212, 'one of them must go without', 10, dm603c.red, 'middle', '700'))
  parts.push(dm603Txt(569, 244, 'the subsets that pass: {a}, {b}, {c},', 9.5, dm603c.mid, 'middle'))
  parts.push(dm603Txt(569, 262, '{a, c}, {b, c} all satisfy |N| ≥ |S| —', 9.5, dm603c.mid, 'middle'))
  parts.push(dm603Txt(569, 280, 'the failure is exactly {a, b} (2 > 1)', 9.5, dm603c.mid, 'middle'))
  parts.push(dm603Txt(569, 308, 'best possible: a–x and c–y — size 2', 10, dm603c.green, 'middle', '700'))
  parts.push(dm603Txt(569, 336, 'the engine confirms: Hall\u2019s condition', 9.5, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(569, 354, 'fails on the subset {a, b}', 9.5, dm603c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm603Rect(26, 410, 708, 44, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 428, 'the singleton check is NOT enough: every house here has a job — a: {x}, b: {x}, c: {x, y} — yet the PAIR {a, b} sees only {x}, and pairs must be counted too', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 446, 'Hall\u2019s condition is a census of ALL subsets — one failing subset anywhere is the whole verdict, by the necessity direction: no complete matching can exist on this register', 9.5, dm603c.tealInk, 'middle'))
  parts.push(dm603Txt(380, 472, 'the maximum matching is 2 — a–x with c–y, b stranded (or b–x with c–y, a stranded) — the L5 ladder makes you prove that 2 really is the ceiling', 10, dm603c.ink, 'middle'))
  return dm603Svg(760, 484, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the augmenting-path anatomy: before (the stranded  */
/* size-2 greedy matching) with the alternating path h2-j1-h1-j2,     */
/* and after the flip — the pinned maximum of size 3                   */
/* ------------------------------------------------------------------ */
const dm603F9 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm603Txt(380, 18, 'THE AUGMENTING PATH — FLIP ALONG IT AND GROW BY EXACTLY 1', 12.5, dm603c.ink, 'middle', '700'))
  // left panel — before, the stranded matching
  parts.push(dm603Rect(26, 38, 354, 380, 10, dm603c.panel, 0.4, dm603c.sep, 1.6))
  parts.push(dm603Txt(203, 58, 'BEFORE — THE STRANDED MATCHING, SIZE 2', 10, dm603c.tealInk, 'middle', '700'))
  {
    const { H, J } = dm603Committee(100, 310, 140, 100, [110, 180, 250, 320])
    const E: Array<[string, string]> = [['h1', 'j1'], ['h1', 'j2'], ['h2', 'j1'], ['h2', 'j3'], ['h3', 'j3'], ['h3', 'j4']]
    const m = (a: string, b: string): boolean => (a === 'h1' && b === 'j1') || (a === 'h3' && b === 'j3')
    for (const [a, b] of E) parts.push(dm603Line(H[a][0], H[a][1], J[b][0], J[b][1], m(a, b) ? dm603c.green : dm603c.sep, m(a, b) ? 4.5 : 1.5))
    // the augmenting path h2 -> j1 -> h1 -> j2, dashed orange arrows
    parts.push(dm603Arrow(H.h2[0] + 6, H.h2[1] - 4, J.j1[0] - 20, J.j1[1] + 4, dm603c.orange, 2.2, '5 4'))
    parts.push(dm603Arrow(J.j1[0] - 20, J.j1[1] + 8, H.h1[0] + 8, H.h1[1] + 6, dm603c.orange, 2.2, '5 4'))
    parts.push(dm603Arrow(H.h1[0] + 6, H.h1[1] + 10, J.j2[0] - 20, J.j2[1] - 4, dm603c.orange, 2.2, '5 4'))
    parts.push(dm603Halo(148, 190, 'unmatched', 8.5, dm603c.orange, 'end', '700'))
    parts.push(dm603Halo(203, 118, 'matched edge', 8.5, dm603c.orange, 'middle', '700'))
    parts.push(dm603Halo(148, 152, 'unmatched', 8.5, dm603c.orange, 'end', '700'))
    for (const s of ['h1', 'h2', 'h3']) {
      const [x, y] = H[s]
      parts.push(dm603Rect(x - 16, y - 14, 32, 28, 8, s === 'h2' ? dm603c.panel2 : dm603c.white, 1, s === 'h2' ? dm603c.red : dm603c.green, 2.2))
      parts.push(dm603Txt(x, y + 5, dm603Lab(s), 12, dm603c.ink, 'middle', '700'))
    }
    for (const s of ['j1', 'j2', 'j3', 'j4']) {
      const [x, y] = J[s]
      parts.push(dm603Rect(x - 16, y - 14, 32, 28, 8, s === 'j2' ? dm603c.panel2 : dm603c.white, 1, s === 'j2' ? dm603c.red : dm603c.green, 2.2))
      parts.push(dm603Txt(x, y + 5, dm603Lab(s), 12, dm603c.ink, 'middle', '700'))
    }
    parts.push(dm603Badge(66, 240, 'FREE', dm603c.panel2, dm603c.red, dm603c.red, 7.5))
    parts.push(dm603Badge(356, 184, 'FREE', dm603c.panel2, dm603c.red, dm603c.red, 7.5))
    parts.push(dm603Txt(203, 374, 'M = {h₁–j₁, h₃–j₃} — greedy\u2019s stranded choice, size 2', 8.5, dm603c.mid, 'middle'))
    parts.push(dm603Badge(203, 402, 'PATH h₂–j₁–h₁–j₂ — ALTERNATES, ENDS FREE', dm603c.panel, dm603c.orange, dm603c.ink, 7.5))
  }
  // right panel — after the flip
  parts.push(dm603Rect(404, 38, 330, 380, 10, dm603c.white, 0.9, dm603c.sep, 1.6))
  parts.push(dm603Txt(569, 58, 'AFTER THE FLIP — SIZE 3', 10, dm603c.tealInk, 'middle', '700'))
  {
    const { H, J } = dm603Committee(478, 688, 140, 100, [110, 180, 250, 320])
    const E: Array<[string, string]> = [['h1', 'j1'], ['h1', 'j2'], ['h2', 'j1'], ['h2', 'j3'], ['h3', 'j3'], ['h3', 'j4']]
    const m = (a: string, b: string): boolean => (a === 'h1' && b === 'j2') || (a === 'h2' && b === 'j1') || (a === 'h3' && b === 'j3')
    for (const [a, b] of E) parts.push(dm603Line(H[a][0], H[a][1], J[b][0], J[b][1], m(a, b) ? dm603c.orange : dm603c.sep, m(a, b) ? 4.5 : 1.5))
    for (const s of ['h1', 'h2', 'h3']) {
      const [x, y] = H[s]
      parts.push(dm603Rect(x - 16, y - 14, 32, 28, 8, dm603c.panel2, 1, dm603c.orange, 2.2))
      parts.push(dm603Txt(x, y + 5, dm603Lab(s), 12, dm603c.ink, 'middle', '700'))
    }
    for (const s of ['j1', 'j2', 'j3', 'j4']) {
      const [x, y] = J[s]
      parts.push(dm603Rect(x - 16, y - 14, 32, 28, 8, dm603c.white, 1, s === 'j4' ? dm603c.red : dm603c.orange, 2.2))
      parts.push(dm603Txt(x, y + 5, dm603Lab(s), 12, dm603c.ink, 'middle', '700'))
    }
    parts.push(dm603Txt(569, 96, 'the path carried 3 edges: one matched,', 9, dm603c.mid, 'middle'))
    parts.push(dm603Txt(569, 112, 'two unmatched — flip swaps the roles', 9, dm603c.mid, 'middle'))
    parts.push(dm603Txt(569, 140, 'out goes h₁–j₁;', 9.5, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(569, 160, 'in come h₂–j₁ and h₁–j₂', 9.5, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(569, 188, 'M′ = {h₂–j₁, h₁–j₂, h₃–j₃}', 10, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(569, 212, 'still a matching — no shared endpoints', 9, dm603c.mid, 'middle'))
    parts.push(dm603Badge(569, 250, 'SIZE 3 = 2 + 1 — GREW BY EXACTLY ONE', dm603c.panel, dm603c.green, dm603c.green, 8))
    parts.push(dm603Txt(569, 284, 'all three houses matched — the MAXIMUM', 9.5, dm603c.tealInk, 'middle', '700'))
    parts.push(dm603Txt(569, 310, 'no augmenting path remains:', 9.5, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(569, 330, 'every house is matched, so no free', 9.5, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(569, 348, 'start exists — Berge\u2019s licence to stop', 9.5, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(569, 384, 'this is the pinned maximum of Figure F5', 9, dm603c.mid, 'middle'))
  }
  // census strip
  parts.push(dm603Rect(26, 430, 708, 44, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 448, 'the flip law: an augmenting path alternates unmatched, matched, unmatched, … and begins and ends at FREE vertices — so it carries one MORE unmatched edge than matched, and the flip nets exactly one new pair', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 466, 'the growth is EXACTLY 1, whatever the path\u2019s length — one new pair enters at the two free ends, and everything between is relocation: each internal vertex swaps one matched edge for another', 9.5, dm603c.tealInk, 'middle'))
  parts.push(dm603Txt(380, 492, 'greedy stranded h₂; one flip rescued it — the lesson every matching algorithm teaches, and the engine of Hopcroft–Karp on the CS shelf', 10, dm603c.ink, 'middle'))
  return dm603Svg(760, 502, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a Hall check on a new register: houses p, q,   */
/* r against jobs u, v, w, x with edges p-u, q-v, q-w, r-w, r-x        */
/* ------------------------------------------------------------------ */
const dm603S1 = (): string => {
  const parts: string[] = []
  parts.push(dm603Txt(380, 16, 'S1 — HALL ON A NEW REGISTER: p, q, r AGAINST u, v, w, x — SEVEN PASSES', 12, dm603c.ink, 'middle', '700'))
  // left panel — the register
  parts.push(dm603Rect(26, 34, 400, 300, 10, dm603c.panel, 0.45, dm603c.sep, 1.6))
  parts.push(dm603Txt(226, 54, 'THE REGISTER — 3 HOUSES, 4 JOBS, 5 EDGES', 9.5, dm603c.tealInk, 'middle', '700'))
  const P: Record<string, [number, number]> = { p: [140, 110], q: [140, 190], r: [140, 270] }
  const U: Record<string, [number, number]> = { u: [420, 90], v: [420, 150], w: [420, 210], x: [420, 270] }
  const S1E: Array<[string, string]> = [['p', 'u'], ['q', 'v'], ['q', 'w'], ['r', 'w'], ['r', 'x']]
  for (const [a, b] of S1E) parts.push(dm603Line(P[a][0], P[a][1], U[b][0], U[b][1], dm603c.green, 2.6))
  parts.push(dm603Halo(280, 96, 'p–u', 9, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Halo(280, 166, 'q–v', 9, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Halo(330, 196, 'q–w', 9, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Halo(280, 236, 'r–w', 9, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Halo(330, 266, 'r–x', 9, dm603c.tealInk, 'middle', '700'))
  for (const s of ['p', 'q', 'r']) {
    const [x, y] = P[s]
    parts.push(dm603Rect(x - 16, y - 14, 32, 28, 8, dm603c.white, 1, dm603c.teal, 2.2))
    parts.push(dm603Txt(x, y + 5, s, 12.5, dm603c.ink, 'middle', '700'))
  }
  for (const s of ['u', 'v', 'w', 'x']) {
    const [x, y] = U[s]
    parts.push(dm603Rect(x - 16, y - 14, 32, 28, 8, dm603c.white, 1, dm603c.amber, 2.2))
    parts.push(dm603Txt(x, y + 5, s, 12.5, dm603c.ink, 'middle', '700'))
  }
  parts.push(dm603Txt(226, 296, 'the complete matching: p–u, q–v, r–w — all three houses served', 9, dm603c.mid, 'middle'))
  // right panel — the seven-row check
  parts.push(dm603Rect(446, 34, 288, 300, 10, dm603c.white, 0.9, dm603c.sep, 1.6))
  parts.push(dm603Txt(590, 54, 'THE SEVEN-ROW CHECK', 10, dm603c.tealInk, 'middle', '700'))
  const chk: Array<[string, string, string, string]> = [
    ['{p}', '{u}', '1', '1'],
    ['{q}', '{v, w}', '1', '2'],
    ['{r}', '{w, x}', '1', '2'],
    ['{p, q}', '{u, v, w}', '2', '3'],
    ['{p, r}', '{u, w, x}', '2', '3'],
    ['{q, r}', '{v, w, x}', '2', '3'],
    ['{p, q, r}', '{u, v, w, x}', '3', '4'],
  ]
  chk.forEach((row, i) => {
    const y = 68 + i * 30
    const fill = i % 2 === 0 ? dm603c.panel : dm603c.white
    const op = i % 2 === 0 ? 0.5 : 1
    parts.push(dm603Rect(456, y, 120, 28, 4, fill, op, dm603c.sep, 1.1))
    parts.push(dm603Rect(576, y, 44, 28, 4, fill, op, dm603c.sep, 1.1))
    parts.push(dm603Rect(620, y, 44, 28, 4, fill, op, dm603c.sep, 1.1))
    parts.push(dm603Rect(664, y, 60, 28, 4, dm603c.white, 1, dm603c.green, 1.1))
    parts.push(dm603Txt(516, y + 19, row[0] + ' → ' + row[1], 8.5, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(598, y + 19, row[2], 9.5, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(642, y + 19, row[3], 9.5, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(694, y + 19, '✓', 10.5, dm603c.green, 'middle', '700'))
  })
  parts.push(dm603Badge(590, 316, 'HALL HOLDS — THE COMPLETE MATCHING EXISTS', dm603c.panel, dm603c.green, dm603c.green, 7.5))
  // census strip
  parts.push(dm603Rect(26, 346, 708, 30, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 366, 'a register the lesson never drew before: every subset of houses sees at least as many jobs — the unions grow with the sets — so Hall\u2019s theorem hands over a complete matching, and p–u, q–v, r–w is one', 9.5, dm603c.ink, 'middle', '700'))
  return dm603Svg(760, 380, 'The Hall check on a new register: houses p, q, r against jobs u, v, w, x, all seven subset rows passing', 'Left panel: a bipartite drawing with houses p, q, r in a left column and jobs u, v, w, x in a right column, green edges p to u, q to v, q to w, r to w, r to x. Right panel: the seven-row check table — p sees u, one against one; q sees v and w, one against two; r sees w and x, one against two; p and q see u, v, w, two against three; p and r see u, w, x, two against three; q and r see v, w, x, two against three; all three see all four jobs, three against four — every row green, Hall holds, and the matching p to u, q to v, r to w is listed.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the bipartite test on two new registers: the   */
/* 6-cycle with chord 1-4 (bipartite, parts {1,3,5}/{2,4,6}) and the   */
/* square with diagonal A-C (not bipartite — the triangle A-B-C)       */
/* ------------------------------------------------------------------ */
const dm603S2 = (): string => {
  const parts: string[] = []
  parts.push(dm603Txt(380, 16, 'S2 — THE BIPARTITE TEST ON TWO NEW REGISTERS — ONE PASSES, ONE REFUSES', 12, dm603c.ink, 'middle', '700'))
  // left panel — the 6-cycle with chord
  parts.push(dm603Rect(26, 34, 354, 300, 10, dm603c.panel, 0.45, dm603c.sep, 1.6))
  parts.push(dm603Txt(203, 54, 'THE 6-CYCLE + CHORD 1–4 — BIPARTITE', 9.5, dm603c.tealInk, 'middle', '700'))
  const rc = (a: number): [number, number] => {
    const rad = (a * Math.PI) / 180
    return [203 + 88 * Math.cos(rad), 196 - 82 * Math.sin(rad)]
  }
  const cp: Array<[number, number]> = [rc(90), rc(30), rc(-30), rc(-90), rc(-150), rc(150)]
  const ce: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]
  for (const [i, j] of ce) parts.push(dm603Line(cp[i][0], cp[i][1], cp[j][0], cp[j][1], dm603c.green, 2.2))
  parts.push(dm603Line(cp[0][0], cp[0][1], cp[3][0], cp[3][1], dm603c.orange, 2.6))
  for (let i = 0; i < 6; i++) {
    const [x, y] = cp[i]
    const teal = i % 2 === 0
    parts.push(dm603Rect(x - 14, y - 14, 28, 28, 8, teal ? dm603c.faint : dm603c.panel, 1, teal ? dm603c.teal : dm603c.amber, 2.2))
    parts.push(dm603Txt(x, y + 5, String(i + 1), 11.5, dm603c.ink, 'middle', '700'))
  }
  parts.push(dm603Halo(216, 196, 'the chord 1–4 crosses ✓', 8.5, dm603c.orange, 'start', '700'))
  parts.push(dm603Badge(203, 296, 'BIPARTITE — PARTS {1, 3, 5} AND {2, 4, 6}', dm603c.panel, dm603c.green, dm603c.green, 7.5))
  // right panel — the square with diagonal
  parts.push(dm603Rect(404, 34, 330, 300, 10, dm603c.panel, 0.45, dm603c.sep, 1.6))
  parts.push(dm603Txt(569, 54, 'THE SQUARE + DIAGONAL A–C — NOT BIPARTITE', 9.5, dm603c.tealInk, 'middle', '700'))
  const A: [number, number] = [474, 104], B: [number, number] = [664, 104], C: [number, number] = [664, 244], D: [number, number] = [474, 244]
  parts.push(dm603Line(A[0], A[1], B[0], B[1], dm603c.red, 2.6))
  parts.push(dm603Line(B[0], B[1], C[0], C[1], dm603c.red, 2.6))
  parts.push(dm603Line(C[0], C[1], D[0], D[1], dm603c.green, 2.2))
  parts.push(dm603Line(D[0], D[1], A[0], A[1], dm603c.green, 2.2))
  parts.push(dm603Line(A[0], A[1], C[0], C[1], dm603c.red, 2.6))
  const labs: Array<[[number, number], string, string]> = [[A, 'A', 'end'], [B, 'B', 'start'], [C, 'C', 'start'], [D, 'D', 'end']]
  for (const [p, s, anchor] of labs) {
    parts.push(dm603Rect(p[0] - 14, p[1] - 14, 28, 28, 8, dm603c.white, 1, dm603c.tealInk, 2.2))
    parts.push(dm603Txt(p[0], p[1] + 5, s, 11.5, dm603c.ink, 'middle', '700'))
  }
  parts.push(dm603Halo(569, 148, 'THE TRIANGLE A–B–C — AN ODD CYCLE', 9, dm603c.red, 'middle', '700'))
  parts.push(dm603Txt(569, 276, 'three edges around A, B, C — length 3, odd —', 8.5, dm603c.mid, 'middle'))
  parts.push(dm603Badge(569, 306, 'NOT BIPARTITE — ODD CYCLE INSIDE', dm603c.panel2, dm603c.red, dm603c.red, 8))
  // census strip
  parts.push(dm603Rect(26, 346, 708, 30, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 366, 'the law at work: the chorded hexagon holds only even cycles (the 6-ring, and two 4-rings) so it two-colours; the diagonal creates the triangle A–B–C — length 3 — and one odd cycle is the whole refusal', 9.5, dm603c.ink, 'middle', '700'))
  return dm603Svg(760, 380, 'The bipartite test on two new registers: a 6-cycle with a chord that two-colours, and a square with a diagonal that contains a triangle', 'Left panel: a hexagon labelled one to six with green cycle edges and an orange chord from one to four; chips alternate teal and amber — one, three, five teal, two, four, six amber — and the badge reads bipartite with parts one, three, five and two, four, six. Right panel: a square A, B, C, D with green top-and-left edges and red edges A to B, B to C, and the red diagonal A to C forming the triangle A, B, C; the badge reads not bipartite — odd cycle inside. A strip states the law: only even cycles in the hexagon with chord, but the diagonal creates a triangle.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — a maximum matching grown by an augmenting      */
/* path: the greedy size-2 stranded register, the path h2-j1-h1-j2,   */
/* the flip, and the pinned size-3 maximum                             */
/* ------------------------------------------------------------------ */
const dm603S3 = (): string => {
  const parts: string[] = []
  parts.push(dm603Txt(380, 16, 'S3 — GREEDY STRANDS h₂; THE AUGMENTING PATH RESCUES — SIZE 3', 12, dm603c.ink, 'middle', '700'))
  // left panel — greedy, stuck at 2
  parts.push(dm603Rect(26, 34, 342, 300, 10, dm603c.panel, 0.45, dm603c.sep, 1.6))
  parts.push(dm603Txt(197, 54, 'GREEDY — SIZE 2, STUCK', 9.5, dm603c.tealInk, 'middle', '700'))
  {
    const { H, J } = dm603Committee(92, 302, 120, 90, [100, 165, 230, 295])
    const E: Array<[string, string]> = [['h1', 'j1'], ['h1', 'j2'], ['h2', 'j1'], ['h2', 'j3'], ['h3', 'j3'], ['h3', 'j4']]
    const m = (a: string, b: string): boolean => (a === 'h1' && b === 'j1') || (a === 'h3' && b === 'j3')
    for (const [a, b] of E) parts.push(dm603Line(H[a][0], H[a][1], J[b][0], J[b][1], m(a, b) ? dm603c.green : dm603c.sep, m(a, b) ? 4.2 : 1.4))
    parts.push(dm603Arrow(H.h2[0] + 5, H.h2[1] - 4, J.j1[0] - 19, J.j1[1] + 4, dm603c.orange, 2, '5 4'))
    parts.push(dm603Arrow(J.j1[0] - 19, J.j1[1] + 7, H.h1[0] + 7, H.h1[1] + 6, dm603c.orange, 2, '5 4'))
    parts.push(dm603Arrow(H.h1[0] + 5, H.h1[1] + 10, J.j2[0] - 19, J.j2[1] - 4, dm603c.orange, 2, '5 4'))
    for (const s of ['h1', 'h2', 'h3']) {
      const [x, y] = H[s]
      parts.push(dm603Rect(x - 15, y - 13, 30, 26, 8, s === 'h2' ? dm603c.panel2 : dm603c.white, 1, s === 'h2' ? dm603c.red : dm603c.green, 2))
      parts.push(dm603Txt(x, y + 4.5, dm603Lab(s), 11.5, dm603c.ink, 'middle', '700'))
    }
    for (const s of ['j1', 'j2', 'j3', 'j4']) {
      const [x, y] = J[s]
      parts.push(dm603Rect(x - 15, y - 13, 30, 26, 8, s === 'j2' ? dm603c.panel2 : dm603c.white, 1, s === 'j2' ? dm603c.red : dm603c.green, 2))
      parts.push(dm603Txt(x, y + 4.5, dm603Lab(s), 11.5, dm603c.ink, 'middle', '700'))
    }
    parts.push(dm603Txt(197, 316, 'h₂ FREE · j₂ FREE — the path h₂–j₁–h₁–j₂ exists', 8.5, dm603c.mid, 'middle'))
  }
  // the flip arrow
  parts.push(dm603Arrow(378, 184, 406, 184, dm603c.orange, 3))
  parts.push(dm603Halo(392, 172, 'FLIP', 9.5, dm603c.orange, 'middle', '700'))
  // right panel — after, size 3
  parts.push(dm603Rect(420, 34, 314, 300, 10, dm603c.white, 0.9, dm603c.sep, 1.6))
  parts.push(dm603Txt(577, 54, 'AFTER THE FLIP — SIZE 3', 9.5, dm603c.tealInk, 'middle', '700'))
  {
    const { H, J } = dm603Committee(486, 692, 120, 90, [100, 165, 230, 295])
    const E: Array<[string, string]> = [['h1', 'j1'], ['h1', 'j2'], ['h2', 'j1'], ['h2', 'j3'], ['h3', 'j3'], ['h3', 'j4']]
    const m = (a: string, b: string): boolean => (a === 'h1' && b === 'j2') || (a === 'h2' && b === 'j1') || (a === 'h3' && b === 'j3')
    for (const [a, b] of E) parts.push(dm603Line(H[a][0], H[a][1], J[b][0], J[b][1], m(a, b) ? dm603c.orange : dm603c.sep, m(a, b) ? 4.2 : 1.4))
    for (const s of ['h1', 'h2', 'h3']) {
      const [x, y] = H[s]
      parts.push(dm603Rect(x - 15, y - 13, 30, 26, 8, dm603c.panel2, 1, dm603c.orange, 2))
      parts.push(dm603Txt(x, y + 4.5, dm603Lab(s), 11.5, dm603c.ink, 'middle', '700'))
    }
    for (const s of ['j1', 'j2', 'j3', 'j4']) {
      const [x, y] = J[s]
      parts.push(dm603Rect(x - 15, y - 13, 30, 26, 8, dm603c.white, 1, s === 'j4' ? dm603c.red : dm603c.orange, 2))
      parts.push(dm603Txt(x, y + 4.5, dm603Lab(s), 11.5, dm603c.ink, 'middle', '700'))
    }
    parts.push(dm603Txt(577, 316, 'h₂–j₁, h₁–j₂, h₃–j₃ — the pinned maximum', 8.5, dm603c.mid, 'middle'))
  }
  parts.push(dm603Badge(577, 344, 'SIZE 3 = 2 + 1 — GREW BY EXACTLY ONE', dm603c.panel, dm603c.green, dm603c.green, 7.5))
  // census strip
  parts.push(dm603Rect(26, 346, 708, 30, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 366, 'the flip law witnessed: the path carried one more unmatched edge than matched, so the flip grew the matching by exactly 1 — from the stranded greedy 2 to the pinned maximum 3, with j₄ still free', 9.5, dm603c.ink, 'middle', '700'))
  return dm603Svg(760, 380, 'A maximum matching grown by an augmenting path: the greedy stranded register, the alternating path, the flip, and the pinned maximum', 'Left panel: the committee register with the greedy matching h one to j one and h three to j three in bold green, h two and j two marked free, and dashed orange arrows tracing the augmenting path h two to j one to h one to j two. A flip arrow leads to the right panel: the same register with the matching h two to j one, h one to j two, h three to j three in bold orange — the pinned maximum. A strip states the flip law: the path carried one more unmatched edge than matched, so the size grew from two to three by exactly one.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the best the violation register can do: the    */
/* maximum matching of size 2 (a-x with c-y), b stranded forever        */
/* ------------------------------------------------------------------ */
const dm603S4 = (): string => {
  const parts: string[] = []
  parts.push(dm603Txt(380, 16, 'S4 — THE BEST THE VIOLATION REGISTER CAN DO: MAXIMUM 2, NEVER 3', 12, dm603c.ink, 'middle', '700'))
  // left panel — the register with the size-2 maximum drawn
  parts.push(dm603Rect(26, 34, 354, 300, 10, dm603c.panel, 0.45, dm603c.sep, 1.6))
  parts.push(dm603Txt(203, 54, 'THE REGISTER — 3 HOUSES, 2 JOBS', 9.5, dm603c.tealInk, 'middle', '700'))
  const A: Record<string, [number, number]> = { a: [110, 120], b: [110, 200], c: [110, 280] }
  const X: Record<string, [number, number]> = { x: [290, 160], y: [290, 260] }
  parts.push(dm603Line(A.a[0], A.a[1], X.x[0], X.x[1], dm603c.orange, 4.4))
  parts.push(dm603Line(A.b[0], A.b[1], X.x[0], X.x[1], dm603c.sep, 2))
  parts.push(dm603Line(A.c[0], A.c[1], X.x[0], X.x[1], dm603c.sep, 2))
  parts.push(dm603Line(A.c[0], A.c[1], X.y[0], X.y[1], dm603c.orange, 4.4))
  parts.push(dm603Halo(200, 132, 'a–x ✓', 9, dm603c.orange, 'middle', '700'))
  parts.push(dm603Halo(200, 182, 'b–x', 8.5, dm603c.mid, 'middle', '700'))
  parts.push(dm603Halo(190, 216, 'c–x', 8.5, dm603c.mid, 'middle', '700'))
  parts.push(dm603Halo(200, 276, 'c–y ✓', 9, dm603c.orange, 'middle', '700'))
  for (const s of ['a', 'b', 'c']) {
    const [x, y] = A[s]
    const stranded = s === 'b'
    parts.push(dm603Rect(x - 16, y - 14, 32, 28, 8, stranded ? dm603c.panel2 : dm603c.white, 1, stranded ? dm603c.red : dm603c.green, 2.2))
    parts.push(dm603Txt(x, y + 5, s, 12, dm603c.ink, 'middle', '700'))
  }
  for (const s of ['x', 'y']) {
    const [x, y] = X[s]
    parts.push(dm603Rect(x - 16, y - 14, 32, 28, 8, dm603c.panel2, 1, dm603c.orange, 2.2))
    parts.push(dm603Txt(x, y + 5, s, 12, dm603c.ink, 'middle', '700'))
  }
  parts.push(dm603Txt(203, 316, 'the size-2 maximum: a–x with c–y — b stranded', 9, dm603c.mid, 'middle'))
  // right panel — why 2 is the ceiling
  parts.push(dm603Rect(404, 34, 330, 300, 10, dm603c.white, 0.9, dm603c.sep, 1.6))
  parts.push(dm603Txt(569, 54, 'WHY 2 IS THE CEILING', 10, dm603c.tealInk, 'middle', '700'))
  parts.push(dm603Txt(569, 84, 'N({a, b}) = {x} — Hall\u2019s condition fails', 10, dm603c.red, 'middle', '700'))
  parts.push(dm603Txt(569, 112, 'so a and b can never BOTH be matched:', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(569, 132, 'their only job is x, and x serves one house', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(569, 164, 'exhibit size 2: a–x and c–y ✓', 10, dm603c.green, 'middle', '700'))
  parts.push(dm603Txt(569, 192, 'upper bound: only two jobs exist, and a', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(569, 212, 'matching uses DISTINCT jobs — so at most', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(569, 232, 'two edges: three houses can never all match', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Badge(569, 272, 'MAXIMUM = 2 — HALL VIOLATED', dm603c.panel2, dm603c.red, dm603c.red, 8.5))
  parts.push(dm603Txt(569, 310, 'b (or a) must stay unmatched — the pigeonhole verdict', 9, dm603c.mid, 'middle'))
  // census strip
  parts.push(dm603Rect(26, 346, 708, 30, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 366, 'the two witnesses agree: Hall\u2019s failing subset {a, b} forbids the complete matching, and the job count caps every matching at 2 — the ceiling min(3, 2) = 2, attained, with the stranded house the honest cost', 9.5, dm603c.ink, 'middle', '700'))
  return dm603Svg(760, 380, 'The maximum matching of the violation register: a to x and c to y in bold, b stranded, maximum size two', 'Left panel: the violation register with houses a, b, c and jobs x, y; the edges a to x and c to y drawn bold orange, b to x and c to x drawn thin; b carries a red-stranded chip. Right panel: the ceiling argument — the failing subset a, b with neighbour set x forbids matching both; a matching of size two is exhibited; only two jobs exist so at most two edges; the badge reads maximum equals two, Hall violated. A strip states that both witnesses agree on the ceiling of two.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 6.3 — the mathematics of assignment      */
/* ------------------------------------------------------------------ */
export const lessonDm603: Lesson = {
  id: 'dm-bipartite-graphs-matchings-hall',
  number: '6.3',
  title: "Bipartite Graphs, Matchings and Hall's Theorem",
  concepts: [
    'bipartite graph',
    'the two-coloring test',
    'complete bipartite K_{m,n}',
    'matching and maximum matching',
    "Hall's marriage theorem",
    'the augmenting path',
  ],
  objectives: [
    'Define a bipartite graph as a vertex set split into two parts with every edge crossing, and certify the pinned committee register \u2014 houses {h\u2081, h\u2082, h\u2083} against jobs {j\u2081, j\u2082, j\u2083, j\u2084}, six edges \u2014 bipartite by the two-colouring test.',
    'Prove the no-odd-cycle characterization in both directions \u2014 alternation around any cycle forces even length; distance-parity colouring builds the parts \u2014 and witness it on C\u2086 bipartite and C\u2085 not.',
    'Count the complete bipartite family by the mn law \u2014 K\u2083,\u2083 carries 9 edges, K\u2082,\u2083 carries 6 \u2014 and audit every census by the handshake lemma of lesson 6.1.',
    'Distinguish maximal from maximum matchings \u2014 the committee register\u2019s maximal 2 that cannot grow beside the maximum 3 \u2014 and read perfect matchings honestly: every house paired, j\u2084 left free.',
    "State Hall's marriage theorem, prove the necessity direction by pigeonhole, and verify the condition subset by subset on the committee register's seven house subsets \u2014 against the violation register N({a, b}) = {x}.",
    'Explain the augmenting-path flip law \u2014 flipping an alternating free-to-free path grows a matching by exactly 1 \u2014 and name the algorithm homes honestly: Hopcroft\u2013Karp on the CS shelf, the assignment problem in Operations Research.',
  ],
  prerequisites: [
    'dm-graphs-and-their-vocabulary',
    'dm-representation-and-isomorphism',
    'dm-equivalence-relations-and-partitions',
  ],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The third lesson of this chapter walks into a world that looks narrower than the general graph but is in truth the most employed register the subject owns. Lesson 6.1 taught the vocabulary — vertices, edges, degrees, the handshake lemma — and named the bipartite shape in passing, the two-camp wiring whose complete case $K_{3,3}$ carries $3 \\times 3 = 9$ edges. Lesson 6.2 taught the storage — adjacency matrices and lists, and the craft of telling two drawings of one object apart. This lesson takes the two-camp idea seriously and asks the question every bipartite world eventually asks. The vertices sit in two camps and every edge crosses between them — now CHOOSE some of those cross edges, no two sharing a vertex, so that everyone in one camp is served. That is a matching, and the theorem that decides when a full one exists — Hall\u2019s marriage theorem, 1935 — is among the most practical results in the whole discrete repertoire: it is the mathematics of assigning jobs to workers, seats to students, suppliers to consumers, inputs to gates. Every number this lesson carries was pinned by the chapter\u2019s engine before a word of prose was written: the committee register of three houses and four jobs with its six eligibility edges; the pinned matching h₁–j₂, h₂–j₁, h₃–j₃ of size 3; the violation register where $N(\\{a, b\\}) = \\{x\\}$ — two houses pushing into one job — kills every complete matching; and the odd-cycle law that decides bipartiteness, with C₆ passing and C₅ refusing.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and each move\u2019s numbers are the engine\u2019s, verified before the prose. First, the object: a bipartite graph splits its vertices into two parts with every edge crossing — the committee register, houses {h₁, h₂, h₃} against jobs {j₁, j₂, j₃, j₄}, drawn and certified by the two-colouring test — together with the characterization that bipartite means no odd cycle, and the complete bipartite family counted by the mn law: $K_{3,3}$ carries 9 edges, $K_{2,3}$ carries 6. Second, the census of crossing graphs: the adjacency matrix in its block form — the zero diagonal blocks ARE the no-inside-edge law — and the model census of bipartite worlds, from jobs-to-workers to circuit-inputs-to-gates. Third, matchings: the definition, the pinned committee matching of size 3, the maximal-versus-maximum distinction priced on a maximal 2 that cannot grow beside the maximum 3, and the perfection census — house-perfect, job-imperfect, j₄ unmatched. Fourth, Hall\u2019s marriage theorem: the statement, the necessity direction proved by pigeonhole, the violation register run with its engine-confirmed failure, and the committee register verified subset by subset — all seven non-empty sets of houses checked, every one passing. Fifth, augmenting paths: the alternating free-to-free path, the flip law that grows a matching by exactly 1, the greedy failure it repairs, and the honest hand-offs — Hopcroft–Karp named forward to the Algorithms shelf, the assignment problem owned by Operations Research. Sixth, the exam shape: the GATE CS register, where bipartite tests, matching counts and Hall checks are priced every year.',
    },
    /* -------------------------------------------------------------- */
    /* 1. TWO WORLDS, NO ODD CYCLE                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two Worlds, No Odd Cycle' },
    {
      kind: 'para',
      text: 'Begin with the world the chapter has been promising since 6.1 named $K_{3,3}$. A college fest needs staff: there are three residential houses — h₁, h₂, h₃ — and four jobs to fill — j₁, j₂, j₃, j₄ — and the eligibility is fixed by membership rolls drawn long before the fest: h₁ can staff j₁ and j₂; h₂ can staff j₁ and j₃; h₃ can staff j₃ and j₄. Model it as a graph and something striking is already true of the drawing: the vertices fall into two natural camps — houses on the left, jobs on the right — and every one of the six eligibility edges runs from a house to a job, never house-to-house, never job-to-job. That structural fact is the entire lesson\u2019s object: a graph whose vertices split into two camps with every edge crossing between them. The fest coordinator\u2019s question — can each house be given a job all to itself? — will become the matching question of section three, and Hall\u2019s theorem of section four will answer it completely. But first the object itself needs a definition, a test, and a law.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Bipartite graph',
      text: 'A graph $G = (V, E)$ is BIPARTITE when $V$ splits into two disjoint nonempty parts $V_1$ and $V_2$ — every vertex in exactly one part, so $V = V_1 \\cup V_2$ and $V_1 \\cap V_2 = \\emptyset$ — such that every edge joins a vertex of $V_1$ to a vertex of $V_2$. Thus no edge runs inside a camp: connections exist only BETWEEN the two worlds, never within one. The committee register is bipartite with $V_1 = \\{h_1, h_2, h_3\\}$ and $V_2 = \\{j_1, j_2, j_3, j_4\\}$, its six edges $h_1j_1$, $h_1j_2$, $h_2j_1$, $h_2j_3$, $h_3j_3$, $h_3j_4$ all crossing — engine-verified before the prose. A bipartite graph is connected or not like any graph: bipartiteness says nothing about reachability, only about where the edges are allowed to live.',
    },
    {
      kind: 'para',
      text: 'Figure F1 draws the register, and the two-camp layout deserves a slow look because it is itself a certificate. Read the drawing as a colouring: give the houses one colour — teal, say — and the jobs another — amber — and then check the edges one at a time. h₁–j₁: teal to amber, different colours ✓. h₁–j₂: ✓. h₂–j₁, h₂–j₃: ✓. h₃–j₃, h₃–j₄: ✓. All six edges join different colours, and that is precisely what the definition demands — the two parts ARE the two colour classes, and the definition of bipartite is exactly the definition of properly two-coloured, restated in camp language. This reading turns the definition into a test, and the test is the practical instrument the exam register loves: handed an arbitrary graph, try to colour its vertices with two colours so that every edge joins different colours; succeed and the colour classes hand you the bipartition, fail and no bipartition exists — the failure itself proves non-existence, because a bipartite graph\u2019s parts would be exactly such a colouring. One register from 6.1\u2019s family gallery deserves the contrast: the complete graph $K_5$ cannot be two-coloured — any triangle inside it forces a third colour — and indeed $K_5$ is the antithesis of bipartite: with five vertices in two camps, some camp holds at least three of them, and $K_5$ joins every pair inside that camp.',
    },
    {
      kind: 'figure',
      caption: 'The committee register drawn bipartite: houses h₁, h₂, h₃ in the left camp (teal-stroked chips), jobs j₁, j₂, j₃, j₄ in the right camp (amber-stroked), and the six pinned eligibility edges h₁–j₁, h₁–j₂, h₂–j₁, h₂–j₃, h₃–j₃, h₃–j₄ — every edge crossing, none inside a column. Right, the object written as it actually is: the parts V₁ = {h₁, h₂, h₃} and V₂ = {j₁, j₂, j₃, j₄}, the edge set, and the census — 7 vertices, 6 edges, connected, a tree: no cycle at all, so vacuously no odd cycle. The engine\u2019s two-colouring: houses one colour, jobs the other — bipartite, certified.',
      svg: dm603F1(
        'The committee register drawn bipartite: three houses left, four jobs right, six crossing edges',
        'Left panel: a two-column drawing — chips h one, h two, h three in the left column with teal strokes; chips j one, j two, j three, j four in the right column with amber strokes; six green lines carry the edges h one to j one, h one to j two, h two to j one, h two to j three, h three to j three, h three to j four, each labelled. Right panel: the register written as sets — V one is the three houses, V two is the four jobs, E the six edges — then the census: seven vertices, six edges, connected, a tree with no cycle at all, the badge reading bipartite — two camps, all cross, and the note that colouring houses teal and jobs amber passes the test on all six edges.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The two-colouring test',
      text: 'A PROPER TWO-COLOURING of a graph assigns one of two colours to each vertex so that every edge joins vertices of DIFFERENT colours. Thus the test reads: attempt a proper two-colouring; if one exists, the graph is bipartite and the colour classes are the two parts; if every attempt is forced into a clash — some edge joining same colours — the graph is not bipartite, and the clash is the proof. On the committee register the colouring is immediate: houses teal, jobs amber, every edge crossing. On $C_6$, the 6-cycle, alternation works all the way around the ring; on $C_5$, the 5-cycle, alternation dies at the closing edge — Figure F2 shows both panels. The test\u2019s discipline: colour greedily from one vertex, propagate the opposite colour across every edge, and either the whole graph closes consistently or the first forced repeat on an edge is the refusal.',
    },
    {
      kind: 'para',
      text: 'Now the theorem that makes the test fast, one of the subject\u2019s most useful characterizations. A graph is bipartite if and only if it contains no cycle of odd length. The forward direction is a two-line alternation argument: walk around any cycle of a bipartite graph and the camps alternate step by step — edge, flip, edge, flip — so after $k$ steps you sit in the starting camp exactly when $k$ is even; the closing edge must cross camps, which forces the cycle even. Odd cycles are thus FORBIDDEN in a bipartite graph: no $C_3$, no $C_5$, no $C_7$, none of them can appear even as a subgraph. The reverse direction is deeper, and the honest outline is this: if a graph has no odd cycle, pick a root in each component and colour every vertex by the PARITY of its distance from the root — even distance one colour, odd distance the other. If some edge joined two same-colour vertices, gluing the two root-to-endpoint paths to that edge would close a walk of odd length, and an odd closed walk always contains an odd cycle — since none exists, every edge crosses, and the parity classes are the parts. The derivation below runs both directions in order. The engine pinned the two witnesses before the prose: $C_6$, whose only cycle has length 6, two-colours cleanly; $C_5$ is itself an odd cycle and refuses — five flips of colour around five edges return you to the starting colour exactly when the closing edge needed the other one.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Bipartite if and only if no odd cycle',
      text: 'A graph is bipartite exactly when it contains no odd cycle. Forward: bipartite $\\Rightarrow$ every cycle alternates camps step by step, so every cycle closes even — odd cycles are forbidden. Reverse: no odd cycle $\\Rightarrow$ the distance-parity colouring works, so the graph is bipartite with the parity classes as its parts. Thus $C_6$ IS bipartite — its only cycle has length 6, even; alternate teal, amber around the ring — and $C_5$ is NOT: the 5-cycle is itself the obstruction, and the engine\u2019s two-colouring routine returns a clean colouring for $C_6$ and a clash for $C_5$. The exam corollary: to REFUTE bipartiteness, exhibit one odd cycle; to CERTIFY it, exhibit the two-colouring. The committee register holds no cycle at all — 7 vertices, 6 edges, connected: a tree — so it passes vacuously, and its bipartition is the house/job split by construction.',
    },
    {
      kind: 'figure',
      caption: 'The two-colouring test panel. Left — C₆ the hexagon, coloured alternately teal, amber around the ring: vertices 1, 3, 5 teal and 2, 4, 6 amber, and the closing edge 6–1 joins OPPOSITE colours — six flips, an even count, the colouring closes and C₆ is bipartite. Right — C₅ the pentagon with the same greedy attempt: 1, 3, 5 teal and 2, 4 amber, and the closing edge 5–1 joins SAME colours — the red clash edge — five flips, an odd count, the colouring cannot close and C₅ is not bipartite. The strip: the law — bipartite if and only if no odd cycle — and the exam move, refute by odd cycle or certify by colouring.',
      svg: dm603F2(
        'The two-colouring test: C6 coloured cleanly and bipartite, C5 clashing at the closing edge and not bipartite',
        'Left panel: a hexagon with vertices one to six, chips alternating teal for one, three, five and amber for two, four, six; all six green edges join opposite colours and a badge reads C six is bipartite — the colouring exists. Right panel: a pentagon with vertices one to five, chips teal for one, three, five and amber for two, four; four green edges and one thick red closing edge from five to one joining two teal chips, with a clash label; a badge reads C five is not bipartite — the obstruction. A strip beneath states the law: bipartite if and only if no odd cycle, with C six and C five the two canonical witnesses.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The no-odd-cycle characterization, proved in both directions',
      statement: 'Claim: a graph is bipartite if and only if it contains no cycle of odd length. The engine pinned both witnesses before the prose — C₆ two-colours cleanly, C₅ refuses — and this derivation shows why both must happen, in every register.',
      steps: [
        {
          label: 'Direction 1 — alternation',
          formula: 'v_1 \\in V_1 \\Rightarrow v_2 \\in V_2 \\Rightarrow v_3 \\in V_1 \\Rightarrow \\cdots',
          explanation: 'Suppose $G$ is bipartite with parts $V_1$ and $V_2$, and walk any cycle $v_1, v_2, \\ldots, v_k, v_1$. Each edge crosses camps, so the camp alternates at every step: vertices at odd positions sit in $V_1$, even positions in $V_2$ — membership flips exactly once per edge, never twice.',
        },
        {
          label: 'Close the walk',
          formula: 'v_k \\in V_2 \\iff k \\text{ is even}',
          explanation: 'The closing edge $v_kv_1$ must also cross — it joins $v_k$ to $v_1 \\in V_1$ — so $v_k$ must sit in $V_2$. But position $k$ sits in $V_2$ exactly when $k$ is even: the alternation returns to the starting camp only after an even number of flips. Hence every cycle in a bipartite graph is even — no odd cycle can exist, not even as a subgraph.',
        },
        {
          label: 'Direction 2 — colour by distance',
          formula: '\\text{colour}(v) = \\text{parity of } d(r, v)',
          explanation: 'Conversely, suppose $G$ contains no odd cycle. In each connected component pick a root $r$ and colour every vertex by the parity of its distance from $r$ — even distance teal, odd distance amber. Isolated vertices take either colour; a disconnected graph runs one root per component.',
        },
        {
          label: 'Why every edge must cross',
          formula: 'd(r, u) \\not\\equiv d(r, v) \\pmod{2}',
          explanation: 'If some edge joined two same-colour vertices $u$ and $v$, gluing the two root-paths to that edge would close a walk of ODD length — even plus even plus one, or odd plus odd plus one — and an odd closed walk always contains an odd cycle (extract it by cancelling the back-and-forth stretches; the extraction lemma is the one step this outline prices to the level-six ladder, and it is proved there). No odd cycle exists, so no such edge exists: every edge crosses, and the two colour classes are the two parts.',
        },
      ],
      result: 'Hence the characterization: bipartite if and only if no odd cycle. The engine\u2019s two witnesses are forced by the arithmetic, not merely observed — C₆\u2019s single cycle is even, so the alternation closes; C₅\u2019s is odd, so it cannot.',
    },
    {
      kind: 'example',
      title: 'Illustration — the two-colouring test, run cold',
      steps: [
        'Take the committee register and try the two colours: colour h₁, h₂, h₃ teal — the houses — and j₁, j₂, j₃, j₄ amber — the jobs.',
        'Check all six edges: h₁–j₁ crosses, h₁–j₂ crosses, h₂–j₁ crosses, h₂–j₃ crosses, h₃–j₃ crosses, h₃–j₄ crosses — every edge joins teal to amber.',
        'Now, run the odd-cycle audit: the register is connected with 7 vertices and 6 edges — a tree — so it holds no cycle at all, odd or even; the no-odd-cycle condition holds vacuously.',
        'So, by the characterization, bipartite — and the parts are the colour classes {h₁, h₂, h₃} and {j₁, j₂, j₃, j₄}, exactly the camps of Figure F1.',
        'Hence C₅ for contrast: alternate around five edges and the fifth flip returns you to the STARTING colour at the closing edge — teal meets teal, the clash of Figure F2\u2019s right panel, and the refusal is total.',
      ],
      answer: 'The committee register two-colours with parts {h₁, h₂, h₃} (houses, teal) and {j₁, j₂, j₃, j₄} (jobs, amber); it is a tree — no cycle at all — so bipartite; C₅ fails: five flips force the closing edge to join same colours, the obstruction itself.',
    },
    {
      kind: 'para',
      text: 'The family 6.1 previewed now takes its full place. The COMPLETE BIPARTITE GRAPH $K_{m,n}$ splits its vertices into a part of size $m$ and a part of size $n$ and joins EVERY cross pair — the fullest a bipartite graph on those parts can be, the bipartite sibling of the complete graphs $K_n$. Its edge count is the mn law, and the count is honest: each of the $m$ vertices in the first camp contributes $n$ edges — one per partner — so the census is $m \\times n$ with no halving anywhere, because each edge has exactly one endpoint in each camp and no pair is ever counted from both ends. Thus $K_{3,3}$ carries $3 \\times 3 = 9$ edges and $K_{2,3}$ carries $2 \\times 3 = 6$ — both engine-pinned — and the handshake lemma of 6.1 audits each census. $K_{3,3}$: all six vertices of degree 3, sum $18 = 2 \\times 9$. $K_{2,3}$: its two-camp vertices each of degree 3, its three-camp vertices each of degree 2, sum $3 + 3 + 2 + 2 + 2 = 12 = 2 \\times 6$. Figure F3 draws both, and the degrees carry a law worth registering: in $K_{m,n}$, every vertex of the $m$-camp has degree $n$ and every vertex of the $n$-camp has degree $m$ — the camp sizes swap into the degrees.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The complete bipartite graph K(m, n)',
      text: 'For $m, n \\geq 1$, the COMPLETE BIPARTITE GRAPH $K_{m,n}$ has parts of sizes $m$ and $n$, with an edge between every cross pair and none inside either camp: $|E| = mn$. Thus $K_{3,3}$ has $3 \\times 3 = 9$ edges, every vertex of degree 3, degree sum $18 = 2 \\times 9$; $K_{2,3}$ has $2 \\times 3 = 6$ edges, the 2-camp of degree 3 and the 3-camp of degree 2, sum $12 = 2 \\times 6$; and $K_{3,4}$ would carry $3 \\times 4 = 12$. Thus the committee register is a SUBGRAPH of $K_{3,4}$ — six of the twelve cross pairs chosen — and $K_{3,4}$ is its complete closure, the register in which every house is eligible for every job.',
    },
    {
      kind: 'figure',
      caption: 'The complete bipartite family counted. Left — K₃,₃: two camps of three (a₁, a₂, a₃ and b₁, b₂, b₃), every cross pair joined, 3 × 3 = 9 edges, every vertex degree 3, degree sum 18 = 2 × 9. Right — K₂,₃: camps of two and three (a₁, a₂ and b₁, b₂, b₃), every cross pair joined, 2 × 3 = 6 edges, degrees 3, 3 and 2, 2, 2, sum 3 + 3 + 2 + 2 + 2 = 12 = 2 × 6. The strip: the mn law — no halving, because each edge has exactly one endpoint in each camp — and the swap law, the m-camp wears degree n and the n-camp wears degree m.',
      svg: dm603F3(
        'The complete bipartite family: K(3, 3) with nine edges and K(2, 3) with six, both counted by the mn law',
        'Left panel: two columns of three chips — a one, a two, a three on the left; b one, b two, b three on the right — with nine green lines joining every cross pair; badge reads K three-three, three times three equals nine edges; note every vertex degree three and sum eighteen equals two times nine. Right panel: two chips a one, a two on the left and three chips b one, b two, b three on the right, with six green lines; badge reads K two-three, two times three equals six edges; degrees three, three and two, two, two with sum twelve equals two times six. A strip beneath states the mn law and the degree swap.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The three bipartite traps',
      text: '(1) BIPARTITE DOES NOT MEAN DISCONNECTED: the parts are camps of vertices, not components — $K_{3,3}$ is bipartite and connected, indeed 9 edges on 6 vertices is quite dense. (2) NOT EVERY BIPARTITE GRAPH IS COMPLETE BIPARTITE: the committee register is bipartite but NOT $K_{3,4}$ — h₂ never staffs j₂, h₁ never staffs j₃ or j₄, h₃ never staffs j₁ or j₂; only six of the twelve cross pairs are edges. The K-name is earned only when every cross pair is present. (3) THE ODD-CYCLE TEST NEEDS AN ODD CYCLE: a C₆ inside a graph refutes nothing — the obstruction must have odd length, and C₃, C₅, C₇ are the commonest. The standing exam move: hunt a triangle or a 5-cycle first; if none surfaces, run the two-colouring greedily from one vertex — it either certifies or finds the clash.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE CENSUS OF CROSSING GRAPHS                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Census of Crossing Graphs' },
    {
      kind: 'para',
      text: 'Recall 6.2\u2019s central object: the adjacency matrix, rows and columns indexed by vertices, a 1 wherever an edge joins the row-vertex to the column-vertex. Order the vertices of a bipartite graph with all of $V_1$ first, then all of $V_2$, and the matrix falls into a block shape that IS the definition wearing storage: the $V_1$-rows against $V_1$-columns block is all-zero — no house-to-house edges — the $V_2$-against-$V_2$ block is all-zero — no job-to-job edges — and the only nonzeros live in the two off-diagonal blocks, the $V_1$-by-$V_2$ block $B$ and its mirror image across the diagonal. For the committee register the full matrix is 7 × 7, but the whole graph lives in the 3 × 4 block $B$ — the BIADJACENCY register: rows h₁, h₂, h₃; columns j₁, j₂, j₃, j₄; a 1 at each of the six eligibility edges. Read B\u2019s row sums and you have the house degrees — 2, 2, 2. Read its column sums and you have the job degrees — 2, 1, 2, 1. Total the 1s and you have the edge count — six. Figure F4 draws the block form and the register B, and the symmetry is worth naming: the lower-left block is the transpose of the upper-right — write $B$ once and the whole adjacency matrix is determined.',
    },
    {
      kind: 'figure',
      caption: 'The bipartite adjacency matrix in block form. Left — the 7 × 7 matrix with vertices ordered V₁ first, V₂ second: the two diagonal blocks are ALL-ZERO (faint, the no-inside-edge law made storable), and the off-diagonal blocks carry the graph — B in green, its transpose Bᵀ in teal. Right — the biadjacency register B itself: a 3 × 4 grid with 1s at the six eligibility edges (h₁–j₁, h₁–j₂, h₂–j₁, h₂–j₃, h₃–j₃, h₃–j₄), row sums 2, 2, 2 — the house degrees — column sums 2, 1, 2, 1 — the job degrees — and the badge: six 1s, six edges, twelve cells storing what forty-nine once did.',
      svg: dm603F4(
        'The bipartite matrix in block form: zero diagonal blocks, the register in the 3 by 4 biadjacency B',
        'Left panel: a square divided into four blocks — the top-left and bottom-right blocks shaded faint with a large zero in each; the top-right block outlined in green containing the letter B; the bottom-left block outlined in teal containing B superscript T; row and column headers read V one and V two; a note says the diagonal blocks are all-zero, no inside edges. Right panel: a three by four grid of cells headed j one to j four with row labels h one, h two, h three; the six cells at the eligibility edges carry amber-highlighted ones, the rest zeros; row sums read two, two, two; column sums read two, one, two, one; a badge reads six ones — six edges, and a note says twelve cells store what forty-nine once did. A strip beneath states the block law and the storage economy.',
      ),
    },
    {
      kind: 'para',
      text: 'The block form is not merely pretty — it is the bipartite law made storable, and the CS shelf\u2019s Data Structures book owns the engineering. A 7 × 7 adjacency matrix spends 49 cells to store a graph whose information fits in B\u2019s 12 — and the saving compounds as the camps grow: a register with 500 houses and 20,000 jobs spends a billion cells in full adjacency but ten million in biadjacency, a hundredfold economy bought by the camp structure alone. The two zero blocks are also a certificate in the other direction: hand a matrix in block form with zero diagonal blocks and you have PROVEN the underlying graph bipartite, the parts being the index blocks — the representation lesson\u2019s storage and the structure lesson\u2019s certificate are the same object read two ways. This is why bipartite graphs are the register every large system prefers when the world allows the split: the mathematics of the rest of this lesson — matchings, Hall\u2019s condition, the flip — all runs on B, and the algorithms that scale are the ones that never materialise the zeros.',
    },
    {
      kind: 'para',
      text: 'The model census of 6.1 returns now, specialised to two camps — and the rows multiply, because the bipartite shape is the natural shape of ALLOCATION. Jobs and workers: houses are the jobs to be filled, the camp across is the workers, and an edge says this worker can do this job — the coordinator\u2019s ask is a complete matching of the jobs. Students and seats: students list acceptable hostels, an edge says this seat would do, and the ask is every student placed. Suppliers and consumers: an edge says this supplier can serve this consumer this week, and the ask is every consumer served by a distinct supplier. And Digital Logic Design\u2019s combinational circuit — named by the master plan\u2019s standing cross-reference — is a bipartite world too: the inputs form one camp, the gates the other, and the wiring diagram joins each input to the gates it feeds; which inputs may be rerouted to which gates without sharing is exactly the matching question in hardware costume. One shape, every allocation world — the table below censuses the rows, and the callout after it names the owners honestly.',
    },
    {
      kind: 'table',
      caption: 'The model census of bipartite worlds — one shape, four costumes, one question. Read each row as the two model-decisions followed by the ask; every ask is a matching question, and Hall\u2019s theorem of section four answers it for all four rows at once.',
      head: ['the world', 'the V₁ camp', 'the V₂ camp', 'the ask'],
      rows: [
        ['jobs and workers', 'jobs to be filled', 'workers with skill sets', 'can every job be staffed by a distinct worker? — the assignment question'],
        ['students and seats', 'students with choices', 'seats in hostels', 'can every student get an acceptable seat? — the placement question'],
        ['suppliers and consumers', 'consumers with demand', 'suppliers with capacity', 'can every consumer be served by a distinct supplier? — the allocation question'],
        ['the combinational circuit', 'inputs', 'gates', 'which inputs feed which gates? — the wiring as a bipartite world (Digital Logic Design)'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One shape, every allocation world — and the owners named',
      text: 'The bipartite register is the mathematics of ALLOCATION: whenever one camp must be served by the other through allowed pairings, the world is a bipartite graph and the ask is a matching. The cross-references are named per the no-duplication contract. LINEAR ALGEBRA owns the matrix product — 6.2 already borrowed it to count walks, and the block form above is its bipartite costume. DATA STRUCTURES owns the storage of B — the biadjacency economy this section priced. ALGORITHMS owns the matching machines that end at Hopcroft–Karp, named forward in section five. OPERATIONS RESEARCH owns the weighted assignment problem — where edges carry costs and the ask becomes the optimum, not merely the possible — the honest hand-off. DIGITAL LOGIC DESIGN owns the combinational circuits whose input-gate wiring is the fourth census row. This lesson teaches the mathematics those shelves consume — the test, the theorem, the flip; they teach the engineering.',
    },
    /* -------------------------------------------------------------- */
    /* 3. MATCHINGS                                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Matchings' },
    {
      kind: 'para',
      text: 'The fest coordinator\u2019s question, stated as mathematics. From the six eligibility edges, choose a set $M$ so that no two chosen edges share a vertex: each house staffs at most one job, each job is staffed by at most one house — an ASSIGNMENT in the everyday sense, now a graph object with a name of its own. The definition is short, and the exam reads it strictly. A matching is a set of edges with no shared endpoints — nothing more, nothing less. Note what the definition does NOT ask: it does not ask that every vertex be used (that is the stronger perfection notion below), and it does not ask that the choice be largest possible (that is the maximum, also below). The three words — matching, maximal, maximum — are three different claims, and the exam register prices the confusion between them every single year. The committee register makes all three live at once, and the engine\u2019s pinned triple {h₁–j₂, h₂–j₁, h₃–j₃} is the witness around which the whole section is built.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Matching',
      text: 'A MATCHING in a graph $G$ is a set $M$ of edges, no two of which share an endpoint: each vertex of $G$ is touched by AT MOST one edge of $M$. Thus a matching is a system of disjoint pairs — on the committee register, {h₁–j₂, h₂–j₁, h₃–j₃} is a matching (houses distinct, jobs distinct), while {h₁–j₁, h₂–j₁} is NOT: the job j₁ would be staffed twice. The SIZE of a matching is its number of edges; the pinned committee matching has size 3, engine-certified. In a bipartite register, a matching is called COMPLETE (on $V_1$) when every vertex of $V_1$ is matched — the coordinator\u2019s ask, and the form Hall\u2019s theorem takes.',
    },
    {
      kind: 'para',
      text: 'The pinned matching deserves its own figure, because it is the lesson\u2019s running witness. $M = \\{h_1\\text{–}j_2,\\ h_2\\text{–}j_1,\\ h_3\\text{–}j_3\\}$: check the definition edge by edge — the houses h₁, h₂, h₃ are three distinct vertices, the jobs j₂, j₁, j₃ are three distinct vertices, so no two chosen edges share anything — a matching of size 3. Read it as the assignment it is: h₁ takes j₂, h₂ takes j₁, h₃ takes j₃ — and the fourth job j₄ goes unstaffed, because no house is left to take it: j₄\u2019s only eligible house is h₃, already busy at j₃. Every house matched, one job free — and that asymmetry is forced by the census itself: 3 houses into 4 jobs means any house-complete matching leaves at least one job free; three into four cannot fill four. That asymmetry — the smaller camp fully served, the larger camp with leftovers — is the normal state of a matching in a bipartite world, and it names the two perfection notions the section\u2019s later paragraphs separate: house-perfect on one camp, perfect on the whole vertex set.',
    },
    {
      kind: 'figure',
      caption: 'The pinned matching drawn bold: the six edges of the committee register thin, the three chosen edges h₁–j₂, h₂–j₁, h₃–j₃ in bold orange — no two sharing a vertex — every house chip matched, j₄ ringed FREE with no house left to take it. Right, the assignment ledger: h₁ → j₂, h₂ → j₁, h₃ → j₃; size 3 with six vertices busy; perfect on the houses (all of V₁ matched) and imperfect on the jobs (j₄ unmatched); and the ceiling — a matching uses at most one edge per house, so its size can never exceed min(3, 4) = 3, attained.',
      svg: dm603F5(
        'The pinned matching drawn bold: h1 to j2, h2 to j1, h3 to j3 — size 3, every house paired, j4 free',
        'Left panel: the two-column committee drawing with all six edges thin green except the three chosen edges h one to j two, h two to j one, h three to j three drawn bold orange with labelled halos; every house chip is orange-matched, the j four chip carries a free badge. Right panel: the assignment ledger listing h one to j two, h two to j one, h three to j three; three edges with six vertices busy; every house matched — perfect on V one; j four unmatched — imperfect on V two; a badge reads maximum, size three equals the minimum of three and four. A strip beneath states the matching definition and the ceiling arithmetic.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the distinction the whole subject respects and the exam exploits. A matching is MAXIMAL when no edge can be added to it — nothing fits. A matching is MAXIMUM when no larger matching exists anywhere in the graph — nothing beats it. Maximal is a local claim about one matching\u2019s immediate neighbourhood; maximum is a global claim about the whole register; and neither implies the comfortable half of the other. The committee register prices both at once. Take $M = \\{h_1\\text{–}j_1,\\ h_3\\text{–}j_3\\}$ — the size-2 choice that pairs h₁ with its first job and h₃ with its first. Check maximality by exhausting the edges: h₁–j₂ is blocked, because h₁ is matched; h₂–j₁ is blocked, because j₁ is matched; h₂–j₃ is blocked, because j₃ is matched; h₃–j₄ is blocked, because h₃ is matched — every one of the six edges touches a vertex M already uses, so NOTHING can be added: M is maximal. But M is not maximum, because the pinned triple has size 3, and 3 > 2. A maximal 2 beside the maximum 3 — Figure F6 draws them side by side — and the moral is the lesson every matching algorithm teaches: locally you cannot always grow, even when globally you have not finished. The escape from the trap is section five\u2019s augmenting path, and the register that teaches it is exactly this stranded M.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Maximal versus maximum',
      text: 'A matching $M$ is MAXIMAL when every edge of $G$ shares an endpoint with some edge of $M$ — no single edge can be added. A matching is MAXIMUM when no matching of $G$ has more edges — the global ceiling. Thus every MAXIMUM matching is maximal (a larger matching would give an addable edge), but a maximal matching need not be maximum: on the committee register, {h₁–j₁, h₃–j₃} is maximal of size 2 while the pinned triple is maximum of size 3. The ceiling is honest arithmetic: a matching uses at most one edge per vertex of each camp, so $|M| \\leq \\min(|V_1|, |V_2|)$ — here at most 3, and the pinned matching attains it.',
    },
    {
      kind: 'figure',
      caption: 'Maximal versus maximum, side by side on the committee register. Left — the maximal size-2 matching {h₁–j₁, h₃–j₃} in bold: h₂ stranded in red (both its jobs j₁ and j₃ taken), and a red × on each of the four blocked edges h₁–j₂, h₂–j₁, h₂–j₃, h₃–j₄ — every edge of the register touches a matched vertex, so nothing fits: MAXIMAL, size 2. Right — the maximum size-3 matching {h₁–j₂, h₂–j₁, h₃–j₃} in bold: every house paired, j₄ free, the ceiling min(3, 4) = 3 attained: MAXIMUM. The strip: maximal is local — no edge fits; maximum is global — no larger matching exists; here 2 < 3 with the 2 maximal.',
      svg: dm603F6(
        'Maximal versus maximum: the size-2 matching that cannot grow, beside the size-3 maximum',
        'Left panel: the committee register with the matching h one to j one and h three to j three in bold green; the h two chip is red-stranded; red cross halos mark the blocked edges h one to j two, h two to j one, h two to j three, h three to j four; a badge reads nothing fits — maximal, size two. Right panel: the same register with the matching h one to j two, h two to j one, h three to j three in bold orange, every house chip matched and j four marked free; a badge reads the maximum, size three. A strip beneath states the distinction: maximal is local, maximum is global, with the ceiling reading the minimum of the camp sizes.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Maximal is not maximum — and neither is perfect',
      text: 'Three claims the exam separates, all priced on the committee register. (1) MAXIMAL IS NOT MAXIMUM: {h₁–j₁, h₃–j₃} cannot grow — maximal — yet its size 2 < 3 — not maximum. When a question says “maximum matching”, it wants the largest size, not any stuck choice. (2) MAXIMUM IS NOT PERFECT: the pinned size-3 matching is maximum but NOT perfect — j₄ is unmatched — and no perfect matching exists here, twice over: 7 vertices is odd, and every matching edge consumes exactly 2 of them, so at least one vertex always stays single; and the camps differ, 3 ≠ 4, so one camp must fall short. (3) PERFECTION NEEDS EVEN AND EQUAL: a graph with an odd number of vertices has no perfect matching, and a bipartite graph with $|V_1| \\neq |V_2|$ has none either. Check parity and camp sizes BEFORE any deeper work — the two cheapest refusals in the subject.',
    },
    {
      kind: 'para',
      text: 'The perfection notion, precisely. A matching is PERFECT when every vertex of the graph is matched — all of $V$, both camps, paired up with no leftovers. On the committee register perfection is refused by the census: 7 vertices is odd, and a perfect matching would partition all 7 into pairs — impossible, since pairs consume 2 apiece and 7 is not even. The subtler and more useful notion is one-camp perfection: a matching is COMPLETE on $V_1$ when every vertex of $V_1$ is matched, with $V_2$ allowed leftovers — the coordinator\u2019s ask, and the exact form Hall\u2019s theorem takes. The pinned triple is complete on the houses — all three houses paired — while j₄ stays free; and on this register that is the best any matching can do, the ceiling $\\min(3, 4) = 3$ being attained. One honest wrinkle worth registering: remove j₄ and the register left behind has 6 vertices in camps of 3 and 3, and the SAME pinned triple {h₁–j₂, h₂–j₁, h₃–j₃} is now a true perfect matching of that subregister — perfection is a census property, and the census can change when a vertex is removed. The definition deserves its box, and then the theorem that decides when the complete matching exists.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Perfect matching (and one-camp perfection)',
      text: 'A matching $M$ is PERFECT when every vertex of $G$ is an endpoint of some edge of $M$ — all vertices paired, none left over. Thus a perfect matching needs $|V|$ even, and in a bipartite graph it needs $|V_1| = |V_2|$ exactly — neither camp may fall short. A COMPLETE matching of $V_1$ is the one-camp notion: every vertex of $V_1$ matched, $V_2$ allowed leftovers — the coordinator\u2019s ask. On the committee register: no perfect matching exists (7 vertices, odd, and camps 3 ≠ 4); the pinned {h₁–j₂, h₂–j₁, h₃–j₃} is a complete matching of the houses — house-perfect, job-imperfect, j₄ unmatched — and it becomes a true perfect matching on the j₄-free subregister of 6 vertices.',
    },
    {
      kind: 'example',
      title: 'Illustration — reading a matching off the register',
      steps: [
        'Take the pinned triple $M = \\{h_1\\text{–}j_2,\\ h_2\\text{–}j_1,\\ h_3\\text{–}j_3\\}$. Check the definition: the three edges share no endpoint — houses h₁, h₂, h₃ distinct, jobs j₂, j₁, j₃ distinct — so M is a matching of size 3.',
        'Check maximality by exhaustion: every one of the six edges touches a matched vertex — h₁–j₁ (h₁ busy), h₂–j₃ (h₂ busy), h₃–j₄ (h₃ busy) — so no edge can be added: M is maximal.',
        'Check the ceiling: a matching uses at most one edge per house, and there are only 3 houses — so size 3 is the MAXIMUM, and no matching beats it.',
        'Now, read the leftovers: every house is matched — house-perfect — but j₄ is matched to nobody, and no perfect matching of all 7 vertices exists: 7 is odd, and every edge consumes 2 vertices.',
        'Hence the honest census: maximum 3, maximal, house-perfect, job-imperfect — and the maximal-2 register {h₁–j₁, h₃–j₃} of Figure F6 is the trap the exam prices against it.',
      ],
      answer: 'M = {h₁–j₂, h₂–j₁, h₃–j₃} is a matching of size 3 — no shared endpoints; it is maximal (every edge of the register touches it) and maximum (the ceiling min(3, 4) = 3 attained); it is house-perfect with j₄ unmatched, and no matching of all 7 vertices exists — 7 is odd.',
    },
    /* -------------------------------------------------------------- */
    /* 4. HALL'S MARRIAGE THEOREM                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: "Hall's Marriage Theorem" },
    {
      kind: 'para',
      text: 'The question Hall\u2019s theorem answers is the coordinator\u2019s, stated for every bipartite world at once: when does a COMPLETE matching of $V_1$ exist — every house staffed, no job doubled? The obvious first check is each vertex alone: every house needs at least one eligible job, and any house with none ends the matter immediately. But the singleton check is NOT enough, and the engine\u2019s violation register is the smallest witness of why. Houses a, b, c; jobs x, y; eligibility a–x, b–x, c–x, c–y. Every house has a job — a reaches x, b reaches x, c reaches both — yet no complete matching exists: a and b BOTH reach only x, and a matching gives each house its own job, so a and b would have to share x — forbidden. The obstruction is a PAIR acting together: the subset {a, b} has neighbour set $N(\\{a, b\\}) = \\{x\\}$ — two houses pushing into one job. Hall\u2019s insight is that this subset check, run on ALL subsets, is not just necessary but sufficient: if every subset of houses has at least as many neighbours as its own size, the complete matching exists. One theorem, and the whole allocation world of section two is answered at once.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: "Hall's marriage theorem (1935)",
      text: 'Let $G$ be a bipartite graph with parts $V_1$ and $V_2$. A COMPLETE matching of $V_1$ — every vertex of $V_1$ matched — exists IF AND ONLY IF every subset $S \\subseteq V_1$ has at least as many neighbours as members: $|N(S)| \\geq |S|$ for all $S \\subseteq V_1$. Thus the condition is NECESSARY (matched houses need distinct jobs, all of them inside $N(S)$ — the pigeonhole derivation below) and SUFFICIENT (the deep direction: no failing subset means augmenting paths keep existing until the matching is complete — the flip machine of section five). On the committee register: all seven non-empty subsets of {h₁, h₂, h₃} pass — the verification table below. On the violation register: {a, b} fails with $N(\\{a, b\\}) = \\{x\\}$ — one job for two houses — and no complete matching exists.',
    },
    {
      kind: 'para',
      text: 'The theorem\u2019s one piece of notation deserves its own box, because $N(S)$ is the object the whole check runs on. For a set $S$ of vertices, the NEIGHBOUR SET $N(S)$ is the set of all vertices joined to at least one member of $S$ — the union of the neighbourhoods, everything reachable in one step from inside $S$. On the committee register: $N(\\{h_1\\}) = \\{j_1, j_2\\}$ — h₁\u2019s own eligibility; $N(\\{h_1, h_2\\}) = \\{j_1, j_2, j_3\\}$ — h₁\u2019s two jobs plus h₂\u2019s two, with j₁ counted ONCE, because neighbour sets are sets, not lists: the union kills duplicates; $N(\\{h_1, h_2, h_3\\}) = \\{j_1, j_2, j_3, j_4\\}$ — every job is reachable from some house. On the violation register: $N(\\{a, b\\}) = \\{x\\}$ — the union of a\u2019s {x} and b\u2019s {x} is still just {x}, and THAT is the failure: the union did not grow with the set. The exam\u2019s arithmetic discipline, once learned, never needs relearning: compute $N(S)$ as a union — duplicates die — then compare sizes, houses against jobs, and the condition demands jobs at least houses for every single subset.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Neighbour set and Hall\u2019s condition',
      text: 'For $S \\subseteq V$, the NEIGHBOUR SET is $N(S) = \\{ v : v \\text{ is joined to some } s \\in S \\}$ — everything reachable from $S$ in one edge, computed as a UNION of neighbourhoods so that duplicates die. HALL\u2019S CONDITION for a bipartite register with house-camp $V_1$: $|N(S)| \\geq |S|$ for EVERY subset $S \\subseteq V_1$ — each set of houses, acting together, must see at least as many jobs as it has members. Thus the check is a census of all the non-empty subsets — seven for a three-house register, as below — and each row is one union and one comparison. The committee register passes all seven; the violation register fails at {a, b}: $N(\\{a, b\\}) = \\{x\\}$, one job for two houses — the condition fails, and with it the complete matching.',
    },
    {
      kind: 'para',
      text: 'The necessity direction is the pigeonhole principle in matching costume, and it deserves a full proof — it is short, and it teaches the reading direction the exam wants. Suppose a complete matching of $V_1$ exists. Take any subset $S$ of houses: the matching pairs each house of $S$ with its own job, and the jobs are DISTINCT — no sharing is what matching means. Each of those $|S|$ jobs is joined to its house, so each sits in $N(S)$; so $N(S)$ contains $|S|$ distinct jobs, giving $|N(S)| \\geq |S|$. Read contrapositively — and this is where the pigeonhole bites — if some $S$ had fewer neighbours than members, the violation register\u2019s {a, b} with its single neighbour x among them, then $|S|$ houses pushing into $|N(S)|$ jobs would force two houses onto one job, which a matching forbids; no complete matching can exist. The derivation below runs the ledger formally, with chapter 4\u2019s guarantee machine recalled by name — the same principle whose birthday census pushed past one-half between 22 and 23 people, there computing a probability and here delivering a certainty.',
    },
    {
      kind: 'derivation',
      title: 'Hall\u2019s necessity — the pigeonhole ledger',
      statement: 'Claim: if a complete matching of $V_1$ exists, then every subset $S \\subseteq V_1$ satisfies $|N(S)| \\geq |S|$. The tool is the pigeonhole principle — chapter 4\u2019s guarantee machine, the one whose birthday census crossed one-half between 22 and 23 people; here it delivers a guarantee, not a probability.',
      steps: [
        {
          label: 'Suppose the matching exists',
          formula: 'M \\text{ matches every } v \\in V_1',
          explanation: 'Assume a matching $M$ covers all of $V_1$ — every house is paired with its own job, no two edges of $M$ sharing an endpoint. This is the hypothesis; the subset condition must be forced out of it.',
        },
        {
          label: 'Take any subset of houses',
          formula: 'S \\subseteq V_1, \\qquad J = \\text{ the jobs } M \\text{ gives to } S',
          explanation: 'Let $S$ be any subset of $V_1$ — one house, two houses, all of them. Each house of $S$ is matched by $M$ to its own job; call the set of those jobs $J$. The matching gives each house a DISTINCT job, so $J$ has exactly $|S|$ members — one per house, no repeats.',
        },
        {
          label: 'The jobs must be neighbours',
          formula: 'J \\subseteq N(S)',
          explanation: 'Every edge of the matching runs from its house to a job joined to it — so each job in $J$ is a NEIGHBOUR of some house in $S$: $J$ sits inside $N(S)$. The neighbour set $N(S)$ must be at least big enough to contain the $|S|$ distinct jobs of $J$.',
        },
        {
          label: 'Count — the pigeonhole',
          formula: '|N(S)| \\geq |J| = |S|',
          explanation: 'So $|N(S)| \\geq |S|$, for every $S$ at once. Contrapositively, this is the pigeonhole: if some $S$ had $|N(S)| \\lt |S|$, then $|S|$ houses would push into fewer jobs, and two houses would have to share — the birthday machine\u2019s guarantee, forced here on every register. A matching forbids sharing, so no complete matching could exist. The violation register\u2019s {a, b}, with $N(\\{a,b\\}) = \\{x\\}$ and 1 below 2, is the smallest witness.',
        },
      ],
      result: 'Hence Hall\u2019s condition is NECESSARY: every register with a complete matching — the committee register included — must pass every subset check. The violation register shows the condition failing, and with it the matching; sufficiency is the deeper direction, sketched via augmenting paths in section five.',
    },
    {
      kind: 'para',
      text: 'The sufficiency direction — no failing subset IMPLIES a complete matching exists — is the deep half, and this lesson is honest about its proof. The engine of the argument is the augmenting-path machine of section five plus an induction on the size of the matching; the full write-up (Hall\u2019s own, or the standard modern induction on $|V_1|$) is priced to the CS shelf and to the level-six ladder, per the house contract. The idea in one breath: if your matching is not yet complete, some house $h$ is free; the flip machine either finds an augmenting path from $h$ — grow the matching by 1 and repeat — or its failure to do so traps a failing subset $S$, contradicting the hypothesis that no such subset exists; so the machine can never get stuck short of complete, and it terminates because the matching grows at every step of a finite register. That sketch is exactly what the committee register will demonstrate live in Figure F9: the stranded maximal-2 grows to the complete size-3 in one augmenting flip. What matters for USE is that Hall\u2019s theorem converts a global existence question — is there a complete matching? — into a FINITE checklist of subset inequalities, each checkable by hand: seven rows for three houses, and the answer is certain either way.',
    },
    {
      kind: 'para',
      text: 'Run the full check on the committee register — every non-empty subset of {h₁, h₂, h₃}, seven of them, union first, compare second. The singletons: $N(\\{h_1\\}) = \\{j_1, j_2\\}$, 2 ≥ 1; $N(\\{h_2\\}) = \\{j_1, j_3\\}$, 2 ≥ 1; $N(\\{h_3\\}) = \\{j_3, j_4\\}$, 2 ≥ 1 — every house individually has options. The pairs: $N(\\{h_1, h_2\\}) = \\{j_1, j_2, j_3\\}$ — h₁ brings j₁ and j₂, h₂ brings j₁ and j₃, and the union counts j₁ once — 3 ≥ 2; $N(\\{h_1, h_3\\}) = \\{j_1, j_2, j_3, j_4\\}$, 4 ≥ 2; $N(\\{h_2, h_3\\}) = \\{j_1, j_3, j_4\\}$, 3 ≥ 2. The full set: $N(\\{h_1, h_2, h_3\\}) = \\{j_1, j_2, j_3, j_4\\}$, 4 ≥ 3 — three houses see four jobs between them. Seven rows, seven passes, and the theorem\u2019s bridge crosses: a complete matching of the houses EXISTS — and the pinned triple {h₁–j₂, h₂–j₁, h₃–j₃} is one. The engine verified the seven rows exhaustively before the prose; Figure F7 lays them out as the table the exam wants you to be able to build, and the text table repeats the register for cold revision.',
    },
    {
      kind: 'table',
      caption: 'Hall\u2019s condition on the committee register — all seven non-empty subsets of the houses {h₁, h₂, h₃}, each with its neighbour set (unions, duplicates dead), the two sizes, and the verdict. Seven passes: the complete matching exists — and {h₁–j₂, h₂–j₁, h₃–j₃} is one. Read the table as the exam will: build it in size order, singles first, the full set last.',
      head: ['the subset S', 'the neighbour set N(S)', '|S|', '|N(S)|', 'verdict'],
      rows: [
        ['{h₁}', '{j₁, j₂}', '1', '2', '✓ 2 ≥ 1'],
        ['{h₂}', '{j₁, j₃}', '1', '2', '✓ 2 ≥ 1'],
        ['{h₃}', '{j₃, j₄}', '1', '2', '✓ 2 ≥ 1'],
        ['{h₁, h₂}', '{j₁, j₂, j₃}', '2', '3', '✓ 3 ≥ 2'],
        ['{h₁, h₃}', '{j₁, j₂, j₃, j₄}', '2', '4', '✓ 4 ≥ 2'],
        ['{h₂, h₃}', '{j₁, j₃, j₄}', '2', '3', '✓ 3 ≥ 2'],
        ['{h₁, h₂, h₃}', '{j₁, j₂, j₃, j₄}', '3', '4', '✓ 4 ≥ 3'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The Hall verification table drawn: seven subset rows — {h₁}, {h₂}, {h₃}, {h₁, h₂}, {h₁, h₃}, {h₂, h₃}, {h₁, h₂, h₃} — each with its neighbour set, the sizes |S| and |N(S)|, and the verdict column 2 ≥ 1, 2 ≥ 1, 2 ≥ 1, 3 ≥ 2, 4 ≥ 2, 3 ≥ 2, 4 ≥ 3: all seven green. Right, the verdict panel: the engine checked every subset exhaustively — HALL SATISFIED — so a complete matching of the houses exists, and the pinned triple h₁ → j₂, h₂ → j₁, h₃ → j₃ is the witness. The strip: how to run the check — subsets in size order, unions with duplicates dead, sizes compared.',
      svg: dm603F7(
        "Hall's condition verified on the committee register: seven subset rows, seven passes",
        'A drawn table with columns the subset S, the neighbour set N of S, the size of S, the size of N of S, and the verdict; seven rows read: h one sees j one and j two, one against two, tick; h two sees j one and j three, one against two, tick; h three sees j three and j four, one against two, tick; h one and h two see j one, j two, j three, two against three, tick; h one and h three see all four jobs, two against four, tick; h two and h three see j one, j three, j four, two against three, tick; all three houses see all four jobs, three against four, tick. A right panel carries the verdict: Hall satisfied, the engine checked every subset, a complete matching exists — h one to j two, h two to j one, h three to j three. A strip states how to run the check.',
      ),
    },
    {
      kind: 'para',
      text: 'Run the same check on the violation register and watch it die on the second row. Houses a, b, c against jobs x, y with edges a–x, b–x, c–x, c–y. Singletons: $N(\\{a\\}) = \\{x\\}$, 1 ≥ 1 — passes, barely; $N(\\{b\\}) = \\{x\\}$, 1 ≥ 1 — passes, barely; $N(\\{c\\}) = \\{x, y\\}$, 2 ≥ 1 — passes comfortably. The pair {a, b}: $N(\\{a, b\\}) = \\{x\\} \\cup \\{x\\} = \\{x\\}$ — the union did not grow — 1 < 2: FAILS. And one failure is the whole verdict: by the necessity direction, no complete matching of a, b, c exists; concretely, a and b both need x, and only one of them can have it. The engine\u2019s confirmation is on record: Hall\u2019s condition fails on the subset {a, b} — two houses, one neighbour. The best the register can do is size 2 — a–x with c–y and b stranded, or b–x with c–y and a stranded — and the L5 ladder makes you prove that 2 really is the maximum. Figure F8 draws the failure with the culprit edges highlighted, and the historical note below names the man and prices the metaphor.',
    },
    {
      kind: 'figure',
      caption: 'The Hall violation register drawn: houses a, b, c left, jobs x, y right; the edges a–x and b–x in red (the two houses whose only neighbour is x), c–x thin and c–y in green; x ringed red with the badge N({a, b}) = {x} — 2 HOUSES, 1 JOB — and the note that the union of {x} and {x} never grew. Right, why no matching of all three: a matching gives each house its OWN job; a and b both need x — pigeonhole, one must go without; the subsets that pass ({a}, {b}, {c}, {a, c}, {b, c}) against the one that fails ({a, b}); the best possible a–x + c–y of size 2; and the engine\u2019s confirmation that Hall fails on {a, b}.',
      svg: dm603F8(
        'The Hall violation register: N({a, b}) = {x} — two houses, one neighbour, no complete matching',
        'Left panel: a two-column register with houses a, b, c and jobs x, y; the edges a to x and b to x drawn thick red, c to x thin, c to y green; the x chip is red-ringed and a badge reads N of a, b equals x — two houses, one job. Right panel: the argument — three houses, two jobs; a and b share their single neighbour x; a matching gives each house its own job, so one of a and b must go without; the subsets that pass are listed against the failing pair; the best possible matching a to x with c to y of size two; the engine confirms Hall fails on a, b. A strip states that the singleton check is not enough and one failing subset is the whole verdict.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Philip Hall, 1935 — the theorem and its metaphor',
      text: 'Philip Hall (1904–1982), of Cambridge and King\u2019s College London, published the theorem in 1935 — “On Representatives of Subsets”, in the Journal of the London Mathematical Society — in the language of systems of distinct representatives: when can a family of sets be assigned one distinct element each? The bipartite reading (sets one camp, elements the other) is the modern costume this lesson wears, and the theorem\u2019s popular name — the MARRIAGE theorem — comes from the metaphor the subject attached to it: the houses as suitors, the jobs as partners, a complete matching as everyone wed. The metaphor deserves its honesty: real preferences are not symmetric eligibility lists, the two camps are not the metaphor\u2019s original genders in any real register, and the weighted version — who prefers whom how much — is a different theory entirely, the assignment problem Operations Research owns. The mathematics, though, is exactly 1935\u2019s: one finite condition over all subsets, and the existence question is settled. Sibling statements were in the air — König\u2019s 1931 work on bipartite graphs proves a closely related minimax theorem — but the subset condition in this form is Hall\u2019s, and the name has stuck for ninety years.',
    },
    /* -------------------------------------------------------------- */
    /* 5. AUGMENTING PATHS AND THE ALGORITHM                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Augmenting Paths and the Algorithm' },
    {
      kind: 'para',
      text: 'How does one actually FIND a maximum matching? The honest first answer is the one every beginner reaches for — greedy — and the committee register teaches why it needs supervision. Process the houses in the order h₁, h₃, h₂ (the coordinator sorts by roll number, say, and h₂ registered late), each taking its lowest-numbered free job: h₁ takes j₁; h₃ finds j₃ free and takes it; h₂ arrives to find both its jobs — j₁ and j₃ — already taken, and is stranded. The greedy matching {h₁–j₁, h₃–j₃} is maximal — section three checked every edge against it, and nothing fits — yet it has size 2, one short of the maximum 3. The lesson every matching algorithm teaches: a locally reasonable choice (h₁–j₁ is a perfectly good edge) can paint the register into a corner, and the repair is not to unpick everything and start over but to find the one alternating chain that relocates the conflict. That chain is the augmenting path, and it is the engine of every serious matching algorithm from here to the CS shelf.',
    },
    {
      kind: 'para',
      text: 'The definition, carefully, because both clauses matter. A path is ALTERNATING (with respect to a matching $M$) when its edges alternate between not-in-$M$ and in-$M$ along its length. It is AUGMENTING when it is alternating AND its two endpoints are both FREE — unmatched vertices, touched by no edge of $M$. In a bipartite register an augmenting path necessarily runs from a free house to a free job, alternately taking edges the matching does not own and edges it does — begin free, end free, alternate throughout. On the stranded register the augmenting path is h₂ – j₁ – h₁ – j₂: the edge h₂–j₁ is not in $M$ (a free house reaching a matched job), the edge j₁–h₁ IS in $M$ (the matched pair walked backwards), and the edge h₁–j₂ is not in $M$ (a matched house reaching a free job). Both ends free — h₂ the stranded house, j₂ the idle job — and the alternation exact. Count the edges while you are there: three edges, one in $M$, two outside — an augmenting path always carries one MORE outside edge than inside, because it begins and ends outside the matching.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Alternating path, augmenting path',
      text: 'Relative to a matching $M$, a path is ALTERNATING when its edges alternate not-in-$M$, in-$M$, not-in-$M$, … along the path. It is AUGMENTING when, in addition, BOTH endpoints are free — unmatched by $M$. Thus an augmenting path begins and ends outside the matching and alternates strictly; in a bipartite register it runs from a free vertex of one camp to a free vertex of the other, and it carries one MORE not-in-$M$ edge than in-$M$ edges — an odd edge count with the surplus on the outside. The committee witness: h₂–j₁–h₁–j₂ alternates (no, yes, no) with both ends free, against $M = \\{h_1\\text{–}j_1,\\ h_3\\text{–}j_3\\}$.',
    },
    {
      kind: 'para',
      text: 'Now the flip, and the law that powers it. Take an augmenting path $P$ and flip the membership of its edges: every in-$M$ edge of $P$ leaves the matching, every not-in-$M$ edge of $P$ joins it, and all other edges of $M$ stay untouched. Two claims, both worth checking rather than trusting. First, the result $M\u2032$ is still a matching: along the path, each INTERNAL vertex loses one in-$M$ edge and gains one not-in-$M$ edge — still exactly one matching edge apiece — and the two free endpoints each gain one, from zero; no vertex anywhere is touched twice. Second, the size: the path has $2k + 1$ edges — $k$ of them in $M$, $k + 1$ of them not — so the flip removes $k$ and adds $k + 1$: $|M\u2032| = |M| + 1$. The matching grows by EXACTLY one — never more, whatever the path\u2019s length; the growth is one new pair (the two free endpoints join the matching), and everything between is relocation. On the committee register: flip h₂–j₁–h₁–j₂ against {h₁–j₁, h₃–j₃} — out goes h₁–j₁, in come h₂–j₁ and h₁–j₂, and $M\u2032 = \\{h_2\\text{–}j_1,\\ h_1\\text{–}j_2,\\ h_3\\text{–}j_3\\}$ — the pinned maximum, size 3 = 2 + 1. Figure F9 draws the anatomy before and after, and the example block walks the ledger edge by edge.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The augmenting (flip) law',
      text: 'Flipping an augmenting path $P$ against a matching $M$ — drop the in-$M$ edges of $P$, add the not-in-$M$ edges of $P$ — yields a matching $M\u2032$ of size exactly $|M| + 1$. Thus each augmenting path grows the matching by exactly 1; and conversely (Berge\u2019s theorem, named for the record) a matching is MAXIMUM exactly when no augmenting path exists — the algorithm\u2019s licence to stop. The committee witness: {h₁–j₁, h₃–j₃} of size 2 plus the path h₂–j₁–h₁–j₂ flips to the pinned {h₂–j₁, h₁–j₂, h₃–j₃} of size 3 — grown by exactly one — and no augmenting path remains (every house is matched, so no free start exists), so it is maximum.',
    },
    {
      kind: 'figure',
      caption: 'The augmenting-path anatomy. Left — BEFORE: the stranded greedy matching {h₁–j₁, h₃–j₃} in bold, h₂ FREE and j₂ FREE, and the alternating path h₂–j₁–h₁–j₂ traced in dashed orange arrows — h₂–j₁ unmatched, j₁–h₁ the matched edge walked backwards, h₁–j₂ unmatched — with the badge: alternates, ends free. Right — AFTER THE FLIP: h₁–j₁ out, h₂–j₁ and h₁–j₂ in, h₃–j₃ untouched — M′ = {h₂–j₁, h₁–j₂, h₃–j₃}, still a matching, size 3 = 2 + 1: grew by exactly one, every house matched, and no augmenting path remains — Berge\u2019s licence to stop. The strip: the flip law — one more unmatched edge than matched on the path, so the flip nets exactly one new pair.',
      svg: dm603F9(
        'The augmenting path: before, the stranded size-2 matching with the alternating path traced; after the flip, the pinned maximum of size 3',
        'Left panel: the committee register with the matching h one to j one and h three to j three in bold green; dashed orange arrows trace h two to j one, j one back to h one, and h one to j two; the h two and j two chips are marked free; labels read unmatched, matched edge, unmatched; a badge reads path h two, j one, h one, j two — alternates, ends free. Right panel: the same register with the matching h two to j one, h one to j two, h three to j three in bold orange; the census lists the three-edge path, the swap, the result still a matching, and a badge reads size three equals two plus one — grew by exactly one; notes state all three houses matched and no augmenting path remains. A strip beneath states the flip law.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration — the flip, walked edge by edge',
      steps: [
        'Take the stranded register: $M = \\{h_1\\text{–}j_1,\\ h_3\\text{–}j_3\\}$ — greedy\u2019s maximal size 2 — with h₂ free and j₂, j₄ free.',
        'Find the alternating path from a free house to a free job: h₂ – j₁ (edge NOT in M) – h₁ (the edge j₁–h₁ IN M, walked backwards) – j₂ (edge NOT in M): the path h₂–j₁–h₁–j₂ alternates unmatched, matched, unmatched, and both ends are free — an augmenting path.',
        'Flip: remove the matched edge h₁–j₁ from M; add the two unmatched edges h₂–j₁ and h₁–j₂: $M\u2032 = \\{h_2\\text{–}j_1,\\ h_1\\text{–}j_2,\\ h_3\\text{–}j_3\\}$.',
        'Check $M\u2032$ is a matching: j₁ now serves h₂ alone, j₂ serves h₁ alone, j₃ serves h₃ alone — no shared endpoints — and $|M\u2032| = 3 = 2 + 1$.',
        'Hence the pinned maximum, reached by one flip — the flip law witnessed: the path carried one more unmatched edge than matched, so the matching grew by exactly 1.',
      ],
      answer: 'The augmenting path h₂–j₁–h₁–j₂ flips M = {h₁–j₁, h₃–j₃} into M′ = {h₂–j₁, h₁–j₂, h₃–j₃} — a matching of size 3 = 2 + 1, the pinned maximum: the flip grows the matching by exactly 1, and no augmenting path remains.',
    },
    {
      kind: 'algorithm',
      title: 'GROW-A-MATCHING — the augmenting-path machine',
      lines: [
        { code: 'M ← any greedy first pass (take edges that fit)', note: 'A maximal start — possibly not maximum, as the committee register showed with its stranded h₂.' },
        { code: 'while some free house h can reach a free job j by an alternating path P:', note: 'Search from every free house, alternating unmatched and matched edges — breadth-first in practice.' },
        { code: '    M ← M flipped along P   (drop P\u2019s matched edges, add P\u2019s unmatched edges)', note: 'The flip law: |M| grows by exactly 1 each time, and M stays a matching.' },
        { code: 'return M', note: 'No augmenting path remains — by Berge\u2019s theorem, M is maximum: the licence to stop.' },
      ],
      note: 'Each pass grows M by exactly 1, so the loop runs at most min(|V₁|, |V₂|) times; one alternating search costs O(V + E) on a register stored as lists, so the machine is O(V · E) overall. The Algorithms shelf takes it from here: Hopcroft–Karp phases the searches — O(E√V) on bipartite registers — and the weighted assignment problem belongs to Operations Research, the honest hand-off.',
    },
    {
      kind: 'para',
      text: 'Name the algorithm homes honestly, per the chapter\u2019s standing contract, because this is the lesson\u2019s doorstep onto the CS shelf. The flip machine — greedy start, then hunt augmenting paths until none exists — is the mathematics this lesson owns, and its analysis fits in one paragraph: each pass is one alternating search, O(V + E) on adjacency-list storage; each pass grows the matching by exactly 1; the matching can grow at most $\\min(|V_1|, |V_2|)$ times; so the machine is $O(V \\cdot E)$ — entirely adequate for the registers an examination or a small system meets. The Algorithms shelf takes it from there: HOPCROFT–KARP, named forward and not re-taught here, phases the augmenting searches so that many paths flip per phase and the total falls to O(E√V) on bipartite registers — the standard result the Data Structures and Algorithms courses teach. And when the edges carry WEIGHTS — costs, distances, salaries — the question stops being existence and becomes optimisation: that is the ASSIGNMENT PROBLEM, owned by Operations Research and its Hungarian method, the hand-off this chapter\u2019s positioning contract asks to be named in both directions. This lesson\u2019s machinery is the foundation all of them build on: state the condition, find the flip, prove the flip, stop when no flip remains.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'Graph theory is a heavyweight on the GATE CS register, and the bipartite corner is its most formula-friendly family: three costumes cover nearly every question asked. First, the bipartite TEST — is this register bipartite? — answered by hunting an odd cycle to refute or a two-colouring to certify: C₆ passes, C₅ fails, $K_4$ and $K_5$ fail (triangles inside them), and the cube $Q_3$ passes — colour by the parity of the bit count, since every edge flips exactly one bit and so changes the parity across every edge. Second, the COUNTING costumes — $K_{m,n}$ has $mn$ edges ($K_{3,3} = 9$, $K_{2,3} = 6$); a matching has at most $\\min(|V_1|, |V_2|)$ edges; and the block form stores a bipartite register in the biadjacency alone. Third, the HALL and FLIP costumes — find the violating subset (an $N(S)$ smaller than $S$ kills the complete matching), verify the seven-row table for a three-house register, and remember that an augmenting path grows a matching by exactly 1. Every one of these is a law stated in a box in this lesson, and the exercise ladder prices all of them at levels four and five in full exam costume.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) THE BIPARTITE TEST — bipartite iff no odd cycle: C₆ bipartite (even cycle; alternate the colours around the ring); C₅ NOT (the 5-cycle is itself the obstruction); $Q_3$ bipartite (bit-parity colouring — every edge flips one bit); $K_5$ and $K_4$ not (any three vertices form a triangle, an odd cycle). (2) THE COUNTS — $K_{3,3}$ has $3 \\times 3 = 9$ edges, $K_{2,3}$ has $2 \\times 3 = 6$, $K_{3,4}$ has $3 \\times 4 = 12$; a bipartite register on camps of 5 and 7 carries at most 35 edges (the complete case — any fewer is possible, any more is impossible); a matching on the committee register has at most $\\min(3, 4) = 3$ edges, attained by the pinned triple. (3) HALL AND THE FLIP — the violation register fails at {a, b}, $N(\\{a, b\\}) = \\{x\\}$, one job for two houses, so its maximum matching is 2, never 3; the committee register passes all seven subset checks, so the complete matching of the houses exists; and flipping one augmenting path grows any matching by exactly 1 — the deterministic answer to every “what does the flip do?” option list.',
    },
    {
      kind: 'para',
      text: 'Place the lesson on the chapter arc, because the exam\u2019s last costume is always placement — which lesson owns which machine. Lesson 6.4 takes the traversal world next: connectivity, then the two great walk questions — Euler (every EDGE once: the Königsberg verdict) and Hamilton (every VERTEX once) — with the degree-parity laws of this chapter\u2019s opening lesson working for both. Lesson 6.5 takes drawing itself seriously: planarity, Euler\u2019s formula $V − E + F = 2$, and the colouring questions, where the two-colouring of THIS lesson generalises to $k$ colours — and where $K_{3,3}$ returns in its second famous role, one of the two canonical non-planar obstructions, alongside $K_5$. Then 6.6 meets Dijkstra and answers the road-map shortest-path question that Operations Research owns formally. The vocabulary you leave this lesson with — parts, crossing edges, matchings, neighbour sets, augmenting paths — is the working language of all three; Hall\u2019s theorem is the chapter\u2019s first grand theorem, and the flip law is its first algorithm-shaped result. The quiz and the fifteen-step ladder below are the register\u2019s own costume.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 0, 4, 2, 3]                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the two-camp world, censused',
      items: [
        {
          q: 'The pinned committee register — three houses, four jobs — is which graph, and how is it certified bipartite?',
          options: [
            'Seven vertices in two parts — houses {h₁, h₂, h₃} and jobs {j₁, j₂, j₃, j₄} — with the six edges h₁–j₁, h₁–j₂, h₂–j₁, h₂–j₃, h₃–j₃, h₃–j₄, every edge crossing: bipartite, certified by colouring houses one colour and jobs the other.',
            'Twelve edges — every house joined to every job, the complete bipartite K₃,₄.',
            'Six vertices and six edges — the cycle C₆ wearing a committee costume.',
            'Six edges but no bipartition — the register hides a 5-cycle, so no two-camp split exists.',
            'Seven vertices, twelve edges — every house-job pair plus three house-to-house edges for good measure.',
          ],
          answer: 0,
          explain: 'The engine pinned the register cold: 3 houses against 4 jobs, the six eligibility edges h₁–j₁, h₁–j₂, h₂–j₁, h₂–j₃, h₃–j₃, h₃–j₄ — all crossing, so the two-colouring (houses teal, jobs amber) certifies bipartite with the parts {h₁, h₂, h₃} and {j₁, j₂, j₃, j₄}: option (a). Option (b) is the complete case K₃,₄ with 3 × 4 = 12 edges — this register is a six-edge subgraph of it, not the whole. Option (c) imports C₆\u2019s census — 6 vertices, 6 edges — wrong on vertices (7) and shape alike. Option (d) is a lie about this register: it is a tree — 7 vertices, 6 edges, connected — so it holds no cycle at all, and certainly no 5-cycle. Option (e) adds house-to-house edges that the eligibility rolls refuse — no edge runs inside a camp.',
        },
        {
          q: 'The pinned matching on the committee register — the one the engine certified — is:',
          options: [
            'h₁–j₂, h₂–j₁, h₃–j₃ — size 3, every house paired, no job shared.',
            'h₁–j₁, h₂–j₁, h₃–j₃ — size 3, the jobs spread across the register.',
            'h₁–j₂, h₂–j₃, h₃–j₃ — size 3, all houses busy and the jobs distinct.',
            'h₁–j₁, h₃–j₃ — size 2, and nothing can be added.',
            'h₁–j₂, h₂–j₃, h₃–j₁ — size 3, a second complete matching.',
          ],
          answer: 0,
          explain: 'The pinned triple is {h₁–j₂, h₂–j₁, h₃–j₃}: houses distinct, jobs j₂, j₁, j₃ distinct — a matching of size 3, complete on the houses with j₄ free: option (a). Option (b) shares j₁ between h₁ and h₂ — not a matching at all. Option (c) shares j₃ between h₂ and h₃ — the same crime. Option (d) is an honest matching but only of size 2 — it is the maximal-not-maximum register of Figure F6, maximal because h₂ is stranded with j₁ and j₃ both taken, but not the pinned maximum. Option (e) names three real edges but h₃–j₁ is not one of them — h₃ reaches only j₃ and j₄ in this register.',
        },
        {
          q: 'The Hall violation register — houses a, b, c; jobs x, y; edges a–x, b–x, c–x, c–y — exposes its violation on which subset?',
          options: [
            '{a} — N({a}) = {x}: one house into one job, already tight.',
            '{c} — N({c}) = {x, y}: two jobs chasing one house, the worst case.',
            '{b, c} — N({b, c}) = {x}: the pair squeezed into a single job.',
            '{a, c} — N({a, c}) = {x}: two houses with only one neighbour between them.',
            '{a, b} — N({a, b}) = {x}: two houses, one neighbour, and no matching of all three houses can exist.',
          ],
          answer: 4,
          explain: 'Compute the unions honestly. {a, b}: {x} ∪ {x} = {x} — the union did not grow — so 2 houses push into 1 job and Hall\u2019s condition fails: option (e), the engine-confirmed witness, and it forces that a and b can never both be matched. Option (a) passes — 1 ≥ 1, tight but honest. Option (b) passes comfortably — c alone sees two jobs, 2 ≥ 1. Option (c) passes: N({b, c}) = {x} ∪ {x, y} = {x, y}, 2 ≥ 2. Option (d) passes the same way: N({a, c}) = {x, y}, 2 ≥ 2. Only subsets containing both a and b — {a, b} here — starve.',
        },
        {
          q: 'Bipartite or not — the odd-cycle law decides. Which register is bipartite?',
          options: [
            'C₅ — the 5-cycle: every cycle two-colours if you are careful.',
            'K₅ — the complete graph on five vertices: split the five vertices evenly across two camps.',
            'C₆ — the 6-cycle: alternate the two colours around the ring, and the closing edge joins opposite colours.',
            'C₃ — the triangle with one pendant edge: the pendant absorbs the clash.',
            'K₄ — every vertex joins every other, so the camps can rotate.',
          ],
          answer: 2,
          explain: 'The law: bipartite if and only if no odd cycle. C₆\u2019s only cycle has length 6 — even — so the alternation closes cleanly, parts {1, 3, 5} and {2, 4, 6}: option (c), the engine\u2019s passing witness. Option (a) is the canonical refusal — five flips return the starting colour at the closing edge. Option (b) fails twice over: with five vertices in two camps one camp holds at least three, and K₅ joins them — a triangle inside. Option (d) fails because the pendant edge cannot repair the triangle it hangs from — one odd cycle anywhere is fatal, however many even decorations you add. Option (e) fails for the same reason as K₅ — any three of K₄\u2019s four vertices form a triangle.',
        },
        {
          q: 'The flip law: flipping the matched and unmatched edges along an augmenting path changes the matching\u2019s size by:',
          options: [
            'nothing — a flip is a rearrangement, so the size is preserved.',
            'exactly −1 — one matched edge always leaves the matching.',
            'exactly +2 — one new edge enters at each free end.',
            'exactly +1 — the path carries one more unmatched edge than matched, so the flip nets one new pair.',
            'it depends on the path\u2019s length — longer paths grow the matching more.',
          ],
          answer: 3,
          explain: 'An augmenting path alternates and begins and ends at FREE vertices, so on $2k + 1$ edges it carries $k$ matched and $k + 1$ unmatched — flipping swaps the roles and the size goes from $|M|$ to $|M| + 1$, exactly: option (d). Witness it cold on the committee register: {h₁–j₁, h₃–j₃} of size 2 plus the path h₂–j₁–h₁–j₂ (unmatched, matched, unmatched) flips to the pinned size-3 maximum. Option (a) confuses the flip with a rotation — the two free ends join the matching, so the size must move. Option (b) has the sign backwards — every flip ADDS a pair. Option (c) double-counts the ends: the flip nets one new pair, not two, because the internal vertices merely swap partners. Option (e) is the classic distractor — the growth is +1 for every path length, short or long: $k$ leaves, $k + 1$ enters, net 1.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                               */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Assignment Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Define a bipartite graph, then register the committee world as one: write the two parts, list all six eligibility edges, and state the two-colouring that certifies the split.',
            solution: [
              'Recall the definition: a graph G = (V, E) is bipartite when V splits into two disjoint nonempty parts V₁ and V₂ with every edge joining a vertex of V₁ to a vertex of V₂ — no edge inside a camp.',
              'Take the committee world: V₁ = {h₁, h₂, h₃} — the houses — and V₂ = {j₁, j₂, j₃, j₄} — the jobs — seven vertices in two camps.',
              'Check the eligibility rolls edge by edge: h₁–j₁, h₁–j₂, h₂–j₁, h₂–j₃, h₃–j₃, h₃–j₄ — six edges, every one running house-to-job, none house-to-house or job-to-job.',
              'So, the certificate: colour the houses teal and the jobs amber — every edge joins different colours — so the register is bipartite with parts {h₁, h₂, h₃} and {j₁, j₂, j₃, j₄}, engine-verified.',
            ],
            answer: 'A bipartite graph splits V = V₁ ∪ V₂ disjointly with every edge crossing; the committee register has V₁ = {h₁, h₂, h₃}, V₂ = {j₁, j₂, j₃, j₄} and edges h₁–j₁, h₁–j₂, h₂–j₁, h₂–j₃, h₃–j₃, h₃–j₄ — bipartite, certified by colouring houses one colour and jobs the other.',
          },
          {
            q: 'Read the committee register\u2019s degrees and audit them by the handshake lemma of lesson 6.1.',
            solution: [
              'Split by vertex: h₁ touches j₁ and j₂ — degree 2; h₂ touches j₁ and j₃ — degree 2; h₃ touches j₃ and j₄ — degree 2.',
              'Take the jobs: j₁ is touched by h₁ and h₂ — degree 2; j₂ only by h₁ — degree 1; j₃ by h₂ and h₃ — degree 2; j₄ only by h₃ — degree 1.',
              'Check the sum: 2 + 2 + 2 + 2 + 1 + 2 + 1 = 12, and the edge count is 6 — so 12 = 2 × 6, the handshake lemma verified.',
              'Hence the census: the two camps\u2019 degree lists are 2, 2, 2 (houses) and 2, 1, 2, 1 (jobs) — the same arithmetic the biadjacency register B carried as row sums and column sums.',
            ],
            answer: 'Degrees: h₁ 2, h₂ 2, h₃ 2, j₁ 2, j₂ 1, j₃ 2, j₄ 1; the sum 12 = 2 × 6 — the handshake lemma audits the register, with B\u2019s row sums 2, 2, 2 and column sums 2, 1, 2, 1 the same census in storage form.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Count the edges of K₃,₃, K₂,₃ and K₃,₄ by the mn law, and audit two of them by the handshake lemma.',
            solution: [
              'Recall the law: K(m, n) joins every cross pair — each of the m vertices contributes n edges, and no pair is counted twice — so the census is exactly m × n.',
              'Run it: K₃,₃ carries 3 × 3 = 9 edges; K₂,₃ carries 2 × 3 = 6; K₃,₄ carries 3 × 4 = 12.',
              'Audit K₃,₃: every vertex has degree 3 (six vertices), so the degree sum is 6 × 3 = 18 = 2 × 9 ✓.',
              'Now, audit K₂,₃: the 2-camp vertices have degree 3 each, the 3-camp vertices degree 2 each, so the sum is 3 + 3 + 2 + 2 + 2 = 12 = 2 × 6 ✓ — the camp sizes swap into the degrees, exactly as the law says.',
            ],
            answer: 'K₃,₃ = 9 edges, K₂,₃ = 6, K₃,₄ = 12 — each by m × n; audits: K₃,₃ has all degrees 3 with sum 18 = 2 × 9, and K₂,₃ has degrees 3, 3, 2, 2, 2 with sum 12 = 2 × 6.',
          },
          {
            q: 'Two-colour the 6-cycle C₆, then show why the 5-cycle C₅ refuses — and state the law both witnesses pin.',
            solution: [
              'Take C₆ and colour greedily from vertex 1: 1 teal, 2 amber, 3 teal, 4 amber, 5 teal, 6 amber — around the ring.',
              'Check the closing edge 6–1: amber to teal — different colours — so the colouring is proper and C₆ is bipartite with parts {1, 3, 5} and {2, 4, 6}.',
              'Now, run the same attempt on C₅: 1 teal, 2 amber, 3 teal, 4 amber, 5 teal — and the closing edge 5–1 joins teal to teal: the clash is forced, and no choice of starting colour repairs an odd number of flips.',
              'So, the law: a graph is bipartite if and only if it contains no odd cycle — C₆\u2019s only cycle is even, so it passes; C₅ is itself an odd cycle, so it fails; and one odd cycle anywhere in a larger graph is fatal.',
            ],
            answer: 'C₆ two-colours with parts {1, 3, 5} and {2, 4, 6} — bipartite; C₅ forces the closing edge 5–1 to join same colours — not bipartite; the law: bipartite ⟺ no odd cycle, with parity of the flip count the whole reason.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Run the bipartite test on two new registers: (i) the 6-cycle 1–2–3–4–5–6–1 with the single chord 1–4; (ii) the square A–B–C–D–A with the diagonal A–C. For each, either exhibit a two-colouring and name the parts, or exhibit the odd cycle that refuses.',
            solution: [
              'Take register (i) and colour by parity: 1 teal, then 2 amber, 3 teal, 4 amber, 5 teal, 6 amber around the cycle — the ring alternates by construction.',
              'Check the chord 1–4: teal 1 to amber 4 — it crosses ✓ — so the colouring is proper and the graph is bipartite with parts {1, 3, 5} and {2, 4, 6}.',
              'Now, register (ii): the diagonal A–C together with the square\u2019s edges A–B and B–C closes the triangle A–B–C — a cycle of length 3.',
              'So, the refusal: an odd cycle cannot be two-coloured — three vertices, each edge forcing a flip, and three flips return the starting colour at the closing edge — so the square-with-diagonal is NOT bipartite.',
              'Hence the verdicts: (i) bipartite, the chord crossing the parity camps; (ii) not bipartite, the triangle the obstruction.',
            ],
            answer: '(i) bipartite — parts {1, 3, 5} and {2, 4, 6}, with the chord 1–4 crossing camps; (ii) NOT bipartite — the triangle A–B–C is an odd cycle, and one odd cycle is the whole refusal.',
            figures: [
              {
                caption: 'Solved on the figure: the two new registers — the chorded hexagon two-coloured teal/amber with parts {1, 3, 5} and {2, 4, 6} and the crossing chord 1–4, and the square A–B–C–D whose diagonal A–C closes the red triangle A–B–C, the odd cycle that refuses bipartiteness.',
                svg: dm603S2(),
              },
            ],
          },
          {
            q: 'On the committee register, verify that M = {h₁–j₁, h₃–j₃} is a maximal matching of size 2, then exhibit a matching of size 3 — and conclude that maximal does not imply maximum.',
            solution: [
              'Check M is a matching: h₁ and h₃ are distinct houses, j₁ and j₃ distinct jobs — no shared endpoints; size 2.',
              'Check maximality by exhausting all six edges: h₁–j₂ is blocked (h₁ matched), h₂–j₁ is blocked (j₁ matched), h₂–j₃ is blocked (j₃ matched), h₃–j₄ is blocked (h₃ matched) — every edge touches a vertex M already uses, so nothing can be added.',
              'So, M is maximal — yet not the end of the story.',
              'Now, exhibit the size-3 matching: the pinned triple {h₁–j₂, h₂–j₁, h₃–j₃} — houses distinct, jobs j₂, j₁, j₃ distinct — a matching of size 3.',
              'Hence 3 > 2 with M maximal: maximal does not imply maximum, and the ceiling min(3, 4) = 3 is attained only by the size-3 family.',
            ],
            answer: 'M = {h₁–j₁, h₃–j₃} is maximal — all six edges touch a matched vertex — but not maximum: the pinned {h₁–j₂, h₂–j₁, h₃–j₃} has size 3 = min(3, 4), so maximal ≠ maximum on this register.',
          },
          {
            q: 'Show that the committee register admits NO perfect matching, and explain the sense in which the pinned matching is nevertheless perfect on the houses.',
            solution: [
              'Take the vertex census: the register has 7 vertices — 3 houses, 4 jobs — an ODD number.',
              'Check the consumption law: every edge of a matching uses exactly 2 vertices, and matched vertices are distinct — so any matching pairs at most 6 of the 7, and one vertex always stays single.',
              'So, no perfect matching exists — and independently, the camps differ, 3 ≠ 4, which alone forbids perfection: one camp must fall at least one short.',
              'Now, the one-camp reading: the pinned {h₁–j₂, h₂–j₁, h₃–j₃} matches ALL THREE houses — every vertex of V₁ — a complete matching of V₁, house-perfect, with j₄ the unavoidable leftover.',
              'Hence the wrinkle: remove j₄ and the 6-vertex register (camps 3 and 3) carries the same triple as a TRUE perfect matching — perfection is a census property.',
            ],
            answer: 'No perfect matching: 7 vertices is odd (every matching edge consumes 2), and the camps 3 ≠ 4 differ; the pinned triple is complete on the houses — all of V₁ matched, j₄ free — and becomes a true perfect matching on the j₄-free subregister.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). A bipartite graph has parts of sizes 5 and 7. The maximum possible number of edges is: (a) 12 (b) 24 (c) 35 (d) 70 (e) 21. Choose, and refute the four you reject.',
            solution: [
              'Take the law: the complete bipartite graph K(m, n) is the extremal case — every cross pair an edge — and its census is m × n with no halving.',
              'Run it: 5 × 7 = 35 — option (c).',
              'Refute (a): 12 = 5 + 7 is the VERTEX count, imported from the wrong register.',
              'Refute (b): 24 is twice the smaller camp plus a little — a forged census with no law behind it; and refute (e): 21 = C(7, 2) is the count of pairs inside ONE camp — but edges run between camps, never inside.',
              'Hence (d): 70 = 2 × 35 is the degree sum of K₅,₇ — every vertex of the 5-camp has degree 7 (35), every vertex of the 7-camp degree 5 (35), total 70 = 2 × 35 — the handshake lemma\u2019s register, not the edge count.',
            ],
            answer: '(c) 35 — by the mn law, K₅,₇ carries 5 × 7 = 35 edges; (a) counts vertices, (b) is forged, (e) counts pairs inside one camp where edges never run, and (d) is the degree sum 70 = 2 × 35, the handshake lemma\u2019s register.',
          },
          {
            q: 'Exam-style (GATE CS register). In the violation register — houses a, b, c; jobs x, y; edges a–x, b–x, c–x, c–y — the size of a maximum matching is: (a) 3 (b) 2 (c) 1 (d) 0 (e) cannot be determined. Choose, and refute the four you reject.',
            solution: [
              'Take the upper bound first: only two jobs exist, and a matching uses DISTINCT jobs — so at most 2 edges, which kills option (a) immediately.',
              'Exhibit the size 2: a–x with c–y — houses a, c distinct, jobs x, y distinct — a matching; so options (c), (d) and (e) are dead too.',
              'Check why 3 is impossible: a and b both reach only x, so at most one of them can be matched — three houses can never all be matched into two jobs.',
              'So, confirm with Hall: N({a, b}) = {x} — 1 < 2 — the condition fails, and by the theorem no complete matching of the houses exists.',
              'Hence (b): maximum matching size 2, with one house — b or a — necessarily stranded.',
            ],
            answer: '(b) 2 — exhibited by a–x with c–y; 3 is impossible because a and b share their only neighbour x (Hall fails on {a, b}), and only two jobs exist; (a) ignores the job count, (c) and (d) are beaten by the exhibited pair, (e) by the exhibited upper bound.',
            figures: [
              {
                caption: 'Solved on the figure: the violation register with the maximum matching a–x and c–y drawn bold, b stranded in red, and the ceiling argument — N({a, b}) = {x} forbids matching both, and only two jobs exist, so at most two edges: maximum 2, never 3.',
                svg: dm603S4(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). Which of the following graphs is bipartite? (a) C₇ (b) K₄ (c) Q₃, the 3-cube (d) C₅ (e) K₅. Choose, and refute the four you reject.',
            solution: [
              'Take the law: bipartite if and only if no odd cycle — so hunt odd cycles first.',
              'Certify (c): Q₃\u2019s vertices are the 3-bit strings and every edge flips exactly one bit — so the parity of the bit count changes across every edge; colour even-parity strings teal and odd-parity strings amber and the colouring is proper — bipartite, with parts of 4 and 4.',
              'Refute (a) and (d): C₇ and C₅ ARE odd cycles — 7 and 5 flips — the obstruction itself.',
              'Refute (b) and (e): K₄ and K₅ contain triangles — any three of the four (or five) vertices form a C₃ — and one odd cycle is fatal.',
              'Hence (c) alone survives: the cube — 8 vertices, 12 edges, 3-regular — is bipartite, a fact 6.1\u2019s gallery listed without claiming.',
            ],
            answer: '(c) Q₃ is bipartite — colour by the parity of the bit count, since every edge flips exactly one bit; C₇ and C₅ are themselves odd cycles, and K₄ and K₅ contain triangles — one odd cycle anywhere is the whole refusal.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). The placement week: four students S₁, S₂, S₃, S₄ and four companies A, B, C, D, with eligibility S₁: {A, B}, S₂: {B, C}, S₃: {C, D}, S₄: {A, D}. Verify Hall\u2019s condition — organise the fifteen subsets by size — and exhibit a complete matching.',
            solution: [
              'Organise by size, as the table method demands. Singles: every student lists 2 companies — 2 ≥ 1, four times over ✓.',
              'Take the pairs: {S₁, S₂} sees {A, B, C} ✓; {S₁, S₃} sees {A, B, C, D} ✓; {S₁, S₄} sees {A, B, D} ✓; {S₂, S₃} sees {B, C, D} ✓; {S₂, S₄} sees all four ✓; {S₃, S₄} sees {A, C, D} ✓.',
              'Check the triples: each triple of students sees all four companies — {S₁, S₂, S₃} sees {A, B, C, D} ≥ 3 ✓, and the same for the other three triples ✓.',
              'Now, the full set: {S₁, S₂, S₃, S₄} sees all four companies — 4 ≥ 4, the tightest row ✓.',
              'Hence Hall holds, and a complete matching exists: S₁–A, S₂–B, S₃–C, S₄–D — every student placed, every company served once.',
            ],
            answer: 'Hall\u2019s condition holds on all fifteen non-empty subsets (singles 2 ≥ 1; every pair ≥ 2; every triple 4 ≥ 3; the full set 4 = 4), so a complete matching exists: S₁–A, S₂–B, S₃–C, S₄–D.',
            figures: [
              {
                caption: 'Solved on the figure: a Hall check on a fresh register — houses p, q, r against jobs u, v, w, x with edges p–u, q–v, q–w, r–w, r–x — the seven subset rows all passing (1 against 1, 1 against 2, 1 against 2, 2 against 3, 2 against 3, 2 against 3, 3 against 4) and the complete matching p–u, q–v, r–w exhibited: the same seven-row check the placement register runs.',
                svg: dm603S1(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). On the committee register, start from the stranded greedy matching M = {h₁–j₁, h₃–j₃}, exhibit an augmenting path, flip it, and verify that the result is the pinned maximum.',
            solution: [
              'Take the free vertices: h₂ is the free house (both its jobs j₁ and j₃ are taken), and j₂, j₄ are the free jobs.',
              'Find the alternating path from the free house to a free job: h₂ – j₁ (unmatched) – h₁ (the matched edge j₁–h₁, walked backwards) – j₂ (unmatched) — the path h₂–j₁–h₁–j₂ alternates and both ends are free: an augmenting path.',
              'Flip: out goes h₁–j₁; in come h₂–j₁ and h₁–j₂ — with h₃–j₃ untouched, M′ = {h₂–j₁, h₁–j₂, h₃–j₃}.',
              'Check M′: j₁ serves h₂ alone, j₂ serves h₁ alone, j₃ serves h₃ alone — a matching of size 3 = 2 + 1, grown by exactly one.',
              'Hence maximum: all three houses are matched, so the ceiling min(3, 4) = 3 is attained and no augmenting path remains — the pinned triple of Figure F5.',
            ],
            answer: 'The augmenting path h₂–j₁–h₁–j₂ flips M = {h₁–j₁, h₃–j₃} into M′ = {h₂–j₁, h₁–j₂, h₃–j₃} — size 3 = 2 + 1, the pinned maximum, with every house matched and j₄ still free.',
            figures: [
              {
                caption: 'Solved on the figure: the rescue drawn — left, the stranded greedy size-2 matching with the dashed augmenting path h₂–j₁–h₁–j₂ from the free house to the free job; right, after the flip, the pinned maximum {h₂–j₁, h₁–j₂, h₃–j₃} of size 3 = 2 + 1.',
                svg: dm603S3(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). A register has houses p, q, r, s and jobs u, v, w with edges p–u, q–u, r–v, r–w, s–w. Find every subset of houses that violates Hall\u2019s condition, exhibit a maximum matching, and prove no matching of all four houses exists.',
            solution: [
              'Take the neighbour sets: N({p}) = {u}; N({q}) = {u}; N({r}) = {v, w}; N({s}) = {w}.',
              'Check the singles: p 1 ≥ 1, q 1 ≥ 1, r 2 ≥ 1, s 1 ≥ 1 — all pass, barely for p, q and s.',
              'Now, the pairs and beyond: {p, q} sees {u} — 1 < 2, VIOLATION; {p, q, s} sees {u, w} — 2 < 3, VIOLATION; the full set {p, q, r, s} sees {u, v, w} — 3 < 4, VIOLATION. Every other subset passes: {p, r} sees {u, v, w} ✓; {p, s} sees {u, w} = 2 ≥ 2 ✓; {q, r} ✓; {q, s} sees {u, w} ✓; {r, s} sees {v, w} ✓; {p, q, r} sees {u, v, w} = 3 ≥ 3 ✓; {p, r, s} and {q, r, s} see all three jobs ✓.',
              'So, the failing subsets are exactly {p, q}, {p, q, s} and {p, q, r, s} — and by Hall\u2019s theorem no complete matching of the four houses exists.',
              'Hence the maximum: q–u, r–v, s–w — three distinct houses, three distinct jobs — size 3; and 4 is impossible, with p stranded because its only job u is needed by the violation register itself.',
            ],
            answer: 'Hall fails on exactly three subsets: {p, q} (N = {u}, 2 houses 1 job), {p, q, s} (N = {u, w}, 3 into 2) and the full set {p, q, r, s} (4 houses, 3 jobs); the maximum matching is 3 — q–u, r–v, s–w — with p stranded, and no matching of all four houses can exist.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the characterization: a graph is bipartite if and only if it contains no odd cycle. Structure both directions honestly — alternation for the forward, distance parity for the reverse, with the extraction step named.',
            solution: [
              'Set up the forward direction: let G be bipartite with parts V₁ and V₂, and let $v_1, v_2, \\ldots, v_k, v_1$ be any cycle. Each edge crosses camps, so membership flips at every step: $v_i \\in V_1$ when $i$ is odd, $v_i \\in V_2$ when $i$ is even.',
              'Close the walk: the closing edge $v_kv_1$ must also cross — so $v_k \\in V_2$, which happens exactly when $k$ is even. Hence every cycle in a bipartite graph is even: no odd cycle exists.',
              'Now, the reverse: suppose G contains no odd cycle. In each component pick a root r and colour every vertex by the parity of its distance from r — even teal, odd amber.',
              'Check the colouring is proper: if some edge joined two same-colour vertices u and v, the root-paths to u and v plus the edge uv would close a walk of odd length (even + even + 1 or odd + odd + 1). An odd closed walk always contains an odd cycle — extract one by cancelling the back-and-forth stretches, which pair off and contribute even lengths — contradiction. So every edge crosses, and the parity classes are the two parts: bipartite.',
              'Hence the characterization, with the extraction lemma the one named debt: bipartite ⟺ no odd cycle, the law C₆ and C₅ witness.',
            ],
            answer: 'Forward: around any cycle of a bipartite graph the camps alternate, so the closing edge forces the length even — no odd cycle exists. Reverse: with no odd cycle, colour each component by distance parity from a root; a same-colour edge would close an odd walk, and an odd closed walk contains an odd cycle (extract by cancelling even back-and-forth stretches) — contradiction, so every edge crosses and the parity classes are the parts.',
          },
          {
            q: 'Prove the flip lemma: flipping the edges of an augmenting path against a matching M yields a matching exactly one larger. Structure the proof as the two claims — M′ is still a matching, and the size grows by exactly 1.',
            solution: [
              'Set up: let P be an augmenting path with respect to M — alternating in-M and not-in-M edges, both endpoints free — and let $M\u2032 = M \\triangle E(P)$, the symmetric difference: the in-M edges of P leave, the not-in-M edges of P enter.',
              'Claim 1, M′ is a matching: take any vertex v. If v is off P, its M-edges are untouched and it gains nothing. If v is internal to P, it touches exactly two edges of P — one in-M, one not — so flipping leaves it with exactly one M′-edge. If v is an endpoint, it touches one edge of P (not in M) and gains exactly that one. So no vertex touches two M′-edges: M′ is a matching.',
              'Claim 2, the size: P alternates and both endpoints are free, so its edges number $2k + 1$ — k of them in M, $k + 1$ of them not. The flip removes k and adds $k + 1$, so $|M\u2032| = |M| - k + (k + 1) = |M| + 1$.',
              'Check on the committee witness: P = h₂–j₁–h₁–j₂ has 3 edges — one in M, two not — so flipping M = {h₁–j₁, h₃–j₃} gives $|M\u2032| = 2 + 1 = 3$: the pinned maximum, exactly one larger.',
              'Hence the flip law: every augmenting path grows the matching by exactly 1, whatever its length — and with Berge\u2019s converse (no augmenting path ⟺ maximum), the algorithm\u2019s licence to stop is earned.',
            ],
            answer: 'Flipping an augmenting path P gives M′ = M △ E(P): internal vertices swap one matched edge for another and free endpoints gain one each, so M′ is a matching; and since P alternates with both ends free it carries k matched and k + 1 unmatched edges, so |M′| = |M| + 1 — exactly one larger, witnessed by the committee register\u2019s 2 → 3 flip.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The bipartite split',
      latex: 'V = V_1 \\,\\dot\\cup\\, V_2, \\qquad E \\subseteq \\big\\{ \\{u, v\\} : u \\in V_1,\\ v \\in V_2 \\big\\}',
      note: 'Every vertex in exactly one part, every edge crossing between the parts — no edge inside a camp. The pinned committee register: V₁ = {h₁, h₂, h₃}, V₂ = {j₁, j₂, j₃, j₄}, six edges all crossing, certified by the two-colouring houses teal, jobs amber. Equivalently: a proper two-colouring exists, and the colour classes are the parts.',
    },
    {
      kind: 'formula',
      name: 'The complete bipartite law',
      latex: '\\left| E \\left( K_{m,n} \\right) \\right| = m \\times n',
      note: 'Every cross pair an edge, none inside: K₃,₃ carries 3 × 3 = 9 edges (all degrees 3, sum 18 = 2 × 9); K₂,₃ carries 2 × 3 = 6 (degrees 3, 3, 2, 2, 2, sum 12 = 2 × 6); K₃,₄ would carry 12 — and the committee register is a six-edge subgraph of that closure. In K(m, n) the camp sizes swap into the degrees: the m-camp wears degree n, the n-camp wears degree m.',
    },
    {
      kind: 'formula',
      name: 'The matching ceiling',
      latex: '|M| \\leq \\min \\left( |V_1|,\\ |V_2| \\right)',
      note: 'A matching uses at most one edge per vertex of each camp, so its size cannot exceed the smaller camp. On the committee register: at most 3, attained by the pinned {h₁–j₂, h₂–j₁, h₃–j₃} — maximal (nothing fits) and maximum — while the size-2 {h₁–j₁, h₃–j₃} is also maximal, 2 < 3. A perfect matching needs |V| even and the camps equal; here neither holds.',
    },
    {
      kind: 'formula',
      name: 'Hall\u2019s condition (the marriage criterion)',
      latex: '\\text{complete matching of } V_1 \\iff \\left| N(S) \\right| \\geq |S| \\ \\text{ for every } S \\subseteq V_1',
      note: 'Necessity by pigeonhole — matched houses need distinct jobs inside N(S); sufficiency by augmenting paths. The committee register passes all seven non-empty subsets (2, 2, 2, 3, 4, 3, 4 against 1, 1, 1, 2, 2, 2, 3); the violation register dies at {a, b}: N({a, b}) = {x}, two houses, one job.',
    },
    {
      kind: 'formula',
      name: 'The augmenting flip',
      latex: 'M\u2032 = M \\triangle E(P), \\qquad \\left| M\u2032 \\right| = \\left| M \\right| + 1',
      note: 'Flip an augmenting path P — alternating, both endpoints free — and the matching grows by exactly one: P carries k matched and k + 1 unmatched edges. Committee witness: {h₁–j₁, h₃–j₃} of size 2 plus the path h₂–j₁–h₁–j₂ flips to the pinned size-3 maximum. Berge\u2019s converse: maximum exactly when no augmenting path remains.',
    },
    {
      kind: 'formula',
      name: 'The block form of a bipartite adjacency matrix',
      latex: 'A = \\begin{pmatrix} 0 & B \\\\ \\overset{\\mathsf{T}}{B} & 0 \\end{pmatrix}',
      note: 'Order V₁ first, V₂ second: the zero diagonal blocks are the no-inside-edge law made storable, and the whole graph lives in the biadjacency B. Committee register: the 3 × 4 B with six 1s, row sums 2, 2, 2 (house degrees), column sums 2, 1, 2, 1 (job degrees) — twelve cells storing what the 7 × 7 full form spends forty-nine on.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'bipartite graph', def: 'A graph G = (V, E) whose vertex set splits into two disjoint nonempty parts V₁ and V₂ with every edge joining a vertex of one part to a vertex of the other — no edge inside a camp. The committee register: houses {h₁, h₂, h₃}, jobs {j₁, j₂, j₃, j₄}, the six edges h₁–j₁, h₁–j₂, h₂–j₁, h₂–j₃, h₃–j₃, h₃–j₄ all crossing — engine-verified bipartite.' },
        { term: 'the two-colouring test', def: 'Attempt a proper colouring with two colours — every edge joining different colours. Success certifies bipartite, the colour classes being the parts; a forced clash refutes it, and the clash is the proof. C₆ alternates cleanly around the ring (parts {1, 3, 5} and {2, 4, 6}); C₅ clashes at its closing edge. Equivalent law: bipartite iff no odd cycle.' },
        { term: 'complete bipartite graph K(m, n)', def: 'Parts of sizes m and n with EVERY cross pair an edge and none inside: |E| = mn, no halving. K₃,₃ = 9 edges, all degrees 3, sum 18 = 2 × 9; K₂,₃ = 6 edges, degrees 3, 3 and 2, 2, 2, sum 12 = 2 × 6. The committee register is a six-edge subgraph of K₃,₄ — its complete closure.' },
        { term: 'biadjacency matrix', def: 'The block B of the bipartite adjacency matrix: rows indexed by V₁, columns by V₂, a 1 at each edge. The full matrix in block form has zero diagonal blocks (the no-inside-edge law) and off-diagonal blocks B and its transpose — so B alone stores the graph. Committee B is 3 × 4 with six 1s; row sums 2, 2, 2, column sums 2, 1, 2, 1.' },
        { term: 'matching', def: 'A set M of edges, no two sharing an endpoint — each vertex touched by at most one edge of M. The pinned triple {h₁–j₂, h₂–j₁, h₃–j₃} is a matching of size 3; {h₁–j₁, h₂–j₁} is not — j₁ would be staffed twice. Size = number of edges chosen.' },
        { term: 'maximal matching', def: 'A matching to which no edge can be added: every edge of G shares an endpoint with some edge of M. On the committee register, {h₁–j₁, h₃–j₃} is maximal — h₂ stranded, both its jobs taken — yet only size 2. Every maximum matching is maximal; not every maximal matching is maximum.' },
        { term: 'maximum matching', def: 'A matching of largest possible size — the global ceiling, at most min(|V₁|, |V₂|). The committee maximum is 3, attained by the pinned triple; the violation register\u2019s maximum is 2 (a–x with c–y). By Berge\u2019s theorem: maximum exactly when no augmenting path exists.' },
        { term: 'perfect matching', def: 'A matching covering every vertex of the graph — needs |V| even and, in a bipartite register, |V₁| = |V₂|. The committee register (7 vertices, camps 3 and 4) has none; its j₄-free subregister carries the same pinned triple as a true perfect matching.' },
        { term: 'complete matching (of V₁)', def: 'A matching covering every vertex of V₁ — the one-camp perfection the coordinator asks for, V₂ allowed leftovers. The pinned triple is complete on the houses with j₄ free; Hall\u2019s theorem decides when a complete matching of V₁ exists.' },
        { term: 'neighbour set N(S)', def: 'For a set S of vertices, everything joined to at least one member of S — the union of the neighbourhoods, one step from S, duplicates dead. N({h₁, h₂}) = {j₁, j₂, j₃} with j₁ counted once; N({a, b}) = {x} on the violation register — the union that never grew, and the failure itself.' },
        { term: 'Hall\u2019s condition', def: '|N(S)| ≥ |S| for every subset S of V₁ — each set of houses, acting together, must see at least as many jobs. Necessary by pigeonhole (matched houses need distinct jobs inside N(S)); sufficient by the augmenting-path machine. The committee register passes all seven subsets; the violation register fails on {a, b}.' },
        { term: 'alternating path', def: 'A path whose edges alternate not-in-M, in-M, not-in-M, … with respect to a matching M. The committee witness h₂–j₁–h₁–j₂ alternates no, yes, no against M = {h₁–j₁, h₃–j₃}.' },
        { term: 'augmenting path', def: 'An alternating path whose BOTH endpoints are free — unmatched by M. It carries one more not-in-M edge than in-M edges (begin and end outside), so flipping it — dropping its matched edges, adding its unmatched — yields a matching exactly one larger: the flip law, |M′| = |M| + 1, the engine of every serious matching algorithm.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one defined the two-camp world — a bipartite graph splits V = V₁ ∪ V₂ with every edge crossing — certified the committee register {h₁, h₂, h₃} against {j₁, j₂, j₃, j₄} by the two-colouring, proved the characterization bipartite ⟺ no odd cycle with C₆ the passing witness and C₅ the refusal, and counted the complete family by the mn law — K₃,₃ = 9, K₂,₃ = 6. Section two censed the crossing graphs: the adjacency matrix in block form — zero diagonal blocks, the whole register in the 3 × 4 biadjacency B — and the model census from jobs-to-workers to Digital Logic\u2019s inputs-to-gates, with the owners named per the no-duplication contract. Section three defined the matching — no shared endpoints — drew the pinned {h₁–j₂, h₂–j₁, h₃–j₃} of size 3, priced the maximal 2 that cannot grow beside the maximum 3, and read the perfection census: house-perfect, job-imperfect, j₄ free, no perfect matching on 7 vertices. Section four stated Hall\u2019s marriage theorem, proved necessity by pigeonhole, ran the violation register — N({a, b}) = {x}, two houses, one job, no complete matching — and verified the committee register subset by subset: seven rows, seven passes, the bridge crossed. Section five built the flip machine — alternating free-to-free paths, the law that each flip grows the matching by exactly 1, the greedy strand it rescued on the committee register — and named the homes honestly: Hopcroft–Karp on the Algorithms shelf, the assignment problem in Operations Research. Two worlds, no odd cycle; one theorem; one flip. Lesson 6.4 opens the traversal world — every edge once, every vertex once — and the register you will walk it on is the one this lesson just taught you to split, to store, and to match.',
    },
  ],
}
