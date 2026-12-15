import type { Lesson } from '../../../src/data/library/types'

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
    parts.push(dm702Badge(cx, 306, p.verdict, dm702c.panel, p.vcolor, p.vcolor, 8.5))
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
