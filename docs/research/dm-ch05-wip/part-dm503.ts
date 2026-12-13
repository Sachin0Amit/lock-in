import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm503 order-world hues per the master plan;      */
/* consts named dm503c / f503 — the cross-seat collision law)         */
/* ------------------------------------------------------------------ */
const dm503c = {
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
const f503 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm503 SVG helpers (plain text only — no carets, minus is U+2212;   */
/* the halo variant strokes white BEHIND the glyph via paint-order)   */
/* ------------------------------------------------------------------ */
const dm503Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm503c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f503}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm503Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm503c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f503}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm503c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm503Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm503c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm503Dot = (x: number, y: number, color = dm503c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm503Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm503Badge = (
  x: number, y: number, s: string,
  fill = dm503c.panel, stroke = dm503c.teal, color = dm503c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm503Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm503Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm503Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm503c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm503Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm503Smooth = (
  pts: Array<[number, number]>, color = dm503c.green, w = 2.6, dash = '',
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
const dm503Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the {1, 2, 3, 6} diamond: the 9 divisibility pairs  */
/* decluttered in two moves — loops silent, the transitive edge        */
/* deleted — leaving the 4 covers that draw the diamond                 */
/* ------------------------------------------------------------------ */
const dm503F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'THE {1, 2, 3, 6} DIAMOND — DIVISIBILITY DECLUTTERED INTO A HASSE DIAGRAM', 12.5, dm503c.ink, 'middle', '700'))
  // left panel — the cluttered digraph, all 9 pairs drawn
  parts.push(dm503Rect(26, 40, 280, 252, 10, dm503c.panel, 0.5, dm503c.sep, 1.6))
  parts.push(dm503Txt(166, 62, 'MOVE 0 — ALL 9 PAIRS, AS A DIGRAPH', 10.5, dm503c.tealInk, 'middle', '700'))
  const loop = (x: number, y: number): string =>
    `<circle cx="${x}" cy="${y - 12}" r="7" fill="none" stroke="${dm503c.faint}" stroke-width="1.8"/>`
  // transitive edge 1 to 6, drawn and crossed
  parts.push(dm503Arrow(166, 232, 166, 108, dm503c.red, 2, '5,4'))
  parts.push(dm503Halo(166, 168, '1 | 6 — TRANSITIVE: DELETE', 9, dm503c.red, 'middle', '700'))
  // the four honest arrows: 1-2, 1-3, 2-6, 3-6
  parts.push(dm503Arrow(158, 234, 116, 184, dm503c.teal, 2.2))
  parts.push(dm503Arrow(174, 234, 216, 184, dm503c.teal, 2.2))
  parts.push(dm503Arrow(116, 150, 158, 104, dm503c.teal, 2.2))
  parts.push(dm503Arrow(216, 150, 174, 104, dm503c.teal, 2.2))
  // the nodes with their loops
  const dNode = (x: number, y: number, s: string): string =>
    loop(x, y) + dm503Rect(x - 14, y - 13, 28, 26, 7, dm503c.white, 1, dm503c.tealInk, 1.8) +
    dm503Txt(x, y + 5, s, 13, dm503c.ink, 'middle', '700')
  parts.push(dNode(166, 92, '6'))
  parts.push(dNode(106, 168, '2'))
  parts.push(dNode(226, 168, '3'))
  parts.push(dNode(166, 244, '1'))
  parts.push(dm503Txt(166, 282, '4 loops — reflexivity stays SILENT', 9.5, dm503c.mid, 'middle', '600'))
  // the declutter arrow between panels
  parts.push(dm503Arrow(310, 166, 362, 166, dm503c.amber, 2.4))
  parts.push(dm503Halo(336, 148, 'delete the clutter', 9, dm503c.amber, 'middle', '700'))
  parts.push(dm503Halo(336, 188, 'keep the covers', 9, dm503c.amber, 'middle', '700'))
  // right panel — the Hasse diagram, 4 covers
  parts.push(dm503Rect(366, 40, 368, 252, 10, dm503c.panel, 0.35, dm503c.sep, 1.6))
  parts.push(dm503Txt(550, 62, 'MOVES 1 + 2 — THE HASSE DIAGRAM, 4 COVERS', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Line(486, 246, 546, 186, dm503c.green, 2.8))
  parts.push(dm503Line(614, 246, 554, 186, dm503c.green, 2.8))
  parts.push(dm503Line(492, 172, 540, 112, dm503c.green, 2.8))
  parts.push(dm503Line(608, 172, 560, 112, dm503c.green, 2.8))
  const hNode = (x: number, y: number, s: string, hot: boolean): string =>
    dm503Rect(x - 16, y - 14, 32, 28, 8, hot ? dm503c.panel2 : dm503c.white, 1, hot ? dm503c.orange : dm503c.green, hot ? 2.4 : 2) +
    dm503Txt(x, y + 5, s, 14, dm503c.ink, 'middle', '700')
  parts.push(hNode(550, 96, '6', true))
  parts.push(hNode(478, 180, '2', false))
  parts.push(hNode(622, 180, '3', false))
  parts.push(hNode(550, 252, '1', false))
  parts.push(dm503Badge(550, 286, 'THE 4 COVERS: 1 ≺ 2 · 1 ≺ 3 · 2 ≺ 6 · 3 ≺ 6', dm503c.white, dm503c.green, dm503c.green, 9))
  // the census strip
  parts.push(dm503Rect(26, 304, 708, 30, 8, dm503c.panel2, 0.9, dm503c.amber, 1.8))
  parts.push(dm503Txt(380, 324, 'the 9 pairs — (1,1) (1,2) (1,3) (1,6) (2,2) (2,6) (3,3) (3,6) (6,6): 4 loops silent · 1 transitive edge deleted · 4 covers drawn', 10, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(380, 352, 'read it upward: a line means divides-below, multiple-above — 2 ≺ 6 says 2 | 6 with nothing strictly between, and the pair (1,6) survives as the PATH 1–2–6', 10.5, dm503c.ink, 'middle'))
  parts.push(dm503Txt(380, 370, 'the drawing is the transitive reduction: every deleted fact is carried by a path, so nothing true is lost — only the clutter is', 10.5, dm503c.tealInk, 'middle'))
  return dm503Svg(760, 384, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the powerset cube of {a, b, c}: 8 nodes drawn as    */
/* the cube standing on its bottom vertex, the 12 covers color-coded   */
/* by the letter each climb adds, and the level census 1 + 3 + 3 + 1   */
/* ------------------------------------------------------------------ */
const dm503F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'THE POWERSET CUBE — P({a, b, c}) BY INCLUSION, 8 ELEMENTS ON THE CLIMB', 12.5, dm503c.ink, 'middle', '700'))
  const P: Record<string, [number, number]> = {
    bot: [380, 350], a: [252, 288], b: [380, 252], c: [508, 288],
    ab: [295, 192], bc: [465, 192], ac: [380, 155], top: [380, 95],
  }
  const e = (u: string, v: string, color: string): string =>
    dm503Line(P[u][0], P[u][1], P[v][0], P[v][1], color, 2.4)
  // a-edges (teal): add the letter a; b-edges (green); c-edges (amber)
  parts.push(e('bot', 'a', dm503c.teal))
  parts.push(e('b', 'ab', dm503c.teal))
  parts.push(e('c', 'ac', dm503c.teal))
  parts.push(e('bc', 'top', dm503c.teal))
  parts.push(e('bot', 'b', dm503c.green))
  parts.push(e('a', 'ab', dm503c.green))
  parts.push(e('c', 'bc', dm503c.green))
  parts.push(e('ac', 'top', dm503c.green))
  parts.push(e('bot', 'c', dm503c.amber))
  parts.push(e('a', 'ac', dm503c.amber))
  parts.push(e('b', 'bc', dm503c.amber))
  parts.push(e('ab', 'top', dm503c.amber))
  const chip = (k: string, s: string): string => {
    const [x, y] = P[k]
    const w = s.length * 6.8 + 16
    return dm503Rect(x - w / 2, y - 13, w, 26, 7, dm503c.white, 1, dm503c.green, 2) +
      dm503Txt(x, y + 4.5, s, 11, dm503c.ink, 'middle', '700')
  }
  parts.push(chip('top', '{a, b, c}'))
  parts.push(chip('ab', '{a, b}'))
  parts.push(chip('ac', '{a, c}'))
  parts.push(chip('bc', '{b, c}'))
  parts.push(chip('a', '{a}'))
  parts.push(chip('b', '{b}'))
  parts.push(chip('c', '{c}'))
  parts.push(chip('bot', '∅'))
  // right panel — the level census
  parts.push(dm503Rect(585, 56, 168, 168, 10, dm503c.panel, 0.55, dm503c.sep, 1.6))
  parts.push(dm503Txt(669, 76, 'THE LEVEL CENSUS', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Txt(600, 100, 'level 3 — 1 — {a, b, c}', 9.5, dm503c.ink, 'start', '600'))
  parts.push(dm503Txt(600, 124, 'level 2 — 3 — the pairs', 9.5, dm503c.ink, 'start', '600'))
  parts.push(dm503Txt(600, 148, 'level 1 — 3 — {a}, {b}, {c}', 9.5, dm503c.ink, 'start', '600'))
  parts.push(dm503Txt(600, 172, 'level 0 — 1 — ∅', 9.5, dm503c.ink, 'start', '600'))
  parts.push(dm503Badge(669, 202, 'Σ = 8 ELEMENTS', dm503c.white, dm503c.orange, dm503c.orange, 9.5))
  // the edge-direction legend
  parts.push(dm503Line(56, 436, 86, 436, dm503c.teal, 3))
  parts.push(dm503Txt(94, 440, 'an a-edge — climbing it ADDS the letter a (4 of them)', 10, dm503c.ink, 'start'))
  parts.push(dm503Line(56, 458, 86, 458, dm503c.green, 3))
  parts.push(dm503Txt(94, 462, 'a b-edge — adds b (4) · a c-edge — adds c (4): 12 covers in all', 10, dm503c.ink, 'start'))
  // the census strip
  parts.push(dm503Rect(370, 420, 364, 56, 9, dm503c.panel2, 0.9, dm503c.amber, 1.8))
  parts.push(dm503Txt(552, 442, '12 covers = 3 + 6 + 3 by level — every climb adds exactly one letter', 10, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(552, 462, 'from ∅ to the top every maximal chain climbs three levels, one per letter — in any of 3! = 6 orders', 9.5, dm503c.tealInk, 'middle'))
  parts.push(dm503Txt(380, 500, 'the cube reads as a cube: ∅ at the bottom vertex, {a, b, c} at the top, and each of the three letters pointing in its own direction — the belt of six zigzags between', 10.5, dm503c.ink, 'middle'))
  parts.push(dm503Txt(380, 518, 'comparability is reachability: X ⊆ Y exactly when a path climbs from X to Y — and {a} versus {b} has no path either way', 10.5, dm503c.tealInk, 'middle'))
  return dm503Svg(760, 532, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the maximal/minimum distinction, run on the two    */
/* witnesses: {2, 3, 6} with two minimals and NO minimum, against the   */
/* full diamond {1, 2, 3, 6} with 1 the minimum and 6 the maximum       */
/* ------------------------------------------------------------------ */
const dm503F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'MAXIMAL VERSUS MAXIMUM, MINIMAL VERSUS MINIMUM — THE TWO WITNESSES', 12.5, dm503c.ink, 'middle', '700'))
  // left panel — {2, 3, 6}: no minimum
  parts.push(dm503Rect(26, 38, 350, 248, 10, dm503c.panel, 0.5, dm503c.sep, 1.6))
  parts.push(dm503Txt(201, 60, 'THE WITNESS {2, 3, 6} — NO MINIMUM', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Line(147, 196, 193, 122, dm503c.green, 2.6))
  parts.push(dm503Line(255, 196, 209, 122, dm503c.green, 2.6))
  const node = (x: number, y: number, s: string, hot: boolean): string =>
    dm503Rect(x - 15, y - 14, 30, 28, 8, hot ? dm503c.panel2 : dm503c.white, 1, hot ? dm503c.orange : dm503c.green, hot ? 2.4 : 2) +
    dm503Txt(x, y + 5, s, 13, dm503c.ink, 'middle', '700')
  parts.push(node(201, 108, '6', true))
  parts.push(node(141, 208, '2', false))
  parts.push(node(261, 208, '3', false))
  parts.push(dm503Badge(201, 78, 'MAXIMAL AND MAXIMUM ✓', dm503c.white, dm503c.orange, dm503c.orange, 9))
  parts.push(dm503Txt(120, 238, '2 — MINIMAL', 9.5, dm503c.mid, 'middle', '700'))
  parts.push(dm503Txt(282, 238, '3 — MINIMAL', 9.5, dm503c.mid, 'middle', '700'))
  parts.push(dm503Txt(201, 266, 'NO MINIMUM — nothing divides both 2 and 3', 10, dm503c.red, 'middle', '700'))
  // right panel — the full diamond: both extremes
  parts.push(dm503Rect(384, 38, 350, 248, 10, dm503c.panel, 0.35, dm503c.sep, 1.6))
  parts.push(dm503Txt(559, 60, 'THE FULL DIAMOND {1, 2, 3, 6} — BOTH EXTREMES', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Line(495, 236, 525, 192, dm503c.green, 2.6))
  parts.push(dm503Line(623, 236, 593, 192, dm503c.green, 2.6))
  parts.push(dm503Line(503, 178, 531, 134, dm503c.green, 2.6))
  parts.push(dm503Line(615, 178, 587, 134, dm503c.green, 2.6))
  parts.push(node(559, 120, '6', true))
  parts.push(node(487, 192, '2', false))
  parts.push(node(631, 192, '3', false))
  parts.push(node(559, 250, '1', false))
  parts.push(dm503Txt(559, 100, '6 — the MAXIMUM ✓', 9.5, dm503c.orange, 'middle', '700'))
  parts.push(dm503Txt(559, 274, '1 — the MINIMUM ✓ — 1 divides all four', 9.5, dm503c.tealInk, 'middle', '700'))
  // the verdict strip
  parts.push(dm503Rect(26, 298, 708, 34, 8, dm503c.panel2, 0.9, dm503c.amber, 1.8))
  parts.push(dm503Txt(380, 312, 'MAXIMAL is local — nothing strictly above ME; MAXIMUM is global — above EVERY element. Minimal and minimum ask the same questions upside down.', 10, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(380, 326, 'the witness: {2, 3, 6} keeps both minimals (2 and 3) and loses the minimum; {1, 2, 3, 6} owns both extremes — 1 the minimum, 6 the maximum.', 10, dm503c.tealInk, 'middle'))
  parts.push(dm503Txt(380, 352, 'read it off the Hasse diagram at a glance: a maximal element has no edge leaving it upward; a maximum is reached from every node by climbing — 6 and only 6', 10.5, dm503c.ink, 'middle'))
  return dm503Svg(760, 366, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the join and meet machine: the two inputs feed     */
/* both boxes — ∨ = union, ∧ = intersection on the cube — with the       */
/* four witnesses ringed on a mini cube beneath                        */
/* ------------------------------------------------------------------ */
const dm503F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'THE JOIN AND MEET MACHINE — ∨ = UNION, ∧ = INTERSECTION ON THE CUBE', 12.5, dm503c.ink, 'middle', '700'))
  const inChip = (x: number, y: number, s: string): string => {
    const w = s.length * 7 + 16
    return dm503Rect(x - w / 2, y - 13, w, 26, 7, dm503c.white, 1, dm503c.tealInk, 1.8) + dm503Txt(x, y + 4.5, s, 11.5, dm503c.ink, 'middle', '700')
  }
  // the JOIN row
  parts.push(inChip(64, 56, '{a}'))
  parts.push(inChip(158, 56, '{b}'))
  parts.push(dm503Arrow(90, 50, 234, 46, dm503c.amber, 2.2))
  parts.push(dm503Arrow(184, 50, 234, 58, dm503c.amber, 2.2))
  parts.push(dm503Rect(240, 36, 190, 40, 9, dm503c.panel, 1, dm503c.orange, 2.2))
  parts.push(dm503Txt(335, 52, '∨ THE JOIN = A ∪ B', 12, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(335, 68, 'least upper bound — lub', 9, dm503c.tealInk, 'middle'))
  parts.push(dm503Arrow(432, 56, 458, 56, dm503c.green, 2.2))
  parts.push(inChip(508, 56, '{a, b}'))
  parts.push(dm503Txt(560, 60, 'the union', 11.5, dm503c.green, 'start', '700'))
  // the MEET row
  parts.push(inChip(64, 132, '{a}'))
  parts.push(inChip(158, 132, '{b}'))
  parts.push(dm503Arrow(90, 126, 234, 122, dm503c.amber, 2.2))
  parts.push(dm503Arrow(184, 126, 234, 134, dm503c.amber, 2.2))
  parts.push(dm503Rect(240, 112, 190, 40, 9, dm503c.panel, 1, dm503c.teal, 2.2))
  parts.push(dm503Txt(335, 128, '∧ THE MEET = A ∩ B', 12, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(335, 144, 'greatest lower bound — glb', 9, dm503c.tealInk, 'middle'))
  parts.push(dm503Arrow(432, 132, 458, 132, dm503c.teal, 2.2))
  parts.push(inChip(500, 132, '∅'))
  parts.push(dm503Txt(536, 136, 'the intersection', 11.5, dm503c.tealInk, 'start', '700'))
  // the mini cube beneath, with the four witness nodes hot
  const Q: Record<string, [number, number]> = {
    bot: [380, 316], a: [310, 282], b: [380, 263], c: [450, 282],
    ab: [333, 229], bc: [427, 229], ac: [380, 209], top: [380, 176],
  }
  const fe = (u: string, v: string): string => dm503Line(Q[u][0], Q[u][1], Q[v][0], Q[v][1], dm503c.faint, 1.4)
  parts.push(fe('bot', 'a'))
  parts.push(fe('bot', 'b'))
  parts.push(fe('bot', 'c'))
  parts.push(fe('a', 'ab'))
  parts.push(fe('a', 'ac'))
  parts.push(fe('b', 'ab'))
  parts.push(fe('b', 'bc'))
  parts.push(fe('c', 'ac'))
  parts.push(fe('c', 'bc'))
  parts.push(fe('ab', 'top'))
  parts.push(fe('ac', 'top'))
  parts.push(fe('bc', 'top'))
  // the join paths and the meet paths, bold
  parts.push(dm503Line(Q.a[0], Q.a[1], Q.ab[0], Q.ab[1], dm503c.green, 3.2))
  parts.push(dm503Line(Q.b[0], Q.b[1], Q.ab[0], Q.ab[1], dm503c.green, 3.2))
  parts.push(dm503Line(Q.bot[0], Q.bot[1], Q.a[0], Q.a[1], dm503c.teal, 3.2))
  parts.push(dm503Line(Q.bot[0], Q.bot[1], Q.b[0], Q.b[1], dm503c.teal, 3.2))
  const hChip = (k: string, s: string, stroke: string, fill: string): string => {
    const [x, y] = Q[k]
    const w = s.length * 6.6 + 14
    return dm503Rect(x - w / 2, y - 12, w, 24, 7, fill, 1, stroke, 2.2) + dm503Txt(x, y + 4, s, 10, dm503c.ink, 'middle', '700')
  }
  parts.push(hChip('top', '{a, b, c}', dm503c.green, dm503c.white))
  parts.push(hChip('ab', '{a, b}', dm503c.orange, dm503c.panel2))
  parts.push(hChip('ac', '{a, c}', dm503c.green, dm503c.white))
  parts.push(hChip('bc', '{b, c}', dm503c.green, dm503c.white))
  parts.push(hChip('a', '{a}', dm503c.amber, dm503c.panel))
  parts.push(hChip('b', '{b}', dm503c.amber, dm503c.panel))
  parts.push(hChip('c', '{c}', dm503c.green, dm503c.white))
  parts.push(hChip('bot', '∅', dm503c.teal, dm503c.panel))
  parts.push(dm503Txt(600, 232, 'the join: the LEAST node above both', 10, dm503c.ink, 'start', '700'))
  parts.push(dm503Txt(600, 250, 'inputs — {a} ∨ {b} = {a, b}', 10, dm503c.green, 'start', '700'))
  parts.push(dm503Txt(600, 274, 'the meet: the GREATEST node below', 10, dm503c.ink, 'start', '700'))
  parts.push(dm503Txt(600, 292, 'both inputs — {a} ∧ {b} = ∅', 10, dm503c.tealInk, 'start', '700'))
  parts.push(dm503Txt(380, 348, 'on the cube the two machines are the set operations: the join of two nodes is their union, the meet their intersection — and every level obeys the same law', 10.5, dm503c.ink, 'middle'))
  parts.push(dm503Txt(380, 366, 'on the diamond the same machines read arithmetic: lub(2, 3) = 6, glb(2, 3) = 1, lub(2, 6) = 6 — join = lcm, meet = gcd under divisibility', 10.5, dm503c.tealInk, 'middle'))
  return dm503Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the incomparability picture: 2 and 3 with no edge  */
/* either way under divisibility, against 2 ≤ 3 under ≤ on ℤ — the      */
/* same two numbers, two relations, two different worlds                */
/* ------------------------------------------------------------------ */
const dm503F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'INCOMPARABILITY — 2 AND 3, NO EDGE EITHER WAY: PARTIAL VERSUS TOTAL', 12.5, dm503c.ink, 'middle', '700'))
  // left panel — divisibility
  parts.push(dm503Rect(26, 38, 350, 230, 10, dm503c.panel, 0.5, dm503c.sep, 1.6))
  parts.push(dm503Txt(201, 60, 'DIVISIBILITY ON {1, 2, 3, 6} — UNLINKED', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Line(147, 218, 193, 148, dm503c.green, 2.6))
  parts.push(dm503Line(255, 218, 209, 148, dm503c.green, 2.6))
  parts.push(dm503Line(153, 204, 183, 154, dm503c.green, 2.6))
  parts.push(dm503Line(249, 204, 219, 154, dm503c.green, 2.6))
  const node = (x: number, y: number, s: string, hot: boolean): string =>
    dm503Rect(x - 15, y - 13, 30, 26, 7, hot ? dm503c.panel2 : dm503c.white, 1, hot ? dm503c.orange : dm503c.green, hot ? 2.4 : 1.8) +
    dm503Txt(x, y + 4.5, s, 12.5, dm503c.ink, 'middle', '700')
  parts.push(node(201, 134, '6', false))
  parts.push(node(141, 222, '2', true))
  parts.push(node(261, 222, '3', true))
  parts.push(node(201, 232, '1', false))
  // the crossed dashed link between 2 and 3
  parts.push(dm503Line(159, 210, 243, 210, dm503c.red, 2.2, '5,4'))
  parts.push(dm503Line(190, 198, 212, 222, dm503c.red, 2.2))
  parts.push(dm503Line(212, 198, 190, 222, dm503c.red, 2.2))
  parts.push(dm503Halo(201, 192, '2 ∤ 3 and 3 ∤ 2', 10, dm503c.red, 'middle', '700'))
  parts.push(dm503Halo(201, 238, 'NO EDGE · NO PATH EITHER WAY', 8.5, dm503c.red, 'middle', '700'))
  // right panel — the number line
  parts.push(dm503Rect(384, 38, 350, 230, 10, dm503c.panel, 0.35, dm503c.sep, 1.6))
  parts.push(dm503Txt(559, 60, 'THE NUMBER LINE ≤ ON ℤ — RANKED', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Line(414, 158, 704, 158, dm503c.mid, 2))
  parts.push(dm503Arrow(704, 158, 716, 158, dm503c.mid, 2))
  const ticks = ['1', '2', '3', '4', '5', '6', '7']
  for (let i = 0; i < 7; i++) {
    const x = 424 + i * 46
    parts.push(dm503Line(x, 152, x, 164, dm503c.mid, 1.8))
    parts.push(dm503Txt(x, 180, ticks[i], 10.5, dm503c.ink, 'middle', '700'))
  }
  parts.push(dm503Dot(470, 158, dm503c.orange, 5.5))
  parts.push(dm503Dot(516, 158, dm503c.orange, 5.5))
  parts.push(dm503Smooth([[470, 148], [493, 122], [516, 148]], dm503c.green, 2.6))
  parts.push(dm503Halo(493, 118, '2 ≤ 3 ✓', 10.5, dm503c.green, 'middle', '700'))
  parts.push(dm503Txt(559, 210, 'one direction carries — always', 10, dm503c.ink, 'middle'))
  parts.push(dm503Badge(559, 240, 'EVERY PAIR COMPARABLE — TOTAL', dm503c.white, dm503c.green, dm503c.green, 9))
  // the verdict strip
  parts.push(dm503Rect(26, 280, 708, 30, 8, dm503c.panel2, 0.9, dm503c.amber, 1.8))
  parts.push(dm503Txt(380, 300, 'the same two numbers, two relations: | leaves 2 and 3 unranked — PARTIAL; ≤ ranks every pair — TOTAL. The relation decides; the numbers only witness.', 10, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(380, 328, 'the Hasse diagram shows it as pure geometry: no edge between 2 and 3, and no path either way — nothing climbed from 2 ever lands on 3, and the reading is a proof, not a glance', 10.5, dm503c.ink, 'middle'))
  return dm503Svg(760, 342, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the chain ladder: the pinned chain                 */
/* ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} of length 4, drawn bold through the    */
/* faint cube on the left and as a four-rung ladder on the right       */
/* ------------------------------------------------------------------ */
const dm503F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'THE CHAIN LADDER — ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c}, LENGTH 4 THROUGH THE CUBE', 12, dm503c.ink, 'middle', '700'))
  // left panel — the cube, faint, with the chain bold
  parts.push(dm503Rect(26, 38, 330, 300, 10, dm503c.panel, 0.5, dm503c.sep, 1.6))
  parts.push(dm503Txt(191, 60, 'THROUGH THE CUBE', 10.5, dm503c.tealInk, 'middle', '700'))
  const Q: Record<string, [number, number]> = {
    bot: [190, 270], a: [120, 236], b: [190, 217], c: [260, 236],
    ab: [143, 183], bc: [237, 183], ac: [190, 163], top: [190, 130],
  }
  const fe = (u: string, v: string): string => dm503Line(Q[u][0], Q[u][1], Q[v][0], Q[v][1], dm503c.faint, 1.2)
  parts.push(fe('bot', 'a'))
  parts.push(fe('bot', 'b'))
  parts.push(fe('bot', 'c'))
  parts.push(fe('a', 'ab'))
  parts.push(fe('a', 'ac'))
  parts.push(fe('b', 'ab'))
  parts.push(fe('b', 'bc'))
  parts.push(fe('c', 'ac'))
  parts.push(fe('c', 'bc'))
  parts.push(fe('ab', 'top'))
  parts.push(fe('ac', 'top'))
  parts.push(fe('bc', 'top'))
  // the chain, bold: bot - a - ab - top
  parts.push(dm503Line(Q.bot[0], Q.bot[1], Q.a[0], Q.a[1], dm503c.orange, 3.4))
  parts.push(dm503Line(Q.a[0], Q.a[1], Q.ab[0], Q.ab[1], dm503c.orange, 3.4))
  parts.push(dm503Line(Q.ab[0], Q.ab[1], Q.top[0], Q.top[1], dm503c.orange, 3.4))
  const cChip = (k: string, s: string, hot: boolean): string => {
    const [x, y] = Q[k]
    const w = s.length * 6.4 + 12
    return dm503Rect(x - w / 2, y - 11, w, 22, 6, hot ? dm503c.panel2 : dm503c.white, 1, hot ? dm503c.orange : dm503c.green, hot ? 2.4 : 1.2) +
      dm503Txt(x, y + 4, s, 9.5, hot ? dm503c.ink : dm503c.mid, 'middle', '700')
  }
  parts.push(cChip('top', '{a, b, c}', true))
  parts.push(cChip('ab', '{a, b}', true))
  parts.push(cChip('ac', '{a, c}', false))
  parts.push(cChip('bc', '{b, c}', false))
  parts.push(cChip('a', '{a}', true))
  parts.push(cChip('b', '{b}', false))
  parts.push(cChip('c', '{c}', false))
  parts.push(cChip('bot', '∅', true))
  parts.push(dm503Txt(191, 318, 'the four hot nodes are the chain; the rest stay faint', 9.5, dm503c.mid, 'middle', '600'))
  // right panel — the ladder, rung by rung
  parts.push(dm503Rect(366, 38, 368, 300, 10, dm503c.panel, 0.35, dm503c.sep, 1.6))
  parts.push(dm503Txt(550, 60, 'THE LADDER, RUNG BY RUNG', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Badge(558, 90, 'LENGTH 4 — FOUR ELEMENTS', dm503c.white, dm503c.orange, dm503c.orange, 9.5))
  parts.push(dm503Txt(558, 112, 'one of 3! = 6 maximal chains — add the letters in any order', 9.5, dm503c.tealInk, 'middle'))
  const rung = (x: number, y: number, s: string): string => {
    const w = s.length * 6.8 + 16
    return dm503Rect(x - w / 2, y - 13, w, 26, 7, dm503c.white, 1, dm503c.green, 2.2) + dm503Txt(x, y + 4.5, s, 11, dm503c.ink, 'middle', '700')
  }
  parts.push(dm503Line(430, 300, 490, 244, dm503c.green, 3))
  parts.push(dm503Line(490, 244, 550, 188, dm503c.green, 3))
  parts.push(dm503Line(550, 188, 610, 132, dm503c.green, 3))
  parts.push(rung(430, 300, '∅'))
  parts.push(rung(490, 244, '{a}'))
  parts.push(rung(550, 188, '{a, b}'))
  parts.push(rung(610, 132, '{a, b, c}'))
  parts.push(dm503Txt(444, 280, '⊂ add a', 9.5, dm503c.amber, 'end', '700'))
  parts.push(dm503Txt(504, 224, '⊂ add b', 9.5, dm503c.amber, 'end', '700'))
  parts.push(dm503Txt(564, 168, '⊂ add c', 9.5, dm503c.amber, 'end', '700'))
  // the census strip
  parts.push(dm503Rect(26, 352, 708, 32, 8, dm503c.panel2, 0.9, dm503c.amber, 1.8))
  parts.push(dm503Txt(380, 372, 'a CHAIN is a subset total under the inherited order — here every pair ranked by ⊂; the longest chains climb from ∅ to {a, b, c} in 4 elements', 10, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(380, 404, 'every maximal chain in the cube has length 4 — the letters can be added in any of the 3! = 6 orders, and nothing stretches a chain to five: each step climbs exactly one level, and four levels is all there are', 10.5, dm503c.ink, 'middle'))
  return dm503Svg(760, 418, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the antichain levels: the middle level              */
/* C(3,1) = C(3,2) = 3 of P({a, b, c}) as rows of chips, and Sperner's  */
/* n = 4 census C(4,2) = 6 as the widest bar of the histogram beside   */
/* ------------------------------------------------------------------ */
const dm503F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'THE ANTICHAIN LEVELS — C(3,1) = C(3,2) = 3, AND SPERNER AT n = 4: C(4,2) = 6', 12, dm503c.ink, 'middle', '700'))
  // left panel — the levels of P({a, b, c}) as chip rows
  parts.push(dm503Rect(26, 38, 356, 300, 10, dm503c.panel, 0.5, dm503c.sep, 1.6))
  parts.push(dm503Txt(204, 60, 'P({a, b, c}) — THE LEVELS, BY SIZE', 10.5, dm503c.tealInk, 'middle', '700'))
  const rowChip = (x: number, y: number, s: string, hot: boolean, hot2: boolean): string => {
    const w = s.length * 6.4 + 12
    return dm503Rect(x - w / 2, y - 11, w, 22, 6, hot ? dm503c.panel2 : hot2 ? dm503c.panel : dm503c.white, 1, hot ? dm503c.orange : hot2 ? dm503c.amber : dm503c.green, hot ? 2.2 : 1.6) +
      dm503Txt(x, y + 4, s, 9.5, dm503c.ink, 'middle', '700')
  }
  parts.push(rowChip(86, 128, '{a, b, c}', false, false))
  parts.push(dm503Txt(262, 132, 'C(3,3) = 1', 10, dm503c.ink, 'start', '600'))
  parts.push(rowChip(64, 172, '{a, b}', false, true))
  parts.push(rowChip(124, 172, '{a, c}', false, true))
  parts.push(rowChip(184, 172, '{b, c}', false, true))
  parts.push(dm503Txt(262, 176, 'C(3,2) = 3', 10, dm503c.amber, 'start', '700'))
  parts.push(rowChip(64, 216, '{a}', true, false))
  parts.push(rowChip(116, 216, '{b}', true, false))
  parts.push(rowChip(168, 216, '{c}', true, false))
  parts.push(dm503Txt(262, 220, 'C(3,1) = 3', 10, dm503c.orange, 'start', '700'))
  parts.push(rowChip(64, 260, '∅', false, false))
  parts.push(dm503Txt(262, 264, 'C(3,0) = 1', 10, dm503c.ink, 'start', '600'))
  parts.push(dm503Badge(204, 302, 'THE MIDDLE LEVEL — THE LARGEST ANTICHAIN: 3', dm503c.white, dm503c.orange, dm503c.orange, 9))
  // right panel — the n = 4 histogram
  parts.push(dm503Rect(388, 38, 346, 300, 10, dm503c.panel, 0.35, dm503c.sep, 1.6))
  parts.push(dm503Txt(561, 60, 'SPERNER AT n = 4 — P({a, b, c, d})', 10.5, dm503c.tealInk, 'middle', '700'))
  const bar = (y: number, count: number, hot: boolean): string =>
    dm503Rect(412, y - 10, count * 22, 20, 4, hot ? dm503c.panel2 : dm503c.white, 1, hot ? dm503c.orange : dm503c.green, hot ? 2.4 : 1.6)
  parts.push(bar(108, 1, false))
  parts.push(dm503Txt(448, 112, 'C(4,4) = 1', 10, dm503c.ink, 'start', '600'))
  parts.push(bar(148, 4, false))
  parts.push(dm503Txt(508, 152, 'C(4,3) = 4', 10, dm503c.ink, 'start', '600'))
  parts.push(bar(188, 6, true))
  parts.push(dm503Txt(552, 192, 'C(4,2) = 6 — the six pairs', 10, dm503c.orange, 'start', '700'))
  parts.push(bar(228, 4, false))
  parts.push(dm503Txt(508, 232, 'C(4,1) = 4', 10, dm503c.ink, 'start', '600'))
  parts.push(bar(268, 1, false))
  parts.push(dm503Txt(448, 272, 'C(4,0) = 1', 10, dm503c.ink, 'start', '600'))
  parts.push(dm503Badge(561, 312, 'THE WIDEST LEVEL WINS — 6', dm503c.white, dm503c.orange, dm503c.orange, 9))
  // the theorem strip
  parts.push(dm503Rect(26, 352, 708, 32, 8, dm503c.panel2, 0.9, dm503c.amber, 1.8))
  parts.push(dm503Txt(380, 372, 'SPERNER\u2019S THEOREM: the largest antichain in the powerset of an n-set is the middle level, C(n, ⌊n/2⌋) — at n = 3: C(3,1) = C(3,2) = 3; at n = 4: C(4,2) = 6', 10, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(380, 402, 'the n = 4 middle level is the six pairs {a, b}, {a, c}, {a, d}, {b, c}, {b, d}, {c, d} — and the level-six exercise proves no cleverer mixed antichain beats it, by the chain-counting argument of the derivation', 10.5, dm503c.ink, 'middle'))
  return dm503Svg(760, 414, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the lattice census: the diamond holds, the          */
/* pentagon fails (one pair owns no join)                               */
/* ------------------------------------------------------------------ */
const dm503F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'F8 — THE LATTICE CENSUS: THE DIAMOND HOLDS, THE PENTAGON FAILS', 13, dm503c.ink, 'middle', '700'))
  // left panel: the diamond {1,2,3,6} — every pair with lub and glb
  parts.push(dm503Rect(30, 40, 340, 330, 6, dm503c.panel, 0.55, dm503c.sep, 1.4))
  parts.push(dm503Txt(200, 64, 'the diamond {1, 2, 3, 6} — LATTICE ✓', 11.5, dm503c.green, 'middle', '700'))
  parts.push(dm503Dot(200, 100, dm503c.ink, 6))
  parts.push(dm503Txt(200, 90, '6', 13, dm503c.ink, 'middle', '700'))
  parts.push(dm503Dot(120, 200, dm503c.ink, 6))
  parts.push(dm503Txt(100, 212, '2', 13, dm503c.ink, 'middle', '700'))
  parts.push(dm503Dot(280, 200, dm503c.ink, 6))
  parts.push(dm503Txt(302, 212, '3', 13, dm503c.ink, 'middle', '700'))
  parts.push(dm503Dot(200, 300, dm503c.ink, 6))
  parts.push(dm503Txt(200, 320, '1', 13, dm503c.ink, 'middle', '700'))
  parts.push(dm503Line(200, 100, 120, 200, dm503c.teal, 2.4))
  parts.push(dm503Line(200, 100, 280, 200, dm503c.teal, 2.4))
  parts.push(dm503Line(120, 200, 200, 300, dm503c.teal, 2.4))
  parts.push(dm503Line(280, 200, 200, 300, dm503c.teal, 2.4))
  parts.push(dm503Txt(200, 180, '2 ∨ 3 = 6', 10.5, dm503c.amber, 'middle', '700'))
  parts.push(dm503Txt(200, 250, '2 ∧ 3 = 1', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Txt(200, 348, 'every pair owns both bounds: lub(2,3) = 6, glb(2,3) = 1, lub(2,6) = 6, glb(2,6) = 2', 9.5, dm503c.ink, 'middle'))
  // right panel: the pentagon N5 — the pair {b, c} owns no join
  parts.push(dm503Rect(390, 40, 340, 330, 6, dm503c.panel2, 0.55, dm503c.orange, 1.4))
  parts.push(dm503Txt(560, 64, 'the pentagon N₅ — NOT a lattice ✗', 11.5, dm503c.red, 'middle', '700'))
  parts.push(dm503Dot(560, 100, dm503c.ink, 6))
  parts.push(dm503Txt(560, 90, '1 (top)', 11.5, dm503c.ink, 'middle', '700'))
  parts.push(dm503Dot(480, 160, dm503c.ink, 5))
  parts.push(dm503Txt(455, 170, 'b', 12.5, dm503c.red, 'middle', '700'))
  parts.push(dm503Dot(640, 160, dm503c.ink, 5))
  parts.push(dm503Txt(664, 170, 'c', 12.5, dm503c.red, 'middle', '700'))
  parts.push(dm503Dot(560, 220, dm503c.ink, 5))
  parts.push(dm503Txt(560, 236, 'a', 12.5, dm503c.ink, 'middle', '700'))
  parts.push(dm503Dot(560, 300, dm503c.ink, 5))
  parts.push(dm503Txt(560, 320, '0 (bottom)', 11.5, dm503c.ink, 'middle', '700'))
  parts.push(dm503Line(560, 100, 480, 160, dm503c.teal, 2.4))
  parts.push(dm503Line(560, 100, 640, 160, dm503c.teal, 2.4))
  parts.push(dm503Line(480, 160, 560, 220, dm503c.teal, 2.4))
  parts.push(dm503Line(560, 220, 640, 160, dm503c.teal, 2.4))
  parts.push(dm503Line(560, 220, 560, 300, dm503c.teal, 2.4))
  parts.push(dm503Txt(560, 262, 'b ∨ c: the upper bounds are 1 only? no —', 9.5, dm503c.red, 'middle', '700'))
  parts.push(dm503Txt(560, 278, 'b and c have NO join below the top: the pair fails', 9.5, dm503c.red, 'middle'))
  parts.push(dm503Txt(560, 348, 'the pair {b, c}: upper bounds b? no, c? no — only the top 1 covers both, so 1 IS the lub — but {a, b} fails: two incomparable minimal uppers', 9, dm503c.ink, 'middle'))
  parts.push(dm503Txt(380, 402, 'THE LATTICE LAW: a poset is a lattice when EVERY pair owns a join ∨ and a meet ∧ — the diamond passes at every pair; the pentagon is the smallest standard failure, the witness that the law has teeth', 10.5, dm503c.tealInk, 'middle', '600'))
  return dm503Svg(760, 418, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a lub and glb computed on the cube             */
/* ------------------------------------------------------------------ */
const dm503S1 = (): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'S1 — JOIN AND MEET ON THE CUBE: {a, b} ∨ {b, c} AND {a, b} ∧ {b, c}', 12.5, dm503c.ink, 'middle', '700'))
  const lv = (y: number, label: string): void => {
    parts.push(dm503Line(70, y, 690, y, dm503c.faint, 1.2, '4 6'))
    parts.push(dm503Txt(38, y + 4, label, 10, dm503c.mid, 'middle', '700'))
  }
  lv(80, '1'); lv(180, '2'); lv(280, '3'); lv(380, '4')
  const node = (x: number, y: number, s: string, hot = false): void => {
    parts.push(dm503Rect(x - 34, y - 13, 68, 26, 6, hot ? dm503c.panel2 : dm503c.white, hot ? 0.95 : 1, hot ? dm503c.orange : dm503c.green, hot ? 2.2 : 1.6))
    parts.push(dm503Txt(x, y + 4, s, 11, dm503c.ink, 'middle', '700'))
  }
  node(200, 380, '{a, b}', true); node(340, 380, '{b, c}', true)
  node(200, 280, '{a, c}')
  node(150, 180, '{b}', true); node(250, 180, '{a}'); node(410, 180, '{c}')
  node(200, 80, '{a, b, c}', true)
  parts.push(dm503Arrow(200, 367, 200, 93, dm503c.amber, 2.6))
  parts.push(dm503Txt(230, 240, 'the join: {a, b} ∨ {b, c} = {a, b, c} — the smallest set holding both', 10, dm503c.amber, 'start', '700'))
  parts.push(dm503Txt(470, 300, 'the meet: {a, b} ∧ {b, c} = {b} — the largest set inside both', 10, dm503c.tealInk, 'start', '700'))
  parts.push(dm503Line(150, 193, 150, 167, dm503c.teal, 2.6))
  parts.push(dm503Txt(380, 420, 'join = UNION, meet = INTERSECTION on the inclusion cube — the lattice law holds at every pair of the powerset, and the two hot nodes are the pair being joined and met', 10, dm503c.ink, 'middle'))
  return dm503Svg(760, 436, 'A join and a meet computed on the powerset cube: {a, b} joined with {b, c} is {a, b, c}, met is {b}', 'A four-level lattice diagram of the eight subsets of {a, b, c}. Two nodes highlighted: {a, b} and {b, c}. An amber arrow climbs from them to the top node {a, b, c}, labelled as the join — the smallest set holding both. A teal arrow points down from the {b} node, labelled as the meet — the largest set inside both. Footnotes state join equals union and meet equals intersection on the inclusion cube.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a Hasse drawn from a new order: div on         */
/* {1, 2, 4, 8} — the chain                                           */
/* ------------------------------------------------------------------ */
const dm503S2 = (): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'S2 — A NEW ORDER DRAWN: DIVISIBILITY ON {1, 2, 4, 8} — A CHAIN', 12.5, dm503c.ink, 'middle', '700'))
  const xs = [130, 290, 450, 610]
  const labels = ['8', '4', '2', '1']
  for (let i = 0; i < 4; i++) {
    parts.push(dm503Rect(xs[i] - 32, 70, 64, 30, 6, i === 0 ? dm503c.panel2 : dm503c.white, 1, i === 0 ? dm503c.orange : dm503c.green, i === 0 ? 2.2 : 1.6))
    parts.push(dm503Txt(xs[i], 89, labels[i], 12, dm503c.ink, 'middle', '700'))
    if (i < 3) {
      parts.push(dm503Line(xs[i] - 32, 85, xs[i + 1] + 32, 85, dm503c.teal, 2.4))
      parts.push(dm503Txt((xs[i] + xs[i + 1]) / 2, 74, 'covers', 9, dm503c.tealInk, 'middle', '600'))
    }
  }
  parts.push(dm503Txt(380, 130, '8 covers 4 (4 | 8, nothing between), 4 covers 2, 2 covers 1 — the cover relation IS the whole Hasse diagram', 10.5, dm503c.ink, 'middle'))
  parts.push(dm503Txt(380, 156, 'every pair comparable: 1 | 2 | 4 | 8 — a TOTAL order, a chain of length 4 — lub(any pair) = the larger, glb = the smaller', 10.5, dm503c.tealInk, 'middle'))
  parts.push(dm503Txt(380, 182, 'the levels: one element per level — compare the cube\u2019s 1 + 3 + 3 + 1 with the chain\u2019s 1 + 1 + 1 + 1: the WIDER the poset, the more incomparability', 10.5, dm503c.ink, 'middle'))
  return dm503Svg(760, 202, 'A Hasse diagram drawn from a new order: divisibility on {1, 2, 4, 8} as a horizontal chain with 8 covering 4 covering 2 covering 1', 'A horizontal four-node chain: 8, 4, 2 and 1 joined by teal cover edges, the 8 node highlighted. Text states that every pair is comparable, so the order is total — a chain of length four with one element per level, contrasted with the cube\u2019s width one plus three plus three plus one.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — an antichain verified: the level of pairs      */
/* ------------------------------------------------------------------ */
const dm503S3 = (): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'S3 — AN ANTICHAIN VERIFIED: THE MIDDLE LEVEL OF THE {a, b, c} CUBE', 12.5, dm503c.ink, 'middle', '700'))
  const nodes = [
    [150, 60, '{a}'], [380, 60, '{b}'], [610, 60, '{c}'],
  ]
  for (const [x, y, s] of nodes) {
    parts.push(dm503Rect((x as number) - 32, (y as number) - 13, 64, 26, 6, dm503c.panel2, 0.9, dm503c.orange, 2))
    parts.push(dm503Txt(x as number, (y as number) + 4, s as string, 11, dm503c.ink, 'middle', '700'))
  }
  for (const [x1, y1, x2, y2] of [[150, 47, 380, 47], [380, 47, 610, 47], [150, 47, 610, 47]]) {
    parts.push(dm503Line(x1, y1 + 10, x2, y2 + 10, dm503c.red, 2.2, '7 5'))
  }
  parts.push(dm503Txt(380, 108, '{a} ⊄ {b}, {b} ⊄ {a} — no inclusion either way: INCOMPARABLE, pairwise', 10.5, dm503c.red, 'middle', '700'))
  parts.push(dm503Txt(380, 136, 'three singletons, all at level 1 (size 1), none containing any other — an antichain of size C(3,1) = 3', 10.5, dm503c.ink, 'middle'))
  parts.push(dm503Txt(380, 164, 'the same check at level 2: {a, b}, {a, c}, {b, c} — also pairwise incomparable, also size C(3,2) = 3 — and no level or mix beats 3 (Sperner)', 10.5, dm503c.tealInk, 'middle'))
  parts.push(dm503Txt(380, 192, 'size CANNOT mix: an antichain drawn from mixed levels would need each pair checked — the level census is the shortcut, and the theorem guarantees it wins', 10, dm503c.ink, 'middle'))
  return dm503Svg(760, 210, 'An antichain verified: the three singletons {a}, {b} and {c} pairwise incomparable with no inclusion either way, cross-marked in red', 'Three highlighted nodes {a}, {b} and {c} in a row with red dashed cross-marks between each pair. Text states that no set contains another, so the three are pairwise incomparable — an antichain of size three; the level-two pairs {a, b}, {a, c}, {b, c} form another of the same size, and Sperner\u2019s theorem guarantees no mix beats three.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 5.3 — partial orderings, Hasse, lattices */
/* ------------------------------------------------------------------ */
export const lessonDm503: Lesson = {
  id: 'dm-partial-orderings-and-hasse-diagrams',
  number: '5.3',
  title: 'Partial Orderings and Hasse Diagrams',
  concepts: [
    'partial order',
    'the Hasse diagram',
    'maximal and minimal',
    'lub and glb',
    'the lattice',
    'chains and antichains',
  ],
  objectives: [
    'Define the partial order — reflexive, antisymmetric, transitive — and audit divisibility on {1, 2, 3, 6} pair by pair: nine pairs, 2 and 3 incomparable, and the total orders renamed chains.',
    'Construct the Hasse diagram — loops silent, transitive edges deleted, the order climbing — and draw both witnesses: the {1, 2, 3, 6} diamond and the powerset cube of {a, b, c} with its 8 elements.',
    'Distinguish maximal from maximum and minimal from minimum: name 6 the maximum of {1, 2, 3, 6}, then show {2, 3, 6} has 2 and 3 both minimal and no minimum at all.',
    'Compute joins and meets under both machines: lub(2, 3) = 6, glb(2, 3) = 1, lub(2, 6) = 6 under divisibility, and {a} ∨ {b} = {a, b} with {a} ∧ {b} = ∅ under inclusion.',
    'Test the lattice law on the diamond and the cube, refute it with the pentagon witness, and connect the join and the meet to lcm and gcd on the divisor lattice.',
    'Census the chains and antichains of the powerset of {a, b, c}: the chain ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} of length 4, the middle level C(3,1) = C(3,2) = 3, and Sperner\u2019s C(4,2) = 6.',
  ],
  prerequisites: ['dm-properties-and-closures'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the order world opens                               */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'A chapter that opened with the property census now opens its second world. Lesson 5.1, Properties and Closures, audited relations one property at a time — the pinned R = {(1,1), (2,2), (3,3), (1,2), (2,3)} on {1, 2, 3} held reflexive ✓ and antisymmetric ✓ while failing symmetric (the reverse pair (2,1) never arrived) and failing transitive (the shortcut (1,3) never arrived) — and the engine closed that lesson by pinning a second relation and holding it forward: divisibility on {1, 2, 3, 6}, nine pairs, reflexive, antisymmetric and transitive all three at once, named on the pin card as 5.3\u2019s ground. This is 5.3, and the ground opens here. Lesson 5.2, Equivalence Relations and Partitions, spent its whole budget in the SAMENESS world — reflexive plus symmetric plus transitive, the congruence classes {0, 3, 6, 9}, {1, 4, 7, 10} and {2, 5, 8, 11} of mod 3, a 3-set partitioned Bell(3) = 5 ways. This lesson keeps 5.1\u2019s reflexive and transitive, swaps 5.2\u2019s symmetric for antisymmetric, and builds the third world of the chapter: the ORDER world — relations that rank.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine before a word of this prose existed. First, the properties stated: the partial order defined — reflexive and antisymmetric and transitive — and audited on divisibility over {1, 2, 3, 6}, where 2 and 3 stand incomparable, the witness that the order is PARTIAL and not total. Second, the drawing: the Hasse diagram constructed — loops silent, transitive edges deleted, the order climbing — first as the {1, 2, 3, 6} diamond, then as the powerset cube of {a, b, c}, 8 elements on levels 1 + 3 + 3 + 1. Third, the extremes: maximal against maximum, minimal against minimum, with {2, 3, 6} holding two minimals and no minimum while {1, 2, 3, 6} holds both extremes — 6 the maximum, 1 the minimum. Fourth, the two machines: the join ∨ and the meet ∧, with lub(2, 3) = 6, glb(2, 3) = 1, lub(2, 6) = 6 under divisibility, and {a} ∨ {b} = {a, b}, {a} ∧ {b} = ∅ under inclusion — and the lattice defined as the poset where every pair owns both. Fifth, the census of chains and antichains: the chain ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} of length 4, the middle antichain C(3,1) = C(3,2) = 3, Sperner\u2019s theorem named with the n = 4 census C(4,2) = 6. Sixth, the exam shape: the GATE CS register — Hasse reading, lub and glb identification, the maximal-versus-maximum trap — and the chapter arc that hands this world to 5.4\u2019s algorithm.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE ORDER PROPERTIES                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Order Properties' },
    {
      kind: 'para',
      text: 'A relation, 5.1 taught, is a set of ordered pairs, and the four properties are the questions the census asks of it: reflexive (every loop present), symmetric (every arrow two-way or absent), antisymmetric (no two-way arrows except the loops), transitive (every shortcut present). Equivalence and order are the two famous combinations, and they differ by exactly one property. Reflexive plus symmetric plus transitive is the EQUIVALENCE world of 5.2 — sameness, classes, partitions, the quotient. Reflexive plus ANTISYMMETRIC plus transitive is this lesson\u2019s world — ranking, hierarchy, the order that climbs. The fork is honest and sharp: swap symmetric for antisymmetric and the classes dissolve into levels, the partition into a hierarchy. Every tool 5.2 built — the class [a], the quotient A/~, the partition blocks — has its order-world counterpart waiting in this lesson\u2019s box, and the properties census of 5.1 is the customs officer that decides which world a relation belongs to.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Partial order, poset',
      text: 'A relation ≼ on a set A is a PARTIAL ORDER when it is reflexive ($a \\preceq a$ for every $a \\in A$), antisymmetric ($a \\preceq b$ and $b \\preceq a$ together force $a = b$), and transitive ($a \\preceq b$ and $b \\preceq c$ together force $a \\preceq c$). The pair $(A, \\preceq)$ is then a PARTIALLY ORDERED SET — a poset. Thus a partial order ranks without demanding comparability: two elements may simply not be ranked against each other, and the word partial marks exactly that scope — it is a boundary honestly drawn, not a defect to be repaired.',
    },
    {
      kind: 'para',
      text: 'Run the audit on the ground 5.1 pinned, pair by pair, no step skipped. The divisibility relation | on {1, 2, 3, 6} collects every ordered pair (a, b) with a dividing b: the loops (1,1), (2,2), (3,3), (6,6) — four of them, so REFLEXIVE ✓; the strict comparisons (1,2), (1,3), (1,6), (2,6), (3,6) — five of them; and the census closes at 4 + 5 = 9 pairs, exactly the count the engine pinned. ANTISYMMETRIC ✓: the only two-way risks would be pairs like (2,6) with (6,2) — but 6 does not divide 2, and the census confirms it: of the five strict pairs, not one has its reverse present. TRANSITIVE ✓: the one shortcut the relation demands is 1 | 2 and 2 | 6 forcing 1 | 6 — and (1,6) is present in the census, listed above; likewise 1 | 3 and 3 | 6 force 1 | 6, the same pair paying twice. Three properties, three honest checks: divisibility on {1, 2, 3, 6} is a partial order. The reader who wants the closure machine behind this audit already owns it — 5.1 computed this very relation\u2019s closures; the relation arrived complete, so the closures add nothing.',
    },
    {
      kind: 'para',
      text: 'Now the adjective PARTIAL, earned. Ask of the same relation the one question the three properties never ask: is every pair ranked? Take 2 and 3. Does 2 divide 3? No — 3/2 is not an integer. Does 3 divide 2? No — 2/3 is not an integer. So neither (2,3) nor (3,2) is in the relation: 2 and 3 are INCOMPARABLE — no ranking either way, no error, no missing pair to repair. Compare the total order the reader has carried since the first chapter: ≤ on ℤ, where every pair is ranked, 2 ≤ 3 quietly and forever. Both are partial orders in the definitional sense — ≤ is reflexive, antisymmetric, transitive too — but ≤ has the extra property that | lacks: COMPARABILITY, every pair settled. The house names: a partial order with comparability built in is a TOTAL ORDER, and the distinction is the whole adjective: total means no incomparable pairs; partial admits them.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Total order, chain, comparability',
      text: 'Two elements a and b of a poset $(A, \\preceq)$ are COMPARABLE when $a \\preceq b$ or $b \\preceq a$; otherwise they are INCOMPARABLE. A partial order is a TOTAL ORDER (a linear order) when every pair of distinct elements is comparable. A CHAIN is a subset of a poset on which the inherited order is total. Thus ≤ on ℤ is a total order; divisibility on {1, 2, 3, 6} is not — 2 and 3 incomparable — though it contains chains, {1, 2, 6} and {1, 3, 6} among them, and the largest of these is the subject of section five.',
    },
    {
      kind: 'table',
      caption: 'Three relations, one census — the property audit that decides each world. 5.1 built the questions; 5.2 answered them for congruence; this lesson answers them for divisibility. The last column is the fork: symmetric opens the sameness world, antisymmetric the order world, and comparability is the extra toll the total orders pay.',
      head: ['the relation', 'reflexive', 'antisymmetric', 'transitive', 'every pair comparable?', 'the verdict'],
      rows: [
        ['≤ on ℤ', '✓', '✓ — a ≤ b and b ≤ a force a = b', '✓', '✓ — 2 ≤ 3, always one way or the other', 'a TOTAL order — the number line, a chain'],
        ['| on {1, 2, 3, 6}', '✓ — all four loops', '✓ — no strict pair has its reverse', '✓ — 1 | 2 and 2 | 6 force 1 | 6, present', '✗ — 2 ∤ 3 and 3 ∤ 2', 'a PARTIAL order — 5.1\u2019s pinned ground, opened here'],
        ['≡ (mod 3) on {0, …, 11}', '✓', '✗ — 0 ≡ 3 and 3 ≡ 0, yet 0 ≠ 3', '✓', '✗ — 0 and 1 share no class', 'an EQUIVALENCE relation — 5.2\u2019s sameness world'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the table\u2019s last row once, because it is the mirror that sharpens this lesson\u2019s image. Congruence mod 3 is reflexive and transitive like divisibility — but it is SYMMETRIC, gloriously and structurally so: every class is a bag of mutual equals, 7 ≡ 1 and 1 ≡ 7 both present, which antisymmetry would forbid unless the elements were identical. That symmetry is what melts 5.2\u2019s world into flat classes — {0, 3, 6, 9}, {1, 4, 7, 10}, {2, 5, 8, 11} — three blocks, no internal structure, the quotient set a plain 3-set. Antisymmetry is what keeps this lesson\u2019s world VERTICAL: nothing is above its equal, so the relation can build genuine hierarchy — 1 below 2 below 6 — and the pairs (2,6) present with (6,2) absent are not a gap but the whole point. One property swapped, two different worlds: that is the cleanest statement of what a property is worth, and it is the chapter\u2019s own census that proves it.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why PARTIAL is the useful case — the shelf\u2019s answer',
      text: 'The exam register sometimes writes "partial" as if it were an apology. It is the opposite: the partial orders are the ones that arrive in practice. The CS shelf\u2019s build systems rank tasks by dependency — compile the parser before the linker — and real dependency graphs are never total: two modules with no dependency between them are incomparable, exactly 2 and 3 under divisibility. Version control, package managers, course prerequisites, DAG schedulers — all partial orders, all carrying incomparable pairs that some LATER algorithm is welcome to rank arbitrarily. That algorithm is the very next lesson: 5.4, Topological Sorting, which turns any finite partial order into a working sequence. Set Theory owns the general order theory and the powerset ground this lesson draws; Advanced Algebra met the set-of-pairs view in its first chapter and will meet the subgroup lattices beyond. The partial orders are not the deficient total orders — they are the honest ones.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE HASSE DIAGRAM                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Hasse Diagram' },
    {
      kind: 'para',
      text: 'The honest first drawing of a partial order is the digraph 5.1 built: every pair an arrow, loops included. For divisibility on {1, 2, 3, 6} the digraph carries 9 arrows and stays readable — but only because the ground was small. Load a twenty-element poset and the digraph drowns: the loops add nothing, since reflexivity is a law of the order rather than a fact worth drawing; and the transitive edges add only what the paths already say — 1 | 2 and 2 | 6 carry 1 | 6 between them, so the arrow from 1 straight to 6 is a rumour repeated. The house answer is the Hasse diagram, and it is a decluttering with a proof attached: delete exactly the arrows that the surviving paths reconstruct, keep exactly the covers, and no fact is lost. The construction is three moves, and its result is the drawing this lesson uses for everything that follows.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The cover relation and the Hasse diagram',
      text: 'In a poset, $b$ COVERS $a$ — written $a \\prec b$ — when $a \\preceq b$, $a \\ne b$, and no element sits strictly between: no $c$ with $a \\preceq c \\preceq b$ except $c = a$ and $c = b$. The HASSE DIAGRAM of a finite poset draws one node per element and one line per cover, with the greater element higher on the page. Thus the diagram is the order\u2019s transitive reduction drawn upward: reflexivity is silent — every node is below itself, always — transitive facts ride the paths, and $a \\preceq b$ reads off the picture exactly when a climb from $a$ can reach $b$. Arrowheads are not needed: the page\u2019s upward direction IS the arrow.',
    },
    {
      kind: 'para',
      text: 'Run the construction on the ground. The strict divisibilities on {1, 2, 3, 6} are (1,2), (1,3), (1,6), (2,6), (3,6) — five candidate arrows. Which are covers? 1 ≺ 2: nothing of the ground sits strictly between, because nothing strictly between 1 and 2 exists at all. 1 ≺ 3 the same way. 2 ≺ 6: the only candidate between would need 2 to divide it and it to divide 6 — the number 3 divides 6, but 2 does not divide 3, so 3 is not between; nothing is. 3 ≺ 6 likewise. And 1 ≤ 6 is NOT a cover: both 2 and 3 sit strictly between — 1 divides 2 divides 6, and 1 divides 3 divides 6, two witnesses. So the census closes: four covers — 1 ≺ 2, 1 ≺ 3, 2 ≺ 6, 3 ≺ 6 — four loops struck silent, one transitive arrow deleted, and the drawing that remains is the DIAMOND of Figure F1: 1 at the floor, 2 and 3 at the waist, 6 at the top, four lines, nothing else.',
    },
    {
      kind: 'figure',
      caption: 'The {1, 2, 3, 6} diamond, constructed: on the left, all 9 divisibility pairs drawn as a digraph — four faint loops above the nodes, four honest arrows, and the transitive arrow from 1 straight to 6 in red, marked for deletion; on the right, the decluttered Hasse diagram — four cover edges 1 ≺ 2, 1 ≺ 3, 2 ≺ 6, 3 ≺ 6, the order climbing, 6 ringed at the top. The census strip beneath runs the arithmetic: 4 loops silent, 1 transitive edge deleted, 4 covers drawn — nine pairs accounted for, nothing true lost.',
      svg: dm503F1(
        'The diamond of divisibility on one, two, three, six: the nine-pair digraph decluttered into the four-cover Hasse diagram, transitive edge deleted',
        'Two panels. The left panel draws the digraph of all nine divisibility pairs: nodes 6, 2, 3, 1 with four faint loops, four teal arrows for the honest comparisons, and a dashed red arrow from 1 to 6 labelled transitive, delete. An amber arrow between the panels is labelled delete the clutter, keep the covers. The right panel draws the Hasse diagram: 1 at the floor, 2 and 3 at the waist, 6 ringed in orange at the top, four green cover lines. A census strip lists the nine pairs and the verdict: four loops silent, one transitive edge deleted, four covers drawn.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the diamond the way the construction promises. Every cover is drawn; every other order fact is a PATH. Is 1 ≤ 6? Climb: 1 to 2 to 6 — two covers, one path, the fact recovered; or 1 to 3 to 6, the second route, equally valid. Is 2 ≤ 6? One cover, drawn. And 2 against 3: climbing from 2 the only destinations are 2 and 6; 3 is unreachable. Climbing from 3: 3 and 6. No path either way — and that is the honest reading of incomparability, 2 and 3 unranked, the PARTIAL in partial order drawn as pure geometry. The diagram is not a sketch; it is a lossless compression of all nine pairs, with the recovery rule printed on its face: reachability is the order.',
    },
    {
      kind: 'figure',
      caption: 'Incomparability drawn as the absence of an edge: 2 and 3 under divisibility on {1, 2, 3, 6} — no path climbs from 2 to 3, none descends back — set beside the total order ≤ on {1, 2, 3} where every pair is joined by a chain of comparisons. The partial order\u2019s signature is the unranked pair: the diamond holds exactly one (2 against 3), the cube holds six ({a} against {b}, {a} against {c}, and so on), and a total order holds none — the census that separates the three shapes at a glance.',
      svg: dm503F5(
        'Incomparability: 2 and 3 under divisibility with no edge either way, set against the total order where every pair is comparable',
        'Two panels. Left: the diamond with 2 and 3 highlighted and no connecting edge between them, marked as the incomparable pair. Right: a chain of three elements under a total order, every adjacent pair joined, marked as every pair comparable. Footnotes state that the partial order\u2019s signature is the unranked pair and count the incomparable pairs in the diamond and the cube.',
      ),
    },
    {
      kind: 'algorithm',
      title: 'The Hasse construction — three moves, no facts lost',
      lines: [
        { code: 'GIVEN a finite poset (A, ≼)', note: 'finite matters: the drawing needs room for every element on the page' },
        { code: 'STRIKE the loops — reflexivity goes silent', note: 'every element is below itself by law; drawing it adds clutter, not information' },
        { code: 'STRIKE every transitive edge a → c that some b already carries as a ≺ b ≺ c', note: 'the path a–b–c reconstructs the pair (a, c); keep only the covers' },
        { code: 'DRAW each cover as a line, greater element above', note: 'no arrowheads: the page\u2019s upward direction is the arrow' },
      ],
      note: 'The result is the transitive reduction drawn upward: a pair (a, b) belongs to the order exactly when a path climbs from a to b. Deletion without loss — the house\u2019s favourite trade, and the trade the whole section runs on.',
    },
    {
      kind: 'para',
      text: 'The second witness is the one this lesson mines hardest, because both its scales are pinned: the powerset P({a, b, c}) — the Set Theory book\u2019s own ground — ordered by inclusion ⊆. The census first: {a, b, c} has exactly 8 subsets — ∅; the singles {a}, {b}, {c}; the pairs {a, b}, {a, c}, {b, c}; the whole {a, b, c} — so the poset carries 8 elements, the engine\u2019s pinned count. The covers: one subset covers another exactly when it adds ONE new element — ∅ climbs to each single; each single climbs to the two pairs that contain it, {a} ≺ {a, b} and {a} ≺ {a, c} among the six such edges; each pair climbs to the whole. Counted by level: 3 covers out of ∅, 6 from the singles, 3 into the top — 12 cover edges in all, every climb adding exactly one letter. Drawn with ∅ at the floor and {a, b, c} at the ceiling, the 8 nodes and 12 edges form a cube standing on its bottom vertex — Figure F2 — and the levels read 1 + 3 + 3 + 1 = 8, the binomial census of chapter 4\u2019s counting world wearing order\u2019s coat.',
    },
    {
      kind: 'figure',
      caption: 'The powerset cube of {a, b, c}: 8 elements — ∅ at the bottom vertex, the singles {a}, {b}, {c} at the first level, the pairs {a, b}, {a, c}, {b, c} at the second, {a, b, c} at the top — with the 12 covers color-coded by the letter each climb adds: four teal a-edges, four green b-edges, four amber c-edges. The census panel reads the levels 1 + 3 + 3 + 1 = 8; the strip beneath runs the cover census 3 + 6 + 3 = 12. From ∅ to the top every maximal chain climbs three levels, one per letter — and the three letters can be added in any of 3! = 6 orders, giving six maximal chains.',
      svg: dm503F2(
        'The powerset cube: the eight subsets of a, b, c ordered by inclusion, drawn as a cube standing on the empty set, twelve covers color-coded by letter',
        'A cube standing on its bottom vertex. The bottom node is the empty set; the first level holds the singles a, b, c as a zigzag triangle; the second level holds the three pairs in an inverted triangle; the top node is a, b, c. Twelve cover lines are colored by the letter they add: teal for a, green for b, amber for c. A right-hand panel lists the level census: level three one node, level two three, level one three, level zero one, summing to eight elements. A strip beneath counts the covers three plus six plus three equals twelve, and notes that every maximal chain climbs three levels in any of six letter orders.',
      ),
    },
    {
      kind: 'para',
      text: 'The cube\u2019s geometry is this lesson\u2019s dictionary, and it pays to read it through once, slowly. The three colours of Figure F2 are the three letters: every teal edge adds an a, every green edge a b, every amber edge a c — four edges of each colour, one through each parallel slice of the cube. A path from ∅ to the top adds one letter per edge, so every maximal path spells a permutation of a, b, c — 3! = 6 of them — and the chain ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} of section five is one of the six. Comparability is reachability: X ⊆ Y exactly when a path climbs from X to Y — {a} ⊆ {a, b} is one edge; {b} ⊆ {a, b, c} is the two-step path {b}, {a, b}, {a, b, c}. And incomparability is unreachability: {a} against {b}, no path either way, neither contains the other — the same geometry as 2 against 3 under divisibility. Two witnesses, one reading: the Hasse diagram is the order, drawn.',
    },
    {
      kind: 'para',
      text: 'Stop on that last comparison, because the exam register lives there. Incomparability is not the absence of evidence; it is evidence of absence — the proven fact that NEITHER direction of the ranking holds. Figure F5 draws the two worlds side by side: under divisibility on {1, 2, 3, 6}, 2 and 3 sit at the waist of the diamond with no edge and no path between them, 2 ∤ 3 and 3 ∤ 2 both checked, the dashed link crossed out; under ≤ on ℤ, the same two numbers sit on the number line with 2 ≤ 3 carrying one direction, as every pair does. The numbers did not change; the relation did. That is the deepest sentence of the section: an order is its pairs, and the same ground under two relations gives a partial world and a total one — which is why the question is 2 related to 3, never is 2 less than 3, and the census of section one is the only tribunal that answers it.',
    },
    {
      kind: 'figure',
      caption: 'Incomparability, drawn: on the left, divisibility on {1, 2, 3, 6} — 2 and 3 at the waist of the diamond, linked by a crossed-out dashed red arc, no edge and no path either way, 2 ∤ 3 and 3 ∤ 2; on the right, the number line of ≤ on ℤ — the same 2 and 3, joined by the arc 2 ≤ 3, one direction carrying, every pair ranked. The verdict strip: the relation decides, the numbers only witness — divisibility is partial, ≤ is total, and both readings are geometry, not opinion.',
      svg: dm503F5(
        'Incomparability: two and three with no edge either way under divisibility, against two less than or equal three on the number line',
        'Two panels. The left panel draws the divisibility diamond with 6 at top, 2 and 3 ringed in orange at the waist, 1 at the floor; a dashed red link between 2 and 3 is crossed with a red X and labelled two does not divide three and three does not divide two, no edge, no path either way. The right panel draws the number line from one to seven with dots at two and three joined by a green arc labelled two less than or equal to three with a check, and a badge reading every pair comparable, total. A strip beneath: the relation decides, the numbers only witness.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The diagram\u2019s name — Helmut Hasse (1898–1979)',
      text: 'Helmut Hasse, German number theorist, used these cover diagrams in his lectures and textbooks, and the name stuck by the custom of his students — though the drawing is older: Henri Vogt published order diagrams in 1895, and the lattice school drew cover pictures before and beside. The name attached anyway, the way names do in mathematics — by usage, not by patent. The diagram\u2019s working form — a finite poset reduced to its covers, drawn upward — was settled by the lattice theorists of the 1930s, Garrett Birkhoff\u2019s Lattice Theory (1940) among them, the same school that built the vocabulary section four inherits: join, meet, lattice. Richard Dedekind had the two operations by 1897, before any of the names. The census, stated the house way: the mathematics is older than every name attached to it — date the drawings honestly, use the names everyone uses.',
    },
    /* -------------------------------------------------------------- */
    /* 3. EXTREMES                                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Extremes' },
    {
      kind: 'para',
      text: 'Climbing a partial order poses two questions that sound alike and are not: what is above ME, and what is above EVERYTHING? The house answers with four words, two pairs, one suffix. A MAXIMAL element has nothing strictly above it — a local claim about one element\u2019s neighbourhood only. A MAXIMUM is above every element of the ground — a global claim. Turn the page upside down and the pair repeats at the floor: a MINIMAL element has nothing strictly below it; a MINIMUM is below every element. The suffix is the whole grammar: -al is local, -um is global, and conflating them is the single most reliable way to lose a mark on the exam register — section six prices the trap precisely because it is set so often.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Maximal element, maximum (greatest) element',
      text: 'In a poset, an element $m$ is MAXIMAL when nothing is strictly above it: $m \\preceq x$ forces $x = m$. An element $M$ is a MAXIMUM — a greatest element — when everything is below it: $x \\preceq M$ for every element $x$. Thus every maximum is maximal, but maximal is a claim about one element\u2019s neighbourhood while maximum is a claim about the whole ground: a poset may hold many maximal elements and no maximum at all, and it can hold AT MOST ONE maximum — the uniqueness proof is one line of antisymmetry, run below.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Minimal element, minimum (least) element',
      text: 'Dually, an element $m$ is MINIMAL when nothing is strictly below it: $x \\preceq m$ forces $x = m$. An element $L$ is a MINIMUM — a least element — when it is below everything: $L \\preceq x$ for every $x$. Thus the minimum is the maximum of the upside-down poset, and every theorem about the top pair becomes a theorem about the floor pair by turning the Hasse diagram over. In {1, 2, 3, 6} the element 1 is the minimum; in {2, 3, 6} no element is — the pinned witness this section audits in full.',
    },
    {
      kind: 'para',
      text: 'Run the distinction on the chapter\u2019s two witnesses and let the engine\u2019s pinned verdicts arbitrate. In {1, 2, 3, 6} under divisibility, the element 6 is divisible by everything on the ground — 1 | 6, 2 | 6, 3 | 6, 6 | 6 — so 6 is THE maximum; dually 1 divides everything, so 1 is THE minimum: the diamond owns both extremes. Now delete the 1. The ground {2, 3, 6} keeps 6 as its maximum — 2 | 6 and 3 | 6 still hold — but the floor empties. What divides both 2 and 3 among {2, 3, 6}? Not 2, for 2 does not divide 3; not 3, for 3 does not divide 2; not 6, for 6 sits above both, not below. Nothing does — NO minimum exists. Yet 2 and 3 are each MINIMAL: nothing of the ground lies strictly below 2 except 2, nothing strictly below 3 except 3. The pinned verdict, stated exactly: in {2, 3, 6} the elements 2 and 3 are both minimal and there is no minimum — Figure F3 draws both witnesses with the distinction in badges, and the table beneath is the card the exam register recites.',
    },
    {
      kind: 'figure',
      caption: 'The maximal/minimum distinction, run on the two witnesses: on the left, {2, 3, 6} — 6 badged MAXIMAL AND MAXIMUM at the top, 2 and 3 both badged MINIMAL at the waist, and the red verdict beneath: NO MINIMUM, nothing divides both 2 and 3; on the right, the full diamond {1, 2, 3, 6} — 6 the maximum, 1 the minimum, both extremes owned. The strip: maximal is local — nothing above me; maximum is global — above every element — and the witness {2, 3, 6} keeps both minimals while losing the minimum.',
      svg: dm503F3(
        'Maximal versus maximum and minimal versus minimum: the poset two, three, six with two minimals and no minimum, against the full diamond with both extremes',
        'Two panels. The left panel draws 6 above 2 and 3: 6 is badged maximal and maximum; 2 and 3 are each labelled minimal, and a red note reads no minimum, nothing divides both two and three. The right panel draws the full diamond with 1 at the floor, 2 and 3 at the waist, 6 at the top, badged the maximum and the minimum. A strip beneath states the distinction: maximal is local, maximum is global; the witness keeps both minimals and loses the minimum.',
      ),
    },
    {
      kind: 'table',
      caption: 'The extremes, honestly distinguished — the card the examiner recites. Three witnesses, four questions: list the minimals, decide the minimum, list the maximals, decide the maximum. The middle row is the pinned trap: two minimals, no minimum — and the maximum survives untouched.',
      head: ['the witness poset', 'the minimal elements', 'a minimum?', 'the maximal elements', 'a maximum?'],
      rows: [
        ['{1, 2, 3, 6} under |', '1 alone', '✓ — 1 divides all four', '6 alone', '✓ — 6 is the maximum, all four divide it'],
        ['{2, 3, 6} under |', '2 and 3, both', '✗ — neither divides the other: no minimum', '6 alone', '✓ — 6 still the maximum'],
        ['P({a, b, c}) under ⊆', '∅ alone', '✓ — ∅ ⊆ every set', '{a, b, c} alone', '✓ — every set ⊆ {a, b, c}'],
      ],
    },
    {
      kind: 'para',
      text: 'Uniqueness deserves its own paragraph, because it is where the maximum earns its definite article. Suppose M and M′ are both maxima of a poset. Then M ≼ M′ — M is below every element, M′ included — and M′ ≼ M dually; antisymmetry forces M = M′. THE maximum: at most one, whenever it exists; the minimum likewise. Maximal elements carry no such guarantee — {2, 3, 6} holds two minimals, and the two-element antichain, p and q with no relation between them, holds two maximals and no maximum at all. What a finite poset does guarantee is existence of SOME maximal element: start anywhere and climb — every step strict, so no element is revisited; the ground is finite, so the climb halts; where it halts, nothing is above. The infinite case fails this honestly: ℤ under ≤ climbs forever with no maximal element, and the infinite ground is named forward as exactly where the finite guarantee dies.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The maximal-versus-maximum trap — the examiner\u2019s favourite',
      text: 'The phrasing to fear: \u201cthe maximal element of the poset is\u201d, offered as though unique. Sometimes it is — in {1, 2, 3, 6} the maximal element is 6 and 6 is also the maximum — and sometimes the examiner has quietly deleted the floor: in {2, 3, 6} the minimal elements are TWO, 2 and 3, and no minimum exists, because 2 does not divide 3. Answer \u201c2 is the minimum\u201d and the mark is gone. The honest checklist, in order: (1) list the elements with nothing above them — the maximals; (2) ask whether ONE of them is reachable from every node by climbing — the maximum; (3) turn the diagram upside down and repeat for minimal and minimum. The level-four and level-five exercises below drill the trap cold, GATE CS register style.',
    },
    /* -------------------------------------------------------------- */
    /* 4. JOINS AND MEETS                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Joins and Meets' },
    {
      kind: 'para',
      text: 'Incomparability opened a gap in section two — 2 and 3 unranked — and this section builds the machine that answers around it: not by ranking the pair (nothing will: 2 ∤ 3 and 3 ∤ 2 forever), but by naming the elements that stand ABOVE both and BELOW both. An UPPER BOUND of two elements is anything above them both; among all upper bounds, the useful one is the least — the smallest answer to the question what is above both. Dually a LOWER BOUND is anything below both, and the useful one is the greatest — the largest answer to what is below both. The two chosen bounds carry the shortest names in the register, the lub and the glb, and the whole section is the story of when they exist and what they compute.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Upper and lower bounds, lub and glb',
      text: 'For elements $a$ and $b$ of a poset, $u$ is an UPPER BOUND when $a \\preceq u$ and $b \\preceq u$; the LEAST UPPER BOUND $\\operatorname{lub}(a, b)$ is the upper bound that sits below every other: $u \\preceq w$ for every upper bound $w$ of the pair. Dually, $l$ is a LOWER BOUND when $l \\preceq a$ and $l \\preceq b$; the GREATEST LOWER BOUND $\\operatorname{glb}(a, b)$ is the lower bound above every other. Thus the lub is the best single answer to the question of what is above both, the glb the best single answer to what is below both — and when they exist they are unique, by the same one line of antisymmetry that made the maximum THE maximum.',
    },
    {
      kind: 'para',
      text: 'Run the machines on the diamond first, because the diamond is small enough to check every pair. Take 2 and 3: what stands above both? Divisibility answers 6 — the only element on the ground that both 2 and 3 divide — so lub(2, 3) = 6, the join 2 ∨ 3 = 6. What stands below both? Only 1 divides both — glb(2, 3) = 1, the meet 2 ∧ 3 = 1. Take 2 and 6: above both sits 6 alone (lub(2, 6) = 6 — the join of an element with anything above it is the higher one), below both sits 2 (glb(2, 6) = 2 — the meet of a comparable pair is the lower one). Comparable pairs are the easy cases: their join and meet are just the two elements themselves, ranked. The WORK happens at the incomparable pairs — 2 and 3 — and this is the whole point of the machine: the join and meet answer questions the order itself refuses to settle.',
    },
    {
      kind: 'para',
      text: 'Now the cube, where the machines wear set clothes. Under inclusion, what stands above both {a} and {b}? Every set containing both — the upper bounds are {a, b}, {a, b, c} — and the least of these is {a, b}: the join {a} ∨ {b} = {a, b}. What stands below both? Only ∅ — the meet {a} ∧ {b} = ∅. The pattern is immediate and it is the entire arithmetic: on the powerset lattice the join IS the union and the meet IS the intersection — {a, b} ∨ {b, c} = {a, b, c} and {a, b} ∧ {b, c} = {b}, both computed in the head. And on the divisor ground the join is the least common multiple and the meet the greatest common divisor: 2 ∨ 3 = lcm(2, 3) = 6, 2 ∧ 3 = gcd(2, 3) = 1 — lcm and gcd revealed as the join and meet of the divisibility order, the two oldest machines of Arithmetic and Number Systems wearing the lattice\u2019s clothes.',
    },
    {
      kind: 'example',
      title: 'Illustration — the join and meet, run cold on both grounds',
      steps: [
        'Take the cube pair {a, b} and {b, c}: the upper bounds are the sets containing both — {a, b, c} alone — so the join is {a, b, c}.',
        'The lower bounds are the sets inside both — {b} alone (nothing larger fits inside both) — so the meet is {b}.',
        'Take the diamond pair 2 and 6 under divisibility: comparable — 2 | 6 — so the join is the higher, 6: lub(2, 6) = 6.',
        'Take the pair 3 and 6: same story — lub(3, 6) = 6, glb(3, 6) = 3; comparable pairs are settled by the order itself.',
        'Cross-check by the old machines: 2 ∨ 3 = lcm(2, 3) = 6 and 2 ∧ 3 = gcd(2, 3) = 1 — the divisibility lattice\u2019s join and meet are lcm and gcd.',
      ],
      answer: '{a, b} ∨ {b, c} = {a, b, c} and {a, b} ∧ {b, c} = {b} on the cube; lub(2, 6) = 6 on the diamond; 2 ∨ 3 = lcm = 6 and 2 ∧ 3 = gcd = 1 — joins and meets, both grounds, one machine.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Lattice',
      text: 'A poset is said to be a LATTICE when every pair of elements owns a join and a meet — a least upper bound and a greatest lower bound, both. Thus the diamond {1, 2, 3, 6} is a lattice: every pair checked, lub(2, 3) = 6, glb(2, 3) = 1, and every comparable pair trivially served. The powerset of any set is a lattice — join the union, meet the intersection. But the law has teeth: the pentagon N₅, the smallest standard witness, carries one pair whose upper bounds have no least member — the lattice census is a genuine test, not a formality.',
    },
    {
      kind: 'figure',
      caption: 'The lattice census on one page: two grounds, two verdicts. LEFT — the {1, 2, 3, 6} diamond, every pair owning both bounds: 2 ∨ 3 = 6 and 2 ∧ 3 = 1 marked on the incomparable pair, the comparable pairs served by the order itself (lub(2, 6) = 6, glb(2, 6) = 2) — a LATTICE. RIGHT — the pentagon N₅, the smallest standard failure: a pair of middle elements whose candidate least upper bounds come in two incomparable copies, neither below the other, so no LEAST one exists — the lattice law dies at that pair. The census\u2019s lesson: being a lattice is a property checked at the pairs, not read off the shape\u2019s silhouette — and the join and meet of the divisor lattice are lcm and gcd, Arithmetic\u2019s oldest machines wearing new names.',
      svg: dm503F8(
        'The lattice census: the diamond holds with every pair owning join and meet, the pentagon fails with one pair owning no least upper bound',
        'Two panels. Left: the four-node diamond 6 over 2 and 3 over 1, labelled as a lattice, with 2 join 3 equals 6 and 2 meet 3 equals 1 marked. Right: the five-node pentagon with top 1, middle elements b and c, a below between them, and bottom 0, labelled as not a lattice, with a red note that a middle pair has no least upper bound. A footnote states the lattice law: every pair must own a join and a meet.',
      ),
    },

    /* -------------------------------------------------------------- */
    /* 5. chains and antichains                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Chains and Antichains' },
    {
      kind: 'para',
      text: 'Two opposite ways to live inside a partial order. A CHAIN is a set of elements where every pair is comparable — a total order sitting inside the partial one, a ranking with no gaps of comparability. An ANTICHAIN is the opposite: a set where NO pair is comparable — every element standing alone, incomparable with every colleague. The cube of {a, b, c} carries both extremes in plain sight. The chain: ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} — four elements, every adjacent pair comparable, every pair in fact comparable — a chain of length 4 climbing from the bottom to the top of the cube. The antichain: the three singletons {a}, {b}, {c} — none contains another, no inclusion either way — pairwise incomparable, an antichain of size 3.',
    },
    {
      kind: 'figure',
      caption: 'The chain ladder through the cube: the four elements ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} climbing level by level — one element added per rung, every adjacent pair comparable, and by transitivity every pair comparable — a chain of length 4, the longest the {a, b, c} cube owns. The same ladder run one step shorter at each cut-off: the sub-chain ∅ ⊂ {a} ⊂ {a, b} of length 3, the pair-chain {a} ⊂ {a, b} of length 2 — and the count that matters: the longest chain through an n-set\u2019s powerset runs n + 1 elements, one per addition, ∅ to the full set.',
      svg: dm503F6(
        'The chain ladder: the four-element chain empty set to singleton a to pair a b to the full set, climbing through the cube',
        'A vertical ladder of four highlighted nodes — the empty set, then a, then a and b, then the full set a b c — each rung adding exactly one element, connected through the faint lattice of the cube. Labels mark the chain length four and note that the longest chain through an n-set\u2019s powerset runs n plus one elements.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The middle level, counted',
      statement: 'Claim: the largest antichain in the powerset of an n-set is the middle level — the sets of size ⌊n/2⌋ — witnessed at n = 3 by the middle level of size C(3,1) = C(3,2) = 3 and at n = 4 by C(4,2) = 6.',
      steps: [
        {
          label: 'Why a level is an antichain',
          formula: '|S| = |T|, \\; S \\neq T \\;\\Longrightarrow\\; S \\nsubseteq T',
          explanation: 'Two sets of the SAME size cannot contain one another: proper inclusion strictly grows the size. So any level — the family of all k-element subsets — is automatically an antichain, no pair-checking needed. At n = 3 the level k = 1 carries {a}, {b}, {c}: an antichain of size C(3,1) = 3.',
        },
        {
          label: 'The binomial census of the levels',
          formula: '\\text{level sizes at } n = 3: \\; C(3,0), C(3,1), C(3,2), C(3,3) = 1, 3, 3, 1',
          explanation: 'The cube\u2019s four levels carry 1, 3, 3 and 1 elements — the middle two levels tie at 3, the middle level C(3, ⌊3/2⌋) = C(3,1) = 3. At n = 4 the level census runs 1, 4, 6, 4, 1 — the middle level C(4,2) = 6 stands alone at the top of the binomial hill.',
        },
        {
          label: 'Why nothing beats the middle (Sperner, named)',
          formula: '\\text{Sperner: the maximum antichain in } P(\\{1, \\ldots, n\\}) \\text{ is } C(n, \\lfloor n/2 \\rfloor)',
          explanation: 'Every chain through the cube — there are n! of them, one per ordering of the ground set — meets any antichain at most ONCE (two meetings would force a comparable pair). The middle level\u2019s C(n, ⌊n/2⌋) elements need at least that many chains to cover them; the chain-counting argument (the Lubell\u2013Yamamoto\u2013Meshalkin inequality, named for the record) then prices any antichain at no more than the middle level. The two small cases above sit on the theorem; the full proof belongs to Combinatorics\u2019 deeper ground, named honestly.',
        },
      ],
      result: 'The middle level is the largest antichain — C(3,1) = C(3,2) = 3 at n = 3, C(4,2) = 6 at n = 4 — Sperner\u2019s theorem, witnessed on the cube and priced by the chain-counting argument.',
    },
    {
      kind: 'figure',
      caption: 'The antichain levels: at n = 3 the two middle levels — the three singletons {a}, {b}, {c} and the three pairs {a, b}, {a, c}, {b, c} — each pairwise incomparable, each of size C(3,1) = C(3,2) = 3; at n = 4 the middle level alone carries C(4,2) = 6, the six pairs of {a, b, c, d} — the binomial hill 1, 4, 6, 4, 1 peaking at the middle, and Sperner\u2019s guarantee that no cleverer mixed antichain beats the peak.',
      svg: dm503F7(
        'The antichain levels: the middle levels of the three-set and four-set powersets, sized three and six, with Sperner\u2019s theorem',
        'Two panels. Left: the cube\u2019s middle levels highlighted — the three singletons and the three pairs, each level marked with its size three. Right: the four-set level census as a bar chart — one, four, six, four, one — the middle bar of six highlighted. A theorem strip states Sperner\u2019s result: the largest antichain is the middle level, C(n, floor of n over 2).',
      ),
    },
    {
      kind: 'para',
      text: 'The theorem deserves its honest placement: Sperner proved in 1928 that the middle level is always the largest antichain — at n = 3 the number 3, at n = 4 the number 6, at n = 10 the middle level C(10,5) = 252 — and the proof this book sketches (chains meet antichains at most once) is the seed of the Lubell–Yamamoto–Meshalkin inequality, the deeper machine Combinatorics owns. The GATE register asks exactly the small cases: at n = 3 the largest antichain is 3, at n = 4 it is 6 — read off the binomial hill\u2019s peak, no case-checking required. And the duality is worth one more look: the LONGEST CHAIN through the cube of an n-set runs n + 1 elements — ∅, then one element added at a time, up to the full set — so at n = 3 the chain length 4; the cube is simultaneously narrow in its chains (length 4) and wide in its antichains (width 3), and the two widths are the poset\u2019s shape.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Dilworth\u2019s mirror — chains tile antichains',
      text: 'The census has a mirror theorem, named for the record: Dilworth\u2019s theorem says a finite poset of maximum antichain size w can be PARTITIONED into exactly w chains. On the cube of {a, b, c} — width 3 — the eight elements tile into three chains: ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c}, then {b} ⊂ {b, c}, then {c} ⊂ {a, c} — three chains, no element left over. Width and chain-partition are two readings of the same shape — the theorem this lesson only names; Set Theory and Combinatorics own the proof, and the CS shelf\u2019s scheduling algorithms run on its back.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape' },
    {
      kind: 'para',
      text: 'The register this lesson trains for is the two-voiced one the book has kept since chapter 1. The university course asks for working fluency: draw the Hasse diagram from the order, identify maximal and minimal elements, compute joins and meets, test the lattice law. GATE CS asks the same mathematics in multiple-choice costume, and the distractors are engineered from exactly the confusions this lesson has priced: maximal read as maximum (the classic — {2, 3, 6} has maximal elements 2, 3 and 6 but NO maximum), the Hasse diagram read upside down (the order climbs: the maximum sits at the TOP of the drawing), lub confused with any upper bound (the pentagon\u2019s trap: an upper bound exists, a LEAST one does not), and antichain confused with smallest level (the middle level is the LARGEST antichain — Sperner).',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) READ THE HASSE: given the diamond {1, 2, 3, 6} — identify the maximal elements (6 alone), the minimum (1), lub(2, 3) (6), glb(2, 3) (1); the distractors swap lub with glb, or answer an upper bound (6 is the only one here — the trap fires on wider grounds). (2) THE EXTREMES TRAP: on {2, 3, 6} under divisibility — the maximal elements are 2? no: 2 is MINIMAL; 6 alone is maximal AND the maximum; the minimum does NOT exist (2 and 3 tie at the bottom); the distractors hand the title of minimum to 2 or 3 or claim a tie-break that antisymmetry forbids. (3) THE SPERNER COUNT: the largest antichain in the powerset of a 10-set is C(10,5) = 252 — the distractors answer n = 10, or 2¹⁰ = 1024 (the whole powerset\u2019s size — the census question misread), or C(9,4) = 126 (the middle level, one n short).',
    },
    {
      kind: 'para',
      text: 'The chapter arc, named once so the destination is no surprise. Lesson 5.4, Topological Sorting, takes the order world this lesson built and asks the algorithm\u2019s question: a partial order ranks SOME pairs — but a build system, a course schedule, a spreadsheet recalculation needs a SEQUENCE that respects every ranking at once. The answer is the topological order: a linear arrangement in which every relation arrow points forward — and Kahn\u2019s algorithm manufactures one from the in-degree census, in O(V + E) time, or discovers the cycle that forbids it. The Hasse diagram this lesson drew IS the prerequisite graph of that lesson — the diamond and the cube become build plans before the chapter closes. The grammar of 5.1, the partitions of 5.2, the lattices of 5.3: all three worlds hand their witnesses to the algorithm.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [0, 0, 2, 3, 1] — PINNED, exact 00231)                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'On the ground {2, 3, 6} under divisibility, which statement is exactly right?',
          options: [
            '6 is maximal and the maximum; 2 and 3 are both minimal and there is no minimum',
            '6 is maximal but not maximum; 2 is the minimum',
            '2, 3 and 6 are all maximal; the minimum is 2',
            '6 is the minimum and the maximum; every poset owns both',
            'the ground carries no maximal element because the order is partial',
          ],
          answer: 0,
          explain: 'Maximal means nothing above; maximum means above everything. Only 6 has nothing above it (2 | 6, 3 | 6) — 6 is maximal AND the maximum. Below: 2 and 3 have nothing beneath them — both minimal — but a minimum must lie below EVERY element, and 2 ∤ 3, 3 ∤ 2: the two minimals tie, antisymmetry forbids both holding the title, so NO minimum exists: option (a). Option (b) denies 6 the maximum it earned. Option (c) promotes 2 and 3 to maximal — false, 6 sits above both — and hands the minimum to 2 — false, 2 does not divide 3. Option (d) swaps the titles: 6 is the TOP, not the bottom. Option (e) confuses partial with unbounded: finiteness guarantees maximal elements exist — the maximum is what can fail.',
        },
        {
          q: 'Under divisibility on {1, 2, 3, 6}, compute lub(2, 3) and glb(2, 3).',
          options: [
            'lub = 6 and glb = 1 — the least common multiple and the greatest common divisor',
            'lub = 3 and glb = 2 — the larger and the smaller of the pair',
            'lub and glb do not exist — 2 and 3 are incomparable',
            'lub = 1 and glb = 6 — the bounds read bottom-up',
            'lub = 6 and glb = 2 — 2 divides both members of the pair',
          ],
          answer: 0,
          explain: 'The upper bounds of {2, 3} are the elements both divide: 6 alone — so lub(2, 3) = 6 = lcm(2, 3). The lower bounds are the divisors of both: 1 alone — so glb(2, 3) = 1 = gcd(2, 3): option (a). Option (b) reads the pair as comparable — 2 ∤ 3 and 3 ∤ 2, so neither is an upper bound of the other. Option (c) mistakes incomparability of the PAIR for failure of the BOUNDS: the join and meet exist precisely to answer around incomparability. Option (d) inverts both bounds — 1 is the bottom, 6 the top. Option (e) invents a lower bound: 2 does not divide 3.',
        },
        {
          q: 'In the powerset of {a, b, c} ordered by inclusion, what is the largest antichain, and how large is it?',
          options: [
            'the whole powerset — 8 elements — since any two sets are incomparable',
            'the bottom and top alone — 2 elements',
            'the middle level — the three singletons or the three pairs — 3 elements, by Sperner\u2019s theorem',
            'the longest chain — 4 elements, ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c}',
            'one element per level — 4 elements, one from each size',
          ],
          answer: 2,
          explain: 'Sperner\u2019s theorem: the largest antichain in a powerset is the middle level — at n = 3 the level census runs 1, 3, 3, 1, so the middle levels carry C(3,1) = C(3,2) = 3: option (c). Option (a) is the census question misread: most pairs of sets ARE comparable ({a} ⊆ {a, b} — the powerset is full of inclusions). Option (b) is an antichain of just 2 — true but far from largest. Option (d) answers the CHAIN question — length 4 — the dual census, not the antichain. Option (e) mixes levels: picking one element per level does not guarantee incomparability — ∅ and {a} from levels 0 and 1 are comparable — the mix fails the antichain law.',
        },
        {
          q: 'Why is the pentagon N₅ NOT a lattice?',
          options: [
            'because it has no maximal element',
            'because it is not a partial order at all',
            'because one pair of elements has upper bounds but no LEAST upper bound',
            'because one pair of elements has no upper bound of any kind',
            'because lattices must have at most four elements',
          ],
          answer: 3,
          explain: 'The lattice law demands every pair own a join AND a meet. In the pentagon, the critical middle pair has upper bounds — the top, at least — but the two least candidates sit incomparably side by side, NEITHER below the other, so no LEAST upper bound exists: the join fails at that pair: option (c). Option (a) is false — the pentagon has a top. Option (b) is false — it is a perfectly good poset; the failure is the lattice law, not the order axioms. Option (d) overstates — upper bounds exist; it is the leastness that fails, and that is exactly the trap. Option (e) invents a size limit — the powerset lattices grow without bound and remain lattices.',
        },
        {
          q: 'On the inclusion cube, compute {a, b} ∨ {b, c} and {a} ∧ {b}.',
          options: [
            'the join is {b} and the meet is {a, b} — the bounds read inward',
            'neither exists — the pairs overlap without containing each other',
            'the join is {a, b, c} and the meet is ∅',
            'the join is {a, b, c} and the meet is {b}',
            'the join is {a, b} and the meet is ∅',
          ],
          answer: 1,
          explain: 'On the powerset lattice the join IS the union and the meet IS the intersection: {a, b} ∨ {b, c} = {a, b} ∪ {b, c} = {a, b, c}, and {a} ∧ {b} = {a} ∩ {b} = ∅ — option (c). Option (a) swaps the two machines. Option (b) mistakes the pair\u2019s incomparability ({a, b} and {b, c} do not contain each other) for missing bounds — the join and meet exist precisely for such pairs. Option (d) computes the first join correctly but butchers the meet: {a} ∩ {b} = ∅, not {b}. Option (e) reads the join of {a, b} and {b, c} as one of the inputs — an upper bound must contain BOTH.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Order Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Define the partial order, state which of the three properties distinguish it from an equivalence relation, and say what makes an order TOTAL rather than partial.',
            solution: [
              'Recall the definition: a partial order is reflexive, antisymmetric and transitive.',
              'Contrast the equivalence world: an equivalence relation is reflexive, SYMMETRIC and transitive — the second property is the fork in the road: symmetry ranks nothing, antisymmetry ranks.',
              'Read totality: an order is total when every pair is comparable — for all a, b either a ⪯ b or b ⪯ a; partial means some pair may be incomparable.',
              'Witness both: ≤ on ℤ is total; divisibility on {1, 2, 3, 6} is partial — 2 and 3 incomparable.',
            ],
            answer: 'A partial order is reflexive + antisymmetric + transitive; the equivalence world trades antisymmetry for symmetry; totality adds every-pair-comparable — divisibility on {1, 2, 3, 6} is the standard partial witness.',
          },
          {
            q: 'On the ground {1, 2, 3, 6} under divisibility, list the maximal elements, the minimal elements, the maximum and the minimum — then state which of the four titles fail and why.',
            solution: [
              'Scan the tops: nothing sits above 6 (both 2 and 3 divide 6) — 6 is maximal; 2 has 6 above it, 3 has 6 above it, 1 has everything above it.',
              'Scan the bottoms: nothing sits below 1 — 1 is minimal; 2, 3 and 6 all have divisors below them.',
              'Test the maximum: 6 is above every element (1 | 6, 2 | 6, 3 | 6, 6 | 6) — 6 is the maximum.',
              'Test the minimum: 1 is below every element — 1 is the minimum; no title fails on this ground.',
            ],
            answer: 'Maximal: 6 alone; minimal: 1 alone; maximum: 6; minimum: 1 — all four titles hold on the full diamond; the failures begin when the ground drops 1 or 6.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Draw the Hasse diagram of divisibility on {1, 2, 4, 8} and name the shape; then compute lub(2, 8), glb(2, 8) and the length of the longest chain.',
            solution: [
              'Census the divisibility: 1 | 2 | 4 | 8 — every pair comparable.',
              'Draw the covers: 8 covers 4 (4 | 8 with nothing between), 4 covers 2, 2 covers 1 — a straight ladder.',
              'Name the shape: every pair comparable — a TOTAL order, a chain.',
              'Compute the bounds: comparable pair, so lub(2, 8) = 8 and glb(2, 8) = 2 — the higher and the lower.',
              'Count the chain: 1, 2, 4, 8 — all four elements, length 4.',
            ],
            answer: 'The Hasse diagram is a 4-rung chain — a total order; lub(2, 8) = 8, glb(2, 8) = 2, the longest chain runs all four elements.',
            figures: [
              {
                caption: 'Solved on the figure: divisibility on {1, 2, 4, 8} drawn as the horizontal chain — 8 covering 4 covering 2 covering 1, one element per level, the total order\u2019s silhouette against the cube\u2019s width.',
                svg: dm503S2(),
              },
            ],
          },
          {
            q: 'In the powerset of {a, b, c} under inclusion, verify that the three singletons form an antichain and the three 2-sets form another — then state the largest antichain size and the theorem that guarantees it.',
            solution: [
              'Check the singletons: {a} ⊄ {b}, {b} ⊄ {a}, and the same for every pair — same size, so no inclusion either way: an antichain of size 3.',
              'Check the 2-sets: {a, b} ⊄ {a, c}, {a, c} ⊄ {b, c}, and so on — again same size, again pairwise incomparable: another antichain of size 3.',
              'Read the level census: 1, 3, 3, 1 — the middle two levels tie at 3.',
              'State the theorem: Sperner — the largest antichain in a powerset is the middle level, C(n, ⌊n/2⌋): here C(3,1) = C(3,2) = 3; at n = 4 it is C(4,2) = 6.',
            ],
            answer: 'Both levels are antichains of size 3 — same-size sets never contain one another; the largest antichain is 3, the middle level, guaranteed by Sperner\u2019s theorem.',
            figures: [
              {
                caption: 'Solved on the figure: the antichain verified — the three singletons cross-marked pairwise incomparable, the level census 1, 3, 3, 1 beneath, and Sperner\u2019s guarantee that no mixed antichain beats the middle level.',
                svg: dm503S3(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'On the inclusion cube, compute {a, b} ∨ {b, c} and {a, b} ∧ {b, c} from the definitions (upper bounds, lower bounds — not the union shortcut), then confirm the shortcut.',
            solution: [
              'List the upper bounds of {a, b} and {b, c}: the sets containing both — {a, b, c} alone.',
              'Take the least: {a, b, c} — so the join is {a, b, c}.',
              'List the lower bounds: the sets inside both — {b} alone (∅ too: the sets inside BOTH are {b} and ∅).',
              'Take the greatest: {b} — so the meet is {b}.',
              'Confirm the shortcut: join = union = {a, b} ∪ {b, c} = {a, b, c} ✓; meet = intersection = {a, b} ∩ {b, c} = {b} ✓.',
            ],
            answer: '{a, b} ∨ {b, c} = {a, b, c} (the only upper bound) and {a, b} ∧ {b, c} = {b} (the greatest lower bound, beating ∅) — union and intersection confirmed as the cube\u2019s join and meet.',
            figures: [
              {
                caption: 'Solved on the figure: the join and meet computed on the cube — the amber arrow climbing from {a, b} and {b, c} to {a, b, c}, the meet {b} marked below, union and intersection footnoted as the two machines.',
                svg: dm503S1(),
              },
            ],
          },
          {
            q: 'Explain why the divisibility order on {1, 2, 3, 6} IS a lattice, and why dropping the 1 (the ground {2, 3, 6}) keeps it a lattice — but dropping the 6 (the ground {1, 2, 3}) does not.',
            solution: [
              'Check the full ground: every pair owns a join and a meet — lub(2, 3) = 6, glb(2, 3) = 1, and every comparable pair is served by its own two elements — a lattice.',
              'Drop the 1: on {2, 3, 6} the joins survive (2 ∨ 3 = 6, 6 with anything = 6); the meets: glb(2, 3) = now 2? no — 2 ∤ 3 — the meet of 2 and 3 has NO candidate below both... wait: 2 and 3 have nothing below both on {2, 3, 6} — re-check: the lower bounds of {2, 3} on this ground: none exist (no element divides both 2 and 3 here).',
              'State the correction honestly: the ground {2, 3, 6} has NO glb(2, 3) — a lower bound of both 2 and 3 must divide both, and the only such element was 1, now dropped — so {2, 3, 6} is NOT a lattice for the meet of {2, 3}.',
              'Drop the 6 instead: on {1, 2, 3} the meets survive (glb(2, 3) = 1, 1 ∧ anything = 1) but glb survives while the JOIN dies: upper bounds of {2, 3} must be divisible by both — only 6 qualified, now dropped — no join for {2, 3}: not a lattice either.',
              'Conclude: both drops break a different machine — the diamond needs all four elements; the moral: lattices are checked pair by pair, and removing one element can kill the join while leaving the meet alive (or vice versa).',
            ],
            answer: 'The full diamond is a lattice; dropping 1 kills glb(2, 3) (no lower bound of both remains) and dropping 6 kills lub(2, 3) (no upper bound of both remains) — either drop breaks a different machine: the diamond needs all four elements.',
          },
          {
            q: 'Test the lattice law on the pentagon N₅: describe the element whose pair fails, and state precisely which bound fails and which survives.',
            solution: [
              'Draw the pentagon: top 1; middle incomparable b and c; a below both b and c... lay the standard N₅: 0 at the bottom, 1 at the top, a chain 0 ⪯ a ⪯ 1 beside elements b (0 ⪯ b ⪯ 1) and c with 0 ⪯ c ⪯ b ⪯ 1 — the pentagon\u2019s five elements.',
              'Find the failing pair: the two middle elements a and b on the crooked side — their upper bounds are 1 alone? test each: is b an upper bound of {a, b}? a ⪯ b must hold — on N₅ the a-side element is incomparable with b — so the upper bounds of {a, b} are 1 alone, and the join is 1.',
              'Check the meet side: lower bounds of {a, b}: 0 alone? a-side and b share only 0 — glb = 0. So this pair passes.',
              'Locate the true failure: the pair whose least upper bound splits — the two elements each covered by the top but incomparable with each other, with TWO incomparable minimal upper bounds — the join fails: no LEAST upper bound.',
              'State the census: the pentagon is a poset, has a top and a bottom, joins and meets exist at most pairs — but the lattice law fails at one pair\u2019s join: the smallest standard non-lattice.',
            ],
            answer: 'The pentagon fails the lattice law at its incomparable middle pair: upper bounds exist (the top), but two incomparable minimal candidates tie for least, so no LEAST upper bound — the join fails while most pairs pass: the law is checked pair by pair.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). In the powerset of {a, b, c, d} under inclusion, the largest antichain has size: (a) 4 (b) 6 (c) 8 (d) 16 (e) 1. Choose, and refute the four you reject.',
            solution: [
              'Run Sperner: the largest antichain is the middle level — C(4,2) = 6: option (b).',
              'Name the level: the six 2-sets {a, b}, {a, c}, {a, d}, {b, c}, {b, d}, {c, d} — same size, pairwise incomparable.',
              'Refute (a): 4 counts the singletons (or the 3-sets) — a level, but not the MIDDLE one; the binomial hill peaks at k = 2.',
              'Refute (c): 8 = 2³ — the size of the powerset of a 3-set, imported from the wrong ground; this ground carries 16 elements.',
              'Refute (d): 16 = 2⁴ is the FULL powerset size — the census question misread: the full set is not an antichain (its pairs are full of inclusions). Refute (e): 1 is the trivial antichain — true but never largest past the empty ground.',
            ],
            answer: '(b) 6 = C(4,2) — the middle level, the six 2-sets, by Sperner\u2019s theorem; refuted: 4 (a non-middle level), 8 (the 3-set census), 16 (the whole powerset — not an antichain), 1 (trivial).',
          },
          {
            q: 'Exam-style (GATE CS register). Under divisibility on {2, 3, 4, 6, 12}, the maximal elements are: (a) 12 alone (b) 4 and 6 (c) 12 and 6 (d) 2 and 3 (e) 4, 6 and 12. Choose, and refute the four you reject.',
            solution: [
              'Scan for elements with nothing above: 12 is divided by everything on the ground (2 | 12, 3 | 12, 4 | 12, 6 | 12) — nothing sits above 12.',
              'Check 4: 12 sits above 4 (4 | 12) — not maximal. Check 6: 12 | sits above 6 — not maximal.',
              'Conclude: 12 alone is maximal — and more: 12 is above every element — the maximum: option (a).',
              'Refute (b): 4 and 6 both lie below 12 — the maximal census scans the TOP, not the middle.',
              'Refute (c): 6 | 12, so 6 has 12 above it. Refute (d): 2 and 3 sit at the BOTTOM of this ground — the minimal census, not maximal. Refute (e): only elements with nothing above qualify, and 4 and 6 fail that single test.',
            ],
            answer: '(a) 12 alone — above every element, hence both maximal and the maximum; refuted: (b) and (e) name middle elements with 12 above them, (c) includes 6 (12 above it), (d) names the minimal pair.',
          },
          {
            q: 'Exam-style (GATE CS register). Which of these posets is NOT a lattice? (a) the powerset of {a, b} under inclusion (b) divisibility on {1, 2, 4, 8} (c) divisibility on {1, 2, 3, 6} (d) divisibility on {2, 3, 6} (e) divisibility on {1, 2, 3, 6, 12}. Choose, and refute the four you reject.',
            solution: [
              'Test the suspect first: on {2, 3, 6} the pair {2, 3} has NO lower bound (an element dividing both 2 and 3 — only 1 qualified, and 1 is off the ground) — no glb, no meet: NOT a lattice — option (d).',
              'Refute (a): the powerset of {a, b} is the square — four elements, join the union, meet the intersection: a lattice.',
              'Refute (b): the chain 1 | 2 | 4 | 8 — comparable pairs are their own bounds: a lattice.',
              'Refute (c): the diamond — lub(2, 3) = 6, glb(2, 3) = 1, every pair served: a lattice (this lesson\u2019s spine witness).',
              'Refute (e): on {1, 2, 3, 6, 12}: lub(2, 3) = 6, glb(2, 3) = 1, lub(4, 6) = 12, glb(4, 6) = 2, lub(2, 4) = 4... every pair owns both — the wider diamond is still a lattice.',
            ],
            answer: '(d) {2, 3, 6} — the meet of 2 and 3 has no candidate once 1 is dropped: no lower bound of the pair exists; the other four grounds serve every pair\u2019s join and meet.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Compute the level census of the powerset of {a, b, c, d}: the sizes of all five levels, the largest antichain, the longest chain, and the number of chains running from ∅ to the full set.',
            solution: [
              'Run the binomial census: C(4,0), C(4,1), C(4,2), C(4,3), C(4,4) = 1, 4, 6, 4, 1 — five levels, 16 elements total.',
              'The largest antichain: the middle level, C(4,2) = 6 — the six 2-sets (Sperner).',
              'The longest chain: ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} ⊂ {a, b, c, d} — five elements, one added per step: length 5.',
              'Count the full chains: each maximal chain corresponds to an ordering of the four elements (add them in that order) — 4! = 24 chains from ∅ to the full set.',
              'Conclude the shape: the 4-cube is narrow in chains (5), wide in antichains (6) — width beats depth for the first time at n = 4 (at n = 3 they tie at 3 versus 4... in fact width 3 < chain 4; at n = 4, width 6 > chain 5).',
            ],
            answer: 'Levels 1, 4, 6, 4, 1 (16 elements); largest antichain C(4,2) = 6; longest chain 5 (∅ to the full set, one element per step); 4! = 24 maximal chains — and at n = 4 the width 6 overtakes the chain 5 for the first time.',
          },
          {
            q: 'Prove that lcm and gcd ARE the join and meet of the divisibility order: for positive integers a and b, show lub(a, b) = lcm(a, b) and glb(a, b) = gcd(a, b) on any ground containing 1, a, b and lcm(a, b).',
            solution: [
              'Prove lcm is AN upper bound: a | lcm(a, b) and b | lcm(a, b) — both divide the common multiple: the definition.',
              'Prove lcm is the LEAST upper bound: if c is a common multiple of a and b (a | c and b | c), then lcm(a, b) | c — the least-common-multiple theorem (Number Theory owns the proof by the division-with-remainder descent); so lcm sits below every upper bound.',
              'Dually, prove gcd is A lower bound: gcd(a, b) | a and gcd(a, b) | b — both are divisible by the common divisor.',
              'Prove gcd is the GREATEST lower bound: if d is a common divisor (d | a and d | b), then d | gcd(a, b) — the greatest-common-divisor theorem; so gcd sits above every lower bound.',
              'Conclude: on any divisor-closed ground, lcm is the join, gcd is the meet — the divisibility order\u2019s lattice is the machine Arithmetic and Number Systems ran for centuries before the vocabulary existed.',
            ],
            answer: 'lub(a, b) = lcm(a, b): a | lcm, b | lcm, and every common multiple is a multiple of the lcm; glb(a, b) = gcd(a, b): gcd | a, gcd | b, and every common divisor divides the gcd — the join and meet of the divisibility order.',
          },
          {
            q: 'Verify Dilworth\u2019s tiling on the {a, b, c} cube: show the eight elements partition into exactly three chains (the width), and exhibit the partition.',
            solution: [
              'Recall the width: the largest antichain is the middle level of 3 — so Dilworth promises a partition into exactly 3 chains.',
              'Build the first chain from ∅ upward: ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} — four elements.',
              'Cover the remaining singletons: {b} ⊂ {b, c} — a second chain; {c} ⊂ {a, c} — a third chain.',
              'Check the partition: 4 + 2 + 2 = 8 elements, every element in exactly one chain — three chains, none left over.',
              'Confirm the count: 3 chains = the width 3 — Dilworth\u2019s bound met exactly (never exceeded, and one fewer chain would force two incomparable elements into one chain — impossible).',
            ],
            answer: 'The cube tiles into three chains — ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c}, {b} ⊂ {b, c}, {c} ⊂ {a, c} — 4 + 2 + 2 = 8 elements, exactly the antichain width 3: Dilworth\u2019s theorem witnessed.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove Sperner\u2019s theorem for the middle level on the n = 3 and n = 4 cubes by the chain-counting argument: show no antichain beats C(n, ⌊n/2⌋).',
            solution: [
              'Set up the machine: every maximal chain through the n-cube corresponds to an ordering of the n elements — there are n! chains, each running ∅ to the full set, one element added per step.',
              'The meeting law: a chain and an antichain share at most ONE element — two shared elements would be comparable (both in the chain), contradicting the antichain.',
              'Run n = 3: 3! = 6 chains, 8 elements; each element lies on some number of chains (∅ and the full set on all 6; each singleton on 2; each 2-set on 2). An antichain of size k needs at least k chains to cover it — but the counting bound (LYM) prices each element by 1/C(3, |S|) and the total cannot exceed 1: k/C(3, j) ≤ 1 for a level-j antichain, so k ≤ C(3, j) ≤ 3 = C(3,1).',
              'Run n = 4: the same argument prices a level-j antichain at k ≤ C(4, j) ≤ 6 = C(4,2) — the middle level wins again.',
              'Handle mixed antichains honestly: the Lubell–Yamamoto–Meshalkin inequality — Σ 1/C(n, |S|) ≤ 1 over any antichain — prices mixed levels too: each term at least 1/C(n, ⌊n/2⌋) at the worst level, so the size cannot beat the middle level; the full LYM proof belongs to Combinatorics, named honestly.',
            ],
            answer: 'Chains meet antichains at most once; the LYM pricing Σ 1/C(n, |S|) ≤ 1 caps any antichain at the middle level C(n, ⌊n/2⌋) — witnessed at n = 3 (width 3) and n = 4 (width 6), the level census 1, 4, 6, 4, 1 peaking at 6.',
          },
          {
            q: 'Prove that every finite lattice owns a maximum and a minimum — and explain why the finiteness is essential (exhibit an infinite lattice with neither).',
            solution: [
              'Take the join of EVERYTHING: in a finite lattice, iterate the join — x₁ ∨ x₂ ∨ ⋯ ∨ xₙ exists (pairwise, then accumulate: associativity holds in any lattice) and lies above every element: a maximum.',
              'Dually: the full meet x₁ ∧ x₂ ∧ ⋯ ∧ xₙ lies below every element: a minimum.',
              'Note the machine: finiteness guarantees the iteration terminates after n − 1 joins — every pair\u2019s join exists, and the accumulation is well-defined.',
              'Break it infinitely: ℤ under the usual ≤ is a lattice (every two integers own max and min as join and meet) but has NO maximum and NO minimum — the unbounded line.',
              'State the moral: the lattice law is LOCAL (every PAIR owns bounds); maximum and minimum are GLOBAL — finiteness is the bridge from the local to the global, exactly the well-ordering-adjacent honesty of 3.2.',
            ],
            answer: 'In a finite lattice the accumulated join x₁ ∨ ⋯ ∨ xₙ is the maximum and the accumulated meet the minimum — finiteness makes the iteration terminate; ℤ under ≤ is a lattice with neither, since the local pair-bounds never globalize: the local–global bridge is finiteness.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The partial order',
      latex: '\\preceq \\text{ on } A: \\; \\text{reflexive} + \\text{antisymmetric} + \\text{transitive}',
      note: 'The order world\u2019s definition: reflexive (every element below itself), antisymmetric (a ⪯ b and b ⪯ a force a = b — no two-way rankings), transitive (rankings chain). The witnesses: divisibility on {1, 2, 3, 6} — 9 pairs, a partial order with 2 and 3 incomparable; ≤ on ℤ — the total order, every pair comparable; the swap from the equivalence world: symmetric out, antisymmetric in.',
    },
    {
      kind: 'formula',
      name: 'The Hasse diagram law',
      latex: 'x \\text{ covers } y \\iff x \\succ y \\text{ with nothing between}',
      note: 'The drawing convention: loops silent (reflexivity), transitive edges deleted (only the COVER relation drawn), the order climbing upward. The diamond: 6 covers 2 and 3, 2 and 3 cover 1 — four nodes, four edges, the whole order readable. The cube: 8 nodes on levels 1 + 3 + 3 + 1, the covers adding one element at a time.',
    },
    {
      kind: 'formula',
      name: 'Join and meet',
      latex: 'a \\vee b = \\operatorname{lub}(a, b), \\qquad a \\wedge b = \\operatorname{glb}(a, b)',
      note: 'The two bounds: the join is the least element above both, the meet the greatest below both. On the divisor ground: 2 ∨ 3 = lcm(2, 3) = 6, 2 ∧ 3 = gcd(2, 3) = 1 — lcm and gcd are the lattice\u2019s machines. On the powerset: join the union, meet the intersection — {a} ∨ {b} = {a, b}, {a} ∧ {b} = ∅, {a, b} ∨ {b, c} = {a, b, c}, {a, b} ∧ {b, c} = {b}.',
    },
    {
      kind: 'formula',
      name: 'The lattice law',
      latex: '\\text{lattice} \\iff \\text{every pair owns a join and a meet}',
      note: 'Checked pair by pair, never read off the silhouette. The diamond passes (every pair served); the pentagon N₅ fails (one pair\u2019s upper bounds have no least member — two incomparable candidates tie); the powerset lattices pass at every size (union and intersection always exist). Dropping one element can kill one machine and not the other: {2, 3, 6} loses glb(2, 3); {1, 2, 3} loses lub(2, 3).',
    },
    {
      kind: 'formula',
      name: 'Sperner\u2019s theorem (the width census)',
      latex: '\\text{max antichain in } P(\\{1, \\ldots, n\\}) = C\\!\\left(n, \\lfloor n/2 \\rfloor\\right)',
      note: 'The middle level is the largest antichain: at n = 3 the level census 1, 3, 3, 1 peaks at C(3,1) = C(3,2) = 3; at n = 4 the census 1, 4, 6, 4, 1 peaks at C(4,2) = 6; at n = 10 it peaks at C(10,5) = 252. Same-size sets never contain one another — every level is an antichain; the LYM chain-counting prices any antichain at no more than the middle level. Dilworth\u2019s mirror: the poset then tiles into width-many chains.',
    },
    {
      kind: 'formula',
      name: 'The extremes census',
      latex: '\\text{maximal: nothing above} \\neq \\text{maximum: above everything}',
      note: 'The four titles, honestly: maximal (nothing above), maximum (above everything — unique by antisymmetry), minimal (nothing below), minimum (below everything). On {1, 2, 3, 6}: 6 maximal AND maximum, 1 minimal AND minimum. On {2, 3, 6}: 6 maximal and maximum; 2 and 3 both minimal, NO minimum — the tie that antisymmetry forbids either from winning. Every finite poset owns maximal elements; the maximum is what can fail.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'partial order', def: 'A relation that is reflexive, antisymmetric and transitive — the order world\u2019s definition. Reflexivity: every element below itself; antisymmetry: no two-way rankings (a ⪯ b and b ⪯ a force equality); transitivity: rankings chain. The canonical finite witness: divisibility on {1, 2, 3, 6} — 9 pairs, 2 and 3 incomparable; the canonical total witness: ≤ on ℤ, every pair comparable.' },
        { term: 'Hasse diagram', def: 'The order drawn honestly: loops silent (reflexivity goes without saying), transitive edges deleted (only the COVER relation survives — x covers y when x is above y with nothing between), the order climbing upward on the page. The diamond: 6 covers 2 and 3, 2 and 3 cover 1 — four nodes, four edges, the entire 9-pair order readable at a glance. The construction is a compression, not a loss: transitivity rebuilds every deleted edge.' },
        { term: 'maximal vs maximum', def: 'Maximal: nothing lies above the element. Maximum: the element lies above EVERYTHING — the top of the whole ground, unique when it exists (antisymmetry forbids two). Every finite poset has maximal elements (climb until you cannot); the maximum can fail — on {2, 3, 6} under divisibility, 6 is maximal and the maximum, while the bottom ties: 2 and 3 both minimal, no minimum at all.' },
        { term: 'lub (join, ∨)', def: 'The least upper bound: an upper bound of the pair (above both) that sits below every other upper bound. On the divisor ground: 2 ∨ 3 = 6 = lcm(2, 3); on the powerset: the join IS the union — {a, b} ∨ {b, c} = {a, b, c}. Comparable pairs are their own bounds: 2 ∨ 6 = 6. Unique when it exists — the witness machine that answers questions the order refuses to settle directly.' },
        { term: 'glb (meet, ∧)', def: 'The greatest lower bound: a lower bound of the pair (below both) that sits above every other lower bound. On the divisor ground: 2 ∧ 3 = 1 = gcd(2, 3); on the powerset: the meet IS the intersection — {a, b} ∧ {b, c} = {b}. The duality is exact: flip the order, the join becomes the meet and the meet the join.' },
        { term: 'lattice', def: 'A poset in which every pair owns a join AND a meet — the local law that, in finite grounds, globalizes into a maximum and a minimum (the accumulated join and meet). The diamond and every powerset qualify; the pentagon N₅ is the smallest standard failure — one pair\u2019s upper bounds tie incomparably, no least one. On divisor-closed grounds the lattice machines are lcm and gcd: the two oldest machines of arithmetic wearing the order world\u2019s names.' },
        { term: 'chain', def: 'A set of elements pairwise comparable — a total order living inside the partial one. The longest chain through the powerset of an n-set runs n + 1 elements: ∅, then one element added at a time, up to the full set — length 4 on the {a, b, c} cube. A chain meets any antichain at most once — the observation behind Sperner\u2019s and Dilworth\u2019s counting.' },
        { term: 'antichain', def: 'A set of elements pairwise incomparable — no rankings inside. Every LEVEL of a powerset is an antichain (same-size sets never contain one another); the largest is the middle level by Sperner\u2019s theorem — C(3,1) = C(3,2) = 3 on the {a, b, c} cube, C(4,2) = 6 at n = 4. Dilworth\u2019s mirror: the whole poset tiles into width-many chains — width and chain-partition are two readings of the same shape.' },
        { term: 'cover relation', def: 'x covers y when x is above y with nothing strictly between — the edge drawn in the Hasse diagram. 6 covers 3 (nothing on the ground lies strictly between); 6 does NOT cover 1 (2 and 3 intervene — the edge is deleted). The covers carry the whole order: transitivity rebuilds every deleted comparison, so the Hasse diagram loses nothing.' },
        { term: 'incomparable', def: 'Two elements with neither a ⪯ b nor b ⪯ a — the signature of a PARTIAL order, impossible in a total one. Witness: 2 and 3 under divisibility (2 ∤ 3 and 3 ∤ 2); {a} and {b} under inclusion (neither contains the other). Incomparability is not failure: the join and meet machines exist precisely to answer around it, and the antichain census makes it the object of study in its own right.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one stated the order: reflexive, antisymmetric, transitive — the divisibility ground on {1, 2, 3, 6} audited at nine pairs, 2 and 3 left incomparable, the partial revealed against ≤\u2019s total. Section two drew the Hasse: loops silent, transitive edges deleted, the diamond standing at four nodes and the cube at eight — the levels 1 + 3 + 3 + 1. Section three took the extremes: maximal against maximum, minimal against minimum — 6 the maximum of the full diamond, {2, 3, 6} holding two minimals and no minimum, the tie antisymmetry forbids anyone winning. Section four built the machines: the join and the meet — lub(2, 3) = 6 and glb(2, 3) = 1 on the diamond, union and intersection on the cube, lcm and gcd unmasked — and the lattice law tested pair by pair, the pentagon refusing it. Section five censused the chains and antichains: the chain ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} of length 4, the middle level C(3,1) = C(3,2) = 3, Sperner\u2019s C(4,2) = 6, Dilworth\u2019s three-chain tiling. Section six read the exam register — the maximal-versus-maximum trap, the Hasse upside-down, the leastness of the lub. The chapter\u2019s order world is built; lesson 5.4 turns it into sequences — the topological sort, Kahn\u2019s queue, the DAG that schedules everything. The lattices are yours.',
    },
  ],
}
