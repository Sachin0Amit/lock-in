import type { Chapter, Lesson } from '../../../types'

/**
 * Discrete Mathematics — chapter 7 "Trees" (CLOSED COMPLETE by the MATHS
 * LANE DM RUN 7, 2026-12-15 — the owner's whole-book directive; the
 * three-seat chapter authored by the swarm with one disaster ridden: the
 * original dm701/dm702 authorings were lost to a sandbox recycle before
 * their shelter push, re-authored from the banked specs the same session;
 * dm703's partial was rescued from the recycle's staged saves and its tail
 * completed by the orchestrator — the shelter-law lesson learned and
 * honored: every seat pushed the moment it landed).
 *
 * The three seats: 7.1 'Rooted and Binary Trees' (dm701 — 15,165 words,
 * the full binary register R-A/B-C..F with 7 vertices and 6 edges, the
 * handshake audit 12 = 2 x 6, the internal 3 / leaf 4 census with the
 * full-binary law i => i + 1, the extremal laws 2^h = 4 and 2^(h+1) - 1
 * = 7, the four tree characterizations with the engine's unique-path
 * check C-A-R-B-E, Cayley 3/16 by exhaustion with n^(n-2) named forward
 * to Combinatorics, the BST register 5-3-8-1-4-7-9, key 01032); 7.2
 * 'Traversals and Applications' (dm702 — 16,955 words, the expression
 * tree (a + b) x (c - d) with all three traversal orders engine-verified,
 * the postfix evaluation (2 + 3) x (9 - 4) = 25 run on the stack, the
 * 8-coin decision tree at ceil(log2 8) = 3 weighings with the height
 * bound and the sorting lower bound named forward to Algorithms, the BST
 * register's three search walks with the inorder = sorted-order theorem,
 * the prefix-property census with the Kraft equality 1/2 + 1/4 + 1/4 = 1
 * and Huffman named forward, key 01302); 7.3 'Spanning Trees: Prim and
 * Kruskal' (dm703 — 15,471 words, the weighted register a..f with weights
 * 1..9 all distinct, Kruskal's run with the union-find census 6 makes /
 * 5 unions / 4 refusals, Prim's settling order a(0) c(2) b(1) d(6) e(3)
 * f(4) with the SAME edge set — the agreement theorem, the cut and
 * cycle properties both proved by the exchange argument and witnessed,
 * the exhaustive uniqueness (total 16, unique), the MST != shortest-paths
 * warn with the 6.6 cross-reference, Boruvka 1926 named, Cayley's K4 = 16
 * spanning trees, key 01034).
 *
 * Chapter total 47,591 words; 25 body + 10 solution code-computed SVGs
 * (35 total, XML-audited clean); 45 exercises in the pinned ladder
 * (L1x2 L2x2 L3x3 L4x3 L5x3 L6x2 per seat); pins engine scripts/pins_dm7.py
 * 66/66 ALL GREEN (the verify-first law); the three keys 01032/01302/01034
 * free + one-repeat + pairwise distinct on the live library census.
 * Chapters 8-10 planned (ch.8 'Boolean Algebra and Logic Circuits' next
 * per the pointer). Lesson ids use the dm- prefix (verified unused across
 * the library).
 */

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
  parts.push(dm701Halo(424, 224, 'in edges', 8.5, dm701c.orange, 'middle', '700'))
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
  parts.push(dm701Txt(380, 432, 'the degree census: R 2, A 3, B 3 and the four leaves at degree 1 — the handshake audit 12 = 2 × 6 ran before the prose; the level census reads 1, 2, 4 and the height h = 2', 8.75, dm701c.tealInk, 'middle'))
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
  parts.push(dm701Txt(380, 446, 'one drawing, every relation: the root R parents A and B; A parents C and D; B parents E and F — every arrow runs parent to child, and every vertex but the root is exactly one parent\u2019s child', 8.0, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(380, 464, 'the census: siblings share a parent — A with B, C with D, E with F; the ancestors of E are B then R; R, A, B internal (three), C, D, E, F leaves (four); the level of D is 2, the height 2', 8.36, dm701c.tealInk, 'middle'))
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
  parts.push(dm701Txt(380, 374.1, 'the equivalence: a forest on V vertices with c components carries E = V − c — so acyclic with E = V − 1 forces c', 8.0, dm701c.ink, 'middle', '700'),
  dm701Txt(380, 384.6, '= 1 (panel 3), and a connected graph with a cycle could spare an edge, so E = V − 1 forbids cycles (panel 2)', 8.0, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(380, 392, 'the engine checked the register on all four before the prose: one component, no cycle, 6 = 7 − 1, and exactly one simple path from C to E — C-A-R-B-E; the full finite proof is the L6 ladder\u2019s summit', 8.0, dm701c.tealInk, 'middle'))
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
  parts.push(dm701Txt(380, 468, 'the READING moved: rooted at C the level census becomes 1, 1, 2, 1, 2, the height climbs from 2 to 4, R drops to an internal vertex at level 2, and the leaf census shrinks to D, E, F — three', 8.0, dm701c.tealInk, 'middle'))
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
  parts.push(dm701Txt(380, 444, 'the two-edge-count proof: E = n − 1 (every vertex but the root is one parent\u2019s child) and E = 2i (every internal vertex owns exactly two children) — one pile of edges, two groupings, so 2i = n − 1', 8.0, dm701c.ink, 'middle', '700'))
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
  parts.push(dm701Txt(380, 440.1, 'why labelled matters: with the name-tags off, the three drawings on the left are one tree — the path on 3 vertices;', 8.0, dm701c.ink, 'middle', '700'),
  dm701Txt(380, 450.6, 'with the tags on, the census reads 3 = 3¹, and it is the tags, not the shape, that do the counting', 8.0, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(380, 458.1, 'the honest meeting: this lesson counts by exhaustion and states the law nⁿ⁻² — the bijection that proves it, Prüfer’s sequence encoding, belongs to the Combinatorics book: named forward, never re-taught', 7.0, dm701c.tealInk, 'middle'))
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
  parts.push(dm701Txt(380, 366.1, 'four worlds, one shape: each names a ROOT — the ancestor, the root folder, the CEO, the start symbol — and', 8.0, dm701c.ink, 'middle', '700'),
  dm701Txt(380, 376.6, 'reads the whole structure downward from it: one root, every other vertex exactly one parent’s child', 8.0, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(380, 384, 'the CS shelf lives here: file systems and parse trees are first-class data structures — Data Structures owns the implementations and Operating Systems the file systems: named, never re-taught', 8.0, dm701c.tealInk, 'middle'))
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
  parts.push(dm701Txt(380, 444, 'the doorstep idea: keep every left subtree smaller and every right subtree larger, and each comparison sends the search down a single path — binary search on a sorted array, wearing a tree', 8.0, dm701c.ink, 'middle', '700'))
  parts.push(dm701Txt(380, 462, 'the bound, engine-pinned: a complete tree on 7 keys has height 2, so no search exceeds 3 comparisons — the ceiling ⌈log2 8⌉ = 3 that binary search on 7 sorted items pays', 8.59, dm701c.tealInk, 'middle'))
  parts.push(dm701Txt(380, 488, 'the register is the R..F tree relabelled: 7 vertices, 6 edges, E = V − 1 — the same complete shape carrying sorted keys; the traversals that read it are lesson 7.2\u2019s own', 9.54, dm701c.ink, 'middle'))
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
  parts.push(dm701Txt(380, 338.1, 'the law never needed completeness: any full binary tree counts its edges once by parents (2i) and once by children (n − 1), and the two counts agree — so i = l − 1 holds on every full binary tree, complete or not', 7.0, dm701c.ink, 'middle', '700'))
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
  parts.push(dm701Txt(380, 320, 'the equivalence at work: each pair certified P6 a tree without mentioning the other two — any three of the four characterizations imply the fourth, and the L6 ladder proves it on the finite case', 8.0, dm701c.ink, 'middle', '700'))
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
  parts.push(dm701Txt(380, 320, 'the worst case is honest: the complete tree on 7 keys has height 2, so every search — found or absent — costs at most 3 comparisons: the logarithmic doorstep, engine-pinned as ⌈log2 8⌉ = 3', 8.0, dm701c.ink, 'middle', '700'))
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

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm702 traversal-world hues per the master plan;  */
/* consts named dm702c / f702 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm702c = {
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
const f702 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm702 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm702Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm702c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f702}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm702Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm702c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f702}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm702c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm702Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm702c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm702Dot = (x: number, y: number, color = dm702c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm702Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm702Badge = (
  x: number, y: number, s: string,
  fill = dm702c.panel, stroke = dm702c.teal, color = dm702c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm702Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm702Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm702Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm702c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm702Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm702Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** the seven-vertex R..F register of lesson 7.1, drawn small inside a panel */
const dm702TreeRF = (cx: number, top: number): Record<string, [number, number]> => {
  const at: Record<string, [number, number]> = {
    R: [cx, top], A: [cx - 48, top + 72], B: [cx + 48, top + 72],
    C: [cx - 72, top + 144], D: [cx - 24, top + 144], E: [cx + 24, top + 144], F: [cx + 72, top + 144],
  }
  return at
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the three walks on the R..F register: three panels, */
/* each the same tree with its visit numbers, each its order strip     */
/* ------------------------------------------------------------------ */
const dm702F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm702Txt(380, 18, 'THE THREE WALKS ON THE R..F REGISTER — ROOT FIRST, ROOT BETWEEN, ROOT LAST', 12.5, dm702c.ink, 'middle', '700'))
  const edges: Array<[string, string]> = [['R', 'A'], ['R', 'B'], ['A', 'C'], ['A', 'D'], ['B', 'E'], ['B', 'F']]
  const walk = [
    { x: 26, name: 'PREORDER — ROOT, LEFT, RIGHT', rule: 'pre(r) = r, pre(L), pre(R)', order: 'R A C D B E F', color: dm702c.green, q: 'the copy order', nums: { R: 1, A: 2, C: 3, D: 4, B: 5, E: 6, F: 7 } },
    { x: 269, name: 'INORDER — LEFT, ROOT, RIGHT', rule: 'in(r) = in(L), r, in(R)', order: 'C A D R E B F', color: dm702c.teal, q: 'the sorted order', nums: { C: 1, A: 2, D: 3, R: 4, E: 5, B: 6, F: 7 } },
    { x: 512, name: 'POSTORDER — LEFT, RIGHT, ROOT', rule: 'post(r) = post(L), post(R), r', order: 'C D A E F B R', color: dm702c.orange, q: 'the evaluation order', nums: { C: 1, D: 2, A: 3, E: 4, F: 5, B: 6, R: 7 } },
  ]
  for (const w of walk) {
    parts.push(dm702Rect(w.x, 38, 222, 300, 10, dm702c.panel, 0.4, dm702c.sep, 1.6))
    parts.push(dm702Txt(w.x + 111, 58, w.name, 9.5, dm702c.tealInk, 'middle', '700'))
    const at = dm702TreeRF(w.x + 111, 88)
    for (const [u, v] of edges) parts.push(dm702Line(at[u][0], at[u][1], at[v][0], at[v][1], dm702c.green, 2.2))
    for (const s of ['R', 'A', 'B', 'C', 'D', 'E', 'F']) {
      const [x, y] = at[s]
      parts.push(dm702Rect(x - 13, y - 13, 26, 26, 8, dm702c.white, 1, dm702c.tealInk, 2))
      parts.push(dm702Txt(x, y + 5, s, 13, dm702c.ink, 'middle', '700'))
      parts.push(dm702Dot(x + 13, y - 13, w.color, 8.5))
      parts.push(dm702Txt(x + 13, y - 9.5, String(w.nums[s]), 9, dm702c.white, 'middle', '700'))
    }
    parts.push(dm702Txt(w.x + 111, 258, w.rule, 10, dm702c.tealInk, 'middle', '700'))
    parts.push(dm702Txt(w.x + 111, 282, w.order, 13, w.color, 'middle', '700'))
    parts.push(dm702Txt(w.x + 111, 302, w.q, 9.5, dm702c.mid, 'middle'))
  }
  parts.push(dm702Rect(26, 352, 708, 58, 8, dm702c.panel2, 0.9, dm702c.amber, 1.8))
  parts.push(dm702Txt(380, 371, 'the same seven vertices, three readings: preorder R A C D B E F puts every parent before its children; postorder C D A E F B R puts every parent last', 9.5, dm702c.ink, 'middle', '700'))
  parts.push(dm702Txt(380, 387, 'inorder C A D R E B F drops each root between its subtrees — the reading that will sort a binary search tree later in this lesson', 9.5, dm702c.tealInk, 'middle'))
  parts.push(dm702Txt(380, 403, 'each order is the same three-line recursion with the root moved — all three lists engine-verified before a word of this prose', 9.5, dm702c.mid, 'middle'))
  return dm702Svg(760, 416, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the expression tree (a + b) × (c − d), with the    */
/* three orders as chip strips and the bracket trap priced             */
/* ------------------------------------------------------------------ */
const dm702F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm702Txt(380, 18, 'THE EXPRESSION TREE FOR (a + b) × (c − d) — ONE TREE, THREE NOTATIONS', 12.5, dm702c.ink, 'middle', '700'))
  // left panel — the tree
  parts.push(dm702Rect(26, 38, 404, 322, 10, dm702c.panel, 0.4, dm702c.sep, 1.6))
  parts.push(dm702Txt(228, 58, 'OPERANDS AT THE LEAVES, OPERATORS AT THE INTERNAL VERTICES', 10, dm702c.tealInk, 'middle', '700'))
  const at: Record<string, [number, number]> = {
    X: [228, 100], P: [150, 186], M: [306, 186], a: [104, 268], b: [196, 268], c: [260, 268], d: [352, 268],
  }
  const edges: Array<[string, string]> = [['X', 'P'], ['X', 'M'], ['P', 'a'], ['P', 'b'], ['M', 'c'], ['M', 'd']]
  for (const [u, v] of edges) parts.push(dm702Line(at[u][0], at[u][1], at[v][0], at[v][1], dm702c.green, 2.6))
  const opGlyph: Record<string, string> = { X: '×', P: '+', M: '−' }
  for (const s of ['X', 'P', 'M']) {
    const [x, y] = at[s]
    parts.push(dm702Rect(x - 15, y - 15, 30, 30, 9, dm702c.panel2, 1, dm702c.orange, 2.4))
    parts.push(dm702Txt(x, y + 6, opGlyph[s], 16, dm702c.ink, 'middle', '700'))
    parts.push(dm702Txt(x + 25, y - 12, s, 9, dm702c.orange, 'middle', '700'))
  }
  for (const s of ['a', 'b', 'c', 'd']) {
    const [x, y] = at[s]
    parts.push(dm702Rect(x - 14, y - 14, 28, 28, 9, dm702c.white, 1, dm702c.teal, 2.4))
    parts.push(dm702Txt(x, y + 5, s, 14, dm702c.tealInk, 'middle', '700'))
  }
  parts.push(dm702Txt(228, 318, 'infix, with brackets: (a + b) × (c − d) — the engine letters: X = ×, P = +, M = −', 9.5, dm702c.mid, 'middle'))
  // right panel — the three readings as chip strips
  parts.push(dm702Rect(448, 38, 286, 322, 10, dm702c.white, 0.9, dm702c.sep, 1.6))
  const orders = [
    { y: 76, name: 'PREORDER — the Polish prefix', toks: ['×', '+', 'a', 'b', '−', 'c', 'd'], color: dm702c.green },
    { y: 166, name: 'INORDER — the bracket-hungry infix', toks: ['a', '+', 'b', '×', 'c', '−', 'd'], color: dm702c.teal },
    { y: 256, name: 'POSTORDER — the postfix, reverse Polish', toks: ['a', 'b', '+', 'c', 'd', '−', '×'], color: dm702c.orange },
  ]
  for (const o of orders) {
    parts.push(dm702Txt(591, o.y, o.name, 9.5, dm702c.tealInk, 'middle', '700'))
    o.toks.forEach((t, i) => {
      const x = 488 + i * 34
      parts.push(dm702Rect(x, o.y + 12, 30, 28, 7, dm702c.panel, 1, o.color, 1.8))
      parts.push(dm702Txt(x + 15, o.y + 31, t, 13, dm702c.ink, 'middle', '700'))
    })
  }
  parts.push(dm702Txt(591, 330, 'the machine\u2019s two favourites carry no brackets at all', 9.5, dm702c.mid, 'middle'))
  // census strip
  parts.push(dm702Rect(26, 374, 708, 56, 8, dm702c.panel2, 0.9, dm702c.amber, 1.8))
  parts.push(dm702Txt(380, 393, 'the bracket trap: a + b × c − d read without brackets is a different value — (1 + 2) × (3 − 4) = −3, but 1 + 2 × 3 − 4 = 3', 9.5, dm702c.ink, 'middle', '700'))
  parts.push(dm702Txt(380, 409, 'the preorder and postorder readings never need brackets or precedence: the ORDER of the symbols carries the shape — why machines prefer them', 9.5, dm702c.tealInk, 'middle'))
  return dm702Svg(760, 438, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the postfix evaluation run: the token string       */
/* 2 3 + 9 4 − × and the stack state after each token, verdict 25      */
/* ------------------------------------------------------------------ */
const dm702F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm702Txt(380, 18, 'THE POSTFIX RUN — 2 3 + 9 4 − × — ONE STACK, ONE PASS, THE VERDICT 25', 12.5, dm702c.ink, 'middle', '700'))
  const run: Array<{ t: string; s: Array<[string, boolean]> }> = [
    { t: '2', s: [['2', false]] },
    { t: '3', s: [['2', false], ['3', false]] },
    { t: '+', s: [['5', true]] },
    { t: '9', s: [['5', true], ['9', false]] },
    { t: '4', s: [['5', true], ['9', false], ['4', false]] },
    { t: '−', s: [['5', true], ['5', true]] },
    { t: '×', s: [['25', true]] },
  ]
  run.forEach((step, i) => {
    const x = 26 + i * 98
    const last = i === run.length - 1
    parts.push(dm702Rect(x, 42, 94, 268, 9, last ? dm702c.panel2 : dm702c.panel, 0.9, last ? dm702c.orange : dm702c.sep, 1.8))
    parts.push(dm702Rect(x + 27, 58, 40, 26, 7, dm702c.white, 1, dm702c.tealInk, 1.8))
    parts.push(dm702Txt(x + 47, 76, step.t, 13, dm702c.ink, 'middle', '700'))
    parts.push(dm702Txt(x + 47, 102, 'after ' + step.t, 8.5, dm702c.tealInk, 'middle', '700'))
    for (let k = 0; k < 3; k++) {
      const cy = 284 - k * 30
      const val = step.s[k]
      if (val) {
        parts.push(dm702Rect(x + 13, cy - 12, 68, 26, 6, val[1] ? dm702c.panel2 : dm702c.white, 1, val[1] ? dm702c.orange : dm702c.green, 2))
        parts.push(dm702Txt(x + 47, cy + 4.5, val[0], 12.5, dm702c.ink, 'middle', '700'))
      } else {
        parts.push(dm702Rect(x + 13, cy - 12, 68, 26, 6, dm702c.faint, 0.25, dm702c.faint, 1.2))
      }
    }
    parts.push(dm702Txt(x + 47, 307, 'stack', 8, dm702c.mid, 'middle', '600'))
  })
  parts.push(dm702Badge(380, 348, 'THE VERDICT: (2 + 3) × (9 − 4) = 5 × 5 = 25', dm702c.panel, dm702c.green, dm702c.green, 10))
  parts.push(dm702Rect(26, 366, 708, 56, 8, dm702c.panel2, 0.9, dm702c.amber, 1.8))
  parts.push(dm702Txt(380, 385, 'operands stack up untouched; an operator pops the top two — the second pop is its LEFT operand — and pushes the result', 9.5, dm702c.ink, 'middle', '700'))
  parts.push(dm702Txt(380, 401, 'the run: 2 and 3 stack, the plus makes 5; then 9 and 4 stack, the minus makes a second 5; the times multiplies 5 × 5 = 25', 9.5, dm702c.tealInk, 'middle'))
  parts.push(dm702Txt(380, 417, 'no brackets, no precedence rules, one left-to-right pass, one stack — the postfix promise', 9.5, dm702c.mid, 'middle'))
  return dm702Svg(760, 430, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the 8-coin decision tree: three weighings, the     */
/* perfectly balanced binary tree of height 3, eight verdict leaves   */
/* ------------------------------------------------------------------ */
const dm702F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm702Txt(380, 18, 'THE 8-COIN DECISION TREE — THREE WEIGHINGS, EIGHT VERDICTS, HEIGHT EXACTLY 3', 12.5, dm702c.ink, 'middle', '700'))
  const weigh = (x: number, y: number, w: number, l1: string, l2: string): string =>
    dm702Rect(x - w / 2, y - 21, w, 42, 9, dm702c.white, 1, dm702c.teal, 2.2) +
    dm702Txt(x, y - 5, l1, 9.5, dm702c.tealInk, 'middle', '700') +
    dm702Txt(x, y + 11, l2, 10.5, dm702c.ink, 'middle', '700')
  const leaf = (x: number, y: number, s: string): string =>
    dm702Rect(x - 30, y - 13, 60, 26, 7, dm702c.panel2, 1, dm702c.orange, 1.8) +
    dm702Txt(x, y + 4, s, 10.5, dm702c.ink, 'middle', '700')
  // edges under the chips
  const root: [number, number] = [380, 74]
  const l1n: Array<[number, number]> = [[200, 158], [560, 158]]
  const l2n: Array<[number, number]> = [[110, 242], [290, 242], [470, 242], [650, 242]]
  const leaves: Array<[number, number]> = []
  for (let i = 0; i < 8; i++) leaves.push([65 + i * 90, 326])
  for (const n of l1n) parts.push(dm702Line(root[0], root[1] + 21, n[0], n[1] - 21, dm702c.green, 2.2))
  l2n.forEach((n, i) => parts.push(dm702Line(l1n[Math.floor(i / 2)][0], l1n[Math.floor(i / 2)][1] + 21, n[0], n[1] - 21, dm702c.green, 2.2)))
  leaves.forEach((n, i) => parts.push(dm702Line(l2n[Math.floor(i / 2)][0], l2n[Math.floor(i / 2)][1] + 21, n[0], n[1] - 13, dm702c.green, 2.2)))
  // edge labels — the pan that sank holds the dud
  parts.push(dm702Halo(292, 110, 'left pan lighter — dud among 1,2,3,4', 9, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Halo(468, 110, 'right pan lighter — dud among 5,6,7,8', 9, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Halo(140, 194, 'L', 9, dm702c.orange, 'middle', '700'))
  parts.push(dm702Halo(240, 194, 'R', 9, dm702c.orange, 'middle', '700'))
  parts.push(dm702Halo(520, 194, 'L', 9, dm702c.orange, 'middle', '700'))
  parts.push(dm702Halo(620, 194, 'R', 9, dm702c.orange, 'middle', '700'))
  for (const n of leaves) parts.push(dm702Halo(n[0] - 18, n[1] - 34, 'L', 8.5, dm702c.orange, 'middle', '700'))
  // the nodes
  parts.push(weigh(root[0], root[1], 186, 'WEIGH 1', '{1,2,3,4} vs {5,6,7,8}'))
  parts.push(weigh(l1n[0][0], l1n[0][1], 170, 'WEIGH 2', '{1,2} vs {3,4}'))
  parts.push(weigh(l1n[1][0], l1n[1][1], 170, 'WEIGH 2', '{5,6} vs {7,8}'))
  parts.push(weigh(l2n[0][0], l2n[0][1], 130, 'WEIGH 3', '1 vs 2'))
  parts.push(weigh(l2n[1][0], l2n[1][1], 130, 'WEIGH 3', '3 vs 4'))
  parts.push(weigh(l2n[2][0], l2n[2][1], 130, 'WEIGH 3', '5 vs 6'))
  parts.push(weigh(l2n[3][0], l2n[3][1], 130, 'WEIGH 3', '7 vs 8'))
  for (let i = 0; i < 8; i++) parts.push(leaf(leaves[i][0], leaves[i][1], 'coin ' + (i + 1)))
  // depth ruler
  parts.push(dm702Line(30, 74, 30, 326, dm702c.faint, 1.4, '4 4'))
  parts.push(dm702Txt(30, 68, 'h = 0', 8, dm702c.mid, 'middle', '600'))
  parts.push(dm702Txt(30, 152, 'h = 1', 8, dm702c.mid, 'middle', '600'))
  parts.push(dm702Txt(30, 236, 'h = 2', 8, dm702c.mid, 'middle', '600'))
  parts.push(dm702Txt(30, 320, 'h = 3', 8, dm702c.mid, 'middle', '600'))
  // census strip
  parts.push(dm702Rect(26, 356, 708, 58, 8, dm702c.panel2, 0.9, dm702c.amber, 1.8))
  parts.push(dm702Txt(380, 375, 'every leaf one verdict — coin 1 through coin 8 — and every verdict sits at depth 3: the perfectly balanced tree of height exactly 3', 9.5, dm702c.ink, 'middle', '700'))
  parts.push(dm702Txt(380, 391, 'the bound is tight: a binary tree of height h has at most 2ʰ leaves, so 8 leaves force height at least ⌈log₂ 8⌉ = 3 — three weighings, no less', 9.5, dm702c.tealInk, 'middle'))
  parts.push(dm702Txt(380, 407, 'a two-weighing scheme would cap at 2² = 4 verdicts — 4 is less than 8, so the third weighing is not cleverness, it is forced', 9.5, dm702c.mid, 'middle'))
  return dm702Svg(760, 422, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the BST register: insert 5, 3, 8, 1, 4, 7, 9,     */
/* the property shaded at the root, the insertion ledger at the right */
/* ------------------------------------------------------------------ */
const dm702F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm702Txt(380, 18, 'THE BST REGISTER — INSERT 5, 3, 8, 1, 4, 7, 9 — THE COMPLETE TREE OF HEIGHT 2', 12.5, dm702c.ink, 'middle', '700'))
  // left panel — the tree
  parts.push(dm702Rect(26, 38, 420, 322, 10, dm702c.panel, 0.4, dm702c.sep, 1.6))
  parts.push(dm702Txt(236, 58, 'EVERY LEFT DESCENDANT UNDER ITS ANCESTOR, EVERY RIGHT DESCENDANT OVER', 9.5, dm702c.tealInk, 'middle', '700'))
  const at: Record<string, [number, number]> = {
    '5': [236, 96], '3': [156, 176], '8': [316, 176], '1': [116, 256], '4': [196, 256], '7': [276, 256], '9': [356, 256],
  }
  const edges: Array<[string, string]> = [['5', '3'], ['5', '8'], ['3', '1'], ['3', '4'], ['8', '7'], ['8', '9']]
  parts.push(dm702Rect(80, 136, 152, 140, 12, dm702c.faint, 0.28, dm702c.green, 1.2))
  parts.push(dm702Rect(246, 136, 152, 140, 12, dm702c.faint, 0.28, dm702c.orange, 1.2))
  parts.push(dm702Txt(156, 300, 'keys 1, 3, 4 — all under 5', 8.5, dm702c.green, 'middle', '700'))
  parts.push(dm702Txt(322, 300, 'keys 7, 8, 9 — all over 5', 8.5, dm702c.orange, 'middle', '700'))
  for (const [u, v] of edges) parts.push(dm702Line(at[u][0], at[u][1], at[v][0], at[v][1], dm702c.green, 2.6))
  for (const s of ['5', '3', '8', '1', '4', '7', '9']) {
    const [x, y] = at[s]
    parts.push(dm702Rect(x - 14, y - 14, 28, 28, 9, dm702c.white, 1, dm702c.tealInk, 2.2))
    parts.push(dm702Txt(x, y + 5, s, 14, dm702c.ink, 'middle', '700'))
  }
  parts.push(dm702Txt(236, 340, 'the same property repeats at 3 and at 8 — and at every vertex down', 9, dm702c.mid, 'middle'))
  // right panel — the insertion ledger
  parts.push(dm702Rect(466, 38, 268, 322, 10, dm702c.white, 0.9, dm702c.sep, 1.6))
  parts.push(dm702Txt(600, 58, 'THE SEVEN INSERTIONS, WALKED', 10, dm702c.tealInk, 'middle', '700'))
  const ledger: Array<[string, boolean]> = [
    ['insert 5 — the root', false],
    ['insert 3 — 3 under 5, left of 5', true],
    ['insert 8 — 8 over 5, right of 5', false],
    ['insert 1 — under 5, under 3, left of 3', true],
    ['insert 4 — under 5, over 3, right of 3', false],
    ['insert 7 — over 5, under 8, left of 8', true],
    ['insert 9 — over 5, over 8, right of 8', false],
  ]
  ledger.forEach((row, i) => {
    const y = 84 + i * 30
    parts.push(dm702Rect(480, y - 12, 240, 25, 6, row[1] ? dm702c.panel : dm702c.panel2, 0.9, row[1] ? dm702c.green : dm702c.amber, 1.4))
    parts.push(dm702Txt(600, y + 4, row[0], 9.5, dm702c.ink, 'middle', '700'))
  })
  parts.push(dm702Txt(600, 300, 'height 2 — the complete tree: ⌈log₂ 8⌉ − 1 = 2', 10, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Txt(600, 320, 'inorder: 1 3 4 5 7 8 9 — sorted', 10.5, dm702c.green, 'middle', '700'))
  // census strip
  parts.push(dm702Rect(26, 374, 708, 56, 8, dm702c.panel2, 0.9, dm702c.amber, 1.8))
  parts.push(dm702Txt(380, 393, 'the BST property: at every vertex, the entire left subtree is under it and the entire right subtree is over it — ancestors, not just children', 9.5, dm702c.ink, 'middle', '700'))
  parts.push(dm702Txt(380, 409, 'the payoff is the sorted inorder: reading 1 3 4 5 7 8 9 out of the same seven keys the insertions stacked — the theorem of section four', 9.5, dm702c.tealInk, 'middle'))
  return dm702Svg(760, 438, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the three search walks on the BST register:       */
/* 4 found, 6 absent, 9 found — three comparisons each                */
/* ------------------------------------------------------------------ */
const dm702F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm702Txt(380, 18, 'THE THREE SEARCH WALKS — 4 FOUND, 6 ABSENT, 9 FOUND — THREE COMPARISONS EACH', 12.5, dm702c.ink, 'middle', '700'))
  const panels = [
    { x: 26, name: 'SEARCH 4 — FOUND', color: dm702c.orange, walk: '5 → 3 → 4', verdict: 'FOUND — 3 comparisons', vcolor: dm702c.green },
    { x: 269, name: 'SEARCH 6 — ABSENT', color: dm702c.red, walk: '5 → 8 → 7', verdict: 'ABSENT — 3 comparisons', vcolor: dm702c.red },
    { x: 512, name: 'SEARCH 9 — FOUND', color: dm702c.green, walk: '5 → 8 → 9', verdict: 'FOUND — 3 comparisons', vcolor: dm702c.green },
  ]
  for (const p of panels) {
    parts.push(dm702Rect(p.x, 38, 222, 306, 10, dm702c.panel, 0.4, dm702c.sep, 1.6))
    parts.push(dm702Txt(p.x + 111, 58, p.name, 10, dm702c.tealInk, 'middle', '700'))
    const cx = p.x + 111
    const at: Record<string, [number, number]> = {
      '5': [cx, 92], '3': [cx - 48, 166], '8': [cx + 48, 166],
      '1': [cx - 72, 240], '4': [cx - 24, 240], '7': [cx + 24, 240], '9': [cx + 72, 240],
    }
    const edges: Array<[string, string]> = [['5', '3'], ['5', '8'], ['3', '1'], ['3', '4'], ['8', '7'], ['8', '9']]
    for (const [u, v] of edges) parts.push(dm702Line(at[u][0], at[u][1], at[v][0], at[v][1], dm702c.faint, 2))
    // the walked edges, in the panel colour, as arrows
    const walked: Array<[string, string]> = p.name.includes('6') ? [['5', '8'], ['8', '7']] : p.name.includes('4') ? [['5', '3'], ['3', '4']] : [['5', '8'], ['8', '9']]
    for (const [u, v] of walked) parts.push(dm702Arrow(at[u][0] * 0.72 + at[v][0] * 0.28, at[u][1] * 0.72 + at[v][1] * 0.28, at[v][0] * 0.8 + at[u][0] * 0.2, at[v][1] * 0.8 + at[u][1] * 0.2, p.color, 2.6))
    const onPath: Record<string, number> = p.name.includes('6') ? { '5': 1, '8': 2, '7': 3 } : p.name.includes('4') ? { '5': 1, '3': 2, '4': 3 } : { '5': 1, '8': 2, '9': 3 }
    for (const s of ['5', '3', '8', '1', '4', '7', '9']) {
      const [x, y] = at[s]
      const on = onPath[s] !== undefined
      parts.push(dm702Rect(x - 14, y - 14, 28, 28, 9, on ? dm702c.white : dm702c.paper, on ? 1 : 0.7, on ? dm702c.tealInk : dm702c.sep, on ? 2.4 : 1.4))
      parts.push(dm702Txt(x, y + 5, s, 13, on ? dm702c.ink : dm702c.mid, 'middle', on ? '700' : '500'))
      if (on) {
        parts.push(dm702Dot(x + 13, y - 13, p.color, 8.5))
        parts.push(dm702Txt(x + 13, y - 9.5, String(onPath[s]), 9, dm702c.white, 'middle', '700'))
      }
    }
    if (p.name.includes('6')) {
      parts.push(dm702Arrow(at['7'][0] - 4, at['7'][1] + 16, at['7'][0] - 30, at['7'][1] + 52, dm702c.red, 2.2, '4 3'))
      parts.push(dm702Rect(at['7'][0] - 66, at['7'][1] + 56, 84, 22, 6, dm702c.white, 1, dm702c.red, 1.6))
      parts.push(dm702Txt(at['7'][0] - 24, at['7'][1] + 71, 'null — the slot', 9, dm702c.red, 'middle', '700'))
    }
    parts.push(dm702Txt(cx, 276, p.walk, 12, p.color, 'middle', '700'))
    parts.push(dm702Badge(cx, 331, p.verdict, dm702c.panel, p.vcolor, p.vcolor, 8.5))
  }
  parts.push(dm702Rect(26, 356, 708, 58, 8, dm702c.panel2, 0.9, dm702c.amber, 1.8))
  parts.push(dm702Txt(380, 375, 'the walk rule: under the vertex go left, over it go right — the comparisons are the numbered dots: three per walk, found or not', 9.5, dm702c.ink, 'middle', '700'))
  parts.push(dm702Txt(380, 391, 'search 6 dies at 7: 6 is under 7, and 7\u2019s left child is null — the honest absent verdict still costs its three comparisons', 9.5, dm702c.tealInk, 'middle'))
  parts.push(dm702Txt(380, 407, 'every walk on this register costs at most height + 1 = 3 = ⌈log₂ 8⌉ comparisons — the complete-tree promise', 9.5, dm702c.mid, 'middle'))
  return dm702Svg(760, 422, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the degenerate chain trap: sorted input 1..7 builds */
/* a path of height 6 beside the balanced register of height 2         */
/* ------------------------------------------------------------------ */
const dm702F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm702Txt(380, 18, 'THE CHAIN TRAP — THE SAME SEVEN KEYS, A PATH OF HEIGHT 6 OR A TREE OF HEIGHT 2', 12.5, dm702c.ink, 'middle', '700'))
  // left panel — the degenerate chain
  parts.push(dm702Rect(26, 38, 350, 322, 10, dm702c.panel, 0.4, dm702c.sep, 1.6))
  parts.push(dm702Txt(201, 58, 'SORTED INPUT 1, 2, 3, 4, 5, 6, 7 — THE CHAIN', 9.5, dm702c.tealInk, 'middle', '700'))
  const chain: Array<[number, number]> = []
  for (let i = 0; i < 7; i++) chain.push([62 + i * 38, 104 + i * 30])
  for (let i = 0; i < 6; i++) parts.push(dm702Arrow(chain[i][0] + 8, chain[i][1] + 10, chain[i + 1][0] - 8, chain[i + 1][1] - 10, dm702c.red, 2.2))
  chain.forEach((c, i) => {
    parts.push(dm702Rect(c[0] - 13, c[1] - 13, 26, 26, 8, dm702c.white, 1, dm702c.red, 2.2))
    parts.push(dm702Txt(c[0], c[1] + 5, String(i + 1), 13, dm702c.ink, 'middle', '700'))
  })
  parts.push(dm702Line(322, 100, 322, 296, dm702c.red, 1.4, '4 4'))
  parts.push(dm702Txt(322, 92, 'height 6', 9, dm702c.red, 'middle', '700'))
  parts.push(dm702Txt(201, 322, 'every new key over the last — each insert hangs right: a path, not a tree', 9, dm702c.mid, 'middle'))
  parts.push(dm702Badge(201, 348, 'SEARCH 7: ALL 7 COMPARISONS — THE TRAP', dm702c.panel2, dm702c.red, dm702c.red, 8.5))
  // right panel — the balanced register
  parts.push(dm702Rect(396, 38, 338, 322, 10, dm702c.panel, 0.4, dm702c.sep, 1.6))
  parts.push(dm702Txt(565, 58, 'BALANCED INPUT 5, 3, 8, 1, 4, 7, 9 — THE REGISTER', 9.5, dm702c.tealInk, 'middle', '700'))
  const at: Record<string, [number, number]> = {
    '5': [565, 100], '3': [495, 184], '8': [635, 184], '1': [455, 264], '4': [535, 264], '7': [595, 264], '9': [675, 264],
  }
  const edges: Array<[string, string]> = [['5', '3'], ['5', '8'], ['3', '1'], ['3', '4'], ['8', '7'], ['8', '9']]
  for (const [u, v] of edges) parts.push(dm702Line(at[u][0], at[u][1], at[v][0], at[v][1], dm702c.green, 2.6))
  for (const s of ['5', '3', '8', '1', '4', '7', '9']) {
    const [x, y] = at[s]
    parts.push(dm702Rect(x - 14, y - 14, 28, 28, 9, dm702c.white, 1, dm702c.tealInk, 2.2))
    parts.push(dm702Txt(x, y + 5, s, 14, dm702c.ink, 'middle', '700'))
  }
  parts.push(dm702Txt(565, 300, 'height 2 — the complete tree of 7.1\u2019s census', 9.5, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Badge(565, 330, 'WORST SEARCH 3 = ⌈log₂ 8⌉', dm702c.panel, dm702c.green, dm702c.green, 9))
  // census strip
  parts.push(dm702Rect(26, 374, 708, 56, 8, dm702c.panel2, 0.9, dm702c.amber, 1.8))
  parts.push(dm702Txt(380, 393, 'the same seven keys, two shapes: sorted insertion builds a chain of height 6 that pays up to 7 comparisons — n comparisons, the linear trap', 9.5, dm702c.ink, 'middle', '700'))
  parts.push(dm702Txt(380, 409, 'the logarithm law ⌈log₂(n + 1)⌉ belongs to BALANCED trees only — Data Structures owns the rebalancing craft (AVL, red-black) that keeps it honest', 9.5, dm702c.tealInk, 'middle'))
  return dm702Svg(760, 438, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the prefix-code panel: {0, 10, 11} every          */
/* codeword a leaf, against {0, 01, 11} whose 01 runs through 0       */
/* ------------------------------------------------------------------ */
const dm702F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm702Txt(380, 18, 'THE PREFIX PANEL — {0, 10, 11} EVERY CODEWORD A LEAF; {0, 01, 11} THE VIOLATION', 12.5, dm702c.ink, 'middle', '700'))
  // left panel — the legal code
  parts.push(dm702Rect(26, 38, 350, 318, 10, dm702c.panel, 0.4, dm702c.sep, 1.6))
  parts.push(dm702Txt(201, 58, 'THE LEGAL CODE {0, 10, 11} — CODEWORDS AT THE LEAVES', 9.5, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Dot(201, 96, dm702c.tealInk, 7))
  parts.push(dm702Txt(201, 84, 'root', 8.5, dm702c.mid, 'middle', '600'))
  parts.push(dm702Line(201, 96, 122, 178, dm702c.green, 2.6))
  parts.push(dm702Line(201, 96, 282, 178, dm702c.green, 2.6))
  parts.push(dm702Line(282, 178, 242, 262, dm702c.green, 2.6))
  parts.push(dm702Line(282, 178, 324, 262, dm702c.green, 2.6))
  parts.push(dm702Halo(156, 130, '0', 10, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Halo(248, 130, '1', 10, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Halo(252, 216, '0', 10, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Halo(312, 216, '1', 10, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Rect(96, 178, 52, 28, 9, dm702c.white, 1, dm702c.green, 2.4))
  parts.push(dm702Txt(122, 197, '0', 14, dm702c.ink, 'middle', '700'))
  parts.push(dm702Dot(282, 178, dm702c.tealInk, 7))
  parts.push(dm702Rect(216, 262, 52, 28, 9, dm702c.white, 1, dm702c.green, 2.4))
  parts.push(dm702Txt(242, 281, '10', 14, dm702c.ink, 'middle', '700'))
  parts.push(dm702Rect(298, 262, 52, 28, 9, dm702c.white, 1, dm702c.green, 2.4))
  parts.push(dm702Txt(324, 281, '11', 14, dm702c.ink, 'middle', '700'))
  parts.push(dm702Badge(201, 326, 'PREFIX PROPERTY — KRAFT 1/2 + 1/4 + 1/4 = 1', dm702c.panel, dm702c.green, dm702c.green, 8.5))
  // right panel — the violation
  parts.push(dm702Rect(396, 38, 338, 318, 10, dm702c.panel, 0.4, dm702c.sep, 1.6))
  parts.push(dm702Txt(565, 58, 'THE VIOLATION {0, 01, 11} — 0 STARTS 01', 9.5, dm702c.red, 'middle', '700'))
  parts.push(dm702Dot(565, 96, dm702c.tealInk, 7))
  parts.push(dm702Txt(565, 84, 'root', 8.5, dm702c.mid, 'middle', '600'))
  parts.push(dm702Line(565, 96, 486, 178, dm702c.green, 2.6))
  parts.push(dm702Line(565, 96, 646, 178, dm702c.green, 2.6))
  parts.push(dm702Line(646, 178, 682, 262, dm702c.green, 2.6))
  parts.push(dm702Halo(518, 130, '0', 10, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Halo(612, 130, '1', 10, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Halo(674, 216, '1', 10, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Rect(460, 178, 52, 28, 9, dm702c.white, 1, dm702c.green, 2.4))
  parts.push(dm702Txt(486, 197, '0', 14, dm702c.ink, 'middle', '700'))
  parts.push(dm702Dot(646, 178, dm702c.tealInk, 7))
  parts.push(dm702Rect(656, 262, 52, 28, 9, dm702c.white, 1, dm702c.green, 2.4))
  parts.push(dm702Txt(682, 281, '11', 14, dm702c.ink, 'middle', '700'))
  // the impossible branch through the leaf 0
  parts.push(dm702Arrow(486, 192, 512, 250, dm702c.red, 2.2, '4 3'))
  parts.push(dm702Halo(500, 224, '1', 10, dm702c.red, 'middle', '700'))
  parts.push(dm702Rect(486, 252, 52, 28, 9, dm702c.panel2, 1, dm702c.red, 2.2))
  parts.push(dm702Txt(512, 271, '01', 14, dm702c.red, 'middle', '700'))
  parts.push(dm702Txt(565, 326, 'the path to 01 runs THROUGH the codeword 0 — impossible for leaves', 8.5, dm702c.red, 'middle', '700'))
  // census strip
  parts.push(dm702Rect(26, 374, 708, 56, 8, dm702c.panel2, 0.9, dm702c.amber, 1.8))
  parts.push(dm702Txt(380, 393, 'a code is a leaf-reading: walk the stream bit by bit from the root, and each leaf completes a codeword — the prefix property is the leaf condition', 9.5, dm702c.ink, 'middle', '700'))
  parts.push(dm702Txt(380, 409, 'legal: no codeword starts another, so no codeword\u2019s path can pass through another — the decode is instant, no lookahead, no brackets', 9.5, dm702c.tealInk, 'middle'))
  return dm702Svg(760, 438, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the traversal census on the new M..S register  */
/* ------------------------------------------------------------------ */
const dm702S1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm702Txt(380, 18, 'THE NEW REGISTER — ROOT M, CHILDREN N AND O, LEAVES P, Q, R, S', 12, dm702c.ink, 'middle', '700'))
  const at: Record<string, [number, number]> = {
    M: [380, 86], N: [298, 166], O: [462, 166], P: [256, 246], Q: [340, 246], R: [420, 246], S: [504, 246],
  }
  const edges: Array<[string, string]> = [['M', 'N'], ['M', 'O'], ['N', 'P'], ['N', 'Q'], ['O', 'R'], ['O', 'S']]
  for (const [u, v] of edges) parts.push(dm702Line(at[u][0], at[u][1], at[v][0], at[v][1], dm702c.green, 2.4))
  for (const s of ['M', 'N', 'O', 'P', 'Q', 'R', 'S']) {
    const [x, y] = at[s]
    parts.push(dm702Rect(x - 13, y - 13, 26, 26, 8, dm702c.white, 1, dm702c.tealInk, 2))
    parts.push(dm702Txt(x, y + 5, s, 13, dm702c.ink, 'middle', '700'))
  }
  parts.push(dm702Txt(380, 294, 'preorder M N P Q O R S', 12, dm702c.green, 'middle', '700'))
  parts.push(dm702Txt(380, 314, 'inorder P N Q M R O S', 12, dm702c.teal, 'middle', '700'))
  parts.push(dm702Txt(380, 334, 'postorder P Q N R S O M', 12, dm702c.orange, 'middle', '700'))
  return dm702Svg(760, 348, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a new postfix run: 5 1 2 + 4 × + 3 − → 14      */
/* ------------------------------------------------------------------ */
const dm702S2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm702Txt(380, 18, 'THE NEW RUN — 5 1 2 + 4 × + 3 − — ONE STACK, NINE TOKENS, THE VERDICT 14', 12, dm702c.ink, 'middle', '700'))
  const run: Array<{ t: string; s: Array<[string, boolean]> }> = [
    { t: '5', s: [['5', false]] },
    { t: '1', s: [['5', false], ['1', false]] },
    { t: '2', s: [['5', false], ['1', false], ['2', false]] },
    { t: '+', s: [['5', false], ['3', true]] },
    { t: '4', s: [['5', false], ['3', true], ['4', false]] },
    { t: '×', s: [['5', false], ['12', true]] },
    { t: '+', s: [['17', true]] },
    { t: '3', s: [['17', true], ['3', false]] },
    { t: '−', s: [['14', true]] },
  ]
  run.forEach((step, i) => {
    const x = 26 + i * 76
    const last = i === run.length - 1
    parts.push(dm702Rect(x, 42, 72, 252, 8, last ? dm702c.panel2 : dm702c.panel, 0.9, last ? dm702c.orange : dm702c.sep, 1.6))
    parts.push(dm702Rect(x + 18, 56, 36, 24, 7, dm702c.white, 1, dm702c.tealInk, 1.8))
    parts.push(dm702Txt(x + 36, 72, step.t, 12, dm702c.ink, 'middle', '700'))
    for (let k = 0; k < 3; k++) {
      const cy = 274 - k * 28
      const val = step.s[k]
      if (val) {
        parts.push(dm702Rect(x + 8, cy - 11, 56, 24, 6, val[1] ? dm702c.panel2 : dm702c.white, 1, val[1] ? dm702c.orange : dm702c.green, 1.8))
        parts.push(dm702Txt(x + 36, cy + 4, val[0], 11.5, dm702c.ink, 'middle', '700'))
      } else {
        parts.push(dm702Rect(x + 8, cy - 11, 56, 24, 6, dm702c.faint, 0.25, dm702c.faint, 1.1))
      }
    }
  })
  parts.push(dm702Badge(380, 330, 'THE VERDICT: 5 + (1 + 2) × 4 − 3 = 5 + 12 − 3 = 14', dm702c.panel, dm702c.green, dm702c.green, 9.5))
  parts.push(dm702Txt(380, 360, 'the machine never read a bracket — the order carried the shape, and the two pluses fired at the right moments', 9.5, dm702c.tealInk, 'middle'))
  return dm702Svg(760, 374, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the search-cost audit on a new BST:            */
/* insert 4, 2, 6, 1, 3, 5, 7 — three walks, the bound audited         */
/* ------------------------------------------------------------------ */
const dm702S3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm702Txt(380, 18, 'THE NEW BST — INSERT 4, 2, 6, 1, 3, 5, 7 — THE SEARCH-COST AUDIT', 12, dm702c.ink, 'middle', '700'))
  parts.push(dm702Rect(26, 38, 420, 322, 10, dm702c.panel, 0.4, dm702c.sep, 1.6))
  const at: Record<string, [number, number]> = {
    '4': [236, 96], '2': [156, 176], '6': [316, 176], '1': [116, 256], '3': [196, 256], '5': [276, 256], '7': [356, 256],
  }
  const edges: Array<[string, string]> = [['4', '2'], ['4', '6'], ['2', '1'], ['2', '3'], ['6', '5'], ['6', '7']]
  for (const [u, v] of edges) parts.push(dm702Line(at[u][0], at[u][1], at[v][0], at[v][1], dm702c.green, 2.4))
  for (const s of ['4', '2', '6', '1', '3', '5', '7']) {
    const [x, y] = at[s]
    parts.push(dm702Rect(x - 14, y - 14, 28, 28, 9, dm702c.white, 1, dm702c.tealInk, 2))
    parts.push(dm702Txt(x, y + 5, s, 14, dm702c.ink, 'middle', '700'))
  }
  parts.push(dm702Txt(236, 316, 'height 2, seven vertices — the complete tree again, keys 1..7 spread level by level', 9, dm702c.mid, 'middle'))
  parts.push(dm702Rect(466, 38, 268, 322, 10, dm702c.white, 0.9, dm702c.sep, 1.6))
  parts.push(dm702Txt(600, 58, 'THE AUDIT — THREE WALKS, ONE BOUND', 10, dm702c.tealInk, 'middle', '700'))
  const audit = [
    ['search 3: 4 → 2 → 3 — found', '3 comparisons', dm702c.green],
    ['search 8: 4 → 6 → 7 — absent', '3 comparisons', dm702c.red],
    ['search 1: 4 → 2 → 1 — found', '3 comparisons', dm702c.green],
  ]
  audit.forEach((row, i) => {
    const y = 90 + i * 46
    parts.push(dm702Rect(480, y - 14, 240, 36, 7, dm702c.panel, 0.9, row[2], 1.6))
    parts.push(dm702Txt(600, y - 1, row[0], 9.5, dm702c.ink, 'middle', '700'))
    parts.push(dm702Txt(600, y + 14, row[1], 9, row[2], 'middle', '700'))
  })
  parts.push(dm702Txt(600, 240, 'every walk costs at most 3 = ⌈log₂ 8⌉', 10, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Txt(600, 260, 'the complete register\u2019s height is 2,', 9.5, dm702c.mid, 'middle'))
  parts.push(dm702Txt(600, 276, 'so no walk exceeds height + 1 = 3', 9.5, dm702c.mid, 'middle'))
  parts.push(dm702Txt(600, 312, 'inorder: 1 2 3 4 5 6 7 — sorted', 11, dm702c.green, 'middle', '700'))
  return dm702Svg(760, 372, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the height-bound ladder: trees of heights      */
/* 0, 1, 2 hold at most 1, 2, 4 leaves — each level doubles the cap    */
/* ------------------------------------------------------------------ */
const dm702S4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm702Txt(380, 18, 'THE LADDER — A BINARY TREE OF HEIGHT h HOLDS AT MOST 2ʰ LEAVES', 12, dm702c.ink, 'middle', '700'))
  // panel 1 — height 0
  parts.push(dm702Rect(26, 40, 222, 250, 10, dm702c.panel, 0.4, dm702c.sep, 1.6))
  parts.push(dm702Txt(137, 60, 'HEIGHT 0 — THE SINGLE LEAF', 9.5, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Rect(123, 140, 28, 28, 9, dm702c.white, 1, dm702c.green, 2.2))
  parts.push(dm702Txt(137, 159, 'L', 13, dm702c.ink, 'middle', '700'))
  parts.push(dm702Txt(137, 210, 'leaf count 1 = 2⁰', 11, dm702c.green, 'middle', '700'))
  parts.push(dm702Txt(137, 232, 'the base case of the induction', 9, dm702c.mid, 'middle'))
  // panel 2 — height 1
  parts.push(dm702Rect(269, 40, 222, 250, 10, dm702c.panel, 0.4, dm702c.sep, 1.6))
  parts.push(dm702Txt(380, 60, 'HEIGHT 1 — TWO LEAVES AT MOST', 9.5, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Dot(380, 110, dm702c.tealInk, 6))
  parts.push(dm702Line(380, 110, 344, 190, dm702c.green, 2.2))
  parts.push(dm702Line(380, 110, 416, 190, dm702c.green, 2.2))
  parts.push(dm702Rect(330, 190, 28, 28, 9, dm702c.white, 1, dm702c.green, 2.2))
  parts.push(dm702Txt(344, 209, 'L', 13, dm702c.ink, 'middle', '700'))
  parts.push(dm702Rect(402, 190, 28, 28, 9, dm702c.white, 1, dm702c.green, 2.2))
  parts.push(dm702Txt(416, 209, 'L', 13, dm702c.ink, 'middle', '700'))
  parts.push(dm702Txt(380, 252, 'leaf count 2 = 2¹', 11, dm702c.green, 'middle', '700'))
  parts.push(dm702Txt(380, 274, 'one root, two leaf children', 9, dm702c.mid, 'middle'))
  // panel 3 — height 2
  parts.push(dm702Rect(512, 40, 222, 250, 10, dm702c.panel, 0.4, dm702c.sep, 1.6))
  parts.push(dm702Txt(623, 60, 'HEIGHT 2 — FOUR LEAVES AT MOST', 9.5, dm702c.tealInk, 'middle', '700'))
  parts.push(dm702Dot(623, 106, dm702c.tealInk, 6))
  parts.push(dm702Line(623, 106, 587, 162, dm702c.green, 2.2))
  parts.push(dm702Line(623, 106, 659, 162, dm702c.green, 2.2))
  parts.push(dm702Dot(587, 162, dm702c.tealInk, 5))
  parts.push(dm702Dot(659, 162, dm702c.tealInk, 5))
  const leafX = [569, 605, 641, 677]
  for (let i = 0; i < 4; i++) parts.push(dm702Line(i < 2 ? 587 : 659, 162, leafX[i], 224, dm702c.green, 2.2))
  for (const lx of leafX) {
    parts.push(dm702Rect(lx - 11, 224, 22, 22, 8, dm702c.white, 1, dm702c.green, 2))
    parts.push(dm702Txt(lx, 240, 'L', 11, dm702c.ink, 'middle', '700'))
  }
  parts.push(dm702Txt(623, 272, 'leaf count 4 = 2²', 11, dm702c.green, 'middle', '700'))
  parts.push(dm702Txt(623, 292, 'and 8 at height 3, 16 at height 4 …', 9, dm702c.mid, 'middle'))
  // census strip
  parts.push(dm702Rect(26, 306, 708, 50, 8, dm702c.panel2, 0.9, dm702c.amber, 1.8))
  parts.push(dm702Txt(380, 324, 'each added level doubles the leaf capacity: 1, 2, 4, 8, 16 … — so L leaves force height at least ⌈log₂ L⌉', 9.5, dm702c.ink, 'middle', '700'))
  parts.push(dm702Txt(380, 342, 'for L = 8: 2² = 4 is under 8 but 2³ = 8 reaches it — so the height is exactly 3, and no weighing scheme can beat the bound', 9.5, dm702c.tealInk, 'middle'))
  return dm702Svg(760, 366, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 7.2 — traversals and applications        */
/* ------------------------------------------------------------------ */
export const lessonDm702: Lesson = {
  id: 'dm-traversals-and-applications',
  number: '7.2',
  title: 'Traversals and Applications',
  concepts: [
    'preorder, inorder, postorder',
    'the expression tree and postfix notation',
    'decision trees and the height bound',
    'binary search trees',
    'the prefix property and codes',
    'the traversal census — which order answers which question',
  ],
  objectives: [
    'Define preorder, inorder and postorder recursively — visit the root before, between and after its subtrees — and compute all three orders on the pinned seven-vertex R..F register and on the expression tree, by hand and against the engine.',
    'Read an expression tree as a notation machine: postorder yields the postfix (reverse Polish) string, preorder the Polish prefix, and one stack left-to-right evaluates the pinned register (2 + 3) × (9 − 4) = 25 without a single bracket.',
    'Prove the decision-tree height bound h ≥ ⌈log₂ L⌉ for L leaves, price the 8-coin register at 3 weighings and binary search on 15 items at 4 comparisons, and name the sorting lower bound honestly as Ω(n log n).',
    'Build a binary search tree insert-by-insert on the register 5, 3, 8, 1, 4, 7, 9, walk the three searches for 4, 6 and 9, witness the inorder-is-sorted theorem, and price the degenerate-chain trap against the balanced promise.',
    'Test a binary code for the prefix property — no codeword starts another — with the census {0, 10, 11} legal against {0, 01, 11} in violation, and state the Kraft equality 1/2 + 1/4 + 1/4 = 1 on the full register.',
    'Name which traversal answers which question — preorder copies, inorder sorts, postorder evaluates and frees — and place the traversal, postfix and search-cost censuses on the GATE CS register the exercises drill.',
  ],
  prerequisites: ['dm-rooted-and-binary-trees', 'dm-recursive-algorithms-and-their-correctness'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The tree stands built: lesson 7.1 rooted it, drew its levels, counted its leaves against the powers of two, and pinned its census on the seven-vertex register — root R, children A and B, the four leaves C through F. But a tree in a warehouse is inventory; a tree in use is a schedule of visits. Every data structure ever built on a tree — the file system your operating system walks, the document object model your browser walks, the parse tree your compiler walks, the search tree your database walks, the code tree your compression tool walks — lives or dies by one question: in WHAT ORDER do you visit the vertices? This lesson answers it completely, and the answer is unexpectedly clean: for a binary tree there are exactly three natural answers, three one-line recursions called preorder, inorder and postorder, and between them they answer essentially every order-question computer science asks of a tree. The machinery was banked two chapters ago: lesson 3.1 taught the recursive definition — a base case, a recursive clause — and this lesson is that machinery earning its keep, three times over, on one shape.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine before a word of this prose existed. First, the three walks themselves, defined recursively and computed cold on both registers: the R..F register of 7.1 with preorder R A C D B E F, inorder C A D R E B F and postorder C D A E F B R, and the expression tree for (a + b) × (c − d) with its three readings — the engine verified all six lists. Second, the expression tree read as a notation machine: its postorder is the postfix (reverse Polish) notation a b + c d − ×, its preorder the Polish prefix, and a single stack run on the values 2, 3, 9, 4 evaluates to (2 + 3) × (9 − 4) = 25 with no brackets anywhere. Third, decision trees: the 8-coin register at exactly 3 weighings, the height bound h ≥ ⌈log₂ L⌉ for L leaves, binary search on 15 items at 4 comparisons, and the sorting lower bound named forward to Algorithms. Fourth, binary search trees: the register 5, 3, 8, 1, 4, 7, 9 built insert-by-insert, its three search walks for 4, 6 and 9 — three comparisons each — the inorder-equals-sorted theorem witnessed as 1 3 4 5 7 8 9, and the degenerate chain trap priced honestly. Fifth, prefix codes: the property that no codeword starts another, the legal register {0, 10, 11} against the violation {0, 01, 11}, and the Kraft equality 1/2 + 1/4 + 1/4 = 1. Sixth, the exam shape: the GATE CS register, which prices traversal orders on a drawn tree, postfix evaluation and BST search costs at levels four and five — and the chapter arc forward to 7.3\u2019s weighted world.',
    },
    /* -------------------------------------------------------------- */
    /* 1. THE THREE WALKS                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Three Walks' },
    {
      kind: 'para',
      text: 'A tree holds its vertices in levels, but almost every use of a tree needs a LINE: one vertex after another, each visited exactly once, the whole shape flattened into a list that a machine can store, print, compare or evaluate. That flattening is a TRAVERSAL, and the entire subject of this lesson begins with a deceptively small observation: for a binary tree there are exactly three natural ways to schedule the visit, and they differ only in where the root goes. Visit the root, then its left subtree, then its right — preorder. Left subtree, root, right — inorder. Left, right, and the root only once both subtrees are done — postorder. Three splice positions for the root, three orders, and between them essentially every order-question computer science asks of a tree. The definitions are recursive definitions of exactly the kind lesson 3.1 taught — a base case (the empty tree is read as the empty list) and a recursive clause (read the pieces, splice the root at the chosen position) — and the algorithms are recursive algorithms of exactly the kind lesson 3.3 certified correct, three lines each, terminating because every call shrinks the tree.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Preorder, inorder, postorder',
      text: 'Let $T$ be a binary tree with root $r$, left subtree $T_L$ and right subtree $T_R$; the empty tree is read as the empty list. The PREORDER reading is $r$, then preorder($T_L$), then preorder($T_R$). The INORDER reading is inorder($T_L$), then $r$, then inorder($T_R$). The POSTORDER reading is postorder($T_L$), then postorder($T_R$), then $r$. Thus each order is the same three-line recursion with the root spliced first, between, or last — and every vertex appears exactly once in each reading, because the two subtrees partition everything except the root, and the root is read exactly at its splice. The three names are literal: PRE means before the subtrees, IN means between them, POST means after them.',
    },
    {
      kind: 'para',
      text: 'Run all three on the pinned register — the seven-vertex full binary tree of lesson 7.1: root $R$, children $A$ and $B$, the four leaves $C$, $D$, $E$, $F$ hanging under $A$ and $B$. Preorder, unrolled honestly: the reading of the whole tree is $R$, then the preorder of the $A$-subtree, then the preorder of the $B$-subtree. The $A$-subtree is $A$ over leaves $C$ and $D$, so its preorder is $A$, $C$, $D$; the $B$-subtree gives $B$, $E$, $F$; spliced: R A C D B E F. Inorder: the $A$-subtree reads $C$, then $A$, then $D$ (the root between), the $B$-subtree reads $E$, $B$, $F$, and the root $R$ drops between the two readings: C A D R E B F. Postorder: the $A$-subtree reads $C$, $D$, then $A$ last; the $B$-subtree reads $E$, $F$, then $B$ last; and the root $R$ comes only after both: C D A E F B R. The chapter engine ran these recursions before a word of this prose was written; the three lists above are its output, verbatim, and Figure F1 draws them as numbered walks on the register.',
    },
    {
      kind: 'example',
      title: 'Illustration — the census read cold, by hand',
      steps: [
        'Take the register: root R; the left subtree the A-tree (A over the leaves C and D); the right subtree the B-tree (B over the leaves E and F).',
        'Preorder: root first — R — then recurse left (A, then its leaves C and D), then right (B, then E and F): R A C D B E F.',
        'Check inorder: left subtree first, read as C A D; the root R between; the right reading E B F: C A D R E B F.',
        'Now, postorder: both subtrees before the root — C D A from the left, E F B from the right, and R last: C D A E F B R.',
        'Hence the audit: all three lists match the engine — preorder R A C D B E F, inorder C A D R E B F, postorder C D A E F B R — three lines of recursion, three different lines of output.',
      ],
      answer: 'On the R..F register: preorder R A C D B E F, inorder C A D R E B F, postorder C D A E F B R — the engine\u2019s three lists reproduced by hand from the three splice positions.',
    },
    {
      kind: 'figure',
      caption: 'The three walks as one drawing. Each panel is the same seven-vertex register — root R, children A and B, leaves C through F — carrying the visit numbers of one order: preorder visits R 1st, A 2nd, C 3rd, D 4th, B 5th, E 6th, F 7th, reading R A C D B E F; inorder numbers C 1st, A 2nd, D 3rd, R 4th, E 5th, B 6th, F 7th, reading C A D R E B F; postorder numbers C 1st, D 2nd, A 3rd, E 4th, F 5th, B 6th, R 7th, reading C D A E F B R. Three splice positions for the root, three orders, every vertex visited exactly once in each.',
      svg: dm702F1(
        'The three traversal orders drawn as numbered walks on the seven-vertex R..F register',
        'Three panels, one per order. Each panel draws the same binary tree — R at the top, A and B beneath it, the leaves C, D, E, F at the bottom — with every vertex chip carrying a small numbered dot giving that order\u2019s visit position: preorder first-to-last R, A, C, D, B, E, F; inorder C, A, D, R, E, B, F; postorder C, D, A, E, F, B, R. Beneath each tree its recursive rule (pre of r equals r then left then right, and so on) and the resulting order strip in the panel colour — green, teal, orange. A strip beneath states that the same seven vertices give three readings and that all three lists were engine-verified.',
      ),
    },
    {
      kind: 'para',
      text: 'The second pinned register is smaller in vertices and heavier in meaning: the expression tree for $(a + b) \\times (c - d)$, with the multiplication at the root, the addition at its left child, the subtraction at its right child, and the four operands $a$, $b$, $c$, $d$ at the leaves. The engine reads it three ways and pins all three: preorder X P a b M c d — with the engine letters $X$ for $\\times$, $P$ for $+$, $M$ for $-$, that is the symbol line × + a b − c d; inorder a P b X c M d, the line a + b × c − d; postorder a b P c d M X, the line a b + c d − ×. Hold on to that third line. It carries no brackets, no precedence conventions, nothing but the symbols in a specific order — and in the next section it becomes one of the most consequential strings in the history of computing: the postfix notation that calculators, compilers and virtual machines actually evaluate.',
    },
    {
      kind: 'para',
      text: 'Why three orders, and not one, or seven? Because the three splice positions answer three different questions, and each question is a real workload with a name. The COPY question: to serialize a tree — flatten it to a line now, rebuild the identical tree later — you need every parent to appear BEFORE its children, because a rebuild can only attach a child to a parent it has already built; that is preorder, and it is why file systems, document object models and serialisation formats store their trees preorder. The SORT question: on a binary search tree, whose left subtrees hold the smaller keys and right subtrees the larger, the between-splice reads every vertex with everything smaller before it and everything larger after — the inorder is the sorted order, and section four states and proves that theorem on a pinned register. The EVALUATE and DESTROY question: to evaluate an expression tree you must compute both operands before the operator that joins them; to free a tree\u2019s memory, or to total a directory\u2019s size, you must handle the children before the parent that owns them; that is postorder, the children-first discipline. The census is not decoration — it is a routing table from question to splice position.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census — which order answers which question',
      text: 'PREORDER (root before the subtrees) answers BUILD and COPY: serialize, store, reconstruct — the parent is known first, so the rebuild can attach its children as they arrive; the file system and the DOM walk this way. INORDER (root between the subtrees) answers SORT on a binary search tree: left reading, root, right reading is exactly the ascending order — the theorem of section four. POSTORDER (root after the subtrees) answers EVALUATE, AGGREGATE and FREE: children before parents — evaluate the operands before the operator, total the subdirectories before the directory, release the nodes before the pointer that owns them. Thus the splice position IS the workload: root-first builds, root-between sorts, root-last finishes — three families of questions, three orders, and no fourth splice position exists.',
    },
    {
      kind: 'table',
      caption: 'The traversal census on both pinned registers — every reading engine-verified. Read a row as: the splice rule, then its output on the seven-vertex R..F register, then its output on the expression tree for (a + b) × (c − d) (engine letters first, drawn glyphs second), then the question that order exists to answer.',
      head: ['the order', 'the splice rule', 'the R..F register', 'the expression tree (a + b) × (c − d)', 'the question it answers'],
      rows: [
        ['preorder', '$r$, $L$, $R$', 'R A C D B E F', 'X P a b M c d — × + a b − c d', 'copy the tree: serialize, rebuild'],
        ['inorder', '$L$, $r$, $R$', 'C A D R E B F', 'a P b X c M d — a + b × c − d', 'sort it: the BST\u2019s ascending reading'],
        ['postorder', '$L$, $R$, $r$', 'C D A E F B R', 'a b P c d M X — a b + c d − ×', 'evaluate it: children before parents'],
      ],
    },
    {
      kind: 'para',
      text: 'Name the machinery honestly, because this lesson stands on two earlier ones and the standings are exact. The three definitions are RECURSIVE DEFINITIONS in the precise sense of lesson 3.1 — a base case for the empty tree, a recursive clause that builds each reading from the readings of strictly smaller trees — and their correctness is the three-part certification lesson 3.3 drilled: precondition (the input is a binary tree), invariant (every vertex already read was read exactly once, in its splice position), variant (each recursive call runs on a subtree of strictly smaller height, so the walk terminates). The cost census is worth pinning too, because it explains why traversal is always cheap: each vertex is spliced exactly once, and each edge is crossed at most twice — once descending, once returning — so a tree of $n$ vertices and $n - 1$ edges costs at most $n + 2(n-1)$ visits-and-returns, linear in the size of the tree. No reading of a tree, however clever, can visit fewer than all $n$ vertices — traversal is honest work at honest price: linear, always.',
    },
    /* -------------------------------------------------------------- */
    /* 2. EXPRESSION TREES AND THE POLISH PAIR                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Expression Trees and the Polish Pair' },
    {
      kind: 'para',
      text: 'Arithmetic is written in lines, but it is TRUE in trees. The string $(a + b) \\times (c - d)$ has a shape: two sums, each made of two leaves, joined by a product. The EXPRESSION TREE makes that shape the object itself — the multiplication sits at the root, the addition at its left child, the subtraction at its right, and the four operands $a$, $b$, $c$, $d$ hang at the leaves, each operator\u2019s own operands directly beneath it. The tree is the honest home of the expression: it carries the grouping explicitly, as parentage, with nothing left to convention. The line is just a projection of the tree — a flattening — and the previous section just showed that a tree flattens three natural ways. So one expression has three natural notations: its preorder (the PREFIX notation), its inorder (the INFIX, the one schoolbooks use), and its postorder (the POSTFIX). Two of the three were invented, named and put to work precisely because they need no brackets at all — this section builds them on the pinned register and then runs the postfix through the little machine that made it famous.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Expression tree, prefix, infix, postfix',
      text: 'An EXPRESSION TREE is a binary tree with the operators at the internal vertices and the operands at the leaves, each operator\u2019s operands hanging as its children. The PREFIX (Polish) notation of the expression is its preorder reading; the INFIX is its inorder reading, which needs brackets to name the grouping; the POSTFIX (reverse Polish) notation is its postorder reading. Thus one tree carries three notations, and the two bracket-free ones are read by machines: the postfix scans left to right using one stack, the prefix right to left using one stack — neither ever needs a bracket, a precedence rule, or a lookahead, because the ORDER of the symbols already encodes the shape of the tree.',
    },
    {
      kind: 'para',
      text: 'Read the register three ways — the engine pinned all three lists before this prose was written. Preorder: the root $\\times$ first, then the left subtree\u2019s reading, then the right\u2019s — X P a b M c d, that is × + a b − c d: the PREFIX, the Polish notation proper. Inorder: left reading, root, right reading — a P b X c M d, that is a + b × c − d: the INFIX, the schoolbook line — and notice immediately that this line is ambiguous without brackets, a trap priced two paragraphs down. Postorder: both subtrees before the root — a b P c d M X, that is a b + c d − ×: the POSTFIX, the reverse Polish notation. The prefix and postfix form a mirrored PAIR — the Polish pair, the notation family named for the logician who invented its first half — and between them they bracket the infix from both sides: every operator before its operands (prefix) or every operator after them (postfix), and the infix, with the operator stuck between its operands, is exactly the one reading that cannot survive without brackets. Figure F2 draws the tree and all three strips side by side.',
    },
    {
      kind: 'figure',
      caption: 'The expression register, one tree and three notations. Left — the tree: × at the root (the engine\u2019s X), + (P) at the left child, − (M) at the right, operands a, b, c, d at the four leaves; every operator\u2019s own operands hang directly beneath it. Right — the three readings as chip strips: preorder × + a b − c d (the Polish prefix), inorder a + b × c − d (the bracket-hungry infix), postorder a b + c d − × (the postfix, reverse Polish). The census strip prices the bracket trap on a numeric witness: (1 + 2) × (3 − 4) = −3, but the unbracketed 1 + 2 × 3 − 4 = 3 — same symbols, different value.',
      svg: dm702F2(
        'The expression tree for (a + b) times (c minus d), with its three traversal readings and the bracket trap',
        'Left panel: the expression tree drawn — an orange operator chip labelled the multiplication sign at the root with its engine letter X beside it, plus and minus chips (P and M) at the next level, and teal operand chips a, b, c, d at the leaves; green edges join parent to child. Right panel: three chip strips — the preorder reading multiplication, plus, a, b, minus, c, d; the inorder reading a, plus, b, multiplication, c, minus, d; the postorder reading a, b, plus, c, d, minus, multiplication — each strip labelled with its notation name. A strip beneath states the bracket trap: bracketed one plus two times three minus four equals minus three, unbracketed it equals three; the prefix and postfix orders never need brackets.',
      ),
    },
    {
      kind: 'para',
      text: 'Price the infix trap honestly, because it is the reason the other two notations exist. The inorder of the register reads a + b × c − d, and that flat string names a DIFFERENT value from the tree unless brackets hold the grouping: take the clean witness $a = 1$, $b = 2$, $c = 3$, $d = 4$ — the bracketed tree value is $(1 + 2) \\times (3 - 4) = 3 \\times (-1) = -3$, while the unbracketed infix, read with the usual precedence (multiplication before addition), gives $1 + 2 \\times 3 - 4 = 1 + 6 - 4 = 3$. Same six symbols in the same order — two different values; only the brackets decide. And a delicate footnote the exam register enjoys: with the evaluation numbers of this lesson\u2019s own register — $a = 2$, $b = 3$, $c = 9$, $d = 4$ — the two readings happen to AGREE, both landing at 25: $2 + 3 \\times 9 - 4 = 25$ and $(2 + 3) \\times (9 - 4) = 25$. That agreement is a numerical coincidence, not a law — the 1, 2, 3, 4 witness above disproves the law — and a distractor built on it is exactly the kind of forged reassurance the GATE register sells. Precedence rules patch the infix leak only by convention: they are a table of habits bolted onto the notation. The prefix and postfix have no leak to patch — the operator\u2019s position relative to its operands IS the grouping.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The bracket trap — three censuses the exam sells',
      text: '(1) UNBRACKETED INFIX NAMES ANOTHER TREE: a + b × c − d is the inorder of a DIFFERENT expression tree — the multiplication roots it, the addition sits inside — so reading inorder as expression is only safe when brackets ride along. (2) THE COINCIDENCE TRAP: on the register values 2, 3, 9, 4 the bracketed and unbracketed readings both equal 25 — a distractor can wave this at you; disprove it with 1, 2, 3, 4, where −3 is not 3. (3) THE ORDER MIX: the postfix of (a + b) × (c − d) is a b + c d − × — operands BEFORE their operator, operator last; the distractor a + b c d − × is the inorder with delusions. Write the tree first, read the order off it second, and never bracket what needs no brackets: the prefix and postfix never do.',
    },
    {
      kind: 'para',
      text: 'Now make the postfix earn its keep: evaluate it. Set the register\u2019s variables to the engine\u2019s values $a = 2$, $b = 3$, $c = 9$, $d = 4$, so the tree is $(2 + 3) \\times (9 - 4)$ and its postfix string is 2 3 + 9 4 − ×. The claim worth proving in public: this string can be evaluated by a machine that sees each token once, left to right, holding nothing but a STACK of numbers — no brackets, no precedence table, no backtracking. Operands are pushed and wait; an operator pops the top two values (the top one is its RIGHT operand — order matters for − and ÷), applies itself, and pushes the result back. The algorithm below is the whole machine; the run after it is the whole proof of concept, and the engine pinned the verdict before the prose: $(2 + 3) \\times (9 - 4) = 5 \\times 5 = 25$.',
    },
    {
      kind: 'algorithm',
      title: 'Postfix evaluation — one stack, one pass',
      lines: [
        { code: 'evaluate(tokens):', note: 'tokens = the postfix string, scanned once, left to right' },
        { code: '1   stack ← the empty stack', note: 'the only storage the machine needs' },
        { code: '2   for each token t in tokens, left to right:', note: 'one pass — no lookahead, no backtracking' },
        { code: '3       if t is an operand:', note: 'a number (or a variable\u2019s value)' },
        { code: '4           push(t)', note: 'operands wait on the stack, untouched' },
        { code: '5       else:   # t is a binary operator', note: '+, −, ×, ÷ — any binary operator' },
        { code: '6           b ← pop();  a ← pop()', note: 'the TOP is the RIGHT operand; the pop beneath it is the LEFT' },
        { code: '7           push(a t b)', note: 'compute a t b and leave the result on top' },
        { code: '8   return pop()', note: 'exactly one value remains — it is the answer' },
      ],
      note: 'Why it terminates and why it is right: each token is handled exactly once, and the stack invariant — after each token, the stack holds exactly the values of the completed sub-expressions of the prefix scanned so far, left to right — is preserved by both branches. The run on the register 2 3 + 9 4 − × ends with the single value 25 = (2 + 3) × (9 − 4).',
    },
    {
      kind: 'para',
      text: 'Walk the algorithm on the register, token by token, holding the invariant as you go — the run is drawn in Figure F3 with the stack state after every token. Token 2: an operand, push — the stack reads 2. Token 3: push — 2, 3. Token +: an operator — pop 3, pop 2, compute $2 + 3 = 5$, push — the stack reads 5: the left sub-expression is DONE, its value banked. Token 9: push — 5, 9. Token 4: push — 5, 9, 4. Token −: pop 4, pop 9, compute $9 - 4 = 5$, push — 5, 5: both sub-expressions now sit on the stack, values banked and waiting. Token ×: pop 5, pop 5, compute $5 \\times 5 = 25$, push — 25, and the scan ends. One value on the stack, the invariant\u2019s promised single residue: the value of the whole expression, 25 — $(2 + 3) \\times (9 - 4) = 5 \\times 5 = 25$, engine-pinned before the prose. The two orange 5s in the figure are the two banked sub-results; notice how the machine never held more than three numbers, and never needed to know anything it had already passed.',
    },
    {
      kind: 'figure',
      caption: 'The postfix run as seven panels — one per token, each showing the stack after that token is handled. After 2: the stack reads 2. After 3: 2, 3. After +: the operator pops both and banks the computed 5. After 9 and 4: 5, 9, 4. After −: the second computed 5 (from 9 − 4) joins the first. After ×: the final 25 — the one value left, in the verdict panel. The computed values sit in orange, the waiting operands in green; the whole run is one left-to-right pass, one stack, three numbers of peak storage, no brackets, no precedence table.',
      svg: dm702F3(
        'The postfix evaluation run on 2 3 + 9 4 minus times: the stack after each of the seven tokens, ending at 25',
        'Seven panels, one per token of the postfix string two, three, plus, nine, four, minus, times. Each panel shows the token chip at the top and the stack beneath as up to three stacked cells — green-bordered cells for waiting operands, orange-bordered cells for computed results. The stack states read: after the two, the stack is just two; after the three, two and three; after the plus, the computed five; after the nine, five and nine; after the four, five, nine and four; after the minus, five and the second computed five; after the times, the final twenty-five in an orange-bordered verdict panel. A badge states the verdict: two plus three, times nine minus four, equals five times five, equals twenty-five.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration — the run read cold, with the invariant',
      steps: [
        'Take the postfix string 2 3 + 9 4 − × — the postorder of the register with a = 2, b = 3, c = 9, d = 4 substituted.',
        'Scan: 2 pushes, 3 pushes, the + pops both and pushes 2 + 3 = 5 — after three tokens the stack is exactly the value of the left sub-expression.',
        'Check the invariant: after each token, the stack holds exactly the values of the completed sub-expressions scanned so far, left to right — here just the one 5.',
        'Now, continue: 9 and 4 push, the − pops them and pushes 9 − 4 = 5 — the stack reads 5, 5, the two completed sub-expressions.',
        'Hence the last token: the × pops 5 and 5 and pushes 25 — one value remains, the answer: (2 + 3) × (9 − 4) = 5 × 5 = 25.',
      ],
      answer: 'The run 2, 3, 5, then 5, 9, 4, then 5, 5, then 25: the stack machine evaluates the postfix in one pass with peak storage 3, and the verdict is $(2 + 3) \\times (9 - 4) = 5 \\times 5 = 25$.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The Polish pair — Łukasiewicz 1920s, Hamblin 1957, the HP decade',
      text: 'The bracket-free prefix was invented by Jan Łukasiewicz, the Polish logician, in the 1920s, so that propositional formulas could be written on one line with no parentheses at all — logicians still write $Cpq$ for “if $p$ then $q$” in his notation, and the family name POLISH honours his nationality. The mirrored postfix — REVERSE Polish — was studied and named by Charles Hamblin, an Australian philosopher and computing pioneer, in 1957, as a notation a stack machine could consume directly. The industry decade followed: Hewlett-Packard\u2019s calculators from the late 1960s onward (the HP-35 of 1972 the classic) took reverse Polish entry — you keyed 2, 3, +, 9, 4, −, × and the machine needed no equals key and no precedence logic, because the notation carried everything. Compilers took the same turn internally: expression parsing and code generation run on trees and postfix-like intermediate forms, which is why this section is the arithmetic doorstep of the whole CS shelf.',
    },
    {
      kind: 'para',
      text: 'Name the compiler doorstep precisely, because the CS shelf lives on it. A compiler\u2019s front end PARSES the infix that humans write into exactly this expression tree — the parse tree of the source — and its middle end walks that tree postorder, emitting the machine\u2019s postfix-like code: evaluate both operands, then the operator. The conversion from human infix to machine postfix is itself a classic algorithm — Dijkstra\u2019s shunting-yard algorithm, from the early 1960s, a one-pass stack machine that re-orders the tokens while honouring precedence and brackets; it is the same stack discipline this section already taught, run backwards, and it belongs to the Data Structures and Algorithms shelves by the no-duplication contract. What this lesson owns is the mathematics beneath both machines: the tree IS the expression, the notations are its traversals, the stack evaluation is the postorder discipline, and the correctness argument — the invariant in the algorithm block — is the recursive-correctness craft of lesson 3.3 wearing a stack. Next: the same tree mathematics, asked a different question — how many questions does it take to find an answer?',
    },
    /* -------------------------------------------------------------- */
    /* 3. DECISION TREES AND THE LOGARITHM                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Decision Trees and the Logarithm' },
    {
      kind: 'para',
      text: 'Same mathematics, new costume — and this costume is a classic of the puzzle canon. Eight coins, one of them a dud known to be LIGHTER than the rest; a balance scale; the question: how many weighings does it take to NAME the dud? Any strategy — any plan of what to weigh, what to conclude from each outcome, and what to weigh next — is a tree. Each internal vertex is a question (a weighing), each edge an answer (the outcome you saw), and each LEAF a verdict (the dud is coin $k$). That tree is called a DECISION TREE, and the height of the tree is the worst-case number of questions the strategy asks. The whole puzzle is now a question about tree height — and tree height, lesson 7.1 established, is priced by the logarithm. The census this section pins: the eight-coin strategy tree is the perfectly balanced binary tree of height exactly 3 — three weighings, eight verdicts, every leaf at depth 3 — and no strategy on earth can do it in two, because two questions cannot distinguish eight verdicts.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Decision tree',
      text: 'A DECISION TREE for a problem is a tree in which each internal vertex is labelled with a question to ask, each edge out of a vertex is labelled with one possible answer, and each leaf is labelled with a verdict — an output the strategy commits to when the walk of questions and answers reaches it. Thus a decision tree IS a strategy: start at the root, ask, follow the edge that answers, repeat until a leaf names your verdict. The WORST CASE of the strategy is the height of the tree — the longest root-to-leaf walk — and the number of distinguishable verdicts is the number of leaves $L$.',
    },
    {
      kind: 'para',
      text: 'Build the pinned strategy on the eight coins. Weighing 1: put coins 1, 2, 3, 4 in the left pan and 5, 6, 7, 8 in the right. The dud is lighter and it is somewhere on the scale, so one pan must rise and the other sink: exactly two outcomes, a genuine binary question — the pan that rises holds the dud, four candidates either way. Weighing 2: take the four suspects, weigh two against two: again the rising pan narrows the field — to two candidates. Weighing 3: weigh the last two suspects against each other: the lighter one IS the dud. Three questions, and the tree they build is exactly the perfectly balanced binary tree: height 3, two children at every internal vertex, and all eight verdicts — coin 1 through coin 8 — sitting as leaves at depth 3. Figure F4 draws it whole. The engine pinned the census before the prose: $\\lceil \\log_2 8 \\rceil = 3$ weighings, the balanced tree of height exactly 3, each leaf one verdict.',
    },
    {
      kind: 'figure',
      caption: 'The 8-coin decision tree. The root is weighing 1 — coins 1,2,3,4 against 5,6,7,8 — whose two honest outcomes each name the rising pan (the dud, being lighter, is on it). Weighing 2 splits the four suspects two against two; weighing 3 weighs the last pair; and all eight verdicts — coin 1 through coin 8 — land as leaves at depth 3. The depth ruler on the left marks the three levels; the census strip holds the two facts the engine pinned: the tree is perfectly balanced with height exactly 3 = ⌈log₂ 8⌉, and a two-weighing scheme would cap at 2² = 4 verdicts — 4 is under 8, so the third weighing is forced, not clever.',
      svg: dm702F4(
        'The eight-coin decision tree: three weighings, eight verdict leaves, height exactly three',
        'A binary decision tree of height three. The root chip reads WEIGH 1, coins 1,2,3,4 versus 5,6,7,8, with edges labelled left pan lighter — dud among 1,2,3,4 and right pan lighter — dud among 5,6,7,8. Level 1 holds two WEIGH 2 chips (1,2 versus 3,4 and 5,6 versus 7,8), each with left and right edges. Level 2 holds four WEIGH 3 chips (1 versus 2, 3 versus 4, 5 versus 6, 7 versus 8). Level 3 holds eight orange verdict leaves reading coin 1 through coin 8. A depth ruler at the left marks heights 0, 1, 2, 3. A strip beneath states the census: every leaf one verdict at depth 3, the perfectly balanced tree of height exactly three, the ceiling of log base two of eight, and a two-weighing scheme capped at four verdicts cannot reach eight.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the theorem that makes the census a LAW rather than an observation. A binary tree of height $h$ can hold at most $2^h$ leaves — the level census of lesson 7.1 pushed to its extreme: level 0 holds at most 1 vertex, level 1 at most 2, level 2 at most 4, and so on down to level $h$ at most $2^h$, and leaves can only sit where vertices can. Turn that around: if a strategy must distinguish $L$ verdicts, its tree needs at least $L$ leaves, so $L \\le 2^h$, so $h \\ge \\log_2 L$ — and since the height is a whole number of questions, $h \\ge \\lceil \\log_2 L \\rceil$. For the coins: $L = 8$, and $\\lceil \\log_2 8 \\rceil = 3$. The pinned strategy attains the bound exactly — the bound is TIGHT, and the balanced tree is the shape that attains it: any missing branch at any level wastes a leaf slot, and a strategy with lopsided branches pays MORE than the bound in its worst case.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The decision-tree height bound',
      text: 'A binary decision tree of height $h$ has at most $2^h$ leaves; hence any strategy that must distinguish $L$ verdicts has worst case $h \\ge \\lceil \\log_2 L \\rceil$ questions. Thus the comparison budget is FORCED by the outcome count, whatever the cleverness of the questions: 8 verdicts force 3, 4 verdicts force 2, $L = 2^h$ exactly forces $h$ and no less. Proof sketch, by induction on $h$: at $h = 0$ the tree is a single leaf, 1 leaf $= 2^0$; and a tree of height $h + 1$ is a root over two subtrees of height at most $h$, so it holds at most $2 \\cdot 2^h = 2^{h+1}$ leaves — each level of depth doubles the leaf capacity (the level-six exercise ladder asks for this induction written out in full).',
    },
    {
      kind: 'para',
      text: 'The bound prices every halving strategy, and binary search is the cleanest of them. Lesson 3.3 proved binary search correct on its sorted precondition and drilled the probe census; lesson 7.1 pinned seven sorted items at three probes; the chapter engine now pins the next register: binary search on 15 sorted items takes 4 comparisons in the worst case. Watch the halving force the number: 15 candidates, one comparison against the middle leaves at most 7; the next leaves at most 3; the next at most 1; and the fourth settles it — $15 \\to 7 \\to 3 \\to 1 \\to 0$, four comparisons, and the bound agrees: $\\lceil \\log_2 16 \\rceil = 4$, because a decision tree that must distinguish 16 outcomes (15 found-positions plus the absent verdict) needs height 4. Note the honest census of what the leaves count: for a search that may fail, the leaves are the 15 found-verdicts PLUS the absent-verdict, 16 leaves in all — the search tree of lesson 7.1\u2019s probe census carried exactly the same bookkeeping.',
    },
    {
      kind: 'para',
      text: 'And the heavyweight application: SORTING. A comparison sort — any algorithm that sorts by asking “is $x$ less than $y$?” — is a decision tree: each internal vertex one comparison, each leaf one complete output ordering, and the sort must be PREPARED to output every one of the $n!$ orderings of its input, because some input arrives in each of them. So the sorting tree needs at least $n!$ leaves, and the height bound prices the worst case at $\\lceil \\log_2 n! \\rceil$ comparisons. Stirling\u2019s estimate — the Combinatorics book owns it — turns $\\log_2 n!$ into roughly $n \\log_2 n - 1.44n$, so the bound is $\\Omega(n \\log n)$: no comparison sort can beat order $n \\log n$ in the worst case. The witness register is small enough to hold: four items have $4! = 24$ orderings, and $\\lceil \\log_2 24 \\rceil = 5$ — lesson 3.3\u2019s merge sort ran $T(4) = 5$ comparisons, meeting the floor exactly on that register. The full merge-sort census and the lower-bound craft belong to the Algorithms shelf, named forward per the no-duplication contract; what this lesson owns is the tree arithmetic that forces the floor: $n!$ leaves, a binary tree, and the ceiling of the logarithm.',
    },
    {
      kind: 'table',
      caption: 'The outcome-census — three pinned registers, one law. Read each row as: the costume, the verdicts the leaves must count, and the forced worst case $\\lceil \\log_2 L \\rceil$; the third row\u2019s $n!$ is the sorting lower bound, named forward to Algorithms as $\\Omega(n \\log n)$.',
      head: ['the costume', 'the leaves (verdicts)', 'the forced worst case', 'the pinned witness'],
      rows: [
        ['8 coins, one lighter dud', '$L = 8$', '⌈log₂ 8⌉ = 3 weighings', 'the balanced tree of height exactly 3 — attained'],
        ['binary search, 15 sorted items', '$L = 16$ (15 found + absent)', '⌈log₂ 16⌉ = 4 comparisons', 'the halving 15 → 7 → 3 → 1 → 0'],
        ['comparison sort, n items', '$L = n!$ orderings', '⌈log₂ n!⌉ = Ω(n log n) comparisons', 'n = 4: 24 orderings, 5 = merge sort\u2019s T(4)'],
      ],
    },
    {
      kind: 'para',
      text: 'Take stock of the shape of the argument, because it is the deepest idea in this half of the lesson: a TREE DRAW BUDGETS THE OUTCOMES. The strategy draws a shape; the shape has a fixed leaf capacity at each height; the verdicts you owe cannot exceed the capacity; so the height — the worst-case number of questions — is forced from below by the logarithm of the outcome count. Nothing in the argument knows what the questions ARE — it prices all strategies at once, clever or naive. That is the signature of a lower bound, and it is why decision trees sit at the entrance of the Algorithms shelf: before you build the clever algorithm, the tree arithmetic tells you the cheapest possible one. The next section builds the clever algorithm\u2019s data structure — the binary search tree, the tree whose SEARCH walk is a decision tree drawn in advance — and its inorder, remarkably, is a sorted list.',
    },
    /* -------------------------------------------------------------- */
    /* 4. BINARY SEARCH TREES                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Binary Search Trees' },
    {
      kind: 'para',
      text: 'A binary search tree is a binary tree with a PROMISE wired into it: at every vertex, every key in the left subtree is smaller than the vertex\u2019s key, and every key in the right subtree is larger — not just the children, the entire subtrees, at every level of the tree. The promise converts the tree into a search machine: to look for a key, compare it with the root and go left if it is smaller, right if it is larger; the promise guarantees the target can only live on the side you turn to; repeat, and each comparison discards an entire subtree. The pinned register for this section: insert the keys 5, 3, 8, 1, 4, 7, 9, in that order — and the register builds, insertion by insertion, the complete tree of height 2 that lesson 7.1 censused. Every number in the run — the seven insert walks, the three search walks, the sorted inorder — was engine-verified before the prose.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Binary search tree',
      text: 'A BINARY SEARCH TREE is a binary tree in which each vertex carries a key, and at every vertex $v$: every key in $v$\u2019s left subtree is less than $v$\u2019s key, and every key in $v$\u2019s right subtree is greater. Thus the entire left subtree of any vertex sits under its key, the entire right subtree over it — an inheritance down every path, not a local agreement between parent and child only. The promise buys two machines: the SEARCH walk (compare, turn, repeat — each step discards a subtree) and the SORTED INORDER (the between-splice reads every key with everything smaller before it and everything larger after — section\u2019s theorem below).',
    },
    {
      kind: 'para',
      text: 'Build the register insert-by-insert, and watch the promise place each key. Insert 5: the tree is empty, so 5 becomes the root. Insert 3: 3 is less than 5, the left of 5 is free — 3 hangs there. Insert 8: 8 is over 5, the right is free — 8 hangs there. Insert 1: less than 5 go left; at 3, less than 3 go left again — 1 lands as 3\u2019s left leaf. Insert 4: less than 5 go left; at 3, 4 is OVER 3, so right — 4 lands as 3\u2019s right leaf. Insert 7: over 5 go right; at 8, 7 is UNDER 8, so left — 7 hangs as 8\u2019s left leaf. Insert 9: over 5, and at 8 still over — 9 hangs as 8\u2019s right leaf. Seven insertions, seven root-to-leaf walks, and the result is the COMPLETE binary tree of height 2 on seven vertices — root 5, children 3 and 8, leaves 1, 4, 7, 9 — the very register whose census lesson 7.1 pinned: $2^{h+1} - 1 = 7$ vertices at height $h = 2$. Figure F5 draws the tree with the ledger of all seven insert walks.',
    },
    {
      kind: 'figure',
      caption: 'The BST register built by inserting 5, 3, 8, 1, 4, 7, 9 in order. Left — the tree: root 5, children 3 and 8, leaves 1, 4, 7, 9, with the left subtree shaded green (keys 1, 3, 4 — all under 5) and the right shaded orange (keys 7, 8, 9 — all over 5): the property holds at the root, and repeats at 3 and at 8. Right — the insertion ledger: seven rows, one per key, each naming the comparison walk that placed it. The census strip: the property is about entire subtrees, ancestors included — which is exactly why the inorder will come out sorted.',
      svg: dm702F5(
        'The binary search tree register: insert 5, 3, 8, 1, 4, 7, 9, the complete tree of height 2, with the insertion ledger',
        'Left panel: the BST drawn — 5 at the root, 3 and 8 at level one, 1, 4, 7, 9 at the leaves — with the left subtree shaded and labelled keys 1, 3, 4, all under 5, and the right subtree labelled keys 7, 8, 9, all over 5; a note adds that the same property repeats at 3 and at 8. Right panel: the insertion ledger, seven rows — insert 5 the root; insert 3, three under five, left of five; insert 8, eight over five, right of five; insert 1, under five and under three, left of three; insert 4, under five and over three, right of three; insert 7, over five and under eight, left of eight; insert 9, over five and over eight, right of eight — then the census: height 2, the complete tree, ceiling of log base two of eight minus one equals two, and the inorder 1 3 4 5 7 8 9, sorted.',
      ),
    },
    {
      kind: 'para',
      text: 'Now search it — the engine pinned three walks, and all three cost exactly three comparisons. Search 4: compare with 5 — 4 is under, go left to 3; compare with 3 — 4 is over, go right to 4; compare with 4 — found. The walk 5 → 3 → 4, three comparisons, and notice the walk is a root-to-leaf path: every found target is found at a vertex, and the deepest vertices are the leaves. Search 9: 9 is over 5, right to 8; over 8, right to 9; compare — found: the walk 5 → 8 → 9, three comparisons again. Search 6 — the honest one, a target that is NOT in the tree: 6 is under 5? No — 6 is OVER 5, go right to 8; 6 is under 8, go left to 7; 6 is under 7, go left — and 7\u2019s left child is null: the walk dies at 5 → 8 → 7, and the verdict ABSENT still cost its three comparisons. That is the discipline of the search census: the absent verdict is a leaf-past-the-end, and it pays the full walk too — a fact the exam register prices as a distractor (three comparisons, not two, for a target one level shy of found). Figure F6 draws all three walks as numbered panels.',
    },
    {
      kind: 'figure',
      caption: 'The three search walks, one panel each. Search 4: the orange walk 5 → 3 → 4, numbered comparison dots at each visited vertex — found, 3 comparisons. Search 6: the red walk 5 → 8 → 7, and then the honest death — 6 is under 7, whose left child is null: absent, still 3 comparisons. Search 9: the green walk 5 → 8 → 9 — found, 3 comparisons. The census strip: every walk on this register costs at most height + 1 = 3 = ⌈log₂ 8⌉ comparisons, the complete-tree promise — found or absent.',
      svg: dm702F6(
        'Three search walks on the BST register: 4 found, 6 absent, 9 found — three comparisons each',
        'Three panels, each drawing the same seven-vertex BST — 5 at the root, 3 and 8 beneath, 1, 4, 7, 9 at the leaves — with the non-visited edges faded. Panel one: search 4 — orange arrows along the path five to three to four, numbered dots one, two, three at the visited vertices, a badge reading found, three comparisons. Panel two: search 6 — red arrows along five to eight to seven, then a dashed red arrow to a chip reading null — the slot, badge reading absent, three comparisons. Panel three: search 9 — green arrows along five to eight to nine, badge reading found, three comparisons. A strip beneath states the walk rule and the height-plus-one bound of three comparisons.',
      ),
    },
    {
      kind: 'table',
      caption: 'The search-cost census on the BST register — the engine\u2019s three walks, priced. The last row is the promise of the complete register: no walk exceeds height + 1 = 3 = ⌈log₂ 8⌉ comparisons, found or absent.',
      head: ['the target', 'the walk', 'comparisons', 'the verdict'],
      rows: [
        ['4', '5 → 3 → 4', '3', 'found — at the leaf level'],
        ['6', '5 → 8 → 7 → null', '3', 'absent — 6 under 7, whose left child is empty'],
        ['9', '5 → 8 → 9', '3', 'found — at the leaf level'],
        ['any key at all', 'a root-to-leaf walk', 'at most 3 = ⌈log₂ 8⌉', 'the complete-register bound'],
      ],
    },
    {
      kind: 'para',
      text: 'Here is the theorem the whole structure exists for, and it is pure traversal: read the register inorder — the between-splice — and the keys come out SORTED. Walk it on the register by hand: the left subtree of the root is the 3-tree; its inorder is 1, then 3, then 4; then the root 5; then the right subtree\u2019s inorder — 7, 8, 9. Spliced: 1 3 4 5 7 8 9 — the seven keys in ascending order, no comparison sort invited. The engine pinned this list before the prose (it is the same inorder recursion as section one\u2019s), and the reason it works is the promise read left-root-right: at EVERY vertex, everything in the left reading is smaller (it is a subtree of smaller keys, read sorted), the vertex itself, then everything larger. The full proof is structural induction on the tree — the level-six exercise ladder asks for it — and its two-line idea is already visible: a BST\u2019s subtree is a BST, and sorted-smaller + key + sorted-larger is sorted.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The inorder of a BST is the sorted order',
      text: 'If $B$ is a binary search tree, the inorder reading of $B$ is the sorted (ascending) list of the keys of $B$. Thus the BST is a SORTING MACHINE whose sort step is a traversal: insert the $n$ keys (each an $O(h)$ walk), then read inorder — the pinned register comes out 1 3 4 5 7 8 9. The proof is structural induction on the tree: the left subtree is itself a BST whose keys are ALL under the root, so by hypothesis its inorder is sorted and all-smaller; likewise the right subtree\u2019s inorder is sorted and all-larger; and sorted-smaller, then the root, then sorted-larger is sorted — at every vertex, ascending.',
    },
    {
      kind: 'para',
      text: 'Price the search honestly, because the price has a law and a trap. The law: a search walk visits one vertex per level at most, so a search on a tree of height $h$ costs at most $h + 1$ comparisons. The pinned register is the complete tree of height 2 — so every walk costs at most 3, and 3 is exactly $\\lceil \\log_2 8 \\rceil$, the decision-tree bound of section three met by the data structure itself: the BST search walk IS a decision tree walked in advance, and the complete register is its perfectly balanced shape. The trap: the law\u2019s $\\lceil \\log_2 (n+1) \\rceil$ price — three comparisons for seven keys — belongs to BALANCED trees only. Insert the same seven keys in sorted order, 1, 2, 3, 4, 5, 6, 7, and every new key is over everything before it: each insertion hangs one step further right, and the “tree” degenerates into a right-leaning CHAIN of height 6 — a path, not a tree. Searching that chain for 7 walks all seven vertices: seven comparisons, $n$ comparisons, the linear price the structure exists to beat. Figure F7 draws the two registers side by side — the same seven keys, the chain against the balanced tree.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The degenerate-BST trap — the logarithm law is balanced-only',
      text: 'The promise “7 keys, at most ⌈log₂ 8⌉ = 3 comparisons” is a promise of the COMPLETE register — NOT of binary search trees in general. Insert sorted input — 1, 2, 3, 4, 5, 6, 7 — and the register degenerates into a chain of height 6 whose worst search costs all 7 comparisons: the linear trap, $n$ comparisons, the very price the BST exists to beat. Thus the exam census: given an insertion order, DRAW the tree before quoting any bound — the height is decided by the order, and only a balanced order earns the logarithm. The professional fix — rebalancing on every insert, the AVL and red-black disciplines — belongs to the Data Structures shelf by the no-duplication contract; this lesson prices the trap and names the owner.',
    },
    {
      kind: 'figure',
      caption: 'The trap drawn: the same seven keys, two registers. Left — sorted input 1, 2, 3, 4, 5, 6, 7: every insert hangs right, and the tree degenerates into a chain of height 6; searching for 7 walks every vertex — 7 comparisons, the linear trap (badge in red). Right — the balanced register 5, 3, 8, 1, 4, 7, 9: height 2, and the worst search costs 3 = ⌈log₂ 8⌉ (badge in green). The census strip prices the moral: the logarithm law belongs to BALANCED trees only, and Data Structures owns the rebalancing craft (AVL, red-black) that keeps it honest.',
      svg: dm702F7(
        'The degenerate chain trap: sorted insertion builds a height-6 path costing 7 comparisons, beside the balanced register costing 3',
        'Two panels. Left: the degenerate chain — seven numbered chips 1 through 7 stepping down and to the right, each joined to the next by a red arrow, a dashed bracket at the right marking height 6, a red badge reading search 7: all 7 comparisons — the trap, and a note that every new key over the last hangs right: a path, not a tree. Right: the balanced register — 5 at the root, 3 and 8 beneath, 1, 4, 7, 9 at the leaves, a green badge reading worst search 3 equals the ceiling of log base two of eight, and a note that the height is 2, the complete tree of lesson 7.1\u2019s census. A strip beneath states that the same seven keys give two shapes and that the logarithm law holds for balanced trees only.',
      ),
    },
    {
      kind: 'para',
      text: 'Place the structure on the shelf honestly. The BST is a data structure — the search walk, the insert walk, the delete walk (delete is postorder\u2019s discipline: rewire the children before you lose the parent) are its three operations, and their shared price is the height: every operation walks one root-to-leaf path, so every operation costs $O(h)$ — logarithmic on a balanced register, linear on a degenerate one. The implementation craft — how the walks are coded, how the rebalancing disciplines (AVL, red-black) keep the height at the logarithm, how the deleted-vertex surgery is re-wired — belongs to the Data Structures shelf, named forward and not re-taught here, per the standing contract. What this lesson owns is the mathematics the shelf stands on: the promise that makes the walk correct (each step discards a subtree — a decision tree walked in advance), the theorem that makes the structure a sorting machine (inorder = sorted, witnessed 1 3 4 5 7 8 9), and the census that makes the price honest (three comparisons on the complete register, seven on the chain). One question remains on this lesson\u2019s docket: what do trees have to say about CODES — the 0-and-1 strings at the bottom of every compression tool?',
    },
    /* -------------------------------------------------------------- */
    /* 5. PREFIX CODES AND THE KRAFT EQUALITY                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Prefix Codes and the Kraft Equality' },
    {
      kind: 'para',
      text: 'The last application is the one living at the bottom of every compression tool, and it begins with a costume change: a CODE is a map from symbols to bit-strings — say $a \\mapsto 0$, $b \\mapsto 10$, $c \\mapsto 11$ — and the compression question is which such maps can be DECODED, streaming, bit by bit, with no brackets and no lookahead. The tree enters as the honest home of a binary code: label the two edges out of the root 0 and 1, label the edges below them 0 and 1 again, and so on — then every bit-string of length $\\ell$ names exactly one root-walk of $\\ell$ steps, and a code can be read straight off a tree by marking its codewords at vertices. The pinned registers of this section are small and exact: the code $\\{0, 10, 11\\}$ is legal, and the code $\\{0, 01, 11\\}$ is the violation — and the difference between them, like every difference in this lesson, is a fact about WHERE THE ROOT GOES, or rather where the codewords sit.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Prefix property',
      text: 'A binary code has the PREFIX PROPERTY when no codeword is the prefix — the first block — of another: for distinct codewords $c_i, c_j$, neither starts the other. Thus a prefix code is exactly the leaf-reading of a binary tree: mark the codewords as LEAVES, walk the stream bit by bit from the root, and each leaf you hit completes one codeword, instantly, with nothing carried over and nothing deferred. The property is the code-world\u2019s version of the postfix promise: the decoding needs no brackets because the ORDER of arrival does all the work.',
    },
    {
      kind: 'para',
      text: 'Run the census. The legal register $\\{0, 10, 11\\}$: read it off a tree — the root\u2019s left edge, labelled 0, runs straight to a leaf, so 0 is a codeword at depth 1; the right edge, labelled 1, runs to an internal vertex whose two children, reached by 10 and 11, are the other two codewords at depth 2. No codeword starts another: 0 is a leaf, so nothing may pass through it; 10 and 11 share their first bit 1, but 1 is not a codeword, so the branch point is free for both to pass — the code is the full 3-leaf tree, drawn left in Figure F8. The violation $\\{0, 01, 11\\}$: the same lengths — one codeword of length 1, two of length 2 — but now the length-2 word 01 must begin with 0, and 0 is already a codeword: the path to 01 would have to run THROUGH the codeword 0 — impossible for a leaf reading, drawn right in Figure F8 as the red branch through a finished codeword. The engine pinned both verdicts before the prose: $\\{0, 10, 11\\}$ passes the prefix test, $\\{0, 01, 11\\}$ fails it because 0 starts 01.',
    },
    {
      kind: 'figure',
      caption: 'The prefix panel. Left — the legal register {0, 10, 11} as a tree: edges labelled 0 and 1 at every branch, the codeword 0 sitting as a LEAF at depth 1 (reached by the single bit 0), and the codewords 10 and 11 as the two leaves at depth 2 beneath the branch 1; the badge holds the pinned arithmetic 1/2 + 1/4 + 1/4 = 1. Right — the violation {0, 01, 11}: the codeword 0 sits as a leaf as before, but the would-be codeword 01 needs the red branch labelled 1 to descend THROUGH that finished leaf — a codeword\u2019s path may not pass through another codeword, so {0, 01, 11} is not the leaf set of any tree. The census strip: the legal decode is instant — each leaf completes a codeword the moment it is reached.',
      svg: dm702F8(
        'The prefix-code panel: the legal tree for the code 0, 10, 11 against the violation 0, 01, 11',
        'Two panels. Left: the legal code tree — a root with its left edge labelled 0 running to a leaf chip reading 0, and its right edge labelled 1 running to an internal vertex whose left and right edges, labelled 0 and 1, run to leaf chips reading 10 and 11; a badge reads prefix property, Kraft one half plus one quarter plus one quarter equals one. Right: the violation tree — the same left leaf 0, but from it a dashed red edge labelled 1 descends to a red chip reading 01, drawn as the impossible branch through a finished codeword; the right side runs 1 to an internal vertex and 11 to a leaf; a note reads the path to 01 runs through the codeword 0. A strip beneath states the leaf-reading rule: walk the stream bit by bit, each leaf completes a codeword instantly.',
      ),
    },
    {
      kind: 'para',
      text: 'Price what the property buys, and price what its loss costs. A prefix code decodes STREAMING and instantly: read the bit, walk the edge, and the moment a leaf arrives its codeword is finished — committed, emitted, forgotten — because no OTHER codeword could extend it (it is a leaf: nothing passes through it) and no shorter codeword was missed (no codeword ends strictly inside another\u2019s path). That is the unambiguous, no-lookahead decode, the code-world twin of the stack machine\u2019s one-pass postfix evaluation. The honest nuance: a code that violates the prefix property has not automatically become undecodable in every sense — some non-prefix codes can still be disentangled with more work and more memory — but it has lost the leaf-reading, the instant commit, and the whole tree account of its structure; the general decodability question is a chapter 9 question (codes are languages, and languages are Kleene\u2019s world — the doorstep named below). For this lesson\u2019s census and the exam register, the test is the prefix test: no codeword starts another, or it fails.',
    },
    {
      kind: 'para',
      text: 'Now the arithmetic the leaves obey — the Kraft equality, engine-pinned on the register. A leaf at depth $\\ell$ sits at the end of one root-walk of $\\ell$ steps, and a tree of unbounded depth has $2^\\ell$ walks of length $\\ell$ — so a depth-$\\ell$ leaf OWNS a $2^{-\\ell}$ share of the tree\u2019s bit-capacity. The legal register\u2019s three leaves sit at depths 1, 2, 2: their shares are $1/2$, $1/4$, $1/4$, and the tree spends exactly everything: $1/2 + 1/4 + 1/4 = 1$. That is the KRAFT EQUALITY, and it is the full-tree signature — every internal vertex of the register\u2019s tree has exactly two children, nothing dangles, so every bit of capacity is owned by some codeword. The general law (Kraft\u2013McMillan, stated): a prefix code with lengths $\\ell_1, \\ldots, \\ell_L$ exists exactly when $\\sum_i 2^{-\\ell_i} \\le 1$ — the lengths must fit the budget, and equality is the full tree, the most codewords a budget can buy.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Kraft equality — the full-tree signature',
      text: 'For a full binary code tree whose $L$ codewords sit at depths $\\ell_1, \\ldots, \\ell_L$: $\\sum_{i=1}^{L} 2^{-\\ell_i} = 1$. Thus the legal register, depths 1, 2, 2, spends exactly its budget: $1/2 + 1/4 + 1/4 = 1$ — and the equality certifies FULLNESS: every internal vertex has both children, no capacity dangles unused. The budget law in general: prefix codes with those lengths exist exactly when $\\sum_i 2^{-\\ell_i} \\le 1$ — a length list, not a specific code: the violation\u2019s lengths (1, 2, 2) ALSO total 1, and indeed a prefix code with those lengths exists ({0, 10, 11} is one) — the arithmetic prices the lengths, the prefix test prices the assignment.',
    },
    {
      kind: 'para',
      text: 'That last distinction — lengths pass, assignment fails — deserves its own sentence, because it is the sharpest thing in the section and the engine planted it deliberately. Both registers have lengths 1, 2, 2; both have Kraft sum $1/2 + 1/4 + 1/4 = 1$; one is a prefix code and one is not. The Kraft equality certifies that the LENGTH LIST is buildable — some full tree has leaves at exactly those depths — and the prefix test certifies that the CODE AS WRITTEN is that tree\u2019s leaf set. $\\{0, 01, 11\\}$ is buildable but not built: the lengths are honest, the assignment spends them dishonestly, forcing 01\u2019s path through 0\u2019s finished leaf. The exam costume writes itself: “the lengths satisfy Kraft, therefore the code is a prefix code” — FALSE, and the register pair is the counterexample a one-line refute can carry.',
    },
    {
      kind: 'table',
      caption: 'The code census — both registers engine-pinned. Note the last two columns: both length lists pass the Kraft budget; only the legal assignment passes the prefix test — the arithmetic prices the lengths, the property prices the code.',
      head: ['the code', 'the lengths', 'the prefix property', 'the Kraft sum', 'the verdict'],
      rows: [
        ['{0, 10, 11}', '1, 2, 2', 'holds — no codeword starts another', '1/2 + 1/4 + 1/4 = 1', 'legal: the full 3-leaf tree'],
        ['{0, 01, 11}', '1, 2, 2', 'violated — 0 starts 01', '1/2 + 1/4 + 1/4 = 1', 'not a leaf set: 01 runs through 0'],
      ],
    },
    {
      kind: 'para',
      text: 'Close the section by naming the two doors this arithmetic opens. The first door is COMPRESSION: if a symbol\u2019s codeword length is its budget share, then FREQUENT symbols want SHORT codewords, and the design question — which prefix code minimises the expected length for a given symbol distribution? — is answered by Huffman\u2019s algorithm, named forward: the optimality proof is greedy-craft that the Combinatorics and Operations Research shelves own per the no-duplication contract, and this lesson only registers the question and the name. The second door is CHAPTER 9: a code is a set of strings, which is to say a LANGUAGE, and languages, grammars and the machines that recognise them are Kleene\u2019s world — the Models of Computation chapter, where the prefix-decode walk reappears as a finite-state machine reading a stream. Trees, in other words, are not merely a structure inside chapter 7; they are the bridge on which chapter 7 hands discrete mathematics to the theory of computation — the last doorstep this book\u2019s tree chapter owns.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Huffman\u2019s term paper, 1952',
      text: 'The optimal prefix code bears the name of David A. Huffman, who devised it in 1952 as a term paper in a graduate course at MIT — the course of Robert M. Fano, who with Claude Shannon had already built a coding method now called Shannon–Fano. The story the subject loves to tell: the assignment was to find the best code, Huffman nearly gave up studying for the final to keep working at it, and the insight — repeatedly marry the two least-likely symbols into one internal vertex, bottom-up — beat the professor\u2019s own method. The greedy optimality proof, and the whole weighted-merging craft behind it, are owned by the Combinatorics and Operations Research shelves (cross-referenced, never re-taught); the engine of this chapter pins only the arithmetic the leaves obey — and Huffman codes obey the Kraft equality exactly, spending every bit of the budget their lengths buy.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'Trees are a heavyweight family on the GATE CS register, and this lesson supplies three of its favourite costumes — each priced here on an engine-pinned register, and each drilled in the level-four and level-five rungs of the exercise ladder below. The first costume is the traversal order on a drawn tree: given the drawing, produce the preorder, inorder or postorder — mechanical once the splice rule is yours, and the distractors are the OTHER two orders plus the level-order (the queue costume, this chapter\u2019s namesake). The second is postfix evaluation: hand the machine a string, ask for the value — the stack discipline of section two, one pass, no brackets. The third is the BST search-cost census: given an insertion order, draw the tree, walk the search, count the comparisons — and quote a logarithm only when the shape has earned it. The callout below prices all three with this lesson\u2019s own numbers.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) ORDERS ON A DRAWN TREE: the R..F register reads preorder R A C D B E F, inorder C A D R E B F, postorder C D A E F B R — the favourite distractor is the level order R A B C D E F, the queue costume; on the expression tree (a + b) × (c − d), the postorder a b + c d − × IS the postfix, the preorder × + a b − c d the Polish prefix. (2) POSTFIX EVALUATION: on 2 3 + 9 4 − × the stack banks 5 = 2 + 3, then 5 = 9 − 4, then the verdict (2 + 3) × (9 − 4) = 5 × 5 = 25 — the distractors are 10 (the two 5s added), 45 (the subtraction skipped) and 18 (everything summed). (3) BST SEARCH COSTS: on the register 5, 3, 8, 1, 4, 7, 9 the walks for 4, 6 and 9 each cost 3 = ⌈log₂ 8⌉ comparisons — 6 absent at 5 → 8 → 7, still three — and the sorted insertion 1..7 builds the chain whose worst search costs 7: any option quoting ⌈log₂(n+1)⌉ for an unbuilt tree is quoting the wrong shape\u2019s law.',
    },
    {
      kind: 'para',
      text: 'Name the chapter arc, because the placement question is always on the paper and this lesson is the chapter\u2019s hinge. Lesson 7.1 built the vocabulary and the counting laws — levels, leaves, the powers of two, the height bounds — on the same seven-vertex register this lesson walked three ways. This lesson, 7.2, cashed the vocabulary into machines: the traversal orders and their three workloads, the expression tree and the postfix stack, the decision tree and the logarithm bound, the search tree and its sorted inorder, the code tree and its Kraft equality. Lesson 7.3 adds the one ingredient this chapter has not yet touched — WEIGHTS on the edges — and asks the classic questions of the weighted world: the minimum spanning tree, by Prim\u2019s and Kruskal\u2019s algorithms, jointly owned with Operations Research per the standing contract, with Borůvka named as the 1926 pioneer and Cayley\u2019s $n^{n-2}$ counting law named forward to Combinatorics. The application census below is the one-table summary of what this lesson\u2019s machines are FOR — read it as the exam reads it: name the workload, name the order, quote the law.',
    },
    {
      kind: 'table',
      caption: 'The application census — four applications, four traversals, four laws, every register engine-pinned. This table is the lesson in one page: which order answers which question, on which register, by which law.',
      head: ['the application', 'the traversal it leans on', 'the pinned register', 'the law it lives by'],
      rows: [
        ['expression evaluation', 'postorder — the postfix', '(a + b) × (c − d): 2 3 + 9 4 − × → 25', 'one stack, one pass, no brackets'],
        ['search strategies', 'the decision-tree shape', '8 coins at 3 weighings; 15 items at 4', 'h ≥ ⌈log₂ L⌉ — tight at the balanced tree'],
        ['the dictionary', 'inorder — the between-splice', '5, 3, 8, 1, 4, 7, 9 → 1 3 4 5 7 8 9', 'the inorder of a BST is the sorted order'],
        ['compression codes', 'the leaf-reading of the code tree', '{0, 10, 11} legal; {0, 01, 11} not', 'no codeword starts another; Kraft 1/2 + 1/4 + 1/4 = 1'],
      ],
    },
    {
      kind: 'para',
      text: 'What you now own, in one paragraph. You can read a binary tree three ways — root first, root between, root last — and you know which reading answers which question: preorder copies, inorder sorts, postorder evaluates. You can build an expression tree, write its postfix, and evaluate that postfix on a stack in one pass, proving the run on an invariant. You can price a decision strategy from its outcome count — the height bound $\\lceil \\log_2 L \\rceil$, tight at the balanced tree — and you know it forces the 3-weighing coin scheme and the 4-comparison search on 15 items, and that sorting cannot beat $\\Omega(n \\log n)$. You can build, search and audit a binary search tree — the register\u2019s three walks at three comparisons each, the sorted inorder, the chain trap — and you can test a code for the prefix property and read its Kraft equality off its leaf depths. The quiz censuses all of it; the ladder drills it from level one to the two research proofs — the inorder-sorted theorem and the height bound — that this lesson stated but left, honestly, for you to finish.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 3, 0, 2]                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the three walks, censused',
      items: [
        {
          q: 'The seven-vertex register — root R, children A and B, leaves C, D, E, F — is walked PREORDER. The reading is:',
          options: [
            'R A C D B E F — the root first, then the whole left subtree, then the whole right',
            'C A D R E B F — the root dropped between the two subtree readings',
            'C D A E F B R — the root held until both subtrees are done',
            'R A B C D E F — the vertices level by level, the queue costume',
            'F E D C B A R — the register read bottom row first, right to left',
          ],
          answer: 0,
          explain: 'The preorder splice is root, left subtree, right subtree: R, then the A-tree\u2019s reading A C D, then the B-tree\u2019s B E F — R A C D B E F, option (a), the engine\u2019s pinned list. Option (b) is the INORDER C A D R E B F, the root between. Option (c) is the POSTORDER C D A E F B R, the root last. Option (d) is the LEVEL order R A B C D E F — a queue, not a recursion; the exam register sells it precisely because it also starts with R. Option (e) starts at the leaves and runs backwards — no splice rule produces it, and it puts the root last without the children-first discipline of the postorder.',
        },
        {
          q: 'The postorder reading of the expression tree for (a + b) × (c − d) — in the engine\u2019s letters, X = ×, P = +, M = − — is:',
          options: [
            'X P a b M c d — every operator before its operands',
            'a b P c d M X — both operand pairs before their operators, the root last',
            'a P b X c M d — the operator between its operands',
            'a b c d P M X — all four operands gathered first, the operators after',
            'X M c d P a b — the mirror reading, right subtree first',
          ],
          answer: 1,
          explain: 'Postorder reads left subtree, right subtree, root: the + tree reads a b P, the − tree reads c d M, and the root × comes last — a b P c d M X, option (b): the POSTFIX (reverse Polish) notation, engine-pinned. Option (a) is the PREORDER X P a b M c d — the Polish prefix, every operator before its operands. Option (c) is the INORDER a P b X c M d — the bracket-hungry infix. Option (d) gathers all operands first, which no splice rule does: an operator fires exactly when its own two operands are finished, not when ALL operands are. Option (e) is a right-to-left mirror that belongs to no traversal in the census.',
        },
        {
          q: 'The stack machine evaluates the postfix string 2 3 + 9 4 − ×. The verdict is:',
          options: [
            '5 — the value of the left sub-expression alone',
            '10 — the two computed 5s added instead of multiplied',
            '45 — 5 × 9, the subtraction skipped',
            '25 — (2 + 3) × (9 − 4) = 5 × 5 = 25, engine-pinned',
            '18 — all four inputs summed: 2 + 3 + 9 + 4',
          ],
          answer: 3,
          explain: 'Run the stack: 2 and 3 push, the + banks 2 + 3 = 5; then 9 and 4 push, the − banks 9 − 4 = 5; the × pops the two banked 5s and pushes 5 × 5 = 25 — option (d), the engine\u2019s pinned verdict. Option (a) stops after the first sub-expression — the stack still holds work to do. Option (b) is the two 5s ADDED — the machine multiplies when the token is ×. Option (c) multiplies 5 by 9, skipping the 9 − 4 = 5 that the minus banked. Option (e) sums the raw inputs, which no operator in the string performs — the tokens 2, 3, 9, 4 are operands, never combined by addition alone.',
        },
        {
          q: 'The BST register — built by inserting 5, 3, 8, 1, 4, 7, 9 — is read INORDER. The reading is:',
          options: [
            '1 3 4 5 7 8 9 — the sorted order',
            '5 3 8 1 4 7 9 — the insertion order',
            '5 3 1 4 8 7 9 — the preorder, root first at every level',
            '1 4 3 7 9 8 5 — the postorder, subtrees before the root',
            '9 8 7 5 4 3 1 — the descending order',
          ],
          answer: 0,
          explain: 'The between-splice reads the left subtree sorted (1 3 4), the root 5, the right subtree sorted (7 8 9): 1 3 4 5 7 8 9 — option (a), the section-four theorem witnessed and the engine\u2019s pinned list. Option (b) is the INSERTION order — the sequence that built the tree, not a traversal of it. Option (c) is the preorder — every parent before its children, the copy order. Option (d) is the postorder — both subtrees before the root, the evaluation order. Option (e) would be the reading of a tree with the promise REVERSED — larger keys left — but a BST faces up, not down, and its inorder ascends.',
        },
        {
          q: 'The two pinned codes {0, 10, 11} and {0, 01, 11} — which census is honest?',
          options: [
            'both have the prefix property — no codeword starts another',
            'neither has the prefix property — each contains a pair in the prefix relation',
            '{0, 10, 11} has the prefix property and its Kraft sum is 1/2 + 1/4 + 1/4 = 1; {0, 01, 11} violates the property because 0 starts 01',
            '{0, 01, 11} has the prefix property; {0, 10, 11} violates it because 10 starts 0',
            'both have the property, but neither satisfies the Kraft equality',
          ],
          answer: 2,
          explain: 'The engine pinned both verdicts: {0, 10, 11} passes the prefix test — no codeword of it starts another, and its leaves at depths 1, 2, 2 spend the budget exactly, 1/2 + 1/4 + 1/4 = 1 — while {0, 01, 11} fails because 0 starts 01, so the path to 01 would run through the finished codeword 0: option (c). Option (a) is false — 0 starts 01 in the second code, the violation. Option (b) is false — the first code is clean: 0, 10 and 11 share no prefix relation. Option (d) inverts the verdicts — 10 does not start 0 (a longer word cannot start a shorter one\u2019s way); it is 0 that starts 01. Option (e) is doubly false: the first code passes the property AND its Kraft sum is exactly 1 — the full-tree equality.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Traversal Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the three recursive definitions — preorder, inorder, postorder — then run each by hand on the R..F register (root R; children A and B; A over leaves C, D; B over leaves E, F), checking all three lists against the engine\u2019s pins.',
            solution: [
              'Recall the definitions: preorder reads $r$, then preorder($T_L$), then preorder($T_R$); inorder reads inorder($T_L$), $r$, inorder($T_R$); postorder reads postorder($T_L$), postorder($T_R$), $r$ — with the empty tree read as the empty list.',
              'Take the register: R at the root; the A-tree over C and D on the left; the B-tree over E and F on the right.',
              'Check preorder: R first, then the A-tree\u2019s A C D, then the B-tree\u2019s B E F — R A C D B E F.',
              'Now, the other two splices: inorder drops the root between the subtree readings — C A D, R, E B F — giving C A D R E B F; postorder holds the root until both subtrees are done — C D A, E F B, then R — giving C D A E F B R.',
              'Hence the audit: the three hand runs match the engine\u2019s pinned lists exactly — three splice positions, three different lines.',
            ],
            answer: 'preorder R A C D B E F, inorder C A D R E B F, postorder C D A E F B R — each produced by its one-line recursion and each matching the engine.',
          },
          {
            q: 'Write the three readings of the expression tree for (a + b) × (c − d) — in the engine\u2019s letters (X = ×, P = +, M = −) and in drawn glyphs — and name the notation each reading is.',
            solution: [
              'Take the register: × (X) at the root; + (P) at the left child over operands a, b; − (M) at the right child over c, d.',
              'Split the readings: preorder X P a b M c d — the glyphs × + a b − c d — is the PREFIX, the Polish notation; postorder a b P c d M X — the glyphs a b + c d − × — is the POSTFIX, the reverse Polish.',
              'Check the middle reading: inorder a P b X c M d — the glyphs a + b × c − d — is the INFIX, the schoolbook line, and it needs brackets to name the tree\u2019s grouping.',
              'So, name the pair: prefix and postfix are the bracket-free Polish pair — the order of the symbols carries the shape; the infix is the one that cannot survive without brackets.',
              'Hence the census: one tree, three notations, two of them machine-readable without brackets or precedence rules.',
            ],
            answer: 'preorder X P a b M c d (× + a b − c d, the Polish prefix); inorder a P b X c M d (a + b × c − d, the bracket-hungry infix); postorder a b P c d M X (a b + c d − ×, the reverse Polish) — the bracket-free pair is the prefix with the postfix.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'A new seven-vertex register: root M, children N and O; N\u2019s children P and Q; O\u2019s children R and S. Compute all three traversal orders by hand, auditing each against its splice rule.',
            solution: [
              'Take the register: the N-tree over leaves P and Q on the left; the O-tree over leaves R and S on the right; M at the root.',
              'Split the subtrees: the N-tree reads preorder N P Q, inorder P N Q, postorder P Q N; the O-tree reads preorder O R S, inorder R O S, postorder R S O.',
              'Check the splices: preorder M, then N P Q, then O R S — M N P Q O R S; inorder P N Q, then M, then R O S — P N Q M R O S; postorder P Q N, then R S O, then M last — P Q N R S O M.',
              'Now, audit vertex by vertex: in each list, M sits first, between, or last exactly as its rule demands — and each leaf pair keeps its parent on the correct side.',
              'Hence the census: preorder M N P Q O R S, inorder P N Q M R O S, postorder P Q N R S O M — the same shape as the R..F register, relabelled.',
            ],
            answer: 'On the M..S register: preorder M N P Q O R S, inorder P N Q M R O S, postorder P Q N R S O M — all three splices audited against the recursive definitions.',
            figures: [
              {
                caption: 'Solved on the figure: the new register — root M, children N and O, leaves P, Q, R, S — with all three orders read off it: preorder M N P Q O R S (green), inorder P N Q M R O S (teal), postorder P Q N R S O M (orange).',
                svg: dm702S1(
                  'The new M through S register with its three traversal orders',
                  'A seven-vertex binary tree — M at the root, N and O beneath it, the leaves P, Q, R, S at the bottom — with three order strips beneath: preorder M N P Q O R S in green, inorder P N Q M R O S in teal, postorder P Q N R S O M in orange.',
                ),
              },
            ],
          },
          {
            q: 'Evaluate the postfix string 8 2 − 3 × with the stack machine, showing the stack after each token, and write the infix expression it names.',
            solution: [
              'Take the tokens left to right: 8, 2, −, 3, ×.',
              'Scan the operands first: 8 pushes, 2 pushes — the stack reads 8, 2.',
              'Check the first operator: the − pops 2 then 8 (the second pop is the LEFT operand) and pushes 8 − 2 = 6 — the stack reads 6.',
              'Now, continue: 3 pushes — the stack reads 6, 3 — and the × pops both and pushes 6 × 3 = 18.',
              'Hence the verdict: one value remains, 18, and the infix the string names is (8 − 2) × 3.',
            ],
            answer: 'The run [8, 2] → 6 → [6, 3] → 18: the postfix evaluates to 18, the infix (8 − 2) × 3 — one pass, one stack, no brackets.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A new expression arrives as the postfix string 5 1 2 + 4 × + 3 −. Rebuild its expression tree with a tree stack, write the infix with the brackets the tree demands, and evaluate it.',
            solution: [
              'Take the build stack: 5 pushes the leaf 5; 1 and 2 push leaves; the + pops 2 and 1 and pushes the tree +(1, 2).',
              'Check the next tokens: 4 pushes a leaf; the × pops 4 and the tree +(1, 2) and pushes ×(+(1, 2), 4).',
              'Now, the big +: it pops ×(+(1, 2), 4) and 5 and pushes +(5, ×(+(1, 2), 4)); then 3 pushes, and the final − pops 3 and that tree and pushes the root −(+(5, ×(+(1, 2), 4)), 3).',
              'So, the infix with the brackets the tree demands: 5 + (1 + 2) × 4 − 3.',
              'Hence the evaluation: (1 + 2) × 4 = 12, so 5 + 12 − 3 = 14 — the same verdict the value-stack machine reaches in the figure, one pass, nine tokens.',
            ],
            answer: 'The tree roots at − with right operand 3 and left the + of 5 with ×(+(1, 2), 4); the infix is 5 + (1 + 2) × 4 − 3; the postfix evaluates to 5 + 12 − 3 = 14.',
            figures: [
              {
                caption: 'Solved on the figure: the new run — the nine tokens 5 1 2 + 4 × + 3 − with the stack after each: [5], [5, 1], [5, 1, 2], the computed 3, [5, 3, 4], the computed 12, the computed 17, [17, 3], and the verdict 14 — the infix 5 + (1 + 2) × 4 − 3, read with no brackets by the machine.',
                svg: dm702S2(
                  'The postfix run on 5 1 2 + 4 times + 3 minus: nine token panels, verdict 14',
                  'Nine panels, one per token of the postfix string five, one, two, plus, four, times, plus, three, minus, each showing the stack beneath — green-bordered cells for waiting operands, orange-bordered for computed results. The stack states read: five; five and one; five, one, two; five and the computed three; five, three and four; five and the computed twelve; the computed seventeen; seventeen and three; the final fourteen. A badge states the verdict: five plus one plus two, times four, minus three — five plus twelve minus three — equals fourteen.',
                ),
              },
            ],
          },
          {
            q: 'Binary search on 12 sorted items — the worst-case comparison census. Count the leaves honestly (found positions plus the absent verdict), run the bound, and exhibit the halving that attains it.',
            solution: [
              'Count the leaves: 12 found-verdicts (one per position) plus one absent-verdict — L = 13 leaves the comparison tree must carry.',
              'Check the bound: a binary tree of height h has at most 2ʰ leaves; height 3 caps at 2³ = 8, and 8 is under 13 — so three comparisons cannot distinguish the verdicts.',
              'Take the next height: 2⁴ = 16 ≥ 13, so ⌈log₂ 13⌉ = 4 — four comparisons suffice in principle.',
              'Now, exhibit the halving: 12 items, probe the middle — at most 6 remain; probe again — at most 3; again — at most 1; the fourth settles it: 12 → 6 → 3 → 1 → 0, four comparisons worst case.',
              'Hence the census: 4 comparisons, the bound met — the same arithmetic that prices 15 items at 4 (16 leaves) and 7 items at 3 (8 leaves, lesson 7.1\u2019s register).',
            ],
            answer: 'L = 13 leaves (12 found + absent) forces ⌈log₂ 13⌉ = 4 comparisons, and the halving 12 → 6 → 3 → 1 → 0 attains it — four comparisons worst case.',
          },
          {
            q: 'Two codes share the length list 1, 2, 2. Compute the Kraft sum for the lengths, then decide whether EVERY code with these lengths has the prefix property — and name a counterexample if not.',
            solution: [
              'Compute the Kraft sum of the lengths: 2⁻¹ + 2⁻² + 2⁻² = 1/2 + 1/4 + 1/4 = 1 — the lengths fit the budget exactly, the full-tree signature.',
              'Take the legal assignment: {0, 10, 11} — no codeword starts another (0 is a leaf; 10 and 11 branch from the non-codeword 1) — the prefix property holds.',
              'Check the second assignment: {0, 01, 11} — same lengths, same Kraft sum — but 0 starts 01, so the prefix property FAILS: the path to 01 runs through the finished codeword 0.',
              'So, the question is settled: the length list passes Kraft, yet not every code with these lengths is a prefix code — the arithmetic prices the lengths, the prefix test prices the assignment.',
              'Hence the honest statement: Kraft (≤ 1) guarantees some prefix code with those lengths exists; it never certifies that the code in front of you is one.',
            ],
            answer: 'The lengths 1, 2, 2 have Kraft sum 1/2 + 1/4 + 1/4 = 1, but {0, 01, 11} — with those very lengths — violates the prefix property because 0 starts 01, while {0, 10, 11} satisfies it: Kraft prices the lengths, the prefix test prices the assignment.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). A binary tree: root A; left child B over leaves D and E; right child C over leaves F and G. The INORDER of this tree is: (a) A B D E C F G (b) D B E A F C G (c) D E B F G C A (d) A B C D E F G (e) A D E B C F G. Choose, and refute the four you reject.',
            solution: [
              'Take the splice rule: inorder reads the left subtree, then the root, then the right subtree.',
              'Run it on the register: the left subtree is B over D and E — its inorder is D B E; then the root A; then the right subtree C over F and G — its inorder is F C G.',
              'Check the splice: D B E + A + F C G = D B E A F C G — option (b).',
              'Refute the rest: (a) is the preorder A B D E C F G — every parent first; (c) is the postorder D E B F G C A — every parent last; (d) is the level order A B C D E F G — the queue costume, level by level.',
              'Hence the last: (e) A D E B C F G splices the root first and the left subtree\u2019s internal reading second — a forged splice that belongs to no rule; only (b) drops every root exactly between its subtree readings.',
            ],
            answer: '(b) D B E A F C G — the between-splice at every vertex; (a) is the preorder, (c) the postorder, (d) the level order, and (e) a forged splice that no recursion produces.',
          },
          {
            q: 'Exam-style (GATE CS register). The value of the postfix expression 9 3 − 2 4 + × is: (a) 6 (b) 12 (c) 14 (d) 36 (e) 18. Choose, and refute the four you reject.',
            solution: [
              'Take the stack machine: 9 and 3 push; the − pops both and banks 9 − 3 = 6; then 2 and 4 push; the + banks 2 + 4 = 6.',
              'Run the last token: the × pops the two banked 6s and pushes 6 × 6 = 36 — option (d).',
              'Refute (a): 6 is one banked sub-result alone — the stack still holds the other 6.',
              'Refute (b): 12 is the two 6s ADDED — the operator on the string is a ×, not a +.',
              'Hence the rest: (c) 14 is the unbracketed INFIX reading 9 − 3 + 2 × 4 = 14 — the bracket trap costume, a different tree; (e) 18 is all four inputs summed 9 + 3 + 2 + 4, which no operator in the string performs.',
            ],
            answer: '(d) 36 — the run banks 6 = 9 − 3 and 6 = 2 + 4, then multiplies: 6 × 6 = 36; (a) is a lone sub-result, (b) adds instead of multiplying, (c) is the unbracketed infix of another tree, (e) sums the raw inputs.',
          },
          {
            q: 'Exam-style (GATE CS register). A BST is built by inserting 5, 3, 8, 1, 4, 7, 9 in that order. The number of key comparisons needed to search for 6 is: (a) 1 (b) 2 (c) 3 (d) 4 (e) 0 — 6 is absent, so none are made. Choose, and refute the four you reject.',
            solution: [
              'Take the walk rule: under the vertex go left, over it go right, compare at each vertex visited.',
              'Run the walk for 6: compare with 5 — 6 is over, go right to 8; compare with 8 — 6 is under, go left to 7; compare with 7 — 6 is under, go left — and 7\u2019s left child is null: absent.',
              'Check the count: comparisons at 5, at 8, at 7 — three comparisons — option (c).',
              'Refute the rest: (a) and (b) stop the walk early — the machine cannot know 6 is absent until the null is reached; (d) counts a fourth comparison that never happens — the walk dies at 7.',
              'Hence (e): the trap option — an absent verdict is NOT a free verdict: the absent target pays the full walk to the null slot, three comparisons on this register, exactly as the engine pinned.',
            ],
            answer: '(c) 3 — the walk 5 → 8 → 7 dies at 7\u2019s null left slot; (a) and (b) quit the walk early, (d) invents a fourth comparison, and (e) is the trap: absent verdicts still pay the full root-to-null walk.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'The search-cost audit on a new BST: insert 4, 2, 6, 1, 3, 5, 7 in that order, draw the tree, then walk the searches for 3, for 8 and for 1 — and audit all three against the height bound.',
            solution: [
              'Take the build: 4 roots; 2 under it, 6 over it; then 1 under 4 and under 2; 3 under 4 and over 2; 5 over 4 and under 6; 7 over 4 and over 6 — the complete tree of height 2, keys 1..7.',
              'Walk search 3: 4 (3 under, left) → 2 (3 over, right) → 3 — found, three comparisons.',
              'Check search 8: 4 (8 over, right) → 6 (8 over, right) → 7 (8 over, right) — 7\u2019s right child is null: absent, three comparisons.',
              'Now, search 1: 4 (1 under, left) → 2 (1 under, left) → 1 — found, three comparisons.',
              'Hence the audit: every walk costs at most height + 1 = 3 = ⌈log₂ 8⌉ — the complete-register bound, met by found and absent walks alike, and the inorder reads 1 2 3 4 5 6 7, sorted, as the theorem demands.',
            ],
            answer: 'Insert 4, 2, 6, 1, 3, 5, 7 gives the complete tree of height 2; the walks are 3: 4 → 2 → 3 (found), 8: 4 → 6 → 7 (absent), 1: 4 → 2 → 1 (found) — each three comparisons, all within the ⌈log₂ 8⌉ = 3 bound, inorder 1 2 3 4 5 6 7.',
            figures: [
              {
                caption: 'Solved on the figure: the new BST — insert 4, 2, 6, 1, 3, 5, 7, the complete tree of height 2 — with the audit panel: search 3 found at 4 → 2 → 3, search 8 absent at 4 → 6 → 7, search 1 found at 4 → 2 → 1 — three comparisons each, within the ⌈log₂ 8⌉ = 3 bound, and the inorder 1 2 3 4 5 6 7 sorted.',
                svg: dm702S3(
                  'The search-cost audit on the new BST built from 4, 2, 6, 1, 3, 5, 7',
                  'Left panel: the BST — 4 at the root, 2 and 6 beneath it, 1, 3, 5, 7 at the leaves — with a note that the height is 2, seven vertices, keys spread level by level. Right panel: the audit — three rows reading search 3: four to two to three, found, three comparisons; search 8: four to six to seven, absent, three comparisons; search 1: four to two to one, found, three comparisons — then the bound note: every walk costs at most three, the ceiling of log base two of eight, and the inorder 1 2 3 4 5 6 7, sorted.',
                ),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). Seven keys are inserted into an empty BST in sorted order: 1, 2, 3, 4, 5, 6, 7. The worst-case cost of a search is: (a) 3 = ⌈log₂ 8⌉ (b) 3 = ⌈log₂(n+1)⌉, the balanced law (c) 7 — the chain walks every vertex (d) 6 — the height (e) 2 — half the keys, on average. Choose, and refute the four you reject.',
            solution: [
              'Take the build: each new key is over everything present, so every insert hangs one step right — the register degenerates into a chain 1 → 2 → … → 7 of height 6.',
              'Run the worst search: looking for 7 (or for any absent key over the root) walks 1, 2, 3, 4, 5, 6, 7 — seven comparisons, one per vertex.',
              'Check the count: worst search = height + 1 = 6 + 1 = 7 = n — option (c).',
              'Refute (a) and (b): the logarithm law ⌈log₂(n+1)⌉ = ⌈log₂ 8⌉ = 3 is a promise of BALANCED trees — the chain has not earned it; quoting it for an unbuilt tree is the chapter\u2019s named trap.',
              'Hence the rest: (d) 6 is the HEIGHT alone — the search pays the height plus one final comparison at the leaf; (e) 2 imports an average over a shape whose worst case is the whole chain — the register never averaged anything.',
            ],
            answer: '(c) 7 — sorted insertion builds the height-6 chain, and the worst search walks all seven vertices: n comparisons, the linear trap; (a) and (b) quote the balanced-only law, (d) forgets the +1, (e) imports an average from nowhere.',
          },
          {
            q: 'Exam-style (GATE CS register). Four binary codes all have the length list 1, 2, 3, 3 — Kraft sum 1/2 + 1/4 + 1/8 + 1/8 = 1. Which one has the prefix property? (a) {0, 10, 110, 111} (b) {1, 10, 110, 111} (c) {0, 00, 000, 111} (d) {0, 11, 110, 111} (e) {0, 01, 110, 111}. Choose, and refute the four you reject.',
            solution: [
              'Take the test: no codeword may start another — check each code pair by pair.',
              'Check (a): 0 is a leaf (nothing of the code starts with 0 except 0 itself); 10, 110, 111 all branch from the 1-path, and none of them is a prefix of another — the prefix property holds, and the tree is the full 4-leaf tree.',
              'Refute (b): 1 starts 10, 110 and 111 — a codeword is a prefix of three others.',
              'Refute (c): 0 starts 00, and 0 also starts 000 — the code never even separates its two short words.',
              'Hence (d) and (e): in (d), 11 starts 110 — the violation; in (e), 0 starts 01 — the same violation the lesson\u2019s register carried.',
            ],
            answer: '(a) {0, 10, 110, 111} — no codeword starts another: the leaf-reading of the full 4-leaf tree; (b) 1 starts 10, (c) 0 starts 00 and 000, (d) 11 starts 110, (e) 0 starts 01 — four violations of the one test, all with the same Kraft-passing lengths.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the inorder-sorted theorem: if $B$ is a binary search tree, the inorder reading of $B$ is the sorted (ascending) list of the keys of $B$. Structure the proof as a structural induction on the tree.',
            solution: [
              'Set up the induction, on the number of vertices of the BST $B$. Base case: the empty tree — its inorder is the empty list, and the empty list is sorted.',
              'Take the inductive step: $B$ has root key $k$, left subtree $T_L$ and right subtree $T_R$; by the BST property every key of $T_L$ is under $k$ and every key of $T_R$ is over $k$; each subtree is itself a BST with fewer vertices.',
              'Apply the hypothesis: $\\mathrm{inorder}(T_L)$ is sorted and every one of its entries is under $k$; $\\mathrm{inorder}(T_R)$ is sorted and every one of its entries is over $k$.',
              'Check the splice: the concatenation $\\mathrm{inorder}(T_L), k, \\mathrm{inorder}(T_R)$ is sorted — every entry before $k$ is under it, every entry after is over it, and each side is sorted by hypothesis.',
              'Hence the theorem: $\\mathrm{inorder}(B)$ is the sorted list of the keys of $B$ — the induction closes, and the pinned register witnesses it: 1 3 4 5 7 8 9.',
            ],
            answer: 'By structural induction: the empty tree reads sorted; a BST with root $k$ over subtrees $T_L$, $T_R$ (all-under, all-over) reads, by hypothesis, a sorted all-under list, then $k$, then a sorted all-over list — which is sorted; hence the inorder of every BST is its key list in ascending order (the register: 1 3 4 5 7 8 9).',
          },
          {
            q: 'Prove the decision-tree height bound: a binary tree of height $h$ has at most $2^h$ leaves; conclude that a strategy distinguishing $L$ verdicts has worst case $h \\ge \\lceil \\log_2 L \\rceil$. Structure the proof as an induction on $h$, then the log turn.',
            solution: [
              'Set up part one — the leaf cap — by induction on $h$. Base: $h = 0$, the tree is a single vertex, one leaf $= 2^0$.',
              'Take the step: a binary tree of height $h + 1$ is a root over a left and a right subtree, each of height at most $h$; every leaf of the tree is a leaf of one of the two subtrees.',
              'Apply the hypothesis: each subtree holds at most $2^h$ leaves, so the tree holds at most $2 \\times 2^h = 2^{h+1}$ — the cap holds for $h + 1$, and the induction closes.',
              'Check the strategy reading: a decision tree distinguishing $L$ verdicts needs at least $L$ leaves — one verdict per leaf, and two verdicts cannot share a leaf, because the leaf is where the strategy commits.',
              'Hence the log turn: $L \\le 2^h$ gives $\\log_2 L \\le h$, and $h$ is an integer, so $h \\ge \\lceil \\log_2 L \\rceil$ — for $L = 8$: $2^2 = 4 < 8 \\le 8 = 2^3$, so $h = 3$ (the coin register); for $L = 16$: $h = 4$ (the 15-item search).',
            ],
            answer: 'Leaf cap by induction on $h$: one leaf at height 0; a height-$(h+1)$ root over two height-$\\le h$ subtrees holds at most $2 \\cdot 2^h = 2^{h+1}$ leaves. Then $L$ verdicts force $L \\le 2^h$ leaves, so $\\log_2 L \\le h$ and, $h$ integral, $h \\ge \\lceil \\log_2 L \\rceil$ — 8 leaves force 3, 16 force 4.',
            figures: [
              {
                caption: 'Solved on the figure: the induction ladder — trees of heights 0, 1, 2 holding at most 1, 2, 4 leaves (each added level doubling the leaf capacity), with the log turn priced on the register: 2² = 4 is under 8 but 2³ = 8 reaches it, so 8 verdicts force height exactly 3.',
                svg: dm702S4(
                  'The height-bound ladder: binary trees of heights zero, one and two holding at most one, two and four leaves',
                  'Three panels. Panel one: a single leaf chip, height 0, leaf count 1 = 2 to the zero. Panel two: a root over two leaf chips, height 1, leaf count 2 = 2 to the one. Panel three: a root over two internal vertices over four leaf chips, height 2, leaf count 4 = 2 to the two, with a note that height 3 gives 8 and height 4 gives 16. A strip beneath states the law: each added level doubles the leaf capacity, so L leaves force height at least the ceiling of log base two of L; for L = 8, four is under eight but eight reaches it, so the height is exactly three.',
                ),
              },
            ],
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The three traversal orders',
      latex: '\\text{pre}(r) = r\\,\\text{pre}(T_L)\\,\\text{pre}(T_R), \\qquad \\text{in}(r) = \\text{in}(T_L)\\,r\\,\\text{in}(T_R), \\qquad \\text{post}(r) = \\text{post}(T_L)\\,\\text{post}(T_R)\\,r',
      note: 'One recursion, three splice positions for the root — before, between, after. The R..F register reads: preorder R A C D B E F (the copy order), inorder C A D R E B F (the sorted order), postorder C D A E F B R (the evaluation order). Which order answers which question: root-first builds, root-between sorts, root-last evaluates, aggregates and frees.',
    },
    {
      kind: 'formula',
      name: 'The decision-tree height bound',
      latex: 'L \\le 2^{h} \\quad \\Longrightarrow \\quad h \\ge \\lceil \\log_2 L \\rceil',
      note: 'A binary tree of height h has at most 2ʰ leaves, so L verdicts force at least ⌈log₂ L⌉ questions. The witnesses: 8 coins at 3 weighings (the balanced tree of height exactly 3, every leaf one verdict), binary search on 15 items at 4 comparisons (16 leaves: 15 found + absent), and the sorting floor ⌈log₂ n!⌉ = Ω(n log n) — no comparison sort beats order n log n.',
    },
    {
      kind: 'formula',
      name: 'The BST search census',
      latex: '\\text{worst search} \\le h + 1, \\qquad h = \\lceil \\log_2 (n+1) \\rceil - 1 \\ \\ \\text{only when balanced}',
      note: 'A search walk visits at most one vertex per level, so the cost is height + 1. The complete register (5, 3, 8, 1, 4, 7, 9, height 2) prices every walk at 3 = ⌈log₂ 8⌉ — found (4: 5 → 3 → 4; 9: 5 → 8 → 9) and absent (6: 5 → 8 → 7) alike. The trap: sorted insertion builds the height-6 chain whose worst search costs all 7 — n comparisons; the logarithm belongs to balanced trees only.',
    },
    {
      kind: 'formula',
      name: 'The inorder-sorted theorem',
      latex: '\\mathrm{inorder}(B) = \\mathrm{sorted}\\big(\\mathrm{keys}(B)\\big) \\quad \\text{for every BST } B',
      note: 'The between-splice on a binary search tree reads the sorted key list: at every vertex, the sorted all-under left reading, then the key, then the sorted all-over right reading. The pinned register: insert 5, 3, 8, 1, 4, 7, 9, read inorder — 1 3 4 5 7 8 9. The proof is structural induction on the tree (the level-six ladder walks it); the theorem makes the BST a sorting machine whose sort step is a traversal.',
    },
    {
      kind: 'formula',
      name: 'The Kraft equality',
      latex: '\\sum_{i=1}^{L} 2^{-\\ell_i} = \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{4} = 1 \\quad (\\text{full tree}), \\qquad \\sum_{i=1}^{L} 2^{-\\ell_i} \\le 1 \\quad (\\text{existence})',
      note: 'A leaf at depth ℓ owns a 2 to the minus ℓ share of the bit-capacity, and a full tree spends everything. The legal register {0, 10, 11} — depths 1, 2, 2 — sums to exactly 1 and passes the prefix test; the violation {0, 01, 11} has the SAME lengths (same sum 1) but fails the test because 0 starts 01: the arithmetic prices the lengths, the prefix test prices the assignment.',
    },
    {
      kind: 'formula',
      name: 'The sorting lower bound',
      latex: '\\lceil \\log_2 n! \\rceil = \\Omega(n \\log n)',
      note: 'A comparison sort must be prepared to output any of the n! orderings, so its decision tree needs n! leaves and its worst case is at least ⌈log₂ n!⌉ comparisons. The small witness: n = 4 gives 24 orderings and 5 comparisons — exactly merge sort\u2019s T(4) = 5 from lesson 3.3. The full census belongs to the Algorithms shelf, named forward; the tree arithmetic that forces it is this lesson\u2019s height bound.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'preorder', def: 'The traversal that reads the root, then the left subtree, then the right: pre(r) = r, pre(T_L), pre(T_R), with the empty tree read as the empty list. On the R..F register: R A C D B E F. The copy order — every parent before its children — which is why serialisation formats and file systems store their trees preorder; on the expression tree it is the Polish prefix, × + a b − c d.' },
        { term: 'inorder', def: 'The traversal that reads the left subtree, then the root, then the right: in(r) = in(T_L), r, in(T_R). On the R..F register: C A D R E B F. The between-splice is the sorted reading: on a binary search tree it outputs the keys in ascending order (the register 5, 3, 8, 1, 4, 7, 9 reads 1 3 4 5 7 8 9), and on an expression tree it is the bracket-hungry infix.' },
        { term: 'postorder', def: 'The traversal that reads both subtrees before the root: post(r) = post(T_L), post(T_R), r. On the R..F register: C D A E F B R. The evaluation order — children before parents — which prices expression evaluation (operands before operators), directory totals (subdirectories before the directory) and destruction (free the children before the pointer that owns them); on the expression tree it is the postfix notation.' },
        { term: 'expression tree', def: 'A binary tree with the operators at the internal vertices and the operands at the leaves, each operator\u2019s own operands hanging as its children. The pinned register: (a + b) × (c − d) — × at the root, + and − beneath it, a, b, c, d at the leaves. One tree, three notations: preorder is the Polish prefix, inorder the infix, postorder the postfix — the parse tree a compiler\u2019s front end builds from the source.' },
        { term: 'postfix notation', def: 'The postorder reading of an expression tree — every operator AFTER its two operands: (a + b) × (c − d) reads a b + c d − ×, engine letters a b P c d M X. Reverse Polish, named for its mirror of Łukasiewicz\u2019s 1920s prefix. The machine notation: one left-to-right pass, one stack, no brackets, no precedence — the run 2 3 + 9 4 − × banks 5, then 5, and returns (2 + 3) × (9 − 4) = 25.' },
        { term: 'decision tree', def: 'A tree whose internal vertices are questions, whose edges are answers, and whose leaves are verdicts — a strategy drawn as a shape. The worst case is the height; the verdict count is the leaf count L. The height bound h ≥ ⌈log₂ L⌉ prices every strategy at once: the 8-coin register (dud lighter) is the balanced tree of height exactly 3, and no scheme can beat the leaf capacity 2ʰ — the lower-bound craft that prices comparison sorting at ⌈log₂ n!⌉ = Ω(n log n).' },
        { term: 'binary search tree', def: 'A binary tree in which, at EVERY vertex, the entire left subtree carries smaller keys and the entire right subtree larger — an inheritance down every path, not a parent-child agreement only. Insertion walks one root-to-leaf path per key; search turns left under and right over, discarding a subtree per comparison; the inorder is the sorted key list (the theorem). The register 5, 3, 8, 1, 4, 7, 9 builds the complete tree of height 2, searches at 3 comparisons — and sorted insertion degenerates into the height-6 chain that costs 7: the logarithm law is balanced-only.' },
        { term: 'prefix property', def: 'The code property that no codeword starts another — the leaf condition: a prefix code is exactly the leaf set of a binary tree, read by walking the stream bit by bit and committing the moment a leaf arrives. {0, 10, 11} passes (0 is a leaf; 10 and 11 branch from the non-codeword 1); {0, 01, 11} fails because 0 starts 01 — the path to 01 would run through the finished codeword 0. The prize: instant, unambiguous, no-lookahead decoding.' },
        { term: 'Kraft equality', def: 'The budget law of code lengths: a leaf at depth ℓ owns a 2 to the minus ℓ share of the tree\u2019s capacity, and a FULL tree spends exactly everything — the register {0, 10, 11}, depths 1, 2, 2: 1/2 + 1/4 + 1/4 = 1. The existence law in general: prefix codes with lengths ℓ₁, …, ℓ_L exist exactly when the shares sum to at most 1. The census to keep: the equality prices the LENGTHS — the violation {0, 01, 11} shares them — while the prefix test prices the assignment.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one defined the three walks — the same three-line recursion with the root spliced before, between and after its subtrees — and computed all three on both registers: the R..F register\u2019s preorder R A C D B E F, inorder C A D R E B F, postorder C D A E F B R, and the expression tree\u2019s X P a b M c d, a P b X c M d, a b P c d M X — the machinery of 3.1\u2019s recursive definitions, certified by 3.3\u2019s correctness craft, all six lists engine-verified. Section two read the expression tree as a notation machine: the Polish pair — prefix and postfix, bracket-free both — the infix bracket trap priced on the witness (1 + 2) × (3 − 4) = −3 against 1 + 2 × 3 − 4 = 3, and the stack machine that evaluates 2 3 + 9 4 − × to (2 + 3) × (9 − 4) = 5 × 5 = 25 in one pass, with Łukasiewicz, Hamblin and the HP decade in the history and the compiler doorstep named. Section three drew strategies as trees and priced them: the 8-coin register at exactly 3 weighings, the height bound h ≥ ⌈log₂ L⌉, binary search on 15 items at 4 comparisons, and the sorting floor ⌈log₂ n!⌉ = Ω(n log n) named forward to Algorithms. Section four built the BST register 5, 3, 8, 1, 4, 7, 9 insert-by-insert, walked the three searches — 4 found, 6 absent, 9 found, three comparisons each — proved the inorder-equals-sorted theorem witnessed as 1 3 4 5 7 8 9, and priced the degenerate chain trap at all 7 comparisons with the rebalancing craft named to Data Structures. Section five read codes as leaves: the prefix property, the census {0, 10, 11} legal against {0, 01, 11} in violation, the Kraft equality 1/2 + 1/4 + 1/4 = 1, Huffman\u2019s 1952 term paper named forward, and chapter 9\u2019s Kleene doorstep placed. Section six read the exam: three costumes on the GATE CS register, every number engine-pinned, and the chapter arc named forward to 7.3\u2019s weighted world — Prim, Kruskal and the minimum spanning tree. The walks are yours; the census is banked; the applications are named. Lesson 7.3 hangs the weights on these very trees — and every algorithm it builds will walk one of the three walks this lesson taught you to read cold.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* part-dm703.ts — DM RUN 7 seat 7.3 'Spanning Trees: Prim and         */
/* Kruskal'. Engine pins (scripts/pins_dm7.py, dm703 section) honoured */
/* throughout: the weighted register a..f with nine distinct weights,  */
/* Kruskal's five takes and four priced refusals, Prim's settling      */
/* order, the cut and cycle witnesses, the uniqueness audit, the      */
/* MST-≠-shortest-paths warn, Borůvka 1926, Cayley's K4 = 16.          */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the ch-7 tree-world hues; consts named dm703c /      */
/* f703 — the cross-seat collision law)                                 */
/* ------------------------------------------------------------------ */
const dm703c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the register
  teal: '#0d9488', // vivid teal — secondary structure, the machine
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, verdicts, traced routes
  red: '#dc2626', // vivid red — warnings, refused edges, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f703 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm703 SVG helpers (plain text only — no carets, no raw $; minus is  */
/* U+2212; the halo variant strokes white BEHIND the glyph)            */
/* ------------------------------------------------------------------ */
const dm703Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm703c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f703}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm703Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm703c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f703}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm703c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm703Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm703c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm703Dot = (x: number, y: number, color = dm703c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm703Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm703Badge = (
  x: number, y: number, s: string,
  fill = dm703c.panel, stroke = dm703c.teal, color = dm703c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm703Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm703Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm703Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm703c.orange, w = 2.2, dash = '',
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm703Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm703Smooth = (
  pts: Array<[number, number]>, color = dm703c.green, w = 2.6, dash = '',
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
const dm703Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* the pinned weighted register: vertices a..f, nine edges priced      */
/* 1..9 ALL DISTINCT — the geometry every body figure shares           */
/* (base coordinates; dm703RMap rescales + shifts for tight panels)    */
/* ------------------------------------------------------------------ */
const dm703W: Record<string, number> = { ab: 5, ac: 2, bc: 1, bd: 6, cd: 8, ce: 9, de: 3, df: 7, ef: 4 }
const dm703EP: Record<string, [string, string]> = {
  ab: ['a', 'b'], ac: ['a', 'c'], bc: ['b', 'c'], bd: ['b', 'd'], cd: ['c', 'd'],
  ce: ['c', 'e'], de: ['d', 'e'], df: ['d', 'f'], ef: ['e', 'f'],
}
const dm703EN: Record<string, string> = {
  ab: 'a-b', ac: 'a-c', bc: 'b-c', bd: 'b-d', cd: 'c-d', ce: 'c-e', de: 'd-e', df: 'd-f', ef: 'e-f',
}
const dm703RBase: Record<string, [number, number]> = {
  a: [125, 140], b: [90, 300], c: [225, 236], d: [340, 286], e: [455, 130], f: [395, 350],
}
const dm703RLabBase: Record<string, [number, number]> = {
  ab: [122, 224], ac: [163, 168], bc: [151, 256], bd: [215, 311], cd: [284, 246],
  ce: [338, 171], de: [380, 220], df: [351, 330], ef: [438, 244],
}
const dm703RMap = (tx: number, ty: number, s = 1): Record<string, [number, number]> => {
  const out: Record<string, [number, number]> = {}
  for (const k of Object.keys(dm703RBase)) out[k] = [tx + dm703RBase[k][0] * s, ty + dm703RBase[k][1] * s]
  return out
}
const dm703RLabMap = (tx: number, ty: number, s = 1): Record<string, [number, number]> => {
  const out: Record<string, [number, number]> = {}
  for (const k of Object.keys(dm703RLabBase)) out[k] = [tx + dm703RLabBase[k][0] * s, ty + dm703RLabBase[k][1] * s]
  return out
}

/* edge styles for the register drawings: bold = MST takes (thick green),
   trace = the walked route (thick orange), dash = refused (dashed red),
   faint = untouched background, solid = the plain register (teal) */
type dm703Style = 'solid' | 'bold' | 'dash' | 'faint' | 'trace'

const dm703RegEdges = (
  pos: Record<string, [number, number]>,
  lab: Record<string, [number, number]>,
  st: Record<string, dm703Style>,
  labSize = 10,
): string => {
  let s = ''
  for (const e of ['ab', 'ac', 'bc', 'bd', 'cd', 'ce', 'de', 'df', 'ef']) {
    const [u, v] = dm703EP[e]
    const style = st[e] ?? 'solid'
    if (style === 'bold') s += dm703Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm703c.green, 5)
    else if (style === 'trace') s += dm703Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm703c.orange, 5)
    else if (style === 'dash') s += dm703Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm703c.red, 2.2, '6,5')
    else if (style === 'faint') s += dm703Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm703c.sep, 2.4)
    else s += dm703Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm703c.teal, 2.6)
  }
  for (const e of Object.keys(lab)) {
    const style = st[e] ?? 'solid'
    const color = style === 'dash' ? dm703c.red : style === 'bold' ? dm703c.green
      : style === 'trace' ? dm703c.orange : style === 'faint' ? dm703c.mid : dm703c.tealInk
    s += dm703Halo(lab[e][0], lab[e][1], dm703EN[e] + ' ' + dm703W[e], labSize, color, 'middle', '700')
  }
  return s
}

const dm703RegChips = (
  pos: Record<string, [number, number]>,
  badges?: Record<string, string>,
  s = 1,
): string => {
  let out = ''
  for (const v of ['a', 'b', 'c', 'd', 'e', 'f']) {
    const [x, y] = pos[v]
    out += dm703Rect(x - 16 * s, y - 16 * s, 32 * s, 32 * s, 9, dm703c.white, 1, dm703c.tealInk, 2.2)
    out += dm703Txt(x, y + 5.5 * s, v, 14 * s, dm703c.ink, 'middle', '700')
    if (badges?.[v]) {
      out += dm703Rect(x + 13 * s, y - 27 * s, 24 * s, 17 * s, 6, dm703c.panel2, 1, dm703c.orange, 1.6)
      out += dm703Txt(x + 25 * s, y - 15 * s, badges[v], 10 * s, dm703c.orange, 'middle', '700')
    }
  }
  return out
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the pinned weighted register drawn: vertices a..f, */
/* nine edges priced 1..9 (all distinct), the sorted ledger at the     */
/* right — the register every run in this lesson audits                */
/* ------------------------------------------------------------------ */
const dm703F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm703Txt(380, 18, 'THE PINNED WEIGHTED REGISTER — SIX VERTICES, NINE PRICED EDGES, WEIGHTS 1..9 ALL DISTINCT', 12, dm703c.ink, 'middle', '700'))
  // left panel — the drawing
  parts.push(dm703Rect(26, 38, 465, 346, 10, dm703c.panel, 0.4, dm703c.sep, 1.6))
  parts.push(dm703Txt(258, 58, 'THE DRAWING — TRIANGLE a-b-c, TRIANGLE d-e-f, BRIDGES b-d, c-d, c-e', 10, dm703c.tealInk, 'middle', '700'))
  const pos = dm703RMap(14, 0)
  const lab = dm703RLabMap(14, 0)
  parts.push(dm703RegEdges(pos, lab, {}))
  parts.push(dm703RegChips(pos))
  parts.push(dm703Txt(258, 376, 'every edge carries its price — the greedy algorithms read this ledger, not the picture', 9, dm703c.mid, 'middle'))
  // right panel — the sorted ledger
  parts.push(dm703Rect(509, 38, 225, 346, 10, dm703c.white, 0.9, dm703c.sep, 1.6))
  parts.push(dm703Txt(621, 58, 'THE SORTED LEDGER', 10.5, dm703c.tealInk, 'middle', '700'))
  const ledger: Array<[string, number]> = [
    ['b-c', 1], ['a-c', 2], ['d-e', 3], ['e-f', 4], ['a-b', 5],
    ['b-d', 6], ['d-f', 7], ['c-d', 8], ['c-e', 9],
  ]
  ledger.forEach(([e, w], i) => {
    const y = 98 + i * 25
    parts.push(dm703Txt(528, y, String(i + 1) + '.', 9.5, dm703c.mid, 'middle', '700'))
    parts.push(dm703Rect(542, y - 11, 76, 22, 6, dm703c.white, 1, dm703c.tealInk, 1.5))
    parts.push(dm703Txt(580, y + 4, e, 10.5, dm703c.ink, 'middle', '700'))
    parts.push(dm703Rect(628, y - 11, 38, 22, 6, dm703c.panel, 1, dm703c.green, 1.5))
    parts.push(dm703Txt(647, y + 4, String(w), 10.5, dm703c.ink, 'middle', '700'))
  })
  parts.push(dm703Txt(621, 330, '6 vertices · 9 edges', 10, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 350, 'weights 1..9 — ALL DISTINCT', 10, dm703c.ink, 'middle', '700'))
  parts.push(dm703Badge(621, 374, 'THE GREEDY REGISTER', dm703c.panel, dm703c.green, dm703c.green, 9))
  // census strip
  parts.push(dm703Rect(26, 396, 708, 46, 8, dm703c.panel2, 0.9, dm703c.amber, 1.8))
  parts.push(dm703Txt(380, 414, 'the register: six vertices a..f and nine priced edges — the triangle a-b-c, the triangle d-e-f, and the three bridges b-d, c-d, c-e joining the camps', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(380, 432, 'the prices are exactly 1, 2, 3, 4, 5, 6, 7, 8, 9 — nine distinct weights, the hypothesis the uniqueness theorem of section five will cash', 9.5, dm703c.tealInk, 'middle'))
  return dm703Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — Kruskal's run on the register: the sorted list     */
/* with every verdict priced, and the drawing — five takes bold,      */
/* four refusals dashed, each refusal labelled by its cycle            */
/* ------------------------------------------------------------------ */
const dm703F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm703Txt(380, 18, "KRUSKAL'S RUN — SORT THE NINE, TAKE FIVE, REFUSE FOUR, TOTAL 16", 12.5, dm703c.ink, 'middle', '700'))
  // left panel — the sorted ledger with verdicts
  parts.push(dm703Rect(26, 38, 396, 404, 10, dm703c.panel, 0.45, dm703c.sep, 1.6))
  parts.push(dm703Txt(224, 58, 'THE SORTED LIST — VERDICT BY VERDICT', 10, dm703c.tealInk, 'middle', '700'))
  const rows: Array<[string, number, string, string]> = [
    ['b-c', 1, 'TAKE', ''],
    ['a-c', 2, 'TAKE', ''],
    ['d-e', 3, 'TAKE', ''],
    ['e-f', 4, 'TAKE', ''],
    ['a-b', 5, 'REFUSE', 'closes a-b-c-a'],
    ['b-d', 6, 'TAKE', 'the fifth edge — done'],
    ['d-f', 7, 'REFUSE', 'closes d-e-f-d'],
    ['c-d', 8, 'REFUSE', 'closes c-d-b-c'],
    ['c-e', 9, 'REFUSE', 'closes c-e-d-b-c'],
  ]
  rows.forEach(([e, w, verdict, why], i) => {
    const y = 92 + i * 38
    const take = verdict === 'TAKE'
    parts.push(dm703Rect(44, y - 13, 66, 26, 7, dm703c.white, 1, dm703c.tealInk, 1.6))
    parts.push(dm703Txt(77, y + 4.5, e + ' ' + w, 11, dm703c.ink, 'middle', '700'))
    parts.push(dm703Rect(122, y - 13, 68, 26, 7, take ? dm703c.panel : dm703c.panel2, 1, take ? dm703c.green : dm703c.red, 1.8))
    parts.push(dm703Txt(156, y + 4.5, verdict, 9.5, take ? dm703c.green : dm703c.red, 'middle', '700'))
    if (why) parts.push(dm703Txt(202, y + 4, why, 9, take ? dm703c.mid : dm703c.red, 'start', '700'))
  })
  parts.push(dm703Txt(224, 428, 'take a-b 5? a and b already meet through a-c 2 and b-c 1', 9, dm703c.mid, 'middle'))
  // right panel — the result drawing
  parts.push(dm703Rect(438, 38, 296, 404, 10, dm703c.white, 0.9, dm703c.sep, 1.6))
  parts.push(dm703Txt(586, 58, 'THE RESULT — FIVE TAKES BOLD, FOUR REFUSALS DASHED', 9.5, dm703c.tealInk, 'middle', '700'))
  const pos = dm703RMap(394, 8, 0.7)
  const lab = dm703RLabMap(394, 8, 0.7)
  parts.push(dm703RegEdges(pos, lab, {
    bc: 'bold', ac: 'bold', de: 'bold', ef: 'bold', bd: 'bold',
    ab: 'dash', df: 'dash', cd: 'dash', ce: 'dash',
  }, 9.5))
  parts.push(dm703RegChips(pos, undefined, 0.7))
  parts.push(dm703Txt(586, 300, 'bold green = taken · dashed red = refused', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Badge(586, 330, 'TOTAL 16 = 1 + 2 + 3 + 4 + 6 · V − 1 = 5', dm703c.panel, dm703c.green, dm703c.green, 8.5))
  parts.push(dm703Txt(586, 362, 'the refused a-b 5 closes the cycle a-b-c-a —', 9, dm703c.tealInk, 'middle', '700'))
  parts.push(dm703Txt(586, 378, 'the heaviest edge there, excluded by the cycle property', 9, dm703c.tealInk, 'middle'))
  parts.push(dm703Txt(586, 404, 'Kruskal may stop at V − 1 edges; the census still prices all four refusals', 8.5, dm703c.mid, 'middle'))
  // census strip
  parts.push(dm703Rect(26, 456, 708, 46, 8, dm703c.panel2, 0.9, dm703c.amber, 1.8))
  parts.push(dm703Txt(380, 474, 'the refusal audit: a-b 5 refused on a-b-c-a (heaviest there — 5 beats 2 and 1); d-f 7 on d-e-f-d; c-d 8 on c-d-b-c; c-e 9 on c-e-d-b-c — each refusal priced by its cycle', 9.11, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(380, 492, 'the takes total 1 + 2 + 3 + 4 + 6 = 16 over exactly V − 1 = 5 edges — the cost census the engine pinned before the prose', 9.5, dm703c.tealInk, 'middle'))
  return dm703Svg(760, 514, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the union-find census of Kruskal's run: 6 makes,   */
/* 5 unions (the components drawn as merging sets), 4 refused finds    */
/* ------------------------------------------------------------------ */
const dm703F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm703Txt(380, 18, 'THE UNION-FIND CENSUS — 6 MAKES, 5 UNIONS, 4 REFUSED FINDS', 12.5, dm703c.ink, 'middle', '700'))
  // left panel — the set evolution
  parts.push(dm703Rect(26, 38, 430, 404, 10, dm703c.panel, 0.45, dm703c.sep, 1.6))
  parts.push(dm703Txt(241, 58, 'THE COMPONENTS, MERGE BY MERGE', 10, dm703c.tealInk, 'middle', '700'))
  const sets: Array<[string, string[][]]> = [
    ['MAKE ×6', [['a'], ['b'], ['c'], ['d'], ['e'], ['f']]],
    ['b-c 1 UNION', [['b', 'c'], ['a'], ['d'], ['e'], ['f']]],
    ['a-c 2 UNION', [['a', 'b', 'c'], ['d'], ['e'], ['f']]],
    ['d-e 3 UNION', [['a', 'b', 'c'], ['d', 'e'], ['f']]],
    ['e-f 4 UNION', [['a', 'b', 'c'], ['d', 'e', 'f']]],
    ['b-d 6 UNION', [['a', 'b', 'c', 'd', 'e', 'f']]],
  ]
  sets.forEach(([label, rowSets], i) => {
    const y = 92 + i * 58
    parts.push(dm703Txt(48, y, label, 9.5, dm703c.tealInk, 'start', '700'))
    let x = 152
    for (const mem of rowSets) {
      const w = mem.length * 20 + 14
      const merged = mem.length > 1
      parts.push(dm703Rect(x, y - 14, w, 28, 8, merged ? dm703c.panel : dm703c.white, 1, merged ? dm703c.green : dm703c.tealInk, merged ? 1.9 : 1.5))
      parts.push(dm703Txt(x + w / 2, y + 4, mem.join(' '), 10.5, dm703c.ink, 'middle', '700'))
      x += w + 8
    }
    parts.push(dm703Txt(446, y, (6 - i) + (6 - i === 1 ? ' set' : ' sets'), 9, dm703c.mid, 'end', '700'))
  })
  parts.push(dm703Txt(241, 428, 'each union lowers the set count by exactly one — 6 − 5 = 1', 9, dm703c.mid, 'middle'))
  // right panel — the census
  parts.push(dm703Rect(478, 38, 256, 404, 10, dm703c.white, 0.9, dm703c.sep, 1.6))
  parts.push(dm703Txt(606, 58, 'THE CENSUS', 10.5, dm703c.tealInk, 'middle', '700'))
  parts.push(dm703Txt(606, 84, 'MAKES: 6 — one singleton', 10, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(606, 100, 'set per vertex, a to f', 10, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(606, 128, 'UNIONS: 5 — one per take:', 10, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(606, 148, 'b∪c, a∪c, d∪e,', 9.5, dm703c.green, 'middle', '700'))
  parts.push(dm703Txt(606, 164, 'f∪(d,e), (a,b,c)∪(d,e,f)', 9.5, dm703c.green, 'middle', '700'))
  parts.push(dm703Txt(606, 192, 'REFUSED FINDS: 4 —', 10, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(606, 212, 'a-b 5 (a-b-c-a)', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Txt(606, 230, 'd-f 7 (d-e-f-d)', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Txt(606, 248, 'c-d 8 (c-d-b-c)', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Txt(606, 266, 'c-e 9 (c-e-d-b-c)', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Txt(606, 294, '6 − 5 = 1 set at the end —', 10, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(606, 312, 'the spanning tree itself', 10, dm703c.ink, 'middle', '700'))
  parts.push(dm703Badge(606, 344, 'PATH COMPRESSION NAMED', dm703c.panel, dm703c.green, dm703c.green, 8.5))
  parts.push(dm703Txt(606, 372, 'Data Structures owns the implementation —', 9, dm703c.mid, 'middle'))
  parts.push(dm703Txt(606, 388, 'the near-constant amortized FIND is its chapter', 9, dm703c.mid, 'middle'))
  // census strip
  parts.push(dm703Rect(26, 456, 708, 46, 8, dm703c.panel2, 0.9, dm703c.amber, 1.8))
  parts.push(dm703Txt(380, 474, 'the accounting: 6 makes open the census, 5 unions close it — a spanning tree on 6 vertices needs exactly V − 1 = 5 merges, one per taken edge', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(380, 492, 'the four refused finds are Kruskal refusals in data-structure costume — a-b, d-f, c-d, c-e each report "same set already", the cycle closing under the proposal', 9.5, dm703c.tealInk, 'middle'))
  return dm703Svg(760, 514, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — Prim's run from a: the settling order              */
/* a(0), c(2), b(1), d(6), e(3), f(4) with the frontier at each       */
/* round, the MST drawn bold, the keys' dynamics named                 */
/* ------------------------------------------------------------------ */
const dm703F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm703Txt(380, 18, "PRIM'S RUN FROM a — SETTLING ORDER a(0), c(2), b(1), d(6), e(3), f(4)", 12.5, dm703c.ink, 'middle', '700'))
  // left panel — the drawing with settle badges
  parts.push(dm703Rect(26, 38, 465, 346, 10, dm703c.panel, 0.4, dm703c.sep, 1.6))
  parts.push(dm703Txt(258, 58, 'THE TREE GROWS — SETTLE BADGES 1 TO 6, MST EDGES BOLD', 10, dm703c.tealInk, 'middle', '700'))
  const pos = dm703RMap(14, 0)
  const lab = dm703RLabMap(14, 0)
  parts.push(dm703RegEdges(pos, lab, {
    bc: 'bold', ac: 'bold', de: 'bold', ef: 'bold', bd: 'bold',
    ab: 'faint', df: 'faint', cd: 'faint', ce: 'faint',
  }))
  parts.push(dm703RegChips(pos, { a: '1', c: '2', b: '3', d: '4', e: '5', f: '6' }))
  parts.push(dm703Txt(258, 376, 'each round settles the least-key outside vertex — its edge is the lightest crossing the cut tree | rest', 9, dm703c.mid, 'middle'))
  // right panel — the settling ledger
  parts.push(dm703Rect(509, 38, 225, 346, 10, dm703c.white, 0.9, dm703c.sep, 1.6))
  parts.push(dm703Txt(621, 58, 'THE SETTLING LEDGER', 10.5, dm703c.tealInk, 'middle', '700'))
  const ledger: Array<[string, string]> = [
    ['seed a(0)', 'the tree is {a}'],
    ['settle c(2) via a-c 2', 'frontier was c 2, b 5'],
    ['settle b(1) via b-c 1', "b's key 5 dropped to 1"],
    ['settle d(6) via b-d 6', "d's key 8 dropped to 6"],
    ['settle e(3) via d-e 3', "e's key 9 dropped to 3"],
    ['settle f(4) via e-f 4', "f's key 7 dropped to 4"],
  ]
  ledger.forEach(([a, b], i) => {
    const y = 88 + i * 40
    parts.push(dm703Rect(521, y - 12, 201, 36, 7, i === 0 ? dm703c.panel : dm703c.white, 1, dm703c.green, 1.6))
    parts.push(dm703Txt(621, y, a, 9.5, dm703c.ink, 'middle', '700'))
    parts.push(dm703Txt(621, y + 15, b, 8.5, dm703c.mid, 'middle'))
  })
  parts.push(dm703Badge(621, 356, 'TOTAL 2 + 1 + 6 + 3 + 4 = 16', dm703c.panel, dm703c.green, dm703c.green, 9))
  // census strip
  parts.push(dm703Rect(26, 396, 708, 46, 8, dm703c.panel2, 0.9, dm703c.amber, 1.8))
  parts.push(dm703Txt(380, 414, 'the keys are DYNAMIC: d settles at 6 before e settles at 3, because e\u2019s key only drops from 9 to 3 once d is in the tree — the settling order is not sorted by key', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(380, 432, 'the five edges taken — a-c 2, b-c 1, b-d 6, d-e 3, e-f 4 — are the SAME five Kruskal took, total 16: the answer is algorithm-independent', 9.5, dm703c.tealInk, 'middle'))
  return dm703Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the agreement panel: Kruskal's ledger and Prim's  */
/* ledger on one drawing — the SAME five edges, the MST bold,         */
/* total 16 — the answer is algorithm-independent                     */
/* ------------------------------------------------------------------ */
const dm703F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm703Txt(380, 18, 'THE AGREEMENT PANEL — TWO MACHINES, ONE ANSWER: TOTAL 16', 12.5, dm703c.ink, 'middle', '700'))
  // top panel — the shared MST
  parts.push(dm703Rect(26, 38, 708, 290, 10, dm703c.panel, 0.4, dm703c.sep, 1.6))
  parts.push(dm703Txt(380, 56, 'BOTH ALGORITHMS HAND OVER THESE FIVE EDGES — DRAWN BOLD, THE MST', 10, dm703c.tealInk, 'middle', '700'))
  const pos = dm703RMap(107, -46)
  const lab = dm703RLabMap(107, -46)
  parts.push(dm703RegEdges(pos, lab, {
    bc: 'bold', ac: 'bold', de: 'bold', ef: 'bold', bd: 'bold',
    ab: 'faint', df: 'faint', cd: 'faint', ce: 'faint',
  }))
  parts.push(dm703RegChips(pos))
  // bottom-left — Kruskal's ledger
  parts.push(dm703Rect(26, 342, 350, 118, 10, dm703c.white, 0.9, dm703c.sep, 1.6))
  parts.push(dm703Txt(201, 362, "KRUSKAL'S LEDGER — SORT AND REFUSE", 10, dm703c.tealInk, 'middle', '700'))
  parts.push(dm703Txt(201, 386, 'takes: b-c 1, a-c 2, d-e 3, e-f 4, b-d 6', 10, dm703c.green, 'middle', '700'))
  parts.push(dm703Txt(201, 408, 'refusals: a-b 5 (a-b-c-a) · d-f 7 (d-e-f-d)', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Txt(201, 428, 'c-d 8 (c-d-b-c) · c-e 9 (c-e-d-b-c) — total 16', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Txt(201, 450, 'nine verdicts: 5 takes, 4 refusals', 9, dm703c.mid, 'middle'))
  // bottom-right — Prim's ledger
  parts.push(dm703Rect(396, 342, 338, 118, 10, dm703c.white, 0.9, dm703c.sep, 1.6))
  parts.push(dm703Txt(565, 362, "PRIM'S LEDGER — GROW FROM a", 10, dm703c.tealInk, 'middle', '700'))
  parts.push(dm703Txt(565, 386, 'settling: a(0), c(2), b(1), d(6), e(3), f(4)', 10, dm703c.green, 'middle', '700'))
  parts.push(dm703Txt(565, 408, 'edges: a-c 2, b-c 1, b-d 6, d-e 3, e-f 4', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(565, 428, 'the frontier census, round by round — total 16', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(565, 450, 'six settles, five edges', 9, dm703c.mid, 'middle'))
  // census strip
  parts.push(dm703Rect(26, 474, 708, 46, 8, dm703c.panel2, 0.9, dm703c.amber, 1.8))
  parts.push(dm703Txt(380, 492, 'the agreement: both machines take exactly {b-c 1, a-c 2, d-e 3, e-f 4, b-d 6} — five edges, V − 1, total 16 — Kruskal lightest-first, Prim nearest-first', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(380, 510, 'the answer is algorithm-independent: the uniqueness theorem (section five) makes these five edges the ONLY minimum, so every correct machine must agree', 9.3, dm703c.tealInk, 'middle'))
  return dm703Svg(760, 532, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the cut property panel: the cut {a} | rest, the   */
/* crossing edges a-b 5 and a-c 2, the lightest crossing edge a-c 2   */
/* drawn bold — IN the MST — the exchange sketch at the right         */
/* ------------------------------------------------------------------ */
const dm703F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm703Txt(380, 18, 'THE CUT PROPERTY — THE LIGHTEST EDGE ACROSS A CUT IS IN EVERY MST', 12.5, dm703c.ink, 'middle', '700'))
  // left panel — the register with the cut {a} drawn
  parts.push(dm703Rect(26, 38, 465, 346, 10, dm703c.panel, 0.4, dm703c.sep, 1.6))
  parts.push(dm703Txt(258, 58, 'THE CUT {a} | REST — CROSSING EDGES a-b 5 AND a-c 2', 10, dm703c.tealInk, 'middle', '700'))
  const pos = dm703RMap(14, 0)
  const lab = dm703RLabMap(14, 0)
  parts.push(dm703RegEdges(pos, lab, {
    ac: 'bold', ab: 'dash', bc: 'bold', bd: 'bold', de: 'bold', ef: 'bold',
    cd: 'faint', ce: 'faint', df: 'faint',
  }))
  parts.push(dm703RegChips(pos))
  parts.push(`<rect x="97" y="102" width="84" height="76" rx="18" fill="none" stroke="${dm703c.amber}" stroke-width="2.4" stroke-dasharray="7,6"/>`)
  parts.push(dm703Txt(139, 94, 'THE CUT {a} | REST', 8.5, dm703c.amber, 'middle', '700'))
  parts.push(dm703Txt(258, 376, 'a-c 2 crosses bold — in the MST; a-b 5 crosses dashed — refused', 9, dm703c.mid, 'middle'))
  // right panel — the witness
  parts.push(dm703Rect(509, 38, 225, 346, 10, dm703c.white, 0.9, dm703c.sep, 1.6))
  parts.push(dm703Txt(621, 58, 'THE WITNESS', 10.5, dm703c.tealInk, 'middle', '700'))
  parts.push(dm703Txt(621, 86, 'the cut: {a} | {b, c, d, e, f}', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 114, 'crossing edges:', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 136, 'a-b 5 and a-c 2', 10.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 164, 'the lightest crossing edge:', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 186, 'a-c 2', 11, dm703c.green, 'middle', '700'))
  parts.push(dm703Txt(621, 214, 'a-c 2 IS in the MST ✓', 10.5, dm703c.green, 'middle', '700'))
  parts.push(dm703Txt(621, 244, 'a-b 5 is NOT — refused on', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Txt(621, 262, 'the cycle a-b-c-a', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Badge(621, 296, 'LIGHTEST ACROSS = IN EVERY MST', dm703c.panel, dm703c.green, dm703c.green, 8))
  parts.push(dm703Txt(621, 326, 'the exchange argument proves it —', 9, dm703c.mid, 'middle'))
  parts.push(dm703Txt(621, 342, 'section four, theorem one', 9, dm703c.mid, 'middle'))
  // census strip
  parts.push(dm703Rect(26, 396, 708, 46, 8, dm703c.panel2, 0.9, dm703c.amber, 1.8))
  parts.push(dm703Txt(380, 414, 'the cut property: for ANY cut of ANY connected weighted graph with distinct weights, the lightest crossing edge belongs to every minimum spanning tree', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(380, 432, 'witnessed: the cut {a} | rest crosses at a-b 5 and a-c 2 — the lightest, a-c 2, sits in the MST, and the heavier a-b 5 is the refused edge of the cycle a-b-c-a', 9.5, dm703c.tealInk, 'middle'))
  return dm703Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the cycle property panel: the two pinned          */
/* witnesses — a-b 5 heaviest on a-b-c-a, d-f 7 heaviest on d-e-f-d  */
/* — both excluded, the tree paths bold on both triangles             */
/* ------------------------------------------------------------------ */
const dm703F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm703Txt(380, 18, 'THE CYCLE PROPERTY — THE HEAVIEST EDGE ON A CYCLE IS IN NO MST', 12.5, dm703c.ink, 'middle', '700'))
  // left panel — witness one: the cycle a-b-c-a
  parts.push(dm703Rect(26, 38, 350, 300, 10, dm703c.panel, 0.4, dm703c.sep, 1.6))
  parts.push(dm703Txt(201, 58, 'WITNESS ONE — THE CYCLE a-b-c-a', 10, dm703c.tealInk, 'middle', '700'))
  const A: [number, number] = [140, 120], B: [number, number] = [90, 280], C: [number, number] = [300, 200]
  parts.push(dm703Line(A[0], A[1], B[0], B[1], dm703c.red, 2.4, '6,5'))
  parts.push(dm703Line(A[0], A[1], C[0], C[1], dm703c.green, 5))
  parts.push(dm703Line(B[0], B[1], C[0], C[1], dm703c.green, 5))
  parts.push(dm703Halo(88, 204, 'a-b 5', 10, dm703c.red, 'middle', '700'))
  parts.push(dm703Halo(228, 148, 'a-c 2', 10, dm703c.green, 'middle', '700'))
  parts.push(dm703Halo(205, 254, 'b-c 1', 10, dm703c.green, 'middle', '700'))
  const tri = (p: [number, number], s: string): string =>
    dm703Rect(p[0] - 15, p[1] - 15, 30, 30, 9, dm703c.white, 1, dm703c.tealInk, 2.2) +
    dm703Txt(p[0], p[1] + 5.5, s, 13.5, dm703c.ink, 'middle', '700')
  parts.push(tri(A, 'a'))
  parts.push(tri(B, 'b'))
  parts.push(tri(C, 'c'))
  parts.push(dm703Badge(201, 318, 'a-b 5 — HEAVIEST ON a-b-c-a — EXCLUDED', dm703c.panel2, dm703c.red, dm703c.red, 8))
  // right panel — witness two: the cycle d-e-f-d
  parts.push(dm703Rect(396, 38, 338, 300, 10, dm703c.panel, 0.4, dm703c.sep, 1.6))
  parts.push(dm703Txt(565, 58, 'WITNESS TWO — THE CYCLE d-e-f-d', 10, dm703c.tealInk, 'middle', '700'))
  const D: [number, number] = [470, 250], E: [number, number] = [690, 100], F: [number, number] = [556, 276]
  parts.push(dm703Line(D[0], D[1], E[0], E[1], dm703c.green, 5))
  parts.push(dm703Line(E[0], E[1], F[0], F[1], dm703c.green, 5))
  parts.push(dm703Line(D[0], D[1], F[0], F[1], dm703c.red, 2.4, '6,5'))
  parts.push(dm703Halo(585, 166, 'd-e 3', 10, dm703c.green, 'middle', '700'))
  parts.push(dm703Halo(650, 186, 'e-f 4', 10, dm703c.green, 'middle', '700'))
  parts.push(dm703Halo(498, 280, 'd-f 7', 10, dm703c.red, 'middle', '700'))
  parts.push(tri(D, 'd'))
  parts.push(tri(E, 'e'))
  parts.push(tri(F, 'f'))
  parts.push(dm703Badge(565, 318, 'd-f 7 — HEAVIEST ON d-e-f-d — EXCLUDED', dm703c.panel2, dm703c.red, dm703c.red, 8))
  // census strip
  parts.push(dm703Rect(26, 356, 708, 46, 8, dm703c.panel2, 0.9, dm703c.amber, 1.8))
  parts.push(dm703Txt(380, 374, 'the cycle property: for any cycle of any connected weighted graph, the heaviest edge on the cycle belongs to no minimum spanning tree (distinct weights make it unique)', 8.68, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(380, 392, 'witnessed twice on the register: a-b 5 heaviest on a-b-c-a (5 > 2 > 1) — excluded; d-f 7 heaviest on d-e-f-d (7 > 4 > 3) — excluded. Kruskal\u2019s refusals ARE this property at work', 8.5, dm703c.tealInk, 'middle'))
  return dm703Svg(760, 418, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the warn panel: the MST route a to d traced        */
/* orange at 2 + 1 + 6 = 9 against the naive a-b-d at 5 + 6 = 11,      */
/* the deeper c-to-f witness, and the two worlds priced apart          */
/* ------------------------------------------------------------------ */
const dm703F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm703Txt(380, 18, 'THE WARN — THE MST IS NOT A SHORTEST-PATH MACHINE', 12.5, dm703c.ink, 'middle', '700'))
  // left panel — the register with the MST route traced
  parts.push(dm703Rect(26, 38, 465, 346, 10, dm703c.panel, 0.4, dm703c.sep, 1.6))
  parts.push(dm703Txt(258, 58, 'THE MST ROUTE a TO d: a-c-b-d, COST 2 + 1 + 6 = 9', 10, dm703c.tealInk, 'middle', '700'))
  const pos = dm703RMap(14, 0)
  const lab = dm703RLabMap(14, 0)
  parts.push(dm703RegEdges(pos, lab, {
    ac: 'trace', bc: 'trace', bd: 'trace',
    de: 'bold', ef: 'bold',
    ab: 'dash', cd: 'faint', ce: 'faint', df: 'faint',
  }))
  parts.push(dm703RegChips(pos))
  parts.push(dm703Txt(258, 376, 'orange = the unique MST path a to d · dashed red = the refused a-b 5', 9, dm703c.mid, 'middle'))
  // right panel — the two worlds
  parts.push(dm703Rect(509, 38, 225, 346, 10, dm703c.white, 0.9, dm703c.sep, 1.6))
  parts.push(dm703Txt(621, 58, 'THE TWO WORLDS', 10.5, dm703c.tealInk, 'middle', '700'))
  parts.push(dm703Txt(621, 84, 'MST world:', 9.5, dm703c.green, 'middle', '700'))
  parts.push(dm703Txt(621, 102, 'minimize the TOTAL — 16', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 130, 'Dijkstra world (6.6):', 9.5, dm703c.tealInk, 'middle', '700'))
  parts.push(dm703Txt(621, 148, 'point-to-point costs', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 176, 'a to d along the MST:', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 194, '2 + 1 + 6 = 9', 10.5, dm703c.orange, 'middle', '700'))
  parts.push(dm703Txt(621, 218, 'the naive a-b-d:', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 236, '5 + 6 = 11 — burns a-b 5', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Txt(621, 262, 'deeper witness — c to f:', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 280, 'MST path 14 vs c-e-f 13', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Badge(621, 312, 'MST ≠ SHORTEST PATHS', dm703c.panel2, dm703c.red, dm703c.red, 9))
  parts.push(dm703Txt(621, 344, 'distances are 6.6\u2019s business', 9, dm703c.mid, 'middle'))
  // census strip
  parts.push(dm703Rect(26, 396, 708, 46, 8, dm703c.panel2, 0.9, dm703c.amber, 1.8))
  parts.push(dm703Txt(380, 414, 'the warn, pinned: a to d along the MST path a-c-b-d costs 2 + 1 + 6 = 9, while the naive a-b-d burns the refused a-b 5 for 5 + 6 = 11 — and the 9 is not what the tree is FOR', 8.76, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(380, 432, 'the MST minimizes the TOTAL 16, not point-to-point distance — on this very register the c-to-f MST path costs 14 while the shortest path c-e-f costs 13: Dijkstra\u2019s 6.6 world owns distances', 8.0, dm703c.tealInk, 'middle'))
  return dm703Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — Kruskal on a new 5-vertex register: P, Q, R,  */
/* S, T with edges P-R 1, Q-R 2, R-T 3, P-Q 4, Q-S 5, S-T 6, R-S 7 —  */
/* takes bold, refusals dashed with their priced cycles, total 11      */
/* ------------------------------------------------------------------ */
const dm703S1 = (): string => {
  const parts: string[] = []
  parts.push(dm703Txt(380, 16, 'S1 — KRUSKAL ON A NEW REGISTER: P, Q, R, S, T — FOUR TAKES, TOTAL 11', 12, dm703c.ink, 'middle', '700'))
  // left panel — the new register
  parts.push(dm703Rect(26, 30, 380, 262, 10, dm703c.panel, 0.45, dm703c.sep, 1.6))
  parts.push(dm703Txt(216, 50, 'THE REGISTER — HUB R JOINED TO P, Q, S, T', 10, dm703c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = {
    P: [110, 100], Q: [110, 240], R: [245, 170], S: [400, 240], T: [400, 100],
  }
  // edges: takes bold, refusals dashed
  parts.push(dm703Line(pos.P[0], pos.P[1], pos.Q[0], pos.Q[1], dm703c.red, 2.2, '6,5'))
  parts.push(dm703Line(pos.Q[0], pos.Q[1], pos.S[0], pos.S[1], dm703c.green, 5))
  parts.push(dm703Line(pos.S[0], pos.S[1], pos.T[0], pos.T[1], dm703c.red, 2.2, '6,5'))
  parts.push(dm703Line(pos.P[0], pos.P[1], pos.R[0], pos.R[1], dm703c.green, 5))
  parts.push(dm703Line(pos.Q[0], pos.Q[1], pos.R[0], pos.R[1], dm703c.green, 5))
  parts.push(dm703Line(pos.R[0], pos.R[1], pos.T[0], pos.T[1], dm703c.green, 5))
  parts.push(dm703Line(pos.R[0], pos.R[1], pos.S[0], pos.S[1], dm703c.red, 2.2, '6,5'))
  parts.push(dm703Halo(170, 126, 'P-R 1', 9.5, dm703c.green, 'middle', '700'))
  parts.push(dm703Halo(168, 214, 'Q-R 2', 9.5, dm703c.green, 'middle', '700'))
  parts.push(dm703Halo(337, 124, 'R-T 3', 9.5, dm703c.green, 'middle', '700'))
  parts.push(dm703Halo(88, 174, 'P-Q 4', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Halo(255, 260, 'Q-S 5', 9.5, dm703c.green, 'middle', '700'))
  parts.push(dm703Halo(424, 174, 'S-T 6', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Halo(338, 216, 'R-S 7', 9.5, dm703c.red, 'middle', '700'))
  for (const v of ['P', 'Q', 'R', 'S', 'T']) {
    const [x, y] = pos[v]
    parts.push(dm703Rect(x - 14, y - 14, 28, 28, 8, dm703c.white, 1, dm703c.tealInk, 2.2))
    parts.push(dm703Txt(x, y + 5, v, 13, dm703c.ink, 'middle', '700'))
  }
  parts.push(dm703Txt(216, 284, 'bold = taken · dashed red = refused, priced by its cycle', 9, dm703c.mid, 'middle'))
  // right panel — the ledger
  parts.push(dm703Rect(424, 30, 310, 262, 10, dm703c.white, 0.9, dm703c.sep, 1.6))
  parts.push(dm703Txt(579, 50, 'THE LEDGER', 10.5, dm703c.tealInk, 'middle', '700'))
  parts.push(dm703Txt(579, 78, 'TAKES: P-R 1, Q-R 2, R-T 3, Q-S 5', 10, dm703c.green, 'middle', '700'))
  parts.push(dm703Txt(579, 100, 'total 1 + 2 + 3 + 5 = 11', 11, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(579, 130, 'REFUSALS, each priced:', 10, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(579, 152, 'P-Q 4 — closes P-Q-R-P', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Txt(579, 172, 'S-T 6 — closes S-T-R-Q-S', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Txt(579, 192, 'R-S 7 — closes R-S-Q-R', 9.5, dm703c.red, 'middle', '700'))
  parts.push(dm703Badge(579, 226, 'V − 1 = 4 EDGES · TOTAL 11', dm703c.panel, dm703c.green, dm703c.green, 9))
  parts.push(dm703Txt(579, 258, 'every refusal is the heaviest edge on its cycle', 9, dm703c.mid, 'middle'))
  // census strip
  parts.push(dm703Rect(26, 306, 708, 32, 8, dm703c.panel2, 0.9, dm703c.amber, 1.8))
  parts.push(dm703Txt(380, 326, 'a register the lesson never drew: the same machine runs — sort, take, refuse — and it lands the same way it did on a..f, with every refusal the heaviest edge on its cycle', 8.78, dm703c.ink, 'middle', '700'))
  return dm703Svg(760, 352, 'Kruskal on a new five-vertex register P, Q, R, S, T: takes P-R 1, Q-R 2, R-T 3 and Q-S 5, total eleven, three refusals priced', 'Left panel: a graph with vertices P top left, Q bottom left, R centre, S bottom right, T top right — bold green edges P-R 1, Q-R 2, R-T 3 and Q-S 5; dashed red edges P-Q 4, S-T 6 and R-S 7, each labelled. Right panel: the ledger — takes with total one plus two plus three plus five equals eleven; refusals P-Q 4 closing P-Q-R-P, S-T 6 closing S-T-R-Q-S, R-S 7 closing R-S-Q-R; a badge reads V minus one equals four edges, total eleven. A strip beneath notes that the same machine runs on any register.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the cut-property check walked on a second      */
/* cut: {a, b, c} | {d, e, f}, crossing b-d 6, c-d 8, c-e 9 — the     */
/* lightest b-d 6 verified IN the MST                                  */
/* ------------------------------------------------------------------ */
const dm703S2 = (): string => {
  const parts: string[] = []
  parts.push(dm703Txt(380, 16, 'S2 — THE CUT-PROPERTY CHECK: CUT {a, b, c} | {d, e, f}, LIGHTEST b-d 6', 12, dm703c.ink, 'middle', '700'))
  // left panel — the register with the cut drawn
  parts.push(dm703Rect(26, 30, 465, 264, 10, dm703c.panel, 0.45, dm703c.sep, 1.6))
  parts.push(dm703Txt(258, 50, 'THE SECOND CUT — {a, b, c} AGAINST {d, e, f}', 10, dm703c.tealInk, 'middle', '700'))
  const pos = dm703RMap(43, -35, 0.8)
  const lab = dm703RLabMap(43, -35, 0.8)
  parts.push(dm703RegEdges(pos, lab, {
    bd: 'bold', cd: 'dash', ce: 'dash',
    ab: 'solid', ac: 'solid', bc: 'solid', de: 'solid', ef: 'solid', df: 'faint',
  }, 9.5))
  parts.push(dm703RegChips(pos, undefined, 0.8))
  parts.push(`<rect x="91" y="53" width="164" height="186" rx="22" fill="none" stroke="${dm703c.amber}" stroke-width="2.4" stroke-dasharray="7,6"/>`)
  parts.push(dm703Txt(173, 254, 'THE CUT {a, b, c} | {d, e, f}', 9, dm703c.amber, 'middle', '700'))
  parts.push(dm703Txt(258, 284, 'b-d 6 crosses bold — in the MST; c-d 8 and c-e 9 cross dashed — refused', 9, dm703c.mid, 'middle'))
  // right panel — the check walked
  parts.push(dm703Rect(509, 30, 225, 264, 10, dm703c.white, 0.9, dm703c.sep, 1.6))
  parts.push(dm703Txt(621, 50, 'THE CHECK, WALKED', 10.5, dm703c.tealInk, 'middle', '700'))
  parts.push(dm703Txt(621, 78, '1. the cut: {a, b, c} | {d, e, f}', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 108, '2. crossing edges:', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 128, 'b-d 6 · c-d 8 · c-e 9', 10, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 156, '3. the lightest: b-d 6', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 184, '4. the verdict: b-d 6 IS', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(621, 204, 'in the MST ✓', 10.5, dm703c.green, 'middle', '700'))
  parts.push(dm703Badge(621, 240, 'THE CUT PROPERTY CASHED', dm703c.panel, dm703c.green, dm703c.green, 8.5))
  parts.push(dm703Txt(621, 274, 'a-b 5, a-c 2, d-e 3, e-f 4, d-f 7: not crossing', 8.5, dm703c.mid, 'middle'))
  // census strip
  parts.push(dm703Rect(26, 308, 708, 32, 8, dm703c.panel2, 0.9, dm703c.amber, 1.8))
  parts.push(dm703Txt(380, 328, 'a second cut, checked: the three crossing edges price at 6, 8 and 9, the lightest is b-d 6, and it sits in the MST — the cut property holds on every cut, not just {a} | rest', 8.9, dm703c.ink, 'middle', '700'))
  return dm703Svg(760, 352, 'The cut-property check on a second cut {a, b, c} against {d, e, f}: crossing edges b-d 6, c-d 8 and c-e 9, the lightest b-d 6 is in the MST', 'Left panel: the register drawn with a dashed amber boundary enclosing a, b and c labelled the cut {a, b, c} against {d, e, f} — the crossing edge b-d 6 drawn bold green and in the MST, the crossing edges c-d 8 and c-e 9 dashed red, the interior and far-side edges solid, d-f faint. Right panel: the check walked in four steps — the cut; the crossing edges b-d 6, c-d 8, c-e 9; the lightest b-d 6; the verdict that b-d 6 is in the MST — a badge reads the cut property cashed. A strip beneath notes the property holds on every cut.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the uniqueness audit: three representative     */
/* swaps out of the MST, each re-totalled — 19, 20, 19 — every swap    */
/* rises: 16 is a strict, isolated minimum                            */
/* ------------------------------------------------------------------ */
const dm703S3 = (): string => {
  const parts: string[] = []
  parts.push(dm703Txt(380, 16, 'S3 — THE UNIQUENESS AUDIT: EVERY SWAP FROM THE MST RAISES THE TOTAL', 12, dm703c.ink, 'middle', '700'))
  // left panel — the MST
  parts.push(dm703Rect(26, 30, 400, 260, 10, dm703c.panel, 0.45, dm703c.sep, 1.6))
  parts.push(dm703Txt(226, 50, 'THE MST — TOTAL 16, THE STRICT MINIMUM', 10, dm703c.tealInk, 'middle', '700'))
  const pos = dm703RMap(46, -15, 0.66)
  const lab = dm703RLabMap(46, -15, 0.66)
  parts.push(dm703RegEdges(pos, lab, {
    bc: 'bold', ac: 'bold', de: 'bold', ef: 'bold', bd: 'bold',
    ab: 'faint', df: 'faint', cd: 'faint', ce: 'faint',
  }, 9.5))
  parts.push(dm703RegChips(pos, undefined, 0.66))
  parts.push(dm703Txt(226, 274, '1 + 2 + 3 + 4 + 6 = 16 — the engine\u2019s unique minimum', 9, dm703c.mid, 'middle'))
  // right panel — the swap ledger
  parts.push(dm703Rect(442, 30, 292, 260, 10, dm703c.white, 0.9, dm703c.sep, 1.6))
  parts.push(dm703Txt(588, 50, 'THE SWAP LEDGER', 10.5, dm703c.tealInk, 'middle', '700'))
  const swaps: Array<[string, string]> = [
    ['swap e-f 4 out · d-f 7 in', '16 − 4 + 7 = 19 ↑'],
    ['swap b-c 1 out · a-b 5 in', '16 − 1 + 5 = 20 ↑'],
    ['swap a-c 2 out · a-b 5 in', '16 − 2 + 5 = 19 ↑'],
  ]
  swaps.forEach(([a, b], i) => {
    const y = 88 + i * 52
    parts.push(dm703Rect(458, y - 16, 260, 44, 8, dm703c.panel2, 1, dm703c.red, 1.8))
    parts.push(dm703Txt(588, y, a, 9.5, dm703c.ink, 'middle', '700'))
    parts.push(dm703Txt(588, y + 18, b, 10.5, dm703c.red, 'middle', '700'))
  })
  parts.push(dm703Badge(588, 256, 'EVERY SWAP RISES — UNIQUE', dm703c.panel, dm703c.green, dm703c.green, 9))
  // census strip
  parts.push(dm703Rect(26, 308, 708, 32, 8, dm703c.panel2, 0.9, dm703c.amber, 1.8))
  parts.push(dm703Txt(380, 328, 'the audit by hand: three representative swaps re-total at 19, 20 and 19 — every neighbouring tree is heavier, so 16 is a strict, isolated minimum: the uniqueness theorem witnessed edge by edge', 8.0, dm703c.ink, 'middle', '700'))
  return dm703Svg(760, 352, 'The uniqueness audit: three swaps out of the MST re-total at nineteen, twenty and nineteen — every swap rises, so sixteen is a strict isolated minimum', 'Left panel: the register drawn with the five MST edges bold green and the four refused edges faint. Right panel: the swap ledger — three rows, each a swap with its rising total: e-f 4 out and d-f 7 in gives sixteen minus four plus seven equals nineteen; b-c 1 out and a-b 5 in gives twenty; a-c 2 out and a-b 5 in gives nineteen — a badge reads every swap rises, unique. A strip beneath states the audit: every neighbouring tree is heavier, so sixteen is a strict isolated minimum.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 7.3 — the weighted tree world           */
/* ------------------------------------------------------------------ */
export const lessonDm703: Lesson = {
  id: 'dm-spanning-trees-prim-and-kruskal',
  number: '7.3',
  title: 'Spanning Trees: Prim and Kruskal',
  concepts: [
    'the spanning tree',
    'minimum spanning trees',
    'the cut property',
    'the cycle property',
    "Prim's algorithm",
    "Kruskal's algorithm and union-find",
    'the uniqueness theorem (distinct weights)',
  ],
  objectives: [
    'Define the spanning tree of a connected graph — a subgraph that is a tree touching every vertex — prove every connected graph owns one by breaking cycles, and run the E = V − 1 census on the pinned six-vertex register.',
    "Run Kruskal's algorithm on the register — sort the nine edges, take greedily, refuse the cycle-makers — and audit the union-find census: 6 makes, 5 unions and 4 refused edges, each priced by the cycle it would close.",
    "Run Prim's algorithm from vertex a — the settling order a(0), c(2), b(1), d(6), e(3), f(4) with the frontier tracked each round — and verify it hands over the same five edges Kruskal found, total 16.",
    'Prove the cut property and the cycle property by the exchange argument, and witness both on the register: the lightest crossing edge a-c 2 sits in every MST, the heaviest cycle edges a-b 5 and d-f 7 in none.',
    'Prove the uniqueness theorem — distinct weights force a unique MST — by the swap contradiction, and register the equal-weights world honestly, where the all-ones triangle owns three minimum trees at once.',
    "Distinguish the MST from shortest paths — the register's MST route from a to d costs 2 + 1 + 6 = 9, not the point-to-point question — and place the greedy craft in its CS census: clustering, network design, approximation, Borůvka 1926.",
  ],
  prerequisites: ['dm-rooted-and-binary-trees', 'dm-connectivity-euler-and-hamilton', 'dm-shortest-paths-dijkstra-met'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The seventh chapter closes where computer science earns its keep: with a price on every edge. Lesson 7.1 defined the tree — connected and acyclic, exactly $n - 1$ edges, four equivalent readings — and counted the labelled ones; lesson 7.2 walked trees preorder, inorder and postorder and stored binary search inside them. This lesson hands the tree a JOB. A weighted graph puts a cost on every connection — cable between two stations, pipe between two junctions, latency between two routers — and asks the engineer\u2019s question: what is the CHEAPEST set of connections that still leaves everybody able to reach everybody? The answer is a spanning tree — a skeleton of the graph that touches every vertex and wastes nothing — and the cheapest such skeleton is the minimum spanning tree, the MST. Two algorithms find it, and both are greedy: Kruskal sorts all the edges lightest-first and takes every edge that closes no cycle; Prim grows a tree from one vertex by always taking the cheapest edge that leaves the tree. They look like different machines, and on this lesson\u2019s register they hand over the SAME five edges — an agreement that is a theorem, because a graph with all-distinct weights owns exactly one minimum for any correct machine to find. The chapter\u2019s positioning contract is in force throughout: Prim and Kruskal are owned jointly with Operations Research, cross-referenced both ways, and the engine pinned every number in this lesson — the register, both runs, the refusals, the witnesses, the total — before a word of this prose existed.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it is engine-verified on one register. First, the spanning tree itself: defined as a subgraph that is a tree and touches every vertex, proved to exist on every connected graph by breaking cycles, and counted in edges — six vertices mean exactly $V - 1 = 5$ edges per spanning tree — with Cayley\u2019s law cashed at the small end: 3 spanning trees on $K_3$, 16 on $K_4$. Second, Kruskal: sort the register\u2019s nine edges — b-c 1, a-c 2, d-e 3, e-f 4, a-b 5, b-d 6, d-f 7, c-d 8, c-e 9 — take greedily, refuse the cycle-makers, and audit the union-find census: 6 makes, 5 unions, 4 refused finds, each refusal priced by the cycle it would close. Third, Prim: grow from vertex $a$ through the settling order $a(0)$, $c(2)$, $b(1)$, $d(6)$, $e(3)$, $f(4)$, and watch it hand over the same five edges Kruskal found — the answer is algorithm-independent. Fourth, the two certificates that make the greed honest: the cut property — the lightest edge across any cut, here $a$-$c$ at weight 2, belongs to every MST — and the cycle property — the heaviest edge on any cycle, here $a$-$b$ at 5 and $d$-$f$ at 7, belongs to none — both proved by the exchange argument. Fifth, the uniqueness theorem: distinct weights force a unique MST, and the register\u2019s is exhaustively unique at weight $16 = 1 + 2 + 3 + 4 + 6$; then Borůvka\u2019s 1926 door, the Operations Research hand-off, and the CS census of what the MST does for a living. Sixth, the exam shape — the GATE CS register — and the chapter arc into chapter 8\u2019s Boolean world, the book\u2019s closing arc.',
    },
    /* -------------------------------------------------------------- */
    /* 1. THE SPANNING TREE                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Spanning Tree' },
    {
      kind: 'para',
      text: 'Begin with the object both algorithms hunt, and read the name as two words doing separate work. SPANNING means the subgraph touches every vertex of the graph — the whole population, no vertex left behind. TREE means the subgraph is connected and acyclic at once — 7.1\u2019s two-condition definition — so everyone is reachable and nothing is wasted. Put together: a spanning tree of a connected graph is a subgraph that is a tree and includes every vertex. It is the graph\u2019s SKELETON: the smallest set of edges that still leaves everybody able to reach everybody. The engineering costume makes the definition earn its keep at once. Suppose the six stations of this lesson\u2019s register must all be wired together, every cable has a price, and you pay for every cable you lay. A spanning tree is exactly a layout in which every station can signal every other; and a cycle in the layout is waste with a proof attached — around a cycle, two routes exist where one would do, so delete a cycle edge and nobody is stranded. The cheapest layout is therefore a tree, and the question is which tree: that is the MST, and it needs the register.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Spanning tree (the skeleton)',
      text: 'A SPANNING TREE of a connected graph $G = (V, E)$ is a subgraph $T = (V, E\u2032)$, with $E\u2032 \\subseteq E$, that is a tree — connected and acyclic — and includes every vertex of $G$. Thus a spanning tree keeps all of $V$ and exactly $V - 1$ edges: fewer cannot connect $V$ vertices, and more would close a cycle (7.1\u2019s characterizations), so the tree budget is exact. Between any two vertices a spanning tree offers exactly ONE route — the unique-path property — which is why a tree network has no redundancy to trim and no ambiguity to exploit. A graph owns spanning trees exactly when it is CONNECTED: the constructive proof below builds one, and a disconnected graph owns none, since no subgraph can connect what the graph itself leaves stranded.',
    },
    {
      kind: 'para',
      text: 'Pin the running register now, because both algorithms, both proofs, both properties and the exam census all audit this one drawing, and every number on it was engine-verified before the prose. Six vertices: $a, b, c, d, e, f$. Nine edges, each with a price: $a$-$b$ at 5, $a$-$c$ at 2, $b$-$c$ at 1, $b$-$d$ at 6, $c$-$d$ at 8, $c$-$e$ at 9, $d$-$e$ at 3, $d$-$f$ at 7 and $e$-$f$ at 4. The shape, worth one slow look at Figure F1: the triangle $a$-$b$-$c$ on the left, the triangle $d$-$e$-$f$ on the right, and three bridges between the camps — $b$-$d$ at 6, $c$-$d$ at 8, $c$-$e$ at 9. And the census that makes this register THE register for a uniqueness lesson: the nine prices are exactly $1, 2, 3, 4, 5, 6, 7, 8, 9$ — ALL DISTINCT, no ties anywhere. That is a design decision with a payoff. Section five proves that distinct weights force a unique MST, so every correct algorithm — Kruskal, Prim, Borůvka, even brute force — must hand over the same five edges on this register; and the engine\u2019s exhaustive audit confirms it: among the $\\binom{9}{5} = 126$ five-edge candidate sets, 55 are spanning trees, exactly ONE attains the minimum 16, and the runner-up weighs 18.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the pinned weighted register: six vertices a..f and nine priced edges — a-b 5, a-c 2, b-c 1, b-d 6, c-d 8, c-e 9, d-e 3, d-f 7, e-f 4 — drawn as the triangle a-b-c, the triangle d-e-f, and the three bridges b-d, c-d, c-e. Right, the sorted ledger, b-c 1 first through c-e 9 last, with the census: 6 vertices, 9 edges, weights 1..9 all distinct — the greedy register every run in this lesson audits.',
      svg: dm703F1(
        'The pinned weighted register: six vertices a to f, nine edges priced 1 to 9, all distinct',
        'Left panel: a graph drawing — vertex chips a at top left, b at bottom left, c mid-left, d mid-right, e top right, f bottom right. Nine teal edges with haloed weight labels: a-b 5, a-c 2, b-c 1, b-d 6, c-d 8, c-e 9, d-e 3, d-f 7, e-f 4 — the triangle a-b-c on the left, the triangle d-e-f on the right, three bridges between. Right panel: the sorted ledger — nine rows b-c 1, a-c 2, d-e 3, e-f 4, a-b 5, b-d 6, d-f 7, c-d 8, c-e 9 — then the census six vertices, nine edges, weights one to nine all distinct, and a badge reading the greedy register. A strip beneath names the two triangles and the three bridges, and the nine distinct prices.',
      ),
    },
    {
      kind: 'para',
      text: 'Does every connected graph own a spanning tree? Yes — and the proof is an algorithm you could run with a red pencil, which is why it earns a box rather than a shrug. THE CONSTRUCTIVE PROOF: start with the whole graph. While some cycle remains, delete ONE edge of that cycle — any edge — and keep the graph. Two facts keep the proof honest. First, each break preserves CONNECTIVITY: any walk that used the deleted edge can reroute around the rest of the cycle, so no vertex is ever stranded. Second, the process TERMINATES: each move deletes an edge, the edge count strictly falls, and it can never fall below $V - 1$ while the graph stays connected — 7.1\u2019s characterization again — so the pencil stops, and it stops only when no cycle remains. A connected acyclic graph on all $V$ vertices: a spanning tree, exhibited rather than merely promised. The proof even foreshadows this lesson\u2019s engine. On the pinned register, always deleting the HEAVIEST edge of the cycle at hand removes exactly $a$-$b$ 5 (from the cycle $a$-$b$-$c$-$a$), $d$-$f$ 7 (from $d$-$e$-$f$-$d$), then $c$-$e$ 9 and $c$-$d$ 8 — precisely Kruskal\u2019s four refusals, a coincidence section four will turn into a theorem.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Existence — every connected graph owns a spanning tree',
      text: 'EVERY CONNECTED GRAPH OWNS A SPANNING TREE. The constructive proof: while a cycle remains, delete one edge of it; the graph stays connected (the rest of the cycle carries the deleted edge\u2019s traffic), the edge count strictly falls, so the process halts — and it halts only at an acyclic connected graph on every vertex: a spanning tree. Thus connectivity is the exact condition: connected graphs own spanning trees (the proof builds one), and disconnected graphs own none (a subgraph cannot connect what the graph leaves stranded — lesson 6.4\u2019s components census). The register is connected — every vertex reaches every other through the three bridges — so it owns spanning trees: 55 of them, by the engine\u2019s census over the 126 candidates.',
    },
    {
      kind: 'example',
      title: 'Illustration — one spanning tree, read off the register',
      steps: [
        'Take the five edges b-c 1, a-c 2, b-d 6, d-e 3 and e-f 4, on all six vertices a, b, c, d, e, f.',
        'Check spanning: every vertex appears — a, b, c, d, e, f ✓.',
        'Check the budget: 5 edges on 6 vertices is exactly V − 1 ✓ — the tree census of 7.1.',
        'Check connected: c reaches b directly, a via a-c, d via b-d, e via d-e, f via e-f — one component ✓.',
        'So, by the characterization (connected + E = V − 1), the subgraph is acyclic too — a spanning tree.',
        'Hence its weight: 1 + 2 + 3 + 4 + 6 = 16 — the total both algorithms are about to land on, the engine\u2019s pinned cost census.',
      ],
      answer: 'The subgraph with all six vertices and the edges b-c 1, a-c 2, b-d 6, d-e 3, e-f 4 is a spanning tree (connected, E = V − 1 = 5, hence acyclic), of total weight 16.',
    },
    {
      kind: 'para',
      text: 'Count the population before hunting its minimum, because the greedy algorithms only make sense against this background. Every spanning tree of the register carries exactly $V - 1 = 5$ edges — the budget is fixed — so a spanning tree is a choice of 5 edges from the 9 available: $\\binom{9}{5} = 126$ candidate sets, of which the engine\u2019s audit finds 55 genuine spanning trees (the other 71 are disconnected or cyclic). The 55 form a FOREST OF CANDIDATES, and each carries a price: the WEIGHT of a tree $T$ is the sum of its edge weights, $w(T) = \\sum_{e \\in T} w(e)$. The engineer\u2019s question — this whole lesson\u2019s question — is which candidate is cheapest, and the answer is the minimum spanning tree. Brute force is honest and absurd: 55 totals are walkable here, but the population explodes at scale — a complete graph on 100 vertices owns $100^{98}$ spanning trees by Cayley\u2019s law, a number with 197 digits. The greedy algorithms — Kruskal\u2019s sort-and-refuse, Prim\u2019s grow-from-a-vertex — find the minimum without ever listing the population: each makes $V - 1$ local choices, each choice looks unpardonably shortsighted, and section four proves the choices are safe. That is the greedy craft: local decisions, a global certificate.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Weighted graph, tree weight, minimum spanning tree',
      text: 'A WEIGHTED GRAPH is a graph $G = (V, E)$ with a weight function $w$ assigning each edge a cost — here a positive integer. The WEIGHT of a spanning tree $T$ is $w(T) = \\sum_{e \\in T} w(e)$, the total price of its edges. A MINIMUM SPANNING TREE is a spanning tree of least total weight among all spanning trees of $G$. Thus the MST minimizes the TOTAL price of connectivity — the whole skeleton — and never the price of any single route (the warn of section three prices that confusion on the register). On the pinned register the MST weighs $16 = 1 + 2 + 3 + 4 + 6$; and because the nine weights are pairwise distinct, that minimum tree is UNIQUE — the uniqueness theorem of section five, engine-verified by exhaustion.',
    },
    {
      kind: 'formula',
      name: 'The spanning-tree edge law',
      latex: '|E(T)| = |V| - 1',
      note: 'Every spanning tree of a connected graph on V vertices carries exactly V − 1 edges — fewer cannot connect, more closes a cycle (7.1\u2019s characterizations). The register: 6 vertices, so every spanning tree carries exactly 5 of the 9 edges; the 126 candidate five-edge sets hold 55 genuine trees. A tree network\u2019s budget is exact — no slack, no surplus.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: "Cayley's law cashed — K3 owns 3 spanning trees, K4 owns 16",
      text: 'HOW MANY SPANNING TREES DOES A COMPLETE GRAPH OWN? Cayley\u2019s law: the labelled trees on $n$ vertices number $n^{n-2}$, so $K_3$ owns $3^1 = 3$ and $K_4$ owns $4^2 = 16$ — both censuses engine-verified by exhaustion in chapter 7\u2019s pin run. The proof belongs to the Combinatorics shelf, named forward and never re-taught here. Two honest notes. First, the register\u2019s own census is 55 — no closed form this clean exists for general graphs; the matrix-tree theorem counts spanning trees as a determinant, priced here as a name only. Second, Cayley\u2019s count is why brute force is hopeless: the population a greedy algorithm must never list grows exponentially in $n$, while the greedy walks it in $O(E \\log E)$. The census mindset says know the population; the greedy craft says you never need to list it.',
    },
    /* -------------------------------------------------------------- */
    /* 2. KRUSKAL: SORT AND REFUSE                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Kruskal: Sort and Refuse' },
    {
      kind: 'para',
      text: 'Here is the first greedy machine, in one sentence: sort ALL the edges lightest-first, then walk the sorted list taking every edge that joins two different components, REFUSING every edge that would close a cycle, until $V - 1$ edges are taken. Joseph Kruskal published the method in 1956, in a paper on spanning trees and the travelling salesman problem, and it has been a workhorse of network engineering ever since — one sort, one pass, no lookups, no backtracking. The greed is brazen: at every step the algorithm takes the CHEAPEST edge it can legally take, with no regard for what that choice makes expensive later. On the register the sorted list is b-c 1, a-c 2, d-e 3, e-f 4, a-b 5, b-d 6, d-f 7, c-d 8, c-e 9 — Figure F1\u2019s right panel, top to bottom — and the walk hands down nine verdicts: five takes, four refusals, each refusal priced by the cycle it would close. The algorithm box states the machine; the walk and the table price every verdict on the register.',
    },
    {
      kind: 'algorithm',
      title: "Kruskal's algorithm (sort and refuse)",
      lines: [
        { code: 'KRUSKAL(G = (V, E, w)):', note: 'inputs: a connected weighted graph; the answer: a minimum spanning tree' },
        { code: '  for each v in V: MAKE(v)', note: 'union-find opens: one singleton set per vertex — 6 makes on the register' },
        { code: '  sort the edges by weight, lightest first', note: 'the register sorts to b-c 1, a-c 2, d-e 3, e-f 4, a-b 5, b-d 6, d-f 7, c-d 8, c-e 9' },
        { code: '  T ← ∅', note: 'the tree starts empty' },
        { code: '  for each edge e = uv in sorted order:', note: 'one pass, lightest to heaviest — no backtracking' },
        { code: '    if FIND(u) ≠ FIND(v):', note: 'different components — taking e closes no cycle' },
        { code: '      T ← T ∪ {e} ; UNION(u, v)', note: 'take it and merge — 5 unions on the register' },
        { code: '    else: refuse e', note: 'same component — e would close a cycle: 4 refusals (a-b, d-f, c-d, c-e)' },
        { code: '  return T', note: 'exactly V − 1 edges once the graph is connected' },
      ],
      note: 'Terminates: each pass takes or refuses one edge, and a connected graph cannot supply more than V − 1 takes, so the loop ends with a spanning tree. The sort dominates the cost at O(E log E); the union-find work is effectively constant per edge. Correctness — that this tree is MINIMUM — is the cycle property of section four, and the refusal rule is that property run once per edge.',
    },
    {
      kind: 'para',
      text: 'Walk the run slowly, because the exam walks exactly this walk. Edge b-c at 1: $b$ and $c$ sit in different components; TAKE, and the components are now $\\{b, c\\}$ beside four singletons. Edge a-c at 2: $a$ is single, $c$ is with $b$; TAKE — $\\{a, b, c\\}$ is one camp. Edge d-e at 3: both single; TAKE — $\\{d, e\\}$. Edge e-f at 4: $f$ is single, $e$ is with $d$; TAKE — $\\{d, e, f\\}$, and four edges are in. Now the first refusal, and it is the register\u2019s own pinned witness: edge a-b at 5. Are $a$ and $b$ already connected? Yes — through $a$-$c$ at 2 and $b$-$c$ at 1 — so taking $a$-$b$ would close the cycle $a$-$b$-$c$-$a$, and Kruskal REFUSES it: at 5, $a$-$b$ is the heaviest edge on that cycle (5 beats 2 and 1), buying redundancy a tree cannot use. Edge b-d at 6: $b$ sits in the $\\{a, b, c\\}$ camp, $d$ in the $\\{d, e, f\\}$ camp — different components; TAKE: the fifth edge, $V - 1$ reached, the tree complete. The census prices the three stragglers even though the machine may stop: d-f at 7 would close $d$-$e$-$f$-$d$; c-d at 8 would close $c$-$d$-$b$-$c$; c-e at 9 would close $c$-$e$-$d$-$b$-$c$. Five takes — b-c 1, a-c 2, d-e 3, e-f 4, b-d 6 — total $1 + 2 + 3 + 4 + 6 = 16$ over exactly $V - 1 = 5$ edges. Table 1 is the run in one grid; Figure F2 draws the verdicts.',
    },
    {
      kind: 'table',
      caption: "Kruskal's run on the pinned register — the nine verdicts, every refusal priced by its cycle. The census column carries the component structure after each move; read it down: each take lowers the component count by one, the fifth take reaches V − 1 = 5 edges, and the three stragglers are priced anyway.",
      head: ['sorted edge', 'weight', 'verdict', 'the priced cycle', 'the census after'],
      rows: [
        ['b-c', '1', 'TAKE', '—', '5 components — 4 edges to go'],
        ['a-c', '2', 'TAKE', '—', '4 components — 3 to go'],
        ['d-e', '3', 'TAKE', '—', '3 components — 2 to go'],
        ['e-f', '4', 'TAKE', '—', '2 components — 1 to go'],
        ['a-b', '5', 'REFUSE', 'a-b-c-a (5 the heaviest there)', 'still 2 components'],
        ['b-d', '6', 'TAKE', '—', '1 component — V − 1 = 5 edges, done'],
        ['d-f', '7', 'refuse', 'd-e-f-d (7 the heaviest)', 'full — priced anyway'],
        ['c-d', '8', 'refuse', 'c-d-b-c (8 the heaviest)', 'full — priced anyway'],
        ['c-e', '9', 'refuse', 'c-e-d-b-c (9 the heaviest)', 'full — priced anyway'],
      ],
    },
    {
      kind: 'figure',
      caption: "Figure F2 — Kruskal's run on the register: the sorted list verdict by verdict — five takes (b-c 1, a-c 2, d-e 3, e-f 4, b-d 6) and four refusals, each priced by the cycle it would close (a-b 5 on a-b-c-a, d-f 7 on d-e-f-d, c-d 8 on c-d-b-c, c-e 9 on c-e-d-b-c). Right, the drawing: takes bold green, refusals dashed red — total 16 = 1 + 2 + 3 + 4 + 6 over exactly V − 1 = 5 edges.",
      svg: dm703F2(
        "Kruskal's run on the pinned register: nine verdicts, four refusals priced by their cycles, total sixteen",
        'Left panel: the sorted edge list as nine rows — each row an edge chip with weight, a green TAKE or red REFUSE verdict chip, and for refusals the priced cycle: a-b 5 closes a-b-c-a, d-f 7 closes d-e-f-d, c-d 8 closes c-d-b-c, c-e 9 closes c-e-d-b-c. Right panel: the register drawn — five bold green edges b-c, a-c, d-e, e-f and b-d, four dashed red refused edges; a badge reads total sixteen equals one plus two plus three plus four plus six, V minus one equals five. A strip beneath audits every refusal by its cycle.',
      ),
    },
    {
      kind: 'para',
      text: 'Now price the bookkeeping, because the machine\u2019s only question — "would this edge close a cycle?" — has a data-structure answer, and the answer is union-find. The take-or-refuse test is exactly: do the two endpoints already sit in the SAME component? Union-find maintains the components as disjoint sets: MAKE opens a singleton set per vertex; FIND reports which set a vertex lives in; UNION fuses two sets. Kruskal in union-find costume: MAKE all six vertices — six makes — then walk the sorted list; FIND both endpoints of each edge; if the finds differ, TAKE the edge and UNION the two sets; if the finds agree, REFUSE. The census on the register, engine-pinned: 6 makes, 5 unions — one per taken edge — and 4 refused finds: a-b 5, d-f 7, c-d 8 and c-e 9, each reporting "same set already". The arithmetic is satisfying: 6 makes minus 5 unions leaves exactly 1 set at the end — the spanning tree itself — and each union lowers the component count by one, so a spanning tree on $V$ vertices needs exactly $V - 1$ unions, which is why the fifth take completes the job. The implementation craft — union by rank, path compression, the inverse-Ackermann amortized cost — belongs to Data Structures, named here per the no-duplication contract and priced as a name only.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Union-find (the disjoint-set structure)',
      text: 'UNION-FIND maintains a partition of the vertices under three operations: MAKE($v$) opens the singleton set $\\{v\\}$; FIND($v$) reports the representative of $v$\u2019s set; UNION($u, v$) merges the sets holding $u$ and $v$. Thus Kruskal\u2019s cycle test is two FINDs: same representative ⟹ same component ⟹ taking the edge would close a cycle — refuse; different representatives ⟹ take the edge and UNION the sets. With path compression and union by rank, every operation runs in inverse-Ackermann amortized time — effectively constant — so the sort, at $O(E \\log E)$, owns the whole running time. The register\u2019s census: 6 makes, 5 unions (b∪c, a∪c, d∪e, f∪(d,e), (a,b,c)∪(d,e,f)) and 4 refused finds (a-b, d-f, c-d, c-e).',
    },
    {
      kind: 'figure',
      caption: "Figure F3 — the union-find census of Kruskal's run: 6 makes open six singleton sets; 5 unions merge them — b∪c, a∪c, d∪e, f∪(d,e), and finally (a,b,c)∪(d,e,f) — each union lowering the set count by one, 6 − 5 = 1 set at the end: the spanning tree itself. The 4 refused finds — a-b 5, d-f 7, c-d 8, c-e 9, each with its priced cycle — report \"same set already\". Path compression named; Data Structures owns the implementation.",
      svg: dm703F3(
        'The union-find census: six makes, five unions merging components set by set, four refused finds',
        'Left panel: the component evolution in six rows — row one, six singleton sets a, b, c, d, e, f; then b-c merges b and c; a-c merges a into the b-c set; d-e merges d and e; e-f merges f in; b-d merges everything into the single set a, b, c, d, e, f. Set counts read six down to one. Right panel: the census — makes six, unions five with the merge list, refused finds four with the cycles a-b-c-a, d-e-f-d, c-d-b-c, c-e-d-b-c, six minus five equals one set at the end, and a badge reading path compression named, with Data Structures owning the implementation. A strip beneath walks the accounting.',
      ),
    },
    {
      kind: 'para',
      text: 'The complexity census, honestly priced. Sorting the $E$ edges costs $O(E \\log E)$ and dominates: the union-find work is $E$ finds and $V - 1$ unions at effectively constant amortized cost each, so Kruskal runs in $O(E \\log E)$ — sort-dominated; on the register, a nine-element sort. That is the whole complexity story, and it is a good one: near-linear in the edges, independent of the tree\u2019s shape, which is why the method scales to graphs with millions of edges. But one debt remains from the run, and it is the mathematical debt: WHY is the greed legal? Kruskal refused $a$-$b$ 5 — the fifth-cheapest edge in the whole graph — without a glance at the future, and it refused $d$-$f$ 7, $c$-$d$ 8 and $c$-$e$ 9 the same way. What certifies that no refusal ever costs the total? The answer is the cycle property — the heaviest edge on any cycle belongs to no MST — together with its mirror, the cut property, both proved in section four by one technique: the exchange argument. Until those proofs land, hold the run as a promise: every take and every refusal on this register is a theorem wearing a verdict chip. The next machine grows the tree from the other end — and its certificate turns out to be the same pair of properties.',
    },
    /* -------------------------------------------------------------- */
    /* 3. PRIM: GROW FROM A VERTEX                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Prim: Grow From a Vertex' },
    {
      kind: 'para',
      text: 'The second machine grows instead of sorts. Prim\u2019s idea: plant the tree at one vertex — the register plants at $a$ — and repeat one move until everyone is inside: among ALL edges leaving the current tree, take the LIGHTEST; the far endpoint joins the tree. That is the whole machine, and its view of the graph is the mirror of Kruskal\u2019s. Kruskal scans a GLOBAL sorted list and never remembers where the tree is; Prim only ever looks at the FRONTIER — the edges crossing from the tree to the rest — so each of its choices is local, made against the cut the tree itself defines. Robert Prim published the method in 1957 at Bell Laboratories, for network design; the first statement is actually older — Vojtěch Jarník, 1930, Prague — a history section five prices properly when Borůvka arrives. The structure of a round: the tree and the rest form a CUT; each outside vertex carries a KEY — the weight of the single lightest edge reaching it from inside (its parent remembered); the round settles the least-key vertex, takes that vertex\u2019s parent edge, and RELAXES the new vertex\u2019s edges, improving keys where a cheaper single edge now reaches an outsider. If that bookkeeping sounds like lesson 6.6, it should — the complexity paragraph will cash the resemblance into a theorem of engineering: Prim IS Dijkstra\u2019s machinery pointed at a different question.',
    },
    {
      kind: 'algorithm',
      title: "Prim's algorithm (grow from a vertex)",
      lines: [
        { code: 'PRIM(G = (V, E, w), start s):', note: 'inputs: a connected weighted graph and the seed vertex s — the register runs s = a' },
        { code: '  for each v in V: key[v] ← ∞ ; parent[v] ← none', note: 'every vertex starts unreachable; no tree edge remembered' },
        { code: '  key[s] ← 0 ; tree ← ∅', note: 'the seed is free — the tree is {a} on the register' },
        { code: '  while some vertex is outside:', note: 'each round settles exactly one vertex — V − 1 rounds to go' },
        { code: '    u ← the outside vertex with the least key', note: 'THE GREEDY CHOICE — the lightest edge crossing the cut tree | rest' },
        { code: '    move u into the tree (edge parent[u]–u)', note: 'settles u — on the register: a(0), c(2), b(1), d(6), e(3), f(4)' },
        { code: '    for each neighbour v of u still outside:', note: 'RELAX the edges leaving the new vertex' },
        { code: '      if w(u, v) < key[v]:', note: 'is the single edge from u cheaper than the best known single edge?' },
        { code: '        key[v] ← w(u, v) ; parent[v] ← u', note: 'the key drops and the parent is remembered — keys are DYNAMIC' },
        { code: '  return tree', note: 'exactly V − 1 edges — the settling order spelled by the parent pointers' },
      ],
      note: 'Each round is the cut property run once: the tree and the rest form a cut, and the settled edge is the lightest crossing it — section four\u2019s theorem one certifies every take. Keys are the weights of SINGLE edges from the tree (never accumulated distances) — the one line where Prim differs from 6.6\u2019s Dijkstra, and the difference that changes the question answered.',
    },
    {
      kind: 'para',
      text: 'Walk the run from $a$, frontier census round by round — the engine pinned this order before the prose, and it is worth seeing why the order looks wrong before it looks right. SEED: settle $a$ at key 0; the tree is $\\{a\\}$. The frontier reads $c$ at 2 (via $a$-$c$) and $b$ at 5 (via $a$-$b$) — two edges cross the cut $\\{a\\}$ | rest. ROUND ONE: settle the least key, $c(2)$, taking $a$-$c$ 2; relax $c$\u2019s edges — $b$\u2019s key improves 5 → 1 (via $b$-$c$, a cheaper single edge than $a$-$b$), $d$ enters at 8 (via $c$-$d$), $e$ enters at 9 (via $c$-$e$). ROUND TWO: settle $b(1)$, taking $b$-$c$ 1; relax — $d$\u2019s key improves 8 → 6 (via $b$-$d$). ROUND THREE: settle $d(6)$, taking $b$-$d$ 6; relax — $e$\u2019s key improves 9 → 3 (via $d$-$e$), $f$ enters at 7 (via $d$-$f$). ROUND FOUR: settle $e(3)$, taking $d$-$e$ 3; relax — $f$\u2019s key improves 7 → 4 (via $e$-$f$). ROUND FIVE: settle $f(4)$, taking $e$-$f$ 4 — the tree is complete. So the settling order is $a(0)$, $c(2)$, $b(1)$, $d(6)$, $e(3)$, $f(4)$ — and notice the shock the engine built in: $d$ settles at 6 BEFORE $e$ settles at 3. The keys are DYNAMIC: $e$\u2019s key was 9 all through the early rounds and only dropped to 3 once $d$ joined the tree, so the settling order is not sorted by final key — it is sorted by the key AT THE MOMENT OF SETTLING, exactly like Dijkstra\u2019s verdicts, and for the same reason. Five edges: $a$-$c$ 2, $b$-$c$ 1, $b$-$d$ 6, $d$-$e$ 3, $e$-$f$ 4. Table 2 is the frontier census; Figure F4 draws the settling.',
    },
    {
      kind: 'table',
      caption: "Prim's frontier census on the register — round by round from the seed a. Read each row: the frontier entering the round, the least-key vertex settled (via its parent edge), and the frontier after the relaxations. The keys are dynamic — d settles at 6 before e settles at 3, because e's key only drops to 3 once d is inside.",
      head: ['round', 'settles (key)', 'via edge', 'the frontier entering', 'the frontier after'],
      rows: [
        ['seed', 'a(0)', '—', '—', 'c 2 (a-c) · b 5 (a-b)'],
        ['1', 'c(2)', 'a-c 2', 'c 2 · b 5', 'b 1 (b-c) · d 8 (c-d) · e 9 (c-e)'],
        ['2', 'b(1)', 'b-c 1', 'b 1 · d 8 · e 9', 'd 6 (b-d) · e 9'],
        ['3', 'd(6)', 'b-d 6', 'd 6 · e 9', 'e 3 (d-e) · f 7 (d-f)'],
        ['4', 'e(3)', 'd-e 3', 'e 3 · f 7', 'f 4 (e-f)'],
        ['5', 'f(4)', 'e-f 4', 'f 4', '— tree complete: 5 edges, total 16'],
      ],
    },
    {
      kind: 'figure',
      caption: "Figure F4 — Prim's run from a: the settling order a(0), c(2), b(1), d(6), e(3), f(4) with settle badges 1 to 6, the five tree edges drawn bold. Right, the settling ledger: each round settles the least-key outside vertex via its parent edge, and every key drop is priced (b 5 → 1, d 8 → 6, e 9 → 3, f 7 → 4) — total 2 + 1 + 6 + 3 + 4 = 16.",
      svg: dm703F4(
        "Prim's run from vertex a: the settling order a(0), c(2), b(1), d(6), e(3), f(4), the MST bold, total sixteen",
        'Left panel: the register drawn with the five tree edges b-c, a-c, b-d, d-e and e-f in bold green, the other four edges faint; each vertex chip carries an orange settle badge numbered one to six — a first, c second, b third, d fourth, e fifth, f sixth. Right panel: the settling ledger in six rows — seed a at zero; settle c at 2 via a-c with frontier c 2 and b 5; settle b at 1 via b-c, b\u2019s key dropped from 5 to 1; settle d at 6 via b-d, d\u2019s key dropped from 8 to 6; settle e at 3 via d-e, e\u2019s key dropped from 9 to 3; settle f at 4 via e-f, f\u2019s key dropped from 7 to 4 — a badge reads total two plus one plus six plus three plus four equals sixteen. A strip beneath names the dynamic keys and the agreement with Kruskal.',
      ),
    },
    {
      kind: 'para',
      text: 'Now put the two machines side by side, because the comparison is the payoff of the whole lesson. Prim took $a$-$c$ 2, $b$-$c$ 1, $b$-$d$ 6, $d$-$e$ 3, $e$-$f$ 4 — in that order. Kruskal took $b$-$c$ 1, $a$-$c$ 2, $d$-$e$ 3, $e$-$f$ 4, $b$-$d$ 6 — in that order. Same five edges: different logic, different order, one set, total 16. The honest statement of the agreement has two halves, and both halves are theorems rather than luck. FIRST HALF: both algorithms are CORRECT — both output a minimum spanning tree (section four\u2019s two properties are the shared certificate). SECOND HALF: on a graph with pairwise-distinct weights the MST is UNIQUE (section five), so two correct algorithms cannot disagree — there is only one minimum to land on. The agreement is therefore not a property of either machine; it is a corollary of the mathematics underneath them. And it runs one register deeper: the seed does not matter either. Prim run from $b$ settles $b(0)$, $c(1)$, $a(2)$, $d(6)$, $e(3)$, $f(4)$ — a different order, a different frontier walk — and still hands over the same five edges, total 16; the level-three exercise walks that run in full. Figure F5 puts both ledgers on one drawing: the MST is an OBJECT, not an algorithm\u2019s opinion.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The agreement — the answer is algorithm-independent',
      text: 'On a connected weighted graph, Kruskal\u2019s sort-and-refuse and Prim\u2019s grow-from-a-vertex each output a minimum spanning tree; when the weights are pairwise DISTINCT the MST is unique, so both machines — and Borůvka\u2019s, and any correct algorithm — must hand over the SAME edge set. On the register: $\\{b\\text{-}c\\ 1, a\\text{-}c\\ 2, d\\text{-}e\\ 3, e\\text{-}f\\ 4, b\\text{-}d\\ 6\\}$, total $16 = 1 + 2 + 3 + 4 + 6$ over exactly $V - 1 = 5$ edges. Thus the MST is algorithm-independent and start-independent: the greedy machines are interchangeable, and the uniqueness theorem is what makes them so.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the agreement panel: the MST drawn bold once, both ledgers beneath it. Kruskal\u2019s ledger — five takes lightest-first, four refusals each priced by its cycle, total 16. Prim\u2019s ledger — the settling order a(0), c(2), b(1), d(6), e(3), f(4), the same five edges, total 16. Two machines, one answer: the uniqueness theorem makes the five edges the only minimum, so every correct algorithm must agree.',
      svg: dm703F5(
        'The agreement panel: Kruskal and Prim hand over the same five edges, the MST bold, total sixteen',
        'Top panel: the register drawn full width — the five edges b-c, a-c, d-e, e-f and b-d in bold green, the other four faint, all six vertex chips lettered. Bottom left: Kruskal\u2019s ledger — takes b-c 1, a-c 2, d-e 3, e-f 4, b-d 6; refusals a-b 5 on a-b-c-a, d-f 7 on d-e-f-d, c-d 8 on c-d-b-c, c-e 9 on c-e-d-b-c — total sixteen. Bottom right: Prim\u2019s ledger — settling a of zero, c of two, b of one, d of six, e of three, f of four; edges a-c 2, b-c 1, b-d 6, d-e 3, e-f 4 — total sixteen. A strip beneath states the agreement: both machines take the same set, and the uniqueness theorem makes it the only minimum.',
      ),
    },
    {
      kind: 'para',
      text: 'The complexity census, and it re-encounters a pattern the prerequisites paid for. Prim on an ADJACENCY MATRIX: each round scans all $V$ keys to find the least, and there are $V$ rounds — $O(V^2)$, the right choice for dense graphs, where $E$ is near $V^2$ anyway and the matrix is already the honest storage. Prim with a BINARY HEAP: every relaxation becomes a decrease-key at $O(\\log V)$, each edge relaxes at most once, and the heap never holds more than $V$ entries — $O(E \\log V)$, the right choice for sparse graphs. That pair of registers — $O(V^2)$ on the matrix, $O(E \\log V)$ on the heap — is lesson 6.6\u2019s Dijkstra pattern exactly, and the resemblance is not a coincidence: Prim IS Dijkstra\u2019s machinery pointed at a different question. Same frontier bookkeeping, same settle-the-least-key rounds, same two complexity registers — and exactly one line differs, the relax rule. Dijkstra asks "can $v$ be reached more cheaply THROUGH the tree?" and compares $d[u] + w(u, v)$, an ACCUMULATED distance; Prim asks "is there a cheaper SINGLE edge from the tree to $v$?" and compares $w(u, v)$ alone. One term of arithmetic — and it changes what question the machine answers: cheapest routes from the source (6.6) against the cheapest total skeleton (this lesson). Keep the two relax rules side by side; the exam loves to swap them.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The MST is not a shortest-path machine',
      text: 'THE CLASSIC CONFUSION, PRICED ON THE REGISTER. The MST path from $a$ to $d$ runs $a$-$c$ 2, $c$-$b$ 1, $b$-$d$ 6 — cost $2 + 1 + 6 = 9$ — and it beats the naive $a$-$b$-$d$ at $5 + 6 = 11$, because the MST refused to burn $a$-$b$ 5 (the heaviest edge on the cycle $a$-$b$-$c$-$a$). But that 9 is NOT a Dijkstra verdict, and the register itself warns deeper: from $c$ to $f$ the MST path $c$-$b$-$d$-$e$-$f$ costs $1 + 6 + 3 + 4 = 14$, while the shortest path $c$-$e$-$f$ costs $9 + 4 = 13$ — the MST route is NOT the shortest route, on this very drawing. Thus: the MST answers "cheapest TOTAL skeleton" (here 16) and Dijkstra answers "cheapest point-to-point route" — different questions, different machines, lesson 6.6 owns the second. The exam trap: quote an MST path cost as the shortest path, or a shortest path as the MST route — always check which question was asked.',
    },
    /* -------------------------------------------------------------- */
    /* 4. WHY GREED WORKS: THE TWO PROPERTIES                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why Greed Works: the Two Properties' },
    {
      kind: 'para',
      text: 'Both machines made promises in sections two and three, and this section pays the debt in full, with one technique used twice. Two definitions first. A CUT of a graph is a partition of the vertex set into two nonempty parts — $S$ and its complement — and an edge CROSSES the cut when one endpoint lies in each part. The register\u2019s first cut: $\\{a\\}$ against the rest, whose crossing edges are $a$-$b$ 5 and $a$-$c$ 2. THE TWO THEOREMS. THE CUT PROPERTY: the lightest edge across any cut of a connected graph with distinct weights belongs to EVERY minimum spanning tree. THE CYCLE PROPERTY: the heaviest edge on any cycle belongs to NO minimum spanning tree. Read them as the two faces of one coin — the lightest edge you must never refuse, the heaviest edge you must never take — and then read them as the certificates of the two machines: every Prim take is the cut property run once (each round takes the lightest edge crossing the cut tree | rest), and every Kruskal refusal is the cycle property run once (each refused edge is the heaviest on the cycle it would close). The register\u2019s own witnesses, pinned by the engine: the cut $\\{a\\}$ | rest crosses at $a$-$b$ 5 and $a$-$c$ 2, and the lightest, $a$-$c$ 2, IS in the MST; on the cycle $a$-$b$-$c$-$a$ the heaviest edge $a$-$b$ 5 is excluded, and on the cycle $d$-$e$-$f$-$d$ the heaviest edge $d$-$f$ 7 is excluded — Figure F6 and Figure F7.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The cut property (theorem one)',
      text: 'Let $G$ be a connected weighted graph with pairwise-distinct weights, let $S \\mid V \\setminus S$ be any cut, and let $e$ be the lightest edge crossing the cut. Then $e$ belongs to EVERY minimum spanning tree of $G$. Thus the lightest crossing edge is not merely a safe greedy take — it is FORCED: no minimum tree can exist without it, whatever the rest of the graph does. Witness on the register: the cut $\\{a\\}$ | rest crosses at $a$-$b$ 5 and $a$-$c$ 2, and the lightest, $a$-$c$ 2, sits in the MST — while the heavier crossing edge $a$-$b$ 5 is exactly the edge Kruskal refused on the cycle $a$-$b$-$c$-$a$. Prim\u2019s rounds are this theorem run $V - 1$ times: each settled edge is the lightest crossing the cut the tree defines.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the cut property on the register: the cut {a} | rest drawn as the dashed amber boundary, crossing edges a-b 5 (dashed red — refused) and a-c 2 (bold green — in the MST). Right, the witness walked: the cut, the crossing census, the lightest a-c 2, the verdict — a-c 2 IS in the MST, a-b 5 is not. The exchange argument that proves the theorem is section four\u2019s first derivation.',
      svg: dm703F6(
        'The cut property witnessed: the cut {a} against the rest crosses at a-b 5 and a-c 2, and the lightest crossing edge a-c 2 is in the MST',
        'Left panel: the register drawn with a dashed amber rounded boundary around vertex a labelled the cut {a} against rest — the crossing edge a-c 2 drawn bold green and in the MST, the crossing edge a-b 5 drawn dashed red and refused, the remaining MST edges bold, the non-MST edges faint. Right panel: the witness walked — the cut {a} against {b, c, d, e, f}; crossing edges a-b 5 and a-c 2; the lightest crossing edge a-c 2; a-c 2 is in the MST, a-b 5 is not, refused on the cycle a-b-c-a; a badge reads lightest across equals in every MST. A strip beneath states the theorem and the witness.',
      ),
    },
    {
      kind: 'para',
      text: 'THE PROOF OF THE CUT PROPERTY — the exchange argument, run slowly once, because the second proof is the same run with the roles swapped. Let $S \\mid V \\setminus S$ be any cut and $e$ the lightest edge crossing it; let $T$ be ANY spanning tree, and suppose for contradiction that $e \\notin T$. Add $e$ to $T$: because $T$ is a tree, one new edge closes exactly ONE cycle $C$ (7.1\u2019s unique-path property — the second route from $x$ to $y$ plus $e$ is the whole cycle). That cycle passes through both endpoints of $e$, one inside $S$ and one outside, so as $C$ winds from inside to outside and back it must cross the cut AGAIN: there is a second crossing edge $f$ on $C$, with $f \\neq e$ and $f \\in T$. Because $e$ is the lightest crossing edge and the weights are distinct, $w(f) > w(e)$ — strictly. Now the EXCHANGE: let $T\u2032 = T - f + e$. Deleting $f$ from $T$ splits it into exactly two components with $f$\u2019s endpoints separated — $f$ lies on $T$\u2019s unique path between $e$\u2019s endpoints, because that path plus $e$ IS the cycle $C$ — and re-adding $e$ bridges exactly that separation (its endpoints sit on opposite sides). So $T\u2032$ is connected, carries the same $V - 1$ edges, and is again a spanning tree. And the weight: $w(T\u2032) = w(T) - w(f) + w(e) < w(T)$ — strictly lighter. A spanning tree strictly lighter than $T$: so if $T$ was minimum, no such $f$ exists, and $e \\in T$ after all. Since $T$ was an arbitrary spanning tree, $e$ belongs to EVERY MST. $\\blacksquare$',
    },
    {
      kind: 'derivation',
      title: 'The cut property proved — the exchange argument',
      statement: 'Claim: in a connected weighted graph with pairwise-distinct weights, the lightest edge $e$ across any cut $S \\mid V \\setminus S$ belongs to every minimum spanning tree. The proof trades one tree edge for $e$ and re-weighs — the exchange argument.',
      steps: [
        {
          label: 'Suppose some tree lacks e',
          formula: 'e = xy \\notin T',
          explanation: 'Let $T$ be any spanning tree and suppose $e$, with $x \\in S$ and $y \\notin S$, is missing from it. If no tree can lack $e$, the theorem holds — so this is the case to break.',
        },
        {
          label: 'Close the one cycle',
          formula: 'C = e + \\text{the unique } x\\text{-}y\\text{ path in } T',
          explanation: 'Adding one edge to a tree closes exactly one cycle: $e$ plus the unique $x$-to-$y$ path $T$ already owns (7.1\u2019s unique paths). The cycle $C$ crosses the cut at $e$ — and it must cross back.',
        },
        {
          label: 'Find the second crossing',
          formula: 'f \\in C,\\ f \\neq e,\\ f \\text{ crosses } S \\mid V \\setminus S',
          explanation: '$C$ leaves $S$ through $e$ and returns through some other edge $f$ — a second crossing edge, and $f \\in T$, since everything on $C$ except $e$ belongs to $T$.',
        },
        {
          label: 'Weigh the two edges',
          formula: 'w(e) < w(f)',
          explanation: '$e$ is the LIGHTEST crossing edge and the weights are pairwise distinct, so the inequality is strict: $w(f) - w(e) > 0$.',
        },
        {
          label: 'Exchange',
          formula: "T' = T - f + e",
          explanation: 'Deleting $f$ splits $T$ into two components separating $f$\u2019s endpoints ($f$ lies on the $x$-$y$ path, so it separates $x$ from $y$); re-adding $e$ repairs exactly that split. So $T\u2032$ is connected with $V - 1$ edges — a spanning tree.',
        },
        {
          label: 'Re-weigh the tree',
          formula: "w(T') = w(T) - w(f) + w(e) < w(T)",
          explanation: 'The swap trades the heavier crossing edge for the lighter one, so $T\u2032$ beats $T$ — strictly, because the weights are distinct. A minimum tree cannot be beaten: contradiction.',
        },
        {
          label: 'Conclude',
          formula: 'e \\in T \\text{ for every spanning tree } T',
          explanation: 'No spanning tree can lack $e$: every tree that tried was exchangeable for a lighter one. Hence $e$ belongs to every MST — the greedy take was not a choice but a duty. $\\blacksquare$',
        },
      ],
      result: 'The lightest edge across any cut of a connected graph with distinct weights belongs to every MST — proved by exchanging any rival tree edge for it and re-weighing: the swap strictly drops the weight, so no rival tree can be minimum.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The cycle property (theorem two)',
      text: 'Let $G$ be a connected weighted graph and $C$ any cycle, with $e$ the HEAVIEST edge on $C$ (distinct weights make it unique). Then $e$ belongs to NO minimum spanning tree of $G$. Thus the heaviest cycle edge is not merely risky — it is FORBIDDEN: no minimum tree can contain it, whatever the rest of the graph does. Witnessed twice on the register, both engine-pinned: on the cycle $a$-$b$-$c$-$a$ the heaviest edge $a$-$b$ 5 is excluded; on the cycle $d$-$e$-$f$-$d$ the heaviest edge $d$-$f$ 7 is excluded. Kruskal\u2019s refusals are this theorem run once per refused edge: $a$-$b$ 5 refused on $a$-$b$-$c$-$a$, $d$-$f$ 7 on $d$-$e$-$f$-$d$, $c$-$d$ 8 on $c$-$d$-$b$-$c$, $c$-$e$ 9 on $c$-$e$-$d$-$b$-$c$ — every refusal the heaviest edge of its cycle.',
    },
    {
      kind: 'para',
      text: 'THE PROOF OF THE CYCLE PROPERTY — the same exchange run the other way. Let $C$ be any cycle and $e$ its heaviest edge; suppose for contradiction that $e \\in T$, a minimum spanning tree. Delete $e$ from $T$: a tree minus one edge splits into exactly two components — call their vertex sets $S$ and $V \\setminus S$ — and $e$\u2019s endpoints now sit on opposite sides (the cut $e$ itself defined). Now walk the REST of the cycle: $C - e$ is a path from one endpoint of $e$ to the other, and a path that starts inside $S$ and ends outside must cross the cut somewhere — some edge $f$ of $C - e$ crosses $S \\mid V \\setminus S$. Since $T - e$ holds no crossing edges at all, $f \\notin T$; and since $e$ is the heaviest edge on $C$, $w(f) < w(e)$ — strictly, the weights being distinct. EXCHANGE: $T\u2032 = T - e + f$ — $f$ repairs the split $e$ left, so $T\u2032$ is connected with $V - 1$ edges, a spanning tree — and $w(T\u2032) = w(T) - w(e) + w(f) < w(T)$: strictly lighter than a minimum. Contradiction; so no MST contains $e$. $\\blacksquare$ The two proofs are one craft displayed twice: find the rival edge, swap it in, re-weigh. The derivation box for the cut property carries the argument step by step; the level-six exercise asks for the cycle property\u2019s derivation in the same shape.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the cycle property witnessed twice on the register. Left, the cycle a-b-c-a: a-b 5 dashed red — the heaviest edge there (5 > 2 > 1) — excluded, while the tree path a-c-b (2 and 1) is bold. Right, the cycle d-e-f-d: d-f 7 dashed red — the heaviest (7 > 4 > 3) — excluded, the tree path d-e-f (3 and 4) bold. Both witnesses engine-pinned; both exclusions the cycle property at work.',
      svg: dm703F7(
        'The cycle property witnessed twice: a-b 5 heaviest on a-b-c-a and d-f 7 heaviest on d-e-f-d — both excluded from the MST',
        'Left panel: a triangle with vertices a, b, c — the edge a-b drawn dashed red labelled a-b 5, the edges a-c and b-c drawn bold green labelled a-c 2 and b-c 1, a badge reading a-b 5, heaviest on a-b-c-a, excluded. Right panel: a triangle with vertices d, e, f — the edge d-f drawn dashed red labelled d-f 7, the edges d-e and e-f bold green labelled d-e 3 and e-f 4, a badge reading d-f 7, heaviest on d-e-f-d, excluded. A strip beneath states the cycle property: the heaviest edge on any cycle belongs to no minimum spanning tree, witnessed twice on the register with 5 greater than 2 and 1, and 7 greater than 4 and 3.',
      ),
    },
    {
      kind: 'para',
      text: 'Stand back and price the craft, because the exchange argument is the standing technique of optimality proofs and this is the book\u2019s first full encounter with it. THE PATTERN: to certify a greedy choice, let a rival OPTIMUM refuse it; find the rival\u2019s edge that your choice replaces; swap; re-weigh; watch the rival get strictly worse — so the rival never existed. Both proofs this section ran exactly that shape, and the technique travels: matching theory (lesson 6.3\u2019s augmenting paths are exchanges of partners), the Huffman-code optimality the CS shelf cross-references, and a whole shelf of approximation arguments in the Algorithms book — which owns the GREEDY-ANALYZER frame this lesson only names: a greedy algorithm is safe exactly when every choice survives every exchange the optimum could propose. The two properties also explain the machines\u2019 division of labour in one line each. PRIM is the cut property run $V - 1$ times: each round\u2019s settled edge is the lightest crossing the cut tree | rest, and the theorem says that edge was a duty, not a choice. KRUSKAL is the cycle property run $E$ times: each refused edge is the heaviest on the cycle it would close, and the theorem says that refusal was forced. And one honest boundary note: NEITHER property says anything about point-to-point distance — they bound the TOTAL, both from inside (takes) and outside (refusals) — which is why the warn of section three stands. Figure F8 returns to that warn with the certificates in hand: the MST route from $a$ to $d$ traced at $2 + 1 + 6 = 9$, the naive $a$-$b$-$d$ at $5 + 6 = 11$, and the deeper witness — $c$ to $f$ costs 14 along the MST while the shortest path $c$-$e$-$f$ costs 13 — the greedy total and Dijkstra\u2019s distances are different questions, and the two certificates of this section guard only the total.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the warn, returned to with the certificates in hand: the MST route from a to d traced orange — a-c 2, c-b 1, b-d 6, cost 9 — against the naive a-b-d at 5 + 6 = 11 burning the refused a-b 5. Right, the two worlds priced apart: the MST minimizes the total 16; Dijkstra\u2019s 6.6 world owns point-to-point costs — witnessed on the register by the pair c, f: MST path 14 versus shortest path c-e-f at 13. The cut and cycle properties guard the TOTAL, never the routes.',
      svg: dm703F8(
        'The warn panel: the MST route from a to d traced at 9 against the naive 11, and the c-to-f witness separating the MST from shortest paths',
        'Left panel: the register drawn — the edges a-c, b-c and b-d traced thick orange as the MST route from a to d labelled cost two plus one plus six equals nine, the edges d-e and e-f bold green as the rest of the MST, the edge a-b dashed red as the refused naive route, the remaining edges faint. Right panel: the two worlds — MST world minimizing the total sixteen; Dijkstra world owning point-to-point costs; a to d along the MST at nine; the naive a-b-d at eleven burning a-b 5; the deeper witness c to f: MST path fourteen versus shortest path c-e-f at thirteen; a badge reads MST is not shortest paths. A strip beneath states the warn with both costs.',
      ),
    },
    /* -------------------------------------------------------------- */
    /* 5. THE UNIQUENESS THEOREM AND BORŮVKA'S DOOR                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: "The Uniqueness Theorem and Borůvka's Door" },
    {
      kind: 'para',
      text: 'The register\u2019s weights are exactly $1, 2, 3, 4, 5, 6, 7, 8, 9$ — pairwise distinct — and that hypothesis buys the strongest conclusion in the subject. THE UNIQUENESS THEOREM: a connected weighted graph with pairwise-distinct weights owns exactly ONE minimum spanning tree. The engine verified it on the register the honest way, by exhaustion: all $\\binom{9}{5} = 126$ five-edge subsets walked, 55 of them spanning trees, and exactly ONE of the 55 attains the minimum 16 — the set both algorithms found — with the runner-up weighing 18, a clean two-point gap rather than a tie. The proof is the exchange argument a third time, now pointed at two rival trees; and the level-six exercise asks for it in the derivation\u2019s full shape. THE SWAP CONTRADICTION: suppose $T_1 \\neq T_2$ are both minimum. Look at the SYMMETRIC DIFFERENCE — the edges in one tree but not the other — and let $e$ be its LIGHTEST edge, say $e \\in T_1$ with $e \\notin T_2$. Add $e$ to $T_2$: one edge into a tree closes exactly one cycle $C$, and $C$ cannot lie wholly inside $T_1$ (a tree has no cycles), so $C$ carries some edge $f \\notin T_1$ — that is, $f \\in T_2$ with $f \\notin T_1$, so $f$ is in the symmetric difference too, and $f \\neq e$. Weigh: $e$ was the LIGHTEST edge of that difference, so $w(e) < w(f)$ — strictly, because the weights are pairwise distinct. Exchange inside $T_2$: $f$ lies on $T_2$\u2019s unique path between $e$\u2019s endpoints, so $T_2 - f + e$ is again a spanning tree, and it weighs $w(T_2) - w(f) + w(e) < w(T_2)$ — strictly lighter than a minimum. Contradiction; no second MST exists. $\\blacksquare$',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The uniqueness theorem (distinct weights)',
      text: 'A connected weighted graph whose edge weights are PAIRWISE DISTINCT owns exactly one minimum spanning tree. Thus any two correct algorithms must agree edge for edge — there is only one minimum to find — which is why Kruskal\u2019s run, Prim\u2019s run from any seed, and the engine\u2019s brute-force audit all hand over the same five edges on the register: $\\{b\\text{-}c\\ 1, a\\text{-}c\\ 2, d\\text{-}e\\ 3, e\\text{-}f\\ 4, b\\text{-}d\\ 6\\}$, total 16. The proof is the swap contradiction: two different minimum trees would differ on a lightest edge $e$, and exchanging $e$ into the rival would drop that rival strictly below minimum — impossible when no two weights tie.',
    },
    {
      kind: 'derivation',
      title: 'The uniqueness theorem proved — the swap contradiction',
      statement: 'Claim: if every edge weight of a connected graph is distinct, the minimum spanning tree is unique. The proof lets two different minimum trees exist and exchanges their lightest difference — the swap the equal-weights world will refuse.',
      steps: [
        {
          label: 'Set up two rivals',
          formula: 'T_1 \\neq T_2, \\quad w(T_1) = w(T_2) = \\text{minimum}',
          explanation: 'Suppose two DIFFERENT minimum spanning trees exist. They cannot share every edge, so the symmetric difference — edges in exactly one of the two — is nonempty.',
        },
        {
          label: 'Take the lightest difference',
          formula: 'e = \\text{lightest edge in } (T_1 \\setminus T_2) \\cup (T_2 \\setminus T_1)',
          explanation: 'Name the lightest edge on which the rivals differ, say $e \\in T_1$ with $e \\notin T_2$. Distinct weights make this choice unambiguous.',
        },
        {
          label: 'Close a cycle in the rival',
          formula: 'T_2 + e \\text{ closes exactly one cycle } C',
          explanation: 'One new edge into a tree closes exactly one cycle (7.1\u2019s unique paths). $C$ uses $e$ plus $T_2$\u2019s unique path between $e$\u2019s endpoints.',
        },
        {
          label: 'Find the exchange partner',
          formula: 'f \\in C,\\ f \\notin T_1',
          explanation: 'If every edge of $C$ lay in $T_1$, the tree $T_1$ would contain a cycle — impossible. So some $f$ on $C$ is outside $T_1$, hence $f \\in T_2 \\setminus T_1$: a difference edge, $f \\neq e$.',
        },
        {
          label: 'Weigh the pair',
          formula: 'w(e) < w(f)',
          explanation: '$e$ was the LIGHTEST edge of the symmetric difference, $f$ lives in that difference, and the weights are distinct — the inequality is strict.',
        },
        {
          label: 'Exchange inside T2',
          formula: "T_2' = T_2 - f + e",
          explanation: '$f$ lies on $T_2$\u2019s path between $e$\u2019s endpoints, so deleting $f$ separates them and re-adding $e$ repairs the split: $T_2\u2032$ is a spanning tree.',
        },
        {
          label: 'Re-weigh and contradict',
          formula: "w(T_2') = w(T_2) - w(f) + w(e) < w(T_2)",
          explanation: 'Strictly lighter than a minimum — impossible. So the rivals never differed: $T_1 = T_2$, and the MST is unique. $\\blacksquare$',
        },
      ],
      result: 'Distinct weights force a unique MST: two different minimum trees would differ on a lightest edge $e$, and swapping $e$ into the rival tree would drop it strictly below minimum — so no rival exists. The equal-weights corollary: with ties, the same swap only breaks even ($w(e) = w(f)$), and multiple minima become possible.',
    },
    {
      kind: 'para',
      text: 'Now the honest other half of the theorem, because the hypothesis is doing real work and the exam prices exactly where it fails. TIES are what uniqueness needs to lose. The smallest witness: the triangle $K_3$ with ALL THREE weights equal to 1 — the all-ones triangle. Any two of the three edges span all three vertices at total weight 2, and there are three ways to choose two edges from three, so the triangle owns THREE minimum spanning trees at once, all weighing 2, none unique. Run the proof at this witness and watch it stall honestly: the lightest difference edge $e$ and the exchange partner $f$ both weigh 1 — the strict step $w(e) < w(f)$ fails, the swap only breaks even, no contradiction — and a level swap is exactly how the three trees turn into one another (drop one edge, add another of the same weight, still spanning, still 2). What SURVIVES with ties: every correct algorithm still lands on the minimum WEIGHT — Kruskal on the all-ones triangle takes any two edges, Prim from any vertex takes two, the outputs can differ while the totals never do; the uniqueness theorem\u2019s conclusion weakens from "a unique tree" to "a unique weight, possibly with several attainers". That is why the register was engineered with weights 1..9 all distinct: on it, the MST is a single mathematical OBJECT, pinned, exhaustively verified, and owned by every correct machine at once.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The equal-weights witness — three MSTs on one triangle',
      text: 'THE ALL-ONES TRIANGLE: $K_3$ with every weight 1. Every spanning tree is two of the three edges, total 2 — and there are three such trees (one per REFUSED edge), so three minimum spanning trees coexist. Thus distinct weights are not decoration: they are the hypothesis that pins the MST to a single object. With ties, uniqueness fails but the MINIMUM WEIGHT survives — every correct algorithm still totals 2 on the triangle — so the honest statement is: distinct weights give a unique tree; equal weights give (at least) a unique weight with possibly several trees attaining it. The engine\u2019s register (1..9, all distinct) is the world where everything pins.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: "Borůvka 1926 — the subject's birth certificate, Czechoslovakia's power grid",
      text: 'The MST question was asked — and completely answered — in 1926, in Czechoslovakia, for an electrical grid. Otakar Borůvka, working in Brno, modelled the electrification of Moravia: given the towns and the cable costs, wire every town as cheaply as possible. His 1926 paper gave the first MST algorithm, now called BORŮVKA\u2019S: every component, all in parallel, takes its own lightest crossing edge; merge everything at once; repeat — $O(E \\log V)$, a method this lesson names as a door and does not re-teach. The lineage then runs through Prague again: Vojtěch Jarník stated Prim\u2019s grow-from-a-vertex in 1930, and the method is sometimes called the Jarník–Prim or DJP algorithm after Jarník, Prim (1957) and Dijkstra (1959), who each rediscovered it. Kruskal\u2019s sort-and-refuse arrived in 1956 at Bell Laboratories, in a paper on spanning trees and the travelling salesman problem. The modern renaissance — network design, clustering, approximation — is the CS census below; the history\u2019s lesson is that the MST is one of the oldest optimization problems ever solved, and it was born from a power grid, not a textbook.',
    },
    {
      kind: 'para',
      text: 'Place the result on the book\u2019s map, per the positioning contract. OPERATIONS RESEARCH owns Prim and Kruskal formally — the master plan\u2019s joint ownership, cross-referenced both ways — because the MST is the doorstep of that book\u2019s network world: the cheapest-connected-layout question generalizes into the flows (max-flow, min-cut), the assignments and the scheduling that the OR chapters build. This lesson\u2019s duty is the doorstep itself, taught honestly and handed over: the greedy machines, the two certificates, the uniqueness — and the OR chapter owns the house behind the door. The CS census of what the MST does for a living is Table 3; every row is a world where the cheapest skeleton IS the deliverable, not the warm-up.',
    },
    {
      kind: 'table',
      caption: 'The CS census — what the MST does for a living. Each row is a world that models itself as a weighted graph and asks the skeleton question; every row is a standing customer of the two greedy machines this lesson certified.',
      head: ['the world', 'vertices are …', 'edges are …', 'what the MST does'],
      rows: [
        ['clustering', 'data points', 'distances, dissimilarities', 'single-linkage clusters: delete the k − 1 heaviest MST edges and the surviving components are the k clusters'],
        ['network design', 'junctions, cities, routers', 'cable, pipe, link costs', 'the cheapest connected layout — Borůvka\u2019s own 1926 register, Moravia\u2019s power grid'],
        ['approximation algorithms', 'cities (the TSP)', 'travel distances', 'the doubled MST yields the classic 2-approximation for the metric travelling salesman problem'],
        ['image segmentation', 'pixels', 'dissimilarities', 'region growing on a spanning forest — the MST pruned by similarity cuts'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'Spanning trees are a heavyweight on the GATE CS register, and the register\u2019s favourite costume is the small-run: a six-vertex weighted graph, a run of Kruskal or Prim asked to the verdict, and the distractors imported from the wrong census. The six moves the exam makes, in order of frequency: (1) THE RUN — produce the sorted list, the takes, the refusals with their cycles, and the total; (2) THE SETTLING ORDER — Prim\u2019s sequence of keys and parent edges; (3) THE CENSUS — the union-find arithmetic of makes, unions and refusals; (4) THE PROPERTIES — cut and cycle verdicts on named edges of a named cut or cycle; (5) THE UNIQUENESS — what distinct weights buy; (6) THE WARN — the MST path cost against the shortest-path question. Every one of the six is answered by a box in this lesson, and every distractor on the register is imported from a neighboring box: the five-lightest-edges trap (a cycle-closer posing as a tree), the alphabetical settling order (Prim\u2019s frontier is not a dictionary), the total-weights confusion (the MST minimizes the skeleton, not the routes). The callout below prices all six costumes with the engine\u2019s own numbers.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The six costumes, every number engine-pinned',
      text: '(1) THE RUN: Kruskal on the register takes b-c 1, a-c 2, d-e 3, e-f 4, b-d 6 — total $1 + 2 + 3 + 4 + 6 = 16$, exactly $V - 1 = 5$ edges. Distractors: 15 (the five LIGHTEST edges — but a-b 5 closes the cycle a-b-c-a, so that set is not a tree); 21 (16 + 5, re-admitting the refused a-b 5); 45 (the sum of all nine weights — the graph, not a tree). (2) THE SETTLING: Prim from a settles a(0), c(2), b(1), d(6), e(3), f(4) — the traps are the alphabetical a, b, c, d, e, f and the key-SORTED a(0), b(1), c(2), e(3), f(4), d(6): keys are dynamic, d settles at 6 before e settles at 3. (3) THE CENSUS: 6 makes, 5 unions, 4 refused finds — the refusals a-b 5, d-f 7, c-d 8, c-e 9; a sixth union is impossible on six vertices (V − 1 = 5 is all a tree needs). (4) THE PROPERTIES: the cut {a} | rest crosses at a-b 5 and a-c 2 — the lightest, a-c 2, is in EVERY MST; a-b 5 is the heaviest on a-b-c-a and d-f 7 the heaviest on d-e-f-d — in NO MST. (5) THE UNIQUENESS: weights 1..9 all distinct ⟹ exactly one MST, total 16; the all-ones triangle is the witness that ties break it. (6) THE WARN: a to d along the MST path a-c-b-d costs $2 + 1 + 6 = 9$ — and the point-to-point question is Dijkstra\u2019s 6.6 world, priced on this register by c to f: MST path 14, shortest path c-e-f 13.',
    },
    {
      kind: 'para',
      text: 'Name the chapter arc, because the placement question is the exam\u2019s quiet favourite and this lesson closes the chapter\u2019s argument. Lesson 7.1 defined the tree — connected and acyclic, $E = V - 1$, four equivalent readings — and counted the labelled ones, cashing Cayley at 3 and 16. Lesson 7.2 walked the trees — preorder, inorder, postorder — and put them to work: expression trees, decision trees, the binary search tree, the prefix codes. This lesson priced them: the spanning tree as the cheapest skeleton, Kruskal\u2019s sort-and-refuse and Prim\u2019s grow-from-a-vertex, the cut and cycle properties as the shared certificate, the uniqueness theorem for distinct weights, and the warn that separates the greedy total from Dijkstra\u2019s distances. The arc\u2019s shape is worth one sentence: chapter 6 asked what a graph IS, chapter 7 asked what the acyclic ones DO, and the answer ran from definitions through traversals to prices. What follows is chapter 8 — Boolean algebra, the book\u2019s closing arc: logic as algebra, the gates behind every circuit this book\u2019s CS shelf has ever wired, and the last doorstep of the discrete viewpoint. The exercises below walk the whole ladder, from reading the register cold to proving the two theorems this section boxed.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 0, 3, 4]                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the machines and their certificates, censused',
      items: [
        {
          q: 'Kruskal runs on the pinned register. Which five edges does it take, and what does the minimum tree weigh?',
          options: [
            'b-c 1, a-c 2, d-e 3, e-f 4, b-d 6 — total weight 16',
            'a-b 5, b-c 1, a-c 2, d-e 3, e-f 4 — total weight 15',
            'b-c 1, a-c 2, d-e 3, e-f 4, d-f 7 — total weight 17',
            'b-c 1, a-c 2, c-d 8, d-e 3, e-f 4 — total weight 18',
            'a-c 2, b-d 6, d-e 3, d-f 7, e-f 4 — total weight 22',
          ],
          answer: 0,
          explain: 'The engine pinned the run cold: Kruskal sorts the nine edges lightest-first, takes b-c 1, a-c 2, d-e 3 and e-f 4, then REFUSES a-b 5 — it would close the cycle a-b-c-a through the already-taken a-c 2 and b-c 1 — and takes b-d 6 as the fifth and final edge: five edges, total 1 + 2 + 3 + 4 + 6 = 16 = V − 1, option (a). Option (b) takes a-b 5, the exact edge the cycle a-b-c-a excludes — that set is not a tree at all, since a, b and c would carry a cycle. Option (c) swaps in d-f 7, refused on the cycle d-e-f-d as its heaviest edge. Option (d) imports c-d 8, refused on c-d-b-c. Option (e) drops b-c 1 — the lightest edge in the whole graph — and burns both d-f 7 and its rival; the handshake of the greedy never does that.',
        },
        {
          q: "Prim grows from vertex a. In which order do the vertices settle, with their keys at the moment of settling?",
          options: [
            'a(0), b(1), c(2), d(6), e(3), f(4) — alphabetical order',
            'a(0), c(2), b(1), d(6), e(3), f(4) — the frontier census of the register',
            'a(0), c(2), b(1), e(3), f(4), d(6) — settled by final key value',
            'a(0), c(2), d(8), e(9), b(1), f(7) — first cut edge found each round',
            'a(0), b(5), c(2), d(6), e(3), f(4) — keys as first seen from the seed',
          ],
          answer: 1,
          explain: 'Round by round: from a the frontier reads c 2 (via a-c) and b 5 (via a-b), so c settles first at key 2; b\u2019s key then improves 5 → 1 via b-c, so b settles at 1; the frontier now reads d 8 (via c-d) improved to 6 (via b-d) beside e 9 (via c-e), so d settles at 6; only now does e\u2019s key drop 9 → 3 via d-e, so e settles at 3; f finally settles at 4 via e-f: option (b), the engine-pinned order a(0), c(2), b(1), d(6), e(3), f(4). Option (a) is the alphabetical trap. Option (c) sorts by FINAL key — but keys are dynamic: e\u2019s key is 9 until d settles, then drops to 3, so d goes first. Option (d) settles vertices in the order their edges were first seen, ignoring improvements. Option (e) freezes every key at its first value — b\u2019s 5 never improving to 1 is exactly the mistake the relax step exists to prevent.',
        },
        {
          q: 'Kruskal refuses the edge a-b 5. Which cycle does the refusal price, and why is a-b the excluded edge?',
          options: [
            'a-b-c-a — a-b 5 is the heaviest edge on that cycle, and the cycle property excludes it from every MST',
            'a-b-d-c-a — the four-edge route through d, so the refusal prices c-d 8 as excluded',
            'a-c-d-b-a — the cycle the other way round, so a-c 2 is the excluded edge',
            'no cycle at all — a-b is refused only because five edges had already been taken',
            'a-b-c-a — but with b-c 1 the excluded edge, since 1 is the lightest weight present',
          ],
          answer: 0,
          explain: 'When a-b 5 comes up in the sorted list, b-c 1 and a-c 2 are already taken, so a and b sit in one component — taking a-b would close the cycle a-b-c-a through the tree path a-c-b. On that cycle a-b 5 is the heaviest edge (5 > 2 > 1), so the cycle property puts it in no MST: option (a). Option (b) invents a four-edge cycle and prices the wrong edge — c-d 8 is refused on c-d-b-c, its own cycle. Option (c) names a genuine cycle of the register but the wrong exclusion: a-c 2 is the LIGHTEST crossing edge of the cut {a} | rest, and the cut property puts it in every MST. Option (d) is factually wrong — a-b is the FIFTH edge of the sorted list with only four taken; the refusal is a cycle verdict, not a quota. Option (e) names the right cycle but excludes its lightest edge — the exact inversion of the property.',
        },
        {
          q: "The union-find census of Kruskal's run on the register — makes, unions and refused finds — reads:",
          options: [
            '6 makes, 4 unions, 5 refused edges — the census balances at 5 + 4 = 9',
            '5 makes, 5 unions, 4 refused edges — one make per taken edge',
            '9 makes, 5 unions, 4 refused edges — one make per edge of the graph',
            '6 makes, 5 unions, 4 refused edges — the refusals a-b, d-f, c-d and c-e',
            '6 makes, 6 unions, 3 refused edges — the sixth union fuses the last camps',
          ],
          answer: 3,
          explain: 'Union-find opens one singleton set per vertex — six makes, one for each of a, b, c, d, e, f — then merges once per taken edge: b∪c, a∪c, d∪e, f∪(d,e) and finally (a,b,c)∪(d,e,f) — five unions — while four finds report "same set already": a-b 5, d-f 7, c-d 8 and c-e 9: option (d). Option (a) swaps the union and refusal counts: a spanning tree on six vertices needs exactly V − 1 = 5 unions, not 4, and only four edges are refused, not five. Option (b) forgets that every VERTEX is made — six, not five. Option (c) makes one set per EDGE, confusing the census with the nine-edge count. Option (e) would union six times — impossible: after five unions there is only one set left, and a sixth merge would have nothing to fuse.',
        },
        {
          q: 'The MST of the register is built. What does it cost to travel from a to d along the MST, and what does that number mean?',
          options: [
            '5 — the direct edge a-b, because the MST always uses the direct edge',
            '11 — the route a-b-d at 5 + 6, the honest tree route',
            '16 — the whole tree\u2019s weight, since travelling costs the skeleton',
            '9 — the MST route a-c-b-d at 2 + 1 + 6: the MST minimizes total edge weight, not point-to-point distance',
            '6 — the single edge b-d, the last edge the tree took',
          ],
          answer: 4,
          explain: 'Inside the MST {b-c 1, a-c 2, d-e 3, e-f 4, b-d 6} there is exactly ONE path between any two vertices — the unique-path property — and the a-to-d path runs a-c (2), c-b (1), b-d (6), costing 2 + 1 + 6 = 9: option (e), the engine-pinned warn register. Option (a): there is no a-d edge in the register at all, and a-b 5 is not in the tree — it is the refused heaviest edge of the cycle a-b-c-a. Option (b) prices the NAIVE route a-b-d at 5 + 6 = 11, burning exactly that refused edge. Option (c) quotes the tree\u2019s TOTAL weight 16 = 1 + 2 + 3 + 4 + 6 — the quantity the MST actually minimizes — and conflates it with a travel cost. Option (d) names only the last edge of the route, not the route. The deeper point: the MST minimizes the skeleton\u2019s total, never the point-to-point distance — from c to f the MST path costs 14 while the shortest path c-e-f costs 13, Dijkstra\u2019s 6.6 business.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The spanning-tree law',
      latex: 'G \\text{ connected} \\implies \\text{every spanning tree carries } V - 1 \\text{ edges}',
      note: 'A spanning tree is a subgraph that is a tree and touches every vertex; on the six-vertex register every spanning tree carries exactly 6 \u2212 1 = 5 edges — the tree law E = V \u2212 1 of 7.1 inherited by every spanning substructure. The constructive proof that one EXISTS: break cycles until none remain (each break keeps connectivity), and the edge count falls to V \u2212 1 exactly.',
    },
    {
      kind: 'formula',
      name: 'The cut property (the exchange argument)',
      latex: 'e \\text{ the lightest across a cut} \\implies e \\text{ belongs to every MST}',
      note: 'For every cut of the graph, the lightest crossing edge is in every minimum spanning tree (with distinct weights): if an MST T refused e, adding e closes a cycle crossing the cut twice; the other crossing edge is heavier — swap it for e and the total FALLS, contradicting T minimal. On the register: the cut {a} | rest crosses at a-b 5 and a-c 2 — a-c 2 must be in the MST, and is.',
    },
    {
      kind: 'formula',
      name: 'The cycle property',
      latex: 'e \\text{ the heaviest on a cycle} \\implies e \\text{ belongs to no MST}',
      note: 'The mirror law: if an MST T carried e, deleting e splits T into two pieces; the cycle’s other route between e’s endpoints offers a crossing edge — every other cycle edge is lighter, so swapping e for it LOWERS the total, contradiction. On the register: a-b 5 is the heaviest on a-b-c-a — excluded; d-f 7 the heaviest on d-e-f-d — excluded. Kruskal refuses exactly these.',
    },
    {
      kind: 'formula',
      name: 'The uniqueness theorem',
      latex: '\\text{all weights distinct} \\implies \\text{the MST is unique}',
      note: 'If two different MSTs T and T\u2032 existed, take the lightest edge in one but not the other — say e in T, weight w; adding e to T\u2032 closes a cycle, and some cycle edge e\u2032 of T\u2032 is not in T; both can be argued to have weight > w (the exchange argument run twice), so swapping lowers one of the totals — contradiction with minimality. The engine verified the register exhaustively: minimum weight 16, exactly ONE spanning tree attains it.',
    },
    {
      kind: 'formula',
      name: "Cayley's spanning census",
      latex: '\\text{spanning trees of } K_n = n^{n-2} \\qquad K_3: 3,\\; K_4: 16',
      note: 'The complete graph K\u2099 owns the count n to the n minus 2 spanning trees — Cayley’s formula, its proof (Pr\u00fcfer sequences) owned by Combinatorics, named forward. The small registers cash it: K\u2083 owns 3 (the three paths), K\u2084 owns 16 — and the pinned register, a six-vertex subgraph of near-K\u2086, owns far fewer (the engine counts them), which is why spanning-tree COUNTING is its own subject while this chapter owns spanning-tree FINDING.',
    },

    /* -------------------------------------------------------------- */
    /* terms                                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'spanning tree', def: 'A subgraph that is a tree and includes every vertex of the graph. Every connected graph owns one — break cycles until none remain; connectivity survives every break. The register\u2019s spanning trees each carry exactly V \u2212 1 = 5 edges, and the MST question asks which of them is lightest.' },
        { term: 'minimum spanning tree', def: 'The spanning tree of least total edge weight. On the register: the five edges b-c 1, a-c 2, d-e 3, e-f 4, b-d 6, total 16 — found by BOTH Kruskal and Prim, and by the engine\u2019s exhaustive sweep (all 5-edge spanning trees weighed, 16 the unique minimum).' },
        { term: 'the cut property', def: 'For every cut (a partition of the vertices into two sets), the lightest edge crossing the cut belongs to every MST — distinct weights. Proof by exchange: an MST refusing it would swap heavier for lighter. The register\u2019s cut {a} | rest crosses at a-b 5 and a-c 2 — a-c 2 is in, necessarily.' },
        { term: 'the cycle property', def: 'The heaviest edge on any cycle belongs to no MST — the mirror of the cut property. Proof by exchange: an MST carrying it would swap it for a lighter cycle-mate. The register\u2019s a-b 5 on cycle a-b-c-a and d-f 7 on d-e-f-d are both refused — exactly the edges Kruskal\u2019s sort refuses.' },
        { term: "Prim's algorithm", def: 'Grow a tree from one vertex: repeatedly add the lightest edge leaving the current tree (the lightest CUT edge), settling vertices in order. The register: a(0), c(2), b(1), d(6), e(3), f(4). Complexity O(V\u00b2) with a distance matrix, O(E log V) with a heap — the Dijkstra pattern of 6.6 re-encountered, with total weight replacing distance.' },
        { term: "Kruskal's algorithm", def: 'Sort all edges by weight; take greedily; refuse any edge that closes a cycle (the union-find check). The register: five takes (b-c 1, a-c 2, d-e 3, e-f 4, b-d 6), four refusals (a-b 5, d-f 7, c-d 8, c-e 9). Complexity O(E log E) — sort-dominated; the refusal ledger IS the cycle property running live.' },
        { term: 'union-find', def: 'The disjoint-set structure that answers are-these-in-the-same-component in near-constant time: each set a rooted tree, FIND with path compression (flatten as you climb), UNION by rank. Kruskal\u2019s census on the register: 6 MAKEs, 5 UNIONs, 4 refused FINDs. Data Structures owns the inverse-Ackermann analysis (the 8.4 lesson of the CS shelf).' },
        { term: 'the exchange argument', def: 'The standing craft behind both properties: take an alleged optimal solution missing the edge e the theorem wants; add e, which closes a structure (a cycle); remove a heavier rival from that structure; the total fell — contradiction with optimality. Thus greedy choices are FORCED, not merely permitted — the engine of every proof in the chapter.' },
        { term: "Bor\u016fvka's algorithm", def: 'The 1926 pioneer: every vertex takes its lightest incident edge simultaneously (a forest of fragments), then fragments merge, repeat. Czechoslovakia\u2019s electrical power grid was the first application — the oldest MST algorithm, predating Prim (1957) and Kruskal (1956) by decades, and the ancestor of modern parallel MST methods.' },
        { term: 'the uniqueness theorem', def: 'When all edge weights are distinct, the MST is unique. Two different MSTs would differ on a lightest disputed edge; the exchange argument swaps it into the other tree at strictly lower cost — contradiction. With TIES, multiple MSTs coexist (a small equal-weight witness named in the lesson); distinctness is the register\u2019s design.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — the 15-question pinned ladder                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Spanning Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the definition of a spanning tree, then verify on the pinned register that every spanning tree carries exactly 5 edges — and name the law that forces the count.',
            solution: [
              'Recall the definition: a spanning tree of G is a subgraph that is a tree (connected, acyclic) and includes every vertex of G.',
              'Take the register: 6 vertices — so any spanning tree, being a tree on 6 vertices, carries V \u2212 1 = 6 \u2212 1 = 5 edges (the tree law of 7.1).',
              'Check the census both ways: fewer than 5 edges cannot connect 6 vertices (a forest with k components on n vertices carries n \u2212 k edges; connected means k = 1); more than 5 edges on 6 vertices must close a cycle.',
              'Conclude: exactly 5 — the count is forced before any weights are even read.',
            ],
            answer: 'A spanning tree is a connected acyclic subgraph touching every vertex; on the 6-vertex register every spanning tree carries exactly V \u2212 1 = 5 edges — connectivity forbids fewer, acyclicity forbids more.',
          },
          {
            q: 'Read the register\u2019s MST off the ledger: list the five taken edges with their weights, give the total, and audit that the count is V \u2212 1.',
            solution: [
              'Read the takes from Kruskal\u2019s sorted ledger: b-c at 1, a-c at 2, d-e at 3, e-f at 4, b-d at 6.',
              'Sum them: 1 + 2 + 3 + 4 + 6 = 16 — the minimum total.',
              'Audit the shape: 6 vertices, 5 edges — V \u2212 1 exactly, the tree law holding on the shipped answer.',
              'Name the refusals for contrast: a-b 5, d-f 7, c-d 8, c-e 9 — each refused the moment its cycle would close.',
            ],
            answer: 'The MST is {b-c 1, a-c 2, d-e 3, e-f 4, b-d 6}, total 1 + 2 + 3 + 4 + 6 = 16 — five edges on six vertices, V \u2212 1 audited.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Run Kruskal\u2019s algorithm on the register step by step: write the sorted edge list, mark each take and each refusal, and price every refusal by the cycle that closes it.',
            solution: [
              'Sort all nine edges: b-c 1, a-c 2, d-e 3, e-f 4, a-b 5, b-d 6, d-f 7, c-d 8, c-e 9.',
              'Walk the list: take b-c 1 (components {b,c}); take a-c 2 (joins a — {a,b,c}); take d-e 3 ({d,e}); take e-f 4 ({d,e,f}).',
              'Refuse a-b 5: a and b already share the component {a,b,c} — the cycle a-b-c-a would close; take b-d 6 — the two components merge into all six; STOP at V \u2212 1 = 5 edges.',
              'Price the remaining refusals: d-f 7 (cycle d-e-f-d), c-d 8 (cycle c-d-b-c), c-e 9 (cycle c-e-d-b-c) — the union-find census: 6 makes, 5 unions, 4 refusals.',
            ],
            answer: 'Kruskal takes b-c 1, a-c 2, d-e 3, e-f 4, b-d 6 and refuses a-b 5 (cycle a-b-c-a), d-f 7 (d-e-f-d), c-d 8 (c-d-b-c), c-e 9 (c-e-d-b-c) — total 16, five edges exactly.',
          },
          {
            q: 'Run Prim\u2019s algorithm from a on the register: give the settling order with each vertex\u2019s cost, the edge taken each round, and verify the final edge set equals Kruskal\u2019s.',
            solution: [
              'Start at a: cost 0. The frontier (cut edges leaving {a}) offers a-b 5 and a-c 2 — take the LIGHTER: a-c 2, settle c(2).',
              'From {a,c}: the frontier offers a-b 5, b-c 1, c-d 8, c-e 9 — the lightest is b-c 1, settle b(1).',
              'From {a,b,c}: the frontier offers b-d 6, c-d 8, c-e 9 — take b-d 6, settle d(6).',
              'From {a,b,c,d}: the frontier offers d-e 3, d-f 7, c-e 9 — take d-e 3, settle e(3); then e-f 4 beats d-f 7, settle f(4). Done: total 0 + 2 + 1 + 6 + 3 + 4 = 16.',
              'Compare: the edge set {a-c, b-c, b-d, d-e, e-f} is EXACTLY Kruskal\u2019s — the agreement theorem witnessed: both machines compute THE minimum.',
            ],
            answer: 'Prim settles a(0), c(2), b(1), d(6), e(3), f(4), taking a-c 2, b-c 1, b-d 6, d-e 3, e-f 4 — total 16, the identical edge set Kruskal found: the MST is algorithm-independent.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'KRUSKAL ON A NEW REGISTER. The hub graph: R joined to P, Q, S, T by edges P-R 1, Q-R 2, R-T 3, Q-S 4, plus the ring edges P-Q 8, S-T 9, R-S 5. Run Kruskal, give the four takes and the total, and verify every spanning tree of this register carries 4 edges.',
            solution: [
              'Sort the seven edges: P-R 1, Q-R 2, R-T 3, Q-S 4, R-S 5, P-Q 8, S-T 9.',
              'Walk them: take P-R 1; take Q-R 2 (joins P,Q,R); take R-T 3 (T in); take Q-S 4 (S in — all five vertices joined at 4 edges = V \u2212 1, STOP).',
              'Refuse the rest: R-S 5 (cycle R-Q-S-R), P-Q 8 (cycle P-Q-R-P), S-T 9 (cycle S-Q-R-T-S) — each refusal priced by its ring.',
              'Total the takes: 1 + 2 + 3 + 4 = 10; and audit the shape: 5 vertices, 4 edges — V − 1 exactly, the tree law holding on the new register too.',
            ],
            answer: 'Kruskal takes P-R 1, Q-R 2, R-T 3, Q-S 4 — total 1 + 2 + 3 + 4 = 10 — refusing R-S 5, P-Q 8, S-T 9, each priced by its cycle; 5 vertices, V \u2212 1 = 4 edges exactly.',
            figures: [
              {
                caption: 'Kruskal on the hub register P, Q, R, S, T: the four takes drawn bold (P-R 1, Q-R 2, R-T 3, Q-S 4), the three ring refusals dashed with their closing cycles priced — four takes, total 10, V \u2212 1 = 4 edges.',
                svg: dm703S1(),
              },
            ],
          },
          {
            q: 'THE CUT-PROPERTY CHECK. On the register, cut {a, b, c} from {d, e, f}: list the crossing edges, identify the lightest, and confirm it is in the MST — then name the edge the CYCLE property excludes on the cycle d-e-f-d.',
            solution: [
              'List the crossing edges — every edge with one endpoint in {a, b, c} and one in {d, e, f}: b-d 6, c-d 8, c-e 9.',
              'Identify the lightest crossing edge: b-d 6 — and the cut property says it belongs to every MST; check: b-d 6 IS in the register\u2019s MST {b-c, a-c, d-e, e-f, b-d}.',
              'Run the cycle property on d-e-f-d: the edges are d-e 3, e-f 4, d-f 7 — the heaviest is d-f 7, and it belongs to NO MST: it is exactly one of Kruskal\u2019s four refusals.',
              'Read the two laws together: the lightest ACROSS a cut is forced in; the heaviest ON a cycle is forced out — Kruskal\u2019s ledger executes both, edge by edge.',
            ],
            answer: 'The cut {a, b, c} | {d, e, f} crosses at b-d 6, c-d 8, c-e 9; the lightest b-d 6 is in the MST (the cut property); on d-e-f-d the heaviest d-f 7 is excluded (the cycle property) — the two laws Kruskal runs live.',
            figures: [
              {
                caption: 'The cut-property check walked: the cut {a, b, c} against {d, e, f} drawn as a dashed enclosure, the crossing edges b-d 6 (bold, in the MST), c-d 8 and c-e 9 (dashed, refused) — the lightest crossing edge is forced in.',
                svg: dm703S2(),
              },
            ],
          },
          {
            q: 'Every spanning tree of the register carries 5 edges; count how many 5-edge subsets the nine edges offer (C(9, 5)), and explain why only some of them are spanning trees — then verify the engine\u2019s exhaustive claim: exactly ONE attains weight 16.',
            solution: [
              'Count the candidates: choosing 5 of 9 edges gives C(9, 5) = 126 subsets.',
              'Filter by the tree law: a 5-edge subset on 6 vertices is a spanning tree exactly when it is connected (equivalently acyclic) — subsets containing a cycle, or stranded components, fail; the engine\u2019s sweep keeps only these.',
              'Weigh the survivors: the engine\u2019s exhaustive census reports the minimum is 16 and EXACTLY ONE spanning tree attains it — the uniqueness theorem (distinct weights 1..9) verified by brute force.',
              'Conclude the two-tier census: 126 subsets \u2192 the spanning trees among them \u2192 the unique lightest one; counting them ALL is Combinatorics\u2019 business (Cayley\u2019s world), finding the lightest is this lesson\u2019s.',
            ],
            answer: 'C(9, 5) = 126 candidate subsets; the connected acyclic ones are spanning trees; the engine\u2019s sweep verifies the minimum weight 16 is attained by exactly ONE of them — the uniqueness theorem, brute-forced.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'GATE-style. A graph has 7 vertices and 15 edges, all weights distinct. Any spanning tree carries how many edges, and how many edges does Kruskal REFUSE before finishing? Price one refusal from first principles.',
            solution: [
              'Fix the shape: 7 vertices \u2192 every spanning tree carries V \u2212 1 = 6 edges.',
              'Count the refusals: Kruskal takes 6 and refuses 15 \u2212 6 = 9 — every non-taken edge is a refusal (the sort visits all 15).',
              'Price a refusal from first principles: when the sort reaches a refused edge e = uv, u and v already lie in the same tree-component; taking e would close the u-to-v tree path plus e into a CYCLE — and by the cycle property the heaviest edge on that cycle is exactly what the greedy sort has been avoiding all along.',
              'State the exam\u2019s honest note: with distinct weights the refusal is permanent — no later edge can ever rehabilitate e, because e\u2019s cycle only grows heavier.',
            ],
            answer: 'Every spanning tree carries 7 \u2212 1 = 6 edges; Kruskal takes 6 and refuses 15 \u2212 6 = 9, each refusal closing a cycle with the current forest — the cycle property priced at the moment of refusal.',
          },
          {
            q: 'GATE-style. On the register, Dijkstra from a would settle d at distance 9 (via a-c-b-d) — while Prim from a settles d at cost 6. Explain exactly what each number measures, why both are correct, and why confusing them is the classic exam trap.',
            solution: [
              'Fix Dijkstra\u2019s business: it minimizes the PATH total from the source — a to d along a-c (2), c-b (1), b-d (6) sums to 2 + 1 + 6 = 9; that is the shortest a-to-d distance (the direct-ish a-b 5 + b-d 6 = 11 loses).',
              'Fix Prim\u2019s business: it minimizes the TOTAL WEIGHT OF THE WHOLE TREE — the single edge b-d 6 is what the growing tree pays to ABSORB d, regardless of how far d sits from the start.',
              'Reconcile: both numbers are correct — they answer different questions; the MST\u2019s total is 16, and it is NOT a shortest-path tree from a (the c-to-f MST path costs 14 while c-e-f costs 13).',
              'Name the trap: the MST connects everyone as cheaply as possible IN AGGREGATE; Dijkstra sells point-to-point tickets; the GATE register prices the confusion with exactly this pair of numbers.',
            ],
            answer: 'Dijkstra\u2019s 9 is the least PATH total from a to d (a-c 2, c-b 1, b-d 6); Prim\u2019s 6 is the single tree edge that absorbs d into the growing MST — different questions, both correct: the MST minimizes aggregate skeleton weight, never point-to-point distance.',
          },
          {
            q: 'GATE-style. The register\u2019s weights are changed so that d-e becomes 3 AND a-c becomes 3 (a tie). Explain why the uniqueness theorem no longer applies, exhibit TWO minimum spanning trees of the modified register, and state the total both attain.',
            solution: [
              'Check the hypothesis: distinct weights is what the uniqueness theorem demands — with the tie (d-e 3 = a-c 3), the theorem is silent, and multiple MSTs become possible.',
              'Build the first MST: run Kruskal with d-e before a-c in the sort: takes b-c 1, d-e 3, a-c 3, e-f 4, b-d 6 — total 1 + 3 + 3 + 4 + 6 = 17.',
              'Build the second: run Kruskal with a-c first: takes b-c 1, a-c 3, d-e 3, e-f 4, b-d 6 — total 17 again, the SAME edge set (the tie does not force a swap here since both edges fit).',
              'Exhibit the honest answer: on THIS register the two tied edges both fit the tree, so both sort orders land on the SAME edge set — the tie permits multiplicity but does not force it; a genuine two-MST register arises when the tied edges are alternatives across the same cut, and there the two totals tie while the trees differ. State the theorem\u2019s true shape: with ties, uniqueness is NOT guaranteed — neither forced nor forbidden — and the exam\u2019s instinct is exactly this distinction.',
            ],
            answer: 'With the tie the uniqueness theorem\u2019s hypothesis fails, so uniqueness is no longer guaranteed — the modified register still admits the single Kruskal MST (total 17) because the tied edges both fit, but the theorem no longer certifies it: with ties, multiplicity is possible though not forced; the exam\u2019s instinct is exactly this distinction.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Run Prim\u2019s algorithm from EVERY vertex of the register (six runs) and verify all six produce the same edge set — the agreement theorem in its strongest register form. Give each settling order.',
            solution: [
              'Fix the claim: with distinct weights the MST is unique, so every correct algorithm — and every start of Prim — must find the SAME five edges {b-c, a-c, d-e, e-f, b-d}.',
              'Run from a: a(0), c(2), b(1), d(6), e(3), f(4) — the lesson\u2019s pinned run.',
              'Run from b: b(0), c(1), a(2), d(6), e(3), f(4) — settles the cheap side first. From c: c(0), b(1), a(2), d(6), e(3), f(4). From d: d(0), e(3), f(4), b(6), c(1), a(2) — the order shuffles, the takes do not. From e: e(0), d(3), f(4), b(6), c(1), a(2). From f: f(0), e(4), d(3), b(6), c(1), a(2).',
              'Audit every run\u2019s take-set: each settles all six vertices on exactly the edges {a-c 2, b-c 1, b-d 6, d-e 3, e-f 4} — total 16 in all six orders; the settling order is a schedule, the MST is the answer.',
            ],
            answer: 'All six Prim runs — from a, b, c, d, e, f — take the identical edge set {b-c 1, a-c 2, d-e 3, e-f 4, b-d 6}, total 16, though the settling orders differ: the unique MST is start-independent, the agreement theorem\u2019s strongest form.',
          },
          {
            q: 'THE UNIQUENESS AUDIT. From the MST {b-c 1, a-c 2, d-e 3, e-f 4, b-d 6}, perform the four single-edge swaps (replace one MST edge by one refused edge keeping a spanning tree) and verify every swap RAISES the total — the uniqueness theorem witnessed edge by edge.',
            solution: [
              'Fix the swap craft: remove one MST edge — the tree splits into two components — then rejoin with one refused edge crossing that split; the result is a different spanning tree iff the rejoin crosses.',
              'Swap 1: remove b-c 1, split {a}+{c}? — audit the split: removing b-c splits {b, d, e, f} from {a, c}; the crossing refused edges are a-b 5, c-d 8, c-e 9 — cheapest rejoin 5, total rises 16 \u2212 1 + 5 = 20.',
              'Swap 2: remove a-c 2, split {a} | rest; rejoin a-b 5 — total 16 \u2212 2 + 5 = 19. Swap 3: remove d-e 3, split {a,b,c}+d? — the split {a,b,c,d}... audit: removing d-e isolates e with f — rejoin c-e 9 — total 16 \u2212 3 + 9 = 22 (d-f 7 does not cross: d and f both outside e). Swap 4: remove e-f 4 — rejoin d-f 7 — total 16 \u2212 4 + 7 = 19; remove b-d 6 — rejoin c-d 8 or a-b 5 + ... the direct rejoin: c-d 8, total 16 \u2212 6 + 8 = 18.',
              'Read the ledger: every swap raises the total (18, 19, 20, 22 — all > 16): the MST is the strict minimum, witnessed edge by edge — the engine\u2019s exhaustive verdict in prose.',
            ],
            answer: 'Every single-edge swap from the MST raises the total: remove b-c 1 rejoin a-b 5 gives 20; remove a-c 2 rejoin a-b 5 gives 19; remove d-e 3 rejoin c-e 9 gives 22; remove e-f 4 rejoin d-f 7 gives 19; remove b-d 6 rejoin c-d 8 gives 18 — 16 is the strict minimum, uniqueness witnessed.',
            figures: [
              {
                caption: 'The uniqueness audit: the MST drawn bold at total 16, with the swap ledger beside it — every single-edge swap from the five bold edges raises the total (18, 19, 20, 22), the strict minimum witnessed edge by edge.',
                svg: dm703S3(),
              },
            ],
          },
          {
            q: 'Bor\u016fvka\u2019s phase run: every vertex of the register takes its lightest incident edge SIMULTANEOUSLY. Compute the six choices, the resulting forest, then the second phase\u2019s fragment-level choices, and verify the algorithm also lands on the same MST, total 16.',
            solution: [
              'Phase 1, vertex by vertex: a\u2019s lightest is a-c 2; b\u2019s is b-c 1; c\u2019s is b-c 1; d\u2019s is d-e 3; e\u2019s is d-e 3; f\u2019s is e-f 4.',
              'Take the union of choices: {a-c, b-c, d-e, e-f} — a forest of two fragments: {a, b, c} and {d, e, f}; four edges so far, no cycles (the double choices coincide).',
              'Phase 2, fragment against fragment: the crossing edges are b-d 6, c-d 8, c-e 9 — each fragment\u2019s lightest crossing edge: the {a,b,c} fragment\u2019s best is b-d 6 (b side), and 6 < 8, 9 — take b-d 6; the fragments merge; all six vertices joined at 5 edges — STOP.',
              'Verify: the edge set {a-c 2, b-c 1, d-e 3, e-f 4, b-d 6} — total 16 — is the SAME MST; Bor\u016fvka\u2019s two phases found in parallel what Kruskal found by sort and Prim by growth: the answer is algorithm-independent, the 1926 pioneer vindicated.',
            ],
            answer: 'Bor\u016fvka\u2019s phase 1 takes {a-c 2, b-c 1, d-e 3, e-f 4} (two fragments); phase 2\u2019s fragment-best crossing edge is b-d 6 — the same five edges, total 16: the third algorithm, the same MST.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'RESEARCH. Prove the CUT PROPERTY: with all weights distinct, for every cut of the graph, the lightest edge e crossing the cut belongs to every minimum spanning tree.',
            solution: [
              'Set up the exchange: let e = uv be the lightest edge crossing the cut (S, V \u2212 S), and let T be ANY spanning tree; suppose for contradiction that e is not in T.',
              'Build the cycle: T is spanning, so it contains a u-to-v path P; P starts in S (at u) and ends outside S (at v), so some edge f of P crosses the cut; f \u2260 e since e is not in T.',
              'Make the swap: T\u2032 = T \u2212 f + e is still a spanning tree — removing f splits T into two components, and e crosses the very same cut, so e rejoins them; T\u2032 is connected with V \u2212 1 edges.',
              'Weigh it: w(e) < w(f) — e is the LIGHTEST crossing edge and f is a crossing edge, distinct from e; so w(T\u2032) = w(T) \u2212 w(f) + w(e) < w(T) — T was not minimum, contradiction.',
              'Conclude: every spanning tree — minimum or not — that refuses e can be strictly improved; thus every MST carries e. The distinctness hypothesis is exactly what makes the inequality strict; with ties the argument yields only that SOME lightest crossing edge is in (the honest weaken form).',
            ],
            answer: 'Exchange proof: a spanning tree T refusing the lightest crossing edge e contains a u-v path whose some edge f also crosses the cut; T \u2212 f + e is a spanning tree of strictly smaller weight (w(e) < w(f) by lightestness and distinctness) — so T was not minimum. Every MST carries e.',
          },
          {
            q: 'RESEARCH. Prove the UNIQUENESS THEOREM: when all edge weights are distinct, the minimum spanning tree is unique.',
            solution: [
              'Set up the supposition: suppose T\u2081 and T\u2082 are two DIFFERENT minimum spanning trees of the same graph, all weights distinct.',
              'Find the disputed edge: since T\u2081 \u2260 T\u2082, some edge e lies in T\u2081 but not T\u2082; among all such disputed edges, let e be the one of LEAST weight — say e \u2208 T\u2081 with weight w.',
              'Close the cycle in T\u2082: T\u2082 + e contains a cycle C through e; since C re-enters the cut that e\u2019s removal from T\u2081 defines, some edge f of C (f \u2260 e) crosses that cut with f \u2209 T\u2081 (else T\u2081 would carry the cycle e + f).',
              'Compare weights: f is disputed (in T\u2082, not T\u2081), so by e\u2019s minimality among disputed edges w \u2264 w(f); and since T\u2082 is minimum, T\u2082 \u2212 f + e cannot be lighter: w(e) \u2265 w(f); together w = w(f) — contradicting DISTINCT weights (they cannot be equal).',
              'Conclude: no disputed edge exists, T\u2081 = T\u2082 — the MST is unique; the engine\u2019s exhaustive sweep of the register (weight 16 attained once) is the theorem\u2019s brute-force echo, and the equal-weights world (the L4 register) shows the hypothesis honest.',
            ],
            answer: 'If two MSTs differed, the least-weight disputed edge e (in T\u2081, not T\u2082) closes a cycle in T\u2082 whose crossing mate f is also disputed; minimality of both trees forces w(e) = w(f), contradicting distinct weights — so the MST is unique.',
          },
        ] },
      ],
    },
  ],
}

export const chapter7: Chapter = {
  number: 7,
  slug: 'trees',
  title: 'Trees',
  summary:
    'The connected acyclic structure: rooted trees and their vocabulary, binary trees and their counting, tree traversals, spanning trees and minimum spanning trees (Prim and Kruskal — the greedy algorithm’s first triumph, owned jointly with Operations Research), and the applications census (search trees, decision trees, prefix codes).',
  status: 'complete',
  lessons: [lessonDm701, lessonDm702, lessonDm703],
}
