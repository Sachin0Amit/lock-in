import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c21 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // warning / negative verdict
  green: '#16a34a', // structure strokes — vivid green
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint grids, unpicked borders, dots
  white: '#ffffff',
  paper: '#fffdf5',
}
const f21 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* stat2B SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, never a hyphen before a digit)              */
/* ------------------------------------------------------------------ */
const stat2BR = (v: number): number => Math.round(v * 10) / 10

const stat2BTxt = (
  x: number, y: number, s: string,
  size = 13, color = c21.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${stat2BR(x)}" y="${stat2BR(y)}" font-family="${f21}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat2BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c21.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${stat2BR(x1)}" y1="${stat2BR(y1)}" x2="${stat2BR(x2)}" y2="${stat2BR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat2BDot = (x: number, y: number, color = c21.tealInk, r = 5): string =>
  `<circle cx="${stat2BR(x)}" cy="${stat2BR(y)}" r="${r}" fill="${color}"/>`

const stat2BRing = (x: number, y: number, color = c21.orange, r = 11): string =>
  `<circle cx="${stat2BR(x)}" cy="${stat2BR(y)}" r="${r}" fill="none" stroke="${color}" stroke-width="2.5"/>`

const stat2BBar = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8,
): string =>
  `<rect x="${stat2BR(x)}" y="${stat2BR(y)}" width="${stat2BR(w)}" height="${stat2BR(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat2BRail = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8,
): string =>
  `<rect x="${stat2BR(x)}" y="${stat2BR(y)}" width="${stat2BR(w)}" height="${stat2BR(h)}" rx="10" fill="${fill}" fill-opacity="0.6" stroke="${stroke}" stroke-width="${sw}"/>`

const stat2BHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const q1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const q2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${stat2BR(x)},${stat2BR(y)} ${q1[0]!.toFixed(1)},${q1[1]!.toFixed(1)} ${q2[0]!.toFixed(1)},${q2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat2BArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c21.orange, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat2BLine(x1, y1, x2, y2, color, w, dash) + stat2BHead(x2, y2, a, color, 8.5)
}

const stat2BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE PINNED DATASETS — every number computed in code, never          */
/* eyeballed (the verify engine recomputes them all)                   */
/* ------------------------------------------------------------------ */
/* D4 — eleven raw readings (odd n = 11): the median by position       */
const D4 = [2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5]
const D4S = [...D4].sort((a, b) => a - b) // [1, 2, 3, 4, 5, 5, 5, 6, 8, 9, 12]
/* D5 — ten readings (even n = 10): the middle-pair rule               */
const D5 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 15]
/* D6 — marks of 40 students grouped in five classes of width 10       */
const D6CLS = ['10–20', '20–30', '30–40', '40–50', '50–60']
const D6F = [5, 7, 10, 11, 7]
const D6CF = [5, 12, 22, 33, 40]
/* D8 — the bimodal honesty frame: two clusters, two modes             */
const BIMOD8 = [1, 2, 2, 3, 7, 8, 8, 9]

/* ------------------------------------------------------------------ */
/* F1 — the sorted strip of D4: the 6th position ringed, the outlier   */
/* 12 marked at the far right                                          */
/* ------------------------------------------------------------------ */
const stat2BFigMedianStrip = (): string => {
  const W = 780, H = 252
  const X = (v: number): number => 60 + 52 * v
  const ay = 148
  const p: string[] = []
  p.push(stat2BTxt(390, 24, 'D4 sorted: eleven values, one position — the median lives at rank 6', 13, c21.ink, 'middle', '700'))
  p.push(stat2BLine(50, ay, 720, ay, c21.teal, 2))
  // single dots at their values; the three 5s stack upward
  const singles: Array<[number, string]> = [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [6, '8'], [8, '9'], [9, '10']]
  for (const [v, lab] of singles) {
    const x = X(v)
    p.push(stat2BDot(x, ay, c21.tealInk, 5))
    p.push(stat2BTxt(x, ay - 18, lab, 11.5, c21.amber, 'middle', '700'))
    p.push(stat2BTxt(x, ay + 30, String(v), 12, c21.ink, 'middle', '700'))
  }
  // the 5 stack: ranks 5, 6, 7 bottom to top; the middle dot is the median
  const xs = X(5)
  p.push(stat2BDot(xs, ay, c21.tealInk, 5))
  p.push(stat2BDot(xs, ay - 12, c21.tealInk, 5))
  p.push(stat2BDot(xs, ay - 24, c21.tealInk, 5))
  p.push(stat2BRing(xs, ay - 12, c21.orange, 12))
  p.push(stat2BTxt(xs - 30, ay + 9, '5', 11.5, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(xs - 30, ay - 10, '6', 11.5, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(xs - 30, ay - 30, '7', 11.5, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(xs, ay + 30, '5', 12, c21.ink, 'middle', '700'))
  p.push(stat2BLine(xs, ay - 56, xs, ay - 40, c21.tealInk, 1.6, '4 4'))
  p.push(stat2BTxt(xs, ay - 64, 'the median: rank 6 of 11 = 5', 12.5, c21.tealInk, 'middle', '700'))
  // the outlier
  p.push(stat2BDot(X(12), ay, c21.orange, 5.5))
  p.push(stat2BTxt(X(12), ay - 18, '11', 11.5, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(X(12), ay - 46, 'the outlier: 12', 12, c21.orange, 'middle', '700'))
  p.push(stat2BTxt(X(12), ay + 30, '12', 12, c21.ink, 'middle', '700'))
  p.push(stat2BTxt(390, ay + 64, 'n = 11, so the median sits at rank (n + 1) ÷ 2 = 6 — read it only after sorting', 12, c21.teal, 'middle', '600'))
  return stat2BSvg(W, H, 'Sorted strip of dataset D4: eleven dots in increasing order with the three 5s stacked, the rank 6 dot ringed as the median 5, and the outlier 12 marked orange at the far right', p)
}

/* ------------------------------------------------------------------ */
/* F2 — the even-n rule on D5: the middle pair 5 and 6 bracketed,      */
/* averaged to the dashed midpoint 5.5                                 */
/* ------------------------------------------------------------------ */
const stat2BFigEvenRule = (): string => {
  const W = 780, H = 238
  const X = (v: number): number => 56 + 44 * v
  const ay = 140
  const p: string[] = []
  p.push(stat2BTxt(390, 24, 'D5 sorted: ten values — when n is even, average the two middle values', 13, c21.ink, 'middle', '700'))
  p.push(stat2BLine(46, ay, 740, ay, c21.teal, 2))
  for (const v of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
    const x = X(v)
    p.push(stat2BDot(x, ay, c21.tealInk, 5))
    p.push(stat2BTxt(x, ay - 18, String([1, 2, 3, 4, 5, 6, 7, 8, 9].indexOf(v) + 1), 11.5, c21.amber, 'middle', '700'))
    p.push(stat2BTxt(x, ay + 30, String(v), 12, c21.ink, 'middle', '700'))
  }
  // the 10th value 15 sits far right, powerless over the middle pair
  p.push(stat2BDot(X(15), ay, c21.orange, 5.5))
  p.push(stat2BTxt(X(15), ay - 18, '10', 11.5, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(X(15), ay + 30, '15', 12, c21.ink, 'middle', '700'))
  p.push(stat2BTxt(X(15) - 40, ay - 46, 'the far 15', 12, c21.orange, 'middle', '700'))
  // the bracket over ranks 5 and 6
  p.push(stat2BRail(250, 58, 96, 32, c21.panel, c21.teal, 1.8))
  p.push(stat2BTxt(298, 48, 'ranks 5 and 6 of n = 10', 12, c21.tealInk, 'middle', '700'))
  // the midpoint: median 5.5
  p.push(stat2BLine(298, ay - 46, 298, ay - 12, c21.orange, 2, '4 4'))
  p.push(stat2BDot(298, ay, c21.orange, 6))
  p.push(stat2BTxt(430, 100, 'median = (5 + 6) ÷ 2 = 5.5', 12.5, c21.orange, 'start', '700'))
  p.push(stat2BTxt(390, ay + 72, 'the far 15 cannot touch the middle pair: the median stays 5.5 while the mean drifts to 6.0', 12, c21.teal, 'middle', '600'))
  return stat2BSvg(W, H, 'Even n rule on dataset D5: ten sorted dots with ranks 5 and 6 bracketed by a rail, the two middle values 5 and 6 averaged to the median 5.5 marked on the axis, and the far 15 powerless', p)
}

/* ------------------------------------------------------------------ */
/* F3 — the cumulative-frequency ladder of D6: five rising bars, the   */
/* dashed line at n ÷ 2 = 20 crossing ON the 30–40 bar                 */
/* ------------------------------------------------------------------ */
const stat2BFigLadder = (): string => {
  const W = 780, H = 380
  const base = 272
  const s = 5.2 // px per student
  const p: string[] = []
  p.push(stat2BTxt(390, 24, 'the cumulative-frequency ladder of D6: where the line n ÷ 2 = 20 first lands', 13, c21.ink, 'middle', '700'))
  for (let i = 0; i < 5; i++) {
    const x = 70 + i * 120
    const top = base - D6CF[i]! * s
    const med = i === 2
    p.push(stat2BBar(x, top, 96, base - top, med ? c21.panel2 : c21.panel, med ? c21.orange : c21.green, med ? 2.2 : 1.8))
    p.push(stat2BTxt(x + 48, top - 10, String(D6CF[i]!), 12, med ? c21.orange : c21.mid, 'middle', '700'))
    p.push(stat2BTxt(x + 48, base + 22, D6CLS[i]!, 12, med ? c21.orange : c21.ink, 'middle', med ? '700' : '600'))
  }
  // the n ÷ 2 level line
  p.push(stat2BLine(60, base - 20 * s, 660, base - 20 * s, c21.amber, 2, '7 5'))
  p.push(stat2BTxt(668, base - 20 * s + 4, 'n ÷ 2 = 20', 12, c21.amber, 'start', '700'))
  // the cf-before level entering the median class
  p.push(stat2BLine(150, base - 12 * s, 188, base - 12 * s, c21.teal, 1.8, '4 4'))
  p.push(stat2BTxt(144, base - 12 * s - 6, 'cf = 12', 11.5, c21.teal, 'end', '700'))
  // inside the median class: f bracket and the limits
  p.push(stat2BLine(320, 166, 320, 204, c21.orange, 2))
  p.push(stat2BTxt(332, 192, 'f = 10', 11.5, c21.orange, 'start', '700'))
  p.push(stat2BTxt(322, 264, 'L = 30', 11.5, c21.amber, 'start', '700'))
  p.push(stat2BArrow(316, 308, 400, 308, c21.amber, 2.2))
  p.push(stat2BTxt(358, 326, 'h = 10', 11.5, c21.amber, 'middle', '700'))
  // receipts
  p.push(stat2BTxt(390, 348, 'the median class 30–40: L = 30, cf = 12, f = 10, h = 10', 12.5, c21.tealInk, 'middle', '700'))
  p.push(stat2BTxt(390, 368, 'cf 12 &lt; 20 ≤ 22: the first bar over the line — median = 30 + ((20 − 12) ÷ 10) × 10 = 38', 12, c21.teal, 'middle', '600'))
  return stat2BSvg(W, H, 'Cumulative-frequency ladder of D6: five rising bars labelled 5, 12, 22, 33 and 40, a dashed line at n half equals 20 that first crosses the highlighted 30 to 40 bar, annotated with L 30, cf 12, f 10 and h 10, landing the median at 38', p)
}

/* ------------------------------------------------------------------ */
/* F4 — the histogram of D6 with the modal-bar geometry: the three     */
/* class tops 10, 11, 7 and the (1 ÷ 5) × 10 = 2 step landing at 42    */
/* ------------------------------------------------------------------ */
const stat2BFigModeHist = (): string => {
  const W = 780, H = 352
  const base = 258
  const s = 12 // px per student
  const p: string[] = []
  p.push(stat2BTxt(390, 24, 'the histogram of D6 and the modal-bar geometry: the pull lands the mode at 42', 13, c21.ink, 'middle', '700'))
  for (let i = 0; i < 5; i++) {
    const x = 80 + i * 124
    const top = base - D6F[i]! * s
    const mod = i === 3
    p.push(stat2BBar(x, top, 120, base - top, mod ? c21.panel2 : c21.panel, mod ? c21.orange : c21.green, mod ? 2.2 : 1.8))
    p.push(stat2BTxt(x + 60, top - 8, String(D6F[i]!), 12, mod ? c21.orange : c21.mid, 'middle', '700'))
    p.push(stat2BTxt(x + 60, base + 22, D6CLS[i]!, 12, mod ? c21.orange : c21.ink, 'middle', mod ? '700' : '600'))
  }
  // the interpolated peak inside the modal bar 40–50
  const xm = 452 + 2 * s // 42 sits 2 units (24 px) in from L = 40
  p.push(stat2BLine(xm, 130, xm, base, c21.teal, 2, '5 4'))
  p.push(stat2BTxt(584, 140, 'mode = 42', 12.5, c21.tealInk, 'start', '700'))
  p.push(stat2BArrow(458, 240, 472, 240, c21.amber, 2.4))
  p.push(stat2BTxt(448, 272, '40', 11.5, c21.amber, 'end', '700'))
  p.push(stat2BTxt(xm, 272, '42', 11.5, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(388, 210, '(11 − 10) ÷ 5 × 10 = 2', 11.5, c21.tealInk, 'middle', '700'))
  // receipts
  p.push(stat2BTxt(390, 312, 'the modal class 40–50: f0 = 10, f1 = 11, f2 = 7 → the denominator 2 × 11 − 10 − 7 = 5', 12.5, c21.tealInk, 'middle', '700'))
  p.push(stat2BTxt(390, 334, 'the peak splits the width in the ratio 1 : 4 — 2 units in from L = 40', 12, c21.teal, 'middle', '600'))
  return stat2BSvg(W, H, 'Histogram of D6 with bars 5, 7, 10, 11 and 7, the tallest 40 to 50 bar highlighted, the three neighbouring tops 10, 11 and 7 labelled, and the interpolated mode line landing at 42 inside the modal bar', p)
}

/* ------------------------------------------------------------------ */
/* S1 (Ex9) — the sorted-strip fragment of D4: read rank 6             */
/* ------------------------------------------------------------------ */
const stat2BSolStrip = (): string => {
  const W = 680, H = 196
  const X = (v: number): number => 36 + 50 * v
  const ay = 112
  const p: string[] = []
  p.push(stat2BTxt(340, 22, 'Ex9: D4 sorted — the median is read at a rank, not computed from values', 12.5, c21.ink, 'middle', '700'))
  p.push(stat2BLine(30, ay, 660, ay, c21.teal, 2))
  const singles: Array<[number, string]> = [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [6, '8'], [8, '9'], [9, '10']]
  for (const [v, rank] of singles) {
    const x = X(v)
    p.push(stat2BDot(x, ay, c21.tealInk, 4.5))
    p.push(stat2BTxt(x, ay - 16, rank, 11, c21.amber, 'middle', '700'))
    p.push(stat2BTxt(x, ay + 26, String(v), 11.5, c21.ink, 'middle', '700'))
  }
  const xs = X(5)
  p.push(stat2BDot(xs, ay, c21.tealInk, 4.5))
  p.push(stat2BDot(xs, ay - 11, c21.tealInk, 4.5))
  p.push(stat2BDot(xs, ay - 22, c21.tealInk, 4.5))
  p.push(stat2BRing(xs, ay - 11, c21.orange, 10))
  p.push(stat2BTxt(xs - 26, ay + 10, '5', 11, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(xs - 26, ay - 9, '6', 11, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(xs - 26, ay - 28, '7', 11, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(xs, ay + 26, '5', 11.5, c21.ink, 'middle', '700'))
  p.push(stat2BDot(X(12), ay, c21.orange, 5))
  p.push(stat2BTxt(X(12), ay + 26, '12', 11.5, c21.ink, 'middle', '700'))
  p.push(stat2BTxt(340, 172, 'n = 11 → (n + 1) ÷ 2 = 6: the 6th sorted value, 5, is the median', 12, c21.tealInk, 'middle', '600'))
  return stat2BSvg(W, H, 'Solution strip for exercise 9: dataset D4 sorted with ranks 1 to 11, the three 5s stacked and the rank 6 dot ringed, showing the median 5; the 12 stands orange at the far right', p)
}

/* ------------------------------------------------------------------ */
/* S2 (Ex6) — the cf-ladder fragment: n ÷ 2 = 14 lands on 15–25        */
/* ------------------------------------------------------------------ */
const stat2BSolLadder = (): string => {
  const W = 700, H = 312
  const base = 232
  const s = 6 // px per student
  const cls = ['5–15', '15–25', '25–35', '35–45']
  const f = [6, 8, 10, 4]
  const cf = [6, 14, 24, 28]
  const p: string[] = []
  p.push(stat2BTxt(350, 22, 'Ex6: the cf ladder — the line at n ÷ 2 = 14 lands on class 15–25', 12.5, c21.ink, 'middle', '700'))
  for (let i = 0; i < 4; i++) {
    const x = 46 + i * 152
    const top = base - cf[i]! * s
    const med = i === 1
    p.push(stat2BBar(x, top, 130, base - top, med ? c21.panel2 : c21.panel, med ? c21.orange : c21.green, med ? 2.2 : 1.8))
    p.push(stat2BTxt(x + 65, top - 8, String(cf[i]!), 11.5, med ? c21.orange : c21.mid, 'middle', '700'))
    p.push(stat2BTxt(x + 65, base + 22, cls[i]!, 12, med ? c21.orange : c21.ink, 'middle', med ? '700' : '600'))
  }
  p.push(stat2BLine(36, base - 14 * s, 600, base - 14 * s, c21.amber, 2, '7 5'))
  p.push(stat2BTxt(608, base - 14 * s + 4, 'n ÷ 2 = 14', 11.5, c21.amber, 'start', '700'))
  p.push(stat2BLine(150, base - 6 * s, 194, base - 6 * s, c21.teal, 1.8, '4 4'))
  p.push(stat2BTxt(96, base - 6 * s - 6, 'cf = 6', 11, c21.teal, 'end', '700'))
  p.push(stat2BLine(212, 154, 212, 190, c21.orange, 2))
  p.push(stat2BTxt(224, 176, 'f = 8', 11, c21.orange, 'start', '700'))
  p.push(stat2BTxt(190, 226, 'L = 15', 11, c21.amber, 'end', '700'))
  p.push(stat2BTxt(350, 288, 'median = 15 + ((14 − 6) ÷ 8) × 10 = 25', 12.5, c21.tealInk, 'middle', '700'))
  return stat2BSvg(W, H, 'Solution ladder for exercise 6: four rising bars labelled 6, 14, 24 and 28 with the dashed line at n half equals 14 grazing the top of the highlighted 15 to 25 bar, annotated with L 15, cf 6 and f 8, landing the median at 25', p)
}

/* ------------------------------------------------------------------ */
/* S3 (Ex7) — the modal-bar fragment: the pull lands at 16             */
/* ------------------------------------------------------------------ */
const stat2BSolModal = (): string => {
  const W = 640, H = 300
  const base = 218
  const s = 11 // px per student
  const cls = ['0–10', '10–20', '20–30']
  const f = [6, 9, 7]
  const p: string[] = []
  p.push(stat2BTxt(320, 22, 'Ex7: the modal bar 10–20 — the neighbour pull lands at 16', 12.5, c21.ink, 'middle', '700'))
  for (let i = 0; i < 3; i++) {
    const x = 56 + i * 180
    const top = base - f[i]! * s
    const mod = i === 1
    p.push(stat2BBar(x, top, 170, base - top, mod ? c21.panel2 : c21.panel, mod ? c21.orange : c21.green, mod ? 2.2 : 1.8))
    p.push(stat2BTxt(x + 85, top - 8, String(f[i]!), 11.5, mod ? c21.orange : c21.mid, 'middle', '700'))
    p.push(stat2BTxt(x + 85, base + 22, cls[i]!, 12, mod ? c21.orange : c21.ink, 'middle', mod ? '700' : '600'))
  }
  const xm = 236 + 6 * 17 // 16 sits 6 units in from L = 10
  p.push(stat2BLine(xm, 102, xm, base, c21.teal, 2, '5 4'))
  p.push(stat2BTxt(348, 94, 'mode = 16', 12, c21.tealInk, 'start', '700'))
  p.push(stat2BArrow(240, 200, 330, 200, c21.amber, 2.2))
  p.push(stat2BTxt(285, 188, '(3 ÷ 5) × 10 = 6', 11, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(320, 272, 'mode = 10 + ((9 − 6) ÷ 5) × 10 = 16', 12.5, c21.tealInk, 'middle', '700'))
  p.push(stat2BTxt(320, 292, 'the denominator: 2 × 9 − 6 − 7 = 5', 11.5, c21.teal, 'middle', '600'))
  return stat2BSvg(W, H, 'Solution histogram for exercise 7: bars 6, 9 and 7 over classes 0 to 10, 10 to 20 and 20 to 30, the modal 10 to 20 bar highlighted with the dashed mode line landing at 16 and the pull arrow showing 6 units in from L 10', p)
}

/* ------------------------------------------------------------------ */
/* S4 (Ex11) — the bimodal shirt-size stacks: modes 7 and 8            */
/* ------------------------------------------------------------------ */
const stat2BSolBimodal = (): string => {
  const W = 620, H = 236
  const ay = 148
  const p: string[] = []
  p.push(stat2BTxt(310, 20, 'Ex11: shirt sizes — two clusters of nine, two honest modes', 12.5, c21.ink, 'middle', '700'))
  const sizes: Array<[number, number, boolean]> = [[6, 4, false], [7, 9, true], [8, 9, true], [9, 3, false]]
  for (const [v, fr, mode] of sizes) {
    const x = 80 + (v - 6) * 120
    for (let k = 0; k < fr; k++) p.push(stat2BDot(x, ay - k * 12, c21.mid, 4.5))
    if (mode) p.push(stat2BRing(x, ay - (fr - 1) * 12, c21.teal, 10))
    p.push(stat2BTxt(x, ay + 28, String(v), 12, mode ? c21.tealInk : c21.ink, 'middle', mode ? '700' : '600'))
  }
  p.push(stat2BTxt(310, 208, 'frequencies 4, 9, 9, 3 for sizes 6, 7, 8, 9 — the modes are 7 and 8', 12, c21.teal, 'middle', '600'))
  return stat2BSvg(W, H, 'Solution stacks for exercise 11: shirt sizes 6, 7, 8 and 9 with frequencies 4, 9, 9 and 3 drawn as dot stacks, the tops of the 7 and 8 stacks ringed as the two modes', p)
}

/* ================================================================== */
/* LESSON 2.2 — Median and Mode                                         */
/* ================================================================== */
export const lessonStat202: Lesson = {
  id: 'stat-median-and-mode',
  number: '2.2',
  title: 'Median and Mode',
  concepts: [
    'median',
    'cumulative frequency',
    'median class',
    'interpolation',
    'mode',
    'modal class',
    'bimodal',
    'robustness',
  ],
  objectives: [
    'Define the median by position, compute it for odd and even n from ordered data, and state both position rules symbolically',
    'Quantify the robustness of the median against outliers and contrast it with the sensitivity of the mean on D4 and D5',
    'Find the mode of ungrouped data, count modes honestly (including the bimodal case), and explain why averaging two modes is a fraud',
    'Build the cumulative-frequency column of a grouped table, locate the median class, and derive and apply the interpolation formula on D6',
    'Derive the grouped-mode formula from the neighbour-pull argument, apply it to D7, and choose the honest centre from the three-measure census',
  ],
  prerequisites: ['stat-the-mean-ungrouped-and-grouped', 'stat-frequency-distributions-and-their-graphs'],
  sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two Ways to Price a Centre' },
    {
      kind: 'para',
      text: 'Lesson 2.1 priced the centre by arithmetic: add every observation, divide by the count, and the balance point $\\bar{x}$ falls out, the deviation identity guaranteeing the arms cancel there and nowhere else. This lesson prices the centre a second way — by POSITION. Order the data and ask which value sits in the middle of the line: that value is the median. No sum is taken; the magnitudes serve only to decide the ORDER. A centre priced by rank and a centre priced by arithmetic are different instruments, and this lesson is about when each tells the truth.',
    },
    {
      kind: 'para',
      text: 'The difference becomes dramatic the day a rich outlier walks in. Give one value a huge surplus and the mean must honour it: the surplus enters the sum in full and drags $\\bar{x}$ toward itself. The median asks only whether the changed value is still on the same side of the middle — and if it stays there, the middle does not move at all. This resistance has a name, ROBUSTNESS, and it is the spine of the lesson: the mean is the honest centre for balanced data, the median for skewed data, and a working statistician must say which situation they are in before quoting either number.',
    },
    {
      kind: 'para',
      text: 'The lesson runs on five pinned datasets, as Lesson 2.1 ran on D1, D2 and D3. D4 is eleven raw readings with an outlier built in, on which the odd-sized median is computed. D5 is ten readings whose even size forces the middle-pair rule. D6 is the marks of 40 students in five classes — Lesson 2.1\u2019s grouped table, now carrying a cumulative-frequency column — from which the grouped median and mode are derived and witnessed at 38 and 42. D8 is a tiny bimodal frame on which the very idea of a single mode breaks, honestly. The mode needs no sum and no order — only a count — and it will prove to be the only centre a categorical variable can own, completing the census begun in Foundation Mathematics 10.4.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why a second centre at all',
      text: 'If the mean were flawless, a second centre would be redundant. It is not: it obeys every value with equal obedience, so a single extreme observation commands it. The median answers a different question — where is the middle RANK — and rank ignores how far the extremes sit from it. Two instruments with different failure modes are a diagnosis kit, not a redundancy: when the two centres disagree sharply, the data is telling you its shape, and Lesson 2.3 will read that disagreement as skew.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the median, defined                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Median: the Centre by Position' },
    {
      kind: 'para',
      text: 'The definition is surgical about one preliminary step: the data must be ORDERED first. Given raw data, nothing about the median can be said — the middle of an unordered list is an accident of recording, not a property of the data. Once the readings are arranged in increasing (or decreasing) order, the middle position is fixed by $n$ alone, and the whole definition becomes a lookup.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The median',
      text: 'A dataset of $n$ observations, arranged in increasing order of magnitude, is said to have MEDIAN $m$ equal to the middle observation when $n$ is odd, and equal to the average of the two middle observations when $n$ is even. Thus, in symbols, for odd $n$ the median is the value at position $\\frac{n+1}{2}$ of the ordered list, and for even $n$ it is $m = \\frac{1}{2}\\left(x_{\\frac{n}{2}} + x_{\\frac{n}{2}+1}\\right)$, where $x_k$ denotes the $k$-th ordered value. The median is defined for numerical and ordinal data alike — anything that can be ranked — strictly more than the mean can claim.',
    },
    {
      kind: 'para',
      text: 'Two working rules fall out of the definition, one for each parity of $n$:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'ODD $n$: the median is an actual observation — the $\\frac{n+1}{2}$-th of the ordered list. For $n = 11$ the median is the 6th value; exactly half the data (five readings) lies below it and half (five readings) above.',
        'EVEN $n$: the median is an averaged value, $\\frac{1}{2}\\left(x_{\\frac{n}{2}} + x_{\\frac{n}{2}+1}\\right)$ — it need not be one of the observations, exactly as the mean need not be. For $n = 10$ the median is the mean of the 5th and 6th values.',
        'In both cases the median splits the ordered data into equal halves — which is why the word MEDIAN, the middle of a line, is the right name.',
      ],
    },
    {
      kind: 'para',
      text: 'Witness the odd rule on D4, the eleven readings $2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5$. Sorted, they read $1, 2, 3, 4, 5, 5, 5, 6, 8, 9, 12$. Since $n = 11$ is odd, the median lives at position $\\frac{n+1}{2} = \\frac{12}{2} = 6$ — and the 6th value of the sorted list is $5$. Three of the eleven readings are 5, occupying positions 5, 6 and 7 of the sorted list, so the median 5 is a genuine observation, ringed in Figure F1 at the centre of the stack. Note what the definition did NOT do: it never added the values. The magnitudes 1 through 12 matter only for their order.',
    },
    { kind: 'figure', caption: 'Figure F1 — the sorted strip of D4. The three 5s stack at one position, with ranks 5, 6 and 7 labelled beside the stack and the rank 6 dot ringed as the median. The outlier 12 stands orange at rank 11 — one rank past everything else, and powerless over rank 6.', svg: stat2BFigMedianStrip() },
    {
      kind: 'para',
      text: 'Now put the two centres side by side on the same data. The mean of D4 is $\\bar{x} = \\frac{60}{11}$ — the sum 60 is exact and the division irreducible — which is $5.4545\\ldots$ as a decimal, roughly $5.45$. The median is $5$. The mean sits to the RIGHT of the median, pulled by the outlier 12: that single reading contributes its full excess to the sum, while the median only notes that 12 is somewhere on the high side and stops caring. Figure F1 shows the geography: the ringed median sits inside the pack; the outlier drags the arithmetic centre off it. Keep both numbers — mean $\\frac{60}{11} \\approx 5.45$ and median $5$ — because Section 3 makes the gap the whole argument.',
    },
    {
      kind: 'para',
      text: 'The even rule witnesses on D5, the ten readings $1, 2, 3, 4, 5, 6, 7, 8, 9, 15$. Here $n = 10$ is even, so the median is the average of the 5th and 6th ordered values: $\\frac{5 + 6}{2} = 5.5$. Two honest remarks. First, 5.5 is NOT an observation — with an even count there is no middle reading, and the rule manufactures a middle value, exactly as the mean need not be an observation. Second, the outlier 15 sits at rank 10, four ranks past the middle pair; the rule never looks at it. Figure F2 draws the bracket over the middle pair and the dashed midpoint at 5.5, beside which the mean $6.0$ has already drifted toward the 15.',
    },
    { kind: 'figure', caption: 'Figure F2 — the even-n rule on D5. The rail brackets ranks 5 and 6 of the ten sorted readings; their average, (5 + 6) ÷ 2 = 5.5, is the dashed orange midpoint on the axis. The 15 stands at rank 10, outside the bracket: however far it travels right, the middle pair — hence the median — cannot hear it.', svg: stat2BFigEvenRule() },
    /* -------------------------------------------------------------- */
    /* 3. robustness                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why Position Beats Arithmetic: Robustness' },
    {
      kind: 'para',
      text: 'The structural reason first. The mean is a vote in which every value casts its full magnitude: change one reading from $x$ to $x + d$ and the mean moves by exactly $\\frac{d}{n}$ — Lesson 2.1\u2019s shift arithmetic, shown live in that lesson\u2019s Figure F4. The median counts ranks instead: moving a reading from 12 to 120 changes no ranks at all (12 is already the largest; so is 120), so the median cannot see the change until it crosses the middle. Formally: as long as an altered observation stays on the same side of the middle position, the median is UNCHANGED — a stability no mean can claim.',
    },
    {
      kind: 'para',
      text: 'Now quantify it on D4, which carries its outlier honestly. With the 12 in place: mean $\\frac{60}{11} \\approx 5.45$, median $5$. Delete the 12: the ten remaining readings sum to $48$, so the mean is $\\frac{48}{10} = 4.8$; sorted, they read $1, 2, 3, 4, 5, 5, 5, 6, 8, 9$, and the even rule gives median $\\frac{5 + 5}{2} = 5$ — unmoved. Read the moves together: the mean fell by $\\frac{60}{11} - 4.8 \\approx 0.65$, the median did not move a tick. The mean moved MORE — and the mechanisms differ: the mean absorbs the outlier\u2019s full excess above the pack, while the median never even notices, because the middle of the ordered list has not changed.',
    },
    {
      kind: 'para',
      text: 'D5\u2019s 15 makes the point from the other side. The mean $6.0$ already includes the 15\u2019s excess of 9 in full; the median $5.5$ is computed from the middle pair alone. Widen the 15 to 150 and the mean climbs to $\\frac{195}{10} = 19.5$, more than three times the median, which stays pinned at 5.5 because ranks 5 and 6 have not moved. One value, moved arbitrarily far, moves the mean arbitrarily far and the median not at all: bounded response against unbounded response is the technical content of the word robust.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Choosing the centre to flatter the story is the fraud to avoid',
      text: 'Robustness is a property to be HONEST about, not a weapon. Income, house-price and hospital-wait data are right-skewed: a few large values drag the mean above the crowd, and the median is the honest centre there — quoting the mean inflates the typical case. Balanced physical data (repeated measurements, symmetric errors) is the mean\u2019s home turf: it uses every digit of information and no reading dominates. The fraud runs both directions — a median hiding a genuine heavy tail, a mean inflating a wage brochure. Name the skew first, then name the centre it justifies.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the mode, ungrouped                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Mode: the Centre by Frequency' },
    {
      kind: 'para',
      text: 'The third centre needs no order and no sum — only a count. It asks the most direct question in statistics: which value occurs most often?',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The mode',
      text: 'A dataset is said to have MODE equal to the observation that occurs with the greatest frequency. Thus, in symbols, the mode is the value $x$ maximizing the frequency count $\\#\\{x_i = x\\}$ over the dataset. A dataset in which every value occurs exactly once has NO mode; a dataset in which two values tie for the greatest frequency is BIMODAL and owns both modes; generally a dataset may be multimodal. The mode is the one centre defined for every kind of data — numerical, ordinal and nominal alike — because counting needs no arithmetic on the values.',
    },
    {
      kind: 'para',
      text: 'On D4 the counts are immediate: the value 5 occurs three times (ranks 5, 6 and 7 of the sorted list) and every other value — 1, 2, 3, 4, 6, 8, 9, 12 — occurs once. The mode of D4 is $5$, with frequency 3. That it agrees with the median here is an accident, not a law: the median prices the middle rank, the mode prices the peak count, and D8 below will show them separating sharply. Note also that the mode sits entirely inside the pack — a lone outlier has frequency 1 and cannot win.',
    },
    {
      kind: 'para',
      text: 'The mode\u2019s deepest right is categorical. Lesson 1.1 sorted variables into numerical, ordinal and nominal, and Lesson 2.1 proved that averaging nominal codes is fraud — recode the same colours and the \u201cmean\u201d changes. But the modal travel mode, the modal shirt size, the modal first language are honest quantities: no sum over names was ever attempted, only a count. That is why the mode survives into every later chapter that touches categorical data, while the mean of such data never appears at all.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two modes are reported, never averaged',
      text: 'The bimodal frame $1, 2, 2, 3, 7, 8, 8, 9$ has two clusters: values 2 and 8 each occur TWICE, every other value once. The modes are 2 AND 8 — a list of two answers, not one. The average $(2 + 8) \\div 2 = 5$ is NOT a mode: it occurs once in the data and no count crowns it. Worse, 5 is precisely the mean of this frame (the sum 40 on $n = 8$) and precisely its median (the average of the 4th and 5th ordered values, 3 and 7) — a number that describes NEITHER cluster, standing in the empty valley between them. When the data is bimodal, no single centre is honest; report the shape.',
    },
    {
      kind: 'para',
      text: 'The bimodal frame deserves the slow read, because it is the counting objection to every single-number summary. Its two clusters (around 2 and around 8) are real populations mixed in one dataset — two shops, two machines, two species. The mean 5 and median 5 are arithmetically flawless and physically meaningless: no observation sits there. The modes 2 and 8 mark the clusters truthfully — the shape-first habit of Lesson 1.3, applied to centres.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the grouped median                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Median of Grouped Data' },
    {
      kind: 'para',
      text: 'Grouped data hides the readings, so no ordered list exists — yet the median survives, because its real engine was never the list: it was the POSITION $\\frac{n}{2}$. What replaces the list is the cumulative-frequency column, the same column that drew Lesson 1.2\u2019s ogive. The recipe has two moves: find WHERE the $\\frac{n}{2}$-th reading lives (the median class), then estimate where inside it the median stands (interpolation).',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Cumulative frequency, median class, interpolation',
      text: 'The CUMULATIVE FREQUENCY $cf$ of a class is the number of observations up to and including that class — the running total of the frequency column. The MEDIAN CLASS of a grouped table with $n$ observations is the first class whose cumulative frequency reaches $\\frac{n}{2}$. INTERPOLATION estimates the median\u2019s position INSIDE that class: the readings are assumed to spread uniformly across the class width, so the median advances in proportion to how much of the $\\frac{n}{2}$ quota the classes before it already met.',
    },
    {
      kind: 'para',
      text: 'D6 is the marks of 40 students in five classes of width 10 — Lesson 2.1\u2019s grouped table, which yielded the mean 30.75, now read for position. Build the cumulative-frequency column by running the frequencies 5, 7, 10, 11, 7 into a running total, giving $5, 12, 22, 33, 40$. The whole median hunt is now a reading exercise on this one table.',
    },
    {
      kind: 'table',
      caption: 'The D6 table with its cumulative-frequency column. The quota is n ÷ 2 = 20; the first class whose cf reaches 20 is 30–40 (cf runs 12 → 22 across it), so 30–40 is the median class.',
      head: ['Class interval', 'Frequency f', 'Cumulative frequency cf'],
      rows: [
        ['10 – 20', '5', '5'],
        ['20 – 30', '7', '12'],
        ['30 – 40', '10', '22 — the median class'],
        ['40 – 50', '11', '33'],
        ['50 – 60', '7', '40 = n'],
        ['Total', 'n = 40', ''],
      ],
    },
    {
      kind: 'para',
      text: 'The class hunt, in exam language. The quota is $\\frac{n}{2} = \\frac{40}{2} = 20$. Walk the cf column: after 10–20 the total is $5 < 20$; after 20–30 it is $12 < 20$; after 30–40 it is $22 \\ge 20$. The first class whose cf reaches 20 is 30–40 — in symbols, $12 < 20 \\le 22$ — so the median class is 30–40, with lower limit $L = 30$, frequency $f = 10$, width $h = 10$, and $cf = 12$ before it. Figure F3 shows the hunt as a picture: the first bar over the dashed line at $n \\div 2 = 20$ is the median class.',
    },
    {
      kind: 'derivation',
      title: 'The grouped median: interpolation from the uniform-spread assumption',
      statement: 'For a grouped table with total frequency $n$, median class with lower limit $L$, frequency $f$, width $h$, and cumulative frequency $cf$ before the median class, show that the median is $m = L + \\frac{\\frac{n}{2} - cf}{f} \\cdot h$.',
      steps: [
        {
          label: 'Locate the needed reading',
          formula: '\\frac{n}{2} - cf',
          explanation: 'The median is the $\\frac{n}{2}$-th reading, and the classes before the median class have supplied $cf$ of them, so the median is reading number $\\frac{n}{2} - cf$ INSIDE the class — for D6, $20 - 12 = 8$.',
        },
        {
          label: 'Assume the readings spread uniformly',
          formula: '\\text{depth} = \\frac{\\frac{n}{2} - cf}{f} \\cdot h',
          explanation: 'The class holds $f$ readings across width $h$; spread evenly, each unit of width carries $\\frac{f}{h}$ readings, so the need of $\\frac{n}{2} - cf$ readings carries the estimate a depth of $\\frac{\\frac{n}{2} - cf}{f} \\cdot h$.',
        },
        {
          label: 'Add the depth to the lower limit',
          formula: 'm = L + \\frac{\\frac{n}{2} - cf}{f} \\cdot h',
          explanation: 'The class starts at $L$, so the median is the lower limit plus the interpolated depth — the grouped analogue of the even rule.',
        },
      ],
      result: 'The grouped median is $m = L + \\frac{\\frac{n}{2} - cf}{f} \\cdot h$: find the median class from the cf column, then interpolate the middle reading inside it at a depth proportional to the unfilled quota $\\frac{n}{2} - cf$.',
    },
    {
      kind: 'para',
      text: 'Witness the formula on D6, where every ingredient is on the table: $L = 30$, $n \\div 2 = 20$, $cf = 12$, $f = 10$, $h = 10$. The quota deficit is $20 - 12 = 8$ readings; the fraction of the class is $\\frac{8}{10}$; the depth is $\\frac{8}{10} \\times 10 = 8$ marks; and the median is $30 + 8 = 38$ — exactly, no rounding anywhere. Contrast the mean of the same table, $\\frac{1480}{40} = 37$ from Lesson 2.1: the centres differ by one mark, and the direction of that difference is itself evidence about the shape, read formally in Lesson 2.3. Figure F3 closes the loop: the dashed quota line enters the highlighted bar, and the interpolation walks 8 marks deep into it.',
    },
    { kind: 'figure', caption: 'Figure F3 — the cumulative-frequency ladder of D6. The bars rise through cf = 5, 12, 22, 33, 40; the dashed line at n ÷ 2 = 20 first crosses the highlighted 30–40 bar (cf runs 12 → 22 across it). Its annotations read off the formula: L = 30 at the base, cf = 12 at entry, f = 10 as the rise, h = 10 as the width — and 30 + ((20 − 12) ÷ 10) × 10 lands at 38.', svg: stat2BFigLadder() },
    /* -------------------------------------------------------------- */
    /* 6. the grouped mode                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Mode of Grouped Data' },
    {
      kind: 'para',
      text: 'The grouped mode begins where the ungrouped one ends: with the most frequent class. The MODAL CLASS of a grouped table is the class with the greatest frequency — for D6 that is 40–50, with $f = 11$ against neighbours 10 and 7. But a class is an interval, not a value, so the grouped mode must answer a finer question: WHERE inside the modal class does the peak of the underlying distribution stand? The answer is a two-neighbour argument, and the derivation is a piece of ratio reasoning worth knowing cold for examinations.',
    },
    {
      kind: 'derivation',
      title: 'The grouped mode: the neighbour-pull ratio',
      statement: 'Let the modal class have lower limit $L$, width $h$, frequency $f_1$, with the preceding class at $f_0$ and the following class at $f_2$. Show that the mode is $M_o = L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\cdot h$.',
      steps: [
        {
          label: 'Name the two pulls',
          formula: 'f_1 - f_0 \\quad \\text{and} \\quad f_1 - f_2',
          explanation: 'Inside the modal class the peak is pulled by BOTH neighbours: the left pull is proportional to the gap $f_1 - f_0$, the right pull to $f_1 - f_2$ — for D6, $1$ and $4$.',
        },
        {
          label: 'Split the width in the ratio of the pulls',
          formula: '(f_1 - f_0) : (f_1 - f_2)',
          explanation: 'The stronger pull drags the peak FURTHER from its own side, so the peak divides the width in the ratio $(f_1 - f_0) : (f_1 - f_2)$ — for D6, $1 : 4$, the bigger share on the weaker left side because the strong right neighbour pulls the peak toward itself.',
        },
        {
          label: 'Convert the share to a depth',
          formula: '\\text{depth} = \\frac{f_1 - f_0}{(f_1 - f_0) + (f_1 - f_2)} \\cdot h = \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\cdot h',
          explanation: 'The left share of a width split in ratio $a : b$ is $\\frac{a}{a + b}$ of the whole, and $a + b = 2f_1 - f_0 - f_2$, the famous denominator — for D6, $5$.',
        },
        {
          label: 'Add the depth to the lower limit',
          formula: 'M_o = L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\cdot h',
          explanation: 'The peak stands at the lower limit plus its depth; even a vanished neighbour ($f_0 = 0$) is handled by the same denominator.',
        },
      ],
      result: 'The grouped mode is $M_o = L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\cdot h$: the peak splits the modal class width in the ratio $(f_1 - f_0) : (f_1 - f_2)$, pulled toward the stronger neighbour.',
    },
    {
      kind: 'para',
      text: 'Witness the formula on D7, the modal geometry of D6\u2019s own table: modal class 40–50 with $f_1 = 11$, left neighbour $f_0 = 10$, right neighbour $f_2 = 7$, width $h = 10$. The denominator is $2 \\times 11 - 10 - 7 = 5$; the numerator is $11 - 10 = 1$; the depth is $\\frac{1}{5} \\times 10 = 2$ marks; and the mode is $40 + 2 = 42$ — exactly. The ratio form says the same in one breath: the peak splits 40–50 in the ratio $1 : 4$. Figure F4 draws the histogram with its neighbouring tops 10, 11, 7 and the dashed mode line landing 2 marks inside the modal bar. The trio of centres on this one table now reads: mean $37$, median $38$, mode $42$ — three instruments, three answers, one shape.',
    },
    { kind: 'figure', caption: 'Figure F4 — the histogram of D6 and the modal-bar geometry. The neighbouring tops read f0 = 10, f1 = 11, f2 = 7, giving the denominator 2 × 11 − 10 − 7 = 5; the amber step marks the pull (11 − 10) ÷ 5 × 10 = 2 from L = 40, and the dashed teal line lands the mode at 42 inside the highlighted 40–50 bar.', svg: stat2BFigModeHist() },
    /* -------------------------------------------------------------- */
    /* 7. the three-measure census                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Choosing the Centre: a Three-Measure Census' },
    {
      kind: 'para',
      text: 'Three centres are now on the bench, each with a documented failure mode and a home ground. The census below is the working rule of the chapter: read the data\u2019s kind and shape FIRST, then quote the centre the evidence justifies. The last row previews Lesson 2.3, which reads the ORDER of the three answers as a measurement of skew.',
    },
    {
      kind: 'table',
      caption: 'The three-measure census. Every row is a verdict with a reason, not a habit.',
      head: ['The data in front of you', 'The honest centre', 'Why it wins'],
      rows: [
        ['Balanced, symmetric numeric data', 'the mean (Lesson 2.1)', 'every value counts equally; the balance property is the right summary'],
        ['Skewed money, income or waiting-time data', 'the median', 'the tail drags the mean; the median holds its position — robustness, quantified on D4 and D5'],
        ['Categorical data, or a “most typical” question', 'the mode', 'names cannot be summed or ranked; only the mode counts, so it is the sole centre a nominal variable owns'],
        ['Bimodal data — two real clusters', 'the two modes, reported', 'the mean and median stand in the empty valley; no single centre is honest (D8)'],
        ['D6\u2019s own marks table', 'the median 38', 'mean 37 < median 38 < mode 42 — the ordered ladder Lesson 2.3 names negative skew'],
      ],
    },
    {
      kind: 'para',
      text: 'The census also explains why examinations love this lesson. A grouped median question is two skills chained — build the cf column, then interpolate — each step checkable, none forgivable if skipped; a grouped mode question is one formula with a denominator that punishes slips; and choice-of-centre questions award marks for exactly the reasoning in the table above. The illustrations run all three at full length.',
    },
    /* -------------------------------------------------------------- */
    /* 8. worked illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Find the median of 2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5, and compare it with the mean',
      steps: [
        'Take: order the data first — sort the eleven readings.',
        'Now, the ordered list reads $1, 2, 3, 4, 5, 5, 5, 6, 8, 9, 12$, and $n = 11$ is odd.',
        'So, the median sits at position $\\frac{n + 1}{2} = \\frac{12}{2} = 6$ of the sorted list.',
        'Read the 6th value: $5$, the middle of the three 5s (ranks 5, 6, 7).',
        'Compare: the mean is $\\frac{60}{11} \\approx 5.45$, dragged above the median by the outlier 12.',
        'Hence median = 5; the outlier moved the mean but not the middle rank.',
      ],
      answer: 'Median = 5 (the 6th of 11 sorted values); mean = 60/11 ≈ 5.45',
    },
    {
      kind: 'example',
      title: 'Find the median of the grouped table: marks of 40 students in classes 10–20 (5), 20–30 (7), 30–40 (10), 40–50 (11), 50–60 (7)',
      steps: [
        'Take: build the cumulative-frequency column first — run the frequencies into a running total.',
        'Now, the cf column reads $5, 12, 22, 33, 40$, and the quota is $\\frac{n}{2} = \\frac{40}{2} = 20$.',
        'Hunt the median class: $12 < 20 \\le 22$, so the first class whose cf reaches 20 is 30–40.',
        'Read its ingredients: $L = 30$, $cf = 12$ (before), $f = 10$, $h = 10$.',
        'So, the median is $m = L + \\frac{\\frac{n}{2} - cf}{f} \\cdot h = 30 + \\frac{20 - 12}{10} \\times 10 = 30 + 8 = 38$.',
        'Hence median = 38, exactly — and the mean of the same table is $\\frac{1480}{40} = 37$.',
      ],
      answer: 'Median = 38 (median class 30–40; interpolation depth 8 marks)',
    },
    {
      kind: 'example',
      title: 'Find the mode of the same table, and state the mean–median–mode trio for the marks of these 40 students',
      steps: [
        'Take: the modal class is the one with the greatest frequency.',
        'Now, the frequencies are $5, 7, 10, 11, 7$, so the modal class is 40–50 with $f_1 = 11$.',
        'Read the neighbours: $f_0 = 10$ (class 30–40) and $f_2 = 7$ (class 50–60).',
        'So, the denominator is $2f_1 - f_0 - f_2 = 22 - 17 = 5$, and the numerator is $f_1 - f_0 = 1$.',
        'Hence the mode is $40 + \\frac{1}{5} \\times 10 = 40 + 2 = 42$ — the peak splits 40–50 in the ratio $1 : 4$.',
        'Compare the trio: mean $\\frac{1480}{40} = 37$, median $38$ (Illustration 2), mode $42$ — three centres, ordered, on one table.',
      ],
      answer: 'Mode = 42; the trio reads mean 37 < median 38 < mode 42',
    },
    {
      kind: 'example',
      title: 'A shop census of shirt sizes 6, 7, 8, 9 recorded frequencies 4, 9, 9, 3. Find the mode(s), and decide whether a single mode exists',
      steps: [
        'Take: the mode is a count — tally the sizes.',
        'Now, sizes 7 and 8 both carry the greatest frequency, 9 — a tie for the top.',
        'So, the data is bimodal: the modes are 7 AND 8, both to be reported.',
        'Check the fraud: $(7 + 8) \\div 2 = 7.5$ occurs once (frequency 1) — no count crowns it, so it is NOT a mode.',
        'Compare: the mean of the coded sizes would stand between the two clusters, describing neither.',
        'Hence report the pair of modes 7 and 8; a single mode does not exist for this census.',
      ],
      answer: 'Bimodal: modes 7 and 8 (each frequency 9); 7.5 is not a mode',
    },
    /* -------------------------------------------------------------- */
    /* 9. exam corner                                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where examinations put the median and the mode',
      text: 'JEE Main treats the grouped median and grouped mode as direct formula applications: know the median-class hunt from the cumulative-frequency column and the mode denominator $2f_1 - f_0 - f_2$ cold — one slip in reading $cf$ (before, not after) is the whole mark lost; the missing-observation median puzzle (an unknown $x$ pinned by a stated median and range) is a JEE regular and appears as Exercise 10. A-Level Statistics Topic 2 asks for medians and modes from grouped tables with interpolation shown; IB Mathematics AI 4.2 expects medians from ogives — Lesson 1.2\u2019s cumulative read drawn as a picture; HKDSE examines the median class explicitly; the digital SAT Problem Solving and Data Analysis set reads medians and modes off dot plots and histograms (Exercises 9 and 11 are the pattern); CUET and BITSAT run speed rounds on the position rules. All exercise items mimicking these formats are labelled exam-style — practice questions written for this lesson, not past-paper quotations.',
    },
    /* -------------------------------------------------------------- */
    /* 10. terms                                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vocabulary of Position and Peak' },
    {
      kind: 'terms',
      items: [
        { term: 'Median', def: 'The middle value of data arranged in order: the $\\frac{n+1}{2}$-th observation for odd $n$, the average of the $\\frac{n}{2}$-th and $\\frac{n}{2}+1$-th for even $n$. A centre priced by position, not by arithmetic.' },
        { term: 'Cumulative frequency', def: 'The running total $cf$ of observations up to and including a class — the column that drew Lesson 1.2\u2019s ogive and locates the median class.' },
        { term: 'Median class', def: 'The first class of a grouped table whose cumulative frequency reaches $\\frac{n}{2}$; it holds the middle reading: $cf \\text{ (before)} < \\frac{n}{2} \\le cf \\text{ (after)}$.' },
        { term: 'Interpolation', def: 'The estimate of the median\u2019s position inside the median class, assuming the readings spread uniformly across the class width: depth $= \\frac{\\frac{n}{2} - cf}{f} \\cdot h$.' },
        { term: 'Uniform spread assumption', def: 'The assumption behind grouped interpolation: a class\u2019s readings are treated as evenly spread along its width, so counts convert to depths proportionally.' },
        { term: 'Mode', def: 'The observation with the greatest frequency; the only centre defined for every data kind, and the only one a nominal variable can own. Data may have one mode, several, or none.' },
        { term: 'Modal class', def: 'The class of a grouped table with the greatest frequency; the grouped mode interpolates the peak inside it from the two neighbouring frequencies.' },
        { term: 'Bimodal', def: 'Owning two modes — two values tying for the greatest frequency, usually marking two real clusters. Both modes are reported; averaging them produces a number that is not a mode.' },
        { term: 'Robustness', def: 'Insensitivity of a centre to extreme observations. The median changes only if a change crosses the middle rank; the mean absorbs every excess in full.' },
        { term: 'Middle pair', def: 'For even $n$, the observations at ranks $\\frac{n}{2}$ and $\\frac{n}{2}+1$; their average is the median, which need not be an observation.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 11. formula cards                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Formula Cards' },
    { kind: 'formula', name: 'Median, ungrouped (odd n)', latex: 'm = x_{\\left(\\frac{n+1}{2}\\right)}', note: 'Order the data first, then read the position. D4: the 6th of 11 sorted values = 5.' },
    { kind: 'formula', name: 'Median, ungrouped (even n)', latex: 'm = \\frac{1}{2}\\left(x_{\\frac{n}{2}} + x_{\\frac{n}{2}+1}\\right)', note: 'Average the middle pair. D5: (5 + 6) ÷ 2 = 5.5 — the median need not be an observation.' },
    { kind: 'formula', name: 'Median, grouped (interpolation)', latex: 'm = L + \\frac{\\frac{n}{2} - cf}{f} \\cdot h', note: 'Median class from the cf column, then interpolate. D6: 30 + ((20 − 12) ÷ 10) × 10 = 38.' },
    { kind: 'formula', name: 'Mode, grouped (interpolation)', latex: 'M_o = L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\cdot h', note: 'Neighbour pull: the peak splits the modal class in ratio (f1 − f0) : (f1 − f2). D7: 40 + (1 ÷ 5) × 10 = 42.' },
    /* -------------------------------------------------------------- */
    /* 12. quiz                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check on the median and the mode',
      items: [
        {
          q: 'What is the median of the readings 2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5 (dataset D4)?',
          options: [
            '5 — the 6th of the 11 sorted values, at position (n + 1) ÷ 2',
            '60/11 ≈ 5.45 — the mean of the eleven readings',
            '5.5 — the average of the two middle readings',
            '6 — the value that follows the three 5s in the sorted list',
            '12 — the largest reading, since the median must exceed most values',
          ],
          answer: 0,
          explain: 'Sorting gives 1, 2, 3, 4, 5, 5, 5, 6, 8, 9, 12 with n = 11 odd, so the median is the (11 + 1)/2 = 6th value: 5. Option 60/11 ≈ 5.45 is the mean — arithmetic, not position; 5.5 would need an even n; 6 is the 8th value, not the 6th; and the largest reading is the extreme the median ignores.',
        },
        {
          q: 'For the ten readings 1, 2, 3, 4, 5, 6, 7, 8, 9, 15 (dataset D5), what is the median?',
          options: [
            '5, the 5th sorted value',
            '6, the 6th sorted value',
            '10, the average of the two extreme values 5 and 15',
            '6.5, the mean of the ten readings\u2019 middle region',
            '5.5, the average of the 5th and 6th sorted values',
          ],
          answer: 4,
          explain: 'With n = 10 even, the median is the average of the 5th and 6th ordered values: (5 + 6)/2 = 5.5. Option 5 stops at one member of the middle pair; 6 takes the other; 10 averages the extremes, the wrong pair; and 6.5 guesses at the mean — which is 6.0, itself shifted by the 15.',
        },
        {
          q: 'The marks of 40 students are grouped 10–20 (5), 20–30 (7), 30–40 (10), 40–50 (11), 50–60 (7). What is the median of the grouped data?',
          options: [
            '30, the lower limit of the median class',
            '35, the class mark of the median class 30–40',
            '38, from 30 + ((20 − 12) ÷ 10) × 10',
            '37, the mean of the same table',
            '40, the upper limit of the median class',
          ],
          answer: 2,
          explain: 'The cf column reads 5, 12, 22, 33, 40 and the quota n/2 = 20 first lands in class 30–40 (12 < 20 ≤ 22), so m = 30 + ((20 − 12)/10) × 10 = 38. Option 30 stops at the class entry, ignoring the 8-mark interpolation; 35 is the class mark — the mean\u2019s assumption, not the median\u2019s position; 37 is the mean 1480/40, a different centre; and 40 takes the depth to the full width instead of the 8/10 fraction.',
        },
        {
          q: 'On the same table, what is the mode of the grouped data?',
          options: [
            '40, the lower limit of the modal class 40–50',
            '45, the class mark of the modal class',
            '11, the greatest frequency in the table',
            '42, from 40 + ((11 − 10) ÷ (2 × 11 − 10 − 7)) × 10',
            '38, the median of the table',
          ],
          answer: 3,
          explain: 'The modal class is 40–50 with f1 = 11, neighbours f0 = 10 and f2 = 7; the denominator 2 × 11 − 10 − 7 = 5 gives mode 40 + (1/5) × 10 = 42. Option 40 quotes the class entry, ignoring the neighbour pull; 45 is the class mark, right only when the neighbours balance; 11 is a frequency, not a mark; and 38 is this table\u2019s median.',
        },
        {
          q: 'The frame 1, 2, 2, 3, 7, 8, 8, 9 has mean 5 and median 5. What is the honest reading of its centre?',
          options: [
            '5, because the mean and the median agree',
            'two modes, 2 and 8 — report both, since each occurs twice and no single centre is honest',
            '5 is also the mode, because (2 + 8) ÷ 2 = 5',
            '2, the mode that comes first in the sorted list',
            '8, the mode on the larger side of the data',
          ],
          answer: 1,
          explain: 'Values 2 and 8 each occur twice, every other value once, so the frame is bimodal and the honest summary names both modes. Option 5 misreads the mean–median agreement as honesty — both stand in the empty valley where no observation lives; (2 + 8)/2 = 5 is not a mode because 5 occurs only once; and picking 2 or 8 alone hides half the data.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 13. exercises                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises on the Median and the Mode',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Find the median of the five readings 7, 3, 9, 5, 11.',
              solution: [
                'Take: order the five readings first — $3, 5, 7, 9, 11$.',
                'Now, $n = 5$ is odd, so the median sits at position $\\frac{5 + 1}{2} = 3$.',
                'Read the 3rd value: it is $7$.',
                'Check: two readings (3, 5) lie below and two (9, 11) above — the split is exact.',
                'Hence median = 7, an actual observation.',
              ],
              answer: 'Median = 7',
            },
            {
              q: 'Find the mode of the six readings 2, 4, 4, 7, 9, 4.',
              solution: [
                'Take: the mode needs only a count of each value — no ordering.',
                'Now, the value 4 occurs three times; 2, 7 and 9 occur once each.',
                'So, the greatest frequency is 3, and it belongs to 4 alone.',
                'Hence mode = 4 (frequency 3).',
              ],
              answer: 'Mode = 4',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the median of the four readings 12, 5, 9, 3.',
              solution: [
                'Take: order the four readings — $3, 5, 9, 12$.',
                'Now, $n = 4$ is even, so the median is the average of ranks $\\frac{4}{2} = 2$ and $3$: the values $5$ and $9$.',
                'So, median $= \\frac{5 + 9}{2} = 7$.',
                'Hence median = 7 — not an observation, exactly as the even rule allows.',
              ],
              answer: 'Median = 7',
            },
            {
              q: 'Find the median of the first nine natural numbers.',
              solution: [
                'Take: the list $1, 2, 3, \\ldots, 9$ is already ordered, with $n = 9$.',
                'Now, the median position is $\\frac{9 + 1}{2} = 5$.',
                'Read the 5th value: it is $5$.',
                'Check: four readings (1 to 4) sit below and four (6 to 9) above — the split is exact.',
                'Hence median = 5.',
              ],
              answer: 'Median = 5',
            },
            {
              q: 'A dataset has $n = 15$ observations. At which position of the ordered list does its median sit?',
              solution: [
                'Take: for odd $n$ the median position is $\\frac{n + 1}{2}$.',
                'Now, with $n = 15$: $\\frac{15 + 1}{2} = 8$.',
                'So, the median is the 8th value of the ordered list.',
                'Check: seven readings lie below it and seven above — exactly half each side.',
                'Hence the median is the 8th value.',
              ],
              answer: 'The median is the 8th value (position (15 + 1)/2 = 8)',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Find the median of the grouped table: classes 5–15 (6 students), 15–25 (8), 25–35 (10), 35–45 (4).',
              solution: [
                'Take: build the cf column — the frequencies $6, 8, 10, 4$ run into $cf = 6, 14, 24, 28$, with $n = 28$.',
                'Now, the quota is $\\frac{n}{2} = 14$, and the cf column shows $6 < 14 \\le 14$: the first class whose cf reaches 14 is 15–25.',
                'Read the ingredients: $L = 15$, $cf = 6$ (before), $f = 8$, $h = 10$.',
                'So, median $= L + \\frac{\\frac{n}{2} - cf}{f} \\cdot h = 15 + \\frac{14 - 6}{8} \\times 10 = 15 + 10 = 25$.',
                'Check on the figure: the dashed quota line at $n \\div 2 = 14$ lands exactly on the top of the highlighted 15–25 bar.',
                'Hence median = 25, exactly.',
              ],
              answer: 'Median = 25 (median class 15–25; depth (14 − 6)/8 × 10 = 10 marks)',
              figures: [
                { caption: 'The cf ladder of Ex6: cf 6, 14, 24, 28, the dashed quota line grazing the top of the highlighted 15–25 bar; interpolation from L = 15, cf = 6, f = 8 lands at 25.', svg: stat2BSolLadder() },
              ],
            },
            {
              q: 'Find the mode of the grouped table: classes 0–10 (6 students), 10–20 (9), 20–30 (7).',
              solution: [
                'Take: the modal class is the one with the greatest frequency — the counts $6, 9, 7$ name 10–20, with $f_1 = 9$.',
                'Now, the neighbours are $f_0 = 6$ and $f_2 = 7$, so the denominator is $2 \\times 9 - 6 - 7 = 5$.',
                'So, the depth is $\\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\cdot h = \\frac{3}{5} \\times 10 = 6$ marks in from $L = 10$.',
                'Check the ratio form: the pull gaps $3 : 2$ split the width 10 as shares 6 and 4 — the left share is 6.',
                'Hence mode $= 10 + 6 = 16$, exactly.',
              ],
              answer: 'Mode = 16 (modal class 10–20; pull (9 − 6)/5 × 10 = 6 marks in from 10)',
              figures: [
                { caption: 'The modal geometry of Ex7: bars 6, 9, 7, the dashed mode line landing 6 marks inside the highlighted 10–20 bar, at 16.', svg: stat2BSolModal() },
              ],
            },
            {
              q: 'For the table of D6 — 40 students in classes 10–20 (5), 20–30 (7), 30–40 (10), 40–50 (11), 50–60 (7) — identify the median class. (No interpolation is asked.)',
              solution: [
                'Take: build the cumulative-frequency column of D6.',
                'Now, the running totals are $5, 12, 22, 33, 40$, and the quota is $\\frac{40}{2} = 20$.',
                'So, walk the column: $5 < 20$, $12 < 20$, $22 \\ge 20$ — the first cf to reach 20 sits at class 30–40.',
                'State the check: $12 < 20 \\le 22$, that is, cf before < quota ≤ cf after.',
                'Hence the median class is 30–40 — the class hunt is the skill this exercise isolates.',
              ],
              answer: 'Median class = 30–40 (cf before = 12 < 20 ≤ 22 = cf after)',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Write the sorted list of D4 — 2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5 — and find the median by the position law alone.',
              solution: [
                'Take: sort the eleven readings — $1, 2, 3, 4, 5, 5, 5, 6, 8, 9, 12$ — and count $n = 11$.',
                'Now, the median position for odd $n$ is $\\frac{11 + 1}{2} = 6$.',
                'So, read the 6th value of the sorted list: $5$, the middle dot of the three 5s in the figure.',
                'Check: five readings lie below it and five above — the split is exact.',
                'Hence the median of D4 is 5, read from a position, never computed from a sum.',
              ],
              answer: 'Median = 5 (the 6th sorted value of 11)',
              figures: [
                { caption: 'The sorted strip of D4 for Ex9: the three 5s stacked with ranks 5, 6, 7 labelled and the rank 6 dot ringed — the median 5 is read, not computed.', svg: stat2BSolStrip() },
              ],
            },
            {
              q: 'Exam-style (JEE pattern): the median of the five observations 5, 7, x, 11, 13 is 9, where $7 \\le x \\le 11$. Find x.',
              solution: [
                'Take: with $7 \\le x \\le 11$, the list $5, 7, x, 11, 13$ is already in increasing order — x sits third.',
                'Now, $n = 5$ is odd, so the median is the 3rd value, and it is given to be 9.',
                'So, the 3rd value of the sorted list is $x$ itself: $x = 9$.',
                'Check the condition: $7 \\le 9 \\le 11$ holds, so the ordering assumption was legitimate — the list sorts to $5, 7, 9, 11, 13$, whose 3rd value is 9.',
                'Hence x = 9; outside $7 \\le x \\le 11$ a fixed reading would occupy the 3rd rank instead.',
              ],
              answer: 'x = 9 (the median pins the 3rd sorted value; 7 ≤ x ≤ 11 makes x that value)',
            },
            {
              q: 'Exam-style (digital SAT pattern): a shop census records shirt sizes 6, 7, 8, 9 with frequencies 4, 9, 9, 3. Find the mode(s), and explain why the average of the tied values is not a mode.',
              solution: [
                'Take: the mode is a count — tally the census: sizes 6, 7, 8, 9 carry 4, 9, 9, 3 shirts.',
                'Now, the greatest frequency 9 occurs twice: sizes 7 AND 8 tie for the top.',
                'So, the census is bimodal — the honest report names both modes, 7 and 8.',
                'Check the fraud: $(7 + 8) \\div 2 = 7.5$ occurs once in the whole census — no count crowns it as a mode.',
                'Compare on the figure: two separate stacks of nine stand at 7 and 8.',
                'Hence report the two modes 7 and 8; no single mode exists.',
              ],
              answer: 'Bimodal: modes 7 and 8 (frequency 9 each); 7.5 is not a mode',
              figures: [
                { caption: 'The shirt-size stacks of Ex11: frequencies 4, 9, 9, 3, the 7- and 8-stacks ringed as the two tied modes.', svg: stat2BSolBimodal() },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Robustness quantified: compute the mean and the median of D4 with the outlier 12 in place, recompute both with the 12 deleted, and state which centre moved more.',
              solution: [
                'Take: with the 12 in place, the mean is $\\frac{60}{11} \\approx 5.45$ and the median is 5 (the 6th of 11 sorted values).',
                'Now, delete the 12: the ten remaining readings sum to 48, so the mean is $\\frac{48}{10} = 4.8$.',
                'So, sort the ten — $1, 2, 3, 4, 5, 5, 5, 6, 8, 9$ — and the even rule gives median $= \\frac{5 + 5}{2} = 5$: unmoved.',
                'Compare the moves: the mean fell by $\\frac{60}{11} - 4.8 \\approx 0.65$; the median fell by $5 - 5 = 0$.',
                'Hence the mean moved more ($0.65$ against $0$): the outlier\u2019s full excess is a drag the median\u2019s rank-counting never feels.',
              ],
              answer: 'Mean moved ≈ 0.65 (60/11 → 4.8); median moved 0 (5 → 5, unmoved) — the mean moved more',
            },
            {
              q: 'Exam-style (ratio argument): show that the mode of D6\u2019s table splits the modal class 40–50 in the ratio 1 : 4, recover the mode 42 from the ratio alone, and explain why the formula\u2019s denominator is $2f_1 - f_0 - f_2$.',
              solution: [
                'Take: name the three frequencies of the modal region — $f_0 = 10$ (class 30–40), $f_1 = 11$ (class 40–50), $f_2 = 7$ (class 50–60).',
                'Now, the pull gaps are $f_1 - f_0 = 1$ on the left and $f_1 - f_2 = 4$ on the right, so the peak splits the width in the ratio $1 : 4$.',
                'So, the left share of the width is $\\frac{1}{1 + 4} \\times 10 = 2$ marks, placing the peak at $40 + 2 = 42$.',
                'Explain the denominator: $2f_1 - f_0 - f_2 = (f_1 - f_0) + (f_1 - f_2) = 1 + 4 = 5$ — exactly the whole of the ratio, which is why the formula reads $M_o = L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\cdot h$.',
                'Verify by the formula: $40 + \\frac{1}{5} \\times 10 = 42$ — the ratio argument and the formula are one statement.',
                'Hence mode = 42, with the split $1 : 4$ witnessed two ways.',
              ],
              answer: 'Mode = 42 (the 1 : 4 split gives depth 2; the denominator 5 is the split\u2019s whole)',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The choice census on D6: the mean is 37, the median 38, the mode 42. Assemble the trio, read the shape it describes, and argue which single measure honestly reports the centre of these marks — or whether none does.',
              solution: [
                'Take: assemble the trio — mean $\\frac{1480}{40} = 37$, median $38$ (the cf ladder), mode $42$ (the neighbour pull).',
                'Now, read the shape: the peak class 40–50 sits right of centre; the thin run $f = 7$ at 50–60 caps the right and the light $f = 5$ at 10–20 opens a longer left run.',
                'So, the ladder $37 < 38 < 42$ is the signature Lesson 2.3 names for a left-running tail — the low marks drag the mean down while the crowded high classes hold the mode up.',
                'Argue the verdict: marks are money-like, skewed data quoted for a typical student — the census of this lesson hands it to the median.',
                'Check the alternatives: the mean 37 is the dragged instrument; the mode 42 names the crowd, not the balance.',
                'Hence the honest single centre is the median 38, with the ladder 37 < 38 < 42 reported as the shape\u2019s testimony.',
              ],
              answer: 'Median = 38 — the honest centre for skewed marks-like data; the ladder mean 37 < median 38 < mode 42 is reported as the shape',
            },
            {
              q: 'Two essays. (i) Prove the grouped-median formula $m = L + \\frac{\\frac{n}{2} - cf}{f} \\cdot h$ from the uniform-spread assumption, and witness it on D6. (ii) On the frame 1, 2, 2, 3, 7, 8, 8, 9, compute the mean, median and modes, and argue what an honest summary must look like.',
              solution: [
                'Take (i): the median class holds $f$ readings assumed spread evenly across the width $h$, so the class carries $\\frac{f}{h}$ readings per unit of width.',
                'Now, the classes before the median class have already supplied $cf$ readings, so the median is reading number $\\frac{n}{2} - cf$ inside the class.',
                'So, depth = readings needed ÷ readings per unit $= \\frac{\\frac{n}{2} - cf}{f} \\cdot h$, and $m = L + \\text{depth}$.',
                'Witness on D6: $m = 30 + \\frac{20 - 12}{10} \\times 10 = 30 + 8 = 38$ — exactly the cf-ladder answer.',
                'Take (ii): the frame sums to 40 on $n = 8$, so the mean is $\\frac{40}{8} = 5$; the even rule gives median $= \\frac{3 + 7}{2} = 5$; and the counts 2, 2 and 8, 8 give modes $2$ AND $8$.',
                'Now, the modes mark two real clusters; the agreeing mean and median stand at 5, a value occurring only once, in the empty valley.',
                'So, every single-number summary is arithmetically correct and physically false: no observation lives at 5.',
                'Hence the honest summary reports the shape — modes $\\{2, 8\\}$ — and the formula stands proved.',
              ],
              answer: 'm = L + ((n/2 − cf)/f) · h, witnessed at 38 on D6; the bimodal frame is honestly read as modes {2, 8} — its mean and median 5 stand in the empty valley',
            },
          ],
        },
      ],
    },
  ],
}

