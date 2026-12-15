import type { Lesson } from '../../../src/data/library/types'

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
  parts.push(dm602Halo(146, 178, 'A-C-A', 9, dm602c.green, 'middle', '700'))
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
  parts.push(dm602Txt(380, 76, 'a bijection of the vertex set — the labels change, the structure rides', 9.5, dm602c.tealInk, 'middle'))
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
