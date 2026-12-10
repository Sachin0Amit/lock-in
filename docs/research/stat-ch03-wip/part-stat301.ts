import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — copied verbatim     */
/* from the part-stat201.ts exemplar, renamed c31 / f31)               */
/* ------------------------------------------------------------------ */
const c31 = {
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
const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* stat3A SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, never a hyphen before a digit)              */
/* ------------------------------------------------------------------ */
const stat3AR = (v: number): number => Math.round(v * 10) / 10

const stat3ATxt = (
  x: number, y: number, s: string,
  size = 13, color = c31.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${stat3AR(x)}" y="${stat3AR(y)}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat3ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c31.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${stat3AR(x1)}" y1="${stat3AR(y1)}" x2="${stat3AR(x2)}" y2="${stat3AR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat3ADot = (x: number, y: number, color = c31.ink, r = 4): string =>
  `<circle cx="${stat3AR(x)}" cy="${stat3AR(y)}" r="${r}" fill="${color}"/>`

const stat3ARing = (x: number, y: number, color = c31.green, r = 10): string =>
  `<circle cx="${stat3AR(x)}" cy="${stat3AR(y)}" r="${r}" fill="${c31.panel}" stroke="${color}" stroke-width="2"/>`

const stat3ABar = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8, opacity = 1,
): string =>
  `<rect x="${stat3AR(x)}" y="${stat3AR(y)}" width="${stat3AR(w)}" height="${stat3AR(h)}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat3AHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${stat3AR(x)},${stat3AR(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat3AArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c31.orange, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat3ALine(x1, y1, x2, y2, color, w, dash) + stat3AHead(x2, y2, a, color, 8.5)
}

const stat3ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE PINNED DATASETS — every number computed in the engine first     */
/* ------------------------------------------------------------------ */
/* D1 — quiz marks of 10 students (the clean frame) */
const D1 = [4, 6, 7, 9, 10, 12, 13, 15, 18, 24]
/* D2 — the outlier frame */
const D2 = [5, 7, 8, 8, 9, 10, 11, 12, 14, 30]
/* D3 — the odd-n hand frame */
const D3 = [2, 3, 5, 7, 8, 10, 12]
/* G1 — the chapter's shared grouped frame */
const G1_CLASSES = ['10–20', '20–30', '30–40', '40–50', '50–60']
const G1_F = [6, 8, 10, 12, 4]
const G1_CF = [6, 14, 24, 36, 40]

/* ------------------------------------------------------------------ */
/* F1 — the cumulative-frequency ogive of G1 with the three dashed     */
/* read-off lines at N/4 = 10, N/2 = 20, 3N/4 = 30 landing on 25/36/45 */
/* ------------------------------------------------------------------ */
const stat3AOgiveFig = (): string => {
  const W = 720, H = 420
  const X = (v: number): number => 70 + 11.8 * (v - 10)
  const Y = (c: number): number => 360 - 7.5 * c
  const p: string[] = []
  p.push(stat3ATxt(360, 24, 'the ogive of G1: three dashed read-offs land on 25, 36 and 45', 13, c31.ink, 'middle', '700'))
  // axes
  p.push(stat3ALine(60, 360, 680, 360, c31.green, 2.5))
  p.push(stat3ALine(70, 370, 70, 50, c31.green, 2.5))
  // cf gridline ticks on the y-axis
  for (const c of [0, 10, 20, 30, 40]) p.push(stat3ATxt(58, Y(c) + 4, String(c), 11.5, c31.teal, 'end', '600'))
  p.push(stat3ATxt(30, 30, 'cf', 12.5, c31.tealInk, 'start', '700'))
  p.push(stat3ATxt(670, 340, 'marks', 12, c31.tealInk, 'start', '600'))
  // the ogive polyline through (10,0) and the five cf points
  const pts: Array<[number, number]> = [[10, 0], [20, 6], [30, 14], [40, 24], [50, 36], [60, 40]]
  p.push(`<polyline points="${pts.map(([v, c]) => `${stat3AR(X(v!))},${stat3AR(Y(c!))}`).join(' ')}" fill="none" stroke="${c31.tealInk}" stroke-width="3"/>`)
  // the five cf dots + cf labels
  const cfs: Array<[number, number, string]> = [[20, 6, '6'], [30, 14, '14'], [40, 24, '24'], [50, 36, '36'], [60, 40, '40']]
  for (const [v, c, lab] of cfs) {
    p.push(stat3ADot(X(v!), Y(c!), c31.tealInk, 4.5))
    p.push(stat3ATxt(X(v!), Y(c!) - 12, lab, 12, c31.tealInk, 'middle', '700'))
  }
  // the three dashed read-offs (horizontal at cf, vertical down to the mark)
  const reads: Array<[number, number, string, number]> = [[10, 25, 'Q1 = 25', 4], [20, 36, 'Q2 = 36', 8], [30, 45, 'Q3 = 45', 12]]
  for (const [c, v, lab, dy] of reads) {
    p.push(stat3ALine(70, Y(c), X(v), Y(c), c31.orange, 2, '6 4'))
    p.push(stat3ALine(X(v), Y(c), X(v), 360, c31.orange, 2, '6 4'))
    p.push(stat3ADot(X(v), Y(c), c31.orange, 5))
    p.push(stat3ATxt(X(v), 384, lab, 12.5, c31.orange, 'middle', '700'))
    void dy
  }
  // the level labels on the left of each horizontal read-off
  p.push(stat3ATxt(78, Y(10) - 7, 'N/4 = 10', 11.5, c31.amber, 'start', '700'))
  p.push(stat3ATxt(78, Y(20) - 7, 'N/2 = 20', 11.5, c31.amber, 'start', '700'))
  p.push(stat3ATxt(78, Y(30) - 7, '3N/4 = 30', 11.5, c31.amber, 'start', '700'))
  // x ticks
  for (const v of [10, 20, 30, 40, 50, 60]) p.push(stat3ATxt(X(v), 384, String(v), 11.5, c31.teal, 'middle', '600'))
  p.push(stat3ATxt(360, 410, 'N/4 = 10, N/2 = 20, 3N/4 = 30 land on 25, 36, 45 — the quartiles of G1', 12, c31.teal, 'middle', '600'))
  return stat3ASvg(W, H, 'Cumulative-frequency ogive of grouped frame G1: the curve climbs through cf 6, 14, 24, 36 and 40, and three dashed orange read-off lines at N/4 = 10, N/2 = 20 and 3N/4 = 30 land on the marks 25, 36 and 45, the quartiles of G1', p)
}

/* ------------------------------------------------------------------ */
/* F2 — the box plot of D1 drawn to scale: whiskers 4–24, box          */
/* 6.75–15.75, median 11, range bracket 20 over IQR bracket 9          */
/* ------------------------------------------------------------------ */
const stat3ABoxD1Fig = (): string => {
  const W = 760, H = 300
  const X = (v: number): number => 60 + 22 * v
  const p: string[] = []
  p.push(stat3ATxt(380, 26, 'the box plot of D1: whiskers 4–24, box 6.75–15.75, median 11', 13, c31.ink, 'middle', '700'))
  p.push(stat3ALine(50, 150, 730, 150, c31.green, 2.5))
  // range bracket above
  p.push(stat3ALine(X(4), 84, X(24), 84, c31.amber, 2))
  p.push(stat3ALine(X(4), 78, X(4), 90, c31.amber, 2))
  p.push(stat3ALine(X(24), 78, X(24), 90, c31.amber, 2))
  p.push(stat3ATxt((X(4) + X(24)) / 2, 72, 'range = 24 − 4 = 20', 12.5, c31.amber, 'middle', '700'))
  // whiskers + caps
  p.push(stat3ALine(X(4), 150, X(6.75), 150, c31.green, 2.5))
  p.push(stat3ALine(X(15.75), 150, X(24), 150, c31.green, 2.5))
  p.push(stat3ALine(X(4), 140, X(4), 160, c31.green, 2.5))
  p.push(stat3ALine(X(24), 140, X(24), 160, c31.green, 2.5))
  // the box + median
  p.push(stat3ABar(X(6.75), 122, X(15.75) - X(6.75), 56, c31.panel, c31.green, 2))
  p.push(stat3ALine(X(11), 122, X(11), 178, c31.orange, 3))
  // value labels
  p.push(stat3ATxt(X(4), 200, '4', 12, c31.teal, 'middle', '600'))
  p.push(stat3ATxt(X(0), 200, '0', 12, c31.teal, 'middle', '600'))
  p.push(stat3ATxt(X(30), 200, '30', 12, c31.teal, 'middle', '600'))
  p.push(stat3ATxt(X(6.75), 200, 'Q1 6.75', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ATxt(X(11), 200, 'median 11', 12, c31.orange, 'middle', '700'))
  p.push(stat3ATxt(X(15.75), 200, 'Q3 15.75', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ATxt(X(24), 200, '24', 12, c31.teal, 'middle', '600'))
  // IQR bracket below
  p.push(stat3ALine(X(6.75), 232, X(15.75), 232, c31.tealInk, 2))
  p.push(stat3ALine(X(6.75), 226, X(6.75), 238, c31.tealInk, 2))
  p.push(stat3ALine(X(15.75), 226, X(15.75), 238, c31.tealInk, 2))
  p.push(stat3ATxt((X(6.75) + X(15.75)) / 2, 258, 'IQR = 15.75 − 6.75 = 9', 12.5, c31.tealInk, 'middle', '700'))
  return stat3ASvg(W, H, 'Box plot of clean frame D1 on a scale from 0 to 30: whiskers run from 4 to 24, the box spans the quartiles 6.75 to 15.75 with the median line at 11, and brackets show the range 20 over the IQR 9', p)
}

/* ------------------------------------------------------------------ */
/* F3 — the box plot of D2 WITH the fence line at 19.625 and the       */
/* outlier dot at 30; mean 11.4 vs median 9.5                          */
/* ------------------------------------------------------------------ */
const stat3ABoxD2Fig = (): string => {
  const W = 780, H = 330
  const X = (v: number): number => 50 + 20 * v
  const p: string[] = []
  p.push(stat3ATxt(390, 26, 'the box plot of D2 with the 1.5·IQR fence', 13, c31.ink, 'middle', '700'))
  p.push(stat3ALine(40, 170, 720, 170, c31.green, 2.5))
  // whiskers + caps (upper whisker stops at 14; the 30 rides alone)
  p.push(stat3ALine(X(5), 170, X(7.75), 170, c31.green, 2.5))
  p.push(stat3ALine(X(12.5), 170, X(14), 170, c31.green, 2.5))
  p.push(stat3ALine(X(5), 160, X(5), 180, c31.green, 2.5))
  p.push(stat3ALine(X(14), 160, X(14), 180, c31.green, 2.5))
  // the box + median
  p.push(stat3ABar(X(7.75), 142, X(12.5) - X(7.75), 56, c31.panel2, c31.orange, 2))
  p.push(stat3ALine(X(9.5), 142, X(9.5), 198, c31.tealInk, 3))
  p.push(stat3ALine(X(9.5), 142, X(9.5), 112, c31.tealInk, 1.6, '4 4'))
  p.push(stat3ATxt(X(9.5), 100, 'median 9.5', 12, c31.tealInk, 'middle', '700'))
  // the fence
  p.push(stat3ALine(X(19.625), 100, X(19.625), 250, c31.orange, 2.5, '6 5'))
  p.push(stat3ATxt(X(19.625), 88, 'upper fence 19.625', 12, c31.orange, 'middle', '700'))
  // the outlier
  p.push(stat3ADot(X(30), 170, c31.orange, 6.5))
  p.push(stat3ATxt(X(30), 140, 'outlier 30', 12, c31.orange, 'middle', '700'))
  // the mean leans toward the outlier
  p.push(stat3ALine(X(11.4), 170, X(11.4), 228, c31.amber, 1.6, '3 3'))
  p.push(stat3ARing(X(11.4), 240, c31.amber, 9))
  p.push(stat3ATxt(X(11.4), 272, 'mean 11.4', 12, c31.amber, 'middle', '700'))
  // value labels
  p.push(stat3ATxt(X(5), 204, '5', 12, c31.teal, 'middle', '600'))
  p.push(stat3ATxt(X(7.75), 204, 'Q1 7.75', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ATxt(X(12.5), 204, '12.5', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ATxt(X(14), 204, '14', 12, c31.teal, 'middle', '600'))
  p.push(stat3ATxt(390, 312, 'the whisker stops at 14; the 30 rides beyond 19.625 — the mean leans to 11.4, the median holds 9.5', 12, c31.teal, 'middle', '600'))
  return stat3ASvg(W, H, 'Box plot of outlier frame D2 on a scale from 0 to 33: box from 7.75 to 12.5 with median 9.5, upper whisker stopped at 14 by the dashed fence at 19.625, the 30 riding alone as an orange dot, and a mean marker at 11.4 leaning toward the outlier', p)
}

/* ------------------------------------------------------------------ */
/* F4 — the two-box comparison D1 vs D2 on one scale                   */
/* ------------------------------------------------------------------ */
const stat3ACompareFig = (): string => {
  const W = 780, H = 360
  const X = (v: number): number => 50 + 20 * v
  const p: string[] = []
  p.push(stat3ATxt(390, 26, 'D1 against D2: two boxes on one scale', 13, c31.ink, 'middle', '700'))
  // D1 row
  p.push(stat3ATxt(60, 74, 'D1 — the clean frame (IQR 9)', 12.5, c31.ink, 'start', '700'))
  p.push(stat3ALine(50, 120, 730, 120, c31.green, 2.2))
  p.push(stat3ALine(X(4), 120, X(6.75), 120, c31.green, 2.2))
  p.push(stat3ALine(X(15.75), 120, X(24), 120, c31.green, 2.2))
  p.push(stat3ALine(X(4), 112, X(4), 128, c31.green, 2.2))
  p.push(stat3ALine(X(24), 112, X(24), 128, c31.green, 2.2))
  p.push(stat3ABar(X(6.75), 92, X(15.75) - X(6.75), 56, c31.panel, c31.green, 2))
  p.push(stat3ALine(X(11), 92, X(11), 148, c31.tealInk, 3))
  p.push(stat3ATxt(X(4), 170, '4', 12, c31.teal, 'middle', '600'))
  p.push(stat3ATxt(X(6.75), 170, '6.75', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ATxt(X(11), 170, '11', 12, c31.orange, 'middle', '700'))
  p.push(stat3ATxt(X(15.75), 170, '15.75', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ATxt(X(24), 170, '24', 12, c31.teal, 'middle', '600'))
  p.push(stat3ATxt(700, 104, 'IQR = 9', 12, c31.green, 'middle', '700'))
  // D2 row
  p.push(stat3ATxt(60, 214, 'D2 — the outlier frame (IQR 4.75)', 12.5, c31.ink, 'start', '700'))
  p.push(stat3ALine(50, 260, 730, 260, c31.green, 2.2))
  p.push(stat3ALine(X(5), 260, X(7.75), 260, c31.green, 2.2))
  p.push(stat3ALine(X(12.5), 260, X(14), 260, c31.green, 2.2))
  p.push(stat3ALine(X(5), 252, X(5), 268, c31.green, 2.2))
  p.push(stat3ALine(X(14), 252, X(14), 268, c31.green, 2.2))
  p.push(stat3ABar(X(7.75), 232, X(12.5) - X(7.75), 56, c31.panel2, c31.orange, 2))
  p.push(stat3ALine(X(9.5), 232, X(9.5), 288, c31.tealInk, 3))
  p.push(stat3ALine(X(19.625), 220, X(19.625), 300, c31.amber, 2, '6 5'))
  p.push(stat3ATxt(X(19.625), 208, 'fence 19.625', 12, c31.amber, 'middle', '700'))
  p.push(stat3ADot(X(30), 260, c31.orange, 6.5))
  p.push(stat3ATxt(X(30), 232, 'outlier 30', 12, c31.orange, 'middle', '700'))
  p.push(stat3ATxt(X(5), 310, '5', 12, c31.teal, 'middle', '600'))
  p.push(stat3ATxt(X(7.75), 310, '7.75', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ATxt(X(9.5), 310, '9.5', 12, c31.orange, 'middle', '700'))
  p.push(stat3ATxt(X(12.5), 310, '12.5', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ATxt(X(14), 310, '14', 12, c31.teal, 'middle', '600'))
  p.push(stat3ATxt(X(30), 310, '30', 12, c31.orange, 'middle', '700'))
  p.push(stat3ATxt(700, 276, 'IQR = 4.75', 12, c31.green, 'middle', '700'))
  p.push(stat3ATxt(390, 344, 'one clean box, one squeezed box with a flag — the middle half tells the truer spread story', 12, c31.teal, 'middle', '600'))
  return stat3ASvg(W, H, 'Two-box comparison of D1 and D2 on one shared scale: the clean D1 box spans 6.75 to 15.75 with whiskers 4 to 24, while the D2 box is squeezed to 7.75 through 12.5 with the dashed fence at 19.625 and the outlier dot at 30', p)
}

/* ------------------------------------------------------------------ */
/* S1 (Ex6) — the interpolation strip: the 2.75th and 8.25th positions */
/* ------------------------------------------------------------------ */
const stat3AInterpFig = (): string => {
  const W = 680, H = 240
  const p: string[] = []
  p.push(stat3ATxt(340, 24, 'linear interpolation: land between the neighbours', 12.5, c31.ink, 'middle', '700'))
  // strip 1 — Q1 between the 2nd (6) and 3rd (7)
  p.push(stat3ALine(80, 90, 600, 90, c31.green, 2.2))
  p.push(stat3ALine(240, 82, 240, 98, c31.tealInk, 2.2))
  p.push(stat3ALine(420, 82, 420, 98, c31.tealInk, 2.2))
  p.push(stat3ATxt(240, 66, '2nd: 6', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ATxt(420, 66, '3rd: 7', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ARing(315, 90, c31.orange, 10))
  p.push(stat3ATxt(315, 66, 'Q1 = 6.75', 12.5, c31.orange, 'middle', '700'))
  p.push(stat3ATxt(315, 126, '6 + 0.75 × (7 − 6)', 12, c31.amber, 'middle', '600'))
  // strip 2 — Q3 between the 8th (15) and 9th (18)
  p.push(stat3ALine(80, 190, 600, 190, c31.green, 2.2))
  p.push(stat3ALine(240, 182, 240, 198, c31.tealInk, 2.2))
  p.push(stat3ALine(420, 182, 420, 198, c31.tealInk, 2.2))
  p.push(stat3ATxt(225, 166, '8th: 15', 12, c31.tealInk, 'end', '700'))
  p.push(stat3ATxt(400, 166, '9th: 18', 12, c31.tealInk, 'start', '700'))
  p.push(stat3ARing(285, 190, c31.orange, 10))
  p.push(stat3ATxt(285, 166, 'Q3 = 15.75', 12.5, c31.orange, 'middle', '700'))
  p.push(stat3ATxt(285, 226, '15 + 0.25 × (18 − 15)', 12, c31.amber, 'middle', '600'))
  return stat3ASvg(W, H, 'Interpolation strip for exercise 6: the 2.75th position lands at 6.75 three quarters of the way from the 2nd value 6 to the 3rd value 7, and the 8.25th lands at 15.75 a quarter of the way from 15 to 18', p)
}

/* ------------------------------------------------------------------ */
/* S2 (Ex7) — the D2 fence verdict strip                               */
/* ------------------------------------------------------------------ */
const stat3AFenceVerdictFig = (): string => {
  const W = 740, H = 250
  const X = (v: number): number => 40 + 16 * v
  const p: string[] = []
  p.push(stat3ATxt(370, 24, 'Ex7: the five-number receipt and the fence verdict', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3ALine(40, 150, 700, 150, c31.green, 2.2))
  p.push(stat3ALine(X(5), 150, X(7.75), 150, c31.green, 2.2))
  p.push(stat3ALine(X(12.5), 150, X(14), 150, c31.green, 2.2))
  p.push(stat3ALine(X(5), 142, X(5), 158, c31.green, 2.2))
  p.push(stat3ALine(X(14), 142, X(14), 158, c31.green, 2.2))
  p.push(stat3ABar(X(7.75), 122, X(12.5) - X(7.75), 56, c31.panel2, c31.orange, 2))
  p.push(stat3ALine(X(9.5), 122, X(9.5), 178, c31.tealInk, 3))
  p.push(stat3ALine(X(9.5), 122, X(9.5), 92, c31.tealInk, 1.6, '4 4'))
  p.push(stat3ATxt(X(9.5), 80, 'median 9.5', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ALine(X(19.625), 70, X(19.625), 200, c31.orange, 2.2, '6 5'))
  p.push(stat3ATxt(X(19.625), 60, 'fence 19.625', 12, c31.orange, 'middle', '700'))
  p.push(stat3ADot(X(30), 150, c31.orange, 6.5))
  p.push(stat3ATxt(X(30), 110, 'outlier 30', 12, c31.orange, 'middle', '700'))
  p.push(stat3ATxt(X(5), 176, '5', 12, c31.teal, 'middle', '600'))
  p.push(stat3ATxt(X(7.75), 176, 'Q1 7.75', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ATxt(X(12.5), 176, '12.5', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ATxt(X(14) + 4, 176, '14', 12, c31.teal, 'middle', '600'))
  p.push(stat3ALine(X(11.4), 150, X(11.4), 206, c31.amber, 1.6, '3 3'))
  p.push(stat3ARing(X(11.4), 215, c31.amber, 9))
  p.push(stat3ATxt(X(11.4), 240, 'mean 11.4', 12, c31.amber, 'middle', '700'))
  return stat3ASvg(W, H, 'Fence verdict strip for exercise 7: the D2 box from 7.75 to 12.5 with median 9.5, whiskers stopping at 5 and 14, the dashed fence at 19.625, the outlier dot at 30 beyond it, and the mean ring at 11.4', p)
}

/* ------------------------------------------------------------------ */
/* S3 (Ex8) — the mini ogive read-off: 10, 20, 30 land on 30, 45, 55   */
/* ------------------------------------------------------------------ */
const stat3ACfLadderFig = (): string => {
  const W = 680, H = 300
  const X = (v: number): number => 80 + 6.4 * (v - 20)
  const Y = (c: number): number => 260 - 5.5 * c
  const p: string[] = []
  p.push(stat3ATxt(340, 24, 'Ex8: the ogive read-off', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3ALine(70, 260, 500, 260, c31.green, 2.2))
  p.push(stat3ALine(80, 270, 80, 30, c31.green, 2.2))
  for (const c of [0, 10, 20, 30, 40]) p.push(stat3ATxt(64, Y(c) + 4, String(c), 11.5, c31.teal, 'end', '600'))
  p.push(stat3ATxt(36, 80, 'cf', 12.5, c31.tealInk, 'start', '700'))
  const pts: Array<[number, number]> = [[20, 5], [40, 15], [60, 35], [80, 40]]
  p.push(`<polyline points="${pts.map(([v, c]) => `${stat3AR(X(v!))},${stat3AR(Y(c!))}`).join(' ')}" fill="none" stroke="${c31.tealInk}" stroke-width="3"/>`)
  const cfs: Array<[number, number, string, number]> = [[20, 5, '5', 218], [40, 15, '15', 163], [60, 35, '35', 53], [80, 40, '40', 30]]
  for (const [v, c, lab, ly] of cfs) {
    p.push(stat3ADot(X(v!), Y(c!), c31.tealInk, 4.5))
    p.push(stat3ATxt(X(v!), ly, lab, 12, c31.tealInk, 'middle', '700'))
  }
  const reads: Array<[number, number, string]> = [[10, 30, 'Q1 = 30'], [20, 45, 'Q2 = 45'], [30, 55, 'Q3 = 55']]
  for (const [c, v, lab] of reads) {
    p.push(stat3ALine(80, Y(c), X(v), Y(c), c31.orange, 2, '6 4'))
    p.push(stat3ALine(X(v), Y(c), X(v), 260, c31.orange, 2, '6 4'))
    p.push(stat3ADot(X(v), Y(c), c31.orange, 5))
    p.push(stat3ATxt(X(v), 284, lab, 12, c31.orange, 'middle', '700'))
  }
  for (const v of [20, 40, 60, 80]) p.push(stat3ATxt(X(v), 252, String(v), 11.5, c31.teal, 'middle', '600'))
  return stat3ASvg(W, H, 'Mini ogive for exercise 8: the curve climbs through cf 5, 15, 35 and 40 at the boundaries 20, 40, 60 and 80, and the dashed read-offs at 10, 20 and 30 land on the marks 30, 45 and 55', p)
}

/* ------------------------------------------------------------------ */
/* S4 (Ex12) — the two-box mini comparison on one scale                */
/* ------------------------------------------------------------------ */
const stat3ATwoBoxMiniFig = (): string => {
  const W = 680, H = 272
  const X = (v: number): number => 50 + 17 * v
  const p: string[] = []
  p.push(stat3ATxt(340, 24, 'Ex12: D1 and D2 on one scale', 12.5, c31.ink, 'middle', '700'))
  // D1 row
  p.push(stat3ATxt(60, 84, 'D1', 12.5, c31.ink, 'start', '700'))
  p.push(stat3ALine(50, 80, 600, 80, c31.green, 2.2))
  p.push(stat3ALine(X(4), 80, X(6.75), 80, c31.green, 2.2))
  p.push(stat3ALine(X(15.75), 80, X(24), 80, c31.green, 2.2))
  p.push(stat3ALine(X(4), 73, X(4), 87, c31.green, 2.2))
  p.push(stat3ALine(X(24), 73, X(24), 87, c31.green, 2.2))
  p.push(stat3ABar(X(6.75), 54, X(15.75) - X(6.75), 52, c31.panel, c31.green, 2))
  p.push(stat3ALine(X(11), 54, X(11), 106, c31.tealInk, 3))
  p.push(stat3ATxt(470, 80, 'IQR = 9', 12, c31.green, 'middle', '700'))
  p.push(stat3ATxt(X(4), 124, '4', 12, c31.teal, 'middle', '600'))
  p.push(stat3ATxt(X(6.75), 124, '6.75', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ATxt(X(11), 124, '11', 12, c31.orange, 'middle', '700'))
  p.push(stat3ATxt(X(15.75), 124, '15.75', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3ATxt(X(24), 124, '24', 12, c31.teal, 'middle', '600'))
  // D2 row
  p.push(stat3ATxt(60, 194, 'D2', 12.5, c31.ink, 'start', '700'))
  p.push(stat3ALine(50, 190, 600, 190, c31.green, 2.2))
  p.push(stat3ALine(X(5), 190, X(7.75), 190, c31.green, 2.2))
  p.push(stat3ALine(X(12.5), 190, X(14), 190, c31.green, 2.2))
  p.push(stat3ALine(X(5), 183, X(5), 197, c31.green, 2.2))
  p.push(stat3ALine(X(14), 183, X(14), 197, c31.green, 2.2))
  p.push(stat3ABar(X(7.75), 164, X(12.5) - X(7.75), 52, c31.panel2, c31.orange, 2))
  p.push(stat3ALine(X(9.5), 164, X(9.5), 216, c31.tealInk, 3))
  p.push(stat3ALine(X(19.625), 150, X(19.625), 230, c31.amber, 2, '6 5'))
  p.push(stat3ATxt(398, 154, 'fence 19.625', 12, c31.amber, 'start', '700'))
  p.push(stat3ADot(X(30), 190, c31.orange, 6))
  p.push(stat3ATxt(X(30), 162, '30', 12, c31.orange, 'middle', '700'))
  p.push(stat3ATxt(470, 176, 'IQR = 4.75', 12, c31.green, 'middle', '700'))
  p.push(stat3ATxt(X(5), 234, '5', 12, c31.teal, 'middle', '600'))
  p.push(stat3ATxt(X(7.75), 234, '7.75', 12, c31.tealInk, 'end', '700'))
  p.push(stat3ATxt(X(9.5), 234, '9.5', 12, c31.orange, 'middle', '700'))
  p.push(stat3ATxt(272, 234, '12.5', 12, c31.tealInk, 'end', '700'))
  p.push(stat3ATxt(X(14), 234, '14', 12, c31.teal, 'middle', '600'))
  p.push(stat3ATxt(X(30), 234, '30', 12, c31.orange, 'middle', '700'))
  p.push(stat3ATxt(340, 260, 'range says D2 (25 vs 20); IQR says D1 (9 vs 4.75)', 12, c31.teal, 'middle', '600'))
  return stat3ASvg(W, H, 'Two-box mini comparison for exercise 12: the wider clean D1 box 6.75 to 15.75 with IQR 9 above the squeezed D2 box 7.75 to 12.5 with IQR 4.75, fence at 19.625 and outlier dot at 30', p)
}

/* ================================================================== */
/* LESSON 3.1 — Range, Quartiles and Box Plots                          */
/* ================================================================== */
export const lessonStat301: Lesson = {
  id: 'stat-range-quartiles-and-box-plots',
  number: '3.1',
  title: 'Range, Quartiles and Box Plots',
  concepts: [
    'range',
    'quartile',
    'interquartile range',
    'quartile deviation',
    'five-number summary',
    'box plot',
    'outlier fence',
    'cumulative frequency ogive',
  ],
  objectives: [
    'Compute the range, name the two values that own it, and state why one outlier can inflate it',
    'Locate quartiles by the (n+1) convention with linear interpolation and derive the IQR and quartile deviation',
    'Compute grouped quartiles from the cumulative-frequency ladder and read them off an ogive',
    'Assemble the five-number summary, draw and read a box plot, and judge skew from the median seat',
    'Apply the 1.5·IQR fence law to flag outliers and explain why the IQR resists what the range forgives',
  ],
  prerequisites: ['stat-median-and-mode', 'stat-frequency-distributions-and-their-graphs'],
  sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'One Number Can Carry a Lie: Pricing the Spread' },
    {
      kind: 'para',
      text: 'Chapter 2 taught the centre. The mean priced a batch of data in one number, the median located its middle citizen, the mode named its busiest address — and every one of those instruments collapsed a whole distribution into a single point on the number line. The collapse is useful, and it is also dangerous, because one number can carry a lie. Two classes can both average 62 on the same test; one class may hold every student between 58 and 66 while the other scatters from 21 to 98. The centre is identical; the experience of living inside those two distributions is not. Averages answer how much; they are silent about how widely.',
    },
    {
      kind: 'para',
      text: 'So this chapter prices the other half of the story: the spread. Lesson 3.1 opens the account with the cheapest instruments — the range, which needs only the two extremes, and the quartiles, which carve the sorted data into quarters and price the middle half honestly. Lesson 3.2 will refine the spread into the mean deviation, Lesson 3.3 into the variance and standard deviation, and Lesson 3.4 into the coefficient of variation. Everything those lessons build stands on the vocabulary assembled here, because the five-number summary and the box plot are the first complete census of a distribution: five coordinates that fix the minimum, the quartiles and the maximum in one glance.',
    },
    {
      kind: 'para',
      text: 'Three datasets run through the lesson like threads through a loom. D1 is the weekly quiz marks of ten students — 4, 6, 7, 9, 10, 12, 13, 15, 18, 24 — a clean, sorted frame on which every instrument can be watched without noise. D2 is a second set of ten marks — 5, 7, 8, 8, 9, 10, 11, 12, 14, 30 — identical in length, contaminated by one orange 30, and therefore the lesson\u2019s prosecution witness: it will show how an outlier inflates the range, squeezes the IQR\u2019s story, and drags the mean while the median stands firm. D3 is a short seven-value hand frame for learning the (n+1) positions by heart. The grouped frame G1 — forty students in five classes — arrives midway and stays for the rest of the chapter: its ogive delivers the grouped quartiles 25, 36 and 45, and its mean 35 hands off to Lesson 3.3.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why spread needs more than one glance',
      text: 'The range can be computed in two seconds, and that speed is exactly its weakness: it consults only two of the n observations and is owned by whichever two happen to sit at the ends. The quartiles consult the whole sorted list — every value walks past the quartile positions. When the two instruments disagree, as they will on D2, trust the one that listened to all the data. Spread, like testimony, depends on who was interviewed.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the range                                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Range: the Cheapest, Most Fragile Instrument' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The range',
      text: 'The RANGE of a dataset is the difference between its largest and its smallest observation. Thus, in symbols, $R = x_{\\max} - x_{\\min}$. The range carries the unit of the data, needs no sorting beyond finding the two extremes, and is defined for every numerical dataset. It is the fastest spread instrument in statistics — and the most fragile.',
    },
    {
      kind: 'para',
      text: 'Compute it on D1 and watch the definition work. The ten quiz marks are already sorted, the largest is 24 and the smallest is 4, so the range is $24 - 4 = 20$ marks. One subtraction, two seconds, and a first honest answer to the question \u201chow widely did these marks scatter?\u201d The answer is unit-honest too: it says twenty marks, not twenty percent of something or a dimensionless ratio — the range speaks the language of the data itself. NCERT\u2019s Class 11 text opens dispersion with exactly this instrument for the same reason this lesson does: before the machinery, the intuition.',
    },
    {
      kind: 'para',
      text: 'Now the fraud. The range consulted exactly two of the ten observations; the middle eight played no role whatever. Rebuild D1 in your mind — replace its eight interior values with any eight numbers between 4 and 24 and the range does not move by a decimal. Worse, a single extreme value can seize the whole instrument. D2 is the witness: its range is $30 - 5 = 25$, five marks wider than D1\u2019s, yet nine of its ten values live inside a tighter pocket than D1\u2019s. The range of 25 is mostly the autobiography of one orange 30. When a report says \u201cthe marks ranged from 5 to 30\u201d, it has told you about exactly two students.',
    },
    {
      kind: 'para',
      text: 'The honest response is not to discard the range but to know what it is for. It is the right instrument for homogeneous data with hard physical limits — the tolerance of a machined part, the spread of repeated timings of one athlete, the day-to-day swing of a carefully controlled process — and it is the right first glance before anything better is computed. What it must never do is testify about the interior. The quartiles exist precisely to take over that testimony, and they enter next.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the quartiles by the (n+1) convention                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Quartiles by the (n+1) Convention' },
    {
      kind: 'para',
      text: 'The median, Lesson 2.2\u2019s instrument, splits sorted data into two halves; the quartiles split it into four. Sort the $n$ observations — the first law of every quartile computation, because positions are meaningless in an unsorted list — and three cut points emerge: the first quartile $Q_1$ below which a quarter of the data sits, the second quartile $Q_2$ (the median itself) at the halfway mark, and the third quartile $Q_3$ below which three quarters sit. This book pins the NCERT and JEE convention for locating them: the quartiles sit at positions $\\frac{n+1}{4}$, $\\frac{n+1}{2}$ and $\\frac{3(n+1)}{4}$ of the sorted list, counting from 1 — and when a position lands between two observations, the quartile is interpolated linearly between them.',
    },
    {
      kind: 'derivation',
      title: 'The (n+1) quartile positions and linear interpolation',
      statement: 'For sorted data $x_{(1)} \\le x_{(2)} \\le \\cdots \\le x_{(n)}$, show that the quartiles sit at positions $\\frac{n+1}{4}$, $\\frac{n+1}{2}$, $\\frac{3(n+1)}{4}$, and that a fractional position $k + f$ between the $k$-th and $(k+1)$-th observations is read as $x_{(k)} + f \\cdot (x_{(k+1)} - x_{(k)})$.',
      steps: [
        {
          label: 'Anchor the median first',
          formula: '\\text{median position} = \\frac{n+1}{2}',
          explanation: 'For odd $n$ this is a whole position and lands on the middle observation; for even $n$ it is a half-position between the two central observations, giving their average. The $+1$ is what makes both parities work with one formula — the positions count gaps as well as observations.',
        },
        {
          label: 'Divide the list into four guarded parts',
          formula: 'Q_1 \\text{ at } \\tfrac{n+1}{4}, \\quad Q_2 \\text{ at } \\tfrac{n+1}{2}, \\quad Q_3 \\text{ at } \\tfrac{3(n+1)}{4}',
          explanation: 'Treating the sorted list as $n+1$ intervals — one before the first observation, one after the last — makes the three cuts symmetric: each quartile stands the same interval count from its end, so the fourth of the data below $Q_1$ and the fourth above $Q_3$ are genuine quarters.',
        },
        {
          label: 'Interpolate the fraction',
          formula: 'x_{(k)} + f \\cdot (x_{(k+1)} - x_{(k)})',
          explanation: 'A position $k + f$ with $0 < f < 1$ lies a fraction $f$ of the gap past the $k$-th observation. Linear interpolation slides along that gap — the same idea the ogive will reuse on grouped data.',
        },
        {
          label: 'Witness the whole-number case on D3',
          formula: 'n = 7: \\; \\tfrac{n+1}{4} = 2, \\; \\tfrac{n+1}{2} = 4, \\; \\tfrac{3(n+1)}{4} = 6',
          explanation: 'The positions are 2nd, 4th and 6th, so $Q_1 = 3$, the median is $7$ and $Q_3 = 10$ — read straight off the sorted list 2, 3, 5, 7, 8, 10, 12 with no arithmetic beyond counting.',
        },
        {
          label: 'Witness the fractional case on D1',
          formula: 'n = 10: \\; \\tfrac{n+1}{4} = 2.75, \\; \\tfrac{n+1}{2} = 5.5, \\; \\tfrac{3(n+1)}{4} = 8.25',
          explanation: 'The 2.75th value is $6 + 0.75 \\times (7 - 6) = 6.75$; the 5.5th is $\\frac{10 + 12}{2} = 11$; the 8.25th is $15 + 0.25 \\times (18 - 15) = 15.75$. Three positions, three honest interpolations.',
        },
      ],
      result: 'The quartiles of any sorted dataset sit at $\\frac{n+1}{4}$, $\\frac{n+1}{2}$, $\\frac{3(n+1)}{4}$, fractional positions read by interpolation. D3 delivers 3, 7, 10; D1 delivers 6.75, 11, 15.75.',
    },
    {
      kind: 'para',
      text: 'Notice what the D1 computation just bought. The five-number summary of D1 is now complete: minimum 4, first quartile 6.75, median 11, third quartile 15.75, maximum 24. Five coordinates, one sorted pass, and the whole skeleton of the distribution is fixed. The interpolation step deserves one more sentence of respect: it is not rounding, it is measurement. The 2.75th observation genuinely sits three quarters of the way from the 2nd to the 3rd, and 6.75 records that position exactly — Exercise 6 and its solution figure walk the two D1 interpolations pixel by pixel.',
    },
    {
      kind: 'para',
      text: 'D3 rewards a second look, because it shows the quartiles doing a job the median cannot do alone. Its five-number summary is 2, 3, 7, 10, 12: the range is 10, but the IQR is 7 — here the middle half occupies 70% of the full span, and the quartile deviation is 3.5. The lower half of the list (2, 3, 5) is squeezed below Q1 = 3\u2019s neighbourhood while the upper half (8, 10, 12) stretches toward Q3 = 10, and the five numbers record that asymmetry in a way no single centre can. Three positions, two interpolations avoided, one complete census — this is why the hand frame earns its place before the fuller ten-value computations: every idea of the lesson appears in it at pocket size.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Other conventions exist — and software will not warn you',
      text: 'Not every textbook places quartiles at the $(n+1)$ positions. The median-of-halves method (Tukey\u2019s hinges) and several software defaults interpolate differently: Excel\u2019s QUARTILE.INC, for instance, uses $1 + (n-1)p$ rather than $1 + (n+1)p$ positions, and on small datasets the answers genuinely differ. On D1 the difference is visible. This book pins the NCERT/JEE $(n+1)$ convention and says so on every computation; in an examination, use the convention your syllabus examines. The failure mode is silent: every formula in this lesson stays arithmetically flawless on whichever convention you fed it.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the IQR and the quartile deviation                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Interquartile Range and the Quartile Deviation' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Interquartile range and quartile deviation',
      text: 'The INTERQUARTILE RANGE (IQR) of a dataset is the difference between its quartiles: $\\text{IQR} = Q_3 - Q_1$. It is the range of the middle half of the data — the width of the window containing the central 50% of the observations. The QUARTILE DEVIATION (QD), also called the semi-interquartile range, is half of it: $\\text{QD} = \\frac{Q_3 - Q_1}{2}$.',
    },
    {
      kind: 'para',
      text: 'The IQR is the range\u2019s honest sibling. Where the range interviewed the two extremes, the IQR interviews the middle half and reports the width of the window they occupy. On D1 the contrast is immediate: the range is 20, but $\\text{IQR} = 15.75 - 6.75 = 9$ — the central five students sit inside a nine-mark window, barely half as wide as the extremes suggest. The quartile deviation is $\\frac{9}{2} = 4.5$, the typical half-width of that window: a single number saying \u201cthe middle of this class lives within about four and a half marks of the median\u201d.',
    },
    {
      kind: 'para',
      text: 'Now watch the two instruments disagree on D2, and understand why the disagreement is the point. The range of D2 is 25, larger than D1\u2019s 20. But $Q_1 = 7.75$ and $Q_3 = 12.5$, so $\\text{IQR} = 4.75$ and $\\text{QD} = 2.375$ — less than D1\u2019s IQR of 9 by half. The two verdicts point in opposite directions, and the IQR\u2019s verdict is the honest one: nine of D2\u2019s ten values live inside a narrower window than nine of D1\u2019s. The range lied because one value lied. Figure F4 will draw the two boxes to scale and make the inversion visible at a glance; the engine of this lesson asserts both directions of the contrast before any prose was written.',
    },
    {
      kind: 'para',
      text: 'A moment on what the QD is for, since examinations ask for it by name. The quartile deviation is a spread measured in the same units as the data, centred near the median, and built only from the middle half — so it inherits the IQR\u2019s resistance to outliers. On D2 the QD is 2.375, untouched by the 30; the corresponding extreme instrument, the range divided by two, would have reported 12.5. When JEE Main asks for the \u201csemi-interquartile range\u201d it wants exactly this $\\frac{Q_3 - Q_1}{2}$, computed by the $(n+1)$ positions and nothing else.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the grouped quartiles and the ogive                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Quartiles of Grouped Data: the cf Ladder and the Ogive' },
    {
      kind: 'para',
      text: 'Raw lists are a classroom luxury; examination data usually arrive already folded into a grouped frequency table, as Lesson 1.2 warned. When the raw observations are gone, the $(n+1)$ positions cannot be walked literally — so the quartiles are read off the cumulative-frequency ladder with an interpolation formula that is exactly the ogive read-off in algebraic clothing. The frame for the whole chapter is G1: the marks of 40 students folded into five classes of width 10, from 10\u201320 up to 50\u201360. Its frequencies are 6, 8, 10, 12 and 4, and its cumulative frequencies — the ladder — climb 6, 14, 24, 36, 40.',
    },
    {
      kind: 'table',
      caption: 'Table T1 — the shared grouped frame G1: marks of 40 students in five classes of width 10. The cf column is the ladder the quartiles climb, and Σfx = 1400 hands the mean 35 to Lesson 3.3.',
      head: ['Class', 'Frequency f', 'Class mark x', 'Cumulative frequency cf', 'Product fx'],
      rows: [
        ['10–20', '6', '15', '6', '90'],
        ['20–30', '8', '25', '14', '200'],
        ['30–40', '10', '35', '24', '350'],
        ['40–50', '12', '45', '36', '540'],
        ['50–60', '4', '55', '40', '220'],
        ['Total', '40', '—', '—', '1400'],
      ],
    },
    {
      kind: 'derivation',
      title: 'The grouped quartile formula: Q_k = L + ((kN/4 − cf)/f)·h',
      statement: 'For a grouped table with total frequency $N$, class width $h$, and a quartile class with lower limit $L$, frequency $f$ and cumulative frequency before it $cf$, show that the $k$-th quartile is $Q_k = L + \\frac{kN/4 - cf}{f} \\cdot h$.',
      steps: [
        {
          label: 'Locate the quartile class on the ladder',
          formula: '\\text{find the first class with } cf \\ge \\tfrac{kN}{4}',
          explanation: 'The ladder says how many observations sit below each class boundary; the quartile lives in the first class whose cumulative frequency reaches $\\frac{kN}{4}$. On G1 the ladder runs 6, 14, 24, 36, 40.',
        },
        {
          label: 'Count how far into the class to climb',
          formula: '\\tfrac{kN}{4} - cf',
          explanation: 'Before the quartile class begins, $cf$ observations are already accounted for; the quartile needs $\\frac{kN}{4} - cf$ more. On G1\u2019s Q1 class, $10 - 6 = 4$ observations must still be climbed.',
        },
        {
          label: 'Convert observations to marks via the even-spread assumption',
          formula: 'Q_k = L + \\frac{\\tfrac{kN}{4} - cf}{f} \\cdot h',
          explanation: 'Assuming the class\u2019s $f$ observations spread evenly across its width $h$, each carries a share $\\frac{h}{f}$, so climbing the needed count moves the mark by $\\frac{kN/4 - cf}{f} \\cdot h$. This is precisely linear interpolation along the ogive segment.',
        },
        {
          label: 'Witness Q1 on G1',
          formula: 'Q_1 = 20 + \\frac{10 - 6}{8} \\cdot 10 = 20 + 5 = 25',
          explanation: 'The target $\\frac{N}{4} = 10$ first reaches the ladder at cf 14, so the class is 20–30 with $L = 20$, $cf = 6$, $f = 8$, $h = 10$ — and the formula lands on exactly 25.',
        },
      ],
      result: 'Grouped quartiles are read from the cf ladder by $Q_k = L + \\frac{kN/4 - cf}{f} \\cdot h$. G1 delivers Q1 = 25; the same ladder gives Q2 = 36 and Q3 = 45.',
    },
    {
      kind: 'para',
      text: 'Run the full ladder. For $Q_2$, the target is $\\frac{N}{2} = 20$, which first reaches cf 24, so the class is 30\u201340 and $Q_2 = 30 + \\frac{20 - 14}{10} \\cdot 10 = 36$. For $Q_3$, the target is $\\frac{3N}{4} = 30$, first reached at cf 36, so the class is 40\u201350 and $Q_3 = 40 + \\frac{30 - 24}{12} \\cdot 10 = 45$. All three quartiles of G1 are whole numbers — 25, 36 and 45 — and the interquartile range is $45 - 25 = 20$ with quartile deviation 10. Note how much wider the grouped middle half is than either raw frame\u2019s: grouping spreads the mass across whole classes, and the quartile deviation of a grouped table is a class-scale instrument.',
    },
    { kind: 'figure', caption: 'Figure F1 — the cumulative-frequency ogive of G1. The curve climbs through cf 6, 14, 24, 36, 40 at the boundaries 20, 30, 40, 50, 60; the three dashed read-off lines at N/4 = 10, N/2 = 20 and 3N/4 = 30 land on the marks 25, 36 and 45 — Q1, Q2 and Q3 of G1, exactly as the ladder formula returns them.', svg: stat3AOgiveFig() },
    {
      kind: 'para',
      text: 'Figure F1 is the formula made visible. Slide horizontally from 10 on the cf axis until the dashed line meets the ogive, then drop vertically to the marks axis: the landing spot is 25, no arithmetic required. The ogive read-off and the ladder formula are the same computation — the smooth curve interpolates between plotted points exactly as the formula interpolates inside the class — which is why CUET and JEE data-interpretation sets accept either route. Exercise 8 and Exercise 14 walk both routes on two different tables, and Lesson 3.3 will reuse this same table for the standard deviation, which is why every column of Table T1 has been checked twice.',
    },
    /* -------------------------------------------------------------- */
    /* 6. the five-number summary and the box plot                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Five-Number Summary and the Box Plot' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The five-number summary and the box plot',
      text: 'The FIVE-NUMBER SUMMARY of a dataset is the ordered list (minimum, $Q_1$, median, $Q_3$, maximum). A BOX PLOT (box-and-whisker diagram) is its drawing: a rectangle spanning $Q_1$ to $Q_3$ with a line at the median, and whiskers reaching from the box to the extreme values that lie within the fences. The box carries the middle 50% of the data; the whiskers carry the legal extremes.',
    },
    {
      kind: 'para',
      text: 'D1\u2019s census is complete, so its box plot can be drawn to scale. Figure F2 places the five numbers 4, 6.75, 11, 15.75 and 24 on one axis: the box runs from 6.75 to 15.75 — a width of 9, the IQR — with the median line standing at 11, and the whiskers stretch from the box ends out to 4 and 24. Two brackets over the same axis tell the lesson\u2019s first story: the amber range bracket spans 20, the teal IQR bracket spans 9. The picture says in one glance what three paragraphs said in words — the extremes scatter widely, the middle half sits compactly around 11.',
    },
    { kind: 'figure', caption: 'Figure F2 — the box plot of D1 drawn to scale. Whiskers run 4–24, the box spans 6.75–15.75 with the median line at 11; the amber bracket shows the range 20 and the teal bracket the IQR 9 over the same axis.', svg: stat3ABoxD1Fig() },
    {
      kind: 'para',
      text: 'Reading the picture is a skill examinations test directly. The box is where the data bulk lives: 5 of the 10 students sit between 6.75 and 15.75, by construction. The median\u2019s seat inside the box diagnoses the balance: 11 sits 4.25 from the left wall (6.75) and 4.75 from the right (15.75) — a nearly symmetric box, leaning a hair to the left. The whisker lengths diagnose the tails: the left whisker spans 2.75 (4 to 6.75) and the right 8.25 (15.75 to 24), so the upper tail of D1 is the stretched one. None of this needed the raw list again; the five numbers carry it all. That compression is the box plot\u2019s whole point: five coordinates, drawn, replace a page of marks.',
    },
    /* -------------------------------------------------------------- */
    /* 7. the outlier fence law                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Outlier Fence Law: 1.5 · IQR' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The outlier fences',
      text: 'An observation is flagged as an OUTLIER when it lies strictly beyond the FENCES: lower fence $Q_1 - 1.5 \\cdot \\text{IQR}$, upper fence $Q_3 + 1.5 \\cdot \\text{IQR}$. A box plot draws the whiskers only out to the extreme observations that remain inside the fences; observations beyond the fences ride as separate dots.',
    },
    {
      kind: 'para',
      text: 'The law puts a number on \u201ctoo far\u201d. One and a half IQRs beyond the box is a fixed, computed demarcation — no squinting, no judgement call — and because the IQR ignores the extremes, the fences move sensibly even when an extreme value arrives. D2 is the prosecution. Its quartiles are 7.75, 9.5 and 12.5, so $\\text{IQR} = 4.75$; the upper fence is $12.5 + 1.5 \\times 4.75 = 19.625$ and the lower fence is $7.75 - 1.5 \\times 4.75 = 0.625$. The value 30 sails past 19.625 — flagged. The largest legal value is 14, so the upper whisker stops at 14, and the 30 rides beyond it as a lone dot. Figure F3 draws the whole proceeding to scale, fence line, dot and all.',
    },
    { kind: 'figure', caption: 'Figure F3 — the box plot of D2 with the fence. The box spans 7.75–12.5 with the median at 9.5; the dashed fence stands at 19.625, the upper whisker stops at the largest legal value 14, and the 30 rides alone as the outlier dot. The mean marker 11.4 leans toward the outlier while the median 9.5 holds.', svg: stat3ABoxD2Fig() },
    {
      kind: 'para',
      text: 'Figure F3 also settles a Chapter 2 debt in one picture. The mean of D2 is $\\frac{114}{10} = 11.4$; the median is 9.5. The mean marker on the figure sits visibly right of the median line — pulled toward the orange 30 — while the median, a pure position instrument, does not move. Remove the 30 and the mean falls to $\\frac{84}{9} \\approx 9.33$, a drop of about 2.07, while the median slips only from 9.5 to 9. That asymmetry is the recorded honesty of the two centres: the mean interviews every value including the impostor, the median interviews positions only. The fence law and this picture together are the practical answer to \u201cwhen should I distrust the mean?\u201d — when the box plot shows the dot.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The fence is exclusive, and the whisker is not the range',
      text: 'Two failure modes live here. First, the fences flag values strictly beyond them: a value sitting exactly on $Q_3 + 1.5 \\cdot \\text{IQR}$ is legal — Exercise 15 constructs such a case. Second, the whisker ends are not the minimum and maximum once an outlier exists: they stop at the extreme legal values. Read D2\u2019s upper whisker as ending at 14, never at 30, and never quote \u201crange 25\u201d off a picture that carries a dot — the dot is excluded from the whisker span by construction.',
    },
    /* -------------------------------------------------------------- */
    /* 8. box plots compared                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Box Plots Compared: Reading the Honest Census' },
    {
      kind: 'para',
      text: 'Put the two frames on one scale and the lesson\u2019s argument completes itself. Figure F4 draws the D1 box and the D2 box over a common axis: D1\u2019s box spans 6.75 to 15.75 — nine marks wide — with whiskers 4 to 24; D2\u2019s box is squeezed to 7.75 through 12.5 — four and three-quarter marks — with whiskers 5 to 14 and one orange dot at 30 beyond the dashed fence. The comparison is the honest census of the two classes: D1 is genuinely the more spread group in its middle half, and D2 is genuinely the tighter group with one runaway. The ranges (20 against 25) had the story backwards.',
    },
    { kind: 'figure', caption: 'Figure F4 — the two-box comparison. On one shared scale the clean D1 box (IQR 9, whiskers 4–24, median 11) sits above the squeezed D2 box (IQR 4.75, whiskers 5–14, median 9.5) with its dashed fence at 19.625 and outlier dot at 30.', svg: stat3ACompareFig() },
    {
      kind: 'para',
      text: 'The exam-corner craft is reading such a pair fast. Three reads, in order. First, compare the boxes, not the whiskers: the box width is the IQR, the middle-half spread, and it is the comparison that survives outliers. Second, read the median\u2019s seat for skew: a median near the left wall with a long right whisker means the mass bunched low with a stretched upper tail (D1 leans that way); a median off-centre toward $Q_3$ means the opposite. Third, count the dots: each dot beyond a fence is one flagged observation, and the fences themselves tell you how far the box tolerates. Exercise 12 runs the full comparison; Exercise 13 reads a printed box for skew and verdict without ever seeing the raw data.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the middle half beats the extremes',
      text: 'The IQR resists contamination by construction: it is computed from positions, and a single extreme value — however extreme — passes the quartile positions without moving them. On D2 the 30 could be 300 and the box would not move by a decimal; only the dot slides along the axis and the mean chases it. That is the deep reason examiners prefer IQR-based verdicts over range-based ones whenever the data might be contaminated: a statistic that an outlier cannot move is a statistic that can testify about the data the outlier invaded.',
    },
    /* -------------------------------------------------------------- */
    /* 9. worked illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Find $Q_1$, the median and $Q_3$ of the seven-value frame 2, 3, 5, 7, 8, 10, 12 by the (n+1) convention, and compute the IQR and the quartile deviation.',
      steps: [
        'Take: sort first — the list is already sorted — and count $n = 7$.',
        'Now, the positions are $\\frac{n+1}{4} = 2$, $\\frac{n+1}{2} = 4$, $\\frac{3(n+1)}{4} = 6$: all whole numbers, so no interpolation is needed.',
        'So, read off the sorted list: the 2nd value is $Q_1 = 3$, the 4th is the median $7$, the 6th is $Q_3 = 10$.',
        'Hence $\\text{IQR} = Q_3 - Q_1 = 10 - 3 = 7$.',
        'Hence $\\text{QD} = \\frac{7}{2} = 3.5$.',
        'Check: a quarter of the data (1 of 7 ≈ a quarter) lies below 3 and a quarter above 10 — the quarters hold.',
      ],
      answer: 'Q1 = 3, median = 7, Q3 = 10; IQR = 7, QD = 3.5',
    },
    {
      kind: 'example',
      title: 'Carry the full prosecution of D2 = 5, 7, 8, 8, 9, 10, 11, 12, 14, 30: five-number summary, both fences, the outlier verdict, and the whisker ends.',
      steps: [
        'Take: the list is sorted with $n = 10$, so the positions are the 2.75th, 5.5th and 8.25th.',
        'Now, $Q_1 = 7 + 0.75 \\times (8 - 7) = 7.75$, the median is $\\frac{9 + 10}{2} = 9.5$, and $Q_3 = 12 + 0.25 \\times (14 - 12) = 12.5$.',
        'So, the five-number summary is 5, 7.75, 9.5, 12.5, 30 and $\\text{IQR} = 12.5 - 7.75 = 4.75$.',
        'Now, the fences: upper $= 12.5 + 1.5 \\times 4.75 = 19.625$, lower $= 7.75 - 7.125 = 0.625$.',
        'So, the 30 lies beyond 19.625 — flagged as the outlier; the 5 is legal (5 > 0.625).',
        'Hence the whiskers run 5 to 14 (the largest legal value) and the 30 rides as a dot; the mean 11.4 leans toward it, the median 9.5 holds.',
      ],
      answer: 'Five-number 5, 7.75, 9.5, 12.5, 30; IQR 4.75; fences 0.625 and 19.625; the 30 is the outlier and the upper whisker ends at 14',
    },
    {
      kind: 'example',
      title: 'In the grouped frame G1 (classes 10–60, f = 6, 8, 10, 12, 4, N = 40, cf = 6, 14, 24, 36, 40), locate the Q1 class and compute Q1 by the cf-ladder formula, showing every column.',
      steps: [
        'Take: the target is $\\frac{N}{4} = \\frac{40}{4} = 10$ observations.',
        'Now, walk the ladder 6, 14, 24, 36, 40: the first cf to reach 10 is 14, so the Q1 class is 20–30.',
        'So, the columns are $L = 20$, $cf = 6$ (the cf before the class), $f = 8$, $h = 10$.',
        'Hence $Q_1 = L + \\frac{N/4 - cf}{f} \\cdot h = 20 + \\frac{10 - 6}{8} \\times 10 = 20 + \\frac{40}{8} = 25$.',
        'Check on the ogive (Figure F1): the horizontal read-off at cf = 10 lands on the mark axis at exactly 25.',
        'Hence Q1 = 25 marks — the lower quartile of the 40 students.',
      ],
      answer: 'Q1 class is 20–30 and Q1 = 25 (L = 20, cf = 6, f = 8, h = 10)',
    },
    {
      kind: 'example',
      title: 'Two box plots stand on one scale: class A has five-number summary 4, 6.75, 11, 15.75, 24; class B has 5, 7.75, 9.5, 12.5, 30 with a flagged dot at 30. Which class is more spread, and why does the range get the verdict wrong?',
      steps: [
        'Take: read the boxes, not the whiskers — the box width is the IQR, the middle-half spread.',
        'Now, class A\u2019s IQR is $15.75 - 6.75 = 9$; class B\u2019s is $12.5 - 7.75 = 4.75$.',
        'So, by the middle half, class A is twice as spread: 9 against 4.75.',
        'Now, the ranges say the opposite: A spans $24 - 4 = 20$, B spans $30 - 5 = 25$.',
        'So, the range\u2019s verdict for B is owned by the single flagged 30 — one value, not a spread.',
        'Hence A is the more spread class (IQR 9 > 4.75); the range lied because one orange dot wrote B\u2019s whole range story.',
      ],
      answer: 'Class A is more spread in its middle half (IQR 9 vs 4.75); the range wrongly favours B (25 vs 20) because the flagged 30 owns it',
    },
    /* -------------------------------------------------------------- */
    /* 10. properties + exam corner                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Properties of the Quartiles' },
    {
      kind: 'para',
      text: 'Harvest the working properties in one place; each is a one-line theorem with a verified instance on the pinned data:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Sorting is not optional: every position formula reads the sorted list, and an unsorted input silently returns nonsense.',
        'The second quartile is the median: $Q_2$ at position $\\frac{n+1}{2}$ agrees with Lesson 2.2\u2019s median on every $n$, odd or even (D1: 11).',
        'The IQR resists outliers: D2\u2019s IQR is 4.75 whether the stray value is 30 or 300 — positions do not move.',
        'The fences are exclusive: a value exactly on $Q_3 + 1.5 \\cdot \\text{IQR}$ is legal (Exercise 15\u2019s 32 sits on its fence).',
        'Shift and scale laws: adding $c$ to every value adds $c$ to each quartile and leaves the IQR unchanged (D1 + 5 keeps IQR 9); multiplying by $k$ multiplies the quartiles and the IQR by $k$ (D3 doubled: IQR 7 becomes 14).',
        'The grouped quartile needs the ladder: with raw data gone, $Q_k = L + \\frac{kN/4 - cf}{f} \\cdot h$ is the only honest route (G1: 25, 36, 45).',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where examinations put the quartiles',
      text: 'JEE Main 2026 keeps Statistics as a small high-yield unit and its quartile questions reward exactly this lesson\u2019s craft: the $(n+1)$ positions with interpolation, the quartile deviation by name, and occasionally the grouped ladder. The digital SAT Problem Solving and Data Analysis set reads box plots off printed pictures — median seat, whisker spans, flagged dots — without raw data. IB Mathematics AI and A-Level Statistics ask for five-number summaries and outlier verdicts with commentary. HKDSE loves two-box comparison questions where the IQR must outrank the range. CUET\u2019s data-interpretation section reads quartiles off ogives. All items in this lesson\u2019s exercise sets that mimic such formats are labelled exam-style; they are practice questions, not past-paper quotations.',
    },
    /* -------------------------------------------------------------- */
    /* 11. terms                                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vocabulary of Spread' },
    {
      kind: 'terms',
      items: [
        { term: 'Range', def: 'The difference between the largest and smallest observation, $R = x_{\\max} - x_{\\min}$. The fastest spread instrument, owned entirely by two values.' },
        { term: 'Quartile', def: 'A cut point of the sorted data: $Q_1$, $Q_2$ (the median) and $Q_3$ sit at positions $\\frac{n+1}{4}$, $\\frac{n+1}{2}$, $\\frac{3(n+1)}{4}$, fractional positions read by linear interpolation.' },
        { term: 'Interquartile range', def: 'The width of the middle half: $\\text{IQR} = Q_3 - Q_1$. The range of the central 50% of the data, and the spread statistic that resists outliers.' },
        { term: 'Quartile deviation', def: 'Half the interquartile range, $\\text{QD} = \\frac{Q_3 - Q_1}{2}$, also called the semi-interquartile range; the typical half-width of the middle window.' },
        { term: 'Five-number summary', def: 'The ordered list (minimum, $Q_1$, median, $Q_3$, maximum) — five coordinates that fix the skeleton of a distribution.' },
        { term: 'Box plot', def: 'The drawing of the five-number summary: a box from $Q_1$ to $Q_3$ with a median line, whiskers to the extreme legal values, and dots for flagged outliers.' },
        { term: 'Whisker', def: 'The line from a box end to the most extreme observation still inside the fences. Once an outlier exists, the whisker stops short of the extreme — on D2 at 14, not 30.' },
        { term: 'Outlier', def: 'An observation lying strictly beyond a fence: below $Q_1 - 1.5 \\cdot \\text{IQR}$ or above $Q_3 + 1.5 \\cdot \\text{IQR}$. On D2, the 30 beyond 19.625.' },
        { term: 'Outlier fence', def: 'The computed demarcation at $1.5 \\cdot \\text{IQR}$ beyond the box, lower $Q_1 - 1.5 \\cdot \\text{IQR}$ and upper $Q_3 + 1.5 \\cdot \\text{IQR}$; the fence flags, it does not delete.' },
        { term: 'Cumulative frequency', def: 'The running total of frequencies up to a class boundary — the ladder 6, 14, 24, 36, 40 of G1 that quartile targets climb.' },
        { term: 'Ogive', def: 'The polygon joining (class boundary, cumulative frequency) points; its horizontal read-offs return the grouped quartiles (25, 36, 45 on G1).' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 12. formula cards                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Formula Cards' },
    { kind: 'formula', name: 'Range', latex: 'R = x_{\\max} - x_{\\min}', note: 'One subtraction; owned by two values. D1: 24 − 4 = 20.' },
    { kind: 'formula', name: 'Quartile positions ((n+1) convention)', latex: 'Q_1 \\text{ at } \\tfrac{n+1}{4}, \\quad Q_2 \\text{ at } \\tfrac{n+1}{2}, \\quad Q_3 \\text{ at } \\tfrac{3(n+1)}{4}', note: 'Fractional positions interpolate: $x_{(k)} + f(x_{(k+1)} - x_{(k)})$. D1: 2.75th → 6.75; 5.5th → 11; 8.25th → 15.75.' },
    { kind: 'formula', name: 'Interquartile range and quartile deviation', latex: '\\text{IQR} = Q_3 - Q_1, \\qquad \\text{QD} = \\tfrac{1}{2}(Q_3 - Q_1)', note: 'The range of the middle half and its half-width. D1: 9 and 4.5; D2: 4.75 and 2.375.' },
    { kind: 'formula', name: 'Grouped quartile (cf ladder)', latex: 'Q_k = L + \\frac{\\tfrac{kN}{4} - cf}{f} \\cdot h', note: 'First class with cf ≥ kN/4 supplies L, cf, f, h. G1: 25, 36, 45 with IQR 20, QD 10.' },
    { kind: 'formula', name: 'Outlier fences', latex: 'Q_1 - 1.5 \\cdot \\text{IQR} \\;\\text{ and }\\; Q_3 + 1.5 \\cdot \\text{IQR}', note: 'Flag strictly beyond. D2: 0.625 and 19.625 — the 30 is out; D1: −6.75 and 29.25 — nobody is.' },
    /* -------------------------------------------------------------- */
    /* 13. quiz                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check on the spread',
      items: [
        {
          q: 'For the ten marks 4, 6, 7, 9, 10, 12, 13, 15, 18, 24 (n = 10), what are the quartiles by the (n+1) convention?',
          options: [
            '6, 11, 15 — the 2nd, 5th and 8th values read raw',
            '7, 11, 15 — the positions 2.75, 5.5, 8.25 rounded up to 3, 6, 9',
            '6.75, 10, 15.75 — interpolating but forgetting the middle pair',
            '6.75, 11, 15.75 — from the 2.75th, 5.5th and 8.25th positions with interpolation',
            '9.5, 11, 12.5 — borrowing the quartiles of a ten-value outlier frame',
          ],
          answer: 3,
          explain: 'The positions are (n+1)/4 = 2.75, (n+1)/2 = 5.5 and 3(n+1)/4 = 8.25. The 2.75th value is 6 + 0.75 × (7 − 6) = 6.75; the 5.5th is the average of the 10 and 12 pair, 11; the 8.25th is 15 + 0.25 × (18 − 15) = 15.75. Option 6/11/15 reads whole positions and drops the interpolation; rounding the positions up loses the fractional walk entirely; 6.75/10/15.75 forgets that the 5.5th averages the two central values; and 9.5/11/12.5 belongs to the outlier frame D2, not to this list.',
        },
        {
          q: 'D1 has Q1 = 6.75 and Q3 = 15.75; D2 has Q1 = 7.75 and Q3 = 12.5. Which spread verdict follows?',
          options: [
            'D2 is more spread because its range 25 beats D1\u2019s 20',
            'Both frames have the same IQR of 9',
            'D1 is more spread in the middle half: IQR 9 against IQR 4.75, even though D2\u2019s range 25 exceeds D1\u2019s 20',
            'The range and the IQR must always agree, so one of the numbers is wrong',
            'D2\u2019s quartile deviation is 4.75',
          ],
          answer: 2,
          explain: 'The IQR is the range of the middle half: 15.75 − 6.75 = 9 for D1 against 12.5 − 7.75 = 4.75 for D2, so D1\u2019s central 50% is nearly twice as wide. D2\u2019s larger range is owned by the single flagged 30, not by genuine spread — that is exactly why the range loses to the IQR here. The IQRs differ, the range and IQR are free to disagree, and D2\u2019s quartile deviation is half its IQR, 2.375, not 4.75.',
        },
        {
          q: 'In the grouped frame G1 (N = 40, cf ladder 6, 14, 24, 36, 40), which class holds Q1 and what is its value?',
          options: [
            'Class 20–30, and Q1 = 25 from 20 + ((10 − 6)/8) × 10',
            'Class 10–20, and Q1 = 15, the class mark of the first class',
            'Class 30–40, and Q1 = 35 — the median class',
            'Class 20–30, and Q1 = 20, the lower limit itself',
            'Class 40–50, and Q1 = 45, the third quartile misread as the first',
          ],
          answer: 0,
          explain: 'The target N/4 = 10 first reaches the cumulative ladder at 14, so the Q1 class is 20–30 with L = 20, cf before = 6, f = 8, h = 10: Q1 = 20 + ((10 − 6)/8) × 10 = 20 + 5 = 25. The first class holds only 6 students, short of the 10 needed; the 30–40 class houses the median 36, not Q1; stopping at the lower limit ignores the climb of (10 − 6)/8 of the class; and 45 is Q3, the upper-quartile read at 3N/4 = 30.',
        },
        {
          q: 'For D2 = 5, 7, 8, 8, 9, 10, 11, 12, 14, 30 the quartiles are 7.75 and 12.5. What does the 1.5·IQR fence law conclude?',
          options: [
            'No outlier, because 30 exceeds the mean 11.4 by less than 3·IQR',
            'The 5 is an outlier, because it is the smallest observation',
            'The 30 is an outlier, because it exceeds the range 25',
            'No outlier, because the upper fence is 29.25 and 30 is barely beyond it',
            'The 30 is an outlier: the upper fence is 12.5 + 1.5 × 4.75 = 19.625, and the whisker stops at 14',
          ],
          answer: 4,
          explain: 'The IQR is 12.5 − 7.75 = 4.75, so the upper fence is 12.5 + 1.5 × 4.75 = 19.625 and the lower fence is 0.625. The 30 lies strictly beyond 19.625, so it is flagged and the upper whisker stops at the largest legal value, 14. The mean is not the fence; the smallest observation is legal here (5 > 0.625); a value cannot be an outlier for exceeding the range that includes it; and 29.25 is D1\u2019s upper fence, computed from D1\u2019s IQR of 9, not from D2\u2019s 4.75.',
        },
        {
          q: 'D1\u2019s box plot is drawn from the five-number summary 4, 6.75, 11, 15.75, 24. Which reading of the picture is honest?',
          options: [
            'The box spans 4 to 24, the full whisker span',
            'The box spans 6.75 to 15.75 with the median line at 11, and the whiskers reach 4 and 24',
            'The median line sits at 13.5, the midpoint of the box',
            'The IQR is 24 − 4 = 20',
            'The box spans 6.75 to 15.75 with the median line at 15.75',
          ],
          answer: 1,
          explain: 'By construction the box runs from Q1 = 6.75 to Q3 = 15.75 — a width of 9, the IQR — with the median line standing inside at 11, and the whiskers extend from the box to the legal extremes 4 and 24. Calling the whisker span the box confuses the range with the IQR; the median is 11, not the box midpoint 11.25 rounded; the IQR is 15.75 − 6.75 = 9, not the range 20; and 15.75 is Q3, not the median\u2019s seat.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 14. exercises                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises on the Spread',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Find the range of the ten quiz marks D1 = 4, 6, 7, 9, 10, 12, 13, 15, 18, 24, and name the two values that own it.',
              solution: [
                'Take: the range needs only the extremes of the sorted list.',
                'Now, the largest mark is 24 and the smallest is 4.',
                'So, the range is $24 - 4 = 20$ marks.',
                'Hence the range is 20, owned entirely by the max 24 and the min 4 — the middle eight marks played no role.',
              ],
              answer: 'Range = 20 (max 24 − min 4)',
            },
            {
              q: 'Find the range of the hand frame D3 = 2, 3, 5, 7, 8, 10, 12.',
              solution: [
                'Take: scan the sorted list for the two extremes.',
                'Now, the maximum is 12 and the minimum is 2.',
                'So, the range is $12 - 2 = 10$.',
                'Hence the range is 10 — and Exercise 3 will show the middle half of this same list is only 7 wide.',
              ],
              answer: 'Range = 10 (12 − 2)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find Q1, the median and Q3 of D3 = 2, 3, 5, 7, 8, 10, 12 (n = 7) by the (n+1) convention, and compute the IQR and the quartile deviation.',
              solution: [
                'Take: the positions are $\\frac{n+1}{4} = 2$, $\\frac{n+1}{2} = 4$ and $\\frac{3(n+1)}{4} = 6$ — all whole numbers.',
                'Now, read the sorted list: the 2nd value is 3, the 4th is 7, the 6th is 10.',
                'So, Q1 = 3, median = 7, Q3 = 10, with no interpolation needed.',
                'Hence $\\text{IQR} = 10 - 3 = 7$ and $\\text{QD} = \\frac{7}{2} = 3.5$.',
                'Check: about a quarter of the seven values (two of seven) lie below 3 and two above 10 — the quarters hold.',
              ],
              answer: 'Q1 = 3, median = 7, Q3 = 10; IQR = 7, QD = 3.5',
            },
            {
              q: 'Find the median of D1 = 4, 6, 7, 9, 10, 12, 13, 15, 18, 24 (n = 10) by the (n+1) convention, and confirm it equals the average of the two central values.',
              solution: [
                'Take: the median position is $\\frac{n+1}{2} = \\frac{11}{2} = 5.5$ — a half-position.',
                'Now, the 5th value is 10 and the 6th is 12.',
                'So, the 5.5th value is $10 + 0.5 \\times (12 - 10) = 11$ — the interpolation walks exactly half the gap.',
                'Check: the average of the two central values is $\\frac{10 + 12}{2} = 11$ — the same number, as the half-position promises.',
                'Hence the median (and $Q_2$) of D1 is 11.',
              ],
              answer: 'Median = 11 (the 5.5th value, (10 + 12)/2)',
            },
            {
              q: 'Find the five-number summary of 3, 8, 4, 12, 7 and its IQR and QD.',
              solution: [
                'Take: sort first — the sorted list is 3, 4, 7, 8, 12 with $n = 5$.',
                'Now, the positions are the 1.5th, 3rd and 4.5th.',
                'So, $Q_1 = 3 + 0.5 \\times (4 - 3) = 3.5$, the median is 7, and $Q_3 = 8 + 0.5 \\times (12 - 8) = 10$.',
                'Hence the five-number summary is 3, 3.5, 7, 10, 12.',
                'So, $\\text{IQR} = 10 - 3.5 = 6.5$ and $\\text{QD} = 3.25$.',
              ],
              answer: 'Five-number summary 3, 3.5, 7, 10, 12; IQR = 6.5, QD = 3.25',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Compute Q1 and Q3 of D1 (n = 10) by the (n+1) convention with full interpolation receipts, and give the IQR and the quartile deviation.',
              solution: [
                'Take: the positions are $\\frac{n+1}{4} = 2.75$ and $\\frac{3(n+1)}{4} = 8.25$.',
                'Now, the 2.75th value is $6 + 0.75 \\times (7 - 6) = 6.75$ — three quarters of the way from the 2nd mark to the 3rd.',
                'Now, the 8.25th value is $15 + 0.25 \\times (18 - 15) = 15.75$ — a quarter of the way from the 8th to the 9th.',
                'So, $\\text{IQR} = 15.75 - 6.75 = 9$ and $\\text{QD} = 4.5$.',
                'Hence Q1 = 6.75, Q3 = 15.75, IQR = 9, QD = 4.5 — the five-number summary of D1 is 4, 6.75, 11, 15.75, 24.',
              ],
              answer: 'Q1 = 6.75, Q3 = 15.75, IQR = 9, QD = 4.5',
              figures: [
                { caption: 'The interpolation strip of Ex6: the 2.75th position lands at 6.75 between the 2nd value 6 and the 3rd value 7; the 8.25th lands at 15.75 between 15 and 18.', svg: stat3AInterpFig() },
              ],
            },
            {
              q: 'Exam-style (SAT PSDA pattern): carry the full fence prosecution of D2 = 5, 7, 8, 8, 9, 10, 11, 12, 14, 30 — five-number summary, fences, verdict, whisker ends.',
              solution: [
                'Take: the positions are the 2.75th, 5.5th and 8.25th of the sorted ten.',
                'Now, $Q_1 = 7 + 0.75 \\times (8 - 7) = 7.75$, the median is $\\frac{9 + 10}{2} = 9.5$, and $Q_3 = 12 + 0.25 \\times (14 - 12) = 12.5$.',
                'So, the five-number summary is 5, 7.75, 9.5, 12.5, 30, and $\\text{IQR} = 12.5 - 7.75 = 4.75$.',
                'Now, the upper fence is $12.5 + 1.5 \\times 4.75 = 19.625$ and the lower fence is $7.75 - 7.125 = 0.625$.',
                'So, the 30 lies beyond 19.625 — flagged; the 5 is legal (5 > 0.625).',
                'Hence the whiskers run 5 and 14 (the largest legal value), the 30 rides as a dot, and the mean 11.4 leans toward it while the median 9.5 holds.',
              ],
              answer: 'Five-number 5, 7.75, 9.5, 12.5, 30; IQR 4.75; upper fence 19.625; the 30 is an outlier and the upper whisker ends at 14',
              figures: [
                { caption: 'The fence verdict strip of Ex7: the D2 box 7.75–12.5 with median 9.5, whiskers stopped at 5 and 14, the dashed fence at 19.625 and the outlier dot at 30.', svg: stat3AFenceVerdictFig() },
              ],
            },
            {
              q: 'In the grouped frame G1 (classes 10–60, f = 6, 8, 10, 12, 4, N = 40, cf = 6, 14, 24, 36, 40), locate the Q1 class and compute Q1 by the cf-ladder formula.',
              solution: [
                'Take: the target is $\\frac{N}{4} = 10$ observations.',
                'Now, walk the ladder 6, 14, 24, 36, 40 — the first cf to reach 10 is 14, so the Q1 class is 20–30.',
                'So, the columns are $L = 20$, $cf = 6$, $f = 8$, $h = 10$.',
                'Hence $Q_1 = 20 + \\frac{10 - 6}{8} \\times 10 = 20 + \\frac{40}{8} = 25$ exactly.',
                'Check on the ogive of Figure F1: the read-off at cf = 10 lands on 25 — the formula and the picture agree.',
              ],
              answer: 'Q1 class 20–30, Q1 = 25',
              figures: [
                { caption: 'The cf-ladder read-off of Ex8: on the mini ogive, the dashed lines at 10, 20 and 30 land on the marks 30, 45 and 55.', svg: stat3ACfLadderFig() },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Continue the G1 ladder: compute Q2 and Q3 with their classes, then the IQR and the quartile deviation.',
              solution: [
                'Take: the Q2 target is $\\frac{N}{2} = 20$.',
                'Now, the first cf to reach 20 is 24, so the class is 30–40: $Q_2 = 30 + \\frac{20 - 14}{10} \\times 10 = 36$.',
                'Now, the Q3 target is $\\frac{3N}{4} = 30$; the first cf to reach 30 is 36, so the class is 40–50: $Q_3 = 40 + \\frac{30 - 24}{12} \\times 10 = 45$.',
                'So, $\\text{IQR} = 45 - 25 = 20$ and $\\text{QD} = 10$.',
                'Hence Q2 = 36 (class 30–40), Q3 = 45 (class 40–50), IQR = 20, QD = 10 — the grouped middle half is twenty marks wide.',
              ],
              answer: 'Q2 = 36 (class 30–40), Q3 = 45 (class 40–50); IQR = 20, QD = 10',
            },
            {
              q: 'Compute both fences of D1 and give the outlier verdict; then state the whisker ends of its box plot.',
              solution: [
                'Take: the fences sit $1.5 \\times \\text{IQR}$ beyond the box, and D1\u2019s IQR is 9.',
                'Now, the upper fence is $15.75 + 1.5 \\times 9 = 15.75 + 13.5 = 29.25$.',
                'Now, the lower fence is $6.75 - 13.5 = -6.75$.',
                'So, the maximum 24 is legal (24 < 29.25) and the minimum 4 is legal (4 > −6.75) — nobody is flagged.',
                'Hence the fences are −6.75 and 29.25, there are no outliers in D1, and the whiskers run the full span 4 to 24.',
              ],
              answer: 'Fences −6.75 and 29.25; no outliers (max 24 < 29.25, min 4 > −6.75)',
            },
            {
              q: 'Exam-style (JEE pattern): D2 has mean 11.4 and median 9.5. Remove the 30 and recompute both centres; quantify each fall and state which centre resisted.',
              solution: [
                'Take: with the 30, the sum is 114 on $n = 10$; without it, the nine values sum to $114 - 30 = 84$.',
                'Now, the reduced mean is $\\frac{84}{9} = 9.33$ to two decimals.',
                'So, the mean falls $11.4 - 9.33 = 2.07$ — a large move for deleting one of ten values.',
                'Now, the reduced median is the 5th of nine sorted values, which is 9: the median falls only $9.5 - 9 = 0.5$.',
                'Hence the mean fell 2.07 and the median 0.5 — the median is the resistant centre, the mean leans toward the outlier.',
              ],
              answer: 'Mean falls 11.4 → 84/9 ≈ 9.33 (a fall of 2.07); median falls 9.5 → 9 (a fall of 0.5)',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Exam-style (HKDSE comparison pattern): draw D1 and D2 on one scale and decide which group is more spread; reconcile the verdict with the ranges 20 and 25.',
              solution: [
                'Take: draw both five-number summaries on one axis and read the boxes, not the whiskers.',
                'Now, D1\u2019s box spans 6.75 to 15.75 (IQR 9) with whiskers 4–24; D2\u2019s box spans 7.75 to 12.5 (IQR 4.75) with whiskers 5–14 and the 30 flagged beyond 19.625.',
                'So, the middle half of D1 is nearly twice as wide as D2\u2019s: 9 against 4.75.',
                'Now, the ranges say the opposite — 25 for D2 against 20 for D1 — but D2\u2019s range is owned by the single orange 30.',
                'Hence D1 is more spread in the middle half (IQR 9 vs 4.75) even though D2 has the larger range (25 vs 20); trust the box.',
              ],
              answer: 'D1 is more spread in the middle half (IQR 9 vs 4.75) even though D2 has the larger range (25 vs 20)',
              figures: [
                { caption: 'The two-box mini comparison of Ex12: D1\u2019s wide clean box above D2\u2019s squeezed box with its fence and outlier dot.', svg: stat3ATwoBoxMiniFig() },
              ],
            },
            {
              q: 'A printed box plot shows minimum 14, Q1 = 18, median 19, Q3 = 21, maximum 35, with the upper whisker stopping at 24. Read its IQR, run the fence verdict, and judge the skew from the median\u2019s seat.',
              solution: [
                'Take: the box spans 18 to 21, so $\\text{IQR} = 21 - 18 = 3$ and $\\text{QD} = 1.5$.',
                'Now, the fences are $18 - 1.5 \\times 3 = 13.5$ and $21 + 4.5 = 25.5$.',
                'So, the maximum 35 lies beyond 25.5 — flagged; the whisker already stops at the largest legal value 24.',
                'Now, the minimum 14 is legal (14 > 13.5), so the lower whisker runs the full span.',
                'Now, read the median seat: 19 sits 1 from Q1 but 2 from Q3 — the upper half of the box is the longer one.',
                'Hence the IQR is 3, the 35 is an outlier beyond the fence 25.5, and the box leans right — a stretched upper tail.',
              ],
              answer: 'IQR = 3; fences 13.5 and 25.5; the 35 is an outlier beyond 25.5 and the whisker stops at 24; the box leans right (median 1 from Q1, 2 from Q3)',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Produce the complete quartile receipt of G1 — Q1, Q2, Q3, IQR, QD — then compare the grouped IQR with the grouped range of the limits, and locate the mean 35 relative to the median.',
              solution: [
                'Take: walk the ladder 6, 14, 24, 36, 40 for all three targets: 10, 20 and 30.',
                'Now, $Q_1 = 20 + \\frac{10 - 6}{8} \\times 10 = 25$ (class 20–30), $Q_2 = 30 + \\frac{20 - 14}{10} \\times 10 = 36$ (class 30–40), $Q_3 = 40 + \\frac{30 - 24}{12} \\times 10 = 45$ (class 40–50).',
                'So, $\\text{IQR} = 45 - 25 = 20$ and $\\text{QD} = 10$.',
                'Now, the grouped range of the limits is $60 - 10 = 50$ — two and a half times the IQR.',
                'Now, the mean is $\\frac{1400}{40} = 35$, one mark below the median 36: a mild left lean of the centre.',
                'Hence the receipt is Q1 = 25, Q2 = 36, Q3 = 45, IQR = 20, QD = 10; the middle half spans a 20-mark window inside a 50-mark span, and the mean 35 sits just under the median 36.',
              ],
              answer: 'Q1 = 25, Q2 = 36, Q3 = 45; IQR = 20, QD = 10; grouped range 60 − 10 = 50; the mean 35 sits below the median 36',
            },
            {
              q: 'Prove the shift and scale laws for quartiles and witness both on the pinned frames: add 5 to every value of D1, and double every value of D3. Then explain why a value sitting exactly on the fence is legal.',
              solution: [
                'Prove the shift law: adding $c$ preserves order, so every position keeps its observation — but that observation is now $x_{(k)} + c$, so each quartile moves by exactly $c$ and the IQR, a difference, is unchanged.',
                'Witness: D1 + 5 has quartiles $11.75, 16, 20.75$ — each old quartile plus 5 — and the IQR stays 9.',
                'Prove the scale law: multiplying by $k > 0$ also preserves order, so each order statistic becomes $k \\cdot x_{(k)}$, the quartiles multiply by $k$, and so does the IQR.',
                'Witness: D3 doubled has quartiles 6, 14, 20 — the old 3, 7, 10 times 2 — and the IQR is $14 = 2 \\times 7$.',
                'Now, the fence law: an observation is flagged only when it lies strictly beyond $Q_3 + 1.5 \\cdot \\text{IQR}$, so a value sitting exactly on the fence is legal — Exercise 13\u2019s whisker at 24 stays, and a value at the fence would ride the whisker.',
                'Hence spread scales with the units but not with the shifts, and the fence is exclusive: D1 + 5 keeps IQR 9, D3 × 2 has IQR 14, and a fence-sitting value is never a dot.',
              ],
              answer: 'D1 + 5: quartiles 11.75, 16, 20.75 with IQR 9 unchanged; D3 × 2: quartiles 6, 14, 20 with IQR 14 = 2 × 7; a value exactly on the fence is legal',
            },
          ],
        },
      ],
    },
  ],
}

