import type { Chapter, Lesson } from '../../../types'

/**
 * Discrete Mathematics — chapter 6 "Graphs: the Mathematics of Connections"
 * (CLOSED COMPLETE by the MATHS LANE DM RUN 6, 2026-12-15 — the owner's
 * whole-book directive; the six-seat chapter, the book's largest, authored
 * by the swarm with the orchestrator completing two seats' tails after the
 * gateway wall killed their reports mid-file — the filesystem-is-truth law).
 *
 * The six seats: 6.1 'Graphs and Their Vocabulary' (dm601 — 14,325 words,
 * the friendship register A..E with 7 edges and degrees 3,3,3,2,3, the
 * handshake lemma 14 = 2 x 7 with four odd vertices, the family census
 * K5 10 / K4 6 / K3,3 9 / C6 6 / W5 8 / Q3 12 edges 3-regular, the C(n,2)
 * extremal law, key 00412); 6.2 'Representation and Isomorphism' (dm602 —
 * 14,031 words, the C6-vs-C3+C3 same-sequence non-isomorphic pair, the
 * adjacency matrix row sums 3,3,3,2,3 symmetric zero diagonal, A2[A][B] = 1
 * and A2[A][A] = 3, the incidence matrix, the seven-invariants census,
 * key 00421); 6.3 'Bipartite Graphs, Matchings and Hall's Theorem' (dm603 —
 * 16,133 words, the committee graph with the perfect matching h1-j2,
 * h2-j1, h3-j3, the Hall violation register N({a,b}) = {x}, bipartite iff
 * no odd cycle C6 vs C5, K_{m,n} = mn, the augmenting-path law, key 00423);
 * 6.4 'Connectivity, Euler and Hamilton' (dm604 — 14,562 words, the
 * Konigsberg verdict degrees 3,5,3,3 four odd, the envelope's Euler path
 * A to C and the exhaustive NO-Hamilton with the missing D-B edge, Dirac
 * failing at B and D, kappa(K5) = 4, the 0-or-2 and bridge-cycle laws
 * proved both ways, key 00431); 6.5 'Planarity and Coloring: Euler's
 * Formula at Work' (dm605 — 16,650 words, the registers K4 4-6-4, cube
 * 8-12-6, C3 3-3-2, W5 5-8-5, the sparsity bounds E <= 3V-6 and E <= 2V-4
 * with the K5 10>9 and K3,3 9>8 obstructions, Kuratowski named, the
 * chromatic census chi(K4) = 4, chi(C5) = 3, chi(C6) = 2, chi(tree) = 2,
 * the six-color induction, key 00432); 6.6 'Shortest Paths: Dijkstra Met'
 * (dm606 — 14,728 words, the road network verdicts d(S) = 0, d(C) = 2,
 * d(A) = 7, d(B) = 10, d(T) = 15, d(D) = 19 via S-A-B-T-D 7+3+5+4, the
 * settling order, prev-chain S-A-B-T, the caught-pin 22 told honestly, the
 * no-negative-weights law, BFS/DFS named, the algorithm block, key 01023).
 *
 * Chapter total 90,429 words; 53 body + 21 solution code-computed SVGs
 * (74 total, XML-audited clean); 90 exercises in the pinned ladder
 * (L1x2 L2x2 L3x3 L4x3 L5x3 L6x2 per seat); pins engine scripts/pins_dm6.py
 * 81/81 ALL GREEN (the verify-first law); the six keys 00412/00421/00423/
 * 00431/00432/01023 free + one-repeat + pairwise distinct on the live
 * library census. Chapters 7-10 planned (ch.7 'Trees' next per the
 * pointer). Lesson ids use the dm- prefix (verified unused across the
 * library).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm601 graph-world hues per the master plan;      */
/* consts named dm601c / f601 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm601c = {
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
const f601 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm601 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm601Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm601c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f601}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm601Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm601c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f601}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm601c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm601Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm601c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm601Dot = (x: number, y: number, color = dm601c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm601Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm601Badge = (
  x: number, y: number, s: string,
  fill = dm601c.panel, stroke = dm601c.teal, color = dm601c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm601Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm601Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm601Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm601c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm601Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm601Smooth = (
  pts: Array<[number, number]>, color = dm601c.green, w = 2.6, dash = '',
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
const dm601Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the friendship graph drawn: five vertices A..E,    */
/* the seven pinned edges, degree labels at every vertex — the        */
/* register the whole lesson audits                                   */
/* ------------------------------------------------------------------ */
const dm601F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'THE FRIENDSHIP GRAPH G = (V, E) — FIVE FRIENDS, SEVEN FRIENDSHIPS', 12.5, dm601c.ink, 'middle', '700'))
  // left panel — the drawing
  parts.push(dm601Rect(26, 38, 430, 346, 10, dm601c.panel, 0.4, dm601c.sep, 1.6))
  parts.push(dm601Txt(241, 58, 'THE DRAWING — DOTS FOR FRIENDS, LINES FOR FRIENDSHIPS', 10, dm601c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = {
    A: [120, 128], B: [120, 314], D: [392, 314], E: [392, 128], C: [256, 221],
  }
  const edges: Array<[string, string]> = [
    ['A', 'B'], ['B', 'D'], ['D', 'E'], ['A', 'E'],
    ['A', 'C'], ['B', 'C'], ['C', 'E'],
  ]
  for (const [u, v] of edges) {
    parts.push(dm601Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm601c.green, 3))
  }
  parts.push(dm601Halo(99, 221, 'AB', 9.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Halo(256, 336, 'BD', 9.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Halo(413, 221, 'DE', 9.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Halo(256, 112, 'AE', 9.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Halo(172, 166, 'AC', 9, dm601c.amber, 'middle', '700'))
  parts.push(dm601Halo(172, 280, 'BC', 9, dm601c.amber, 'middle', '700'))
  parts.push(dm601Halo(336, 166, 'CE', 9, dm601c.amber, 'middle', '700'))
  const degTxt: Record<string, string> = { A: 'deg 3', B: 'deg 3', C: 'deg 3', D: 'deg 2', E: 'deg 3' }
  const degAt: Record<string, [number, number]> = {
    A: [78, 128], B: [78, 314], D: [434, 314], E: [434, 128], C: [256, 264],
  }
  for (const s of ['A', 'B', 'C', 'D', 'E']) {
    const [x, y] = pos[s]
    parts.push(dm601Rect(x - 16, y - 16, 32, 32, 9, dm601c.white, 1, dm601c.tealInk, 2.2))
    parts.push(dm601Txt(x, y + 6, s, 15, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(degAt[s][0], degAt[s][1], degTxt[s], 9.5, s === 'D' ? dm601c.green : dm601c.amber, 'middle', '700'))
  }
  parts.push(dm601Txt(241, 360, 'the square A–B–D–E outside, C joined to A, B and E within', 9, dm601c.mid, 'middle'))
  // right panel — the object as sets
  parts.push(dm601Rect(478, 38, 256, 346, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(606, 58, 'THE OBJECT, WRITTEN AS SETS', 10.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(606, 84, 'V = {A, B, C, D, E}', 12, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 104, '5 vertices — the friends', 9.5, dm601c.mid, 'middle'))
  parts.push(dm601Txt(606, 134, 'E = {AB, AC, BC, BD,', 11.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 152, 'CE, DE, AE}', 11.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 172, '7 edges — the friendships', 9.5, dm601c.mid, 'middle'))
  parts.push(dm601Line(498, 188, 714, 188, dm601c.sep, 1.4))
  parts.push(dm601Txt(606, 208, 'THE DEGREE CENSUS', 10, dm601c.tealInk, 'middle', '700'))
  const degs: Array<[string, number]> = [['A', 3], ['B', 3], ['C', 3], ['D', 2], ['E', 3]]
  degs.forEach(([s, d], i) => {
    const cx = 516 + i * 44
    parts.push(dm601Rect(cx - 18, 222, 36, 30, 7, s === 'D' ? dm601c.panel2 : dm601c.panel, 1, s === 'D' ? dm601c.orange : dm601c.green, 1.8))
    parts.push(dm601Txt(cx, 242, s + ' ' + d, 11, dm601c.ink, 'middle', '700'))
  })
  parts.push(dm601Txt(606, 280, 'sum 3 + 3 + 3 + 2 + 3 = 14 = 2 × 7', 11, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 302, 'degree sequence 2, 3, 3, 3, 3', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(606, 324, 'four odd: A, B, C, E — one even: D', 9.5, dm601c.mid, 'middle'))
  parts.push(dm601Badge(606, 358, 'DOTS + PAIRS — THE WHOLE OBJECT', dm601c.white, dm601c.green, dm601c.green, 8.5))
  // census strip
  parts.push(dm601Rect(26, 396, 708, 46, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 414, 'membership is all there is: the graph IS the vertex set {A, B, C, D, E} plus the edge set {AB, AC, BC, BD, CE, DE, AE} — the drawing only exhibits it', 9.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 432, 'one friendship per pair, no pair twice, no self-friendship: the register is a SIMPLE graph, and its seven edges are seven two-element subsets of V', 9.5, dm601c.tealInk, 'middle'))
  parts.push(dm601Txt(380, 462, 'the degree of a vertex counts the edge-ends at it: A carries 3, B 3, C 3, D 2, E 3 — the census the handshake lemma will audit', 10, dm601c.ink, 'middle'))
  return dm601Svg(760, 474, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the handshake lemma proof panel: each of the seven */
/* edges paying one token to each endpoint, the degree ledger         */
/* accumulating 14, and the verdict 14 = 2 × 7                        */
/* ------------------------------------------------------------------ */
const dm601F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'THE HANDSHAKE LEMMA, PROVED EDGE BY EDGE — EVERY EDGE PAYS 1 TO EACH END', 12.5, dm601c.ink, 'middle', '700'))
  // left panel — the seven edges, each paying two tokens
  parts.push(dm601Rect(26, 38, 354, 372, 10, dm601c.panel, 0.45, dm601c.sep, 1.6))
  parts.push(dm601Txt(203, 58, 'THE 7 EDGES — EACH PAYS 1 TO EACH END', 10.5, dm601c.tealInk, 'middle', '700'))
  const pay: Array<[string, string, string]> = [
    ['AB', 'A', 'B'], ['AC', 'A', 'C'], ['BC', 'B', 'C'], ['BD', 'B', 'D'],
    ['CE', 'C', 'E'], ['DE', 'D', 'E'], ['AE', 'A', 'E'],
  ]
  pay.forEach(([e, u, v], i) => {
    const y = 104 + i * 40
    parts.push(dm601Rect(58, y - 14, 52, 28, 7, dm601c.white, 1, dm601c.tealInk, 1.8))
    parts.push(dm601Txt(84, y + 4.5, e, 11.5, dm601c.ink, 'middle', '700'))
    parts.push(dm601Rect(122, y - 12, 108, 24, 6, dm601c.panel2, 0.9, dm601c.orange, 1.4))
    parts.push(dm601Txt(176, y + 4, 'pays 1 at ' + u, 9.5, dm601c.ink, 'middle', '700'))
    parts.push(dm601Rect(244, y - 12, 108, 24, 6, dm601c.panel2, 0.9, dm601c.orange, 1.4))
    parts.push(dm601Txt(298, y + 4, 'pays 1 at ' + v, 9.5, dm601c.ink, 'middle', '700'))
  })
  // right panel — the ledger
  parts.push(dm601Rect(404, 38, 330, 372, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(569, 58, 'THE DEGREE LEDGER — VERTEX BY VERTEX', 10.5, dm601c.tealInk, 'middle', '700'))
  const ledger: Array<[string, string, number]> = [
    ['A', 'AB + AC + AE', 3], ['B', 'AB + BC + BD', 3], ['C', 'AC + BC + CE', 3],
    ['D', 'BD + DE', 2], ['E', 'CE + DE + AE', 3],
  ]
  ledger.forEach(([s, list, d], i) => {
    const y = 96 + i * 42
    parts.push(dm601Txt(569, y, s + ': ' + list + ' = ' + d, 11.5, dm601c.ink, 'middle', '700'))
  })
  parts.push(dm601Line(424, 288, 714, 288, dm601c.sep, 1.6))
  parts.push(dm601Txt(569, 312, 'SUM: 3 + 3 + 3 + 2 + 3 = 14', 12, dm601c.ink, 'middle', '700'))
  parts.push(dm601Badge(569, 346, 'THE VERDICT: 14 = 2 × 7 ✓', dm601c.panel, dm601c.green, dm601c.green, 10))
  parts.push(dm601Txt(569, 380, 'each of the 7 edges paid exactly 2 — one at each end', 9.5, dm601c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm601Rect(26, 424, 708, 46, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 444, 'the proof, edge by edge: every undirected edge contributes exactly 1 to each of its two endpoints — so each edge adds exactly 2 to the degree sum, and 7 edges add 14', 8.77, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 462, 'the two countings agree because they count the same pile of edge-ends: vertex by vertex 3 + 3 + 3 + 2 + 3 = 14; edge by edge 7 × 2 = 14 — one pile, two groupings', 9.11, dm601c.tealInk, 'middle'))
  parts.push(dm601Txt(380, 492, 'no graph can escape it: the degree sum is always TWICE the edge count — an even number, whatever the graph looks like', 10, dm601c.ink, 'middle'))
  return dm601Svg(760, 504, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the odd-vertex census: the four odd-degree         */
/* vertices A, B, C, E marked in red, D the lone even vertex in       */
/* green, the parity ledger, and the corollary verdict                */
/* ------------------------------------------------------------------ */
const dm601F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'THE ODD-VERTEX CENSUS — FOUR ODD DEGREES, AND FOUR IS EVEN', 12.5, dm601c.ink, 'middle', '700'))
  // left panel — the parity picture
  parts.push(dm601Rect(26, 38, 430, 340, 10, dm601c.panel, 0.4, dm601c.sep, 1.6))
  parts.push(dm601Txt(241, 58, 'THE PARITY PICTURE — ODD IN RED, EVEN IN GREEN', 10, dm601c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = {
    A: [120, 128], B: [120, 314], D: [392, 314], E: [392, 128], C: [256, 221],
  }
  const edges: Array<[string, string]> = [
    ['A', 'B'], ['B', 'D'], ['D', 'E'], ['A', 'E'],
    ['A', 'C'], ['B', 'C'], ['C', 'E'],
  ]
  for (const [u, v] of edges) {
    parts.push(dm601Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm601c.green, 3))
  }
  const degTxt: Record<string, string> = { A: 'deg 3', B: 'deg 3', C: 'deg 3', D: 'deg 2', E: 'deg 3' }
  const degAt: Record<string, [number, number]> = {
    A: [78, 128], B: [78, 314], D: [434, 314], E: [434, 128], C: [256, 264],
  }
  for (const s of ['A', 'B', 'C', 'D', 'E']) {
    const [x, y] = pos[s]
    const odd = s !== 'D'
    parts.push(dm601Rect(x - 16, y - 16, 32, 32, 9, odd ? dm601c.panel2 : dm601c.white, 1, odd ? dm601c.red : dm601c.green, 2.4))
    parts.push(dm601Txt(x, y + 6, s, 15, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(degAt[s][0], degAt[s][1], degTxt[s], 9.5, odd ? dm601c.red : dm601c.green, 'middle', '700'))
  }
  parts.push(dm601Txt(241, 360, 'A, B, C and E are odd (degree 3); D alone is even (degree 2)', 9, dm601c.mid, 'middle'))
  // right panel — the census
  parts.push(dm601Rect(478, 38, 256, 340, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(606, 58, 'THE ODD-VERTEX CENSUS', 10.5, dm601c.tealInk, 'middle', '700'))
  const census: Array<[string, boolean]> = [
    ['A — degree 3 — ODD', true], ['B — degree 3 — ODD', true], ['C — degree 3 — ODD', true],
    ['D — degree 2 — even', false], ['E — degree 3 — ODD', true],
  ]
  census.forEach(([label, odd], i) => {
    const y = 88 + i * 34
    parts.push(dm601Rect(494, y - 13, 224, 26, 6, odd ? dm601c.panel2 : dm601c.panel, 1, odd ? dm601c.red : dm601c.green, odd ? 1.8 : 1.6))
    parts.push(dm601Txt(606, y + 4.5, label, 10, odd ? dm601c.red : dm601c.green, 'middle', '700'))
  })
  parts.push(dm601Txt(606, 262, 'odd count = 4 — AN EVEN NUMBER', 11, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 284, 'the odds pair off: 3 + 3 = 6 and 3 + 3 = 6 — even', 9.5, dm601c.mid, 'middle'))
  parts.push(dm601Txt(606, 304, 'even + even: 6 + 6 + 2 = 14 = 2 × 7 — even', 9.5, dm601c.mid, 'middle'))
  parts.push(dm601Badge(606, 336, 'THE ODD COUNT IS ALWAYS EVEN', dm601c.panel, dm601c.green, dm601c.green, 8.5))
  // census strip
  parts.push(dm601Rect(26, 390, 708, 46, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 410, 'the corollary witnessed: A, B, C and E carry the odd degrees 3, 3, 3, 3 — four of them, and four is even; D alone sits at degree 2', 9.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 428, 'the ledger: even degrees contribute even sums, so the four odd degrees must cancel in pairs — 3 + 3 + 3 + 3 = 12 — the odd count can never be 1 or 3', 9.5, dm601c.tealInk, 'middle'))
  parts.push(dm601Txt(380, 458, 'no graph anywhere carries exactly three odd-degree vertices — the parity of the degree sum forbids it, and the exam register prices exactly that trap', 10, dm601c.ink, 'middle'))
  return dm601Svg(760, 470, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the family gallery: K4, K5, C6, W5 and Q3 drawn   */
/* small in a row, every edge count and degree census pinned          */
/* ------------------------------------------------------------------ */
const dm601F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'THE FAMILY GALLERY — FIVE NAMED SHAPES, FIVE EDGE LAWS, EVERY COUNT PINNED', 12.5, dm601c.ink, 'middle', '700'))
  const pairs = (n: number): Array<[number, number]> => {
    const out: Array<[number, number]> = []
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) out.push([i, j])
    return out
  }
  const ring = (cx: number, cy: number, r: number, angles: number[]): Array<[number, number]> =>
    angles.map((a) => {
      const rad = (a * Math.PI) / 180
      return [cx + r * Math.cos(rad), cy - r * Math.sin(rad)] as [number, number]
    })
  const drawEdges = (pts: Array<[number, number]>, idx: Array<[number, number]>): string =>
    idx.map(([i, j]) => dm601Line(pts[i][0], pts[i][1], pts[j][0], pts[j][1], dm601c.green, 1.8)).join('')
  const dots = (pts: Array<[number, number]>): string =>
    pts.map(([x, y]) => dm601Dot(x, y, dm601c.tealInk, 3.4)).join('')
  const famPanel = (x: number, name: string, draw: string, l1: string, l2: string): string =>
    dm601Rect(x, 40, 134, 252, 10, dm601c.panel, 0.45, dm601c.sep, 1.6) +
    dm601Txt(x + 67, 62, name, 13, dm601c.tealInk, 'middle', '700') +
    draw +
    dm601Txt(x + 67, 264, l1, 9.5, dm601c.ink, 'middle', '700') +
    dm601Txt(x + 67, 280, l2, 9, dm601c.mid, 'middle')
  // K4 — all six pairs of four vertices
  const k4 = (cx: number): string => {
    const pts: Array<[number, number]> = [[cx, 106], [cx - 44, 192], [cx + 44, 192], [cx, 158]]
    return drawEdges(pts, pairs(4)) + dots(pts)
  }
  // K5 — all ten pairs of five vertices on a ring
  const k5 = (cx: number): string => {
    const pts = ring(cx, 162, 56, [90, 162, 234, 306, 18])
    return drawEdges(pts, pairs(5)) + dots(pts)
  }
  // C6 — the six cycle edges of a hexagon
  const c6 = (cx: number): string => {
    const pts = ring(cx, 160, 58, [90, 150, 210, 270, 330, 30])
    const idx: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]
    return drawEdges(pts, idx) + dots(pts)
  }
  // W5 — a 4-cycle plus the hub's four spokes
  const w5 = (cx: number): string => {
    const pts: Array<[number, number]> = [[cx - 36, 116], [cx + 36, 116], [cx + 36, 198], [cx - 36, 198], [cx, 157]]
    const idx: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 0], [4, 1], [4, 2], [4, 3]]
    return drawEdges(pts, idx) + dots(pts)
  }
  // Q3 — two squares plus four connectors, the cube
  const q3 = (cx: number): string => {
    const pts: Array<[number, number]> = [
      [cx - 32, 112], [cx + 32, 112], [cx + 32, 196], [cx - 32, 196],
      [cx - 13, 142], [cx + 13, 142], [cx + 13, 180], [cx - 13, 180],
    ]
    const idx: Array<[number, number]> = [
      [0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ]
    return drawEdges(pts, idx) + dots(pts)
  }
  parts.push(famPanel(26, 'K₄ — COMPLETE', k4(93), '4 vertices · 6 edges', 'every degree 3'))
  parts.push(famPanel(169, 'K₅ — COMPLETE', k5(236), '5 vertices · 10 edges', 'every degree 4'))
  parts.push(famPanel(312, 'C₆ — CYCLE', c6(379), '6 vertices · 6 edges', 'every degree 2'))
  parts.push(famPanel(455, 'W₅ — WHEEL', w5(522), '5 vertices · 8 edges', 'hub 4 · rim 3'))
  parts.push(famPanel(598, 'Q₃ — CUBE', q3(665), '8 vertices · 12 edges', 'every degree 3'))
  // census strip
  parts.push(dm601Rect(26, 306, 708, 38, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 326, 'the laws: the complete graph Kₙ carries C(n, 2) = n(n − 1) ÷ 2 edges — K₄ 6, K₅ 10, K₆ 15 · the wheel W₅ = hub + C₄: 4 rim edges + 4 spokes = 8', 9.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 356, 'the cycle C₆ is the register: 6 edges, every vertex degree 2 — the wheel wears a cycle on its rim, the cube wears four of them, and Q₃ counts 8 × 3 ÷ 2 = 12 edges by the lemma run backwards', 8.25, dm601c.ink, 'middle'))
  return dm601Svg(760, 368, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the hypercube Q3 alone: 8 bit-string vertices,    */
/* 12 edges joining strings that differ in exactly one bit, the       */
/* 3-regular census with degree sum 24 = 2 × 12                        */
/* ------------------------------------------------------------------ */
const dm601F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'THE HYPERCUBE Q₃ — VERTICES ARE 3-BIT STRINGS, EDGES FLIP ONE BIT', 12.5, dm601c.ink, 'middle', '700'))
  // left panel — the cube drawing
  parts.push(dm601Rect(26, 38, 430, 340, 10, dm601c.panel, 0.4, dm601c.sep, 1.6))
  parts.push(dm601Txt(241, 58, 'THE CUBE — OUTER FACE, INNER FACE, FOUR CONNECTORS', 10, dm601c.tealInk, 'middle', '700'))
  const outer: Array<[number, number]> = [[150, 108], [390, 108], [390, 300], [150, 300]]
  const inner: Array<[number, number]> = [[238, 158], [330, 158], [330, 262], [238, 262]]
  const cyc: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [3, 0]]
  const conn: Array<[number, number]> = [[0, 0], [1, 1], [2, 2], [3, 3]]
  for (const [i, j] of cyc) parts.push(dm601Line(outer[i][0], outer[i][1], outer[j][0], outer[j][1], dm601c.green, 2.6))
  for (const [i, j] of cyc) parts.push(dm601Line(inner[i][0], inner[i][1], inner[j][0], inner[j][1], dm601c.green, 2.6))
  for (const [i, j] of conn) parts.push(dm601Line(inner[i][0], inner[i][1], outer[j][0], outer[j][1], dm601c.teal, 2.2))
  // labels: inner BL 000, inner TL 001, inner TR 011, inner BR 010
  // outer BL 100, outer TL 101, outer TR 111, outer BR 110
  const lab: Array<[number, number, string, string, number, number]> = [
    [238, 262, '000', 'end', 218, 278], [238, 158, '001', 'end', 218, 150],
    [330, 158, '011', 'start', 350, 150], [330, 262, '010', 'start', 350, 278],
    [150, 300, '100', 'end', 136, 316], [150, 108, '101', 'end', 136, 100],
    [390, 108, '111', 'start', 404, 100], [390, 300, '110', 'start', 404, 316],
  ]
  for (const [x, y, s, , lx, ly] of lab) {
    parts.push(dm601Dot(x, y, dm601c.tealInk, 4))
  }
  for (const [, , s, anchor, lx, ly] of lab) {
    parts.push(dm601Halo(lx, ly, s, 10.5, dm601c.tealInk, anchor, '700'))
  }
  parts.push(dm601Txt(241, 344, 'flip any ONE bit and you land on a neighbour: 000 joins 001, 010, 100', 9, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(241, 364, 'degree 3 at every vertex — 8 × 3 = 24 = 2 × 12 ✓', 9, dm601c.tealInk, 'middle', '700'))
  // right panel — the two-coordinate register
  parts.push(dm601Rect(478, 38, 256, 340, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(606, 58, 'THE TWO-COORDINATE REGISTER', 10.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(606, 86, 'vertices: the 8 strings', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 106, 'of three bits — 000 to 111', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 136, 'edges: two strings joined', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 156, 'exactly when they differ', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 176, 'in EXACTLY one bit', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 206, 'each vertex flips any of its', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 226, '3 bits: 3 neighbours — 3-REGULAR', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 254, 'degree sum 8 × 3 = 24 = 2 × 12', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Badge(606, 288, '8 VERTICES · 12 EDGES · 3-REGULAR', dm601c.panel, dm601c.green, dm601c.green, 8.5))
  parts.push(dm601Txt(606, 320, 'the CS doorstep: Hamming-distance-1 wiring,', 9, dm601c.mid, 'middle'))
  parts.push(dm601Txt(606, 336, 'error-correcting codes, parallel processors', 9, dm601c.mid, 'middle'))
  // census strip
  parts.push(dm601Rect(26, 392, 708, 44, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 412, 'the count, run by the lemma backwards: 8 vertices × 3 edge-ends each = 24 ends, and every edge owns exactly 2 of them — 24 ÷ 2 = 12 edges', 9.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 430, 'the register is honest at every vertex: 000 touches 001, 010 and 100 — flip the last bit, the middle bit, the first bit — and each of the 8 vertices says the same', 9.5, dm601c.tealInk, 'middle'))
  parts.push(dm601Txt(380, 458, 'the doorstep: a d-bit register builds Q_d the same way — d neighbours per vertex, one per bit — the shape the CS shelf wires its processors into', 10, dm601c.ink, 'middle'))
  return dm601Svg(760, 470, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the complete bipartite graph K(3, 3) drawn: two    */
/* parts of three, every cross pair an edge — 3 × 3 = 9 edges, the     */
/* preview 6.3 owns                                                    */
/* ------------------------------------------------------------------ */
const dm601F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'K(3, 3) — TWO PARTS, EVERY CROSS PAIR AN EDGE: 3 × 3 = 9', 12.5, dm601c.ink, 'middle', '700'))
  // left panel — the drawing
  parts.push(dm601Rect(26, 38, 430, 330, 10, dm601c.panel, 0.4, dm601c.sep, 1.6))
  parts.push(dm601Txt(241, 58, 'THE TWO-CAMP PICTURE — NO EDGE INSIDE A CAMP', 10, dm601c.tealInk, 'middle', '700'))
  const leftCol: Array<[string, number, number]> = [['a₁', 140, 122], ['a₂', 140, 203], ['a₃', 140, 284]]
  const rightCol: Array<[string, number, number]> = [['b₁', 420, 122], ['b₂', 420, 203], ['b₃', 420, 284]]
  for (const [, xa, ya] of leftCol) {
    for (const [, xb, yb] of rightCol) {
      parts.push(dm601Line(xa, ya, xb, yb, dm601c.green, 2))
    }
  }
  for (const [s, x, y] of leftCol) {
    parts.push(dm601Rect(x - 17, y - 15, 34, 30, 8, dm601c.white, 1, dm601c.tealInk, 2.2))
    parts.push(dm601Txt(x, y + 5.5, s, 13, dm601c.ink, 'middle', '700'))
  }
  for (const [s, x, y] of rightCol) {
    parts.push(dm601Rect(x - 17, y - 15, 34, 30, 8, dm601c.white, 1, dm601c.tealInk, 2.2))
    parts.push(dm601Txt(x, y + 5.5, s, 13, dm601c.ink, 'middle', '700'))
  }
  parts.push(dm601Txt(140, 92, 'PART X — 3 vertices', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(420, 92, 'PART Y — 3 vertices', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(241, 330, '3 × 3 = 9 edges — every a meets every b, no a meets a, no b meets b', 9, dm601c.mid, 'middle'))
  // right panel — the law
  parts.push(dm601Rect(478, 38, 256, 330, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(606, 58, 'THE COMPLETE BIPARTITE LAW', 10.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(606, 86, 'K(m, n): parts of sizes m and n', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 112, 'every cross pair an edge:', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 132, 'm × n edges in all', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 160, 'K(3, 3): 3 × 3 = 9 edges', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 188, 'every vertex degree 3', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 216, 'degree sum 18 = 2 × 9 ✓', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Badge(606, 250, 'K(3, 3) — 6 VERTICES · 9 EDGES', dm601c.panel, dm601c.green, dm601c.green, 8.5))
  parts.push(dm601Txt(606, 284, '6.3 owns the theory: matchings,', 9, dm601c.mid, 'middle'))
  parts.push(dm601Txt(606, 300, 'Hall\u2019s theorem, the job assignment', 9, dm601c.mid, 'middle'))
  parts.push(dm601Txt(606, 330, 'two camps, all cross, none inside', 9, dm601c.mid, 'middle'))
  // census strip
  parts.push(dm601Rect(26, 380, 708, 40, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 413.8, 'the two-camp rule: a BIPARTITE graph splits its vertices into two parts V₁ and V₂ with every edge', 8.1, dm601c.ink, 'middle', '700'),
  dm601Txt(380, 425.8, 'running between the parts and none within — the register is the fest’s eligibility rolls', 8.1, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 436, 'the preview is honest: 6.3 builds the whole theory of matchings — which cross edges may be chosen so that every camp member is paired — and this lesson only names the shape and counts its 9 edges', 7.0, dm601c.ink, 'middle'))
  return dm601Svg(760, 446, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the definitions census: the null graph (5          */
/* vertices, 0 edges), the trivial graph (1 vertex), and a            */
/* multigraph with parallel edges and a loop                           */
/* ------------------------------------------------------------------ */
const dm601F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'THE HONEST REGISTERS — NULL, TRIVIAL, AND THE MULTIGRAPH WITH A LOOP', 12.5, dm601c.ink, 'middle', '700'))
  // panel 1 — the null graph
  parts.push(dm601Rect(26, 40, 224, 264, 10, dm601c.panel, 0.45, dm601c.sep, 1.6))
  parts.push(dm601Txt(138, 62, 'THE NULL GRAPH', 11.5, dm601c.tealInk, 'middle', '700'))
  const nulls: Array<[string, number, number]> = [['A', 88, 122], ['B', 188, 118], ['C', 138, 170], ['D', 92, 226], ['E', 186, 228]]
  for (const [s, x, y] of nulls) {
    parts.push(dm601Dot(x, y, dm601c.tealInk, 5))
    parts.push(dm601Halo(x + (s === 'A' || s === 'D' ? -14 : 14), y - 10, s, 10, dm601c.ink, 'middle', '700'))
  }
  parts.push(dm601Txt(138, 258, 'V = {A, B, C, D, E}, E = ∅', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(138, 278, '5 vertices · 0 edges · every degree 0', 9, dm601c.mid, 'middle'))
  // panel 2 — the trivial graph
  parts.push(dm601Rect(268, 40, 224, 264, 10, dm601c.panel, 0.45, dm601c.sep, 1.6))
  parts.push(dm601Txt(380, 62, 'THE TRIVIAL GRAPH', 11.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Dot(380, 168, dm601c.tealInk, 6))
  parts.push(dm601Halo(380, 146, 'v', 11, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 258, 'V = {v}, E = ∅', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 278, '1 vertex · 0 edges — the smallest honest graph', 9, dm601c.mid, 'middle'))
  // panel 3 — the multigraph with parallel edges and a loop
  parts.push(dm601Rect(510, 40, 224, 264, 10, dm601c.panel, 0.45, dm601c.sep, 1.6))
  parts.push(dm601Txt(622, 62, 'A MULTIGRAPH', 11.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(622, 80, 'PARALLEL EDGES + A LOOP', 9.5, dm601c.tealInk, 'middle', '700'))
  const u: [number, number] = [578, 158], v: [number, number] = [690, 246]
  parts.push(dm601Smooth([[u[0], u[1]], [646, 138], [v[0], v[1]]], dm601c.green, 2.6))
  parts.push(dm601Smooth([[u[0], u[1]], [608, 226], [v[0], v[1]]], dm601c.green, 2.6))
  parts.push(dm601Line(u[0], u[1] - 14, u[0], u[1] - 28, dm601c.orange, 2.4))
  parts.push(`<circle cx="${u[0]}" cy="${u[1] - 44}" r="16" fill="none" stroke="${dm601c.orange}" stroke-width="2.4"/>`)
  parts.push(dm601Rect(u[0] - 15, u[1] - 15, 30, 30, 8, dm601c.white, 1, dm601c.tealInk, 2.2))
  parts.push(dm601Txt(u[0], u[1] + 5.5, 'u', 13, dm601c.ink, 'middle', '700'))
  parts.push(dm601Rect(v[0] - 15, v[1] - 15, 30, 30, 8, dm601c.white, 1, dm601c.tealInk, 2.2))
  parts.push(dm601Txt(v[0], v[1] + 5.5, 'v', 13, dm601c.ink, 'middle', '700'))
  parts.push(dm601Halo(630, 127.8, 'parallel: two u–v edges', 9, dm601c.green, 'start', '700'))
  parts.push(dm601Halo(548, 96, 'the loop at u', 9, dm601c.orange, 'end', '700'))
  parts.push(dm601Txt(610, 258, 'deg(u) = 1 + 1 + 2 = 4, deg(v) = 2', 8.0, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(622, 278, 'the loop pays 2 at u — sum 6 = 2 × 3 edges ✓', 9, dm601c.mid, 'middle'))
  // census strip
  parts.push(dm601Rect(26, 318, 708, 40, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 338, 'the honest registers: the null graph — 5 vertices, 0 edges, every degree 0; the trivial graph — 1 vertex, 0 edges; the multigraph — parallel edges counted separately, the loop paying 2 to its own vertex', 8.0, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 368, 'Königsberg\u2019s seven bridges are a multigraph — two bridges land the same pair of banks, so the register needs parallel edges:', 10, dm601c.ink, 'middle'))
  parts.push(dm601Txt(380, 381, '6.4 owns the story, and the simple graph stays this lesson\u2019s default', 10, dm601c.ink, 'middle'))
  return dm601Svg(760, 394, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the model census as a drawn table: five worlds,    */
/* each with its vertices, its edges and the question it asks          */
/* ------------------------------------------------------------------ */
const dm601F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'THE MODEL CENSUS — ONE VOCABULARY, FIVE WORLDS, FIVE QUESTIONS', 12.5, dm601c.ink, 'middle', '700'))
  const cell = (x: number, y: number, w: number, h: number, fill: string, op: number): string =>
    dm601Rect(x, y, w, h, 0, fill, op, dm601c.sep, 1.2)
  // header row
  parts.push(cell(26, 40, 130, 32, dm601c.panel, 1))
  parts.push(cell(156, 40, 150, 32, dm601c.panel, 1))
  parts.push(cell(306, 40, 150, 32, dm601c.panel, 1))
  parts.push(cell(456, 40, 278, 32, dm601c.panel, 1))
  parts.push(dm601Txt(91, 61, 'THE MODEL', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(231, 61, 'THE VERTICES', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(381, 61, 'THE EDGES', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(595, 61, 'THE QUESTION IT ASKS', 10, dm601c.tealInk, 'middle', '700'))
  const row = (
    y: number, c1a: string, c1b: string, c2a: string, c2b: string, c3a: string, c3b: string, c4a: string, c4b: string, alt: boolean,
  ): void => {
    const fill = alt ? dm601c.white : dm601c.panel
    const op = alt ? 1 : 0.45
    parts.push(cell(26, y, 130, 62, fill, op))
    parts.push(cell(156, y, 150, 62, fill, op))
    parts.push(cell(306, y, 150, 62, fill, op))
    parts.push(cell(456, y, 278, 62, fill, op))
    parts.push(dm601Txt(91, y + 26, c1a, 9.5, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(91, y + 46, c1b, 8.5, dm601c.mid, 'middle'))
    parts.push(dm601Txt(231, y + 26, c2a, 9.5, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(231, y + 46, c2b, 8.5, dm601c.mid, 'middle'))
    parts.push(dm601Txt(381, y + 26, c3a, 9.5, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(381, y + 46, c3b, 8.5, dm601c.mid, 'middle'))
    parts.push(dm601Txt(595, y + 26, c4a, 9.5, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(595, y + 46, c4b, 8.5, dm601c.mid, 'middle'))
  }
  row(76, 'social network', 'the friendship register', 'people', 'A, B, C, D, E', 'friendships', 'the 7 edges', 'who is in the room?', 'who bridges two circles?', false)
  row(142, 'road map', 'cities and junctions', 'junctions', 'crossroads, cities', 'roads, bridges', 'streets, highways', 'what is the shortest drive?', '— the 6.6 question', true)
  row(208, 'the web graph', 'pages joined by links', 'web pages', 'every page a vertex', 'hyperlinks', 'one-way follows', 'which page matters most?', 'the ranking question', false)
  row(274, 'dependency graph', 'the build world', 'modules, tasks', 'every job a vertex', 'depends-on edges', 'must-come-before', 'in what order may we build?', 'the scheduling question', true)
  row(340, 'molecule', 'the chemistry register', 'atoms', 'C, H, O, N …', 'chemical bonds', 'the valence edges', 'is it the same substance?', 'the isomer question', false)
  // census strip
  parts.push(dm601Rect(26, 414, 708, 40, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 434, 'one vocabulary, every world: the model chooses what a vertex IS and what an edge MEANS — and once the choice is made, the mathematics is already bought', 9.26, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 462, 'the CS shelf is the standing customer — Data Structures stores the graph, Algorithms walks it, Operating Systems schedules on it — named, never re-taught', 9.4, dm601c.ink, 'middle'))
  return dm601Svg(760, 474, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the degree-sum check on a new 6-vertex         */
/* register: the 6-cycle P–Q–R–S–T–U with the single chord P–S,        */
/* degrees 3, 2, 2, 3, 2, 2, sum 14 = 2 × 7, two odd vertices          */
/* ------------------------------------------------------------------ */
const dm601S1 = (): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 16, 'S1 — THE DEGREE-SUM CHECK: THE 6-CYCLE P–Q–R–S–T–U PLUS THE CHORD P–S', 12, dm601c.ink, 'middle', '700'))
  // left panel — the drawing
  parts.push(dm601Rect(26, 34, 400, 268, 10, dm601c.panel, 0.45, dm601c.sep, 1.6))
  parts.push(dm601Txt(226, 54, 'THE NEW REGISTER — 6 VERTICES, 7 EDGES', 10, dm601c.tealInk, 'middle', '700'))
  const ring = (a: number): [number, number] => {
    const rad = (a * Math.PI) / 180
    return [226 + 92 * Math.cos(rad), 168 - 82 * Math.sin(rad)]
  }
  const P = ring(90), Q = ring(30), R = ring(-30), S = ring(-90), T = ring(-150), U = ring(150)
  const pts: Record<string, [number, number]> = { P, Q, R, S, T, U }
  const cyc: Array<[string, string]> = [['P', 'Q'], ['Q', 'R'], ['R', 'S'], ['S', 'T'], ['T', 'U'], ['U', 'P']]
  for (const [a, b] of cyc) parts.push(dm601Line(pts[a][0], pts[a][1], pts[b][0], pts[b][1], dm601c.green, 2.6))
  parts.push(dm601Line(P[0], P[1], S[0], S[1], dm601c.orange, 2.6))
  const dTxt: Record<string, string> = { P: '3', Q: '2', R: '2', S: '3', T: '2', U: '2' }
  const dAt: Record<string, [number, number]> = { P: [226, 78], Q: [312, 116], R: [312, 226], S: [226, 268], T: [140, 226], U: [140, 116] }
  const chipAt: Record<string, [number, number]> = { P: [214, 92], Q: [292, 122], R: [292, 218], S: [214, 248], T: [160, 218], U: [160, 122] }
  for (const s of ['P', 'Q', 'R', 'S', 'T', 'U']) {
    const [x, y] = chipAt[s]
    parts.push(dm601Rect(x - 14, y - 14, 28, 28, 8, dm601c.white, 1, dTxt[s] === '3' ? dm601c.red : dm601c.green, 2.2))
    parts.push(dm601Txt(x, y + 5, s, 12, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(dAt[s][0], dAt[s][1], 'deg ' + dTxt[s], 9, dTxt[s] === '3' ? dm601c.red : dm601c.green, 'middle', '700'))
  }
  parts.push(dm601Halo(244, 168, 'the chord P–S', 9, dm601c.orange, 'start', '700'))
  // right panel — the ledger
  parts.push(dm601Rect(446, 34, 288, 268, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(590, 54, 'THE LEDGER', 10.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(590, 80, 'edges: 6 cycle edges + 1 chord = 7', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 108, 'degrees: P 3, Q 2, R 2, S 3, T 2, U 2', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 136, 'sum 3 + 2 + 2 + 3 + 2 + 2 = 14 = 2 × 7 ✓', 10.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 164, 'odd vertices: P and S — TWO, an even count ✓', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 192, 'degree sequence 2, 2, 2, 2, 3, 3', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Badge(590, 226, 'HANDSHAKE LEMMA VERIFIED', dm601c.panel, dm601c.green, dm601c.green, 9))
  parts.push(dm601Txt(590, 258, 'each of the 7 edges paid 2 — the chord pays', 9, dm601c.mid, 'middle'))
  parts.push(dm601Txt(590, 274, '1 at P and 1 at S, lifting both to degree 3', 9, dm601c.mid, 'middle'))
  // census strip
  parts.push(dm601Rect(26, 312, 708, 30, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 332, 'a register the lesson never drew before: the lemma does not care what the graph looks like — 7 edges force the degree sum 14, and the odd count 2 lands even, as the corollary demands', 8.0, dm601c.ink, 'middle', '700'))
  return dm601Svg(760, 352, 'The degree-sum check on the new six-vertex register: a 6-cycle plus one chord, degrees three, two, two, three, two, two, sum fourteen equals two times seven', 'Left panel: a hexagon labelled P, Q, R, S, T, U in cycle order with an orange chord from P to S through the middle. Degree labels: P degree 3, Q degree 2, R degree 2, S degree 3, T degree 2, U degree 2. Right panel: the ledger listing seven edges, the degrees, the sum fourteen equals two times seven, the odd vertices P and S as an even count of two, and the degree sequence two, two, two, two, three, three. A strip confirms the handshake lemma verified.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the K6 edge count walked: six vertices, each   */
/* pairing with five others, 6 × 5 = 30 endpoint-pairs halved to       */
/* C(6, 2) = 15 edges — the extremal witness                           */
/* ------------------------------------------------------------------ */
const dm601S2 = (): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 16, 'S2 — THE K₆ EDGE COUNT, WALKED: 6 × 5 ÷ 2 = C(6, 2) = 15 EDGES', 12, dm601c.ink, 'middle', '700'))
  // left panel — K6 drawn
  parts.push(dm601Rect(26, 34, 380, 268, 10, dm601c.panel, 0.45, dm601c.sep, 1.6))
  parts.push(dm601Txt(216, 54, 'THE COMPLETE GRAPH K₆ — ALL PAIRS JOINED', 10, dm601c.tealInk, 'middle', '700'))
  const ring = (a: number): [number, number] => {
    const rad = (a * Math.PI) / 180
    return [216 + 100 * Math.cos(rad), 172 - 88 * Math.sin(rad)]
  }
  const kp: Array<[number, number]> = [ring(90), ring(150), ring(210), ring(270), ring(330), ring(30)]
  for (let i = 0; i < 6; i++) {
    for (let j = i + 1; j < 6; j++) {
      parts.push(dm601Line(kp[i][0], kp[i][1], kp[j][0], kp[j][1], dm601c.green, 1.6))
    }
  }
  const klab: Array<[number, number, string]> = [
    [216, 66, '1'], [134, 118, '2'], [134, 218, '3'], [216, 268, '4'], [298, 218, '5'], [298, 118, '6'],
  ]
  kp.forEach(([x, y], i) => {
    parts.push(dm601Dot(x, y, dm601c.tealInk, 4.2))
    parts.push(dm601Halo(klab[i][0] + 0, klab[i][1], String(i + 1), 10, dm601c.ink, 'middle', '700'))
  })
  parts.push(dm601Txt(216, 288, '15 edges — every pair of the 6 vertices joined', 9, dm601c.mid, 'middle'))
  // right panel — the count walked
  parts.push(dm601Rect(426, 34, 308, 268, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(580, 54, 'THE COUNT, WALKED', 10.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(580, 82, 'each vertex pairs with the other 5', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(580, 110, 'first pass: 6 vertices × 5 partners = 30', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(580, 138, 'each edge counted TWICE — once per end', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(580, 166, '30 ÷ 2 = 15 = C(6, 2) = 6 × 5 ÷ 2', 10.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(580, 194, 'degrees all 5; sum 6 × 5 = 30 = 2 × 15 ✓', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Badge(580, 228, 'K₆ — 15 EDGES, THE EXTREMAL WITNESS', dm601c.panel, dm601c.green, dm601c.green, 8.5))
  parts.push(dm601Txt(580, 258, 'an edge needs two DISTINCT endpoints, and', 9, dm601c.mid, 'middle'))
  parts.push(dm601Txt(580, 274, 'C(6, 2) = 15 pairs is all there is to spend', 9, dm601c.mid, 'middle'))
  // census strip
  parts.push(dm601Rect(26, 312, 708, 30, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 332, 'the extremal law: no simple graph on 6 vertices can exceed 15 edges — K₆ spends every available pair, and the handshake lemma audits it: degree sum 30 = 2 × 15', 9.05, dm601c.ink, 'middle', '700'))
  return dm601Svg(760, 352, 'The K6 edge count walked: six vertices on a ring with all fifteen edges drawn, and the halving argument six times five over two', 'Left panel: six vertices labelled one to six on a ring, every pair joined by a green line — fifteen edges. Right panel: the count walked — each vertex pairs with the other five, first pass six times five equals thirty, each edge counted twice once per end, thirty over two equals fifteen which is C of six choose two; degrees all five and the sum thirty equals two times fifteen. A strip states the extremal law: no simple graph on six vertices exceeds fifteen edges.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the party question walked: five people, the    */
/* seven handshakes, the counts 3, 3, 3, 2, 3 — four odd, an even      */
/* number, the corollary in party costume                               */
/* ------------------------------------------------------------------ */
const dm601S3 = (): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 16, 'S3 — THE PARTY QUESTION: FIVE PEOPLE, SEVEN HANDSHAKES, FOUR ODD COUNTS', 12, dm601c.ink, 'middle', '700'))
  // left panel — the party as the friendship register
  parts.push(dm601Rect(26, 34, 400, 268, 10, dm601c.panel, 0.45, dm601c.sep, 1.6))
  parts.push(dm601Txt(226, 54, 'THE PARTY — PEOPLE AS VERTICES, HANDSHAKES AS EDGES', 9.5, dm601c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = {
    A: [106, 112], B: [106, 288], D: [352, 288], E: [352, 112], C: [228, 200],
  }
  const edges: Array<[string, string]> = [
    ['A', 'B'], ['B', 'D'], ['D', 'E'], ['A', 'E'],
    ['A', 'C'], ['B', 'C'], ['C', 'E'],
  ]
  for (const [u, v] of edges) {
    parts.push(dm601Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm601c.green, 2.6))
  }
  const hTxt: Record<string, string> = { A: '3', B: '3', C: '3', D: '2', E: '3' }
  const hAt: Record<string, [number, number]> = {
    A: [66, 112], B: [66, 288], D: [392, 288], E: [392, 112], C: [228, 246],
  }
  for (const s of ['A', 'B', 'C', 'D', 'E']) {
    const [x, y] = pos[s]
    const odd = s !== 'D'
    parts.push(dm601Rect(x - 15, y - 15, 30, 30, 9, odd ? dm601c.panel2 : dm601c.white, 1, odd ? dm601c.red : dm601c.green, 2.2))
    parts.push(dm601Txt(x, y + 5.5, s, 13.5, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(hAt[s][0], hAt[s][1], 'shook ' + hTxt[s], 9, odd ? dm601c.red : dm601c.green, 'middle', '700'))
  }
  // right panel — the party ledger
  parts.push(dm601Rect(446, 34, 288, 268, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(590, 54, 'THE PARTY LEDGER', 10.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(590, 80, 'people: A, B, C, D, E', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 102, 'handshakes: the 7 edges — 14 participants', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 130, 'handshake counts: A 3, B 3, C 3, D 2, E 3', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 158, 'odd counts: A, B, C, E — FOUR people', 10.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 186, 'an even number — the corollary at work', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(590, 214, 'sum 14 = 2 × 7: every handshake has', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 232, 'two participants — the lemma in costume', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Badge(590, 264, 'THE ODD-SHAKERS ARE ALWAYS EVEN IN NUMBER', dm601c.panel, dm601c.green, dm601c.green, 7.5))
  // census strip
  parts.push(dm601Rect(26, 312, 708, 30, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 332, 'the party question, answered: the number of people who shake hands an odd number of times is even — here four — because handshakes are edges and the odd-vertex corollary never takes a night off', 8.0, dm601c.ink, 'middle', '700'))
  return dm601Svg(760, 352, 'The party question walked: the friendship register as five people and seven handshakes, four people with odd handshake counts, an even number', 'Left panel: the five people A, B, C, D, E as vertices with the seven handshake edges drawn; badge labels read shook three, shook three, shook three, shook two, shook three — the four odd counters marked red, D in green. Right panel: the party ledger listing the people, the seven handshakes with fourteen participants, the handshake counts three, three, three, two, three, the four odd counters A, B, C, E as an even number, and the sum fourteen equals two times seven. A strip states the answer: the number of people shaking hands an odd number of times is always even.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 6.1 — the vocabulary of connections     */
/* ------------------------------------------------------------------ */
export const lessonDm601: Lesson = {
  id: 'dm-graphs-and-their-vocabulary',
  number: '6.1',
  title: 'Graphs and Their Vocabulary',
  concepts: [
    'graph, vertex, edge',
    'the handshake lemma',
    'degree and degree sequence',
    'the special families — complete, cycle, wheel, cube, bipartite',
    'simple versus multigraph',
    'subgraph and the census mindset',
  ],
  objectives: [
    'Define a graph as an ordered pair G = (V, E) — a vertex set with an edge set of two-element subsets — and read the pinned friendship register A, B, C, D, E with its seven edges as sets and as a drawing.',
    'State the handshake lemma, prove it edge by edge — every undirected edge contributes exactly 1 to each of its two endpoints — and verify it on the friendship register, whose degree sum 14 = 2 × 7 the engine pinned before the prose.',
    'Apply the odd-vertex corollary — every graph carries an even number of odd-degree vertices — to the friendship graph\u2019s four odd vertices A, B, C and E, and answer the classic party question from it.',
    'Count the edges of the special families from their laws — K4 6, K5 10, K6 15 by C(n, 2); C6 6; W5 8; Q3 12; K(3, 3) 9 — and audit each family against the handshake lemma, degree sums against edge counts.',
    'Distinguish simple graphs from multigraphs with loops, register the null graph and the trivial graph honestly, define the subgraph, and run the census mindset that counts 1024 labelled simple graphs on five vertices.',
    'Name the model worlds — social networks, road maps, the web graph, dependency graphs, molecules — with their vertices, edges and central questions, and place the CS shelf as the standing customer that consumes them.',
  ],
  prerequisites: ['dm-the-discrete-viewpoint', 'dm-sets-functions-and-sequences-at-work'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The sixth chapter opens the mathematics of connections — the largest chapter of this book, and the doorstep on which computer science lives. The discrete viewpoint of chapter 1 earned its name on finite, countable objects: sets whose elements can be listed, functions whose behaviour can be checked case by case, sequences that can be walked from end to end. Chapter 5 gave those objects their most elastic storage — the relation, a set of ordered pairs, kept as digraphs and zero-one matrices. This chapter gives them their most drawn storage: the graph, a set of points and a set of lines joining them, and it asks the two questions every mathematical structure must face. What holds for ALL such objects at once — laws like the handshake lemma, this lesson\u2019s centrepiece, which every graph obeys without exception? And what are the NAMED shapes — the complete graphs, the cycles, the wheels, the cubes — that recur in every register from examinations to processor wiring? The vocabulary taught here is the working language of five lessons to come and of three shelves beyond: Linear Algebra, whose adjacency matrices return at 6.2; Operations Research, which owns Dijkstra and his algorithm formally; and the CS shelf — Data Structures, Algorithms, Operating Systems — the standing customer this chapter is written for.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine before a word of this prose existed. First, the object itself: a graph G = (V, E) — vertices and edges, edges as two-element subsets — with the friendship register pinned as the running example: five friends A, B, C, D, E and seven friendships, the edges AB, AC, BC, BD, CE, DE, AE. Second, the first law: the degree of a vertex, read off the register as A 3, B 3, C 3, D 2, E 3, and the handshake lemma that forces the degree sum 14 = 2 × 7 — proved, not merely stated — with the corollary that the number of odd-degree vertices is always even, witnessed here by exactly four: A, B, C, E. Third, the special families: the complete graphs with the C(n, 2) law (K4 has 6 edges, K5 has 10, K6 has 15), the cycle C6 with 6 edges and every degree 2, the wheel W5 with 5 vertices and 8 edges, the hypercube Q3 with 8 vertices, 12 edges and degree sum 24, and the bipartite preview K(3, 3) with its 9 edges. Fourth, the signature idea: degree sequences (the register\u2019s is 2, 3, 3, 3, 3), subgraphs, and the census mindset that counts 1024 labelled simple graphs on five vertices. Fifth, the models: five worlds — social, road, web, dependency, molecular — one vocabulary. Sixth, the exam shape: the GATE CS register and the chapter arc from representation to Dijkstra.',
    },
    /* -------------------------------------------------------------- */
    /* 1. A GRAPH IS A SET WITH A SET OF PAIRS                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'A Graph Is a Set with a Set of Pairs' },
    {
      kind: 'para',
      text: 'Begin at the definition, and take it slowly, because everything else in the chapter is this sentence wearing a costume. A graph is an ordered pair $G = (V, E)$: a set $V$ of VERTICES — the dots — and a set $E$ of EDGES, where each edge is a two-element subset of $V$. The edge between vertices $A$ and $B$ is the pair $\\{A, B\\}$, usually written simply $AB$: an unordered pair, because the friendship between $A$ and $B$ is one thing, not two. That unorderedness is the whole difference from chapter 5, and it is worth pricing at the door: a relation kept ORDERED pairs, so its arrows ran one way — 1 related to 2 while 2 did not relate back. A graph\u2019s edges have no direction at all. The line joining $A$ and $B$ simply IS; you may read it from either end, and it counts once. This is the set-of-pairs craft the prerequisite lesson Sets, Functions and Sequences at Work banked — membership is all there is — now with the order dropped from each pair.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Graph (the simple register)',
      text: 'A (simple) GRAPH is an ordered pair $G = (V, E)$ where $V$ is a finite nonempty set of VERTICES and $E$ is a set of EDGES, each edge a two-element subset $\\{u, v\\}$ of $V$ with $u \\neq v$. Thus a graph is two lists and nothing more: to know $G$ is to know which vertices exist and which pairs are joined, and every question this chapter asks — degrees, families, traversals, colourings, shortest paths — is a question about those two lists. The word SIMPLE registers the two restrictions in force: at most one edge per pair (no parallel edges), and no edge from a vertex to itself (no loops); both restrictions lift in the multigraph of the next paragraphs.',
    },
    {
      kind: 'para',
      text: 'Pin the running example now, because the whole lesson audits this one register and every number in the run was engine-checked before the prose. Five friends: $A$, $B$, $C$, $D$, $E$. The friendships, read as two-element subsets: $\\{A, B\\}$, $\\{A, C\\}$, $\\{B, C\\}$, $\\{B, D\\}$, $\\{C, E\\}$, $\\{D, E\\}$ and $\\{A, E\\}$ — seven edges, written the house way as AB, AC, BC, BD, CE, DE, AE. So the friendship graph is $G$ with $V = \\{A, B, C, D, E\\}$ and $E$ that seven-element set: five vertices, seven edges, and nothing else — no weights, no directions, no geometry. Note what the register refuses: C and D are not friends (no edge CD), B and E are not friends (no BE), A and D are not friends (no AD). Seven of the ten possible pairs are friendships; three pairs are not. Figure F1 draws the register, and the drawing is worth a slow look — the square A–B–D–E on the outside with C joined to A, B and E within — because that layout will serve again when subgraphs arrive in section four.',
    },
    {
      kind: 'figure',
      caption: 'The friendship graph drawn: five vertices A, B, C, D, E as dots, the seven pinned edges AB, AC, BC, BD, CE, DE, AE as lines — the square A–B–D–E outside, C joined to A, B and E within. Every vertex carries its degree: A 3, B 3, C 3, D 2, E 3. Right, the object written as it actually is — the vertex set V and the edge set E, the degree census, the sum 14 = 2 × 7 and the degree sequence 2, 3, 3, 3, 3 — membership the entire object.',
      svg: dm601F1(
        'The friendship graph drawn: five vertices and the seven pinned edges, with every degree labelled',
        'Left panel: a drawing with five lettered vertex chips — A top-left, B bottom-left, D bottom-right, E top-right, C in the middle. Seven green lines carry the edges AB, AC, BC, BD, CE, DE, AE, each labelled. Degree labels read deg 3 at A, deg 3 at B, deg 3 at C, deg 2 at D, deg 3 at E. Right panel: the object written as sets — V equals A, B, C, D, E; E the seven edges — then the degree census chips A 3, B 3, C 3, D 2, E 3, the sum fourteen equals two times seven, the degree sequence two, three, three, three, three, and the note that four vertices are odd and one, D, is even.',
      ),
    },
    {
      kind: 'para',
      text: 'A word about drawings, because the drawing is where almost every misconception enters. The picture of Figure F1 is not the graph — the graph is the two sets, and the picture is one exhibition of them. The same register can be drawn with the vertices in any positions, the edges as straight or curved lines, and some edges crossing each other: if the line AC is drawn to cross the line BD, no new vertex appears at the crossing, because crossings are artefacts of the picture, not of the edge set. Two vertices are joined exactly when the pair belongs to E, and that is decided by the lists, never by the geometry. This freedom cuts both ways, and the exam register uses both blades: sometimes you are handed a picture and must recover the lists — read off which pairs carry lines; sometimes you are handed the lists and must exhibit a picture — place the dots, join the pairs, and let crossings happen where they may.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The drawing is not the graph',
      text: 'Three traps, all priced on the GATE CS register. (1) A CROSSING IS NOT A VERTEX: two edges that cross in a picture do not create a vertex at the crossing point — vertices exist only where the vertex set says they do. (2) EDGE COUNT IS READ FROM THE LIST, NOT THE PICTURE: with many edges crossing, the eye loses count; the honest census reads the edge set. (3) TWO DRAWINGS CAN BE ONE GRAPH: the friendship register drawn as a pentagon with chords is the SAME graph as Figure F1\u2019s square-with-centre — same five vertices, same seven pairs, one object. The lesson for the exam: when a question says “the graph with vertex set … and edge set …”, believe the sets, not any picture your memory draws.',
    },
    {
      kind: 'para',
      text: 'Now lift the two restrictions honestly, because the world sometimes needs them lifted. A MULTIGRAPH allows PARALLEL EDGES — two or more edges joining the same pair of vertices — and LOOPS, edges of the form $\\{v, v\\}$ that join a vertex to itself. The register that forces the lift is the oldest one in the subject: the city of Königsberg, where two of the seven bridges land the same pair of banks, so the honest model needs two edges between the same two vertices — parallel edges, a multigraph. Lesson 6.4 owns that story and its solution; this lesson only registers that the lift exists, prices its arithmetic, and returns to simple graphs as the standing default. One law travels across the lift unchanged, and it is worth pinning now: in a multigraph, a loop contributes 2 to the degree of its vertex — both ends of the loop land at that vertex — and the handshake lemma of the next section survives exactly because of that convention.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Simple graph, multigraph, loop, parallel edges',
      text: 'A SIMPLE graph has no loops and no parallel edges: each pair of distinct vertices carries at most one edge. A MULTIGRAPH allows both: PARALLEL EDGES are two or more edges with the same endpoints, and a LOOP is an edge joining a vertex to itself. Thus in a multigraph the edge set is a list of endpoint-pairs rather than a set of them — the same pair may appear twice — and a loop $\\{v, v\\}$ pays 2 to the degree of $v$. The friendship register is simple; the Königsberg register is a multigraph; and unless a sentence says otherwise, every graph in this book is simple.',
    },
    {
      kind: 'figure',
      caption: 'The honest registers. Left — the null graph on five vertices: V = {A, B, C, D, E}, E = ∅, every degree 0: the edgeless case, registered, not hidden. Middle — the trivial graph: one vertex, zero edges, the smallest honest graph. Right — a multigraph: two parallel u–v edges and a loop at u; the parallel edges are counted separately, and the loop pays 2 at u, so deg(u) = 4, deg(v) = 2 and the degree sum 6 = 2 × 3 keeps the handshake arithmetic alive.',
      svg: dm601F7(
        'The definitions census: the null graph, the trivial graph, and a multigraph carrying parallel edges and a loop',
        'Three panels. Left: the null graph — five isolated lettered vertices A to E, no lines, labelled five vertices, zero edges, every degree zero. Middle: the trivial graph — one vertex labelled v, no edges. Right: a multigraph with two vertices u and v joined by two distinct curved parallel edges, and an orange loop drawn above u; text notes the loop pays two at u, degrees four and two, and the sum six equals two times three edges. A strip beneath names Königsberg\u2019s seven bridges as a multigraph register whose story lesson 6.4 owns.',
      ),
    },
    {
      kind: 'para',
      text: 'Register the two degenerate cases honestly, because the discrete viewpoint has a standing habit — the edge cases get named, not hidden. The NULL graph is the graph with edges and no edges at all: $V$ nonempty, $E = \\emptyset$ — on five vertices, five isolated dots, every degree 0. It is the empty-register extreme, and it exists so that statements like “every graph has an even number of odd-degree vertices” can be checked against it: zero odd vertices, and zero is even. The TRIVIAL graph is the graph on exactly one vertex: $V = \\{v\\}$, $E = \\emptyset$ — the smallest graph there is, with one vertex of degree 0. Neither register will win a beauty contest, and both will appear in an exam option list precisely because a reader who has never seen them cannot say whether they are graphs at all. They are. The definitions permit them, the theorems hold on them, and the honest answer to “what is the smallest graph?” is the trivial one, not the empty set — the vertex set of a graph is required to be nonempty.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The subject\u2019s two birthdays — Euler 1736, Sylvester 1878',
      text: 'The first theorem of graph theory is a parity argument about degrees: Leonhard Euler\u2019s 1736 memoir on the Königsberg bridges, the Solutio problematis ad geometriam situs pertinentis, settled a walking question by counting how often each land bank was touched by bridges — degrees, though the word did not exist — and found the counts refused the walk. That story, with its verdict, belongs to lesson 6.4; the seed is named here because the handshake lemma is its direct descendant. The WORD arrived far later: James Joseph Sylvester used “graph” in an 1878 note on chemistry and algebra, the vertices and edges already hard at work as atoms and bonds — which is why molecules still sit in the model census of section five. Between those dates the shapes were used, named and counted by everyone from Gauss to Cayley; the vocabulary this lesson teaches is thus about a century and a half old, and the law it leans on hardest is older than the United States.',
    },
    {
      kind: 'para',
      text: 'One more orientation before the first law: what the definition buys. The strength of the graph register is costume-independence — the two sets $V$ and $E$ wear no meaning of their own, so the SAME mathematics serves every world that can name its objects and its connections. People and friendships wear it; cities and roads wear it; web pages and hyperlinks, software modules and dependencies, atoms and bonds — all of it wears it, and section five will census all five worlds in one table. The price of the abstraction is that the vocabulary must be learned cold before the costumes change: vertex, edge, degree, neighbour, subgraph, family. The next section teaches the first and most important measurement a graph offers — how connected a single vertex is — and the law that measurement obeys in every graph ever drawn.',
    },
    /* -------------------------------------------------------------- */
    /* 2. DEGREE AND THE HANDSHAKE LEMMA                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Degree and the Handshake Lemma' },
    {
      kind: 'para',
      text: 'The first measurement a graph offers is local: pick one vertex and ask how connected it is. The answer is the DEGREE — the number of edges that touch the vertex, counted edge by edge. In the friendship register, vertex $A$ is touched by three edges — AB, AC and AE — so $\\deg(A) = 3$; vertex $D$ is touched by two — BD and DE — so $\\deg(D) = 2$. Two registers of the same count: the degree is also the number of NEIGHBOURS a vertex has in a simple graph, because each edge from the vertex lands at exactly one neighbour — $A$\u2019s neighbours are $B$, $C$ and $E$. In a multigraph the two registers come apart — a parallel pair joins a vertex to the same neighbour twice, and a loop joins a vertex to itself — and the degree keeps the honest count of edge-touches, which is the count the coming law needs.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Degree',
      text: 'The DEGREE of a vertex $v$ in a graph $G = (V, E)$, written $\\deg(v)$, is the number of edges that have $v$ as an endpoint — the number of edge-ends incident at $v$. In a simple graph $\\deg(v)$ equals the number of neighbours of $v$; in a multigraph, each parallel edge counts separately and a loop counts TWICE at its own vertex. Thus the degree is the graph\u2019s local census: it asks one vertex how many edge-ends land on it, and the answer is read off the edge list by counting the pairs that contain that vertex — the friendship register reads $\\deg(A) = 3$, $\\deg(B) = 3$, $\\deg(C) = 3$, $\\deg(D) = 2$, $\\deg(E) = 3$.',
    },
    {
      kind: 'para',
      text: 'Read the whole degree census off the friendship register now, vertex by vertex, witnesses named — the discipline that keeps a degree from becoming a guess. Vertex $A$: the edges AB, AC, AE touch it — degree 3. Vertex $B$: the edges AB, BC, BD — degree 3. Vertex $C$: the edges AC, BC, CE — degree 3. Vertex $D$: the edges BD, DE — degree 2, the only vertex not touched by three friendships. Vertex $E$: the edges CE, DE, AE — degree 3. So the five degrees are 3, 3, 3, 2, 3, and the natural next question is already visible in Figure F1\u2019s right panel: what do those numbers add to? The sum is $3 + 3 + 3 + 2 + 3 = 14$ — and the edge count is 7 — and the fact that 14 is exactly twice 7 is not a coincidence of this register. It is the first theorem of the subject, it holds for every graph ever drawn, and its proof is two lines of honest counting.',
    },
    {
      kind: 'example',
      title: 'Illustration — the degree census, read cold',
      steps: [
        'Take the friendship register: $V = \\{A, B, C, D, E\\}$, $E = \\{AB, AC, BC, BD, CE, DE, AE\\}$ — seven edges.',
        'Check each vertex against the edge list: A appears in AB, AC, AE — degree 3; B in AB, BC, BD — degree 3; C in AC, BC, CE — degree 3.',
        'Now the last two: D appears in BD, DE — degree 2; E appears in CE, DE, AE — degree 3.',
        'So, the census: degrees 3, 3, 3, 2, 3 — sum 14, and the degree sequence (sorted) is 2, 3, 3, 3, 3.',
        'Hence four vertices carry odd degrees — A, B, C, E — and one, D, carries the even degree 2: a split the corollary below will explain.',
      ],
      answer: 'Degrees A 3, B 3, C 3, D 2, E 3; sum $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$; degree sequence 2, 3, 3, 3, 3 with exactly four odd-degree vertices (A, B, C, E).',
    },
    {
      kind: 'para',
      text: 'Here is the theorem. Count the edge-ends in a graph two ways: grouped by vertex, that pile of ends IS the degree sum $\\sum_{v \\in V} \\deg(v)$; grouped by edge, each edge owns exactly two ends. The two groupings count the same pile, so they must agree — and the agreement is a law. On the friendship register the vertex grouping totals 14 and the edge grouping totals $2 \\times 7 = 14$: the engine pinned the arithmetic before the prose, and the derivation below proves it in full. The result carries the name every course uses — the HANDSHAKE LEMMA — because of its party costume: if the vertices are people and the edges are handshakes, the lemma says the total number of handshakes experienced, summed over all people, is twice the number of handshakes that happened. Every handshake has two participants; every edge has two ends; the counting is the same counting.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The handshake lemma (the degree-sum formula)',
      text: 'For every graph $G = (V, E)$ — simple or multigraph, any size, any shape — the sum of the vertex degrees is exactly twice the number of edges: $\\sum_{v \\in V} \\deg(v) = 2\\,|E|$. Thus the degree sum is ALWAYS EVEN, whatever the individual degrees do, and it can be computed from either list: add the degrees vertex by vertex, or double the edge count — the two answers never disagree. On the friendship register: $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$. The proof is the double count in the derivation below — every undirected edge contributes exactly 1 to each of its two endpoints, hence exactly 2 to the degree sum.',
    },
    {
      kind: 'derivation',
      title: 'The handshake lemma proved — every edge contributes 1 to each endpoint',
      statement: 'Claim: the degree sum of any graph equals twice its edge count. The argument runs on the friendship register — $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$ — but uses nothing about the register\u2019s shape: each undirected edge contributes exactly 1 to the degree of each of its two endpoints, and so adds exactly 2 to the total.',
      steps: [
        {
          label: 'Set up the double count',
          formula: '\\sum_{v \\in V} \\deg(v)',
          explanation: 'Each degree counts the edge-ends landing at its vertex, so the degree sum counts ENDS — every edge-end in the whole graph, grouped by the vertex it lands on. The pile of ends is fixed; only the grouping is chosen.',
        },
        {
          label: 'One edge, two ends',
          formula: '\\{A, B\\}: \\text{ one end at } A, \\text{ one end at } B',
          explanation: 'Take any edge of the register — AB, say. The pair {A, B} contributes 1 to deg(A), because A is an endpoint; 1 to deg(B), because B is; and to no other degree, because no other vertex is in the pair. Membership in the two-element subset is the entire contribution.',
        },
        {
          label: 'Each edge adds exactly 2',
          formula: '7 \\text{ edges} \\times 2 = 14',
          explanation: 'Seven edges act this way, each contributing 1 at each of its two endpoints — each edge adds exactly 2 to the degree sum. The vertex grouping totals 3 + 3 + 3 + 2 + 3 = 14; the edge grouping totals 7 × 2 = 14; the pile of ends is one pile, counted once grouped by vertex and once grouped by edge.',
        },
        {
          label: 'Nothing used the register',
          formula: '\\sum_{v \\in V} \\deg(v) = 2\\,|E|',
          explanation: 'Nowhere did the argument need five vertices, seven edges, or any shape at all — only that every edge has two endpoints, which is what an undirected edge IS. So the law is completely general: graphs, multigraphs (a loop is one edge with both ends at the same vertex, paying 2 there), any size.',
        },
      ],
      result: 'Hence the handshake lemma: $\\sum_{v \\in V} \\deg(v) = 2\\,|E|$ — on the pinned register, $14 = 2 \\times 7$, engine-verified before a word of this prose was written.',
    },
    {
      kind: 'figure',
      caption: 'The handshake lemma proved as a payment panel. Left — each of the seven edges pays one token at each endpoint: AB pays 1 at A and 1 at B, and so on through AE — fourteen token-payments in all, two per edge. Right — the degree ledger: A collects AB, AC, AE for 3; B collects AB, BC, BD for 3; C collects AC, BC, CE for 3; D collects BD, DE for 2; E collects CE, DE, AE for 3; the sum 3 + 3 + 3 + 2 + 3 = 14, and the verdict 14 = 2 × 7. One pile of edge-ends, two groupings — and they agree because they must.',
      svg: dm601F2(
        'The handshake lemma proof panel: seven edges each paying one token to each endpoint, the ledger totalling fourteen equals two times seven',
        'Left panel: seven rows, one per edge — AB, AC, BC, BD, CE, DE, AE — each row showing an edge chip and two orange payment chips reading pays one at the first endpoint and pays one at the second. Right panel: the degree ledger listing A with AB plus AC plus AE equals three, B with AB plus BC plus BD equals three, C with AC plus BC plus CE equals three, D with BD plus DE equals two, E with CE plus DE plus AE equals three, then the sum three plus three plus three plus two plus three equals fourteen and a verdict badge reading fourteen equals two times seven. A strip beneath states the proof: every undirected edge contributes exactly one to each of its two endpoints, so each edge adds exactly two to the degree sum.',
      ),
    },
    {
      kind: 'para',
      text: 'Pause on the shape of that proof, because the technique outlives the theorem. Counting one pile in two different groupings — here the edge-ends, grouped by vertex and by edge — is DOUBLE COUNTING, the craft the Combinatorics book of this library owns and drills; the handshake lemma is its purest instance, small enough to hold in one breath. The exam register loves the lemma exactly because it converts between two registers that distractors mix: given the edge count, the degree sum is forced ($9$ edges force sum $18$); given the degree sum, the edge count is forced ($24$ forces $12$ edges — the hypercube below will do precisely that); and given both, the lemma audits them. What the lemma forbids is equally valuable: no graph has degree sum 15 with 8 edges, because 15 is odd — and oddness, it turns out, forbids something much stronger about the individual degrees.',
    },
    {
      kind: 'para',
      text: 'That stronger statement is the corollary, and it is the most-quoted parity fact in the subject. Split the degree sum into two parts: the contribution of the even-degree vertices and the contribution of the odd-degree vertices. The even part is even — a sum of even numbers. The whole sum is even, twice the edge count, by the lemma. So the odd part must be even too — even minus even is even. But a sum of odd numbers is even only when the odd numbers come in pairs: one odd number alone is odd, three odd numbers sum to odd, four odd numbers sum to even. Therefore the NUMBER of odd-degree vertices is even — always, in every graph. On the friendship register: the odd degrees sit at A, B, C, E — exactly four of them, an even count — and D alone carries the even degree 2. Figure F3 draws the parity census.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The odd-vertex corollary',
      text: 'Every graph has an EVEN number of odd-degree vertices. Proof: $\\sum \\deg(v) = 2|E|$ is even; the even-degree vertices contribute an even total; so the odd-degree vertices contribute an even total as well, and a sum of odd numbers is even only if there is an even number of them. Thus no graph can carry exactly one odd-degree vertex, or exactly three, or any odd count — the possibilities are 0, 2, 4, 6, … . On the friendship register: exactly four odd-degree vertices, A, B, C and E. In party costume: at any gathering, the number of people who have shaken hands an odd number of times is even — the corollary is why the answer to “an odd number of people shook hands an odd number of times” is always NO.',
    },
    {
      kind: 'figure',
      caption: 'The odd-vertex census. Left — the friendship graph again with the parity coloured: A, B, C and E in red, each carrying an odd degree 3; D in green, carrying the lone even degree 2. Right — the census chips: A odd, B odd, C odd, D even, E odd — an odd count of 4, an even number; the four odd degrees pair off, 3 + 3 = 6 and 3 + 3 = 6, and 6 + 6 + 2 = 14 = 2 × 7 stays even. The corollary in the strip: the odd count can never be 1 or 3 — no graph anywhere carries exactly three odd-degree vertices.',
      svg: dm601F3(
        'The odd-vertex census: the four odd-degree vertices marked in red, D the lone even vertex, the count four — an even number',
        'Left panel: the friendship graph with the four odd vertices A, B, C and E drawn with red-stroked chips and degree labels in red, and D drawn with a green-stroked chip labelled deg 2 in green. Right panel: five census chips reading A degree three odd, B degree three odd, C degree three odd, D degree two even, E degree three odd, then the count odd equals four — an even number — the pairing three plus three and three plus three, and the sum six plus six plus two equals fourteen equals two times seven. A strip beneath states the corollary: no graph carries exactly three odd-degree vertices.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three odd vertices cannot happen — the parity trap',
      text: 'The most reliable wrong option on any graph-theory question list is a degree sequence with an odd number of odd entries. Check parity FIRST: the sequence 1, 1, 1 (three odd) belongs to no graph; neither does 3, 3, 3, 3, 5 (five odd) nor 2, 1, 1, 1 (three odd). The friendship register\u2019s 2, 3, 3, 3, 3 passes — four odd entries, an even count — as do 4, 4, 4, 4 (zero odd) and 1, 1, 2, 2 (two odd). Parity is necessary, not sufficient: a sequence with an even number of odd entries may still fail for other reasons, and lesson 6.2\u2019s isomorphism census will meet some. But the parity test costs three seconds, kills the most popular distractor stone dead, and is the corollary earning its keep at the exam.',
    },
    {
      kind: 'para',
      text: 'Close the section with the classic that every course asks and the corollary answers. THE PARTY QUESTION: at any party, must the number of people who shook hands an odd number of times be even? Model it: people are vertices, handshakes are edges — an undirected edge, because a handshake is mutual, which is exactly why the graph register fits and the directed one does not. The handshake counts are the degrees. The corollary says the number of odd-degree vertices is even, so the number of people with an odd handshake count is even — YES, always, no matter how the party went. Run it on the friendship register as the party: five people, seven handshakes, the counts 3, 3, 3, 2, 3 — four people (A, B, C, E) shook hands an odd number of times, and four is even, as promised. The exercise ladder walks this party in full with a solution figure, and the GATE register asks it in multiple-choice costume.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE SPECIAL FAMILIES                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Special Families' },
    {
      kind: 'para',
      text: 'A handful of graphs earn names, because they recur in every register the subject touches — examinations, processors, molecules, networks — and a named shape is a law you can quote. This section census five families, and every count in it was pinned by the engine before the prose. The COMPLETE graphs $K_n$, which join every pair of vertices and set the ceiling on edge counts. The CYCLES $C_n$, the one-street-around towns, with $C_6$ as the pinned register. The WHEELS $W_n$, a hub wired to a cycle — $W_5$ is hub plus $C_4$, five vertices and eight edges. The HYPERCUBE $Q_3$, the cube, whose eight bit-string vertices carry twelve edges — the computer scientist\u2019s own shape. And the COMPLETE BIPARTITE graphs $K_{m,n}$, the two-camp wiring with $K_{3,3}$ and its nine edges as the preview lesson 6.3 owns. Learn the counts two ways — by the family\u2019s LAW, and by the handshake lemma as auditor — and the exam register\u2019s favourite questions become one-line arithmetic.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The complete graph Kₙ — the C(n, 2) law',
      text: 'The COMPLETE GRAPH $K_n$ is the simple graph on $n$ vertices in which EVERY pair of vertices is joined: the fullest a simple graph can be. Its edge count is the binomial law $\\binom{n}{2} = \\frac{n(n-1)}{2}$ — one edge per pair of distinct vertices, and there are $\\binom{n}{2}$ such pairs. Thus $K_4$ carries $\\binom{4}{2} = 6$ edges, $K_5$ carries $\\binom{5}{2} = 10$, and $K_6$ carries $\\binom{6}{2} = 15$; every vertex of $K_n$ has degree $n - 1$, so the degree sum is $n(n - 1)$, exactly twice the edge count — the handshake lemma auditing the law.',
    },
    {
      kind: 'para',
      text: 'The complete graphs also carry the subject\u2019s first EXREMAL law: no simple graph on $n$ vertices can exceed $\\binom{n}{2}$ edges, because every edge needs two distinct endpoints and there are only $\\binom{n}{2}$ pairs to spend. $K_n$ is the extremal witness — the one graph that spends every pair — so on six vertices the ceiling is $K_6$\u2019s 15 edges: a graph there with 16 edges is not merely unusual, it is IMPOSSIBLE. The exam register prices this constantly: “a simple graph on 6 vertices has at most how many edges?” is a one-liner for $\\binom{6}{2} = \\frac{6 \\times 5}{2} = 15$, and the two standard wrong answers are imported from the wrong census — 30 is the DEGREE SUM of $K_6$ (each of six vertices touches the other five), and 36 is $6 \\times 6$, the size of a matrix, not a pair count. The friendship register sits well under the ceiling, of course: on five vertices the ceiling is $K_5$\u2019s 10 edges, and the register spends 7 of the 10 available pairs, refusing CD, BE and AD.',
    },
    {
      kind: 'figure',
      caption: 'The family gallery: five named shapes drawn small in a row, every count pinned. K₄ — 4 vertices, 6 edges, every degree 3. K₅ — 5 vertices, 10 edges, every degree 4. C₆ — 6 vertices, 6 edges, every degree 2. W₅ — the wheel, hub plus C₄: 5 vertices, 8 edges, hub degree 4 and rim degree 3. Q₃ — the cube: 8 vertices, 12 edges, every degree 3. The strip carries the laws: Kₙ by C(n, 2) = n(n − 1) ÷ 2 — K₄ 6, K₅ 10, K₆ 15; the wheel W₅ = hub + C₄ with 4 rim edges + 4 spokes = 8; Q₃ by 8 × 3 ÷ 2 = 12.',
      svg: dm601F4(
        'The family gallery: the complete graphs K4 and K5, the cycle C6, the wheel W5 and the cube Q3 drawn in a row with every edge count',
        'Five small panels in a row. Panel one: K4 drawn as a triangle with a central vertex, all six edges — labelled four vertices, six edges, every degree three. Panel two: K5 drawn as five vertices on a ring with all ten edges — labelled five vertices, ten edges, every degree four. Panel three: C6 drawn as a hexagon — labelled six vertices, six edges, every degree two. Panel four: W5 drawn as a square with a central hub joined to all four corners — labelled five vertices, eight edges, hub four, rim three. Panel five: Q3 drawn as two nested squares with four connectors — labelled eight vertices, twelve edges, every degree three. A strip beneath states the edge laws for each family.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The cycle Cₙ — the 2-regular register',
      text: 'For $n \\geq 3$, the CYCLE $C_n$ is the graph on vertices $v_1, \\ldots, v_n$ whose edges join consecutive vertices around a ring: $v_1v_2, v_2v_3, \\ldots, v_{n-1}v_n, v_nv_1$ — exactly $n$ edges. Thus every vertex of a cycle has degree exactly 2, and the handshake lemma audits the census at once: the degree sum is $2n$, twice the $n$ edges. The pinned register is $C_6$: six vertices, six edges, every vertex degree 2. The parity of the cycle matters later — an ODD cycle like $C_3$ or $C_5$ is exactly what a bipartite graph cannot contain, the fact lesson 6.3 builds on.',
    },
    {
      kind: 'para',
      text: 'Cycles are the minimal connected shapes with all degrees 2 — one street around a town, no shortcuts, no branches. They will carry three different jobs in this chapter: as the rim of a wheel (this section), as the obstruction theory\u2019s test cases for bipartiteness (6.3: a graph is bipartite exactly when it contains no odd cycle), and as the Euler-circuit candidate of 6.4 — the walk that returns home. For now register the census of the pinned $C_6$: six vertices, six edges, every degree 2, degree sum $6 \\times 2 = 12 = 2 \\times 6$ — the lemma\u2019s quickest verification in the whole lesson, because the degrees are all the same and the arithmetic is one multiplication. That sameness has a name: a graph in which EVERY vertex has the same degree $k$ is called $k$-REGULAR, so $C_6$ is 2-regular, $K_5$ is 4-regular, and the cube of the next paragraphs is 3-regular — the family that carries regularity farthest into computer science.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The wheel Wₙ — hub plus cycle',
      text: 'For $n \\geq 4$, the WHEEL $W_n$ joins one HUB vertex to every vertex of the cycle $C_{n-1}$: $n$ vertices in all, with the $n - 1$ rim edges of the cycle plus $n - 1$ spokes — so $W_n$ carries $2(n - 1)$ edges. Thus the pinned register $W_5$ is the hub plus $C_4$: 5 vertices, and $4 + 4 = 8$ edges — the hub has degree 4 (one spoke per rim vertex), each rim vertex has degree 3 (two rim neighbours plus its spoke), and the degree sum $4 + 3 + 3 + 3 + 3 = 16 = 2 \\times 8$ audits the census. Thus the wheel is one hub away from being 3-regular — and the hypercube is the shape that manages the full regularity.',
    },
    {
      kind: 'para',
      text: 'Now the family that carries the CS doorstep on its back. The HYPERCUBE $Q_3$ is the graph whose vertices are the eight bit-strings of length three — 000, 001, 010, 011, 100, 101, 110, 111 — with an edge joining two strings exactly when they differ in EXACTLY one bit. Look at the register through one vertex\u2019s eyes: the vertex 000 can flip its last bit to reach 001, its middle bit to reach 010, its first bit to reach 100 — three neighbours, one per bit, and that is the whole degree story. Every vertex has exactly 3 neighbours (flip any one of your three bits), so $Q_3$ is 3-REGULAR: 8 vertices, and by the handshake lemma run backwards, $8 \\times 3 = 24$ degree-sum, so $24 \\div 2 = 12$ edges. The engine pinned all three numbers — 8 vertices, 12 edges, 3-regular with degree sum 24 — and Figure F5 draws the cube with every bit-string in place.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The hypercube Q₃ (and Q_d in general)',
      text: 'The HYPERCUBE $Q_d$ has as vertices the bit-strings of length $d$ — the count doubling with every bit, eight of them when $d = 3$ — with an edge joining two strings exactly when they differ in exactly one bit. Thus every vertex has degree $d$ (one neighbour per flippable bit), so $Q_d$ is $d$-REGULAR. For $d = 3$: 8 vertices, each of degree 3, degree sum $8 \\times 3 = 24$, hence $12$ edges by the handshake lemma. Thus $Q_3$ is the cube — eight corners, twelve edges — and the register is the CS doorstep: binary strings, one-bit differences, and the wiring diagram of a parallel processor.',
    },
    {
      kind: 'figure',
      caption: 'The hypercube Q₃ alone: the eight 3-bit strings as vertices — 000, 001, 010, 011, 100, 101, 110, 111 — with twelve edges joining strings that differ in exactly one bit, drawn as the cube (an outer face, an inner face, four connectors). The register read through 000: flip the last bit to reach 001, the middle bit to reach 010, the first bit to reach 100 — degree 3 at every vertex. The census: 8 vertices, 12 edges, 3-regular, degree sum 8 × 3 = 24 = 2 × 12 — the handshake lemma run backwards to COUNT the edges.',
      svg: dm601F5(
        'The hypercube Q3 alone: eight bit-string vertices and twelve edges joining strings that differ in exactly one bit',
        'Left panel: a cube drawing — an outer square with corners labelled 101, 111, 110 and 100, an inner square with corners labelled 001, 011, 010 and 000, and four connector edges joining corresponding corners. Green lines carry the twelve edges. Text notes that flipping any one bit lands on a neighbour, degree three at every vertex, and eight times three equals twenty-four equals two times twelve. Right panel: the two-coordinate register — vertices are the eight strings of three bits, edges join strings differing in exactly one bit, each vertex has three neighbours so the cube is 3-regular, degree sum twenty-four, badge reading eight vertices, twelve edges, 3-regular, and a note naming the CS doorstep. A strip beneath walks the count backwards: twenty-four ends halved by two per edge gives twelve edges.',
      ),
    },
    {
      kind: 'para',
      text: 'Why does a mathematics lesson for computer scientists spend a full figure on one named graph? Because $Q_3$ is not a curiosity — it is a WIRING DIAGRAM. Connect a processor to each bit-string and a wire to each edge, and you have the classic hypercube interconnection network: each processor talks to its $d$ neighbours, the distance between any two processors equals the number of bits their strings differ in — the Hamming distance, as the CS shelf names it in its Digital Logic and coding-theory registers — and the regular degree means no processor is a bottleneck by design. The same shape carries error-correcting codes: strings at Hamming distance 1 are confusable, so code-words are chosen far apart in exactly this graph. The general law scales the register honestly: every added dimension of $Q_d$ doubles the vertex count, every vertex keeps degree $d$, and the edge census is that product halved — one more wire per processor is the whole price of a dimension. That is the census mindset applied to architecture, and it is why the engine pinned the 8-and-12 arithmetic cold.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The complete bipartite graph K(m, n) — the two-camp wiring (the 6.3 preview)',
      text: 'The COMPLETE BIPARTITE GRAPH $K_{m,n}$ splits its vertices into two parts — $m$ in one camp, $n$ in the other — and joins EVERY cross pair, with no edge inside either camp. Thus $K_{m,n}$ carries $m \\times n$ edges, and every vertex in the $m$-camp has degree $n$, every vertex in the $n$-camp degree $m$. The pinned preview is $K_{3,3}$: two camps of three, $3 \\times 3 = 9$ edges, every vertex of degree 3, degree sum $18 = 2 \\times 9$. Thus the two-camp register is the natural home of assignment questions — which is exactly the theory lesson 6.3 owns (matchings and Hall\u2019s theorem); this lesson names the shape, counts its edges, and stops.',
    },
    {
      kind: 'figure',
      caption: 'K(3, 3) drawn: two camps of three vertices — a₁, a₂, a₃ on the left, b₁, b₂, b₃ on the right — with every cross pair joined and no edge inside a camp: 3 × 3 = 9 edges, every vertex degree 3, degree sum 18 = 2 × 9. The law in the side panel: K(m, n) carries m × n edges; the bipartite rule is the two-camp rule — all cross, none inside. The preview is priced honestly: the matching theory — which cross edges may be chosen so everyone is paired — is 6.3\u2019s to build.',
      svg: dm601F6(
        'The complete bipartite graph K(3, 3): two parts of three vertices with all nine cross edges drawn',
        'Left panel: two columns of three lettered vertex chips — a one, a two, a three on the left; b one, b two, b three on the right — with nine green lines joining every left vertex to every right vertex, none within a column. Labels read part X and part Y. Right panel: the complete bipartite law — parts of sizes m and n, every cross pair an edge, m times n edges; K of three and three has nine edges, every vertex degree three, degree sum eighteen equals two times nine; a badge reads six vertices, nine edges; a note hands the matching theory to lesson 6.3. A strip beneath states the two-camp rule.',
      ),
    },
    {
      kind: 'para',
      text: 'Register the bipartite idea now, because two later lessons stand on it. A graph is BIPARTITE when its vertices split into two camps with every edge running between camps and none within — the friendships-of-two-departments shape, the tasks-and-workers shape, the utilities shape. $K_{3,3}$ is the complete case: all possible cross edges, none inside. Two facts preview the theory honestly, both priced as names only. First, the cycles decide bipartiteness: a graph is bipartite exactly when it contains no odd cycle — $C_6$ is bipartite (alternate the camps around the ring), $C_3$ and $C_5$ are not — and lesson 6.3 proves it. Second, the matching question — may the edges be chosen so that every vertex in the smaller camp is paired, no two sharing? — is answered by Hall\u2019s theorem, which 6.3 owns and builds on bipartite registers like the pinned committee graph. This lesson\u2019s duty is only the vocabulary and the count: $K_{m,n}$ has $mn$ edges, and $K_{3,3}$ has 9.',
    },
    {
      kind: 'table',
      caption: 'The special-family census — every register engine-pinned, every row audited by the handshake lemma. Read the table as the exam register will: given a family name, produce the vertex count, the edge count, the degree census and the degree sum — and check the sum is twice the edges before trusting any of it.',
      head: ['the family', 'the register', 'vertices', 'edges', 'degrees', 'degree sum'],
      rows: [
        ['complete $K_n$', '$K_4$', '4', '6 = C(4, 2)', 'all 3', '12 = 2 × 6'],
        ['complete $K_n$', '$K_5$', '5', '10 = C(5, 2)', 'all 4', '20 = 2 × 10'],
        ['complete $K_n$', '$K_6$', '6', '15 = C(6, 2)', 'all 5', '30 = 2 × 15'],
        ['cycle $C_n$', '$C_6$', '6', '6', 'all 2', '12 = 2 × 6'],
        ['wheel $W_n$', '$W_5$ = hub + $C_4$', '5', '8 = 4 + 4', 'hub 4 · rim 3', '16 = 2 × 8'],
        ['hypercube $Q_d$', '$Q_3$', '8', '12', 'all 3 (3-regular)', '24 = 2 × 12'],
        ['bipartite $K_{m,n}$', '$K_{3,3}$', '6', '9 = 3 × 3', 'all 3', '18 = 2 × 9'],
      ],
    },
    {
      kind: 'para',
      text: 'Audit the table once through the lemma, because a law learned on seven registers is a law learned cold. $K_4$: four vertices of degree 3 — sum 12, edges 6. $K_5$: five of degree 4 — sum 20, edges 10. $K_6$: six of degree 5 — sum 30, edges 15. $C_6$: six of degree 2 — sum 12, edges 6. $W_5$: the hub\u2019s 4 plus four rim 3s — sum 16, edges 8. $Q_3$: eight of degree 3 — sum 24, edges 12. $K_{3,3}$: six of degree 3 — sum 18, edges 9. Seven rows, seven agreements, one reason: every edge contributes exactly 1 to each endpoint, so the sum is twice the edges — always. When the exam hands you a family, write its two census lines (degrees and edges) and let the lemma check them against each other; the seconds spent are the cheapest marks the register sells.',
    },
    /* -------------------------------------------------------------- */
    /* 4. DEGREE SEQUENCES AND SUBGRAPHS                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Degree Sequences and Subgraphs' },
    {
      kind: 'para',
      text: 'The five degrees of the friendship register, sorted into a list, form its DEGREE SEQUENCE: $2, 3, 3, 3, 3$. The sequence is the graph\u2019s SIGNATURE — a single line that records how connected every vertex is, sorted so that graphs can be compared at a glance. Signatures are the first thing an examiner reads and the first thing a database computes, because they compress a drawing into a list; and the handshake lemma\u2019s corollary is the first law they obey: a signature must carry an even number of odd entries, which is why the register\u2019s four odd degrees (four threes, one two) pass the parity test while a forged 2, 3, 3, 4 — three odd entries — fails it before any other question is asked.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Degree sequence',
      text: 'The DEGREE SEQUENCE of a graph is the list of its vertex degrees, sorted — usually nondecreasing. Thus the friendship register\u2019s sequence is $2, 3, 3, 3, 3$ (degrees 3, 3, 3, 2, 3, sorted); $K_5$\u2019s is $4, 4, 4, 4, 4$; $C_6$\u2019s is $2, 2, 2, 2, 2, 2$; $W_5$\u2019s is $3, 3, 3, 3, 4$; $Q_3$\u2019s is $3, 3, 3, 3, 3, 3, 3, 3$. Thus the sequence is the sorted degree census — one line per graph — and its first law is parity: the number of odd entries must be even, because the number of odd-degree vertices is.',
    },
    {
      kind: 'para',
      text: 'Price the signature\u2019s power honestly, and its limit. What the sequence DETERMINES: the vertex count (its length), the edge count (half its sum, by the lemma — the register\u2019s sequence sums to 14, so 7 edges), the parity census, the maximum and minimum degrees. What it does NOT determine: the graph itself. Two genuinely different graphs can share one sequence — the classic pair is $C_6$ against two disjoint triangles, both carrying the sequence $2, 2, 2, 2, 2, 2$, yet one connected and one split in two — and the business of telling graphs apart by invariants (the degree sequence being the weakest of seven) is exactly what lesson 6.2\u2019s isomorphism census owns. The honest register for this lesson: the sequence is a signature, not a fingerprint; it rules candidates out faster than any other tool, and it never rules a graph in on its own.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Subgraph',
      text: 'A graph $H = (V\u2032, E\u2032)$ is a SUBGRAPH of $G = (V, E)$ when $V\u2032 \\subseteq V$ and $E\u2032 \\subseteq E$, with every edge of $E\u2032$ carrying both its endpoints inside $V\u2032$. Thus a subgraph is any part of the graph that closes under its own edges: choose some vertices, choose some of the edges among them, and you have drawn a piece of $G$ — the friendship register\u2019s triangle on {A, B, C} is the subgraph with $V\u2032 = \\{A, B, C\\}$ and $E\u2032 = \\{AB, AC, BC\\}$. The extreme cases are honest: $G$ is a subgraph of itself, and the one-vertex subgraph is the smallest.',
    },
    {
      kind: 'para',
      text: 'Run the subgraph census on the friendship register, because the register was built to hold interesting pieces. The TRIANGLE: $V\u2032 = \\{A, B, C\\}$ with edges AB, AC, BC — all three pairs present, a $K_3$ living inside the friendship graph. The SQUARE: $V\u2032 = \\{A, B, D, E\\}$ with edges AB, BD, DE, AE — the four edges of the outer square in Figure F1\u2019s layout, a $C_4$; note honestly that the square runs A–B–D–E and not around any other four of the five vertices, because C–D is not an edge of the register — subgraph edges must be edges OF the graph, not edges the drawing wishes it had. The PATH from C to D: C–E–D, two edges through E. The single edge BD, the single vertex A, the empty edge set on all five vertices — every one a subgraph, because the definition only asks that the pieces belong. And the whole graph is a subgraph of itself, the census\u2019s honest extreme.',
    },
    {
      kind: 'example',
      title: 'Illustration — the subgraph census, read off the register',
      steps: [
        'Take the friendship register and test the triangle on {A, B, C}: the pairs AB, AC, BC all sit in the edge set — so the triangle is a subgraph, a K₃ inside G.',
        'Check the square on {A, B, D, E}: the pairs AB, BD, DE, AE are all edges — a 4-cycle C₄ around the outside of Figure F1\u2019s layout.',
        'Now, test the tempting square on {B, C, D, E} honestly: it needs BC, CD, DE, EB — but CD is not an edge of the register and neither is EB, so that square is NOT a subgraph, whatever the picture suggests.',
        'Take the path C–E–D: CE and DE are both edges — a length-2 path subgraph; and the single edge BD alone is a subgraph too.',
        'Hence the census: at least one triangle, one square, several paths, single edges and vertices — and the whole graph itself; every piece closes under its own edges.',
      ],
      answer: 'Subgraphs found: the triangle {A, B, C} (AB, AC, BC), the square {A, B, D, E} (AB, BD, DE, AE), the path C–E–D, the edge BD, single vertices, and G itself — while the square {B, C, D, E} fails, because CD and EB are not edges of the register.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census mindset — 1024 graphs on five vertices',
      text: 'How many simple graphs are there on five LABELLED vertices — the five friends, every friendship pattern possible? Count by the product machine chapter 1 banked: the candidate pairs are $\\binom{5}{2} = 10$, and each pair is either an edge or not — two independent choices, ten of them, so the census is $2 \\times 2 \\times \\cdots \\times 2$ with TEN factors: 2¹⁰ = 1024 labelled simple graphs on five vertices. The friendship register is one of the 1024; its seven refusals-and-choices sit in the same census. On three labelled vertices the same law gives $\\binom{3}{2} = 3$ pairs and $2 \\times 2 \\times 2 = 8$ graphs — small enough to list by hand, and the level-six exercise ladder walks all eight. The Combinatorics book owns this census craft — the labelled count is its product rule wearing graph clothes, and Cayley\u2019s tree-counting law waits in chapter 7 — priced here as a name, per the no-duplication contract.',
    },
    {
      kind: 'para',
      text: 'Place the census mindset on the chapter arc, because it is the habit that keeps the rest honest. To study graphs, first know how many there are and how they sort: 8 on three labelled vertices, 1024 on five, the families as the named landmarks inside the census, the handshake lemma and its corollary as the laws every member obeys. Lesson 6.2 asks the next natural question — when are two members of the census the SAME graph in different clothes? — and answers it with invariants, the degree sequence being the first one met here. The mindset is the discrete viewpoint of chapter 1 in its final form: list the population, pin the laws, name the landmarks, and only then study the individual. Section five now turns to the worlds this population serves.',
    },
    /* -------------------------------------------------------------- */
    /* 5. MODELS EVERYWHERE                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Models Everywhere' },
    {
      kind: 'para',
      text: 'What earns the vocabulary a whole chapter is the costume trick: the SAME two sets — vertices and edges — model five unrelated worlds, and every theorem of this chapter is automatically a theorem of all five. The model-making move is always the same two decisions: decide what a vertex IS, and decide what an edge MEANS. Once the decisions are made, the mathematics is bought wholesale: the handshake lemma holds in every costume, the families appear as landmarks in every world, and the questions the worlds ask — who connects to whom, what is the shortest route, what may be built first — all become graph questions. The friendship register of this lesson is the social costume on five vertices; the table below censuses five costumes at once, and the paragraphs after it walk each row with its own question named.',
    },
    {
      kind: 'table',
      caption: 'The model census — five worlds, one vocabulary. Read each row as the two model-decisions followed by the question the world asks; every later lesson of this chapter answers one of the questions listed here, and every one is a question about vertices and edges.',
      head: ['the model', 'vertices are …', 'edges are …', 'the question it asks'],
      rows: [
        ['social network', 'people', 'friendships, follows', 'who is in the room? who bridges two circles?'],
        ['road map', 'junctions, cities', 'roads, bridges', 'what is the shortest drive? — the 6.6 question'],
        ['the web graph', 'web pages', 'hyperlinks', 'which page matters most? — the ranking question'],
        ['dependency graph', 'modules, tasks', 'depends-on pairs', 'in what order may we build? — the scheduling question'],
        ['molecule', 'atoms', 'chemical bonds', 'is it the same substance? — the isomer question'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The model census as one drawn table: five worlds, five pairs of model-decisions, five questions. The social network row carries this lesson\u2019s own register — people A, B, C, D, E, friendships the 7 edges; the road map row carries the shortest-drive question that 6.6\u2019s Dijkstra will answer; the web row carries the ranking question; the dependency row carries the build-order question Operating Systems asks; the molecule row carries the isomer question Sylvester\u2019s chemistry wore in 1878. One vocabulary, every world — and the CS shelf named as the standing customer.',
      svg: dm601F8(
        'The model census: five worlds — social network, road map, web graph, dependency graph, molecule — each with its vertices, edges and question',
        'A drawn table with four columns — the model, the vertices, the edges, the question it asks — and five rows. Social network: people joined by friendships, asking who is in the room and who bridges circles. Road map: junctions joined by roads, asking what is the shortest drive, noted as the 6.6 question. The web graph: pages joined by hyperlinks, asking which page matters most. Dependency graph: modules and tasks joined by depends-on edges, asking in what order we may build. Molecule: atoms joined by chemical bonds, asking whether it is the same substance. A strip beneath states that one vocabulary serves every world and names the CS shelf — Data Structures, Algorithms, Operating Systems — as the standing customer.',
      ),
    },
    {
      kind: 'para',
      text: 'Walk the rows, because each one is a chapter of some shelf\u2019s book in miniature. The SOCIAL row: the friendship register itself — five people, seven friendships — and the questions are the connector questions: who bridges two circles (C, who joins {A, B} to {E}, is the friendship register\u2019s bridge), how tight is a cluster, how many handshakes does a rumour need. The ROAD row: junctions as vertices, roads as edges — and once weights ride the edges (kilometres, minutes), the shortest-drive question appears, which is exactly what 6.6\u2019s Dijkstra answers; Operations Research owns the algorithm formally, and this book meets it honestly. The WEB row: pages as vertices, hyperlinks as edges — a graph with billions of vertices whose central question, which page matters most, is answered by counting walks on the graph, the census idea at industrial scale. The DEPENDENCY row: software modules as vertices, depends-on pairs as edges — and the build-order question (may the modules be compiled so that every dependency is built first?) is the topological-sort question, the order-world machine from chapter 5\u2019s final lesson arriving in graph costume. The MOLECULE row: atoms as vertices, bonds as edges — the isomer question, same atoms different edges, is the question that first put graphs to work in chemistry, Sylvester\u2019s register of 1878.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The CS shelf is the standing customer',
      text: 'Name the buyers honestly, per the no-duplication contract. DATA STRUCTURES owns the storage craft — the graph as an abstract data type, adjacency lists and adjacency matrices, the two registers lesson 6.2 teaches. ALGORITHMS owns the walks — BFS and DFS, the traversals of 6.4, and the shortest-path machines that end at Dijkstra in 6.6. OPERATING SYSTEMS owns the scheduling — dependency graphs decide build order, resource-allocation graphs expose deadlock, and the parity and census habits of this lesson are the tools the OS questions assume. This book teaches the mathematics those shelves consume; they teach the engineering. Cross-referenced by name, never duplicated — the standing law of the whole library.',
    },
    {
      kind: 'para',
      text: 'One placement paragraph, because the model census is also a map of this book\u2019s shelves. Linear Algebra\u2019s adjacency matrices are the storage the web row needs — a billion-page graph is undrawable but its matrix multiplies — and lesson 6.2 borrows that matrix product to count walks, the cross-reference the positioning contract asks this chapter to make. Operations Research\u2019s network chapter owns Dijkstra and his algorithm formally; 6.6 meets him once, here in his own chapter, honestly. Digital Logic Design\u2019s combinational circuits are a bipartite world — inputs camp and gates camp — that 6.3\u2019s matching theory serves. Combinatorics owns the census questions — the 1024 count, and Cayley\u2019s tree law waiting in chapter 7. The vocabulary is this book\u2019s; the depths are each owner\u2019s; and the exam register below asks exactly the mathematics this lesson has taught.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'Graph theory is a heavyweight on the GATE CS register — few topics sell more marks per minute of preparation, because the questions reduce to laws this lesson has already pinned. The register\u2019s three favourite costumes, in order of frequency: handshake-lemma arithmetic (given edges, produce the degree sum, or the reverse); family edge counts (given a named family, produce the edge count from its law); and degree-sum parity (which census is possible, which sequence is forged). Every one of the three is answered by a law stated in a box in this lesson, and every distractor is imported from the wrong register — the degree sum offered where the edge count was asked, the vertex count offered where the edge count was asked, an impossible parity offered as a possible census. The callout below prices all three costumes with the engine\u2019s own numbers; the exercise ladder drills them at levels four and five.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) HANDSHAKE-LEMMA ARITHMETIC: a graph with 9 edges has degree sum $2 \\times 9 = 18$ — the distractors offer 9 (the edge count itself), 27 (edges + vertices, a forged census), 81 (the square of 9, imported from nowhere); the friendship register: 7 edges, sum 14 = 2 × 7; a 12-edge graph: sum 24 — which is also $Q_3$\u2019s degree sum, no coincidence, since $Q_3$ has 12 edges. (2) FAMILY EDGE COUNTS: $K_6$ has $\\binom{6}{2} = 6 \\times 5 \\div 2 = 15$ edges — the distractors offer 30 (the degree sum, six vertices times five), 36 (six times six, a matrix size), 12 ($Q_3$\u2019s census), 6 ($C_6$\u2019s census); $W_5$ = hub + $C_4$ has 5 vertices and 8 edges (4 rim + 4 spokes) — the distractor 10 imports $K_5$\u2019s census; $K_{3,3}$ has 9. (3) PARITY: the number of odd-degree vertices is even — so a degree sequence with three odd entries (1, 1, 1) is impossible on its face, while the friendship register\u2019s 2, 3, 3, 3, 3 (four odd: A, B, C, E) is honest. Check parity first, count pairs second, and both marks are banked.',
    },
    {
      kind: 'para',
      text: 'Name the chapter arc, because the exam\u2019s last costume is always the placement question — which lesson owns which machine — and this lesson is the gate to all of them. Lesson 6.2 takes the vocabulary and asks the storage questions: adjacency matrices and adjacency lists, and isomorphism — when are two graphs the same object in different drawings — with the friendship register\u2019s own matrix as the pinned example and Linear Algebra\u2019s product cross-referenced for the walk-counting. Lesson 6.3 takes the bipartite preview of this lesson and builds the assignment theory: matchings, Hall\u2019s theorem, the committee-to-jobs wiring. Lesson 6.4 takes connectivity and the two great walk questions — Euler (every edge once) and Hamilton (every vertex once) — and owns the Königsberg story this lesson promised to 1736. Lesson 6.5 takes drawing itself seriously: planarity, Euler\u2019s formula $V − E + F = 2$, and the colouring questions. Lesson 6.6 meets Dijkstra and answers the road-map row\u2019s shortest-drive question. Five lessons, five machines — and every one of them speaks the vocabulary this lesson taught: vertex, edge, degree, family, subgraph, handshake.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 0, 4, 1, 2]                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the vocabulary, censused',
      items: [
        {
          q: 'The pinned friendship graph has vertex set V = {A, B, C, D, E}. How many edges does its edge set carry, and which are they?',
          options: [
            '7 — the edges AB, AC, BC, BD, CE, DE, AE',
            '5 — one edge per vertex',
            '10 — every pair of the five friends joined',
            '14 — the degree sum of the register',
            '6 — the same count as the cycle C₆',
          ],
          answer: 0,
          explain: 'The engine pinned the register cold: five friends, seven friendships — AB, AC, BC, BD, CE, DE, AE — so option (a) is the census. Option (b) confuses vertices with edges: vertex count 5, edge count 7, different registers. Option (c) is K₅\u2019s census — C(5, 2) = 10, the complete graph where every pair is friends; the register refuses CD, BE and AD. Option (d) imports the degree sum 14, which the handshake lemma forces to equal 2 × 7 — twice the edges, not the edges. Option (e) imports C₆\u2019s 6 edges from the family census; the register carries one more.',
        },
        {
          q: 'The degree of D in the friendship graph — with the witnesses that earn it — is:',
          options: [
            'deg(D) = 2 — the edges BD and DE touch D, and no other edge does',
            'deg(D) = 3 — D sits in friendships with A, B and E',
            'deg(D) = 4 — D touches every other vertex',
            'deg(D) = 1 — only the edge BD touches D',
            'deg(D) = 0 — D is isolated, the register\u2019s null corner',
          ],
          answer: 0,
          explain: 'Scan the edge list AB, AC, BC, BD, CE, DE, AE for the pairs containing D: exactly BD and DE — so deg(D) = 2, the register\u2019s only even degree: option (a). Option (b) hands D the degree that A, B, C and E each carry (3), the census D alone misses. Option (c) would make D a hub of degree 4 — that is W₅\u2019s hub, a different family. Option (d) forgets the edge DE. Option (e) is the null graph\u2019s register — five vertices, 0 edges — not this graph, where D has two friendships.',
        },
        {
          q: 'How many vertices of the friendship graph carry ODD degree — and which vertices are they?',
          options: [
            'none — every degree is even',
            'exactly two — the corollary demands the odds pair off, so two is the only honest count',
            'exactly three — A, B and C',
            'exactly five — every vertex of the register',
            'exactly four — A, B, C and E; D alone is even, at degree 2',
          ],
          answer: 4,
          explain: 'The degrees read A 3, B 3, C 3, D 2, E 3 — four odd (A, B, C, E) and one even (D): option (e). Option (a) describes a census of all-even degrees — K₅\u2019s 4, 4, 4, 4, 4 or the null graph\u2019s five 0s — not this register. Option (b) states the corollary\u2019s floor (the count is even) but hands the wrong number: here the count is 4. Option (c) is impossible on its face — an odd number of odd-degree vertices violates the corollary, the parity trap. Option (d) would need D odd too, but D carries only the two edges BD and DE — degree 2, even.',
        },
        {
          q: 'The complete graph K₅ — its vertex count, edge count and degree census — is:',
          options: [
            '5 vertices, 5 edges, every degree 2',
            '5 vertices, 10 edges, every degree 4',
            '5 vertices, 10 edges, every degree 5',
            '5 vertices, 15 edges, every degree 3',
            '10 vertices, 5 edges, every degree 1',
          ],
          answer: 1,
          explain: 'K₅ joins every pair of its five vertices: C(5, 2) = 5 × 4 ÷ 2 = 10 edges, and each vertex touches the other four — degree 4: option (b). Option (a) is C₅\u2019s census (5 edges around a ring, degree 2). Option (c) pairs the right edge count with a forged degree: no simple graph on 5 vertices has degree 5 — only four partners exist. Option (d) imports K₆\u2019s 15 edges (C(6, 2)) into the five-vertex register. Option (e) inverts the registers — 10 is the edge count here, not a vertex count; the handshake lemma audits (b) at once: 5 × 4 = 20 = 2 × 10.',
        },
        {
          q: 'The wheel W₅ and the hypercube Q₃ — which census is honest for the pair?',
          options: [
            'W₅: 5 vertices, 10 edges; Q₃: 8 vertices, 12 edges',
            'W₅: 6 vertices, 8 edges; Q₃: 8 vertices, 8 edges',
            'W₅: 5 vertices, 8 edges; Q₃: 8 vertices, 12 edges, 3-regular',
            'W₅: 4 vertices, 8 edges; Q₃: 12 vertices, 8 edges',
            'W₅: 5 vertices, 7 edges; Q₃: 8 vertices, 9 edges',
          ],
          answer: 2,
          explain: 'W₅ is a hub joined to every vertex of C₄: 5 vertices and 4 rim edges + 4 spokes = 8 edges; Q₃ has the eight 3-bit strings as vertices, each joined to the three strings one flip away — 12 edges, 3-regular, degree sum 24 = 2 × 12: option (c). Option (a) hands W₅ the 10 edges of K₅ — the complete graph, not the wheel. Option (b) counts 6 vertices for hub + C₄ (which has 5) and shrinks Q₃ to a bare octagon\u2019s 8 edges. Option (d) swaps the two registers\u2019 numbers into each other\u2019s slots. Option (e) lands on the friendship register\u2019s 7 edges and K₃,₃\u2019s 9 — both imported from the wrong families.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Vocabulary Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the definition of a simple graph G = (V, E), then write out V and E for the pinned friendship register and give the vertex and edge counts.',
            solution: [
              'Recall the definition: a simple graph is an ordered pair G = (V, E) — a finite nonempty vertex set V, and an edge set E of two-element subsets of V, at most one per pair, none from a vertex to itself.',
              'Take the register: V = {A, B, C, D, E} — the five friends — so the vertex count is 5.',
              'Check the friendships one pair at a time: AB, AC, BC, BD, CE, DE, AE are in; CD, BE, AD are not — so E = {AB, AC, BC, BD, CE, DE, AE}.',
              'Count: the edge set carries 7 edges of the C(5, 2) = 10 available pairs — three pairs refused.',
            ],
            answer: 'A simple graph is G = (V, E) with V a finite nonempty set and E a set of two-element subsets; the friendship register has V = {A, B, C, D, E} (5 vertices) and E = {AB, AC, BC, BD, CE, DE, AE} (7 edges).',
          },
          {
            q: 'Read the friendship drawing: list the edges touching each vertex, give every degree, and sort the degrees into the register\u2019s degree sequence.',
            solution: [
              'Split the edge list by vertex: A touches AB, AC, AE; B touches AB, BC, BD; C touches AC, BC, CE; D touches BD, DE; E touches CE, DE, AE.',
              'Count each list: deg(A) = 3, deg(B) = 3, deg(C) = 3, deg(D) = 2, deg(E) = 3.',
              'Check the handshake lemma as you go: 3 + 3 + 3 + 2 + 3 = 14 = 2 × 7 — the sum is twice the edge count.',
              'Now, sort nondecreasing: 2, 3, 3, 3, 3 — the register\u2019s degree sequence.',
            ],
            answer: 'Degrees A 3, B 3, C 3, D 2, E 3; the sorted degree sequence is 2, 3, 3, 3, 3; the degree sum 14 = 2 × 7 audits the census.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Verify the handshake lemma on the friendship graph twice: once vertex by vertex (sum the degrees), once edge by edge (each edge contributing 1 to each endpoint) — and confirm both routes reach 14 = 2 × 7.',
            solution: [
              'Take the vertex route: the degrees are 3, 3, 3, 2, 3, so the sum is 3 + 3 + 3 + 2 + 3 = 14.',
              'Take the edge route: each of the 7 edges contributes exactly 1 to each of its two endpoints — 2 per edge, 7 × 2 = 14.',
              'Check the agreement: 14 = 14, and both equal 2 × 7 — the two groupings count the same pile of 14 edge-ends.',
              'Conclude the lemma\u2019s statement: the degree sum is twice the edge count, in this register and in every graph — the proof used only that an undirected edge has two endpoints.',
            ],
            answer: 'Both routes reach 14: vertex by vertex 3 + 3 + 3 + 2 + 3 = 14, edge by edge 7 × 2 = 14 — the handshake lemma $\\sum \\deg(v) = 2|E|$ verified, 14 = 2 × 7.',
          },
          {
            q: 'Count the edges of K₄, K₅ and K₆ by the C(n, 2) law, and state the extremal claim the law proves about simple graphs on 6 vertices.',
            solution: [
              'Recall the law: the complete graph Kₙ joins every pair of its n vertices, so its edge count is C(n, 2) = n(n − 1) ÷ 2.',
              'Run it: C(4, 2) = 4 × 3 ÷ 2 = 6 edges for K₄; C(5, 2) = 5 × 4 ÷ 2 = 10 for K₅; C(6, 2) = 6 × 5 ÷ 2 = 15 for K₆.',
              'Check one by the lemma: K₆ has six vertices of degree 5, sum 30 = 2 × 15 ✓ — the census audits its own count.',
              'Now, state the extremal claim: every edge needs two distinct endpoints, and 6 vertices offer only C(6, 2) = 15 pairs — so no simple graph on 6 vertices can carry more than 15 edges, and K₆ is the unique graph that spends them all.',
            ],
            answer: 'K₄ has 6, K₅ has 10, K₆ has 15 edges — each by C(n, 2) = n(n − 1) ÷ 2 — and no simple graph on 6 vertices can exceed 15 edges, because an edge needs two distinct endpoints and only 15 pairs exist to spend; K₆ is the extremal witness.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Run the subgraph census on the friendship register: exhibit the triangle on {A, B, C}, exhibit the square, and explain honestly why the square runs A–B–D–E and not around {B, C, D, E}.',
            solution: [
              'Take the triangle: the pairs AB, AC, BC are all in E = {AB, AC, BC, BD, CE, DE, AE} — so {A, B, C} with those three edges is a subgraph, a K₃.',
              'Check the square A–B–D–E: the pairs AB, BD, DE, AE are all edges — a 4-cycle C₄ around Figure F1\u2019s outside.',
              'Now, test the tempting square on {B, C, D, E}: it needs BC, CD, DE, EB — but CD is not an edge of the register, and neither is EB.',
              'So, that square fails the definition: a subgraph\u2019s edges must be edges of G, chosen from the edge set, not drawn by wish.',
              'Hence the census: one triangle, one square (A–B–D–E), plus paths such as C–E–D, single edges, single vertices — and G itself.',
            ],
            answer: 'The triangle {A, B, C} (edges AB, AC, BC) and the square {A, B, D, E} (edges AB, BD, DE, AE) are subgraphs; the square {B, C, D, E} is NOT — CD and EB are not edges of the register, so the honest 4-cycle runs A–B–D–E.',
          },
          {
            q: 'A new register: the 6-cycle P–Q–R–S–T–U with the single chord P–S added. Compute all six degrees, verify the handshake lemma, give the degree sequence, and run the odd-vertex census.',
            solution: [
              'Split the edges: the cycle contributes PQ, QR, RS, ST, TU, UP (6 edges) and the chord contributes PS (1 edge) — 7 edges in all.',
              'Take the degrees: P touches Q, U and the chord S — degree 3; Q touches P, R — 2; R touches Q, S — 2; S touches R, T and the chord P — 3; T touches S, U — 2; U touches T, P — 2.',
              'Check the lemma: 3 + 2 + 2 + 3 + 2 + 2 = 14 = 2 × 7 ✓.',
              'Now, sort: the degree sequence is 2, 2, 2, 2, 3, 3.',
              'Hence the odd census: P and S are odd — exactly two, an even count, as the corollary demands; the chord lifted both of its endpoints from 2 to 3.',
            ],
            answer: 'Degrees P 3, Q 2, R 2, S 3, T 2, U 2; sum 14 = 2 × 7 — the lemma verified; degree sequence 2, 2, 2, 2, 3, 3; odd vertices P and S, an even count of two.',
            figures: [
              {
                caption: 'Solved on the figure: the new 6-vertex register — the cycle P–Q–R–S–T–U plus the chord P–S — with all six degrees labelled, the ledger 14 = 2 × 7, the two odd vertices P and S marked, and the sequence 2, 2, 2, 2, 3, 3.',
                svg: dm601S1(),
              },
            ],
          },
          {
            q: 'The wheel W₅ — a hub joined to every vertex of C₄. Compute the degree of the hub and of each rim vertex, verify the handshake lemma, and give the degree sequence.',
            solution: [
              'Split the register: the rim is the 4-cycle (4 edges) and the hub carries 4 spokes — 4 + 4 = 8 edges on 5 vertices.',
              'Take the hub: it is joined to every rim vertex — degree 4.',
              'Take a rim vertex: two rim neighbours plus its spoke — degree 3, and the same holds at all four rim positions.',
              'Check the lemma: 4 + 3 + 3 + 3 + 3 = 16 = 2 × 8 ✓.',
              'So, sorted nondecreasing: the degree sequence is 3, 3, 3, 3, 4 — two odd entries? No: four odd (the rim 3s) plus the even hub 4 — an even number of odd degrees, as the corollary demands.',
            ],
            answer: 'W₅: hub degree 4, each rim vertex degree 3; degree sum 16 = 2 × 8 — the lemma verified; degree sequence 3, 3, 3, 3, 4 (four odd degrees, an even count).',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). A simple graph has 12 edges. The sum of the degrees of all its vertices is: (a) 12 (b) 18 (c) 24 (d) 144 (e) 6. Choose, and refute the four you reject.',
            solution: [
              'Take the lemma: every edge contributes exactly 1 to each of its two endpoints, so the degree sum is twice the edge count.',
              'Run the arithmetic: 2 × 12 = 24 — option (c).',
              'Refute (a): 12 is the edge count itself, the register the question already gave.',
              'Refute (b): 18 is the 9-edge census (2 × 9) imported from a different edge count.',
              'Hence the rest: (d) squares the edge count — 144 is a matrix size, not a degree sum; (e) halves instead of doubles — the reverse conversion (12 would be the edge count of a graph with degree sum 24, which is exactly Q₃\u2019s census: 24 = 2 × 12).',
            ],
            answer: '(c) 24 — by the handshake lemma $\\sum \\deg(v) = 2|E| = 2 \\times 12$; (a) repeats the edge count, (b) imports the 9-edge census, (d) squares the count, (e) halves it — the reverse conversion.',
          },
          {
            q: 'Exam-style (GATE CS register). The number of edges in the complete graph K₆ is: (a) 6 (b) 12 (c) 15 (d) 30 (e) 36. Choose, and refute the four you reject.',
            solution: [
              'Take the law: K₆ joins every pair of its 6 vertices, one edge per pair — C(6, 2) = 6 × 5 ÷ 2.',
              'Run the halving: 30 ÷ 2 = 15 — option (c); the halving is the handshake lemma in disguise (each pair counted from both ends).',
              'Refute (a): 6 is C₆\u2019s edge count, imported from the cycle family.',
              'Refute (b): 12 is Q₃\u2019s census — the 3-regular cube on 8 vertices.',
              'Hence the rest: (d) 30 is the DEGREE SUM of K₆ (six vertices × degree 5) — the lemma\u2019s other register; (e) 36 is 6 × 6, the size of a 6-by-6 adjacency matrix, not a pair count.',
            ],
            answer: '(c) 15 — C(6, 2) = 6 × 5 ÷ 2 = 15 edges; (a) is C₆\u2019s count, (b) is Q₃\u2019s, (d) 30 is the degree sum 6 × 5, (e) 36 is the adjacency matrix\u2019s cell count — the wrong census imported three different ways.',
          },
          {
            q: 'Exam-style (GATE CS register). Which of these degree sequences CANNOT belong to any simple graph? (a) 2, 3, 3, 3, 3 (b) 1, 1, 2, 2 (c) 1, 1, 1, 1 (d) 1, 1, 1 (e) 3, 3, 3, 3. Choose, and refute the four you reject.',
            solution: [
              'Take the parity test first: a graph must carry an EVEN number of odd-degree vertices, by the corollary to the handshake lemma.',
              'Count odd entries: (a) has four (the four 3s), (b) has two (the two 1s), (c) has four, (d) has THREE, (e) has zero.',
              'So, (d) fails parity outright — three odd degrees is impossible in any graph — option (d).',
              'Refute by exhibiting graphs: (a) is the friendship register itself, 2, 3, 3, 3, 3; (b) is the path on four vertices; (c) is two disjoint edges.',
              'Hence (e): 3, 3, 3, 3 is K₄ — the tetrahedron register, four vertices all mutually joined, degree 3 each, sum 12 = 2 × 6 ✓.',
            ],
            answer: '(d) 1, 1, 1 — three odd entries violates the odd-vertex corollary; (a) is the friendship register, (b) the path P₄, (c) two disjoint edges, (e) K₄ — all honest, all with an even number of odd degrees.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). The hypercube Q₃ — its vertex count, edge count, regularity and degree sum, with the register that earns each number:',
            solution: [
              'Take the vertices: the 8 bit-strings of length 3 — 000 to 111 — so 8 vertices.',
              'Take the edges: two strings joined exactly when they differ in one bit — each vertex flips any of its 3 bits, so each has 3 neighbours: 3-regular.',
              'Run the lemma backwards: degree sum 8 × 3 = 24, and each edge owns exactly 2 ends — 24 ÷ 2 = 12 edges.',
              'Check the census against the drawing: the cube — 8 corners, 12 edges, 3 edges meeting at every corner ✓.',
              'Conclude the audit: 24 = 2 × 12 ✓ — the lemma certifies the census, and the CS doorstep (Hamming distance 1 wiring) is the costume.',
            ],
            answer: 'Q₃: 8 vertices (the 3-bit strings), 12 edges (pairs differing in exactly one bit), 3-regular (one neighbour per flippable bit), degree sum 8 × 3 = 24 = 2 × 12 — engine-pinned and lemma-audited.',
          },
          {
            q: 'The classic party question (GATE register): prove that the number of people who shake hands an odd number of times is always even, and run the proof on the friendship register as a party of five.',
            solution: [
              'Model the party: people are vertices, handshakes are edges — a handshake is mutual, so the undirected graph is the honest register.',
              'Take the lemma: every handshake has two participants, so the sum of all handshake counts is twice the number of handshakes — an even number.',
              'Split the sum: the even counters contribute an even total, so the odd counters must contribute an even total too.',
              'Now, count: a sum of odd numbers is even only when the odd numbers pair up — so the NUMBER of odd counters is even, in any party whatever.',
              'Run it on the register: five people, the 7 edges as handshakes, the counts 3, 3, 3, 2, 3 — four odd counters (A, B, C, E), and four is even, as the theorem demanded.',
            ],
            answer: 'The odd-shakers are always even in number: handshake counts are degrees, the degree sum is 2 × (number of handshakes) — even — so the odd degrees pair off; on the friendship party the counts 3, 3, 3, 2, 3 give exactly four odd counters, A, B, C and E.',
            figures: [
              {
                caption: 'Solved on the figure: the party question walked on the friendship register — five people, seven handshakes, the counts 3, 3, 3, 2, 3, the four odd counters A, B, C, E marked, and the ledger 14 = 2 × 7 behind the verdict.',
                svg: dm601S3(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). What is the largest number of edges a simple graph on 6 vertices can carry, which named graph attains it, and what does the handshake lemma say about a 6-vertex graph in which every vertex has degree 5?',
            solution: [
              'Take the ceiling: every edge needs two distinct endpoints, and 6 vertices offer C(6, 2) = 6 × 5 ÷ 2 = 15 pairs — so at most 15 edges.',
              'Exhibit the witness: K₆, the complete graph that joins every pair — 15 edges, the extremal graph.',
              'Run the degree census of K₆: every vertex touches the other five — degree 5 each, all six vertices.',
              'Check by the lemma: sum 6 × 5 = 30 = 2 × 15 ✓ — the degree sum certifies the edge count.',
              'Conclude the converse reading: a 6-vertex graph with every degree 5 has degree sum 30, hence 30 ÷ 2 = 15 edges — it must BE the extremal graph, K₆: the census pins the shape, not just the count.',
            ],
            answer: 'At most 15 edges (C(6, 2) = 6 × 5 ÷ 2); K₆ attains the bound; and a 6-vertex graph with every vertex of degree 5 has degree sum 30 = 2 × 15, so it carries all 15 possible edges — it is K₆ itself, the extremal witness.',
            figures: [
              {
                caption: 'Solved on the figure: the K₆ edge count walked — six vertices on a ring with all 15 pairs joined, the halving argument 6 × 5 = 30 endpoint-pairs ÷ 2 = 15 edges, and the lemma\u2019s audit 30 = 2 × 15.',
                svg: dm601S2(),
              },
            ],
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the odd-vertex corollary from the handshake lemma: in any graph, the number of odd-degree vertices is even. Structure the proof exactly as the corollary needs — split, check parity, conclude.',
            solution: [
              'Set up the split: let $O$ be the set of odd-degree vertices and $E\\!v$ the set of even-degree vertices; then $\\sum_{v} \\deg(v) = \\sum_{v \\in E\\!v} \\deg(v) + \\sum_{v \\in O} \\deg(v)$.',
              'Take the even part: a sum of even numbers is even — $\\sum_{v \\in E\\!v} \\deg(v)$ is even.',
              'Take the whole: by the handshake lemma $\\sum_{v} \\deg(v) = 2|E|$, which is even.',
              'Now, subtract: even minus even is even, so $\\sum_{v \\in O} \\deg(v)$ is even.',
              'Conclude by parity of odd summands: a sum of $k$ odd numbers has the parity of $k$ — odd when $k$ is odd, even when $k$ is even — so an even total forces $k$ even: $|O|$ is even, in every graph.',
            ],
            answer: 'Splitting the degree sum into even-degree and odd-degree parts: the even part is even, the whole is $2|E|$ (even) by the handshake lemma, so the odd part is even — and a sum of odd numbers is even only when they number an even count; hence every graph has an even number of odd-degree vertices.',
          },
          {
            q: 'Count the labelled simple graphs on n = 3 vertices honestly — all eight of them — and name the general law the count exhibits.',
            solution: [
              'Take the ground: V = {1, 2, 3}; the candidate pairs are C(3, 2) = 3 — namely 12, 13, 23.',
              'Split the count: each candidate pair is independently an edge or not — 2 choices for 12, 2 for 13, 2 for 23, so $2 \\times 2 \\times 2 = 8$ labelled graphs.',
              'List them by edge count: the null graph (0 edges); three single-edge graphs (12 alone; 13 alone; 23 alone); three two-edge paths (12 and 13; 12 and 23; 13 and 23); and the triangle 12, 13, 23 — 1 + 3 + 3 + 1 = 8.',
              'Check the census against the friendship register\u2019s world: on 5 vertices the same law gives C(5, 2) = 10 pairs and 2¹⁰ = 1024 labelled graphs — the friendship register is one of them.',
              'Hence the general law: on n labelled vertices there are 2 to the power C(n, 2) simple graphs — two independent choices per candidate pair, the product rule of Combinatorics wearing graph clothes.',
            ],
            answer: 'On 3 labelled vertices: C(3, 2) = 3 candidate pairs, each in or out, so 2 × 2 × 2 = 8 graphs — the null graph, three single-edge graphs, three two-edge paths, and the triangle; the general law is 2 to the power C(n, 2) labelled simple graphs (10 pairs → 2¹⁰ = 1024 on five vertices).',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The graph',
      latex: 'G = (V, E), \\qquad E \\subseteq \\big\\{ \\{u, v\\} : u, v \\in V,\\ u \\neq v \\big\\}',
      note: 'A graph is a vertex set plus an edge set of two-element subsets — membership the entire object. The pinned friendship register: V = {A, B, C, D, E}, E = {AB, AC, BC, BD, CE, DE, AE} — 5 vertices, 7 edges, drawn as dots and lines that merely exhibit the two lists.',
    },
    {
      kind: 'formula',
      name: 'The handshake lemma (the degree-sum formula)',
      latex: '\\sum_{v \\in V} \\deg(v) = 2\\,|E|',
      note: 'Every undirected edge contributes exactly 1 to each of its two endpoints, so the degree sum is twice the edge count — always even, whatever the graph. On the friendship register: 3 + 3 + 3 + 2 + 3 = 14 = 2 × 7. The proof is the double count: one pile of edge-ends, grouped by vertex and by edge.',
    },
    {
      kind: 'formula',
      name: 'The odd-vertex corollary',
      latex: '\\big| \\{ v \\in V : \\deg(v) \\text{ is odd} \\} \\equiv 0 \\pmod{2}',
      note: 'The number of odd-degree vertices is even — 0, 2, 4, 6, … — never 1 or 3, because the degree sum is even and the even-degree part contributes even. The friendship register witnesses four odd vertices: A, B, C, E (D alone even, at 2). The party costume: the number of people shaking hands an odd number of times is even.',
    },
    {
      kind: 'formula',
      name: 'The complete-graph law',
      latex: '|E(K_n)| = \\binom{n}{2} = \\frac{n(n-1)}{2}',
      note: 'One edge per pair of distinct vertices: K₄ has 6, K₅ has 10, K₆ has 15. The extremal reading: no simple graph on n vertices exceeds C(n, 2) edges — an edge needs two distinct endpoints, and Kₙ is the unique graph that spends every pair. The friendship register spends 7 of the 10 pairs available on five vertices.',
    },
    {
      kind: 'formula',
      name: 'The family edge census',
      latex: '|E(C_n)| = n, \\qquad |E(W_n)| = 2(n-1), \\qquad |E(K_{m,n})| = mn',
      note: 'The cycle C₆: 6 edges, every degree 2. The wheel W₅ = hub + C₄: 2 × 4 = 8 edges, hub degree 4, rim degree 3, sum 16 = 2 × 8. The complete bipartite K₃,₃: 3 × 3 = 9 edges, every degree 3, sum 18 = 2 × 9 — the 6.3 preview. And the hypercube Q₃: 8 vertices, 12 edges, 3-regular, degree sum 24 = 2 × 12, counted backwards by the lemma.',
    },
    {
      kind: 'formula',
      name: 'The labelled-graph census',
      latex: 'N(n) = \\underbrace{2 \\times 2 \\times \\cdots \\times 2}_{\\binom{n}{2} \\text{ factors}}',
      note: 'On n labelled vertices, each of the C(n, 2) candidate pairs is independently an edge or not: N(3) = 2 × 2 × 2 = 8 graphs, N(5) = 1024 labelled simple graphs — the friendship register one of the 1024. The Combinatorics book owns the census craft; Cayley\u2019s tree-counting law waits in chapter 7.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'graph', def: 'An ordered pair G = (V, E): a finite nonempty vertex set V and an edge set E of two-element subsets of V. The friendship register: V = {A, B, C, D, E}, E = {AB, AC, BC, BD, CE, DE, AE} — 5 vertices, 7 edges. Membership is the entire object; drawings merely exhibit it.' },
        { term: 'vertex', def: 'A point of the graph — an element of V. Vertices are the objects being connected: people, junctions, pages, modules, atoms, bit-strings. The degree of a vertex counts its edge-ends; a vertex of degree 0 is isolated, the null graph\u2019s whole population.' },
        { term: 'edge', def: 'A two-element subset {u, v} of V — an unordered pair, because the connection runs both ways. Seven of the ten pairs on the friendship register\u2019s five vertices are edges; three (CD, BE, AD) are refused. Every edge contributes exactly 1 to each endpoint\u2019s degree — the fact the handshake lemma is made of.' },
        { term: 'degree', def: 'The number of edge-ends at a vertex, written deg(v): the friendship register reads A 3, B 3, C 3, D 2, E 3. In a simple graph the degree equals the neighbour count; in a multigraph a loop pays 2 at its own vertex. The sum of all degrees is twice the edge count — the handshake lemma.' },
        { term: 'the handshake lemma', def: 'For every graph: sum of degrees = 2 × edges. Proof: each undirected edge contributes exactly 1 to each of its two endpoints, so each edge adds exactly 2 to the degree sum. On the friendship register: 14 = 2 × 7. The double-counting craft behind it belongs to Combinatorics; the party costume says every handshake has two participants.' },
        { term: 'degree sequence', def: 'The sorted list of a graph\u2019s degrees: the friendship register\u2019s is 2, 3, 3, 3, 3; K₅\u2019s is 4, 4, 4, 4, 4; C₆\u2019s is 2, 2, 2, 2, 2, 2; W₅\u2019s is 3, 3, 3, 3, 4; Q₃\u2019s is eight 3s. A signature, not a fingerprint: different graphs can share one sequence — 6.2\u2019s isomorphism story.' },
        { term: 'simple graph', def: 'A graph with no loops and no parallel edges: each pair of distinct vertices carries at most one edge. The standing default of this book — the friendship register is simple. The null graph (5 vertices, 0 edges, every degree 0) and the trivial graph (1 vertex) are its honest degenerate registers.' },
        { term: 'multigraph', def: 'A graph with parallel edges (two or more edges joining the same pair) and loops (an edge from a vertex to itself) allowed. A loop pays 2 to its vertex\u2019s degree, and the handshake lemma survives: sum = 2 × total edges still. Königsberg\u2019s seven bridges are the classic multigraph — 6.4 owns the story.' },
        { term: 'subgraph', def: 'H = (V′, E′) with V′ ⊆ V and E′ ⊆ E, every edge of E′ carrying both ends in V′ — any part of the graph that closes under its own edges. The friendship register\u2019s census: the triangle {A, B, C}, the square {A, B, D, E} (AB, BD, DE, AE), the path C–E–D, and G itself.' },
        { term: 'the special families', def: 'The named recurring shapes: complete Kₙ (every pair joined — K₄ 6, K₅ 10, K₆ 15 edges by C(n, 2)); cycle Cₙ (ring, every degree 2 — C₆ the register); wheel Wₙ (hub + Cₙ₋₁ — W₅: 5 vertices, 8 edges); hypercube Q₃ (8 bit-string vertices, 12 edges, 3-regular, degree sum 24); complete bipartite K₃,₃ (two camps of three, 9 edges — the 6.3 preview).' },
        { term: 'k-regular graph', def: 'A graph in which every vertex has the same degree k. C₆ is 2-regular, K₅ is 4-regular, Q₃ is 3-regular — the CS doorstep shape, one neighbour per bit. Regularity makes the handshake lemma a one-liner: degree sum = (vertex count) × k, so edges = (vertex count) × k ÷ 2 — Q₃: 8 × 3 ÷ 2 = 12.' },
        { term: 'the census mindset', def: 'Know the population before the individual: on n labelled vertices there are two-to-the-C(n, 2) simple graphs — 8 on three vertices, 1024 on five — each candidate pair independently in or out, the product rule of Combinatorics wearing graph clothes. The families are the named landmarks inside the census; the laws (handshake, parity) hold on every member.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one defined the object: a graph is a vertex set with an edge set of two-element subsets — the friendship register pinned as V = {A, B, C, D, E}, E = {AB, AC, BC, BD, CE, DE, AE} — with the simple-versus-multigraph register priced, the null and trivial cases named honestly, and Euler\u2019s 1736 seed and Sylvester\u2019s 1878 word placed in the history. Section two measured and proved: degrees A 3, B 3, C 3, D 2, E 3; the handshake lemma — every edge contributes exactly 1 to each endpoint, so the sum is 14 = 2 × 7 — proved by double count; and the odd-vertex corollary, witnessed by exactly four odd vertices, A, B, C, E, with the party question answered in its costume. Section three censused the families: K₄ 6, K₅ 10, K₆ 15 by the C(n, 2) law; C₆ with 6 edges all degree 2; W₅ the hub-plus-C₄ register with 5 vertices and 8 edges; Q₃ with 8 vertices, 12 edges, 3-regular and degree sum 24; K₃,₃ with 9 — every row lemma-audited. Section four took signatures and pieces: the degree sequence 2, 3, 3, 3, 3, the subgraph census with the triangle and the square A–B–D–E, and the census mindset\u2019s 1024 labelled graphs on five vertices. Section five changed costumes: five model worlds, one table, the CS shelf named as the customer. Section six read the exam: three costumes, every number engine-pinned, and the chapter arc named from 6.2\u2019s representations to 6.6\u2019s Dijkstra. The vocabulary is yours; the first law is proved; the families are counted. Lesson 6.2 stores the graph — matrices and lists — and asks which two drawings are the same object; everything it builds stands on the words this lesson taught you to use cold.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm-ch06 graph hues per the master plan; consts    */
/* named dm602c / f602 — the cross-seat collision law)                  */
/* ------------------------------------------------------------------ */
const dm602c = {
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
const f602 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm602 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm602Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm602c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f602}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm602Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm602c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f602}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm602c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm602Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm602c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm602Dot = (x: number, y: number, color = dm602c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm602Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm602Badge = (
  x: number, y: number, s: string,
  fill = dm602c.panel, stroke = dm602c.teal, color = dm602c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm602Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm602Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm602Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm602c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm602Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm602Smooth = (
  pts: Array<[number, number]>, color = dm602c.green, w = 2.6, dash = '',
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
const dm602Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE ENGINE-PINNED REGISTER (pins_dm6.py dm602/dm601): friendship    */
/* graph 5 vertices, 7 edges — every matrix below is COMPUTED here,   */
/* never hand-copied: A, A², the incidence matrix, the lists           */
/* ------------------------------------------------------------------ */
const dm602Vs = ['A', 'B', 'C', 'D', 'E']
const dm602Es: Array<[string, string]> = [
  ['A', 'B'], ['A', 'C'], ['B', 'C'], ['B', 'D'], ['C', 'E'], ['D', 'E'], ['A', 'E'],
]
/** the adjacency list of v, in vertex order */
const dm602Nb = (v: string): string[] =>
  dm602Vs.filter(w => dm602Es.some(([a, b]) => (a === v && b === w) || (b === v && a === w)))
/** the adjacency matrix, computed from the edge set */
const dm602Am: number[][] = dm602Vs.map(() => dm602Vs.map(() => 0))
for (const [a, b] of dm602Es) {
  dm602Am[dm602Vs.indexOf(a)][dm602Vs.indexOf(b)] = 1
  dm602Am[dm602Vs.indexOf(b)][dm602Vs.indexOf(a)] = 1
}
/** matrix product, the engine of the walk-counting law */
const dm602Mul = (X: number[][], Y: number[][]): number[][] =>
  X.map((row, i) => Y[0].map((_c, j) => row.reduce((s, _x, k) => s + X[i][k] * Y[k][j], 0)))
const dm602A2m = dm602Mul(dm602Am, dm602Am)
/** the incidence matrix: rows vertices, columns edges (in dm602Es order) */
const dm602Inc: number[][] = dm602Vs.map(v => dm602Es.map(([a, b]) => (a === v || b === v) ? 1 : 0))

/** a drawn vertex: white core, green ring, bold letter */
const dm602Node = (x: number, y: number, label: string, r = 15, hot = false): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${hot ? dm602c.panel2 : dm602c.white}" stroke="${hot ? dm602c.orange : dm602c.green}" stroke-width="2.4"/>` +
  dm602Txt(x, y + 4.5, label, 13, dm602c.ink, 'middle', '700')

/** a ring of n equally spaced points (cycles C6, triangles, squares) */
const dm602Ring = (cx: number, cy: number, r: number, n: number, startDeg = 90): Array<[number, number]> =>
  Array.from({ length: n }, (_, i): [number, number] => {
    const a = (Math.PI / 180) * (startDeg + (360 / n) * i)
    return [cx + r * Math.cos(a), cy - r * Math.sin(a)]
  })

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the friendship register with its adjacency lists   */
/* written beside it: five lists, B's pinned {A, C, D} highlighted,   */
/* 14 entries = 2 × 7 the storage voice of the handshake lemma        */
/* ------------------------------------------------------------------ */
const dm602F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm602Txt(380, 18, 'THE SAME GRAPH, FIRST STORAGE — THE FRIENDSHIP REGISTER AND ITS ADJACENCY LISTS', 12.5, dm602c.ink, 'middle', '700'))
  // left panel — the graph, drawn planar: outer ring A-B-D-E, C inside
  parts.push(dm602Rect(26, 40, 380, 300, 10, dm602c.panel, 0.4, dm602c.sep, 1.6))
  parts.push(dm602Txt(216, 62, 'FIVE FRIENDS, SEVEN HANDSHAKES — 6.1’S PINNED REGISTER', 10.5, dm602c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = { A: [120, 130], B: [330, 130], C: [215, 225], D: [300, 300], E: [160, 300] }
  for (const [a, b] of dm602Es) {
    parts.push(dm602Line(pos[a][0], pos[a][1], pos[b][0], pos[b][1], dm602c.green, 2.4))
  }
  for (const v of dm602Vs) {
    const [x, y] = pos[v]
    parts.push(dm602Node(x, y, v))
    parts.push(dm602Txt(x, y + 27, `deg ${dm602Nb(v).length}`, 9, dm602c.mid, 'middle', '700'))
  }
  // right panel — the lists, B pinned
  parts.push(dm602Rect(426, 40, 308, 300, 10, dm602c.white, 0.9, dm602c.sep, 1.6))
  parts.push(dm602Txt(580, 62, 'THE ADJACENCY LISTS — ONE ROW PER VERTEX', 10.5, dm602c.tealInk, 'middle', '700'))
  parts.push(dm602Txt(716, 82, 'deg', 9, dm602c.mid, 'middle', '700'))
  dm602Vs.forEach((v, i) => {
    const y = 100 + i * 46
    const hot = v === 'B'
    if (hot) parts.push(dm602Rect(438, y - 18, 286, 36, 8, dm602c.panel2, 1, dm602c.orange, 2.2))
    parts.push(dm602Rect(452, y - 13, 26, 26, 6, dm602c.panel, 1, hot ? dm602c.orange : dm602c.tealInk, 1.6))
    parts.push(dm602Txt(465, y + 5, v, 12, dm602c.ink, 'middle', '700'))
    parts.push(dm602Txt(492, y + 5, `{ ${dm602Nb(v).join(', ')} }`, 11.5, dm602c.ink, 'start', '700'))
    parts.push(dm602Txt(716, y + 5, `${dm602Nb(v).length}`, 10.5, dm602c.mid, 'middle', '700'))
  })
  parts.push(dm602Badge(580, 330, 'B’S LIST — THE PINNED REGISTER {A, C, D}', dm602c.white, dm602c.orange, dm602c.orange, 9))
  // census strip
  parts.push(dm602Rect(26, 354, 708, 46, 8, dm602c.panel2, 0.9, dm602c.amber, 1.8))
  parts.push(dm602Txt(380, 372, '14 list entries in all — each of the 7 handshakes stored twice, once at each end: the handshake lemma of 6.1, storage voice (sum 14 = 2 × 7)', 9.5, dm602c.ink, 'middle', '700'))
  parts.push(dm602Txt(380, 390, 'no vertex lists itself — simple graphs carry no loops — and B and E store the SAME list {A, C, D}: the twin rows the matrix will echo', 9.5, dm602c.tealInk, 'middle'))
  parts.push(dm602Txt(380, 420, 'the list answers “who shook hands with v” vertex by vertex; the matrix of the next section answers “did u shake v” in one array access', 10, dm602c.ink, 'middle'))
  return dm602Svg(760, 432, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the 5 × 5 adjacency matrix as a drawn grid:       */
/* green 1s, faint 0s, amber zero-diagonal, the mirror pair (A,B) /   */
/* (B,A) dashed, and the row-sum column reading 3, 3, 3, 2, 3        */
/* ------------------------------------------------------------------ */
const dm602F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm602Txt(380, 18, 'SECOND STORAGE — THE 5 × 5 ADJACENCY MATRIX, ROW SUMS = THE DEGREE REGISTER', 12.5, dm602c.ink, 'middle', '700'))
  // left — the grid
  parts.push(dm602Rect(50, 44, 300, 292, 10, dm602c.panel, 0.35, dm602c.sep, 1.6))
  const x0 = 78, y0 = 96, c = 44
  dm602Vs.forEach((v, j) => parts.push(dm602Txt(x0 + j * c + c / 2 - 1, y0 - 10, v, 11, dm602c.tealInk, 'middle', '700')))
  parts.push(dm602Txt(x0 + 5 * c + 25, y0 - 10, 'Σ row', 9.5, dm602c.mid, 'middle', '700'))
  dm602Vs.forEach((v, i) => {
    parts.push(dm602Txt(x0 - 10, y0 + i * c + c / 2 + 4, v, 11, dm602c.tealInk, 'end', '700'))
    dm602Vs.forEach((_w, j) => {
      const one = dm602Am[i][j] === 1
      const diag = i === j
      parts.push(dm602Rect(x0 + j * c + 1, y0 + i * c + 1, c - 4, c - 4, 6,
        one ? dm602c.green : dm602c.white, 1, diag ? dm602c.amber : (one ? dm602c.green : dm602c.faint), diag ? 2.2 : 1.4))
      parts.push(dm602Txt(x0 + j * c + c / 2 - 1, y0 + i * c + c / 2 + 5, `${dm602Am[i][j]}`, 13,
        one ? dm602c.white : dm602c.mid, 'middle', one ? '700' : '600'))
    })
    const rs = dm602Am[i].reduce((s, x) => s + x, 0)
    parts.push(dm602Rect(x0 + 5 * c + 6, y0 + i * c + 8, 38, c - 16, 6, dm602c.panel, 1, dm602c.amber, 1.6))
    parts.push(dm602Txt(x0 + 5 * c + 25, y0 + i * c + c / 2 + 4, `${rs}`, 13, dm602c.ink, 'middle', '700'))
  })
  // the dashed mirror pair, anchored by corner dots
  const hl = (i: number, j: number): string =>
    `<rect x="${x0 + j * c + 3}" y="${y0 + i * c + 3}" width="${c - 8}" height="${c - 8}" rx="6" fill="none" stroke="${dm602c.amber}" stroke-width="2.2" stroke-dasharray="6 4"/>`
  parts.push(hl(0, 1))
  parts.push(hl(1, 0))
  parts.push(dm602Dot(x0 + c + 8, y0 + 8, dm602c.amber, 3.5))
  parts.push(dm602Dot(x0 + 8, y0 + c + 8, dm602c.amber, 3.5))
  parts.push(dm602Txt(200, 328, 'dashed: the mirror pair (A, B) = (B, A) = 1', 9, dm602c.amber, 'middle', '700'))
  // right — the three fingerprint cards
  parts.push(dm602Rect(420, 40, 314, 300, 10, dm602c.white, 0.9, dm602c.sep, 1.6))
  const card = (y: number, t: string, m1: string, m2: string): string => {
    const p: string[] = []
    p.push(dm602Rect(432, y, 290, 80, 10, dm602c.panel, 0.5, dm602c.sep, 1.6))
    p.push(dm602Txt(577, y + 22, t, 11, dm602c.tealInk, 'middle', '700'))
    p.push(dm602Txt(577, y + 44, m1, 9.5, dm602c.ink, 'middle'))
    p.push(dm602Txt(577, y + 62, m2, 9.5, dm602c.ink, 'middle'))
    return p.join('')
  }
  parts.push(card(52, 'ROW SUMS = DEGREES', '3, 3, 3, 2, 3 — the degree register of lesson 6.1,', 'read straight off the grid: row D sums to 2'))
  parts.push(card(142, 'SYMMETRIC — A = Aᵀ', 'entry (i, j) = entry (j, i): one handshake,', 'two written 1s — the undirected mirror'))
  parts.push(card(232, 'ZERO DIAGONAL', 'no loops: a simple graph never shakes its', 'own hand — the amber cells all read 0'))
  // census strip
  parts.push(dm602Rect(26, 354, 708, 46, 8, dm602c.panel2, 0.9, dm602c.amber, 1.8))
  parts.push(dm602Txt(380, 372, 'the five row sums read 3, 3, 3, 2, 3 — the degree register of 6.1, now a law of storage: row v counts exactly v’s handshakes', 9.5, dm602c.ink, 'middle', '700'))
  parts.push(dm602Txt(380, 390, 'the dashed pair shows the mirror law A = Aᵀ; the columns sum to 3, 3, 3, 2, 3 as well — symmetry’s gift to the column census', 9.5, dm602c.tealInk, 'middle'))
  parts.push(dm602Txt(380, 420, 'fourteen 1s in the whole grid — 2 × 7, the handshake lemma in its second voice; the list said it in fourteen entries too', 10, dm602c.ink, 'middle'))
  return dm602Svg(760, 430, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the A² panel: left, the graph with the lone      */
/* 2-walk A-C-B drawn amber and A's closed-walk edges green; right,  */
/* the computed A² grid with (A,A) = 3 and (A,B) = 1 pinned           */
/* ------------------------------------------------------------------ */
const dm602F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm602Txt(380, 18, 'THE SQUARE — A² AND THE 2-WALK CENSUS: A-C-B THE LONE A-TO-B ROUTE, THREE CLOSED WALKS AT A', 12.5, dm602c.ink, 'middle', '700'))
  // left — the graph with the walks highlighted
  parts.push(dm602Rect(26, 40, 340, 330, 10, dm602c.panel, 0.4, dm602c.sep, 1.6))
  parts.push(dm602Txt(196, 60, 'THE WALKS, DRAWN ON THE REGISTER', 10.5, dm602c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = { A: [105, 120], B: [315, 120], C: [205, 215], D: [285, 295], E: [135, 295] }
  for (const [a, b] of dm602Es) {
    const aOwn = a === 'A' || b === 'A'
    parts.push(dm602Line(pos[a][0], pos[a][1], pos[b][0], pos[b][1], aOwn ? dm602c.green : dm602c.faint, aOwn ? 3.4 : 1.8))
  }
  parts.push(dm602Arrow(122, 133, 191, 203, dm602c.amber, 3.2))
  parts.push(dm602Arrow(219, 203, 300, 133, dm602c.amber, 3.2))
  parts.push(dm602Halo(196, 176, 'the only 2-walk A to B: A-C-B', 9.5, dm602c.amber, 'middle', '700'))
  parts.push(dm602Halo(210, 106, 'A-B-A', 9, dm602c.green, 'middle', '700'))
  parts.push(dm602Halo(170, 158, 'A-C-A', 9, dm602c.green, 'middle', '700'))
  parts.push(dm602Halo(142, 214, 'A-E-A', 9, dm602c.green, 'middle', '700'))
  for (const v of dm602Vs) parts.push(dm602Node(pos[v][0], pos[v][1], v, v === 'A' || v === 'C' ? 17 : 15, v === 'A' || v === 'C'))
  parts.push(dm602Txt(196, 268, 'green edges: A’s three closed walks', 9.5, dm602c.green, 'middle', '700'))
  parts.push(dm602Txt(196, 286, 'A-B-A · A-C-A · A-E-A — one per neighbour', 9.5, dm602c.green, 'middle', '700'))
  parts.push(dm602Rect(46, 300, 300, 30, 6, dm602c.panel2, 1, dm602c.amber, 1.6))
  parts.push(dm602Txt(196, 320, 'amber arrows: A-C-B — C is the only shared neighbour', 9.5, dm602c.ink, 'middle', '700'))
  // right — the A² grid
  parts.push(dm602Rect(386, 40, 348, 330, 10, dm602c.white, 0.9, dm602c.sep, 1.6))
  parts.push(dm602Txt(560, 60, 'A² — EVERY ENTRY A COMPUTED 2-WALK COUNT', 10.5, dm602c.tealInk, 'middle', '700'))
  const gx = 452, gy = 92, gc = 38
  dm602Vs.forEach((v, j) => parts.push(dm602Txt(gx + j * gc + gc / 2 - 1, gy - 8, v, 10, dm602c.tealInk, 'middle', '700')))
  parts.push(dm602Txt(gx + 5 * gc + 32, gy - 8, 'Σ', 10, dm602c.mid, 'middle', '700'))
  dm602Vs.forEach((v, i) => {
    parts.push(dm602Txt(gx - 8, gy + i * gc + gc / 2 + 4, v, 10, dm602c.tealInk, 'end', '700'))
    dm602Vs.forEach((_w, j) => {
      const val = dm602A2m[i][j]
      const hot = (i === 0 && j === 0) || (i === 0 && j === 1)
      parts.push(dm602Rect(gx + j * gc + 1, gy + i * gc + 1, gc - 4, gc - 4, 5,
        hot ? (i === 0 && j === 0 ? dm602c.orange : dm602c.panel2) : (val > 0 ? dm602c.white : dm602c.white),
        1, hot ? dm602c.orange : (val > 0 ? dm602c.green : dm602c.faint), hot ? 2.4 : 1.3))
      parts.push(dm602Txt(gx + j * gc + gc / 2 - 1, gy + i * gc + gc / 2 + 4, `${val}`, 12,
        hot ? dm602c.ink : (val > 0 ? dm602c.ink : dm602c.mid), 'middle', '700'))
    })
    const rs = dm602A2m[i].reduce((s, x) => s + x, 0)
    parts.push(dm602Txt(gx + 5 * gc + 32, gy + i * gc + gc / 2 + 4, `${rs}`, 11, dm602c.mid, 'middle', '700'))
  })
  parts.push(dm602Txt(560, 316, '(A, A) = 3 — one closed 2-walk per neighbour of A', 9.5, dm602c.orange, 'middle', '700'))
  parts.push(dm602Txt(560, 334, '(A, B) = 1 — A and B share the single neighbour C', 9.5, dm602c.amber, 'middle', '700'))
  // census strip
  parts.push(dm602Rect(26, 384, 708, 46, 8, dm602c.panel2, 0.9, dm602c.amber, 1.8))
  parts.push(dm602Txt(380, 402, 'the (i, j) entry of A² is the dot product of row i with column j — one term per candidate middle vertex k, and 1 · 1 = 1 exactly when k joins them', 9.5, dm602c.ink, 'middle', '700'))
  parts.push(dm602Txt(380, 420, 'walks of length EXACTLY 2 — the direct handshake A-B never enters A²; mixing lengths is the ladder A + A² + A³ + ⋯ of the reachability figure', 9.5, dm602c.tealInk, 'middle'))
  parts.push(dm602Txt(380, 448, 'A2[A][A] = 3 — the closed walks A-B-A, A-C-A, A-E-A · A2[A][B] = 1 — the shared neighbour C alone, via A-C-B', 10, dm602c.ink, 'middle'))
  return dm602Svg(760, 462, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the 5 × 7 incidence matrix: one column per       */
/* handshake, every column summing to exactly 2, row sums the        */
/* degree register 3, 3, 3, 2, 3, fourteen 1s in all                  */
/* ------------------------------------------------------------------ */
const dm602F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm602Txt(380, 18, 'THIRD STORAGE — THE 5 × 7 INCIDENCE MATRIX: EVERY COLUMN SUMS TO EXACTLY 2', 12.5, dm602c.ink, 'middle', '700'))
  // left — the grid, columns the seven edges in order
  const eName = dm602Es.map(([a, b]) => `${a}${b}`)
  const x0 = 90, y0 = 96, cw = 36, ch = 34
  eName.forEach((e, j) => {
    parts.push(dm602Txt(x0 + j * cw + cw / 2, 74, `e${j + 1}`, 8.5, dm602c.tealInk, 'middle', '700'))
    parts.push(dm602Txt(x0 + j * cw + cw / 2, 86, e, 8.5, dm602c.mid, 'middle', '700'))
  })
  dm602Vs.forEach((v, i) => {
    parts.push(dm602Txt(x0 - 10, y0 + i * ch + ch / 2 + 4, v, 11, dm602c.tealInk, 'end', '700'))
    dm602Es.forEach((_e, j) => {
      const one = dm602Inc[i][j] === 1
      parts.push(dm602Rect(x0 + j * cw + 1, y0 + i * ch + 1, cw - 3, ch - 3, 4,
        one ? dm602c.green : dm602c.white, 1, one ? dm602c.green : dm602c.faint, one ? 1.6 : 1.2))
      parts.push(dm602Txt(x0 + j * cw + cw / 2 - 1, y0 + i * ch + ch / 2 + 4, `${dm602Inc[i][j]}`, 12,
        one ? dm602c.white : dm602c.mid, 'middle', '700'))
    })
    const rs = dm602Inc[i].reduce((s, x) => s + x, 0)
    parts.push(dm602Rect(x0 + 7 * cw + 8, y0 + i * ch + 5, 30, ch - 10, 5, dm602c.panel, 1, dm602c.amber, 1.6))
    parts.push(dm602Txt(x0 + 7 * cw + 23, y0 + i * ch + ch / 2 + 4, `${rs}`, 12, dm602c.ink, 'middle', '700'))
  })
  parts.push(dm602Txt(x0 + 7 * cw + 23, 86, 'Σ deg', 8.5, dm602c.mid, 'middle', '700'))
  // the column-sum row: every column sums to 2
  eName.forEach((_e, j) => {
    parts.push(dm602Rect(x0 + j * cw + 3, y0 + 5 * ch + 6, cw - 6, 24, 5, dm602c.panel2, 1, dm602c.orange, 1.8))
    parts.push(dm602Txt(x0 + j * cw + cw / 2 - 1, y0 + 5 * ch + 23, '2', 12, dm602c.ink, 'middle', '700'))
  })
  parts.push(dm602Txt(x0 + 7 * cw + 23, y0 + 5 * ch + 23, '14', 12, dm602c.orange, 'middle', '700'))
  parts.push(dm602Txt(216, y0 + 5 * ch + 56, 'each column holds exactly its two endpoint 1s — an edge has two ends', 9.5, dm602c.ink, 'middle', '700'))
  // right — three reading cards
  parts.push(dm602Rect(440, 40, 294, 300, 10, dm602c.white, 0.9, dm602c.sep, 1.6))
  const card = (y: number, t: string, m1: string, m2: string): string => {
    const p: string[] = []
    p.push(dm602Rect(452, y, 270, 80, 10, dm602c.panel, 0.5, dm602c.sep, 1.6))
    p.push(dm602Txt(587, y + 22, t, 10.5, dm602c.tealInk, 'middle', '700'))
    p.push(dm602Txt(587, y + 44, m1, 9.5, dm602c.ink, 'middle'))
    p.push(dm602Txt(587, y + 62, m2, 9.5, dm602c.ink, 'middle'))
    return p.join('')
  }
  parts.push(card(52, 'THE INCIDENCE LAW', 'every column sums to 2 — an edge', 'joins exactly two vertices'))
  parts.push(card(142, 'ROWS = DEGREES', 'every row sums to its degree —', '3, 3, 3, 2, 3, the register again'))
  parts.push(card(232, 'EDGE-INDEXED', 'name the edge, read its two ends:', 'column AB is the pair A, B itself'))
  // census strip
  parts.push(dm602Rect(26, 354, 708, 46, 8, dm602c.panel2, 0.9, dm602c.amber, 1.8))
  parts.push(dm602Txt(380, 372, 'every column sums to exactly 2 — an edge has two ends, and its column holds precisely the two 1s of those ends: the incidence law', 9.5, dm602c.ink, 'middle', '700'))
  parts.push(dm602Txt(380, 390, 'every row sums to its degree — 3, 3, 3, 2, 3 — and the whole grid carries fourteen 1s: the handshake lemma in its third voice', 9.5, dm602c.tealInk, 'middle'))
  parts.push(dm602Txt(380, 420, 'adjacency answers vertex-pair questions; incidence answers EDGE questions — name the handshake, and its column names its two ends', 10, dm602c.ink, 'middle'))
  return dm602Svg(760, 432, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — C6: the six-ring — 6 vertices, 6 edges, every    */
/* degree 2, ONE component — the first half of the classic pair      */
/* ------------------------------------------------------------------ */
const dm602F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm602Txt(380, 18, 'THE CLASSIC PAIR, FIRST HALF — C6: ONE RING, SIX VERTICES, EVERY DEGREE 2', 12.5, dm602c.ink, 'middle', '700'))
  // left — the hexagon
  parts.push(dm602Rect(26, 44, 394, 306, 10, dm602c.panel, 0.4, dm602c.sep, 1.6))
  parts.push(dm602Txt(223, 66, 'THE SIX-RING — WALK SIX STEPS, ARRIVE HOME', 10.5, dm602c.tealInk, 'middle', '700'))
  const pts = dm602Ring(223, 210, 112, 6)
  for (let i = 0; i < 6; i++) {
    const [x1, y1] = pts[i]
    const [x2, y2] = pts[(i + 1) % 6]
    parts.push(dm602Line(x1, y1, x2, y2, dm602c.green, 3))
  }
  pts.forEach(([x, y], i) => {
    parts.push(dm602Node(x, y, `${i + 1}`, 16))
    parts.push(dm602Txt(x + (x - 223) * 0.14, y + (y - 210) * 0.14 + 4, 'deg 2', 8.5, dm602c.mid, 'middle', '700'))
  })
  // right — the census card
  parts.push(dm602Rect(440, 44, 294, 306, 10, dm602c.white, 0.9, dm602c.sep, 1.6))
  parts.push(dm602Txt(587, 68, 'THE C6 CENSUS', 11, dm602c.tealInk, 'middle', '700'))
  const rows: Array<[string, string]> = [
    ['VERTICES', '6'],
    ['EDGES', '6'],
    ['EVERY DEGREE', '2 — 2-regular'],
    ['DEGREE SEQUENCE', '2, 2, 2, 2, 2, 2'],
    ['COMPONENTS', '1 — connected'],
    ['CYCLE CENSUS', 'one 6-cycle'],
    ['BIPARTITE', 'yes — even ring'],
    ['CHROMATIC NUMBER', '2'],
  ]
  rows.forEach(([k, v], i) => {
    const y = 96 + i * 30
    if (k === 'COMPONENTS') parts.push(dm602Rect(452, y - 14, 270, 26, 6, dm602c.panel2, 1, dm602c.green, 1.6))
    parts.push(dm602Txt(466, y + 4, k, 9.5, dm602c.tealInk, 'start', '700'))
    parts.push(dm602Txt(708, y + 4, v, 9.5, dm602c.ink, 'end', '700'))
  })
  // census strip
  parts.push(dm602Rect(26, 364, 708, 46, 8, dm602c.panel2, 0.9, dm602c.amber, 1.8))
  parts.push(dm602Txt(380, 382, 'C6 — the six-cycle: six vertices, six edges, every vertex of degree exactly 2, and the whole register ONE connected component', 9.5, dm602c.ink, 'middle', '700'))
  parts.push(dm602Txt(380, 400, 'walk out of any vertex and six honest steps bring you home — the census line 2, 2, 2, 2, 2, 2 its degree sequence', 9.5, dm602c.tealInk, 'middle'))
  parts.push(dm602Txt(380, 428, 'the first three invariants of the isomorphism section will all match its rival — the ring and the two triangles are the same size and the same regularity', 10, dm602c.ink, 'middle'))
  return dm602Svg(760, 446, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — C3+C3: two disjoint triangles — 6 vertices, 6     */
/* edges, every degree 2, TWO components — the second half            */
/* ------------------------------------------------------------------ */
const dm602F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm602Txt(380, 18, 'THE CLASSIC PAIR, SECOND HALF — C3+C3: TWO TRIANGLES, EVERY DEGREE 2, TWO COMPONENTS', 12.5, dm602c.ink, 'middle', '700'))
  // left — the two triangles
  parts.push(dm602Rect(26, 44, 394, 306, 10, dm602c.panel, 0.4, dm602c.sep, 1.6))
  parts.push(dm602Txt(223, 66, 'TWO RINGS OF THREE — NO HANDSHAKE BETWEEN THEM', 10.5, dm602c.tealInk, 'middle', '700'))
  const tri1 = dm602Ring(126, 195, 84, 3)
  const tri2 = dm602Ring(320, 195, 84, 3)
  const drawTri = (pts: Array<[number, number]>, base: number): void => {
    for (let i = 0; i < 3; i++) {
      const [x1, y1] = pts[i]
      const [x2, y2] = pts[(i + 1) % 3]
      parts.push(dm602Line(x1, y1, x2, y2, dm602c.green, 3))
    }
    pts.forEach(([x, y], i) => {
      parts.push(dm602Node(x, y, `${base + i + 1}`, 16))
      parts.push(dm602Txt(x + (x - (base === 0 ? 126 : 320)) * 0.18, y + (y - 195) * 0.18 + 4, 'deg 2', 8.5, dm602c.mid, 'middle', '700'))
    })
  }
  drawTri(tri1, 0)
  drawTri(tri2, 3)
  parts.push(dm602Txt(223, 330, 'no edge joins a left vertex to a right vertex — two components, not one', 9.5, dm602c.red, 'middle', '700'))
  // right — the census card
  parts.push(dm602Rect(440, 44, 294, 306, 10, dm602c.white, 0.9, dm602c.sep, 1.6))
  parts.push(dm602Txt(587, 68, 'THE C3+C3 CENSUS', 11, dm602c.tealInk, 'middle', '700'))
  const rows: Array<[string, string]> = [
    ['VERTICES', '6'],
    ['EDGES', '6'],
    ['EVERY DEGREE', '2 — 2-regular'],
    ['DEGREE SEQUENCE', '2, 2, 2, 2, 2, 2'],
    ['COMPONENTS', '2 — disconnected'],
    ['CYCLE CENSUS', 'two 3-cycles'],
    ['BIPARTITE', 'no — odd rings'],
    ['CHROMATIC NUMBER', '3'],
  ]
  rows.forEach(([k, v], i) => {
    const y = 96 + i * 30
    if (k === 'COMPONENTS') parts.push(dm602Rect(452, y - 14, 270, 26, 6, dm602c.panel2, 1, dm602c.red, 1.6))
    if (k === 'DEGREE SEQUENCE') parts.push(dm602Rect(452, y - 14, 270, 26, 6, dm602c.panel, 1, dm602c.green, 1.6))
    parts.push(dm602Txt(466, y + 4, k, 9.5, dm602c.tealInk, 'start', '700'))
    parts.push(dm602Txt(708, y + 4, v, 9.5, dm602c.ink, 'end', '700'))
  })
  // census strip
  parts.push(dm602Rect(26, 364, 708, 46, 8, dm602c.panel2, 0.9, dm602c.amber, 1.8))
  parts.push(dm602Txt(380, 382, 'C3+C3 — six vertices, six edges, every vertex of degree exactly 2 — the same size, the same regularity as C6 — but TWO components', 9.5, dm602c.ink, 'middle', '700'))
  parts.push(dm602Txt(380, 400, 'the degree sequence is the identical census line 2, 2, 2, 2, 2, 2 — no list of degrees can tell the ring from the two triangles', 9.5, dm602c.tealInk, 'middle'))
  parts.push(dm602Txt(380, 428, 'the fourth invariant — connectivity — is where they part: one component against two, and 1 ≠ 2 refutes every candidate bijection at once', 10, dm602c.ink, 'middle'))
  return dm602Svg(760, 446, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the seven-invariants census on the classic       */
/* pair: three YES rows, then the parting — connectivity the witness  */
/* ------------------------------------------------------------------ */
const dm602F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm602Txt(380, 18, 'THE SEVEN-INVARIANTS CENSUS — C6 VERSUS C3+C3: THREE MATCHES, THEN THE PARTING', 12.5, dm602c.ink, 'middle', '700'))
  parts.push(dm602Txt(170, 58, 'THE INVARIANT', 10.5, dm602c.tealInk, 'middle', '700'))
  parts.push(dm602Txt(400, 58, 'C6 — ONE RING', 10.5, dm602c.tealInk, 'middle', '700'))
  parts.push(dm602Txt(565, 58, 'C3+C3 — TWO TRIANGLES', 10.5, dm602c.tealInk, 'middle', '700'))
  parts.push(dm602Txt(700, 58, 'SAME?', 10.5, dm602c.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string, boolean]> = [
    ['vertex count', '6', '6', true],
    ['edge count', '6', '6', true],
    ['degree sequence', '2, 2, 2, 2, 2, 2', '2, 2, 2, 2, 2, 2', true],
    ['connectivity', 'connected — 1 component', 'disconnected — 2 components', false],
    ['cycle lengths', 'one 6-cycle', 'two 3-cycles', false],
    ['bipartiteness', 'yes — even ring', 'no — odd rings', false],
    ['chromatic number', '2', '3', false],
  ]
  rows.forEach(([inv, g, h, same], i) => {
    const y = 76 + i * 42
    const witness = inv === 'connectivity'
    parts.push(dm602Rect(36, y, 688, 38, 6,
      witness ? dm602c.panel2 : (same ? dm602c.panel : dm602c.white), witness ? 1 : 0.55,
      witness ? dm602c.orange : dm602c.sep, witness ? 2.4 : 1.2))
    parts.push(dm602Txt(62, y + 24, inv, 10.5, dm602c.ink, 'start', '700'))
    parts.push(dm602Txt(400, y + 24, g, 9.5, dm602c.ink, 'middle'))
    parts.push(dm602Txt(565, y + 24, h, 9.5, dm602c.ink, 'middle'))
    if (same) parts.push(dm602Badge(700, y + 19, 'YES ✓', dm602c.white, dm602c.green, dm602c.green, 9))
    else parts.push(dm602Badge(700, y + 19, 'NO ✗', dm602c.white, dm602c.red, dm602c.red, 9))
    if (witness) parts.push(dm602Txt(700, y + 34, 'THE WITNESS', 7.5, dm602c.orange, 'middle', '700'))
  })
  // census strip
  parts.push(dm602Rect(26, 384, 708, 46, 8, dm602c.panel2, 0.9, dm602c.amber, 1.8))
  parts.push(dm602Txt(380, 402, 'an isomorphism carries components to components — 1 ≠ 2 ends the case at row four; the first three rows, all YES, could never have confirmed anything', 9.5, dm602c.ink, 'middle', '700'))
  parts.push(dm602Txt(380, 420, 'invariants are NECESSARY conditions — they refute when they differ and say nothing when they agree: the method’s honest limit', 9.5, dm602c.tealInk, 'middle'))
  parts.push(dm602Txt(380, 448, 'vertex count, edge count, degree sequence — YES, YES, YES; connectivity, cycle lengths, bipartiteness, chromatic number — NO four times over', 10, dm602c.ink, 'middle'))
  return dm602Svg(760, 462, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — isomorphism as relabelling: P4 under the          */
/* bijection σ is still P4 — the edge set rides along exactly;       */
/* the flip is an automorphism; 4! = 24 relabellings, one class       */
/* ------------------------------------------------------------------ */
const dm602F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm602Txt(380, 18, 'ISOMORPHISM AS RELABELLING — P4 UNDER THE BIJECTION σ IS STILL P4', 12.5, dm602c.ink, 'middle', '700'))
  // the mapping card
  parts.push(dm602Rect(230, 34, 300, 64, 10, dm602c.panel, 0.5, dm602c.sep, 1.6))
  parts.push(dm602Txt(380, 54, 'σ : 1 ↦ P · 2 ↦ Q · 3 ↦ R · 4 ↦ S', 11.5, dm602c.ink, 'middle', '700'))
  parts.push(dm602Txt(380, 76, 'a bijection of the vertex set — the labels change, the structure rides', 9.07, dm602c.tealInk, 'middle'))
  // left path P4
  const lx = [70, 160, 250, 340]
  const leftL = ['1', '2', '3', '4']
  parts.push(dm602Txt(205, 128, 'P4 — LABELLED 1, 2, 3, 4', 10.5, dm602c.tealInk, 'middle', '700'))
  for (let i = 0; i < 3; i++) parts.push(dm602Line(lx[i] + 15, 170, lx[i + 1] - 15, 170, dm602c.green, 3))
  lx.forEach((x, i) => parts.push(dm602Node(x, 170, leftL[i])))
  parts.push(dm602Rect(120, 214, 170, 30, 7, dm602c.white, 1, dm602c.green, 1.6))
  parts.push(dm602Txt(205, 234, 'edge set {1-2, 2-3, 3-4}', 9.5, dm602c.ink, 'middle', '700'))
  // right path P4 relabelled
  const rx = [420, 510, 600, 690]
  const rightL = ['P', 'Q', 'R', 'S']
  parts.push(dm602Txt(555, 128, 'σ(P4) — LABELLED P, Q, R, S', 10.5, dm602c.tealInk, 'middle', '700'))
  for (let i = 0; i < 3; i++) parts.push(dm602Line(rx[i] + 15, 170, rx[i + 1] - 15, 170, dm602c.green, 3))
  rx.forEach((x, i) => parts.push(dm602Node(x, 170, rightL[i])))
  parts.push(dm602Rect(470, 214, 170, 30, 7, dm602c.white, 1, dm602c.green, 1.6))
  parts.push(dm602Txt(555, 234, 'edge set {P-Q, Q-R, R-S}', 9.5, dm602c.ink, 'middle', '700'))
  // the ride-along bridge: a smooth arc carrying the left path to the right one
  parts.push(dm602Smooth([[352, 160], [380, 116], [406, 158]], dm602c.amber, 2.8))
  parts.push(`<polygon points="${406},${158} ${398},${144} ${412},${146}" fill="${dm602c.amber}"/>`)
  parts.push(dm602Halo(380, 104, 'σ carries the edges along', 9, dm602c.amber, 'middle', '700'))
  parts.push(dm602Txt(380, 262, 'σ carries {1-2, 2-3, 3-4} onto {P-Q, Q-R, R-S} — every edge lands on an edge, every non-edge on a non-edge', 10, dm602c.ink, 'middle', '700'))
  // the flip card
  parts.push(dm602Rect(140, 284, 480, 44, 10, dm602c.panel2, 0.9, dm602c.orange, 1.8))
  parts.push(dm602Txt(380, 302, 'THE FLIP: 1 ↦ S · 2 ↦ R · 3 ↦ Q · 4 ↦ P is an isomorphism of P4 with ITSELF', 9.5, dm602c.ink, 'middle', '700'))
  parts.push(dm602Txt(380, 318, 'Aut(P4) = {identity, flip} — order 2, so the 24 relabellings land on 12 distinct labelled drawings', 9.5, dm602c.tealInk, 'middle'))
  // census strip
  parts.push(dm602Rect(26, 344, 708, 46, 8, dm602c.panel2, 0.9, dm602c.amber, 1.8))
  parts.push(dm602Txt(380, 362, 'all 4! = 24 relabellings of P4 give P4 back — 12 distinct labelled drawings, ONE isomorphism class: relabelling never touches structure', 9.5, dm602c.ink, 'middle', '700'))
  parts.push(dm602Txt(380, 380, 'the definition runs BOTH ways — edges to edges and non-edges to non-edges — so the bijection is honest in both directions', 9.5, dm602c.tealInk, 'middle'))
  parts.push(dm602Txt(380, 406, 'isomorphism is an equivalence relation on graphs: reflexive (identity), symmetric (inverse), transitive (composite) — graphs sort into classes', 10, dm602c.ink, 'middle'))
  return dm602Svg(760, 424, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the reachability ladder: A, A² and A + A² —      */
/* the friendship register has diameter 2; Warshall’s cousin from     */
/* lesson 5.1 named, the Algorithms shelf owns the depth             */
/* ------------------------------------------------------------------ */
const dm602F9 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm602Txt(380, 18, 'REACHABILITY — THE WALK LADDER A + A² + A³ + ⋯ : THE FRIENDSHIP CIRCLE HAS DIAMETER 2', 12.5, dm602c.ink, 'middle', '700'))
  const sumAA2 = dm602Am.map((row, i) => row.map((x, j) => x + dm602A2m[i][j]))
  const panel = (px: number, name: string, mat: number[][], mode: 'adj' | 'val' | 'sum', note: string): void => {
    parts.push(dm602Rect(px, 40, 220, 270, 10, dm602c.panel, 0.35, dm602c.sep, 1.6))
    parts.push(dm602Txt(px + 110, 62, name, 10, dm602c.tealInk, 'middle', '700'))
    const gx = px + 35, gy = 92, gc = 30
    dm602Vs.forEach((v, j) => parts.push(dm602Txt(gx + j * gc + gc / 2, gy - 6, v, 8, dm602c.tealInk, 'middle', '700')))
    dm602Vs.forEach((v, i) => {
      parts.push(dm602Txt(gx - 5, gy + i * gc + gc / 2 + 3, v, 8, dm602c.tealInk, 'end', '700'))
      dm602Vs.forEach((_w, j) => {
        const val = mat[i][j]
        const lit = mode === 'adj' ? val === 1 : val > 0
        parts.push(dm602Rect(gx + j * gc + 1, gy + i * gc + 1, gc - 3, gc - 3, 4,
          lit ? (mode === 'sum' ? dm602c.green : dm602c.white) : dm602c.white, 1,
          lit ? dm602c.green : dm602c.faint, 1.2))
        parts.push(dm602Txt(gx + j * gc + gc / 2 - 1, gy + i * gc + gc / 2 + 3.5, `${val}`, 10,
          lit ? dm602c.ink : dm602c.mid, 'middle', '700'))
      })
    })
    parts.push(dm602Txt(px + 110, 258, note, 8.5, dm602c.mid, 'middle', '700'))
  }
  panel(26, 'A — WALKS OF LENGTH 1', dm602Am, 'adj', 'the 7 handshakes themselves')
  panel(270, 'A² — WALKS OF LENGTH 2', dm602A2m, 'val', 'diagonal 3, 3, 3, 2, 3 — the degrees')
  panel(514, 'A + A² — WALKS OF LENGTH ≤ 2', sumAA2, 'sum', 'no zeros — diameter 2')
  // census strip
  parts.push(dm602Rect(26, 324, 708, 46, 8, dm602c.panel2, 0.9, dm602c.amber, 1.8))
  parts.push(dm602Txt(380, 342, 'reachability asks: is there a walk of ANY length from u to v? — add the powers, A + A² + A³ + ⋯ up to length n − 1, and read the positives', 9.5, dm602c.ink, 'middle', '700'))
  parts.push(dm602Txt(380, 360, 'here A + A² is already positive everywhere: every two friends stand within two steps — the register has diameter 2', 9.5, dm602c.tealInk, 'middle'))
  parts.push(dm602Txt(380, 388, 'lesson 5.1 named Warshall’s O(n³) machine for reachability on relations — its graph cousin needs no matrix products at all: the Algorithms shelf owns the depth', 10, dm602c.ink, 'middle'))
  return dm602Svg(760, 408, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the matrix row-sum check: the 5 × 5 grid     */
/* with each row sum verified against the degree register             */
/* ------------------------------------------------------------------ */
const dm602S1 = (): string => {
  const parts: string[] = []
  parts.push(dm602Txt(380, 18, 'SOLVED — THE ROW-SUM LAW: EACH ROW SUMS TO ITS VERTEX’S DEGREE, 3, 3, 3, 2, 3', 12, dm602c.ink, 'middle', '700'))
  const x0 = 90, y0 = 60, c = 38
  dm602Vs.forEach((v, j) => parts.push(dm602Txt(x0 + j * c + c / 2 - 1, y0 - 8, v, 9.5, dm602c.tealInk, 'middle', '700')))
  dm602Vs.forEach((v, i) => {
    parts.push(dm602Txt(x0 - 10, y0 + i * c + c / 2 + 4, v, 9.5, dm602c.tealInk, 'end', '700'))
    dm602Vs.forEach((_w, j) => {
      const one = dm602Am[i][j] === 1
      parts.push(dm602Rect(x0 + j * c + 1, y0 + i * c + 1, c - 4, c - 4, 5,
        one ? dm602c.green : dm602c.white, 1, one ? dm602c.green : dm602c.faint, 1.3))
      parts.push(dm602Txt(x0 + j * c + c / 2 - 1, y0 + i * c + c / 2 + 4, `${dm602Am[i][j]}`, 11,
        one ? dm602c.white : dm602c.mid, 'middle', '700'))
    })
    const rs = dm602Am[i].reduce((s, x) => s + x, 0)
    parts.push(dm602Rect(x0 + 5 * c + 4, y0 + i * c + 6, 44, c - 12, 6, dm602c.panel, 1, dm602c.amber, 1.6))
    parts.push(dm602Txt(x0 + 5 * c + 26, y0 + i * c + c / 2 + 3, `${rs} ✓`, 11.5, dm602c.ink, 'middle', '700'))
  })
  parts.push(dm602Txt(x0 + 5 * c + 26, y0 - 8, 'Σ row', 9, dm602c.mid, 'middle', '700'))
  // the degree register card
  parts.push(dm602Rect(400, 52, 334, 190, 10, dm602c.white, 0.9, dm602c.sep, 1.6))
  parts.push(dm602Txt(567, 76, 'THE VERIFICATION, ROW BY ROW', 10.5, dm602c.tealInk, 'middle', '700'))
  dm602Vs.forEach((v, i) => {
    const y = 100 + i * 26
    parts.push(dm602Txt(424, y, v, 10, dm602c.tealInk, 'start', '700'))
    parts.push(dm602Txt(456, y, `row ${v} sums to ${dm602Am[i].reduce((s, x) => s + x, 0)} = deg(${v}) = ${dm602Nb(v).length} {${dm602Nb(v).join(', ')}}`, 9.5, dm602c.ink, 'start'))
  })
  parts.push(dm602Badge(567, 252, '5 / 5 ROWS VERIFIED — 14 ONES = 2 × 7', dm602c.white, dm602c.green, dm602c.green, 9))
  parts.push(dm602Txt(380, 288, 'the row-sum law is the handshake lemma written row-wise: each of the 7 edges deposits one 1 in each endpoint’s row — 14 in all', 9.5, dm602c.tealInk, 'middle'))
  return dm602Svg(760, 306, 'The row-sum verification of the friendship adjacency matrix',
    'A five by five grid of zeros and ones with a row-sum column at the right, each sum ticked: 3, 3, 3, 2, 3. A card at the right verifies row by row that each row sum equals the degree of its vertex, listing the neighbour set each row counts. A badge confirms all five rows verified and fourteen ones in total, twice the edge count.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the dot product priced: row A meets         */
/* column B — five candidate middle vertices, one surviving product, */
/* the walk A-C-B; and the closed-walk sum 3 at A                     */
/* ------------------------------------------------------------------ */
const dm602S2 = (): string => {
  const parts: string[] = []
  parts.push(dm602Txt(380, 18, 'SOLVED — ONE DOT PRODUCT, ONE 2-WALK: A2[A][B] = 1 VIA A-C-B; A2[A][A] = 3', 12, dm602c.ink, 'middle', '700'))
  // left — the five candidate middle vertices
  parts.push(dm602Rect(26, 40, 356, 246, 10, dm602c.panel, 0.4, dm602c.sep, 1.6))
  parts.push(dm602Txt(204, 60, 'ROW A · COLUMN B — FIVE CANDIDATE MIDDLES', 10, dm602c.tealInk, 'middle', '700'))
  dm602Vs.forEach((k, i) => {
    const y = 82 + i * 32
    const prod = dm602Am[0][i] * dm602Am[i][1]
    const hot = prod === 1
    if (hot) parts.push(dm602Rect(38, y - 14, 332, 28, 6, dm602c.panel2, 1, dm602c.orange, 2))
    parts.push(dm602Txt(56, y + 4, `k = ${k}`, 10, dm602c.tealInk, 'start', '700'))
    parts.push(dm602Txt(130, y + 4, `${dm602Am[0][i]} · ${dm602Am[i][1]} = ${prod}`, 11, hot ? dm602c.orange : dm602c.ink, 'start', '700'))
    parts.push(dm602Txt(246, y + 4, hot ? 'A-C and C-B: the walk A-C-B' : (dm602Am[0][i] === 0 ? `A-${k} is not an edge` : `${k}-B is not an edge`), 9, hot ? dm602c.orange : dm602c.mid, 'start'))
  })
  parts.push(dm602Badge(204, 258, 'SUM = 1 — THE WALK A-C-B ALONE', dm602c.white, dm602c.orange, dm602c.orange, 9))
  // right — the graph with the walk drawn
  parts.push(dm602Rect(402, 40, 332, 246, 10, dm602c.white, 0.9, dm602c.sep, 1.6))
  parts.push(dm602Txt(568, 60, 'AND AT A ITSELF — THREE RETURNS', 10, dm602c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = { A: [480, 110], B: [660, 110], C: [570, 180], D: [650, 240], E: [490, 240] }
  for (const [a, b] of dm602Es) {
    const aOwn = a === 'A' || b === 'A'
    parts.push(dm602Line(pos[a][0], pos[a][1], pos[b][0], pos[b][1], aOwn ? dm602c.green : dm602c.faint, aOwn ? 3.2 : 1.8))
  }
  parts.push(dm602Arrow(497, 123, 553, 167, dm602c.amber, 3))
  parts.push(dm602Arrow(587, 167, 644, 123, dm602c.amber, 3))
  for (const v of dm602Vs) parts.push(dm602Node(pos[v][0], pos[v][1], v, 15, v === 'A' || v === 'C'))
  parts.push(dm602Txt(568, 262, 'A-B-A · A-C-A · A-E-A — one per neighbour: A2[A][A] = 3', 9.5, dm602c.green, 'middle', '700'))
  parts.push(dm602Txt(380, 316, 'a 1 · 1 term survives exactly when the middle vertex k is adjacent to BOTH ends — the dot product is a walk census in five terms', 9.5, dm602c.tealInk, 'middle'))
  return dm602Svg(760, 330, 'The dot product behind the two pinned entries of the squared adjacency matrix',
    'Left panel: five rows, one per candidate middle vertex k, each showing the product of the row-A entry with the column-B entry; only k = C gives 1 times 1, highlighted, the walk A-C-B; the sum badge reads 1. Right panel: the friendship graph with A to C to B drawn as amber arrows and A’s three edges drawn green for the closed walks A-B-A, A-C-A, A-E-A, summing to 3.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — A² on a new register: the square C4 —        */
/* (A²)[1][3] = 2, the two ways round; the diagonal reads the degrees */
/* ------------------------------------------------------------------ */
const dm602S3 = (): string => {
  const parts: string[] = []
  parts.push(dm602Txt(380, 18, 'SOLVED — THE SQUARE REGISTER C4: (A²)[1][3] = 2 — TWO WAYS ROUND, AND THE DIAGONAL READS 2', 12, dm602c.ink, 'middle', '700'))
  // left — C4 with both 2-walks drawn
  parts.push(dm602Rect(26, 40, 340, 250, 10, dm602c.panel, 0.4, dm602c.sep, 1.6))
  parts.push(dm602Txt(196, 60, 'THE SQUARE 1-2-3-4 — TWO WAYS FROM 1 TO 3', 10, dm602c.tealInk, 'middle', '700'))
  const q: Record<string, [number, number]> = { '1': [110, 110], '2': [280, 110], '3': [280, 240], '4': [110, 240] }
  const qe: Array<[string, string]> = [['1', '2'], ['2', '3'], ['3', '4'], ['4', '1']]
  for (const [a, b] of qe) parts.push(dm602Line(q[a][0], q[a][1], q[b][0], q[b][1], dm602c.green, 3))
  parts.push(dm602Arrow(120, 122, 196, 122, dm602c.amber, 3))
  parts.push(dm602Arrow(194, 122, 270, 122, dm602c.amber, 3))
  parts.push(dm602Arrow(120, 228, 196, 228, dm602c.orange, 3, '7 5'))
  parts.push(dm602Arrow(194, 228, 270, 228, dm602c.orange, 3, '7 5'))
  for (const v of Object.keys(q)) parts.push(dm602Node(q[v][0], q[v][1], v, 15))
  parts.push(dm602Txt(196, 158, 'walk one: 1-2-3 (amber)', 9.5, dm602c.amber, 'middle', '700'))
  parts.push(dm602Txt(196, 196, 'walk two: 1-4-3 (dashed orange)', 9.5, dm602c.orange, 'middle', '700'))
  // right — the A² grid of C4
  parts.push(dm602Rect(386, 40, 348, 250, 10, dm602c.white, 0.9, dm602c.sep, 1.6))
  parts.push(dm602Txt(560, 60, 'A² OF THE SQUARE — COMPUTED', 10, dm602c.tealInk, 'middle', '700'))
  const c4a = [[0, 1, 0, 1], [1, 0, 1, 0], [0, 1, 0, 1], [1, 0, 1, 0]]
  const c4a2 = dm602Mul(c4a, c4a)
  const gx = 452, gy = 88, gc = 42
  for (let j = 0; j < 4; j++) parts.push(dm602Txt(gx + j * gc + gc / 2 - 1, gy - 8, `${j + 1}`, 10, dm602c.tealInk, 'middle', '700'))
  for (let i = 0; i < 4; i++) {
    parts.push(dm602Txt(gx - 10, gy + i * gc + gc / 2 + 4, `${i + 1}`, 10, dm602c.tealInk, 'end', '700'))
    for (let j = 0; j < 4; j++) {
      const val = c4a2[i][j]
      const hot = (i === 0 && j === 2) || (i === 1 && j === 3)
      parts.push(dm602Rect(gx + j * gc + 1, gy + i * gc + 1, gc - 4, gc - 4, 5,
        hot ? dm602c.panel2 : dm602c.white, 1, hot ? dm602c.orange : (val > 0 ? dm602c.green : dm602c.faint), hot ? 2.2 : 1.3))
      parts.push(dm602Txt(gx + j * gc + gc / 2 - 1, gy + i * gc + gc / 2 + 4, `${val}`, 12, dm602c.ink, 'middle', '700'))
    }
  }
  parts.push(dm602Txt(560, 282, 'diagonal 2, 2, 2, 2 = the four degrees; opposite corners 2 — adjacent 0', 9.5, dm602c.tealInk, 'middle'))
  parts.push(dm602Txt(380, 316, 'the square’s census: every vertex degree 2, so every diagonal entry of A² reads 2 — the diagonal law holds on every register', 9.5, dm602c.tealInk, 'middle'))
  return dm602Svg(760, 330, 'The squared adjacency matrix of the four-cycle computed, both two-walks drawn',
    'Left panel: the square with vertices 1, 2, 3, 4; amber arrows trace the walk 1-2-3 and dashed orange arrows trace the walk 1-4-3, the two 2-walks from 1 to 3. Right panel: the computed square of the adjacency matrix, a four by four grid with diagonal entries 2, opposite-corner entries 2 highlighted, and adjacent entries 0. A note states the diagonal reads the degrees.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the invariant refutation on a new pair:      */
/* P4 ∪ K2 versus P3 ∪ P3 — same degree sequence 1,1,1,1,2,2,       */
/* different component censuses {4, 2} versus {3, 3} — not isomorphic */
/* ------------------------------------------------------------------ */
const dm602S4 = (): string => {
  const parts: string[] = []
  parts.push(dm602Txt(380, 18, 'SOLVED — A NEW PAIR REFUTED: P4 ∪ K2 VERSUS P3 ∪ P3 — SAME DEGREES, DIFFERENT COMPONENTS', 12, dm602c.ink, 'middle', '700'))
  // left — P4 ∪ K2
  parts.push(dm602Rect(26, 44, 346, 266, 10, dm602c.panel, 0.4, dm602c.sep, 1.6))
  parts.push(dm602Txt(199, 66, 'G — A PATH OF FOUR PLUS A LONE EDGE', 10.5, dm602c.tealInk, 'middle', '700'))
  const px = [70, 150, 230, 310]
  for (let i = 0; i < 3; i++) parts.push(dm602Line(px[i] + 15, 130, px[i + 1] - 15, 130, dm602c.green, 3))
  px.forEach((x, i) => parts.push(dm602Node(x, 130, `${i + 1}`, 14)))
  parts.push(dm602Line(185, 250, 255, 250, dm602c.green, 3))
  parts.push(dm602Node(170, 250, '5', 14))
  parts.push(dm602Node(270, 250, '6', 14))
  parts.push(dm602Badge(199, 296, 'COMPONENT SIZES: 4 + 2', dm602c.white, dm602c.green, dm602c.green, 9))
  // right — P3 ∪ P3
  parts.push(dm602Rect(392, 44, 342, 266, 10, dm602c.white, 0.9, dm602c.sep, 1.6))
  parts.push(dm602Txt(563, 66, 'H — TWO PATHS OF THREE', 10.5, dm602c.tealInk, 'middle', '700'))
  const tx1 = [440, 520, 600]
  for (let i = 0; i < 2; i++) parts.push(dm602Line(tx1[i] + 15, 130, tx1[i + 1] - 15, 130, dm602c.green, 3))
  tx1.forEach((x, i) => parts.push(dm602Node(x, 130, `${i + 1}`, 14)))
  const tx2 = [440, 520, 600]
  for (let i = 0; i < 2; i++) parts.push(dm602Line(tx2[i] + 15, 250, tx2[i + 1] - 15, 250, dm602c.green, 3))
  tx2.forEach((x, i) => parts.push(dm602Node(x, 250, `${i + 4}`, 14)))
  parts.push(dm602Badge(563, 296, 'COMPONENT SIZES: 3 + 3', dm602c.white, dm602c.green, dm602c.green, 9))
  // the shared register + the verdict
  parts.push(dm602Rect(120, 322, 520, 26, 6, dm602c.panel, 1, dm602c.sep, 1.6))
  parts.push(dm602Txt(380, 340, 'both: 6 vertices · 4 edges · degree sequence 1, 1, 1, 1, 2, 2 — identical', 9.5, dm602c.ink, 'middle', '700'))
  parts.push(dm602Txt(380, 366, 'the component census {4, 2} versus {3, 3} REFUTES — an isomorphism carries components to components, and these multisets differ: NOT isomorphic', 10, dm602c.red, 'middle', '700'))
  return dm602Svg(760, 380, 'The invariant refutation on the pair: a path of four plus an edge, against two paths of three',
    'Left panel: graph G drawn as a four-vertex path above and a separate two-vertex edge below, labelled component sizes 4 plus 2. Right panel: graph H drawn as two separate three-vertex paths, labelled component sizes 3 plus 3. A strip beneath states both graphs have six vertices, four edges and degree sequence 1, 1, 1, 1, 2, 2; a red verdict line states the component census refutes isomorphism.', parts)
}

/**
 * part-dm602.ts — DM RUN 6 seat B. Discrete Mathematics 6.2
 * 'Representation and Isomorphism'. The authored body rides the
 * staged-saves protocol per spec-dm602.md; every number below is
 * engine-pinned by scripts/pins_dm6.py (dm602 section, 81/81 green).
 */
export const lessonDm602: Lesson = {
  id: 'dm-representation-and-isomorphism',
  number: '6.2',
  title: 'Representation and Isomorphism',
  objectives: [
    'Represent one and the same graph in the three storages — adjacency list, adjacency matrix, incidence matrix — and translate between them on the pinned friendship register of five friends and seven handshakes.',
    'Compute the adjacency matrix of the friendship register, read its row sums as the degree register 3, 3, 3, 2, 3, and use its symmetry and zero diagonal as the fingerprints a simple undirected graph leaves in storage.',
    'Square the adjacency matrix and price the 2-walk census — the lone A-to-B walk through C at A2[A][B] = 1, the three closed walks A-B-A, A-C-A, A-E-A at A2[A][A] = 3 — then state the general n-walk law with its induction proof.',
    'Define graph isomorphism as a relabelling — a bijection of the vertices carrying edges to edges — exhibit the 4! = 24 relabellings of P4 as one isomorphism class, and confirm sameness by constructing the bijection.',
    'Run the seven invariants — vertex count, edge count, degree sequence, connectivity, cycle lengths, bipartiteness, chromatic number — on the classic pair C6 versus C3+C3, where the component census 1 versus 2 is the witness that equal degrees never force isomorphism.',
    'Explain the method’s honest limit — invariants refute, never confirm — and hand the adjacency-matrix product to the Linear Algebra book by name, keeping for this chapter only what the product counts.',
  ],
  concepts: [
    'adjacency list',
    'adjacency matrix',
    'incidence matrix',
    'matrix powers count walks',
    'isomorphism as relabelling',
    'invariants',
  ],
  prerequisites: [
    'dm-graphs-and-their-vocabulary',
    'aa-matrices-the-rectangular-census',
  ],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The sixth chapter opened with the object itself: a graph is a set of vertices and a set of edges, two sets and nothing more, and lesson 6.1 pinned the register the whole chapter runs on — five friends A through E, seven handshakes, degrees 3, 3, 3, 2, 3, degree sequence 2, 3, 3, 3, 3, the handshake lemma summing 14 = 2 × 7. That lesson drew graphs and read their first census: degrees, special families, the extremal law. This lesson does the next thing a mathematician does with a beautiful abstract object — it puts the object to work, and to put a graph to work a machine must first HOLD one. A graph has no drawing, no order, no geometry: it is pure membership. The moment a computer, an exam, or a colleague must store it, a choice appears, and the choice is not cosmetic: the same friendship register can live in at least three physical homes, and each home answers one question instantly and the other questions slowly.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was engine-checked before a word of this prose existed. First, the three storages — adjacency list, adjacency matrix, incidence matrix — and the honest census of which storage fits which job. Second, the list: the friendship register stored vertex by vertex, with B’s list pinned as {A, C, D} and the CS shelf’s Data Structures book named as the home of the craft. Third, the matrix: the 5 × 5 grid written in full, its row sums reading the degree register 3, 3, 3, 2, 3, symmetric with a zero diagonal — and then the square, A², whose (A, B) entry is 1 (the single 2-walk A-C-B) and whose (A, A) entry is 3 (the closed walks A-B-A, A-C-A, A-E-A), the general n-walk law stated and proved, reachability as the ladder A + A² + A³ + ⋯ with Warshall’s cousin recalled from lesson 5.1. Fourth, the incidence register: the 5 × 7 grid in which every column sums to exactly 2. Fifth, isomorphism: the bijection definition, P4 relabelled as still P4, and the classic pair — C6 against C3+C3, both carrying the degree sequence 2, 2, 2, 2, 2, 2, yet parted by the component census 1 against 2 — run through the seven invariants, with the honest warning that invariants refute, never confirm. Sixth, the exam shape: the GATE CS register, and the arc that hands this machinery to 6.3’s bipartite world and 6.4’s traversal questions.',
    },
    /* -------------------------------------------------------------- */
    /* 1. WHY REPRESENTATION MATTERS                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why Representation Matters' },
    {
      kind: 'para',
      text: 'Take the definition seriously for one more moment: a graph $G = (V, E)$ is a set of vertices and a set of two-element subsets of it — membership, all the way down. No drawing is the graph, because a drawing adds ink, crossings and positions the definition never licensed; no storage is the graph either, because a storage must add an ORDER — vertices listed first-to-last, edges indexed one-by-one — that the definition also never licensed. The friendship register of lesson 6.1 is one object: five friends $A$ through $E$, seven handshakes, the edge set $\\{AB, AC, BC, BD, CE, DE, AE\\}$. The moment a machine must hold that object — a database, an exam script, a network router — the mathematician faces the machine’s question: in what SHAPE shall I keep it? This chapter gives three honest answers, and the three answers are not interchangeable: they store the same truth and serve different jobs, the way a phone book, a seating chart and a map of the city all store the same people.',
    },
    {
      kind: 'para',
      text: 'The three storages, previewed in one breath each. The ADJACENCY LIST gives every vertex its own register of neighbours: five short lists for five friends, fourteen entries in all. The ADJACENCY MATRIX spreads the same membership across a 5 × 5 grid of zeros and ones — one row and one column per vertex, entry $(i, j)$ carrying 1 exactly when friends $i$ and $j$ shook hands. The INCIDENCE MATRIX indexes by EDGES instead of vertices: a 5 × 7 grid, one column per handshake, each column naming the two friends its edge joins. Three homes, one graph — and the translator’s craft of this lesson is walking the same register from home to home without losing or inventing a single edge. Run the census now: the list holds $n + 2e$ entries (here $5 + 14 = 19$ counting the vertex heads), the adjacency matrix holds $n²$ cells (here 25), the incidence matrix holds $n \\times e$ cells (here 35). At five vertices the differences are pocket change; at a million vertices they decide which questions can be asked at all.',
    },
    {
      kind: 'table',
      caption: 'The storage census — which home for which job. All three rows store the SAME friendship register with the same seven edges; they differ in space, in the question each answers in one step, and in the world each naturally serves. The census is the machine’s question answered honestly, and the exam register asks it in costume: hand a candidate any one storage and every property of this lesson is still computable from it.',
      head: ['the storage', 'the space it takes', 'the one-step question', 'the world it suits'],
      rows: [
        ['adjacency list', 'one list per vertex — 14 entries here; $n + 2e$ in general', '“who are the neighbours of $v$?” — read $\\deg(v)$ entries', 'sparse graphs; the CS shelf’s linked storage'],
        ['adjacency matrix', 'an $n \\times n$ grid of 0s and 1s — 25 cells here', '“are $u$ and $v$ adjacent?” — one array access', 'dense graphs; algebra — powers count walks'],
        ['incidence matrix', 'an $n \\times e$ grid — 5 × 7 here, one column per edge', '“which two vertices does THIS edge join?”', 'edge-indexed worlds: networks, multigraphs'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the census row by row, because each cell is a genuine trade. The matrix answers the pair question — are $u$ and $v$ adjacent? — in a single array access, and no other storage can match that; but it pays $n²$ cells for the privilege, and on a sparse register most of those cells are zeros holding no news. The list iterates the neighbours of a vertex in time proportional to the degree, which makes it the natural home of every algorithm that walks a graph vertex by vertex; but it cannot answer the pair question without scanning a list, and a dense register makes its linked storage slower than the matrix it was meant to beat. The incidence register is the only one that treats an EDGE as a first-class citizen with its own index — name the handshake, read its column — which matters precisely when the edges, not the vertex pairs, carry the identity: parallel edges, edge deletions, the network world. The friendship register is small enough to live anywhere; the honest skill is knowing which home a NEW register deserves, and the three sections that follow walk it into each home in turn.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Three storages, one truth — pick per task, never per fashion',
      text: 'The adjacency list, the adjacency matrix and the incidence matrix carry exactly the same graph — each can be rebuilt from either of the others — so the choice between them is never about truth, only about work. Need the neighbours of one vertex, again and again? The list. Need adjacency checks between arbitrary pairs, or the algebraic machinery of this lesson’s third section? The matrix. Need to name, count or delete edges as things in themselves? Incidence. The GATE CS register knows this and deliberately hands you the awkward storage for the question asked — a matrix when a neighbour scan is wanted, a list when a pair query is wanted — pricing the translation skill this lesson drills. Master all three homes and no exam costume can strand you in the wrong one.',
    },
    {
      kind: 'para',
      text: 'One cross-reference before the storages begin, because the deepest result of this lesson stands on another book’s foundation. The adjacency matrix is a MATRIX — a rectangular census of numbers, exactly the object the Linear Algebra book builds from first principles in its opening chapter, which this lesson names as a prerequisite: the rectangular census, the product of a row with a column, the transpose. When this lesson squares the friendship matrix and reads walks out of the product, the ALGEBRA of that product — its definition, its associativity, the laws of transposes — belongs to the Linear Algebra book, and this chapter will borrow all of it by name and re-teach none of it. What this chapter OWNS is what the product COUNTS: multiplied adjacency matrices are walk censuses, and that interpretation is graph theory, not algebra. The division of labour is the whole library’s standing contract — no duplication, only cross-reference — and it pays both ways: the algebra shelf gets a live application, and this lesson gets to spend its entire word budget on the counting.',
    },

    /* -------------------------------------------------------------- */
    /* 2. THE ADJACENCY LIST                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Adjacency List' },
    {
      kind: 'para',
      text: 'Walk the register into its first home. The adjacency list keeps, for each vertex $v$, one honest register: the list of every neighbour of $v$ — every friend who shook hands with $v$. No ceremony, no grid: five vertices, five lists, and the whole graph is stored. For the friendship register the five lists read: $A \\to \\{B, C, E\\}$, then $B \\to \\{A, C, D\\}$ — the engine-pinned list of this lesson, highlighted in Figure F1 — then $C \\to \\{A, B, E\\}$, then $D \\to \\{B, E\\}$, and finally $E \\to \\{A, C, D\\}$. Count the entries as you read them: $3 + 3 + 3 + 2 + 3 = 14$. Fourteen entries for seven handshakes — every edge written twice, once at each end — and the storage has just re-proved the handshake lemma of lesson 6.1 without a single sum over degrees: the list census IS the degree register, each row’s length being its vertex’s degree.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Adjacency list',
      text: 'The ADJACENCY LIST of a graph $G = (V, E)$ is the collection $\\{N(v) : v \\in V\\}$, where $N(v) = \\{u : \\{u, v\\} \\in E\\}$ is the neighbourhood of $v$ — one list per vertex, each list naming exactly the neighbours of that vertex. Thus the list stores the graph in $n$ lists totalling $2e$ entries (each edge appears in the lists of both its ends), the length of list $v$ IS the degree $\\deg(v)$, and a vertex never appears in its own list — a simple graph carries no loops, so the list’s version of a zero diagonal is simply that no row names its owner.',
    },
    {
      kind: 'figure',
      caption: 'The friendship register in its first storage. Left: the graph itself, drawn planar — the outer ring $A$-$B$-$D$-$E$ with $C$ inside, all seven handshakes green, each vertex badged with its degree 3, 3, 3, 2, 3. Right: the five adjacency lists, one row per vertex, with B’s pinned register {A, C, D} highlighted — B shook hands with exactly A, C and D. The strip beneath: fourteen entries in all, each handshake stored twice, once at each end — the handshake lemma in its storage voice — and the twin observation that B and E carry the identical list {A, C, D}.',
      svg: dm602F1(
        'The friendship graph with its five adjacency lists beside it, the pinned list of B highlighted',
        'Left panel: the friendship graph with five labelled vertices, seven green edges and a degree badge under each vertex reading deg 3 for A, B, C and E and deg 2 for D. Right panel: five adjacency-list rows, A to the list B, C, E; B to the list A, C, D highlighted with an orange frame and badge as the pinned register; C to A, B, E; D to B, E; E to A, C, D, each with a degree count. A strip beneath states fourteen entries in all, each of the seven handshakes stored twice, and that B and E share the same list.',
      ),
    },
    {
      kind: 'para',
      text: 'Two small laws live inside those five lists, and both will echo through every later storage. FIRST: no vertex lists itself. A simple graph has no loops, so A’s row names B, C, E and never A — the list-world image of the zero diagonal the matrix will show as literal zeros on its main diagonal. SECOND: the lists of B and E read identically — both $\\{A, C, D\\}$. Two vertices with the same neighbourhood are called TWINS, and here they are false twins (same neighbours, not adjacent to each other); the phenomenon is structural, not typographical, and it will return twice — as two identical rows of the adjacency matrix, and as an isomorphism of the register with itself that simply swaps B and E while nothing else moves. The register already contains a relabelling hiding inside it, and the last section of this lesson is where such relabellings get their formal name.',
    },
    {
      kind: 'para',
      text: 'The CS shelf owns the craft here, and this lesson names the shelf rather than re-teaching it: the Data Structures book’s linked storage. An adjacency list IS an array of linked lists — one head pointer per vertex, one node per neighbour — and its costs are exactly the costs that book computes: enumerating the neighbours of $v$ takes $O(\\deg v)$ reads, not $O(n)$; scanning the whole graph takes $O(n + 2e)$; and the space bill is $\\Theta(n + e)$, linear in the honest size of the register rather than quadratic in the number of vertices. That bill is why sparse graphs live here: the friendship register pays fourteen entries, while the adjacency matrix would pay twenty-five cells for the same seven edges — and a road network with a million junctions and three roads each pays about three million entries where a matrix would demand a TRILLION cells, most of them zeros. Every BFS and DFS the Algorithms book implements, every network adjacency a router keeps, is this storage at scale.',
    },
    {
      kind: 'para',
      text: 'And the honest cost of the list, because every storage’s weakness is the next storage’s pitch. The list cannot answer the pair question in one step: “did $A$ shake hands with $D$?” forces a scan of A’s list — three entries here, manageable, but $\\deg(A)$ in general, with no shortcut and no worst-case better than that. The list has no pair-indexed memory: nothing about the pair $(A, D)$ is directly stored anywhere, only A’s row of friends and D’s row of friends, and the question must be answered by walking one row. The adjacency matrix of the next section exists precisely to make that question — arbitrary pair, one access — the cheapest question in the room. Storage design is the art of pre-paying for the question you will actually be asked; the list pre-pays for neighbour scans, the matrix for pair queries, and the register that keeps getting the wrong question asked of it is the register whose author picked the wrong home.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE ADJACENCY MATRIX AND ITS POWERS                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Adjacency Matrix and Its Powers' },
    {
      kind: 'para',
      text: 'Second home, and the one this lesson will keep for its deepest result. Fix the vertex order — $A$, $B$, $C$, $D$, $E$ is the register’s standing order, and a DIFFERENT order writes a different matrix, a point the isomorphism section will turn into a law. The adjacency matrix $A$ is the 5 × 5 grid whose entry $A[i][j]$ is 1 when $\\{v_i, v_j\\}$ is an edge and 0 when it is not. Write the friendship register’s matrix out in full, row by row, exactly as the engine computed it: row $A$ reads $0\\ 1\\ 1\\ 0\\ 1$; row $B$ reads $1\\ 0\\ 1\\ 1\\ 0$; row $C$ reads $1\\ 1\\ 0\\ 0\\ 1$; row $D$ reads $0\\ 1\\ 0\\ 0\\ 1$; row $E$ reads $1\\ 0\\ 1\\ 1\\ 0$. Seven 1s? Count again — the grid carries fourteen 1s, because every handshake writes two of them, one in each direction; and notice, before any theorem arrives, that row $B$ and row $E$ are the SAME row — the twins of the list section, now visible as printed fact.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Adjacency matrix',
      text: 'Fix an ordering $v_1, v_2, \\ldots, v_n$ of the vertices of $G$. The ADJACENCY MATRIX of $G$ (in that order) is the $n \\times n$ zero-one matrix $A$ with $A[i][j] = 1$ exactly when $\\{v_i, v_j\\} \\in E$, and $A[i][j] = 0$ otherwise. Thus row $i$ is $v_i$’s complete handshake register — the matrix form of the adjacency list — and the matrix stores a LABELLED graph: reorder the vertices and the same graph produces a different matrix (its rows and columns permuted together), so the matrix is a property of the graph PLUS an order, never of the graph alone.',
    },
    {
      kind: 'figure',
      caption: 'The friendship register in its second storage. The 5 × 5 grid in vertex order A, B, C, D, E: green cells carry the 1s, faint cells the 0s, the amber-outlined main diagonal is all zeros — no loops, a simple graph — and the dashed pair (A, B) and (B, A) marks the mirror: both cells carry 1, one handshake written twice. Right: the three fingerprints every simple undirected graph leaves in this storage. The row-sum column: 3, 3, 3, 2, 3 — the degree register of lesson 6.1, now a law of storage. The strip beneath: fourteen 1s in the whole grid, 2 × 7, the handshake lemma in its second voice.',
      svg: dm602F2(
        'The adjacency matrix of the friendship graph drawn as a grid, with row sums, mirror pair and zero diagonal marked',
        'A five by five grid labelled by rows A to E and columns A to E: ones drawn as green filled cells and zeros as faint outlined cells. The main diagonal cells carry amber outlines and all read zero. A dashed amber frame marks the mirror pair of cells A-B and B-A, both one. A row-sum column at the right reads 3, 3, 3, 2, 3. Three cards at the right state the fingerprints: row sums equal degrees, the matrix is symmetric, the diagonal is zero. A strip beneath states the fourteen ones equal twice the seven edges.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The row-sum law — degrees, read straight off storage',
      text: 'For a simple undirected graph with adjacency matrix $A$: the sum of row $i$ equals $\\deg(v_i)$, the sum of column $i$ equals $\\deg(v_i)$, and the whole grid holds exactly $2e$ ones. PROOF: row $i$ carries a 1 for each neighbour of $v_i$ and nothing else — one 1 per edge at $v_i$’s end — so its sum IS the degree; each edge $\\{v_i, v_j\\}$ deposits one 1 in row $i$ and one 1 in row $j$, so the grid total is twice the edge count. Thus the row sums of $A$ are the degree register (on the friendship register: 3, 3, 3, 2, 3), and the handshake lemma $\\sum \\deg = 2e$ becomes the storage identity “the ones of $A$ number twice the edges” — the same lemma in its second voice.',
    },
    {
      kind: 'para',
      text: 'Three fingerprints, and each one is an IF-AND-ONLY-IF that the exam register prices. SYMMETRY: $A = Aᵀ$ — entry $(i, j)$ equals entry $(j, i)$ always — because an undirected edge writes both cells at once; break the symmetry and you have described a DIGRAPH, an arrow-world object with its own storages, not this chapter’s simple register. ZERO DIAGONAL: every $(i, i)$ entry is 0, because a simple graph has no loops — light the diagonal with a single 1 and you have licensed the vertex shaking its own hand. ROW SUMS: the degree register, by the law just proved. Hand a candidate ANY of these three facts in reverse — “the matrix is symmetric with zero diagonal and row sums 3, 3, 3, 2, 3” — and the graph is already substantially known: three fingerprints, three free properties, no multiplication performed. The friendship register passes all three, and Figure F2 pins them cell by cell.',
    },
    {
      kind: 'para',
      text: 'Now the result that makes this storage the algebraic one. Square the matrix — an ordinary matrix product, the mechanics owned by the Linear Algebra book — and read what the square knows: the $(i, j)$ entry of $A²$ counts the WALKS of length exactly 2 from $v_i$ to $v_j$. Price both pinned entries of the friendship register before the general law. The entry A2[A][B] = 1: a 2-walk $A \\to k \\to B$ needs a middle vertex $k$ adjacent to BOTH ends — $A$’s neighbours are $B$, $C$, $E$; of those, adjacent to $B$ is only $C$ (the register has no $E$-$B$ edge — check it: E’s list is $\\{A, C, D\\}$); so the single 2-walk is A-C-B. The entry A2[A][A] = 3: a closed 2-walk at $A$ is $A \\to k \\to A$ through a neighbour $k$, and $A$ has exactly three neighbours — A-B-A, A-C-A, A-E-A, three walks, entry 3. One entry counts routes BETWEEN two vertices, the other counts RETURNS, and both counts fell out of pure multiplication.',
    },
    {
      kind: 'figure',
      caption: 'The square of the register, A², and the 2-walk census it computes. Left: the friendship register with A’s three edges green — each one is a closed 2-walk A-B-A, A-C-A, A-E-A — and the amber two-arrow route A-C-B drawn, the lone 2-walk from A to B, C being the only vertex adjacent to both. Right: the computed A² grid, entry (A, A) = 3 highlighted orange (the three closed walks) and entry (A, B) = 1 highlighted amber (the single shared-neighbour route); the row-sum column reads 9, 8, 9, 6, 8 — each row sums to its vertex’s neighbours’ degrees. The strip: the (i, j) entry of A² is the dot product of row i with column j, one term per candidate middle vertex.',
      svg: dm602F3(
        'The squared adjacency matrix with its two pinned entries, and the walks drawn on the graph',
        'Left panel: the friendship graph with A’s edges to B, C and E drawn thick green, each labelled as a closed two-walk, and amber arrows tracing A to C to B, the only two-walk from A to B. Right panel: the computed square of the adjacency matrix as a five by five grid of counts, with the entry A-A equal 3 highlighted orange and the entry A-B equal 1 highlighted amber, and a row-sum column reading 9, 8, 9, 6, 8. A strip beneath states the entry formula as a dot product with one term per candidate middle vertex, and that the walks counted have length exactly two.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The walk-counting law — matrix powers count walks',
      text: 'For a graph with adjacency matrix $A$ (any vertex order), the $(i, j)$ entry of $Aⁿ$ equals the number of walks of length exactly $n$ from $v_i$ to $v_j$ — for every $n \\geq 1$. PROOF by induction on $n$. BASE $n = 1$: $A[i][j] = 1$ exactly when one edge joins $v_i$ to $v_j$ — and a walk of length 1 IS an edge. STEP: a walk of length $n$ from $v_i$ to $v_j$ is a walk of length $n - 1$ from $v_i$ to some $v_k$ followed by the edge $v_k$ to $v_j$; grouping these walks by their last-but-one vertex $k$ multiplies the counts — $Aⁿ⁻¹[i][k] \\cdot A[k][j]$ — and summing over $k$ is exactly the dot product the matrix product performs. Thus $Aⁿ$ is a census of $n$-walks: to count walks, multiply matrices — the algebra is Linear Algebra’s, the counting is graph theory’s, and the two books meet on this one grid.',
    },
    {
      kind: 'para',
      text: 'Run the law over the full square of the register — every entry below engine-computed — and read the census like a customs officer. The diagonal of $A²$ reads $3, 3, 3, 2, 3$: exactly the degree register, because a closed 2-walk at $v$ is a step to a neighbour and straight back, one per neighbour — and since a simple graph never repeats the outbound edge, the diagonal of $A²$ IS the degree list on ANY register (the L6 ladder makes this a proof). The row sums read $9, 8, 9, 6, 8$: each row sums to the sum of its vertex’s NEIGHBOURS’ degrees — A’s friends B, C, E shake 3, 3, 3 hands apiece, totalling 9. And one entry is a small lecture on its own: A2[B][D] = 0, even though B and D ARE adjacent — the handshake B-D is a walk of length 1, and $A²$ counts walks of length EXACTLY 2, of which B to D has none, for B and D share no common neighbour. Adjacency does not imply a shared neighbour; the two storages of “near” are different censuses.',
    },
    {
      kind: 'table',
      caption: 'The A² register, read entry by entry — every number below computed by the engine from the pinned friendship register, and each row a two-minute exam skill. The last row is the diagonal law that the L6 ladder proves for every simple graph: the diagonal of A² is the degree register, whatever the graph.',
      head: ['the entry', 'the value', 'the walks it counts'],
      rows: [
        ['A2[A][B]', '1', 'the lone A-to-B 2-walk: A-C-B — C is the only common neighbour of A and B'],
        ['A2[A][A]', '3', 'the closed walks A-B-A, A-C-A, A-E-A — exactly one per neighbour of A'],
        ['A2[B][D]', '0', 'no 2-walk B to D at all — adjacent, yet sharing no neighbour: length 1 and length 2 are different censuses'],
        ['the diagonal', '3, 3, 3, 2, 3', 'the degree register itself — the diagonal of A² is the degree list of any simple graph'],
        ['the row sums', '9, 8, 9, 6, 8', 'each row sums to its vertex’s neighbours’ degrees — A’s friends shake 3 + 3 + 3 = 9 hands'],
      ],
    },
    {
      kind: 'para',
      text: 'The walk ladder does not stop at the second rung, and one question of the exam register — REACHABILITY — is answered by climbing it. Vertex $u$ reaches vertex $v$ when SOME walk joins them, of any length; since a shortest walk repeats no vertex, lengths up to $n - 1$ suffice; so the reachability census is the sum $A + A² + A³ + \\cdots$ truncated at length $n - 1$, and an entry is positive exactly when the pair is connected by a walk. On the friendship register the ladder needs only two rungs: the grid $A + A²$ (drawn in Figure F9) is positive in EVERY cell — every pair of friends stands within two steps of each other — so the register has DIAMETER 2, the maximum of the minimum walk lengths. Lesson 5.1 met this question on relations and named the machine that answers it without multiplying anything: Warshall’s $O(n³)$ reachability algorithm, whose graph-world cousin computes the same census by OR-ing routes through one waypoint at a time. The Algorithms shelf on the CS bookcase owns the analysis; this chapter owns the fact that the census and the ladder agree.',
    },
    {
      kind: 'figure',
      caption: 'The reachability ladder. Three grids side by side: A — the walks of length 1, the seven handshakes themselves; A² — the walks of length exactly 2, its diagonal reading 3, 3, 3, 2, 3, the degree register again; and A + A² — walks of length at most 2, with NO zero entry anywhere: every pair of friends stands within two steps. The friendship circle has diameter 2. The strip beneath: reachability is the sum of the powers up to length n − 1, and Warshall’s O(n³) machine — lesson 5.1’s relation-world cousin — computes it without a single matrix product.',
      svg: dm602F9(
        'The reachability ladder: A, A squared, and their sum, showing the friendship register has diameter two',
        'Three five by five grids side by side. The first, A, shows the adjacency ones in green, the handshakes. The second, A squared, shows the computed two-walk counts with diagonal entries 3, 3, 3, 2, 3 noted as the degrees. The third, A plus A squared, shows the summed counts, all positive, tinted green throughout, noted as no zeros, diameter two. A strip beneath states reachability as the sum of powers up to length n minus one and names Warshall’s cubic machine from lesson 5.1 as the cousin that computes it.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Walks are not paths — the census counts returns',
      text: 'A WALK may repeat vertices and edges — that is what A2[A][A] = 3 counts: the walks A-B-A, A-C-A, A-E-A all revisit $A$. A PATH repeats nothing. So the walk-counting law never directly counts paths: on a grid with many short cycles the same path is counted once per walk that extends it, and adjacent entries can even read 0 for well-connected pairs (A2[B][D] = 0 while B and D share an edge). The honest uses of the law: counting walks — always correct; testing reachability via the ladder sum — correct; counting triangles through the diagonal of $A³$ — correct, because a closed 3-walk on three distinct vertices IS a triangle, twice per direction per corner (the L5 ladder prices it). If an exam item says PATH, read it twice before answering with a matrix entry.',
    },
    {
      kind: 'para',
      text: 'Close the section with the division of labour stated once more, because the temptation to re-teach is real. The product $A \\cdot A$ is a matrix product: its definition, its $O(n³)$ cost, associativity, the transpose law $(A A)ᵀ = Aᵀ Aᵀ$ — all of that is the Linear Algebra book’s ground, banked in its first chapter, and this lesson has leaned on it by name while proving none of it. What this chapter added is the DICTIONARY: entry $(i, j)$ of the product counts walks, the diagonal counts returns, the ladder sums reachability — meanings, not mechanics. It is the same contract the library holds everywhere: calculus owns the derivative, physics owns what it measures; algebra owns the product, graph theory owns what it counts.',
    },

    /* -------------------------------------------------------------- */
    /* 4. THE INCIDENCE MATRIX                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Incidence Matrix' },
    {
      kind: 'para',
      text: 'Third home, and the one that finally gives the EDGES their own address. The adjacency storages index by vertex pairs; the incidence matrix indexes one full dimension by edges themselves. Fix the vertex order $A, B, C, D, E$ and the edge order the engine pins — $e_1 = AB$, $e_2 = AC$, $e_3 = BC$, $e_4 = BD$, $e_5 = CE$, $e_6 = DE$, $e_7 = AE$ — and build the 5 × 7 grid whose entry $M[v][e]$ is 1 when $v$ is an end of $e$ and 0 otherwise. Column $e_1 = AB$ reads $1, 1, 0, 0, 0$ — A and B, the two ends, and nobody else. Column $e_5 = CE$ reads $0, 0, 1, 0, 1$. Every column is the same shape: exactly two 1s, because every edge has exactly two ends — read all seven columns in Figure F4 and the pattern never breaks. The incidence law is that unbroken pattern, and it holds for every simple graph that ever was.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Incidence matrix',
      text: 'Fix an ordering of the vertices $v_1, \\ldots, v_n$ and of the edges $e_1, \\ldots, e_m$ of $G$. The INCIDENCE MATRIX of $G$ is the $n \\times m$ zero-one matrix $M$ with $M[i][j] = 1$ exactly when $v_i$ is an endpoint of $e_j$, and $M[i][j] = 0$ otherwise. Thus each COLUMN is the edge it names — its two 1s mark the two ends — and each ROW is its vertex’s handshake register spread across the edge columns: row $i$ sums to $\\deg(v_i)$, and the grid holds $2m$ ones in all, each edge counted once per end.',
    },
    {
      kind: 'figure',
      caption: 'The friendship register in its third storage. The 5 × 7 incidence grid: columns e1 through e7 named by their edges AB, AC, BC, BD, CE, DE, AE; green cells carry the 1s, and every column carries exactly two of them — the two ends of its handshake — with the column-sum row reading 2, 2, 2, 2, 2, 2, 2 in orange chips. The row-sum column at the right: 3, 3, 3, 2, 3, the degree register again. Fourteen 1s in the whole grid, 2 × 7, the handshake lemma in its third voice. The cards: the incidence law, rows = degrees, and the edge-indexed world.',
      svg: dm602F4(
        'The incidence matrix of the friendship graph, five rows by seven edge columns, every column summing to two',
        'A five by seven grid: rows labelled A to E, columns labelled e1 AB through e7 AE, ones drawn green and zeros faint. Beneath each column an orange chip reads the column sum 2, for all seven columns; at the right a row-sum column reads 3, 3, 3, 2, 3 with header sigma deg. Three cards at the right state the incidence law (every column sums to two, an edge joins exactly two vertices), rows sum to degrees, and the edge-indexed reading: name the edge, read its two ends. A strip beneath states the fourteen ones equal twice the seven edges.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The incidence law — every column sums to 2',
      text: 'For any simple graph, every column of the incidence matrix sums to exactly 2, every row $i$ sums to $\\deg(v_i)$, and the grid holds exactly $2m$ ones. PROOF: a column IS an edge, an edge is a two-element set, and its two 1s sit precisely at its two endpoint rows — so the column sum is 2 by the definition of an edge; a row carries one 1 per edge at its vertex’s end, so it sums to the degree; and counting ones by columns gives two per edge, $2m$ in all. Thus the same handshake lemma that the list proved in fourteen entries and the adjacency matrix proved in fourteen 1s is proved a third time in the same fourteen 1s, differently arranged — three storages, one lemma, three voices.',
    },
    {
      kind: 'para',
      text: 'When does incidence beat adjacency? Whenever the EDGE, not the vertex pair, is the thing with the name. Networks keep edges as first-class records — this fibre, this road, this flight — and the incidence column is exactly that record: a column per edge, its two 1s naming its ends, deletions implemented by zeroing one column. Multigraphs are the sharper case: two parallel bridges joining the same two banks get TWO columns in an incidence matrix, each honestly its own edge, while an adjacency matrix would have to write the entry 2 and LOSE which bridge was which — lesson 6.4 stores Königsberg’s seven bridges across four lands, and the register that keeps the bridges individually nameable is this one. The cost is the same as the adjacency matrix’s weakness in reverse: incidence cannot answer the pair question either — “are $u$ and $v$ adjacent?” means scanning all $m$ columns for one that lights both rows — so the edge-indexed home buys edge-identity by paying pair-blindness. Three homes, three questions, and by now the census table of section one should read like a timetable you have personally ridden.',
    },
    {
      kind: 'para',
      text: 'One more structural echo before the section closes, because the register keeps teaching the same lesson in every storage. The twins B and E share the adjacency list $\\{A, C, D\\}$; their adjacency rows are identical; and now their incidence rows are not identical but EQUAL UP TO EDGE ORDER — B’s 1s sit in columns $e_1, e_3, e_4$ (AB, BC, BD) and E’s in columns $e_5, e_6, e_7$ (CE, DE, AE), both rows summing to 3. Structure survives every translation; only the ink changes. That is the whole craft of representation: know what each home stores exactly (vertex-pair adjacency, vertex-local neighbourhoods, edge-endpoint incidence), know what each home only stores up to (vertex order, edge order), and translate deliberately — the isomorphism question of the next section is precisely the mathematics of what survives ALL translations at once.',
    },
    /* -------------------------------------------------------------- */
    /* 5. ISOMORPHISM — SAME GRAPH, DIFFERENT DRAWING                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Isomorphism — Same Graph, Different Drawing' },
    {
      kind: 'para',
      text: 'Turn the storage question around and the deepest question of the chapter appears. Two drawings sit on the desk — same number of vertices, same number of edges, but the labels differ and the ink sits differently. One graph, or two? The labels are storage, not structure — that was the moral of the vertex-order paragraph in section three, where reordering the vertices rewrote the adjacency matrix without touching the graph. The labels are the same kind of fiction: friend $A$ is not CALLED $A$ in the mathematics, he simply happens to be called that in this register. Strip every label away and what remains — the pure incidence structure of which vertices join to which — is what the graph IS. Isomorphism is the formal name for the moment two labelled drawings turn out to be that same naked structure twice over: the labels differ, the structure does not.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Graph isomorphism',
      text: 'Graphs $G = (V, E)$ and $G\' = (V\', E\')$ are ISOMORPHIC, written $G \\cong G\'$, when there exists a bijection $f : V \\to V\'$ such that $\\{u, v\\} \\in E$ if and only if $\\{f(u), f(v)\\} \\in E\'$ — a relabelling under which the edge set rides along EXACTLY: every edge lands on an edge, every non-edge on a non-edge. Thus an isomorphism is nothing but a renaming of the vertices with the structure preserved both ways — the iff is what forbids the bijection from inventing or destroying edges — and isomorphism is an equivalence relation on graphs (the identity relabels, the inverse relabels back, composites compose), so graphs sort into ISOMORPHISM CLASSES the way integers sort into remainders.',
    },
    {
      kind: 'figure',
      caption: 'Isomorphism as relabelling, on the smallest honest example. Left: the path P4 with labels 1-2-3-4, edge set {1-2, 2-3, 3-4}. Right: the same path relabelled by the bijection σ (1 ↦ P, 2 ↦ Q, 3 ↦ R, 4 ↦ S), edge set {P-Q, Q-R, R-S} — σ carries each edge to an edge and each non-edge to a non-edge, so σ(P4) is STILL P4. Below: the flip relabelling 1 ↦ S, 2 ↦ R, 3 ↦ Q, 4 ↦ P is an isomorphism of P4 with ITSELF — Aut(P4) = {identity, flip}, order 2. The strip: all 4! = 24 relabellings land on P4 — 12 distinct labelled drawings, ONE isomorphism class.',
      svg: dm602F8(
        'Isomorphism as relabelling: the path P4 under a bijection of its vertex set is still P4',
        'Top card: the bijection sigma maps 1 to P, 2 to Q, 3 to R, 4 to S. Left: a four-vertex path labelled 1, 2, 3, 4 with its edge set listed. Right: a four-vertex path labelled P, Q, R, S with its edge set listed. An amber arrow between the paths marks sigma carrying the left edge set onto the right one. A card beneath states the flip relabelling is an isomorphism of P4 with itself, and that the automorphism group has order 2. A strip states all twenty-four relabellings give P4 back: twelve distinct labelled drawings, one isomorphism class.',
      ),
    },
    {
      kind: 'para',
      text: 'Count the relabellings of P4 honestly, because the count teaches the whole idea in one number. A relabelling is a bijection from the four labels to any four new ones — and there are $4! = 24$ such bijections on a fixed label set. Every single one of them returns a graph isomorphic to P4: relabel the path, get the path — the class has one member, so all 24 relabellings land inside it. Distinct DRAWINGS obtained: twelve, because two relabellings that differ only by the flip (1↦S, 2↦R, 3↦Q, 4↦P) produce the same labelled edge set — 24 divided by the order of Aut(P4), which is 2. The arithmetic $24 / 2 = 12$ is the orbit–counting idea in miniature: relabellings divided by internal symmetries give distinct labellings, and all of them — all 24, all 12, however counted — give ONE isomorphism class. Sameness of this kind costs a bijection to CONFIRM; the class survives every renaming precisely because renaming is all the bijection does.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The isomorphism problem — a complexity story still open at the seams',
      text: 'Confirming isomorphism needs a bijection (easy to CHECK once written down — $O(n²)$ edge comparisons), but finding one or proving none exists is the GRAPH ISOMORPHISM PROBLEM, one of the most famous undecided cases in computational complexity: not known to admit a polynomial-time algorithm, not believed NP-complete, sitting famously in between. Brute force through all $n!$ bijections terminates, so the problem is decidable — but $n!$ is catastrophic. Practical solvers (the CS world’s nauty, and its cousins) decide real instances at thousands of vertices; and in 2015 László Babai announced a QUASIPOLYNOMIAL algorithm — time growing like a modest exponential of a power of the logarithm of $n$ — with the gap in the original proof found and repaired by 2017 (Harald Helfgott’s audit), quasipolynomial confirmed. The moral for this lesson: small registers are decided by hand, exactly as here; the general question remains mathematics at its frontier.',
    },
    {
      kind: 'para',
      text: 'Refuting is the everyday half of the subject — and the exam’s favourite. To show two graphs isomorphic, EXHIBIT the bijection and check it; one witness settles the matter, and the L3 ladder practises exactly that. To show two graphs NOT isomorphic is subtler: a wrong bijection proves nothing (there are $n!$ of them), and failing to find a good one is not evidence — absence of a witness is not a witness of absence. What refutes cleanly is an INVARIANT: a quantity or property that every relabelling preserves, so that if two graphs DISAGREE on it, no bijection can exist. This lesson pins seven, and they are the working toolkit of the entire exam register.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Invariant',
      text: 'A graph INVARIANT is any quantity or property that isomorphic graphs necessarily share — a function of the graph that relabelling cannot change. The seven of this lesson: VERTEX COUNT, EDGE COUNT, DEGREE SEQUENCE, CONNECTIVITY (the number of components), CYCLE LENGTHS (the census of cycle lengths present), BIPARTITENESS, and CHROMATIC NUMBER. Thus invariants give a one-way test: if any invariant differs between two graphs, they are NOT isomorphic — and if every invariant checked AGREES, nothing whatsoever follows, because invariants refute, never confirm.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Isomorphic graphs agree on every invariant',
      text: 'If $f : V \\to V\'$ is an isomorphism, then $G$ and $G\'$ share every invariant: the bijection $f$ pairs vertices ($|V| = |V\'|$), pairs edges ($|E| = |E\'|$), preserves degrees ($\\deg(f(v)) = \\deg(v)$, since $f$ pairs each neighbour of $v$ with a neighbour of $f(v)$), carries walks to walks and therefore COMPONENTS to components and cycles to cycles (a cycle of length $k$ maps to a cycle of length $k$), two-colourings to two-colourings, and colourings to colourings (a proper $k$-colouring of one transfers through $f$ to the other). Thus CONTRAPOSITIVE — the working tool: one differing invariant refutes isomorphism outright; and the LIMIT — the honest converse is FALSE: full agreement on any list of invariants guarantees nothing, as the classic pair now shows.',
    },
    {
      kind: 'para',
      text: 'Meet THE classic pair — the example every textbook reaches for, and the one the engine pinned for this lesson. First graph: $C_6$, the six-cycle — six vertices in one ring, six edges, every vertex of degree exactly 2 (Figure F5). Second graph: $C_3 + C_3$, two disjoint triangles — six vertices in two separate rings of three, six edges, every vertex of degree exactly 2 (Figure F6). Run the first three invariants before touching the fourth. VERTEX COUNT: 6 against 6 — identical. EDGE COUNT: 6 against 6 — identical. DEGREE SEQUENCE: both carry the census line $2, 2, 2, 2, 2, 2$ — the sums even agree by the handshake lemma, $12 = 2 \\times 6$ both times. Three invariants, three identical verdicts, and every one of the three was a genuine test that PASSED — which is exactly why the pair is the canonical trap: a candidate who stops at degree sequences declares these graphs the same and loses the mark in one word.',
    },
    {
      kind: 'figure',
      caption: 'The first half of the classic pair: C6, the six-ring — six vertices, six edges, every vertex of degree exactly 2, one connected component, its cycle census a single 6-cycle, bipartite (the even ring two-colours), chromatic number 2. Walk out of any vertex and six honest steps bring you home. The first three invariants of the census will all match its rival — same size, same regularity — which is precisely why the pair is dangerous to anyone who stops counting too early.',
      svg: dm602F5(
        'The cycle C6 drawn as a hexagon with its full invariant census card',
        'Left panel: a hexagon with six labelled vertices and six green edges, each vertex badged degree 2. Right panel: a census card listing vertices 6, edges 6, every degree 2 with the register 2-regular, degree sequence 2, 2, 2, 2, 2, 2, components 1 connected, cycle census one 6-cycle, bipartite yes even ring, chromatic number 2. A strip beneath states the ring has the same size and regularity as its rival pair, and that the first three invariants will match.',
      ),
    },
    {
      kind: 'figure',
      caption: 'The second half: C3+C3 — two disjoint triangles, six vertices, six edges, every vertex of degree exactly 2, TWO components, its cycle census two 3-cycles, NOT bipartite (an odd ring never two-colours), chromatic number 3. The degree sequence is the identical census line 2, 2, 2, 2, 2, 2 — no list of degrees can tell the ring from the two triangles. The strip beneath: the fourth invariant, connectivity — one component against two — is where they part, and 1 ≠ 2 refutes every candidate bijection at once.',
      svg: dm602F6(
        'Two disjoint triangles drawn side by side with their invariant census card',
        'Left panel: two separate triangles drawn side by side, one labelled 1, 2, 3 and the other 4, 5, 6, each vertex badged degree 2, with a red note that no edge joins a left vertex to a right vertex. Right panel: a census card listing vertices 6, edges 6, every degree 2, degree sequence 2, 2, 2, 2, 2, 2 the same as C6, components 2 disconnected, cycle census two 3-cycles, bipartite no odd rings, chromatic number 3. A strip beneath states the fourth invariant, connectivity, is where the pair parts: one component against two.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the witness. CONNECTIVITY: $C_6$ is one connected component — from any vertex a walk runs to any other, around the ring either way; $C_3 + C_3$ is TWO components — no walk ever crosses from a triangle-1 vertex to a triangle-2 vertex, for the simple reason that no edge does. And an isomorphism carries components to components (walks map to walks under the bijection, so walk-connected pairs map to walk-connected pairs), so a bijection between a 1-component graph and a 2-component graph cannot exist: it would have to split one component’s image across two, breaking edges. The census continues in the same direction for honesty’s sake: CYCLE LENGTHS — $C_6$ carries a 6-cycle and no 3-cycle, $C_3 + C_3$ carries 3-cycles and no 6-cycle; BIPARTITENESS — the even ring two-colours, the odd rings never do; CHROMATIC NUMBER — 2 against 3. Four invariants differ; walking down the engine’s seven-row list, CONNECTIVITY is the first NO found, and that first NO is the whole case.',
    },
    {
      kind: 'table',
      caption: 'The seven-invariants census on the classic pair — the lesson’s centre of gravity, and the exact register the exam asks in multiple-choice costume. The first three rows pass, and passing invariants are silent; the fourth row is the witness that ends the case, and the three after it pile on agreement of a different kind. Read the last column as the method itself: YES rows prove nothing, NO rows prove everything.',
      head: ['the invariant', 'C6 — one ring', 'C3+C3 — two triangles', 'same?'],
      rows: [
        ['vertex count', '6', '6', 'YES — matched'],
        ['edge count', '6', '6', 'YES — matched'],
        ['degree sequence', '2, 2, 2, 2, 2, 2', '2, 2, 2, 2, 2, 2', 'YES — matched, the trap'],
        ['connectivity', 'connected — 1 component', 'disconnected — 2 components', 'NO — THE WITNESS'],
        ['cycle lengths', 'one 6-cycle, no 3-cycle', 'two 3-cycles, no 6-cycle', 'NO'],
        ['bipartiteness', 'yes — the even ring two-colours', 'no — odd rings never two-colour', 'NO'],
        ['chromatic number', '2', '3', 'NO'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The seven-invariants census as a single figure: seven rows, both graphs checked row by row, the verdict column telling the story in badges. Vertex count YES, edge count YES, degree sequence YES — three matches, and matched invariants are silent. Connectivity NO — the witness row, framed orange: connected, one component, against disconnected, two components, and an isomorphism carries components to components, so 1 ≠ 2 ends the case. Cycle lengths NO, bipartiteness NO, chromatic number NO — four NO rows in all. The strip: invariants are necessary conditions; they refute when they differ and say nothing when they agree.',
      svg: dm602F7(
        'The seven-invariants census table: C6 against two disjoint triangles, three matches then four differences',
        'A seven-row table with columns: the invariant, C6 one ring, C3+C3 two triangles, and a same verdict column. Rows for vertex count, edge count and degree sequence show matching values with green YES badges. The connectivity row, framed in orange as the witness, shows connected one component against disconnected two components with a red NO badge. Rows for cycle lengths, bipartiteness and chromatic number show differing values with red NO badges. A strip beneath states isomorphisms carry components to components, the case ends at row four, and invariants refute but never confirm.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The two traps, priced — the method’s honest limit',
      text: 'TRAP ONE — “same degree sequence, therefore isomorphic”: FALSE, and $C_6$ versus $C_3 + C_3$ is the canonical refutation — both carry 2, 2, 2, 2, 2, 2 and no bijection exists. A degree sequence is a NECESSARY condition, a sorted census of local facts; it says nothing about how the pieces are assembled into components. TRAP TWO — “all invariants match, therefore isomorphic”: equally FALSE. Invariants REFUTE, never CONFIRM: a differing invariant kills the bijection instantly, but a full page of agreeing invariants leaves the question exactly where it was — the confirmation is always the explicit bijection, checked edge by edge. The GATE CS register builds distractors from both traps on every isomorphism item it has ever set; the L4 and L5 ladders drill both directions cold.',
    },
    {
      kind: 'para',
      text: 'So how is sameness CONFIRMED? By building the bijection, and the pinned register already contains a small one to warm up on. The friendship register has twins: B and E share the neighbourhood $\\{A, C, D\\}$. Define $f$ to swap B and E and fix A, C, D. Check the definition on every edge: AB maps to AE — an edge; AE maps to AB — an edge; BC maps to EC — an edge (CE); EC maps to BC — an edge; BD maps to ED — an edge (DE); ED maps to BD — an edge; AC and CD’s images need checking too — CA maps to CA (C fixed, A fixed) and BD-family already done; every edge lands on an edge and, the bijection being its own inverse, every non-edge lands on a non-edge. So the swap is an ISOMORPHISM OF THE REGISTER WITH ITSELF — an automorphism — and it was visible in the storages before it was visible in the mathematics: identical lists, identical adjacency rows. When you must build a bijection between two graphs that might be the same, the strategy is this section’s last skill: match the extreme degrees first (the degree-2 vertex D had to pair with a degree-2 vertex), then match neighbourhoods (twins pair with twins), then verify edge-by-edge — the verification is not optional, ever.',
    },
    {
      kind: 'para',
      text: 'The section closes by naming what the whole apparatus is FOR. “Up to isomorphism” is how graphs are counted and classified: lesson 6.1’s special families are isomorphism classes, not drawings — THE cycle $C_6$ is every six-ring ever drawn, however labelled; THE friendship register is its class. The storage census of sections one through four becomes a census of structures rather than of ink: two adjacency matrices related by a simultaneous row-and-column permutation are the same graph, two incidence matrices related by row and column permutations are the same graph, and the exam question “same or different?” is never about the labels on the page. What survives every relabelling is the graph; what the labels carry is only the address where the graph happens to be stored. Master that sentence and the chapter’s second half — 6.3’s bipartite world, 6.4’s connectivity questions — will never again confuse the register with the friend.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'The register this lesson trains for is the two-voiced one the book has kept since chapter 1. The university course asks for working fluency: write all three storages of a given register, compute a matrix square by the dot-product rule, run an invariant census, build or refute a bijection with the verification shown. GATE CS asks the same mathematics in multiple-choice costume, and its three favourite costumes on this topic are all pinned in this lesson’s registers. COSTUME ONE — the degree-sequence trap: hand the candidate two graphs with the same census line (the classic pair $C_6$ versus $C_3 + C_3$, both $2, 2, 2, 2, 2, 2$) and offer “isomorphic” as the confident distractor. COSTUME TWO — the matrix fingerprints: give a zero-one grid and ask what follows — row sums as degrees, symmetry as undirectedness, zero diagonal as looplessness, a squared entry as a walk count. COSTUME THREE — the invariant check: name two graphs and ask which invariant distinguishes them, or — the honest-limit item, increasingly popular — ask what may be CONCLUDED from a page of matching invariants (answer: nothing).',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) THE SEQUENCE TRAP: two graphs share the degree sequence 2, 2, 2, 2, 2, 2 — the safe conclusion is NOTHING in the isomorphic direction: the classic pair C6 (one component) and C3+C3 (two components) carries that shared census and is NOT isomorphic, connectivity the witness; the distractors claim “necessarily isomorphic” (dead at row four of the census), “necessarily both cycles” (C3+C3 is 2-regular without being one ring), “edge counts must differ” (both have exactly 6 — the shared sequence forces the shared edge count by the handshake lemma, 12 = 2 × 6). (2) THE FINGERPRINTS: on the friendship matrix — row sums 3, 3, 3, 2, 3, symmetric, zero diagonal — a squared entry A2[A][A] = 3 asks for its walks (A-B-A, A-C-A, A-E-A); the distractors answer 0 (confusing the square with the diagonal), 7 (an edge count), or the two-walk A-C-B (that is A2[A][B] = 1, a different cell with a different census). (3) THE LIMIT ITEM: every computable invariant matches — the only honest answer is that invariants refute, never confirm; certification needs the explicit bijection; the distractors claim certification (one NO never found is not a YES), undecidability (brute force through n! bijections terminates — and Babai’s quasipolynomial algorithm decides it far faster), or planarity of the drawing (itself just one more invariant).',
    },
    {
      kind: 'para',
      text: 'And the arc, named honestly, because the exam’s last costume is always the placement question: where does this machinery go next? Lesson 6.3 opens the BIPARTITE world, and its matrix shape is this lesson’s storage census speaking: order the vertices of a bipartite graph with one part first and the other after, and the adjacency matrix shows the checkerboard law — a zero block on each side of the diagonal, because no edges run within a part; Hall’s marriage theorem then lives on that block, and the bipartite register even keeps a slimmer storage of its own (rows one part, columns the other). Lesson 6.4 turns to CONNECTIVITY, Euler and Hamilton — and its machinery is this lesson’s walk census grown up: Euler circuits are circuits using EVERY edge, Hamilton circuits use every VERTEX, and the walk-counting law is the tool that keeps the two straight. The CS shelf keeps its standing seat: Data Structures owns the three storages and their costs, Algorithms owns BFS, DFS and the reachability machines, and this chapter owns the mathematics they implement. Representation, product, invariant — the three skills of this lesson — are the working language of everything the chapter still has to say.',
    },

    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 0, 4, 2, 1]                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the storages and the sameness question',
      items: [
        {
          q: 'The friendship register of lesson 6.1 — five friends A to E, seven handshakes — is stored as an adjacency list. The list stored at B reads:',
          options: [
            '{A, C, D} — the three friends who shook hands with B',
            '{A, B, C} — every list names its owner too',
            '{A, B, E} — C’s list, the classic one-row-up slip',
            '{B, D, E} — only the handshakes of the second half of the alphabet',
            '{A, C, D, E} — every friend at handshake distance one or two',
          ],
          answer: 0,
          explain: 'B’s handshakes are AB, BC and BD, so B’s list is {A, C, D} — the engine-pinned register, option (a). Option (b) includes B itself: a simple graph carries no loops, an owner never appears in its own list — the zero diagonal of the matrix, in list costume. Option (c) reads C’s list — C shook A, B and E — the row-slip the exam prices. Option (d) names no list on this register (D’s list is {B, E}) and omits A entirely. Option (e) overshoots by a whole storage: distance-two friends enter the matrix powers A + A², never the adjacency list.',
        },
        {
          q: 'The adjacency matrix of the friendship register is written in the vertex order A, B, C, D, E. Its five row sums read:',
          options: [
            '3, 3, 3, 2, 3 — each row sums to its vertex’s degree, and D shook only two hands',
            '3, 3, 3, 3, 3 — the register is 3-regular, every friend shook three hands',
            '3, 3, 3, 3, 2 — the two-handshake friend is E, the last row',
            '2, 3, 3, 3, 3 — the rows written in sorted degree order',
            '7, 7, 7, 7, 7 — every row sums to the edge count of the register',
          ],
          answer: 0,
          explain: 'The row-sum law: row v sums to deg(v) — A 3 (B, C, E), B 3 (A, C, D), C 3 (A, B, E), D 2 (B, E), E 3 (A, C, D) — so 3, 3, 3, 2, 3, option (a). Option (b) declares 3-regularity, dead at D, who shook only B and E. Option (c) blames E, but E’s list is {A, C, D} — three handshakes, row sum 3. Option (d) writes the degree SEQUENCE 2, 3, 3, 3, 3 of lesson 6.1 — a different storage: the matrix answers to the vertex order, never to sorted degrees. Option (e) answers 14 — the total count of 1s in the whole grid, 2 × 7 the handshake lemma, not a per-row fact.',
        },
        {
          q: 'The two graphs C6 (one ring of six) and C3 + C3 (two disjoint triangles) both carry the degree sequence 2, 2, 2, 2, 2, 2. What follows?',
          options: [
            'they are isomorphic — equal degree sequences force a bijection carrying edges to edges',
            'they are isomorphic once both are written in the same vertex order — the matrices would then agree',
            'nothing can be concluded in either direction — degree sequences carry no isomorphism information at all',
            'they are non-isomorphic because their edge counts differ: six edges against three',
            'they are NOT isomorphic — C6 is one connected component while C3 + C3 has two, and connectivity is an invariant: 1 ≠ 2',
          ],
          answer: 4,
          explain: 'The shared census line is a trap, not a verdict: connectivity is an invariant, an isomorphism carries components to components, and one component cannot map onto two — so the pair is NOT isomorphic, option (e). Option (a) is the classic error the engine pinned this register FOR: degree sequence is necessary, never sufficient. Option (b) confuses storage with structure — no vertex order can reconnect two separate triangles; relabelling never adds edges. Option (c) overcorrects — the sequence is a genuine invariant that must match (here it does) and its DIFFERENCE would refute; it merely cannot confirm. Option (d) miscounts: both graphs carry exactly 6 edges — the shared sequence 2, 2, 2, 2, 2, 2 forces it, summing to 12 = 2 × 6 both times.',
        },
        {
          q: 'For the friendship register’s adjacency matrix A, the (A, A) and (A, B) entries of the square A² read:',
          options: [
            'both 0 — squares forget both the returns and the shared neighbours',
            '3 and 3 — every vertex sits on three closed 2-walks and three 2-walks to each neighbour',
            'A2[A][A] = 3 (the closed walks A-B-A, A-C-A, A-E-A) and A2[A][B] = 1 (the lone 2-walk A-C-B through the shared neighbour C)',
            '3 and 2 — B is adjacent to A, so the direct handshake counts in A² as well',
            '0 and 1 — no vertex returns to itself in two steps, but A reaches B through C',
          ],
          answer: 2,
          explain: 'The (A, A) entry counts closed 2-walks — one per neighbour: A-B-A, A-C-A, A-E-A, giving 3 — and the (A, B) entry counts 2-walks A to B, of which only A-C-B exists (C is the lone common neighbour; E is not adjacent to B), giving 1: option (c). Option (a) zeroes both, forgetting the neighbour-returns entirely. Option (b) overcounts the second cell — A and B share exactly one neighbour. Option (d) mixes lengths: A² counts walks of length EXACTLY 2, never the direct handshake — mixing lengths is the ladder A + A². Option (e) halves the truth — the returns are real and counted, three of them.',
        },
        {
          q: 'An exam pair of graphs agrees on every invariant you can compute — vertex count, edge count, degree sequence, connectivity, cycle lengths, bipartiteness, chromatic number all match. What may you conclude?',
          options: [
            'they are isomorphic — a full page of matching invariants certifies the bijection',
            'nothing yet — invariants refute, never confirm: only an explicit bijection carrying edges to edges can certify isomorphism',
            'they are non-isomorphic — seven matches is too lucky to be honest',
            'they are isomorphic if both drawings happen to be planar',
            'the question is undecidable — no finite census can ever compare two graphs',
          ],
          answer: 1,
          explain: 'Invariants are one-way tests: a DIFFERENCE refutes instantly, but any number of AGREEMENTS is silence — the confirmation is always the explicit bijection, verified edge by edge, so the honest answer is (b). Option (a) is the limit-trap the lesson pinned: invariants are necessary conditions, and their joint satisfaction guarantees nothing — agreement is not a certificate. Option (c) inverts the method — matching invariants are evidence of nothing in EITHER direction. Option (d) adds planarity of the drawing, but planarity is itself just one more invariant, and one more match still certifies nothing. Option (e) is false twice over: brute force through the n! bijections terminates, and Babai’s quasipolynomial algorithm decides the question far faster than that.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                               */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Representation Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Write the adjacency list storage of the friendship register (five friends A to E, handshakes AB, AC, BC, BD, CE, DE, AE): one list per vertex, in vertex order. Confirm the pinned list of B is {A, C, D}, and total the entries.',
            solution: [
              'Recall the rule: list at v names exactly the neighbours of v — every friend who shook hands with v.',
              'Write the five lists: A → {B, C, E}; B → {A, C, D}; C → {A, B, E}; D → {B, E}; E → {A, C, D}.',
              'Check the pinned register: B’s handshakes are AB, BC, BD — so B’s list is {A, C, D}, as pinned.',
              'Total the entries: 3 + 3 + 3 + 2 + 3 = 14 — every one of the 7 handshakes stored twice, once at each end.',
            ],
            answer: 'A → {B, C, E}, B → {A, C, D}, C → {A, B, E}, D → {B, E}, E → {A, C, D}; the pinned list of B is {A, C, D}; 14 entries in all, 2 × 7 — the handshake lemma in storage voice.',
          },
          {
            q: 'Write the 5 × 5 adjacency matrix of the friendship register in the vertex order A, B, C, D, E, and check the three fingerprints: the row sums, the symmetry, and the diagonal.',
            solution: [
              'Recall the definition: entry (i, j) is 1 exactly when the pair shakes hands, 0 otherwise.',
              'Write the rows: A: 0 1 1 0 1; B: 1 0 1 1 0; C: 1 1 0 0 1; D: 0 1 0 0 1; E: 1 0 1 1 0.',
              'Check the row sums: 3, 3, 3, 2, 3 — the degree register of lesson 6.1, row D summing to deg D = 2.',
              'Check the symmetry: entry (i, j) = entry (j, i) throughout (the mirror pair (A, B) and (B, A) both 1) — undirected, so A = Aᵀ.',
              'Check the diagonal: 0 everywhere — no loops, a simple graph; the 1s total 14 = 2 × 7.',
            ],
            answer: 'Rows A to E: 0 1 1 0 1 / 1 0 1 1 0 / 1 1 0 0 1 / 0 1 0 0 1 / 1 0 1 1 0; row sums 3, 3, 3, 2, 3; symmetric (A = Aᵀ); zero diagonal; fourteen 1s = 2 × 7.',
            figures: [
              {
                caption: 'Solved on the figure: the row-sum law verified row by row — each row sums to its vertex’s degree, 3, 3, 3, 2, 3, each verified against the neighbour list it counts, fourteen 1s in all = 2 × 7 edges.',
                svg: dm602S1(),
              },
            ],
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Write the 5 × 7 incidence matrix of the friendship register (vertex order A, B, C, D, E; edge order e1 = AB, e2 = AC, e3 = BC, e4 = BD, e5 = CE, e6 = DE, e7 = AE), and verify the incidence law on every column.',
            solution: [
              'Recall the definition: M[v][e] = 1 exactly when v is an end of edge e.',
              'Write the columns as end-pairs: e1 has 1s at A, B; e2 at A, C; e3 at B, C; e4 at B, D; e5 at C, E; e6 at D, E; e7 at A, E — and 0s elsewhere.',
              'Check the law per column: every one of the seven columns carries exactly two 1s — an edge has two ends.',
              'Check the rows: row sums read 3, 3, 3, 2, 3 — the degrees again, each vertex’s ends counted.',
              'Total the grid: fourteen 1s = 2 × 7, the handshake lemma in its third voice.',
            ],
            answer: 'The 5 × 7 grid with column end-pairs {A,B}, {A,C}, {B,C}, {B,D}, {C,E}, {D,E}, {A,E}; every column sums to exactly 2, rows sum to 3, 3, 3, 2, 3, and the grid holds 14 ones = 2 × 7.',
          },
          {
            q: 'Compute the (A, B) and (A, A) entries of A² for the friendship register by the dot-product rule — row A met with column B, then row A met with column A — and name the walk each surviving term walks.',
            solution: [
              'Recall the rule: the (i, j) entry of A² is the dot product of row i with column j — one term per candidate middle vertex k.',
              'Run (A, B): the products are A-B 1 · 0, A-C 1 · 1, A-E 1 · 0 (and zeros elsewhere) — only the middle vertex C survives, so A2[A][B] = 1.',
              'Name the walk: the single survivor is A-C-B — C is the only common neighbour of A and B.',
              'Run (A, A): the products through B, C, E each read 1 · 1 — three survivors, so A2[A][A] = 3.',
              'Name the walks: A-B-A, A-C-A, A-E-A — one closed 2-walk per neighbour of A.',
            ],
            answer: 'A2[A][B] = 1, the lone 2-walk A-C-B; A2[A][A] = 3, the closed 2-walks A-B-A, A-C-A, A-E-A — each entry a walk census priced by one dot product.',
            figures: [
              {
                caption: 'Solved on the figure: the dot product priced term by term — five candidate middle vertices for A to B, only C giving 1 · 1 (the walk A-C-B), the sum badge reading 1; and at A itself the three returns through B, C, E summing to 3.',
                svg: dm602S2(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Compute the full square A² of the friendship register, then verify the three census readings: the diagonal, the row sums, and the (B, D) entry.',
            solution: [
              'Recall the machinery: A² = A · A, entry (i, j) the dot product of row i with column j.',
              'Compute the grid: row A: 3 1 2 2 1; row B: 1 3 1 0 3; row C: 2 1 3 2 1; row D: 2 0 2 2 0; row E: 1 3 1 0 3.',
              'Check the diagonal: 3, 3, 3, 2, 3 — exactly the degree register, one closed 2-walk per neighbour at each vertex.',
              'Check the row sums: 9, 8, 9, 6, 8 — each row sums to its vertex’s neighbours’ degrees (A’s friends B, C, E shake 3 + 3 + 3 = 9 hands).',
              'Check the (B, D) entry: 0, although B and D ARE adjacent — they share no common neighbour, and A² counts walks of length exactly 2.',
            ],
            answer: 'A² rows: 3 1 2 2 1 / 1 3 1 0 3 / 2 1 3 2 1 / 2 0 2 2 0 / 1 3 1 0 3; diagonal 3, 3, 3, 2, 3 = the degrees; row sums 9, 8, 9, 6, 8 = the neighbour-degree sums; (B, D) = 0 despite the edge B-D.',
          },
          {
            q: 'Run the seven-invariant census on the classic pair C6 versus C3+C3 — vertex count, edge count, degree sequence, connectivity, cycle lengths, bipartiteness, chromatic number — and identify the witness that ends the case.',
            solution: [
              'Census the shared facts first: vertex count 6 = 6; edge count 6 = 6; degree sequence 2, 2, 2, 2, 2, 2 on both sides — three YES rows.',
              'Census connectivity: C6 is one connected component; C3+C3 is two — an isomorphism carries components to components, so 1 ≠ 2 refutes.',
              'Census the cycles: C6 carries a 6-cycle and no 3-cycle; C3+C3 carries two 3-cycles and no 6-cycle — NO.',
              'Census bipartiteness and colouring: the even ring two-colours (χ = 2); the odd rings never do (χ = 3) — NO twice.',
              'Conclude: the witness is CONNECTIVITY — the first NO down the engine’s list; the first three YES rows were genuine tests that passed, and passing invariants are silent.',
            ],
            answer: 'YES, YES, YES on vertex count, edge count, degree sequence; then NO on connectivity (1 component versus 2 — the witness), cycle lengths ({6} versus {3, 3}), bipartiteness (yes versus no) and chromatic number (2 versus 3): NOT isomorphic.',
          },
          {
            q: 'The path P4 on vertices {1, 2, 3, 4} has edge set {1-2, 2-3, 3-4}. Apply the relabelling σ: 1 ↦ A, 2 ↦ C, 3 ↦ B, 4 ↦ D, and verify σ is an isomorphism by checking every edge and two non-edges. Then say how many distinct labelled drawings of P4 the 4! = 24 relabellings produce.',
            solution: [
              'Write the image edge set: σ({1-2}) = {A, C}, σ({2-3}) = {C, B}, σ({3-4}) = {B, D} — the target graph must carry edges AC, CB, BD.',
              'Verify edge by edge on the target P4 drawn A-C-B-D: AC present, CB present, BD present — three edges to three edges.',
              'Verify the non-edges both ways: {1, 3} maps to {A, B} — not an edge in either graph; {1, 4} maps to {A, D} — not an edge in either graph; the bijection preserves membership AND non-membership.',
              'Count the relabellings: all 4! = 24 bijections of the label set return a graph isomorphic to P4 — one isomorphism class.',
              'Divide by the internal symmetry: Aut(P4) = {identity, flip} has order 2, so the 24 relabellings produce 24 ÷ 2 = 12 distinct labelled drawings.',
            ],
            answer: 'σ carries {1-2, 2-3, 3-4} exactly onto {A-C, C-B, B-D} — an isomorphism, verified on all three edges and the non-edges {A, B}, {A, D}; the 24 relabellings give one isomorphism class and 12 distinct labelled drawings (24 ÷ 2, the flip double-counting).',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). Two simple graphs both carry the degree sequence 2, 2, 2, 2, 2, 2. Which statement is TRUE? (a) they must be isomorphic (b) they must both be single cycles (c) they may or may not be isomorphic — the sequence alone cannot decide (d) their edge counts must differ (e) one must be bipartite and the other not. Choose, and refute the four you reject.',
            solution: [
              'Recall the pinned witness: C6 and C3+C3 share the sequence 2, 2, 2, 2, 2, 2 and are NOT isomorphic — so (a) dies at once.',
              'Recall the other direction: two 6-rings with different labels — C6 drawn twice — share the sequence and ARE isomorphic.',
              'So both outcomes occur on the same census line: the sequence alone decides nothing — option (c).',
              'Refute (b): C3+C3 is 2-regular without being one ring — regularity does not force a single cycle.',
              'Refute (d): the shared sequence forces the SAME edge count — 12 = 2 × 6 by the handshake lemma, six edges both times. Refute (e): C6 is bipartite, C3+C3 is not — but two copies of C6 share the sequence with both bipartite.',
            ],
            answer: '(c) — the degree sequence is necessary, never sufficient: C6 versus C3+C3 (shared sequence, not isomorphic) and C6 versus C6 (shared sequence, isomorphic) both live on the census line 2, 2, 2, 2, 2, 2.',
          },
          {
            q: 'Exam-style (GATE CS register). For a simple undirected graph with adjacency matrix A, which statement is FALSE? (a) the row sums are the degrees (b) A = Aᵀ (c) the trace of A counts the edges (d) the diagonal of A² is the degree register (e) the (i, j) entry of A² counts 2-walks. Choose, and refute the four you reject.',
            solution: [
              'Test (a): row i carries one 1 per neighbour — TRUE, the row-sum law.',
              'Test (b): one undirected edge writes both cells — TRUE, symmetry.',
              'Test (c): the diagonal of A is all zeros (no loops), so the trace of A is 0 — never the edge count; the EDGE census lives in the trace of A², which sums the degrees to 2e — FALSE, so option (c).',
              'Test (d): a closed 2-walk at v is one step to each neighbour and back — TRUE, the diagonal of A² is the degree list.',
              'Test (e): the walk-counting law at n = 2 — TRUE, and the pinned register prices it: A2[A][A] = 3.',
            ],
            answer: '(c) is FALSE — trace(A) = 0 for every simple graph (zero diagonal); the edge count is read from trace(A²) = 2e instead: on the friendship register trace(A²) = 3 + 3 + 3 + 2 + 3 = 14 = 2 × 7.',
          },
          {
            q: 'Exam-style (GATE CS register). The star K1,3 (one centre, three leaves) and the path P4 (four vertices in a line) are both connected trees on 4 vertices. Which invariant distinguishes them? (a) vertex count (b) edge count (c) connectivity (d) degree sequence (e) bipartiteness. Choose, and refute the four you reject.',
            solution: [
              'Census the shared facts: both have 4 vertices and 3 edges (every tree on 4 vertices does) — (a) and (b) die.',
              'Census connectivity: both are connected, one component each — (c) dies.',
              'Census bipartiteness: every tree is bipartite (2-colour from any root) — (e) dies.',
              'Census the degrees: K1,3 reads 3, 1, 1, 1 (the centre); P4 reads 2, 2, 1, 1 (the middle pair) — the sequences DIFFER: option (d).',
              'Conclude the method point: the distinguishing invariant is the most LOCAL census on the list — and even here, agreeing on (d) would still have certified nothing without the bijection.',
            ],
            answer: '(d) the degree sequence: K1,3 carries 3, 1, 1, 1 while P4 carries 2, 2, 1, 1 — vertex count, edge count, connectivity and bipartiteness all agree (both connected bipartite trees on 4 vertices, 4 and 3).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register, computation). The square C4 has vertices 1, 2, 3, 4 in cyclic order (edges 1-2, 2-3, 3-4, 4-1). Compute A and A², and read the (1, 3) entry and the diagonal.',
            solution: [
              'Write A in cyclic order: rows 0 1 0 1 / 1 0 1 0 / 0 1 0 1 / 1 0 1 0 — symmetric, zero diagonal, every row sum 2.',
              'Square it by the dot-product rule: A² rows 2 0 2 0 / 0 2 0 2 / 2 0 2 0 / 0 2 0 2.',
              'Read the (1, 3) entry: 2 — the two 2-walks 1-2-3 and 1-4-3, the two ways round the square.',
              'Read the diagonal: 2, 2, 2, 2 — the degree register again, one closed 2-walk per neighbour at each corner.',
              'Check the adjacency entries: 0 — adjacent corners share NO neighbour (exactly the B-D phenomenon of the friendship register: adjacency and shared-neighbourhood are different censuses).',
            ],
            answer: 'A² = 2 0 2 0 / 0 2 0 2 / 2 0 2 0 / 0 2 0 2: (A²)[1][3] = 2 (the walks 1-2-3 and 1-4-3), diagonal 2, 2, 2, 2 = the corner degrees, adjacent entries 0.',
            figures: [
              {
                caption: 'Solved on the figure: the square C4 with both 2-walks from 1 to 3 drawn — amber 1-2-3 and dashed orange 1-4-3 — beside the computed A² grid, its opposite-corner 2s highlighted and its diagonal reading the four degrees.',
                svg: dm602S3(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register, computation). For the friendship register’s adjacency matrix A, the diagonal of A³ reads 4, 2, 4, 0, 2. Use it to count the triangles of the register, and name them.',
            solution: [
              'Recall the law: the (v, v) entry of A³ counts closed 3-walks at v — every triangle through v contributes two of them (once per direction).',
              'Sum the diagonal: 4 + 2 + 4 + 0 + 2 = 12 closed 3-walks in all.',
              'Divide by 6: each triangle contributes 6 closed 3-walks (three corners × two directions), so 12 ÷ 6 = 2 triangles.',
              'Name them from the register: triangle A-B-C (edges AB, BC, AC all present) and triangle A-C-E (AC, CE, AE all present).',
              'Check by the diagonal entries: A sits on both triangles — 4 closed walks = 2 triangles × 2 directions ✓; D sits on none — 0 ✓; B and E sit on one each — 2 ✓.',
            ],
            answer: 'Two triangles: A-B-C and A-C-E — trace(A³) = 12 closed 3-walks, each triangle counted 6 times (3 corners × 2 directions), 12 ÷ 6 = 2; the per-vertex diagonal 4, 2, 4, 0, 2 confirms A on both, D on neither.',
          },
          {
            q: 'University register. The two graphs G = P4 ∪ K2 (a path of four plus a lone edge) and H = P3 ∪ P3 (two paths of three) both have 6 vertices and 4 edges. Run the invariant census and decide: isomorphic or not?',
            solution: [
              'Census degrees: G — path 1-2-3-4 gives 1, 2, 2, 1 and the edge gives 1, 1, so the sequence is 1, 1, 1, 1, 2, 2; H — each path of three gives 1, 2, 1, twice, so 1, 1, 1, 1, 2, 2: the sequences MATCH.',
              'Census vertex and edge counts: 6 = 6 and 4 = 4 — MATCH, MATCH.',
              'Census bipartiteness: paths never close, both graphs bipartite — MATCH; chromatic number 2 both — MATCH.',
              'Census the components: G’s components have sizes 4 and 2; H’s have sizes 3 and 3 — and an isomorphism carries components to components, so a bijection would have to carry a 4-vertex connected piece onto a 3-vertex one: impossible.',
              'Conclude: NOT isomorphic — the component-size census {4, 2} versus {3, 3} is the witness, and every earlier match was silence.',
            ],
            answer: 'Not isomorphic: both carry degree sequence 1, 1, 1, 1, 2, 2 on 6 vertices and 4 edges, but G’s component sizes are 4 + 2 while H’s are 3 + 3 — components map to components under any isomorphism, so the multisets {4, 2} ≠ {3, 3} refute.',
            figures: [
              {
                caption: 'Solved on the figure: the new pair drawn — G a path of four above a lone edge, H two paths of three — both badged 6 vertices, 4 edges, degree sequence 1, 1, 1, 1, 2, 2; the component censuses 4 + 2 versus 3 + 3 refute: not isomorphic.',
                svg: dm602S4(),
              },
            ],
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the walk-counting law by induction on n: for any graph with adjacency matrix A, the (i, j) entry of Aⁿ equals the number of walks of length exactly n from $v_i$ to $v_j$.',
            solution: [
              'Set up the induction on n with the statement P(n): (Aⁿ)[i][j] = the number of n-walks from $v_i$ to $v_j$, for all i, j.',
              'Prove the base P(1): A[i][j] = 1 exactly when one edge joins $v_i$ to $v_j$, and a 1-walk is exactly one edge — so the entries of A are the 1-walk censuses.',
              'Take the step: an n-walk $v_i \\to v_j$ decomposes uniquely as an (n − 1)-walk from $v_i$ to some $v_k$ followed by one edge $v_k \\to v_j$ — its LAST-BUT-ONE vertex k.',
              'Count by the rule of sum and product: for each fixed k, the number of such walks is (number of (n − 1)-walks $v_i \\to v_k$) × (number of edges $v_k \\to v_j$) — by P(n − 1) and the definition of A, that is (Aⁿ⁻¹)[i][k] · A[k][j].',
              'Sum over k and conclude: the total is Σₖ (Aⁿ⁻¹)[i][k] · A[k][j] — exactly the (i, j) entry of the matrix product Aⁿ⁻¹ · A, which is Aⁿ; hence P(n − 1) implies P(n), and the law holds for all n ≥ 1.',
            ],
            answer: 'By induction: A is the 1-walk census; grouping n-walks by their last-but-one vertex k multiplies the counts (Aⁿ⁻¹)[i][k] · A[k][j] and summing over k is precisely the matrix product — so the (i, j) entry of Aⁿ counts n-walks for every n ≥ 1.',
          },
          {
            q: 'Prove that for a simple graph the diagonal of A² is exactly the degree register: (A²)[v][v] = deg(v) for every vertex v — and conclude that trace(A²) = 2e for every simple graph.',
            solution: [
              'Unfold the entry: (A²)[v][v] = Σₖ A[v][k] · A[k][v], one term per candidate middle vertex k.',
              'Use symmetry: A[k][v] = A[v][k] (undirected), so each term is A[v][k] · A[v][k] = (A[v][k])².',
              'Use zero-one entries: (A[v][k])² = A[v][k] — squaring changes no 0 and no 1.',
              'Sum: (A²)[v][v] = Σₖ A[v][k] = the row sum at v = deg(v), by the row-sum law — one closed 2-walk per neighbour, as the pinned register showed: 3, 3, 3, 2, 3.',
              'Conclude on the trace: trace(A²) = Σᵥ deg(v) = 2e — the handshake lemma in matrix form; on the friendship register, 3 + 3 + 3 + 2 + 3 = 14 = 2 × 7.',
            ],
            answer: '(A²)[v][v] = Σₖ (A[v][k])² = Σₖ A[v][k] = deg(v) — symmetry makes the two factors equal, and 0/1 entries make the square the identity — so the diagonal of A² is the degree register and trace(A²) = 2e always: 14 = 2 × 7 on the friendship register.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The adjacency matrix',
      latex: 'A[i][j] = 1 \\iff \\{v_i, v_j\\} \\in E, \\qquad \\sum_j A[i][j] = \\deg(v_i)',
      note: 'One row and one column per vertex, in a fixed order: entry (i, j) carries 1 exactly when the pair shakes hands. Row sums are the degrees — on the friendship register 3, 3, 3, 2, 3 — the matrix is symmetric (A = Aᵀ, undirected), its diagonal is zero (no loops), and its 1s number 2e = 14. The matrix stores a labelled graph: reorder the vertices and the grid rewrites.',
    },
    {
      kind: 'formula',
      name: 'The walk-counting law',
      latex: '\\bigl(Aⁿ\\bigr)_{ij} = \\#\\{\\text{walks of length } n \\text{ from } v_i \\text{ to } v_j\\}',
      note: 'The (i, j) entry of the n-th power counts n-walks — proved by induction: grouping n-walks by their last-but-one vertex k gives the dot product the matrix product performs. On the friendship register: A2[A][B] = 1 (the lone 2-walk A-C-B) and A2[A][A] = 3 (the closed walks A-B-A, A-C-A, A-E-A). Walks may repeat — paths never do.',
    },
    {
      kind: 'formula',
      name: 'The closed-walk law',
      latex: '\\bigl(A²\\bigr)_{vv} = \\deg(v), \\qquad \\mathrm{trace}\\bigl(A²\\bigr) = 2e',
      note: 'A closed 2-walk at v is one step to each neighbour and straight back — one per neighbour, so the diagonal of A² is the degree register (here 3, 3, 3, 2, 3) and the trace sums the degrees: 14 = 2 × 7, the handshake lemma in matrix form. For triangles, trace(A³) counts closed 3-walks — six per triangle — so trace(A³) ÷ 6 counts triangles: 12 ÷ 6 = 2 here (A-B-C and A-C-E).',
    },
    {
      kind: 'formula',
      name: 'The incidence law',
      latex: '\\sum_v M[v][e] = 2 \\text{ for every column } e, \\qquad \\sum_e M[v][e] = \\deg(v)',
      note: 'The 5 × 7 register: rows vertices, columns edges (e1 AB through e7 AE), M[v][e] = 1 exactly when v is an end of e. Every column sums to exactly 2 — an edge has two ends; every row sums to its degree — 3, 3, 3, 2, 3; the grid holds 14 ones = 2 × 7. The edge-indexed home: name the edge, read its two ends from its column.',
    },
    {
      kind: 'formula',
      name: 'Isomorphism — the bijection definition',
      latex: 'f : V \\to V\' \\text{ a bijection with } \\{u, v\\} \\in E \\iff \\{f(u), f(v)\\} \\in E\'',
      note: 'Same graph, different labels: every edge lands on an edge and every non-edge on a non-edge — the iff is what forbids inventing or destroying edges. All 4! = 24 relabellings of P4 give P4 (12 distinct labelled drawings after dividing by the flip); and invariants refute, never confirm — certification is always the explicit bijection, checked edge by edge.',
    },
    {
      kind: 'formula',
      name: 'The reachability ladder',
      latex: 'i \\rightsquigarrow j \\iff \\bigl(A + A² + A³ + \\cdots\\bigr)_{ij} > 0',
      note: 'The powers sum up to length n − 1 (shortest walks repeat no vertex); a positive entry means some walk joins the pair. On the friendship register A + A² is already positive everywhere — diameter 2, every pair of friends within two steps. Warshall’s O(n³) machine, lesson 5.1’s relation-world cousin, computes the same census without multiplying a single matrix — the Algorithms shelf owns the depth.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'adjacency list', def: 'The vertex-local storage: one list per vertex, naming exactly its neighbours. On the friendship register: A → {B, C, E}, B → {A, C, D}, C → {A, B, E}, D → {B, E}, E → {A, C, D} — 14 entries, each edge stored twice, once at each end; the length of list v IS deg(v), and no vertex lists itself (no loops). Space Θ(n + e): the sparse graph’s honest home, and the CS shelf’s Data Structures book owns the linked-storage craft — neighbours iterate in O(deg v).' },
        { term: 'adjacency matrix', def: 'The pair-indexed storage: an n × n zero-one grid in a fixed vertex order, entry (i, j) = 1 exactly when {vᵢ, vⱼ} is an edge. Three fingerprints of a simple undirected graph: symmetric (A = Aᵀ — one edge writes both cells), zero diagonal (no loops), row sums the degrees — 3, 3, 3, 2, 3 on the register, with 14 = 2 × 7 ones in all. Stores a LABELLED graph: reorder the vertices and the grid rewrites (a simultaneous row-and-column permutation).' },
        { term: 'incidence matrix', def: 'The edge-indexed storage: an n × m zero-one grid, rows vertices, columns edges, M[v][e] = 1 exactly when v is an end of e. Every column sums to 2 — an edge has two ends (the incidence law); every row sums to its degree; the grid holds 2m ones. On the register: 5 × 7, columns e1 = AB through e7 = AE. The home for edge-first worlds — networks, deletions, multigraphs with parallel edges (Königsberg’s seven bridges in 6.4).' },
        { term: 'walk', def: 'A sequence v₀, v₁, …, vₙ of vertices with each consecutive pair an edge — n edges walked, vertices and edges freely REPEATABLE. The (i, j) entry of Aⁿ counts the walks of length exactly n from vᵢ to vⱼ: A2[A][B] = 1 (the walk A-C-B), A2[A][A] = 3 (A-B-A, A-C-A, A-E-A). Walks are not paths: a path repeats nothing, so matrix entries never directly count paths.' },
        { term: 'closed walk', def: 'A walk that returns to its start: v₀ = vₙ. The diagonal of A² counts them at length 2 — one per neighbour, which is why the diagonal of A² is the degree register (3, 3, 3, 2, 3 here). At length 3 each triangle contributes six closed walks (three corners × two directions), so trace(A³) ÷ 6 counts triangles: 12 ÷ 6 = 2 on the register (A-B-C and A-C-E).' },
        { term: 'degree sequence', def: 'The sorted list of degrees — the graph’s census line. The friendship register: 2, 3, 3, 3, 3 (lesson 6.1); read as matrix row sums it appears in vertex order 3, 3, 3, 2, 3. NECESSARY for isomorphism, never sufficient: the classic pair C6 and C3+C3 both carry 2, 2, 2, 2, 2, 2 and are not isomorphic — connectivity the witness invariant.' },
        { term: 'connected component', def: 'A maximal set of vertices joined to one another by walks — the pieces a graph falls into. An isomorphism carries components to components (walks map to walks), so the component count and even the component-size multiset are invariants. C6 has one component; C3+C3 has two — 1 ≠ 2 is the refutation that ends the classic case; on the exercise pair P4 ∪ K2 ({4, 2}) versus P3 ∪ P3 ({3, 3}), the multisets refute.' },
        { term: 'isomorphism', def: 'A bijection f : V → V′ carrying the edge set exactly onto the edge set — {u, v} ∈ E ⟺ {f(u), f(v)} ∈ E′ — edges to edges AND non-edges to non-edges. Relabelling, formalized: the labels change, the structure rides. An equivalence relation on graphs (identity, inverse, composite), so graphs sort into isomorphism classes; confirming sameness always means exhibiting and checking the bijection, never citing matching invariants.' },
        { term: 'automorphism', def: 'An isomorphism of a graph with itself — a relabelling that changes nothing structural. Aut(P4) = {identity, flip}, order 2, which is why the 4! = 24 relabellings of P4 produce only 12 distinct labelled drawings. On the friendship register, the swap of the twins B and E (same list {A, C, D}) fixes A, C, D and is an automorphism — visible in storage before it is visible in mathematics, as identical adjacency rows.' },
        { term: 'invariant', def: 'A quantity or property isomorphic graphs necessarily share — relabelling cannot change it. The seven of this lesson: vertex count, edge count, degree sequence, connectivity (component count), cycle lengths, bipartiteness, chromatic number. The working tool is the contrapositive — one differing invariant refutes isomorphism outright; the honest limit is that agreement on ANY list of invariants certifies nothing: invariants refute, never confirm.' },
        { term: 'relabelling', def: 'A bijection of the vertex set — the act isomorphism formalizes. All 24 relabellings of P4 give P4 back: one isomorphism class, 12 distinct labelled drawings (24 ÷ |Aut(P4)| = 24 ÷ 2). Storages live on relabelled graphs: the adjacency matrix answers to the vertex ORDER, the incidence matrix to the vertex and edge orders, and “same graph, different storage” is precisely relabelling plus re-indexing.' },
        { term: 'reachability', def: 'Vertex u reaches v when SOME walk joins them — of any length. The ladder A + A² + A³ + ⋯ (lengths up to n − 1) answers it entrywise: a positive entry means connected by a walk. On the friendship register A + A² is already positive everywhere — diameter 2. Warshall’s O(n³) machine (lesson 5.1’s relation-world cousin) computes the same census without a single matrix product; the Algorithms shelf owns the analysis.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one asked the machine’s question — which storage for which job — and answered it with the census table: list for neighbour scans, adjacency matrix for pair queries and algebra, incidence for the edge-indexed world, with the Linear Algebra book named as the owner of the algebra to come. Section two stored the register as lists — B’s pinned {A, C, D}, fourteen entries, the handshake lemma in storage voice, the Data Structures shelf’s linked storage at O(deg v) per scan. Section three wrote the 5 × 5 grid — row sums 3, 3, 3, 2, 3, symmetric, zero diagonal — squared it into the 2-walk census (A2[A][B] = 1 via A-C-B, A2[A][A] = 3 via A-B-A, A-C-A, A-E-A), proved the walk-counting law by induction, and climbed the ladder to reachability and diameter 2, Warshall recalled. Section four wrote the 5 × 7 incidence grid — every column summing to exactly 2, an edge has two ends — and priced when incidence beats adjacency. Section five defined isomorphism as relabelling, walked P4 through all 24 relabellings of its one isomorphism class, met the classic pair — C6 against C3+C3, the shared census line 2, 2, 2, 2, 2, 2, the witness 1 component against 2 — and ran the seven invariants to their honest limit: they refute, never confirm; the confirmation is always the bijection. Section six read the exam register’s three costumes and named the arc. The storages are yours, the product is priced, the invariants are loaded — lesson 6.3 opens the bipartite world, where the adjacency matrix puts on its checkerboard shape, and everything it builds stands on what this lesson taught you to count.',
    },
  ],
}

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
  parts.push(dm603Txt(380, 414, 'the two-camp rule: a BIPARTITE graph splits its vertices into two parts V₁ and V₂ with every edge running between the parts and none within — the register is the fest\u2019s eligibility rolls', 8.1, dm603c.ink, 'middle', '700'))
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
  parts.push(dm603Txt(380, 414, 'the law, engine-pinned: a graph is bipartite IF AND ONLY IF it contains no odd cycle — C₆\u2019s only cycle has length 6 (even), so it two-colours; C₅ IS an odd cycle, so it cannot', 8.57, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 432, 'walk any cycle and the colours must alternate step by step: after an odd number of steps you are back at the STARTING colour exactly when the closing edge needed the OTHER one', 8.11, dm603c.tealInk, 'middle'))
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
  parts.push(dm603Txt(380, 406, 'the mn law: K(m, n) joins EVERY cross pair — m vertices times n partners each — and no pair is ever counted twice, so the census is exactly m × n with no halving', 9.05, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 424, 'K₃,₃ carries 3 × 3 = 9 edges, every degree 3, degree sum 18 = 2 × 9; K₂,₃ carries 2 × 3 = 6 edges, the 2-camp of degree 3 and the 3-camp of degree 2, sum 12 = 2 × 6', 9.11, dm603c.tealInk, 'middle'))
  parts.push(dm603Txt(380, 450, 'in K(m, n) the camp sizes SWAP into the degrees: every vertex of the m-camp has degree n, every vertex of the n-camp has degree m — the handshake lemma audits both counts', 8.82, dm603c.ink, 'middle'))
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
  parts.push(dm603Txt(380, 420, 'order the vertices V₁ first, V₂ second, and the adjacency matrix of 6.2 falls into the block shape: the two diagonal blocks all-zero (no edge inside a camp), the off-diagonal blocks B and Bᵀ', 8.0, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 438, 'the zero diagonal blocks ARE the bipartite law made storable — hand a matrix in this form and you have PROVEN the graph bipartite, the parts being the index blocks', 8.89, dm603c.tealInk, 'middle'))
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
  parts.push(dm603Txt(380, 414, 'a MATCHING is a set of edges no two of which share an endpoint — each house staffs at most one job, each job is staffed by at most one house: an assignment in the everyday sense', 8.08, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 432, 'the pinned triple {h₁–j₂, h₂–j₁, h₃–j₃} has size 3 — it is maximum (the ceiling min(3, 4) = 3 attained) and complete on the houses, with j₄ the unavoidable leftover', 9.3, dm603c.tealInk, 'middle'))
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
    parts.push(dm603Txt(120, 316, 'h₂ stranded — j₁ and j₃ both taken', 8.0, dm603c.red, 'start', '700'))
    parts.push(dm603Txt(120, 334, '× = blocked: an endpoint already matched', 8.5, dm603c.mid, 'start'))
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
  parts.push(dm603Txt(380, 428, 'the distinction priced: MAXIMAL is local — no single edge can be added; MAXIMUM is global — no larger matching exists anywhere in the register; here the 2 is maximal while the maximum is 3', 8.0, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 446, 'check maximality by exhaustion: h₁–j₂ blocked (h₁ busy), h₂–j₁ blocked (j₁ busy), h₂–j₃ blocked (j₃ busy), h₃–j₄ blocked (h₃ busy) — every edge of the register touches the size-2 choice', 8.05, dm603c.tealInk, 'middle'))
  parts.push(dm603Txt(380, 472, 'the ceiling: a matching uses at most one edge per vertex of each camp, so the size can never exceed min(|V₁|, |V₂|) — here min(3, 4) = 3, attained by the pinned triple', 9.53, dm603c.ink, 'middle'))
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
  parts.push(dm603Txt(380, 440, 'how to run the check: list the non-empty subsets of the house camp in size order; compute N(S) as a UNION (duplicates die — j₁ appears in two neighbourhoods but counts once); compare sizes', 8.0, dm603c.ink, 'middle', '700'))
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
  parts.push(dm603Txt(380, 445.5, 'Hall’s condition is a census of ALL subsets — one failing subset anywhere is the whole', 9.5, dm603c.tealInk, 'middle'),
  dm603Txt(380, 458.1, 'verdict, by the necessity direction: no complete matching can exist on this register', 9.5, dm603c.tealInk, 'middle'))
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
    parts.push(dm603Halo(172, 152, 'unmatched', 8.5, dm603c.orange, 'end', '700'))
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
    parts.push(dm603Badge(578, 250, 'SIZE 3 = 2 + 1 — GREW BY EXACTLY ONE', dm603c.panel, dm603c.green, dm603c.green, 8))
    parts.push(dm603Txt(569, 284, 'all three houses matched — the MAXIMUM', 9.5, dm603c.tealInk, 'middle', '700'))
    parts.push(dm603Txt(569, 310, 'no augmenting path remains:', 9.5, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(569, 330, 'every house is matched, so no free', 8.0, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(582, 348, 'start exists — Berge\u2019s licence to stop', 9.5, dm603c.ink, 'middle', '700'))
    parts.push(dm603Txt(569, 384, 'this is the pinned maximum of Figure F5', 9, dm603c.mid, 'middle'))
  }
  // census strip
  parts.push(dm603Rect(26, 430, 708, 44, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 448.1, 'the flip law: an augmenting path alternates unmatched, matched, unmatched, … and begins and ends at FREE', 8.0, dm603c.ink, 'middle', '700'),
  dm603Txt(380, 458.6, 'vertices — so it carries one MORE unmatched edge than matched, and the flip nets exactly one new pair', 8.0, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 469.2, 'the growth is EXACTLY 1, whatever the path’s length — one new pair enters at the two free ends,', 9.5, dm603c.tealInk, 'middle'),
  dm603Txt(380, 479.7, 'and everything between is relocation: each internal vertex swaps one matched edge for another', 9.5, dm603c.tealInk, 'middle'))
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
  parts.push(dm603Txt(380, 366.1, 'a register the lesson never drew before: every subset of houses sees at least as many jobs — the unions grow with the sets — so Hall’s theorem hands over a complete matching, and p–u, q–v, r–w is one', 7.0, dm603c.ink, 'middle', '700'))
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
  parts.push(dm603Txt(380, 366, 'the law at work: the chorded hexagon holds only even cycles (the 6-ring, and two 4-rings) so it two-colours; the diagonal creates the triangle A–B–C — length 3 — and one odd cycle is the whole refusal', 8.0, dm603c.ink, 'middle', '700'))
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
    parts.push(dm603Txt(202, 316, 'h₂ FREE · j₂ FREE — the path h₂–j₁–h₁–j₂ exists', 8.0, dm603c.mid, 'middle'))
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
    parts.push(dm603Txt(584, 316, 'h₂–j₁, h₁–j₂, h₃–j₃ — the pinned maximum', 8.0, dm603c.mid, 'middle'))
  }
  parts.push(dm603Badge(577, 344, 'SIZE 3 = 2 + 1 — GREW BY EXACTLY ONE', dm603c.panel, dm603c.green, dm603c.green, 7.5))
  // census strip
  parts.push(dm603Rect(26, 346, 708, 30, 8, dm603c.panel2, 0.9, dm603c.amber, 1.8))
  parts.push(dm603Txt(380, 366, 'the flip law witnessed: the path carried one more unmatched edge than matched, so the flip grew the matching by exactly 1 — from the stranded greedy 2 to the pinned maximum 3, with j₄ still free', 8.0, dm603c.ink, 'middle', '700'))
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
  parts.push(dm603Txt(380, 359.5, 'the two witnesses agree: Hall\u2019s failing subset {a, b} forbids the complete matching, and the job count caps every matching at 2 —', 9.5, dm603c.ink, 'middle', '700'))
  parts.push(dm603Txt(380, 372.5, 'the ceiling min(3, 2) = 2, attained, with the stranded house the honest cost', 9.5, dm603c.ink, 'middle', '700'))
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
  parts.push(dm604Txt(380, 452, 'the modelling move: only the lands and the bridge-pairs matter — not the street lengths, not the walks between bridges — so lands become vertices and bridges become edges', 8.38, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(380, 470, 'two bridges join the same pair of lands, so the honest register is a MULTIGRAPH with parallel edges — the lift 6.1 registered when the vocabulary was first pinned', 9.11, dm604c.tealInk, 'middle'))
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
  parts.push(dm604Txt(380, 390, 'run the argument once: write the walk as a sequence of bridge-crossings; each time the walk passes THROUGH a land it burns one bridge-end arriving and one leaving — two ends per visit', 8.0, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(380, 408, 'so every land that is not the start or the end must contribute an even number of ends; only the walk’s two door-ends may burn an unpaired one — the only two odd degrees allowed', 8.19, dm604c.tealInk, 'middle'))
  parts.push(dm604Txt(380, 426, 'four odd lands — 3, 5, 3, 3 — is two too many: Königsberg admits no cross-every-bridge-once walk at all, the 1736 verdict the whole subject grew from', 9.8, dm604c.ink, 'middle'))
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
  parts.push(dm604Txt(380, 452, 'K5 joins every pair of its five vertices — C(5, 2) = 10 edges — and each vertex touches the other four: 4-regular, the degrees read 4, 4, 4, 4, 4, every one even, connected', 8.8, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(380, 470, 'connected plus all even is the circuit side of Euler’s law: the ten steps A-B-C-D-E-A-C-E-B-D-A cross all ten edges exactly once and close — five around the rim, five across the chords', 8.07, dm604c.tealInk, 'middle'))
  parts.push(dm604Txt(380, 488, 'the audit: degree sum 5 × 4 = 20 = 2 × 10, the handshake lemma of 6.1 pricing the register, and the even-degree law sealing the verdict the census promised', 9.5, dm604c.ink, 'middle'))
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
  parts.push(dm604Txt(380, 452, 'the engine ran every candidate ordering — all 24 that start at A — and none closes: the negative verdict is a proof, not a guess; no Hamilton circuit on the envelope', 9.03, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(380, 470.1, 'the two arguments, priced: (1) E has degree 2, so its circuit-neighbours must be A and C; (2) the remaining chain', 8.0, dm604c.tealInk, 'middle'),
  dm604Txt(380, 480.6, 'from A to C through B and D must be A-B-D-C or A-D-B-C — and both demand D-B, which the register refuses', 8.0, dm604c.tealInk, 'middle'))
  parts.push(dm604Txt(380, 488, 'the honest positive: the square A-B-C-D-A alone IS a 4-circuit on four of the five vertices, and Hamilton paths exist (D-A-E-C-B) — what fails is only the circuit through all five', 8.53, dm604c.ink, 'middle'))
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
  parts.push(dm604Txt(380, 452, 'Dirac’s theorem (1952): a simple graph on n ≥ 3 vertices in which EVERY vertex has degree at least n/2 has a Hamilton circuit — a sufficient bound, checked in one pass over the degree list', 8.0, dm604c.ink, 'middle', '700'))
  parts.push(dm604Txt(380, 470, 'the envelope (n = 5, degrees A 3, B 2, C 3, D 2, E 2) fails Dirac at B and D — degree 2, below the 2.5 line — with E below as well: the hypothesis is not met, and the theorem says nothing', 8.03, dm604c.tealInk, 'middle'))
  parts.push(dm604Txt(380, 488, 'the honest census: no Hamilton circuit exists on the envelope anyway — Dirac silent, the argument decisive; on C6 Dirac is silent the other way, and the ring is itself a circuit', 8.51, dm604c.ink, 'middle'))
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
  parts.push(dm604Txt(380, 348.1, 'the census decides before any walking: count the odd degrees first — W and Y are the only odd grounds, so', 8.0, dm604c.ink, 'middle', '700'),
  dm604Txt(380, 358.6, 'an Euler path must start at one and end at the other, and W-X-Z-W-X-Y-Z-Y delivers all seven crossings', 8.0, dm604c.ink, 'middle', '700'))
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
  parts.push(dm604Txt(380, 348, 'count first, walk second: the two odd vertices P and R are the forced door-ends — every Euler path starts at one and ends at the other, and the census takes three seconds where trial walks take hours', 8.0, dm604c.ink, 'middle', '700'))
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
    [0.35, 0], [0.35, 1], [0.35, 2], [0.35, 3], [0.35, 4], [0.62, 5],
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
  parts.push(dm604Txt(380, 410, 'C6 has every degree 2 below the bound of 3 — Dirac is silent — yet the ring v1-v2-v3-v4-v5-v6-v1 IS a Hamilton circuit: the bound is sufficient, never necessary, and its failure decides nothing', 8.0, dm604c.tealInk, 'middle'))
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
  parts.push(dm605Txt(48, 84, 'f4 — the unbounded outer region', 9, dm605c.mid, 'start', '700'))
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
  parts.push(dm605Txt(46, 76, 'f6 — the outer region', 8.0, dm605c.mid, 'start', '700'))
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
  parts.push(dm605Txt(565, 322, 'V = 6, E = 3 × 3 = 9 — bipartite, no triangles', 8.0, dm605c.ink, 'middle', '700'))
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
  parts.push(dm605Txt(478, 310, 'the order matters: a different order can', 8.0, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(478, 326, 'waste colors on other registers — χ never', 8.0, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(478, 342, 'depends on the order, greedy’s count can', 8.0, dm605c.mid, 'start', '600'))
  parts.push(dm605Txt(478, 358, '— the register of the Δ + 1 law', 8.5, dm605c.mid, 'start', '600'))
  parts.push(dm605Badge(238, 80, 'χ = 3 ≤ Δ + 1 = 4', dm605c.panel, dm605c.green, dm605c.green, 8.5))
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

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm606 weighted-world hues per the master plan;   */
/* consts named dm606c / f606 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm606c = {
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
const f606 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm606 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm606Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm606c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f606}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm606Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm606c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f606}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm606c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm606Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm606c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm606Dot = (x: number, y: number, color = dm606c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm606Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm606Badge = (
  x: number, y: number, s: string,
  fill = dm606c.panel, stroke = dm606c.teal, color = dm606c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm606Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm606Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm606Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm606c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm606Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm606Smooth = (
  pts: Array<[number, number]>, color = dm606c.green, w = 2.6, dash = '',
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

/** weight badge: a small white pill carrying one edge price */
const dm606Wt = (x: number, y: number, s: string, color = dm606c.tealInk): string => {
  const w = Math.max(20, s.length * 7.4 + 9)
  return dm606Rect(x - w / 2, y - 11, w, 22, 6, dm606c.white, 1, dm606c.tealInk, 1.4) +
    dm606Txt(x, y + 4, s, 10.5, color, 'middle', '700')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm606Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** the shared road-network layout — S, A, B, C, D, T with the nine pinned prices */
const dm606Net = (): Record<string, [number, number]> => ({
  S: [95, 245], A: [255, 120], B: [445, 190], C: [215, 370], D: [610, 370], T: [610, 140],
})

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the pinned road network drawn: six towns S..T,     */
/* nine weighted roads, every price badged — the register the whole    */
/* lesson audits                                                      */
/* ------------------------------------------------------------------ */
const dm606F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE PINNED ROAD NETWORK — SIX TOWNS, NINE WEIGHTED ROADS', 12.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Rect(26, 38, 708, 356, 10, dm606c.panel, 0.4, dm606c.sep, 1.6))
  parts.push(dm606Txt(380, 58, 'THE REGISTER — EVERY EDGE CARRIES ITS PRICE', 10, dm606c.tealInk, 'middle', '700'))
  const pos = dm606Net()
  const roads: Array<[string, string]> = [
    ['S', 'A'], ['S', 'B'], ['S', 'C'], ['A', 'B'], ['C', 'B'],
    ['C', 'D'], ['B', 'T'], ['D', 'T'], ['A', 'T'],
  ]
  for (const [u, v] of roads) {
    parts.push(dm606Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm606c.green, 3))
  }
  const wtAt: Array<[number, number, string]> = [
    [188, 214, '7'], [268, 235, '14'], [133, 310, '2'], [350, 143, '3'],
    [320, 276, '100'], [412, 355, '20'], [527, 152, '5'], [648, 255, '4'], [430, 118, '100'],
  ]
  for (const [x, y, s] of wtAt) parts.push(dm606Wt(x, y, s))
  for (const name of ['A', 'B', 'C', 'D']) {
    const [x, y] = pos[name]
    parts.push(dm606Rect(x - 17, y - 16, 34, 32, 9, dm606c.white, 1, dm606c.tealInk, 2.2))
    parts.push(dm606Txt(x, y + 6, name, 15, dm606c.ink, 'middle', '700'))
  }
  const [sx, sy] = pos['S'], [tx, ty] = pos['T']
  parts.push(dm606Rect(sx - 18, sy - 16, 36, 32, 9, dm606c.panel2, 1, dm606c.orange, 2.4))
  parts.push(dm606Txt(sx, sy + 6, 'S', 15, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(sx, sy + 36, 'THE SOURCE', 9, dm606c.orange, 'middle', '700'))
  parts.push(dm606Rect(tx - 18, ty - 16, 36, 32, 9, dm606c.panel2, 1, dm606c.orange, 2.4))
  parts.push(dm606Txt(tx, ty + 6, 'T', 15, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(tx, ty + 36, 'THE TARGET', 9, dm606c.orange, 'middle', '700'))
  parts.push(dm606Badge(548, 78, 'THE QUESTION: S TO T, CHEAPEST', dm606c.white, dm606c.amber, dm606c.ink, 8.5))
  parts.push(dm606Txt(380, 379, 'the direct roads out of S cost 7, 14 and 2 —', 8.0, dm606c.mid, 'middle'))
  parts.push(dm606Txt(380, 389.5, 'and the cheapest way into T turns out to use none of them directly', 8.0, dm606c.mid, 'middle'))
  // census strip
  parts.push(dm606Rect(26, 404, 708, 44, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 422, 'THE NINE ROADS: S–A 7 · S–B 14 · S–C 2 · A–B 3 · C–B 100 · C–D 20 · B–T 5 · D–T 4 · A–T 100', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 440, 'the question: from S to T, the walk of least total cost — connectivity said a route exists (6.4\u2019s walking); this lesson certifies the cheapest', 9.5, dm606c.tealInk, 'middle'))
  return dm606Svg(760, 470, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the model census: three worlds that price their    */
/* edges — roads in kilometres, cables in milliseconds, exchanges in   */
/* rates — and the arbitrage honesty of the third world                */
/* ------------------------------------------------------------------ */
const dm606F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE MODEL CENSUS — THREE WORLDS THAT PRICE THEIR EDGES', 12.5, dm606c.ink, 'middle', '700'))
  // panel 1 — roads
  parts.push(dm606Rect(26, 40, 224, 272, 10, dm606c.panel, 0.45, dm606c.sep, 1.6))
  parts.push(dm606Txt(138, 62, 'ROADS — KILOMETRES', 11, dm606c.tealInk, 'middle', '700'))
  const r1: Array<[number, number]> = [[74, 196], [138, 112], [202, 196]]
  parts.push(dm606Line(r1[0][0], r1[0][1], r1[1][0], r1[1][1], dm606c.green, 2.6))
  parts.push(dm606Line(r1[1][0], r1[1][1], r1[2][0], r1[2][1], dm606c.green, 2.6))
  parts.push(dm606Line(r1[0][0], r1[0][1], r1[2][0], r1[2][1], dm606c.green, 2.6))
  parts.push(dm606Wt(92, 140, '3'))
  parts.push(dm606Wt(184, 140, '5'))
  parts.push(dm606Wt(138, 210, '9'))
  for (let i = 0; i < 3; i++) {
    parts.push(dm606Dot(r1[i][0], r1[i][1], dm606c.tealInk, 4.2))
  }
  parts.push(dm606Txt(138, 240, 'through-town: 3 + 5 = 8', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(138, 258, 'beats the ring road 9', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(138, 288, 'the classic: cheapest drive', 8.5, dm606c.mid, 'middle'))
  // panel 2 — communication
  parts.push(dm606Rect(268, 40, 224, 272, 10, dm606c.panel, 0.45, dm606c.sep, 1.6))
  parts.push(dm606Txt(380, 62, 'CABLES — MILLISECONDS', 11, dm606c.tealInk, 'middle', '700'))
  const r2: Array<[number, number]> = [[316, 196], [380, 112], [444, 196]]
  parts.push(dm606Line(r2[0][0], r2[0][1], r2[1][0], r2[1][1], dm606c.green, 2.6))
  parts.push(dm606Line(r2[1][0], r2[1][1], r2[2][0], r2[2][1], dm606c.green, 2.6))
  parts.push(dm606Line(r2[0][0], r2[0][1], r2[2][0], r2[2][1], dm606c.green, 2.6))
  parts.push(dm606Wt(334, 140, '2'))
  parts.push(dm606Wt(426, 140, '6'))
  parts.push(dm606Wt(380, 210, '9'))
  for (let i = 0; i < 3; i++) {
    parts.push(dm606Rect(r2[i][0] - 10, r2[i][1] - 10, 20, 20, 6, dm606c.white, 1, dm606c.tealInk, 1.8))
  }
  parts.push(dm606Txt(380, 240, 'through the hub: 2 + 6 = 8', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 258, 'beats the long cable 9', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(380, 288, 'a packet\u2019s cheapest route', 8.5, dm606c.mid, 'middle'))
  // panel 3 — currency
  parts.push(dm606Rect(510, 40, 224, 272, 10, dm606c.panel2, 0.55, dm606c.orange, 1.8))
  parts.push(dm606Txt(622, 62, 'EXCHANGES — RATES', 11, dm606c.tealInk, 'middle', '700'))
  const r3: Array<[number, number]> = [[558, 196], [622, 112], [686, 196]]
  parts.push(dm606Arrow(r3[0][0], r3[0][1], r3[1][0], r3[1][1], dm606c.green, 2.2))
  parts.push(dm606Arrow(r3[1][0], r3[1][1], r3[2][0], r3[2][1], dm606c.green, 2.2))
  parts.push(dm606Arrow(r3[2][0], r3[2][1], r3[0][0], r3[0][1], dm606c.red, 2.2))
  parts.push(dm606Halo(576, 138, '× 0.90', 9.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Halo(668, 138, '× 1.15', 9.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Halo(622, 212, '× 1.05', 9.5, dm606c.red, 'middle', '700'))
  parts.push(dm606Txt(622, 240, '0.90 × 1.15 × 1.05 = 1.087', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(622, 258, 'money for nothing — arbitrage', 9, dm606c.red, 'middle', '700'))
  parts.push(dm606Txt(622, 288, 'in log costume: NEGATIVE weights', 8.5, dm606c.red, 'middle', '700'))
  // census strip
  parts.push(dm606Rect(26, 324, 708, 44, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 342, 'one mathematics, three worlds: the weight is kilometres, or milliseconds, or an exchange rate — and the cheapest-route question is the same question in all three', 9.09, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 360, 'the honesty of the third world: a profitable cycle of exchanges is a NEGATIVE cycle in disguise — Dijkstra dies there, and Operations Research owns the repair', 9.26, dm606c.tealInk, 'middle'))
  return dm606Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the greedy principle panel: the settled zone,      */
/* the frontier of provisional labels, the least-label choice, and    */
/* the relax operation run on the trace\u2019s live moment              */
/* ------------------------------------------------------------------ */
const dm606F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE GREEDY PRINCIPLE — SETTLE THE CLOSEST, RELAX ITS EDGES, NEVER REVISIT', 12.5, dm606c.ink, 'middle', '700'))
  // left panel — the frontier mid-trace
  parts.push(dm606Rect(26, 38, 430, 344, 10, dm606c.panel, 0.4, dm606c.sep, 1.6))
  parts.push(dm606Txt(241, 58, 'THE FRONTIER, MID-TRACE — S AND C ALREADY SETTLED', 10, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Rect(46, 74, 150, 132, 10, dm606c.white, 1, dm606c.green, 2))
  parts.push(dm606Txt(121, 92, 'SETTLED — FINAL', 8.5, dm606c.green, 'middle', '700'))
  parts.push(dm606Rect(92, 108, 58, 30, 8, dm606c.white, 1, dm606c.green, 2))
  parts.push(dm606Txt(121, 128, 'S · 0', 11, dm606c.ink, 'middle', '700'))
  parts.push(dm606Rect(92, 154, 58, 30, 8, dm606c.white, 1, dm606c.green, 2))
  parts.push(dm606Txt(121, 174, 'C · 2', 11, dm606c.ink, 'middle', '700'))
  parts.push(dm606Rect(216, 74, 220, 154, 10, dm606c.panel, 0.6, dm606c.amber, 2))
  parts.push(dm606Txt(326, 92, 'THE FRONTIER — PROVISIONAL', 8.5, dm606c.amber, 'middle', '700'))
  parts.push(dm606Rect(253, 108, 58, 30, 8, dm606c.white, 1, dm606c.orange, 2.6))
  parts.push(dm606Txt(282, 128, 'A · 7', 11, dm606c.ink, 'middle', '700'))
  parts.push(dm606Rect(341, 108, 58, 30, 8, dm606c.white, 1, dm606c.amber, 1.8))
  parts.push(dm606Txt(370, 128, 'B · 14', 11, dm606c.ink, 'middle', '700'))
  parts.push(dm606Rect(253, 168, 58, 30, 8, dm606c.white, 1, dm606c.amber, 1.8))
  parts.push(dm606Txt(282, 188, 'D · 22', 11, dm606c.ink, 'middle', '700'))
  parts.push(dm606Rect(341, 168, 58, 30, 8, dm606c.white, 1, dm606c.amber, 1.8))
  parts.push(dm606Txt(370, 188, 'T · ∞', 11, dm606c.ink, 'middle', '700'))
  parts.push(dm606Arrow(326, 246, 292, 148, dm606c.orange, 2.2, '5,4'))
  parts.push(dm606Txt(352, 254, 'the LEAST frontier label settles next', 9, dm606c.orange, 'middle', '700'))
  parts.push(dm606Rect(46, 246, 390, 124, 8, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(241, 268, 'SETTLE A(7) — THEN RELAX ITS EDGES:', 10, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Txt(241, 290, 'B: min(14, 7 + 3) = 10 — the label DROPS', 10, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(241, 312, 'T: ∞ → 7 + 100 = 107 — the label LANDS', 10, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(241, 334, 'the S edge is skipped — S is settled, never revisited', 9, dm606c.mid, 'middle'))
  // right panel — the three rules + the certificate
  parts.push(dm606Rect(478, 38, 256, 344, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(606, 58, 'THE THREE RULES', 10.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Txt(606, 82, '1 · SETTLE', 10, dm606c.orange, 'middle', '700'))
  parts.push(dm606Txt(606, 100, 'the least unsettled label', 9, dm606c.ink, 'middle'))
  parts.push(dm606Txt(606, 114, 'becomes a final verdict', 9, dm606c.ink, 'middle'))
  parts.push(dm606Txt(606, 142, '2 · RELAX', 10, dm606c.orange, 'middle', '700'))
  parts.push(dm606Txt(606, 160, 'the settled vertex offers', 9, dm606c.ink, 'middle'))
  parts.push(dm606Txt(606, 174, 'its edges: cheaper routes', 9, dm606c.ink, 'middle'))
  parts.push(dm606Txt(606, 188, 'drop the labels', 9, dm606c.ink, 'middle'))
  parts.push(dm606Txt(606, 216, '3 · NEVER REVISIT', 10, dm606c.orange, 'middle', '700'))
  parts.push(dm606Txt(606, 234, 'a settled verdict is sealed —', 9, dm606c.ink, 'middle'))
  parts.push(dm606Txt(606, 248, 'the settled set only grows', 9, dm606c.ink, 'middle'))
  parts.push(dm606Line(498, 268, 714, 268, dm606c.sep, 1.4))
  parts.push(dm606Txt(606, 288, 'THE CERTIFICATE: any rival route', 9.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Txt(606, 304, 'exits the settled set through', 9.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Txt(606, 318, 'a frontier vertex — already', 9.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Txt(606, 332, 'at least as far', 9.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Badge(606, 360, 'GREEDY, WITH A PROOF', dm606c.panel, dm606c.green, dm606c.green, 9))
  // census strip
  parts.push(dm606Rect(26, 392, 708, 44, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 410, 'the principle in one sentence: settle the closest unsettled vertex, relax its edges, never revisit — every settle is certified by the induction of this section\u2019s theorem', 9.12, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 428, 'and the certificate is priced honestly: it needs every weight ≥ 0 — the no-negative-weights law that the counterexample of Figure F4 breaks on purpose', 9.5, dm606c.tealInk, 'middle'))
  return dm606Svg(760, 448, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the negative-weights counterexample: the register   */
/* S–A 2, S–B 1, A–B −9 — Dijkstra settles B at 1 while the honest      */
/* walk S–A–B costs −7: the settled verdict is genuinely wrong          */
/* ------------------------------------------------------------------ */
const dm606F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE NEGATIVE-WEIGHTS COUNTEREXAMPLE — A −9 EDGE BREAKS A SETTLED VERDICT', 12.5, dm606c.ink, 'middle', '700'))
  // left panel — the register
  parts.push(dm606Rect(26, 38, 430, 330, 10, dm606c.panel, 0.4, dm606c.sep, 1.6))
  parts.push(dm606Txt(241, 58, 'THE REGISTER — ONE NEGATIVE EDGE', 10, dm606c.tealInk, 'middle', '700'))
  const pS: [number, number] = [100, 290], pA: [number, number] = [270, 115], pB: [number, number] = [420, 290]
  parts.push(dm606Line(pS[0], pS[1], pA[0], pA[1], dm606c.green, 3))
  parts.push(dm606Line(pS[0], pS[1], pB[0], pB[1], dm606c.green, 3))
  parts.push(dm606Line(pA[0], pA[1], pB[0], pB[1], dm606c.red, 4))
  parts.push(dm606Wt(196, 214, '2'))
  parts.push(dm606Wt(260, 308, '1'))
  parts.push(dm606Wt(352, 190, '−9', dm606c.red))
  parts.push(dm606Rect(pS[0] - 17, pS[1] - 16, 34, 32, 9, dm606c.white, 1, dm606c.tealInk, 2.2))
  parts.push(dm606Txt(pS[0], pS[1] + 6, 'S', 15, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(pS[0], pS[1] + 36, 'the source', 8.5, dm606c.mid, 'middle'))
  parts.push(dm606Rect(pA[0] - 17, pA[1] - 16, 34, 32, 9, dm606c.white, 1, dm606c.tealInk, 2.2))
  parts.push(dm606Txt(pA[0], pA[1] + 6, 'A', 15, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(pA[0], pA[1] - 30, 'settles SECOND at 2', 8.5, dm606c.mid, 'middle'))
  parts.push(dm606Rect(pB[0] - 17, pB[1] - 16, 34, 32, 9, dm606c.panel2, 1, dm606c.red, 2.4))
  parts.push(dm606Txt(pB[0], pB[1] + 6, 'B', 15, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(pB[0], pB[1] + 36, 'settled too early', 8.5, dm606c.red, 'middle', '700'))
  parts.push(dm606Txt(241, 348, 'the honest walk S–A–B costs 2 + (−9) = −7 — cheaper than the direct road', 9, dm606c.mid, 'middle'))
  // right panel — the run and the death
  parts.push(dm606Rect(478, 38, 256, 330, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(606, 58, 'THE RUN — AND THE DEATH', 10.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Txt(606, 84, 'settle S(0): relax A ← 0 + 2 = 2,', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(606, 100, 'B ← 0 + 1 = 1', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(606, 126, 'the frontier: A 2, B 1 — B is closer', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(606, 152, 'settle B(1): the verdict is SEALED', 10, dm606c.red, 'middle', '700'))
  parts.push(dm606Txt(606, 178, 'settle A(2): relax B —', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(606, 196, '2 + (−9) = −7 &lt; 1', 10, dm606c.red, 'middle', '700'))
  parts.push(dm606Txt(606, 222, 'REFUSED: B is settled, never revisited', 10, dm606c.red, 'middle', '700'))
  parts.push(dm606Badge(606, 258, 'DIJKSTRA REPORTS 1 — THE TRUTH IS −7', dm606c.panel2, dm606c.red, dm606c.red, 8))
  parts.push(dm606Txt(606, 292, 'the settled verdict is genuinely', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(606, 306, 'wrong — not merely improvable', 9, dm606c.mid, 'middle'))
  // census strip
  parts.push(dm606Rect(26, 378, 708, 52, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 398, 'THE LAW, WITNESSED: Dijkstra requires every weight ≥ 0. The settled verdict is a promise that no later route can beat it — and a negative edge breaks exactly that promise.', 8.57, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 416, 'Worse: an undirected −9 edge is a negative 2-cycle — A–B–A costs −18, and longer walks dive toward −∞: the cheapest-walk question itself dies before the algorithm does.', 8.62, dm606c.tealInk, 'middle'))
  return dm606Svg(760, 438, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the settling table: the trace\u2019s honest record,   */
/* seven rows — start plus six settles — the label vector evolving,    */
/* verdicts landing green, drops flashing amber, the caught pin red     */
/* ------------------------------------------------------------------ */
const dm606F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE SETTLING TABLE — THE LABEL VECTOR, ROW BY ROW, VERDICT BY VERDICT', 12.5, dm606c.ink, 'middle', '700'))
  const x0 = 26, cSet = 118, cV = 50, cRel = 708 - 6 * 50 - 118
  const cols = ['SETTLE', 'S', 'A', 'B', 'C', 'D', 'T', 'THE RELAXES PERFORMED']
  const colX = [x0 + cSet / 2]
  for (let i = 0; i < 6; i++) colX.push(x0 + cSet + i * cV + cV / 2)
  colX.push(x0 + cSet + 6 * cV + cRel / 2)
  const yTop = 40, hHead = 30, hRow = 44
  // header row
  parts.push(dm606Rect(x0, yTop, 708, hHead, 0, dm606c.panel, 1, dm606c.sep, 1.4))
  cols.forEach((c, i) => {
    parts.push(dm606Txt(colX[i], yTop + 20, c, 8.5 + (i === 0 || i === 7 ? 0.5 : 1.5), dm606c.tealInk, 'middle', '700'))
  })
  // rows: [label, S, A, B, C, D, T, relax, flashSet (indices of amber cells), greenSet (indices of green verdict cells)]
  const rows: Array<[string, string, string, string, string, string, string, string, number[], number[]]> = [
    ['START', '0', '∞', '∞', '∞', '∞', '∞', 'the source free; every other label infinitely bad', [], [0]],
    ['settle S (0)', '0', '7', '14', '2', '∞', '∞', 'A ← 0+7, B ← 0+14, C ← 0+2 — three labels land', [1, 2, 3], [1]],
    ['settle C (2)', '0', '7', '14', '2', '22', '∞', 'B: min(14, 2+100) = 14 — STAYS; D ← 2+20 = 22', [4], [2]],
    ['settle A (7)', '0', '7', '10', '2', '22', '107', 'B: min(14, 7+3) = 10 — DROPS; T ← 7+100 = 107', [2, 5], [3]],
    ['settle B (10)', '0', '7', '10', '2', '22', '15', 'T: min(107, 10+5) = 15 — the target\u2019s label drops', [5], [4]],
    ['settle T (15)', '0', '7', '10', '2', '19', '15', 'D: min(22, 15+4) = 19 — THE CAUGHT PIN: 22 → 19', [4], [5]],
    ['settle D (19)', '0', '7', '10', '2', '19', '15', 'frontier empty — the register settled, all verdicts final', [], [6]],
  ]
  rows.forEach((r, ri) => {
    const y = yTop + hHead + ri * hRow
    const alt = ri % 2 === 0
    parts.push(dm606Rect(x0, y, 708, hRow, 0, alt ? dm606c.white : dm606c.panel, alt ? 1 : 0.35, dm606c.sep, 1))
    parts.push(dm606Txt(colX[0], y + hRow / 2 + 4, r[0], 9.5, dm606c.ink, 'middle', '700'))
    for (let ci = 0; ci < 6; ci++) {
      const val = r[ci + 1] as string
      const flash = r[8].includes(ci), green = r[9].includes(ci)
      if (flash) {
        parts.push(dm606Rect(colX[ci + 1] - 22, y + 6, 44, hRow - 12, 6, dm606c.panel2, 0.95, dm606c.orange, 1.8))
      } else if (green) {
        parts.push(dm606Rect(colX[ci + 1] - 22, y + 6, 44, hRow - 12, 6, dm606c.panel, 0.85, dm606c.green, 1.6))
      }
      const color = green ? dm606c.green : flash ? dm606c.orange : val === '∞' ? dm606c.mid : dm606c.ink
      parts.push(dm606Txt(colX[ci + 1], y + hRow / 2 + 4.5, val, 10.5, color, 'middle', '700'))
    }
    parts.push(dm606Txt(colX[7], y + hRow / 2 + 4, r[7], 8, dm606c.tealInk, 'middle', '600'))
  })
  const yEnd = yTop + hHead + 7 * hRow
  parts.push(dm606Txt(380, yEnd + 16, 'verdicts green, drops amber, ∞ unread — D\u2019s label was 22 from row 3 until T\u2019s settle dropped it to 19: a label is not a verdict until its vertex settles', 9, dm606c.mid, 'middle'))
  // census strip
  parts.push(dm606Rect(26, yEnd + 30, 708, 40, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, yEnd + 48, 'THE VERDICTS: d(S) = 0, d(C) = 2, d(A) = 7, d(B) = 10, d(T) = 15, d(D) = 19 — each one certified by the theorem of section two the moment it lands', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, yEnd + 64, 'THE SETTLING ORDER: S(0), C(2), A(7), B(10), T(15), D(19) — the verdicts sorted cheapest-first, the algorithm\u2019s heartbeat', 9.5, dm606c.tealInk, 'middle'))
  return dm606Svg(760, yEnd + 80, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the settling order timeline: S 0 → C 2 → A 7 →    */
/* B 10 → T 15 → D 19 on one honest axis, with D\u2019s story told       */
/* ------------------------------------------------------------------ */
const dm606F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE SETTLING ORDER — SIX VERDICTS ON ONE AXIS, CHEAPEST FIRST', 12.5, dm606c.ink, 'middle', '700'))
  // growth arrow
  parts.push(dm606Arrow(70, 92, 690, 92, dm606c.green, 2.4))
  parts.push(dm606Txt(380, 78, 'THE SETTLED SET ONLY GROWS — VERDICTS NEVER REVISED', 9.5, dm606c.green, 'middle', '700'))
  // axis
  const yBase = 205, xA = 60, xB = 700, span = xB - xA
  parts.push(dm606Line(xA - 20, yBase, xB + 20, yBase, dm606c.ink, 3))
  const marks: Array<[string, number, string, string]> = [
    ['S · 0', 0, 'the source, free', dm606c.green],
    ['C · 2', 2, 'cheap first hop', dm606c.green],
    ['A · 7', 7, 'the middle road', dm606c.green],
    ['B · 10', 10, 'S–A–B at 10', dm606c.green],
    ['T · 15', 15, 'S–A–B–T at 15', dm606c.orange],
    ['D · 19', 19, '22 → 19, caught', dm606c.red],
  ]
  marks.forEach((m, i) => {
    const x = xA + (m[1] / 19) * span
    const up = i % 2 === 0
    parts.push(dm606Line(x, yBase, x, yBase - 34, dm606c.mid, 1.6, '3,3'))
    parts.push(dm606Rect(x - 31, yBase - 66, 62, 30, 8, i === 5 ? dm606c.panel2 : dm606c.white, 1, m[3], 2.2))
    parts.push(dm606Txt(x, yBase - 46, m[0], 10.5, dm606c.ink, 'middle', '700'))
    parts.push(dm606Dot(x, yBase, m[3], 4.6))
    parts.push(dm606Txt(x, yBase + (up ? 26 : 44), m[2], 8.5, m[3], 'middle', '700'))
  })
  parts.push(dm606Txt(380, yBase + 66, 'the axis carries the verdicts themselves: 0, 2, 7, 10, 15, 19 — each settle takes the least unsettled label', 9, dm606c.mid, 'middle'))
  // D story panel
  parts.push(dm606Rect(26, yBase + 80, 708, 76, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(380, yBase + 102, 'D\u2019S STORY, TOLD HONESTLY — the label that waited', 10, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Txt(380, yBase + 124, 'D is labelled 22 the moment C settles (row 3 of the table) — the obvious two-edge route S–C–D at 2 + 20. The label stands through three more settles.', 9, dm606c.ink, 'middle'))
  parts.push(dm606Txt(380, yBase + 142, 'Then T settles at 15 and relaxes the D–T road: min(22, 15 + 4) = 19 — the label DROPS, and only then, LAST of all six, does D settle. A label is not a verdict.', 9, dm606c.tealInk, 'middle'))
  // census strip
  parts.push(dm606Rect(26, yBase + 166, 708, 40, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, yBase + 184, 'THE SETTLING ORDER: S(0), C(2), A(7), B(10), T(15), D(19) — read off any column of the settling table: the verdicts, sorted cheapest-first', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, yBase + 200, 'why D settles LAST though its label was SECOND to land: labels are provisional, verdicts are final — the algorithm waits for the truth to stop dropping', 9.5, dm606c.tealInk, 'middle'))
  return dm606Svg(760, yBase + 216, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the cheapest route drawn bold: S–A–B–T at          */
/* 7 + 3 + 5 = 15, with the prev-tree (S–C, T–D) completing a          */
/* spanning tree — five edges, six vertices, no cycle                  */
/* ------------------------------------------------------------------ */
const dm606F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE CHEAPEST ROUTE, DRAWN BOLD — 7 + 3 + 5 = 15 THROUGH THE MIDDLE', 12.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Rect(26, 38, 708, 340, 10, dm606c.panel, 0.4, dm606c.sep, 1.6))
  parts.push(dm606Txt(380, 58, 'THE PREV-CHAIN OF T — S → A → B → T, PLUS THE TREE EDGES TO C AND D', 10, dm606c.tealInk, 'middle', '700'))
  const pos = dm606Net()
  const faint: Array<[string, string]> = [['S', 'B'], ['C', 'B'], ['A', 'T']]
  for (const [u, v] of faint) {
    parts.push(dm606Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm606c.faint, 2, '6,5'))
  }
  // tree edges: S–C dashed teal (C branch), T–D orange (D branch)
  parts.push(dm606Line(pos['S'][0], pos['S'][1], pos['C'][0], pos['C'][1], dm606c.teal, 3, '7,5'))
  parts.push(dm606Line(pos['T'][0], pos['T'][1], pos['D'][0], pos['D'][1], dm606c.orange, 4))
  // the bold route S–A–B–T
  parts.push(dm606Line(pos['S'][0], pos['S'][1], pos['A'][0], pos['A'][1], dm606c.amber, 6))
  parts.push(dm606Line(pos['A'][0], pos['A'][1], pos['B'][0], pos['B'][1], dm606c.amber, 6))
  parts.push(dm606Line(pos['B'][0], pos['B'][1], pos['T'][0], pos['T'][1], dm606c.amber, 6))
  parts.push(dm606Wt(188, 214, '7', dm606c.amber))
  parts.push(dm606Wt(350, 143, '3', dm606c.amber))
  parts.push(dm606Wt(527, 152, '5', dm606c.amber))
  parts.push(dm606Wt(648, 255, '4', dm606c.orange))
  parts.push(dm606Wt(133, 310, '2', dm606c.teal))
  const chip = (name: string, on: boolean): void => {
    const [x, y] = pos[name]
    parts.push(dm606Rect(x - 17, y - 16, 34, 32, 9, on ? dm606c.panel2 : dm606c.white, 1, on ? dm606c.orange : dm606c.tealInk, on ? 2.6 : 2))
    parts.push(dm606Txt(x, y + 6, name, 15, dm606c.ink, 'middle', '700'))
  }
  chip('S', true)
  chip('A', true)
  chip('B', true)
  chip('T', true)
  chip('C', false)
  chip('D', false)
  parts.push(dm606Badge(240, 82, 'S–A–B–T: 7 + 3 + 5 = 15', dm606c.white, dm606c.amber, dm606c.ink, 9))
  parts.push(dm606Badge(560, 320, 'TO D: 7 + 3 + 5 + 4 = 19', dm606c.panel, dm606c.orange, dm606c.ink, 8.5))
  parts.push(dm606Txt(380, 360, 'the five prev-pointers S→A, A→B, B→T, T→D and S→C', 8.0, dm606c.mid, 'middle'))
  parts.push(dm606Txt(380, 370.5, 'form a SPANNING TREE — five edges, six vertices, no cycle', 8.0, dm606c.mid, 'middle'))
  // census strip
  parts.push(dm606Rect(26, 384, 708, 44, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 402, 'walk prev backwards from T: prev(T) = B, prev(B) = A, prev(A) = S — reverse the list and the route reads S → A → B → T, cost 7 + 3 + 5 = 15', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 420, 'the same walk from D runs D → T → B → A → S, reversing to S–A–B–T–D at 19 — every vertex\u2019s prev-chain is its cheapest route, and the whole pointer structure is a tree', 8.71, dm606c.tealInk, 'middle'))
  return dm606Svg(760, 436, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the caught pin, told: two routes to D — the         */
/* author\u2019s first pin S–C–D at 22 against the engine\u2019s verdict  */
/* S–A–B–T–D at 19 — the verify-first law, witnessed                    */
/* ------------------------------------------------------------------ */
const dm606F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE CAUGHT PIN — TWO ROUTES TO D: THE OBVIOUS 22, THE TRUE 19', 12.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Badge(380, 56, 'THE ENGINE REFUSED THE AUTHOR\u2019S FIRST PIN AT THE SOURCE', dm606c.panel2, dm606c.red, dm606c.red, 9))
  // left panel — route 1
  parts.push(dm606Rect(26, 82, 354, 252, 10, dm606c.panel, 0.4, dm606c.sep, 1.6))
  parts.push(dm606Txt(203, 104, 'ROUTE 1 — THE AUTHOR\u2019S FIRST PIN', 10, dm606c.tealInk, 'middle', '700'))
  const n1: Array<[number, number]> = [[96, 190], [203, 190], [310, 190]]
  const l1 = ['S', 'C', 'D']
  parts.push(dm606Arrow(n1[0][0] + 20, 190, n1[1][0] - 20, 190, dm606c.red, 3))
  parts.push(dm606Arrow(n1[1][0] + 20, 190, n1[2][0] - 20, 190, dm606c.red, 3))
  parts.push(dm606Wt(150, 162, '2', dm606c.red))
  parts.push(dm606Wt(256, 162, '20', dm606c.red))
  n1.forEach((p, i) => {
    parts.push(dm606Rect(p[0] - 17, p[1] - 16, 34, 32, 9, dm606c.white, 1, dm606c.tealInk, 2.2))
    parts.push(dm606Txt(p[0], p[1] + 6, l1[i], 15, dm606c.ink, 'middle', '700'))
  })
  parts.push(dm606Txt(203, 240, '2 + 20 = 22', 14, dm606c.red, 'middle', '700'))
  parts.push(dm606Txt(203, 262, 'the two-edge route — labelled the', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(203, 278, 'moment C settled, and it LOOKED final', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(203, 308, 'D\u2019s label from row 3 of the table', 8.5, dm606c.mid, 'middle'))
  // right panel — route 2
  parts.push(dm606Rect(416, 82, 318, 252, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(575, 104, 'ROUTE 2 — THE ENGINE\u2019S VERDICT', 10, dm606c.tealInk, 'middle', '700'))
  const n2: Array<[number, number]> = [[452, 190], [514, 190], [576, 190], [638, 190], [700, 190]]
  const l2 = ['S', 'A', 'B', 'T', 'D']
  for (let i = 0; i < 4; i++) {
    parts.push(dm606Arrow(n2[i][0] + 16, 190, n2[i + 1][0] - 16, 190, dm606c.green, 3))
  }
  const w2 = ['7', '3', '5', '4']
  w2.forEach((s, i) => {
    parts.push(dm606Txt(n2[i][0] + 31, 172, s, 10, dm606c.green, 'middle', '700'))
  })
  n2.forEach((p, i) => {
    parts.push(dm606Rect(p[0] - 15, p[1] - 15, 30, 30, 8, dm606c.white, 1, dm606c.green, 2.2))
    parts.push(dm606Txt(p[0], p[1] + 5.5, l2[i], 13.5, dm606c.ink, 'middle', '700'))
  })
  parts.push(dm606Txt(575, 240, '7 + 3 + 5 + 4 = 19', 13.5, dm606c.green, 'middle', '700'))
  parts.push(dm606Txt(575, 262, 'the four-edge route through T — found', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(575, 278, 'when T settled at 15 and relaxed the', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(575, 294, 'D–T road: min(22, 15 + 4) = 19', 9, dm606c.mid, 'middle'))
  // census strip
  parts.push(dm606Rect(26, 346, 708, 64, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 366, 'THE VERIFY-FIRST LAW, TOLD ONCE: the author first pinned d(D) = 22 — the obvious route — and the engine refused it at the source, because 19 &lt; 22.', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 384, 'A LABEL IS NOT A VERDICT: D\u2019s label stood at 22 from C\u2019s settle until T\u2019s, then dropped to 19 — the engine pinned the DROP as well as the value,', 9.5, dm606c.tealInk, 'middle'))
  parts.push(dm606Txt(380, 402, 'and the prose you are reading was written after the check, not before it. Every number in this lesson is engine-checked — that is the discipline.', 9.5, dm606c.tealInk, 'middle'))
  return dm606Svg(760, 416, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the traversal family census: BFS levels versus     */
/* DFS dive on the SAME register (the road network, weights erased)   */
/* ------------------------------------------------------------------ */
const dm606F9 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE TRAVERSAL FAMILY — BFS LEVELS VERSUS DFS DIVE, ONE REGISTER, WEIGHTS ERASED', 12, dm606c.ink, 'middle', '700'))
  const net = dm606Net()
  const edges: Array<[string, string]> = [
    ['S', 'A'], ['S', 'B'], ['S', 'C'], ['A', 'B'], ['C', 'B'], ['C', 'D'], ['B', 'T'], ['D', 'T'], ['A', 'T'],
  ]
  const tp = (name: string, ox: number, oy: number, k: number): [number, number] => {
    const [x, y] = net[name]
    return [ox + k * x, oy + k * y]
  }
  // left panel — BFS levels
  parts.push(dm606Rect(26, 38, 354, 336, 10, dm606c.panel, 0.4, dm606c.sep, 1.6))
  parts.push(dm606Txt(203, 58, 'BFS — LEVEL BY LEVEL, A FIFO QUEUE', 10, dm606c.tealInk, 'middle', '700'))
  const bTree: Array<[string, string]> = [['S', 'A'], ['S', 'B'], ['S', 'C'], ['A', 'T'], ['C', 'D']]
  const bLevel: Record<string, number> = { S: 0, A: 1, B: 1, C: 1, D: 2, T: 2 }
  const bCol = (lv: number): string => (lv === 0 ? dm606c.green : lv === 1 ? dm606c.orange : dm606c.teal)
  for (const [u, v] of edges) {
    const on = bTree.some(([a, b]) => (a === u && b === v) || (a === v && b === u))
    const [x1, y1] = tp(u, 36, 66, 0.46), [x2, y2] = tp(v, 36, 66, 0.46)
    parts.push(dm606Line(x1, y1, x2, y2, on ? bCol(bLevel[v]) : dm606c.faint, on ? 2.8 : 1.6, on ? '' : '5,4'))
  }
  for (const name of ['S', 'A', 'B', 'C', 'D', 'T']) {
    const [x, y] = tp(name, 36, 66, 0.46)
    parts.push(dm606Rect(x - 12, y - 12, 24, 24, 7, dm606c.white, 1, bCol(bLevel[name]), 2))
    parts.push(dm606Txt(x, y + 4.5, name, 11, dm606c.ink, 'middle', '700'))
  }
  parts.push(dm606Txt(203, 296, 'LEVEL 0 { S } · LEVEL 1 { A, B, C } · LEVEL 2 { D, T }', 8.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(203, 314, 'the tree edges S–A, S–B, S–C, A–T, C–D — bold,', 8.5, dm606c.mid, 'middle'))
  parts.push(dm606Txt(203, 330, 'the levels ARE the unweighted distances from S', 8.5, dm606c.mid, 'middle'))
  parts.push(dm606Txt(203, 356, 'BFS = Dijkstra with every weight 1', 9.5, dm606c.green, 'middle', '700'))
  // right panel — DFS dive
  parts.push(dm606Rect(416, 38, 318, 336, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(575, 58, 'DFS — THE DIVE, A LIFO STACK', 10, dm606c.tealInk, 'middle', '700'))
  const dTree: Array<[string, string]> = [['S', 'A'], ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'T']]
  const dNum: Record<string, number> = { S: 1, A: 2, B: 3, C: 4, D: 5, T: 6 }
  for (const [u, v] of edges) {
    const on = dTree.some(([a, b]) => (a === u && b === v) || (a === v && b === u))
    const [x1, y1] = tp(u, 426, 66, 0.44), [x2, y2] = tp(v, 426, 66, 0.44)
    parts.push(dm606Line(x1, y1, x2, y2, on ? dm606c.green : dm606c.faint, on ? 2.8 : 1.6, on ? '' : '5,4'))
  }
  for (const name of ['S', 'A', 'B', 'C', 'D', 'T']) {
    const [x, y] = tp(name, 426, 66, 0.44)
    parts.push(dm606Rect(x - 12, y - 12, 24, 24, 7, dm606c.white, 1, dm606c.green, 2))
    parts.push(dm606Txt(x, y + 4.5, name, 11, dm606c.ink, 'middle', '700'))
    const [nx, ny] = [x + (x > 620 ? -20 : 20), y - 16]
    parts.push(dm606Dot(nx, ny, dm606c.orange, 7))
    parts.push(dm606Txt(nx, ny + 3.5, String(dNum[name]), 9, dm606c.white, 'middle', '700'))
  }
  parts.push(dm606Txt(575, 296, 'THE DIVE: S → A → B → C → D → T', 8.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(575, 314, 'one edge as deep as it goes, backtrack when stuck —', 8.5, dm606c.mid, 'middle'))
  parts.push(dm606Txt(575, 330, 'the tree edges trace one long path through all six', 8.5, dm606c.mid, 'middle'))
  parts.push(dm606Txt(575, 356, 'DFS = the dive register of the tour questions', 9.5, dm606c.green, 'middle', '700'))
  // census strip
  parts.push(dm606Rect(26, 386, 708, 56, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 406, 'both traversals build a SPANNING TREE — five edges, six vertices, no cycle — and chapter 7 owns the theory of that shape; both run in O(V + E), no log factor', 9.32, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 424, 'the degeneracy, named: set every weight to 1 and Dijkstra\u2019s priority queue becomes BFS\u2019s plain queue — the levels are the settling order, and the algorithm is BFS in costume', 8.45, dm606c.tealInk, 'middle'))
  return dm606Svg(760, 452, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a Dijkstra trace on a NEW 4-vertex register:   */
/* P–Q 4, P–R 1, R–Q 2, Q–Z 6, R–Z 15 — the settling order             */
/* P(0), R(1), Q(3), Z(9) with d(Z) = 9 and the late drop 16 → 9       */
/* ------------------------------------------------------------------ */
const dm606S1 = (): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 16, 'S1 — A FRESH REGISTER SETTLED: P(0), R(1), Q(3), Z(9), WITH d(Z) = 9', 12, dm606c.ink, 'middle', '700'))
  // left panel — the register
  parts.push(dm606Rect(26, 32, 430, 300, 10, dm606c.panel, 0.45, dm606c.sep, 1.6))
  parts.push(dm606Txt(241, 52, 'THE REGISTER — FOUR VERTICES, FIVE PRICES', 10, dm606c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = {
    P: [100, 250], R: [255, 120], Q: [330, 300], Z: [400, 180],
  }
  const roads: Array<[string, string, string]> = [
    ['P', 'R', '1'], ['P', 'Q', '4'], ['R', 'Q', '2'], ['R', 'Z', '15'], ['Q', 'Z', '6'],
  ]
  const wtAt: Record<string, [number, number]> = {
    'P-R': [172, 172], 'P-Q': [212, 292], 'R-Q': [312, 206], 'R-Z': [330, 138], 'Q-Z': [365, 226],
  }
  for (const [u, v] of roads) {
    parts.push(dm606Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm606c.green, 2.8))
  }
  for (const [u, v, s] of roads) {
    const [x, y] = wtAt[u + '-' + v]
    parts.push(dm606Wt(x, y, s))
  }
  for (const name of ['P', 'Q', 'R', 'Z']) {
    const [x, y] = pos[name]
    const src = name === 'P'
    parts.push(dm606Rect(x - 16, y - 15, 32, 30, 9, src ? dm606c.panel2 : dm606c.white, 1, src ? dm606c.orange : dm606c.tealInk, src ? 2.4 : 2.2))
    parts.push(dm606Txt(x, y + 5.5, name, 13.5, dm606c.ink, 'middle', '700'))
  }
  parts.push(dm606Txt(241, 325, 'P is the source; the 15-priced road R–Z is this register\u2019s decoy', 8.0, dm606c.mid, 'middle'))
  // right panel — the trace
  parts.push(dm606Rect(478, 32, 256, 300, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(606, 52, 'THE TRACE, ROW BY ROW', 10, dm606c.tealInk, 'middle', '700'))
  const rows: Array<[number, string]> = [
    [78, 'labels: P 0, Q ∞, R ∞, Z ∞'],
    [104, 'settle P(0): Q ← 0+4 = 4, R ← 0+1 = 1'],
    [130, 'settle R(1): Q min(4, 1+2) = 3 ↓'],
    [152, '          Z ← 1+15 = 16'],
    [180, 'settle Q(3): Z min(16, 3+6) = 9 ↓'],
    [206, 'settle Z(9) — the frontier is empty'],
  ]
  for (const [y, s] of rows) {
    parts.push(dm606Txt(606, y, s, 9.5, dm606c.ink, 'middle', '700'))
  }
  parts.push(dm606Badge(606, 244, 'P(0), R(1), Q(3), Z(9)', dm606c.panel, dm606c.green, dm606c.green, 9))
  parts.push(dm606Txt(606, 276, 'd(Z) = 9 — the walk P–R–Q–Z: 1 + 2 + 6', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(606, 298, 'prev-chain of Z: P → R → Q → Z', 9, dm606c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm606Rect(26, 344, 708, 38, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 362, 'the caught-drop lesson repeats on fresh ground: Z\u2019s first label 16 (from R\u2019s relax) waits two settles, then Q\u2019s settle offers 3 + 6 = 9 and drops it — a label is not a verdict', 8.81, dm606c.ink, 'middle', '700'))
  return dm606Svg(760, 394, 'A Dijkstra trace on a new four-vertex register P, Q, R, Z with the settling order P at 0, R at 1, Q at 3, Z at 9 and the late drop from 16 to 9', 'Left panel: four vertices P, Q, R, Z with priced roads P-R 1, P-Q 4, R-Q 2, R-Z 15 and Q-Z 6; P is the source. Right panel: the trace — labels P 0, Q infinity, R infinity, Z infinity; settle P at 0 landing Q 4 and R 1; settle R at 1 dropping Q to 3 and landing Z 16; settle Q at 3 dropping Z to 9; settle Z at 9. The settling order P 0, R 1, Q 3, Z 9, with d of Z equal to 9 on the walk P-R-Q-Z at 1 plus 2 plus 6, and the prev-chain P to R to Q to Z. A strip: the caught-drop lesson repeats — Z\u2019s label 16 waited two settles before dropping to 9.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the settling order READ on a second register:  */
/* W–X 2, W–Y 5, X–Y 1, Y–Z 3, X–Z 10 — order W(0), X(2), Y(3), Z(6)   */
/* ------------------------------------------------------------------ */
const dm606S2 = (): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 16, 'S2 — THE SETTLING ORDER, READ OFF THE LABEL COLUMNS: W(0), X(2), Y(3), Z(6)', 12, dm606c.ink, 'middle', '700'))
  // left panel — the register
  parts.push(dm606Rect(26, 32, 430, 300, 10, dm606c.panel, 0.45, dm606c.sep, 1.6))
  parts.push(dm606Txt(241, 52, 'THE SECOND FRESH REGISTER', 10, dm606c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = {
    W: [105, 240], X: [270, 130], Y: [270, 298], Z: [400, 220],
  }
  const roads: Array<[string, string, string]> = [
    ['W', 'X', '2'], ['W', 'Y', '5'], ['X', 'Y', '1'], ['X', 'Z', '10'], ['Y', 'Z', '3'],
  ]
  const wtAt: Record<string, [number, number]> = {
    'W-X': [185, 172], 'W-Y': [185, 292], 'X-Y': [246, 220], 'X-Z': [338, 160], 'Y-Z': [338, 278],
  }
  for (const [u, v] of roads) {
    parts.push(dm606Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm606c.green, 2.8))
  }
  for (const [u, v, s] of roads) {
    const [x, y] = wtAt[u + '-' + v]
    parts.push(dm606Wt(x, y, s))
  }
  for (const name of ['W', 'X', 'Y', 'Z']) {
    const [x, y] = pos[name]
    const src = name === 'W'
    parts.push(dm606Rect(x - 16, y - 15, 32, 30, 9, src ? dm606c.panel2 : dm606c.white, 1, src ? dm606c.orange : dm606c.tealInk, src ? 2.4 : 2.2))
    parts.push(dm606Txt(x, y + 5.5, name, 13.5, dm606c.ink, 'middle', '700'))
  }
  parts.push(dm606Txt(241, 324, 'W is the source; the 10-priced road X–Z is the decoy that loses', 8.0, dm606c.mid, 'middle'))
  // right panel — the labels evolving
  parts.push(dm606Rect(478, 32, 256, 300, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(606, 52, 'THE LABELS, SETTLE BY SETTLE', 10, dm606c.tealInk, 'middle', '700'))
  const rows: Array<[number, string]> = [
    [78, 'labels: W 0, X ∞, Y ∞, Z ∞'],
    [104, 'settle W(0): X ← 2, Y ← 5'],
    [130, 'settle X(2): Y min(5, 2+1) = 3 ↓'],
    [152, '          Z ← 2+10 = 12'],
    [180, 'settle Y(3): Z min(12, 3+3) = 6 ↓'],
    [206, 'settle Z(6) — done'],
  ]
  for (const [y, s] of rows) {
    parts.push(dm606Txt(606, y, s, 9.5, dm606c.ink, 'middle', '700'))
  }
  parts.push(dm606Badge(606, 244, 'W(0), X(2), Y(3), Z(6)', dm606c.panel, dm606c.green, dm606c.green, 9))
  parts.push(dm606Txt(606, 276, 'd(Z) = 6 — the walk W–X–Y–Z: 2 + 1 + 3', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(606, 298, 'read the order off the least unsettled labels', 9, dm606c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm606Rect(26, 344, 708, 38, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 362.1, 'the order is READ, never memorised: scan each row for the least unsettled label — 0, 2, 3, 6 — and the settling', 8.0, dm606c.ink, 'middle', '700'),
  dm606Txt(380, 372.6, 'order W(0), X(2), Y(3), Z(6) falls out, with Y dropping 5 → 3 and Z dropping 12 → 6 on the way', 8.0, dm606c.ink, 'middle', '700'))
  return dm606Svg(760, 394, 'The settling order read on a second register W, X, Y, Z with roads priced 2, 5, 1, 10 and 3, giving the order W at 0, X at 2, Y at 3, Z at 6', 'Left panel: four vertices W, X, Y, Z with priced roads W-X 2, W-Y 5, X-Y 1, X-Z 10 and Y-Z 3; W is the source. Right panel: the labels evolving — settle W at 0 landing X 2 and Y 5; settle X at 2 dropping Y to 3 and landing Z 12; settle Y at 3 dropping Z to 6; settle Z at 6. The settling order W 0, X 2, Y 3, Z 6 with d of Z equal to 6 on the walk W-X-Y-Z at 2 plus 1 plus 3. A strip: the order is read off the least unsettled labels — 0, 2, 3, 6 — never memorised.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the prev-chain WALKED on the pinned network:   */
/* ask prev(T) = B, prev(B) = A, prev(A) = S — reverse: S → A → B → T   */
/* at 7 + 3 + 5 = 15; the same walk from D recovers 19                  */
/* ------------------------------------------------------------------ */
const dm606S3 = (): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 16, 'S3 — THE PREV-CHAIN WALKED BACKWARDS: T → B → A → S, REVERSED TO THE ROUTE', 12, dm606c.ink, 'middle', '700'))
  // left panel — the network with prev arrows
  parts.push(dm606Rect(26, 32, 430, 300, 10, dm606c.panel, 0.45, dm606c.sep, 1.6))
  parts.push(dm606Txt(241, 52, 'THE PREV-POINTERS AS ARROWS — A TREE ROOTED AT S', 9.5, dm606c.tealInk, 'middle', '700'))
  const net = dm606Net()
  const tp = (name: string): [number, number] => {
    const [x, y] = net[name]
    return [46 + 0.56 * x, 62 + 0.56 * y]
  }
  const faint: Array<[string, string]> = [['S', 'B'], ['C', 'B'], ['A', 'T']]
  for (const [u, v] of faint) {
    const [x1, y1] = tp(u), [x2, y2] = tp(v)
    parts.push(dm606Line(x1, y1, x2, y2, dm606c.faint, 1.8, '5,4'))
  }
  const arrows: Array<[string, string, string]> = [
    ['S', 'C', 'teal'], ['S', 'A', 'amber'], ['A', 'B', 'amber'], ['B', 'T', 'amber'], ['T', 'D', 'orange'],
  ]
  for (const [u, v, col] of arrows) {
    const [x1, y1] = tp(u), [x2, y2] = tp(v)
    const c = col === 'teal' ? dm606c.teal : col === 'orange' ? dm606c.orange : dm606c.amber
    parts.push(dm606Arrow(x1, y1, x2, y2, c, 3))
  }
  for (const name of ['S', 'A', 'B', 'C', 'D', 'T']) {
    const [x, y] = tp(name)
    parts.push(dm606Rect(x - 12, y - 12, 24, 24, 7, dm606c.white, 1, dm606c.tealInk, 2))
    parts.push(dm606Txt(x, y + 4.5, name, 11, dm606c.ink, 'middle', '700'))
  }
  parts.push(dm606Txt(241, 310, 'five arrows, six vertices, no cycle — the shortest-path tree', 9, dm606c.mid, 'middle'))
  // right panel — the walk
  parts.push(dm606Rect(478, 32, 256, 300, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(606, 52, 'THE WALK, BACKWARDS FROM T', 10, dm606c.tealInk, 'middle', '700'))
  const rows: Array<[number, string]> = [
    [80, 'ask prev(T): B — one step back'],
    [104, 'ask prev(B): A — two steps back'],
    [128, 'ask prev(A): S — the source: STOP'],
    [158, 'reverse: S → A → B → T'],
    [186, 'price the roads: 7 + 3 + 5 = 15'],
  ]
  for (const [y, s] of rows) {
    parts.push(dm606Txt(606, y, s, 9.5, dm606c.ink, 'middle', '700'))
  }
  parts.push(dm606Badge(606, 224, 'THE ROUTE: S → A → B → T at 15', dm606c.panel, dm606c.green, dm606c.green, 8.5))
  parts.push(dm606Txt(606, 258, 'from D the walk reads D → T → B → A → S,', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(606, 274, 'reversing to S–A–B–T–D at 19', 9, dm606c.mid, 'middle'))
  // census strip
  parts.push(dm606Rect(26, 344, 708, 38, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 361.5, 'the prev-chain is the algorithm’s memory: each prev(v) is the last edge of v’s best route; the walk must reach', 9.5, dm606c.ink, 'middle', '700'),
  dm606Txt(380, 374.1, 'the source (the pointers form a tree, so no cycles), and reversing the walked list recovers the route', 9.5, dm606c.ink, 'middle', '700'))
  return dm606Svg(760, 394, 'The prev-chain walked backwards on the pinned network: T to B to A to S, reversed to the route S to A to B to T at 15', 'Left panel: the pinned road network with prev-pointer arrows S to A, A to B, B to T in amber, T to D in orange and S to C in teal — a tree rooted at S; the losing roads faint. Right panel: the walk — ask prev of T: B; ask prev of B: A; ask prev of A: S, the source, stop; reverse to S to A to B to T and price the roads 7 plus 3 plus 5 equals 15; from D the walk reverses to S-A-B-T-D at 19. A strip: the prev-chain is the algorithm\u2019s memory, and the walk must reach the source because the pointers form a tree.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 6.6 — shortest paths, Dijkstra met       */
/* ------------------------------------------------------------------ */
export const lessonDm606: Lesson = {
  id: 'dm-shortest-paths-dijkstra-met',
  number: '6.6',
  title: "Shortest Paths: Dijkstra Met",
  concepts: [
    "weighted graph",
    "Dijkstra's algorithm",
    "the settling order",
    "the no-negative-weights law",
    "BFS and DFS named",
    "the greedy certificate",
  ],
  objectives: [
    'Define a weighted graph as a graph carrying a weight function on its edges, census the road, communication and currency worlds it prices, and state the cheapest-walk question the pinned six-vertex road network asks.',
    "State Dijkstra\u2019s greedy principle — settle the closest unsettled vertex, relax its edges, never revisit — and carry the correctness induction honestly: any rival route through unsettled territory is already farther.",
    'Trace the algorithm on the pinned register table row by row, reading the settling order S(0), C(2), A(7), B(10), T(15), D(19), the verdicts d(T) = 15 and d(D) = 19, and the prev-chain S → A → B → T that earns them.',
    'Witness the no-negative-weights law: build the small counterexample register whose −9 edge beats a settled verdict, and explain why greedy settling dies exactly when weights turn negative.',
    'Price the cost census — the naive O(V²) trace against the heap\u2019s O((V + E) log V), with BFS exposed as Dijkstra wearing unit weights — and recall the 2.3 probe census ⌊log₂ n⌋ + 1 by number.',
    'Name the formal homes honestly — Operations Research\u2019s network chapter for the algorithm depth, the CS shelf\u2019s Data Structures and Algorithms for the priority queue and the heap — and census the chapter this lesson closes.',
  ],
  prerequisites: [
    "dm-graphs-and-their-vocabulary",
    "dm-representation-and-isomorphism",
    "dm-topological-sorting",
    "dm-the-complexity-census",
  ],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The sixth chapter closes where computer science lives: on a network with prices. Lesson 6.1 taught the vocabulary — vertices, edges, degrees — and the handshake law they all obey; 6.2 stored the object as matrices and lists; 6.3 split the world into two camps and matched them; 6.4 walked the edges asking Euler and Hamilton questions; 6.5 drew the graph on the plane and coloured it. Every one of those lessons treated a connection as a bare fact: two vertices are joined, or they are not. This lesson prices the connections. A road has a length, a cable a latency, an exchange a rate — and the question stops being “is there a route from here to there?” (6.4 answered that: connectivity) and becomes “which route is cheapest?”. That question sits at the doorstep of an entire discipline — the shortest-path problem — and this book\u2019s standing honesty applies from the first paragraph: the algorithm is MET here, on a six-vertex road network settled by hand, while Operations Research\u2019s network chapter owns the formal depth and the CS shelf owns the implementations. The meeting is this lesson; the marriage belongs to the neighbours.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine — scripts/pins_dm6.py, all 81 checks green — before a word of this prose was written. First, the weighted graph itself: a weight function on the edges, the census of the worlds it prices, and the running register — six vertices S, A, B, C, D, T joined by nine weighted roads: S–A 7, S–B 14, S–C 2, A–B 3, C–B 100, C–D 20, B–T 5, D–T 4, A–T 100. Second, the greedy idea: Dijkstra\u2019s principle — settle the closest unsettled vertex, relax its edges, never revisit — with the correctness induction told honestly, and the no-negative-weights law witnessed by a −9 edge that breaks a settled verdict. Third, the register settled by hand, table row by row, to the verdicts d(S) = 0, d(C) = 2, d(A) = 7, d(B) = 10, d(T) = 15 and d(D) = 19 — that last one caught in the act: this lesson\u2019s author first pinned d(D) = 22, the engine refused it at the source, because the route through T costs 7 + 3 + 5 + 4 = 19; the verify-first law, told once, honestly, in section three. Fourth, the cost census: the naive O(V²) trace against the heap\u2019s O((V + E) log V). Fifth, the family beyond: BFS and DFS named, Prim and Kruskal named, the shelves cross-referenced. Sixth, the chapter closed and the book ahead.',
    },
    /* -------------------------------------------------------------- */
    /* 1. WHEN EDGES CARRY PRICES                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'When Edges Carry Prices' },
    {
      kind: 'para',
      text: 'Begin with what changed. The graph $G = (V, E)$ of 6.1 says nothing about how expensive a connection is: the edge S–A and the edge S–C are the same kind of object, one line each, and the handshake lemma counted them identically. The world is rarely so even. A two-kilometre lane and a hundred-kilometre ring road are both “roads”, but a driver prices them differently; a crowded cable and a dark fibre are both “links”, but a packet pays different time in each. The mathematical move is minimal and honest: keep the graph exactly as 6.1 defined it, and bolt a price onto every edge. No new vertices, no new edges, no new membership structure — one number per edge, and a whole new question. This is the last time the chapter extends its central object; the weighted graph is the register everything from here to the chapter\u2019s end — and a great deal of computer science beyond it — runs on.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Weighted graph, cost of a walk, the cheapest-walk question',
      text: 'A WEIGHTED GRAPH is a graph $G = (V, E)$ together with a WEIGHT FUNCTION $w : E \\to \\mathbb{R}$ assigning a number $w(e)$ — the WEIGHT, or COST, or LENGTH — to every edge; the full register is the triple $G = (V, E, w)$. Thus the weights sit on the EDGES, never on the vertices, and the COST of a walk $v_0, v_1, \\ldots, v_k$ is the sum of its edge prices, $w(v_0v_1) + w(v_1v_2) + \\cdots + w(v_{k-1}v_k)$. The SHORTEST-PATH QUESTION — the cheapest-route question, whatever the units measure — asks: given a source $s$ and a target $t$, which walk from $s$ to $t$ has the least total cost? For Dijkstra\u2019s algorithm the prices must be nonnegative, $w(e) \\geq 0$ for every edge — the no-negative-weights law this lesson states, uses, and sees broken by a counterexample before it is done.',
    },
    {
      kind: 'para',
      text: 'The model census comes before the running register, because it fixes what the numbers MEAN. Three worlds price their edges, and the mathematics does not care which one is talking. Road networks: vertices are junctions, edges are roads, weights are distances in kilometres — the classic. Communication networks: vertices are routers, edges are links, weights are latencies in milliseconds — the packet\u2019s cheapest route is the same question at wire speed. Currency exchanges: vertices are currencies, edges are trades, weights are exchange rates — and here the census turns honest, because rates MULTIPLY rather than add. The repair is the logarithm costume: since $\\lg(ab) = \\lg a + \\lg b$, multiplicative rates become additive weights $-\\lg(\\text{rate})$, and a profitable cycle of exchanges — one dollar coming home as 1.087 dollars — becomes a NEGATIVE cycle. In that costume the third world has genuinely negative edges, exactly the register where Dijkstra\u2019s certificate dies (the law of section two) and where Operations Research\u2019s network chapter, met by name below, owns the heavier machinery. Figure F2 draws all three worlds; the third panel\u2019s red arrow is the honesty this lesson will not hide.',
    },
    {
      kind: 'figure',
      caption: 'The model census — three worlds that price their edges. Left: roads, weights in kilometres, the through-town route 3 + 5 = 8 beating the ring road 9. Middle: cables, weights in milliseconds, the hub route 2 + 6 = 8 beating the long haul 9. Right: exchanges, weights in multiplicative rates — the cycle × 0.90, × 1.15, × 1.05 multiplies to 1.087, money for nothing: arbitrage, a negative cycle in the log costume, the register where Dijkstra dies.',
      svg: dm606F2(
        'The model census: roads in kilometres, cables in milliseconds, and currency exchanges with the arbitrage cycle',
        'Three panels. Left: three green dots joined as a triangle with weight badges 3, 5 and 9 — through-town beats the ring road. Middle: three router squares joined with badges 2, 6 and 9 — the hub route wins. Right: three currency nodes in a directed cycle with rate labels times zero point nine zero, times one point one five and times one point zero five in red; the cycle multiplies to one point zero eight seven — arbitrage; the panel notes that in log costume these are negative weights. A strip beneath: one mathematics, three worlds; the third world\u2019s profitable cycles are negative cycles in disguise, where Dijkstra dies and Operations Research owns the repair.',
      ),
    },
    {
      kind: 'para',
      text: 'Now pin the running register, the way this chapter pins every register before it trusts one. Six towns: the source $S$, the target $T$, and four intermediates $A$, $B$, $C$, $D$. Nine roads, each carrying its price: S–A at 7, S–B at 14, S–C at 2, A–B at 3, C–B at 100, C–D at 20, B–T at 5, D–T at 4, and A–T at 100. Read the shape of it honestly, because the algorithm will exploit every feature. Out of the source there are three roads: a cheap one to C (2), a middling one to A (7), and a dear one to B (14). Into the target there are three roads: from B at 5, from D at 4, and a very dear one from A at 100. And two roads are priced to LOSE: the C–B road at 100 and the A–T road at 100 are the register\u2019s decoys — expensive edges that exist so that the cheap route must be found THROUGH the middle, not along it. Figure F1 draws the network with all nine prices badged; the engine pinned these weights and every verdict they produce before this prose existed.',
    },
    {
      kind: 'figure',
      caption: 'The pinned road network — six towns S, A, B, C, D, T and nine weighted roads, every price badged: S–A 7, S–B 14, S–C 2, A–B 3, C–B 100, C–D 20, B–T 5, D–T 4, A–T 100. S is the source, T the target; the 100-priced roads C–B and A–T are the register\u2019s decoys — the cheap way to T will run through the middle, not along a direct road.',
      svg: dm606F1(
        'The pinned road network: six vertices and nine weighted edges with every price labelled',
        'A drawing panel with six lettered vertex chips: S bottom-left ringed orange as the source, T top-right ringed orange as the target, A top-left, B centre-right, C bottom-centre, D bottom-right. Nine green lines join them, each carrying a white weight badge: S to A 7, S to B 14, S to C 2, A to B 3, C to B 100, C to D 20, B to T 5, D to T 4, A to T 100. A badge reads the question: S to T, cheapest. A strip lists the nine roads with their prices and states the cheapest-walk question.',
      ),
    },
    {
      kind: 'para',
      text: 'Before any algorithm, price the question the slow way: enumerate walks and add. From S, the direct roads cost 7 to A, 14 to B, 2 to C — so the eye\u2019s first guess is “go to C first, it is nearly free”. But C\u2019s only cheap exit is the D road at 20, and D reaches T at 4: the C–D–T tail costs 2 + 20 + 4 = 26. The B road direct from S costs 14, and B reaches T at 5: 14 + 5 = 19. Through A: 7 to A, then the little A–B road at 3, then B–T at 5: 7 + 3 + 5 = 15 — and 15 beats 19, beats 26, and beats the dear A–T straightaway 7 + 100 = 107. So the cheapest S-to-T walk found by honest enumeration is S–A–B–T at 15, a THREE-edge walk through the middle. Notice what the enumeration taught: the cheapest first hop (C at 2) is NOT on the cheapest walk, and the dearest-looking middle road (the 100s) is exactly what the cheapest walk avoids. Enumeration works here because the register is small; it fails as a method because the number of walks is not small — with cycles available, the walk count is not even finite. The cheapest-route question needs an algorithm whose certificate can be proved: Dijkstra\u2019s.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Cheapest is not fewest — the three traps of the weighted register',
      text: 'Three traps, all priced on the examination register. (1) THE PRICE IS ON THE EDGE: a weighted graph carries $w : E \\to \\mathbb{R}$ on its edges — vertices do not have “costs”, and a question that seems to price vertices has been misread. (2) FEWEST EDGES IS NOT CHEAPEST: the two-edge walk S–C–D costs 2 + 20 = 22 and LOSES to the four-edge walk S–A–B–T–D at 7 + 3 + 5 + 4 = 19 — the lesson this chapter\u2019s own author had to relearn when the engine refused his first pin. (3) THE DIRECT ROAD IS NOT THE SHORT ROAD: S–B direct costs 14, but S–A–B costs 7 + 3 = 10 — in a weighted graph, detours win. The unweighted instinct from 6.1 through 6.5 — count edges, count degrees — must be retrained edge by edge here.',
    },
    {
      kind: 'para',
      text: 'One piece of hygiene, registered now and used forever after: why “cheapest WALK” may be read as “cheapest PATH”. A walk may repeat vertices; a path may not. Suppose a cheapest walk from $s$ to $t$ revisits a vertex — then it contains a closed sub-walk, a cycle, starting and ending at that vertex. Every edge of that cycle costs at least 0 (the nonnegative law again, earning its keep before the algorithm even runs), so the whole cycle costs at least 0 — and DELETING the cycle from the walk leaves a shorter-or-equal walk from $s$ to $t$ with one fewer repetition. Repeat the deletion and every cheapest walk becomes a cheapest simple path. This is exactly where negative weights would wreck the question itself: a cycle of negative total cost could be ridden forever — the arbitrage cycle of Figure F2\u2019s third panel, money for nothing, the walk cost diving to minus infinity — and “the cheapest walk” would not exist at all. The nonnegative law is thus not a technical convenience; it is what makes the question well-posed. With the question well-posed and the register pinned, the algorithm can be stated — and it is shockingly short.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE GREEDY IDEA                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Greedy Idea' },
    {
      kind: 'para',
      text: 'The principle is greedy, and the word deserves respect before it is trusted. GREEDY means: at every step take the locally best move, and never take it back. Computer science has learned to distrust greed on principle — the change-making register can defeat it, and the topological-sorting lesson met a greedy procedure that needed a full correctness argument before it could be believed. Dijkstra\u2019s idea is greedy in exactly that dangerous way, and it survives because it carries a CERTIFICATE — an argument, given below, that each locally best move is also globally right. The algorithm keeps two registers. One is the SETTLED SET: vertices whose cheapest cost from the source is already known for certain, each carrying a FINAL VERDICT. The other is the LABEL $d(v)$ of every unsettled vertex: the cost of the best route discovered SO FAR, a provisional number that can drop but never rise. Between the two lives the FRONTIER — the unsettled vertices whose labels are finite, the candidates. The whole algorithm is three moves, repeated until the frontier is empty.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Settle, relax, the settling order, the prev-chain',
      text: 'SETTLE: move the unsettled vertex $u$ of least label $d(u)$ into the settled set; its label becomes its FINAL VERDICT — the true cheapest cost from the source — and the algorithm never revisits it. RELAX: for each edge $\\{u, v\\}$ from the newly settled $u$ to an unsettled $v$, compare the offer $d(u) + w(u, v)$ with the current label $d(v)$; if the offer is cheaper, set $d(v) \\leftarrow d(u) + w(u, v)$ and record the PREV-POINTER $\\mathrm{prev}(v) \\leftarrow u$, the memory of the last step of $v$\u2019s best route. Thus labels only DROP, settled verdicts never change, and the PREV-CHAIN of a vertex $v$ — walking $v$, $\\mathrm{prev}(v)$, $\\mathrm{prev}(\\mathrm{prev}(v))$, … back to the source — spells out its cheapest route. The SETTLING ORDER is the order in which the verdicts land: the algorithm\u2019s heartbeat, read off in full on the pinned register in section three.',
    },
    {
      kind: 'para',
      text: 'Watch the registers come alive on the road network, just enough to see the principle breathe — the full trace is section three\u2019s business. Initialisation: $d(S) = 0$ (the source is free to itself) and every other label starts at $\\infty$ — no route discovered yet, so the best-known cost is infinitely bad. The settled set is empty and the frontier is empty too, because no label is finite except the source\u2019s. First settle: the least unsettled label is $d(S) = 0$, so $S$ settles at verdict 0 — the one verdict the algorithm hands itself for free. Then the relax: $S$\u2019s edges offer their routes. To $A$: $0 + 7 = 7$, better than $\\infty$ — the label lands at 7, and $\\mathrm{prev}(A) = S$. To $B$: $0 + 14 = 14$ — the label lands at 14. To $C$: $0 + 2 = 2$ — the label lands at 2. Now the frontier holds $A(7)$, $B(14)$, $C(2)$: three provisional numbers, three remembered first steps, and the next settle will take the least of them — $C$, at 2. That is the entire machine. Figure F3 draws the same moment one settle later, with the frontier\u2019s chips and the least-label choice marked.',
    },
    {
      kind: 'figure',
      caption: 'The greedy principle. Left — the settled zone (S at 0, C at 2, verdicts final, never revised) beside the frontier of provisional labels: A 7, B 14, D 22, T ∞; the least frontier label settles next. The relax operation run on the live moment: settling A(7) offers B the route 7 + 3 = 10 — the label drops from 14 — and lands T\u2019s first label 7 + 100 = 107, while the edge back to settled S is skipped. Right — the three rules: settle, relax, never revisit, and the certificate that makes the greed safe.',
      svg: dm606F3(
        'The greedy principle panel: the settled zone, the frontier of provisional labels, the least-label choice, and the relax operation',
        'Left panel: a green-stroked settled zone holding the chips S dot 0 and C dot 2, labelled settled — final; beside it an amber frontier zone holding chips A dot 7, B dot 14, D dot 22 and T dot infinity; an orange arrow marks the least frontier label as the next to settle; below, the relax run: B gets min of 14 and 7 plus 3 equals 10, the label drops; T gets 7 plus 100 equals 107, the label lands; the S edge is skipped as settled. Right panel: the three rules — settle, relax, never revisit — and the certificate: any rival route exits the settled set through a frontier vertex already at least as far. A strip states the principle in one sentence.',
      ),
    },
    {
      kind: 'para',
      text: 'Here is the whole algorithm, in pseudocode, and it deserves a slow read: every line of it is one of the two registers or one of the three moves. The labels start infinitely bad, the source starts free, and the loop settles one vertex per pass — so it runs at most $|V|$ passes and always terminates. Nothing in the pseudocode mentions the frontier by name: the frontier is simply the unsettled vertices with finite labels, and the least-label choice scans for it. The heap implementations of section four are all about making that scan cheap; the correctness theorem below is about making it RIGHT.',
    },
    {
      kind: 'algorithm',
      title: "Dijkstra's algorithm (single source, nonnegative weights)",
      lines: [
        { code: 'DIJKSTRA(G = (V, E, w), source s):', note: 'inputs: a weighted graph with every weight ≥ 0, and the source s' },
        { code: '  for each v in V: d[v] ← ∞ ; prev[v] ← none', note: 'every verdict starts infinitely bad; no route remembered yet' },
        { code: '  d[s] ← 0 ; settled ← ∅', note: 'the source is free to itself; nobody is settled yet' },
        { code: '  while some vertex is unsettled:', note: 'each pass settles exactly one vertex — at most V passes' },
        { code: '    u ← the unsettled vertex with the least d[u]', note: 'THE GREEDY CHOICE — the step the correctness theorem must defend' },
        { code: '    add u to settled', note: 'd[u] is now a FINAL VERDICT — never revised again' },
        { code: '    for each edge {u, v} with v unsettled:', note: 'RELAX the edges that leave the newly settled vertex' },
        { code: '      if d[u] + w(u, v) < d[v]:', note: 'is the route through u cheaper than the best known route to v?' },
        { code: '        d[v] ← d[u] + w(u, v) ; prev[v] ← u', note: 'then v adopts it — the label drops, and prev remembers the last step' },
        { code: '  return d, prev', note: 'the verdicts, and the prev-chains that spell out every cheapest route' },
      ],
      note: 'Terminates in at most V passes (one settle each), and returns d — the cheapest cost from s to every vertex — together with prev, the pointer forest from which each cheapest path is recovered by walking prev backwards. The algorithm is correct for every nonnegative weighting; the correctness is the theorem below, and the nonnegativity is not decoration — it is the law.',
    },
    {
      kind: 'para',
      text: 'Why should the greedy choice be believed? This is the honest question, and the answer is an induction — the second time this book has met the craft (the first was the topological-sorting certificate), and the argument deserves its two paragraphs. THE CLAIM, proved by induction on the number of settles: after every settle, (a) each settled vertex\u2019s label equals its TRUE cheapest cost from the source, and (b) each unsettled vertex\u2019s label equals the cheapest cost of any route from the source that uses only SETTLED vertices as its intermediates. Part (b) is the bookkeeping half: a label only changes when a relax offers a route through a settled vertex, so by construction the label is exactly the best settled-intermediates cost. Part (a) is the dangerous half, and it is where the greedy lives or dies.',
    },
    {
      kind: 'para',
      text: 'THE INDUCTION STEP, then, told slowly. Suppose the claim held for the settled set as it was, and let $u$ be the vertex about to settle, with label $d(u)$ — by part (b), the cheapest cost of any route to $u$ whose intermediates are all settled. Could some OTHER route to $u$, sneaking through unsettled territory, be cheaper? Walk any such rival route from the source: at some point it must leave the settled set — say it crosses from a settled vertex into the unsettled vertex $x$ — and from there it wanders unsettled ground before arriving at $u$. Now compare: the rival\u2019s cost when it reaches $x$ is at least $d(x)$ (the best settled-intermediates route to $x$ is at least as cheap as any route through settled ground); the algorithm chose $u$ over $x$, so $d(x) \\geq d(u)$; and every remaining stretch of the rival — from $x$ through unsettled ground to $u$ — costs at least ZERO, because every weight is nonnegative. So the rival costs at least $d(x) \\geq d(u)$: no route beats the label, the label is the truth, and settling $u$ at $d(u)$ is correct. That last inequality is the entire certificate — and it is exactly what a negative weight would smash.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: "Dijkstra's correctness (the greedy certificate)",
      text: 'On a weighted graph in which every weight satisfies $w(e) \\geq 0$, Dijkstra\u2019s algorithm settles every vertex $u$ at exactly its true cheapest cost from the source: at the moment of settling, no route to $u$ can be cheaper, because any rival route must leave the settled set through an unsettled vertex $x$ with $d(x) \\geq d(u)$, and its remaining stretch costs at least $0$. Thus the algorithm terminates with $d(v)$ equal to the cheapest cost from $s$ to $v$ for EVERY vertex $v$, the prev-pointers spell out a cheapest route to each, and the settling order is simply the verdicts sorted cheapest-first. The proof is the induction of the last two paragraphs — and every use of it passes through the nonnegativity of the weights: remove that hypothesis and the theorem is FALSE, as the counterexample of Figure F4 witnesses.',
    },
    {
      kind: 'para',
      text: 'So state the law with the seriousness it has earned. The certificate\u2019s final move — “the rival\u2019s remaining stretch costs at least zero” — is FALSE the moment one weight is negative. And the failure is not a slow leak: it corrupts the settled verdicts themselves, the one thing the algorithm promised never to revise. The law: DIJKSTRA\u2019S ALGORITHM IS CORRECT ONLY WHEN EVERY WEIGHT IS NONNEGATIVE. The pinned road network obeys the law (all nine prices are positive), so its trace is certified; but the law deserves a witnessed failure, because an examination option list will offer it. Take the smallest register that breaks: three vertices S, A, B; edges S–A at 2, S–B at 1, and A–B at −9. Dijkstra settles B at 1 — the label 1 is the least — and seals the verdict. Then A settles at 2 and relaxes the A–B edge: the offer is $2 + (-9) = -7$, which beats the sealed 1 by eight full units. Too late: B is settled, never revisited, and the algorithm returns $d(B) = 1$ while the honest walk S–A–B costs −7. The settled verdict is not merely improvable — it is WRONG, genuinely wrong, in the output.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The no-negative-weights law, priced',
      text: 'Dijkstra\u2019s algorithm must have $w(e) \\geq 0$ on every edge. The failure mode is precise: the settled verdict is a PROMISE that no later route can beat it, and a negative edge breaks exactly that promise — the counterexample register S–A 2, S–B 1, A–B −9 settles B at 1 while the walk S–A–B costs −7. Three honest notes. (1) Negative weights are not exotic: the currency register of Figure F2 prices them natively — profitable arbitrage cycles are negative cycles in the log costume, and there Dijkstra dies. (2) An undirected negative edge is automatically a negative 2-cycle (cross A–B–A for −18, again and again), so on undirected registers the cheapest-WALK question itself dies before the algorithm does. (3) The repair — algorithms that price negative weights honestly — lives on the CS shelf\u2019s Algorithms course under the name Bellman–Ford, and in Operations Research\u2019s network chapter: named, cross-referenced, never re-taught. When an examination question says “Dijkstra”, it has already promised you nonnegative weights — check that promise first.',
    },
    {
      kind: 'figure',
      caption: 'The negative-weights counterexample — the −9 edge that breaks a settled verdict. The register: S–A 2, S–B 1, A–B −9 (the red edge). Right, the run: settle S(0), labels A 2 and B 1; the frontier offers B first, so Dijkstra settles B(1) and seals the verdict; then A(2) settles and relaxes the red edge — the offer 2 + (−9) = −7 beats the sealed 1 — and is REFUSED, because B is settled, never revisited. The output says 1; the honest walk costs −7. Worse, the undirected −9 edge is a negative 2-cycle: the question itself dies.',
      svg: dm606F4(
        'The negative-weights counterexample: a minus nine edge that breaks a settled verdict',
        'Left panel: a triangle S, A, B with green edges S to A at weight 2 and S to B at weight 1, and a thick red edge A to B at minus nine; A is noted as settling second at 2, B as settled too early. Right panel: the run — settle S at 0 relaxes A to 2 and B to 1; the frontier reads A 2, B 1 so B is closer; settle B at 1 with the verdict sealed; settle A at 2 and relax B: two plus minus nine equals minus seven, less than one; REFUSED because B is settled never revisited; a red badge reads Dijkstra reports 1 — the truth is minus 7. A strip states the law: Dijkstra requires every weight at least zero; an undirected minus nine edge is a negative two-cycle, and the cheapest-walk question dies first.',
      ),
    },
    {
      kind: 'para',
      text: 'Close the section by pricing the honesty of the whole design. Dijkstra\u2019s algorithm is a greedy procedure with two moving parts that fit together exactly: the SETTLE is safe because the certificate (nonnegative weights plus the frontier argument) proves each verdict final as it lands, and the RELAX is safe because labels only ever drop toward their truths, never away from them. Where the certificate\u2019s hypothesis fails — negative weights — the algorithm is not merely slower or unlucky; it is WRONG, and the repair machinery belongs to the neighbours: Bellman–Ford on the CS shelf\u2019s Algorithms course, the network chapter of Operations Research. This book\u2019s contract is kept one more time: the discrete-mathematics lesson meets the algorithm, traces it, proves it, and prices its limits — and the professional depth is cross-referenced by name, never re-taught. With the principle stated, the pseudocode read, and the law witnessed, the road network of Figure F1 is ready to be settled by hand — table row by row, verdict by verdict, including the one this lesson\u2019s author got wrong first.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE REGISTER, SETTLED BY HAND                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Register, Settled by Hand' },
    {
      kind: 'para',
      text: 'Now settle the road network of Figure F1 by hand — six vertices, six settles, every arithmetic step shown, nothing waved at. The discipline of the trace is the whole point: an examination question prices exactly this skill, and a professional prices exactly this audit. Keep the anatomy of the settling table in mind as you read. The first column names the vertex being settled, with its verdict in brackets. The next six columns are the LABEL VECTOR — the current labels of S, A, B, C, D, T, in that order, exactly as the algorithm holds them: amber for a label that just landed or dropped, green for a verdict now sealed, $\\infty$ for a vertex not yet reached. The last column records the relaxes that moved the labels. Initialisation, once more, is free: $d(S) = 0$ because the source is free to itself, and every other label starts at $\\infty$.',
    },
    {
      kind: 'para',
      text: 'SETTLE 1 — the source. The least unsettled label is 0: $S$ settles at verdict $d(S) = 0$. The relax offers $S$\u2019s three roads. To $A$: $0 + 7 = 7$, and since $7 < \\infty$, the label lands at 7 with $\\mathrm{prev}(A) = S$. To $B$: $0 + 14 = 14$ — the label lands at 14 with $\\mathrm{prev}(B) = S$ (a first step that will not survive). To $C$: $0 + 2 = 2$ — the label lands at 2 with $\\mathrm{prev}(C) = S$. The frontier is now $A(7)$, $B(14)$, $C(2)$. SETTLE 2 — the cheap hop. The least label is 2: $C$ settles at verdict $d(C) = 2$. Its relax offers two roads to unsettled vertices. To $B$: the offer is $2 + 100 = 102$, and $\\min(14, 102) = 14$ — the decoy road LOSES, $B$\u2019s label stays 14, and the prev-pointer does not move: this is the trap the 100-priced road was built to set, and the trace walks past it. To $D$: the offer is $2 + 20 = 22$, better than $\\infty$ — the label lands at 22 with $\\mathrm{prev}(D) = C$. Hold that 22: it is about to become the most instructive number in the lesson.',
    },
    {
      kind: 'para',
      text: 'SETTLE 3 — the middle road. The least label is 7: $A$ settles at verdict $d(A) = 7$. Its relax offers two roads to unsettled vertices. To $B$: the offer is $7 + 3 = 10$, and $\\min(14, 10) = 10$ — the label DROPS from 14 to 10, and $\\mathrm{prev}(B)$ re-points from $S$ to $A$: the three-edge route $S$–$A$–$B$ has beaten the direct road $S$–$B$ at 14, exactly the warn-box trap of section one. To $T$: the offer is $7 + 100 = 107$, better than $\\infty$ — the label lands at 107 with $\\mathrm{prev}(T) = A$ (also doomed). SETTLE 4 — the target\u2019s label drops. The least unsettled label is 10: $B$ settles at verdict $d(B) = 10$. The relax offers one road to an unsettled vertex: to $T$, the offer is $10 + 5 = 15$, and $\\min(107, 15) = 15$ — the label DROPS from 107 to 15, and $\\mathrm{prev}(T)$ re-points from $A$ to $B$. The frontier now holds $D(22)$ and $T(15)$, and the next choice is between them.',
    },
    {
      kind: 'para',
      text: 'SETTLE 5 — the one this lesson got wrong first. The least label is 15: $T$ settles at verdict $d(T) = 15$, and its cheapest route already reads off the prev-chain: $\\mathrm{prev}(T) = B$, $\\mathrm{prev}(B) = A$, $\\mathrm{prev}(A) = S$, so the route is $S \\to A \\to B \\to T$ at $7 + 3 + 5 = 15$ — the target\u2019s question is answered. But the settle is not done: $T$\u2019s relax offers its road to the last unsettled vertex. To $D$: the offer is $15 + 4 = 19$, and $\\min(22, 19) = 19$ — $D$\u2019s label DROPS from 22 to 19, and $\\mathrm{prev}(D)$ re-points from $C$ to $T$. Here is the confession, told once and honestly: this lesson\u2019s author first pinned $d(D) = 22$ — the obvious two-edge route $S$–$C$–$D$ at $2 + 20$ — and the chapter\u2019s engine REFUSED the pin at the source, because the four-edge route $S$–$A$–$B$–$T$–$D$ costs $7 + 3 + 5 + 4 = 19$. The engine pinned the drop as well as the value: 22 first labelled, 19 finally certified. That is the verify-first law — every number engine-checked before the prose trusts it — and the trace you just read is the corrected one. SETTLE 6 — the last. The frontier holds only $D(19)$: $D$ settles at verdict $d(D) = 19$, nothing is left to relax, and the register is settled.',
    },
    {
      kind: 'figure',
      caption: 'The settling table — the trace\u2019s honest record. Seven rows: the start (labels 0, ∞, ∞, ∞, ∞, ∞) and the six settles. Amber cells are labels that just landed or dropped; green cells are sealed verdicts; ∞ marks the unread. Watch D\u2019s column: the label 22 lands when C settles, stands through three settles, and drops to 19 only when T settles — the caught pin, the row the engine refused to let the author keep at 22.',
      svg: dm606F5(
        'The settling table: seven rows showing the label vector evolving settle by settle, with the caught pin in D\u2019s column',
        'A drawn table with columns SETTLE, S, A, B, C, D, T and THE RELAXES PERFORMED. Rows: START with labels 0 and infinity elsewhere; settle S at 0 setting A 7, B 14, C 2; settle C at 2 where B stays at 14 because the 102 route loses and D lands 22; settle A at 7 where B drops to 10 and T lands 107; settle B at 10 where T drops to 15; settle T at 15 where D drops from 22 to 19 — the caught pin; settle D at 19 with the frontier empty. Verdicts appear green, drops amber. A strip gives the verdicts d of S 0, C 2, A 7, B 10, T 15, D 19 and the settling order S 0, C 2, A 7, B 10, T 15, D 19.',
      ),
    },
    {
      kind: 'table',
      caption: 'The settling table — the trace\u2019s honest record, one row per settle',
      head: ['After the settle', 'd(S)', 'd(A)', 'd(B)', 'd(C)', 'd(D)', 'd(T)', 'The relaxes performed'],
      rows: [
        ['— start', '0', '∞', '∞', '∞', '∞', '∞', 'the source free; every other label infinitely bad'],
        ['S settles (0)', '0', '7', '14', '2', '∞', '∞', 'A ← 0+7, B ← 0+14, C ← 0+2 — three labels land'],
        ['C settles (2)', '0', '7', '14', '2', '22', '∞', 'B: min(14, 2+100) = 14 — STAYS; D ← 2+20 = 22'],
        ['A settles (7)', '0', '7', '10', '2', '22', '107', 'B: min(14, 7+3) = 10 — DROPS, prev(B) = A; T ← 7+100 = 107'],
        ['B settles (10)', '0', '7', '10', '2', '22', '15', 'T: min(107, 10+5) = 15 — DROPS, prev(T) = B'],
        ['T settles (15)', '0', '7', '10', '2', '19', '15', 'D: min(22, 15+4) = 19 — THE CAUGHT PIN, prev(D) = T'],
        ['D settles (19)', '0', '7', '10', '2', '19', '15', 'frontier empty — the register settled, all verdicts final'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The settling order on one axis — S(0), C(2), A(7), B(10), T(15), D(19), the verdicts sorted cheapest-first. Beneath, D\u2019s story told honestly: labelled 22 the moment C settled, the label stands through three settles; then T settles at 15, relaxes the D–T road, and min(22, 15 + 4) = 19 drops the label — only then, last of all six, does D settle. A label is not a verdict.',
      svg: dm606F6(
        'The settling order timeline: six verdicts on one axis from S at 0 to D at 19, with D\u2019s caught label told honestly',
        'A horizontal axis from 0 to 19 with six marked verdicts: S dot 0 at position 0, C dot 2, A dot 7, B dot 10, T dot 15 in orange, D dot 19 in red. Above, a green arrow states the settled set only grows. Below each mark a note: the source free; cheap first hop; the middle road; S-A-B at 10; S-A-B-T at 15; 22 to 19, caught. A panel tells D\u2019s story: labelled 22 when C settled, standing through three settles, dropped to 19 when T settled at 15, settling last. A strip reads the settling order S 0, C 2, A 7, B 10, T 15, D 19 — the verdicts sorted cheapest-first.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the census off the finished trace. The settling order — the verdicts, cheapest first — is $S(0)$, $C(2)$, $A(7)$, $B(10)$, $T(15)$, $D(19)$: six settles, one per vertex, each taking the least unsettled label of its moment. Notice how honest the order is about the register\u2019s structure. The source settles first, free. The cheap first hop $C$ settles second — but never appears on any cheapest route except its own, because both its exits are priced to lose (100 to $B$, 20 to $D$). The middle road $A$–$B$ settles third and fourth. And $D$ settles LAST — not because it is far in edges (its route has four of them) but because its label had to wait: 22 from row two, standing until $T$\u2019s settle offered the 19. A settling order is not a hop count, not a degree census, not a guess — it is the verdicts sorted, and every examination question that asks for one is asking you to run this trace honestly.',
    },
    {
      kind: 'para',
      text: 'Finally, walk the prev-chain — the pointer walk that turns the algorithm\u2019s memory back into a route. For $T$: $\\mathrm{prev}(T) = B$, $\\mathrm{prev}(B) = A$, $\\mathrm{prev}(A) = S$, and $S$ is the source, so the walk stops — read backwards, the route is $S \\to A \\to B \\to T$, priced $7 + 3 + 5 = 15$: the target\u2019s answer, certified. For $D$: $\\mathrm{prev}(D) = T$, then $B$, then $A$, then $S$ — the route $S \\to A \\to B \\to T \\to D$ at $7 + 3 + 5 + 4 = 19$: the caught pin, recovered from memory. And notice what the whole pointer structure IS: five prev-edges — $S \\to A$, $A \\to B$, $B \\to T$, $T \\to D$ and $S \\to C$ — on six vertices, reaching every vertex exactly once, with no cycle: a SPANNING TREE of the network, the shape chapter 7 will make its whole subject. Dijkstra does not merely answer the one question “how far is T?” — it answers the question for every vertex at once, and files the answers as a tree. Figure F7 draws the bold route; Figure F8 prices the caught pin one last time.',
    },
    {
      kind: 'figure',
      caption: 'The cheapest route drawn bold. S–A–B–T in thick amber: 7 + 3 + 5 = 15, the target\u2019s certified verdict. The tree edges complete the picture: S–C at 2 (dashed teal, C\u2019s own cheap route) and T–D at 4 (orange, the tail that earns D\u2019s 19) — together five prev-pointers, six vertices, no cycle: the shortest-path tree, a spanning tree of the network, chapter 7\u2019s shape met one lesson early.',
      svg: dm606F7(
        'The cheapest route drawn bold: S to A to B to T at 7 plus 3 plus 5 equals 15, with the prev-tree edges to C and D completing a spanning tree',
        'The road network redrawn: the route S-A, A-B, B-T drawn in thick amber lines with weight badges 7, 3 and 5; the edge T-D in orange with badge 4; the edge S-C dashed teal with badge 2; the losing roads S-B, C-B and A-T drawn faint and dashed. Vertex chips for S, A, B and T ringed orange; C and D plain. A badge reads S-A-B-T: 7 plus 3 plus 5 equals 15; another reads to D: 7 plus 3 plus 5 plus 4 equals 19. A strip walks prev backwards from T — prev of T is B, prev of B is A, prev of A is S — reversing to the route at cost 15, and notes the five pointers form a spanning tree.',
      ),
    },
    {
      kind: 'figure',
      caption: 'The caught pin, told in one figure. Left — the author\u2019s first pin: the obvious two-edge route S–C–D at 2 + 20 = 22, D\u2019s label from row three of the table, which looked final. Right — the engine\u2019s verdict: the four-edge route S–A–B–T–D at 7 + 3 + 5 + 4 = 19, found when T settled at 15 and relaxed the D–T road: min(22, 15 + 4) = 19. The engine refused the 22 at the source; the prose was corrected, not argued with. The verify-first law, witnessed.',
      svg: dm606F8(
        'The caught pin: the author\u2019s first pin S-C-D at 22 against the engine\u2019s verdict S-A-B-T-D at 19',
        'Two panels under a red badge reading the engine refused the author\u2019s first pin at the source. Left: the chain S to C to D with red arrows carrying weights 2 and 20, summed as 2 plus 20 equals 22 — the two-edge route labelled when C settled. Right: the chain S, A, B, T, D with green arrows carrying weights 7, 3, 5 and 4, summed as 19 — the four-edge route through T. A strip tells the verify-first law: a label is not a verdict; the engine pinned the drop 22 to 19 as well as the value, and every number in the lesson is engine-checked.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration — the whole trace, read cold',
      steps: [
        'Take the register: $V = \\{S, A, B, C, D, T\\}$ with the nine priced roads of Figure F1; source $S$; all labels $\\infty$ except $d(S) = 0$.',
        'Settle $S(0)$: relax $A \\leftarrow 0 + 7 = 7$, $B \\leftarrow 0 + 14 = 14$, $C \\leftarrow 0 + 2 = 2$ — the frontier is $A(7)$, $B(14)$, $C(2)$.',
        'Check the least label: 2 — settle $C(2)$. Its roads offer $B$: $\\min(14, 2 + 100) = 14$, the decoy loses and B STAYS; $D$: $\\infty \\to 2 + 20 = 22$, D\u2019s first label.',
        'Now, the least is 7 — settle $A(7)$. $B$: $\\min(14, 7 + 3) = 10$, the label DROPS with prev(B) = A; $T$: $\\infty \\to 7 + 100 = 107$.',
        'So, the least is 10 — settle $B(10)$. $T$: $\\min(107, 10 + 5) = 15$, the label DROPS with prev(T) = B.',
        'Now, the least is 15 — settle $T(15)$. $D$: $\\min(22, 15 + 4) = 19$ — THE CAUGHT PIN: D\u2019s label drops 22 → 19 with prev(D) = T.',
        'Hence the last settle: $D(19)$, frontier empty. The verdicts $d(S) = 0$, $d(C) = 2$, $d(A) = 7$, $d(B) = 10$, $d(T) = 15$, $d(D) = 19$; the settling order $S(0), C(2), A(7), B(10), T(15), D(19)$; the prev-chain of T: $S \\to A \\to B \\to T$ at $7 + 3 + 5 = 15$.',
      ],
      answer: 'Verdicts d(S) = 0, d(C) = 2, d(A) = 7, d(B) = 10, d(T) = 15, d(D) = 19; settling order S(0), C(2), A(7), B(10), T(15), D(19); the cheapest S-to-T route S → A → B → T, cost 7 + 3 + 5 = 15, read off the prev-chain prev(T) = B, prev(B) = A, prev(A) = S.',
    },
    /* -------------------------------------------------------------- */
    /* 4. THE COST CENSUS                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Cost Census' },
    {
      kind: 'para',
      text: 'The trace is done; now price it. The expensive move of Dijkstra\u2019s algorithm is the greedy choice: “the unsettled vertex with the least $d[u]$”. Done naively, each settle SCANS every vertex to find that least label — $V$ scans per settle, $V$ settles, at most $V \\times V$ label-inspections in all: the naive census O(V²) — on paper that is the two-by-two register, and on the six-town network it is at most 36 scans, trivial. On a routing register with a million vertices it is a trillion inspections, and the census stops being trivia: the naive algorithm loses its license. The repair is the data structure the CS shelf built for exactly this shape — the PRIORITY QUEUE, stored as a binary heap, which serves “the least item first” without ever scanning the whole register. Each settle becomes one extract-min plus one bubble per relaxed edge, each bubble costing at most $\\lfloor \\log_2 V \\rfloor + 1$ comparisons — and the total census reads $O((V + E) \\log V)$: $V$ extracts, $E$ relax-bubbles, a logarithm each.',
    },
    {
      kind: 'para',
      text: 'That logarithm has a history inside this book, and the recall is exact: the complexity census of lesson 2.3 priced the binary-search probe count as $\\lfloor \\log_2 n \\rfloor + 1$ — halve the register, one probe per halving, and a thousand-item register costs $\\lfloor \\log_2 1000 \\rfloor + 1 = 10$ probes, a million-item register 20. The binary heap is that halving discipline wearing a queue costume: a heap on $V$ items is a complete binary tree of depth $\\lfloor \\log_2 V \\rfloor$, and bubbling an item up (a label DROPPED — the item must rise) or sifting it down (the least item EXTRACTED — its replacement sinks) walks at most one path from root to leaf. So every settle costs at most about ten heap-steps on the thousand-router register, where the naive scan cost a thousand: the census gap between O(V²) and $O((V + E) \\log V)$ is the gap between a trillion and about sixty thousand — the reason every real implementation is a heap, and the reason the CS shelf\u2019s Algorithms course owns the implementations while this lesson owns the idea.',
    },
    {
      kind: 'table',
      caption: 'The cost census — three prices for the same greedy, by register',
      head: ['The register', 'What one settle costs', 'The total price', 'When it wins'],
      rows: [
        ['Naive array scan', 'scan all V labels for the least', 'O(V²)', 'small registers, dense graphs, no heap at hand'],
        ['Binary heap (the priority queue)', 'extract-min plus one bubble per relax, each at most ⌊log₂ V⌋ + 1 comparisons', 'O((V + E) log V)', 'the standing winner on sparse networks — roads, cables, maps'],
        ['BFS with unit weights', 'each vertex enters a FIFO queue once and leaves once', 'O(V + E)', 'the unweighted special case — the log factor dies entirely'],
      ],
    },
    {
      kind: 'para',
      text: 'That last row deserves its own paragraph, because it closes a circle. Take the road network and set EVERY weight to 1 — the unweighted register of lessons 6.1 through 6.5 — and run Dijkstra. Every relax offer now reads $d(u) + 1$, labels are whole numbers, and a vertex\u2019s label is exactly its LEVEL — its distance in edges from the source. The greedy rule “settle the least label first” becomes “settle the earliest level first”: level 0, then all of level 1, then level 2 — a FIFO queue delivers exactly that, because the oldest discovery is always on the least unfinished level. So the priority queue DEGENERATES into a plain queue, the log factor dies, the census collapses to $O(V + E)$, and the algorithm you are running is BFS — breadth-first search, the level-by-level traversal the next section names in full. BFS is Dijkstra wearing unit weights; Dijkstra is BFS with prices. One family, one census, three price tags — and the examination register prices all three.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1956, a café in Amsterdam — published 1959',
      text: 'Edsger W. Dijkstra told the story himself, with his own dates: in 1956, a twenty-six-year-old researcher at the Mathematisch Centrum in Amsterdam wanted to demonstrate the power of the ARMAC computer his group was building, chose the problem of the cheapest route between two Dutch cities, and — because no computer was yet available — designed the algorithm with pencil and paper, in a café, in about twenty minutes. The machine arrived; the algorithm worked; and the note was published only in 1959, as “A note on two problems in connexion with graphs” in Numerische Mathematik — the second of its two problems being the shortest-path algorithm this lesson has traced, proved and priced. The honest name: Dijkstra did not INVENT shortest paths — engineers and couriers had sought cheapest routes for as long as roads existed. He made them a DISCIPLINE: one algorithm, one certificate, one cost census, reproducible by any student with a table of labels — which is precisely what you have now done by hand.',
    },
    {
      kind: 'para',
      text: 'So place the ownership honestly, one last time, in the closing movement of the cost census. The IDEA — the greedy principle, the certificate, the trace — is mathematics, and it belongs to any register that prices its edges; this chapter has taught it in full, on six vertices, by hand. The IMPLEMENTATIONS — the binary heap, the decrease-key debate, the engineering of a million-router shortest path — belong to the CS shelf: Data Structures owns the priority queue that does the settle, Algorithms owns the running-time analysis and the negative-weights cousins such as Bellman–Ford. The FORMAL DEPTH — shortest paths inside networks with capacities, flows and costs — belongs to Operations Research, whose network chapter owns the algorithm the way this chapter owns the handshake lemma. This lesson is the meeting point: everything needed to understand, trace, prove and price Dijkstra has been taught here, and everything beyond it is named, shelved, and waiting.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE FAMILY BEYOND                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Family Beyond' },
    {
      kind: 'para',
      text: 'Dijkstra does not stand alone: it is one member of a small family of graph-walking procedures, and the family census belongs to the closing of this lesson. The two classic TRAVERSALS — procedures that visit every vertex of a graph systematically — are BREADTH-FIRST SEARCH (BFS) and DEPTH-FIRST SEARCH (DFS). BFS explores level by level: start at a source, visit all its neighbours (level 1), then all THEIR unvisited neighbours (level 2), and so on, with a FIFO QUEUE holding the discoveries — the oldest discovery is always served first, which is exactly why the levels come out in rings. DFS dives: from the current vertex follow one unexplored edge as deep as it leads, and only when the dive bottoms out — every edge from the current vertex already walked — BACKTRACK to the most recent junction with an unexplored edge; the register that remembers the way back is a LIFO STACK, the newest discovery served first. Figure F9 runs both on the road network with its weights erased — the same six towns, two different disciplines.',
    },
    {
      kind: 'figure',
      caption: 'The traversal family census — one register, weights erased, two disciplines. Left, BFS from S: level 0 {S}, level 1 {A, B, C}, level 2 {D, T}; the tree edges S–A, S–B, S–C, A–T, C–D drawn bold, colour-coded by level — the levels ARE the unweighted distances from S. Right, DFS from S: the dive S → A → B → C → D → T, numbered 1 to 6, the tree edges tracing one long path through all six vertices. Both traversals build a spanning tree — five edges, six vertices, no cycle — chapter 7\u2019s shape.',
      svg: dm606F9(
        'The traversal family census: BFS levels versus DFS dive on the same six-vertex register with weights erased',
        'Two panels. Left, BFS: the six-vertex network with tree edges S-A, S-B, S-C, A-T and C-D bold, colour-coded by level — S green at level 0; A, B, C orange at level 1; D, T teal at level 2; non-tree edges faint and dashed. A line reads level 0 S, level 1 A B C, level 2 D T, and the note that BFS is Dijkstra with every weight 1. Right, DFS: the same network with numbered dive order S 1, A 2, B 3, C 4, D 5, T 6, tree edges S-A, A-B, B-C, C-D, D-T bold as one long path. A strip: both build spanning trees of five edges on six vertices, both run in O of V plus E, and the degeneracy — set every weight to 1 and the priority queue becomes the plain queue.',
      ),
    },
    {
      kind: 'para',
      text: 'Three honest observations close the traversal census. First, BOTH TRAVERSALS BUILD A SPANNING TREE: the edges they actually walk — five of the nine, on six vertices, reaching every town exactly once with no cycle — form a tree, and the tree is the shape chapter 7 makes its entire subject: the BFS tree preserves levels (unweighted distances), the DFS tree preserves dive order. Second, BFS IS THE UNWEIGHTED DIJKSTRA — the degeneracy of the cost census\u2019s third row, worth naming again because the examination register asks it as a fact: with all weights 1, the settling order IS the level order, and the FIFO queue is the priority queue degenerated. Third, DFS is the TOUR register: the dive-and-backtrack discipline is the skeleton beneath Euler-walk questions (6.4\u2019s craft) and beneath the topological-sorting procedure of the prerequisite lesson — when an ordering must respect dependencies, DFS discovers it one dive at a time. The family is small; its members cite each other constantly.',
    },
    {
      kind: 'para',
      text: 'And the greedy family is larger still — two cousins deserve names, both met again in chapter 7. PRIM\u2019S algorithm grows a minimum spanning tree from a start vertex, each step taking the cheapest edge that reaches a NEW vertex: greedy, with a certificate, and its inner loop is Dijkstra\u2019s relax wearing a different question. KRUSKAL\u2019S algorithm sorts all edges by price and admits each cheapest edge that does not close a cycle: greedy, with a certificate (the cycle argument), on the same nonnegative-price register. Both compute the MINIMUM SPANNING TREE — the cheapest tree touching every vertex — which is a different question from the cheapest ROUTE (a tree serves everyone at once, a route serves one journey), and chapter 7 owns both procedures and their proofs. The family trait is worth registering as a closing thought: greedy procedures survive in this discipline exactly when they carry certificates — Dijkstra settles with the frontier argument, Prim grows with the cut argument, Kruskal admits with the cycle argument — and the certificate, not the greed, is what the mathematics trusts.',
    },
    {
      kind: 'para',
      text: 'Last, the shelf census — the honest hand-offs, by name. OPERATIONS RESEARCH: the network chapter of that discipline owns the formal depth — NETWORK FLOWS (the max-flow question and its min-cut twin), THE ASSIGNMENT PROBLEM (which 6.3 met as bipartite matching: same mathematics, OR\u2019s costume) — and it owns Dijkstra as a working tool the way this chapter owns the handshake lemma. THE CS SHELF: Data Structures owns the priority queue that does the settle (the binary heap of the cost census); Algorithms owns the implementation census, the negative-weights repairs (Bellman–Ford, named in section two), and the dynamic-programming cousins; Operating Systems meets the family again whenever scheduling prices its tasks. This book\u2019s no-duplication contract is kept to the end: each neighbour is named, its ownership stated, nothing re-taught. The meeting was this lesson; the marriage is theirs.',
    },
    {
      kind: 'table',
      caption: 'The traversal census — BFS and DFS, side by side',
      head: ['The register', 'BFS — breadth-first', 'DFS — depth-first'],
      rows: [
        ['the discipline', 'explore level by level — one ring at a time', 'dive one edge as deep as it leads, then backtrack'],
        ['the data structure', 'a FIFO queue — oldest discovery first', 'a LIFO stack — newest discovery first'],
        ['what it computes', 'unweighted distances — the levels are the answer', 'orderings — topological sort runs on the dive'],
        ['the structure built', 'a spanning tree, level-shaped', 'a spanning tree, dive-shaped'],
        ['the family tie', 'Dijkstra with every weight 1 — the queue is the heap degenerated', 'the tour register — Euler\u2019s craft from 6.4 beneath it'],
        ['the price', 'O(V + E) — no log factor', 'O(V + E) — no log factor'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 6. THE CHAPTER CLOSES                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter Closes' },
    {
      kind: 'para',
      text: 'Stand back and read the chapter as one construction, because six lessons were one plan. 6.1 gave the vocabulary — vertices, edges, degrees, the handshake law every graph obeys. 6.2 stored the object — adjacency matrices, incidence matrices, adjacency lists — and asked which two drawings are the same graph. 6.3 split the world into two camps and paired it — bipartite registers, matchings, Hall\u2019s theorem, the assignment honesty. 6.4 walked the edges — connectivity, Euler\u2019s bridges and circuits, Hamilton\u2019s tours, the cut vertices that hold a network together. 6.5 drew the graph on the plane — Euler\u2019s formula V − E + F = 2, the two obstructions K₅ and K₃,₃, Kuratowski\u2019s verdict, the four-colour story. And 6.6 — this lesson — priced the edges and asked the question every one of those registers was quietly heading toward: not “is there a route?” but “which route is cheapest?”. The weighted world is where the chapter\u2019s five registers become one engine: a graph, its storage, its pairing, its walking, its drawing — and now, its prices.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS register — what the examination prices here',
      text: 'Graph theory is a heavyweight family on the GATE CS paper, and the Dijkstra register is its priced centrepiece. The examination asks four shapes, all priced on the ladder below. (1) THE TRACE: run Dijkstra on a small register — a settling table, verdicts for every vertex, the settling order; expect decoy edges priced to lose, expect at least one label that drops late (this lesson\u2019s own D dropped 22 → 19 — the trap the author fell into first). (2) THE ORDER: which vertex settles fourth, why D settles last though its label landed second — the label-versus-verdict distinction. (3) THE PREV-CHAIN: recover the cheapest route from prev-pointers, and price it — S → A → B → T at 7 + 3 + 5 = 15. (4) THE LAW: what negative weights break and why — the settled-verdict promise; and the BFS degeneracy — all weights 1 makes Dijkstra into BFS. Every number in those four shapes is engine-pinned in this lesson; the ladder\u2019s L4 and L5 rows rehearse them in examination costume.',
    },
    {
      kind: 'para',
      text: 'And the book ahead. Chapter 7 takes the shape this lesson kept meeting by accident and makes it the whole subject: the TREE — the connected acyclic graph, the structure every traversal built (the shortest-path tree of five prev-pointers, the BFS tree, the DFS dive), the shape of Cayley\u2019s famous counting law, the home of Prim\u2019s and Kruskal\u2019s minimum spanning trees. After the trees: Boolean algebra and the machines it drives — logic\u2019s own register, where this book\u2019s discrete world hands you to computation itself. The honest closing word belongs to the discipline\u2019s habit of mind, witnessed twice in this lesson alone. A greedy algorithm is trusted only when it carries a certificate; an author\u2019s pin is trusted only when the engine has checked it — the 22 that became a 19 is on the page forever, told once, honestly. That is the verify-first law, and it is not a rule of book production: it is the rule of the mathematics itself. Every claim checked, every certificate stated, every limit priced. Chapter 6 is closed; the connections are priced; the trees are next.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — five items, key 0, 1, 0, 2, 3                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the weighted register, censused',
      items: [
        {
          q: 'On the pinned road network (nine roads, all prices as drawn in Figure F1), the shortest distance d(T) from S to T — with the walk that earns it — is:',
          options: [
            '15 — the walk S–A–B–T: 7 + 3 + 5, through the middle',
            '14 — the direct road S–B, the second-cheapest road out of S',
            '107 — the walk S–A–T: 7 + 100, straight along the dear road',
            '26 — the walk S–C–D–T: 2 + 20 + 4, the C-and-D detour',
            '10 — the label of B, the nearest verdict to T\u2019s',
          ],
          answer: 0,
          explain: 'The engine pinned d(T) = 15 cold: the three-edge walk S–A–B–T costs 7 + 3 + 5 = 15, and it beats every rival — option (a). Option (b) confuses one road with a route: 14 is only the FIRST road of the walk S–B–T, which costs 14 + 5 = 19. Option (c) is the decoy road A–T at 100 ridden from A: 7 + 100 = 107. Option (d) takes the cheap first hop C at 2 and then pays for it: 2 + 20 + 4 = 26. Option (e) imports d(B) = 10 — B\u2019s verdict, not T\u2019s: the walk must still cross B–T at 5.',
        },
        {
          q: 'The settling order Dijkstra produces on the pinned road network — six verdicts, cheapest first — is:',
          options: [
            'S(0), A(7), B(10), C(2), T(15), D(19) — roughly alphabetical once the source lands',
            'S(0), C(2), A(7), B(10), T(15), D(19)',
            'S(0), C(2), A(7), B(10), D(19), T(15) — D settles before T because its label 22 landed early',
            'S(0), B(14), C(2), A(7), T(15), D(19) — B settles second on its direct road from S',
            'S(0), C(2), B(10), A(7), T(15), D(19) — B settles before A on the cheaper label',
          ],
          answer: 1,
          explain: 'Engine-pinned: the order is S(0), C(2), A(7), B(10), T(15), D(19) — option (b). Option (a) forgets that C\u2019s label 2 undercuts A\u2019s 7, so C settles SECOND, not fourth. Option (c) is the label-versus-verdict trap: D\u2019s label 22 did land early (at C\u2019s settle), but 22 stands while T\u2019s 15 settles first — and T\u2019s settle drops D to 19, so D is last, after T. Option (d) is refuted by the arithmetic: B\u2019s direct label is 14, and both C(2) and A(7) undercut it — B settles fourth, not second. Option (e) forgets that B\u2019s label is 14, not 10, until A settles at 7 and relaxes A–B: the drop to 10 happens only at settle three.',
        },
        {
          q: 'The shortest distance d(D) — the verdict this lesson\u2019s author first pinned wrong at 22 and the engine caught at the source — is:',
          options: [
            'd(D) = 19 — the walk S–A–B–T–D: 7 + 3 + 5 + 4, the route through T',
            'd(D) = 22 — the walk S–C–D: 2 + 20, the author\u2019s first pin, restored by appeal',
            'd(D) = 23 — the walk S–B–T–D: 14 + 5 + 4, the direct-road route',
            'd(D) = 26 — the walk S–C–D–T: 2 + 20 + 4, the detour that overshoots',
            'd(D) = 15 — T\u2019s verdict imported, since D hangs off T',
          ],
          answer: 0,
          explain: 'The caught pin: d(D) = 19, earned by the four-edge route S–A–B–T–D at 7 + 3 + 5 + 4 — option (a); the engine refused the author\u2019s first pin and the verify-first law stands. Option (b) is the honest first LABEL — 22 = 2 + 20 lands at C\u2019s settle — but a label is not a verdict: T\u2019s settle at 15 relaxes D–T and drops it to 19. Option (c) rides the direct road S–B at 14: 14 + 5 + 4 = 23, beaten by 19. Option (d) overshoots through T and comes back: 2 + 20 + 4 = 26 is a route to T wearing D\u2019s name — and even honest enumeration gives D cheaper. Option (e) imports T\u2019s verdict 15 and forgets the last road: D is one edge BEYOND T, and that edge costs 4.',
        },
        {
          q: 'The no-negative-weights law: why exactly does Dijkstra\u2019s algorithm die when one weight is negative?',
          options: [
            'It does not die — the algorithm still returns correct verdicts, only the running time doubles',
            'Negative weights break the handshake lemma, so the degrees stop summing to twice the edges',
            'A settled verdict is a promise that no later route can beat it — and a negative edge can break that promise after the settle, while the algorithm never revisits',
            'Negative weights only matter on directed graphs — undirected registers are always safe',
            'The binary heap cannot compare negative numbers, so the priority queue crashes',
          ],
          answer: 2,
          explain: 'Option (c) is the law\u2019s exact mechanism, witnessed by the counterexample of Figure F4: the register S–A 2, S–B 1, A–B −9 settles B at 1, and then A\u2019s relax offers 2 + (−9) = −7 — beaten by eight units but REFUSED, because B is settled, never revisited: the output is genuinely wrong. Option (a) is false — correctness is lost, not time. Option (b) imports 6.1\u2019s parity law, which never mentions weights: the handshake lemma counts edges, whatever they cost. Option (d) is backwards: an undirected negative edge is automatically a negative 2-cycle (cross A–B–A for −18), so undirected registers are the LESS safe ones. Option (e) blames the data structure — the heap compares any numbers fine; the certificate, not the comparator, is what dies.',
        },
        {
          q: 'BFS and Dijkstra — the honest relation between the two, on an unweighted register:',
          options: [
            'BFS is Dijkstra\u2019s faster cousin on weighted registers, swapping the heap for a stack',
            'They are unrelated procedures: BFS builds cycles while Dijkstra builds matchings',
            'Dijkstra is BFS with the weights ignored and the edges sorted by label first',
            'BFS is Dijkstra with every weight 1 — the FIFO queue delivers the least label level by level, at O(V + E)',
            'BFS settles vertices in degree order while Dijkstra settles them in weight order',
          ],
          answer: 3,
          explain: 'Option (d) is the degeneracy: with all weights 1, every relax offers d(u) + 1, labels are levels, and the FIFO queue serves the least unfinished level first — the settling order IS the level order, the census collapses from O((V + E) log V) to O(V + E), and the algorithm is BFS in costume. Option (a) describes DFS\u2019s stack, not BFS\u2019s queue — and BFS makes no sense on priced registers without unit weights. Option (b) is doubly false: neither procedure builds cycles, and Dijkstra builds a shortest-path TREE. Option (c) inverts the relationship: nothing is ignored and nothing is sorted — the queue simply degenerates into the greedy\u2019s servant. Option (e) invents a degree census neither procedure consults: BFS\u2019s order is level order, Dijkstra\u2019s is label order.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Weighted Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the definition of a weighted graph, then write out the pinned road network in full: its vertex set, its nine weighted edges with prices, and the question it is pinned to answer.',
            solution: [
              'Recall the definition: a weighted graph is a graph $G = (V, E)$ together with a weight function $w : E \\to \\mathbb{R}$ on its edges — the full register is the triple $G = (V, E, w)$, and Dijkstra additionally needs every price $w(e) \\geq 0$.',
              'Take the vertices: $V = \\{S, A, B, C, D, T\\}$ — the source S, the target T, and four intermediates: six towns.',
              'Check the nine roads with their prices: S–A 7, S–B 14, S–C 2, A–B 3, C–B 100, C–D 20, B–T 5, D–T 4, A–T 100.',
              'Hence the pinned question: from the source S to the target T, the walk of least total cost — every number engine-checked before the prose trusted it.',
            ],
            answer: 'A weighted graph is $G = (V, E, w)$ with a price $w(e)$ on every edge; the pinned register has $V = \\{S, A, B, C, D, T\\}$ and the nine priced roads S–A 7, S–B 14, S–C 2, A–B 3, C–B 100, C–D 20, B–T 5, D–T 4, A–T 100 — and the question is the cheapest walk from S to T.',
          },
          {
            q: 'Price the slow way — by enumeration. Compute the total cost of each of these five S-to-T walks, and name the cheapest: S–A–B–T, S–B–T, S–A–T, S–C–D–T, S–C–B–T.',
            solution: [
              'Take the first: S–A–B–T costs $7 + 3 + 5 = 15$.',
              'Check the rest: S–B–T costs $14 + 5 = 19$; S–A–T costs $7 + 100 = 107$; S–C–D–T costs $2 + 20 + 4 = 26$; S–C–B–T costs $2 + 100 + 5 = 107$.',
              'Compare: $15 < 19 < 26 < 107 = 107$ — so the cheapest of the five is S–A–B–T at 15, a three-edge walk through the middle.',
              'So, enumeration confirms the engine\u2019s pin here — but note honestly why it is not a method: with cycles available, the number of walks is not even finite, and the cheapest-route question needs the algorithm, not the census.',
            ],
            answer: 'S–A–B–T costs 15, S–B–T costs 19, S–A–T costs 107, S–C–D–T costs 26, S–C–B–T costs 107 — the cheapest is S–A–B–T at $7 + 3 + 5 = 15$.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Define settle and relax, then run the C-settle honestly: which offers does C(2) make when it settles on the pinned register, which are accepted, and why does B\u2019s label stay at 14?',
            solution: [
              'Recall the moves: SETTLE moves the least unsettled label into the settled set as a final verdict; RELAX compares each offer $d(u) + w(u, v)$ against the current label $d(v)$ of every unsettled neighbour $v$, adopting the offer only when it is cheaper — and recording prev(v).',
              'Take the moment: after S(0) settles, the labels are A 7, B 14, C 2 — so C settles at verdict 2.',
              'Check C\u2019s offers: to B, the offer is $2 + 100 = 102$, and $\\min(14, 102) = 14$ — REFUSED, the label stays 14, because the 100-priced decoy road loses; to D, the offer is $2 + 20 = 22$, better than ∞ — ACCEPTED, D\u2019s label lands at 22 with prev(D) = C.',
              'So the lesson: a relax is an OFFER, not an update — the label moves only when the offer wins, and the decoy roads exist precisely to be refused.',
            ],
            answer: 'Settling C(2) offers B the route at $2 + 100 = 102$ — refused, B stays at 14 — and offers D the route at $2 + 20 = 22$ — accepted, with prev(D) = C; a relax adopts an offer only when it beats the current label.',
          },
          {
            q: 'The direct-versus-through question, twice. (a) Why does the direct road S–B at 14 lose to the route S–A–B? (b) Why does the two-edge route S–C–D at 22 lose to the four-edge route S–A–B–T–D? State the moral both cases teach.',
            solution: [
              'Split (a): the direct road S–B costs 14; the route through A costs $7 + 3 = 10$ — and 10 < 14, so B\u2019s label drops from 14 to 10 the moment A settles at 7.',
              'Split (b): the two-edge route S–C–D costs $2 + 20 = 22$ — D\u2019s first label; the four-edge route through T costs $7 + 3 + 5 + 4 = 19$ — and 19 < 22, so D\u2019s label drops when T settles at 15.',
              'Check the pattern: in both cases the LONGER route (more edges) is the CHEAPER route, because its edges are individually cheap while the direct ones are dear.',
              'Hence the moral: cheapest is not fewest — in a weighted register, detours win, and the unweighted instinct of counting edges must be retrained edge by edge.',
            ],
            answer: '(a) S–A–B costs $7 + 3 = 10$, beating the direct S–B at 14; (b) S–A–B–T–D costs $7 + 3 + 5 + 4 = 19$, beating the two-edge S–C–D at 22 — the moral: the cheapest route is not the one with the fewest edges; cheap detours beat dear directs.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A new register the lesson never drew: four vertices P, Q, R, Z with the five priced roads P–Q 4, P–R 1, R–Q 2, Q–Z 6, R–Z 15, source P. Run Dijkstra in full: the verdicts, the settling order, and d(Z) with the walk that earns it.',
            solution: [
              'Take the initialisation: $d(P) = 0$, every other label ∞; settle P(0) first — its roads land Q ← 0 + 4 = 4 and R ← 0 + 1 = 1.',
              'Check the least label: 1 — settle R(1). Its offers: to Q, $1 + 2 = 3$ beats 4, so Q drops to 3 with prev(Q) = R; to Z, $1 + 15 = 16$ beats ∞, so Z lands at 16 with prev(Z) = R.',
              'Now, the least is 3 — settle Q(3). Its offer: to Z, $3 + 6 = 9$ beats 16, so Z drops to 9 with prev(Z) = Q.',
              'So the last settle: Z(9), frontier empty — the settling order is P(0), R(1), Q(3), Z(9).',
              'Hence d(Z) = 9 via the prev-chain prev(Z) = Q, prev(Q) = R, prev(R) = P — reversed: P → R → Q → Z at $1 + 2 + 6 = 9$; Z\u2019s label 16 waited two settles before the drop to 9, the caught-pin lesson repeated on fresh ground.',
            ],
            answer: 'Verdicts d(P) = 0, d(R) = 1, d(Q) = 3, d(Z) = 9; settling order P(0), R(1), Q(3), Z(9); d(Z) = 9 on the walk P → R → Q → Z at $1 + 2 + 6$, recovered from prev(Z) = Q, prev(Q) = R, prev(R) = P.',
            figures: [
              {
                caption: 'Solved on the figure: the new four-vertex register P, Q, R, Z with its five prices, the settling table P(0) → R(1) → Q(3) → Z(9), and the caught-drop story told — Z\u2019s first label 16 waits until Q settles at 3, then drops to 9.',
                svg: dm606S1(),
              },
            ],
          },
          {
            q: 'Walk the prev-chain of T on the pinned register to recover its cheapest route and price it; then do the same for D; and explain why the walk must always reach the source.',
            solution: [
              'Take the pointers: prev(T) = B (set when B\u2019s settle dropped T to 15), prev(B) = A (set when A\u2019s settle dropped B to 10), prev(A) = S (set at the very first settle).',
              'Walk backwards from T: T → B → A → S — S is the source, so the walk stops; reversed, the route is S → A → B → T.',
              'Price it: $7 + 3 + 5 = 15$ — the target\u2019s certified verdict.',
              'Now, the same for D: prev(D) = T (set when T\u2019s settle dropped D to 19), then B, then A, then S — reversed: S → A → B → T → D at $7 + 3 + 5 + 4 = 19$.',
              'Hence why the walk always reaches the source: each prev(v) was set by a settled vertex, the source is settled first, and the pointers cannot cycle — the prev-structure is a tree rooted at the source, so every backwards walk lands there and stops.',
            ],
            answer: 'For T: prev(T) = B, prev(B) = A, prev(A) = S — the route S → A → B → T at $7 + 3 + 5 = 15$; for D: prev(D) = T adds the last road — S → A → B → T → D at $7 + 3 + 5 + 4 = 19$; the walk must reach the source because the prev-pointers form a tree rooted there.',
            figures: [
              {
                caption: 'Solved on the figure: the prev-chain walked — the five prev-pointers S→A, A→B, B→T, T→D and S→C as arrows on the network, the backwards walk T → B → A → S reversed to the route at 15, and the same recovery from D at 19.',
                svg: dm606S3(),
              },
            ],
          },
          {
            q: 'Run Dijkstra on the pinned road network once more, but this time report only the four examination registers: the verdicts, the settling order, the prev-chain of T, and the moment D\u2019s label drops — with the arithmetic of the drop.',
            solution: [
              'Run the trace: settle S(0) → relax A 7, B 14, C 2; settle C(2) → B stays 14 (the 102 offer loses), D ← 22; settle A(7) → B drops to 10, T ← 107; settle B(10) → T drops to 15; settle T(15) → D drops 22 → 19; settle D(19).',
              'Report the verdicts: $d(S) = 0$, $d(C) = 2$, $d(A) = 7$, $d(B) = 10$, $d(T) = 15$, $d(D) = 19$.',
              'Report the settling order: S(0), C(2), A(7), B(10), T(15), D(19) — the verdicts sorted cheapest-first.',
              'Report the prev-chain of T: prev(T) = B, prev(B) = A, prev(A) = S — the route S → A → B → T at 15.',
              'Hence the drop: when T settles at 15, its relax offers D the route $15 + 4 = 19$ against the standing label 22, and 19 < 22 — the label drops, prev(D) re-points from C to T, and D settles last at 19.',
            ],
            answer: 'Verdicts 0, 2, 7, 10, 15, 19 for S, C, A, B, T, D; settling order S(0), C(2), A(7), B(10), T(15), D(19); prev-chain of T: S → A → B → T; D\u2019s label drops 22 → 19 at T\u2019s settle, because $15 + 4 = 19 < 22$.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). On the pinned road network, immediately after C settles at 2, the label vector (S, A, B, C, D, T) reads: (a) 0, 7, 14, 2, 22, ∞ (b) 0, 7, 14, 2, ∞, ∞ (c) 0, 7, 10, 2, 22, ∞ (d) 0, 7, 102, 2, 22, ∞ (e) 0, 7, 14, 2, 20, ∞. Choose, and refute the four you reject.',
            solution: [
              'Take the two settles: S(0) lands A ← 7, B ← 14, C ← 2; C(2) then offers B the route $2 + 100 = 102$ against the standing 14 — refused — and D the route $2 + 20 = 22$ against ∞ — accepted.',
              'Check the vector: S 0, A 7, B 14, C 2, D 22, T ∞ — option (a).',
              'Refute (b): it forgets D\u2019s relax — the C–D road at 20 does land D\u2019s first label, at $2 + 20 = 22$, not ∞.',
              'Refute (c): B reads 10, but that drop happens only when A settles at 7 — one settle later; at this moment B still holds its direct label 14.',
              'Hence the rest: (d) has B adopt the refused 102 route — a relax is an offer, refused when it loses to 14; (e) hands D the bare road price 20 instead of the route cost $2 + 20 = 22$ — the labels carry ROUTE costs, never single-edge prices.',
            ],
            answer: '(a) 0, 7, 14, 2, 22, ∞ — S(0) landed A 7, B 14, C 2, and C(2) refused B\u2019s 102 offer while landing D at 22; (b) forgets D\u2019s relax, (c) drops B one settle early, (d) accepts the refused offer, (e) records a road price where a route cost belongs.',
          },
          {
            q: 'Exam-style (GATE CS register). A fresh register: W, X, Y, Z with roads W–X 2, W–Y 5, X–Y 1, Y–Z 3, X–Z 10, source W. The settling order is: (a) W(0), X(2), Y(3), Z(6) (b) W(0), X(2), Y(5), Z(6) (c) W(0), X(2), Z(6), Y(3) (d) W(0), X(2), Y(3), Z(12) (e) W(0), Y(5), X(2), Z(6). Choose, and refute the four you reject.',
            solution: [
              'Run the first settles: W(0) lands X ← 2 and Y ← 5; the least label is 2, so X settles second — X(2) offers Y the route $2 + 1 = 3$ against 5 (accepted — Y drops to 3) and Z the route $2 + 10 = 12$ (accepted — Z lands at 12).',
              'Check the next least: 3 — Y settles third, and its offer to Z, $3 + 3 = 6$, beats 12: Z drops to 6.',
              'So the order reads W(0), X(2), Y(3), Z(6) — option (a), with d(Z) = 6 via W–X–Y–Z at $2 + 1 + 3$.',
              'Refute (b): Y settles at its DROPPED label 3, not its first label 5 — X\u2019s settle dropped it before Y could settle.',
              'Hence the rest: (c) puts Z(6) before Y(3), but 3 < 6 settles first — Y must precede Z; (d) settles Z at its first label 12, forgetting that Y\u2019s settle drops it to 6; (e) settles Y at 5 before X at 2, but the least label settles first and 2 < 5.',
            ],
            answer: '(a) W(0), X(2), Y(3), Z(6) — X\u2019s settle drops Y from 5 to 3 and lands Z at 12; Y then settles at 3 and drops Z to 6, so d(Z) = 6 via W–X–Y–Z at $2 + 1 + 3$; (b) uses Y\u2019s stale label, (c) and (e) misorder the least labels, (d) keeps Z\u2019s stale 12.',
            figures: [
              {
                caption: 'Solved on the figure: the second fresh register W, X, Y, Z with its five prices, the label vector evolving settle by settle — Y drops 5 → 3 at X\u2019s settle, Z drops 12 → 6 at Y\u2019s — and the settling order W(0), X(2), Y(3), Z(6) read off the columns.',
                svg: dm606S2(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). On a network with V = 1000 vertices and E = 5000 edges, the honest price comparison between the naive trace and the binary-heap trace — with the probe census recalled by number — is: (a) naive 1,000,000 scans; heap about 60,000 heap-steps, each at most ⌊log₂ 1000⌋ + 1 = 10 comparisons (b) naive 1000 scans; heap 5000 (c) both about 60,000 — the heap saves nothing asymptotically (d) naive 5,000,000; heap 1000 (e) naive 1,000,000; heap 1,000,000, since every vertex must be scanned once anyway. Choose, and refute the four you reject.',
            solution: [
              'Take the naive census: each of the V = 1000 settles scans up to 1000 labels for the least — O(V²) = 1000 × 1000 = 1,000,000 inspections.',
              'Check the heap census: V extracts plus E relax-bubbles, each at most ⌊log₂ V⌋ + 1 comparisons — ⌊log₂ 1000⌋ + 1 = 10, the 2.3 probe census recalled by number — so about (1000 + 5000) × 10 = 60,000 comparisons: option (a).',
              'Refute (b): both numbers forget the structure — 1000 is one settle\u2019s scan, 5000 is the edge count, and neither is a total price.',
              'Refute (c): the gap is real and asymptotic — O(V²) grows quadratically, O((V + E) log V) near-linearly; at V = 1000 it is already a factor of about 17.',
              'Hence the rest: (d) prices the naive census as V × E — the wrong product, mixing settles with edges; (e) claims the heap must scan all labels once anyway — it need not: the least is served at the root, never searched for.',
            ],
            answer: '(a) — naive O(V²) = 1,000,000 label scans against the heap\u2019s about (1000 + 5000) × 10 = 60,000 comparisons, with the ⌊log₂ 1000⌋ + 1 = 10 probe census recalled; (b) and (d) misassemble the products, (c) denies the asymptotic gap, (e) invents a full scan the heap never performs.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'The caught pin, examined honestly (exam-style, the reasoning register). Explain why D\u2019s label dropping from 22 to 19 does NOT violate the never-revisit rule — and what exactly the rule protects. Then state the verify-first moral in your own words.',
            solution: [
              'Split the two registers: the never-revisit rule protects SETTLED verdicts — a settled label is never revised; D\u2019s label at 22 was the label of an UNSETTLED vertex, and dropping the labels of unsettled vertices is exactly what a relax is allowed to do.',
              'Take the timeline: D\u2019s label 22 lands at C\u2019s settle; it stands through A\u2019s and B\u2019s settles; T\u2019s settle at 15 relaxes the D–T road and drops it to 19; only THEN does D settle, at the dropped value — the rule is respected at every step.',
              'Check what WOULD have violated it: had D settled while its label was still 22, the 19 route would have been refused afterwards — the Figure F4 failure shape, arriving by ordering rather than by a negative edge.',
              'Hence the verify-first moral: a label is not a verdict — provisional numbers wait for their settles, and an author who pins a label as a verdict (22, say) is owed an engine check before the prose ships.',
            ],
            answer: 'The never-revisit rule protects settled verdicts only; D\u2019s 22 was an unsettled label, and dropping unsettled labels is the relax\u2019s job — T\u2019s settle dropped it to 19 before D settled, so no rule is broken. The moral: a label is not a verdict; engine-check every pin before it ships.',
          },
          {
            q: 'Exam-style (GATE CS register). Erase the prices: run BFS and DFS on the pinned road network from S, adjacency served alphabetically. Give the BFS levels, the DFS dive order, and the spanning tree each builds; then verify the degeneracy claim — with all weights 1, the settling order equals the level order.',
            solution: [
              'Split the network: the nine roads unweighted — S joins A, B, C; A joins B, T; C joins B, D; B joins T; D joins T.',
              'Run BFS from S: level 0 {S}; level 1 {A, B, C} — every neighbour of S; level 2 {D, T} — the new neighbours of level 1; the BFS tree edges are S–A, S–B, S–C, A–T, C–D, first discovery winning.',
              'Run DFS from S, alphabetical: S → A, A → B, B → C, C → D, D → T — all six visited; the dive order is S, A, B, C, D, T and the tree edges S–A, A–B, B–C, C–D, D–T form one long path.',
              'Check the degeneracy: with all weights 1, the labels are the levels — d(S) = 0; d(A) = d(B) = d(C) = 1; d(D) = d(T) = 2 — and settling least-first serves level 0, then level 1, then level 2: the settling order IS the level order.',
              'Hence the census: both traversals build spanning trees — five edges on six vertices, no cycle — BFS\u2019s level-shaped, DFS\u2019s dive-shaped; both priced at O(V + E).',
            ],
            answer: 'BFS levels {S}, {A, B, C}, {D, T} with tree S–A, S–B, S–C, A–T, C–D; DFS order S, A, B, C, D, T with tree S–A, A–B, B–C, C–D, D–T; with unit weights the settling order equals the level order — labels 0, 1, 1, 1, 2, 2 — the degeneracy that makes Dijkstra into BFS at O(V + E).',
          },
          {
            q: 'Exam-style, the professional register. Three currencies USD, EUR, GBP with the cycle rates × 0.90 (USD→EUR), × 1.15 (EUR→GBP), × 1.05 (GBP→USD). Show that the cycle is profitable, explain the log costume that turns it into negative weights, and state precisely what dies — the algorithm, the question, or both — and who owns the repair.',
            solution: [
              'Take the product: $0.90 \\times 1.15 \\times 1.05 = 1.08675$ — one dollar returns as about 1.087 dollars: the cycle earns about 8.7% per lap, money for nothing — arbitrage.',
              'Check the log costume: set each weight $w = -\\lg(\\text{rate})$; then a route\u2019s weights ADD, because $\\lg(ab) = \\lg a + \\lg b$, and the profitable cycle\u2019s total weight is $-\\lg(1.087) < 0$ — a genuine negative cycle.',
              'So both die, in order: the QUESTION dies first — with a negative cycle available, the cheapest walk has no minimum (ride the cycle forever and the cost dives); and the ALGORITHM dies with it — Dijkstra\u2019s settled verdicts are promises a negative edge can beat, the Figure F4 mechanism.',
              'Hence the ownership: the repair algorithms — Bellman–Ford on the CS shelf\u2019s Algorithms course, the network chapter of Operations Research — price negative weights honestly and detect negative cycles: named, cross-referenced, never re-taught.',
            ],
            answer: '$0.90 \\times 1.15 \\times 1.05 \\approx 1.087$ — profitable; with weights $w = -\\lg(\\text{rate})$ the cycle totals $-\\lg(1.087) < 0$, a negative cycle: the cheapest-walk question itself dies (no minimum exists), Dijkstra dies with it, and the repair (Bellman–Ford; OR\u2019s network chapter) is cross-referenced, not re-taught.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove Dijkstra\u2019s correctness in full, as an induction on the settling steps: state the two-part invariant, prove the induction step with the exchange argument, and mark exactly where nonnegativity is used.',
            solution: [
              'State the invariant: after each settle, (a) every settled vertex $u$ has $d(u)$ equal to its true cheapest cost from the source, and (b) every unsettled vertex $v$ has $d(v)$ equal to the cheapest cost of any route from the source whose intermediate vertices are all settled.',
              'Prove (b) as bookkeeping: a label changes only when a relax adopts a route through a settled vertex, so by construction the label is exactly the best settled-intermediates cost — and the base case (only the source settled, at label 0) is immediate.',
              'Take the induction step for (a): let $u$ be about to settle; by (b), $d(u)$ is the best cost of any route to $u$ through settled ground. Suppose a rival route beat it — walk that rival from the source: at some first edge it must leave the settled set, crossing from a settled vertex into an unsettled vertex $x$.',
              'Check the two inequalities: the rival\u2019s cost up to $x$ is at least $d(x)$ (its prefix is a route to $x$ using settled ground, and $d(x)$ is the best such); and the algorithm chose $u$ over $x$, so $d(x) \\geq d(u)$.',
              'Hence the closing inequality — THE NONNEGATIVITY: the rival\u2019s remaining stretch, from $x$ through unsettled ground to $u$, costs at least 0, because every weight is $\\geq 0$; so the rival costs at least $d(x) \\geq d(u)$, no route beats the label, settling $u$ at $d(u)$ is correct, and the invariant survives the step — induction complete.',
              'Mark the law: the final inequality — “the remaining stretch costs at least 0” — is the ONLY use of nonnegativity; delete it and the proof collapses, exactly as the counterexample register S–A 2, S–B 1, A–B −9 witnesses: there the stretch through the −9 edge costs less than 0, and the settled verdict 1 is beaten by the walk at −7.',
            ],
            answer: 'Invariant: settled labels are true distances; unsettled labels are best settled-intermediates costs. The step: a rival route to $u$ must exit the settled set through an unsettled $x$ with $d(x) \\geq d(u)$, and — by nonnegativity — its remaining stretch costs at least 0, so the rival costs at least $d(u)$: no route beats the label. The one use of $w \\geq 0$ is that final inequality; the −9 counterexample breaks exactly it.',
          },
          {
            q: 'Build the negative-weights counterexample in full: a register where a settled vertex\u2019s verdict is genuinely wrong in the OUTPUT. Give the register, the complete Dijkstra trace, the honest cheapest walk, the undirected honesty about negative 2-cycles, and the directed repair with its named owners.',
            solution: [
              'Build the register: three vertices S, A, B; roads S–A at 2, S–B at 1, A–B at −9 — one negative edge, all else ordinary.',
              'Run the trace: settle S(0) — relax A ← 0 + 2 = 2 and B ← 0 + 1 = 1; the frontier is A(2), B(1), so the least label settles first: B settles at verdict 1, SEALED. Then A settles at 2 and relaxes the A–B road: the offer $2 + (-9) = -7$ beats the sealed 1 — and is REFUSED, because B is settled, never revisited. The algorithm returns d(B) = 1.',
              'Check the truth: the walk S–A–B costs $2 + (-9) = -7 < 1$ — the output verdict 1 is genuinely WRONG, not merely improvable; the settled-verdict promise is broken by the negative edge.',
              'Take the undirected honesty: an undirected −9 road is a negative 2-cycle — the walk S–A–B–A–B… costs $2 - 9 - 9 - 9 \\ldots$, diving without bound — so on undirected registers the cheapest-WALK question dies before the algorithm does: no minimum exists at all.',
              'Hence the directed repair, named: give the roads directions (S→A, S→B, A→B) and the negative 2-cycle disappears — the register still breaks Dijkstra (the simple walk S→A→B at −7 beats 1), but the question is well-posed again, and the algorithms that price it honestly — Bellman–Ford on the CS shelf\u2019s Algorithms course, the network chapter of Operations Research — own the repair.',
            ],
            answer: 'Register S–A 2, S–B 1, A–B −9: Dijkstra settles B(1) first, then A(2) offers −7 and is refused — the output d(B) = 1 is beaten by the walk S–A–B at −7: genuinely wrong. Undirected, the −9 road is a negative 2-cycle, so the cheapest-walk question dies outright; directed, the question survives and Bellman–Ford (CS shelf, Algorithms) owns the honest pricing.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The weighted graph',
      latex: 'G = (V, E, w), \\qquad w : E \\to [0, \\infty)',
      note: 'A graph plus a price on every edge: the triple $G = (V, E, w)$. The weights sit on the EDGES, never the vertices; the cost of a walk is the sum of its edge prices; and Dijkstra\u2019s certificate needs every price nonnegative — $w(e) \\geq 0$ — the no-negative-weights law. The pinned register: S–A 7, S–B 14, S–C 2, A–B 3, C–B 100, C–D 20, B–T 5, D–T 4, A–T 100 on the six towns S, A, B, C, D, T.',
    },
    {
      kind: 'formula',
      name: 'The cheapest-walk question',
      latex: 'd(s) = 0, \\qquad d(v) = \\min_{\\text{walks } s \\to v} \\; \\sum_{e \\in \\text{walk}} w(e)',
      note: 'The shortest-path question: the minimum total cost over all walks from the source to $v$. With nonnegative weights a cheapest walk may be taken simple (delete cycles, which cost at least 0), so the question is well-posed; a negative cycle makes the minimum not exist — the arbitrage register. Verdicts on the pinned network: d(S) = 0, d(C) = 2, d(A) = 7, d(B) = 10, d(T) = 15, d(D) = 19.',
    },
    {
      kind: 'formula',
      name: 'The relax (the offer)',
      latex: '\\text{relax}(u, v): \\quad d(v) \\leftarrow \\min\\big(d(v),\\; d(u) + w(u, v)\\big), \\quad \\mathrm{prev}(v) \\leftarrow u \\text{ when } d(v) \\text{ drops}',
      note: 'One settle\u2019s work: the newly settled $u$ offers each unsettled neighbour $v$ the route through itself; the label adopts the offer only when it wins. Labels only DROP, never rise — B drops 14 → 10 at A\u2019s settle, T drops 107 → 15 at B\u2019s, D drops 22 → 19 at T\u2019s: the caught pin.',
    },
    {
      kind: 'formula',
      name: 'The greedy settle',
      latex: 'u = \\arg\\min \\{\\, d[v] : v \\text{ unsettled} \\,\\}',
      note: 'The heartbeat: settle the least unsettled label, seal it as a final verdict, never revisit. The settling order on the pinned network — S(0), C(2), A(7), B(10), T(15), D(19) — is the verdicts sorted cheapest-first. With all weights 1 the labels are levels and the greedy becomes BFS: the degeneracy.',
    },
    {
      kind: 'formula',
      name: 'The cost census',
      latex: 'T_{\\text{heap}} = O\\big((V + E)\\,\\log V\\big), \\qquad T_{\\text{BFS}} = O(V + E)',
      note: 'The naive trace scans V labels per settle — O(V²), a trillion inspections at V = 1,000,000. The binary heap prices each settle at one extract-min plus one bubble per relax, each at most ⌊log₂ V⌋ + 1 comparisons — the 2.3 probe census recalled by number (⌊log₂ 1000⌋ + 1 = 10) — totalling O((V + E) log V): about 60,000 comparisons at V = 1000, E = 5000. With unit weights the log factor dies: O(V + E), the BFS price.',
    },
    {
      kind: 'formula',
      name: 'The prev-chain walk',
      latex: 'T \\to \\mathrm{prev}(T) \\to \\mathrm{prev}(\\mathrm{prev}(T)) \\to \\cdots \\to s',
      note: 'The recovery: walk prev backwards from any vertex — the pointers form a tree rooted at the source, so the walk must land at $s$ — then reverse the list and sum the edges. From T: prev(T) = B, prev(B) = A, prev(A) = S — reversed, S → A → B → T at 7 + 3 + 5 = 15. From D: one more step — S–A–B–T–D at 7 + 3 + 5 + 4 = 19.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'weighted graph', def: 'A graph $G = (V, E)$ with a weight function $w : E \\to \\mathbb{R}$ pricing every edge — the full register is the triple $G = (V, E, w)$. The weight is on the EDGE: kilometres, milliseconds, exchange rates. The pinned road network: six towns and nine priced roads, S–A 7, S–B 14, S–C 2, A–B 3, C–B 100, C–D 20, B–T 5, D–T 4, A–T 100.' },
        { term: 'Dijkstra\u2019s algorithm', def: 'The greedy shortest-path procedure: repeatedly settle the closest unsettled vertex (its label becomes a final verdict), relax its edges (offer each unsettled neighbour the route through the settled vertex, adopt it only when cheaper, recording prev), and never revisit a settled vertex. Correct when every weight is nonnegative; met here, owned formally by Operations Research\u2019s network chapter, implemented on the CS shelf.' },
        { term: 'settle', def: 'To move the unsettled vertex of least label into the settled set, sealing its label as its FINAL VERDICT — the true cheapest cost from the source. The settling on the pinned register: S(0), C(2), A(7), B(10), T(15), D(19) — six settles, one per vertex, each certified by the correctness theorem at the moment it lands.' },
        { term: 'relax', def: 'The offer made when a vertex settles: for each edge from the newly settled $u$ to an unsettled $v$, compare $d(u) + w(u, v)$ with $d(v)$; if the offer is cheaper, drop the label and set prev(v) = u. An offer, not an update — B stays at 14 when C offers 102, and drops to 10 when A offers 10.' },
        { term: 'the settling order', def: 'The order in which the verdicts land — the algorithm\u2019s heartbeat, and simply the verdicts sorted cheapest-first. On the pinned register: S(0), C(2), A(7), B(10), T(15), D(19). D settles LAST though its label 22 landed second, because labels wait: a label is not a verdict until its vertex settles.' },
        { term: 'prev-chain', def: 'The pointer walk that recovers a cheapest route: prev(v) remembers the last edge of v\u2019s best route; walking prev backwards from any vertex lands at the source (the pointers form a tree — no cycles), and reversing the walked list spells the route. From T: prev(T) = B, prev(B) = A, prev(A) = S — the route S → A → B → T at 7 + 3 + 5 = 15.' },
        { term: 'the no-negative-weights law', def: 'Dijkstra\u2019s certificate requires every weight $w(e) \\geq 0$: the settled verdict is a promise that no later route can beat it, and a negative edge breaks exactly that promise. Witness: S–A 2, S–B 1, A–B −9 settles B at 1 while the walk S–A–B costs −7. Undirected negative edges are negative 2-cycles — the question itself dies. The repair (Bellman–Ford) lives on the CS shelf and in OR\u2019s network chapter.' },
        { term: 'BFS (breadth-first search)', def: 'The level-by-level traversal: from a source, visit all neighbours (level 1), then their unvisited neighbours (level 2), with a FIFO queue serving the oldest discovery first. On the unweighted pinned network: level 0 {S}, level 1 {A, B, C}, level 2 {D, T}. BFS IS Dijkstra with every weight 1 — the queue is the priority queue degenerated, the census O(V + E) with no log factor.' },
        { term: 'DFS (depth-first search)', def: 'The dive: follow one unexplored edge as deep as it leads, backtrack when the dive bottoms out, with a LIFO stack remembering the junctions. On the unweighted pinned register the dive visits S, A, B, C, D, T in one long path. The skeleton beneath Euler-walk questions (6.4) and topological sorting; builds a spanning tree like BFS does.' },
        { term: 'spanning tree', def: 'A subgraph that is a tree (connected, acyclic) touching every vertex — on six vertices, five edges. Every traversal builds one (BFS level-shaped, DFS dive-shaped), and Dijkstra\u2019s prev-pointers build the shortest-path tree: S→A, A→B, B→T, T→D, S→C. Chapter 7 owns the theory; Prim and Kruskal compute the MINIMUM spanning tree there.' },
        { term: 'the greedy certificate', def: 'The argument that licenses a greedy move as globally correct. Dijkstra\u2019s: a rival route to the settling vertex must exit the settled set through an unsettled vertex already at least as far, and its remaining stretch costs at least 0 — so the label is the truth. The certificate lives or dies with nonnegativity; the family trait (Prim\u2019s cut argument, Kruskal\u2019s cycle argument) is certificate-first, greed-second.' },
        { term: 'label versus verdict', def: 'The distinction the caught pin teaches: a LABEL is a provisional cost — the best route discovered so far, allowed to drop when relaxes win; a VERDICT is the sealed label of a settled vertex, never revised. D\u2019s label stood at 22 from C\u2019s settle to T\u2019s, then dropped to 19 — the engine refused the author\u2019s first pin at the source, the verify-first law.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one priced the edges: a weighted graph is a graph plus a weight function $w : E \\to \\mathbb{R}$ on its edges, the cost of a walk is the sum of its prices, and the model census ran three worlds — roads in kilometres, cables in milliseconds, exchanges in rates, the third world\u2019s arbitrage cycles being negative cycles in the log costume. Section two stated the greedy: settle the closest unsettled vertex, relax its edges, never revisit — the pseudocode in ten lines, the correctness told as an induction with the frontier certificate, and the no-negative-weights law witnessed by the −9 register that settles B at 1 while the truth is −7. Section three settled the pinned register by hand: the settling table row by row, the verdicts d(S) = 0, d(C) = 2, d(A) = 7, d(B) = 10, d(T) = 15, d(D) = 19 — the last one caught, the author\u2019s first pin 22 refused at the source because S–A–B–T–D costs 7 + 3 + 5 + 4 = 19 — the settling order S(0), C(2), A(7), B(10), T(15), D(19), and the prev-chain of T walked to the route S → A → B → T at 7 + 3 + 5 = 15, the five prev-pointers forming a spanning tree. Section four priced the machine: the naive O(V²), the heap\u2019s O((V + E) log V) with the 2.3 probe census ⌊log₂ n⌋ + 1 recalled, BFS exposed as Dijkstra in unit weights, and the 1956 café story — twenty minutes, no computer, published 1959 — with the honest name: Dijkstra made shortest paths a discipline. Section five censused the family: BFS and DFS on the same register, Prim and Kruskal named forward, and the shelves cross-referenced by name — Operations Research\u2019s network chapter, the CS shelf\u2019s Data Structures and Algorithms. Section six closed the chapter and pointed at the trees. The quiz and the ladder rehearse all of it; the verify-first law — a label is not a verdict, and no number ships unengineered — is the habit the whole chapter leaves you with. Chapter 6 is closed; chapter 7 grows the trees.',
    },
  ],
}

export const chapter6: Chapter = {
  number: 6,
  slug: 'graphs',
  title: 'Graphs: the Mathematics of Connections',
  summary:
    'Vertices, edges and the models they carry: graph terminology and types, representation (adjacency matrices — Linear Algebra cross-referenced), isomorphism, connectivity, Euler and Hamilton paths (the K\u00f6nigsberg story verified), and shortest paths (Dijkstra\u2019s algorithm met here, owned formally by Operations Research\u2019s network chapter — cross-referenced both ways). Planar graphs (Euler\u2019s formula and the non-planarity pair) and graph coloring (the chromatic number, the map-coloring story) — the two classic gates.',
  status: 'complete',
  lessons: [lessonDm601, lessonDm602, lessonDm603, lessonDm604, lessonDm605, lessonDm606],
}
