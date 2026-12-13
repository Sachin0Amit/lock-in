import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm504 chapter-close hues per the master plan;    */
/* consts named dm504c / f504 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm504c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the register
  teal: '#0d9488', // vivid teal — secondary structure, the machine
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, verdicts, the wall
  red: '#dc2626', // vivid red — warnings, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators, ladder rails
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f504 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm504 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm504Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm504c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f504}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm504Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm504c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f504}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm504c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm504Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm504c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm504Dot = (x: number, y: number, color = dm504c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm504Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm504Badge = (
  x: number, y: number, s: string,
  fill = dm504c.panel, stroke = dm504c.teal, color = dm504c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm504Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm504Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm504Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm504c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm504Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm504Smooth = (
  pts: Array<[number, number]>, color = dm504c.green, w = 2.6, dash = '',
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
const dm504Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the course register drawn: six nodes, six edges,   */
/* the four layers — the DAG the whole lesson runs on                  */
/* ------------------------------------------------------------------ */
const dm504F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'THE COURSE REGISTER — SIX COURSES, SIX EDGES, FOUR LAYERS', 12.5, dm504c.ink, 'middle', '700'))
  // the layer bands (longest path from a source)
  const bands: Array<[number, number, string, string]> = [
    [30, 160, 'LAYER 0 — THE SOURCES', dm504c.teal],
    [200, 220, 'LAYER 1', dm504c.green],
    [430, 130, 'LAYER 2', dm504c.amber],
    [570, 160, 'LAYER 3 — THE SINK', dm504c.red],
  ]
  bands.forEach(([x, w, label, col]) => {
    parts.push(dm504Rect(x, 36, w, 240, 10, dm504c.white, 0.55, col, 1.6))
    parts.push(dm504Txt(x + w / 2, 54, label, 9.5, col, 'middle', '700'))
  })
  // node + edge painters
  const node = (x: number, y: number, s: string, col: string): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="21" fill="${dm504c.paper}" stroke="${col}" stroke-width="2.6"/>`)
    parts.push(dm504Txt(x, y + 5, s, 14, dm504c.ink, 'middle', '700'))
  }
  const edge = (x1: number, y1: number, x2: number, y2: number, col: string, lbl: string, lx: number, ly: number): void => {
    const len = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len
    parts.push(dm504Arrow(x1 + 24 * ux, y1 + 24 * uy, x2 - 26 * ux, y2 - 26 * uy, col, 2.4))
    parts.push(dm504Halo(lx, ly, lbl, 8.5, col, 'middle', '700'))
  }
  // the six edges
  edge(110, 130, 300, 105, dm504c.teal, 'A→C', 196, 106)
  edge(110, 215, 300, 105, dm504c.teal, 'B→C', 188, 172)
  edge(300, 105, 495, 105, dm504c.green, 'C→D', 397, 92)
  edge(495, 105, 650, 175, dm504c.amber, 'D→E', 584, 124)
  edge(110, 215, 300, 245, dm504c.green, 'B→F', 196, 246)
  edge(300, 245, 650, 175, dm504c.amber, 'F→E', 470, 232)
  // the six nodes
  node(110, 130, 'A', dm504c.teal)
  node(110, 215, 'B', dm504c.teal)
  node(300, 105, 'C', dm504c.green)
  node(300, 245, 'F', dm504c.green)
  node(495, 105, 'D', dm504c.amber)
  node(650, 175, 'E', dm504c.red)
  // captions
  parts.push(dm504Txt(380, 296, 'the arrow is the PRECEDENCE — A→C reads: course A must come before course C; the register in one line: A→C · B→C · C→D · D→E · B→F · F→E', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 314, 'the layers count the longest path from a source: nothing in layer k can open before layer k−1 has been seated — the parallel plan of Figure F7', 10.5, dm504c.tealInk, 'middle'))
  return dm504Svg(760, 328, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the in-degree census panels: the arrows in,         */
/* course by course — A: 0 through F: 1, the board Kahn's opens on     */
/* ------------------------------------------------------------------ */
const dm504F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'THE IN-DEGREE CENSUS — THE ARROWS IN, COURSE BY COURSE', 12.5, dm504c.ink, 'middle', '700'))
  const letters = ['A', 'B', 'C', 'D', 'E', 'F']
  const counts = ['0', '0', '2', '1', '2', '1']
  const feeds = ['none', 'none', 'from A and B', 'from C', 'from D and F', 'from B']
  const roles = ['A SOURCE', 'A SOURCE', 'waits on A, B', 'waits on C', 'THE SINK', 'waits on B']
  const strokes = [dm504c.teal, dm504c.teal, dm504c.green, dm504c.green, dm504c.red, dm504c.green]
  const inSrcs: string[][] = [[], [], ['A', 'B'], ['C'], ['D', 'F'], ['B']]
  for (let i = 0; i < 6; i++) {
    const x = 32 + i * 118
    const cx = x + 53
    parts.push(dm504Rect(x, 40, 106, 168, 9, i === 4 ? dm504c.panel2 : dm504c.panel, 1, strokes[i], 2))
    // the node circle
    parts.push(`<circle cx="${cx}" cy="98" r="19" fill="${dm504c.paper}" stroke="${strokes[i]}" stroke-width="2.4"/>`)
    parts.push(dm504Txt(cx, 103, letters[i], 13.5, dm504c.ink, 'middle', '700'))
    // the arrows in
    if (inSrcs[i].length === 0) {
      parts.push(dm504Line(x + 14, 70, x + 34, 70, dm504c.mid, 2, '4 4'))
      parts.push(dm504Txt(cx, 72, 'no arrows in', 8.5, dm504c.mid, 'middle'))
    } else {
      inSrcs[i].forEach((src, j) => {
        const ay = 66 + j * 17
        parts.push(dm504Arrow(x + 13, ay, cx - 22, 94 - j * 7, dm504c.amber, 1.9))
        parts.push(dm504Txt(x + 13, ay - 5, src, 8.5, dm504c.amber, 'middle', '700'))
      })
    }
    // the count + roles
    parts.push(dm504Badge(cx, 145, `in-degree ${counts[i]}`, dm504c.white, strokes[i], strokes[i] === dm504c.red ? dm504c.red : dm504c.ink, 9.5))
    parts.push(dm504Txt(cx, 172, feeds[i], 9, dm504c.mid, 'middle'))
    parts.push(dm504Txt(cx, 194, roles[i], 9, strokes[i], 'middle', '700'))
  }
  parts.push(dm504Txt(380, 232, 'the census line: A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 — the board Kahn\u2019s algorithm opens on', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 252, 'in-degree counts the UNMET prerequisites — in-degree 0 means ready now, and the queue opens with A and B; each pop spends one arrow', 10.5, dm504c.tealInk, 'middle'))
  return dm504Svg(760, 268, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — Kahn's queue trace: the six removals, the            */
/* in-degrees falling, the order growing — the canonical run            */
/* ------------------------------------------------------------------ */
const dm504F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, "KAHN'S CANONICAL RUN — THE SIX REMOVALS, THE BOARD FALLING (ALPHABETICAL TIE-BREAK)", 12.5, dm504c.ink, 'middle', '700'))
  // column headers
  parts.push(dm504Txt(48, 44, 'STEP', 9.5, dm504c.mid, 'middle', '700'))
  parts.push(dm504Txt(150, 44, 'THE POP', 9.5, dm504c.mid, 'middle', '700'))
  parts.push(dm504Txt(300, 44, 'THE BOARD FALLS', 9.5, dm504c.mid, 'middle', '700'))
  parts.push(dm504Txt(470, 44, 'THE QUEUE', 9.5, dm504c.mid, 'middle', '700'))
  parts.push(dm504Txt(640, 44, 'THE ORDER SO FAR', 9.5, dm504c.mid, 'middle', '700'))
  parts.push(dm504Line(30, 52, 730, 52, dm504c.sep, 2))
  const pops = ['A', 'B', 'C', 'D', 'F', 'E']
  const falls = [
    'C: 2 → 1',
    'C: 1 → 0 · F: 1 → 0',
    'D: 1 → 0',
    'E: 2 → 1',
    'E: 1 → 0',
    'the board is clear',
  ]
  const queues = ['[B]', '[C, F]', '[D, F]', '[F]', '[E]', '[ ]']
  const orders = ['A', 'A B', 'A B C', 'A B C D', 'A B C D F', 'A B C D F E ✓']
  const ties = ['tie: A, B → A', '', 'tie: C, F → C', 'tie: D, F → D', '', 'done']
  const popCols = [dm504c.teal, dm504c.teal, dm504c.green, dm504c.amber, dm504c.green, dm504c.red]
  for (let i = 0; i < 6; i++) {
    const y = 74 + i * 36
    parts.push(dm504Badge(48, y, `${i + 1}`, dm504c.panel, dm504c.green, dm504c.ink, 9))
    parts.push(`<circle cx="150" cy="${y}" r="13" fill="${dm504c.paper}" stroke="${popCols[i]}" stroke-width="2.4"/>`)
    parts.push(dm504Txt(150, y + 4.5, pops[i], 12, dm504c.ink, 'middle', '700'))
    parts.push(dm504Txt(205, y + 4, falls[i], 10.5, dm504c.ink, 'start'))
    parts.push(dm504Rect(432, y - 12, 76, 24, 6, dm504c.panel, 1, dm504c.teal, 1.6))
    parts.push(dm504Txt(470, y + 4, queues[i], 10.5, dm504c.tealInk, 'middle', '700'))
    parts.push(dm504Txt(536, y + 4, orders[i], 10.5, i === 5 ? dm504c.green : dm504c.ink, 'start', i === 5 ? '700' : '600'))
    if (ties[i]) parts.push(dm504Halo(726, y + 3, ties[i], 8, dm504c.amber, 'end', '700'))
  }
  // the cost census banner
  parts.push(dm504Rect(90, 296, 580, 40, 9, dm504c.panel, 0.95, dm504c.orange, 2.2))
  parts.push(dm504Txt(380, 313, 'THE COST CENSUS: six removals + six edge scans = 6 + 6 = 12 unit visits — Kahn\u2019s law, O(V + E)', 11, dm504c.orange, 'middle', '700'))
  parts.push(dm504Txt(380, 331, 'each pop scans only its own out-edges: B\u2019s pop spends B→C and B→F, and no other edge is touched', 10, dm504c.ink, 'middle'))
  return dm504Svg(760, 350, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the seven orders ladder: all seven linear           */
/* extensions listed, the two branches, the freedom priced             */
/* ------------------------------------------------------------------ */
const dm504F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'THE SEVEN ORDERS — THE REGISTER\u2019S LINEAR-EXTENSION LADDER', 12.5, dm504c.ink, 'middle', '700'))
  const orders = [
    ['A', 'B', 'C', 'D', 'F', 'E'],
    ['A', 'B', 'C', 'F', 'D', 'E'],
    ['A', 'B', 'F', 'C', 'D', 'E'],
    ['B', 'A', 'C', 'D', 'F', 'E'],
    ['B', 'A', 'C', 'F', 'D', 'E'],
    ['B', 'A', 'F', 'C', 'D', 'E'],
    ['B', 'F', 'A', 'C', 'D', 'E'],
  ]
  const tags = [
    'the canonical run',
    'F floats before D',
    'F floats before C',
    'B leads, A follows',
    'the B-A mirror of 2',
    'the B-A mirror of 3',
    'the lone B-F-A line',
  ]
  // branch panels
  parts.push(dm504Rect(30, 34, 700, 104, 10, dm504c.panel, 0.6, dm504c.teal, 2))
  parts.push(dm504Txt(52, 52, 'THE A-FIRST BRANCH — 3 ORDERS', 10, dm504c.tealInk, 'start', '700'))
  parts.push(dm504Rect(30, 146, 700, 126, 10, dm504c.panel2, 0.6, dm504c.amber, 2))
  parts.push(dm504Txt(52, 164, 'THE B-FIRST BRANCH — 4 ORDERS', 10, dm504c.amber, 'start', '700'))
  for (let i = 0; i < 7; i++) {
    const y = 74 + i * 24 + (i >= 3 ? 44 : 0)
    parts.push(dm504Txt(44, y + 4, `${i + 1}.`, 10, dm504c.mid, 'middle', '700'))
    for (let j = 0; j < 6; j++) {
      const x = 76 + j * 34
      const isF = orders[i][j] === 'F'
      const first = j === 0
      const col = first ? (orders[i][0] === 'A' ? dm504c.teal : dm504c.amber) : isF ? dm504c.orange : orders[i][j] === 'E' ? dm504c.red : dm504c.green
      parts.push(dm504Rect(x, y - 10, 28, 20, 5, dm504c.white, 1, col, 1.8))
      parts.push(dm504Txt(x + 14, y + 4, orders[i][j], 10.5, dm504c.ink, 'middle', '700'))
    }
    parts.push(dm504Txt(300, y + 4, tags[i], 9.5, dm504c.mid, 'start'))
    if (i === 0 || i === 3) parts.push(dm504Halo(76 + 3 * 34 - 3, y - 14, 'the fork lives here — A or B first', 8.5, dm504c.mid, 'start', '700'))
  }
  parts.push(dm504Txt(380, 292, 'the chain forces 1 order · the register pins exactly 7 · the antichain frees all 720 = 6!', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 312, 'the multiplicity is the freedom: every incomparable pair is a choice — the count is the partial order priced', 10.5, dm504c.tealInk, 'middle'))
  return dm504Svg(760, 328, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the cycle wall: the 3-cycle A→B→C→A, every          */
/* in-degree 1, the queue starting empty, no order                     */
/* ------------------------------------------------------------------ */
const dm504F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'THE CYCLE WALL — A→B→C→A, AND THE MACHINE THAT CANNOT START', 12.5, dm504c.ink, 'middle', '700'))
  // left panel — the cycle
  parts.push(dm504Rect(30, 38, 320, 232, 10, dm504c.panel2, 0.7, dm504c.red, 2.4))
  parts.push(dm504Txt(190, 60, 'THE 3-CYCLE', 11.5, dm504c.red, 'middle', '700'))
  const node = (x: number, y: number, s: string): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="22" fill="${dm504c.paper}" stroke="${dm504c.red}" stroke-width="2.6"/>`)
    parts.push(dm504Txt(x, y + 5, s, 14, dm504c.ink, 'middle', '700'))
  }
  const edge = (x1: number, y1: number, x2: number, y2: number, lbl: string, lx: number, ly: number): void => {
    const len = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len
    parts.push(dm504Arrow(x1 + 25 * ux, y1 + 25 * uy, x2 - 27 * ux, y2 - 27 * uy, dm504c.red, 2.6))
    parts.push(dm504Halo(lx, ly, lbl, 9, dm504c.red, 'middle', '700'))
  }
  edge(150, 96, 95, 208, 'A→B', 100, 148)
  edge(95, 208, 250, 208, 'B→C', 172, 232)
  edge(250, 208, 150, 96, 'C→A', 232, 148)
  node(150, 96, 'A')
  node(95, 208, 'B')
  node(250, 208, 'C')
  parts.push(dm504Txt(120, 132, 'in: 1', 9, dm504c.red, 'middle', '700'))
  parts.push(dm504Txt(78, 246, 'in: 1', 9, dm504c.red, 'middle', '700'))
  parts.push(dm504Txt(272, 246, 'in: 1', 9, dm504c.red, 'middle', '700'))
  parts.push(dm504Txt(190, 258, 'every course is entered — nothing is ready', 10, dm504c.red, 'middle', '700'))
  // right panel — the verdict
  parts.push(dm504Rect(370, 38, 360, 232, 10, dm504c.white, 0.9, dm504c.teal, 2))
  parts.push(dm504Txt(550, 62, 'THE MACHINE\u2019S VERDICT', 11.5, dm504c.tealInk, 'middle', '700'))
  parts.push(dm504Txt(550, 92, 'the census: A: 1, B: 1, C: 1', 12, dm504c.red, 'middle', '700'))
  parts.push(dm504Rect(450, 108, 200, 44, 8, dm504c.panel, 1, dm504c.red, 2))
  parts.push(dm504Txt(550, 135, 'the queue starts EMPTY', 11.5, dm504c.red, 'middle', '700'))
  parts.push(dm504Txt(550, 172, 'emitted 0 of 3 — the loop never runs', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Rect(390, 188, 320, 36, 8, dm504c.panel2, 1, dm504c.red, 2.4))
  parts.push(dm504Txt(550, 211, 'NO TOPOLOGICAL ORDER EXISTS', 12, dm504c.red, 'middle', '700'))
  parts.push(dm504Txt(550, 246, 'not \u201cthe machine failed\u201d — the register is unorderable', 10, dm504c.tealInk, 'middle'))
  // bottom lines
  parts.push(dm504Txt(380, 292, 'any listing would need A before B before C before A — seats cannot fall all the way around a circle', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 312, 'Kahn\u2019s doubles as the detector: emitted &lt; V means a cycle remains — the wall is a certificate, not a crash', 10.5, dm504c.tealInk, 'middle'))
  return dm504Svg(760, 328, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the bridge: a DAG's reachability relation is the    */
/* transitive closure of 5.1 — a partial order, drawn as a grid         */
/* ------------------------------------------------------------------ */
const dm504F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'THE BRIDGE — THE DAG AS A PARTIAL ORDER, READ BY REACHABILITY', 12.5, dm504c.ink, 'middle', '700'))
  // left — the register mini
  parts.push(dm504Txt(170, 46, 'THE REGISTER (THE EDGES)', 10, dm504c.tealInk, 'middle', '700'))
  const mn = (x: number, y: number, s: string, col: string): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="15" fill="${dm504c.paper}" stroke="${col}" stroke-width="2.2"/>`)
    parts.push(dm504Txt(x, y + 4, s, 11, dm504c.ink, 'middle', '700'))
  }
  const me = (x1: number, y1: number, x2: number, y2: number, col: string): void => {
    const len = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len
    parts.push(dm504Arrow(x1 + 17 * ux, y1 + 17 * uy, x2 - 19 * ux, y2 - 19 * uy, col, 1.8))
  }
  me(80, 96, 180, 84, dm504c.teal)
  me(80, 200, 180, 84, dm504c.teal)
  me(180, 84, 275, 84, dm504c.green)
  me(275, 84, 275, 180, dm504c.amber)
  me(80, 200, 180, 212, dm504c.green)
  me(180, 212, 275, 180, dm504c.amber)
  mn(80, 96, 'A', dm504c.teal)
  mn(80, 200, 'B', dm504c.teal)
  mn(180, 84, 'C', dm504c.green)
  mn(180, 212, 'F', dm504c.green)
  mn(275, 84, 'D', dm504c.amber)
  mn(275, 180, 'E', dm504c.red)
  parts.push(dm504Txt(170, 250, 'the edges — the precedence', 9.5, dm504c.mid, 'middle'))
  // the middle arrow
  parts.push(dm504Arrow(310, 150, 356, 150, dm504c.amber, 2.6))
  parts.push(dm504Halo(333, 138, 'closure', 9, dm504c.amber, 'middle', '700'))
  parts.push(dm504Txt(333, 172, '5.1\u2019s machine', 9, dm504c.amber, 'middle', '700'))
  // right — the reachability grid
  const lets = ['A', 'B', 'C', 'D', 'E', 'F']
  const strict: Set<string> = new Set(['AC', 'AD', 'AE', 'BC', 'BD', 'BE', 'BF', 'CD', 'CE', 'DE', 'FE'])
  const gx = 388, gy = 66, cell = 27
  parts.push(dm504Txt(gx + 3 * cell, 50, 'THE REACHABILITY RELATION (THE PAIRS)', 10, dm504c.ink, 'middle', '700'))
  for (let j = 0; j < 6; j++) parts.push(dm504Txt(gx + j * cell + cell / 2, gy - 6, lets[j], 9.5, dm504c.tealInk, 'middle', '700'))
  for (let i = 0; i < 6; i++) {
    parts.push(dm504Txt(gx - 8, gy + i * cell + cell / 2 + 3, lets[i], 9.5, dm504c.tealInk, 'end', '700'))
    for (let j = 0; j < 6; j++) {
      const isDiag = i === j
      const isStrict = strict.has(`${lets[i]}${lets[j]}`)
      if (isDiag) parts.push(dm504Rect(gx + j * cell, gy + i * cell, cell - 2, cell - 2, 3, dm504c.faint, 1, dm504c.teal, 1.2))
      else if (isStrict) parts.push(dm504Rect(gx + j * cell, gy + i * cell, cell - 2, cell - 2, 3, dm504c.green, 0.9, dm504c.green, 1.2))
      else parts.push(dm504Rect(gx + j * cell, gy + i * cell, cell - 2, cell - 2, 3, dm504c.white, 1, dm504c.sep, 0.8))
      if (isDiag) parts.push(dm504Txt(gx + j * cell + cell / 2, gy + i * cell + cell / 2 + 3, '\u2713', 9.5, dm504c.tealInk, 'middle', '700'))
      if (isStrict) parts.push(dm504Txt(gx + j * cell + cell / 2, gy + i * cell + cell / 2 + 3, '\u2192', 10, dm504c.white, 'middle', '700'))
    }
  }
  // legend
  parts.push(dm504Rect(576, 66, 16, 16, 3, dm504c.faint, 1, dm504c.teal, 1.2))
  parts.push(dm504Txt(600, 78, 'the diagonal —', 9, dm504c.ink, 'start'))
  parts.push(dm504Txt(600, 91, 'reflexive (the empty path)', 9, dm504c.mid, 'start'))
  parts.push(dm504Rect(576, 104, 16, 16, 3, dm504c.green, 0.9, dm504c.green, 1.2))
  parts.push(dm504Txt(600, 116, 'the strict pairs —', 9, dm504c.ink, 'start'))
  parts.push(dm504Txt(600, 129, 'A reaches 3, B reaches 4,', 9, dm504c.mid, 'start'))
  parts.push(dm504Txt(600, 142, 'C reaches 2, D and F reach 1', 9, dm504c.mid, 'start'))
  parts.push(dm504Txt(600, 168, '6 + 11 = 17 pairs:', 10, dm504c.ink, 'start', '700'))
  parts.push(dm504Txt(600, 183, 'the transitive closure', 9.5, dm504c.mid, 'start'))
  parts.push(dm504Txt(600, 196, 'of the edge set', 9.5, dm504c.mid, 'start'))
  parts.push(dm504Txt(600, 220, 'a partial order,', 10, dm504c.green, 'start', '700'))
  parts.push(dm504Txt(600, 234, 'closed under', 10, dm504c.green, 'start', '700'))
  parts.push(dm504Txt(600, 248, 'transitivity', 10, dm504c.green, 'start', '700'))
  // bottom audit
  parts.push(dm504Txt(380, 290, 'reflexive \u2713 the empty path · antisymmetric \u2713 a two-way path would be a directed cycle · transitive \u2713 concatenate the walks', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 310, 'every topological order is a linear extension of THIS relation — and this lesson\u2019s seven orders are its seven listings', 10.5, dm504c.tealInk, 'middle'))
  return dm504Svg(760, 326, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the scheduler machine: prerequisites in at the      */
/* left, Kahn's machine in the middle, the order + the plan out        */
/* ------------------------------------------------------------------ */
const dm504F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'THE SCHEDULER MACHINE — PREREQUISITES IN, THE ORDER AND THE PLAN OUT', 12.5, dm504c.ink, 'middle', '700'))
  // panel 1 — the prerequisites
  parts.push(dm504Rect(30, 40, 216, 202, 10, dm504c.panel, 0.6, dm504c.teal, 2))
  parts.push(dm504Txt(138, 62, 'THE PREREQUISITES', 10.5, dm504c.tealInk, 'middle', '700'))
  const mn = (x: number, y: number, s: string, col: string): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="13" fill="${dm504c.paper}" stroke="${col}" stroke-width="2.2"/>`)
    parts.push(dm504Txt(x, y + 4, s, 10, dm504c.ink, 'middle', '700'))
  }
  const me = (x1: number, y1: number, x2: number, y2: number, col: string): void => {
    const len = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len
    parts.push(dm504Arrow(x1 + 15 * ux, y1 + 15 * uy, x2 - 17 * ux, y2 - 17 * uy, col, 1.7))
  }
  me(72, 106, 140, 96, dm504c.teal)
  me(72, 186, 140, 96, dm504c.teal)
  me(140, 96, 204, 96, dm504c.green)
  me(204, 96, 204, 180, dm504c.amber)
  me(72, 186, 140, 198, dm504c.green)
  me(140, 198, 204, 180, dm504c.amber)
  mn(72, 106, 'A', dm504c.teal)
  mn(72, 186, 'B', dm504c.teal)
  mn(140, 96, 'C', dm504c.green)
  mn(140, 198, 'F', dm504c.green)
  mn(204, 96, 'D', dm504c.amber)
  mn(204, 180, 'E', dm504c.red)
  parts.push(dm504Txt(138, 228, 'the register — six rules, one board', 9, dm504c.mid, 'middle'))
  // the machine arrow
  parts.push(dm504Arrow(250, 140, 282, 140, dm504c.amber, 2.6))
  parts.push(dm504Halo(266, 128, 'Kahn\u2019s', 9, dm504c.amber, 'middle', '700'))
  // panel 2 — the machine
  parts.push(dm504Rect(288, 40, 186, 202, 10, dm504c.panel, 0.75, dm504c.green, 2))
  parts.push(dm504Txt(381, 62, 'THE MACHINE', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(381, 88, 'the board: A:0 B:0 C:2 D:1 E:2 F:1', 9, dm504c.ink, 'middle'))
  parts.push(dm504Txt(381, 110, 'the queue opens [A, B]', 9, dm504c.ink, 'middle'))
  parts.push(dm504Txt(381, 132, 'pop \u2192 append \u2192 spend the arrows', 9, dm504c.ink, 'middle'))
  parts.push(dm504Badge(381, 158, '12 unit visits \u2014 O(V + E)', dm504c.white, dm504c.green, dm504c.ink, 8.5))
  parts.push(dm504Txt(381, 184, 'every pop legal, by the invariant', 9, dm504c.tealInk, 'middle'))
  parts.push(dm504Txt(381, 206, 'the tie-break picks among the 7', 9, dm504c.tealInk, 'middle'))
  parts.push(dm504Txt(381, 226, 'a stall names a cycle', 9, dm504c.red, 'middle', '700'))
  // the plan arrow
  parts.push(dm504Arrow(478, 140, 510, 140, dm504c.amber, 2.6))
  parts.push(dm504Halo(494, 128, 'out', 9, dm504c.amber, 'middle', '700'))
  // panel 3 — the plan
  parts.push(dm504Rect(516, 40, 214, 202, 10, dm504c.panel2, 0.75, dm504c.orange, 2))
  parts.push(dm504Txt(623, 62, 'THE PLAN', 10.5, dm504c.orange, 'middle', '700'))
  parts.push(dm504Txt(623, 82, 'the serial order \u2014 one worker:', 9, dm504c.ink, 'middle'))
  const plan = ['A', 'B', 'C', 'D', 'F', 'E']
  for (let j = 0; j < 6; j++) {
    const x = 536 + j * 29
    parts.push(dm504Rect(x, 92, 25, 20, 5, dm504c.white, 1, j === 5 ? dm504c.red : dm504c.green, 1.7))
    parts.push(dm504Txt(x + 12.5, 106, plan[j], 9.5, dm504c.ink, 'middle', '700'))
  }
  parts.push(dm504Txt(623, 136, 'the term plan \u2014 the layers:', 9, dm504c.ink, 'middle', '700'))
  const terms = ['Term 1 \u2014 A, B (the sources)', 'Term 2 \u2014 C, F (layer 1)', 'Term 3 \u2014 D (layer 2)', 'Term 4 \u2014 E (the sink)']
  terms.forEach((t, i) => parts.push(dm504Txt(623, 158 + i * 20, t, 9, dm504c.ink, 'middle')))
  // bottom captions
  parts.push(dm504Txt(380, 266, 'the build system compiles A before C \u00b7 the scheduler runs the ready tasks first \u00b7 the spreadsheet recalculates in dependency order', 10, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 286, 'the serial order serves one worker; the term plan serves as many as the terms can hold \u2014 one machine, two outputs, both honest to every edge', 10, dm504c.tealInk, 'middle'))
  parts.push(dm504Txt(380, 306, 'by book: Algorithms owns the build systems \u00b7 Operating Systems the schedulers \u00b7 Data Structures the lists and queues the machine runs on', 10, dm504c.ink, 'middle'))
  return dm504Svg(760, 322, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the chapter synthesis map: 5.1 → 5.2 → 5.3 →        */
/* 5.4, the four stations with their witnesses, and ch.6 ahead        */
/* ------------------------------------------------------------------ */
const dm504F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'THE CHAPTER IN ONE MAP — THE GRAMMAR, THE PARTITIONS, THE LATTICES, THE SEQUENCES', 12, dm504c.ink, 'middle', '700'))
  const stations: Array<[string, string, string, string, string, string[]]> = [
    ['STATION 5.1', 'Properties and Closures', 'THE GRAMMAR', dm504c.teal, dm504c.panel, [
      'R = {(1,1),(2,2),(3,3),(1,2),(2,3)}',
      'reflexive \u2713 antisymmetric \u2713',
      'NOT symmetric \u00b7 NOT transitive',
      'closures: +(1,3) \u00b7 +(2,1),(3,2)',
      'divisibility {1,2,3,6} \u2014 9 pairs',
      'zero-one matrices \u00b7 digraphs',
      'Warshall \u2014 the CS shelf',
    ]],
    ['STATION 5.2', 'Equivalence, Partitions', 'THE PARTITIONS', dm504c.green, dm504c.panel, [
      'mod 3 on {0..11}: three classes',
      '{0,3,6,9} \u00b7 {1,4,7,10} \u00b7 {2,5,8,11}',
      '[7] = {1, 4, 7, 10}',
      'Bell(3) = 5 \u00b7 Bell(4) = 15',
      '1/2 ~ 2/4 ~ 3/6 \u2014 one rational',
      'the classes: disjoint, exhaustive',
      'the quotient \u2014 three classes',
    ]],
    ['STATION 5.3', 'Partial Orderings, Hasse', 'THE LATTICES', dm504c.amber, dm504c.panel, [
      'lub(2, 3) = 6 \u00b7 glb(2, 3) = 1',
      'the powerset of {a,b,c} \u2014 8 elements',
      'chain \u2205 \u2282 {a} \u2282 {a,b} \u2282 {a,b,c}',
      'antichain 3 \u00b7 Sperner C(4,2) = 6',
      '2 and 3 incomparable \u2014 PARTIAL',
      '{a} \u2228 {b} = {a,b} \u00b7 {a} \u2227 {b} = \u2205',
      'Hasse diagrams \u2014 level by level',
    ]],
    ['STATION 5.4', 'Topological Sorting', 'THE SEQUENCES', dm504c.red, dm504c.panel2, [
      'the register \u2014 6 courses, 6 edges',
      'A: 0, B: 0, C: 2, D: 1, E: 2, F: 1',
      'Kahn\u2019s run: A, B, C, D, F, E',
      'O(V + E) \u2014 6 + 6 = 12 unit visits',
      'exactly 7 valid orders \u2014 the ladder',
      'the 3-cycle wall \u2014 no order exists',
      'reachability \u2014 a partial order',
    ]],
  ]
  stations.forEach(([num, name, role, col, fill, lines], i) => {
    const x = 26 + i * 186
    parts.push(dm504Rect(x, 40, 164, 216, 10, fill, 0.75, col, 2.2))
    parts.push(dm504Txt(x + 82, 62, num, 10.5, col, 'middle', '700'))
    parts.push(dm504Txt(x + 82, 80, name, 8.5, dm504c.ink, 'middle', '700'))
    parts.push(dm504Badge(x + 82, 104, role, dm504c.white, col, col, 8.5))
    lines.forEach((s, j) => parts.push(dm504Txt(x + 82, 132 + j * 18, s, 8, dm504c.ink, 'middle')))
  })
  const links = ['splits', 'ranks', 'runs']
  for (let i = 0; i < 3; i++) {
    const gx = 190 + i * 186
    parts.push(dm504Arrow(gx + 2, 152, gx + 18, 152, dm504c.orange, 2.4))
    parts.push(dm504Halo(gx + 10, 138, links[i], 8, dm504c.orange, 'middle', '700'))
  }
  // the book-ahead banner
  parts.push(dm504Rect(26, 272, 722, 176, 10, dm504c.panel2, 0.7, dm504c.orange, 2.2))
  parts.push(dm504Txt(380, 296, 'THE BOOK AHEAD \u2014 CHAPTER 6: GRAPHS, THE DAG\u2019S BIG SIBLING', 12, dm504c.orange, 'middle', '700'))
  parts.push(dm504Txt(213, 322, 'vertices, edges \u2014 the vocabulary of connection;', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(213, 342, 'connectivity; Euler and Hamilton;', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(213, 362, 'shortest paths \u2014 Dijkstra met; planarity;', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(213, 382, 'coloring \u2014 the chromatic number;', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(213, 402, 'direction removed, the structure kept', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Line(430, 312, 430, 424, dm504c.faint, 1.6))
  parts.push(dm504Txt(575, 322, 'THE SHELF, by book:', 9.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(575, 342, 'Algorithms \u2014 the build systems,', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(575, 362, 'the DAG schedulers;', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(575, 382, 'Operating Systems \u2014 the schedulers,', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(575, 402, 'the ready queue;', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(575, 422, 'Data Structures \u2014 the lists, the queue', 9.5, dm504c.ink, 'middle'))
  return dm504Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a Kahn run on a modified register: the          */
/* edge A→B added — the queue opens with a single node                 */
/* ------------------------------------------------------------------ */
const dm504S1 = (): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'S1 \u2014 KAHN\u2019S RUN ON THE MODIFIED REGISTER \u2014 THE EDGE A\u2192B ADDED', 12.5, dm504c.ink, 'middle', '700'))
  // left panel — the register with the new edge
  parts.push(dm504Rect(30, 40, 240, 214, 10, dm504c.panel, 0.7, dm504c.teal, 2))
  const mn = (x: number, y: number, s: string, col: string): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="14" fill="${dm504c.paper}" stroke="${col}" stroke-width="2.2"/>`)
    parts.push(dm504Txt(x, y + 4, s, 10.5, dm504c.ink, 'middle', '700'))
  }
  const me = (x1: number, y1: number, x2: number, y2: number, col: string): void => {
    const len = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len
    parts.push(dm504Arrow(x1 + 16 * ux, y1 + 16 * uy, x2 - 18 * ux, y2 - 18 * uy, col, 1.9))
  }
  me(72, 100, 152, 88, dm504c.teal)
  me(72, 196, 152, 88, dm504c.teal)
  me(152, 88, 226, 88, dm504c.green)
  me(226, 88, 226, 176, dm504c.amber)
  me(72, 196, 152, 204, dm504c.green)
  me(152, 204, 226, 176, dm504c.amber)
  me(72, 100, 72, 196, dm504c.red)
  mn(72, 100, 'A', dm504c.teal)
  mn(72, 196, 'B', dm504c.teal)
  mn(152, 88, 'C', dm504c.green)
  mn(152, 204, 'F', dm504c.green)
  mn(226, 88, 'D', dm504c.amber)
  mn(226, 176, 'E', dm504c.red)
  parts.push(dm504Halo(52, 150, 'A\u2192B \u2014 new', 8.5, dm504c.red, 'middle', '700'))
  parts.push(dm504Txt(150, 236, 'seven edges now \u2014 B: 0 \u2192 1', 9.5, dm504c.red, 'middle', '700'))
  // right panel — the trace
  parts.push(dm504Rect(280, 40, 450, 214, 10, dm504c.white, 0.9, dm504c.green, 2))
  parts.push(dm504Txt(505, 62, 'THE TRACE \u2014 THE QUEUE OPENS {A} ALONE', 10.5, dm504c.ink, 'middle', '700'))
  const trace = [
    'pop A \u2014 B: 1 \u2192 0 (enters) \u00b7 C: 2 \u2192 1',
    'pop B \u2014 C: 1 \u2192 0 \u00b7 F: 1 \u2192 0 (both enter)',
    'pop C \u2014 D: 1 \u2192 0 (enters)',
    'pop D \u2014 E: 2 \u2192 1',
    'pop F \u2014 E: 1 \u2192 0 (enters)',
    'pop E \u2014 the board is clear \u2192 A, B, C, D, F, E \u2713',
  ]
  trace.forEach((t, i) => parts.push(dm504Txt(505, 88 + i * 24, t, 10, i === 5 ? dm504c.green : dm504c.ink, 'middle', i === 5 ? '700' : '600')))
  parts.push(dm504Txt(505, 236, 'the same canonical order \u2014 now FORCED at the opening', 9.5, dm504c.tealInk, 'middle'))
  // bottom
  parts.push(dm504Txt(380, 276, 'the opening fork is gone: A must lead, B must follow (C and F both wait on B), and only the tail {C, D, F} keeps its freedom', 10, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 296, 'the order census falls 7 \u2192 3 \u2014 A B C D F E, A B C F D E, A B F C D E; the visit census runs 6 + 7 = 13, the same law on seven edges', 10, dm504c.tealInk, 'middle'))
  return dm504Svg(760, 310,
    'Solution figure: Kahn\u2019s run on the modified register with the edge A to B added \u2014 the queue opens with A alone, the run is A B C D F E, the order census falls to three',
    'Left panel: the register drawn with the six original edges plus the new red edge A to B entering B, with the census note B zero to one. Right panel: the six-step trace \u2014 pop A while B falls to zero and enters and C falls to one; pop B while C and F fall to zero and enter; pop C, D falls to zero; pop D, E falls to one; pop F, E falls to zero and enters; pop E, the board clear, the order A B C D F E. Bottom lines: the opening fork is gone, the order census falls from seven to three, and the visit census runs six plus seven equals thirteen.',
    parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a cycle detected: the edge E→B added, the        */
/* ring B→C→D→E→B closed, the queue stalls after A                     */
/* ------------------------------------------------------------------ */
const dm504S2 = (): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'S2 \u2014 THE CYCLE DETECTED \u2014 THE EDGE E\u2192B ADDED, THE QUEUE STALLS', 12.5, dm504c.ink, 'middle', '700'))
  // left panel — the modified register with the ring
  parts.push(dm504Rect(30, 36, 340, 262, 10, dm504c.panel2, 0.6, dm504c.red, 2.2))
  parts.push(dm504Txt(200, 54, 'THE MODIFIED REGISTER \u2014 E\u2192B IN RED', 10, dm504c.red, 'middle', '700'))
  const mn = (x: number, y: number, s: string, col: string): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="14" fill="${dm504c.paper}" stroke="${col}" stroke-width="2.2"/>`)
    parts.push(dm504Txt(x, y + 4, s, 10.5, dm504c.ink, 'middle', '700'))
  }
  const me = (x1: number, y1: number, x2: number, y2: number, col: string, w = 2): void => {
    const len = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len
    parts.push(dm504Arrow(x1 + 16 * ux, y1 + 16 * uy, x2 - 18 * ux, y2 - 18 * uy, col, w))
  }
  me(75, 78, 158, 88, dm504c.teal)
  me(75, 150, 158, 92, dm504c.orange)
  me(172, 96, 258, 144, dm504c.orange)
  me(255, 160, 185, 205, dm504c.orange)
  me(155, 210, 90, 162, dm504c.red, 2.6)
  parts.push(dm504Smooth([[76, 165], [104, 252], [142, 270], [156, 272]], dm504c.green, 2))
  me(170, 260, 170, 232, dm504c.green)
  mn(75, 68, 'A', dm504c.teal)
  mn(75, 150, 'B', dm504c.orange)
  mn(170, 85, 'C', dm504c.green)
  mn(270, 152, 'D', dm504c.amber)
  mn(170, 218, 'E', dm504c.red)
  mn(170, 275, 'F', dm504c.green)
  parts.push(dm504Halo(240, 246, 'the ring: B\u2192C\u2192D\u2192E\u2192B', 9, dm504c.red, 'middle', '700'))
  // right panel — the trace
  parts.push(dm504Rect(390, 36, 340, 262, 10, dm504c.white, 0.9, dm504c.teal, 2))
  parts.push(dm504Txt(560, 60, 'THE TRACE \u2014 AND THE STALL', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(560, 88, 'the census: B: 0 \u2192 1 (the new edge enters B)', 10, dm504c.ink, 'middle'))
  parts.push(dm504Txt(560, 112, 'the queue opens {A} \u2014 A is the only source', 10, dm504c.ink, 'middle'))
  parts.push(dm504Txt(560, 136, 'pop A: C falls 2 \u2192 1 \u2014 nothing reaches 0', 10, dm504c.ink, 'middle'))
  parts.push(dm504Txt(560, 162, 'the queue EMPTIES \u2014 emitted 1 of 6', 10.5, dm504c.red, 'middle', '700'))
  parts.push(dm504Rect(410, 178, 300, 34, 8, dm504c.panel2, 1, dm504c.red, 2.4))
  parts.push(dm504Txt(560, 200, 'A CYCLE REMAINS \u2014 NO ORDER', 11.5, dm504c.red, 'middle', '700'))
  parts.push(dm504Txt(560, 230, 'the ring: B\u2192C\u2192D\u2192E\u2192B \u2014 E\u2192B closes it', 10, dm504c.ink, 'middle'))
  parts.push(dm504Txt(560, 252, 'F waits on B \u2014 stuck with the ring', 10, dm504c.ink, 'middle'))
  parts.push(dm504Txt(560, 278, 'not a crash \u2014 a certificate', 9.5, dm504c.tealInk, 'middle'))
  // bottom
  parts.push(dm504Txt(380, 318, 'Kahn\u2019s is the detector: emitted &lt; V means a cycle remains \u2014 the machine that finds orders also certifies their absence', 10.5, dm504c.ink, 'middle', '700'))
  return dm504Svg(760, 334,
    'Solution figure: the cycle detected \u2014 the edge E to B added closes the ring B C D E B, the queue stalls after popping A, and no order exists',
    'Left panel: the register drawn with the new red edge E to B closing the orange ring B to C, C to D, D to E, E to B; A sits above feeding C; F hangs below the ring on a green curve from B and feeds E; a red label names the ring. Right panel: the trace \u2014 the census B zero to one, the queue opening with A alone, A\u2019s pop dropping C from two to one, the queue emptying with one of six emitted, a red banner reading a cycle remains, no order, the ring named, F stuck, and the note that the stall is a certificate, not a crash. The bottom line states the detector law.',
    parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — an order counted: the edge A→F added —          */
/* 7 − 1 = 6, the one killed order struck through                      */
/* ------------------------------------------------------------------ */
const dm504S3 = (): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'S3 \u2014 THE ORDER COUNTED \u2014 THE EDGE A\u2192F ADDED: 7 \u2212 1 = 6', 12.5, dm504c.ink, 'middle', '700'))
  // the fork root
  parts.push(dm504Badge(380, 54, 'the fork: A or B first', dm504c.panel, dm504c.ink, dm504c.ink, 9.5))
  parts.push(dm504Smooth([[380, 66], [300, 70], [240, 76], [212, 82]], dm504c.teal, 2.2))
  parts.push(dm504Smooth([[380, 66], [460, 70], [520, 76], [548, 82]], dm504c.amber, 2.2))
  // A-first panel
  parts.push(dm504Rect(40, 86, 340, 100, 10, dm504c.panel, 0.65, dm504c.teal, 2))
  parts.push(dm504Txt(210, 104, 'A-FIRST \u2014 3 ORDERS, ALL LEGAL', 9.5, dm504c.tealInk, 'middle', '700'))
  const aRows = [['A', 'B', 'C', 'D', 'F', 'E'], ['A', 'B', 'C', 'F', 'D', 'E'], ['A', 'B', 'F', 'C', 'D', 'E']]
  aRows.forEach((row, i) => {
    const y = 122 + i * 22
    row.forEach((c, j) => {
      const x = 76 + j * 32
      parts.push(dm504Rect(x, y - 10, 26, 18, 5, dm504c.white, 1, c === 'F' ? dm504c.orange : c === 'E' ? dm504c.red : dm504c.green, 1.6))
      parts.push(dm504Txt(x + 13, y + 3.5, c, 9, dm504c.ink, 'middle', '700'))
    })
    parts.push(dm504Txt(288, y + 3.5, ['C-D-F tail', 'F floats mid', 'F floats early'][i], 8.5, dm504c.mid, 'start'))
  })
  // B-first panel
  parts.push(dm504Rect(380, 86, 340, 128, 10, dm504c.panel2, 0.65, dm504c.amber, 2))
  parts.push(dm504Txt(550, 104, 'B-FIRST \u2014 4 CANDIDATES, 3 SURVIVE', 9.5, dm504c.amber, 'middle', '700'))
  const bRows = [['B', 'A', 'C', 'D', 'F', 'E'], ['B', 'A', 'C', 'F', 'D', 'E'], ['B', 'A', 'F', 'C', 'D', 'E']]
  bRows.forEach((row, i) => {
    const y = 122 + i * 22
    row.forEach((c, j) => {
      const x = 416 + j * 32
      parts.push(dm504Rect(x, y - 10, 26, 18, 5, dm504c.white, 1, c === 'F' ? dm504c.orange : c === 'E' ? dm504c.red : dm504c.green, 1.6))
      parts.push(dm504Txt(x + 13, y + 3.5, c, 9, dm504c.ink, 'middle', '700'))
    })
    parts.push(dm504Txt(628, y + 3.5, ['legal', 'legal', 'legal'][i], 8.5, dm504c.green, 'start', '700'))
  })
  // the killed order
  const kRow = ['B', 'F', 'A', 'C', 'D', 'E']
  const ky = 194
  kRow.forEach((c, j) => {
    const x = 416 + j * 32
    parts.push(dm504Rect(x, ky - 10, 26, 18, 5, dm504c.panel, 0.5, dm504c.red, 1.4))
    parts.push(dm504Txt(x + 13, ky + 3.5, c, 9, dm504c.red, 'middle', '700'))
  })
  parts.push(dm504Line(412, ky, 610, ky, dm504c.red, 2.6))
  parts.push(dm504Txt(628, ky + 3.5, 'killed', 8.5, dm504c.red, 'start', '700'))
  parts.push(dm504Txt(550, 212, 'F(2) before A(3) \u2014 A\u2192F broken', 8.5, dm504c.red, 'middle', '700'))
  // verdict banner
  parts.push(dm504Rect(90, 228, 580, 36, 9, dm504c.panel, 0.95, dm504c.orange, 2.2))
  parts.push(dm504Txt(380, 251, '6 valid orders \u2014 every survivor seats A before F; an added edge only deletes', 11, dm504c.orange, 'middle', '700'))
  // bottom
  parts.push(dm504Txt(380, 286, 'counting by the ladder is honest bookkeeping: audit each of the seven against the new law A\u2192F \u2014 six pass, one fails', 10, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 306, 'the subset DP agrees: the recount from the empty set returns 6 \u2014 engine-checked, as every number in this lesson is', 10, dm504c.tealInk, 'middle'))
  return dm504Svg(760, 322,
    'Solution figure: the order counted \u2014 with the edge A to F added, the fork tree shows three legal A-first orders, three legal B-first orders, and one killed order B F A C D E struck through, for a total of six',
    'A fork badge reading the fork A or B first sits at top centre, with smooth teal and amber branches down to two panels. The teal A-first panel lists three chip sequences, A B C D F E, A B C F D E, A B F C D E, each tagged with its F position and marked legal. The amber B-first panel lists B A C D F E, B A C F D E, B A F C D E, each marked legal, and below them the struck-through sequence B F A C D E with a red line through it, tagged killed, with the note F second before A third breaks A to F. An orange banner totals six valid orders, every survivor seating A before F, an added edge only deletes. Bottom lines note the audit of the seven against the new law and the DP recount.',
    parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 5.4 — the chapter synthesis close        */
/* ------------------------------------------------------------------ */
export const lessonDm504: Lesson = {
  id: 'dm-topological-sorting',
  number: '5.4',
  title: 'Topological Sorting: Order for the Algorithm',
  concepts: [
    'the DAG',
    "Kahn's algorithm",
    'the in-degree census',
    'linear extensions',
    'cycle detection',
    'the precedence relation',
  ],
  objectives: [
    'Define the directed acyclic graph and the topological order, and compute the in-degree census of the course register A→C, B→C, C→D, D→E, B→F, F→E — A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 — naming the sources and the sink.',
    "Run Kahn's algorithm on the register step by step — the queue of in-degree-0 courses, the alphabetical tie-break — producing the canonical order A, B, C, D, F, E, and audit its cost as O(V + E): 6 + 6 = 12 unit visits.",
    "Count the register's linear extensions — exactly 7, engine-pinned — by the fork analysis and the subset DP, and read the multiplicity as the partial order's freedom between the chain's single order and the antichain's 720.",
    "Detect cycles by Kahn's stall — the 3-cycle A→B→C→A has every in-degree 1, the queue starts empty, and no order exists — and state the equivalence: a topological order exists exactly when the digraph is a DAG.",
    "Prove the bridge in both directions — a DAG's reachability relation is a partial order closed under transitivity, the transitive closure of 5.1 — and show every topological order is a linear extension of that relation.",
    'Read the chapter off one page — 5.1 the grammar, 5.2 the partitions, 5.3 the lattices, 5.4 the sequences, each with its engine-pinned witnesses — and name what each station carries into chapter 6, the graphs.',
  ],
  prerequisites: ['dm-partial-orderings-and-hasse-diagrams'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter closes with a machine                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'A chapter that opened with grammar closes with a machine. Lesson 5.1, Properties and Closures, built the grammar — the four laws a relation may obey, the closure machine that buys the missing ones, and the two representations, zero-one matrices and digraphs, that store the pairs. Lesson 5.2, Equivalence Relations and Partitions, built the partitions — the residue classes of congruence mod 3, the Bell census 5 and 15, and the fraction relation that makes one rational out of many fractions. Lesson 5.3, Partial Orderings and Hasse Diagrams, built the rankings — divisibility on {1, 2, 3, 6} with lub(2, 3) = 6 and glb(2, 3) = 1, the powerset lattice, Sperner\u2019s antichain C(4,2) = 6, and the Hasse diagrams that draw a partial order level by level. This lesson builds the chapter\u2019s fourth register: the SEQUENCES. A partial order ranks its elements partially; a registrar, a compiler and a scheduler each need something stricter — a LIST, one course or one task per line, that no edge of the partial order may contradict. The question is old and practical: given the precedence, produce the plan.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine before a word of this prose existed. First, the problem stated: the partial order that needs a linear respect, the directed acyclic graph defined, and the course register introduced — six courses, six edges, the exact ground every machine below runs on. Second, Kahn\u2019s algorithm: the queue of in-degree-0 nodes, the canonical run A, B, C, D, F, E worked step by step with the in-degrees falling, and the cost census O(V + E) — 6 + 6 = 12 unit visits, each edge scanned exactly once. Third, the seven orders: the linear-extension census, all seven listed, the subset DP that counts them, and the multiplicity read as the partial order\u2019s freedom between the chain\u2019s 1 and the antichain\u2019s 720. Fourth, the cycle wall: the 3-cycle A→B→C→A, where every in-degree is 1, the queue starts empty, and NO order exists — and Kahn\u2019s doubling as the cycle detector. Fifth, the bridge: the DAG\u2019s reachability relation is a partial order closed under transitivity — 5.1\u2019s transitive closure, 5.3\u2019s Hasse picture — and every topological order is a linear extension of it. Sixth, the chapter in one page: the synthesis census that reads 5.1, 5.2, 5.3 and 5.4 off a single card, and the book\u2019s map re-issued, with chapter 6\u2019s graphs at the door.',
    },
    /* -------------------------------------------------------------- */
    /* 1. FROM ORDER TO SEQUENCE                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Order to Sequence' },
    {
      kind: 'para',
      text: 'The chapter\u2019s story has run on relations, and this final station begins with a bureaucratic scene every student knows. The registrar holds six courses — call them A, B, C, D, E, F — and six prerequisite rules: A→C, B→C, C→D, D→E, B→F, F→E. The arrow reads \u201cbefore\u201d: A→C says course A must come before course C; D→E says D before E; B→F and F→E say B before F before E. A student asks for a single list — one course per term, six terms, no doubling back — that breaks no rule. That list, if it exists, is the deliverable of this lesson: a SEQUENCING of a partial order, one line per element, every edge respected. Lesson 5.3 drew partial orders as Hasse diagrams and ranked their levels; the registrar\u2019s question is the forced next step — not \u201cis this pair comparable?\u201d but \u201cline them ALL up, in some order that the whole diagram allows\u201d. The mathematics says yes, such a list always exists for a finite partial order. The engineering question — and the reason this lesson is titled for the algorithm — is how a machine finds it, how fast, and what happens when the rules themselves are broken.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Directed acyclic graph (DAG)',
      text: 'A directed graph (digraph) is a set V of vertices with a set E of ordered pairs, the edges $u \\to v$ — each arrow leaving one vertex and entering another. The graph is ACYCLIC when no directed cycle exists: there is no sequence $v_1 \\to v_2 \\to \\cdots \\to v_k \\to v_1$ following arrows head to tail. Thus a DAG is a digraph whose arrows always point \u201cforward\u201d in some consistent sense — the formal object underneath every precedence system, from course prerequisites to build dependencies. The register of this lesson is a DAG on six vertices and six edges; section four exhibits, for contrast, the smallest digraph that is NOT one.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Topological order (topological sort)',
      text: 'A topological order of a digraph $G = (V, E)$ is a linear ordering of all the vertices such that for every directed edge $u \\to v$, the vertex $u$ appears somewhere before the vertex $v$ in the listing. Thus the listing is a total arrangement that RESPECTS every arrow — the arrow\u2019s tail never lands after its head. An equivalent phrasing: a sequence $v_1, v_2, \\ldots, v_n$ with $i < j$ whenever an edge $v_i \\to v_j$ exists. The census question of this chapter now has its algorithmic face: WHICH total orders respect the partial information, HOW MANY are there, and WHICH one should a machine produce first.',
    },
    {
      kind: 'figure',
      caption: 'The course register drawn: six courses A, B, C, D, E, F as ringed nodes, six edges A→C, B→C, C→D, D→E, B→F, F→E as arrows, and the four layers of the longest-path census — layer 0 holds the two sources A and B, layer 1 holds C and F, layer 2 holds D, layer 3 holds E, the unique sink. The arrow is the precedence: A→C reads \u201cbefore\u201d, not \u201cafter\u201d.',
      svg: dm504F1(
        'The course register: six nodes in four layers joined by six directed edges A to C, B to C, C to D, D to E, B to F, F to E',
        'Six circular nodes carry the letters A through F. Layer bands run vertically: layer 0 on the left holds A and B, the sources; layer 1 holds C above and F below; layer 2 holds D; layer 3 on the right holds E, the sink. Teal arrows A to C and B to C enter C; a green arrow C to D runs to layer 2; amber arrows D to E and F to E converge on E; a green arrow B to F runs to F. Each edge is labelled with its pair. Captions state that the arrow is the precedence and that layers count the longest path from a source.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the drawing before any machine touches it. Two courses have no arrows entering — A and B, the SOURCES, the courses a student may take first. One course has no arrows leaving — E, the SINK, the course everything (transitively) funnels into: D and F both point at it, C points at D, and B points at F. The register sorts itself into four layers by longest path from a source: A and B in layer 0, C and F in layer 1, D in layer 2, E in layer 3. And the picture should look familiar, because 5.3 drew exactly this shape: levelled, no arrow crossing a level downward, nothing redundant drawn. Check the redundancy honestly — no edge of the six is implied by a longer route (A reaches D only through C; B reaches E only through C or through F), so the register is its own transitive reduction: it IS a Hasse diagram, drawn left-to-right with arrowheads added. That is the bridge to this station\u2019s deepest claim, arriving in section five: a DAG is a partial order in work clothes, and its Hasse picture is the drawing you are looking at.',
    },
    {
      kind: 'para',
      text: 'The machine that is coming does not read the drawing, though — it reads a BOARD: the in-degree census, one number per course. The in-degree of a course is the count of arrows ENTERING it — the number of unmet prerequisites, the number of rules that must be satisfied before the course may open. Run the census by hand on the register: C is entered by A→C and B→C, so C carries 2; E is entered by D→E and F→E, so E carries 2; D is entered once, by C→D; F is entered once, by B→F; A and B are entered by nothing. The census line reads A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 — six numbers, the board Kahn\u2019s algorithm will open on, and the first pinned register of this lesson. Figure F2 draws the six panels.',
    },
    {
      kind: 'figure',
      caption: 'The in-degree census, panel by panel: A with no arrows in (in-degree 0, a source), B with none (0, a source), C entered from A and B (2), D entered from C (1), E entered from D and F (2 — the sink, drawn warm), F entered from B (1). The census line A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 is the board the algorithm opens on; in-degree counts the unmet prerequisites.',
      svg: dm504F2(
        'The in-degree census in six panels: the arrows into each course counted — A zero, B zero, C two, D one, E two, F one',
        'Six panels, one per course. Each panel shows the course as a ringed letter, the entering arrows drawn from their source labels, a white badge with the in-degree, the feeder note, and the role: A and B are sources with dashed no-arrows-in notes; C is entered from A and B; D from C; E from D and F and is marked the sink; F from B. Bottom lines give the census A zero, B zero, C two, D one, E two, F one, and the reading that in-degree zero means ready now.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The in-degree, the source, and the sink',
      text: 'The in-degree of a vertex $v$ is the number of edges entering it: $\\mathrm{indeg}(v) = |\\{u : (u, v) \\in E\\}|$; dually, the out-degree counts the edges leaving. A vertex of in-degree 0 is a SOURCE — nothing precedes it, it is ready immediately; a vertex of out-degree 0 is a SINK — nothing follows it. Thus on the register A and B are the two sources, E is the unique sink, and the census line A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 is exactly the sorted statement of \u201chow many rules gate each course\u201d — the board every scheduler in this lesson is run on.',
    },
    {
      kind: 'table',
      caption: 'The in-degree census of the course register — the board Kahn\u2019s algorithm opens on. Read the rows: the sources A and B are ready at the start, the interior courses wait on their feeders, and the sink E waits on everything upstream of it. The right column names the role each course plays in every run below.',
      head: ['the course', 'the arrows in', 'the in-degree', 'the role'],
      rows: [
        ['A', 'none', '0', 'a source — ready at the start'],
        ['B', 'none', '0', 'a source — ready at the start'],
        ['C', 'A→C, B→C', '2', 'interior — waits on both sources'],
        ['D', 'C→D', '1', 'interior — waits on C'],
        ['E', 'D→E, F→E', '2', 'the sink — waits on D and F, precedes nothing'],
        ['F', 'B→F', '1', 'interior — waits on B'],
      ],
    },
    {
      kind: 'example',
      title: 'Two transcripts at the registrar\u2019s window — one accepted, one rejected',
      steps: [
        'Take the first transcript, B, A, F, C, D, E, and number the seats: B(1), A(2), F(3), C(4), D(5), E(6).',
        'Check all six edges: A→C — seat 2 before 4 ✓; B→C — 1 before 4 ✓; C→D — 4 before 5 ✓; D→E — 5 before 6 ✓; B→F — 1 before 3 ✓; F→E — 3 before 6 ✓. Six for six — a valid topological order.',
        'Take the second, A, B, C, E, D, F: seats A(1), B(2), C(3), E(4), D(5), F(6).',
        'Check: A→C ✓, B→C ✓, C→D — 3 before 5 ✓, D→E — 5 before 4 ✗. The edge D→E is broken: E is seated before its own prerequisite D. And F→E — 6 before 4 ✗ as well.',
        'Conclude: the first transcript graduates — it is the sixth seat of the seven-order ladder of section three; the second is rejected — E arrived too early, seated before both D and F.',
      ],
      answer: 'B, A, F, C, D, E is valid — all six edges respected; A, B, C, E, D, F is invalid — both D→E and F→E broken, E seated fourth while D sits fifth and F sixth.',
    },
    {
      kind: 'para',
      text: 'Notice what the example proved on the way past: the valid listing is not unique. B, A, F, C, D, E passed the audit, and so will several others — the engine that pinned this chapter\u2019s numbers counted them before this prose was written, and the count is exactly SEVEN. Seven legal transcripts, one register. That multiplicity is not a defect of the method; it is the partial order\u2019s own freedom showing through — every incomparable pair is a choice the registrar may make either way. Section three counts the seven and names what the count means. But first, the machine: given the register, produce one valid order, quickly, every time. The machine is Kahn\u2019s algorithm, and it is four lines of pseudocode deep.',
    },

    /* -------------------------------------------------------------- */
    /* 2. KAHN'S ALGORITHM                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: "Kahn's Algorithm" },
    {
      kind: 'para',
      text: 'The idea is almost embarrassingly simple, which is why it survives in every build system and scheduler in the industry: a course with no unmet prerequisites can be taken NOW. Formalize \u201cno unmet prerequisites\u201d as in-degree 0, keep a queue of such ready courses, and repeat: take one ready course, list it, and cross its arrows off the board — each crossing-out drops a neighbour\u2019s in-degree by one, and any neighbour that falls to 0 becomes ready and joins the queue. When the queue runs dry, either every course is listed (a valid topological order, by construction) or some courses remain stuck (a cycle — section four\u2019s wall). The method is due to A. B. Kahn, published in 1962 for sorting large networks, and it has been the standard machine ever since — the CS shelf\u2019s Algorithms book teaches it as the gateway to graph algorithms, and Data Structures stores it on adjacency lists with a plain queue. Here is the whole machine, in the pseudocode dialect 2.1 fixed for this book.',
    },
    {
      kind: 'algorithm',
      title: "Kahn's algorithm — the topological sorting machine (1962)",
      lines: [
        { code: 'GIVEN a digraph G = (V, E) stored as adjacency lists', note: 'the register: V = {A, B, C, D, E, F}, E = {A→C, B→C, C→D, D→E, B→F, F→E}' },
        { code: 'CENSUS the board: compute indeg(v) for every v', note: 'one pass over the lists — the register reads A: 0, B: 0, C: 2, D: 1, E: 2, F: 1' },
        { code: 'QUEUE every v with indeg(v) = 0 — the ready courses', note: 'the register opens with A and B, the two sources' },
        { code: 'WHILE the queue is nonempty:', note: 'on the register the loop body runs exactly six times' },
        { code: '  POP u — the tie-break chooses among equals — and append u to the order', note: 'alphabetical tie-break: A before B at the opening fork' },
        { code: '  FOR each edge u→v leaving u: decrement indeg(v)', note: 'each edge is scanned exactly once — at its tail\u2019s removal' },
        { code: '    IF indeg(v) = 0 THEN enqueue v — v is now ready', note: 'C enters only at B\u2019s removal, falling 2 → 1 → 0' },
        { code: 'RETURN the order if its length is V; ELSE a cycle remains', note: 'emitted fewer than V is the cycle detector — the wall of section four' },
      ],
      note: 'Twelve unit visits on the register — six removals plus six edge scans, the O(V + E) law priced below. The tie-break is free choice among ready nodes: it picks WHICH valid order comes out, never WHETHER the order is valid.',
    },
    {
      kind: 'para',
      text: 'Run it on the register, step by step, with the alphabetical tie-break — when the queue holds several ready courses, pop the alphabetically first. The board opens at the census: A: 0, B: 0, C: 2, D: 1, E: 2, F: 1. The queue opens with the two sources, A and B. FIRST POP: A. Scan A\u2019s one out-edge A→C; the board\u2019s C falls 2 → 1 — C is closer but not ready; the queue holds [B]; the order so far is A. SECOND POP: B. Scan B\u2019s two out-edges: B→C takes C from 1 to 0, and C enters the queue; B→F takes F from 1 to 0, and F enters too. The queue reads [C, F]; the order is A, B. THIRD POP: the tie-break compares C and F and pops C. Scan C→D; D falls 1 → 0 and enters; the queue reads [D, F]. FOURTH POP: the tie-break compares D and F and pops D. Scan D→E; E falls 2 → 1 — not ready, since F is still outstanding; the queue holds [F]. FIFTH POP: F. Scan F→E; E falls 1 → 0 and enters; the queue holds [E]. SIXTH POP: E — the sink, whose scan finds no out-edges, the board is clear, and the loop ends. The canonical order: A, B, C, D, F, E. Figure F3 draws the six removals with the board falling beside them.',
    },
    {
      kind: 'figure',
      caption: 'Kahn\u2019s queue trace on the register — the six removals in order: pop A (C falls 2→1), pop B (C falls 1→0 and enters; F falls 1→0 and enters), pop C (D falls 1→0), pop D (E falls 2→1), pop F (E falls 1→0), pop E (the board clear). The queue column shows the ready set at each step; the order column grows A, B, C, D, F, E — the canonical run; the tie-break notes mark the three forks. The banner prices the run: six removals plus six edge scans = 6 + 6 = 12 unit visits.',
      svg: dm504F3(
        "Kahn's canonical run traced in six steps: each pop, the in-degree falls, the queue changes, and the order grows to A B C D F E",
        'A table of six rows under column headers step, the pop, the board falls, the queue, the order so far. Row one pops A while C falls from two to one, the queue holding B. Row two pops B while C falls to zero and F falls to zero, the queue holding C and F. Row three pops C, D falls to zero, the queue holds D and F. Row four pops D, E falls from two to one, the queue holds F. Row five pops F, E falls to zero, the queue holds E. Row six pops E and the board is clear, the order reading A B C D F E with a check mark. Tie-break notes mark the three forks where the alphabetical rule chose. A banner totals twelve unit visits, six removals plus six edge scans, the O of V plus E law.',
      ),
    },
    {
      kind: 'para',
      text: 'Why is the output always legal? The invariant, stated once: a course enters the queue only when its in-degree hits 0, that is, only when every one of its predecessors has already been popped — so when the course itself is popped and appended, every arrow into it points backward in the listing, from an earlier seat to this one. By induction along the listing, EVERY edge is respected: the tail was always removed before the head. The machine cannot produce an invalid order, whatever the tie-break does — freedom at the forks, never freedom at the edges. The same invariant explains the completeness half of section four\u2019s theorem: in a DAG the queue never stalls before V courses are listed, because a nonempty DAG (or any nonempty remainder) always contains a source — the claim the cycle wall will test to destruction.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: "Kahn's law — the cost census",
      text: 'With the digraph stored as adjacency lists, Kahn\u2019s algorithm runs in $O(V + E)$: the census pass costs one visit per node and one per edge; each vertex is enqueued at most once (in-degrees only fall, and 0 is reached at most once); and each edge $u \\to v$ is scanned exactly once — when its tail $u$ is popped. Thus the main loop performs exactly $V$ removals plus $E$ edge scans. On the register: $6 + 6 = 12$ unit visits. The initialization census repeats the same $V + E$ reading, so the whole machine is $2(V + E)$ unit visits — linear in the size of the graph, and proved in full at the L6 rung of the exercises.',
    },
    {
      kind: 'para',
      text: 'Price the law against the alternatives, the way 2.1 priced the linear search against the tournament. The register\u2019s census runs 6 + 6 = 12 unit visits — the honest count, removals plus scans. A lazier storage changes the law: keep the digraph as a zero-one MATRIX (the representation 5.1 catalogued) and finding u\u2019s out-edges means scanning a whole row, V reads per pop, V pops — $V^2 = 36$ visits on six courses, and the gap only grows: a build system with ten thousand modules pays a hundred million matrix reads against Kahn\u2019s hundred thousand list visits. This is why Data Structures owns the adjacency list as the DAG\u2019s native costume, and why 2.2\u2019s Big-O census matters: $O(V + E)$ is the linear rung for sparse graphs, $O(V^2)$ the quadratic rung that same input wears under matrix storage — the same problem, two costumes, two laws.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Kahn, 1962 — the sort that schedules the world',
      text: 'Arthur B. Kahn published \u201cTopological Sorting of Large Networks\u201d in the Communications of the ACM in 1962, while the computers of the day were already drowning in dependent jobs. The paper\u2019s contribution is exactly the machine above: count the arrows in, queue the ready, spend the arrows as you go. Its descendants are everywhere a dependency lives — the build system that compiles a module only after its includes (the make utility\u2019s whole architecture is Kahn\u2019s queue wearing a config file); the Operating Systems scheduler that runs a task when its inputs are ready; the spreadsheet that recalculates a cell only after the cells it references. Each of those systems is a register, a board and a queue — and each keeps the same silent vigil at section four\u2019s wall: a dependency cycle is a build that never finishes, a task that never starts, a cell that cannot be priced.',
    },
    {
      kind: 'para',
      text: 'Watch the machine at work in its native costumes \u2014 one picture, three systems. The prerequisites enter at the left: the register, the board it opens on. Kahn\u2019s machine sits in the middle: the census, the queue, the pops, the arrows spent, twelve unit visits, the invariant standing guard at every step. The plan exits at the right in TWO forms, and the distinction matters to every real system: the SERIAL order \u2014 one worker, one course at a time, A, B, C, D, F, E \u2014 and the TERM plan, the layer census read as a parallel schedule: {A, B} in the first term, {C, F} in the second, {D} in the third, {E} in the fourth. The build system wants the serial order (compile one module at a time); the registrar with four teaching slots wants the term plan. One machine, two outputs, both honest to every edge \u2014 and both, always, one stall away from the wall.',
    },
    {
      kind: 'figure',
      caption: 'The scheduler machine: the register\u2019s six edges enter at the left; Kahn\u2019s machine runs in the middle \u2014 the board A: 0, B: 0, C: 2, D: 1, E: 2, F: 1, the queue opening [A, B], pop \u2192 append \u2192 spend the arrows, 12 unit visits at O(V + E), every pop legal by the invariant; the plan exits at the right as the serial order A, B, C, D, F, E for one worker and as the term plan \u2014 Term 1 {A, B}, Term 2 {C, F}, Term 3 {D}, Term 4 {E} \u2014 for as many parallel workers as the terms can hold.',
      svg: dm504F7(
        'The scheduler machine: prerequisites in, Kahn\u2019s machine in the middle, the serial order and the term plan out',
        'Three panels joined by amber arrows. The left teal panel holds the register drawn small \u2014 six ringed courses and six arrows. The middle green panel holds the machine: the in-degree board, the queue opening with A and B, the pop-append-spend loop, a badge reading twelve unit visits at O of V plus E, the invariant note, the tie-break note, and the stall note. The right orange panel holds the plan: six chips reading A B C D F E for the serial order, and the term plan \u2014 term one A and B, term two C and F, term three D, term four E. Bottom captions name the build system, the scheduler and the spreadsheet, the two outputs, and the shelf by book.',
      ),
    },
    {
      kind: 'para',
      text: 'One honesty remains before the counting section: the canonical run is a CHOICE. At the opening fork the queue held A and B, and the alphabetical tie-break popped A; a reverse-alphabetical tie-break would pop B first and walk the register to a different legal order — B, F, A, C, D, E, which the audit of section one\u2019s example style will confirm edge by edge. The tie-break never decides legality — the invariant owns that — it only decides WHICH of the legal orders the machine hands back. So the natural next question is the registrar\u2019s: how many legal orders ARE there? The engine\u2019s answer, pinned before this lesson was written: exactly seven. The next section earns that number twice — once by the fork analysis, once by the counting machine.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE SEVEN ORDERS                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Seven Orders' },
    {
      kind: 'para',
      text: 'The registrar\u2019s census question: how many legal transcripts does the register admit? The engine answered before this prose was written \u2014 the linear-extension count of the register is exactly SEVEN \u2014 and a lesson that teaches the counting must earn the number, not quote it. Two derivations follow. The first is a hand analysis, three moves long, that a student can run in an exam hall. The second is the dynamic-programming machine the engine itself ran \u2014 the same recurrence, tabulated over subsets \u2014 which generalizes to any partial order on any ground set. Both land on 7, and both explain WHY 7: the count is the register\u2019s freedom, priced \u2014 two sources at the opening fork, one floating course in the tail, and the sink pinned to the last seat.',
    },
    {
      kind: 'derivation',
      title: 'The seven orders, derived \u2014 the register\u2019s linear-extension census',
      statement: 'Count the valid topological orders of the register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E \u2014 the engine\u2019s answer is 7; here is the hand derivation that earns it.',
      steps: [
        {
          label: 'Pin the tail',
          formula: 'E \\text{ sits last in every valid order}',
          explanation: 'E is entered by D\u2192E and F\u2192E; D is entered by C\u2192D; C is entered by A and B; F is entered by B. Walking backward from E visits every other course first \u2014 so all five must precede it, and the count reduces to the five courses {A, B, C, D, F} under the four constraints A\u2009<\u2009C, B\u2009<\u2009C, C\u2009<\u2009D, B\u2009<\u2009F, with E appended at the end.',
        },
        {
          label: 'Split on the opening seat',
          formula: '\\min = \\{A, B\\}',
          explanation: 'Only A and B have no predecessors among the five \u2014 every valid order opens A-first or B-first. This single fork is the whole count: the two branches never meet again, and every order belongs to exactly one.',
        },
        {
          label: 'The A-first branch',
          formula: 'A \\text{ first} \\;\\Rightarrow\\; B \\text{ second} \\;\\Rightarrow\\; 3 \\text{ tails}',
          explanation: 'After A, the only minimal course is B (both C and F wait on B). After A, B, the residue {C, D, F} carries only the constraint C\u2009<\u2009D \u2014 F floats \u2014 giving three tails: C D F, C F D, F C D. Three orders: A B C D F E, A B C F D E, A B F C D E.',
        },
        {
          label: 'The B-first branch',
          formula: 'B \\text{ first} \\;\\Rightarrow\\; A \\text{ or } F; \\quad 3 + 1 = 4',
          explanation: 'After B the minimal courses are A and F. Take A: the residue {C, D, F} gives the same three tails as before. Take F: A must follow (C still waits on A), then C, then D \u2014 exactly one order, B F A C D E. Four orders: B A C D F E, B A C F D E, B A F C D E, B F A C D E.',
        },
        {
          label: 'Add the branches',
          formula: '3 + 4 = 7',
          explanation: 'The A-first family carries 3, the B-first family 4 \u2014 exactly 7 valid orders, the number the engine\u2019s subset DP returned before this prose existed. The DP agrees branch for branch: its memo table is this analysis, tabulated.',
        },
      ],
      result: 'Exactly 7 valid topological orders \u2014 A B C D F E, A B C F D E, A B F C D E, B A C D F E, B A C F D E, B A F C D E, B F A C D E \u2014 the register\u2019s freedom, engine-counted and hand-earned.',
    },
    {
      kind: 'figure',
      caption: 'The seven orders ladder, all seven linear extensions listed under their two branches: the A-first branch holds three orders (A B C D F E \u2014 the canonical run \u2014 A B C F D E, A B F C D E) and the B-first branch holds four (B A C D F E, B A C F D E, B A F C D E, and the lone B F A C D E). The floating course F \u2014 ringed warm \u2014 marks each order\u2019s free choice; E closes every line. The freedom census: a chain would force 1, the antichain frees 720, the register pins exactly 7.',
      svg: dm504F4(
        'The seven orders ladder: all seven linear extensions of the register listed in two branches \u2014 three A-first orders and four B-first orders',
        'Two panelled branches. The teal A-first branch lists three orders as chip sequences: A B C D F E, A B C F D E, A B F C D E, each tagged \u2014 the canonical run, F floats before D, F floats before C. The amber B-first branch lists four: B A C D F E, B A C F D E, B A F C D E, B F A C D E, tagged with the B-A mirrors and the lone B-F-A line. The first chip of each order is coloured by its branch, the F chip ringed warm, E red. Bottom lines give the freedom census: a chain forces one order, the antichain frees seven hundred twenty, the register pins exactly seven.',
      ),
    },
    {
      kind: 'para',
      text: 'The second derivation is the machine the engine ran, and it is worth meeting in its own right because it is the general counter. Define $f(S)$ as the number of ways to complete a listing once the set $S$ of courses has already been seated: if $S$ is everything, the completion count is 1 (nothing left to choose); otherwise sum $f$ over every AVAILABLE course \u2014 a course not yet seated whose predecessors all sit in $S$ \u2014 because the next seat may be filled by any of them and the rest of the listing is counted by the subproblem. The recurrence tabulates the fork analysis over the $2^6 = 64$ subsets of {A, B, C, D, E, F}, and it returns $f(\\varnothing) = 7$: seven empty-board choices, exactly the ladder of Figure F4. This is 5.3\u2019s linear-extension count wearing computational clothes \u2014 the number $e(P)$ the lattices chapter could define but not yet compute.',
    },
    {
      kind: 'equation',
      latex: 'f(S) \\;=\\; \\sum_{v \\,\\in\\, \\mathrm{avail}(S)} f\\!\\left(S \\cup \\{v\\}\\right), \\qquad f(V) = 1, \\qquad f(\\varnothing) = 7',
      note: 'The subset DP: $\\mathrm{avail}(S)$ is the set of unseated courses whose predecessors all sit in $S$ \u2014 exactly Kahn\u2019s queue, snapshot at state $S$. On the register the DP returns 7 from the empty set; the memo table holds one entry per subset, $2^6 = 64$ boards in all.',
    },
    {
      kind: 'para',
      text: 'Price the two machines against each other, the way 2.2 priced the census classes. FINDING one order is cheap: Kahn\u2019s runs $O(V + E)$ \u2014 on the register, 12 unit visits and one legal transcript out the door. COUNTING all the orders is dear: the subset DP visits up to $2^V$ boards and branches within each \u2014 on the register, 64 boards; on a twenty-course register, over a million; on a real curriculum, astronomically more. The gap is honest and permanent \u2014 the general counting problem is known to be far harder than the finding problem (a census the literature prices as #P-complete, the counting cousin of NP-complete). The practitioner\u2019s conclusion: a build system needs only one order, so it pays the linear census; the exam grader who asks HOW MANY orders exists to make you run the fork analysis by hand \u2014 and the exercises below run it at every level.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The multiplicity is the partial order\u2019s freedom',
      text: 'Count the linear extensions and you have priced how PARTIAL the order is. A chain \u2014 every pair comparable, 5.3\u2019s total order \u2014 admits exactly 1 listing: no freedom at all. An antichain on six elements \u2014 no pair comparable \u2014 admits all $6! = 720$ listings: total freedom. The register sits between: exactly 7. Thus the count $e(P)$ is a dial from comparability to independence \u2014 and the seven is no accident of arithmetic but the two-fork shape of the register\u2019s own Hasse diagram: two sources, one floating course, one pinned sink. When an exam adds an edge to a register, the count can only FALL (an added constraint deletes orders, never adds them) \u2014 the L4\u2013L5 ladder below drills exactly that census.',
    },

    /* -------------------------------------------------------------- */
    /* 4. THE CYCLE WALL                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Cycle Wall' },
    {
      kind: 'para',
      text: 'Everything above leaned on a quiet assumption \u2014 that the rules are consistent, that no course is (transitively) its own prerequisite. Break it, and the wall appears. Take three courses and three edges: A\u2192B, B\u2192C, C\u2192A \u2014 the 3-cycle. Run the census: A is entered by C\u2192A, B is entered by A\u2192B, C is entered by B\u2192C \u2014 every in-degree is 1, and no course is ready. Kahn\u2019s queue starts EMPTY: the while-loop never executes, the emitted list holds 0 of 3 courses, and the machine halts with its honest verdict \u2014 no topological order exists. Figure F5 draws the wall: on the left the cycle, each node entered exactly once; on the right, the empty queue and the verdict.',
    },
    {
      kind: 'figure',
      caption: 'The cycle wall: the 3-cycle A\u2192B\u2192C\u2192A on the left, every course entered exactly once (the census A: 1, B: 1, C: 1, ringed in red); on the right, the machine\u2019s verdict \u2014 the queue starts EMPTY, the loop never runs, emitted 0 of 3, and no topological order exists. Any listing would need A before B before C before A \u2014 seats cannot fall all the way around a circle. Kahn\u2019s doubles as the detector: fewer emitted than V means a cycle remains.',
      svg: dm504F5(
        'The cycle wall: the three-cycle A to B to C back to A, every in-degree one, the queue starting empty, no topological order',
        'Left panel: a red triangle of three ringed nodes A, B, C joined by red arrows A to B, B to C, C to A, each node badged in one, with the note that every course is entered and nothing is ready. Right panel, the machine\u2019s verdict: the census line A one, B one, C one; an amber queue box reading the queue starts empty; the line emitted zero of three, the loop never runs; a red banner reading no topological order exists, with the note that the register is unorderable rather than the machine failing. Bottom lines state the around-the-circle impossibility and the detector reading.',
      ),
    },
    {
      kind: 'para',
      text: 'The wall is not a quirk of the machine \u2014 no listing exists for ANY method to find, and the reason is worth saying slowly, because it is the L6 proof in miniature. Suppose a listing of {A, B, C} existed, and read the edges against it: A\u2192B forces A\u2019s seat before B\u2019s; B\u2192C forces B\u2019s before C\u2019s; C\u2192A forces C\u2019s before A\u2019s. Chaining the three: A before B before C before A \u2014 the first course would have to sit strictly before itself, which no linear order allows. The contradiction needs no algorithm, only the definition of a listing; the cycle wall is the pigeonhole of order itself (the 4.1 instinct, arriving where least expected). One direction of the chapter\u2019s closing theorem is already on the table: a digraph with a directed cycle admits no topological order.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The order\u2013DAG equivalence (the chapter\u2019s closing law)',
      text: 'A finite digraph admits a topological order IF AND ONLY IF it is a DAG. The two directions: (\u21d0 is impossible) \u2014 a cycle forces seats to increase all the way around a closed loop, as the 3-cycle just showed; (\u21d2 is constructive) \u2014 every finite DAG has a source (walk backward from any node: the walk cannot stop at entered nodes forever without revisiting one, and a revisit is a cycle), so remove a source, prepend it to the order of the smaller DAG that remains, and induct. Thus Kahn\u2019s algorithm is not one way to find an order \u2014 it is the equivalence made executable, one source at a time. Both directions are proved in full at the L6 rung of the exercises.',
    },
    {
      kind: 'para',
      text: 'Cycle detection BY Kahn\u2019s, stated as a procedure: run the machine; if the emitted list is shorter than V, the unemitted remainder contains a directed cycle \u2014 and the machine has not crashed, it has CERTIFIED. Run the detector on a register with the edge E\u2192B added (a seventh rule \u2014 the registrar\u2019s classic mistake): the census reads B: 1 now, the queue opens with A alone, A\u2019s pop drops C from 2 to 1, and the queue empties \u2014 emitted 1 of 6, five courses stuck. Name the culprit: the new edge E\u2192B closes the spine B\u2192C\u2192D\u2192E into the 4-cycle B\u2192C\u2192D\u2192E\u2192B, with F hanging off B and stuck alongside it. The build system\u2019s \u201ccircular dependency\u201d error, the scheduler\u2019s deadlock report, the spreadsheet\u2019s circular reference warning \u2014 each is this emitted-count check, wearing industry clothes. The exercise ladder runs this exact trace at L4 with its own figure.',
    },
    {
      kind: 'para',
      text: 'And the wall, once named, can be broken \u2014 the practical point of the detector. Delete any ONE edge of the 3-cycle and orderability returns: delete A\u2192B and the chain C\u2192A\u2192B remains, admitting the single order C, A, B; delete B\u2192C and the chain A\u2192B\u2192C admits A, B, C; delete C\u2192A and the chain \u2014 wait, delete C\u2192A and the edges A\u2192B, B\u2192C remain: the chain A\u2192B\u2192C again admits A, B, C. Careful bookkeeping matters even here: delete A\u2192B and the survivors are B\u2192C, C\u2192A \u2014 the chain B\u2192C\u2192A, whose one order is B, C, A. Every single deletion leaves a 3-chain, and a chain admits exactly one listing \u2014 three doors out of the wall, one per edge. The wall was the cycle, nothing else; the exam\u2019s favourite phrasing is the reverse question \u2014 which edge, deleted, restores an order? \u2014 and the answer is always: any edge OF THE CYCLE.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The classic error \u2014 \u201cevery digraph can be sorted\u201d',
      text: 'The false law: \u201csome course must always be ready, so a topological order always exists.\u201d The truth: only ACYCLICITY guarantees a ready course \u2014 the 3-cycle has every in-degree 1 and the queue starts empty. The second classic error follows the first: reading the stall as a machine failure (\u201cthe algorithm crashed\u201d). It did not \u2014 it halted, in finite time, with a certificate: the emitted count, shorter than V, NAMES the cycle\u2019s existence. The honest exam phrasings: \u201cwhich addition makes the register unorderable?\u201d (any edge closing a directed loop \u2014 E\u2192B on our register); \u201chow does Kahn\u2019s detect the cycle?\u201d (the queue stalls before V removals); \u201cwhich deletion restores orderability?\u201d (any edge of the cycle).',
    },
    {
      kind: 'para',
      text: 'One question remains, and it is the chapter\u2019s own closing move: WHAT IS A DAG, structurally? The answer is the bridge back to 5.1 and 5.3 in one line: a DAG is a partial order in work clothes. Define the reachability relation on the register\u2019s courses \u2014 u R v exactly when a directed path runs from u to v (including the empty path, so every course reaches itself). This is 5.1\u2019s transitive closure of the edge set, computed on the digraph representation 5.1 catalogued: the six edges close into the pairs their paths can walk. Audit it against the property census: REFLEXIVE \u2014 the empty path (the diagonal pairs); ANTISYMMETRIC \u2014 a path u\u2026v together with a path v\u2026u would assemble a directed cycle, which the DAG forbids; TRANSITIVE \u2014 concatenate the walks. Three laws, all paid \u2014 reachability is a partial order, closed under transitivity by its own construction. Figure F6 draws the bridge as a grid.',
    },
    {
      kind: 'figure',
      caption: 'The bridge: on the left, the register\u2019s six edges; through the middle, 5.1\u2019s closure machine; on the right, the reachability relation as a 6 \u00d7 6 grid \u2014 the diagonal pairs (reflexive, the empty path) tinted teal, the eleven strict pairs A\u2192C, A\u2192D, A\u2192E, B\u2192C, B\u2192D, B\u2192E, B\u2192F, C\u2192D, C\u2192E, D\u2192E, F\u2192E in green: 6 + 11 = 17 pairs in all, the transitive closure of the edge set. The audit line: reflexive \u2713 the empty path \u00b7 antisymmetric \u2713 a two-way path would be a directed cycle \u00b7 transitive \u2713 concatenate the walks \u2014 a partial order, closed under transitivity.',
      svg: dm504F6(
        'The bridge: the register\u2019s edges closed by 5.1\u2019s transitive closure into the reachability relation \u2014 a 6 by 6 grid with the reflexive diagonal and eleven strict pairs',
        'Left: the register drawn small, six ringed courses and six arrows, labelled the edges, the precedence. An amber arrow labelled closure, 5.1\u2019s machine, leads right. Right: a six-by-six grid with row and column heads A through F; the diagonal cells tinted teal with check marks for the reflexive pairs; eleven green cells marked with arrows for the strict reachability pairs \u2014 A reaches C, D, E; B reaches C, D, E, F; C reaches D, E; D reaches E; F reaches E. A legend counts six plus eleven equals seventeen pairs and names the relation a partial order closed under transitivity. The bottom audit line lists the three properties with their reasons.',
      ),
    },
    {
      kind: 'para',
      text: 'The bridge carries the chapter\u2019s whole arc across in two steps. Step one: the seven orders of section three are exactly the LINEAR EXTENSIONS of this reachability relation \u2014 5.3 defined a linear extension as a total order that respects a partial order, and a listing that respects every edge respects every path (paths are edges concatenated), so topological orders of the register and linear extensions of its reachability are one and the same census: seven. Step two: the register, drawn level by level, is its own transitive reduction \u2014 no edge is implied by a longer path \u2014 so the drawing of Figure F1 IS the Hasse diagram of the partial order it induces, arrowheads included. The two halves of chapter 5\u2019s order world meet here: 5.3 drew the lattices statically, ranked and levelled; 5.4 runs them dynamically, as boards, queues and plans. And the sibling book\u2019s echo: 4.3\u2019s recurrences closed their registers by a characteristic machine; this chapter\u2019s registers close by a queue machine \u2014 two chapters, two machines, the same house shape.',
    },

    /* -------------------------------------------------------------- */
    /* 5. THE CHAPTER IN ONE PAGE                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter in One Page' },
    {
      kind: 'para',
      text: 'Walk the chapter once, at reading speed, with every witness named. Lesson 5.1, Properties and Closures, built the GRAMMAR: the pinned relation R = {(1,1), (2,2), (3,3), (1,2), (2,3)} \u2014 reflexive, antisymmetric, NOT symmetric, NOT transitive; the transitive closure adding exactly (1,3); the symmetric closure adding exactly (2,1) and (3,2); the divisibility relation on {1, 2, 3, 6} \u2014 9 pairs, reflexive, antisymmetric, transitive, a partial order already; zero-one matrices and digraphs as the two representations; and Warshall named for the CS shelf. Lesson 5.2, Equivalence Relations and Partitions, built the PARTITIONS: congruence mod 3 on {0..11} with its classes {0, 3, 6, 9}, {1, 4, 7, 10}, {2, 5, 8, 11}; the class [7] = {1, 4, 7, 10}; the law [a] = [b] iff a ~ b (7 ~ 1); Bell(3) = 5, Bell(4) = 15; and the fraction relation 1/2 ~ 2/4 ~ 3/6 \u2014 one rational, many fractions. Lesson 5.3, Partial Orderings and Hasse Diagrams, built the LATTICES: divisibility on {1, 2, 3, 6} with lub(2, 3) = 6 and glb(2, 3) = 1; the powerset of {a, b, c} \u2014 8 elements, the chain of length 4, the middle antichain 3; Sperner at n = 4: C(4,2) = 6; 2 and 3 incomparable, the PARTIAL made visible; the joins and meets; the Hasse diagrams. This lesson built the SEQUENCES: the register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E; the in-degree census A: 0, B: 0, C: 2, D: 1, E: 2, F: 1; Kahn\u2019s canonical run A, B, C, D, F, E at O(V + E) \u2014 6 + 6 = 12 unit visits; exactly 7 valid orders; the 3-cycle A\u2192B\u2192C\u2192A with no order at all; and the reachability bridge \u2014 a partial order closed under transitivity. The synthesis census reads the four lessons off one card:',
    },
    {
      kind: 'table',
      caption: 'The chapter\u2019s synthesis census \u2014 the required one-page card. Read it by rows: 5.1 built the grammar, 5.2 built the partitions, 5.3 built the lattices, 5.4 built the sequences; read it by columns: every witness was engine-pinned before prose existed, and each station\u2019s machine is the one the next station inherits. The chapter\u2019s shape is the table\u2019s shape: one object \u2014 the relation \u2014 four faces.',
      head: ['the station', 'what it built', 'this chapter\u2019s witnesses', 'what it now carries'],
      rows: [
        ['5.1 \u2014 Properties and Closures', 'the grammar: the laws a relation may keep', 'R = {(1,1),(2,2),(3,3),(1,2),(2,3)} \u2014 reflexive, antisymmetric, NOT symmetric, NOT transitive; the closures (+(1,3); +(2,1),(3,2)); divisibility on {1, 2, 3, 6} \u2014 9 pairs; zero-one matrices and digraphs; Warshall named', 'the property laws every later relation is audited by \u2014 and the closure machine this lesson\u2019s bridge runs'],
        ['5.2 \u2014 Equivalence Relations and Partitions', 'the partitions: the classes that carve the set', 'mod 3 on {0..11}: {0, 3, 6, 9}, {1, 4, 7, 10}, {2, 5, 8, 11}; [7] = {1, 4, 7, 10}; [a] = [b] iff a ~ b (7 ~ 1); Bell(3) = 5, Bell(4) = 15; 1/2 ~ 2/4 ~ 3/6', 'the definition law (reflexive AND symmetric AND transitive) and the quotient set \u2014 the symmetric half of the relation world'],
        ['5.3 \u2014 Partial Orderings and Hasse Diagrams', 'the lattices: the orders that rank', 'divisibility on {1, 2, 3, 6}: lub(2, 3) = 6, glb(2, 3) = 1; the powerset of {a, b, c} \u2014 8 elements, chain of length 4, antichain 3; Sperner C(4,2) = 6; 2 and 3 incomparable; Hasse diagrams', 'the partial orders whose linear extensions this lesson counts \u2014 the Hasse picture the register redraws with arrows'],
        ['5.4 \u2014 Topological Sorting', 'the sequences: the partial orders run as lists', 'the register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E; the census A: 0, B: 0, C: 2, D: 1, E: 2, F: 1; Kahn\u2019s A, B, C, D, F, E; O(V + E) \u2014 6 + 6 = 12; exactly 7 orders; the 3-cycle: no order; reachability \u2014 a partial order closed under transitivity', 'the algorithm \u2014 the machine that reads a partial order as a plan \u2014 and the door into chapter 6\u2019s graphs'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The chapter synthesis map: four stations \u2014 5.1 the grammar (the property census, the closures, divisibility\u2019s 9 pairs, Warshall), 5.2 the partitions (the mod-3 classes, the Bell census, the fraction relation), 5.3 the lattices (the lub/glb witnesses, the powerset, Sperner, the incomparables), 5.4 the sequences (the register, the census, Kahn\u2019s run, the seven orders, the wall, the bridge) \u2014 joined by the chapter\u2019s logic: the symmetric half splits, the antisymmetric half ranks, the ranking runs. Beneath, the book ahead: chapter 6, graphs \u2014 the DAG\u2019s big sibling \u2014 and the shelf by book.',
      svg: dm504F8(
        'The chapter in one map: four stations \u2014 the grammar, the partitions, the lattices, the sequences \u2014 joined by splits, ranks, runs arrows, above a book-ahead banner naming chapter 6 graphs and the shelf by book',
        'Four station panels left to right. The teal station 5.1, Properties and Closures, labelled THE GRAMMAR, lists the pinned relation, its properties, the closures, the divisibility census of nine pairs, the two representations, and Warshall. The green station 5.2, Equivalence and Partitions, labelled THE PARTITIONS, lists the mod-3 classes, the class of seven, the Bell numbers, the fraction relation, the partition laws, and the quotient. The amber station 5.3, Partial Orderings and Hasse, labelled THE LATTICES, lists the lub and glb witnesses, the powerset census, the chain, the antichain and Sperner, the incomparable pair, the join and meet, and the Hasse diagrams. The red station 5.4, Topological Sorting, labelled THE SEQUENCES, lists the register, the in-degree census, Kahn\u2019s run, the twelve unit visits, the seven orders, the cycle wall, and the reachability bridge. Orange arrows read splits, ranks, runs. A lower banner names chapter 6 graphs \u2014 vertices, edges, connectivity, Euler and Hamilton, Dijkstra, planarity, coloring \u2014 and the shelf: Algorithms for the build systems, Operating Systems for the schedulers, Data Structures for the lists and queues.',
      ),
    },
    {
      kind: 'para',
      text: 'And the book\u2019s map, re-issued from the chapter\u2019s opening station. CHAPTER 6 takes the book to Graphs: the Mathematics of Connections \u2014 the DAG\u2019s big sibling. The DAG arrives with its direction as given; chapter 6 studies the connection itself: vertices and edges, the vocabulary of graphs; representation and isomorphism (adjacency matrices met again, owned jointly with Linear Algebra); connectivity; the Euler and Hamilton path questions; planarity and coloring; and shortest paths, where Dijkstra\u2019s algorithm is met formally. Every tool of this chapter transfers: the digraph representation of 5.1, the path-walking of this lesson\u2019s reachability, the in-degree census, even the cycle vocabulary \u2014 an Euler circuit is a closed walk, and the K\u00f6nigsberg bridge question is a degree census away. The CS shelf receives the reader by book: Algorithms, for the DAG schedulers and the build systems whose machine this lesson ran, and for the shortest-path family chapter 6 previews; Operating Systems, for the schedulers and the ready queues that are Kahn\u2019s queue wearing a timeslice; Data Structures, for the adjacency lists and the queue implementations every run of this chapter assumed. The reader who has walked all four stations can now audit a relation\u2019s laws, partition by equivalence, rank by a partial order, and RUN the ranking as a plan \u2014 four skills, one book, chapter five complete.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The chapter\u2019s creed \u2014 one object, four faces',
      text: 'State the chapter\u2019s creed once at the close. A relation is a set of pairs; what you can DO with it depends on which laws it keeps. Keep the symmetric laws \u2014 reflexive, symmetric, transitive \u2014 and the relation partitions its ground set into classes, the world of 5.2. Keep the ranking laws \u2014 reflexive, antisymmetric, transitive \u2014 and the relation is a partial order, drawn as a Hasse diagram, its lattices priced, the world of 5.3. Close it \u2014 the transitive closure of 5.1 \u2014 and any digraph\u2019s reachability relation is exactly such an order, whenever the digraph is acyclic. Run it \u2014 linearly, every edge respected \u2014 and the partial order becomes a sequence, the world of 5.4: counted (seven), found (twelve unit visits), certified (the wall). Four faces, one object \u2014 and every number on the card was pinned before its prose was written, the house way and the mathematician\u2019s way at once: verify first, then speak.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'The examination register for this lesson has three question families, and the GATE CS syllabus asks all three. FAMILY ONE, the run: trace Kahn\u2019s on a small register \u2014 the census, the queue at each step, the in-degree falls, the tie-break\u2019s choices \u2014 and price it (the unit-visit census, $O(V + E)$). FAMILY TWO, the count: how many valid orders does a (usually modified) register admit \u2014 the fork analysis, pinned to a small number by the grader\u2019s engine. FAMILY THREE, the wall: which register is unorderable, which edge closes a cycle, which deletion restores orderability, and what the machine emits at the stall. The modified-register census below is the grader\u2019s whole playbook on this lesson\u2019s ground \u2014 four additions to the register, three that prune the ladder, one that walls it \u2014 and the exercise ladder drills all three families at the L4 and L5 rungs with the exam\u2019s own choose-and-refute format.',
    },
    {
      kind: 'table',
      caption: 'The modified-register census \u2014 the exam grader\u2019s four moves on one card. Each added edge prunes the seven-order ladder monotonically (a constraint can only delete orders, never add one) until the fourth addition closes a directed loop and deletes the ladder entire. The in-degree change names the board the machine opens on; the verdict names the census.',
      head: ['the added edge', 'the census change', 'valid orders', 'the verdict'],
      rows: [
        ['A\u2192F', 'F: 1 \u2192 2', '6', 'one order dies \u2014 B F A C D E seats F before A'],
        ['C\u2192F', 'F: 1 \u2192 2', '4', 'three orders die \u2014 every order seating F before C'],
        ['A\u2192B', 'B: 0 \u2192 1', '3', 'the B-first branch dies whole \u2014 7 \u2212 4 = 3'],
        ['E\u2192B', 'B: 0 \u2192 1', 'none', 'the cycle B\u2192C\u2192D\u2192E\u2192B \u2014 the queue stalls after A'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS register \u2014 the traps, named',
      text: 'Trap one: in-degree versus out-degree \u2014 the census question\u2019s wrong options are always the out-degrees wearing the in-degree\u2019s coat (B\u2019s out-degree 2 is the classic plant). Trap two: valid versus canonical \u2014 B, A, C, D, F, E is a legal order but not the alphabetical-tie-break run; the tie-break picks among the seven, and the question asks WHICH. Trap three: the count versus the cost \u2014 exactly 7 orders but 12 unit visits: one is a census of the ladder, the other of the machine, and the distractors swap them. Trap four: the stall versus the crash \u2014 the E\u2192B register does not fail; it emits A, halts, and certifies the 4-cycle B\u2192C\u2192D\u2192E\u2192B. Trap five: monotonicity \u2014 an added edge can never RAISE the order count; the option above 7 is always wrong. Every one of these is drilled with choose-and-refute at the L4\u2013L5 rungs below.',
    },
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The census, cold: the in-degree of every course in the register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E is:',
          options: [
            'A: 0, B: 0, C: 2, D: 1, E: 2, F: 1',
            'A: 0, B: 1, C: 2, D: 1, E: 2, F: 0',
            'A: 0, B: 0, C: 2, D: 1, E: 1, F: 2',
            'A: 1, B: 0, C: 2, D: 2, E: 1, F: 1',
            'A: 0, B: 0, C: 1, D: 2, E: 2, F: 1',
          ],
          answer: 0,
          explain: 'Count the arrowheads, course by course: C is entered by A\u2192C and B\u2192C \u2014 in-degree 2; E is entered by D\u2192E and F\u2192E \u2014 in-degree 2; D is entered by C\u2192D alone \u2014 1; F by B\u2192F alone \u2014 1; A and B by nothing \u2014 0 each. The census line A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 is the board Kahn\u2019s opens on. Refute (b): B\u2019s two arrows OUT (to C and F) have been counted as arrows in \u2014 B is a source with in-degree 0 \u2014 and F\u2019s census is transposed with it; the classic out-degree plant. Refute (c): E and F swapped \u2014 E is the double-entered one (from D and F); F is entered once (from B); the sink and the floater interchanged. Refute (d): in- and out-degrees mixed throughout \u2014 A: 1 reads A\u2019s out-edge as an entry, and D: 2 counts C\u2192D plus D\u2019s own exit toward E; the board confuses gates with departures. Refute (e): C and D transposed \u2014 C is the course both sources feed (2), D the one C alone feeds (1); reversing them reverses the register\u2019s spine.',
        },
        {
          q: 'Kahn\u2019s algorithm runs on the register with the alphabetical tie-break (when several courses are ready, pop the alphabetically first). The canonical run removes the courses in the order:',
          options: [
            'A, B, C, D, F, E',
            'A, B, C, D, E, F',
            'B, A, C, D, F, E',
            'A, B, C, F, D, E',
            'A, B, F, C, D, E',
          ],
          answer: 0,
          explain: 'Run the machine: the queue opens with both sources, {A, B}, and the tie-break pops A first \u2014 C falls 2 \u2192 1. Pop B: C falls 1 \u2192 0 and enters; F falls 1 \u2192 0 and enters \u2014 the queue reads {C, F}. Pop C (alphabetical): D falls 1 \u2192 0. Pop D: E falls 2 \u2192 1. Pop F: E falls 1 \u2192 0 and enters. Pop E. The canonical order: A, B, C, D, F, E \u2014 six removals, six edge scans, twelve unit visits. Refute (b): E before F violates F\u2192E \u2014 E enters the queue only when its in-degree reaches 0, and F\u2019s pop is what spends the last arrow into E; the sink cannot precede its feeder. Refute (c): B, A, C, D, F, E is a VALID order (the fourth seat of the seven-order ladder) but not the canonical run \u2014 the opening queue held A and B together, and the alphabetical tie-break pops A; the error reads a legal transcript as the machine\u2019s transcript. Refute (d): A, B, C, F, D, E is valid (the second seat) but not canonical \u2014 after C\u2019s pop the queue held {D, F}, and the tie-break pops D before F. Refute (e): A, B, F, C, D, E is valid (the third seat) but not canonical \u2014 after B\u2019s pop the queue held {C, F}, and the tie-break pops C before F.',
        },
        {
          q: 'The census of freedom: how many valid topological orders does the register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E admit?',
          options: [
            '1',
            '3',
            '7',
            '12',
            '720',
          ],
          answer: 2,
          explain: 'Run the fork analysis: E is pinned last (D and F both feed it, and everything feeds them), so the count reduces to {A, B, C, D, F} under A before C, B before C, C before D, B before F. The A-first branch: A, then B (both C and F wait on B), then the tail {C, D, F} with only C before D \u2014 three tails. The B-first branch: B, then A (three tails) or F (one tail, B F A C D) \u2014 four. Total 3 + 4 = 7, the engine-counted census. Refute (a): 1 is the CHAIN\u2019s count \u2014 a total order admits exactly one listing \u2014 and the register is not a chain: A and B are incomparable sources, so choice exists from the first seat. Refute (b): 3 is the A-first branch alone \u2014 the analysis stopped halfway and forgot the B-first family of four; it is also the census of the A\u2192B-modified register, a different question. Refute (d): 12 is the COST census \u2014 6 + 6 unit visits of Kahn\u2019s machine \u2014 worn as a count of orders; the visits and the listings are different registers. Refute (e): 720 = 6! is the ANTICHAIN\u2019s count \u2014 with no edges at all, every permutation is valid; the register\u2019s six edges prune 713 of the 720.',
        },
        {
          q: 'The 3-cycle A\u2192B\u2192C\u2192A walks into Kahn\u2019s machine. What happens?',
          options: [
            'The queue opens with A \u2014 some node of a cycle always has in-degree 0',
            'The run emits A, B, C, then stalls \u2014 a partial order',
            'The cycle admits exactly one order, A, B, C',
            'Every in-degree is 1, the queue starts empty, and no topological order exists',
            'Kahn\u2019s machine cannot see the cycle \u2014 it loops forever',
          ],
          answer: 3,
          explain: 'Count the arrowheads: A is entered by C\u2192A, B by A\u2192B, C by B\u2192C \u2014 every in-degree is 1, no course is ready, the queue starts EMPTY, the while-loop never runs, and the machine emits 0 of 3: the cycle verdict. No listing exists at all, by the around-the-circle argument: A before B before C before A is impossible in a linear order. Refute (a): in a directed cycle every node has an entering edge from its predecessor \u2014 the hope that some node must be a source is exactly what acyclicity guarantees and the cycle destroys. Refute (b): the run emits NOTHING \u2014 the first pop never happens; a machine cannot emit A when A\u2019s in-degree is 1. Refute (c): A, B, C respects A\u2192B and B\u2192C but breaks C\u2192A \u2014 C would need to sit before A, and it sits after; around the circle each course precedes the next and its own predecessor at once. Refute (e): Kahn\u2019s always halts \u2014 the queue either pops one node or the machine stops; the stall is the honest verdict, not a hang, and the emitted count (0 < 3) is the certificate.',
        },
        {
          q: 'Kahn\u2019s law, priced on the register: with the adjacency-list accounting, the main loop performs how many unit visits?',
          options: [
            '6 \u2014 the node removals alone',
            '36 \u2014 V times E',
            '18 \u2014 every node once and every edge twice',
            '11 \u2014 the strict reachability pairs',
            '12 \u2014 6 node removals plus 6 edge scans: O(V + E)',
          ],
          answer: 4,
          explain: 'Account honestly: each of the six courses is popped exactly once \u2014 six removals, since a course is enqueued only when its in-degree hits 0 and in-degrees only fall \u2014 and each of the six edges is scanned exactly once, when its tail is popped \u2014 six scans. The main-loop census: 6 + 6 = 12 unit visits, the O(V + E) law on this ground. Refute (a): the removals alone are V = 6; the edge scans are the law\u2019s other half, and a census that omits them has priced half the machine. Refute (b): V \u00d7 E = 36 double-counts by nesting the loops in imagination \u2014 no pass runs the nodes inside the edges; each edge is touched once total, at its tail\u2019s removal. Refute (c): 18 scans every edge twice \u2014 as though both endpoints read it \u2014 but only the popping tail walks an out-list; the head is touched only as a counter decrement. Refute (d): 11 is the strict REACHABILITY census \u2014 the transitive closure\u2019s off-diagonal pairs of Figure F6 \u2014 a different count on the same register; the machine reads edges, not closures.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises \u2014 The Topological Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the two definitions this lesson runs on, then compute the register\u2019s census cold: (i) what is a directed acyclic graph, and what must a topological order respect; (ii) the in-degree of every course in the register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E; (iii) which courses are the sources, and which is the sink?',
            solution: [
              'Recall the definitions: a directed acyclic graph is a digraph \u2014 directed edges \u2014 containing no directed cycle; a topological order is a listing of all the vertices in which every edge u\u2192v seats u somewhere before v.',
              'Count the arrowheads, course by course: A is entered by none (0); B by none (0); C by A\u2192C and B\u2192C (2); D by C\u2192D (1); E by D\u2192E and F\u2192E (2); F by B\u2192F (1).',
              'Read the roles off the census: A and B, with in-degree 0, are the sources \u2014 ready at the start; E, with out-degree 0, is the unique sink \u2014 it precedes nothing and everything (transitively) precedes it.',
              'Conclude the census line: A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 \u2014 the pinned board Kahn\u2019s algorithm opens on.',
            ],
            answer: 'A DAG is a directed graph with no directed cycle; a topological order lists every edge u\u2192v with u before v; the census reads A: 0, B: 0, C: 2, D: 1, E: 2, F: 1, with A and B the sources and E the sink.',
          },
          {
            q: 'Two candidate transcripts arrive at the registrar. Check each against all six edges of the register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E: (i) A, B, F, C, D, E; (ii) F, A, B, C, D, E. Verdict, with the broken edges named.',
            solution: [
              'Take (i) and number the seats: A(1), B(2), F(3), C(4), D(5), E(6).',
              'Check the six edges: A\u2192C \u2014 1 before 4 \u2713; B\u2192C \u2014 2 before 4 \u2713; C\u2192D \u2014 4 before 5 \u2713; D\u2192E \u2014 5 before 6 \u2713; B\u2192F \u2014 2 before 3 \u2713; F\u2192E \u2014 3 before 6 \u2713. Six for six \u2014 a valid order (the third seat of the ladder).',
              'Take (ii): F(1), A(2), B(3), C(4), D(5), E(6).',
              'Check: A\u2192C \u2713; B\u2192C \u2713; C\u2192D \u2713; D\u2192E \u2713; F\u2192E \u2713 \u2014 but B\u2192F \u2014 3 before 1 \u2717: F is seated before its own prerequisite B. One break is enough.',
              'Conclude: (i) valid \u2014 A, B, F, C, D, E respects every edge; (ii) invalid \u2014 B\u2192F is broken, the floater F dragged to the front.',
            ],
            answer: '(i) valid \u2014 all six edges respected; (ii) invalid \u2014 B\u2192F is broken (F seated first, B third): a course may float later but never earlier than its prerequisites.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Compute the layer census of the register \u2014 the layer of a course is the length of the longest directed path from a source to it \u2014 and connect the picture to 5.3: why is the register, drawn without arrowheads, a Hasse diagram?',
            solution: [
              'Take the sources: A and B sit in layer 0 \u2014 the longest path from a source to a source is the empty path.',
              'Walk one edge: C is reached from A (A\u2192C) and from B (B\u2192C), so layer(C) = 1; F is reached from B (B\u2192F), so layer(F) = 1.',
              'Continue: D is reached via A\u2192C\u2192D or B\u2192C\u2192D \u2014 longest path 2, so layer(D) = 2; E is reached via A\u2192C\u2192D\u2192E \u2014 longest path 3, so layer(E) = 3.',
              'State the census: L0 = {A, B}, L1 = {C, F}, L2 = {D}, L3 = {E} \u2014 four layers, the register drawn level by level.',
              'Connect to 5.3: a Hasse diagram draws only the COVERING relations \u2014 no edge may be implied by a longer path. Audit the register: no edge of the six is implied by any directed path through other nodes (A reaches D and E only through C; B reaches E only through C or F), so the register is its own transitive reduction \u2014 a Hasse diagram with the arrowheads drawn on.',
            ],
            answer: 'L0 = {A, B}, L1 = {C, F}, L2 = {D}, L3 = {E}; the register is transitively reduced \u2014 no edge implied by a longer path \u2014 so drawn level-wise it is exactly the Hasse diagram of its reachability order, arrows included.',
          },
          {
            q: 'List the reachability relation of the register in full \u2014 every pair (u, v) with a directed path from u to v, strict pairs first, then the reflexive pairs \u2014 and state the count and the 5.1 name of the machine that produces it.',
            solution: [
              'Take A: the paths A\u2192C, A\u2192C\u2192D, A\u2192C\u2192D\u2192E \u2014 A reaches C, D, E: three strict pairs.',
              'Take B: B\u2192C\u2192D\u2192E and B\u2192F\u2192E \u2014 B reaches C, D, E, F: four strict pairs.',
              'Take the rest: C reaches D and E (two); D reaches E (one); F reaches E (one); E reaches nothing.',
              'Gather the strict pairs: (A,C), (A,D), (A,E), (B,C), (B,D), (B,E), (B,F), (C,D), (C,E), (D,E), (F,E) \u2014 eleven; then add the reflexive pairs (u, u), one per course \u2014 the empty path \u2014 six more.',
              'Conclude: 11 + 6 = 17 pairs, and the relation is the TRANSITIVE CLOSURE of the edge set \u2014 5.1\u2019s closure machine run on the digraph representation, closing six edges into seventeen pairs.',
            ],
            answer: 'Strict pairs: (A,C), (A,D), (A,E), (B,C), (B,D), (B,E), (B,F), (C,D), (C,E), (D,E), (F,E) \u2014 eleven; plus six reflexive pairs \u2014 seventeen in all; the machine is the transitive closure of 5.1.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'The registrar adds the prerequisite A\u2192B (A now also precedes B \u2014 seven edges). Run Kahn\u2019s algorithm on the modified register with the alphabetical tie-break, and state how many valid orders remain.',
            solution: [
              'Take the census first: the new edge enters B, so the board reads A: 0, B: 1, C: 2, D: 1, E: 2, F: 1 \u2014 A is now the only source, and the queue opens with the singleton {A}.',
              'Run the pops: pop A \u2014 B falls 1 \u2192 0 and enters; C falls 2 \u2192 1. Pop B \u2014 C falls 1 \u2192 0 and enters; F falls 1 \u2192 0 and enters; the queue reads {C, F}.',
              'Continue: pop C (alphabetical) \u2014 D falls 1 \u2192 0. Pop D \u2014 E falls 2 \u2192 1. Pop F \u2014 E falls 1 \u2192 0 and enters. Pop E \u2014 the board is clear.',
              'Read the output: A, B, C, D, F, E \u2014 the canonical order again, now forced at every fork but the last.',
              'Count the survivors: A must open, B must follow (C and F both wait on B), and the tail {C, D, F} keeps the three-way freedom \u2014 C D F, C F D, F C D \u2014 so exactly 3 valid orders remain, down from 7.',
            ],
            answer: 'The queue opens {A} alone; the run is A, B, C, D, F, E; the order census falls from 7 to exactly 3 (A B C D F E, A B C F D E, A B F C D E) \u2014 and the visit census runs 6 + 7 = 13 on seven edges.',
            figures: [
              {
                caption: 'Solved on the figure: Kahn\u2019s run on the A\u2192B-modified register \u2014 the new edge ringed red, the census B: 0 \u2192 1, the queue opening {A} alone, the six pops traced, the output A, B, C, D, F, E, and the census of survivors falling to three.',
                svg: dm504S1(),
              },
            ],
          },
          {
            q: 'Run Kahn\u2019s algorithm on the 3-cycle A\u2192B\u2192C\u2192A and state the verdict. Then break the wall: for each single edge you might delete (A\u2192B, B\u2192C, C\u2192A), give the order the broken cycle admits, and say what the three results have in common.',
            solution: [
              'Take the census: A is entered by C\u2192A, B is entered by A\u2192B, C is entered by B\u2192C \u2014 every in-degree is 1.',
              'Open the queue: nothing is ready \u2014 the queue starts empty, the loop never runs, and the machine emits 0 of 3: the cycle verdict. No topological order exists.',
              'Break the wall at A\u2192B: the survivors B\u2192C, C\u2192A form the chain B before C before A \u2014 whose one order is B, C, A.',
              'Break at B\u2192C: the survivors A\u2192B, C\u2192A form the chain C before A before B \u2014 order C, A, B.',
              'Break at C\u2192A: the survivors A\u2192B, B\u2192C form the chain A before B before C \u2014 order A, B, C.',
              'Conclude the common shape: every single deletion leaves a 3-chain, and a chain admits exactly one listing \u2014 three doors out of the wall, one per edge; the wall was the cycle, nothing else.',
            ],
            answer: 'On the cycle every in-degree is 1 and the queue starts empty \u2014 no order; deleting A\u2192B leaves the order B, C, A; deleting B\u2192C leaves C, A, B; deleting C\u2192A leaves A, B, C \u2014 each deletion leaves a chain with exactly one order.',
          },
          {
            q: 'Derive the register\u2019s linear-extension census by hand \u2014 all seven orders \u2014 by the fork analysis: pin the last course first, split on the opening seat, and verify one member of each branch edge by edge.',
            solution: [
              'Pin the tail: E is entered by D\u2192E and F\u2192E, D by C, C by A and B, F by B \u2014 walking backward from E reaches every course, so E sits last in every valid order; the count reduces to {A, B, C, D, F} under A before C, B before C, C before D, B before F.',
              'Split on the opening seat: only A and B are minimal, so every order opens A-first or B-first.',
              'Count the A-first branch: after A, B must follow (C and F both wait on B); then the tail {C, D, F} under C before D gives three tails \u2014 C D F, C F D, F C D \u2014 so A B C D F E, A B C F D E, A B F C D E.',
              'Count the B-first branch: after B, A or F. B A: the tail {C, D, F} gives three more; B F: A must follow, then C, then D \u2014 one more \u2014 so B A C D F E, B A C F D E, B A F C D E, B F A C D E.',
              'Verify one per branch: A B F C D E \u2014 A(1) before C(4) \u2713, B(2) before C(4) \u2713, C(4) before D(5) \u2713, D(5) before E(6) \u2713, B(2) before F(3) \u2713, F(3) before E(6) \u2713; and B F A C D E \u2014 A(3) before C(4) \u2713, B(1) before C(4) \u2713, C(4) before D(5) \u2713, D(5) before E(6) \u2713, B(1) before F(2) \u2713, F(2) before E(6) \u2713 \u2014 both legal.',
              'Conclude: 3 + 4 = 7 \u2014 exactly seven valid orders, the engine-pinned census.',
            ],
            answer: 'E is pinned last; the A-first branch gives A B C D F E, A B C F D E, A B F C D E; the B-first branch gives B A C D F E, B A C F D E, B A F C D E, B F A C D E \u2014 seven in all, 3 + 4 by the fork analysis.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). The registrar adds the prerequisite A\u2192F (A now also precedes F). The number of valid topological orders of the modified register is: (a) 7 (b) 6 (c) 5 (d) 4 (e) 1. Choose, and refute the four you reject.',
            solution: [
              'Take the new law: A\u2192F adds the constraint A before F and lifts F\u2019s in-degree from 1 to 2; nothing else moves.',
              'Audit the old ladder: check each of the seven orders against A before F. Six pass \u2014 every order except B F A C D E, which seats F (second) before A (third).',
              'Count directly for confirmation: the fork still opens A-first (3 orders, all with A before F) or B-first: B A gives three tails (all legal, A before F), B F would need A to follow F \u2014 killed by the new edge; hence 3 + 3 = 6.',
              'Refute (a): 7 is the unmodified census \u2014 an added constraint can never add an order, and A\u2192F kills at least the one order that violates it.',
              'Refute (c): 5 would need two orders to die \u2014 but only B F A C D E breaks A\u2192F; audit the other six, all legal. Refute (d): 4 is the C\u2192F census \u2014 the wrong edge\u2019s count (C\u2192F kills three orders, the ones seating F before C). Refute (e): 1 is the full chain\u2019s count \u2014 one edge prunes one branch of the fork, not the whole ladder.',
            ],
            answer: '(b) 6 \u2014 A\u2192F kills exactly B F A C D E; refuted: 7 (the unmodified census), 5 (two orders would have to die), 4 (the C\u2192F census, the wrong edge), 1 (the full chain).',
            figures: [
              {
                caption: 'Solved on the figure: the A\u2192F census \u2014 the fork tree with three legal A-first orders, three legal B-first orders, and the killed order B F A C D E struck through: 7 \u2212 1 = 6, the count monotone.',
                svg: dm504S3(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). The registrar adds the edge E\u2192B (seven edges), and Kahn\u2019s algorithm is run. The output is: (a) A, B, C, D, F, E (b) A alone, then the machine stalls \u2014 the remaining five courses contain a cycle (c) A, C, then a stall (d) the empty order \u2014 the queue starts empty (e) A, B, F, then a stall. Choose, refute the four you reject, and name the cycle.',
            solution: [
              'Take the census: E\u2192B enters B, so B\u2019s in-degree rises to 1 \u2014 A is the only source, and the queue opens {A}.',
              'Run the machine: pop A \u2014 C falls 2 \u2192 1; nothing reaches 0; the queue empties with five courses unemitted: emitted 1 of 6, the cycle verdict.',
              'Name the culprit: the new edge E\u2192B closes the spine B\u2192C\u2192D\u2192E into the 4-cycle B\u2192C\u2192D\u2192E\u2192B, with F hanging off B and stuck alongside the ring.',
              'Refute (a): the full order requires B ready \u2014 but B\u2019s in-degree is 1 until E is removed, E\u2019s is 1 until D, D\u2019s 1 until C, and C\u2019s 1 until B: the circle locks.',
              'Refute (c): C never becomes ready \u2014 after A\u2019s pop, C\u2019s in-degree is still 1 with B outstanding. Refute (d): the queue does NOT start empty \u2014 A is a source; the stall comes after A, not before. Refute (e): B is never popped, so F \u2014 which waits on B \u2014 cannot be popped either.',
            ],
            answer: '(b) A alone, then the stall \u2014 emitted 1 of 6, the cycle B\u2192C\u2192D\u2192E\u2192B named (E\u2192B closes it), F waiting on the ring; no topological order exists.',
            figures: [
              {
                caption: 'Solved on the figure: the E\u2192B stall \u2014 the register with the ring B\u2192C\u2192D\u2192E\u2192B closed in red, A floating above, F hanging below, and the trace: pop A, C falls 2 \u2192 1, the queue empties \u2014 emitted 1 of 6, the certificate.',
                svg: dm504S2(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). Kahn\u2019s algorithm runs on the unmodified register with the alphabetical tie-break. At the moment B is removed, which course or courses newly enter the queue? (a) F only \u2014 C is still waiting on its second arrow (b) C only \u2014 F waits for D (c) both C and F \u2014 each falls to 0 (d) neither \u2014 the queue runs dry (e) D and F \u2014 the spine wakes next. Choose, and refute the four you reject.',
            solution: [
              'Read the board before the pop: A is already removed, so its arrow into C is spent \u2014 the board reads C: 1, F: 1, D: 1, E: 2, with B ready at 0.',
              'Pop B and scan its two out-edges: B\u2192C drops C from 1 to 0 \u2014 C enters; B\u2192F drops F from 1 to 0 \u2014 F enters; the queue reads {C, F}.',
              'Refute (a): C would still wait only if BOTH its arrows were outstanding \u2014 but A\u2019s was spent at A\u2019s removal; the error reads the original census 2 off a stale board.',
              'Refute (b): F waits on B alone \u2014 B\u2192F is F\u2019s only in-edge; D is nowhere in F\u2019s ledger (D and F meet only at E).',
              'Refute (d): two nodes enter, not zero \u2014 a DAG\u2019s queue never runs dry mid-run while unemitted courses remain. Refute (e): D falls at C\u2019s removal (C\u2192D), one step later \u2014 the spine wakes in order, not early.',
            ],
            answer: '(c) both C and F \u2014 the board before the pop reads C: 1 and F: 1, and B\u2019s two out-edges zero them both: the queue becomes {C, F}.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). The registrar adds the prerequisite C\u2192F (C now also precedes F \u2014 seven edges). Count the valid topological orders of the modified register by the fork analysis \u2014 E is still pinned last \u2014 and list them.',
            solution: [
              'Take the new law: C\u2192F enters F, so F\u2019s in-degree rises to 2 \u2014 F now waits on B and C.',
              'Pin the tail: E still requires D and F, D requires C, F requires B and C, C requires A and B \u2014 so E is last, and the count reduces to {A, B, C, D, F} under A before C, B before C, C before D, C before F, B before F.',
              'Split on the first seat: A-first \u2014 then B must follow (C and F wait on B), then C (D and F wait on C), then {D, F} free in either order \u2014 two orders: A B C D F E, A B C F D E.',
              'Continue: B-first \u2014 then A must follow (C waits on A), then C, then {D, F} \u2014 two more: B A C D F E, B A C F D E. The B-F-A family is dead: F now waits on C, which waits on A.',
              'Conclude: 2 + 2 = 4 valid orders \u2014 the census falls from 7 to 4, the three victims being exactly the orders that seated F before C.',
            ],
            answer: 'Exactly 4: A B C D F E, A B C F D E, B A C D F E, B A C F D E \u2014 C\u2192F kills the three orders seating F before C (A B F C D E, B A F C D E, B F A C D E).',
          },
          {
            q: 'Exam-style (GATE CS register). The three-addition census: for each added edge \u2014 A\u2192F, C\u2192F, A\u2192B \u2014 count the resulting valid orders, verify the monotone law (adding a constraint can only remove orders, never add one), and state the count in the two limit cases.',
            solution: [
              'Take A\u2192F: it kills exactly the orders seating F before A \u2014 of the seven, only B F A C D E does \u2014 so 7 \u2212 1 = 6.',
              'Take C\u2192F: it kills exactly the orders seating F before C \u2014 A B F C D E, B A F C D E, B F A C D E \u2014 so 7 \u2212 3 = 4.',
              'Take A\u2192B: A must open and B must follow \u2014 the B-first branch dies whole \u2014 so 7 \u2212 4 = 3 (the survivors A B C D F E, A B C F D E, A B F C D E).',
              'State the monotone law: every old order that respected the old edges and the new edge was already counted among the seven, so an added edge can only delete \u2014 the count is monotone non-increasing in the edge set: 7 \u2192 6 \u2192 4 \u2192 3 as the constraints stack.',
              'Name the limits: order every pair \u2014 the full chain on six courses \u2014 and exactly 1 order survives; order no pair \u2014 the antichain \u2014 and all 720 = 6! survive. The register\u2019s 7 sits between: the partial order priced.',
            ],
            answer: 'A\u2192F: 6; C\u2192F: 4; A\u2192B: 3 \u2014 monotone down from 7 (each added edge deletes the orders that violate it and touches no others); the chain forces 1, the antichain frees 720: the count measures how much comparability the register lacks.',
          },
          {
            q: 'Exam-style (GATE CS register). Run Kahn\u2019s algorithm on the register with the reverse-alphabetical tie-break (pop the alphabetically LAST ready course). Verify the output against all six edges, then prove the two tie-break theorems: every tie-break yields a valid order, and every valid order is the yield of some tie-break.',
            solution: [
              'Run the machine: the queue opens {A, B}; reverse-alphabetical pops B. Scan B\u2192C (C: 2 \u2192 1) and B\u2192F (F: 1 \u2192 0 \u2014 F enters). Queue {A, F}.',
              'Pop F (the later letter wins): scan F\u2192E (E: 2 \u2192 1). Queue {A}. Pop A: scan A\u2192C (C: 1 \u2192 0 \u2014 C enters). Pop C: D falls 1 \u2192 0. Pop D: E falls 1 \u2192 0. Pop E. Output: B, F, A, C, D, E.',
              'Verify: A\u2192C \u2014 3 before 4 \u2713; B\u2192C \u2014 1 before 4 \u2713; C\u2192D \u2014 4 before 5 \u2713; D\u2192E \u2014 5 before 6 \u2713; B\u2192F \u2014 1 before 2 \u2713; F\u2192E \u2014 2 before 6 \u2713 \u2014 a valid order, the seventh seat of the ladder.',
              'Prove validity for any tie-break, by induction on the pops: a course is popped only when its in-degree is 0 \u2014 every predecessor already popped, hence seated earlier \u2014 so every edge u\u2192v has u before v in the output; the tie-break chooses among ready courses and readiness is what legality needs.',
              'Prove completeness: let L be any valid order, and run Kahn\u2019s breaking ties by L\u2019s own seat numbers. At every step the next course of L is available \u2014 its predecessors sit earlier in L, hence already emitted \u2014 so the tie-break picks it, and the run emits L exactly. Hence the seven orders are precisely the seven runs of the machine, one per tie-break family.',
            ],
            answer: 'The reverse-alphabetical run is B, F, A, C, D, E \u2014 valid on all six edges; every tie-break yields a valid order (a course is popped only when all its predecessors precede it), and every valid order is yielded by the tie-break that follows it \u2014 seven orders, seven runs.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the equivalence: a finite digraph admits a topological order if and only if it is a DAG \u2014 both directions, explicitly.',
            solution: [
              'State the two directions: (\u21d2) an orderable digraph is acyclic; (\u21d0) every finite DAG admits an order.',
              'Prove (\u21d2) by the around-the-circle argument: suppose the digraph contains a directed cycle $v_1 \\to v_2 \\to \\cdots \\to v_k \\to v_1$, and suppose a listing seats them at positions $p(v_1), \\ldots, p(v_k)$. Each edge forces the tail\u2019s seat before the head\u2019s: $p(v_1) < p(v_2) < \\cdots < p(v_k) < p(v_1)$ \u2014 a strictly decreasing chain of natural numbers ending below where it began, impossible. Hence an orderable digraph contains no directed cycle.',
              'Prove (\u21d0) via the source lemma: a finite nonempty DAG has a vertex of in-degree 0. For if every vertex had an entering edge, walk backward forever \u2014 from any vertex step to an unvisited predecessor; by finiteness the walk must revisit some vertex, and the segment between the two visits is a directed cycle, contradicting acyclicity. So a source s exists.',
              'Induct on V: remove s. The remainder is a smaller DAG (deleting vertices and edges cannot create a cycle), so by the induction hypothesis it has a topological order L. Prepend s: every edge out of s points into the remainder and is respected (s sits first), and every other edge is respected inside L. The base case, the empty digraph, has the empty order.',
              'Conclude: orderable if and only if acyclic \u2014 and note that the constructive direction IS Kahn\u2019s algorithm run as a proof: find a source, remove it, repeat; the induction and the machine are the same object.',
            ],
            answer: '(\u21d2) a cycle would force $p(v_1) < p(v_2) < \\cdots < p(v_k) < p(v_1)$, impossible in a linear order; (\u21d0) every finite DAG has a source (a backward walk revisits a vertex, else finiteness fails \u2014 and a revisit is a cycle), and strong induction over source removals builds the order \u2014 QED, the equivalence the cycle wall and the register witness together.',
          },
          {
            q: "Prove Kahn's law: with adjacency lists, the algorithm runs in O(V + E) \u2014 and price it on the register: 6 + 6 = 12 unit visits in the main loop. State the two-pass accounting honestly, and contrast it with the counting DP's cost.",
            solution: [
              'Fix the data: the digraph is stored as adjacency lists \u2014 for each vertex u, the list of edges leaving u \u2014 so no edge is ever hunted for; each out-list is walked exactly where and when it is needed.',
              'Count the initialization: zeroing the in-degree board costs one visit per vertex (V), and reading the edges to increment their heads\u2019 counters costs one visit per edge (E) \u2014 the census pass is V + E; on the register, 6 + 6 = 12.',
              'Count the main loop, removals first: each vertex is enqueued at most once \u2014 its in-degree is monotone non-increasing and the vertex enters exactly when the counter hits 0, an event that can occur at most once \u2014 so the pop-and-append work is at most V visits.',
              'Count the scans: the out-list of u is walked exactly once, at u\u2019s removal, and every edge u\u2192v is therefore touched exactly once \u2014 when its tail is popped \u2014 for at most E visits. On the register: 6 removals + 6 scans = 12 unit visits, the pinned census.',
              'Total and contrast: initialization V + E plus main loop V + E gives 2(V + E) unit visits \u2014 O(V + E), linear in the graph\u2019s size. The counting DP, by contrast, tabulates $2^V$ boards \u2014 64 on the register, exponential in general \u2014 so finding one order is linear where counting all orders is exponential: the two censuses of section three, priced apart.',
            ],
            answer: 'Initialization V + E, main loop V + E (each vertex popped at most once \u2014 in-degrees only fall; each edge scanned exactly once \u2014 at its tail\u2019s removal): total 2(V + E) = O(V + E), the main loop\u2019s census on the register exactly 6 + 6 = 12 unit visits \u2014 QED, linear finding against exponential counting.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The in-degree census',
      latex: '\\mathrm{indeg}(v) \\;=\\; \\bigl|\\{\\, u : (u, v) \\in E \\,\\}\\bigr|',
      note: 'The arrows in \u2014 the count of unmet prerequisites. The register\u2019s census: A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 \u2014 the board Kahn\u2019s opens on; in-degree 0 names a source, out-degree 0 a sink.',
    },
    {
      kind: 'formula',
      name: "Kahn's law (the cost census)",
      latex: 'T(V, E) \\;\\in\\; O(V + E)',
      note: 'With adjacency lists: each vertex enqueued at most once (in-degrees only fall), each edge scanned exactly once (at its tail\u2019s removal). On the register the main loop costs 6 + 6 = 12 unit visits; matrix storage would pay V\u00b2 = 36 \u2014 the storage decides the law.',
    },
    {
      kind: 'formula',
      name: 'The order\u2013DAG law',
      latex: '\\text{topological order exists} \\;\\iff\\; \\text{the digraph is a DAG}',
      note: 'A cycle forces seats to increase all the way around a closed loop \u2014 impossible; a finite DAG always has a source, and source removals build the order. The 3-cycle A\u2192B\u2192C\u2192A (every in-degree 1, the queue starts empty) and the register are the paired witnesses.',
    },
    {
      kind: 'formula',
      name: 'The linear-extension bounds',
      latex: '1 \\;\\leq\\; e(P) \\;\\leq\\; n!',
      note: 'The chain forces exactly 1 listing; the antichain frees all n! \u2014 720 at n = 6; the register pins exactly 7. The count e(P) prices how partial the order is, and added edges only delete: A\u2192F gives 6, C\u2192F gives 4, A\u2192B gives 3.',
    },
    {
      kind: 'formula',
      name: 'The subset DP (the counter\u2019s machine)',
      latex: 'f(S) \\;=\\; \\sum_{v \\,\\in\\, \\mathrm{avail}(S)} f\\bigl(S \\cup \\{v\\}\\bigr), \\qquad f(V) = 1, \\quad f(\\varnothing) = 7',
      note: 'The engine\u2019s own counter: avail(S) is the unseated set with all predecessors seated \u2014 Kahn\u2019s queue, snapshotted. One memo entry per subset \u2014 2\u2076 = 64 boards on the register \u2014 exponential where finding is linear.',
    },
    {
      kind: 'formula',
      name: "Kahn's cycle detector",
      latex: '\\bigl|\\mathrm{emitted}\\bigr| \\;<\\; V \\;\\iff\\; \\text{a directed cycle remains}',
      note: 'The stall is a certificate, not a crash: the 3-cycle emits 0 of 3; the E\u2192B register emits 1 of 6 and leaves the ring B\u2192C\u2192D\u2192E\u2192B stuck with F hanging off it. The machine that finds orders also certifies their absence \u2014 for free.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'the DAG (directed acyclic graph)', def: 'A digraph with no directed cycle \u2014 no walk v\u2081 \u2192 v\u2082 \u2192 \u21ef \u2192 v\u2081 following arrows head to tail. Thus the arrows always admit a consistent \u201cforward\u201d: the formal object under every precedence system. Witness: the course register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E \u2014 six courses, six edges, orderable; the 3-cycle A\u2192B\u2192C\u2192A is the smallest digraph that is not one.' },
        { term: 'the topological order (topological sort)', def: 'A linear listing of all the vertices in which every edge u\u2192v seats u somewhere before v. Thus a total arrangement that respects every arrow \u2014 the partial order run as a plan. Witness: the register admits exactly 7 of them, from A B C D F E (the canonical run) to B F A C D E; the 3-cycle admits none.' },
        { term: "Kahn's algorithm", def: 'The 1962 machine: census the in-degrees, queue the ready (in-degree 0), pop, append to the order, and spend the popped vertex\u2019s out-edges \u2014 each falling neighbour that reaches 0 joins the queue. Thus the order\u2013DAG equivalence made executable, one source at a time, at O(V + E) \u2014 12 unit visits on the register, 6 removals plus 6 scans.' },
        { term: 'the in-degree', def: 'The number of edges ENTERING a vertex \u2014 the count of unmet prerequisites; the out-degree counts the edges leaving. Thus the board the machine opens on: the register\u2019s census A: 0, B: 0, C: 2, D: 1, E: 2, F: 1, where the exam\u2019s classic plant swaps it with the out-degree (B\u2019s out-degree 2 against its true in-degree 0).' },
        { term: 'the source', def: 'A vertex of in-degree 0 \u2014 nothing precedes it, it is ready immediately. Thus the queue\u2019s opening population: the register\u2019s sources A and B open every run; every finite DAG has at least one (a backward walk that never stops would revisit a vertex and close a cycle). The reverse question \u2014 which vertex is the sink\u2019s opposite \u2014 is the first move of every Kahn trace.' },
        { term: 'the sink', def: 'A vertex of out-degree 0 \u2014 nothing follows it, every path ends there. Thus the register\u2019s E: entered by D\u2192E and F\u2192E, and transitively by everything, it sits LAST in every one of the seven orders \u2014 the pinned tail the fork analysis exploits before it counts a single branch.' },
        { term: 'the linear extension', def: 'A total order that respects a partial order \u2014 5.3\u2019s definition; on a DAG, the topological orders are exactly the linear extensions of the reachability relation. Thus the two censuses coincide: the register\u2019s seven orders ARE the seven linear extensions of its 17-pair reachability order, and the count runs from 1 (the chain) to n! = 720 (the antichain).' },
        { term: 'cycle detection', def: 'Kahn\u2019s second job: if the machine stalls before V removals, the unemitted remainder contains a directed cycle \u2014 emitted fewer than V is the certificate, delivered free with the sort. Thus the 3-cycle (emitted 0 of 3, the queue starting empty) and the E\u2192B register (emitted 1 of 6, the ring B\u2192C\u2192D\u2192E\u2192B stuck) \u2014 the build system\u2019s circular-dependency error in mathematical dress.' },
        { term: 'the precedence relation', def: 'The ordering constraint a digraph\u2019s edges carry \u2014 u precedes v whenever u\u2192v \u2014 and, transitively, whenever a directed path runs from u to v: the reachability relation, which is 5.1\u2019s transitive closure of the edge set. Thus a DAG\u2019s precedence relation is a partial order, closed under transitivity \u2014 11 strict pairs plus 6 reflexive pairs on the register \u2014 and every topological order is one of its linear extensions.' },
        { term: 'the layer census', def: 'The level assignment by longest path from a source \u2014 the register\u2019s L0 = {A, B}, L1 = {C, F}, L2 = {D}, L3 = {E}. Thus the parallel schedule hidden in any valid order: the term plan of the scheduler machine, as many workers as the deepest layer count allows \u2014 and, drawn level-wise, the Hasse picture of 5.3 wearing arrowheads.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one stated the problem: a partial order that needs a linear respect \u2014 the DAG defined, the register introduced with its six edges, the in-degree census A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 read as the board, and two transcripts audited edge by edge. Section two ran the machine: Kahn\u2019s queue of ready courses, the canonical run A, B, C, D, F, E traced pop by pop with the board falling, the cost census priced at O(V + E) \u2014 6 + 6 = 12 unit visits \u2014 and the tie-break\u2019s honesty named: it picks among the legal orders, never above the law. Section three counted: exactly 7 valid orders, derived by the fork analysis (A-first 3, B-first 4), cross-checked by the subset DP, and read as the partial order\u2019s freedom between the chain\u2019s 1 and the antichain\u2019s 720. Section four met the wall: the 3-cycle A\u2192B\u2192C\u2192A with every in-degree 1 and an empty opening queue, the equivalence \u2014 an order exists exactly when the digraph is a DAG \u2014 and Kahn\u2019s second job as the cycle detector. Section five built the bridge and closed the chapter: reachability is a partial order closed under transitivity \u2014 5.1\u2019s closure, 5.3\u2019s Hasse picture, 17 pairs on the register \u2014 and the synthesis census read 5.1\u2019s grammar, 5.2\u2019s partitions, 5.3\u2019s lattices and 5.4\u2019s sequences off one card, with chapter 6\u2019s graphs at the door. Section six drew the exam shape: the three GATE families \u2014 runs, counts, walls \u2014 and the modified-register census: A\u2192F leaves 6, C\u2192F leaves 4, A\u2192B leaves 3, E\u2192B leaves none. The book ahead: chapter 6 takes the DAG\u2019s big sibling \u2014 the graph itself \u2014 and the CS shelf\u2019s Algorithms, Operating Systems and Data Structures have been running this lesson\u2019s machine all along. The board is yours; the next register awaits.',
    },

  ],
}
