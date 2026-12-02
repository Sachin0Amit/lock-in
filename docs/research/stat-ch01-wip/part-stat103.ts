import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c11 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, drag arrows
  orange: '#ea580c', // accent — mean marks, highlights, key values
  red: '#dc2626', // refusal / warning / the outlier
  green: '#16a34a', // structure strokes
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* stat1C SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const r11 = (v: number): number => Math.round(v * 100) / 100

const stat1CTxt = (
  x: number, y: number, s: string,
  size = 13, color = c11.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r11(x)}" y="${r11(y)}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c11.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${r11(x1)}" y1="${r11(y1)}" x2="${r11(x2)}" y2="${r11(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat1CDot = (x: number, y: number, color = c11.ink, r = 5, rim = 0): string =>
  `<circle cx="${r11(x)}" cy="${r11(y)}" r="${r}" fill="${color}"${rim ? ` stroke="${c11.white}" stroke-width="${rim}"` : ''}/>`

const stat1CRing = (x: number, y: number, r: number, color = c11.orange, w = 3): string =>
  `<circle cx="${r11(x)}" cy="${r11(y)}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"/>`

const stat1CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r11(x)}" y="${r11(y)}" width="${r11(w)}" height="${r11(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat1CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r11(x)},${r11(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat1CArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c11.amber, w = 2.4,
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat1CLine(x1, y1, x2, y2, color, w) + stat1CHead(x2, y2, a, color, 8.5)
}

const stat1CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** filled shape polygon drawn from an EXPLICIT computed knot list [t, height] */
const stat1CShape = (
  ox: number, base: number, w: number,
  prof: Array<[number, number]>, fill: string, stroke: string,
): string => {
  const pts = prof.map(([t, h]) => `${r11(ox + t * w)},${r11(base - h)}`).join(' ')
  return `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
}

/** stacked dot strip: repeats stack upward from the axis at pitch px */
const stat1CStack = (
  values: number[], axisY: number, color = c11.mid, r = 5, pitch = 11,
): string => {
  const counts = new Map<number, number>()
  const order: number[] = []
  for (const v of values) {
    if (!counts.has(v)) order.push(v)
    counts.set(v, (counts.get(v) ?? 0) + 1)
  }
  const parts: string[] = []
  for (const v of order) {
    const c = counts.get(v)!
    for (let k = 0; k < c; k++) parts.push(stat1CDot(v, axisY - k * pitch, color, r))
  }
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* the pinned shape profiles (F1's computed knot lists — never freehand) */
/* ------------------------------------------------------------------ */
const PROF_SYMM: Array<[number, number]> = [[0, 0], [0.1, 14], [0.2, 34], [0.3, 56], [0.4, 76], [0.5, 88], [0.6, 76], [0.7, 56], [0.8, 34], [0.9, 14], [1, 0]]
const PROF_RIGHT: Array<[number, number]> = [[0, 0], [1 / 14, 34], [2 / 14, 61], [3 / 14, 79], [4 / 14, 88], [5 / 14, 90], [6 / 14, 81], [7 / 14, 68], [8 / 14, 54], [9 / 14, 41], [10 / 14, 30], [11 / 14, 21], [12 / 14, 13], [13 / 14, 7], [1, 0]]
const PROF_LEFT: Array<[number, number]> = PROF_RIGHT.map((p) => [1 - p[0], p[1]] as [number, number]).reverse()
const PROF_BIMODAL: Array<[number, number]> = [[0, 0], [1 / 12, 18], [2 / 12, 44], [3 / 12, 64], [4 / 12, 72], [5 / 12, 52], [0.5, 28], [7 / 12, 52], [8 / 12, 72], [9 / 12, 64], [10 / 12, 44], [11 / 12, 18], [1, 0]]
const PROF_UNIFORM: Array<[number, number]> = [[0, 0], [0, 56], [1, 56], [1, 0]]

/* ------------------------------------------------------------------ */
/* F1 — the five-panel shape gallery (shared mini-axes, pinned knots)   */
/* ------------------------------------------------------------------ */
const stat1CGallery = (aria: string): string => {
  const W = 660, H = 196
  const base = 168
  const origins = [12, 141, 270, 399, 528]
  const pw = 120
  const names = ['symmetric', 'right skew', 'left skew', 'bimodal', 'uniform']
  const profs = [PROF_SYMM, PROF_RIGHT, PROF_LEFT, PROF_BIMODAL, PROF_UNIFORM]
  const parts: string[] = []
  parts.push(stat1CTxt(330, 22, 'the five shapes of a distribution — read the tail before any number', 13, c11.ink, 'middle', '700'))
  for (let i = 0; i < 5; i++) {
    const ox = origins[i]!
    const fill = i === 1 || i === 2 ? c11.panel2 : c11.panel
    const stroke = i === 1 || i === 2 ? c11.orange : c11.green
    parts.push(stat1CShape(ox, base, pw, profs[i]!, fill, stroke))
    parts.push(stat1CLine(ox, base, ox + pw, base, c11.teal, 2))
    parts.push(stat1CTxt(ox + pw / 2, 52, names[i]!, 12.5, c11.ink, 'middle', '700'))
  }
  return stat1CSvg(W, H, aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the mean–median position trio (three axis panels)              */
/* ------------------------------------------------------------------ */
const stat1CTrio = (aria: string): string => {
  const W = 660, H = 452
  const parts: string[] = []
  const axis = (y: number): string => stat1CLine(90, y, 570, y, c11.teal, 2)
  // panel 1 — SYMM: both centres at 55 (scale 40..70, 16 px/unit)
  {
    const py = 40, ay = py + 78
    parts.push(stat1CTxt(330, py, 'symmetric — SYMM: the mean and the median coincide at 55', 12.5, c11.ink, 'middle', '700'))
    parts.push(axis(ay))
    const x = 90 + (55 - 40) * 16
    parts.push(stat1CDot(x, ay, c11.teal, 6, 1.5))
    parts.push(stat1CRing(x, ay, 10.5, c11.orange, 3))
    parts.push(stat1CTxt(x, ay + 40, 'mean = median = 55', 11.5, c11.ink))
  }
  // panel 2 — INCOME: median 32.5, mean 114.85 (scale 0..900)
  {
    const py = 176, ay = py + 78
    parts.push(stat1CTxt(330, py, 'right skew — INCOME: the mean 114.85 sits right of the median 32.5', 12.5, c11.ink, 'middle', '700'))
    parts.push(axis(ay))
    const xm = 90 + (32.5 / 900) * 480
    const xmean = 90 + (114.85 / 900) * 480
    parts.push(stat1CDot(xm, ay, c11.teal, 6, 1.5))
    parts.push(stat1CDot(xmean, ay, c11.orange, 6, 1.5))
    parts.push(stat1CArrow(xm + 6, ay - 16, xmean - 7, ay - 16))
    parts.push(stat1CTxt(330, ay - 46, 'the tail drags the mean right', 12, c11.tealInk))
    parts.push(stat1CTxt(xm, ay + 40, '32.5', 11.5, c11.teal, 'middle', '700'))
    parts.push(stat1CTxt(xmean, ay + 40, '114.85', 11.5, c11.orange, 'middle', '700'))
  }
  // panel 3 — LEFTSKEW: median 7, mean 6.4 (scale 0..10, 48 px/unit)
  {
    const py = 312, ay = py + 78
    parts.push(stat1CTxt(330, py, 'left skew — LEFTSKEW: the mean 6.4 sits left of the median 7', 12.5, c11.ink, 'middle', '700'))
    parts.push(axis(ay))
    const xmean = 90 + 6.4 * 48
    const xm = 90 + 7 * 48
    parts.push(stat1CDot(xm, ay, c11.teal, 6, 1.5))
    parts.push(stat1CDot(xmean, ay, c11.orange, 6, 1.5))
    parts.push(stat1CArrow(xm - 7, ay - 16, xmean + 7, ay - 16))
    parts.push(stat1CTxt(330, ay - 46, 'the low tail drags the mean left', 12, c11.tealInk))
    parts.push(stat1CTxt(xm, ay + 40, '7', 11.5, c11.teal, 'middle', '700'))
    parts.push(stat1CTxt(xmean, ay + 40, '6.4', 11.5, c11.orange, 'middle', '700'))
  }
  return stat1CSvg(W, H, aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the outlier before/after dot strips (BASE, then WITH 100)      */
/* ------------------------------------------------------------------ */
const xW = (v: number): number => 90 + (v - 6) * (470 / 34) // WITH strip: 6..40 over x 90..560

const stat1COutlier = (aria: string): string => {
  const W = 660, H = 396
  const parts: string[] = []
  parts.push(stat1CTxt(330, 22, 'one outlier, two centres: the mean moves, the median does not', 13, c11.ink, 'middle', '700'))
  // strip 1 — BASE, scale 6..14 at 60 px/unit
  parts.push(stat1CTxt(330, 64, 'BASE — nine values, no outlier: mean = median = 10', 12.5, c11.ink, 'middle', '700'))
  {
    const ay = 142
    parts.push(stat1CLine(90, ay, 570, ay, c11.teal, 2))
    const xs = [8, 9, 9, 10, 10, 10, 11, 11, 12].map((v) => 90 + (v - 6) * 60)
    parts.push(stat1CStack(xs, ay, c11.mid, 5, 11))
    parts.push(stat1CDot(330, ay + 16, c11.teal, 6, 1.5))
    parts.push(stat1CRing(330, ay + 16, 10.5, c11.orange, 3))
    parts.push(stat1CTxt(330, ay + 44, 'mean = median = 10', 11.5, c11.ink))
  }
  // strip 2 — WITH the outlier 100, broken axis
  parts.push(stat1CTxt(330, 246, 'WITH the outlier 100 — ten values: the median stays, the mean climbs', 12.5, c11.ink, 'middle', '700'))
  {
    const ay = 324
    parts.push(stat1CLine(90, ay, 560, ay, c11.teal, 2))
    parts.push(stat1CLine(568, ay - 8, 576, ay + 8, c11.red, 2))
    parts.push(stat1CLine(578, ay - 8, 586, ay + 8, c11.red, 2))
    parts.push(stat1CLine(592, ay, 648, ay, c11.teal, 2))
    const xs = [8, 9, 9, 10, 10, 10, 11, 11, 12].map(xW)
    parts.push(stat1CStack(xs, ay, c11.mid, 5, 11))
    parts.push(stat1CDot(618, ay, c11.red, 5.5, 1.5))
    const xm = xW(10), xmean = xW(19)
    parts.push(stat1CDot(xm, ay + 16, c11.teal, 6, 1.5))
    parts.push(stat1CDot(xmean, ay + 16, c11.orange, 6, 1.5))
    parts.push(stat1CArrow(xW(12) + 8, ay - 16, xmean - 8, ay - 16))
    parts.push(stat1CTxt(221, ay - 46, 'the mean slides from 10 to 19', 12, c11.tealInk))
    parts.push(stat1CTxt(xm, ay + 48, 'median = 10 (unmoved)', 11.5, c11.teal, 'middle', '700'))
    parts.push(stat1CTxt(xmean, ay + 48, 'mean = 19', 11.5, c11.orange, 'middle', '700'))
    parts.push(stat1CTxt(650, ay - 34, 'the outlier: 100', 11.5, c11.red, 'end', '700'))
  }
  return stat1CSvg(W, H, aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the A vs B twin dot strips (one shared scale, twin 50-marks)   */
/* ------------------------------------------------------------------ */
const xAB = (v: number): number => 90 + (v - 10) * 6 // scale 10..90 at 6 px/unit

const stat1CTwins = (aria: string): string => {
  const W = 660, H = 340
  const parts: string[] = []
  parts.push(stat1CTxt(330, 22, 'same centres, different shapes: street A vs street B', 13, c11.ink, 'middle', '700'))
  // strip A — symmetric
  parts.push(stat1CTxt(330, 56, 'A — symmetric: one hump across the centre (50 twice)', 12.5, c11.ink, 'middle', '700'))
  {
    const ay = 126
    parts.push(stat1CLine(90, ay, 570, ay, c11.teal, 2))
    parts.push(stat1CLine(330, ay - 34, 330, ay - 6, c11.teal, 2, '5 4'))
    parts.push(stat1CStack([30, 35, 40, 45, 50, 50, 55, 60, 65, 70].map(xAB), ay, c11.mid, 5, 11))
    for (const v of [20, 30, 50, 70, 80]) parts.push(stat1CTxt(xAB(v), ay + 38, String(v), 11.5, c11.ink))
  }
  // strip B — bimodal
  parts.push(stat1CTxt(330, 210, 'B — bimodal: two clusters, an empty valley across 50', 12.5, c11.ink, 'middle', '700'))
  {
    const ay = 280
    parts.push(stat1CLine(90, ay, 570, ay, c11.teal, 2))
    parts.push(stat1CLine(330, ay - 34, 330, ay - 6, c11.teal, 2, '5 4'))
    parts.push(stat1CStack([20, 25, 30, 30, 35, 65, 70, 70, 75, 80].map(xAB), ay, c11.mid, 5, 11))
    for (const v of [20, 35, 50, 65, 80]) parts.push(stat1CTxt(xAB(v), ay + 38, String(v), 11.5, c11.ink))
  }
  return stat1CSvg(W, H, aria, parts)
}

/* ------------------------------------------------------------------ */
/* F5 — the 40 heights histogram read (f = 3, 6, 11, 12, 6, 2)        */
/* ------------------------------------------------------------------ */
const stat1CHist = (aria: string): string => {
  const W = 660, H = 264
  const f = [3, 6, 11, 12, 6, 2]
  const cls = ['150–154', '155–159', '160–164', '165–169', '170–174', '175–179']
  const axisY = 188
  const parts: string[] = []
  parts.push(stat1CTxt(330, 22, 'the 40 heights: the shape-first read', 13, c11.ink, 'middle', '700'))
  for (let i = 0; i < 6; i++) {
    const x = 90 + i * 80
    const h = f[i]! * 9.5
    const top = axisY - h
    const peak = i === 3
    parts.push(stat1CRect(x, top, 80, h, peak ? c11.panel2 : c11.panel, peak ? c11.orange : c11.green, peak ? 2.5 : 2))
    parts.push(stat1CTxt(x + 40, top - 26, String(f[i]!), 11.5, c11.mid, 'middle', '700'))
    parts.push(stat1CTxt(x + 40, axisY + 38, cls[i]!, 11.5, c11.ink))
  }
  parts.push(stat1CLine(90, axisY, 570, axisY, c11.teal, 2))
  parts.push(stat1CTxt(330, 256, 'one dominant peak (f = 12 of 40), tails falling evenly either side', 12, c11.tealInk))
  return stat1CSvg(W, H, aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the INCOME strip (Ex3)                        */
/* ------------------------------------------------------------------ */
const stat1CIncome = (aria: string): string => {
  const W = 660, H = 296
  const ay = 210
  const parts: string[] = []
  parts.push(stat1CTxt(330, 22, 'the 20 monthly incomes (thousand INR): the crowd, the tail, the two centres', 13, c11.ink, 'middle', '700'))
  parts.push(stat1CLine(90, ay, 570, ay, c11.teal, 2))
  const dots = [12, 14, 15, 16, 18, 20, 22, 25, 28, 30, 35, 42, 50, 65, 85, 110].map((v) => 90 + v * 4)
  for (const x of dots) parts.push(stat1CDot(x, ay, c11.mid, 3.5))
  parts.push(stat1CDot(220, ay, c11.teal, 6, 1.5))
  parts.push(stat1CDot(90 + 114.85 * 4, ay, c11.orange, 6, 1.5))
  parts.push(stat1CArrow(228, ay - 16, 90 + 114.85 * 4 - 8, ay - 16))
  parts.push(stat1CTxt(384, ay - 46, 'the tail drags the mean to 114.85', 12, c11.tealInk))
  parts.push(stat1CTxt(220, ay + 40, 'median = 32.5', 11.5, c11.teal, 'middle', '700'))
  parts.push(stat1CTxt(90 + 114.85 * 4, ay + 40, 'mean = 114.85', 11.5, c11.orange, 'middle', '700'))
  parts.push(stat1CTxt(330, ay + 66, 'the last four values — 150, 240, 420, 900 — run on past the axis end (120)', 11.5, c11.tealInk))
  return stat1CSvg(W, H, aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the LEFTSKEW dot strip (Ex4)                  */
/* ------------------------------------------------------------------ */
const stat1CLeft = (aria: string): string => {
  const W = 660, H = 272
  const ay = 180
  const parts: string[] = []
  parts.push(stat1CTxt(330, 22, 'the ten easy-marks scores: the hump is right, the tail runs left', 13, c11.ink, 'middle', '700'))
  parts.push(stat1CLine(90, ay, 570, ay, c11.teal, 2))
  parts.push(stat1CStack([1, 2, 3, 5, 6, 8, 9, 10, 10, 10].map((v) => 90 + v * 48), ay, c11.mid, 4.5, 10))
  parts.push(stat1CDot(90 + 7 * 48, ay, c11.teal, 6, 1.5))
  parts.push(stat1CDot(90 + 6.4 * 48, ay, c11.orange, 6, 1.5))
  parts.push(stat1CArrow(90 + 7 * 48 - 7, ay - 16, 90 + 6.4 * 48 + 7, ay - 16))
  parts.push(stat1CTxt(330, ay - 46, 'the low tail drags the mean left of the median', 12, c11.tealInk))
  parts.push(stat1CTxt(90 + 7 * 48, ay + 40, 'median = 7', 11.5, c11.teal, 'middle', '700'))
  parts.push(stat1CTxt(90 + 6.4 * 48, ay + 66, 'mean = 6.4', 11.5, c11.orange, 'middle', '700'))
  parts.push(stat1CTxt(90, ay + 40, '0', 11.5, c11.ink))
  parts.push(stat1CTxt(570, ay + 40, '10', 11.5, c11.ink))
  return stat1CSvg(W, H, aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the WITH outlier strip (Ex5)                  */
/* ------------------------------------------------------------------ */
const stat1CWith = (aria: string): string => {
  const W = 660, H = 288
  const ay = 210
  const parts: string[] = []
  parts.push(stat1CTxt(330, 22, 'the WITH strip: the pack, the dragged mean, the unmoved median', 13, c11.ink, 'middle', '700'))
  parts.push(stat1CLine(90, ay, 560, ay, c11.teal, 2))
  parts.push(stat1CLine(568, ay - 8, 576, ay + 8, c11.red, 2))
  parts.push(stat1CLine(578, ay - 8, 586, ay + 8, c11.red, 2))
  parts.push(stat1CLine(592, ay, 648, ay, c11.teal, 2))
  parts.push(stat1CStack([8, 9, 9, 10, 10, 10, 11, 11, 12].map(xW), ay, c11.mid, 5, 11))
  parts.push(stat1CDot(618, ay, c11.red, 5.5, 1.5))
  const xm = xW(10), xmean = xW(19)
  parts.push(stat1CDot(xm, ay + 16, c11.teal, 6, 1.5))
  parts.push(stat1CDot(xmean, ay + 16, c11.orange, 6, 1.5))
  parts.push(stat1CArrow(xW(12) + 8, ay - 16, xmean - 8, ay - 16))
  parts.push(stat1CTxt(221, ay - 46, 'the mean slides from 10 to 19', 12, c11.tealInk))
  parts.push(stat1CTxt(xm, ay + 48, 'median = 10 (unmoved)', 11.5, c11.teal, 'middle', '700'))
  parts.push(stat1CTxt(xmean, ay + 48, 'mean = 19', 11.5, c11.orange, 'middle', '700'))
  parts.push(stat1CTxt(650, ay - 34, 'the outlier: 100', 11.5, c11.red, 'end', '700'))
  return stat1CSvg(W, H, aria, parts)
}

/* ================================================================== */
/* LESSON 1.3 — Reading Shape before Numbers                            */
/* ================================================================== */
export const lessonStat103: Lesson = {
  id: 'stat-reading-shape-before-numbers',
  number: '1.3',
  title: 'Reading Shape before Numbers',
  concepts: [
    'symmetric distribution',
    'right skew',
    'left skew',
    'modality: unimodal, bimodal, uniform',
    'outlier',
    'tail',
    'mean-median position under skew',
    'shape-first discipline',
  ],
  objectives: [
    'Name the shape of a distribution from its plot — symmetric, right-skewed, left-skewed — by locating the TAIL, never the peak',
    'Predict and check the mean-median order under each shape, and quote the centre the shape justifies',
    'Count modes (unimodal, bimodal, uniform) and read a real histogram and dot plot aloud in exam language',
    'Price an outlier\'s effect on the mean with the shift bound $\\frac{v - \\bar{x}}{n+1}$, and say why the median resists',
    'Run the shape-first checklist on any new dataset before computing a single centre',
  ],
  prerequisites: ['stat-frequency-distributions-and-their-graphs', 'fm-reading-graphs-critically'],
  sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'hkedb-m1-curriculum', 'collegeboard-ap-statistics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation — two streets, one average                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two streets, one average' },
    {
      kind: 'para',
      text: 'Two buyers set out to find a house. Street A and street B each advertise the same average price — say fifty lakh — and on paper the two streets look identical. But walk down them. Street A is a row of similar plots: every house within a few lakh of the next, one modest hump of prices in the middle and nothing strange at either end. Street B is mansions next to huts: a cluster of small houses at the low end, an empty stretch in the middle where nothing sells, and a cluster of mansions at the high end. The average agrees. The streets could not be more different. A buyer who trusted the number alone would be misled twice — once about the neighbours, and once about what their own budget buys.',
    },
    {
      kind: 'para',
      text: 'This is the lesson of the whole chapter in one image: BEFORE any centre is computed, LOOK. The histogram, the frequency polygon and the dot plot of Lesson 1.2 are not decorations that follow the arithmetic — they are the first act of the analysis. The picture answers questions the numbers cannot touch: where does the data pile up, does it lean, does it lean in one direction or sit balanced, are there two separate crowds instead of one, is there a lone value marooned far from the pack? Those answers — the SHAPE of the distribution — decide which summary numbers mean what, and this lesson teaches you to read them on sight.',
    },
    {
      kind: 'para',
      text: 'The plan is short and cumulative. First the vocabulary: symmetric, right-skewed, left-skewed, unimodal, bimodal, uniform, and the outlier — each defined formally, each tied to a picture you will learn to name in one glance. Then the payoff: under each shape, where do the two centres of *Mean, Median and Mode* (Foundation Mathematics 10.4) sit relative to each other, and why does the long tail drag the mean but leave the median almost untouched? The graph-honesty craft of *Reading Graphs Critically* rides throughout: a shape read is only as good as the plot it is read from, so the axes, the class widths and the sample size are read first, exactly as Lesson 1.2 trained you to do.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the shape vocabulary, defined                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The shape vocabulary, defined' },
    {
      kind: 'para',
      text: 'Shape talk needs five words and one discipline. The words describe what the eye sees in a histogram or dot plot; the discipline — boxed below, because every examination punishes its violation — is that SKEW IS NAMED BY THE TAIL, never by the peak. We define each term for a distribution displayed as a histogram in equal-width classes, which is the form Lesson 1.2 built; the same words apply verbatim to dot plots and frequency polygons.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Symmetric distribution',
      text: 'A distribution is said to be SYMMETRIC about a value $c$ if the frequencies on either side of $c$ mirror each other: every observation at $c + d$ is matched by an observation at $c - d$, for every distance $d$. Thus, $f(c - d) = f(c + d)$ for all $d$ — fold the histogram along the vertical line at $c$ and the two halves coincide. The fold value $c$ is called the CENTRE of the distribution.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Skewness: right and left',
      text: 'A distribution is said to be RIGHT-SKEWED, or POSITIVELY SKEWED, if one tail runs out to the right toward the high values while the bulk of the data piles up on the left; it is LEFT-SKEWED, or NEGATIVELY SKEWED, if the tail runs left toward the low values while the bulk piles up on the right. Thus, in a right-skewed distribution the HIGH values are the stragglers, and in a left-skewed distribution the LOW values are the stragglers. The TAIL is the thin, long run of uncommon values on one side of the hump — the part of the histogram that thins out slowly to the axis.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Caution — the naming discipline: name the skew by the tail',
      text: 'Students name skew by the peak and lose the mark. The income curve\'s hump sits on the LEFT, but its skew is RIGHT, because the TAIL — the millionaires strung out along the axis — runs right. Ask: which way do the stragglers run? The stragglers are the tail; the tail names the skew. A right-skewed distribution has its hump left of centre, a left-skewed distribution has its hump right of centre, and a moment spent checking the tail (not the hump) settles the name every time.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Modality and uniformity',
      text: 'A distribution is said to be UNIMODAL if it has a single clear peak — one dominant class or value; BIMODAL if it has two separated peaks; and UNIFORM if every class carries (nearly) the same frequency, so the histogram is a flat slab with no peak at all. Thus, modality counts the HUMPS, and it is independent of skewness: a bimodal distribution can be symmetric (two equal humps, one either side of the centre) or lopsided (one tall hump, one small one).',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Outlier',
      text: 'An observation is said to be an OUTLIER if it lies far from the pack formed by the remaining observations — a value that visibly separates from the body of the plot. Thus, an outlier is a judgement about DISTANCE from the pack, and there is no universal cutoff in this chapter: what counts as far depends on the scale and the context. Chapter 3 makes the judgement formal with the $1.5 \\times \\text{IQR}$ rule; here the eye, honestly applied to a good plot, is the instrument.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Symmetric distribution', def: 'A distribution whose frequencies mirror about a centre $c$: every value at $c + d$ is matched by one at $c - d$. The fold line sits at the middle of the data.' },
        { term: 'Right skew', def: 'A distribution whose tail runs right toward the high values while the hump sits left of centre — also called positive skew. Incomes and house prices are the classic witnesses.' },
        { term: 'Left skew', def: 'A distribution whose tail runs left toward the low values while the hump sits right of centre — also called negative skew. Easy test scores and product lifetimes near a hard ceiling are witnesses.' },
        { term: 'Tail', def: 'The thin, long run of uncommon values trailing away from the hump on one side of a distribution. The tail, not the hump, names the skew.' },
        { term: 'Unimodal', def: 'Having a single dominant peak — one clear hump in the histogram or dot plot.' },
        { term: 'Bimodal', def: 'Having two separated peaks; often the signature of two populations mixed into one dataset.' },
        { term: 'Uniform', def: 'Having every class carry nearly the same frequency — a flat histogram with no peak and no tail.' },
        { term: 'Outlier', def: 'An observation lying far from the pack of the rest — a lone value visibly separated from the body of the plot; formal cutoffs arrive with the $1.5 \\times \\text{IQR}$ rule in Chapter 3.' },
      ],
    },
    {
      kind: 'para',
      text: 'One more habit before the pictures. Shape words describe the DISTRIBUTION, not the dataset\'s arithmetic: a histogram with equal class widths is the honest canvas for them, and a change of class width can change the apparent smoothness of the picture (Lesson 1.2\'s class-count rules). When you report a shape, report it from a properly built plot and say what plot you read — histogram, dot plot or polygon. That sentence-level honesty is exactly the craft *Reading Graphs Critically* taught, and examiners read it as fluency.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the shape gallery                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The shape gallery' },
    {
      kind: 'para',
      text: 'The five shapes you must recognise on sight are collected below, each drawn from an explicit computed list of knots — no freehand curves. Read each panel the disciplined way: find the hump, find the tail, name the skew by the tail.',
    },
    {
      kind: 'figure',
      caption: 'The shape gallery: five mini-panels on shared mini-axes. (i) A symmetric hump — the fold at the centre matches, no tail worth naming. (ii) Right skew — the hump sits left, the tail runs right toward the high values. (iii) Left skew — the mirror image: the hump sits right, the tail runs left. (iv) A bimodal shape — two separated humps with a valley between them. (v) A uniform slab — every class as frequent as the next, no hump, no tail.',
      svg: stat1CGallery('Five mini panels on shared mini axes: a symmetric hump, a right-skewed shape with the tail running right, a left-skewed shape with the tail running left, a bimodal shape with two humps, and a uniform flat shape.'),
    },
    {
      kind: 'para',
      text: 'For example, the gallery reads aloud like this:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) symmetric — the frequencies climb to a single peak at the centre and fall away evenly; the left half is the mirror of the right half, and neither tail is longer than the other;',
        '(ii) right skew — a fast climb on the left, a slow thinning fall to the right; the stragglers run right, so the skew is RIGHT even though the hump sits left;',
        '(iii) left skew — the mirror: a slow climb from the left, a fast fall on the right; the stragglers run left, so the skew is LEFT even though the hump sits right;',
        '(iv) bimodal — two humps with a genuine valley between them, the fingerprint of two crowds mixed into one dataset;',
        '(v) uniform — a flat slab: no hump to climb, no tail to trail, every class as common as every other.',
      ],
    },
    {
      kind: 'para',
      text: 'Real data rarely matches a gallery panel exactly, and the honest read says so: a histogram is "roughly symmetric with a mild single peak", or "right-skewed with a long thin tail", or "bimodal with a dominant lower peak". The words *roughly*, *mild*, *dominant* are not hedging — they are the read. Shape is a judgement communicated precisely, not a multiple-choice stamp.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the datasets priced                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The datasets priced: symmetry, right skew, left skew' },
    {
      kind: 'para',
      text: 'Now the numbers. Three small datasets — one symmetric, one right-skewed, one left-skewed — are priced in full, and every value below is verified by the chapter\'s pin engine before it reaches this page. Watch how the relationship between the mean and the median behaves under each shape; that relationship is the lesson\'s engine.',
    },
    {
      kind: 'para',
      text: 'SYMM is eighteen observations: $41, 44, 46, \\ldots, 66, 69$, spread evenly either side of 55. The sum is $990$ over $n = 18$, so the mean is $\\bar{x} = 990/18 = 55$; the 9th and 10th sorted values are 54 and 56, so the median is $(54 + 56)/2 = 55$. The two centres COINCIDE — and that is no accident. Subtract the mean from every value and the deviations come out $-14, -11, -9, -7, -6, -5, -3, -2, -1$ and then $+1, +2, +3, +5, +6, +7, +9, +11, +14$: every negative deviation is cancelled, one for one, by a positive deviation of the same size. The deviations MIRROR, the sum of deviations is exactly zero, and the mean sits on the fold. Symmetry\'s signature is $\\bar{x} = \\text{median}$.',
    },
    {
      kind: 'para',
      text: 'INCOME is twenty monthly incomes in thousand INR: $12, 14, 15, 16, 18, 20, 22, 25, 28, 30, 35, 42,$ $50, 65, 85, 110, 150, 240, 420, 900$. The sum is $2297$, so $\\bar{x} = 2297/20 = 114.85$; the 10th and 11th sorted values are 30 and 35, so the median is $(30 + 35)/2 = 32.5$. Thirteen of the twenty incomes sit at or below 50 — a crowded, ordinary hump — while seven values straggle right, and the stragglers are enormous: the top three alone (240, 420 and 900) sum to $1560$, which is MORE THAN HALF of the entire total of 2297. The mean, which counts every rupee, is dragged up to three and a half times the median ($114.85/32.5 \\approx 3.5$). The median, which counts only positions, stays at 32.5 — a typical income in a street where the AVERAGE income describes nobody.',
    },
    {
      kind: 'para',
      text: 'LEFTSKEW is ten scores on an easy-marks test: $1, 2, 3, 5, 6, 8, 9, 10, 10, 10$. The sum is 64, so $\\bar{x} = 6.4$; the 5th and 6th sorted values are 6 and 8, so the median is 7. Most of the class is piled at the top — the hump sits right, against the ceiling of 10 — while a small tail of low scores (1, 2, 3) runs left. Those few low values drag the mean DOWN below the median: $6.4 < 7$. Apply the naming discipline and check it against the law: the tail runs left, the skew is LEFT, and indeed the mean sits left of the median.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The law: mean-median position under skew',
      text: 'Under RIGHT skew the mean sits RIGHT of the median — the long right tail drags it; under LEFT skew the mean sits LEFT of the median; under symmetry the two coincide. The reason is the seesaw of Lesson 10.4: the mean balances the DEVIATIONS, so a few very distant values pull it hard toward themselves, while the median balances the COUNTS, so the same values nudge it one position at most. HONEST NOTE: this is an empirical guide, not a theorem — small samples and odd shapes can break it — and the exact relation between the two centres and the mode is Chapter 2\'s empirical formula, which this lesson only names as a forward glance.',
    },
    {
      kind: 'formula',
      name: 'The symmetry signature',
      latex: '\\text{symmetric data: } \\bar{x} = \\text{median}',
      note: 'Mirrored deviations pair to zero, so the balance point lands exactly on the fold — the fastest symmetry check available: compute both centres and compare.',
    },
    {
      kind: 'formula',
      name: 'The skew law (the empirical guide)',
      latex: '\\text{right skew: } \\bar{x} > \\text{median}; \\quad \\text{left skew: } \\bar{x} < \\text{median}',
      note: 'The tail drags the mean toward itself and leaves the median nearly unmoved. A guide, not a theorem — but a reliable one for the shapes of this chapter.',
    },
    {
      kind: 'derivation',
      title: 'The symmetry signature proved',
      statement: 'Prove that if a dataset\'s deviations from a value $c$ mirror exactly — every observation at $c - d$ matched by one at $c + d$ — then the mean equals the median, both equal to $c$.',
      steps: [
        { label: 'Set up the deviations', formula: 'd_i = x_i - c', explanation: 'Subtract the candidate fold value $c$ from every observation. SYMM\'s deviations from 55 are exactly $-14, -11, -9, -7, -6, -5, -3, -2, -1,$ $+1, +2, +3, +5, +6, +7, +9, +11, +14$ — eighteen numbers in nine mirrored pairs.' },
        { label: 'Pair the deviations', formula: '\\sum_{i=1}^{n} d_i = 0', explanation: 'Mirroring means each negative deviation $-d$ has a partner $+d$, and any value at $c$ itself contributes 0. Every pair cancels, so the deviation sum is exactly zero — check SYMM: the eighteen deviations above add to 0.' },
        { label: 'Recover the mean', formula: '\\bar{x} = c + \\frac{1}{n}\\sum d_i = c', explanation: 'Since $\\bar{x} = c + (1/n)\\sum d_i$ and the sum vanishes, the mean lands exactly on the fold: for SYMM, $\\bar{x} = 55$.' },
        { label: 'Recover the median', formula: '\\text{median} = c', explanation: 'Mirroring also balances the COUNTS: as many observations lie below $c$ as above, so the middle position — or the middle pair — lands at $c$. For SYMM the 9th and 10th sorted values are 54 and 56, whose average is 55.' },
      ],
      result: 'Thus, mirrored deviations force $\\bar{x} = \\text{median} = c$: the mean sits on the fold, the median sits on the fold, and the two centres coincide. This is symmetry\'s signature — and it is an if-and-only-if for exact mirrors.',
    },
    /* -------------------------------------------------------------- */
    /* 5. where the mean sits under skew                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Where the mean sits under skew: the dragging picture' },
    {
      kind: 'para',
      text: 'The law is easiest to own as a picture. Take the three priced datasets, draw one axis for each, and mark the two centres on the axis: the median as a teal dot, the mean as an orange dot. Under symmetry the two marks land on the same spot. Under right skew the mean mark sits RIGHT of the median mark — pulled along the axis toward the tail, exactly as the amber arrow shows. Under left skew the mean mark sits LEFT of the median mark, dragged down-axis by the few low stragglers.',
    },
    {
      kind: 'figure',
      caption: 'The mean-median position trio. Top: SYMM — the teal median dot and the orange mean ring coincide at 55; symmetry\'s signature. Middle: INCOME — the median mark at 32.5 sits inside the crowded hump while the mean mark at 114.85 is dragged 82.35 units right along the axis by the tail (the axis runs all the way to 900, and both centres hug the left — that hug IS the right skew). Bottom: LEFTSKEW — the mean mark at 6.4 sits left of the median mark at 7; the drag is small (0.6 marks) but its direction is the tail\'s, unfailingly.',
      svg: stat1CTrio('Three axis panels: symmetric data with the mean and median marks coinciding at 55; right-skewed incomes with the mean mark at 114.85 sitting right of the median mark at 32.5 and an amber arrow showing the tail dragging the mean right; left-skewed scores with the mean mark at 6.4 sitting left of the median mark at 7 and an amber arrow showing the low tail dragging the mean left.'),
    },
    {
      kind: 'para',
      text: 'Notice what the middle panel does NOT show: any suggestion that 114.85 is a "typical" income. On the 0-to-900 axis the mean sits in empty territory — beyond 110 of the twenty values, because the tail\'s far members (240, 420, 900) pull it there. The median sits inside the crowd. THAT is the practical meaning of the skew law: under right skew the mean describes the arithmetic of the total, while the median describes a person; under left skew the same split runs the other way. Which centre to QUOTE is therefore not a taste — it is a consequence of the shape, and the shape is read first.',
    },
    /* -------------------------------------------------------------- */
    /* 6. modality                                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Modality: unimodal, bimodal, uniform' },
    {
      kind: 'para',
      text: 'Symmetry and skew ask which WAY the data leans; modality asks HOW MANY crowds it contains. The chapter\'s running example is UNIMODAL: the 40 heights of Lesson 1.2, grouped into classes 150–154 up to 175–179, carry frequencies $3, 6, 11, 12, 6, 2$. The bars climb to a single dominant peak — the class 165–169 with $f = 12$, thirty per cent of the whole sample — and fall away on either side. One hump, one crowd: everyone in the sample belongs to the same broad middle, and the centre machinery of Chapter 2 can be aimed at it with a clear conscience.',
    },
    {
      kind: 'figure',
      caption: 'The 40 heights read shape-first. The peak class 165–169 (highlighted) carries $f = 12$ of 40; the neighbouring frequencies 11 and 6 fall away evenly, and the mirror pairs (3, 2), (6, 6), (11, 12) sit within one value of each other. The verdict: roughly symmetric, unimodal, no outliers — the cleanest possible ground for the centre-and-spread machinery of Chapter 2.',
      svg: stat1CHist('A histogram of forty heights in six classes from 150 to 179 with frequencies 3, 6, 11, 12, 6 and 2; the peak class 165 to 169 is highlighted carrying 12 of the 40 values, and the bars fall away evenly on either side.'),
    },
    {
      kind: 'para',
      text: 'BIMODAL is the shape of two crowds in one dataset, and the chapter\'s witness is the 28-student quiz of Lesson 1.2. Its dot plot rises to a peak at score 6 — six students — and again at score 7 — six students — with thinner bars either side. Two humps, one valley between them, and a tie at the top: both 6 and 7 occur exactly six times, so the dataset has two modes of equal height. The honest note: equal peaks are a coincidence of the tie, and real data more often shows a DOMINANT mode with a smaller secondary hump — the read is "bimodal, with the lower peak dominant", or whatever the plot actually says. Notice also what the two peaks do to the centres here: the mean and median both come to $6.5$, exactly halfway between the twin humps — in a symmetric bimodal shape the centres land in the valley, describing nobody.',
    },
    {
      kind: 'para',
      text: 'The real-world bimodal story is told with numbers kept honest. The Old Faithful geyser in Yellowstone, documented in the US National Park Service\'s open eruption logs, has eruption durations that cluster near ABOUT two minutes and ABOUT four to four-and-a-half minutes — two humps, one short and one long, with few eruptions in between. Plot a season of durations and the bimodal shape is unmistakable; the cause is the geyser\'s own plumbing, which finishes an eruption in one of two characteristic ways. The lesson generalises: a bimodal shape is a QUESTION — "who are the two crowds?" — and the answer is usually a hidden mixture: two machines, two shifts, two teaching methods, two populations. Exercise 14 makes you argue it.',
    },
    {
      kind: 'para',
      text: 'UNIFORM is the shape with nothing to say about crowds: every class as frequent as every other, a flat slab. A fair die rolled 600 times gives a uniform dot plot — each face about 100 times — and the uniform shape is the signature of an unprejudiced mechanism. For the uniform family the mean and the median both sit at the centre of the range by symmetry, and there is no tail and no mode to speak of. It is the shape you must be able to name precisely so you can recognise when data FAILS to be it.',
    },
    /* -------------------------------------------------------------- */
    /* 7. outliers and the moving mean                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Outliers and the moving mean' },
    {
      kind: 'para',
      text: 'An outlier is a value far from the pack — and the right question about one is not "is it allowed?" but "WHICH centre does it move, and by how much?" The chapter\'s experiment prices this exactly. BASE is nine values clustered on 10: $8, 9, 9, 10, 10, 10, 11, 11, 12$. The sum is 90 over $n = 9$, so $\\bar{x} = 10$; the middle (5th) sorted value is 10, so the median is 10. Now add ONE outlier, the value 100, to make WITH: ten values summing to 190.',
    },
    {
      kind: 'para',
      text: 'Price the two centres after the addition. The mean: $\\bar{x} = 190/10 = 19$ — the single outlier has moved it from 10 to 19, an increase of 90 per cent. The median: with ten sorted values, the median is the average of the 5th and 6th, and those values are STILL 10 and 10 — the pack merely gained a distant eleventh position, so the median DOES NOT MOVE: 10 before, 10 after. One observation, added, moved one centre by +9 and the other by exactly 0. The bound below says the +9 was not luck — it was the largest shift a single new value could have produced.',
    },
    {
      kind: 'figure',
      caption: 'The outlier experiment. Top strip — BASE: nine values stacked at 8 through 12, the mean ring and median dot together at 10. Bottom strip — WITH: the same nine values (compressed scale, axis broken) plus the outlier 100 marooned at the right; the median mark stays at 10 while the mean mark slides right to 19. The amber arrow is the drag: +9 units, +90 per cent, from ONE value.',
      svg: stat1COutlier('Two dot strips: the first shows nine values 8 to 12 with the mean and median marks together at 10; the second adds the outlier 100 far to the right on a broken axis, the median mark stays at 10 while the mean mark slides right to 19.'),
    },
    {
      kind: 'formula',
      name: 'The outlier mean-shift bound',
      latex: '\\bar{x}_{\\text{new}} = \\bar{x} + \\frac{v - \\bar{x}}{n+1}',
      note: 'One new value $v$ added to $n$ observations shifts the mean by exactly $(v - \\bar{x})/(n+1)$ — pinned here: $(100 - 10)/10 = 9$, the move from 10 to 19. The median moves by at most half a position.',
    },
    {
      kind: 'derivation',
      title: 'The outlier mean-shift bound derived',
      statement: 'Show that adding a single new observation $v$ to $n$ observations with mean $\\bar{x}$ shifts the mean by exactly $(v - \\bar{x})/(n + 1)$, and check it on the WITH dataset.',
      steps: [
        { label: 'Write the old sum', formula: '\\sum x_i = n\\bar{x}', explanation: 'The definition of the mean rearranged: the old total is the old count times the old mean. For BASE: $9 \\times 10 = 90$.' },
        { label: 'Form the new sum', formula: '\\sum x_i + v = n\\bar{x} + v', explanation: 'Adding one value adds it to the total and one to the count. For WITH: $90 + 100 = 190$ over $n + 1 = 10$ values.' },
        { label: 'Divide by the new count', formula: '\\bar{x}_{\\text{new}} = \\frac{n\\bar{x} + v}{n+1}', explanation: 'The new mean, as a single fraction. For WITH: $(9 \\times 10 + 100)/10 = 190/10 = 19$.' },
        { label: 'Split off the shift', formula: '\\bar{x}_{\\text{new}} = \\bar{x} + \\frac{v - \\bar{x}}{n+1}', explanation: 'Subtract and add $\\bar{x}$ in the numerator: $n\\bar{x} + v = (n+1)\\bar{x} + (v - \\bar{x})$. The mean moves by exactly the new value\'s distance from the old mean, diluted by the new count.' },
        { label: 'Price it', formula: '\\frac{100 - 10}{9+1} = 9', explanation: 'The outlier sits 90 above the old mean, shared across ten values: a shift of exactly 9, taking $\\bar{x}$ from 10 to 19. The median cannot move more than half a position: the 5th and 6th of the ten sorted values are still 10 and 10, so it does not move at all.' },
      ],
      result: 'Thus, one added value moves the mean by $\\frac{v - \\bar{x}}{n+1}$ — large when $v$ is far from the pack — while the median, anchored to the middle positions, barely stirs. The craft conclusion: WHEN AN OUTLIER IS PRESENT, THE MEDIAN IS THE CENTRE THAT SURVIVES CONTACT.',
    },
    {
      kind: 'para',
      text: 'Two cautions complete the craft. First, an outlier is not automatically an ERROR: the 100 in WITH could be a mis-typed 10, or it could be the most important value in the dataset — the one customer who spends a hundred times the rest. The honest procedure is to INVESTIGATE, not to delete: a documented reason (a broken sensor, a wrong unit) justifies removal; no reason means the value stays and the median gets quoted. Second, deleting an outlier to move the mean is the oldest fraud in data reporting — the graph-honesty craft of *Reading Graphs Critically* applies to deletion exactly as it applies to axis truncation. Exercise 11 makes you argue both readings of the 100.',
    },
    /* -------------------------------------------------------------- */
    /* 8. one number cannot carry shape                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'One number cannot carry shape' },
    {
      kind: 'para',
      text: 'The opening\'s two streets can now be priced exactly. A_SHAPE is street A: $30, 35, 40, 45, 50, 50, 55, 60, 65, 70$ — one symmetric crowd across the centre, two houses at exactly 50. B_SHAPE is street B: $20, 25, 30, 30, 35, 65, 70, 70, 75, 80$ — five cheap houses, five mansions, nothing whatever between 35 and 65. Compute the centres of each. Street A: sum 500, $\\bar{x} = 50$; the 5th and 6th sorted values are 50 and 50, median 50. Street B: sum 500 again, $\\bar{x} = 50$; the 5th and 6th sorted values are 35 and 65, median $(35 + 65)/2 = 50$. Both streets: mean 50, median 50. A single centre — either centre — says the two streets are identical.',
    },
    {
      kind: 'figure',
      caption: 'The twin strips. Street A: ten dots in one symmetric cluster across 50 (two stacked at 50 itself). Street B: ten dots in two clusters at the ends — stacks at 30 and 70, an empty valley across the centre. Both strips carry the dashed 50-mark: the mean AND the median of both streets sit there. The numbers agree completely; the streets disagree completely.',
      svg: stat1CTwins('Two stacked dot strips on a shared value scale: street A shows ten house prices in a single symmetric cluster around 50 with two dots stacked at 50; street B shows ten prices in two separate clusters at the low and high ends with an empty valley across the centre; both strips carry a dashed mark at 50 where the mean and median of both streets sit.'),
    },
    {
      kind: 'para',
      text: 'The moral is the lesson\'s deepest one: a centre is a ONE-NUMBER summary, and one number cannot carry shape — two streets with identical means and identical medians can be as different as a suburb and a scandal. The cure is not a better number; it is the PLOT, read first. Anscombe\'s famous quartet makes the same point for two variables — four scatter plots with identical means, variances and correlation lines, and four utterly different stories — and it waits in Chapter 4 as this lesson\'s two-variable sequel. Meanwhile the working rule stands: compute the number AND look at the shape; quote the number only when the shape has signed off on it.',
    },
    {
      kind: 'formula',
      name: 'The shape-first read',
      latex: '\\text{plot} \\to \\text{tail} \\to \\text{centres} \\to \\text{modes} \\to \\text{outliers} \\to \\text{interpret}',
      note: 'The working order of this lesson as one revision card: the plot comes first, the interpretation last, and nothing in between is computed before the shape is named.',
    },
    /* -------------------------------------------------------------- */
    /* 9. the shape-first checklist                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The shape-first checklist' },
    {
      kind: 'para',
      text: 'Everything in this lesson compresses into a six-step working order — the discipline to run on any new dataset, in an examination or out of one. It takes less than a minute on a plotted distribution, and every step feeds the next.',
    },
    {
      kind: 'list',
      items: [
        'PLOT FIRST — build (or read) the histogram, dot plot or frequency polygon with honest classes, and read the axes before the bars: what is measured, in what units, over what range.',
        'NAME THE SKEW BY THE TAIL — find the hump, find the stragglers, and let the stragglers\' direction name the shape: symmetric, right-skewed, left-skewed.',
        'MARK BOTH CENTRES — compute the mean AND the median, place both on the plot mentally, and check the skew law: mean right of median under right skew, left under left skew, coincident under symmetry.',
        'COUNT THE MODES — one hump, two humps or a flat slab; if two, ask who the two crowds are.',
        'HUNT OUTLIERS — scan for values far from the pack; if one exists, price its pull on the mean with $(v - \\bar{x})/(n+1)$ and decide which centre survives contact.',
        'ONLY THEN INTERPRET — quote the centre the shape justifies, in the vocabulary of the shape, with the plot as evidence.',
      ],
    },
    {
      kind: 'para',
      text: 'Run it live on the 40 heights. Plot: the grouped histogram of Lesson 2, classes 150–154 to 175–179, frequencies $3, 6, 11, 12, 6, 2$. Tail: the two ends fall away almost evenly — mirror pairs (3, 2), (6, 6), (11, 12) — so the shape is ROUGHLY SYMMETRIC with a mild single peak; no tail worth naming. Centres: raw mean 164.5 and raw median 164.5, agreeing almost to the decimal — symmetry\'s signature confirmed. Modes: one, the class 165–169 at $f = 12$. Outliers: none — the extremes 150 and 179 sit one class-width from their neighbours at most. Interpret: a single crowd of heights, symmetric enough that the mean and the median are equally safe to quote — the read that lets Chapter 2\'s mean-and-median machinery run on this dataset without a caveat.',
    },
    /* -------------------------------------------------------------- */
    /* 10. worked illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked illustrations' },
    {
      kind: 'example',
      title: 'Read INCOME end to end: compute both centres, name the shape, and say which centre a newspaper should quote',
      steps: [
        'Sol. Compute the mean: the twenty incomes sum to $2297$, so $\\bar{x} = 2297/20 = 114.85$ thousand INR.',
        'Compute the median: the 10th and 11th sorted values are 30 and 35, so the median $= (30 + 35)/2 = 32.5$ thousand INR.',
        'Name the shape: thirteen of the twenty values sit at or below 50 while seven straggle out to 900 — the hump is left, the TAIL runs right, so the distribution is RIGHT-SKEWED.',
        'Check the law: the mean 114.85 sits far RIGHT of the median 32.5 — the long right tail has dragged it, exactly as the empirical guide predicts; the ratio is $114.85/32.5 \\approx 3.5$.',
        'Hence the quotation: the newspaper should quote the MEDIAN — "half the street earns 32.5 thousand or less" — because the mean 114.85 describes the arithmetic of the total, not a typical income; it sits beyond 18 of the 20 values.',
      ],
      answer: 'mean 114.85, median 32.5, right-skewed (tail right); quote the median',
    },
    {
      kind: 'example',
      title: 'Run the outlier experiment on BASE to WITH: price both centres before and after, and give the verdict',
      steps: [
        'Sol. Before: BASE $= 8, 9, 9, 10, 10, 10, 11, 11, 12$ has sum 90 over $n = 9$, so $\\bar{x} = 10$; the 5th sorted value is 10, so the median is 10.',
        'After: WITH adds the value 100, so the sum is 190 over $n = 10$ and $\\bar{x} = 19$.',
        'The median after: the 5th and 6th of the ten sorted values are still 10 and 10 — the outlier occupies the 10th position — so the median STAYS 10.',
        'Price the moves: the mean moved $+9$ (from 10 to 19, a 90 per cent rise), and the bound confirms it exactly: $(100 - 10)/(9 + 1) = 9$; the median moved $0$.',
        'Hence the verdict: one value moved one centre by ninety per cent and the other not at all — with an outlier present, the MEDIAN is the centre that survives contact.',
      ],
      answer: 'mean 10 → 19 (+90%), median 10 → 10; report the median',
    },
    {
      kind: 'example',
      title: 'The two streets: compute both centres of A_SHAPE and B_SHAPE, and describe what each street is actually like',
      steps: [
        'Sol. Street A: the values $30, 35, 40, 45, 50, 50, 55, 60, 65, 70$ sum to 500, so $\\bar{x} = 50$; the 5th and 6th sorted values are 50 and 50, so the median is 50.',
        'Street B: the values $20, 25, 30, 30, 35, 65, 70, 70, 75, 80$ also sum to 500, so $\\bar{x} = 50$; the 5th and 6th sorted values are 35 and 65, so the median is $(35 + 65)/2 = 50$.',
        'Compare the centres: identical — mean 50 and median 50 on both streets, so no single-number summary can tell them apart.',
        'Compare the shapes: A is one symmetric crowd with two houses at exactly 50; B is two clusters (five values at 35 or below, five at 65 or above) with an empty valley between 35 and 65 — symmetric BIMODAL, not unimodal.',
        'Hence the streets: A is a uniform suburb where 50 buys the local house; B is mansions next to huts where 50 buys NOTHING — the number agrees, the shapes disagree, and only the plot tells the truth.',
      ],
      answer: 'both streets mean 50, median 50; A symmetric unimodal, B symmetric bimodal — plot before you quote',
    },
    {
      kind: 'example',
      title: 'Apply the naming discipline to LEFTSKEW: compute both centres, name the skew, and justify the name',
      steps: [
        'Sol. Compute the mean: the ten scores $1, 2, 3, 5, 6, 8, 9, 10, 10, 10$ sum to 64, so $\\bar{x} = 6.4$.',
        'Compute the median: the 5th and 6th sorted values are 6 and 8, so the median is 7.',
        'Locate the hump: three of the ten scores are 10, and the crowd piles at the top of the scale — the hump sits RIGHT, against the ceiling.',
        'Locate the tail: the stragglers are 1, 2 and 3, running LEFT along the low end — and the TAIL names the skew, so the distribution is LEFT-SKEWED.',
        'Hence the check: mean 6.4 sits LEFT of median 7, matching the law — the low tail drags the mean down past the median, and the test was easy enough that most of the class is jammed at the top.',
      ],
      answer: 'mean 6.4 < median 7; hump right, tail left — left-skewed by the naming discipline',
    },
    /* -------------------------------------------------------------- */
    /* 11. exam corner                                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam corner: reading shape under examination' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'How examinations test the shape read',
      text: '(1) AP Statistics opens the entire course with exactly this unit — "Exploring One-Variable Data": shape, centre, spread and outliers — and its free-response items expect the shape named FROM A PLOT with the tail named explicitly, before any centre is computed. (2) The digital SAT\'s Problem Solving and Data Analysis domain (about 15 per cent of its 44 questions) repeatedly shows a distribution in context and asks what is true of it — the mean-median order under visible skew is a stock pattern. (3) HKDSE M1 data questions award marks for SHAPE COMMENTARY: a sentence naming the skew, the modality and any outlier, in that order. (4) JEE Main\'s statistics questions presuppose the grouped table\'s shape read — deciding WHICH centre the problem wants is half the mark. The craft sentence for all four: NAME THE SKEW BY THE TAIL, THEN LET THE TAIL EXPLAIN WHICH MEAN THE QUESTION DESERVES — quote the median under a long tail, the mean when symmetry has signed off, and say why in one clause.',
    },
    /* -------------------------------------------------------------- */
    /* 12. the witness census table                                     */
    /* -------------------------------------------------------------- */
    {
      kind: 'table',
      caption: 'The witness census: every dataset of this lesson, both centres, and the shape verdict. Read a row, then re-derive it — the pin engine has verified every entry.',
      head: ['Dataset (n)', 'Mean', 'Median', 'The shape verdict'],
      rows: [
        ['SYMM (18)', '55', '55', 'symmetric — the signature holds exactly'],
        ['INCOME (20)', '114.85', '32.5', 'right skew — tail right; the mean is dragged to 3.5 medians'],
        ['LEFTSKEW (10)', '6.4', '7', 'left skew — tail left; the mean dragged below the median'],
        ['BASE (9)', '10', '10', 'a symmetric pack on 10, no outlier'],
        ['WITH (10)', '19', '10', 'one outlier: the mean +90%, the median unmoved'],
        ['A_SHAPE (10)', '50', '50', 'symmetric, unimodal — one crowd across the centre'],
        ['B_SHAPE (10)', '50', '50', 'symmetric, bimodal — same centres, different street'],
        ['28 quiz scores (28)', '6.5', '6.5', 'bimodal (6 and 7, six each) — the centres land in the valley'],
        ['40 heights (40)', '164.5', '164.5', 'roughly symmetric, unimodal, no outliers'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 13. quiz                                                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A histogram of household sizes rises to a peak on the left and trails off slowly to the right through a few very large households. The distribution is —',
          options: [
            'right-skewed (positively skewed) — the tail runs toward the large values',
            'left-skewed (negatively skewed) — the peak sits on the left',
            'symmetric — it has a single peak',
            'uniform — the values spread right across the scale',
          ],
          answer: 0,
          explain: 'The stragglers — the few very large households — run RIGHT along the axis, and the tail names the skew: the distribution is RIGHT-SKEWED, option (a). Option (b) is the classic naming error: it names the skew by the PEAK, and the peak sits left precisely because the tail runs right. Option (c) confuses modality with symmetry — a single peak says nothing about the two halves mirroring; this histogram climbs fast and falls slowly, which no symmetric shape does. Option (d) confuses the SPREAD of the values with EQUALITY of the frequencies — uniform means every class equally frequent, a flat slab, not a trail.',
        },
        {
          q: 'Twenty incomes have mean 114.85 thousand INR and median 32.5 thousand INR. Which statement is correct?',
          options: [
            'The distribution is left-skewed, because the median is the smaller of the two centres',
            'The distribution is symmetric, because every dataset has one centre and this is it',
            'The distribution is right-skewed: the mean exceeds the median, dragged up by the long right tail, and the median is the centre to quote',
            'The distribution is uniform, because all twenty incomes are distinct values',
          ],
          answer: 2,
          explain: 'Mean ABOVE median is the right-skew order: the few enormous incomes pull the mean toward the right tail while the median stays inside the crowd — option (c) is correct, and the centre to quote for a typical income is the median 32.5. Option (a) inverts the law: a SMALLER median with a LARGER mean is the signature of right skew, not left. Option (b) is false twice — symmetry requires the two centres to coincide, and 114.85 is nowhere near 32.5. Option (d) confuses distinctness of values with uniformity of frequencies: all twenty values being different says nothing about the shape of their distribution.',
        },
        {
          q: 'A dataset of nine values has mean 10 and median 10. One further value, 100, is added. What happens to the two centres?',
          options: [
            'Both centres move to 19',
            'The mean moves to 19 and the median stays at 10',
            'The median moves to 19 and the mean stays at 10',
            'Both centres stay at 10',
          ],
          answer: 1,
          explain: 'The new sum is 90 + 100 = 190 over ten values, so the new mean is 19 — the outlier has dragged it 90 per cent upward, exactly the bound $(100 - 10)/(9 + 1) = 9$. But the median counts POSITIONS, not magnitudes: the 5th and 6th of the ten sorted values are still 10 and 10, so the median stays at 10 — option (b). Option (a) overstates: the median is anchored to the middle positions and does not follow the mean. Option (c) reverses the roles — it is the mean that follows the outlier, never the median. Option (d) understates: the mean is a balance of deviations, and a value 90 above the pack must move it.',
        },
        {
          q: 'Two datasets each turn out to have mean 50 and median 50. What follows about their shapes?',
          options: [
            'They must have the same shape, since both centres agree',
            'They must both be symmetric, since the mean equals the median',
            'Their modes must also sit at 50, since the centres do',
            'Nothing about shape follows — plot the data before interpreting either dataset',
          ],
          answer: 3,
          explain: 'This is the A_SHAPE vs B_SHAPE exhibit: one dataset can be a single symmetric crowd across 50 while the other is two clusters at the ends with an empty valley across 50, yet both carry mean 50 AND median 50 — so nothing about shape follows from the centres, and option (d) is correct. Option (a) is the one-number fallacy the lesson exists to kill. Option (b) misreads the symmetry signature: mean = median is EVIDENCE of symmetry, not a proof — the skewed counterexample of Exercise 15 has mean = median = 50 and a right tail. Option (c) fails on the bimodal witness, whose modes sit at 30 and 70 while its centres sit at 50.',
        },
        {
          q: 'Under a LEFT-skewed distribution, the mean and the median satisfy —',
          options: [
            'the mean is greater than the median',
            'the mean equals the median',
            'the mean is less than the median — the left tail drags it down',
            'the mean is less than the median only when the distribution is also bimodal',
          ],
          answer: 2,
          explain: 'The left tail\'s distant low values pull the mean toward themselves while the median holds its position among the counts, so the mean sits LEFT of — less than — the median: option (c), exactly the LEFTSKEW witness (mean 6.4, median 7). Option (a) is the RIGHT-skew order. Option (b) is the symmetric signature — under a genuine left skew the two centres disagree. Option (d) attaches a false condition: the law is about the TAIL\'s direction alone, and LEFTSKEW is unimodal with mean below median.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 14. graded exercises (15, L1–L6, full Cengage chains)            */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — reading shape before numbers',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the skew of each described distribution — verdicts only, one line of reason each. (a) Waiting times at a walk-in clinic: most patients wait 10 to 20 minutes, a handful wait over two hours. (b) Scores on a very easy test: most students score 9 or 10 out of 10, a few score 4 or 5. (c) Heights of adult women at a health camp: the histogram rises and falls evenly about 162 cm, with no long end on either side.',
              solution: [
                'Sol. (a) The crowd waits 10 to 20 minutes and the stragglers run toward the two-hour mark — the TAIL runs right, so the distribution is RIGHT-SKEWED.',
                '(b) The crowd piles at 9 and 10 while the stragglers run toward 4 — the tail runs LEFT, so the distribution is LEFT-SKEWED.',
                '(c) The rise and fall mirror about 162 cm and neither end trails — no tail worth naming, so the distribution is roughly SYMMETRIC.',
              ],
              answer: '(a) right-skewed; (b) left-skewed; (c) roughly symmetric',
            },
            {
              q: 'Match each description to exactly one of the five vocabulary words of this lesson (symmetric, right-skewed, left-skewed, bimodal, uniform): (i) two separated humps with a valley between them; (ii) every class as frequent as every other; (iii) a thin trail of stragglers running toward the high values; (iv) a fold down the middle makes the two halves coincide; (v) the bulk piles at the high end while a thin tail runs toward the low values.',
              solution: [
                'Sol. (i) Two separated humps with a valley between them: BIMODAL — the fingerprint of two crowds mixed into one dataset.',
                '(ii) A flat slab with every class equally frequent: UNIFORM — no hump, no tail.',
                '(iii) The stragglers run toward the HIGH values — the tail runs right: RIGHT-SKEWED.',
                '(iv) The fold down the middle makes the halves coincide: SYMMETRIC.',
                '(v) The bulk piles HIGH and the stragglers run LOW — the tail runs left: LEFT-SKEWED.',
              ],
              answer: '(i) bimodal, (ii) uniform, (iii) right-skewed, (iv) symmetric, (v) left-skewed',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The twenty monthly incomes of one street (thousand INR) are 12, 14, 15, 16, 18, 20, 22, 25, 28, 30, 35, 42, 50, 65, 85, 110, 150, 240, 420, 900, and their sum is 2297. Compute the mean and the median, name the shape, and say which centre describes a typical household.',
              solution: [
                'Sol. The mean: $\\bar{x} = 2297/20 = 114.85$ thousand INR.',
                'The median: the 10th and 11th sorted values are 30 and 35, so the median is $(30 + 35)/2 = 32.5$ thousand INR.',
                'The shape: thirteen of the twenty values sit at or below 50 while seven straggle out to 900 — the hump is left and the tail runs right: RIGHT-SKEWED.',
                'Now check the law: the mean 114.85 sits far right of the median 32.5, the ratio being $114.85/32.5 \\approx 3.5$ — the tail has dragged the mean.',
                'Hence the typical household is described by the MEDIAN 32.5: the mean exceeds 18 of the 20 values and describes nobody on the street.',
              ],
              figures: [
                {
                  caption: 'The INCOME strip: sixteen of the twenty incomes plotted on a 0–120 axis — the crowd below 50, the median mark at 32.5 among the crowd, and the mean mark dragged right to 114.85.',
                  svg: stat1CIncome('A number line from 0 to 120 showing sixteen of the twenty incomes as dots crowded at the low end, the median mark at 32.5 among the crowd, an amber arrow dragging right to the mean mark at 114.85, and a note that the four largest values run past the axis end.'),
                },
              ],
              answer: 'mean 114.85, median 32.5, right-skewed; the median describes a typical household',
            },
            {
              q: 'The ten scores on an easy quiz are 1, 2, 3, 5, 6, 8, 9, 10, 10, 10. Compute the mean and the median, name the skew BY THE TAIL, and verify the mean-median order against the skew law.',
              solution: [
                'Sol. The mean: the scores sum to 64, so $\\bar{x} = 64/10 = 6.4$.',
                'The median: the 5th and 6th sorted values are 6 and 8, so the median is $(6 + 8)/2 = 7$.',
                'The shape: three of the ten scores are 10, so the hump sits RIGHT against the ceiling, while the stragglers 1, 2 and 3 run left — the TAIL runs left: LEFT-SKEWED.',
                'Now check the law: the mean 6.4 sits left of the median 7 — the low tail has dragged the mean down, exactly as the empirical guide predicts.',
                'Hence the naming discipline holds: the skew is named LEFT (by the tail), even though the hump sits right — and the median 7 is the centre to quote.',
              ],
              figures: [
                {
                  caption: 'The LEFTSKEW strip: the ten scores as dots on a 0–10 axis — three stacked at 10, the hump right, and the mean mark at 6.4 sitting left of the median mark at 7.',
                  svg: stat1CLeft('A dot strip of ten quiz scores from 0 to 10: single dots at 1, 2, 3, 5, 6, 8 and 9 with three dots stacked at 10, the median mark at 7 and the mean mark at 6.4 sitting left of it, with an arrow showing the low tail dragging the mean left.'),
                },
              ],
              answer: 'mean 6.4, median 7, left-skewed (tail left); mean < median, as the law predicts',
            },
            {
              q: 'A dataset of nine values — 8, 9, 9, 10, 10, 10, 11, 11, 12 — has mean 10 and median 10. The value 100 is added. Compute both centres of the new dataset, price the moves, and state which centre should be reported.',
              solution: [
                'Sol. The new dataset has $n = 10$ values summing to $90 + 100 = 190$, so the new mean is $\\bar{x} = 190/10 = 19$.',
                'The new median: the 5th and 6th of the ten sorted values are still 10 and 10, so the median is 10 — it has NOT moved.',
                'Price the moves: the mean rose from 10 to 19, a shift of +9 (a 90 per cent rise), and the bound confirms it exactly: $(100 - 10)/(9 + 1) = 9$.',
                'So one value moved one centre by ninety per cent and the other not at all — the mean balances deviations, the median balances counts.',
                'Hence report the MEDIAN 10: the outlier dragged the mean into empty territory, while the median stayed inside the pack where the data lives.',
              ],
              figures: [
                {
                  caption: 'The WITH strip on a broken axis: the pack 8 to 12 at the left, the outlier 100 at the right, the median mark unmoved at 10 and the mean mark dragged to 19.',
                  svg: stat1CWith('A dot strip on a broken axis: nine values 8 to 12 stacked at the left, the outlier 100 far right, the median mark at 10 unmoved and the mean mark at 19 dragged right, with an arrow showing the mean sliding from 10 to 19.'),
                },
              ],
              answer: 'new mean 19, new median 10 (unmoved); report the median',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Street A holds the house prices 30, 35, 40, 45, 50, 50, 55, 60, 65, 70 (lakh) and street B holds 20, 25, 30, 30, 35, 65, 70, 70, 75, 80. Compute the mean and the median of each street, and explain why the two streets are nevertheless completely different places to buy.',
              solution: [
                'Sol. Street A: the prices sum to 500, so $\\bar{x} = 50$; the 5th and 6th sorted values are 50 and 50, so the median is 50.',
                'Street B: the prices also sum to 500, so $\\bar{x} = 50$; the 5th and 6th sorted values are 35 and 65, so the median is $(35 + 65)/2 = 50$.',
                'So both centres agree on both streets — mean 50, median 50 — and no single-number summary can separate them.',
                'Now the shapes: A is one symmetric crowd straddling 50 (two houses at exactly 50), while B is two clusters — five prices at 35 or below, five at 65 or above — with an empty valley between 35 and 65: symmetric BIMODAL.',
                'Hence the difference: on A, 50 lakh buys the local house; on B, 50 lakh buys nothing at all — the numbers agree, the shapes disagree, and only the plot tells the truth.',
              ],
              answer: 'both streets mean 50, median 50; A symmetric unimodal, B symmetric bimodal — only the plot separates them',
            },
            {
              q: 'The grouped frequency table of the 40 heights has classes 150–154, 155–159, 160–164, 165–169, 170–174, 175–179 with frequencies 3, 6, 11, 12, 6, 2. Read the histogram: name the peak class, judge the symmetry by mirror pairs, and give the shape verdict in one sentence.',
              solution: [
                'Sol. The peak class is where the frequency is maximal: $f = 12$ at 165–169, holding 12 of the 40 values (30 per cent).',
                'Judge the symmetry by mirror pairs about the peak: the outer pair (3, 2), the middle pair (6, 6) and the inner pair (11, 12) — each pair within one value of its mirror.',
                'So the two ends fall away almost evenly: no long tail on either side, and no value far from the pack — the extremes 150 and 179 sit one class-width from their neighbours at most.',
                'Hence the verdict: roughly symmetric and unimodal, peak class 165–169 with $f = 12$, no outliers — a single crowd, safe for both centres.',
              ],
              answer: 'peak class 165–169 (f = 12); roughly symmetric, unimodal, no outliers',
            },
            {
              q: 'The 28 quiz scores of Lesson 1.2, sorted, are 2, 3, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 8, 8, 8, 9, 9, 9, 10, 10. Read the dot plot: name the modes, compute the mean and the median, and say where the two centres land relative to the humps.',
              solution: [
                'Sol. The modes: 6 occurs six times and 7 occurs six times, and no other value reaches six — two peaks of equal height, a TIE at the top: BIMODAL with modes 6 and 7.',
                'The mean: the scores sum to 182, so $\\bar{x} = 182/28 = 6.5$.',
                'The median: the 14th and 15th sorted values are 6 and 7, so the median is $(6 + 7)/2 = 6.5$.',
                'So both centres land at 6.5 — exactly halfway between the twin humps, in the valley: in a symmetric bimodal shape the centres describe the gap between the crowds, not either crowd.',
                'Hence the honest note: equal peaks are a tie, and real data more often shows a dominant mode with a smaller second hump — the read names what is actually there.',
              ],
              answer: 'bimodal, modes 6 and 7 (six each); mean = median = 6.5, both landing in the valley between the humps',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style. A firm advertises: "Average monthly pay on our team is 114.85 thousand INR." The twenty actual monthly pays are 12, 14, 15, 16, 18, 20, 22, 25, 28, 30, 35, 42, 50, 65, 85, 110, 150, 240, 420, 900 (sum 2297), and the union quotes the median instead. Compute both centres and explain, in two sentences the union could use, why the advert misleads.',
              solution: [
                'Sol. The mean: $\\bar{x} = 2297/20 = 114.85$ — the advert\'s number is arithmetically correct, which is exactly why it misleads.',
                'The median: the 10th and 11th sorted values are 30 and 35, so the median is 32.5 thousand INR.',
                'The shape: thirteen of the twenty pays sit at or below 50 while the tail runs right to 900 — RIGHT-SKEWED, so the mean has been dragged toward the tail.',
                'So the union\'s first sentence: "Half the team earns 32.5 thousand or less." The second: "The 114.85 average is pulled up by a handful of very large pays — it exceeds 18 of our 20 salaries and describes nobody."',
                'Hence the honest quotation is the MEDIAN under a long right tail: the mean reports the arithmetic of the total, the median reports a person.',
              ],
              answer: 'mean 114.85 (the advert), median 32.5 (the union); right-skewed, so the mean misleads — quote the median',
            },
            {
              q: 'Exam-style (digital-SAT pattern). Two datasets of ten values are plotted as histograms. P: 40, 45, 48, 52, 54, 56, 58, 62, 65, 70. Q: 20, 30, 35, 40, 45, 55, 60, 65, 70, 130. Verify that both have mean 55, then decide which statement is true: (a) the two datasets must have the same shape, since their means agree; (b) Q\'s median exceeds P\'s median; (c) Q\'s mean sits left of its median; (d) Q\'s median lies below its mean, because the long right tail drags the mean up.',
              solution: [
                'Sol. Both sums: P totals 550 and Q totals 550 (check Q: $20 + 30 + 35 + 40 + 45 + 55 + 60 + 65 + 70 + 130 = 550$), so both means are $\\bar{x} = 550/10 = 55$.',
                'The medians: P\'s 5th and 6th sorted values are 54 and 56, so P\'s median is 55; Q\'s 5th and 6th are 45 and 55, so Q\'s median is 50.',
                'So the centres agree in the mean and differ in the median: P has mean 55 = median 55, while Q has mean 55 above median 50.',
                'Now the shapes: P\'s deviations from 55 mirror exactly ($-15, -10, -7, -3, -1$ and back), so P is symmetric; Q packs nine values at 70 or below with the straggler 130 far out right — RIGHT-SKEWED.',
                'Hence (d) is true: Q\'s long right tail drags its mean (55) above its median (50). Statement (a) is the one-number fallacy, (b) has the median order reversed (P\'s 55 exceeds Q\'s 50), and (c) contradicts the computed order.',
              ],
              answer: 'both means 55; P median 55, Q median 50 — statement (d) is true (Q is right-skewed, mean above median)',
            },
            {
              q: 'Exam-style. In the WITH dataset the value 100 was added to nine values clustered on 10. Argue BOTH readings of the 100 — error and signal — and state what evidence would settle the question.',
              solution: [
                'Sol. Reading 1, ERROR: the pack runs 8 to 12, the plausible ceiling of the scale is nearby, and 100 is a round number — the classic fingerprint of a mis-keyed 10 (an extra zero) or a wrong unit (hundreds entered as units).',
                'If it is an error, the honest fix is to correct it against the raw record — or, only with a documented reason, delete it — after which the mean returns to 10 and the report is clean.',
                'Reading 2, SIGNAL: if the values are genuine counts — say defects per inspected batch — then 100 is the batch that failed catastrophically: the single most important observation in the dataset, not a mistake.',
                'If it is a signal, deleting it hides the story: quote the median 10 for the typical batch AND report the 100 separately as the anomaly that demands investigation.',
                'Hence the arbiter is EVIDENCE, not statistics — the raw record, the instrument log, the unit check — and until the evidence lands, the median is the centre that survives contact either way.',
              ],
              answer: 'error (mis-keyed 10 or wrong unit) versus signal (the one genuine extreme); settle it with the raw record — until then quote the median',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Prove the symmetry signature on SYMM\'s exact deviations. The eighteen values 41, 44, 46, 48, 49, 50, 52, 53, 54, 56, 57, 58, 60, 61, 62, 64, 66, 69 have deviations from 55 equal to $-14, -11, -9, -7, -6, -5, -3, -2, -1,$ $1, 2, 3, 5, 6, 7, 9, 11, 14$. Show that mirrored deviations force mean = median = 55.',
              solution: [
                'Sol. Set $c = 55$ and list the deviations $d_i = x_i - 55$: nine negative values $-14, -11, -9, -7, -6, -5, -3, -2, -1$, then nine positive values $1, 2, 3, 5, 6, 7, 9, 11, 14$.',
                'Pair them off: $(-14, 14)$, $(-11, 11)$, $(-9, 9)$, $(-7, 7)$, $(-6, 6)$, $(-5, 5)$, $(-3, 3)$, $(-2, 2)$, $(-1, 1)$ — nine pairs, each summing to zero.',
                'So $\\sum d_i = 0$, and the mean is $\\bar{x} = 55 + \\frac{1}{18} \\sum d_i = 55$ — the balance point lands exactly on the fold.',
                'For the median, the mirroring balances the counts: nine values lie below 55 and nine above, so the middle pair is the 9th and 10th sorted values, 54 and 56, whose average is $(54 + 56)/2 = 55$.',
                'Hence $\\bar{x} = \\text{median} = 55$: mirrored deviations force the mean onto the fold and the median onto the fold — the symmetry signature, and it runs both ways (exactly mirrored data has equal centres; the converse needs the mirror checked).',
              ],
              answer: 'mirrored deviations pair to zero, so the mean is 55; the counts balance, so the median is 55 — mean = median = the fold value',
            },
            {
              q: 'Prove the outlier mean-shift bound: adding one value $v$ to $n$ values with mean $\\bar{x}$ shifts the mean by exactly $\\frac{v - \\bar{x}}{n+1}$ — never more than that fraction of the new value\'s own gap — and price it for WITH, where $v = 100$, $\\bar{x} = 10$ and $n = 9$.',
              solution: [
                'Sol. Write the old total as $\\sum x_i = n\\bar{x}$ — for BASE, $9 \\times 10 = 90$.',
                'Add the new value: the total becomes $n\\bar{x} + v$ and the count becomes $n + 1$ — for WITH, $90 + 100 = 190$ over 10 values.',
                'So the new mean is $\\bar{x}_{\\text{new}} = \\frac{n\\bar{x} + v}{n+1}$; now split the numerator as $(n + 1)\\bar{x} + (v - \\bar{x})$ to obtain $\\bar{x}_{\\text{new}} = \\bar{x} + \\frac{v - \\bar{x}}{n+1}$.',
                'Hence the shift is EXACTLY $\\frac{v - \\bar{x}}{n+1}$ — the new value\'s gap from the old mean, diluted by the new count; one added value can never move the mean by more than this fraction of its own gap, however far out it lies.',
                'Price it: $\\frac{100 - 10}{9 + 1} = \\frac{90}{10} = 9$, so the mean moves from 10 to exactly 19 — while the median, whose middle positions barely change, stays at 10.',
              ],
              answer: 'the shift is exactly (v − x̄)/(n + 1); for WITH, (100 − 10)/10 = 9, taking the mean from 10 to 19 while the median holds',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The 28-score quiz is bimodal — modes 6 and 7, six students each. Argue the mixture hypothesis: the class is two quiz groups, one drilled and one not. What does each peak claim, and what extra evidence would confirm or kill the hypothesis?',
              solution: [
                'Sol. The observation: two peaks of equal height at 6 and 7, thinner bars at 4, 5 and 8, and sparse tails at 2, 3 and 9, 10 — a shape that could be one crowd with a flat top, or two overlapping crowds.',
                'The mixture reading: a drilled group centred high (roughly 7 to 10) and an undrilled group centred lower (roughly 2 to 6), overlapping in the middle — the dip between the peaks is where each crowd runs thin.',
                'So each peak is claimed as one group\'s centre: the 7-peak the drilled crowd, the 6-peak the undrilled crowd, and the tie at six students each says the two groups are of similar size.',
                'Now the confirming evidence: a recorded grouping variable — section, attendance, a practice log — that splits the 28 into two subsets whose SEPARATE dot plots are each single-humped; the hypothesis is confirmed when mixing those two unimodal shapes reproduces the observed bimodal one.',
                'And the killing evidence: no grouping variable exists, or every sensible split still leaves both subsets bimodal — in which case the two peaks are one phenomenon, and the honest read stops at "bimodal, cause unknown".',
              ],
              answer: 'each peak is one group\'s centre (drilled high, undrilled low, similar sizes); confirm with a grouping variable whose two subsets are each unimodal — otherwise the bimodality stays unexplained',
            },
            {
              q: 'The shape-first essay. A dataset of ten values is known to have mean 50, median 50 and exactly one mode. Argue that every shape of this lesson is still possible: exhibit (a) a symmetric witness, (b) a two-crowd witness with a single mode, and (c) a skewed witness — all with the same two centres — and state the general lesson.',
              solution: [
                'Sol. (a) Symmetric witness: $30, 35, 40, 45, 50, 50, 55, 60, 65, 70$ — sum 500 so $\\bar{x} = 50$; the middle pair is 50, 50 so the median is 50; the mode is 50 (the only repeat); the deviations mirror, so the shape is symmetric unimodal.',
                '(b) Two-crowd witness: $15, 25, 30, 30, 30, 70, 70, 75, 75, 80$ — sum 500 so $\\bar{x} = 50$; the 5th and 6th sorted values are 30 and 70, so the median is $(30 + 70)/2 = 50$; the single mode is 30 (three times), yet the data splits into five values at 30 or below and five at 70 or above with an empty valley between — two crowds, one reported mode.',
                '(c) Skewed witness: $30, 35, 40, 45, 50, 50, 52, 55, 60, 83$ — sum 500 so $\\bar{x} = 50$; the middle pair is 50, 50 so the median is 50; the mode is 50; but the bulk sits left of centre with the straggler 83 trailing right: RIGHT-SKEWED with the mean still equal to the median.',
                'So all three shapes coexist with the given summaries: symmetric (a), two-crowd (b) and skewed (c) — the numbers cannot tell them apart, and (c) even shows the mean-median law is a guide, not a theorem.',
                'Hence the general lesson of 1.3: a centre (or a mode) is a one-number summary, and shape is not a function of any finite list of such numbers — the plot is part of the analysis, not a decoration after it.',
              ],
              answer: 'witnesses (a) 30…70 symmetric, (b) 15…80 two crowds with single mode 30, (c) 30…83 right-skewed — all mean 50, median 50, one mode; shape is not determined by the summaries',
            },
          ],
        },
      ],
    },
  ],
}
