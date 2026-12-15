import type { Lesson } from '../../../src/data/library/types'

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
  parts.push(dm703Txt(380, 474, 'the refusal audit: a-b 5 refused on a-b-c-a (heaviest there — 5 beats 2 and 1); d-f 7 on d-e-f-d; c-d 8 on c-d-b-c; c-e 9 on c-e-d-b-c — each refusal priced by its cycle', 9.5, dm703c.ink, 'middle', '700'))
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
  parts.push(dm703Txt(380, 510, 'the answer is algorithm-independent: the uniqueness theorem (section five) makes these five edges the ONLY minimum, so every correct machine must agree', 9.5, dm703c.tealInk, 'middle'))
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
  parts.push(dm703Txt(380, 374, 'the cycle property: for any cycle of any connected weighted graph, the heaviest edge on the cycle belongs to no minimum spanning tree (distinct weights make it unique)', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(380, 392, 'witnessed twice on the register: a-b 5 heaviest on a-b-c-a (5 > 2 > 1) — excluded; d-f 7 heaviest on d-e-f-d (7 > 4 > 3) — excluded. Kruskal\u2019s refusals ARE this property at work', 9.5, dm703c.tealInk, 'middle'))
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
  parts.push(dm703Txt(380, 414, 'the warn, pinned: a to d along the MST path a-c-b-d costs 2 + 1 + 6 = 9, while the naive a-b-d burns the refused a-b 5 for 5 + 6 = 11 — and the 9 is not what the tree is FOR', 9.5, dm703c.ink, 'middle', '700'))
  parts.push(dm703Txt(380, 432, 'the MST minimizes the TOTAL 16, not point-to-point distance — on this very register the c-to-f MST path costs 14 while the shortest path c-e-f costs 13: Dijkstra\u2019s 6.6 world owns distances', 9.5, dm703c.tealInk, 'middle'))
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
  parts.push(dm703Txt(380, 326, 'a register the lesson never drew: the same machine runs — sort, take, refuse — and it lands the same way it did on a..f, with every refusal the heaviest edge on its cycle', 9.5, dm703c.ink, 'middle', '700'))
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
  parts.push(dm703Txt(380, 328, 'a second cut, checked: the three crossing edges price at 6, 8 and 9, the lightest is b-d 6, and it sits in the MST — the cut property holds on every cut, not just {a} | rest', 9.5, dm703c.ink, 'middle', '700'))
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
  parts.push(dm703Txt(380, 328, 'the audit by hand: three representative swaps re-total at 19, 20 and 19 — every neighbouring tree is heavier, so 16 is a strict, isolated minimum: the uniqueness theorem witnessed edge by edge', 9.5, dm703c.ink, 'middle', '700'))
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
