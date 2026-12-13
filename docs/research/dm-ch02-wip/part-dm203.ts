import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm203 census-ground hues per the master plan;   */
/* consts named dm203c / f203 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm203c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the axes themselves
  teal: '#0d9488', // vivid teal — secondary structure, halving moves
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, worst paths, moving points
  red: '#dc2626', // vivid red — warnings, the tractability wall, verdicts
  panel: '#d1fae5', // emerald tinted fill
  panel2: '#fef3c7', // amber tinted fill
  panel3: '#ffedd5', // orange tinted fill
  sep: '#ccfbf1', // teal-100 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f203 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm203 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm203Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm203c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f203}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm203Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm203c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f203}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm203c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm203Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm203c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm203Dot = (x: number, y: number, color = dm203c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm203Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm203Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm203RRect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm203Circ = (cx: number, cy: number, r: number, color = dm203c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);      */
/** sweep 1 = clockwise on screen, ccw = true flips to counterclockwise  */
const dm203Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = dm203c.amber, w = 1.8, ccw = false,
): string => {
  const p = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = p(a1)
  const [x2, y2] = p(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const dm203Badge = (x: number, y: number, s: string, ring = dm203c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm203c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f203}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm203Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm203Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm203c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm203Line(sx, sy, ex, ey, color, w, dash) + dm203Head(x2, y2, ux, uy, color) +
    (both ? dm203Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm203Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the census tower: eight rungs, bottom O(1) up to    */
/* O(n!), each labelled with its class, its canonical chapter          */
/* algorithm and its doubling signature                                */
/* ------------------------------------------------------------------ */
const dm203F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'THE CENSUS TOWER — EIGHT CLASSES, EIGHT CANONICAL ALGORITHMS', 13, dm203c.ink, 'middle', '700'))
  const rungs: Array<{ cls: string; alg: string; sig: string; fill: string; stroke: string }> = [
    { cls: 'O(1)', alg: 'the Gauss formula n(n+1)/2 — a fixed handful of operations', sig: 'doubling: unchanged', fill: dm203c.panel, stroke: dm203c.green },
    { cls: 'O(log n)', alg: 'binary search — the halving machine of this lesson', sig: 'doubling: +1 probe', fill: dm203c.panel, stroke: dm203c.teal },
    { cls: 'O(n)', alg: 'linear search, the maximum — one pass down the register', sig: 'doubling: work ×2', fill: dm203c.panel, stroke: dm203c.tealInk },
    { cls: 'O(n log n)', alg: 'merge sort — named; the CS shelf owns the code', sig: 'doubling: ×2 and a little', fill: dm203c.panel2, stroke: dm203c.amber },
    { cls: 'O(n²)', alg: 'bubble sort — the comparison census n(n−1)/2', sig: 'doubling: work ×4', fill: dm203c.panel2, stroke: dm203c.orange },
    { cls: 'O(n³)', alg: 'naive matrix multiply — three nested loops', sig: 'doubling: work ×8', fill: dm203c.panel3, stroke: dm203c.orange },
    { cls: 'O(2ⁿ)', alg: 'subset enumeration — the ch.1 bit-string census grown', sig: 'doubling: work squares', fill: dm203c.panel3, stroke: dm203c.red },
    { cls: 'O(n!)', alg: 'permutation enumeration — the 3! = 6 of ch.1 grown', sig: 'doubling: beyond the wall', fill: dm203c.panel3, stroke: dm203c.red },
  ]
  rungs.forEach((r, i) => {
    const y = 424 - i * 46
    parts.push(dm203RRect(88, y, 576, 40, 10, r.fill, 0.92, r.stroke, 2.4))
    parts.push(dm203Txt(104, y + 25, r.cls, 14.5, r.stroke, 'start', '700'))
    parts.push(dm203Txt(212, y + 25, r.alg, 10.5, dm203c.ink, 'start'))
    parts.push(dm203Txt(650, y + 25, r.sig, 10.5, dm203c.tealInk, 'end', '700'))
  })
  // the left rail: cost climbs upward
  parts.push(dm203Line(64, 464, 64, 98, dm203c.green, 2.4))
  parts.push(dm203Head(64, 92, 0, -1, dm203c.green))
  parts.push(dm203Txt(64, 482, 'cheapest', 10, dm203c.mid, 'middle'))
  parts.push(dm203Txt(64, 82, 'dearest', 10, dm203c.mid, 'middle'))
  // the wall bracket over the top two rungs
  parts.push(dm203Line(678, 104, 678, 186, dm203c.red, 2.6))
  parts.push(dm203Line(672, 104, 684, 104, dm203c.red, 2.6))
  parts.push(dm203Line(672, 186, 684, 186, dm203c.red, 2.6))
  parts.push(dm203Txt(680, 98, 'THE WALL', 10, dm203c.red, 'middle', '700'))
  parts.push(dm203Txt(380, 486, 'each rung eventually dominates every rung below it — at n = 50 the cubic rung reads 125,000 while 2⁵⁰ reads 1,125,899,906,842,624', 10.5, dm203c.ink, 'middle'))
  parts.push(dm203Txt(380, 506, 'the top two rungs are the tractability wall of this lesson: 2⁵⁰ operations at one per nanosecond ≈ 13.0 days; 2⁶⁰ ≈ 36.53 years', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 516, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the binary-search probe tree on 16 elements: the    */
/* probed position at every node, the 5-probe worst path 8 → 12 →      */
/* 14 → 15 → 16 highlighted in orange                                  */
/* ------------------------------------------------------------------ */
const dm203F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'THE PROBE TREE — 16 ELEMENTS, THE 5-PROBE WORST PATH IN ORANGE', 13, dm203c.ink, 'middle', '700'))
  const levels: number[][] = [[8], [4, 12], [2, 6, 10, 14], [1, 3, 5, 7, 9, 11, 13, 15], [16]]
  const ly = [72, 146, 220, 294, 368]
  const lx: number[][] = [[380], [230, 530], [155, 305, 455, 605], [117.5, 192.5, 267.5, 342.5, 417.5, 492.5, 567.5, 642.5], [680]]
  const pos: Record<number, [number, number]> = {}
  levels.forEach((lv, i) => lv.forEach((v, j) => { pos[v] = [lx[i][j], ly[i]] }))
  const edges: Array<[number, number]> = [[8, 4], [8, 12], [4, 2], [4, 6], [12, 10], [12, 14], [2, 1], [2, 3], [6, 5], [6, 7], [10, 9], [10, 11], [14, 13], [14, 15], [15, 16]]
  const pathEdges = new Set(['8-12', '12-14', '14-15', '15-16'])
  const onPath = new Set([8, 12, 14, 15, 16])
  for (const [a, b] of edges) {
    const [x1, y1] = pos[a], [x2, y2] = pos[b]
    const on = pathEdges.has(`${a}-${b}`)
    parts.push(dm203Line(x1, y1, x2, y2, on ? dm203c.orange : dm203c.faint, on ? 3.4 : 1.8))
  }
  levels.forEach((lv) => lv.forEach((v) => {
    const [x, y] = pos[v]
    const on = onPath.has(v)
    parts.push(`<circle cx="${x}" cy="${y}" r="17" fill="${dm203c.white}" stroke="${on ? dm203c.orange : dm203c.green}" stroke-width="${on ? 3.4 : 2.2}"/>`)
    parts.push(dm203Txt(x, y + 4.5, `${v}`, 11.5, '#1c1917', 'middle', '700'))
  }))
  const probeTags: Array<[number, string, string]> = [
    [8, 'probe 1', 'middle'],
    [12, 'probe 2', 'start'],
    [14, 'probe 3', 'start'],
    [15, 'probe 4', 'start'],
    [16, 'probe 5', 'middle'],
  ]
  for (const [v, s, a] of probeTags) {
    const [x, y] = pos[v]
    const tx = a === 'start' ? x + 24 : x
    parts.push(dm203Halo(tx, y - 26, s, 10.5, dm203c.orange, a, '700'))
  }
  for (let i = 0; i < 5; i++) {
    parts.push(dm203Halo(40, ly[i], `probe ${i + 1}`, 10.5, dm203c.tealInk, 'middle', '700'))
  }
  parts.push(dm203Txt(380, 402, 'every position 1–16 is probed on exactly one path; the deepest path costs 5 = ⌊log₂ 16⌋ + 1 — the power-of-two case where the +1 earns its keep', 10.5, dm203c.ink, 'middle'))
  parts.push(dm203Txt(380, 420, 'the live intervals on the worst path: [1..16] → [9..16] → [13..16] → [15..16] → [16..16] — four halvings reach the last candidate, the fifth probe tests it', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 432, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the probe census chart: the four pinned stations    */
/* n = 16 / 100 / 1000 / 10⁶ against their probe counts 5 / 7 / 10 /   */
/* 20 — the flattening curve, with the linear scan leaving the chart   */
/* ------------------------------------------------------------------ */
const dm203F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'THE PROBE CENSUS — ⌊log₂ n⌋ + 1 FLATTENS WHILE THE LINEAR SCAN CLIMBS', 12.5, dm203c.ink, 'middle', '700'))
  const base = 316, top = 64
  const X = [140, 300, 460, 620]
  const N = ['n = 16', 'n = 100', 'n = 1000', 'n = 10⁶']
  const P = [5, 7, 10, 20]
  const y = (p: number) => base - p * 10.2
  parts.push(dm203Line(96, base, 706, base, dm203c.green, 2.6))
  parts.push(dm203Head(712, base, 1, 0, dm203c.green))
  parts.push(dm203Line(96, base, 96, top - 6, dm203c.green, 2.6))
  parts.push(dm203Head(96, top - 12, 0, -1, dm203c.green))
  for (let p = 0; p <= 20; p += 5) {
    parts.push(dm203Line(90, y(p), 96, y(p), dm203c.faint, 1.6))
    parts.push(dm203Txt(82, y(p) + 4, `${p}`, 10, dm203c.mid, 'end'))
  }
  parts.push(dm203Txt(96, 46, 'worst-case probes', 10.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Poly(X.map((x, i) => [x, y(P[i])]), 'none', 0, dm203c.amber, 2.8))
  X.forEach((x, i) => {
    parts.push(dm203Line(x, base, x, base + 6, dm203c.faint, 1.6))
    parts.push(dm203Txt(x, base + 22, N[i], 11, dm203c.ink, 'middle', '700'))
    parts.push(dm203Dot(x, y(P[i]), dm203c.amber, 6))
    parts.push(dm203Halo(x, y(P[i]) - 14, `${P[i]}`, 12.5, dm203c.amber, 'middle', '700'))
  })
  parts.push(dm203Halo(214, 254, 'the census curve: ⌊log₂ n⌋ + 1', 11, dm203c.amber, 'middle', '700'))
  // the linear scan leaves the chart between the first two stations
  const l1 = y(16)
  parts.push(dm203Line(140, l1, 244, 70, dm203c.green, 2.2, '7 5'))
  parts.push(dm203Head(252, 65, 0.849, -0.531, dm203c.green))
  parts.push(dm203Dot(140, l1, dm203c.green, 5))
  parts.push(dm203Halo(152, l1 + 22, 'the linear scan: 16 here, 100 at the next station — off the chart', 10.5, dm203c.green, 'start', '700'))
  parts.push(dm203Line(246, 78, 254, 70, dm203c.ink, 1.8))
  parts.push(dm203Line(252, 82, 260, 74, dm203c.ink, 1.8))
  parts.push(dm203Txt(400, 358, 'input size n — the four stations at the pinned values 16, 100, 1000 and 10⁶', 10.5, dm203c.ink, 'middle'))
  parts.push(dm203Txt(380, 378, 'the headline census: one million items — 20 binary probes against 1,000,000 linear scans, a factor of 50,000', 10.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(380, 396, 'each doubling of n adds ONE probe to the binary search while it doubles the linear scan — the logarithm\u2019s mercy', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 404, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the bubble-sort pass register [5, 2, 8, 1, 9]     */
/* worked pass by pass: the register after each pass, the locked      */
/* sorted tail tinted, the running comparison count at the right     */
/* ------------------------------------------------------------------ */
const dm203F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'THE PASS REGISTER [5, 2, 8, 1, 9] — BUBBLE SORT PASS BY PASS', 13, dm203c.ink, 'middle', '700'))
  const passes: Array<{ label: string; comps: string; arr: number[]; locked: number; run: string }> = [
    { label: 'input', comps: 'the register', arr: [5, 2, 8, 1, 9], locked: 0, run: '' },
    { label: 'pass 1', comps: '4 comparisons', arr: [2, 5, 1, 8, 9], locked: 1, run: '4' },
    { label: 'pass 2', comps: '3 comparisons', arr: [2, 1, 5, 8, 9], locked: 2, run: '4 + 3 = 7' },
    { label: 'pass 3', comps: '2 comparisons', arr: [1, 2, 5, 8, 9], locked: 3, run: '4 + 3 + 2 = 9' },
    { label: 'pass 4', comps: '1 comparison', arr: [1, 2, 5, 8, 9], locked: 5, run: '4 + 3 + 2 + 1 = 10' },
  ]
  passes.forEach((p, r) => {
    const y = 56 + r * 74
    parts.push(dm203Txt(96, y + 22, p.label, 12.5, dm203c.ink, 'end', '700'))
    parts.push(dm203Txt(96, y + 40, p.comps, 10.5, dm203c.tealInk, 'end'))
    p.arr.forEach((v, i) => {
      const cx = 150 + i * 56
      const isLocked = i >= 5 - p.locked
      parts.push(dm203Rect(cx, y, 44, 36, isLocked ? dm203c.panel : dm203c.white, isLocked ? 0.95 : 1, isLocked ? dm203c.green : dm203c.ink, isLocked ? 2.4 : 1.8))
      parts.push(dm203Txt(cx + 22, y + 24, `${v}`, 14, isLocked ? dm203c.green : dm203c.ink, 'middle', '700'))
    })
    if (p.run) parts.push(dm203Txt(560, y + 22, p.run, 12.5, dm203c.amber, 'start', '700'))
    if (p.locked > 0 && p.locked < 5) {
      const lx = 150 + (5 - p.locked) * 56 + 22
      parts.push(dm203Txt(lx, y + 52, '↑ locked', 9.5, dm203c.green, 'middle', '700'))
    }
    if (p.locked === 5) parts.push(dm203Txt(278, y + 52, 'sorted — every element locked', 9.5, dm203c.green, 'middle', '700'))
  })
  parts.push(dm203Txt(380, 446, 'each pass costs one fewer comparison: the frontier shrinks as the largest survivors lock into place at the right end', 10.5, dm203c.ink, 'middle'))
  parts.push(dm203Txt(380, 464, 'the census: 4 + 3 + 2 + 1 = 10 = n(n−1)/2 comparisons at n = 5 — and the law scales: 45 at n = 10, 4,950 at n = 100', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 474, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the comparison census: bubble sort's n(n−1)/2      */
/* curve drawn point by point against the near-flat linear scan,      */
/* with the pinned witnesses 10 / 45 / 4,950 marked                    */
/* ------------------------------------------------------------------ */
const dm203F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'THE COMPARISON CENSUS — n(n−1)/2 AGAINST THE LINEAR SCAN', 13, dm203c.ink, 'middle', '700'))
  const X0 = 100, X1 = 700, Y0 = 316, Y1 = 56
  const nx = (n: number) => X0 + (n / 100) * (X1 - X0)
  const cy = (c: number) => Y0 - (c / 5000) * (Y0 - Y1)
  for (const c of [1250, 2500, 3750, 5000]) {
    parts.push(dm203Line(X0, cy(c), X1, cy(c), dm203c.sep, 1.2))
    parts.push(dm203Txt(X0 - 8, cy(c) + 4, `${c.toLocaleString('en-US')}`, 10, dm203c.mid, 'end'))
  }
  for (const n of [0, 20, 40, 60, 80, 100]) {
    parts.push(dm203Txt(nx(n), Y0 + 20, `${n}`, 10, dm203c.mid, 'middle'))
  }
  parts.push(dm203Line(X0, Y0, 706, Y0, dm203c.green, 2.4))
  parts.push(dm203Head(712, Y0, 1, 0, dm203c.green))
  parts.push(dm203Line(X0, Y0, X0, Y1 - 4, dm203c.green, 2.4))
  parts.push(dm203Head(X0, Y1 - 10, 0, -1, dm203c.green))
  // the quadratic census curve, computed point by point
  const pts: Array<[number, number]> = []
  for (let n = 0; n <= 100; n += 2) pts.push([nx(n), cy((n * (n - 1)) / 2)])
  parts.push(dm203Poly(pts, 'none', 0, dm203c.orange, 3))
  // the linear scan, nearly flat on this scale
  parts.push(dm203Line(X0, cy(0), X1, cy(100), dm203c.green, 2.2, '7 5'))
  const W: Array<[number, number, string, string]> = [
    [5, 10, 'n = 5: 10', 'start'],
    [10, 45, 'n = 10: 45', 'start'],
    [100, 4950, 'n = 100: 4,950', 'end'],
  ]
  for (const [n, c, s, a] of W) {
    parts.push(dm203Dot(nx(n), cy(c), dm203c.amber, 6))
    parts.push(dm203Dot(nx(n), cy(n), dm203c.green, 4))
    parts.push(dm203Halo(nx(n) + (a === 'end' ? -12 : 12), cy(c) - 12, s, 11.5, dm203c.amber, a, '700'))
  }
  parts.push(dm203Halo(nx(46), cy(40) - 10, 'the linear scan: n comparisons', 11, dm203c.green, 'middle', '700'))
  parts.push(dm203Halo(nx(64), cy(2016) - 12, 'bubble sort: n(n−1)/2 comparisons', 11.5, dm203c.orange, 'middle', '700'))
  parts.push(dm203Txt(400, Y0 + 42, 'input size n (0 to 100)', 11, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(66, 40, 'comparisons', 10.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(380, 388, 'at n = 100 the register costs 4,950 comparisons to sort and 100 to scan once — sorting is the dearer census by a factor of about 50', 10.5, dm203c.ink, 'middle'))
  parts.push(dm203Txt(380, 406, 'the curve is n(n−1)/2 drawn point by point from the engine: 10 at n = 5, 45 at n = 10, 1,225 at n = 50, 4,950 at n = 100', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 416, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the doubling-law dial: four gauges, one per        */
/* response class — ×2 (linear), ×4 (quadratic), +1 (logarithmic),     */
/* squares (exponential, off the dial) — with the pinned witnesses     */
/* ------------------------------------------------------------------ */
const dm203F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 16, 'THE DOUBLING-LAW DIAL — DOUBLE THE INPUT, READ THE CLASS', 13, dm203c.ink, 'middle', '700'))
  const gauges: Array<{ cx: number; name: string; verdict: string; witness: string; needle: number; color: string }> = [
    { cx: 110, name: 'LINEAR', verdict: 'work ×2', witness: 'n: 100 → 200', needle: 270, color: dm203c.green },
    { cx: 290, name: 'QUADRATIC', verdict: 'work ×4', witness: 'n²: 10² = 100 → 20² = 400', needle: 315, color: dm203c.amber },
    { cx: 470, name: 'LOGARITHMIC', verdict: 'work +1', witness: '⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8', needle: 200, color: dm203c.teal },
    { cx: 650, name: 'EXPONENTIAL', verdict: 'work squares', witness: '2¹⁰⁰ → 2²⁰⁰ = (2¹⁰⁰)²', needle: 352, color: dm203c.red },
  ]
  const gy = 150, r = 72
  for (const g of gauges) {
    parts.push(dm203Arc(g.cx, gy, r, 180, 360, g.color, 3))
    for (const a of [180, 225, 270, 315, 360]) {
      const t1x = g.cx + (r - 7) * Math.cos((a * Math.PI) / 180), t1y = gy + (r - 7) * Math.sin((a * Math.PI) / 180)
      const t2x = g.cx + r * Math.cos((a * Math.PI) / 180), t2y = gy + r * Math.sin((a * Math.PI) / 180)
      parts.push(dm203Line(t1x, t1y, t2x, t2y, g.color, 1.8))
    }
    const nxp = g.cx + (r - 14) * Math.cos((g.needle * Math.PI) / 180)
    const nyp = gy + (r - 14) * Math.sin((g.needle * Math.PI) / 180)
    parts.push(dm203Line(g.cx, gy, nxp, nyp, dm203c.ink, 3))
    parts.push(dm203Dot(g.cx, gy, dm203c.ink, 5))
    parts.push(dm203Txt(g.cx, gy + r + 26, g.name, 12.5, g.color, 'middle', '700'))
    parts.push(dm203Txt(g.cx, gy + r + 46, g.verdict, 12.5, dm203c.ink, 'middle', '700'))
    parts.push(dm203Txt(g.cx, gy + r + 66, g.witness, 10.5, dm203c.tealInk, 'middle'))
  }
  const offx = 650 + (r + 10) * Math.cos((352 * Math.PI) / 180)
  const offy = gy + (r + 10) * Math.sin((352 * Math.PI) / 180)
  parts.push(dm203Dot(offx, offy, dm203c.red, 5))
  parts.push(dm203Txt(650, gy - r - 14, 'off the dial', 9.5, dm203c.red, 'middle', '700'))
  parts.push(dm203Txt(380, 322, 'the diagnostic: double the input, watch the clock — the four responses name the class', 11, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(380, 340, 'the exponential needle runs off the arc: its response to a doubling GROWS with n — 2ⁿ → 2²ⁿ squares the work', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 354, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the tractability wall as a stack of calendar       */
/* bands: 2³⁰ ≈ 1.07 s, 2⁴⁰ ≈ 18.3 min, 2⁵⁰ = 13.0 days (the pinned    */
/* raw 1,125,899,906,842,624 ns), 2⁶⁰ ≈ 36.53 years — ×1024 rungs     */
/* ------------------------------------------------------------------ */
const dm203F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 16, 'THE TRACTABILITY WALL — ONE OPERATION PER NANOSECOND', 13, dm203c.ink, 'middle', '700'))
  const bands: Array<{ exp: string; raw: string; time: string; fill: string; stroke: string; note: string }> = [
    { exp: '2³⁰', raw: '1,073,741,824 ns', time: '≈ 1.07 seconds', fill: dm203c.panel, stroke: dm203c.green, note: 'the 1 GHz second' },
    { exp: '2⁴⁰', raw: '1,099,511,627,776 ns', time: '≈ 18.3 minutes', fill: dm203c.sep, stroke: dm203c.teal, note: 'a coffee break' },
    { exp: '2⁵⁰', raw: '1,125,899,906,842,624 ns', time: '≈ 13.0 days', fill: dm203c.panel2, stroke: dm203c.amber, note: 'the pinned rung' },
    { exp: '2⁶⁰', raw: '1,152,921,504,606,846,976 ns', time: '≈ 36.53 years', fill: dm203c.panel3, stroke: dm203c.red, note: 'the wall' },
  ]
  bands.forEach((b, i) => {
    const y = 88 + i * 74
    parts.push(dm203RRect(88, y, 556, 58, 10, b.fill, 0.95, b.stroke, 2.6))
    parts.push(dm203Txt(132, y + 37, b.exp, 21, b.stroke, 'middle', '700'))
    parts.push(dm203Txt(196, y + 26, b.raw, 11.5, dm203c.ink, 'start', '700'))
    parts.push(dm203Txt(196, y + 45, b.note, 10, dm203c.tealInk, 'start'))
    parts.push(dm203Txt(630, y + 37, b.time, 14.5, b.stroke, 'end', '700'))
    if (i < 3) {
      parts.push(dm203Arrow(672, y + 60, 672, y + 72, dm203c.red, 2.2))
      parts.push(dm203Halo(700, y + 68, '×1024', 10.5, dm203c.red, 'middle', '700'))
    }
  })
  parts.push(dm203Txt(88, 74, 'the wall: subset enumeration of a 60-element set, one subset per nanosecond', 10.5, dm203c.red, 'start', '700'))
  parts.push(dm203Txt(380, 396, 'each rung of ten on the exponent multiplies the time by 2¹⁰ = 1024 — the wall climbs a thousandfold per rung', 10.5, dm203c.ink, 'middle'))
  parts.push(dm203Txt(380, 414, 'at n = 50 the exponential rung 2⁵⁰ = 1,125,899,906,842,624 dwarfs the cubic rung n³ = 125,000 by a factor of about 9 billion', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 428, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the chapter synthesis map: the three stations on    */
/* one spine (2.1 → 2.2 → 2.3) with the book ahead (ch.3 induction,   */
/* ch.4 counting) connected by dashed arrows                           */
/* ------------------------------------------------------------------ */
const dm203F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 16, 'THE CHAPTER IN ONE MAP — 2.1 → 2.2 → 2.3, AND THE BOOK AHEAD', 13, dm203c.ink, 'middle', '700'))
  const stations: Array<{ x: number; num: string; title: string; fill: string; stroke: string; lines: string[] }> = [
    {
      x: 60, num: '2.1', title: 'ALGORITHMS AS OBJECTS', fill: dm203c.panel, stroke: dm203c.green,
      lines: ['built: the algorithm object —', 'input, output, definiteness,', 'finiteness, effectiveness', 'witness: the halving chain', '100 → 50 → ⋯ → 1 (7 halvings)'],
    },
    {
      x: 280, num: '2.2', title: 'THE GROWTH MACHINE', fill: dm203c.panel2, stroke: dm203c.amber,
      lines: ['built: the certificates O, Ω, Θ —', 'the leading term, the sandwich', '3x² ≤ 3x²+7x+2 ≤ 12x²', 'witness: the hierarchy census', 'n³ = 1000 vs 2ⁿ = 1024 at n = 10'],
    },
    {
      x: 500, num: '2.3', title: 'THE COMPLEXITY CENSUS', fill: dm203c.panel3, stroke: dm203c.orange,
      lines: ['built: the census table, the probe', 'census, the comparison census,', 'the doubling dial, the wall', 'witness: 20 probes vs', '1,000,000 scans — the headline'],
    },
  ]
  stations.forEach((s) => {
    parts.push(dm203RRect(s.x, 64, 200, 170, 12, s.fill, 0.92, s.stroke, 2.6))
    parts.push(dm203Badge(s.x + 30, 98, s.num, s.stroke))
    parts.push(dm203Txt(s.x + 122, 94, s.title, 11, s.stroke, 'middle', '700'))
    s.lines.forEach((ln, i) => {
      parts.push(dm203Txt(s.x + 16, 132 + i * 20, ln, 10, dm203c.ink, 'start'))
    })
  })
  parts.push(dm203Arrow(262, 149, 278, 149, dm203c.green, 3))
  parts.push(dm203Arrow(482, 149, 498, 149, dm203c.green, 3))
  const ahead: Array<{ x: number; title: string; lines: string[] }> = [
    {
      x: 100, title: 'CHAPTER 3 — INDUCTION INDUSTRIALISED',
      lines: ['the proofs for the algorithms —', 'the halving pigeonhole, grown'],
    },
    {
      x: 410, title: 'CHAPTER 4 — COUNTING AT DEPTH',
      lines: ['the subset census 2ⁿ and the', 'permutation census n!, owned'],
    },
  ]
  ahead.forEach((a) => {
    parts.push(dm203RRect(a.x, 300, 250, 88, 10, dm203c.white, 1, dm203c.teal, 2.2, ))
    parts.push(dm203Txt(a.x + 125, 322, a.title, 11, dm203c.tealInk, 'middle', '700'))
    a.lines.forEach((ln, i) => {
      parts.push(dm203Txt(a.x + 125, 344 + i * 18, ln, 10, dm203c.ink, 'middle'))
    })
  })
  parts.push(dm203Arrow(560, 238, 330, 294, dm203c.teal, 2.2, '6 4'))
  parts.push(dm203Arrow(620, 238, 535, 294, dm203c.teal, 2.2, '6 4'))
  parts.push(dm203Txt(380, 404, 'the census closes the chapter: every algorithm 2.1 built is priced by 2.2’s machine and hung on 2.3’s wall — the proofs wait in chapter 3', 10.5, dm203c.ink, 'middle'))
  return dm203Svg(760, 414, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the Gauss formula against the accumulator:     */
/* the same 5050 both ways, priced Θ(n) on the left and O(1) on the    */
/* right — the census reads the machine, never the answer             */
/* ------------------------------------------------------------------ */
const dm203S1 = (): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'S1 — 5050 BOTH WAYS: THE ACCUMULATOR Θ(n) AGAINST THE GAUSS FORMULA O(1)', 12.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Rect(36, 44, 330, 206, dm203c.panel, 0.55, dm203c.green, 1.6))
  parts.push(dm203Txt(201, 68, 'THE ACCUMULATOR — term by term', 11.5, dm203c.green, 'middle', '700'))
  parts.push(dm203Txt(201, 92, '1 + 2 + 3 + ⋯ + 99 + 100', 11.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(201, 116, 'run: hold the total, add each', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(201, 133, 'term — 99 additions, one per', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(201, 150, 'gap between the hundred terms', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(201, 176, 'the price GROWS: the sum to 200', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(201, 193, 'costs 199 additions, the sum to', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(201, 210, 'a million costs 999,999 — Θ(n)', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(201, 236, 'answer 5050 — class Θ(n)', 12.5, dm203c.green, 'middle', '700'))
  parts.push(dm203Rect(394, 44, 330, 206, dm203c.panel2, 0.7, dm203c.amber, 1.6))
  parts.push(dm203Txt(559, 68, 'THE GAUSS FORMULA — closed', 11.5, dm203c.amber, 'middle', '700'))
  parts.push(dm203Txt(559, 92, 'n(n+1)/2 = 100 × 101 ÷ 2 = 5050', 11.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(559, 116, 'run: read n, add one, multiply,', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(559, 133, 'halve — four operations, a fixed', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(559, 150, 'handful whatever n is', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(559, 176, 'the price NEVER moves: the sum to', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(559, 193, '200 is 200 × 201 ÷ 2 in the same', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(559, 210, 'four operations — O(1), the floor', 10, dm203c.ink, 'middle'))
  parts.push(dm203Txt(559, 236, 'answer 5050 — class O(1)', 12.5, dm203c.amber, 'middle', '700'))
  parts.push(dm203Txt(380, 278, 'the same answer both ways — the census prices the MACHINE, never the answer', 10.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(380, 296, 'at n = 1,000,000 the accumulator pays 999,999 additions while the formula pays its same four — the rungs pull apart forever', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 308, 'The Gauss formula against the accumulator: both compute the one-to-hundred sum as 5050, the accumulator in 99 growing additions at class Θ(n), the closed formula in a fixed handful of four operations at O(1)', 'Two panels. The left, emerald, is the accumulator: the sum one plus two up to one hundred run as 99 additions that grow with n, class Θ(n). The right, amber, is the Gauss formula n times n plus one over two, evaluated as 100 times 101 over 2 equals 5050, in a fixed handful of four operations, class O(1). Footnotes state that the census prices the machine rather than the answer, and that at one million terms the accumulator pays 999,999 additions while the formula pays the same four.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a bubble pass counted: the pass register      */
/* [5, 2, 8, 1, 9] pass by pass with the running census 4, 7, 9, 10    */
/* and the Gauss pairing that closes the law n(n−1)/2                 */
/* ------------------------------------------------------------------ */
const dm203S2 = (): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'S2 — THE PASS REGISTER [5, 2, 8, 1, 9], COUNTED PASS BY PASS', 13, dm203c.ink, 'middle', '700'))
  const rows: Array<{ label: string; arr: number[]; cost: string; run: string }> = [
    { label: 'input', arr: [5, 2, 8, 1, 9], cost: 'the register', run: '' },
    { label: 'pass 1', arr: [2, 5, 1, 8, 9], cost: '4 comparisons — 9 locked', run: '4' },
    { label: 'pass 2', arr: [2, 1, 5, 8, 9], cost: '3 comparisons — 8 locked', run: '4 + 3 = 7' },
    { label: 'pass 3', arr: [1, 2, 5, 8, 9], cost: '2 comparisons — 5 locked', run: '4 + 3 + 2 = 9' },
    { label: 'pass 4', arr: [1, 2, 5, 8, 9], cost: '1 comparison — settled', run: '4 + 3 + 2 + 1 = 10' },
  ]
  rows.forEach((r, i) => {
    const y = 40 + i * 44
    parts.push(dm203Txt(52, y + 21, r.label, 11.5, dm203c.ink, 'end', '700'))
    r.arr.forEach((v, j) => {
      const cx = 70 + j * 46
      const locked = i === 4 || (i > 0 && j >= 5 - i)
      parts.push(dm203Rect(cx, y, 36, 30, locked ? dm203c.panel : dm203c.white, locked ? 0.95 : 1, locked ? dm203c.green : dm203c.ink, locked ? 2 : 1.5))
      parts.push(dm203Txt(cx + 18, y + 20, `${v}`, 12.5, locked ? dm203c.green : dm203c.ink, 'middle', '700'))
    })
    parts.push(dm203Txt(316, y + 21, r.cost, 10.5, dm203c.tealInk, 'start'))
    parts.push(dm203Txt(556, y + 21, r.run, 12, dm203c.amber, 'start', '700'))
  })
  parts.push(dm203Txt(380, 280, 'the Gauss pairing closes the law: 4 + 3 + 2 + 1 = (4 + 1) + (3 + 2) = 5 + 5 = 10 = 5 × 4 ÷ 2 = n(n−1)/2 at n = 5', 11, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(380, 300, 'the law scales: 45 comparisons at n = 10 (9 + 8 + ⋯ + 1), 4,950 at n = 100 (99 + 98 + ⋯ + 1) — the quadratic census', 10.5, dm203c.tealInk, 'middle'))
  parts.push(dm203Txt(380, 318, 'pass k costs n − k because k − 1 seats are already locked — the frontier shrinks by one per pass', 10.5, dm203c.ink, 'middle'))
  return dm203Svg(760, 330, 'The bubble-sort pass register five, two, eight, one, nine counted pass by pass: four comparisons, then three, two and one, the running census 4, 7, 9 and 10 closed by the Gauss pairing as n times n minus one over two', 'Five rows of five boxes showing the register as given and after each of four passes, the locked tail tinted green as it grows. Each pass row is labelled with its comparison cost — four, three, two, one — and the running totals 4, then 7, then 9, then 10 at the right. Footnotes give the Gauss pairing of the sum four plus three plus two plus one as five plus five equals ten, the witnesses 45 at n = 10 and 4,950 at n = 100, and the frontier law that pass k costs n minus k.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — a probe count verified by halving: the n =     */
/* 1000 survivor chain drawn arrow by arrow to its ten probes, with   */
/* the rung check 2⁹ = 512 ≤ 1000 &lt; 1024 = 2¹⁰                        */
/* ------------------------------------------------------------------ */
const dm203S3 = (): string => {
  const parts: string[] = []
  parts.push(dm203Txt(380, 18, 'S3 — n = 1000 VERIFIED BY HALVING: TEN ARROWS TO AN EMPTY INTERVAL', 12.5, dm203c.ink, 'middle', '700'))
  const top: number[] = [1000, 500, 250, 125, 62]
  const bot: number[] = [31, 15, 7, 3, 1, 0]
  top.forEach((v, i) => {
    const x = 127 + i * 106
    parts.push(dm203RRect(x, 40, 72, 32, 8, dm203c.panel, 0.9, dm203c.teal, 2.2))
    parts.push(dm203Txt(x + 36, 61, `${v}`, 12.5, dm203c.ink, 'middle', '700'))
    if (i < 4) {
      parts.push(dm203Arrow(x + 72, 56, x + 106, 56, dm203c.orange, 2.2))
      parts.push(dm203Halo(x + 89, 32, `probe ${i + 1}`, 9, dm203c.orange, 'middle', '700'))
    }
  })
  bot.forEach((v, i) => {
    const x = 76 + i * 106
    parts.push(dm203RRect(x, 140, 72, 32, 8, v === 0 ? dm203c.panel2 : dm203c.panel, 0.9, v === 0 ? dm203c.amber : dm203c.teal, 2.2))
    parts.push(dm203Txt(x + 36, 161, `${v}`, 12.5, dm203c.ink, 'middle', '700'))
    if (i < 5) {
      parts.push(dm203Arrow(x + 72, 156, x + 106, 156, dm203c.orange, 2.2))
      parts.push(dm203Halo(x + 89, 132, `probe ${i + 6}`, 9, dm203c.orange, 'middle', '700'))
    }
  })
  parts.push(dm203Line(587, 74, 587, 106, dm203c.teal, 2, '5 4'))
  parts.push(dm203Line(587, 106, 112, 106, dm203c.teal, 2, '5 4'))
  parts.push(dm203Arrow(112, 106, 112, 138, dm203c.teal, 2))
  parts.push(dm203Txt(349, 99, 'probe 5: 62 → 31 — the chain wraps', 9.5, dm203c.tealInk, 'middle', '700'))
  parts.push(dm203Txt(380, 200, 'the rung check: 2⁹ = 512 ≤ 1000 &lt; 1024 = 2¹⁰, so ⌊log₂ 1000⌋ = 9 and the census reads ⌊log₂ 1000⌋ + 1 = 10 probes', 10.5, dm203c.ink, 'middle', '700'))
  parts.push(dm203Txt(380, 219, 'the ceiling reading agrees — ⌈log₂ 1000⌉ = 10, since 1000 is no power of two — and each arrow is one probe: m → ⌊m/2⌋ until empty', 10.5, dm203c.tealInk, 'middle'))
  return dm203Svg(760, 230, 'The n = 1000 halving chain verified arrow by arrow: 1000 to 500 to 250 to 125 to 62, then 31 to 15 to 7 to 3 to 1 to 0 — ten arrows, ten probes, the floor of log base 2 of 1000 plus one', 'Two rows of rounded boxes joined by orange arrows labelled probe 1 through probe 10, following the survivor counts 1000, 500, 250, 125 and 62 in the first row, then 31, 15, 7, 3, 1 and an amber 0 in the second, with a dashed teal wrap between the rows at probe 5. Footnotes give the rung check — two to the ninth is 512, at most 1000, below 1024, so the floor of log base 2 of 1000 is 9 and the census reads 10 — and note that the ceiling reading also gives 10 because 1000 is not a power of two.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 2.3 — the chapter synthesis close        */
/* ------------------------------------------------------------------ */
export const lessonDm203: Lesson = {
  id: 'dm-the-complexity-census',
  number: '2.3',
  title: 'The Complexity Census',
  concepts: ['the complexity classes', 'binary search', 'the doubling law', 'the quadratic census', 'the tractability wall', 'the algorithmic census table'],
  objectives: [
    'Hang the chapter\u2019s algorithms on one census wall, matching each of the eight classes — 1, log n, n, n log n, n², n³, 2ⁿ, n! — to its canonical algorithm, from the Gauss formula\u2019s fixed handful of operations to permutation enumeration beyond the wall',
    'Own binary search formally: state the sorted-input precondition, run the algorithm block, and certify the worst-case probe census ⌊log₂ n⌋ + 1 with the four witnesses 16 → 5, 100 → 7, 1000 → 10 and 1,000,000 → 20 probes',
    'Count the quadratic census: trace bubble sort\u2019s pass register [5, 2, 8, 1, 9] pass by pass through its 10 = 4 + 3 + 2 + 1 comparisons, derive the n(n−1)/2 law, and verify the 45 and 4,950 witnesses',
    'Run the doubling-law diagnostic on the pinned quartet — linear 100 → 200 doubles the work, quadratic 10² = 100 → 20² = 400 quadruples it, logarithmic ⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8 adds one probe, exponential 2¹⁰⁰ → 2²⁰⁰ squares it',
    'Price the tractability wall: convert 2⁵⁰ and 2⁶⁰ operations at one per nanosecond into 13.0 days and 36.53 years, witness 2⁵⁰ dwarfing n³ = 125,000 by roughly nine billion, and name the class P honestly',
    'Assemble the chapter synthesis in one census table — 2.1\u2019s algorithms priced by 2.2\u2019s asymptotic machine — and re-issue the book\u2019s map: induction industrialised in chapter 3, counting at depth in chapter 4',
  ],
  prerequisites: ['dm-algorithms-as-objects', 'dm-the-growth-of-functions-big-o-and-its-kin'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter closes with a bill                     */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'A chapter that opened with a question closes with a bill. Lesson 2.1, Algorithms as Objects, asked what an algorithm IS and answered with the five properties — input, output, definiteness, finiteness, effectiveness — and with a shelf of working machines: the linear search that walked the register [17, 23, 8, 41, 15, 29] and found 41 in four comparisons, the maximum scan that traced 7 → 12 → 12 → 19 → 19 in four comparisons, the halving chain that cut 100 down to 1 in seven steps, and the Collatz path that raised the one question this book cannot yet answer. Lesson 2.2, The Growth of Functions: Big-O and Its Kin, built the pricing machine itself — the certificates O, Ω and Θ, the leading term, the sandwich $3x^2 \\le 3x^2 + 7x + 2 \\le 12x^2$ that pins a polynomial between constant multiples of its leading term. This lesson spends it all. The complexity census takes every algorithm the chapter has met, prices it, and hangs it on one wall of eight rungs — and the wall\u2019s headline is already famous: one million sorted items cost a binary search twenty probes in the worst case, and cost a linear scan one million comparisons in its own worst case. Every number on that wall was computed by the chapter\u2019s pin engine before a word of this prose existed — the figures are drawn from the arithmetic, never the other way round.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and the last one gathers the chapter whole. First, the census itself: the eight classes — 1, log n, n, n log n, n², n³, 2ⁿ, n! — each mounted on its canonical algorithm and read off a single reference table evaluated at n = 50. Second, binary search owned at last: 2.1 planted it as a teaser and this lesson gives it its algorithm block, its precondition, its worst-case probe census ⌊log₂ n⌋ + 1, and the halving argument that proves the census tight. Third, the quadratic census: bubble sort\u2019s pass register [5, 2, 8, 1, 9] worked pass by pass to its 10 = 4 + 3 + 2 + 1 comparisons, and the law n(n−1)/2 that scales those ten comparisons to 45 and to 4,950. Fourth, the doubling law — the reader\u2019s own diagnostic instrument, run on a pinned quartet of responses to a doubled input. Fifth, the tractability wall, where 2⁵⁰ operations cost 13.0 days and 2⁶⁰ operations cost 36.53 years at one operation per nanosecond. And sixth, the chapter in one page: the synthesis table, the map of the book ahead — chapter 3 industrialises the proofs, chapter 4 takes the censuses to depth — and the census taker\u2019s creed, stated once, at the end.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE CENSUS — the eight classes on one wall                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Census — Eight Classes on One Wall' },
    {
      kind: 'para',
      text: 'What does an algorithm COST? The question sounds managerial, and it is in fact the most mathematical question the chapter has asked. Lesson 2.2 answered it in general: the cost of a machine is a function of the input size n, and two functions cost the same when they are Θ-of one another — when each is bounded above and below by constant multiples of the other, exactly as the spine polynomial $3x^2 + 7x + 2$ is bounded below by $3x^2$ and above by $12x^2$ for every $x \\ge 1$. The certificates were built there; the algebra of the leading term was built there. What 2.2 did not do — what only a census can do — is line the chapter’s own algorithms up against one another and price them all on one scale, the way a market prices goods in one currency. That is this lesson’s first move. The scale has eight rungs, it is drawn once in Figure F1 and tabulated once in Table 1, and every algorithm the chapter has met lands on exactly one of the eight. No algorithm lands between rungs, because Θ-classes have no gaps at the top: whatever a machine’s worst-case count is, some rung of this ladder eventually contains it.',
    },
    {
      kind: 'para',
      text: 'Walk the rungs from the floor to the wall, each carrying its canonical algorithm. The floor rung O(1) — constant time — belongs to the Gauss formula, and there is a distinction to honor at once because the chapter met the same sum twice. 2.1’s accumulator adds term by term: 99 additions for the sum 1 + 2 + ⋯ + 100, and the count of additions GROWS with n — the accumulator is Θ(n), one rung up. The closed formula n(n+1)/2 computes the same 5050 with a fixed handful of arithmetic — read n, add one, multiply, halve — a count that does not grow at all: the Gauss formula is O(1), the census floor. The second rung, O(log n), is binary search’s home, and this lesson’s second section owns it formally. The third, O(n), carries the chapter’s scanners: linear search, which in the worst case walks all n entries of the register (2.1’s hunt for 29, the last of six, took all six comparisons), and the maximum, which takes n − 1 comparisons and no more. The fourth rung, O(n log n), is named for merge sort, the divide-and-conquer sorter whose deeper implementations belong to the Data Structures book on the computer-science shelf; this chapter names the rung and leaves the code on that shelf. The fifth, O(n²), is bubble sort’s, and section three works its bill to the last comparison. The sixth, O(n³), is named for the naive matrix multiply — three nested loops over the n × n entries. And the top two rungs are pure enumeration: O(2ⁿ) counts every subset of an n-element set — the bit-string census that the chapter 1 lesson Continuous versus Discrete grew to 2²⁰ = 1,048,576 — and O(n!) counts every ordering, the 3! = 6 permutations of a three-object shelf grown beyond every power.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The complexity classes',
      text: 'The complexity class of an algorithm is the Θ-family of its worst-case operation count as a function of the input size n: two algorithms sit on the same class when their worst-case counts are big-Theta of one another. The census recognizes eight classes, in rising order: 1 (constant), log n (logarithmic), n (linear), n log n (linearithmic), n² (quadratic), n³ (cubic), 2ⁿ (exponential) and n! (factorial). Thus, $f(n) \\in \\Theta(g(n))$ when constants $c, C > 0$ exist with $c\\,g(n) \\le f(n) \\le C\\,g(n)$ for all large enough n — and the census reads one class off each algorithm: the Gauss formula O(1), binary search Θ(log n), linear search and the maximum Θ(n), bubble sort Θ(n²), subset enumeration Θ(2ⁿ), permutation enumeration Θ(n!).',
    },
    {
      kind: 'figure',
      caption: 'The census tower: eight rungs from the cheapest class to the factorial wall. Each rung carries its class on the left in the rung’s colour, its canonical chapter algorithm in the middle, and its doubling signature on the right — the Gauss formula on O(1), binary search on O(log n), the linear search and maximum scans on O(n), merge sort named on O(n log n), bubble sort on O(n²), the naive matrix multiply on O(n³), subset enumeration on O(2ⁿ) and permutation enumeration on O(n!). The red bracket over the top two rungs is THE WALL — the tractability wall that section five prices in days and years: 2⁵⁰ operations at one per nanosecond already cost 13.0 days, 2⁶⁰ cost 36.53 years, and the factorial rung is beyond every calendar.',
      svg: dm203F1(
        'The census tower: eight rungs, each labelled with its complexity class, its canonical chapter algorithm and its doubling signature, with the top two rungs bracketed as the tractability wall',
        'Eight stacked rounded panels from bottom to top labelled O(1), O(log n), O(n), O(n log n), O(n²), O(n³), O(2ⁿ) and O(n!), the bottom three emerald, the middle three amber and orange, the top two orange-red and bracketed in red as the wall. Each panel names its algorithm — the Gauss formula, binary search, linear search and the maximum, merge sort, bubble sort, naive matrix multiply, subset enumeration and permutation enumeration — and its doubling signature such as work ×2, work ×4, +1 probe or work squares. A green arrow on the left marks cost climbing upward.',
      ),
    },
    {
      kind: 'table',
      caption: 'The algorithmic census table — the eight classes, each with its canonical chapter algorithm, its value at n = 50, and its signature when the input doubles.',
      head: ['class', 'canonical algorithm (this chapter’s witness)', 'value at n = 50', 'doubling signature'],
      rows: [
        ['O(1)', 'the Gauss formula n(n+1)/2 — 5050 in a fixed handful of operations', 'a fixed handful', 'unchanged'],
        ['O(log n)', 'binary search — the halving machine of this lesson', 'log₂ 50 ≈ 5.64 (6 probes worst case)', 'work +1 step'],
        ['O(n)', 'linear search, the maximum — one pass down the register', '50', 'work ×2'],
        ['O(n log n)', 'merge sort — named; the CS shelf owns the code', '≈ 282.19', 'work ×2 and a little'],
        ['O(n²)', 'bubble sort — the comparison census n(n−1)/2', '2,500', 'work ×4'],
        ['O(n³)', 'naive matrix multiply — three nested loops', '125,000', 'work ×8'],
        ['O(2ⁿ)', 'subset enumeration — the ch.1 bit-string census grown', '1,125,899,906,842,624', 'work squares'],
        ['O(n!)', 'permutation enumeration — the 3! = 6 of ch.1 grown', '≈ 3.04 × 10⁶⁴', 'beyond the wall'],
      ],
    },
    {
      kind: 'para',
      text: 'Now read the table’s third column — the n = 50 row the engine pinned before this prose existed. The bottom six rungs climb within sight: a fixed handful, 5.64, 50, 282.19, 2,500, 125,000. Even the cubic rung’s 125,000 operations is about an eighth of a millisecond at one operation per nanosecond — a cost a practitioner pays without noticing. Then the step change: 2⁵⁰ = 1,125,899,906,842,624, more than a quadrillion, which dwarfs the cubic rung directly beneath it by a factor of roughly nine billion — the exact floor quotient is 9,007,199,254. And the factorial rung does not climb so much as detonate: 50! ≈ 3.04 × 10⁶⁴, a number with sixty-five digits. The census’s most important structural fact sits in this one column: the gaps between neighbouring rungs WIDEN as n grows. Between n and n² at n = 50 the factor is 50; between n³ and 2ⁿ it is already nine billion; and 2.2’s hierarchy census told the same story at n = 20, where the factorial out-scales the exponential by the quotient 20!/2²⁰ = 2,320,196,159,531 — more than two trillion times.',
    },
    {
      kind: 'equation',
      latex: '\\text{at } n = 50: \\quad \\log_2 50 \\approx 5.64, \\;\\; n = 50, \\;\\; n\\log_2 n \\approx 282.19, \\;\\; n^2 = 2{,}500, \\;\\; n^3 = 125{,}000, \\;\\; 2^{50} = 1{,}125{,}899{,}906{,}842{,}624, \\;\\; 50! \\approx 3.04 \\times 10^{64} \\tag{2.1}',
      note: 'The census row at n = 50, every value engine-pinned before a word of this prose existed: the classes read left to right from logarithmic to factorial, with the constant rung reading 1 — a fixed handful of operations whatever n is. The two neighbours that matter for section five are the last two before the factorial: n³ = 125,000 against 2⁵⁰ = 1,125,899,906,842,624 — a factor of about 9 billion between one rung and the next (the exact floor quotient 9,007,199,254).',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A wall, not a ladder',
      text: 'The census’s rungs are not equally spaced — they pull apart as n grows. For small n the classes are near neighbours: 2.2’s hierarchy census at n = 10 read log n ≈ 3.32, n = 10, n log n ≈ 33.22, n² = 100, n³ = 1000, 2ⁿ = 1024 — the cubic and exponential rungs nearly tied, a factor of barely 1.024 apart. A careless programmer reading n = 10 concludes that the choice of algorithm is a matter of taste. It is not. At n = 20 the near-tie is already a factor of 131 (8,000 against 1,048,576); at n = 50 it is nine billion. Each census rung eventually dominates every rung below it, and the domination arrives earlier than intuition expects. The class you choose is a promise about the future of your input sizes — the eight-class census is the vocabulary of that promise, and the doubling law of section four is how you hear it knocking.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — pricing four chapter algorithms',
      steps: [
        'Price the Gauss formula: the closed form n(n+1)/2 evaluates 1 + 2 + ⋯ + 100 as 100 × 101 ÷ 2 = 5050 in a fixed handful of operations — O(1), the census floor. (The accumulator’s 99 additions sit one rung up, Θ(n): the same answer at a growing price.)',
        'Price linear search: the worst case scans all n entries — 2.1’s register [17, 23, 8, 41, 15, 29] gave all six comparisons for the last-placed 29, exactly n — Θ(n).',
        'Price bubble sort: the pass register [5, 2, 8, 1, 9] costs 4 + 3 + 2 + 1 = 10 = n(n−1)/2 comparisons at n = 5 — Θ(n²), the quadratic census this lesson works in full below.',
        'Price subset enumeration: an n-element set carries 2ⁿ subsets — already 2²⁰ = 1,048,576 at n = 20 — Θ(2ⁿ), on the wrong side of the wall.',
      ],
      answer: 'O(1), Θ(n), Θ(n²), Θ(2ⁿ) — four rungs, four futures: the same chapter priced from its floor to its wall.',
    },

    /* -------------------------------------------------------------- */
    /* 2. BINARY SEARCH, OWNED — the probe census                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Binary Search, Owned — The Probe Census' },
    {
      kind: 'para',
      text: '2.1 planted binary search as a teaser and 2.2 named its class; this section takes ownership. The teaser ran the halving chain 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1 and counted seven halvings — ⌈log₂ 100⌉ = 7, the ceiling form, because each arrow keeps the larger half of a shrinking interval and rounds up. The growth machine of 2.2 then certified the class: binary search is Θ(log n), the census’s second rung. What is still missing is the formal object — the algorithm written to the chapter’s pseudocode discipline, its precondition stated as part of its contract, and the exact worst-case probe count with its four pinned witnesses. That count is the probe census, the sharpest exact formula this chapter owns: ⌊log₂ n⌋ + 1. Read it once with the witnesses the engine pinned: a register of 16 items asks 5 probes in the worst case, 100 items ask 7, 1000 items ask 10, and 1,000,000 items ask 20.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Binary search',
      text: 'Binary search is the algorithm that, given a SORTED register $a_1 \\le a_2 \\le \\cdots \\le a_n$ and a target t, repeatedly probes the middle element of the live interval and keeps only the half in which t must lie if it is present — declaring t found when a probe returns it, and absent when the interval empties. Thus, each probe removes the probed element and discards the smaller side, so a live interval of m candidates falls to at most $\\lfloor m/2 \\rfloor$: the worst path on 16 candidates runs 16 → 8 → 4 → 2 → 1 → 0 — five probes, ⌊log₂ 16⌋ + 1.',
    },
    {
      kind: 'algorithm',
      title: 'Binary search — the halving machine (precondition: the register is SORTED)',
      lines: [
        { code: 'GIVEN a sorted register a₁ ≤ a₂ ≤ ⋯ ≤ aₙ and a target t', note: 'the precondition is part of the contract: on an unsorted register the machine is not slow, it is WRONG' },
        { code: 'SET low ← 1, high ← n' },
        { code: 'WHILE low ≤ high:' },
        { code: '    SET mid ← ⌊(low + high)/2⌋            // probe the middle element' },
        { code: '    IF a[mid] = t: RETURN mid              // found, at this probe' },
        { code: '    ELSE IF a[mid] < t: SET low ← mid + 1  // t, if present, lives right' },
        { code: '    ELSE: SET high ← mid − 1               // t, if present, lives left' },
        { code: 'RETURN not-found                          // the interval is empty: t is absent' },
      ],
      note: 'Worst case ⌊log₂ n⌋ + 1 probes: each probe tests one element and keeps the larger half of the rest, so the survivor count follows m → ⌊m/2⌋ until it reaches 0. On 1,000,000 sorted items the loop runs at most 20 times — the census headline against the linear scan’s million.',
    },
    {
      kind: 'para',
      text: 'Now the census itself, and the honest accounting of one arrow. When a probe tests the middle of an interval of m candidates, three things leave at once — the probed element itself, everything to its left, and everything to its right — and the algorithm keeps the larger of the two sides. The larger side of the m − 1 remaining candidates has size ⌈(m−1)/2⌉, and the identity ⌈(m−1)/2⌉ = ⌊m/2⌋ (check both parities: m even gives m/2 either way, m odd gives (m−1)/2 either way) makes the survivor rule a clean floor halving, m → ⌊m/2⌋. The worst case is the ABSENT target, because absence forces the interval all the way to 0 — every survivor must be eliminated before not-found can be certified. The probe count is therefore the number of arrows in the chain n → ⌊n/2⌋ → ⋯ → 0, and the derivation below counts it exactly. The reconciliation with 2.1’s teaser deserves one careful sentence: the teaser’s ceiling chain counted halvings needed to REACH a single survivor — ⌈log₂ n⌉ of them — while the probe census counts probes needed to EMPTY the interval — ⌊log₂ n⌋ + 1 — and the two agree everywhere except at exact powers of two, where the census’s +1 is precisely the probe that tests the last survivor. At n = 16: four halvings reach the last candidate, and the fifth probe tests it. At n = 100 both readings give 7 — which is why the teaser could foreshadow without lying.',
    },
    {
      kind: 'derivation',
      title: 'The probe census ⌊log₂ n⌋ + 1, proved by the halving argument',
      statement: 'Claim: binary search on n sorted items takes at most ⌊log₂ n⌋ + 1 probes in the worst case, and the four pinned witnesses are exact: 16 → 5, 100 → 7, 1000 → 10, 1,000,000 → 20.',
      steps: [
        {
          label: 'The survivor rule',
          formula: 'm \\;\\longrightarrow\\; \\left\\lceil \\tfrac{m-1}{2} \\right\\rceil \\;=\\; \\lfloor m/2 \\rfloor',
          explanation: 'A probe tests one element and discards the smaller side, so of m candidates at most ⌊m/2⌋ survive — an identity in both parities, not an inequality. This single rule is the load-bearing halving of the whole census.',
        },
        {
          label: 'After k probes',
          formula: 'm_k \\;\\le\\; \\left\\lfloor \\frac{n}{2^{k}} \\right\\rfloor',
          explanation: 'Iterating floor-halving k times leaves at most ⌊n/2ᵏ⌋ candidates: nested floor divisions compose exactly, ⌊⌊n/2⌋/2⌋ = ⌊n/4⌋, and so on down — the 2.1 halving loop reached 1 from 64 in six steps by the same arithmetic.',
        },
        {
          label: 'The interval empties',
          formula: '\\left\\lfloor \\frac{n}{2^{k}} \\right\\rfloor = 0 \\;\\Longleftrightarrow\\; 2^{k} > n \\;\\Longleftrightarrow\\; k \\,\\ge\\, \\lfloor \\log_2 n \\rfloor + 1',
          explanation: 'The interval is empty exactly when 2ᵏ outgrows n, and the least k with 2ᵏ > n is one more than the largest k with 2ᵏ ≤ n — which is the definition of ⌊log₂ n⌋ + 1. Five probes therefore cover every register up to 31 = 2⁵ − 1 items; the thirty-second forces a sixth.',
        },
        {
          label: 'The four witnesses verified',
          formula: '16 \\to 5, \\quad 100 \\to 7, \\quad 1000 \\to 10, \\quad 10^{6} \\to 20',
          explanation: '⌊log₂ 16⌋ + 1 = 4 + 1 = 5; ⌊log₂ 100⌋ + 1 = 6 + 1 = 7; ⌊log₂ 1000⌋ + 1 = 9 + 1 = 10; ⌊log₂ 1,000,000⌋ + 1 = 19 + 1 = 20. The engine ran each halving chain to 0 to confirm them — the n = 1000 chain is 1000 → 500 → 250 → 125 → 62 → 31 → 15 → 7 → 3 → 1 → 0, ten arrows, ten probes.',
        },
      ],
      result: 'Binary search’s worst case is at most ⌊log₂ n⌋ + 1 probes, and the ceiling chain of 2.1’s teaser agrees with it everywhere except at the powers of two, where the +1 is the probe that tests the last survivor. The matching lower bound — no comparison-based halving search can do better — is the Level 6 exercise: the halving pigeonhole.',
    },
    {
      kind: 'table',
      caption: 'The probe census — the four engine-pinned witnesses of ⌊log₂ n⌋ + 1.',
      head: ['register size n', '⌊log₂ n⌋', 'worst-case probes ⌊log₂ n⌋ + 1', 'the halving chain begins'],
      rows: [
        ['16', '4', '5', '16 → 8 → 4 → 2 → 1 → 0'],
        ['100', '6', '7', '100 → 50 → 25 → 12 → 6 → 3 → 1 → 0'],
        ['1000', '9', '10', '1000 → 500 → 250 → 125 → 62 → 31 → ⋯'],
        ['1,000,000', '19', '20', '1,000,000 → 500,000 → 250,000 → 125,000 → ⋯'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The binary-search probe tree on sixteen elements. Every node is a probe — the position it tests — and every element 1 through 16 is probed on exactly one path from the root: the root probes 8, its children 4 and 12, then 2, 6, 10, 14, then the eight odd positions, with 16 hanging one level deeper below 15. The orange path 8 → 12 → 14 → 15 → 16 is the worst case: five probes, ⌊log₂ 16⌋ + 1, walking the live intervals [1..16] → [9..16] → [13..16] → [15..16] → [16..16]. Four halvings reach the last candidate; the fifth probe tests it — the power-of-two case where the +1 earns its keep.',
      svg: dm203F2(
        'The binary-search probe tree on 16 elements with the five-probe worst path 8 to 12 to 14 to 15 to 16 highlighted in orange',
        'A decision tree of sixteen circular nodes labelled 1 through 16 in five levels: the root 8, then 4 and 12, then 2, 6, 10 and 14, then the odd positions 1, 3, 5, 7, 9, 11, 13, 15, with 16 as the deepest node below 15. Faint green edges join every node to its children, and an orange path runs 8, 12, 14, 15, 16 with probe 1 through probe 5 labels. Notes state that every position is probed on exactly one path and that the deepest path costs five probes, the floor of log base two of 16 plus one.',
      ),
    },
    {
      kind: 'para',
      text: 'The tree makes the census visible. Binary search on a sorted register IS a decision tree: each internal node is a probe, each root-to-node path is one possible run, and the worst case is the deepest path. Because the middle probe splits the live interval as evenly as the arithmetic allows, the tree is as shallow as a sixteen-element tree can be — depth five, with room to spare, since five probes cover every register up to 31 = 2⁵ − 1 items and the thirty-second item is the first to force a sixth. A crooked search — one that probes off the middle — builds a lopsided tree, and a lopsided tree has a deeper worst path: the census’s ⌊log₂ n⌋ + 1 is a guarantee about the middle-probing DISCIPLINE, not a law of nature. The Data Structures book on the computer-science shelf makes the same point at length for balanced search trees, where rotations are the machinery that enforces the halving discipline; this chapter states the principle and leaves the rotations to the shelf.',
    },
    {
      kind: 'figure',
      caption: 'The probe census against the linear scan, on one axis. The amber curve is ⌊log₂ n⌋ + 1 at the four pinned stations: 5 probes at n = 16, 7 at n = 100, 10 at n = 1000, 20 at n = 10⁶ — flattening almost immediately. The dashed green line is the linear scan’s worst case — the register size itself — leaving the chart between the first two stations: 16 comparisons at n = 16 is still on the page, 100 at n = 100 is not, and a million at the last station is a factor of 50,000 above the 20 probes. Each doubling of n adds ONE probe to the binary search while it doubles the linear scan — the logarithm’s mercy, drawn.',
      svg: dm203F3(
        'The probe census chart: the flattening curve of binary-search probes 5, 7, 10 and 20 at the pinned register sizes 16, 100, 1000 and one million, against the linear scan leaving the chart',
        'A chart with a green axis, four evenly spaced stations labelled n = 16, n = 100, n = 1000 and n = 10⁶, and an amber curve through amber dots at heights 5, 7, 10 and 20 labelled by their values. A dashed green line rises steeply from the first station and exits the top of the chart with a break mark, labelled as the linear scan: 16 comparisons at n = 16 and already off the chart at n = 100. Footnotes state the headline — one million items, 20 binary probes against 1,000,000 linear scans, a factor of 50,000.',
      ),
    },
    {
      kind: 'para',
      text: 'This is the lesson’s headline, and it deserves its own paragraph: one million items cost a binary search twenty probes and a linear scan one million comparisons — a factor of 50,000, pinned by the engine before this prose existed. The reason is structural, not lucky. Each doubling of the register adds one probe to the binary search and doubles the linear scan’s work: from a hundred to a thousand items — better than three doublings — the probes go from 7 to 10 while the scan goes from 100 to 1000. The logarithm is the only census class whose response to doubling is ADDITIVE rather than multiplicative; that mercy is what the doubling law of the next section formalises as a diagnostic, and it is why 2.2 spent a whole lesson on the log function before this one could take its census.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The precondition is the contract — unsorted means wrong, not slow',
      text: 'Binary search on an unsorted register is not slow — it is WRONG. Every probe’s conclusion, “t, if present, lives to the right”, is a theorem in a sorted register and a mere guess in an unsorted one. Run the machine honestly on 2.1’s own register [17, 23, 8, 41, 15, 29] — which happens not to be sorted — hunting for 23, an element that IS there at position 2: the first probe tests position 3 (value 8), concludes 23 lives to the right, and sets low to 4; the second tests position 5 (value 15), same conclusion, low = 6; the third tests position 6 (value 29), concludes 23 lives to the left, high = 5 — and the interval empties with the verdict NOT FOUND. The sortedness precondition is part of the algorithm’s contract exactly as the input specification was one of 2.1’s five properties; honoring it costs the comparison census of the next section, because a register that is not born sorted must be sorted by an algorithm that pays for it.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Bentley’s audit — sixteen years to a correct publication',
      text: 'The census’s favourite cautionary tale is documented, not folklore. Jon Bentley, in his Programming Pearls columns (collected 1986), reported that binary search was first published in 1946 — and that the first published version demonstrably free of boundary errors appeared only in 1962, sixteen years later. Bentley’s own audits of professional programmers kept finding the same bugs: the off-by-one interval, the midpoint that never moves, the loop that cannot finish. The lesson for this chapter is exact: the algorithm is six lines long, its correctness is a theorem about boundaries, and theorems about algorithms are chapter 3’s business — the proofs, industrialised.',
    },
    {
      kind: 'para',
      text: 'One honest question closes the section. If twenty probes beat a million scans, why does anyone ever run a linear scan? Because the sorted register is not free. On an unsorted register the sort must be paid for first — bubble sort pays the comparison census n(n−1)/2, which is 4,950 comparisons for a hundred items — and only then do the 7-probe searches begin. The linear scan pays 100 comparisons per search and nothing up front. The break-even is a real, computable number, and the exercise set computes it exactly: the sort is paid for by the 54th search. The census never says binary search is always better; it says the trade has a price, the price is arithmetic, and honest arithmetic is the chapter’s whole method. The next section works that method on bubble sort’s own bill.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE QUADRATIC CENSUS — bubble sort's bill                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Quadratic Census — Bubble Sort’s Bill' },
    {
      kind: 'para',
      text: 'The last section priced searching on a register that was already sorted; this one prices the sorting itself, and the bill is a whole rung higher. Bubble sort is the chapter’s simplest sorter — simple enough to count to the last comparison — and its idea is one repeated move: walk the register from left to right, compare each neighbouring pair, and swap any pair that stands in the wrong order. Each full walk — each PASS — carries the largest unsorted element to its final seat at the right end, the way a bubble rises through water; pass after pass, the register settles. The machine demands no precondition, and that honesty is exactly what it pays for: unlike binary search, which inherits the theorem “t, if present, lives to the right” from sortedness, bubble sort may conclude NOTHING from any single comparison — every neighbouring pair must be examined. The census question is exact: how many comparisons does the full sort take on n items, worst case? The answer is the comparison census n(n−1)/2, and the engine pinned its own pass register [5, 2, 8, 1, 9] for this section to work in full.',
    },
    {
      kind: 'algorithm',
      title: 'Bubble sort — the comparison census (each pass locks the largest survivor at the right end)',
      lines: [
        { code: 'GIVEN a register a₁, a₂, ⋯, aₙ', note: 'no precondition — any register is accepted, and the honesty is paid for below' },
        { code: 'FOR pass ← 1 TO n − 1:' },
        { code: '    FOR j ← 1 TO n − pass:' },
        { code: '        IF a[j] > a[j+1]: SWAP a[j], a[j+1]    // the larger value bubbles right' },
        { code: 'RETURN the register — sorted, every seat final' },
      ],
      note: 'Pass 1 sweeps all n − 1 neighbouring pairs and locks the largest element at the far right; each later pass sweeps one fewer pair, because the locked tail no longer moves. The comparison count is therefore exactly (n − 1) + (n − 2) + ⋯ + 1 = n(n−1)/2 — 10 comparisons at n = 5, 45 at n = 10, 4,950 at n = 100: the quadratic census.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the pass register [5, 2, 8, 1, 9], worked pass by pass',
      steps: [
        'Pass 1 — four comparisons, 9 locked. Walk the pairs: 5 > 2 swaps to [2, 5, 8, 1, 9]; 5 < 8 holds; 8 > 1 swaps to [2, 5, 1, 8, 9]; 8 < 9 holds. The largest element has bubbled to the last seat and never moves again — running count 4.',
        'Pass 2 — three comparisons, 8 locked. The frontier has shrunk by one: 2 < 5 holds; 5 > 1 swaps to [2, 1, 5, 8, 9]; 5 < 8 holds. Running count 4 + 3 = 7.',
        'Pass 3 — two comparisons, 5 locked. 2 > 1 swaps to [1, 2, 5, 8, 9]; 2 < 5 holds. Running count 4 + 3 + 2 = 9.',
        'Pass 4 — one comparison, the register settles. 1 < 2 holds, the last frontier pair agrees, and [1, 2, 5, 8, 9] stands sorted — total 4 + 3 + 2 + 1 = 10 = 5 × 4 ÷ 2 = n(n−1)/2 at n = 5.',
      ],
      answer: 'Ten comparisons exactly — 4 + 3 + 2 + 1 = 10 = n(n−1)/2 at n = 5: the pass register’s full bill, every comparison named, the tail locking one seat per pass until nothing is left to swap.',
    },
    {
      kind: 'figure',
      caption: 'The pass register [5, 2, 8, 1, 9] worked pass by pass. Row by row: the input register; pass 1 costs 4 comparisons and locks 9 at the right end; pass 2 costs 3 and locks 8; pass 3 costs 2 and locks 5; pass 4 costs the final 1 and the register stands sorted as [1, 2, 5, 8, 9]. The locked tail tints green as it grows — one seat per pass — and the running count climbs the pinned ladder 4, 4 + 3 = 7, 4 + 3 + 2 = 9, 4 + 3 + 2 + 1 = 10: the comparison census n(n−1)/2 at n = 5, drawn as it is earned. The same ladder scales to 45 comparisons at n = 10 and 4,950 at n = 100.',
      svg: dm203F4(
        'The bubble-sort pass register five, two, eight, one, nine worked pass by pass to the sorted register one, two, five, eight, nine, with the running comparison count 4, 7, 9 and 10 and the locked tail growing one seat per pass',
        'Five rows of five numbered boxes. The input row shows five, two, eight, one, nine in white boxes. Each pass row shows the register after that pass with a growing green-tinted locked tail at the right end: after pass 1 the register is two, five, one, eight, nine with nine locked; after pass 2 it is two, one, five, eight, nine with eight and nine locked; after pass 3 it is one, two, five, eight, nine; after pass 4 the whole register is locked and sorted. The right column shows the running counts 4, then 4 plus 3 equals 7, then 4 plus 3 plus 2 equals 9, then 4 plus 3 plus 2 plus 1 equals 10, and footnotes state the law n times n minus one over 2 with the witnesses 45 at n = 10 and 4,950 at n = 100.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The comparison census n(n−1)/2, derived by the Gauss pairing',
      statement: 'Claim: bubble sort performs exactly (n − 1) + (n − 2) + ⋯ + 2 + 1 = n(n−1)/2 comparisons on any register of n items — 10 at n = 5, 45 at n = 10, 4,950 at n = 100.',
      steps: [
        {
          label: 'Count each pass',
          formula: '\\text{pass } k \\text{ costs } n - k \\text{ comparisons}',
          explanation: 'When pass k begins, the k − 1 largest survivors have already been locked at the right end, so the live frontier is n − (k − 1) seats long and carries n − (k − 1) − 1 = n − k neighbouring pairs. Pass 1 costs n − 1, pass 2 costs n − 2, and the last pass costs 1.',
        },
        {
          label: 'Write the total',
          formula: 'S \\;=\\; (n-1) + (n-2) + \\cdots + 2 + 1',
          explanation: 'The passes are counted by the shrinking frontier, and the total is the sum of the whole descending ladder — the same shape as the Gauss sum of chapter 1, stopped one rung earlier.',
        },
        {
          label: 'Pair outside in',
          formula: '2S \\;=\\; \\big[(n-1) + 1\\big] + \\big[(n-2) + 2\\big] + \\cdots \\;=\\; n\\,(n-1)',
          explanation: 'Write S once forward and once backward and add column by column: each outside-in pair sums to n — the first term plus the last, the second plus the second-last — and there are n − 1 terms, so the doubled sum is n(n−1). Halve it: S = n(n−1)/2. This is the Gauss pairing of chapter 1’s lesson Gauss and 5050, told exactly once, relocated one rung down.',
        },
        {
          label: 'Read the class',
          formula: '\\frac{n(n-1)}{2} = \\frac{n^2 - n}{2} \\;\\in\\; \\Theta(n^2)',
          explanation: 'By the leading-term law of 2.2, the quotient (n² − n)/2 is sandwiched between n²/4 and n²/2 for n ≥ 2: degree two, the quadratic rung — one above merge sort’s linearithmic home, one below the naive matrix multiply’s cube.',
        },
        {
          label: 'Verify the witnesses',
          formula: 'n = 5: 10; \\quad n = 10: 45; \\quad n = 100: 4{,}950; \\quad n = 1000: 499{,}500',
          explanation: 'The engine ran the pass register [5, 2, 8, 1, 9] through the machine and counted 10 comparisons exactly; the law then scales the count — 45 at n = 10, 4,950 at n = 100, 499,500 at n = 1000, each of them n(n−1)/2 to the digit.',
        },
      ],
      result: 'Bubble sort’s comparison census is exactly n(n−1)/2 — the passes pay the descending ladder n − 1 down to 1, the Gauss pairing sums the ladder, and the leading-term law reads the class Θ(n²). Sorting is a rung dearer than searching: the same hundred items that cost 7 binary probes to SEARCH cost 4,950 comparisons to SORT.',
    },
    {
      kind: 'equation',
      latex: '(n-1) + (n-2) + \\cdots + 1 = \\frac{n(n-1)}{2}; \\qquad \\frac{n(n-1)}{2} = \\frac{n^2 - n}{2} \\in \\Theta(n^2) \\tag{2.2}',
      note: 'The comparison census, closed by the Gauss pairing: the passes pay n − 1, n − 2, …, 1 comparisons, the outside-in pairs each sum to n, and the halved total n(n−1)/2 reads as the quadratic class by the leading-term law. The witnesses: 10 = 4 + 3 + 2 + 1 at n = 5, 45 at n = 10, 4,950 at n = 100, 499,500 at n = 1000.',
    },
    {
      kind: 'para',
      text: 'A hundred-item register makes the rungs visible side by side. Searching it costs, worst case, 100 comparisons linear or 7 probes binary — the sorted-input precondition already paid. Sorting it costs 4,950 comparisons — bubble sort’s census at n = 100, more than forty-nine linear searches’ worth of work before the first query is even asked. And the census curve in Figure F5 shows why the rung matters more than any constant: at n = 10 the quadratic census reads a modest 45; at n = 100 it reads 4,950 — a hundredfold jump for a tenfold input; at n = 1000 it reads 499,500, another hundredfold for another tenfold. Each tenfold growth of the register multiplies the quadratic bill by roughly a hundred — the census’s own doubling law, squared and squared again. Meanwhile the linear scan’s bill grows as n itself, and on the figure’s scale it barely lifts off the floor: the two curves are not in the same business.',
    },
    {
      kind: 'figure',
      caption: 'The comparison census drawn against the linear scan, on one axis. The orange curve is bubble sort’s n(n−1)/2, computed point by point from the engine: 10 comparisons at n = 5, 45 at n = 10, 1,225 at n = 50, 4,950 at n = 100 — the witnesses marked in amber. The dashed green line is the linear scan, nearly flat on this scale: n comparisons, 100 at the right edge of the chart. The two are not in the same business — sorting is the dearer census by a factor of about fifty at n = 100 (4,950 against 100), and the factor grows without bound: the quadratic curve pulls away from the line exactly as the doubling law promises, ×4 against ×2 at every doubling.',
      svg: dm203F5(
        'The comparison census: the quadratic curve n times n minus one over two drawn point by point against the near-flat linear scan, with the pinned witnesses 10, 45 and 4,950 marked',
        'A chart with a green axis from n = 0 to 100 on the horizontal and comparisons up to 5,000 on the vertical. An orange curve rises gently then steeply, passing amber dots at n = 5 with value 10, n = 10 with value 45 and n = 100 with value 4,950. A dashed green line labelled the linear scan runs almost flat from the origin to 100 at the right edge. Notes state that sorting the hundred-item register costs 4,950 comparisons against 100 to scan it once, and that the curve reads 1,225 at n = 50.',
      ),
    },
    {
      kind: 'para',
      text: 'The comparison census settles the honest question the last section left open: WHEN is binary search worth its sort? Price a hundred-item register that must answer many queries, and price both routes to the same answer. The linear route pays 100 comparisons per query and nothing up front. The sorted route pays bubble sort’s 4,950 comparisons ONCE, then ⌊log₂ 100⌋ + 1 = 7 probes per query. After k queries the bills read 100k against 4,950 + 7k, and the sorted route takes the lead for good at the first k where 93k exceeds 4,950 — that is, where k exceeds 4,950 ÷ 93 = 53.2…. The break-even is the 54th search, exactly as the last section promised: at fifty-three queries the linear route still leads, 5,300 against 5,321; at fifty-four the sorted route passes it, 5,328 against 5,400; and every later query widens the sorted lead by a further 93 comparisons. The census never says binary search is always better — for a single lookup the linear scan is nearly fifty times cheaper, and for a handful of lookups it stays ahead. The census says the trade has a PRICE, the price is arithmetic, and the arithmetic names the winner: fewer than fifty-four searches, scan; fifty-four or more, sort. The exercise set runs the same bill on other registers, and the general law is worth one sentence now: the sort is a ONE-TIME cost, the scan is a PER-QUERY cost, and the break-even is the quotient of the two.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The comparison census (the quadratic census)',
      text: 'The comparison census of a sorting algorithm is the exact worst-case number of comparisons it performs, as a function of the register size n. Bubble sort’s census is n(n−1)/2: pass k costs n − k comparisons and the passes run k = 1 through n − 1, so the total is the descending ladder (n − 1) + (n − 2) + ⋯ + 1, closed by the Gauss pairing as n(n−1)/2. Thus the pinned witnesses — 10 comparisons on the five-item register [5, 2, 8, 1, 9], 45 at n = 10, 4,950 at n = 100 — and thus the class, by the leading-term law: n(n−1)/2 = (n² − n)/2 is Θ(n²), the quadratic rung. The QUADRATIC CENSUS is this rung seen from the sorting side: the bill every naive neighbour-swapping sorter pays, and the bill merge sort’s linearithmic rung undercuts.',
    },

    /* -------------------------------------------------------------- */
    /* 4. THE DOUBLING LAW — the reader's diagnostic                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Doubling Law — The Reader’s Diagnostic' },
    {
      kind: 'para',
      text: 'Everything so far has been read from the inside: the reader who knows the algorithm counts its steps. The doubling law reads the census from the OUTSIDE, and it is the instrument a working programmer actually holds. You did not write the library; you cannot see its code; but you can double the input and watch the clock. The response names the class — four pinned signatures, one per rung of practical interest. A linear scan of a 100-item register costs 100 comparisons; double the register to 200 and the cost is 200 — the work DOUBLED. A quadratic pass costs 10² = 100; double the side to 20 and the cost is 20² = 400 — the work QUADRUPLED. A binary search of a 100-item register makes ⌈log₂ 100⌉ = 7 probes; double the register to 200 and it makes ⌈log₂ 200⌉ = 8 — the work ADDED ONE. And an exponential enumeration of a 100-element set costs 2¹⁰⁰ operations; double the set to 200 elements and the cost is 2²⁰⁰ = (2¹⁰⁰)² — the work SQUARED. Double, quadruple, add one, square: four responses, four classes, one dial — and Figure F6 draws the dial.',
    },
    {
      kind: 'figure',
      caption: 'The doubling-law dial: four gauges, one per response class, each with its pinned witness on the face. LINEAR — work ×2 when the input doubles (100 → 200). QUADRATIC — work ×4 (10² = 100 → 20² = 400). LOGARITHMIC — work +1 (⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8): the needle barely moves, the only additive response on the dial. EXPONENTIAL — work squares (2¹⁰⁰ → 2²⁰⁰ = (2¹⁰⁰)²): the needle runs off the arc, because the exponential response to doubling itself GROWS with n — there is no gauge face large enough to hold it. Double the input, read the needle: the class answers.',
      svg: dm203F6(
        'The doubling-law dial: four gauges for the four responses — linear doubles the work, quadratic quadruples it, logarithmic adds one probe, exponential squares it off the dial — each with its pinned witness',
        'Four semicircular gauges side by side. The first, green, is labelled LINEAR, verdict work times 2, witness n from 100 to 200. The second, amber, is labelled QUADRATIC, verdict work times 4, witness ten squared equals 100 to twenty squared equals 400. The third, teal, is labelled LOGARITHMIC, verdict work plus 1, witness the ceiling of log base 2 of 100 is 7 to the ceiling of log base 2 of 200 is 8. The fourth, red, is labelled EXPONENTIAL, verdict work squares, witness 2 to the 100 becoming 2 to the 200, with its needle marked off the dial. Footnotes state the diagnostic — double the input, watch the clock — and that the exponential response grows with n.',
      ),
    },
    {
      kind: 'table',
      caption: 'The doubling quartet — the four pinned responses that name the class from the outside.',
      head: ['the class', 'when n doubles', 'the pinned witness', 'why the class must answer so'],
      rows: [
        ['linear — Θ(n)', 'the work ×2', '100 → 200', 'f(2n) = 2n = 2f(n) — doubling the input doubles the count'],
        ['quadratic — Θ(n²)', 'the work ×4', '10² = 100 → 20² = 400', '(2n)² = 4n² — two factors of two multiply'],
        ['logarithmic — Θ(log n)', 'the work +1', '⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8', 'log₂(2n) = 1 + log₂ n — one new rung on the ladder'],
        ['exponential — Θ(2ⁿ)', 'the work squares', '2¹⁰⁰ → (2¹⁰⁰)² = 2²⁰⁰', '2²ⁿ = (2ⁿ)² — the doubling enters the exponent'],
      ],
    },
    {
      kind: 'para',
      text: 'One honesty clause is built into the dial: it reads the CLASS, never the constant. A linear scan whose loop body performs a hundred bookkeeping operations costs 10,000 operation-units on the hundred-item register and 20,000 on the two-hundred-item one: the response is ×2, the dial says LINEAR, and the dial is right about the class and silent about the hundred — 2.2’s exercise set ran exactly this loaded line, and the census’s answer stands: a constant, however large, never lifts a class. In the other direction, a tuned quadratic sorter that skips settled passes can halve its constant, and the dial still reads ×4 under doubling — the tune is real money on a fixed input size and invisible to the census. This is not a defect; it is the instrument’s design. The census exists because constants change with hardware, compilers and languages, while the doubling response survives them all. When the constant IS the question — a twofold speedup worth millions — put the census away and measure. When the future of growing inputs is the question, double something and read the needle.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The dial in the examination register (GATE CS)',
      text: 'The GATE CS paper asks the doubling law in both directions. Response to class: “a program’s running time went from 100 units at n = 10 to 400 units at n = 20 — the growth is” — ×4, the quadratic response, Θ(n²). Class to response: “binary search on a sorted array of 200 items makes how many more probes than on 100 items?” — ONE: ⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8, the logarithm’s signature. And the trap the register loves: “a program whose time went from 1,000,000 units to 2,000,000 units when n doubled from 500,000 to 1,000,000 is exponential” — refuse it: ×2 under doubling is the LINEAR response; the raw SIZE of the numbers is the constant’s business, and the census’s dial never reads constants. Own the quartet until it is reflex — ×2 linear, ×4 quadratic, +1 logarithmic, squares exponential — and keep the neighbours in reach: the cubic octuples (10³ = 1000 → 20³ = 8000), and the factorial multiplies by every new factor from n + 1 to 2n.',
    },

    /* -------------------------------------------------------------- */
    /* 5. THE TRACTABILITY WALL                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Tractability Wall' },
    {
      kind: 'para',
      text: 'Fix a machine: one operation per nanosecond, a billion operations per second — the honest register speed of a modern processor. The census’s bottom rungs live comfortably inside it: a billion operations is one second; 125,000 operations — the cubic rung at n = 50 — is an eighth of a millisecond. Then climb the exponential rung and watch the calendar take over. 2⁵⁰ is not a metaphor: it is 1,125,899,906,842,624 operations — one quadrillion and change — and at one operation per nanosecond that is 1,125,899.9 seconds, which is ≈ 13.0 days of unbroken computation. Ten more on the exponent multiplies the bill by 2¹⁰ = 1024: 2⁶⁰ is 1,152,921,504,606,846,976 operations, ≈ 36.53 years — a working life, spent enumerating the subsets of a sixty-element set. This is the tractability wall: the rung where the arithmetic stops being an engineering budget and starts being a human calendar, and no cleverness on the rungs below it changes which side of the wall an algorithm lives on.',
    },
    {
      kind: 'figure',
      caption: 'The tractability wall as a calendar, one operation per nanosecond. The rungs of ten on the exponent: 2³⁰ = 1,073,741,824 operations ≈ 1.07 seconds — the 1 GHz second itself; 2⁴⁰ ≈ 18.3 minutes — a coffee break; 2⁵⁰ = 1,125,899,906,842,624 ns ≈ 13.0 days — the pinned rung, a fortnight of unbroken computation; 2⁶⁰ ≈ 36.53 years — the wall, a working life. Each rung multiplies the time by 2¹⁰ = 1024, and the wall’s own footnote is the census’s sharpest contrast: at n = 50 the exponential rung 2⁵⁰ = 1,125,899,906,842,624 dwarfs the cubic rung n³ = 125,000 by a factor of about nine billion. Subset enumeration of a sixty-element set — 2⁶⁰ subsets, one per nanosecond — stands on the wrong side of every deadline.',
      svg: dm203F7(
        'The tractability wall as a stack of calendar bands: 2 to the 30 ≈ 1.07 seconds, 2 to the 40 ≈ 18.3 minutes, 2 to the 50 = 13.0 days, 2 to the 60 ≈ 36.53 years, one operation per nanosecond, each rung times 1024',
        'Four rounded bands, each with its power of two on the left, its raw nanosecond count, and its calendar time on the right: 2 to the 30 is 1,073,741,824 nanoseconds, about 1.07 seconds; 2 to the 40 is about 18.3 minutes, a coffee break; 2 to the 50 is 1,125,899,906,842,624 nanoseconds, about 13.0 days, the pinned rung; 2 to the 60 is about 36.53 years, the wall. Red arrows marked times 1024 connect the bands, and footnotes state the thousandfold climb per rung and the nine-billionfold gap between the exponential and cubic rungs at n = 50.',
      ),
    },
    {
      kind: 'equation',
      latex: '2^{50} \\text{ ns} = 1{,}125{,}899.9 \\text{ s} \\approx 13.0 \\text{ days}; \\qquad 2^{60} \\text{ ns} = 1{,}152{,}921{,}504.6 \\text{ s} \\approx 36.53 \\text{ years} \\tag{2.3}',
      note: 'The wall’s toll, converted honestly: divide by 10⁹ for seconds, by 86,400 for days, by 31,557,600 (a 365.25-day year) for years. The rung law checks the pair — 13.03 days × 1024 ≈ 13,340 days ≈ 36.53 years — and each further rung of ten on the exponent costs another thousandfold: 2⁷⁰ would be about 37,400 years, past every calendar that matters.',
    },
    {
      kind: 'para',
      text: 'Now set the wall against the rest of the census at the engine’s own station, n = 50, and read the row in one breath: log₂ 50 ≈ 5.64 (six probes, worst case, to search fifty sorted items), n log n ≈ 282.19, n² = 2,500, n³ = 125,000 — and then 2⁵⁰ ≈ 1.13 × 10¹⁵, eleven orders of magnitude past the cubic rung in a single step of the ladder. The exact floor quotient 2⁵⁰ ÷ 125,000 is 9,007,199,254: the exponential rung costs about NINE BILLION cubic rungs at n = 50 — or, in time, an eighth of a millisecond against 13.0 days. And the quotient GROWS with n: at n = 60 the exponential rung is 2⁶⁰ ≈ 1.15 × 10¹⁸ against n³ = 216,000 — a factor past five trillion — while the polynomial rungs have merely ticked up by percentages. This is what the census means by a WALL rather than a slope: between neighbouring polynomial rungs the factor is n or n² — a cost you can budget; between the last polynomial rung and the exponential rung the factor is itself exponential in n, and no constant you tune, no machine you buy, no decade of hardware speedups closes it.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Tractability and the class P, named honestly',
      text: 'The census’s working creed, stated once: POLYNOMIAL IS TRACTABLE, EXPONENTIAL IS THE WALL. The computer scientist’s name for the tractable side is P — the class of problems that admit an algorithm running in polynomial time, on some rung $n^k$ for a fixed k: the constant class, the linear, the linearithmic, the quadratic, the cubic, and every higher fixed power. The creed is a working hypothesis, not a theorem: a polynomial with an astronomical constant can lose in practice, and an exponential algorithm with a small base can win on tiny inputs. But the wall’s arithmetic is why the hypothesis holds the field: an exponential bill multiplies by 1024 every ten items of input, and no engineering budget survives that curve, while every polynomial bill scales with hardware. The formal ground — the precise definitions of P and NP, the question of their equality, the completeness of the canonical hard problems — is not this book’s to own: it belongs to the Theory of Computation book on the computer-science shelf, whose Complexity Classes chapter builds it in full. This chapter’s honest share is the arithmetic above: 2⁵⁰ ≈ 13.0 days, 2⁶⁰ ≈ 36.53 years, and the census table that says which side of the wall every algorithm in these three lessons lives on.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The wall in the examination register (GATE CS, university level)',
      text: 'Complexity items at this level convert counts into calendars and class algorithms cold. The conversions to own outright: at one operation per nanosecond, a thousand operations ≈ one microsecond, a million ≈ one millisecond, a billion ≈ one second; then the rung ladder 2³⁰ ≈ 1.07 s, 2⁴⁰ ≈ 18.3 min, 2⁵⁰ ≈ 13.0 days, 2⁶⁰ ≈ 36.53 years — each rung ×1024. The classifications to answer cold: linear search Θ(n), the maximum Θ(n), the Gauss formula O(1), binary search Θ(log n) with ⌊log₂ n⌋ + 1 probes, bubble sort Θ(n²) with n(n−1)/2 comparisons, merge sort Θ(n log n), the naive matrix multiply Θ(n³), subset enumeration Θ(2ⁿ), permutation enumeration Θ(n!). And the diagnosis to run on sight: a time that doubles when n doubles is linear, quadruples when quadratic, gains one step when logarithmic, squares when exponential. The wall makes one more appearance on the paper: the question WHY an exponential algorithm is “infeasible in principle” is answered with the conversion — 2⁵⁰ operations ≈ 13.0 days, 2⁶⁰ ≈ 36.53 years — and the census’s n = 50 row, where 2⁵⁰ stands 9,007,199,254 cubics tall.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE CHAPTER IN ONE PAGE                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter in One Page' },
    {
      kind: 'para',
      text: 'A chapter that asked “what IS an algorithm?” owes its reader a single page on which the whole answer lies priced. Table 2 is that page: every machine the three lessons built or named, its lesson of origin, its witness, and its seat on the census wall. Read it as the chapter’s account book — 2.1 built the objects and paid their step counts in raw comparisons; 2.2 built the scale that makes those counts comparable, the certificates O, Ω and Θ with the leading-term law; 2.3 hung every price on the wall and taught the reader to read new prices from the outside, with the doubling dial. Nothing in the table is new information; ALL of it is the chapter, seen at once — which is what a synthesis is for.',
    },
    {
      kind: 'table',
      caption: 'The chapter synthesis — every algorithm of 2.1–2.3, priced by 2.2’s machine and hung on 2.3’s wall.',
      head: ['the algorithm (origin)', 'what it does', 'census class', 'the chapter’s witness'],
      rows: [
        ['the Gauss formula (2.1, priced 2.3)', 'computes 1 + 2 + ⋯ + n closed', 'O(1) — the floor', 'n(n+1)/2 = 100 × 101 ÷ 2 = 5050, a fixed handful'],
        ['the accumulator (2.1)', 'adds the same sum term by term', 'Θ(n) — the line', '99 additions for the same 5050'],
        ['linear search (2.1)', 'walks the register for the target', 'Θ(n) — the line', 'all six comparisons for the last-placed 29'],
        ['the maximum (2.1)', 'runs the champion forward', 'Θ(n) — the line', 'n − 1 comparisons: 7 → 12 → 12 → 19 → 19'],
        ['binary search (2.1 teaser, owned 2.3)', 'halves the live interval', 'Θ(log n) — the log rung', '⌊log₂ n⌋ + 1: 5, 7, 10 and 20 probes; 20 against 1,000,000 scans'],
        ['bubble sort (2.3)', 'locks the largest survivor each pass', 'Θ(n²) — the quadratic census', 'n(n−1)/2: 10 on [5, 2, 8, 1, 9], 45, 4,950'],
        ['merge sort (named, 2.3)', 'divides, then merges', 'Θ(n log n) — the linearithmic rung', 'the Data Structures and Algorithms books on the CS shelf own the code'],
        ['naive matrix multiply (named, 2.3)', 'three nested loops over the entries', 'Θ(n³) — the cubic rung', '125,000 at n = 50'],
        ['subset enumeration (ch.1 grown, 2.3)', 'lists every subset of an n-set', 'Θ(2ⁿ) — past the wall', '2²⁰ = 1,048,576 at n = 20; 2⁵⁰ ≈ 13.0 days'],
        ['permutation enumeration (ch.1 grown, 2.3)', 'lists every ordering', 'Θ(n!) — beyond the wall', 'the 3! = 6 of chapter 1, grown'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The chapter as one map: three stations on a spine and the book ahead. 2.1 ALGORITHMS AS OBJECTS — the five properties, the machines, the halving chain 100 → 50 → ⋯ → 1 in seven halvings. 2.2 THE GROWTH MACHINE — the certificates O, Ω, Θ, the sandwich $3x^2 \\le 3x^2 + 7x + 2 \\le 12x^2$, the hierarchy census. 2.3 THE COMPLEXITY CENSUS — the census table, the probe census, the comparison census, the doubling dial, the wall: 20 probes against 1,000,000 scans, the headline. Dashed arrows run ahead to the rest of the book: CHAPTER 3 INDUCTION INDUSTRIALISED — the proofs for the algorithms, the halving pigeonhole grown into a method; CHAPTER 4 COUNTING AT DEPTH — the subset census 2ⁿ and the permutation census n!, owned. Every algorithm 2.1 built is priced by 2.2’s machine and hung on 2.3’s wall; the proofs wait in chapter 3.',
      svg: dm203F8(
        'The chapter synthesis map: the three stations 2.1 algorithms as objects, 2.2 the growth machine and 2.3 the complexity census on one spine, with dashed arrows to chapter 3 induction industrialised and chapter 4 counting at depth',
        'Three rounded panels on a horizontal spine. 2.1, emerald, is titled Algorithms as Objects and lists the algorithm object, its properties and the halving chain witness. 2.2, amber, is titled The Growth Machine and lists the certificates O, Omega and Theta, the sandwich, and the hierarchy census witness. 2.3, orange, is titled The Complexity Census and lists the census table, the probe census, the comparison census, the doubling dial and the wall, with the headline twenty probes against one million scans. Two dashed teal arrows run from 2.3 down to two outline panels for chapter 3, induction industrialised — the proofs for the algorithms — and chapter 4, counting at depth — the subset and permutation censuses owned. A footnote states that the proofs wait in chapter 3.',
      ),
    },
    {
      kind: 'para',
      text: 'Walk the chapter once, at reading speed. Lesson 2.1 asked what an algorithm is and answered with five properties and a shelf of machines: the searches and scans and the halving chain, counted comparison by comparison. Lesson 2.2 asked what those counts MEAN and built the scale — O, Ω, Θ, the leading-term law, the hierarchy census at n = 10 and n = 20. Lesson 2.3 — this lesson — asked what the scale is FOR and answered with the census: the eight rungs priced and tabulated; binary search owned at ⌊log₂ n⌋ + 1 probes with its four witnesses; the quadratic census n(n−1)/2 counted on a five-item register and scaled to 4,950; the doubling dial handed to the reader; the wall priced at 13.0 days and 36.53 years; and the whole account book laid on one page. The book ahead re-issues its map: CHAPTER 3 industrialises induction — the proof method that will certify the halving pigeonhole, the comparison census and every other count this chapter asserted; CHAPTER 4 takes counting to depth — the permutation and combination censuses that own the 2ⁿ and n! rungs. The census taker’s creed, stated once at the wall and worth carrying forward: the class of an algorithm is a promise about the future of your inputs, and the arithmetic that names the class is the most honest budget in computer science.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [3, 1, 2, 4, 2] — PINNED 31242)                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The probe census, read cold. Binary search on a sorted register of 1,000,000 items makes, in the worst case:',
          options: [
            '1,000,000 probes — every item must be examined in the worst case, as the linear scan’s census demands',
            '999,999 probes — one fewer than the register, as the maximum scan’s census demands',
            '6 probes — one per decimal digit, the base-10 rung count of a million',
            '20 probes — ⌊log₂ 1,000,000⌋ + 1 = 19 + 1, the halving chain run to an empty interval',
            '19 probes — ⌊log₂ 1,000,000⌋, the halvings needed to reach the last candidate',
          ],
          answer: 3,
          explain: 'The census is ⌊log₂ n⌋ + 1: 2¹⁹ = 524,288 ≤ 1,000,000 < 1,048,576 = 2²⁰, so ⌊log₂ 1,000,000⌋ = 19 and the worst case is 20 — option (d), the lesson’s headline: twenty probes against the linear scan’s million, a factor of 50,000. Option (a) prices the LINEAR scan — Θ(n), the third rung; the whole point of sortedness is that one probe discards half the register at once. Option (b) borrows the maximum’s census n − 1: the champion scan walks 999,999 comparisons on a million-item register, but binary search never walks the register. Option (c) counts rungs in the wrong BASE: log₁₀(10⁶) = 6 decimal rungs, but the halving machine runs on base 2 — twenty doublings build a million (2²⁰ = 1,048,576), so twenty unbuild it. Option (e) counts the halvings to the last candidate and forgets the +1 — the probe that TESTS that candidate: nineteen probes cover every register up to 2¹⁹ − 1 = 524,287 items, and the 524,288th forces the twentieth.',
        },
        {
          q: 'The comparison census. Bubble sort on a register of ten items performs, in the worst case:',
          options: [
            '10 comparisons — one per item, the linear census',
            '45 comparisons — 9 + 8 + ⋯ + 1 = n(n−1)/2 at n = 10',
            '90 comparisons — n(n−1), every ordered pair compared once',
            '100 comparisons — n², the quadratic class address itself',
            '55 comparisons — n(n+1)/2, the Gauss form of the pass sum',
          ],
          answer: 1,
          explain: 'Each pass costs one fewer comparison than the last: pass 1 sweeps 9 neighbouring pairs, pass 2 sweeps 8, and so on down to 1 — the total is 9 + 8 + ⋯ + 1 = 45 = 10 × 9 ÷ 2 = n(n−1)/2 at n = 10: option (b), the quadratic census with its pinned witnesses 10 (n = 5), 45 (n = 10) and 4,950 (n = 100). Option (a) prices a single scan, not a sort: searching LOOKS for one target, sorting must settle every neighbour. Option (c) double-counts: comparing a[j] with a[k] also settles a[k] with a[j] — n(n−1) counts every unordered pair twice, and the honest frontier count is n(n−1)/2. Option (d) confuses the class with the count: n² = 100 is the Θ-ADDRESS of the quadratic rung; the exact bill is 45 — the class names the shape, the census names the number. Option (e) misremembers the Gauss pairing: n(n+1)/2 = 55 sums 1 + 2 + ⋯ + 10, one row too many — the pass frontier starts at n − 1 because a ten-item register has only nine neighbouring pairs.',
        },
        {
          q: 'The doubling diagnostic. A program takes 7 operations at input size n = 100 and 8 operations at n = 200. The census class of the program is:',
          options: [
            'linear — the work followed the input up',
            'quadratic — the work rose on a curve',
            'logarithmic — the work added ONE step under a doubled input, ⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8',
            'exponential — the work grew without bound',
            'constant — the work barely moved',
          ],
          answer: 2,
          explain: 'The quartet’s third signature: doubling the input ADDS ONE to a logarithmic cost, because log₂(2n) = 1 + log₂ n — one new rung on the ladder, exactly the pinned witness pair ⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8: option (c), binary search’s own response, whose probe count on 100 items is 7 and on 200 is 8. Option (a) is the wrong signature: a linear program doubles — the pinned witness 100 → 200 — and 7 → 8 is nowhere near a doubling. Option (b): a quadratic program quadruples under doubling — the pinned witness 10² = 100 → 20² = 400 — not one more. Option (d): an exponential program squares under doubling — 2¹⁰⁰ → (2¹⁰⁰)² = 2²⁰⁰ — the most violent response the census knows. Option (e): a constant program does not move AT ALL — the Gauss formula’s fixed handful pays the same four operations whatever n is, and one added probe is a move. The diagnostic reads the RESPONSE, and +1 is the logarithm’s signature.',
        },
        {
          q: 'The tractability wall. At one operation per nanosecond, 2⁶⁰ operations take approximately:',
          options: [
            '36.53 days — the wall measured on a calendar',
            '13.0 years — the 2⁵⁰ rung’s figure, scaled up',
            '1024 years — the rung law applied to the year count',
            '1,152,921,504,606,846,976 years — the raw count read as years',
            '36.53 years — the wall measured on a human calendar',
          ],
          answer: 4,
          explain: 'Convert honestly: 2⁶⁰ = 1,152,921,504,606,846,976 nanoseconds = 1,152,921,504.6 seconds, and 1,152,921,504.6 ÷ 31,557,600 (the seconds in a 365.25-day year) ≈ 36.53 years — option (e): a working life, one operation per nanosecond, one rung of the wall. Option (a) misplaces the unit: 36.53 is YEARS — in days the wall reads about 13,340 of them, and no honest calendar calls that “36.53 days”. Option (b) misquotes the neighbouring rung: 2⁵⁰ operations cost ≈ 13.0 DAYS, and the rung law ×1024 turns those 13.0 days into ≈ 36.5 years — option (b) has read the 2⁵⁰ figure and renamed its unit. Option (c) over-applies the rung law: the ×1024 belongs to the exponent’s rungs (50 → 60 → 70), not stacked again onto the converted count — 2⁷⁰ is the rung that reads ≈ 37,400 years. Option (d) forgets the nanosecond entirely: 1,152,921,504,606,846,976 is the number of OPERATIONS; the years figure divides out the billion-per-second and the 31,557,600 seconds per year, and 36.53 of them remain.',
        },
        {
          q: 'The census classification. Merge sort — the divide-and-conquer sorter this chapter names but does not build — sits on the rung:',
          options: [
            'Θ(n²) — sorting is the quadratic census, and every sorter pays it',
            'Θ(n³) — the divide-and-conquer recursion cubes the register',
            'Θ(n log n) — the linearithmic rung, named for merge sort; the CS shelf owns the code',
            'Θ(2ⁿ) — dividing again and again enumerates the register’s subsets',
            'Θ(log n) — halving like binary search, rung after rung',
          ],
          answer: 2,
          explain: 'The census table pins the linearithmic rung to merge sort — Θ(n log n): dividing halves the register (the log) and merging walks the pieces (the n), and the product sits between the linear and quadratic rungs — at n = 50 it reads ≈ 282.19 against n’s 50 and n²’s 2,500: option (c). The chapter names the rung and leaves the code to the Data Structures and Algorithms books on the computer-science shelf. Option (a) is bubble sort’s rung: the comparison census n(n−1)/2 = 4,950 at n = 100, which merge sort undercuts — its own rung at n = 100 reads ≈ 664 — and undercutting it is the whole point of divide-and-conquer. Option (b) is the naive matrix multiply’s rung — three nested loops, 125,000 at n = 50 — and a sorter has no third loop to pay. Option (d) is subset enumeration’s rung: 2⁵⁰ = 1,125,899,906,842,624 at n = 50, past the wall — merge sort divides, it does not enumerate. Option (e) is binary search’s rung — log₂ 50 ≈ 5.64 at n = 50 — but a sort must at least VISIT every element, and the log rung cannot even read a whole register.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Wall Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Recite the census in full: the eight classes in rising order, each with its canonical algorithm, and read the whole row at n = 50 — then name the rungs the census brackets as the wall.',
            solution: [
              'Recall the eight rungs, bottom to top: 1, log n, n, n log n, n², n³, 2ⁿ, n!.',
              'Name the residents: the Gauss formula on 1; binary search on log n; linear search and the maximum on n; merge sort on n log n (the CS shelf owns the code); bubble sort on n²; the naive matrix multiply on n³; subset enumeration on 2ⁿ; permutation enumeration on n!.',
              'Read the n = 50 column: a fixed handful; log₂ 50 ≈ 5.64; 50; n log n ≈ 282.19; 2,500; 125,000; 2⁵⁰ = 1,125,899,906,842,624; 50! ≈ 3.04 × 10⁶⁴.',
              'Name the wall: the top two rungs, 2ⁿ and n! — 2⁵⁰ operations already cost ≈ 13.0 days at one operation per nanosecond, and 2⁶⁰ costs ≈ 36.53 years.',
            ],
            answer: '1, log n, n, n log n, n², n³, 2ⁿ, n! — the Gauss formula, binary search, linear search and the maximum, merge sort, bubble sort, naive matrix multiply, subset enumeration, permutation enumeration; at n = 50: a fixed handful, 5.64, 50, 282.19, 2,500, 125,000, 1,125,899,906,842,624, ≈ 3.04 × 10⁶⁴; the wall is the top pair.',
          },
          {
            q: 'State the worst-case probe census for binary search and evaluate it cold at the four pinned registers: n = 16, n = 100, n = 1000 and n = 1,000,000.',
            solution: [
              'Recall the census: binary search’s worst case is ⌊log₂ n⌋ + 1 probes — each probe tests one element and keeps the larger half, m → ⌊m/2⌋, until the interval empties.',
              'Run n = 16: 16 = 2⁴, so ⌊log₂ 16⌋ = 4 and the census reads 5 — the chain 16 → 8 → 4 → 2 → 1 → 0, four halvings and the fifth probe to test the last survivor.',
              'Run n = 100: 2⁶ = 64 ≤ 100 < 128 = 2⁷, so ⌊log₂ 100⌋ = 6 and the census reads 7.',
              'Run n = 1000: 2⁹ = 512 ≤ 1000 < 1024 = 2¹⁰, so ⌊log₂ 1000⌋ = 9 and the census reads 10.',
              'Run n = 1,000,000: 2¹⁹ = 524,288 ≤ 1,000,000 < 1,048,576 = 2²⁰, so ⌊log₂ 1,000,000⌋ = 19 and the census reads 20 — the headline against the linear scan’s million.',
            ],
            answer: '⌊log₂ n⌋ + 1 probes: 5 at n = 16, 7 at n = 100, 10 at n = 1000, 20 at n = 1,000,000 — each read off the rungs 2⁴, 2⁶, 2⁹ and 2¹⁹ that bracket the register.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Run the doubling quartet cold, showing each arithmetic: the linear response 100 → 200, the quadratic 10² = 100 → 20² = 400, the logarithmic ⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8, and the exponential 2¹⁰⁰ → 2²⁰⁰.',
            solution: [
              'Take the linear class: the work is proportional to n, and f(2n) = 2n = 2f(n) — doubling the input doubles the work: 100 → 200, a factor of exactly 2.',
              'Take the quadratic: (2n)² = 4n² — doubling the side squares two factors of two at once: 10² = 100 → 20² = 400, a factor of exactly 4.',
              'Take the logarithmic: log₂(2n) = 1 + log₂ n — doubling adds one rung: 64 ≤ 100 ≤ 128 gives ⌈log₂ 100⌉ = 7, and 128 < 200 ≤ 256 gives ⌈log₂ 200⌉ = 8 — ONE probe added.',
              'Take the exponential: 2²ⁿ = (2ⁿ)² — the doubling enters the exponent and squares the work: 2¹⁰⁰ → (2¹⁰⁰)² = 2²⁰⁰.',
              'Conclude the quartet: ×2, ×4, +1, squares — the four responses that name the four classes from the outside, constants invisible by design.',
            ],
            answer: '×2 (100 → 200), ×4 (10² = 100 → 20² = 400), +1 (⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8), squares (2¹⁰⁰ → 2²⁰⁰ = (2¹⁰⁰)²) — the doubling quartet, each response the signature of its class.',
          },
          {
            q: 'Compute the sum 1 + 2 + ⋯ + 100 BOTH ways and price both machines: run the accumulator term by term and count its additions, then run the Gauss formula n(n+1)/2 and count its operations — classify each on the census and say what the pair of classifications teaches.',
            solution: [
              'Run the accumulator: 1 + 2 + ⋯ + 100 = 5050, one addition per gap — 99 additions, and the count GROWS with n: 199 additions for the sum to 200, 999,999 for the sum to a million.',
              'Classify the accumulator: the addition count is n − 1, which is Θ(n) — the linear rung, one above the floor.',
              'Run the Gauss formula: n(n+1)/2 = 100 × 101 ÷ 2 = 5050 — read n, add one, multiply, halve: a fixed handful of operations that never grows.',
              'Classify the formula: the operation count is a constant — O(1), the census floor.',
              'Conclude the lesson: the ANSWER is 5050 both ways; the CLASS differs, because the census prices the machine, never the answer — the same number, two rungs apart.',
            ],
            answer: '5050 both ways — the accumulator pays 99 growing additions (Θ(n), the linear rung), the Gauss formula pays a fixed handful of four (O(1), the floor); the census prices the machine, never the answer.',
            figures: [
              {
                caption: 'Solved on the figure: the two machines side by side — the accumulator’s 99 growing additions on the linear rung against the Gauss formula’s fixed handful of four on the floor, both delivering 5050.',
                svg: dm203S1(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Work bubble sort on the pass register [5, 2, 8, 1, 9] pass by pass, naming every comparison, and total the census — then scale the law to n = 10 and n = 100.',
            solution: [
              'Run pass 1 (four comparisons): 5 > 2 swaps to [2, 5, 8, 1, 9]; 5 < 8 holds; 8 > 1 swaps to [2, 5, 1, 8, 9]; 8 < 9 holds — 9 locked at the right end. Running count 4.',
              'Run pass 2 (three comparisons): 2 < 5 holds; 5 > 1 swaps to [2, 1, 5, 8, 9]; 5 < 8 holds — 8 locked. Running count 4 + 3 = 7.',
              'Run pass 3 (two comparisons): 2 > 1 swaps to [1, 2, 5, 8, 9]; 2 < 5 holds — 5 locked. Running count 4 + 3 + 2 = 9.',
              'Run pass 4 (one comparison): 1 < 2 holds, and the register [1, 2, 5, 8, 9] is settled — total 4 + 3 + 2 + 1 = 10 = n(n−1)/2 at n = 5, closed by the pairing (4 + 1) + (3 + 2) = 5 + 5 = 10.',
              'Scale the law: at n = 10 the census reads 9 + 8 + ⋯ + 1 = 45; at n = 100 it reads 99 + 98 + ⋯ + 1 = 4,950.',
            ],
            answer: '4 + 3 + 2 + 1 = 10 = 5 × 4 ÷ 2 comparisons — n(n−1)/2 at n = 5 — and the law scales to 45 at n = 10 and 4,950 at n = 100.',
            figures: [
              {
                caption: 'Solved on the figure: the pass register counted pass by pass — the running census 4, 4 + 3 = 7, 4 + 3 + 2 = 9, 4 + 3 + 2 + 1 = 10 climbing beside the locking tail, with the Gauss pairing that closes the law.',
                svg: dm203S2(),
              },
            ],
          },
          {
            q: 'Price the trade honestly: a hundred-item register answers many queries — the linear route at 100 comparisons per query, or bubble sort once (4,950 comparisons) then binary search at 7 probes per query. Find the break-even search, and check both totals on the searches either side of it.',
            solution: [
              'Set the bills: after k queries the linear route has paid 100k; the sorted route has paid 4,950 + 7k.',
              'Solve the crossing: the sorted route wins when 4,950 + 7k < 100k, that is 93k > 4,950, that is k > 4,950 ÷ 93 = 53.2… — so the first winning k is 54.',
              'Check k = 53: linear 100 × 53 = 5,300 against sorted 4,950 + 7 × 53 = 4,950 + 371 = 5,321 — the linear route still leads by 21.',
              'Check k = 54: linear 5,400 against sorted 4,950 + 7 × 54 = 4,950 + 378 = 5,328 — the sorted route passes for the first time, by 72, and every later query widens its lead by 93.',
              'Conclude: the sort is a ONE-TIME cost, the scan a PER-QUERY cost — the break-even is the 54th search, exactly as the section named it.',
            ],
            answer: 'The break-even is the 54th search: at 53 queries the linear route leads 5,300 to 5,321; at 54 the sorted route leads 5,328 to 5,400, widening by 93 comparisons (100 − 7 = 93) per further query.',
          },
          {
            q: 'Verify the probe census at n = 1000 three ways: run the full halving chain and count the arrows, check the count by the rung method ⌊log₂ 1000⌋ + 1, and check it again by the ceiling reading ⌈log₂ 1000⌉.',
            solution: [
              'Run the chain: 1000 → 500 → 250 → 125 → 62 → 31 → 15 → 7 → 3 → 1 → 0 — count the arrows: ten, so ten probes worst case.',
              'Check by the rungs: 2⁹ = 512 ≤ 1000 < 1024 = 2¹⁰, so ⌊log₂ 1000⌋ = 9 and the census reads 9 + 1 = 10 — agreed.',
              'Check by the ceiling: 512 < 1000 ≤ 1024 gives ⌈log₂ 1000⌉ = 10 — agreed again, because 1000 is not a power of two; the ceiling and the floor-plus-one forms part company only at exact powers of two, where the +1 is the probe that tests the last survivor.',
              'Conclude: three readings, one census — the halving chain, the floor rungs and the ceiling rungs all read 10 probes at n = 1000.',
            ],
            answer: 'Ten probes: the chain 1000 → 500 → 250 → 125 → 62 → 31 → 15 → 7 → 3 → 1 → 0 has ten arrows; ⌊log₂ 1000⌋ + 1 = 9 + 1 = 10; and ⌈log₂ 1000⌉ = 10 agrees, since 1000 is no power of two.',
            figures: [
              {
                caption: 'Solved on the figure: the n = 1000 survivor chain drawn arrow by arrow — probes 1 through 10 from 1000 down to the empty interval, with the rung check 2⁹ = 512 ≤ 1000 < 1024 = 2¹⁰ printed beneath.',
                svg: dm203S3(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). The worst-case number of comparisons for binary search on a sorted array of 1,024 = 2¹⁰ elements is: (a) 10 (b) 11 (c) 20 (d) 1,024 (e) 1,023. Choose, and refute the four you reject.',
            solution: [
              'Run the census: ⌊log₂ 1024⌋ + 1 = 10 + 1 = 11 — option (b): ten halvings reach the last candidate, and the eleventh probe tests it.',
              'Refute (a): 10 = ⌊log₂ 1024⌋ counts the HALVINGS and forgets the +1 — the power-of-two case where the final probe earns its keep; ten probes cover every register only up to 2¹⁰ − 1 = 1,023 items.',
              'Refute (c): 20 is the million-item census (⌊log₂ 1,000,000⌋ + 1 = 20) — the wrong register by a factor of 977.',
              'Refute (d): 1,024 is the linear scan’s worst case — the whole register, Θ(n) — and the question asks the halving machine’s census, Θ(log n).',
              'Refute (e): 1,023 is a CAPACITY, not a cost — the number of items ten probes can cover — and it is off by exactly the one probe that makes 1,024 coverable.',
            ],
            answer: '(b) 11 — ⌊log₂ 1024⌋ + 1 = 11; refuted: (a) the halvings without the testing probe, (c) the million-item census, (d) the linear scan’s register walk, (e) a capacity mistaken for a cost.',
          },
          {
            q: 'Exam-style (GATE CS register). The comparison count of bubble sort, n(n−1)/2, is: (a) Θ(n) (b) Θ(n log n) (c) Θ(n²) (d) Θ(n³) (e) O(n²) but never Θ(n²). Choose, and refute the four you reject.',
            solution: [
              'Run the leading-term law of 2.2: n(n−1)/2 = (n² − n)/2 — degree two, so the class is Θ(n²): option (c).',
              'Certify the sandwich: for n ≥ 2, both n² − n ≥ n²/2 and n² − n ≤ n², so n²/4 ≤ n(n−1)/2 ≤ n²/2 — the constants differ (a quarter below, a half above) but the address is n².',
              'Refute (a): the count grows past every constant multiple of n — 45 against 10 at n = 10, 4,950 against 100 at n = 100 — the ratio to n is (n − 1)/2, unbounded.',
              'Refute (b): n log n underreads — at n = 100 the linearithmic rung reads ≈ 664 against bubble sort’s 4,950, and the gap widens without bound.',
              'Refute (d) and (e): the cube overreads — at n = 100 it reads 1,000,000 against 4,950, so bubble sort is O(n³) but never Ω(n³); and (e) refuses the floor that the sandwich plainly pays — Θ means BOTH sides, and the floor n²/4 is a floor.',
            ],
            answer: '(c) Θ(n²) by the leading-term law — (n² − n)/2, sandwiched n²/4 ≤ n(n−1)/2 ≤ n²/2 for n ≥ 2; refuted: Θ(n) (unbounded ratio (n−1)/2), Θ(n log n) (underread, ≈ 664 against 4,950 at n = 100), Θ(n³) (overread, no floor), “never Θ” (the floor is paid).',
          },
          {
            q: 'Exam-style (GATE CS register). A program’s measured running time is 100 operations at input size n = 10 and 400 operations at n = 20. The census class of the program is: (a) Θ(log n) (b) Θ(n) (c) Θ(n²) (d) Θ(n³) (e) Θ(2ⁿ). Choose, refute the rest, and name the pinned witness pair the measurement reproduces.',
            solution: [
              'Run the diagnostic: the input doubled (10 → 20) and the work QUADRUPLED (100 → 400) — the quadratic response: option (c).',
              'Name the pinned pair: 10² = 100 and 20² = 400 — the census’s own quadratic doubling witness, reproduced exactly by the measurement.',
              'Refute (a): the logarithmic response to doubling is ADDITIVE — the pinned pair ⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8 adds one probe, not three hundred operations.',
              'Refute (b): the linear response doubles — the pinned pair 100 → 200 — and 400 is double the double.',
              'Refute (d) and (e): the cubic response octuples (10³ = 1000 → 20³ = 8000) and the exponential response squares (2¹⁰⁰ → 2²⁰⁰ = (2¹⁰⁰)²) — a squaring from 100 would read 10,000, not 400.',
            ],
            answer: '(c) Θ(n²) — the work quadrupled under a doubled input, reproducing the pinned witness pair 10² = 100 → 20² = 400 exactly; refuted: log (+1 probe, 7 → 8), linear (×2, 100 → 200), cubic (×8, 1000 → 8000), exponential (squares, 2¹⁰⁰ → 2²⁰⁰).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'University register. Convert the wall honestly, showing every division: (i) 2⁵⁰ operations at one operation per nanosecond into days; (ii) 2⁶⁰ operations into years; (iii) the rung law that connects the two, and the rung above them.',
            solution: [
              'Take (i): 2⁵⁰ = 1,125,899,906,842,624 ns ÷ 10⁹ = 1,125,899.9 s, and ÷ 86,400 = 13.03… days — the census rounds it to ≈ 13.0 days.',
              'Take (ii): 2⁶⁰ = 1,152,921,504,606,846,976 ns ÷ 10⁹ = 1,152,921,504.6 s, and ÷ 31,557,600 (a 365.25-day year) = 36.53… years.',
              'Take (iii), the rung law: ten more on the exponent multiplies the time by 2¹⁰ = 1024 — 13.03 days × 1024 ≈ 13,340 days ≈ 36.53 years, the law reproducing the division.',
              'Take the rung above: one more rung, 2⁷⁰, costs another ×1024 — about 37,400 years, past every calendar that matters.',
              'Conclude: the wall is a unit conversion away — 2⁵⁰ ≈ 13.0 days, 2⁶⁰ ≈ 36.53 years, 2⁷⁰ ≈ 37,400 years — and every rung is a thousandfold.',
            ],
            answer: '2⁵⁰ ns = 1,125,899.9 s ≈ 13.0 days; 2⁶⁰ ns = 1,152,921,504.6 s ≈ 36.53 years; the rung law ×1024 per ten exponents checks the pair (13.03 × 1024 ≈ 36.53), and 2⁷⁰ ≈ 37,400 years stands one rung higher.',
          },
          {
            q: 'University register. Compute the n = 50 census row — log₂ 50, 50 · log₂ 50, 50², 50³, 2⁵⁰ — then read the row as the story of the wall: exactly how many times dearer is the exponential rung than the cubic, and what does that quotient do as n grows?',
            solution: [
              'Run the row: log₂ 50 ≈ 5.64 (50 sits between 2⁵ = 32 and 2⁶ = 64, nearer 64); 50 × 5.64 ≈ 282.19; 50² = 2,500; 50³ = 125,000; 2⁵⁰ = 1,125,899,906,842,624 ≈ 1.13 × 10¹⁵.',
              'Read the polynomial rungs: 5.64, 50, 282.19, 2,500, 125,000 — every one of them finishes in milliseconds at a billion operations per second; even the cubic rung is an eighth of a millisecond.',
              'Read the exponential rung: 2⁵⁰ operations ≈ 13.0 days at one operation per nanosecond — the wall.',
              'Form the quotient: 2⁵⁰ ÷ 125,000 = 9,007,199,254.74…, so the exact floor quotient is 9,007,199,254 — the exponential rung is about NINE BILLION cubics at n = 50.',
              'Conclude: the quotient GROWS with n — at n = 60 it is already past five trillion — so the wall is not a steep slope but a divergence: the gap between the last polynomial rung and the exponential rung is itself exponential in n.',
            ],
            answer: 'The row: ≈ 5.64, 50, ≈ 282.19, 2,500, 125,000, 1,125,899,906,842,624 — and 2⁵⁰ dwarfs 50³ by the exact floor quotient 9,007,199,254 ≈ 9 billion, a quotient that grows with n (past five trillion at n = 60).',
          },
          {
            q: 'University register. Classify the chapter’s five machines on the census, certifying each with its witness and its doubling response: (i) the Gauss formula; (ii) the accumulator; (iii) binary search; (iv) bubble sort; (v) subset enumeration.',
            solution: [
              'Take (i), the Gauss formula: read n, add one, multiply, halve — a fixed handful: O(1); doubling response UNCHANGED; witness n(n+1)/2 = 100 × 101 ÷ 2 = 5050 for the 1-to-100 sum.',
              'Take (ii), the accumulator: one addition per gap — n − 1 additions: Θ(n); doubling response ×2; witness 99 additions for the same 5050, 199 for the sum to 200.',
              'Take (iii), binary search: each probe halves the live interval — m → ⌊m/2⌋: Θ(log n); doubling response +1 probe (⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8); witnesses 5, 7, 10 and 20 probes at 16, 100, 1000 and 10⁶ items.',
              'Take (iv), bubble sort: the comparison census n(n−1)/2: Θ(n²); doubling response ×4 (10² = 100 → 20² = 400); witnesses 10 on [5, 2, 8, 1, 9], 45, 4,950.',
              'Take (v), subset enumeration: 2ⁿ subsets, one per item added: Θ(2ⁿ); doubling response squares (2¹⁰⁰ → 2²⁰⁰ = (2¹⁰⁰)²); witness 2²⁰ = 1,048,576 at n = 20 — already past a million.',
              'Conclude: five machines, five rungs — floor, linear, logarithmic, quadratic, exponential — one census, read from both sides.',
            ],
            answer: 'O(1) (unchanged; 5050 in a fixed handful), Θ(n) (×2; 99 additions), Θ(log n) (+1; 5/7/10/20 probes), Θ(n²) (×4; 10/45/4,950 comparisons), Θ(2ⁿ) (squares; 2²⁰ = 1,048,576) — the chapter priced from its floor to its wall.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research register. Prove BOTH halves of the probe census: (a) ⌊log₂ n⌋ + 1 probes SUFFICE for binary search on n sorted items; (b) they are NECESSARY — no comparison-based search can guarantee fewer. (For (b), run the halving pigeonhole: along any hitless run each probe branches at most two ways, so k probes distinguish at most $2^k$ outcomes — and a correct search must distinguish the n found-verdicts plus the not-found verdict.)',
            solution: [
              'Prove (a), sufficiency, by the survivor chain: each probe tests one element and keeps the larger side, so the survivor count follows m → ⌊m/2⌋; nested floor divisions compose exactly ($\\lfloor \\lfloor n/2 \\rfloor / 2 \\rfloor = \\lfloor n/4 \\rfloor$), so after k probes at most $\\lfloor n/2^k \\rfloor$ candidates remain, and the interval is empty exactly when $2^k > n$ — whose least such k is $\\lfloor \\log_2 n \\rfloor + 1$. That many probes always finish the search.',
              'Set up (b), necessity, as the pigeonhole: draw any comparison-based search as a decision tree. A verdict “found at position i” requires a probe that HITS position i — otherwise the same left/right answers are consistent with the target sitting in a gap, and a correct algorithm cannot claim a find it never verified.',
              'Count the transcripts: before the hit, every probe answers left or right — a binary branch — so a run of at most k probes ending in a hit at depth j has one of $2^{j-1}$ possible left/right histories. Summing over j = 1 through k: at most $1 + 2 + 4 + \\cdots + 2^{k-1} = 2^k - 1$ distinguishable found-verdicts.',
              'Force the inequality: n positions need n distinct found-transcripts, so $2^k - 1 \\ge n$, that is $2^k \\ge n + 1$ — and since k is an integer, $k \\ge \\lceil \\log_2(n+1) \\rceil$.',
              'Close with the rung identity: write $2^t \\le n < 2^{t+1}$; then $2^t < n + 1 \\le 2^{t+1}$, so $\\lceil \\log_2(n+1) \\rceil = t + 1 = \\lfloor \\log_2 n \\rfloor + 1$ — the floor of the census. Check it on the witnesses: n = 16 gives ⌈log₂ 17⌉ = 5, n = 100 gives ⌈log₂ 101⌉ = 7, n = 1000 gives ⌈log₂ 1001⌉ = 10 — all three agree with the census, so the bound is TIGHT: the halving machine meets the pigeonhole floor exactly.',
            ],
            answer: 'Sufficiency: the survivor chain m → ⌊m/2⌋ empties any n-item interval in ⌊log₂ n⌋ + 1 probes (⌊n/2ᵏ⌋ reaches 0 exactly when 2ᵏ > n). Necessity: k probes give at most 2ᵏ − 1 distinguishable found-transcripts, a correct search needs n, so 2ᵏ ≥ n + 1 and k ≥ ⌈log₂(n+1)⌉ = ⌊log₂ n⌋ + 1 — tight, as the witnesses confirm (⌈log₂ 17⌉ = 5, ⌈log₂ 101⌉ = 7, ⌈log₂ 1001⌉ = 10).',
          },
          {
            q: 'Research register. The sorting floor: prove that any comparison-based sort of n items needs at least ⌈log₂ n!⌉ comparisons in the worst case — the permutation pigeonhole — and read the floor at n = 5 and n = 10 against bubble sort’s census n(n−1)/2, naming the rung the floor lives on.',
            solution: [
              'Set up the pigeonhole: a comparison sort must return one of the n! orderings of the register, and each ordering is demanded by some input — so a correct sort must distinguish all n! outcomes.',
              'Count the transcripts: each comparison answers at most two ways (≤ or >), so a run of k comparisons distinguishes at most $2^k$ outcomes.',
              'Force the inequality: $2^k \\ge n!$, and since k is an integer, $k \\ge \\lceil \\log_2 n! \\rceil$ — the sorting floor.',
              'Read the floor at n = 5: 5! = 120, and $2^6 = 64 < 120 \\le 128 = 2^7$, so the floor is 7 comparisons — bubble sort pays 10 on the same register.',
              'Read the floor at n = 10: 10! = 3,628,800, and $2^{21} = 2{,}097{,}152 < 3{,}628{,}800 \\le 4{,}194{,}304 = 2^{22}$, so the floor is 22 — bubble sort pays 45. Asymptotically $\\log_2 n! \\approx n \\log_2 n - 1.44n$ (Stirling’s register — the Combinatorics book owns the depth), so the floor lives on the LINEARITHMIC rung Θ(n log n): the rung the census named for merge sort, and the reason no comparison sort can climb down to the linear rung. Reaching the floor’s neighbourhood is the Data Structures book’s business.',
            ],
            answer: 'Any comparison sort needs k ≥ ⌈log₂ n!⌉ comparisons: 2ᵏ transcripts must cover n! orderings. The floor reads 7 at n = 5 (bubble pays 10) and 22 at n = 10 (bubble pays 45) — an n log n floor, the linearithmic rung named for merge sort.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The probe census (binary search, worst case)',
      latex: '\\lfloor \\log_2 n \\rfloor + 1 \\quad (n \\ge 1)',
      note: 'The exact worst-case probe count on n sorted items: each probe tests one element and keeps the larger half, m → ⌊m/2⌋, until the interval empties — which takes ⌊log₂ n⌋ + 1 steps. The four witnesses: n = 16 → 5, n = 100 → 7, n = 1000 → 10, n = 1,000,000 → 20. The headline: one million items, 20 binary probes against 1,000,000 linear scans — a factor of 50,000. Precondition: the register is SORTED; unsorted means wrong, not slow.',
    },
    {
      kind: 'formula',
      name: 'The comparison census (bubble sort, worst case)',
      latex: '(n-1) + (n-2) + \\cdots + 1 = \\frac{n(n-1)}{2} \\in \\Theta(n^2)',
      note: 'Pass k costs n − k comparisons — the frontier shrinks one seat per pass — and the Gauss pairing sums the ladder: 10 comparisons on [5, 2, 8, 1, 9] (4 + 3 + 2 + 1 at n = 5), 45 at n = 10, 4,950 at n = 100, 499,500 at n = 1000. The break-even against the linear scan on a hundred-item register is the 54th search: 100k against 4,950 + 7k crosses at k = 54 (5,328 against 5,400), a lead that widens by 93 per further query.',
    },
    {
      kind: 'formula',
      name: 'The Gauss formula (the constant class)',
      latex: '1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}; \\qquad \\frac{100 \\cdot 101}{2} = 5050 \\text{ in } O(1)',
      note: 'The closed sum in a fixed handful — read n, add one, multiply, halve: O(1), the census floor. The term-by-term accumulator pays n − 1 growing additions for the same 5050 — Θ(n), the linear rung. The census prices the machine, never the answer: the same number, two rungs apart, and the gap widens forever (999,999 additions against four at n = 1,000,000).',
    },
    {
      kind: 'formula',
      name: 'The doubling law (the reader’s diagnostic)',
      latex: 'f(2n) = 2f(n) \\;\\text{(linear)}, \\; 4f(n) \\;\\text{(quadratic)}, \\; f(n) + 1 \\;\\text{(logarithmic)}, \\; f(n)^2 \\;\\text{(exponential)}',
      note: 'Double the input, read the response: ×2 linear (100 → 200), ×4 quadratic (10² = 100 → 20² = 400), +1 logarithmic (⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8), squares exponential (2¹⁰⁰ → (2¹⁰⁰)² = 2²⁰⁰). The cubic octuples (10³ = 1000 → 20³ = 8000). The dial reads the CLASS, never the constant — that is its design, not its defect.',
    },
    {
      kind: 'formula',
      name: 'The tractability wall (one operation per nanosecond)',
      latex: '2^{50} = 1{,}125{,}899{,}906{,}842{,}624 \\text{ ns} \\approx 13.0 \\text{ days}; \\qquad 2^{60} \\text{ ns} \\approx 36.53 \\text{ years}',
      note: 'The wall’s toll: 2⁵⁰ nanoseconds = 1,125,899.9 s ≈ 13.0 days; 2⁶⁰ = 1,152,921,504.6 s ≈ 36.53 years — each rung of ten on the exponent costs 2¹⁰ = 1024 times more (2³⁰ ≈ 1.07 s, 2⁴⁰ ≈ 18.3 min, 2⁷⁰ ≈ 37,400 years). At n = 50 the exponential rung dwarfs the cubic rung n³ = 125,000 by the exact floor quotient 9,007,199,254 ≈ 9 billion — and the quotient grows with n.',
    },
    {
      kind: 'formula',
      name: 'The census table (eight classes, eight canonical algorithms)',
      latex: '1, \\; \\log n, \\; n, \\; n\\log n, \\; n^2, \\; n^3, \\; 2^n, \\; n!',
      note: 'The census wall, bottom to top: the Gauss formula O(1); binary search Θ(log n); linear search and the maximum Θ(n); merge sort Θ(n log n) — the Data Structures and Algorithms books on the CS shelf own the code; bubble sort Θ(n²); the naive matrix multiply Θ(n³); subset enumeration Θ(2ⁿ); permutation enumeration Θ(n!). At n = 50 the row reads: a fixed handful, 5.64, 50, 282.19, 2,500, 125,000, 1,125,899,906,842,624, 50! ≈ 3.04 × 10⁶⁴.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'complexity class', def: 'The Θ-family of an algorithm’s worst-case operation count as a function of the input size n: two machines sit on the same class when their counts are big-Theta of one another. The census recognizes eight classes in rising order — 1, log n, n, n log n, n², n³, 2ⁿ, n! — and every algorithm of this chapter lands on exactly one rung. The class is a promise about the future of your inputs, not a measurement of today’s.' },
        { term: 'binary search', def: 'The algorithm that, given a SORTED register and a target, repeatedly probes the middle of the live interval and keeps only the half in which the target must lie if present — found when a probe returns it, absent when the interval empties. Worst case exactly ⌊log₂ n⌋ + 1 probes: 5 on 16 items, 7 on 100, 10 on 1000, 20 on 1,000,000. The sortedness is a precondition, part of the contract: on an unsorted register the machine is not slow, it is WRONG.' },
        { term: 'the probe census', def: 'The exact worst-case probe count of binary search, ⌊log₂ n⌋ + 1: each probe removes the tested element and keeps the larger side, so the survivor count follows m → ⌊m/2⌋ until the interval empties — the number of arrows in the chain n → ⌊n/2⌋ → ⋯ → 0. Four engine-pinned witnesses: 16 → 5, 100 → 7, 1000 → 10, 1,000,000 → 20; the census is tight (the Level 6 halving pigeonhole proves both halves).' },
        { term: 'the comparison census', def: 'The exact worst-case comparison count of a sorting algorithm as a function of n. Bubble sort’s census is n(n−1)/2 — pass k costs n − k, the passes run 1 through n − 1, and the Gauss pairing closes the ladder: 10 comparisons on [5, 2, 8, 1, 9], 45 at n = 10, 4,950 at n = 100, 499,500 at n = 1000. The class of the census is Θ(n²) by the leading-term law: (n² − n)/2.' },
        { term: 'the quadratic census', def: 'The n² rung of the wall, seen from the sorting side: the bill every naive neighbour-swapping sorter pays. Its signature under the doubling law is ×4 — 10² = 100 comparisons become 20² = 400 when the input doubles — and its curve against the linear scan is the census’s sharpest early lesson: at n = 100 the sort costs 4,950 comparisons against the scan’s 100, a factor of about fifty that grows without bound. Merge sort’s linearithmic rung Θ(n log n) undercuts it.' },
        { term: 'the doubling law', def: 'The reader’s diagnostic: double the input, watch the clock, read the class off the response. The pinned quartet — linear ×2 (100 → 200), quadratic ×4 (10² = 100 → 20² = 400), logarithmic +1 (⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8), exponential squares (2¹⁰⁰ → (2¹⁰⁰)² = 2²⁰⁰). The dial reads the CLASS, never the constant — a loaded line 1000·n still answers ×2 — and that blindness is the instrument’s design.' },
        { term: 'tractability', def: 'The census’s working creed: polynomial is tractable, exponential is the wall. The class P — problems solvable in polynomial time, on some rung $n^k$ for fixed k — is the tractable side; the formal ground (P, NP, completeness, the equality question) belongs to the Theory of Computation book on the computer-science shelf, whose Complexity Classes chapter owns it. This chapter’s share is the arithmetic: at one operation per nanosecond, every polynomial rung at n = 50 finishes in fractions of a millisecond, and 2⁵⁰ takes 13.0 days.' },
        { term: 'the tractability wall', def: 'The rung where arithmetic becomes a calendar: at one operation per nanosecond, 2⁵⁰ = 1,125,899,906,842,624 operations ≈ 13.0 days and 2⁶⁰ ≈ 36.53 years — each rung of ten on the exponent multiplying the time by 2¹⁰ = 1024. At n = 50 the wall stands 9,007,199,254 cubics tall (the exact floor quotient of 2⁵⁰ by 125,000), and the quotient grows with n — the wall is a divergence, not a slope.' },
        { term: 'the census table', def: 'The eight-class reference table with each rung’s canonical algorithm — the Gauss formula, binary search, linear search and the maximum, merge sort, bubble sort, the naive matrix multiply, subset enumeration, permutation enumeration — and its value at n = 50: a fixed handful, ≈ 5.64, 50, ≈ 282.19, 2,500, 125,000, 1,125,899,906,842,624, ≈ 3.04 × 10⁶⁴. One page on which the whole chapter lies priced; the gaps between neighbouring rungs widen as n grows.' },
        { term: 'the halving pigeonhole', def: 'The counting argument that proves the probe census TIGHT. Sufficiency: the survivor chain m → ⌊m/2⌋ empties any n-item interval in ⌊log₂ n⌋ + 1 probes. Necessity: along a hitless run each probe branches at most two ways, so k probes distinguish at most $2^k$ outcomes — $2^k - 1$ found-transcripts plus the not-found verdict — while a correct search must distinguish n + 1; hence $2^k \\ge n + 1$ and $k \\ge \\lceil \\log_2(n+1) \\rceil = \\lfloor \\log_2 n \\rfloor + 1$.' },
        { term: 'the break-even (the 54th search)', def: 'The honest price of the sorted route: a hundred-item register pays 4,950 comparisons to sort once and 7 probes per binary query, against the linear scan’s 100 per query. The bills 100k and 4,950 + 7k cross at k = 54 (5,400 against 5,328, after the linear route led 5,300 to 5,321 at k = 53), and every further query widens the sorted lead by 93. The census never says binary search is always better; it says the trade has a computable price.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one built the census wall: eight classes — 1, log n, n, n log n, n², n³, 2ⁿ, n! — each mounted on its canonical algorithm, with the n = 50 row reading 5.64, 50, 282.19, 2,500, 125,000 before the exponential rung detonates to 2⁵⁰ = 1,125,899,906,842,624. Section two owned binary search: the algorithm block with its sorted-input precondition, the probe census ⌊log₂ n⌋ + 1 with its four witnesses — 5 probes on 16 items, 7 on 100, 10 on 1000, 20 on 1,000,000 — and the halving argument, with the honest warning that an unsorted register makes the machine wrong, not slow. Section three counted the quadratic census: the pass register [5, 2, 8, 1, 9] sorted in 4 + 3 + 2 + 1 = 10 = n(n−1)/2 comparisons, the law scaled to 45 and 4,950, and the trade priced honestly — binary search beats the linear scan only from the 54th search, after the sort is paid. Section four handed the reader the doubling dial: ×2 linear (100 → 200), ×4 quadratic (10² = 100 → 20² = 400), +1 logarithmic (⌈log₂ 100⌉ = 7 → ⌈log₂ 200⌉ = 8), squares exponential (2¹⁰⁰ → 2²⁰⁰) — the class read from the outside, constants invisible by design. Section five priced the wall: 2⁵⁰ operations ≈ 13.0 days and 2⁶⁰ ≈ 36.53 years at one operation per nanosecond, with the cubic rung at n = 50 dwarfed nine billionfold — the exact floor quotient 9,007,199,254 — and the class P named honestly, its formal theory owned by the Theory of Computation book on the computer-science shelf. Section six closed the chapter: 2.1 built the algorithm objects, 2.2 built the growth machine, 2.3 hung every price on one wall — and re-issued the book’s map: chapter 3 industrialises induction, the proofs for every count this chapter asserted; chapter 4 takes the censuses to depth, the subset census 2ⁿ and the permutation census n! owned. The headline rides home with the reader: one million sorted items — twenty probes against one million scans, a factor of 50,000 — because the logarithm’s mercy is the only mercy the census offers, and it is enough.',
    },
  ],
}
