import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* part-dm701.ts — DM RUN 7 seat 7.1 'Rooted and Binary Trees'.        */
/* Engine pins (scripts/pins_dm7.py, dm701 section) honoured          */
/* throughout: the R..F register — root R; children A, B; A's         */
/* children C, D; B's children E, F; 7 vertices, 6 edges (E = V − 1); */
/* degrees R 2, A 3, B 3, leaves C..F at 1; handshake 12 = 2 × 6;     */
/* internal R, A, B (three), leaves C..F (four); the full-binary law   */
/* i = l − 1 (3 ⟹ 4); n = i + l (7 = 3 + 4); i = (n − 1)/m = 3;       */
/* height 2, level census 1, 2, 4; max leaves 2ʰ = 4, max vertices   */
/* 2ʰ⁺¹ − 1 = 7, ⌈log2(n+1)⌉ − 1 = 2; the four characterizations   */
/* with the unique path C-A-R-B-E; Cayley 3 on 3, 16 on 4; binary      */
/* search on 7 items at 3 comparisons.                                 */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the ch-7 tree-world hues per the master plan;       */
/* consts named dm701c / f701 — the cross-seat collision law)         */
/* ------------------------------------------------------------------ */
const dm701c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the register
  teal: '#0d9488', // vivid teal — secondary structure, the machine
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, verdicts, traced walks
  red: '#dc2626', // vivid red — warnings, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f701 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm701 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm701Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm701c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f701}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm701Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm701c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f701}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm701c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm701Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm701c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm701Dot = (x: number, y: number, color = dm701c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm701Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm701Badge = (
  x: number, y: number, s: string,
  fill = dm701c.panel, stroke = dm701c.teal, color = dm701c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm701Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm701Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm701Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm701c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm701Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** pull an arrowhead back to a chip's rim: b is the chip centre */
const dm701Aim = (a: [number, number], b: [number, number], pull = 19): [number, number] => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [b[0] - (pull * (b[0] - a[0])) / len, b[1] - (pull * (b[1] - a[1])) / len]
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm701Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** a lettered vertex chip, 30 × 30 */
const dm701Chip = (x: number, y: number, s: string, stroke: string, size = 14): string =>
  dm701Rect(x - 15, y - 15, 30, 30, 9, dm701c.white, 1, stroke, 2.2) +
  dm701Txt(x, y + 5.5, s, size, dm701c.ink, 'middle', '700')

/** a smaller chip for dense panels */
const dm701ChipS = (x: number, y: number, s: string, stroke: string, r = 12): string =>
  dm701Rect(x - r, y - r, 2 * r, 2 * r, 7, dm701c.white, 1, stroke, 2) +
  dm701Txt(x, y + 4, s, 11, dm701c.ink, 'middle', '700')

/* ------------------------------------------------------------------ */
/* the pinned register, as computed positions: root R; children A, B;   */
/* A's children C, D; B's children E, F — levels at dy apart           */
/* ------------------------------------------------------------------ */
const dm701RegPos = (ox: number, oy: number, dy: number, spread: number): Record<string, [number, number]> => ({
  R: [ox, oy],
  A: [ox - spread, oy + dy],
  B: [ox + spread, oy + dy],
  C: [ox - 1.5 * spread, oy + 2 * dy],
  D: [ox - 0.5 * spread, oy + 2 * dy],
  E: [ox + 0.5 * spread, oy + 2 * dy],
  F: [ox + 1.5 * spread, oy + 2 * dy],
})

const dm701RegEdges: Array<[string, string]> = [
  ['R', 'A'], ['R', 'B'], ['A', 'C'], ['A', 'D'], ['B', 'E'], ['B', 'F'],
]

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the pinned register drawn: the R..F tree with      */
/* levels marked, degrees labelled, the census and the handshake      */
/* audit 12 = 2 × 6 on the right                                       */
/* ------------------------------------------------------------------ */
const dm701F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm701Txt(380, 18, 'THE PINNED REGISTER — ROOT R, CHILDREN A AND B, LEAVES C TO F: 7 VERTICES, 6 EDGES', 12, dm701c.ink, 'middle', '700'))
  // left panel — the drawing
  parts.push(dm701Rect(26, 38, 430, 346, 10, dm701c.panel, 0.4, dm701c.sep, 1.6))
  parts.push(dm701Txt(241, 58, 'THE DRAWING — LEVELS MARKED, DEGREES LABELLED', 10, dm701c.tealInk, 'middle', '700'))
  const P = dm701RegPos(258, 122, 84, 82)
  parts.push(dm701Line(34, 164, 448, 164, dm701c.faint, 1.3, '5 5'))
  parts.push(dm701Line(34, 248, 448, 248, dm701c.faint, 1.3, '5 5'))
  parts.push(dm701Dot(31, 122, dm701c.teal, 2.5))
  parts.push(dm701Dot(31, 206, dm701c.teal, 2.5))
  parts.push(dm701Dot(31, 290, dm701c.teal, 2.5))
  parts.push(dm701Txt(36, 126, 'LEVEL 0', 8.5, dm701c.tealInk, 'start', '700'))
  parts.push(dm701Txt(36, 210, 'LEVEL 1', 8.5, dm701c.tealInk, 'start', '700'))
  parts.push(dm701Txt(36, 294, 'LEVEL 2', 8.5, dm701c.tealInk, 'start', '700'))
  for (const [u, v] of dm701RegEdges) {
    parts.push(dm701Line(P[u][0], P[u][1], P[v][0], P[v][1], dm701c.green, 3))
  }
  parts.push(dm701Badge(258, 88, 'THE ROOT — LEVEL 0', dm701c.white, dm701c.teal, dm701c.tealInk, 9))
  for (const k of ['R', 'A', 'B']) parts.push(dm701Chip(P[k][0], P[k][1], k, dm701c.amber))
  for (const k of ['C', 'D', 'E', 'F']) parts.push(dm701Chip(P[k][0], P[k][1], k, dm701c.green))
  parts.push(dm701Txt(206, 126, 'deg 2', 9, dm701c.amber, 'end', '700'))
  parts.push(dm701Txt(126, 210, 'deg 3', 9, dm701c.amber, 'end', '700'))
  parts.push(dm701Txt(390, 210, 'deg 3', 9, dm701c.amber, 'start', '700'))
  for (const k of ['C', 'D', 'E', 'F']) parts.push(dm701Txt(P[k][0], P[k][1] + 30, 'deg 1', 9, dm701c.green, 'middle', '700'))
  parts.push(dm701Arrow(424, 122, 424, 290, dm701c.orange, 2, '', true))
  parts.push(dm701Halo(424, 196, 'HEIGHT 2', 9.5, dm701c.orange, 'middle', '700'))
  parts.push(dm701Halo(424, 212, 'in edges', 8.5, dm701c.orange, 'middle', '700'))
  parts.push(dm701Txt(258, 372, 'levels 0, 1, 2 — the census 1, 2, 4', 9.5, dm701c.tealInk, 'middle', '700'))
  // right panel — the census as sets
  parts.push(dm701Rect(478, 38, 256, 346, 10, dm701c.white, 0.9, dm701c.sep, 1.6))
  parts.push(dm701Txt(606, 58, 'THE CENSUS, ENGINE-PINNED', 10.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(606, 84, 'V = {R, A, B, C, D, E, F}', 11.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(606, 102, '7 vertices', 9.5, dm701c.mid, 'middle'))
  parts.push(dm701Txt(606, 130, 'E = {RA, RB, AC, AD,', 11.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(606, 148, 'BE, BF}', 11.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(606, 166, '6 edges — the tree law E = V − 1', 9.5, dm701c.mid, 'middle'))
  parts.push(dm701Line(498, 182, 714, 182, dm701c.sep, 1.4))
  parts.push(dm701Txt(606, 202, 'THE DEGREE CENSUS', 10, dm701c.tealInk, 'middle', '700'))
  const row1: Array<[string, number, string]> = [['R 2', 534, dm701c.amber], ['A 3', 606, dm701c.amber], ['B 3', 678, dm701c.amber]]
  for (const [s, cx, col] of row1) {
    parts.push(dm701Rect(cx - 20, 214, 40, 26, 7, dm701c.panel, 1, col, 1.8))
    parts.push(dm701Txt(cx, 231, s, 10.5, dm701c.ink, 'middle', '700'))
  }
  const row2: Array<[string, number]> = [['C 1', 516], ['D 1', 576], ['E 1', 636], ['F 1', 696]]
  for (const [s, cx] of row2) {
    parts.push(dm701Rect(cx - 20, 248, 40, 26, 7, dm701c.panel, 1, dm701c.green, 1.6))
    parts.push(dm701Txt(cx, 265, s, 10.5, dm701c.ink, 'middle', '700'))
  }
  parts.push(dm701Txt(606, 298, 'sum 2 + 3 + 3 + 1 + 1 + 1 + 1 = 12', 10.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(606, 320, 'the handshake audit: 12 = 2 × 6 ✓', 10.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Badge(606, 354, 'CONNECTED + ACYCLIC — A TREE', dm701c.panel, dm701c.green, dm701c.green, 8.5))
  // census strip
  parts.push(dm701Rect(26, 396, 708, 46, 8, dm701c.panel2, 0.9, dm701c.amber, 1.8))
  parts.push(dm701Txt(380, 414, 'the register the whole lesson audits: root R at level 0, children A and B at level 1, the leaves C, D, E, F at level 2 — 7 vertices joined by 6 edges, E = V − 1', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(380, 432, 'the degree census: R 2, A 3, B 3 and the four leaves at degree 1 — the handshake audit 12 = 2 × 6 ran before the prose; the level census reads 1, 2, 4 and the height h = 2', 9.5, dm701c.tealInk, 'middle'))
  parts.push(dm701Txt(380, 460, 'read the graph first — connected (one component) and acyclic (no cycle anywhere): the rooted vocabulary arrives in section two', 10, dm701c.ink, 'middle'))
  return dm701Svg(760, 474, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the vocabulary panel: the register rooted at R,   */
/* arrows parent → child, every family relation named                 */
/* ------------------------------------------------------------------ */
const dm701F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm701Txt(380, 18, 'THE ROOTED VOCABULARY — EVERY RELATION NAMED ON THE REGISTER R TO F', 12.5, dm701c.ink, 'middle', '700'))
  // left panel — the rooted register
  parts.push(dm701Rect(26, 38, 430, 376, 10, dm701c.panel, 0.4, dm701c.sep, 1.6))
  parts.push(dm701Txt(241, 58, 'THE REGISTER, ROOTED AT R — ARROWS RUN PARENT TO CHILD', 10, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Rect(58, 70, 13, 13, 4, dm701c.panel2, 1, dm701c.amber, 1.8))
  parts.push(dm701Txt(78, 81, 'INTERNAL — OWNS CHILDREN', 8.5, dm701c.amber, 'start', '700'))
  parts.push(dm701Rect(240, 70, 13, 13, 4, dm701c.white, 1, dm701c.green, 1.8))
  parts.push(dm701Txt(260, 81, 'LEAF — OWNS NONE', 8.5, dm701c.green, 'start', '700'))
  const P = dm701RegPos(240, 140, 88, 92)
  for (const [u, v] of dm701RegEdges) {
    const [ex, ey] = dm701Aim(P[u], P[v], 19)
    parts.push(dm701Arrow(P[u][0], P[u][1], ex, ey, dm701c.teal, 2.2))
  }
  parts.push(dm701Badge(240, 102, 'R — THE ROOT, LEVEL 0', dm701c.white, dm701c.teal, dm701c.tealInk, 9))
  for (const k of ['R', 'A', 'B']) parts.push(dm701Chip(P[k][0], P[k][1], k, dm701c.amber))
  for (const k of ['C', 'D', 'E', 'F']) parts.push(dm701Chip(P[k][0], P[k][1], k, dm701c.green))
  parts.push(dm701Halo(146, 180, 'PARENT → CHILD', 9, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Halo(148, 266, 'A: PARENT OF C, D', 8.5, dm701c.amber, 'middle', '700'))
  parts.push(dm701Halo(332, 266, 'B: PARENT OF E, F', 8.5, dm701c.amber, 'middle', '700'))
  parts.push(dm701Txt(148, 350, 'SIBLINGS', 8.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(332, 350, 'SIBLINGS', 8.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(241, 380, 'the ANCESTORS of E: B then R — and E, F are the DESCENDANTS of B', 9.5, dm701c.tealInk, 'middle', '700'))
  // right panel — the census
  parts.push(dm701Rect(478, 38, 256, 376, 10, dm701c.white, 0.9, dm701c.sep, 1.6))
  parts.push(dm701Txt(606, 58, 'THE VOCABULARY CENSUS', 10.5, dm701c.tealInk, 'middle', '700'))
  const rows: string[] = [
    'root: R — the level-0 vertex',
    'parents: R of A, B · A of C, D · B of E, F',
    'children of A: C and D',
    'siblings: A with B · C with D · E with F',
    'ancestors of E: B, then R',
    'descendants of B: E and F',
    'leaves: C, D, E, F — no children',
    'internal: R, A, B — three',
    'level of D: 2 — two edges from R',
    'height: 2 — the deepest level',
  ]
  rows.forEach((s, i) => {
    const y = 88 + i * 30
    parts.push(dm701Rect(494, y - 12, 224, 24, 6, i % 2 === 0 ? dm701c.panel : dm701c.white, i % 2 === 0 ? 0.5 : 1, dm701c.sep, 1.2))
    parts.push(dm701Txt(606, y + 4, s, 9, dm701c.ink, 'middle', '700'))
  })
  parts.push(dm701Badge(606, 396, 'ONE ROOTING NAMES EVERY RELATION', dm701c.panel, dm701c.green, dm701c.green, 8))
  // census strip
  parts.push(dm701Rect(26, 426, 708, 44, 8, dm701c.panel2, 0.9, dm701c.amber, 1.8))
  parts.push(dm701Txt(380, 446, 'one drawing, every relation: the root R parents A and B; A parents C and D; B parents E and F — every arrow runs parent to child, and every vertex but the root is exactly one parent\u2019s child', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(380, 464, 'the census: siblings share a parent — A with B, C with D, E with F; the ancestors of E are B then R; R, A, B internal (three), C, D, E, F leaves (four); the level of D is 2, the height 2', 9.5, dm701c.tealInk, 'middle'))
  return dm701Svg(760, 486, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the four characterizations as a four-panel         */
/* witness; panel 4 highlights the unique path C–A–R–B–E              */
/* ------------------------------------------------------------------ */
const dm701F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm701Txt(380, 18, 'FOUR WAYS TO SAY TREE — ANY THREE BUY THE FOURTH, ALL CHECKED ON THE REGISTER', 12, dm701c.ink, 'middle', '700'))
  const mini = (cx: number, top: number, hiPath = false): string => {
    const p: Record<string, [number, number]> = {
      R: [cx, top], A: [cx - 36, top + 46], B: [cx + 36, top + 46],
      C: [cx - 54, top + 92], D: [cx - 18, top + 92], E: [cx + 18, top + 92], F: [cx + 54, top + 92],
    }
    let s = ''
    for (const [u, v] of dm701RegEdges) s += dm701Line(p[u][0], p[u][1], p[v][0], p[v][1], dm701c.green, 1.8)
    if (hiPath) {
      const hp: Array<[string, string]> = [['C', 'A'], ['A', 'R'], ['R', 'B'], ['B', 'E']]
      for (const [u, v] of hp) s += dm701Line(p[u][0], p[u][1], p[v][0], p[v][1], dm701c.orange, 3.4)
    }
    const hot: string[] = ['C', 'A', 'R', 'B', 'E']
    for (const k of ['R', 'A', 'B', 'C', 'D', 'E', 'F']) {
      s += dm701ChipS(p[k][0], p[k][1], k, hiPath && hot.includes(k) ? dm701c.orange : dm701c.tealInk)
    }
    return s
  }
  const panel = (
    x: number, t1: string, t2: string, draw: string,
    c1: string, c2: string, verdict: string, vColor: string,
  ): string =>
    dm701Rect(x, 40, 166, 302, 10, dm701c.panel, 0.45, dm701c.sep, 1.6) +
    dm701Txt(x + 83, 62, t1, 9.5, dm701c.tealInk, 'middle', '700') +
    dm701Txt(x + 83, 76, t2, 9, dm701c.tealInk, 'middle', '700') +
    draw +
    dm701Txt(x + 83, 240, c1, 9, dm701c.ink, 'middle', '700') +
    dm701Txt(x + 83, 258, c2, 9, dm701c.ink, 'middle', '700') +
    dm701Badge(x + 83, 296, verdict, dm701c.white, vColor, vColor, 8)
  parts.push(panel(26, '1 · CONNECTED + ACYCLIC', 'THE DEFINITION PAIR', mini(109, 106), '✓ one component', '✓ no cycle anywhere', 'A TREE BY DEFINITION', dm701c.green))
  parts.push(panel(206, '2 · CONNECTED + E = V − 1', 'ACYCLIC COMES FREE', mini(289, 106), '✓ one component', '✓ 6 = 7 − 1 edges', 'ACYCLIC IS FORCED', dm701c.amber))
  parts.push(panel(386, '3 · ACYCLIC + E = V − 1', 'CONNECTED COMES FREE', mini(469, 106), '✓ no cycle anywhere', '✓ 6 = 7 − 1 edges', 'CONNECTED IS FORCED', dm701c.amber))
  parts.push(panel(566, '4 · UNIQUE PATHS', 'THE ENGINE\u2019S OWN CHECK', mini(649, 106, true), 'C to E: C–A–R–B–E', 'the ONLY simple path', 'ALL THE REST FOLLOWS', dm701c.orange))
  // census strip
  parts.push(dm701Rect(26, 354, 708, 46, 8, dm701c.panel2, 0.9, dm701c.amber, 1.8))
  parts.push(dm701Txt(380, 374, 'the equivalence: a forest on V vertices with c components carries E = V − c — so acyclic with E = V − 1 forces c = 1 (panel 3), and a connected graph with a cycle could spare an edge, so E = V − 1 forbids cycles (panel 2)', 9, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(380, 392, 'the engine checked the register on all four before the prose: one component, no cycle, 6 = 7 − 1, and exactly one simple path from C to E — C-A-R-B-E; the full finite proof is the L6 ladder\u2019s summit', 9, dm701c.tealInk, 'middle'))
  return dm701Svg(760, 408, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the re-rooted register: the same 7 vertices and    */
/* 6 edges read from the new root C — the census reshuffled           */
/* ------------------------------------------------------------------ */
const dm701F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm701Txt(380, 18, 'THE SAME TREE, RE-ROOTED AT C — SAME GRAPH, A DIFFERENT TREE-WORLD', 12.5, dm701c.ink, 'middle', '700'))
  // left panel — rooted at R
  parts.push(dm701Rect(26, 38, 330, 380, 10, dm701c.panel, 0.4, dm701c.sep, 1.6))
  parts.push(dm701Txt(191, 58, 'ROOTED AT R — THE PINNED READING', 10, dm701c.tealInk, 'middle', '700'))
  const L = dm701RegPos(191, 130, 84, 78)
  for (const [u, v] of dm701RegEdges) parts.push(dm701Line(L[u][0], L[u][1], L[v][0], L[v][1], dm701c.green, 2.4))
  parts.push(dm701Badge(191, 96, 'THE ROOT: R', dm701c.white, dm701c.teal, dm701c.tealInk, 9))
  for (const k of ['R', 'A', 'B']) parts.push(dm701ChipS(L[k][0], L[k][1], k, dm701c.amber, 13))
  for (const k of ['C', 'D', 'E', 'F']) parts.push(dm701ChipS(L[k][0], L[k][1], k, dm701c.green, 13))
  parts.push(dm701Txt(191, 328, 'levels 0, 1, 2 — census 1, 2, 4', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(191, 348, 'internal R, A, B (3) · leaves C, D, E, F (4)', 9, dm701c.mid, 'middle'))
  parts.push(dm701Txt(191, 368, 'height 2 — the complete tree', 9.5, dm701c.ink, 'middle', '700'))
  // right panel — rooted at C
  parts.push(dm701Rect(376, 38, 358, 380, 10, dm701c.panel, 0.45, dm701c.sep, 1.6))
  parts.push(dm701Txt(555, 56, 'ROOTED AT C — THE SAME 7 VERTICES, THE SAME 6 EDGES', 9.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(555, 72, 'RE-READ PARENT → CHILD FROM THE NEW ROOT', 9, dm701c.tealInk, 'middle', '700'))
  const N: Record<string, [number, number]> = {
    C: [555, 118], A: [555, 172], R: [485, 226], D: [625, 226],
    B: [485, 282], E: [445, 338], F: [525, 338],
  }
  const NE: Array<[string, string]> = [['C', 'A'], ['A', 'R'], ['A', 'D'], ['R', 'B'], ['B', 'E'], ['B', 'F']]
  for (const [u, v] of NE) {
    const [ex, ey] = dm701Aim(N[u], N[v], 17)
    parts.push(dm701Arrow(N[u][0], N[u][1], ex, ey, dm701c.teal, 2.2))
  }
  parts.push(dm701Badge(555, 90, 'THE NEW ROOT: C', dm701c.white, dm701c.teal, dm701c.tealInk, 9))
  for (const k of ['C', 'A', 'R', 'B']) parts.push(dm701ChipS(N[k][0], N[k][1], k, dm701c.amber, 13))
  for (const k of ['D', 'E', 'F']) parts.push(dm701ChipS(N[k][0], N[k][1], k, dm701c.green, 13))
  parts.push(dm701Txt(555, 372, 'levels 0..4 — census 1, 1, 2, 1, 2', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(555, 392, 'internal C, A, R, B (4) · leaves D, E, F (3)', 9, dm701c.mid, 'middle'))
  parts.push(dm701Txt(555, 410, 'height 4 — was 2', 9.5, dm701c.ink, 'middle', '700'))
  // comparison strip
  parts.push(dm701Rect(26, 430, 708, 46, 8, dm701c.panel2, 0.9, dm701c.amber, 1.8))
  parts.push(dm701Txt(380, 450, 'the GRAPH never moved: the same 7 vertices and 6 edges — degrees still R 2, A 3, B 3 and the four leaves at 1, the handshake audit 12 = 2 × 6 unchanged', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(380, 468, 'the READING moved: rooted at C the level census becomes 1, 1, 2, 1, 2, the height climbs from 2 to 4, R drops to an internal vertex at level 2, and the leaf census shrinks to D, E, F — three', 9.5, dm701c.tealInk, 'middle'))
  parts.push(dm701Txt(380, 492, 'rooting is a choice of vantage point, not a new graph — the tree-world (levels, parents, the rooted census) is the reading, and the graph is the object', 10, dm701c.ink, 'middle'))
  return dm701Svg(760, 502, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the counting-law panel: the internal census        */
/* R, A, B and leaf census C..F, the two edge counts, the audit       */
/* 12 = 2 × 6                                                          */
/* ------------------------------------------------------------------ */
const dm701F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm701Txt(380, 18, 'THE COUNTING LAWS — i AND l CENSUSED, THE EDGES COUNTED TWICE, THE AUDIT RUN', 12, dm701c.ink, 'middle', '700'))
  // left panel — the censused register
  parts.push(dm701Rect(26, 38, 400, 372, 10, dm701c.panel, 0.4, dm701c.sep, 1.6))
  parts.push(dm701Txt(226, 58, 'THE INTERNAL AND LEAF CENSUS', 10, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(226, 76, 'AMBER INTERNAL — OWNS EXACTLY 2 CHILDREN', 8.5, dm701c.amber, 'middle', '700'))
  parts.push(dm701Txt(226, 92, 'GREEN LEAF — OWNS NONE', 8.5, dm701c.green, 'middle', '700'))
  const P = dm701RegPos(226, 128, 88, 84)
  for (const [u, v] of dm701RegEdges) parts.push(dm701Line(P[u][0], P[u][1], P[v][0], P[v][1], dm701c.green, 2.6))
  for (const k of ['R', 'A', 'B']) parts.push(dm701Chip(P[k][0], P[k][1], k, dm701c.amber))
  for (const k of ['C', 'D', 'E', 'F']) parts.push(dm701Chip(P[k][0], P[k][1], k, dm701c.green))
  parts.push(dm701Halo(272, 128, 'owns 2', 8.5, dm701c.amber, 'start', '700'))
  parts.push(dm701Halo(98, 216, 'owns 2', 8.5, dm701c.amber, 'end', '700'))
  parts.push(dm701Halo(354, 216, 'owns 2', 8.5, dm701c.amber, 'start', '700'))
  parts.push(dm701Txt(226, 344, 'internal i = 3: R, A, B — every one owns exactly 2 children', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(226, 364, 'leaves l = 4: C, D, E, F — none owns a child', 9.5, dm701c.ink, 'middle', '700'))
  // right panel — the law
  parts.push(dm701Rect(446, 38, 288, 372, 10, dm701c.white, 0.9, dm701c.sep, 1.6))
  parts.push(dm701Txt(590, 58, 'THE LAW, DERIVED TWICE-COUNTED', 10.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(590, 84, 'n = i + l: 7 = 3 + 4', 11, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 110, 'count the edges by CHILDREN', 9.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(590, 128, 'every vertex but the root is one child', 9, dm701c.mid, 'middle'))
  parts.push(dm701Txt(590, 148, 'E = n − 1 = 6', 11, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 176, 'count the edges by PARENTS', 9.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(590, 194, 'each internal vertex owns 2 children', 9, dm701c.mid, 'middle'))
  parts.push(dm701Txt(590, 214, 'E = 2i = 2 × 3 = 6', 11, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 242, 'equate the two counts: 2i = n − 1', 10.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 264, 'substitute n = i + l:', 9, dm701c.mid, 'middle'))
  parts.push(dm701Txt(590, 284, '2i = i + l − 1, so i = l − 1', 11, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 312, 'the m-ary lift: mi = n − 1', 10, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(590, 332, 'i = (n − 1)/m: (7 − 1)/2 = 3 ✓', 10.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Badge(590, 366, 'AUDIT: 2+3+3+1+1+1+1 = 12 = 2 × 6', dm701c.panel, dm701c.green, dm701c.green, 8.5))
  // census strip
  parts.push(dm701Rect(26, 424, 708, 46, 8, dm701c.panel2, 0.9, dm701c.amber, 1.8))
  parts.push(dm701Txt(380, 444, 'the two-edge-count proof: E = n − 1 (every vertex but the root is one parent\u2019s child) and E = 2i (every internal vertex owns exactly two children) — one pile of edges, two groupings, so 2i = n − 1', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(380, 462, 'substitute n = i + l and cancel: i = l − 1 — three internal vertices force exactly four leaves, the census 3 ⟹ 4 the engine pinned before the prose', 9.5, dm701c.tealInk, 'middle'))
  parts.push(dm701Txt(380, 488, 'the m-ary lift runs the same count: every internal owns m children, so mi = n − 1 and i = (n − 1)/m — the binary case m = 2 reads (7 − 1)/2 = 3 internal vertices', 10, dm701c.ink, 'middle'))
  return dm701Svg(760, 496, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the level census 1, 2, 4 against the powers-of-   */
/* two ceiling, and the extremal laws 2^h = 4, 2^(h+1) − 1 = 7        */
/* ------------------------------------------------------------------ */
const dm701F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm701Txt(380, 18, 'THE LEVEL CENSUS 1, 2, 4 — AND THE POWERS-OF-TWO CEILING, MET AT EVERY LEVEL', 12, dm701c.ink, 'middle', '700'))
  // left panel — the banded register
  parts.push(dm701Rect(26, 38, 420, 376, 10, dm701c.panel, 0.4, dm701c.sep, 1.6))
  parts.push(dm701Txt(236, 58, 'THE REGISTER, BANDED BY LEVEL', 10, dm701c.tealInk, 'middle', '700'))
  const P = dm701RegPos(270, 128, 88, 76)
  parts.push(dm701Line(34, 172, 436, 172, dm701c.faint, 1.3, '5 5'))
  parts.push(dm701Line(34, 256, 436, 256, dm701c.faint, 1.3, '5 5'))
  parts.push(dm701Txt(36, 132, 'LEVEL 0 · 1 vertex', 8.5, dm701c.tealInk, 'start', '700'))
  parts.push(dm701Txt(36, 216, 'LEVEL 1 · 2 vertices', 8.5, dm701c.tealInk, 'start', '700'))
  parts.push(dm701Txt(36, 300, 'LEVEL 2 · 4 vertices', 8.5, dm701c.tealInk, 'start', '700'))
  for (const [u, v] of dm701RegEdges) parts.push(dm701Line(P[u][0], P[u][1], P[v][0], P[v][1], dm701c.green, 2.6))
  for (const k of ['R', 'A', 'B', 'C', 'D', 'E', 'F']) parts.push(dm701Chip(P[k][0], P[k][1], k, dm701c.tealInk))
  parts.push(dm701Txt(270, 344, 'the census 1, 2, 4 — the powers of two', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(270, 364, 'every ceiling met: the complete tree', 9.5, dm701c.mid, 'middle'))
  // right panel — the ceiling
  parts.push(dm701Rect(470, 38, 264, 376, 10, dm701c.white, 0.9, dm701c.sep, 1.6))
  parts.push(dm701Txt(602, 58, 'THE CEILING, LEVEL BY LEVEL', 10.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(602, 84, 'level 0: 1 vertex — ceiling 2⁰ = 1 · MET', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(602, 108, 'level 1: 2 vertices — ceiling 2¹ = 2 · MET', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(602, 132, 'level 2: 4 vertices — ceiling 2² = 4 · MET', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Line(490, 152, 714, 152, dm701c.sep, 1.4))
  parts.push(dm701Txt(602, 174, 'THE EXTREMAL LAWS AT h = 2', 10, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(602, 200, 'leaves ≤ 2ʰ = 2² = 4 — MET', 10, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(602, 218, 'by C, D, E, F themselves', 9, dm701c.mid, 'middle'))
  parts.push(dm701Txt(602, 244, 'vertices ≤ 2ʰ⁺¹ − 1 = 7 — MET', 10, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(602, 262, 'the register IS the complete tree', 9, dm701c.mid, 'middle'))
  parts.push(dm701Txt(602, 288, 'height of the complete tree:', 9.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(602, 308, '⌈log2(n+1)⌉ − 1 = ⌈log2 8⌉ − 1 = 2', 10, dm701c.ink, 'middle', '700'))
  parts.push(dm701Badge(602, 344, 'EVERY CEILING WITNESSED AT ONCE', dm701c.panel, dm701c.green, dm701c.green, 8.5))
  parts.push(dm701Txt(602, 374, 'the level bound: level i carries at most mⁱ', 9, dm701c.mid, 'middle'))
  // census strip
  parts.push(dm701Rect(26, 424, 708, 46, 8, dm701c.panel2, 0.9, dm701c.amber, 1.8))
  parts.push(dm701Txt(380, 444, 'the level bound: level i of an m-ary tree carries at most m·m·…·m (i factors) vertices — the powers of two here — and the register MEETS every ceiling: 1, 2, 4', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(380, 462, 'the extremal census at height 2: at most 2² = 4 leaves and at most 2³ − 1 = 7 vertices — the register wears both maxima at once: four leaves, seven vertices', 9.5, dm701c.tealInk, 'middle'))
  parts.push(dm701Txt(380, 488, 'read backwards, the ceiling prices the height: n = 7 vertices need ⌈log2 8⌉ − 1 = 2 levels — exactly the height the register stands at', 10, dm701c.ink, 'middle'))
  return dm701Svg(760, 496, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — Cayley by exhaustion: the 3 labelled trees on 3    */
/* vertices drawn, the 16-on-4 census named, the formula stated       */
/* ------------------------------------------------------------------ */
const dm701F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm701Txt(380, 18, 'CAYLEY BY EXHAUSTION — 3 LABELLED TREES ON 3 VERTICES, 16 ON 4', 12.5, dm701c.ink, 'middle', '700'))
  // left panel — the exhaustion
  parts.push(dm701Rect(26, 38, 400, 368, 10, dm701c.panel, 0.45, dm701c.sep, 1.6))
  parts.push(dm701Txt(226, 58, 'THE EXHAUSTION ON 3 VERTICES', 10, dm701c.tealInk, 'middle', '700'))
  const trip = (cx: number, centre: string, l: string, r: string): string => {
    const cy = 140, ey = 208
    return dm701Line(cx, cy, cx - 46, ey, dm701c.green, 2.2) +
      dm701Line(cx, cy, cx + 46, ey, dm701c.green, 2.2) +
      dm701ChipS(cx, cy, centre, dm701c.amber, 13) +
      dm701ChipS(cx - 46, ey, l, dm701c.green, 13) +
      dm701ChipS(cx + 46, ey, r, dm701c.green, 13)
  }
  parts.push(trip(92, '1', '2', '3'))
  parts.push(trip(226, '2', '1', '3'))
  parts.push(trip(360, '3', '1', '2'))
  parts.push(dm701Txt(92, 248, 'centred on 1', 9, dm701c.mid, 'middle'))
  parts.push(dm701Txt(226, 248, 'centred on 2', 9, dm701c.mid, 'middle'))
  parts.push(dm701Txt(360, 248, 'centred on 3', 9, dm701c.mid, 'middle'))
  parts.push(dm701Txt(226, 284, '3 labelled trees = 3¹ ✓', 11, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(226, 308, 'unlabelled, all three are ONE shape — the path on 3', 9.5, dm701c.mid, 'middle'))
  parts.push(dm701Txt(226, 332, 'K₃ owns exactly these 3 as spanning trees', 9.5, dm701c.mid, 'middle'))
  parts.push(dm701Txt(226, 356, 'the engine enumerated them before the prose', 9, dm701c.mid, 'middle'))
  // right panel — the formula
  parts.push(dm701Rect(446, 38, 288, 368, 10, dm701c.white, 0.9, dm701c.sep, 1.6))
  parts.push(dm701Txt(590, 58, 'THE FORMULA, MET HONESTLY', 10.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(590, 82, 'labelled trees on n vertices:', 9.5, dm701c.mid, 'middle'))
  parts.push(dm701Txt(590, 104, 'nⁿ⁻² — CAYLEY\u2019S FORMULA', 12.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 132, 'n = 3: 3¹ = 3 ✓ the exhaustion', 10.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 156, 'n = 4: 4² = 16 ✓ the engine\u2019s census', 10.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Line(466, 176, 714, 176, dm701c.sep, 1.4))
  parts.push(dm701Txt(590, 198, 'the growth: 3, 16, 125, 1296, …', 10, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 224, 'the PROOF is named forward:', 9.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(590, 244, 'Combinatorics owns it — Pr\u00fcfer\u2019s', 9.5, dm701c.ink, 'middle'))
  parts.push(dm701Txt(590, 262, '1918 two-line encoding', 9.5, dm701c.ink, 'middle'))
  parts.push(dm701Txt(590, 290, 'the spanning-tree reading:', 9.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(590, 310, 'a labelled tree on n vertices', 9.5, dm701c.ink, 'middle'))
  parts.push(dm701Txt(590, 328, 'IS a spanning tree of Kₙ', 9.5, dm701c.ink, 'middle'))
  parts.push(dm701Badge(590, 362, 'COUNTED HERE, PROVED FORWARD', dm701c.panel, dm701c.green, dm701c.green, 8.5))
  // census strip
  parts.push(dm701Rect(26, 420, 708, 44, 8, dm701c.panel2, 0.9, dm701c.amber, 1.8))
  parts.push(dm701Txt(380, 440, 'why labelled matters: with the name-tags off, the three drawings on the left are one tree — the path on 3 vertices; with the tags on, the census reads 3 = 3¹, and it is the tags, not the shape, that do the counting', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(380, 458, 'the honest meeting: this lesson counts by exhaustion and states the law nⁿ⁻² — the bijection that proves it, Pr\u00fcfer\u2019s sequence encoding, belongs to the Combinatorics book: named forward, never re-taught', 9.5, dm701c.tealInk, 'middle'))
  return dm701Svg(760, 470, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the model census as a drawn table: family trees,  */
/* file systems, org charts, parse trees — one rooted shape           */
/* ------------------------------------------------------------------ */
const dm701F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm701Txt(380, 18, 'THE MODEL CENSUS — ONE ROOTED SHAPE, FOUR WORLDS, FOUR QUESTIONS', 12.5, dm701c.ink, 'middle', '700'))
  const cell = (x: number, y: number, w: number, h: number, fill: string, op: number): string =>
    dm701Rect(x, y, w, h, 0, fill, op, dm701c.sep, 1.2)
  // header row
  parts.push(cell(26, 40, 130, 32, dm701c.panel, 1))
  parts.push(cell(156, 40, 150, 32, dm701c.panel, 1))
  parts.push(cell(306, 40, 150, 32, dm701c.panel, 1))
  parts.push(cell(456, 40, 278, 32, dm701c.panel, 1))
  parts.push(dm701Txt(91, 61, 'THE MODEL', 10, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(231, 61, 'THE VERTICES', 10, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(381, 61, 'THE EDGES RUN', 10, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(595, 61, 'THE QUESTION IT ASKS', 10, dm701c.tealInk, 'middle', '700'))
  const row = (
    y: number, c1a: string, c1b: string, c2a: string, c2b: string, c3a: string, c3b: string, c4a: string, c4b: string, alt: boolean,
  ): void => {
    const fill = alt ? dm701c.white : dm701c.panel
    const op = alt ? 1 : 0.45
    parts.push(cell(26, y, 130, 62, fill, op))
    parts.push(cell(156, y, 150, 62, fill, op))
    parts.push(cell(306, y, 150, 62, fill, op))
    parts.push(cell(456, y, 278, 62, fill, op))
    parts.push(dm701Txt(91, y + 26, c1a, 9.5, dm701c.ink, 'middle', '700'))
    parts.push(dm701Txt(91, y + 46, c1b, 8.5, dm701c.mid, 'middle'))
    parts.push(dm701Txt(231, y + 26, c2a, 9.5, dm701c.ink, 'middle', '700'))
    parts.push(dm701Txt(231, y + 46, c2b, 8.5, dm701c.mid, 'middle'))
    parts.push(dm701Txt(381, y + 26, c3a, 9.5, dm701c.ink, 'middle', '700'))
    parts.push(dm701Txt(381, y + 46, c3b, 8.5, dm701c.mid, 'middle'))
    parts.push(dm701Txt(595, y + 26, c4a, 9.5, dm701c.ink, 'middle', '700'))
    parts.push(dm701Txt(595, y + 46, c4b, 8.5, dm701c.mid, 'middle'))
  }
  row(76, 'family tree', 'the genealogy register', 'people', 'every person a vertex', 'parent → child', 'the blood line, downward', 'who descends from whom?', 'the ancestry question', false)
  row(142, 'file system', 'folders and files', 'folders, files', 'every item a vertex', 'folder → item', 'containment, downward', 'where does a file live?', 'the path question', true)
  row(208, 'org chart', 'the company register', 'employees, teams', 'every role a vertex', 'manager → report', 'the reporting line', 'who reports to whom?', 'the chain of command', false)
  row(274, 'parse tree', 'the compiler register', 'tokens, symbols', 'every symbol a vertex', 'symbol → constituent', 'the grammar, downward', 'what structure does it carry?', 'the syntax question', true)
  // census strip
  parts.push(dm701Rect(26, 348, 708, 40, 8, dm701c.panel2, 0.9, dm701c.amber, 1.8))
  parts.push(dm701Txt(380, 366, 'four worlds, one shape: each names a ROOT — the ancestor, the root folder, the CEO, the start symbol — and reads the whole structure downward from it: one root, every other vertex exactly one parent\u2019s child', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(380, 384, 'the CS shelf lives here: file systems and parse trees are first-class data structures — Data Structures owns the implementations and Operating Systems the file systems: named, never re-taught', 9.5, dm701c.tealInk, 'middle'))
  return dm701Svg(760, 400, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the binary search tree on 5, 3, 8, 1, 4, 7, 9    */
/* with the search-4 walk 5 → 3 → 4 highlighted, the bound panel      */
/* ------------------------------------------------------------------ */
const dm701F9 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm701Txt(380, 18, 'THE BINARY SEARCH TREE — 5, 3, 8, 1, 4, 7, 9 — SEARCH 4 AT THREE COMPARISONS', 12, dm701c.ink, 'middle', '700'))
  // left panel — the BST register
  parts.push(dm701Rect(26, 38, 400, 372, 10, dm701c.panel, 0.4, dm701c.sep, 1.6))
  parts.push(dm701Txt(226, 58, 'THE PINNED BST REGISTER', 10, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(226, 76, 'LEFT SUBTREE SMALLER, RIGHT SUBTREE LARGER', 8.5, dm701c.tealInk, 'middle', '700'))
  const T: Record<string, [number, number]> = {
    '5': [226, 124], '3': [142, 204], '8': [310, 204],
    '1': [100, 284], '4': [184, 284], '7': [268, 284], '9': [352, 284],
  }
  const TE: Array<[string, string]> = [['5', '3'], ['5', '8'], ['3', '1'], ['3', '4'], ['8', '7'], ['8', '9']]
  for (const [u, v] of TE) parts.push(dm701Line(T[u][0], T[u][1], T[v][0], T[v][1], dm701c.green, 2.6))
  for (const [u, v] of [['5', '3'], ['3', '4']] as Array<[string, string]>) {
    parts.push(dm701Line(T[u][0], T[u][1], T[v][0], T[v][1], dm701c.orange, 3.6))
  }
  for (const k of ['1', '7', '9']) parts.push(dm701Chip(T[k][0], T[k][1], k, dm701c.tealInk))
  for (const k of ['5', '3', '4']) parts.push(dm701Chip(T[k][0], T[k][1], k, dm701c.orange))
  for (const k of ['8']) parts.push(dm701Chip(T[k][0], T[k][1], k, dm701c.tealInk))
  parts.push(dm701Halo(188, 124, '1st', 9, dm701c.orange, 'end', '700'))
  parts.push(dm701Halo(104, 204, '2nd', 9, dm701c.orange, 'end', '700'))
  parts.push(dm701Halo(146, 284, '3rd', 9, dm701c.orange, 'end', '700'))
  parts.push(dm701Txt(226, 330, 'the walk: 5 → 3 → 4', 10.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(226, 348, '4 &lt; 5 go left · 4 &gt; 3 go right · found', 9, dm701c.mid, 'middle'))
  parts.push(dm701Txt(226, 368, 'each comparison halves the world: 7 → 3 → 1', 9, dm701c.mid, 'middle'))
  // right panel — the bound
  parts.push(dm701Rect(446, 38, 288, 372, 10, dm701c.white, 0.9, dm701c.sep, 1.6))
  parts.push(dm701Txt(590, 58, 'THE SEARCH BOUND', 10.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(590, 82, '7 keys · height 2 · complete', 10, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 108, 'every search walks one', 9.5, dm701c.mid, 'middle'))
  parts.push(dm701Txt(590, 126, 'root-to-leaf path —', 9.5, dm701c.mid, 'middle'))
  parts.push(dm701Txt(590, 148, 'at most h + 1 = 3 comparisons', 10.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 176, 'the ceiling: ⌈log2 8⌉ = 3', 11, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 204, 'search 4: 5 → 3 → 4 — found', 10.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Line(466, 224, 714, 224, dm701c.sep, 1.4))
  parts.push(dm701Txt(590, 246, 'the SAME 7-vertex complete shape', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 264, 'as the R..F register — relabelled', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 292, 'inorder reads the keys sorted —', 9.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(590, 310, 'lesson 7.2 owns the traversals', 9.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Badge(590, 344, 'LOGARITHMIC SEARCH — THE DOORSTEP', dm701c.panel, dm701c.green, dm701c.green, 8.5))
  parts.push(dm701Txt(590, 374, 'Data Structures owns the craft', 9, dm701c.mid, 'middle'))
  // census strip
  parts.push(dm701Rect(26, 424, 708, 46, 8, dm701c.panel2, 0.9, dm701c.amber, 1.8))
  parts.push(dm701Txt(380, 444, 'the doorstep idea: keep every left subtree smaller and every right subtree larger, and each comparison sends the search down a single path — binary search on a sorted array, wearing a tree', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(380, 462, 'the bound, engine-pinned: a complete tree on 7 keys has height 2, so no search exceeds 3 comparisons — the ceiling ⌈log2 8⌉ = 3 that binary search on 7 sorted items pays', 9.5, dm701c.tealInk, 'middle'))
  parts.push(dm701Txt(380, 488, 'the register is the R..F tree relabelled: 7 vertices, 6 edges, E = V − 1 — the same complete shape carrying sorted keys; the traversals that read it are lesson 7.2\u2019s own', 10, dm701c.ink, 'middle'))
  return dm701Svg(760, 496, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the full-binary law on a new register:        */
/* internal P, Q, T; leaves S, U, Y, Z — full but NOT complete         */
/* ------------------------------------------------------------------ */
const dm701S1 = (): string => {
  const parts: string[] = []
  parts.push(dm701Txt(380, 16, 'S1 — THE FULL-BINARY LAW ON A NEW REGISTER: P, Q, T INTERNAL, FOUR LEAVES', 12, dm701c.ink, 'middle', '700'))
  // left panel — the new tree
  parts.push(dm701Rect(26, 34, 400, 272, 10, dm701c.panel, 0.45, dm701c.sep, 1.6))
  parts.push(dm701Txt(226, 54, 'A NEW FULL BINARY TREE — NOT COMPLETE', 10, dm701c.tealInk, 'middle', '700'))
  const N: Record<string, [number, number]> = {
    P: [226, 106], Q: [166, 158], S: [286, 158],
    T: [136, 210], U: [196, 210], Y: [116, 262], Z: [166, 262],
  }
  const NE: Array<[string, string]> = [['P', 'Q'], ['P', 'S'], ['Q', 'T'], ['Q', 'U'], ['T', 'Y'], ['T', 'Z']]
  for (const [u, v] of NE) parts.push(dm701Line(N[u][0], N[u][1], N[v][0], N[v][1], dm701c.green, 2.2))
  for (const k of ['P', 'Q', 'T']) parts.push(dm701ChipS(N[k][0], N[k][1], k, dm701c.amber, 13))
  for (const k of ['S', 'U', 'Y', 'Z']) parts.push(dm701ChipS(N[k][0], N[k][1], k, dm701c.green, 13))
  parts.push(dm701Txt(226, 292, 'height 3 · census 1, 2, 2, 2 · not complete', 9, dm701c.mid, 'middle'))
  // right panel — the audit
  parts.push(dm701Rect(446, 34, 288, 272, 10, dm701c.white, 0.9, dm701c.sep, 1.6))
  parts.push(dm701Txt(590, 54, 'THE AUDIT', 10.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(590, 80, 'i = 3 (P, Q, T) · l = 4 (S, U, Y, Z)', 10, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 104, 'n = i + l = 7 · E = 6', 10, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 130, 'by parents: E = 2i = 2 × 3 = 6', 10, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 154, 'by children: E = n − 1 = 7 − 1 = 6', 10, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 182, 'the law: i = l − 1 — 3 = 4 − 1 ✓', 10.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 208, 'leaves 4 below the ceiling 2³ = 8', 9.5, dm701c.mid, 'middle'))
  parts.push(dm701Txt(590, 230, 'the law does not need completeness', 9, dm701c.mid, 'middle'))
  parts.push(dm701Badge(590, 262, 'TWO COUNTS, ONE EDGE SET — THEY AGREE', dm701c.panel, dm701c.green, dm701c.green, 8))
  // census strip
  parts.push(dm701Rect(26, 318, 708, 30, 8, dm701c.panel2, 0.9, dm701c.amber, 1.8))
  parts.push(dm701Txt(380, 338, 'the law never needed completeness: any full binary tree counts its edges once by parents (2i) and once by children (n − 1), and the two counts agree — so i = l − 1 holds on every full binary tree, complete or not', 9.5, dm701c.ink, 'middle', '700'))
  return dm701Svg(760, 352, 'The full-binary law audited on a new register: internal P, Q, T and leaves S, U, Y, Z, the two edge counts agreeing at six', 'Left panel: a full binary tree — P at the top, Q and S at level one, T and U at level two, Y and Z at level three; the internal vertices P, Q and T are amber, the leaves S, U, Y and Z green, with the note height three, census one, two, two, two, not complete. Right panel: the audit — three internal and four leaves, n equals seven with six edges, edges by parents two times three equals six, edges by children seven minus one equals six, the law i equals l minus one reading three equals four minus one, and four leaves under the ceiling eight. A strip states that the law holds on every full binary tree.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — all four characterizations checked on the     */
/* new 6-vertex path P6                                                */
/* ------------------------------------------------------------------ */
const dm701S2 = (): string => {
  const parts: string[] = []
  parts.push(dm701Txt(380, 16, 'S2 — ALL FOUR CHARACTERIZATIONS ON THE NEW 6-VERTEX PATH P6', 12, dm701c.ink, 'middle', '700'))
  // left panel — the path
  parts.push(dm701Rect(26, 34, 400, 252, 10, dm701c.panel, 0.45, dm701c.sep, 1.6))
  parts.push(dm701Txt(226, 54, 'THE NEW REGISTER — THE PATH ON SIX', 10, dm701c.tealInk, 'middle', '700'))
  for (let i = 0; i < 5; i++) {
    parts.push(dm701Line(66 + i * 60, 140, 126 + i * 60, 140, dm701c.green, 2.4))
  }
  for (let i = 0; i < 6; i++) {
    parts.push(dm701ChipS(66 + i * 60, 140, String(i + 1), dm701c.tealInk, 13))
  }
  parts.push(dm701Txt(226, 192, '1–2–3–4–5–6: 6 vertices, 5 edges', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(226, 214, 'E = V − 1: 5 = 6 − 1 ✓', 10, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(226, 240, 'a tree wearing its simplest shape', 9, dm701c.mid, 'middle'))
  // right panel — the checks
  parts.push(dm701Rect(446, 34, 288, 252, 10, dm701c.white, 0.9, dm701c.sep, 1.6))
  parts.push(dm701Txt(590, 54, 'THE FOUR CHECKS', 10.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(590, 78, '✓ connected — one component', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 100, '✓ acyclic — no cycle to walk', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 122, '✓ E = V − 1 — 5 = 6 − 1', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 146, '✓ unique paths — 1 to 6 runs', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 164, '1–2–3–4–5–6, and it is the only one', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Badge(590, 202, 'A TREE, CERTIFIED FOUR WAYS', dm701c.panel, dm701c.green, dm701c.green, 8.5))
  parts.push(dm701Txt(590, 230, 'any three would have sufficed', 9, dm701c.mid, 'middle'))
  // census strip
  parts.push(dm701Rect(26, 300, 708, 30, 8, dm701c.panel2, 0.9, dm701c.amber, 1.8))
  parts.push(dm701Txt(380, 320, 'the equivalence at work: each pair certified P6 a tree without mentioning the other two — any three of the four characterizations imply the fourth, and the L6 ladder proves it on the finite case', 9.5, dm701c.ink, 'middle', '700'))
  return dm701Svg(760, 340, 'All four characterizations checked on the six-vertex path: connected, acyclic, five edges on six vertices, and the unique path from one to six', 'Left panel: six chips labelled one to six in a horizontal row joined left to right by green edges — the path P6 — with the note six vertices, five edges, and E equals V minus one reading five equals six minus one. Right panel: the four checks — connected with one component, acyclic with no cycle to walk, E equals V minus one, and unique paths with the one-to-six route one through six the only one. A strip states that any three of the four would have certified the tree.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the binary-search walk on the 7-item register */
/* searching for 9: 5 → 8 → 9, found at the ceiling ⌈log2 8⌉ = 3      */
/* ------------------------------------------------------------------ */
const dm701S3 = (): string => {
  const parts: string[] = []
  parts.push(dm701Txt(380, 16, 'S3 — THE BINARY-SEARCH WALK ON THE 7-ITEM REGISTER: SEARCH 9', 12, dm701c.ink, 'middle', '700'))
  // left panel — the BST with the walk
  parts.push(dm701Rect(26, 34, 400, 252, 10, dm701c.panel, 0.45, dm701c.sep, 1.6))
  parts.push(dm701Txt(226, 54, 'THE COMPLETE BST ON SEVEN KEYS', 10, dm701c.tealInk, 'middle', '700'))
  const T: Record<string, [number, number]> = {
    '5': [226, 100], '3': [152, 158], '8': [300, 158],
    '1': [116, 216], '4': [188, 216], '7': [264, 216], '9': [336, 216],
  }
  const TE: Array<[string, string]> = [['5', '3'], ['5', '8'], ['3', '1'], ['3', '4'], ['8', '7'], ['8', '9']]
  for (const [u, v] of TE) parts.push(dm701Line(T[u][0], T[u][1], T[v][0], T[v][1], dm701c.green, 2.2))
  for (const [u, v] of [['5', '8'], ['8', '9']] as Array<[string, string]>) {
    parts.push(dm701Line(T[u][0], T[u][1], T[v][0], T[v][1], dm701c.orange, 3.4))
  }
  for (const k of ['3', '1', '4', '7']) parts.push(dm701ChipS(T[k][0], T[k][1], k, dm701c.tealInk, 13))
  for (const k of ['5', '8', '9']) parts.push(dm701ChipS(T[k][0], T[k][1], k, dm701c.orange, 13))
  parts.push(dm701Txt(226, 250, 'the walk: 5 → 8 → 9', 10, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(226, 268, '9 > 5 right · 9 > 8 right · found', 9, dm701c.mid, 'middle'))
  // right panel — the count
  parts.push(dm701Rect(446, 34, 288, 252, 10, dm701c.white, 0.9, dm701c.sep, 1.6))
  parts.push(dm701Txt(590, 54, 'THE WALK, COUNTED', 10.5, dm701c.tealInk, 'middle', '700'))
  parts.push(dm701Txt(590, 78, 'compare with 5: 9 > 5, go right', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 100, 'compare with 8: 9 > 8, go right', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 122, 'compare with 9: FOUND', 9.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 150, '3 comparisons — the ceiling', 10.5, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(590, 174, '⌈log2 8⌉ = 3 for 7 keys', 10, dm701c.ink, 'middle', '700'))
  parts.push(dm701Badge(590, 212, 'FOUND AT THE CEILING OF THE BOUND', dm701c.panel, dm701c.green, dm701c.green, 8))
  // census strip
  parts.push(dm701Rect(26, 300, 708, 30, 8, dm701c.panel2, 0.9, dm701c.amber, 1.8))
  parts.push(dm701Txt(380, 320, 'the worst case is honest: the complete tree on 7 keys has height 2, so every search — found or absent — costs at most 3 comparisons: the logarithmic doorstep, engine-pinned as ⌈log2 8⌉ = 3', 9.5, dm701c.ink, 'middle', '700'))
  return dm701Svg(760, 340, 'The binary-search walk for nine on the seven-key register: five then eight then nine, found at the third comparison', 'Left panel: the complete binary search tree on the keys five, three, eight, one, four, seven, nine — five at the root, three and eight at level one, one, four, seven and nine at level two — with the walk from five to eight to nine traced in orange through the orange-stroked chips. Right panel: the walk counted — compare with five, go right; compare with eight, go right; compare with nine, found — three comparisons, the ceiling log two of eight equals three. A strip states the worst case: no search on seven keys pays more than three comparisons.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 7.1 — rooted and binary trees           */
/* ------------------------------------------------------------------ */
export const lessonDm701: Lesson = {
  id: 'dm-rooted-and-binary-trees',
  number: '7.1',
  title: 'Rooted and Binary Trees',
  concepts: [
    'the tree — connected and acyclic',
    'root, parent, child, ancestor, descendant, level, height',
    'the m-ary and binary trees',
    'the full and complete registers',
    'the counting laws — leaves, levels, i and l',
    "Cayley's $n^{n-2}$ named forward",
  ],
  objectives: [
    'Define the tree twice — connected and acyclic — and verify all four characterizations on the pinned register of 7 vertices and 6 edges, reading the unique-path guarantee through the engine\u2019s own C-to-E walk.',
    'Build the rooted vocabulary — root, parent, child, ancestor, descendant, sibling, leaf, internal vertex, level, height — naming every relation on the register\u2019s vertices R through F, then re-root the same graph at C and re-read the whole census.',
    'State and prove the m-ary counting laws — $n = i + l$, the full-binary law $i = l - 1$ by the two-edge-count argument, the full m-ary law $i = (n - 1)/m$ — auditing each on the register\u2019s census 3 and 4.',
    'Apply the level and extremal bounds — level $i$ carries at most $m^i$ vertices, a binary tree of height $h$ at most $2^h$ leaves and $2^{h+1} - 1$ vertices — reading the register as the complete witness with census 1, 2, 4.',
    'Meet Cayley\u2019s formula $n^{n-2}$ honestly — 3 labelled trees on three vertices, 16 on four, by exhaustion — and name the proof forward to Combinatorics, where Pr\u00fcfer\u2019s correspondence owns it.',
    'Introduce the binary search tree through the 5, 3, 8, 1, 4, 7, 9 register — search 4 at 5 → 3 → 4, three comparisons against the ⌈log2 8⌉ = 3 ceiling — placing Data Structures, the heap, the trie and the B-tree as named owners.',
  ],
  prerequisites: ['dm-graphs-and-their-vocabulary', 'dm-connectivity-euler-and-hamilton'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The seventh chapter opens the mathematics of the tree — the sparsest connected shape a graph can wear, and the doorstep on which computer science keeps its data. Chapter 6 taught the graph whole: the vocabulary of vertices and edges, the matrices and the lists that store it, the walks and the paths that cross it. This chapter isolates the shape that does the most work with the least: connected, because every vertex must reach every other; acyclic, because no edge may be spare. The double demand is so tight that it pins the edge count outright — a tree on $n$ vertices carries exactly $n - 1$ edges — and from that one law a whole census grows: internal vertices and leaves, levels and heights, the powers-of-two ceilings that make binary search logarithmic. The chapter also carries the book\u2019s positioning contract, stated once and honoured throughout: Prim\u2019s and Kruskal\u2019s algorithms are owned jointly with Operations Research and are met at 7.3; Cayley\u2019s counting formula $n^{n-2}$ is named forward to Combinatorics, which owns its proof; and the implementation craft — the search trees, the heaps, the tries — belongs to Data Structures, named here, never re-taught.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine before a word of this prose existed. First, the tree defined twice — connected and acyclic — on the pinned register: root $R$; children $A$ and $B$; $A$\u2019s children $C$ and $D$; $B$\u2019s children $E$ and $F$: 7 vertices, 6 edges, $E = V - 1$. Second, the rooting: the vocabulary — parent, child, ancestor, descendant, level, height — built on that register, then the same graph re-rooted at $C$ to watch the whole census reshuffle. Third, the m-ary world and its laws, proved where honest: $n = i + l$ with $7 = 3 + 4$; the full-binary law $i = l - 1$, three internal vertices forcing exactly four leaves; the full m-ary law $i = (n - 1)/m$ reading $(7 - 1)/2 = 3$; and the extremal laws — level census 1, 2, 4, at most $2^h = 4$ leaves, at most $2^{h+1} - 1 = 7$ vertices, the height floor $\\lceil \\log_2(n+1) \\rceil - 1 = 2$. Fourth, Cayley\u2019s formula met honestly: 3 labelled trees on three vertices, 16 on four, the proof named forward to Combinatorics. Fifth, the CS doorstep: the binary search tree on the keys 5, 3, 8, 1, 4, 7, 9, searched for 4 along the walk 5 → 3 → 4 in three comparisons, against the ceiling $\\lceil \\log_2 8 \\rceil = 3$. Sixth, the exam shape and the chapter arc.',
    },
    /* -------------------------------------------------------------- */
    /* 1. THE TREE, DEFINED TWICE                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Tree, Defined Twice' },
    {
      kind: 'para',
      text: 'Begin with the demand, because the definition is its answer. A connected graph must let every vertex reach every other, and that demand has a price: a connected graph on $n$ vertices carries at least $n - 1$ edges, because a graph built up from one vertex can annex at most one new vertex per new edge, and $n - 1$ annexations are needed to absorb all $n$. A graph that contains a cycle can always spare an edge: delete one edge of any cycle and every walk that used it reroutes around the cycle\u2019s other side, so connectivity survives the deletion. Put the two facts together and the minimal connected graphs — the ones in which no edge is spare — are exactly the connected graphs with no cycle at all. That is the first definition of a tree, the one every register in this chapter wears.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Tree (defined twice)',
      text: 'A TREE is a graph that is CONNECTED — exactly one component, every vertex reaching every other — and ACYCLIC — containing no cycle anywhere. Thus a tree on $n$ vertices carries exactly $n - 1$ edges: connectivity demands at least $n - 1$ and acyclicity refuses more, so the count is pinned from both sides at once. The register: $V = \\{R, A, B, C, D, E, F\\}$ and $E = \\{RA, RB, AC, AD, BE, BF\\}$ — 7 vertices, 6 edges, $E = V - 1$ — and every edge is load-bearing: delete any one of the six and the graph splits into two components.',
    },
    {
      kind: 'para',
      text: 'Pin the register slowly, because the whole lesson audits it and every number was engine-checked before the prose. Seven vertices, lettered $R$, $A$, $B$, $C$, $D$, $E$, $F$. Six edges: $RA$ and $RB$ from $R$; $AC$ and $AD$ from $A$; $BE$ and $BF$ from $B$. Read the graph audits cold. Connected: from any vertex the walk runs upward to $R$ — $C$ to $A$ to $R$ — and $R$ reaches everyone, so there is one component. Acyclic: with 6 edges on 7 vertices there is nothing left over to close a cycle, and a slow check confirms no closed walk anywhere. The degrees: $R$ touches $RA$ and $RB$, so $\\deg(R) = 2$; $A$ touches $RA$, $AC$, $AD$, so $\\deg(A) = 3$; $B$ touches $RB$, $BE$, $BF$, so $\\deg(B) = 3$; and the four vertices $C$, $D$, $E$, $F$ each touch exactly one edge — degree 1. The handshake lemma audits the census: $2 + 3 + 3 + 1 + 1 + 1 + 1 = 12 = 2 \\times 6$. Figure F1 draws the register with its levels marked and its degrees labelled — the object every later section re-reads.',
    },
    {
      kind: 'example',
      title: 'Illustration — the register audited cold',
      steps: [
        'Take the register: $V = \\{R, A, B, C, D, E, F\\}$, $E = \\{RA, RB, AC, AD, BE, BF\\}$ — seven vertices, six edges.',
        'Check connected: every vertex walks to $R$ — C via A, D via A, E via B, F via B — so the graph is one component.',
        'Check acyclic: six edges on seven vertices leave nothing to close a cycle with; the slow walk finds no closed path.',
        'Now, the degrees: R touches RA, RB — 2; A touches RA, AC, AD — 3; B touches RB, BE, BF — 3; C, D, E, F each touch one edge — degree 1.',
        'Hence the audits: degree sum $2 + 3 + 3 + 1 + 1 + 1 + 1 = 12 = 2 \\times 6$, and $E = V - 1$ reads $6 = 7 - 1$ — a tree, certified.',
      ],
      answer: 'The register is a tree: connected, acyclic, $E = V - 1 = 6$ on 7 vertices; degrees R 2, A 3, B 3, and C, D, E, F at 1; the handshake audit 12 = 2 × 6.',
    },
    {
      kind: 'figure',
      caption: 'The pinned register drawn: the root R at level 0, its children A and B at level 1, and the leaves C, D, E, F at level 2 — 7 vertices joined by 6 edges, E = V − 1, the level census 1, 2, 4, the height h = 2. Right — the census as sets: V = {R, A, B, C, D, E, F}, E = {RA, RB, AC, AD, BE, BF}; the degree census R 2, A 3, B 3 and the four leaves at 1; the handshake audit 12 = 2 × 6. The register the whole lesson audits, engine-pinned before the prose.',
      svg: dm701F1(
        'The pinned register: root R with children A and B, leaves C to F — 7 vertices, 6 edges, degrees labelled at every vertex',
        'Left panel: a tree drawing with three level bands. Level zero carries R in an amber chip with degree label deg 2; level one carries A and B in amber chips, each labelled deg 3; level two carries C, D, E and F in green chips, each labelled deg 1. Faint dashed lines separate the levels, a vertical orange arrow on the right marks the height 2 in edges, and a badge above R reads the root at level zero. Right panel: the census — the vertex set R through F, the edge set RA, RB, AC, AD, BE, BF, the tree law E equals V minus one, degree chips R 2, A 3, B 3, C 1, D 1, E 1, F 1, the sum twelve and the handshake audit twelve equals two times six. A strip beneath summarises the census.',
      ),
    },
    {
      kind: 'para',
      text: 'The definition pair is honest but expensive to check: connectedness means exploring the whole graph, and acyclicity means hunting for cycles that may not exist. The subject\u2019s first theorem about trees repairs this, and it is the reason the section is called defined twice. Four properties are in play — connected, acyclic, the edge count $E = V - 1$, and the unique-path guarantee — and the theorem says that for finite graphs, any three of them buy the fourth. So a tree can be certified from whichever pair is cheapest: the edge count is a one-line audit, and on a graph already known connected it settles tree-hood outright. The fourth reading — between every pair of vertices runs exactly one simple path — is the one computer science leans on hardest, and the engine checked it on the register before this prose existed: from $C$ to $E$ the one simple path runs C-A-R-B-E, and the enumeration of alternatives found none.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The four characterizations of a tree',
      text: 'For a finite graph $G$, the following are equivalent — any three imply the fourth. (1) $G$ is CONNECTED and ACYCLIC (the definition pair). (2) $G$ is CONNECTED and carries $E = V - 1$ edges. (3) $G$ is ACYCLIC and carries $E = V - 1$ edges. (4) Between every pair of vertices of $G$ runs EXACTLY ONE simple path. Thus tree-hood may be certified by whichever pair is cheapest to check — the edge count is a one-line audit once connectivity is known — and reading (4) is the guarantee the search trees of section five stand on. On the register: one component, no cycle, $6 = 7 - 1$, and from $C$ to $E$ the one simple path is C-A-R-B-E.',
    },
    {
      kind: 'derivation',
      title: 'The equivalence, sketched on the finite case',
      statement: 'Claim: for finite graphs, any three of the four characterizations imply the fourth. The argument rests on one lemma about forests — acyclic graphs — and then turns the crank four times; the L6 exercise at the ladder\u2019s summit owns the case analysis in full.',
      steps: [
        {
          label: 'The forest lemma',
          formula: 'E = V - c \\quad \\text{for a forest with } c \\text{ components}',
          explanation: 'Induction on the edge count. With no edges the graph is $V$ isolated vertices: $c = V$ and $E = 0 = V - V$. Adding an edge to a forest either joins two components — $c$ drops by one, $E$ rises by one, the balance $E = V - c$ survives — or lands both ends in one component, which would close a cycle and leave the forest world. So every forest carries exactly $V - c$ edges.',
        },
        {
          label: 'Definition pair buys the edge law',
          formula: 'c = 1: \\quad E = V - 1',
          explanation: 'A tree is a forest with one component; the lemma reads the edge count off at once. On the register: $6 = 7 - 1$, the count the engine pinned before the prose.',
        },
        {
          label: 'Connected + E = V − 1 buys acyclic',
          formula: '\\text{a cycle} \\Rightarrow \\text{a spare edge} \\Rightarrow E > V - 1',
          explanation: 'Suppose a connected graph with $E = V - 1$ contained a cycle. Deleting one edge of that cycle leaves it connected — walks reroute around the cycle\u2019s other side — so the survivor is still connected and must still carry at least $V - 1$ edges by the connectivity floor. But the deletion left it with only $V - 2$: contradiction.',
        },
        {
          label: 'Acyclic + E = V − 1 buys connected',
          formula: 'E = V - c, \\;\\; E = V - 1 \\;\\Rightarrow\\; c = 1',
          explanation: 'Acyclic means forest, so the lemma gives $E = V - c$; with $E = V - 1$ the component count is forced to $c = 1$. A seven-vertex acyclic graph with six edges cannot sit in two pieces.',
        },
        {
          label: 'Unique paths buys everything',
          formula: '\\text{two paths} \\Rightarrow \\text{a cycle}; \\quad \\text{no path} \\Rightarrow \\text{not connected}',
          explanation: 'If two different simple paths joined the same pair, walking out along one and back along the other would close a cycle — so uniqueness forbids cycles. If some pair had no path between them, the graph would be disconnected — so existence forbids disconnection. Unique paths forces connected + acyclic, and then step two delivers $E = V - 1$ for free.',
        },
      ],
      result: 'Hence any three of the four characterize the finite tree. The engine ran the register through all four before the prose: connected ✓, acyclic ✓, $6 = 7 - 1$ ✓, and exactly one simple path from $C$ to $E$ — C-A-R-B-E.',
    },
    {
      kind: 'figure',
      caption: 'The four characterizations as a four-panel witness. Panel 1 — connected + acyclic, the definition pair. Panel 2 — connected + E = V − 1: the register reads 6 = 7 − 1, and acyclic is forced. Panel 3 — acyclic + E = V − 1: connected is forced. Panel 4 — unique paths: from C to E the one simple path runs C–A–R–B–E, highlighted — the engine enumerated the alternatives and found none. Any three of the four buy the fourth; the L6 ladder owns the full proof.',
      svg: dm701F3(
        'The four characterizations of a tree as four panels, each audited on the pinned register, with the unique C to E path highlighted',
        'Four panels in a row. Panel one: the small register with the caption connected plus acyclic — one component, no cycle, a tree by definition. Panel two: connected plus E equals V minus one — one component, six equals seven minus one, acyclic is forced. Panel three: acyclic plus E equals V minus one — no cycle, six equals seven minus one, connected is forced. Panel four: unique paths — the register with the path from C up to A, up to R, down to B and down to E traced in orange through orange-stroked chips, captioned the only simple path. A strip beneath sketches the equivalence via the forest lemma.',
      ),
    },
    {
      kind: 'para',
      text: 'Drop the connectivity demand and keep acyclicity, and the object widens honestly. A FOREST is an acyclic graph — any number of components, each one a tree, and the forest lemma already priced it: $E = V - c$ edges on $V$ vertices with $c$ components. The register demonstrates the price on demand. Delete the edge $RA$ and the graph falls into two components — $\\{A, C, D\\}$ and $\\{R, B, E, F\\}$ — with 7 vertices, 5 edges and $c = 2$: the lemma reads $5 = 7 - 2$ exactly. A tree is a forest with $c = 1$, a forest is a disjoint union of trees, and the two vocabularies are one vocabulary read at different resolutions — the exam register likes to ask for the edge count of a forest with $k$ components, and the lemma answers at once: $V - k$.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Forest',
      text: 'A FOREST is an acyclic graph — a disjoint union of trees, one per component. Thus a forest on $V$ vertices with $c$ components carries exactly $E = V - c$ edges: each edge annexes at most one component into another, and the tree is precisely the $c = 1$ case with $E = V - 1$. Delete $RA$ from the register and the result is a forest — 7 vertices, 5 edges, two components, $\\{A, C, D\\}$ and $\\{R, B, E, F\\}$ — with $5 = 7 - 2$ as the lemma demands. Every component of a forest is a tree; every tree is a one-component forest.',
    },
    {
      kind: 'para',
      text: 'Now choose a root, because almost every world that uses trees reads them from one distinguished vertex — the ancestor in a family tree, the root folder in a file system, the CEO on the org chart, the start symbol in a grammar. Rooting the register at $R$ turns every edge into a directed relation: the unique path from any vertex up to $R$ names, for every vertex other than the root, exactly one vertex directly above it. The family vocabulary tumbles out of that one choice, and Figure F2 draws it whole: $R$ parents $A$ and $B$; $A$ parents $C$ and $D$; $B$ parents $E$ and $F$; and the three sibling pairs are exactly the three parent-groups — $A$ with $B$, $C$ with $D$, $E$ with $F$.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Rooted tree, parent, child, sibling',
      text: 'A ROOTED TREE is a tree with one distinguished vertex, the ROOT. Once the root is chosen, every vertex $v$ other than the root is the CHILD of exactly one vertex — the next vertex on the unique path from $v$ up to the root — and that vertex is the PARENT of $v$; two vertices sharing a parent are SIBLINGS. Thus on the register rooted at $R$: the parent of $C$ is $A$; the children of $A$ are $C$ and $D$; the children of $B$ are $E$ and $F$; and the sibling pairs are $A$ with $B$, $C$ with $D$, and $E$ with $F$. Every vertex but the root is exactly one parent\u2019s child — the rooted reading of $E = V - 1$.',
    },
    {
      kind: 'figure',
      caption: 'The vocabulary panel: the register rooted at R with every arrow running parent to child. R parents A and B; A parents C and D; B parents E and F. Right — the census of relations: the sibling pairs A with B, C with D, E with F; the ancestors of E: B then R; the descendants of B: E and F; R, A, B internal (amber), C, D, E, F leaves (green); the level of D is 2, the height 2. Rooting names every relation in one drawing.',
      svg: dm701F2(
        'The rooted vocabulary: the register with parent-to-child arrows and every family relation named',
        'Left panel: the register rooted at R, teal arrows running parent to child along all six edges; R wears a root badge, a legend distinguishes amber internal chips from green leaf chips, and labels name the parent relations and the sibling pairs, with a bottom line naming the ancestors of E as B then R and E, F as the descendants of B. Right panel: the vocabulary census — ten rows reading root, parents, children, siblings, ancestors, descendants, leaves, internal vertices, the level of D and the height. A strip beneath summarises the reading.',
      ),
    },
    {
      kind: 'para',
      text: 'Climb further up the family and the last four words arrive together. A vertex is an ANCESTOR of another when it lies somewhere on that other\u2019s upward path to the root — the root is an ancestor of everyone — and the relation runs backward as DESCENDANT. On the register: the ancestors of $D$ are $A$ then $R$; the ancestors of $E$ are $B$ then $R$; the descendants of $A$ are $C$ and $D$; the descendants of $R$ are all six other vertices. A LEAF is a vertex with no children — the register\u2019s leaf census is $C$, $D$, $E$, $F$, four leaves — and an INTERNAL VERTEX is a vertex with at least one child — the internal census is $R$, $A$, $B$, three internal vertices. The two censuses partition the vertex set, which is the first counting law of section three: $n = i + l$, here $7 = 3 + 4$.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Ancestor, descendant, leaf, internal vertex',
      text: 'A vertex $u$ is an ANCESTOR of $v$ when $u$ lies on the unique path from $v$ up to the root — so the root is an ancestor of every other vertex — and $v$ is then a DESCENDANT of $u$. A LEAF is a vertex with no children; an INTERNAL VERTEX is a vertex with at least one child. Thus on the register rooted at R: the ancestors of $D$ are $A$ then $R$; the descendants of $B$ are $E$ and $F$; the leaf census is C, D, E, F — four leaves; the internal census is R, A, B — three internal vertices; and the partition reads $n = i + l$: $7 = 3 + 4$.',
    },
    {
      kind: 'para',
      text: 'The final two measurements are vertical, and they carry the conventions the whole chapter prices. The LEVEL of a vertex is the number of edges on the unique path from the root down to it — $R$ sits at level 0, $A$ and $B$ at level 1, and the four leaves $C$, $D$, $E$, $F$ at level 2, so the level census reads 1, 2, 4, three rows of the powers of two. The HEIGHT of the rooted tree is the deepest level any vertex reaches — $h = 2$ here — and the convention matters: height is counted in EDGES, not in rows of vertices, so the register\u2019s three rows of vertices make height 2, not 3. Every bound in section three is stated on the edge count, and every off-by-one distractor on the exam register lives exactly on that seam.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Level and height',
      text: 'The LEVEL of a vertex $v$ in a rooted tree is the length — in edges — of the unique path from the root to $v$; the root sits at level 0. The HEIGHT $h$ of the tree is the maximum level over all vertices. Thus the register stands at height $h = 2$: levels 0, 1 and 2, carrying the census 1, 2, 4 — one root, two children, four leaves, the powers of two. Counted in rows of vertices the depth would read 3; the house and the engine count EDGES, the convention every level bound and every search bound of this chapter uses — and the convention the exam register\u2019s off-by-one distractors attack.',
    },
    {
      kind: 'table',
      caption: 'The four characterizations, audited on the register — read the table as the exam register will: given the cheapest pair you hold, produce the certification. Any three of the four rows\u2019 properties buy the fourth; the unique-path row is the one the CS doorstep stands on.',
      head: ['the pair you hold', 'what it certifies', 'the register\u2019s audit'],
      rows: [
        ['connected + acyclic', 'a tree — the definition pair', 'one component, no cycle: 7 vertices, 6 edges ✓'],
        ['connected + $E = V - 1$', 'a tree — acyclic is forced', 'one component, $6 = 7 - 1$ ✓'],
        ['acyclic + $E = V - 1$', 'a tree — connected is forced', 'no cycle, $6 = 7 - 1$ ✓'],
        ['unique simple paths', 'a tree — and all three above', '$C$ to $E$: C-A-R-B-E, the only one ✓'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three traps on the tree register',
      text: '(1) $E = V - 1$ ALONE CERTIFIES NOTHING. A square plus a dangling path — 4 vertices, 4 edges, plus a 3-vertex path — makes 7 vertices and 6 edges with a cycle present and two components: the count holds, the tree does not. The count always needs a partner, connected or acyclic. (2) HEIGHT IS COUNTED IN EDGES. The register\u2019s height is 2, not 3: the level census 1, 2, 4 spans levels 0, 1 and 2, and the height is the deepest LEVEL, not the number of levels. (3) LEAF IS A ROOTED WORD. A leaf is a vertex with NO CHILDREN — not automatically a degree-1 vertex of the graph. On this register the two censuses happen to agree, but re-rooting moves the one without moving the other, and section two shows the register re-rooted at $C$ losing a leaf while keeping every edge.',
    },
    /* -------------------------------------------------------------- */
    /* 2. ROOTED TREES AND THEIR READING                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Rooted Trees and Their Reading' },
    {
      kind: 'para',
      text: 'Rooting is a choice, and the choice changes the object you measure — that is the whole point of this section. The graph underneath never moves: seven vertices, six edges, the same degrees and the same handshake audit whatever you do. But the rooted world — levels, heights, parents, even the leaf census — depends entirely on which vertex is named the root, and a different root produces a different tree-world from the same tree. The register shows it in one move. Root it at $R$ and the reading is the pinned one: levels 0, 1, 2, census 1, 2, 4, height 2, internal $R$, $A$, $B$ (three), leaves $C$, $D$, $E$, $F$ (four). Now root the SAME graph at $C$ — Figure F4 draws both readings side by side — and take the census again from scratch.',
    },
    {
      kind: 'figure',
      caption: 'The same tree, re-rooted at C. Left — the pinned reading: root R, levels 0, 1, 2, census 1, 2, 4, internal R, A, B (three), leaves C, D, E, F (four), height 2. Right — the same 7 vertices and 6 edges re-read from C: levels 0 to 4, census 1, 1, 2, 1, 2, internal C, A, R, B (four), leaves D, E, F (three), height 4. The graph never moved; the tree-world did — rooting is a reading, not a redraw.',
      svg: dm701F4(
        'The same tree re-rooted at C: the pinned reading on the left, the re-rooted census on the right, one graph underneath',
        'Left panel: the register rooted at R — R in an amber chip at the top with A and B below it and the four leaves C, D, E, F at the bottom; the census reads levels zero to two, census one, two, four, internal R, A, B — three, leaves C, D, E, F — four, height two, the complete tree. Right panel: the same seven vertices and six edges re-drawn from the new root C — C at the top, A below it, R and D at level two, B at level three, E and F at level four, with teal arrows running parent to child; the census reads levels zero to four, census one, one, two, one, two, internal C, A, R, B — four, leaves D, E, F — three, height four, was two. A strip beneath states that the graph never moved while the reading did.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the reshuffle out loud, because every number in it teaches something. Rooted at $C$: the unique path from any vertex up to the new root defines the new parents — $C$\u2019s child is $A$; $A$\u2019s children are $R$ and $D$; $R$\u2019s child is $B$; $B$\u2019s children are $E$ and $F$. The levels rebuild: $C$ at 0, $A$ at 1, $R$ and $D$ at 2, $B$ at 3, $E$ and $F$ at 4 — the level census becomes 1, 1, 2, 1, 2, and the height climbs from 2 to 4, because the deepest root-to-leaf path now runs the four edges of C-A-R-B-E. The internal census grows to four — $C$, $A$, $R$, $B$ — and the leaf census shrinks to three — $D$, $E$, $F$ — because $C$, a leaf under $R$\u2019s reading, now owns a child while keeping its graph degree of 1. And through all of it the graph audits never moved: degrees still $R$ 2, $A$ 3, $B$ 3 and $C$, $D$, $E$, $F$ at 1; the handshake audit still 12 = 2 × 6. Rooting is a choice of vantage point, not a new graph.',
    },
    {
      kind: 'table',
      caption: 'The re-rooting census, side by side — read it as the warn made arithmetic: every rooted column reshuffled, every graph-theoretic row fixed. The level census, the height, the internal census and the leaf census are properties of the READING; the vertex count, the edge count and the degrees are properties of the OBJECT.',
      head: ['the census', 'rooted at R', 'rooted at C'],
      rows: [
        ['levels', '0, 1, 2', '0, 1, 2, 3, 4'],
        ['level census', '1, 2, 4', '1, 1, 2, 1, 2'],
        ['height', '2', '4'],
        ['internal vertices', 'R, A, B — three', 'C, A, R, B — four'],
        ['leaves', 'C, D, E, F — four', 'D, E, F — three'],
        ['the graph beneath', '7 vertices, 6 edges — fixed', 'the same 7, the same 6'],
      ],
    },
    {
      kind: 'para',
      text: 'There is a second way to build a rooted tree, and it is the way programs actually build them. The RECURSIVE DEFINITION runs: a single vertex is a rooted tree, all by itself; and joining a new root by edges to the roots of one or more existing rooted trees makes a new rooted tree, whose children are those roots. The register builds itself under this rule from the bottom up: $C$, $D$, $E$ and $F$ are single-vertex trees; joining $A$ to the roots $C$ and $D$ makes the subtree at $A$; joining $B$ to the roots $E$ and $F$ makes the subtree at $B$; joining $R$ to the two new roots makes the whole register. The recursive definition is why trees are the data structure recursion fits like a glove — a function that handles a tree handles one root and then calls itself on each subtree, with the base case written into the definition itself.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The recursive definition, and the subtree',
      text: 'RECURSIVE DEFINITION OF A ROOTED TREE. BASIS: a single vertex is a rooted tree, itself the root, of height 0. RECURSION: a new root joined by edges to the roots of finitely many existing rooted trees is a rooted tree, and those roots are its children. The SUBTREE rooted at a vertex $v$ is the tree consisting of $v$ and all its descendants, with the edges between them. Thus on the register: the subtree at $A$ is the three-vertex tree on $\\{A, C, D\\}$ (edges AC, AD); the subtree at $B$ is the tree on $\\{B, E, F\\}$ (edges BE, BF); the subtree at a leaf is the single vertex alone; and the whole register is the subtree at $R$. Every subtree of a tree is a tree — the recursive definition\u2019s whole point.',
    },
    {
      kind: 'para',
      text: 'One more structural reading, because chapter 5 already owns it and this chapter inherits it. Define a relation on the vertices: $u \\preceq v$ exactly when $u$ is a descendant of $v$ or $u = v$ — descendant-or-self. It is reflexive by the or-equal clause; antisymmetric because a vertex cannot be a proper descendant of its own descendant (each vertex lies strictly above the next on one path); transitive because descendants of descendants are descendants. So $\\preceq$ is a PARTIAL ORDER — the ancestor order of the tree — and the tree is the order\u2019s own diagram: drawn root-at-top it is the Hasse diagram of $\\preceq$ with the page flipped, the root as the maximum element, the leaves as the minimal elements, and the chains as the root-to-leaf paths. The chapter 5 register — partial orders, their representations as relations and digraphs (5.3–5.4) — is where that theory lives; this chapter only claims the inheritance. The same reading gives the directed acyclic view: point every edge parent-to-child and the tree becomes a DAG — the shape 5.4 drew for every order — in which reachability is the ancestor order.',
    },
    {
      kind: 'para',
      text: 'Now the census of worlds, because the rooted tree is the most modelled shape in this book. Four registers, each naming its root and reading downward: the FAMILY TREE — people as vertices, parent-to-child edges, and the ancestry question, who descends from whom; the FILE SYSTEM — folders and files as vertices, containment edges running folder-to-item, and the path question, where a file lives; the ORG CHART — roles as vertices, manager-to-report edges, and the reporting question, who answers to whom; and the PARSE TREE — grammar symbols and words as vertices, symbol-to-constituent edges, and the syntax question, what structure a sentence carries. Figure F8 draws the census as one table; every later structure of this chapter is one of these four rows wearing a course number.',
    },
    {
      kind: 'table',
      caption: 'The model census — four worlds, one rooted shape. Read each row as the two model decisions — what a vertex is, what an edge means — followed by the question the world asks; the tree-world vocabulary of section one answers all four questions in the same breath.',
      head: ['the model', 'vertices are …', 'edges run …', 'the question it asks'],
      rows: [
        ['family tree', 'people', 'parent → child, the blood line', 'who descends from whom? — the ancestry question'],
        ['file system', 'folders, files', 'folder → item, containment', 'where does a file live? — the path question'],
        ['org chart', 'employees, teams', 'manager → report', 'who reports to whom? — the chain of command'],
        ['parse tree', 'tokens, grammar symbols', 'symbol → constituent', 'what structure does it carry? — the syntax question'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The model census as one drawn table: four worlds, four roots, four questions. The family tree — people and blood lines, the ancestry question. The file system — folders, files and containment, the path question. The org chart — roles and reporting lines, the chain of command. The parse tree — grammar symbols and constituents, the syntax question. One rooted shape; the CS shelf the standing customer.',
      svg: dm701F8(
        'The model census: family trees, file systems, org charts and parse trees as one drawn table of four rooted worlds',
        'A drawn table with four columns — the model, the vertices, the edges run, the question it asks — and four rows: family tree, people, parent to child the blood line downward, who descends from whom, the ancestry question; file system, folders and files, folder to item containment, where does a file live, the path question; org chart, employees and teams, manager to report, who reports to whom, the chain of command; parse tree, tokens and symbols, symbol to constituent, what structure does it carry, the syntax question. A strip beneath names the root of each world and the CS shelf as the standing customer.',
      ),
    },
    {
      kind: 'para',
      text: 'Walk the rows once, slowly, because each one prices a word from section one. The family tree: the ancestors of a vertex are exactly the people on its upward path — the same ancestor relation the register wears, and the reason the vocabulary is family vocabulary at all. The file system: a file\u2019s location is its ancestor chain written out in order — the path /home/z/report.txt is a root-to-node walk in a tree whose internal vertices are folders and whose leaves are mostly files. The org chart: the reporting line from any employee to the CEO is the unique path to the root — characterization four at salaries\u2019 scale. The parse tree: the start symbol at the root, the sentence\u2019s words at the leaves, and the grammar\u2019s rules as the edges — the compiler\u2019s first pass, and the doorstep Theory of Computation stands on. One honest note: real file systems allow a folder to appear in two places — a shortcut, a mount — and that shared-subfolder register is a DAG, not a tree; the tree is the first model, the DAG the honest second, and chapter 5\u2019s DAG reading is the bridge between them.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The CS shelf is the standing customer',
      text: 'Name the buyers honestly, per the no-duplication contract. DATA STRUCTURES owns the implementation craft — the tree as an abstract data type, the pointers that wire parent to child, the search-tree machinery section five stands on. OPERATING SYSTEMS owns the file system — the directory tree the path question walks, and the process tree every OS keeps. COMPILERS own the parse tree — the grammar\u2019s own register. THEORY OF COMPUTATION owns the deeper syntax ground the parse tree is the doorstep of. This book teaches the mathematics those shelves consume — the vocabulary, the counting laws, the bounds; they teach the engineering. Cross-referenced by name, never re-taught: the standing law of the whole library.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE m-ARY WORLD AND ITS LAWS                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The m-ary World and Its Laws' },
    {
      kind: 'para',
      text: 'Bound the number of children and the tree acquires arithmetic — that is the whole mechanism of this section. An $m$-ARY tree is a rooted tree in which every internal vertex owns at most $m$ children; the BINARY tree is the $m = 2$ case, and its two child-slots are ordered as the LEFT child and the RIGHT child — the order matters to every search tree of section five. Two further registers tighten the family. A FULL $m$-ary tree is one in which every internal vertex owns exactly $m$ children — no internal vertex spares a slot. A COMPLETE $m$-ary tree is full with every leaf at the same level — the perfectly balanced extreme. The pinned register is all three at once: $R$ owns $A$ and $B$, $A$ owns $C$ and $D$, $B$ owns $E$ and $F$ — every internal vertex exactly two children, so binary and full; and the leaves $C$, $D$, $E$, $F$ all sit at level 2, so complete as well.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'm-ary, full, complete — the registers',
      text: 'A rooted tree is $m$-ARY when every internal vertex has at most $m$ children; it is BINARY when $m = 2$, the two children ordered as LEFT and RIGHT. It is FULL $m$-ary when every internal vertex has exactly $m$ children — no spares — and COMPLETE when it is full and every leaf stands at the same level. Thus the pinned register is full binary (R owns A and B; A owns C and D; B owns E and F — every internal vertex exactly two children) and complete (levels 0, 1, 2 carrying the census 1, 2, 4, all four leaves at level 2): the extremal witness every law of this section is stated against. The full register without completeness appears in the solution figure S1 — a left-heavy vine, full but lopsided.',
    },
    {
      kind: 'para',
      text: 'Now the census, and the laws it obeys. On the register: the internal vertices are $R$, $A$, $B$ — three internal vertices, $i = 3$; the leaves are $C$, $D$, $E$, $F$ — four leaves, $l = 4$; and the two censuses partition the seven vertices, which is the first law: $n = i + l$, read $7 = 3 + 4$. The second law is the surprise every course quotes: in a full binary tree the leaves outnumber the internal vertices by EXACTLY ONE — $i = l - 1$, read $3 = 4 - 1$ — so three internal vertices force exactly four leaves, the census 3 ⟹ 4 the engine pinned. The third law generalises to the m-ary world: a full $m$-ary tree on $n$ vertices owns $i = (n - 1)/m$ internal vertices, which for the binary register reads $(7 - 1)/2 = 3$. The theorem box states all three; the derivation proves the middle one by the cleanest argument in the chapter — count the edges twice.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The counting laws',
      text: 'For any rooted tree with $i$ internal vertices, $l$ leaves and $n$ vertices: $n = i + l$. For a FULL $m$-ary tree: $n = mi + 1$, so $i = (n - 1)/m$ and $l = (m - 1)i + 1$. For a full BINARY tree the leaf law simplifies to $i = l - 1$: the leaves outnumber the internal vertices by exactly one. Thus on the register: $7 = 3 + 4$; $i = (7 - 1)/2 = 3$; and $3 = 4 - 1$ — three internal vertices force exactly four leaves. The full-binary law is proved below by the two-edge-count; the m-ary law is the same count with $m$ in place of 2, and the L6 ladder owns both proofs in full.',
    },
    {
      kind: 'derivation',
      title: 'The full-binary law by the two-edge-count',
      statement: 'Claim: every full binary tree satisfies $i = l - 1$ — and more generally every full $m$-ary tree satisfies $mi = n - 1$. The proof counts one pile of edges in two groupings, the same double-counting craft that proved the handshake lemma in chapter 6.',
      steps: [
        {
          label: 'Count the edges by children',
          formula: 'E = n - 1',
          explanation: 'Every vertex except the root is the child of exactly one parent — the rooted reading of the tree law — so pairing each non-root vertex with the edge above it uses every edge exactly once. One pile of $n - 1$ edges, grouped by their lower endpoint. On the register: $6 = 7 - 1$.',
        },
        {
          label: 'Count the edges by parents',
          formula: 'E = 2i',
          explanation: 'Every edge runs from an internal vertex down to one of its children, and fullness says every internal vertex owns exactly two children. Grouping the same pile by its upper endpoint gives $2$ edges per internal vertex: $E = 2i$. On the register: $2 \\times 3 = 6$.',
        },
        {
          label: 'Equate and substitute',
          formula: '2i = n - 1 = i + l - 1 \\;\\Rightarrow\\; i = l - 1',
          explanation: 'One pile of edges, two groupings — they must agree: $2i = n - 1$. Substitute $n = i + l$ and cancel one $i$ from each side: $i = l - 1$. The internal vertices are outnumbered by the leaves by exactly one, whatever the shape. On the register: $2 \\times 3 = 6$ and $3 = 4 - 1$.',
        },
        {
          label: 'Lift to m',
          formula: 'mi = n - 1, \\quad i = (n - 1)/m',
          explanation: 'Run the same count on a full $m$-ary tree: each internal vertex owns $m$ children, so the parent grouping reads $E = mi$, and equating with $E = n - 1$ gives $mi = n - 1$. The binary case is $m = 2$: $(7 - 1)/2 = 3$ internal vertices on the register, the census the engine pinned.',
        },
        {
          label: 'Audit by the handshake',
          formula: '2 + 3 + 3 + 1 + 1 + 1 + 1 = 12 = 2 \\times 6',
          explanation: 'The chapter 6 lemma certifies the whole census at once: the degrees R 2, A 3, B 3 and the four leaves at 1 sum to 12, exactly twice the 6 edges. Every counting law of this section lives inside that audit.',
        },
      ],
      result: 'Hence the full-binary law $i = l - 1$ — the register\u2019s 3 ⟹ 4 — and the full m-ary law $i = (n - 1)/m$ — the register\u2019s $(7 - 1)/2 = 3$ — both by one pile of edges counted twice.',
    },
    {
      kind: 'figure',
      caption: 'The counting-law panel. Left — the internal census R, A, B (amber, each owning exactly two children) and the leaf census C, D, E, F (green, owning none). Right — the law derived twice-counted: edges by children E = n − 1 = 6, edges by parents E = 2i = 2 × 3 = 6; equate and substitute n = i + l: i = l − 1, the register\u2019s 3 = 4 − 1; the m-ary lift i = (n − 1)/m = (7 − 1)/2 = 3; the handshake audit 12 = 2 × 6 beneath.',
      svg: dm701F5(
        'The counting laws: the internal and leaf census drawn, the two edge counts equated, the audit run',
        'Left panel: the register with the internal vertices R, A and B in amber chips each annotated owns two, and the leaves C, D, E, F in green chips; the census notes read internal i equals three, every one owning exactly two children, and leaves l equals four, none owning a child. Right panel: the derivation in six lines — n equals i plus l reading seven equals three plus four; count the edges by children, every vertex but the root is one child, E equals n minus one equals six; count the edges by parents, each internal owns two children, E equals two i equals two times three equals six; equate the two counts; substitute n equals i plus l so two i equals i plus l minus one, hence i equals l minus one; the m-ary lift mi equals n minus one and i equals n minus one over m reading seven minus one over two equals three; and the audit badge two plus three plus three plus one plus one plus one plus one equals twelve equals two times six. A strip beneath walks the two-edge-count proof.',
      ),
    },
    {
      kind: 'para',
      text: 'Run the arithmetic both directions, because the exam register runs it both directions. Forwards: a full 3-ary tree with $i = 10$ internal vertices owns $n = mi + 1 = 31$ vertices and $l = (m - 1)i + 1 = 21$ leaves. Backwards: a full 3-ary tree with $n = 31$ vertices must own $i = (n - 1)/m = 10$ internal vertices — and here is a test worth pricing: if $n - 1$ is not divisible by $m$, no full $m$-ary tree on $n$ vertices exists at all. A full binary tree on 8 vertices is impossible outright, because $(8 - 1)/2 = 3.5$ is not a whole number — full binary trees always carry an odd number of vertices, since $n = 2i + 1$. The divisibility check costs three seconds and kills a whole family of forged options before any shape is drawn.',
    },
    {
      kind: 'para',
      text: 'The second family of laws is vertical, and it is proved by induction — honestly, in two lines. LEVEL BOUND: in an $m$-ary tree, level $i$ carries at most $m^i$ vertices. The base is level 0, which carries the root alone — $1 = m^0$. The step: each of the at most $m^i$ vertices at level $i$ owns at most $m$ children, so level $i + 1$ carries at most $m \\cdot m^i = m^{i+1}$. On the register the census reads 1, 2, 4 — and the register MEETS the binary ceiling at every level: $1 = 2^0$, $2 = 2^1$, $4 = 2^2$, with nothing spared and nothing wanted. Meeting every ceiling is precisely what it means to be complete, which is why the register is the extremal witness for every bound this section states.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The level bound',
      text: 'In an $m$-ary tree, level $i$ carries at most $m^i$ vertices. Proof by induction on $i$: level 0 carries the root alone, $m^0 = 1$; and each of the at-most-$m^i$ vertices at level $i$ owns at most $m$ children, so level $i + 1$ carries at most $m^{i+1}$. Thus a binary tree carries at most 1, 2, 4, $\\ldots$ vertices down its levels — the powers of two — and the register\u2019s census 1, 2, 4 meets the ceiling at every level: the complete register, the bound\u2019s own witness.',
    },
    {
      kind: 'example',
      title: 'Illustration — the level census and the ceiling',
      steps: [
        'Take the register\u2019s levels: level 0 carries R alone — census 1; level 1 carries A and B — census 2; level 2 carries C, D, E, F — census 4.',
        'Check the level bound: $1 \\leq 2^0$, $2 \\leq 2^1$, $4 \\leq 2^2$ — every ceiling MET, nothing spared.',
        'Now, the extremal laws at $h = 2$: leaves at most $2^h = 2^2 = 4$ — the register carries exactly 4; vertices at most $2^{h+1} - 1 = 2^3 - 1 = 7$ — the register carries exactly 7.',
        'Hence the register IS the complete binary tree of height 2 — every bound met with equality — and the height check closes the loop: $\\lceil \\log_2(n+1) \\rceil - 1 = \\lceil \\log_2 8 \\rceil - 1 = 3 - 1 = 2 = h$.',
      ],
      answer: 'Level census 1, 2, 4 with every ceiling 2 to the i met; leaves 4 = 2², vertices 7 = 2³ − 1, height check ⌈log2 8⌉ − 1 = 2 — the register is the complete binary tree, the extremal witness for every bound.',
    },
    {
      kind: 'figure',
      caption: 'The level census with the powers-of-two ceiling. Left — the register banded by level: level 0 carries 1 vertex, level 1 carries 2, level 2 carries 4 — the census 1, 2, 4. Right — the ceiling met at every level (2⁰ = 1, 2¹ = 2, 2² = 4, all MET), the extremal laws at h = 2: at most 2² = 4 leaves and 2³ − 1 = 7 vertices — both witnessed by the register — and the height check ⌈log2(n+1)⌉ − 1 = ⌈log2 8⌉ − 1 = 2. The register IS the complete tree.',
      svg: dm701F6(
        'The level census 1, 2, 4 against the powers-of-two ceiling, met at every level, with the extremal laws at height two',
        'Left panel: the register banded by faint dashed lines into three levels, each labelled at the left — level zero one vertex, level one two vertices, level two four vertices — with the census note reading the census one, two, four, the powers of two, and every ceiling met, the complete tree. Right panel: the ceiling level by level — level zero one vertex against ceiling two to the zero equals one, met; level one two against two, met; level two four against four, met — then the extremal laws at h equals two: leaves at most two squared equals four, met by C, D, E, F themselves; vertices at most two cubed minus one equals seven, met — the register IS the complete tree; and the height of the complete tree, ceiling of log two of n plus one, minus one, equals ceiling log two eight minus one equals two. A badge reads every ceiling witnessed at once, with the note that level i carries at most m to the i.',
      ),
    },
    {
      kind: 'para',
      text: 'The extremal laws follow, and they are the section\u2019s payload. LEAVES: an $m$-ary tree of height $h$ carries at most $m^h$ leaves — embed the tree inside the complete tree of the same height and each leaf of the small tree covers at least one leaf of the complete one, with the covers disjoint. VERTICES: summing the level ceilings, an $m$-ary tree of height $h$ carries at most $1 + m + m^2 + \\cdots + m^h = \\frac{m^{h+1} - 1}{m - 1}$ vertices — the binary reading $2^{h+1} - 1$. At $h = 2$ the binary ceilings read 4 leaves and 7 vertices, and the register wears both maxima at once: it is the complete tree, the witness the engine itself named. Read backwards, the ceilings become floors on the height: $n$ vertices force $h \\geq \\lceil \\log_2(n+1) \\rceil - 1$ in the binary world — for $n = 7$, $\\lceil \\log_2 8 \\rceil - 1 = 2$, exactly the height the register stands at — and the general m-ary family reads $h \\geq \\lceil \\log_m(n(m-1)+1) \\rceil - 1$, the engine\u2019s own statement. The leaf reading is the same arithmetic one storey down: $l$ leaves force $h \\geq \\lceil \\log_m l \\rceil$.',
    },
    {
      kind: 'table',
      caption: 'The counting-law census — every law stated with its register audit. Read the table as the exam register will: given any two of i, l, n, m, h, produce the rest from the law and check the audit column before trusting the arithmetic.',
      head: ['the law', 'the statement', 'the register\u2019s audit'],
      rows: [
        ['the vertex partition', '$n = i + l$', '$7 = 3 + 4$ ✓'],
        ['the full-binary law', '$i = l - 1$', '$3 = 4 - 1$ ✓'],
        ['the full m-ary law', '$i = (n - 1)/m$, so $n = mi + 1$', '$(7 - 1)/2 = 3$ ✓'],
        ['the level bound', 'level $i$ carries at most $m^i$ vertices', 'census 1, 2, 4 — every ceiling met ✓'],
        ['the leaf maximum', 'at most $m^h$ leaves', '$4 = 2^2$ — the maximum, worn ✓'],
        ['the vertex maximum', 'binary: at most $2^{h+1} - 1$ vertices', '$7 = 2^3 - 1$ — the complete tree ✓'],
        ['the height floor', 'binary: $h \\geq \\lceil \\log_2(n+1) \\rceil - 1$', '$\\lceil \\log_2 8 \\rceil - 1 = 2$ ✓'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Full is not complete — and the floor is not the height',
      text: '(1) FULL ≠ COMPLETE. The law $i = l - 1$ needs only fullness. The solution figure S1 draws a full binary vine — internal P, Q, T down a left-leaning spine, leaves S, U, Y, Z — with height 3, level census 1, 2, 2, 2 and 4 leaves against the ceiling $2^3 = 8$: full, far from complete. (2) THE HEIGHT FLOOR IS A MINIMUM, NOT THE HEIGHT. The floor $h \\geq \\lceil \\log_2(n+1) \\rceil - 1$ is what $n$ vertices FORCE; a skewed tree of the same $n$ stands far taller — the vine on 7 vertices stands at height 3, the complete register at 2. (3) THE SINGLE VERTEX IS THE HONEST AUDIT. One vertex: $i = 0$, $l = 1$, $n = 1$, $h = 0$ — and $i = l - 1$ reads $0 = 0$, $E = V - 1$ reads $0 = 0$. The degenerate register passes every law, and the exam register likes to ask about it precisely because a reader who never checked it cannot say whether it is a tree at all.',
    },
    /* -------------------------------------------------------------- */
    /* 4. CAYLEY'S FORMULA, MET HONESTLY                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Cayley\u2019s Formula, Met Honestly' },
    {
      kind: 'para',
      text: 'Counting trees demands one decision before any arithmetic: are the vertices labelled? On three vertices there is exactly one tree SHAPE — the path on three vertices, a centre with two ends — but three LABELLED trees, because the centre can be vertex 1, vertex 2 or vertex 3, and the labels, not the shape, do the counting. The engine ran the exhaustion honestly, enumerating every edge set on three named vertices and keeping the trees: 3 labelled trees on 3 vertices. On four vertices the same exhaustion keeps 16. Unlabelled, the census collapses: one shape on three vertices, two shapes on four (the path and the star) — a different subject entirely, and the reason this section says labelled in every sentence. Figure F7 draws the three-vertex exhaustion, and the count it exhibits is the law\u2019s smallest case.',
    },
    {
      kind: 'figure',
      caption: 'Cayley by exhaustion. Left — the three labelled trees on three vertices: the path centred on 1, on 2, on 3 — three drawings, and unlabelled they are one shape. Right — the formula met honestly: nⁿ⁻² reads 3¹ = 3 on three vertices and 4² = 16 on four, the engine\u2019s own exhaustion; the growth 3, 16, 125, 1296; the spanning-tree reading (K₃ owns 3 spanning trees — the same three); the proof named forward to Combinatorics, where Prüfer\u2019s 1918 encoding owns it.',
      svg: dm701F7(
        'Cayley by exhaustion: the three labelled trees on three vertices drawn, the sixteen-on-four census named, the formula stated',
        'Left panel: three small trees drawn side by side on vertices one, two, three — the path centred on one, the path centred on two, the path centred on three, each an amber centre chip joined to two green end chips — with captions centred on one, two, three, then the count three labelled trees equals three to the first, the note that unlabelled all three are one shape, the path on three, that K three owns exactly these three as spanning trees, and that the engine enumerated them before the prose. Right panel: the formula met honestly — labelled trees on n vertices, n to the n minus two, Cayley\u2019s formula; n equals three, three to the first equals three, the exhaustion; n equals four, four squared equals sixteen, the engine\u2019s census; the growth three, sixteen, one hundred twenty-five, one thousand two hundred ninety-six; the proof named forward to Combinatorics, Pr\u00fcfer\u2019s 1918 two-line encoding; and the spanning-tree reading, a labelled tree on n vertices is a spanning tree of K n. A strip beneath states why labelled matters.',
      ),
    },
    {
      kind: 'para',
      text: 'The law the exhaustion exhibits: the number of labelled trees on $n$ vertices is $n^{n-2}$ — Cayley\u2019s formula, with $3^1 = 3$ on three vertices and $4^2 = 16$ on four, both engine-verified by exhaustion. The growth is ferocious — 3, 16, 125, 1296 as $n$ climbs from 3 to 6 — which is what makes the formula remarkable: a closed form for a count that explodes. There is a second reading worth banking: a labelled tree on the vertex set $\\{1, \\ldots, n\\}$ is exactly a spanning tree of the complete graph $K_n$ — a subgraph using all $n$ vertices that is itself a tree — so the formula also counts spanning trees: $K_3$ owns $3^1 = 3$ spanning trees, the same three the exhaustion drew, and $K_4$ owns $4^2 = 16$. That reading is the one lesson 7.3 needs, and the master plan\u2019s engine pins it there on its own weighted register.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Cayley\u2019s formula',
      text: 'The number of labelled trees on $n$ vertices is $n^{n-2}$. Thus: 3 labelled trees on three vertices ($3^1$), 16 on four ($4^2$), 125 on five ($5^3$), 1296 on six ($6^4$). Equivalently — the spanning-tree reading — the complete graph $K_n$ owns exactly $n^{n-2}$ spanning trees: $K_3$ owns 3, the same three the exhaustion drew; $K_4$ owns 16. The formula is stated and used here; the PROOF is named forward to Combinatorics, which owns Pr\u00fcfer\u2019s 1918 correspondence — the bijection encoding each labelled tree as a sequence of $n - 2$ labels. Counted here, proved forward: the no-duplication contract.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Cayley 1857 and 1889, Prüfer 1918',
      text: 'Arthur Cayley named the TREE in 1857, in a paper on the analytical forms called trees — the shapes of nested algebraic expressions, drawn with a root at the top, which is where the root-at-top convention of section one comes from. He counted the labelled register in 1889, in A theorem on trees, proving the $n^{n-2}$ census. The proof everyone actually uses came a generation later and by another hand: Heinz Pr\u00fcfer, 1918, in a paper on factorisation, gave the two-line encoding — strip the smallest-labelled leaf, record its parent, repeat, and read off a sequence of $n - 2$ labels that rebuilds the tree uniquely. The Prüfer sequence is the bijection behind the count, it belongs to the Combinatorics book\u2019s own register, and it is named forward there — this chapter keeps the formula and hands over the proof.',
    },
    {
      kind: 'para',
      text: 'Close the section with the honest accounting, because the no-duplication contract is a law of this book and Cayley\u2019s formula is its biggest test case here. This lesson owns the MEETING: the exhaustion on three vertices, the census 16 on four, the statement $n^{n-2}$, the spanning-tree reading, and the arithmetic the exercise ladder drills. Combinatorics owns the PROOF: Prüfer\u2019s correspondence, the bijection, the generality. Lesson 7.3 will use the count once more — $K_4$ owns 16 spanning trees, the register its engine audits — and Operations Research co-owns that lesson\u2019s algorithms. The formula is met honestly when the reader can run the exhaustion on three vertices by hand, state the law, name the owner of the proof, and refuse to claim it — which is exactly the shape of the L5 exercise below.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE CS DOORSTEP'S OWN STRUCTURE                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The CS Doorstep\u2019s Own Structure' },
    {
      kind: 'para',
      text: 'Why does computer science live in trees? Because a rooted tree with bounded branching owns a property no other shape offers at the price: logarithmic depth. If every internal vertex owns at most two children, then the level census can at most double each storey down — 1, 2, 4, 8 — so a thousand keys fit inside ten levels, and a walk from the root to any key touches at most one vertex per level. The BINARY SEARCH TREE is that arithmetic made a data structure: store keys at the vertices, keep every left subtree smaller and every right subtree larger, and every comparison at a vertex discards an entire subtree. The pinned register: insert the keys 5, 3, 8, 1, 4, 7, 9 in order and they land as the complete tree — 5 at the root, 3 and 8 at level 1, and 1, 4, 7, 9 at level 2, which is the R..F register\u2019s own shape relabelled.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The binary search tree',
      text: 'A BINARY SEARCH TREE is a binary tree whose vertices carry keys, obeying the BST PROPERTY: at every vertex, every key in its LEFT subtree is smaller than its key and every key in its RIGHT subtree is larger. Thus the pinned register — keys 5, 3, 8, 1, 4, 7, 9 inserted in order — stands as the complete tree: 5 at the root, 3 and 8 at level 1, 1, 4, 7, 9 at level 2, with $1 < 3 < 4$ under the root\u2019s left and $7 < 8 < 9$ under its right. A search for any key walks one root-to-leaf path: at each vertex one comparison decides left or right, discarding the other subtree entirely.',
    },
    {
      kind: 'figure',
      caption: 'The binary search tree on the pinned keys 5, 3, 8, 1, 4, 7, 9 — the complete shape of the R..F register relabelled. The search for 4 walks 5 → 3 → 4: 4 < 5 sends the search left, 4 > 3 sends it right, and the third comparison finds the key — three comparisons, against the ceiling ⌈log2 8⌉ = 3 that binary search on 7 sorted items pays. Left subtree smaller, right subtree larger: the doorstep property.',
      svg: dm701F9(
        'The binary search tree on the keys 5, 3, 8, 1, 4, 7, 9 with the search walk for 4 highlighted in orange',
        'Left panel: the binary search tree — key 5 at the root in an orange-stroked chip, keys 3 and 8 at level one, keys 1, 4, 7, 9 at level two — with the search walk traced in orange from 5 down-left to 3 and down-right to 4, halo labels marking the first, second and third comparisons, and the walk note reading five to three to four, four less than five go left, four greater than three go right, found; each comparison halves the world seven to three to one. Right panel: the search bound — seven keys, height two, complete; every search walks one root-to-leaf path, at most h plus one equals three comparisons; the ceiling, log two of eight equals three; search four found at the third comparison; the register is the same seven-vertex complete shape as the R through F register relabelled; inorder reads the keys sorted, lesson 7.2 owns the traversals; a badge reads logarithmic search, the doorstep, and a note that Data Structures owns the craft. A strip beneath states the bound and the doorstep idea.',
      ),
    },
    {
      kind: 'para',
      text: 'Walk the search for 4, because the walk is the doorstep\u2019s whole argument. Compare with the root: $4 < 5$, go LEFT — and the entire right subtree, the keys 7, 8, 9, is discarded at once. Compare with 3: $4 > 3$, go RIGHT — the key 1 is discarded. Compare with 4: found. The walk 5 → 3 → 4, three comparisons, and the world halved twice on the way: 7 keys, then 3, then 1. That halving is why the bound is logarithmic: a complete tree on 7 keys has height 2, so every search — found or absent — walks at most one root-to-leaf path and pays at most $h + 1 = 3$ comparisons, which is the ceiling $\\lceil \\log_2 8 \\rceil = 3$ the engine pinned for binary search on 7 sorted items. The same arithmetic runs on a sorted array: binary search\u2019s 7 → 3 → 1 halving and the BST\u2019s levels are one fact in two costumes.',
    },
    {
      kind: 'example',
      title: 'Illustration — search 4, walked and bounded',
      steps: [
        'Take the BST register: 5 at the root; 3 and 8 at level 1; 1, 4, 7, 9 at level 2 — the complete tree on 7 keys, height 2.',
        'Check the first comparison: $4 < 5$ — go LEFT to 3, discarding the right subtree $\\{7, 8, 9\\}$.',
        'Check the second: $4 > 3$ — go RIGHT to 4, discarding the key 1.',
        'Now, the third: $4 = 4$ — FOUND. The walk reads 5 → 3 → 4, three comparisons, the world halved from 7 keys to 3 to 1.',
        'Hence the bound met: at most $h + 1 = 3$ comparisons on a complete tree of height 2 — the ceiling $\\lceil \\log_2 8 \\rceil = 3$, binary search\u2019s own arithmetic.',
      ],
      answer: 'The walk is 5 → 3 → 4 — three comparisons: 4 < 5 sends the search left, 4 > 3 sends it right, the third finds the key; the ceiling is ⌈log2 8⌉ = 3 comparisons for 7 sorted items.',
    },
    {
      kind: 'para',
      text: 'Name the ownership before the census, per the no-duplication contract. DATA STRUCTURES owns the implementation craft: insertion and deletion with their rotation cases, the rebalancing schemes — AVL trees, red-black trees — that keep the height near the floor $\\lceil \\log_2(n+1) \\rceil - 1$ after adversarial insertions, and the analysis of worst-case behaviour. This lesson owns the mathematics those schemes target: the level bound, the height floor, the census arithmetic that says a complete tree on $n$ keys stands at height $\\lceil \\log_2(n+1) \\rceil - 1$ and no search pays more than that plus one. The traversal that reads a BST\u2019s keys in sorted order — the inorder walk — belongs to lesson 7.2, and the door is opened there.',
    },
    {
      kind: 'para',
      text: 'The wider census of tree-shaped structures — named here, never re-taught, one table. The HEAP: a complete binary tree carrying the heap order, parent-priority before child, the engine behind priority queues and heapsort — a complete tree because completeness keeps the shape packed in an array with no pointers at all. The TRIE: a tree keyed by prefixes, one edge per letter, the autocomplete and dictionary register, and the natural home of the prefix codes 7.2 meets. The B-TREE: a wide, balanced, high-fanout search tree built for disks — each node a block of hundreds of keys — the database and file-system index of record. Each row is a shelf of the CS library; this chapter supplies their shared mathematics and lets their owners supply the engineering.',
    },
    {
      kind: 'table',
      caption: 'The CS structures census — every row a named shelf, never re-taught here. Read the table as the positioning contract\u2019s own register: the tree-world property in the second column is the mathematics this lesson owns; the craft in the third belongs to the named owner.',
      head: ['the structure', 'the tree register', 'what it buys', 'the owner'],
      rows: [
        ['binary search tree', 'ordered keys: left smaller, right larger', 'search, insert, delete at logarithmic cost', 'Data Structures — the doorstep'],
        ['the heap', 'complete tree, parent before child', 'priority queues, heapsort, array packing', 'Data Structures owns the craft'],
        ['the trie', 'prefix tree over an alphabet', 'autocomplete, dictionaries, routing', 'Data Structures — the string register'],
        ['the B-tree', 'wide balanced search tree', 'disk-friendly indices: databases, file systems', 'Data Structures + Operating Systems'],
        ['the parse tree', 'symbol → constituent', 'the compiler\u2019s syntax analysis', 'Compilers; Theory of Computation\u2019s doorstep'],
      ],
    },
    {
      kind: 'para',
      text: 'Two doors open from this doorstep, and naming them is the section\u2019s last duty. Lesson 7.2 — traversals and applications — owns the three readings that turn a tree into a list: preorder, inorder and postorder; the expression tree that made Cayley name the shape in 1857; the decision tree, whose height bounds the number of comparisons a sort or a search must pay; and the prefix codes with the Huffman optimality ground cross-referenced to its owners, never re-taught. Lesson 7.3 — spanning trees: Prim and Kruskal — owns the weighted register, the minimum spanning tree, the cut and cycle properties, and the joint ownership with Operations Research the positioning contract demands. The BST\u2019s own inorder reading — sorted order, the fact every search tree is silently built on — is 7.2\u2019s first move. This lesson supplied the vocabulary and the laws; the next two lessons spend them.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'Trees are a heavyweight on the GATE CS register — few families sell more marks per minute of preparation, because the questions reduce to laws this lesson has already pinned, stated in boxes, and audited on the register. The three favourite costumes, in order of frequency: counting-law arithmetic (given two of $i$, $l$, $n$, $m$, produce the rest); the characterization equivalences (which pair certifies a tree, and what a given edge count forces); and the level and height bounds (the ceiling arithmetic that ends every search-tree question). Every one of the three is answered by a theorem box above; every distractor is imported from the wrong register — the vertex count offered where the leaf count was asked, $h + 1$ offered where $h$ was asked, an impossible census offered as a possible one. The callout prices all three costumes with numbers already pinned; the exercise ladder drills them at levels four and five.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) COUNTING-LAW ARITHMETIC. A full binary tree with $i$ internal vertices carries $l = i + 1$ leaves and $n = 2i + 1$ vertices — $i = 3$ gives the register: $l = 4$, $n = 7$. A full 3-ary tree with $i = 10$ internal carries $n = mi + 1 = 31$ and $l = (m-1)i + 1 = 21$; run backwards, $n = 31$ gives $i = (n-1)/m = 10$ — the distractors offer 30 (that is $n - 1$, not $l$), 13 (an $m + i$ forgery) and 40 (that is $mi$, not $mi + 1$). And the divisibility test kills forgeries outright: $n = 8$ with $m = 2$ reads $(8 - 1)/2 = 3.5$ — no full binary tree on 8 vertices exists, since $n = 2i + 1$ is always odd. (2) CHARACTERIZATION EQUIVALENCES. An acyclic graph on 7 vertices with 6 edges IS connected — the forest law $E = V - c$ forces $c = 1$ — so “cannot be determined” is the trap option. And 6 edges alone certify nothing: a square plus a dangling path makes 7 vertices and 6 edges with a cycle present and two components — $E = V - 1$ with neither property. (3) LEVEL AND HEIGHT BOUNDS. At $h = 2$ a binary tree owns at most $2^2 = 4$ leaves and $2^3 - 1 = 7$ vertices — the register wears both maxima; $n = 100$ keys force height at least $\\lceil \\log_2 101 \\rceil - 1 = 7 - 1 = 6$; and binary search on 7 sorted items pays at most $\\lceil \\log_2 8 \\rceil = 3$ comparisons. Check the law, plug the register, and the distractors die on contact.',
    },
    {
      kind: 'para',
      text: 'Name the chapter arc, because the exam\u2019s last costume is always the placement question — which lesson owns which machine. This lesson, 7.1, owns the object and its laws: the vocabulary, the four characterizations, the counting laws, the level and height bounds, Cayley\u2019s formula met honestly. Lesson 7.2 owns the readings: the three traversals, the expression tree, the decision-tree bound, and the prefix-code ground with Huffman cross-referenced to its owners. Lesson 7.3 owns the weighted world: spanning trees, Prim and Kruskal — owned jointly with Operations Research, named both ways — the minimum spanning tree with its cut and cycle properties, and Cayley\u2019s $K_4 = 16$ register returning as the spanning-tree count. The chapter\u2019s contract with the library stands: Combinatorics owns Cayley\u2019s proof; Data Structures owns the implementation craft; Operations Research co-owns the MST algorithms. This lesson is the gate — the vocabulary every later door assumes.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 0, 3, 2]                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the tree world, censused',
      items: [
        {
          q: 'The pinned register — root R, children A and B, leaves C through F — carries how many edges, and why that count?',
          options: [
            '6 — one fewer than the vertices: the tree law $E = V - 1$, and $7 - 1 = 6$',
            '7 — one edge per vertex, the connected minimum',
            '12 — the register\u2019s degree sum, read off the edges',
            '3 — one edge per internal vertex, since R, A, B are the only parents',
            '8 — one more than the vertex count, allowing for the two levels below the root',
          ],
          answer: 0,
          explain: 'The engine pinned the census cold: seven vertices joined by six edges — RA, RB, AC, AD, BE, BF — the law $E = V - 1$ every tree obeys, so $7 - 1 = 6$ and option (a) is honest. Option (b) prices a connected graph with a cycle: $V$ edges on $V$ vertices always close one. Option (c) imports the handshake audit — the degree sum is $12 = 2 \\times 6$, TWICE the edge count, not the count itself. Option (d) undercounts: each of the three internal vertices owns TWO children — $2 \\times 3 = 6$, the parent-side edge count of section three. Option (e) invents a census no tree can carry: $E = V + 1$ on a connected graph forces two independent cycles.',
        },
        {
          q: 'The full-binary law on the register: with R, A, B as the three internal vertices, how many leaves must the tree carry?',
          options: [
            '3 — the internal count and the leaf count always match',
            '4 — the law $i = l - 1$: the leaves outnumber the internal vertices by exactly one',
            '6 — twice the internal count, one leaf per child pair',
            '7 — all $n = 7$ vertices spent on leaves',
            '2 — the height\u2019s powers of two, $2^1 = 2$',
          ],
          answer: 1,
          explain: 'The pinned census: internal R, A, B — three internal vertices — and leaves C, D, E, F — four leaves — the law $i = l - 1$ read $3 = 4 - 1$, so option (b). Option (a) would force $n = i + l = 6$, but the engine\u2019s register carries $n = 7 = 3 + 4$. Option (c) doubles the wrong census: $l = 2i$ would give 6 leaves, which by the law would need $i = 5$ internal vertices, not 3. Option (d) spends the whole vertex set on leaves, leaving no root — the partition is $n = i + l$, and $i = 3$ of the seven are internal. Option (e) misreads the extremal bound: $2^h$ prices the MAXIMUM leaves at height $h$ — here $2^2 = 4$, not 2 — and the register wears that maximum.',
        },
        {
          q: 'How many simple paths run from C to E in the register, and which route do they take?',
          options: [
            'Exactly one — C-A-R-B-E, the route the engine itself enumerated',
            'Two — C-A-R-B-E and C-A-D-R-B-E both run simply from C to E',
            'None — C and E sit in different components of the forest',
            'Exactly one — but it runs C-A-R-F-B-E, visiting F on the way',
            'Four — one simple path per leaf pair, as the two-level census provides',
          ],
          answer: 0,
          explain: 'The engine enumerated the alternatives and found exactly ONE simple path, C-A-R-B-E: C\u2019s only neighbour is A, so every path starts C-A; D is a dead end off A, so the walk must go A-R; R\u2019s other end is B; and B\u2019s children are E and F, with F a dead end, so the path ends B-E — option (a). Option (b) fails twice over: D touches only A, so D-R is not an edge. Option (c) fails because a tree is CONNECTED — one component, every pair joined. Option (d) fails because R does not touch F — F\u2019s only neighbour is B. Option (e) invents a census the structure forbids: two different simple paths between the same pair would close a cycle, and no tree carries one.',
        },
        {
          q: 'Cayley\u2019s formula, met honestly: how many labelled trees stand on 4 vertices?',
          options: [
            '4 — one tree per vertex, the root choices',
            '8 — the labelled census doubles with every added vertex',
            '24 — the factorial $4!$, one tree per permutation',
            '16 — the formula $n^{n-2}$ gives $4^2 = 16$, and the engine\u2019s exhaustion confirms it',
            '64 — $4^3$, one tree per ordered vertex triple',
          ],
          answer: 3,
          explain: 'The engine ran the exhaustion on four labelled vertices and kept 16 trees — $n^{n-2} = 4^2 = 16$ — so option (d). Option (a) is a coincidence at three vertices (3 trees, 3 vertices) that dies at four — the census outgrows the vertex count immediately. Option (b) invents a doubling law; the true growth $3, 16, 125, 1296$ is far faster. Option (c) imports $4! = 24$ from the permutation register — the count of orderings, not of trees. Option (e) is $4^3 = 64$ — the exponent displaced: $n - 2 = 2$ on four vertices, and $4^3$ is not any tree census (it would be the rooted-labelled reading, another subject).',
        },
        {
          q: 'At height $h = 2$, what are the maximum leaf count and the maximum vertex count of a binary tree — and what does the register say?',
          options: [
            '8 leaves and 15 vertices — the census of the next level up, $h = 3$',
            '4 leaves and 8 vertices — the level census 1, 2, 4 plus the root bonus',
            '4 leaves and 7 vertices — $2^h = 4$ and $2^{h+1} - 1 = 7$, and the register IS the complete tree that wears both',
            '2 leaves and 7 vertices — only the two deepest children count as leaves',
            '6 leaves and 12 vertices — the handshake audit doubled',
          ],
          answer: 2,
          explain: 'The extremal laws: at most $2^h = 2^2 = 4$ leaves and at most $2^{h+1} - 1 = 2^3 - 1 = 7$ vertices — and the register, with level census 1, 2, 4 and C, D, E, F as its four leaves, attains both at once: it IS the complete tree, so option (c). Option (a) is the $h = 3$ census — $2^3 = 8$ and $2^4 - 1 = 15$ — one level too deep. Option (b) adds a phantom root: the maximum $7$ already counts R at level 0. Option (d) misreads leaves: every level-2 vertex here is a leaf, all four of them. Option (e) imports the degree sum $12 = 2 \\times 6$ — the handshake audit, not a leaf or vertex census.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Rooted Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the definition of a tree, then exhibit it on the pinned register: write out $V$ and $E$, and confirm the counts 7 vertices and 6 edges with $E = V - 1$.',
            solution: [
              'Split the definition: a tree is a graph that is connected — exactly one component — and acyclic — no cycle anywhere.',
              'Take the register: $V = \\{R, A, B, C, D, E, F\\}$ and $E = \\{RA, RB, AC, AD, BE, BF\\}$ — the seven lettered vertices and their six edges.',
              'Check the counts: $|V| = 7$ and $|E| = 6$, so $E = V - 1$ reads $6 = 7 - 1$ — the tree law the engine pinned.',
              'Hence the register is a tree: every vertex reaches $R$ (connected) and no edge is spare (acyclic — deleting any one splits the graph).',
            ],
            answer: 'A tree is a connected acyclic graph; the register has $V = \\{R, A, B, C, D, E, F\\}$ and $E = \\{RA, RB, AC, AD, BE, BF\\}$ — 7 vertices, 6 edges, $E = V - 1$.',
          },
          {
            q: 'Read the rooted vocabulary cold on the register rooted at R: name the root, every parent and its children, the three sibling pairs, the ancestors of D, the descendants of B, the leaves, the internal vertices, and the level and height.',
            solution: [
              'Take the root first: R, the distinguished vertex at level 0.',
              'Split the parents: R parents A and B; A parents C and D; B parents E and F — every vertex but R is exactly one parent\u2019s child.',
              'Check the siblings: A with B, C with D, E with F — pairs sharing a parent; and the ancestors of D are A then R, while the descendants of B are E and F.',
              'Now, the censuses: leaves C, D, E, F (no children — four), internal R, A, B (at least one child — three), levels 0, 1, 2 with census 1, 2, 4.',
              'Hence the height: the deepest level is 2 — $h = 2$, counted in edges from the root to a leaf.',
            ],
            answer: 'Root R; parents R → {A, B}, A → {C, D}, B → {E, F}; siblings A-B, C-D, E-F; ancestors of D: A, R; descendants of B: E, F; leaves C, D, E, F (four); internal R, A, B (three); levels 0, 1, 2 with census 1, 2, 4; height h = 2.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Audit the register twice: list every degree and confirm the handshake audit $12 = 2 \\times 6$; then read off the internal census and the leaf census, and check the partition $n = i + l$.',
            solution: [
              'Split the edge list by vertex: R touches RA, RB — degree 2; A touches RA, AC, AD — degree 3; B touches RB, BE, BF — degree 3; C, D, E, F each touch one edge — degree 1.',
              'Take the sum: $2 + 3 + 3 + 1 + 1 + 1 + 1 = 12$, and the edge count is 6, so $12 = 2 \\times 6$ — the handshake lemma audits the census.',
              'Check the rooted censuses: internal R, A, B — three internal vertices, each owning children; leaves C, D, E, F — four leaves, owning none.',
              'Hence the partition: $n = i + l$ reads $7 = 3 + 4$ — every vertex is internal or leaf, and none is both.',
            ],
            answer: 'Degrees R 2, A 3, B 3, C, D, E, F at 1; sum 12 = 2 × 6 (handshake audit); internal R, A, B (three), leaves C, D, E, F (four); n = i + l reads 7 = 3 + 4.',
          },
          {
            q: 'Re-root the register\u2019s graph at C and re-read the whole vocabulary: the new parent and child at each edge, the new levels and level census, the new height, and the new internal and leaf censuses — then say exactly what stayed fixed and why.',
            solution: [
              'Take the new root C: the unique path from each vertex up to C now defines the parents — C\u2019s child is A; A\u2019s children are R and D; R\u2019s child is B; B\u2019s children are E and F.',
              'Split the levels: C at 0, A at 1, R and D at 2, B at 3, E and F at 4 — the level census becomes 1, 1, 2, 1, 2.',
              'Check the height: the deepest root-to-leaf path runs C-A-R-B-E — four edges — so the height climbs from 2 to 4.',
              'Now, the censuses: internal C, A, R, B — four (C now owns a child); leaves D, E, F — three (C is no longer a leaf).',
              'Hence what stayed fixed: the graph itself — the same 7 vertices and 6 edges, the same degrees R 2, A 3, B 3 and the leaves at 1, the same handshake audit 12 = 2 × 6 — rooting is a reading, not a redraw.',
            ],
            answer: 'Rooted at C: children C→A, A→{R, D}, R→B, B→{E, F}; levels 0–4 with census 1, 1, 2, 1, 2; height 4; internal C, A, R, B (four), leaves D, E, F (three); the graph never moved — same 7 vertices, 6 edges, degrees and handshake audit 12 = 2 × 6.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'The level census and the ceilings: give the register\u2019s level census, verify the level bound (level $i$ carries at most $2^i$ vertices) at every level, and check all three extremal numbers at $h = 2$, $n = 7$ — the leaf maximum, the vertex maximum, and the height floor $\\lceil \\log_2(n+1) \\rceil - 1$.',
            solution: [
              'Take the levels: level 0 carries R — census 1; level 1 carries A, B — census 2; level 2 carries C, D, E, F — census 4.',
              'Check the bound: $1 \\leq 2^0$, $2 \\leq 2^1$, $4 \\leq 2^2$ — every ceiling met with equality, which is what complete means.',
              'Now, the extremal laws: leaves at most $2^h = 2^2 = 4$ — the register carries exactly 4; vertices at most $2^{h+1} - 1 = 2^3 - 1 = 7$ — the register carries exactly 7.',
              'Check the height floor backwards: $\\lceil \\log_2(n+1) \\rceil - 1 = \\lceil \\log_2 8 \\rceil - 1 = 3 - 1 = 2 = h$ — the register stands exactly at the floor.',
              'Hence the register IS the complete binary tree of height 2 — the extremal witness for every bound in the section.',
            ],
            answer: 'Level census 1, 2, 4, every ceiling $2^i$ met; leaf maximum $2^2 = 4$ worn; vertex maximum $2^3 - 1 = 7$ worn; height floor $\\lceil \\log_2 8 \\rceil - 1 = 2$ exactly met — the register is the complete tree.',
          },
          {
            q: 'A full binary tree has $i = 5$ internal vertices. Predict its leaf count $l$ and total count $n$ from the laws, then audit the prediction on the two-edge-count argument — and confirm the whole method on the new full binary register of solution figure S1 (internal P, Q, T).',
            solution: [
              'Take the law: $i = l - 1$, so $l = i + 1 = 6$ — the leaves outnumber the internal vertices by exactly one.',
              'Split the total: $n = i + l = 5 + 6 = 11$, and the edge count follows as $E = n - 1 = 10$.',
              'Check by the two-edge-count: by parents $E = 2i = 10$; by children $E = n - 1 = 10$ — the two groupings of one pile agree, so the prediction is forced, not merely consistent.',
              'Now, audit on the S1 register: internal P, Q, T — $i = 3$ — forces $l = 4$ (the leaves S, U, Y, Z) and $n = 7$: the law reads $3 = 4 - 1$ and the two edge counts both read 6.',
              'Hence the general verdict: any full binary tree carries $l = i + 1$ leaves and $n = 2i + 1$ vertices — complete or not.',
            ],
            answer: '$l = i + 1 = 6$ leaves and $n = i + l = 11$ vertices ($E = 10 = 2i = n - 1$); on the S1 register the same law reads $3 = 4 - 1$ with $n = 7$ — the two-edge-count forces it on every full binary tree.',
            figures: [
              {
                caption: 'Solved on the figure: the full-binary law on a new register — internal P, Q, T (three, amber) and leaves S, U, Y, Z (four, green); the two edge counts E = 2i = 6 and E = n − 1 = 6 agree, so i = l − 1 reads 3 = 4 − 1; height 3 with census 1, 2, 2, 2 and 4 leaves against the ceiling 2³ = 8 — full, but far from complete.',
                svg: dm701S1(),
              },
            ],
          },
          {
            q: 'Run all four characterizations on the new 6-vertex path P6 (vertices 1 to 6, edges 12, 23, 34, 45, 56): confirm each pair certifies a tree, and name the unique simple path from 1 to 6.',
            solution: [
              'Take the register: 6 vertices in a row, 5 edges — the path P6, the simplest tree shape there is.',
              'Check pair 1 — connected + acyclic: every vertex reaches every other along the row (one component), and a row cannot close on itself (no cycle).',
              'Check pair 2 — connected + $E = V - 1$: one component, and $5 = 6 - 1$ — so acyclic is forced (a cycle\u2019s edge could be spared).',
              'Check pair 3 — acyclic + $E = V - 1$: no cycle, and $5 = 6 - 1$ — so connected is forced (a forest with $c$ components carries $E = V - c$, and $c = 1$ here).',
              'Check pair 4 — unique paths: from 1 to 6 the only simple path runs 1-2-3-4-5-6; any second route would need to leave the row and rejoin it, closing a cycle. Hence any three of the four bought the tree.',
            ],
            answer: 'P6 is a tree, certified four ways: connected (one component), acyclic, $E = V - 1$ (5 = 6 − 1), and unique simple paths — from 1 to 6 the only one runs 1-2-3-4-5-6.',
            figures: [
              {
                caption: 'Solved on the figure: all four characterizations on the new 6-vertex path P6 — connected (one component), acyclic (no cycle), E = V − 1 (5 = 6 − 1), unique paths (1 to 6 runs 1–2–3–4–5–6, the only simple path). Any three would have certified the tree.',
                svg: dm701S2(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). A full 3-ary tree has 10 internal vertices. Compute its total vertex count $n$ and its leaf count $l$ from the counting laws, and state the general formulas you used.',
            solution: [
              'Take the m-ary law: a full $m$-ary tree satisfies $n = mi + 1$, because every vertex but the root is one internal vertex\u2019s child and each internal vertex owns exactly $m$ children.',
              'Check with $m = 3$, $i = 10$: $n = 3 \\times 10 + 1 = 31$.',
              'Now, the leaves: $l = n - i = 31 - 10 = 21$ — equivalently $l = (m-1)i + 1 = 2 \\times 10 + 1 = 21$, the same law one storey down.',
              'Hence the formulas: $n = mi + 1$, $l = (m - 1)i + 1$, and read backwards $i = (n - 1)/m$ — here $(31 - 1)/3 = 10$, confirming the census.',
            ],
            answer: 'A full 3-ary tree with $i = 10$ internal vertices carries $n = mi + 1 = 31$ vertices and $l = (m-1)i + 1 = 21$ leaves; the laws are $n = mi + 1$, $l = (m-1)i + 1$, $i = (n-1)/m$.',
          },
          {
            q: 'Exam-style (GATE CS register). A binary tree carries $n = 100$ vertices. What is the least possible height, which register shape attains it, and what does the level bound say about level 6 of that shape?',
            solution: [
              'Take the height floor: $n$ vertices force $h \\geq \\lceil \\log_2(n+1) \\rceil - 1$ — the vertex ceiling $2^{h+1} - 1$ run backwards.',
              'Check the number: $\\lceil \\log_2 101 \\rceil = 7$, since $2^6 = 64 < 101 \\leq 128 = 2^7$ — so $h \\geq 7 - 1 = 6$.',
              'Now, the attaining shape: the complete tree on 100 vertices — levels 0 through 5 full ($1 + 2 + 4 + 8 + 16 + 32 = 63$ vertices), level 6 carrying the remaining 37.',
              'Check the level bound at level 6: at most $2^6 = 64$ vertices — and 37 $\\leq$ 64, with the level census reading 1, 2, 4, 8, 16, 32, 37.',
              'Hence the least possible height is 6, attained exactly by the complete (or near-complete) register; any skewed shape on 100 vertices stands taller.',
            ],
            answer: 'The least possible height is $\\lceil \\log_2 101 \\rceil - 1 = 6$, attained by the complete tree — levels 0–5 full with 63 vertices, level 6 carrying 37 $\\leq 2^6 = 64$; skewed shapes stand taller.',
          },
          {
            q: 'Exam-style (GATE CS register). An acyclic graph on 7 vertices carries 6 edges. Prove it is a tree using characterization three; then explain why an acyclic graph on 7 vertices with only 4 edges cannot be connected, and count its components.',
            solution: [
              'Take characterization three: acyclic + $E = V - 1$ certifies a tree — connectivity is forced, not assumed.',
              'Check the forest law: an acyclic graph is a forest, and a forest on $V$ vertices with $c$ components carries $E = V - c$ edges.',
              'Now, plug the census: $V = 7$, $E = 6$, so $c = V - E = 7 - 6 = 1$ — one component, hence a tree.',
              'Split the second case: $V = 7$, $E = 4$ gives $c = 7 - 4 = 3$ components — the graph is a forest of three trees, and no two of them are joined.',
              'Hence the edge count of an acyclic 7-vertex graph pins its component count outright: $c = 7 - E$ — 6 edges mean one tree, 4 edges mean three.',
            ],
            answer: 'Acyclic with $E = V - 1$ forces $c = V - E = 1$ component — a tree; acyclic with $E = 4$ on 7 vertices forces $c = 7 - 4 = 3$ components — a forest of three trees, not connected.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). Binary search on 7 sorted items: state the worst-case comparison count from the complete-tree height, walk the search for the key 9 on the pinned BST register, and verify the ceiling $\\lceil \\log_2 8 \\rceil = 3$.',
            solution: [
              'Take the register: the BST on the keys 5, 3, 8, 1, 4, 7, 9 — the complete tree on 7 keys, root 5, height 2.',
              'Split the bound: every search walks one root-to-leaf path, so the worst case costs at most $h + 1 = 3$ comparisons.',
              'Check the ceiling: $2^3 = 8$, so $\\log_2 8 = 3$ exactly and the ceiling reads $\\lceil \\log_2 8 \\rceil = 3$ — the same number the engine pinned for binary search on 7 sorted items.',
              'Now, walk the search for 9: compare with 5 — $9 > 5$, go right; compare with 8 — $9 > 8$, go right; compare with 9 — found. The walk 5 → 8 → 9, three comparisons.',
              'Hence the bound is tight on this register: the deepest leaf sits exactly $h + 1 = 3$ comparisons from the root, and no search on 7 sorted items can be forced to pay more.',
            ],
            answer: 'At most $h + 1 = 3 = \\lceil \\log_2 8 \\rceil$ comparisons; searching for 9 walks 5 → 8 → 9 — right, right, found — paying the ceiling exactly: the complete tree on 7 keys has height 2.',
            figures: [
              {
                caption: 'Solved on the figure: the binary-search walk for 9 on the 7-item register — 5 → 8 → 9, found at the third comparison, the ceiling ⌈log2 8⌉ = 3 met exactly; the complete tree on seven keys has height 2, so no search pays more than three comparisons.',
                svg: dm701S3(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). Cayley arithmetic: how many labelled trees stand on 5 vertices, how many spanning trees does $K_4$ own, and who owns the proof of the formula you used? Name the correspondence behind it.',
            solution: [
              'Take the formula: the number of labelled trees on $n$ vertices is $n^{n-2}$ — Cayley\u2019s formula, met honestly in section four.',
              'Check $n = 5$: $5^{5-2} = 5^3 = 125$ labelled trees on five vertices.',
              'Now, the spanning-tree reading: $K_4$ owns $4^{4-2} = 4^2 = 16$ spanning trees — a labelled tree on 4 vertices IS a spanning tree of $K_4$, the reading 7.3 needs.',
              'Check the small cases against the engine: $3^1 = 3$ on three vertices (the exhaustion of Figure F7) and $4^2 = 16$ on four — both pinned before the prose.',
              'Hence the ownership: the proof belongs to Combinatorics — Pr\u00fcfer\u2019s 1918 correspondence, the bijection encoding each labelled tree as a sequence of $n - 2$ labels; this book states and uses the formula, and names the proof forward.',
            ],
            answer: '125 labelled trees on 5 vertices ($5^3$); $K_4$ owns $4^2 = 16$ spanning trees; the proof is Combinatorics\u2019 — Prüfer\u2019s 1918 correspondence (the two-line sequence encoding) — named forward, never re-taught here.',
          },
          {
            q: 'Exam-style (GATE CS register). A full binary tree carries $n = 15$ vertices. Compute $i$ and $l$; give the minimum possible height and the shape that attains it; then exhibit a full binary tree on 15 vertices of maximum height and state that maximum.',
            solution: [
              'Take the laws: $i = (n - 1)/2 = 14/2 = 7$ internal vertices, so $l = i + 1 = 8$ leaves — and the two-edge-count checks it: $E = 2i = 14 = n - 1$.',
              'Check the minimum height: $n = 15 = 2^4 - 1$, the complete register of height 3 — the floor reads $\\lceil \\log_2 16 \\rceil - 1 = 4 - 1 = 3$, attained by the complete tree with census 1, 2, 4, 8.',
              'Now, the maximum height: build the vine — every internal vertex owns one leaf and one internal child, a full binary spine — root $v_1$ at level 0, $v_7$ at level 6, the last internal\u2019s two leaf children at level 7.',
              'Check the vine census: 7 internal down the spine, 8 leaves hanging off it — $n = 15$ ✓ — height 7, the deepest a full binary tree on 15 vertices can stand.',
              'Hence the honest range: the same $n = 15$ wears heights from 3 (complete) to 7 (vine) — the floor is a minimum, and fullness never forced balance.',
            ],
            answer: '$i = 7$, $l = 8$; minimum height 3, attained by the complete tree ($15 = 2^4 - 1$, census 1, 2, 4, 8); maximum height 7, attained by the full binary vine — one internal spine with a leaf on each storey — so the same 15 vertices stand anywhere from height 3 to 7.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the full-binary law $i = l - 1$ by the two-edge-count argument: count the edges of a full binary tree once by their parent endpoints and once by their child endpoints, equate, and substitute $n = i + l$. Then lift the argument to the full m-ary law $i = (n - 1)/m$.',
            solution: [
              'Split the edge pile: let $T$ be a full binary tree with $i$ internal vertices, $l$ leaves, $n = i + l$ vertices and $E$ edges.',
              'Take the child-side count: every vertex of $T$ except the root is the child of exactly one parent — the rooted reading of the tree law — so pairing each non-root vertex with the edge above it uses every edge exactly once: $E = n - 1$.',
              'Take the parent-side count: every edge runs from an internal vertex down to a child, and fullness gives every internal vertex exactly two children, so $E = 2i$.',
              'Now, equate the two groupings of one pile: $2i = n - 1$; substitute $n = i + l$ to get $2i = i + l - 1$, and cancel one $i$: $i = l - 1$.',
              'Check on the register: $2 \\times 3 = 6 = 7 - 1$ and $3 = 4 - 1$ — the census 3 ⟹ 4 the engine pinned.',
              'Hence the m-ary lift: every internal vertex of a full $m$-ary tree owns $m$ children, so the parent-side count reads $E = mi$; equating with $E = n - 1$ gives $mi = n - 1$, i.e. $i = (n - 1)/m$ — the binary case is $m = 2$, reading $(7 - 1)/2 = 3$.',
            ],
            answer: 'Child-side: $E = n - 1$ (every non-root vertex is one parent\u2019s child); parent-side: $E = 2i$ (every internal vertex owns exactly two children); equate: $2i = n - 1 = i + l - 1$, hence $i = l - 1$. The m-ary lift replaces $2i$ by $mi$: $mi = n - 1$, so $i = (n - 1)/m$ — the register\u2019s $(7 - 1)/2 = 3$.',
          },
          {
            q: 'Prove the four characterizations of a finite tree equivalent — any three of {connected, acyclic, $E = V - 1$, unique simple paths} imply the fourth. Structure the proof on the forest lemma $E = V - c$, and handle all four implication routes.',
            solution: [
              'Split the ground: prove the forest lemma first — an acyclic graph on $V$ vertices with $c$ components carries $E = V - c$. Induction on edges: zero edges give $c = V$; adding an edge either merges two components ($c$ and $E$ move together, preserving $E = V - c$) or would close a cycle — impossible in a forest.',
              'Take route (1 → 2): connected + acyclic means a forest with $c = 1$, so the lemma reads $E = V - 1$ directly.',
              'Take route (2 → 1): suppose connected with $E = V - 1$ contained a cycle; delete one cycle edge — walks reroute, so it stays connected, yet now carries $V - 2 < V - 1$ edges, below the connectivity floor. Contradiction: no cycle, so acyclic.',
              'Take route (3 → 1): acyclic means forest, so $E = V - c$; with $E = V - 1$ the lemma forces $c = 1$ — connected.',
              'Take route (4 → 1): unique simple paths forbid two different $u$-to-$v$ paths (their union would contain a cycle — acyclic) and forbid a pair with no path (connected); so (4) gives the definition pair, and route (1 → 2) then delivers $E = V - 1$.',
              'Hence every route lands: any three of the four imply the fourth, on every finite graph — and the register passes all four: one component, no cycle, $6 = 7 - 1$, and C-A-R-B-E the only simple path from C to E.',
            ],
            answer: 'The forest lemma $E = V - c$ (induction on edges) gives (1 → 2) at $c = 1$; (2 → 1) by cycle-deletion contradiction against the connectivity floor; (3 → 1) by $c = V - E = 1$; (4 → 1) because two paths close a cycle and no path means disconnection — so any three of the four characterize the finite tree; the register passes all four, with C-A-R-B-E the unique C-to-E path.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The tree law, four ways',
      latex: 'E = V - 1 \\quad \\text{on every tree} \\iff \\text{connected} + \\text{acyclic} \\iff \\text{unique simple paths}',
      note: 'Any three of {connected, acyclic, E = V − 1, unique simple paths} imply the fourth, on finite graphs. The register: 7 vertices, 6 edges, 6 = 7 − 1, one component, no cycle, and C-A-R-B-E the only simple path from C to E. A forest with c components carries E = V − c; the tree is the c = 1 case.',
    },
    {
      kind: 'formula',
      name: 'The vertex partition and the m-ary census',
      latex: 'n = i + l, \\qquad \\text{full } m\\text{-ary: } n = mi + 1, \\;\\; i = \\frac{n - 1}{m}, \\;\\; l = (m - 1)i + 1',
      note: 'Vertices split into internal (own children) and leaves (own none): the register reads 7 = 3 + 4. A full 3-ary tree with i = 10 internal owns n = 31 and l = 21; the divisibility test (n − 1) divisible by m kills forgeries — no full binary tree on 8 vertices, since n = 2i + 1 is always odd.',
    },
    {
      kind: 'formula',
      name: 'The full-binary law',
      latex: 'i = l - 1',
      note: 'The leaves outnumber the internal vertices by exactly one, on every full binary tree — complete or not. Proof by the two-edge-count: E = n − 1 (every non-root vertex is one parent\u2019s child) and E = 2i (every internal vertex owns exactly two children), so 2i = n − 1 = i + l − 1 and i = l − 1. The register: 3 = 4 − 1, the engine\u2019s census 3 ⟹ 4.',
    },
    {
      kind: 'formula',
      name: 'The level bound and the leaf ceiling',
      latex: '\\big| \\text{level } i \\big| \\leq m^i, \\qquad l \\leq m^h, \\qquad n \\leq \\frac{m^{h+1} - 1}{m - 1}',
      note: 'Level i carries at most m to the i vertices (induction on the level); a binary tree of height $h$ carries at most $2^h$ leaves and at most $2^{h+1} - 1$ h+1, minus 1, vertices. At h = 2: at most 4 leaves and 7 vertices — the register\u2019s census 1, 2, 4 wears both maxima: it IS the complete tree.',
    },
    {
      kind: 'formula',
      name: 'The height floor (binary and m-ary)',
      latex: 'h \\geq \\lceil \\log_2(n+1) \\rceil - 1 \\quad (m = 2), \\qquad h \\geq \\left\\lceil \\log_m \\big( n(m - 1) + 1 \\big) \\right\\rceil - 1 \\quad \\text{(general)}',
      note: 'The vertex ceiling read backwards: n vertices force the height up. Binary n = 7: ⌈log2 8⌉ − 1 = 3 − 1 = 2, exactly the register\u2019s height. The leaf reading is one storey down: l leaves force h ≥ ⌈log_m l⌉. The floor is a minimum — a full vine on 7 vertices stands at height 3, well above the floor 2.',
    },
    {
      kind: 'formula',
      name: 'Cayley\u2019s formula (named forward)',
      latex: '\\# \\{ \\text{labelled trees on } n \\text{ vertices} \\} = n^{n-2} \\quad \\iff \\quad \\# \\{ \\text{spanning trees of } K_n \\} = n^{n-2}',
      note: '3 labelled trees on 3 vertices (3¹, the exhaustion), 16 on 4 (4²), 125 on 5, 1296 on 6. The spanning-tree reading: a labelled tree on n vertices IS a spanning tree of Kₙ — K₃ owns 3, K₄ owns 16 (7.3\u2019s register). The proof belongs to Combinatorics — Prüfer\u2019s 1918 correspondence: named forward, never re-taught.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'tree', def: 'A connected acyclic graph. On n vertices it carries exactly E = V − 1 edges — connectivity demands at least n − 1, acyclicity refuses more. The pinned register: V = {R, A, B, C, D, E, F}, E = {RA, RB, AC, AD, BE, BF} — 7 vertices, 6 edges; every edge is load-bearing, and deleting any one splits the graph.' },
        { term: 'forest', def: 'An acyclic graph — a disjoint union of trees, one per component. A forest on V vertices with c components carries E = V − c edges; the tree is the c = 1 case. Deleting RA from the register leaves a forest of two components, {A, C, D} and {R, B, E, F}: 7 vertices, 5 edges, 5 = 7 − 2.' },
        { term: 'root', def: 'The distinguished vertex a tree is read from, once the tree is rooted. The root is the ancestor of every other vertex and the level-0 vertex: R in the pinned register. Rooting is a choice of vantage point — the same graph re-rooted at C carries a completely different level census, height and leaf count, while every edge stays fixed.' },
        { term: 'parent and child', def: 'In a rooted tree, every vertex v other than the root is the child of exactly one vertex — the next vertex on v\u2019s unique path up to the root — and that vertex is v\u2019s parent. Register: R parents A and B; A parents C and D; B parents E and F. Every vertex but the root is exactly one parent\u2019s child — the rooted reading of E = V − 1.' },
        { term: 'sibling', def: 'Two vertices sharing a parent. The register\u2019s sibling pairs are exactly its parent-groups: A with B, C with D, E with F. Siblings are the natural candidates for ordering (the left/right children of a binary tree) and for the subtrees that hang side by side under one parent.' },
        { term: 'ancestor and descendant', def: 'u is an ancestor of v when u lies on v\u2019s upward path to the root — the root is an ancestor of everyone — and v is then u\u2019s descendant. Register: the ancestors of D are A then R; the descendants of B are E and F; R\u2019s descendants are all six other vertices. The ancestor-or-self relation is a partial order — the tree is its Hasse diagram flipped, the chapter 5 (5.3–5.4) inheritance.' },
        { term: 'leaf', def: 'A rooted-tree vertex with no children. The register\u2019s leaf census: C, D, E, F — four leaves. A rooted word, not a graph word: a leaf is defined by owning no children, not by graph degree 1 — re-rooting at C moves the leaf census to D, E, F (three) while every degree stays fixed.' },
        { term: 'internal vertex', def: 'A rooted-tree vertex with at least one child. The register\u2019s internal census: R, A, B — three internal vertices, each owning exactly two children. The partition with the leaves gives n = i + l, read 7 = 3 + 4; the two-edge-count on a full binary tree gives i = l − 1, read 3 = 4 − 1.' },
        { term: 'level and height', def: 'The level of v is the edge-length of the path from the root down to v (the root sits at level 0); the height h is the deepest level reached. The register: levels 0, 1, 2 with census 1, 2, 4, height h = 2 — counted in edges, the convention every bound uses. Re-rooted at C: levels 0..4, census 1, 1, 2, 1, 2, height 4.' },
        { term: 'm-ary tree, full, complete', def: 'An m-ary tree bounds every internal vertex at m children (binary: m = 2, ordered left and right); full means exactly m children per internal vertex; complete means full with every leaf at the same level. The register is full binary and complete: R owns A, B; A owns C, D; B owns E, F; the four leaves all at level 2 — the census 1, 2, 4.' },
        { term: 'the counting laws', def: 'n = i + l always; full m-ary: n = mi + 1, i = (n − 1)/m, l = (m − 1)i + 1; full binary: i = l − 1. The register: 7 = 3 + 4, (7 − 1)/2 = 3, 3 = 4 − 1. The level bound: level i carries at most m to the i vertices; at height $h$: at most $2^h$ leaves and $2^{h+1} - 1$ vertices (binary) — the register wears both maxima: 4 leaves, 7 vertices, the complete tree.' },
        { term: 'Cayley\u2019s formula', def: 'The number of labelled trees on n vertices is n to the n − 2: 3 on 3 vertices, 16 on 4, 125 on 5. Equivalently Kₙ owns n to the n − 2 spanning trees — K₃ owns 3, K₄ owns 16. Met honestly here by exhaustion; the proof — Prüfer\u2019s 1918 sequence correspondence — is named forward to Combinatorics, which owns it.' },
        { term: 'binary search tree', def: 'A binary tree carrying keys with the property: at every vertex, the left subtree\u2019s keys are smaller and the right subtree\u2019s larger. The pinned register: keys 5, 3, 8, 1, 4, 7, 9 landing as the complete tree; search 4 walks 5 → 3 → 4 in three comparisons, at most h + 1 = 3 = ⌈log2 8⌉ on 7 keys. Data Structures owns the implementations — named, never re-taught.' },
        { term: 'subtree', def: 'The tree rooted at any vertex v: v together with all its descendants and the edges between them. The register: the subtree at A is {A, C, D} with edges AC, AD; the subtree at a leaf is the single vertex. Every subtree of a tree is a tree — the fact the recursive definition (basis: one vertex; recursion: a new root above existing roots) is built on.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one defined the tree twice — connected and acyclic, with the four characterizations any three of which buy the fourth — on the pinned register of 7 vertices and 6 edges, degrees R 2, A 3, B 3 and the four leaves at 1, handshake audit 12 = 2 × 6, forest lemma E = V − c, and the rooted vocabulary built name by name, with the level census 1, 2, 4 and the height h = 2. Section two re-rooted the same graph at C — census 1, 1, 2, 1, 2, height 4, internal four, leaves three — and named the recursive definition, the subtree, the ancestor order (chapter 5\u2019s inheritance), and the model census of four worlds. Section three stated and proved the counting laws: $n = i + l$ with $7 = 3 + 4$; the full-binary law $i = l - 1$ with $3 = 4 - 1$, by the two-edge-count; the full m-ary law $i = (n - 1)/m$ with $(7 - 1)/2 = 3$; the level bound; and the extremal laws — $2^h = 4$ leaves, $2^{h+1} - 1 = 7$ vertices, height floor $\\lceil \\log_2 8 \\rceil - 1 = 2$ — every ceiling worn by the complete register. Section four met Cayley honestly: 3 labelled trees on three vertices by exhaustion, 16 on four, $n^{n-2}$ stated and the proof named forward to Combinatorics, Prüfer\u2019s correspondence the owner. Section five opened the CS doorstep: the BST on 5, 3, 8, 1, 4, 7, 9, search 4 at 5 → 3 → 4 in three comparisons against the ceiling $\\lceil \\log_2 8 \\rceil = 3$, with the heap, the trie and the B-tree censused and Data Structures named as the owner. Section six read the exam register\u2019s three costumes and named the chapter arc. The vocabulary is yours; the laws are proved; the ceilings are priced. Lesson 7.2 takes the readings — preorder, inorder, postorder — and turns this tree into every list a program needs; everything it builds stands on the words this lesson taught you to use cold.',
    },
  ],
}
