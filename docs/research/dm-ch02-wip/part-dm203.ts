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
      text: 'What does an algorithm COST? The question sounds managerial, and it is in fact the most mathematical question the chapter has asked. Lesson 2.2 answered it in general: the cost of a machine is a function of the input size n, and two functions cost the same when they are Θ-of one another — when each is bounded above and below by constant multiples of the other, exactly as the spine polynomial $3x^2 + 7x + 2$ is bounded below by $3x^2$ and above by $12x^2$ for every $x \ge 1$. The certificates were built there; the algebra of the leading term was built there. What 2.2 did not do — what only a census can do — is line the chapter’s own algorithms up against one another and price them all on one scale, the way a market prices goods in one currency. That is this lesson’s first move. The scale has eight rungs, it is drawn once in Figure F1 and tabulated once in Table 1, and every algorithm the chapter has met lands on exactly one of the eight. No algorithm lands between rungs, because Θ-classes have no gaps at the top: whatever a machine’s worst-case count is, some rung of this ladder eventually contains it.',
    },
    {
      kind: 'para',
      text: 'Walk the rungs from the floor to the wall, each carrying its canonical algorithm. The floor rung O(1) — constant time — belongs to the Gauss formula, and there is a distinction to honor at once because the chapter met the same sum twice. 2.1’s accumulator adds term by term: 99 additions for the sum 1 + 2 + ⋯ + 100, and the count of additions GROWS with n — the accumulator is Θ(n), one rung up. The closed formula n(n+1)/2 computes the same 5050 with a fixed handful of arithmetic — read n, add one, multiply, halve — a count that does not grow at all: the Gauss formula is O(1), the census floor. The second rung, O(log n), is binary search’s home, and this lesson’s second section owns it formally. The third, O(n), carries the chapter’s scanners: linear search, which in the worst case walks all n entries of the register (2.1’s hunt for 29, the last of six, took all six comparisons), and the maximum, which takes n − 1 comparisons and no more. The fourth rung, O(n log n), is named for merge sort, the divide-and-conquer sorter whose deeper implementations belong to the Data Structures book on the computer-science shelf; this chapter names the rung and leaves the code on that shelf. The fifth, O(n²), is bubble sort’s, and section three works its bill to the last comparison. The sixth, O(n³), is named for the naive matrix multiply — three nested loops over the n × n entries. And the top two rungs are pure enumeration: O(2ⁿ) counts every subset of an n-element set — the bit-string census that the chapter 1 lesson Continuous versus Discrete grew to 2²⁰ = 1,048,576 — and O(n!) counts every ordering, the 3! = 6 permutations of a three-object shelf grown beyond every power.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The complexity classes',
      text: 'The complexity class of an algorithm is the Θ-family of its worst-case operation count as a function of the input size n: two algorithms sit on the same class when their worst-case counts are big-Theta of one another. The census recognizes eight classes, in rising order: 1 (constant), log n (logarithmic), n (linear), n log n (linearithmic), n² (quadratic), n³ (cubic), 2ⁿ (exponential) and n! (factorial). Thus, $f(n) \in \Theta(g(n))$ when constants $c, C > 0$ exist with $c\,g(n) \le f(n) \le C\,g(n)$ for all large enough n — and the census reads one class off each algorithm: the Gauss formula O(1), binary search Θ(log n), linear search and the maximum Θ(n), bubble sort Θ(n²), subset enumeration Θ(2ⁿ), permutation enumeration Θ(n!).',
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
      text: 'Binary search is the algorithm that, given a SORTED register $a_1 \le a_2 \le \cdots \le a_n$ and a target t, repeatedly probes the middle element of the live interval and keeps only the half in which t must lie if it is present — declaring t found when a probe returns it, and absent when the interval empties. Thus, each probe removes the probed element and discards the smaller side, so a live interval of m candidates falls to at most $\lfloor m/2 \rfloor$: the worst path on 16 candidates runs 16 → 8 → 4 → 2 → 1 → 0 — five probes, ⌊log₂ 16⌋ + 1.',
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
          formula: 'm \;\longrightarrow\; \left\lceil \tfrac{m-1}{2} \right\rceil \;=\; \lfloor m/2 \rfloor',
          explanation: 'A probe tests one element and discards the smaller side, so of m candidates at most ⌊m/2⌋ survive — an identity in both parities, not an inequality. This single rule is the load-bearing halving of the whole census.',
        },
        {
          label: 'After k probes',
          formula: 'm_k \;\le\; \left\lfloor \frac{n}{2^{k}} \right\rfloor',
          explanation: 'Iterating floor-halving k times leaves at most ⌊n/2ᵏ⌋ candidates: nested floor divisions compose exactly, ⌊⌊n/2⌋/2⌋ = ⌊n/4⌋, and so on down — the 2.1 halving loop reached 1 from 64 in six steps by the same arithmetic.',
        },
        {
          label: 'The interval empties',
          formula: '\left\lfloor \frac{n}{2^{k}} \right\rfloor = 0 \;\Longleftrightarrow\; 2^{k} > n \;\Longleftrightarrow\; k \,\ge\, \lfloor \log_2 n \rfloor + 1',
          explanation: 'The interval is empty exactly when 2ᵏ outgrows n, and the least k with 2ᵏ > n is one more than the largest k with 2ᵏ ≤ n — which is the definition of ⌊log₂ n⌋ + 1. Five probes therefore cover every register up to 31 = 2⁵ − 1 items; the thirty-second forces a sixth.',
        },
        {
          label: 'The four witnesses verified',
          formula: '16 \to 5, \quad 100 \to 7, \quad 1000 \to 10, \quad 10^{6} \to 20',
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

/* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}
