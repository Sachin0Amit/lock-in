import type { Chapter, Lesson } from '../../../types'

/**
 * Statistics — chapter 3 "Dispersion" (OPENED + CLOSED COMPLETE by
 * the EXAM-GAP LANE RUN 10, 2026-12-11 — the owner's internet-research
 * gap directive, rotation slot 1: mathematics — the ALL-SUBJECTS cycle
 * restarts; the whole chapter as a four-seat swarm, one lesson per seat;
 * the LANE'S FIRST FOUR-SEAT FIRST-TRY SWARM — three seats green on their
 * first reports and the fourth verified from its staged remains).
 *
 * The four seats: 3.1 'Range, Quartiles and Box Plots' (stat301 —
 * 132/132 from the staged remains of a context-dead seat, 7,912 words,
 * 4 body + 4 solution figures; the (n+1) quartile convention pinned,
 * G1 introduced as the chapter's shared table with quartiles 25/36/45
 * all exact, the D2 outlier prosecuted at fence 19.625); 3.2 'Mean
 * Deviation' (stat302 — 117/117, 8,042 words, 4 + 4 figures; the
 * minimality theorem 24/7 < 172/49 proved and witnessed, the grouped
 * three-anchor ladder 10.7 < 10.8 < 11.2 with the class-mark warn);
 * 3.3 'Variance and Standard Deviation, Derived' (stat303 — 105/105,
 * 7,554 words, 4 + 3 figures; the computational identity DERIVED,
 * G1's sigma^2 = 150 = 5 sqrt(6) by both routes, the shift/scale laws
 * witnessed); 3.4 'The Coefficient of Variation' (stat304 — 109/109,
 * 7,387 words, 4 + 3 figures; the A/B same-sigma contrast 14.14% vs
 * 17.68%, the X/Y consistency verdict, the Celsius/Fahrenheit
 * zero-shift trap 25% -> 13.24%, the grouped CVs 34.99% vs 48.72%).
 *
 * THE PIN REGISTER: docs/research/stat-ch03-wip/pin_check_stat301.py
 * (202/202 GREEN pre-prose) — D1/D2/D3 the box-plot frames, G1 the
 * chapter's shared grouped table (quartiles 25/36/45, mean 35, sigma^2
 * 150), the MD frames (172/49 vs 24/7; the grouped ladder), the
 * variance frames (8, 7, 150), the CV frames (14.14/17.68, 18.18/12.86,
 * 25->13.24, 34.99 vs 48.72), the ten whole-book quiz keys pairwise
 * distinct and library-fresh. Engine law held: verify-first, all four
 * engines green before assembly. The assembler keeps the c31/f31
 * palette + each seat's prefixed helpers (stat3A/stat3B/stat3C/stat3D);
 * the shipped lesson objects are byte-pass-through from the parts.
 */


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


/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only),    */
/* copied verbatim from the chapter exemplar and renamed c31/f31       */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* stat3B SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, never a hyphen before a digit)              */
/* ------------------------------------------------------------------ */
const r31 = (v: number): number => Math.round(v * 10) / 10

const stat3BTxt = (
  x: number, y: number, s: string,
  size = 13, color = c31.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r31(x)}" y="${r31(y)}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat3BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c31.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${r31(x1)}" y1="${r31(y1)}" x2="${r31(x2)}" y2="${r31(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat3BDot = (x: number, y: number, color = c31.ink, r = 4): string =>
  `<circle cx="${r31(x)}" cy="${r31(y)}" r="${r}" fill="${color}"/>`

const stat3BRing = (x: number, y: number, color = c31.green, r = 10): string =>
  `<circle cx="${r31(x)}" cy="${r31(y)}" r="${r}" fill="${c31.panel}" stroke="${color}" stroke-width="2"/>`

const stat3BBar = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8, opacity = 1,
): string =>
  `<rect x="${r31(x)}" y="${r31(y)}" width="${r31(w)}" height="${r31(h)}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat3BRail = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8,
): string =>
  `<rect x="${r31(x)}" y="${r31(y)}" width="${r31(w)}" height="${r31(h)}" rx="10" fill="${fill}" fill-opacity="0.6" stroke="${stroke}" stroke-width="${sw}"/>`

const r21 = (v: number): number => Math.round(v * 10) / 10

const stat3BHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r21(x)},${r21(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat3BArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c31.orange, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat3BLine(x1, y1, x2, y2, color, w, dash) + stat3BHead(x2, y2, a, color, 8.5)
}

const stat3BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE PINNED DATASETS — every number computed in the engine first     */
/* ------------------------------------------------------------------ */
/* D1 — the ungrouped frame of lesson 3.2 (n = 7) */
const D1B = [3, 4, 7, 8, 10, 12, 16]
/* D6 — the grouped frame reused from chapter 2 (N = 40) */
const D6_CLASSES = ['10–20', '20–30', '30–40', '40–50', '50–60']
const F6 = [5, 7, 10, 11, 7]
const MID6 = [15, 25, 35, 45, 55]

/* ------------------------------------------------------------------ */
/* F1 — the V-curve of MD(c) on D1: integer anchors 4..13 plotted      */
/* exactly, minimum ring at c = 8, the mean 60/7 ≈ 8.57 marked just    */
/* right of the minimum                                                */
/* ------------------------------------------------------------------ */
const stat3BVcurveFig = (): string => {
  const W = 720, H = 380
  const X = (c: number): number => 70 + 57 * (c - 3.5)
  const Y = (m: number): number => 320 - 110 * (m - 3.2)
  const p: string[] = []
  p.push(stat3BTxt(360, 26, 'the V-curve of MD(c) on D1: integer anchors 4 to 13', 13, c31.ink, 'middle', '700'))
  // axes
  p.push(stat3BLine(70, 320, 640, 320, c31.green, 2.5))
  p.push(stat3BLine(70, 80, 70, 320, c31.green, 2))
  p.push(stat3BTxt(52, 92, 'MD(c)', 12, c31.tealInk, 'end', '700'))
  p.push(stat3BTxt(664, 342, 'anchor c →', 12, c31.tealInk, 'middle', '700'))
  // y ticks
  for (const m of [3.5, 4, 4.5, 5]) {
    p.push(stat3BLine(64, Y(m), 70, Y(m), c31.tealInk, 1.6))
    p.push(stat3BTxt(56, Y(m) + 4, String(m), 11.5, c31.tealInk, 'end', '600'))
  }
  // the exact integer-anchor points 4..13
  const cs = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
  const pts = cs.map((c) => [X(c), Y(sumAbs(D1B, c))] as [number, number])
  p.push(`<polyline points="${pts.map(([x, y]) => `${r31(x)},${r31(y)}`).join(' ')}" fill="none" stroke="${c31.tealInk}" stroke-width="2.8"/>`)
  for (const [x, y] of pts) p.push(stat3BDot(x, y, c31.tealInk, 5))
  // x tick labels
  for (const c of cs) {
    p.push(stat3BLine(X(c), 320, X(c), 326, c31.tealInk, 1.6))
    p.push(stat3BTxt(X(c), 342, String(c), 11.5, c31.tealInk, 'middle', '600'))
  }
  // minimum ring at the median 8
  p.push(stat3BRing(X(8), Y(24 / 7), c31.orange, 10))
  p.push(stat3BLine(336, 297, 424, 310, c31.amber, 1.6))
  p.push(stat3BTxt(430, 312, 'minimum 24/7 ≈ 3.43 at the median 8', 12, c31.orange, 'start', '700'))
  // the mean anchor 60/7, marked just right of the minimum
  p.push(stat3BLine(X(60 / 7), 74, X(60 / 7), Y(172 / 49) - 8, c31.amber, 1.6, '4 4'))
  p.push(stat3BDot(X(60 / 7), Y(172 / 49), c31.orange, 5.5))
  p.push(stat3BTxt(360, 60, 'mean anchor 60/7 ≈ 8.57: MD = 172/49 ≈ 3.51', 12, c31.orange, 'middle', '700'))
  p.push(stat3BTxt(360, 370, 'the V bottoms at the median 8; the mean 8.57 sits just right of the minimum', 12, c31.teal, 'middle', '600'))
  return stat3BSvg(W, H, 'The V-curve of the mean deviation MD of c on dataset D1: ten exact integer anchors from 4 to 13 plotted and joined, the minimum ringed at the median 8 with MD 24 over 7, and the mean anchor 60 over 7 marked just right of the minimum with MD 172 over 49', p)
}

/* Σ|x − c| over D1 (integer arithmetic) */
function sumAbs(data: number[], c: number): number {
  return data.reduce((s, x) => s + Math.abs(x - c), 0) / 7
}

/* ------------------------------------------------------------------ */
/* F2 — the two-ruler contrast: the mean-anchor ruler 172/49 ≈ 3.5102  */
/* against the median-anchor ruler 168/49 ≈ 3.4286                     */
/* ------------------------------------------------------------------ */
const stat3BRulersFig = (): string => {
  const W = 680, H = 300
  const p: string[] = []
  p.push(stat3BTxt(340, 26, 'two rulers on the same data: mean anchor versus median anchor', 13, c31.ink, 'middle', '700'))
  // the mean-anchor ruler
  p.push(stat3BRail(150, 80, 421.2, 34, c31.panel, c31.tealInk, 1.8))
  p.push(stat3BTxt(142, 102, 'mean anchor', 12, c31.tealInk, 'end', '700'))
  p.push(stat3BTxt(560, 102, '172/49 ≈ 3.5102', 12.5, c31.tealInk, 'end', '700'))
  // the median-anchor ruler
  p.push(stat3BRail(150, 150, 411.4, 34, c31.panel2, c31.orange, 1.8))
  p.push(stat3BTxt(142, 172, 'median anchor', 12, c31.orange, 'end', '700'))
  p.push(stat3BTxt(550, 172, '168/49 ≈ 3.4286', 12.5, c31.orange, 'end', '700'))
  // the end ticks and the gap
  p.push(stat3BLine(571.2, 72, 571.2, 196, c31.amber, 1.6, '4 4'))
  p.push(stat3BLine(561.4, 142, 561.4, 196, c31.tealInk, 1.6, '4 4'))
  p.push(stat3BTxt(340, 224, 'the gap: 172/49 − 168/49 = 4/49 ≈ 0.08 marks', 12.5, c31.amber, 'middle', '700'))
  p.push(stat3BTxt(340, 254, 'for symmetric data the rulers coincide; D1 leans right, so the median anchors tighter', 12, c31.teal, 'middle', '600'))
  return stat3BSvg(W, H, 'Two rulers contrast: the mean-anchor ruler 172 over 49 about 3.5102 and the shorter median-anchor ruler 168 over 49 about 3.4286, with the gap of 4 over 49 noted and the honest note that symmetric data make the two rulers coincide', p)
}

/* ------------------------------------------------------------------ */
/* F3 — the grouped three-anchor ladder: three rails carrying their    */
/* f·|x − a| sums 428, 432, 448, all divided by N = 40                 */
/* ------------------------------------------------------------------ */
const stat3BLadderFig = (): string => {
  const W = 680, H = 340
  const p: string[] = []
  p.push(stat3BTxt(340, 26, 'the grouped three-anchor ladder: 428, 432, 448 over N = 40', 13, c31.ink, 'middle', '700'))
  const rail = (y: number, name: string, work: string, val: string): void => {
    p.push(stat3BRail(40, y, 480, 56, c31.panel, c31.green, 1.8))
    p.push(stat3BTxt(60, y + 24, name, 12.5, c31.ink, 'start', '700'))
    p.push(stat3BTxt(60, y + 44, work, 12, c31.tealInk, 'start', '600'))
    p.push(stat3BArrow(528, y + 28, 576, y + 28, c31.orange, 2.4))
    p.push(stat3BBar(584, y + 8, 88, 40, c31.panel2, c31.orange, 2))
    p.push(stat3BTxt(628, y + 33, val, 14, c31.orange, 'middle', '700'))
  }
  rail(52, 'anchor = mean 37', 'Σf·|x − 37| = 110 + 84 + 20 + 88 + 126 = 428', '10.7')
  rail(140, 'anchor = median 38', 'Σf·|x − 38| = 115 + 91 + 30 + 77 + 119 = 432', '10.8')
  rail(228, 'anchor = mode 42', 'Σf·|x − 42| = 135 + 119 + 70 + 33 + 91 = 448', '11.2')
  p.push(stat3BTxt(340, 306, 'the computed median route 10.8 EXCEEDS the mean route 10.7', 12, c31.red, 'middle', '700'))
  p.push(stat3BTxt(340, 328, 'the honest ladder: 10.7 < 10.8 < 11.2 — class marks smooth the table', 12, c31.teal, 'middle', '600'))
  return stat3BSvg(W, H, 'The grouped three-anchor ladder: three rails for the mean 37, median 38 and mode 42 carrying their weighted absolute-deviation sums 428, 432 and 448, each divided by 40 to land on 10.7, 10.8 and 11.2, with the honest-ladder note', p)
}

/* ------------------------------------------------------------------ */
/* F4 — the kink-versus-parabola pair: |x − c| with the kink ringed,   */
/* beside the smooth (x − c)² bowl                                     */
/* ------------------------------------------------------------------ */
const stat3BKinkParabFig = (): string => {
  const W = 720, H = 320
  const p: string[] = []
  p.push(stat3BTxt(360, 22, 'why squares win the calculus game: kink versus smooth bowl', 13, c31.ink, 'middle', '700'))
  // left panel — the V
  p.push(stat3BTxt(190, 46, 'the V: y = |x − c|', 12.5, c31.tealInk, 'middle', '700'))
  p.push(stat3BLine(50, 240, 330, 240, c31.green, 2.5))
  p.push(stat3BLine(60, 110, 190, 240, c31.tealInk, 2.8))
  p.push(stat3BLine(190, 240, 320, 110, c31.tealInk, 2.8))
  p.push(stat3BRing(190, 240, c31.orange, 10))
  p.push(stat3BTxt(190, 272, 'the kink: no slope at the minimum', 12, c31.orange, 'middle', '700'))
  p.push(stat3BTxt(190, 300, 'no derivative at the kink', 12, c31.teal, 'middle', '600'))
  // right panel — the parabola
  p.push(stat3BTxt(540, 46, 'the square: y = (x − c)²', 12.5, c31.orange, 'middle', '700'))
  p.push(stat3BLine(400, 240, 680, 240, c31.green, 2.5))
  const dpar = [-65, -52, -39, -26, -13, 0, 13, 26, 39, 52, 65]
  const ppts = dpar.map((d) => [540 + d, 240 - 130 * (d / 65) * (d / 65)] as [number, number])
  p.push(`<polyline points="${ppts.map(([x, y]) => `${r31(x)},${r31(y)}`).join(' ')}" fill="none" stroke="${c31.orange}" stroke-width="2.8"/>`)
  p.push(stat3BDot(540, 240, c31.tealInk, 5))
  p.push(stat3BTxt(540, 272, 'smooth: differentiable everywhere', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3BTxt(540, 300, 'squares are loyal to the mean', 12, c31.teal, 'middle', '600'))
  return stat3BSvg(W, H, 'The kink versus the smooth bowl: left, the V of y equals the absolute value of x minus c with its kink ringed at the minimum; right, the smooth parabola y equals x minus c squared, differentiable everywhere, drawn through eleven sampled points', p)
}

/* ------------------------------------------------------------------ */
/* S1 (Ex6) — the |x − 60/7| fraction column of D1, seven boxes and    */
/* the receipt 172/7                                                   */
/* ------------------------------------------------------------------ */
const stat3BFracColFig = (): string => {
  const W = 700, H = 230
  const p: string[] = []
  p.push(stat3BTxt(350, 24, 'the |x − 60/7| column of D1', 12.5, c31.ink, 'middle', '700'))
  const xs = [3, 4, 7, 8, 10, 12, 16]
  const fr = ['39/7', '32/7', '11/7', '4/7', '10/7', '24/7', '52/7']
  for (let i = 0; i < 7; i++) {
    const x = 52 + 90 * i
    p.push(stat3BBar(x, 52, 78, 32, c31.panel, c31.green, 1.6))
    p.push(stat3BTxt(x + 39, 72, String(xs[i]!), 12.5, c31.ink, 'middle', '700'))
    p.push(stat3BArrow(x + 39, 88, x + 39, 112, c31.amber, 1.6))
    p.push(stat3BBar(x, 116, 78, 32, c31.panel2, c31.orange, 1.6))
    p.push(stat3BTxt(x + 39, 136, fr[i]!, 12.5, c31.orange, 'middle', '700'))
  }
  p.push(stat3BTxt(350, 180, '39 + 32 + 11 + 4 + 10 + 24 + 52 = 172', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3BTxt(350, 206, 'Σ|x − mean| = 172/7, so MD = 172/7 ÷ 7 = 172/49 ≈ 3.51', 12, c31.tealInk, 'middle', '600'))
  return stat3BSvg(W, H, 'The fraction column of exercise 6: the seven values 3 to 16 above their absolute distances from the mean 60 over 7, namely 39 over 7 down to 52 over 7, summing to 172 over 7 and giving MD 172 over 49', p)
}

/* ------------------------------------------------------------------ */
/* S2 (Ex9) — the grouped three-anchor ladder fragment, compressed     */
/* ------------------------------------------------------------------ */
const stat3BGroupMiniFig = (): string => {
  const W = 640, H = 250
  const p: string[] = []
  p.push(stat3BTxt(320, 24, 'the three-anchor ladder of D6, compressed', 12.5, c31.ink, 'middle', '700'))
  const rail = (y: number, work: string, val: string): void => {
    p.push(stat3BRail(40, y, 360, 40, c31.panel, c31.green, 1.6))
    p.push(stat3BTxt(60, y + 24, work, 12, c31.tealInk, 'start', '600'))
    p.push(stat3BArrow(408, y + 20, 444, y + 20, c31.orange, 2.2))
    p.push(stat3BBar(452, y, 80, 40, c31.panel2, c31.orange, 1.8))
    p.push(stat3BTxt(492, y + 24, val, 13, c31.orange, 'middle', '700'))
  }
  rail(44, 'f·|x − 37|: 110+84+20+88+126 = 428', '10.7')
  rail(104, 'f·|x − 38|: 115+91+30+77+119 = 432', '10.8')
  rail(164, 'f·|x − 42|: 135+119+70+33+91 = 448', '11.2')
  p.push(stat3BTxt(320, 232, 'the honest ladder: 10.7 < 10.8 < 11.2', 12, c31.teal, 'middle', '600'))
  return stat3BSvg(W, H, 'The compressed grouped ladder of exercise 9: three rails with weighted absolute sums 428, 432 and 448 landing on 10.7, 10.8 and 11.2, with the honest-ladder note beneath', p)
}

/* ------------------------------------------------------------------ */
/* S3 (Ex14) — the V fragment: the rises 1/7 away from the median 8    */
/* and 1/14 for the half-step to 8.5                                   */
/* ------------------------------------------------------------------ */
const stat3BVFragmentFig = (): string => {
  const W = 640, H = 270
  const X = (c: number): number => 130 + 60 * (c - 7)
  const Y = (m: number): number => 210 - 120 * (m - 3.3)
  const p: string[] = []
  p.push(stat3BTxt(320, 24, 'the V fragment on D1: rises away from the median 8', 12.5, c31.ink, 'middle', '700'))
  p.push(`<polyline points="${X(7)},${r31(Y(25 / 7))} ${X(8)},${r31(Y(24 / 7))} ${X(9)},${r31(Y(25 / 7))}" fill="none" stroke="${c31.tealInk}" stroke-width="2.8"/>`)
  p.push(stat3BDot(X(7), Y(25 / 7), c31.tealInk, 5))
  p.push(stat3BDot(X(9), Y(25 / 7), c31.tealInk, 5))
  p.push(stat3BRing(X(8), Y(24 / 7), c31.orange, 9))
  p.push(stat3BDot(X(8.5), Y(3.5), c31.orange, 5))
  p.push(stat3BTxt(130, 160, '25/7', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3BTxt(250, 160, '25/7', 12, c31.tealInk, 'middle', '700'))
  p.push(stat3BTxt(190, 222, '24/7', 12, c31.orange, 'middle', '700'))
  p.push(stat3BTxt(300, 186, 'MD(8.5) = 3.5', 12, c31.orange, 'start', '700'))
  p.push(stat3BLine(90, 240, 310, 240, c31.green, 2.5))
  for (const c of [7, 8, 9]) p.push(stat3BLine(X(c), 236, X(c), 244, c31.tealInk, 1.6))
  p.push(stat3BTxt(320, 258, 'the anchors 7, 8, 9: MD runs 25/7 → 24/7 → 25/7; the half-step to 8.5 costs 1/14', 12, c31.teal, 'middle', '600'))
  return stat3BSvg(W, H, 'The V fragment of exercise 14: anchors 7, 8 and 9 with mean deviations 25 over 7, 24 over 7 and 25 over 7, the minimum ringed at 8, the half-anchor 8.5 dotted at 3.5, and the note that each unit step away from 8 raises MD by 1 over 7', p)
}

/* ------------------------------------------------------------------ */
/* S4 (Ex15) — the crown contrast: the V crowns the median, the        */
/* square crowns the mean                                              */
/* ------------------------------------------------------------------ */
const stat3BCrownFig = (): string => {
  const W = 640, H = 250
  const p: string[] = []
  p.push(stat3BTxt(320, 24, 'the crown contrast: two sums, two champions', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3BRail(40, 48, 380, 44, c31.panel, c31.tealInk, 1.6))
  p.push(stat3BTxt(60, 76, 'Σ|x − 8| = 24  <  Σ|x − 60/7| = 172/7 ≈ 24.57', 12, c31.tealInk, 'start', '700'))
  p.push(stat3BArrow(448, 70, 488, 70, c31.orange, 2.2))
  p.push(stat3BBar(496, 50, 128, 36, c31.panel2, c31.orange, 1.8))
  p.push(stat3BTxt(560, 72, 'the median wins', 12, c31.orange, 'middle', '700'))
  p.push(stat3BRail(40, 118, 380, 44, c31.panel, c31.tealInk, 1.6))
  p.push(stat3BTxt(60, 146, 'Σ(x − 60/7)² ≈ 123.71  <  Σ(x − 8)² = 126', 12, c31.tealInk, 'start', '700'))
  p.push(stat3BArrow(448, 140, 488, 140, c31.orange, 2.2))
  p.push(stat3BBar(496, 120, 128, 36, c31.panel2, c31.orange, 1.8))
  p.push(stat3BTxt(560, 142, 'the mean wins', 12, c31.orange, 'middle', '700'))
  p.push(stat3BTxt(320, 208, 'the absolute value crowns the median; the square crowns the mean (Lesson 3.3)', 12, c31.teal, 'middle', '600'))
  return stat3BSvg(W, H, 'The crown contrast of exercise 15: the absolute-value sum is 24 at the median against about 24.57 at the mean, so the median wins, while the squared sum is about 123.71 at the mean against 126 at the median, so the mean wins', p)
}


/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* stat3C SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, never a hyphen before a digit)              */
/* ------------------------------------------------------------------ */
const r31C = (v: number): number => Math.round(v * 10) / 10

const stat3CTxt = (
  x: number, y: number, s: string,
  size = 13, color = c31.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r31C(x)}" y="${r31C(y)}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat3CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c31.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${r31C(x1)}" y1="${r31C(y1)}" x2="${r31C(x2)}" y2="${r31C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat3CDot = (x: number, y: number, color = c31.ink, r = 4): string =>
  `<circle cx="${r31C(x)}" cy="${r31C(y)}" r="${r}" fill="${color}"/>`

const stat3CBar = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8, opacity = 1,
): string =>
  `<rect x="${r31C(x)}" y="${r31C(y)}" width="${r31C(w)}" height="${r31C(h)}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat3CRail = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8,
): string =>
  `<rect x="${r31C(x)}" y="${r31C(y)}" width="${r31C(w)}" height="${r31C(h)}" rx="10" fill="${fill}" fill-opacity="0.6" stroke="${stroke}" stroke-width="${sw}"/>`

const stat3CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r31C(x)},${r31C(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat3CArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c31.orange, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat3CLine(x1, y1, x2, y2, color, w, dash) + stat3CHead(x2, y2, a, color, 8.5)
}

const stat3CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE PINNED FRAMES — every number computed here in code, never       */
/* eyeballed (engine v-stat303.ts recomputes them all)                 */
/* ------------------------------------------------------------------ */
/* D1 — the pristine frame of lesson 3.3 */
const P1 = [2, 4, 6, 8, 10]
const P1_SQ = [16, 4, 0, 4, 16]
/* D2 — ch.2's study-hours frame reused */
const P2 = [3, 5, 7, 4, 6, 2, 9, 8, 5, 11]
/* G1 — the chapter's shared grouped frame */
const G1FC = [6, 8, 10, 12, 4]
const G1_MID = [15, 25, 35, 45, 55]

/* ------------------------------------------------------------------ */
/* F1 — the squared-deviation AREA picture on D1: each deviation       */
/* drawn as a literal square of area (x − 6)², five areas 16/4/0/4/16  */
/* totalling 40, the caption "σ² = 40 ÷ 5 = 8 = the average square"    */
/* ------------------------------------------------------------------ */
const stat3CSquaresFig = (): string => {
  const W = 720, H = 340
  const CX = [100, 230, 360, 490, 620]
  const BASE = 200
  const p: string[] = []
  p.push(stat3CTxt(360, 26, 'the five squares of D1: each deviation drawn at its true area', 13, c31.ink, 'middle', '700'))
  p.push(stat3CLine(60, BASE, 660, BASE, c31.green, 3))
  const sides = [56, 28, 0, 28, 56]
  const values = ['x = 2', 'x = 4', 'x = 6', 'x = 8', 'x = 10']
  const areas = ['16', '4', '0', '4', '16']
  for (let i = 0; i < 5; i++) {
    const cx = CX[i]!
    const s = sides[i]!
    p.push(stat3CTxt(cx, 128, values[i]!, 12.5, c31.ink, 'middle', '700'))
    if (s > 0) {
      const fill = i % 2 === 0 ? c31.panel : c31.panel2
      const stroke = i % 2 === 0 ? c31.orange : c31.amber
      p.push(stat3CBar(cx - s / 2, BASE - s, s, s, fill, stroke, 2.2))
    } else {
      p.push(stat3CDot(cx, BASE - 3, c31.orange, 3.5))
    }
    p.push(stat3CTxt(cx, 222, areas[i]!, 13, s > 0 ? c31.orange : c31.tealInk, 'middle', '700'))
  }
  p.push(stat3CTxt(360, 262, 'Σ(x − 6)² = 16 + 4 + 0 + 4 + 16 = 40', 12, c31.tealInk, 'middle', '600'))
  p.push(stat3CTxt(360, 296, 'σ² = 40 ÷ 5 = 8 — the average square', 13, c31.orange, 'middle', '700'))
  return stat3CSvg(W, H, 'Squared-deviation area picture for dataset D1: five values 2, 4, 6, 8, 10 each drawn as a literal square of area (x minus 6) squared, the areas 16, 4, 0, 4 and 16 totalling 40, with the verdict sigma squared equals 40 divided by 5 equals 8, the average square', p)
}

/* ------------------------------------------------------------------ */
/* F2 — the two-ruler computational bridge on D2: the definitional     */
/* ruler (70 ÷ 10 = 7) and the computational ruler (430 ÷ 10 − 36 = 7) */
/* as two rails landing on the same badge                              */
/* ------------------------------------------------------------------ */
const stat3CBridgeFig = (): string => {
  const W = 720, H = 300
  const p: string[] = []
  p.push(stat3CTxt(360, 26, 'two rulers, one variance: the bridge on D2', 13, c31.ink, 'middle', '700'))
  const rail = (y: number, name: string, work: string): void => {
    p.push(stat3CRail(40, y, 460, 60, c31.panel, c31.green, 1.8))
    p.push(stat3CTxt(60, y + 22, name, 12.5, c31.ink, 'start', '700'))
    p.push(stat3CTxt(60, y + 44, work, 12, c31.tealInk, 'start', '600'))
    p.push(stat3CArrow(508, y + 30, 556, y + 30, c31.orange, 2.4))
    p.push(stat3CBar(564, y + 10, 96, 40, c31.panel2, c31.orange, 2))
    p.push(stat3CTxt(612, y + 35, '7', 14, c31.orange, 'middle', '700'))
  }
  rail(56, 'the definitional ruler', 'Σ(x − 6)² = 70  →  σ² = 70 ÷ 10')
  rail(150, 'the computational ruler', 'Σx² = 430  →  σ² = 430 ÷ 10 − 36 = 43 − 36')
  p.push(stat3CTxt(360, 262, 'different labour, same number: σ² = 7, so σ = √7 ≈ 2.6458', 12, c31.teal, 'middle', '600'))
  return stat3CSvg(W, H, 'Two-ruler computational bridge for dataset D2: the definitional ruler sums the squared deviations to 70 and divides by 10; the computational ruler takes sum of x squared 430, divides by 10 and subtracts 36; both arrows land on the same variance 7', p)
}

/* ------------------------------------------------------------------ */
/* F3 — the G1 step-deviation ladder: the u, fu and fu² columns as     */
/* three rails with their sums 0 and 60 and the final variance 150     */
/* ------------------------------------------------------------------ */
const stat3CLadderFig = (): string => {
  const W = 740, H = 330
  const p: string[] = []
  p.push(stat3CTxt(370, 26, 'the step-deviation ladder of G1: three rails, two sums, one variance', 13, c31.ink, 'middle', '700'))
  const rail = (y: number, name: string, work: string, badge: string): void => {
    p.push(stat3CRail(40, y, 500, 58, c31.panel, c31.green, 1.8))
    p.push(stat3CTxt(60, y + 20, name, 12.5, c31.ink, 'start', '700'))
    p.push(stat3CTxt(60, y + 42, work, 12, c31.tealInk, 'start', '600'))
    p.push(stat3CBar(560, y + 10, 120, 38, c31.panel2, c31.orange, 2))
    p.push(stat3CTxt(620, y + 34, badge, 13, c31.orange, 'middle', '700'))
  }
  rail(50, 'the u rail', 'u = (x − 35) ÷ 10 = −2, −1, 0, 1, 2', 'weights f')
  rail(134, 'the fu rail', 'fu = −12, −8, 0, 12, 8,  Σfu = 0', 'Σfu = 0')
  rail(218, 'the fu² rail', 'fu² = 24, 8, 0, 12, 16,  Σfu² = 60', 'Σfu² = 60')
  p.push(stat3CBar(270, 288, 200, 32, c31.panel2, c31.orange, 2.2))
  p.push(stat3CTxt(370, 309, 'σ² = 100 × (60 ÷ 40 − 0) = 150', 13.5, c31.orange, 'middle', '700'))
  return stat3CSvg(W, H, 'Step-deviation ladder for grouped frame G1: three rails carrying the u column minus 2 to 2, the fu column with sum 0, and the fu squared column with sum 60, ending in the verdict sigma squared equals 100 times 60 fortieths equals 150', p)
}

/* ------------------------------------------------------------------ */
/* F4 — the shift/scale strip: three mini number lines — original      */
/* σ² 8, shifted +5 σ² still 8, scaled ×2 σ² 32 quadrupled             */
/* ------------------------------------------------------------------ */
const stat3CShiftScaleFig = (): string => {
  const W = 760, H = 340
  const p: string[] = []
  p.push(stat3CTxt(380, 26, 'the shift and the scale: what moves, what does not', 13, c31.ink, 'middle', '700'))
  const strip = (y: number, label: string, vals: number[], xf: (v: number) => number, badge: string): void => {
    p.push(stat3CTxt(60, y - 22, label, 12, c31.ink, 'start', '700'))
    p.push(stat3CLine(50, y, 600, y, c31.green, 2.5))
    for (const v of vals) {
      p.push(stat3CDot(xf(v), y, c31.tealInk, 6))
      p.push(stat3CTxt(xf(v), y + 24, String(v), 12, c31.tealInk, 'middle', '700'))
    }
    p.push(stat3CBar(620, y - 22, 120, 44, c31.panel2, c31.orange, 2))
    p.push(stat3CTxt(680, y + 7, badge, 13.5, c31.orange, 'middle', '700'))
  }
  strip(88, 'original [2, 4, 6, 8, 10]: mean 6, σ² = 8', P1, (v) => 80 + 50 * v, 'σ² = 8')
  strip(178, 'shifted by +5 [7, 9, 11, 13, 15]: mean 11, σ² still 8', P1.map((x) => x + 5), (v) => 80 + 36 * (v - 5), 'σ² = 8')
  strip(268, 'scaled by ×2 [4, 8, 12, 16, 20]: mean 12, σ² = 32 = 4 × 8', P1.map((x) => 2 * x), (v) => 80 + 26 * (v - 2), 'σ² = 32')
  return stat3CSvg(W, H, 'Shift and scale strip: three number lines showing the original values 2 to 10 with sigma squared 8, the shifted values 7 to 15 whose mean moved from 6 to 11 while sigma squared stayed 8, and the scaled values 4 to 20 whose sigma squared quadrupled to 32', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S1 (Ex6) — the G1 u/fu/fu² ladder fragment          */
/* ------------------------------------------------------------------ */
const stat3CULadderFig = (): string => {
  const W = 640, H = 250
  const p: string[] = []
  p.push(stat3CTxt(320, 24, 'the G1 ladder: midpoints step to u, then weight by f', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3CTxt(36, 82, 'u', 13, c31.ink, 'middle', '700'))
  p.push(stat3CTxt(36, 148, 'fu', 13, c31.orange, 'middle', '700'))
  p.push(stat3CTxt(36, 214, 'fu²', 13, c31.tealInk, 'middle', '700'))
  const uvals = ['−2', '−1', '0', '1', '2']
  const fuvals = ['−12', '−8', '0', '12', '8']
  const fu2vals = ['24', '8', '0', '12', '16']
  for (let i = 0; i < 5; i++) {
    const x = 60 + 104 * i
    p.push(stat3CBar(x, 58, 80, 36, c31.panel, c31.green, 1.6))
    p.push(stat3CTxt(x + 40, 82, uvals[i]!, 12.5, c31.ink, 'middle', '600'))
    p.push(stat3CBar(x, 124, 80, 36, c31.panel2, c31.orange, 1.6))
    p.push(stat3CTxt(x + 40, 148, fuvals[i]!, 12.5, c31.orange, 'middle', '700'))
    p.push(stat3CBar(x, 190, 80, 36, c31.panel, c31.teal, 1.6))
    p.push(stat3CTxt(x + 40, 214, fu2vals[i]!, 12.5, c31.tealInk, 'middle', '700'))
  }
  p.push(stat3CTxt(320, 240, 'f = 6, 8, 10, 12, 4  →  Σfu = 0,  Σfu² = 60', 12, c31.tealInk, 'middle', '600'))
  return stat3CSvg(W, H, 'Ladder fragment for exercise 6: the u column minus 2 to 2 weighted by the frequencies 6, 8, 10, 12, 4 gives the fu column with sum 0 and the fu squared column with sum 60', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S2 (Ex7) — the two-ruler bridge fragment            */
/* ------------------------------------------------------------------ */
const stat3CBridgeMiniFig = (): string => {
  const W = 620, H = 240
  const p: string[] = []
  p.push(stat3CTxt(310, 24, 'both rulers on D2: 70 ÷ 10 and 430 ÷ 10 − 36', 12.5, c31.ink, 'middle', '700'))
  const rail = (y: number, name: string, work: string): void => {
    p.push(stat3CRail(36, y, 420, 56, c31.panel, c31.green, 1.8))
    p.push(stat3CTxt(56, y + 22, name, 12, c31.ink, 'start', '700'))
    p.push(stat3CTxt(56, y + 42, work, 12, c31.tealInk, 'start', '600'))
    p.push(stat3CArrow(464, y + 28, 494, y + 28, c31.orange, 2.4))
    p.push(stat3CBar(502, y + 8, 80, 40, c31.panel2, c31.orange, 2))
    p.push(stat3CTxt(542, y + 33, '7', 14, c31.orange, 'middle', '700'))
  }
  rail(44, 'definitional', 'Σ(x − 6)² = 70  →  70 ÷ 10')
  rail(128, 'computational', 'Σx² = 430  →  43 − 36')
  p.push(stat3CTxt(310, 216, 'σ² = 7 either way, so σ = √7 ≈ 2.6458', 12, c31.teal, 'middle', '600'))
  return stat3CSvg(W, H, 'Bridge fragment for exercise 7: the definitional ruler divides the sum of squares 70 by 10 and the computational ruler computes 43 minus 36; both land on the variance 7', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S3 (Ex10) — the shift/scale mini strip              */
/* ------------------------------------------------------------------ */
const stat3CShiftMiniFig = (): string => {
  const W = 640, H = 240
  const p: string[] = []
  p.push(stat3CTxt(320, 24, 'doubling the data squares the variance', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3CTxt(50, 52, 'original: σ² = 8', 12, c31.ink, 'start', '700'))
  p.push(stat3CLine(50, 72, 380, 72, c31.green, 2.2))
  for (const v of P1) {
    p.push(stat3CDot(80 + 28 * v, 72, c31.tealInk, 5))
    p.push(stat3CTxt(80 + 28 * v, 96, String(v), 11.5, c31.tealInk, 'middle', '600'))
  }
  p.push(stat3CBar(480, 50, 120, 40, c31.panel, c31.green, 2))
  p.push(stat3CTxt(540, 75, 'σ² = 8', 13, c31.ink, 'middle', '700'))
  p.push(stat3CTxt(50, 142, 'scaled ×2: σ² = 32 = 4 × 8', 12, c31.orange, 'start', '700'))
  p.push(stat3CLine(50, 162, 380, 162, c31.amber, 2.2))
  for (const v of P1.map((x) => 2 * x)) {
    p.push(stat3CDot(80 + 14 * v, 162, c31.orange, 5))
    p.push(stat3CTxt(80 + 14 * v, 186, String(v), 11.5, c31.orange, 'middle', '700'))
  }
  p.push(stat3CBar(480, 140, 120, 40, c31.panel2, c31.orange, 2))
  p.push(stat3CTxt(540, 165, 'σ² = 32', 13, c31.orange, 'middle', '700'))
  p.push(stat3CTxt(320, 216, 'σ scales by 2, σ² scales by 2² = 4', 12, c31.teal, 'middle', '600'))
  return stat3CSvg(W, H, 'Mini strip for exercise 10: the original line with values 2 to 10 and sigma squared 8, and the doubled line with values 4 to 20 and sigma squared 32, showing sigma scaling by 2 and the variance by 4', p)
}

/* ================================================================== */
/* LESSON 3.3 — Variance and Standard Deviation, Derived               */
/* ================================================================== */


/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* stat3D SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, never a hyphen before a digit)              */
/* ------------------------------------------------------------------ */
const r31D = (v: number): number => Math.round(v * 10) / 10

const stat3DTxt = (
  x: number, y: number, s: string,
  size = 13, color = c31.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r31D(x)}" y="${r31D(y)}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat3DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c31.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${r31D(x1)}" y1="${r31D(y1)}" x2="${r31D(x2)}" y2="${r31D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat3DDot = (x: number, y: number, color = c31.ink, r = 4): string =>
  `<circle cx="${r31D(x)}" cy="${r31D(y)}" r="${r}" fill="${color}"/>`

const stat3DRing = (x: number, y: number, color = c31.green, r = 10): string =>
  `<circle cx="${r31D(x)}" cy="${r31D(y)}" r="${r}" fill="${c31.panel}" stroke="${color}" stroke-width="2"/>`

const stat3DBar = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8, opacity = 1,
): string =>
  `<rect x="${r31D(x)}" y="${r31D(y)}" width="${r31D(w)}" height="${r31D(h)}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat3DRail = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8,
): string =>
  `<rect x="${r31D(x)}" y="${r31D(y)}" width="${r31D(w)}" height="${r31D(h)}" rx="10" fill="${fill}" fill-opacity="0.6" stroke="${stroke}" stroke-width="${sw}"/>`

const stat3DHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r31D(x)},${r31D(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat3DArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c31.orange, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat3DLine(x1, y1, x2, y2, color, w, dash) + stat3DHead(x2, y2, a, color, 8.5)
}

const stat3DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE PINNED DATASETS — every number computed here in code, never     */
/* eyeballed (engine v-stat304.ts recomputes them all)                 */
/* ------------------------------------------------------------------ */
const PA = [40, 45, 50, 55, 60]
const PB = [30, 35, 40, 45, 50]
const PX = [40, 60, 70, 50, 55]
const PY = [55, 45, 50, 60, 65]
const FC_F = [4, 6, 10, 8, 7, 5]
const FC_MID = [5, 15, 25, 35, 45, 55]

/* ------------------------------------------------------------------ */
/* F1 — the two-ruler contrast: the SAME sigma band 5*sqrt(2) drawn    */
/* on both scales, the relative bands 14.14% vs 17.68% boxed           */
/* ------------------------------------------------------------------ */
const stat3DTwoRulerFig = (): string => {
  const W = 768, H = 330
  const Xa = (v: number): number => 70 + (v - 28) * 8
  const Xb = (v: number): number => 70 + (v - 18) * 8
  const p: string[] = []
  p.push(stat3DTxt(384, 26, 'the two-ruler contrast: one sigma band, two levels, two CVs', 13, c31.ink, 'middle', '700'))
  // ruler A — mean 50
  p.push(stat3DRail(40, 80, 560, 64, c31.panel, c31.green, 1.8))
  p.push(stat3DTxt(56, 104, 'A', 13, c31.ink, 'middle', '700'))
  p.push(stat3DLine(70, 126, 400, 126, c31.green, 2.5))
  p.push(stat3DBar(189.4, 112, 113.1, 28, c31.panel2, c31.orange, 1.8))
  p.push(stat3DRing(246, 126, c31.orange, 10))
  p.push(stat3DTxt(246, 98, 'mean 50', 12, c31.orange, 'middle', '700'))
  for (const [v, x] of [[30, 86], [40, 166], [50, 246], [60, 326]] as Array<[number, number]>) {
    p.push(stat3DLine(x, 122, x, 130, c31.tealInk, 1.6))
    p.push(stat3DTxt(x, 142, String(v), 11.5, c31.tealInk, 'middle', '600'))
    p.push(stat3DDot(Xa(v), 126, c31.tealInk, 4.5))
  }
  p.push(stat3DTxt(246, 168, 'σ = 5√2 ≈ 7.0711', 11.5, c31.amber, 'middle', '700'))
  p.push(stat3DBar(620, 84, 100, 44, c31.panel2, c31.orange, 2))
  p.push(stat3DTxt(670, 112, 'CV = 14.14%', 13, c31.orange, 'middle', '700'))
  // ruler B — mean 40, the SAME band width
  p.push(stat3DRail(40, 190, 560, 64, c31.panel, c31.green, 1.8))
  p.push(stat3DTxt(56, 214, 'B', 13, c31.ink, 'middle', '700'))
  p.push(stat3DLine(70, 236, 400, 236, c31.green, 2.5))
  p.push(stat3DBar(209.4, 222, 113.1, 28, c31.panel2, c31.orange, 1.8))
  p.push(stat3DRing(246, 236, c31.orange, 10))
  p.push(stat3DTxt(246, 208, 'mean 40', 12, c31.orange, 'middle', '700'))
  for (const [v, x] of [[20, 86], [30, 166], [40, 246], [50, 326]] as Array<[number, number]>) {
    p.push(stat3DLine(x, 232, x, 240, c31.tealInk, 1.6))
    p.push(stat3DTxt(x, 252, String(v), 11.5, c31.tealInk, 'middle', '600'))
    p.push(stat3DDot(Xb(v), 236, c31.tealInk, 4.5))
  }
  p.push(stat3DTxt(246, 278, 'σ = 5√2 ≈ 7.0711 (the same band)', 11.5, c31.amber, 'middle', '700'))
  p.push(stat3DBar(620, 194, 100, 44, c31.panel2, c31.orange, 2))
  p.push(stat3DTxt(670, 222, 'CV = 17.68%', 13, c31.orange, 'middle', '700'))
  p.push(stat3DTxt(384, 306, 'the same σ band on both rulers — B is relatively wilder: 17.68% > 14.14%', 12, c31.teal, 'middle', '600'))
  return stat3DSvg(W, H, 'The two-ruler contrast for the A and B datasets: the same sigma band of width 5 root 2 drawn on the mean 50 scale and the mean 40 scale, with CV boxes 14.14 percent and 17.68 percent, showing B is relatively wilder', p)
}

/* ------------------------------------------------------------------ */
/* F2 — the X/Y face-off: two dot-rows about the same centre 55,       */
/* sigma 10 vs sigma 5*sqrt(2), the CV verdicts boxed                  */
/* ------------------------------------------------------------------ */
const stat3DFaceoffFig = (): string => {
  const W = 740, H = 350
  const X = (v: number): number => 80 + (v - 35) * 9.5
  const p: string[] = []
  p.push(stat3DTxt(370, 26, 'the face-off: same mean 55, different σ — the lower CV wins', 13, c31.ink, 'middle', '700'))
  p.push(stat3DLine(297.5, 90, 297.5, 280, c31.amber, 1.6, '4 4'))
  // row X
  p.push(stat3DBar(202.5, 106, 190, 28, c31.panel, c31.tealInk, 1.8))
  p.push(stat3DTxt(80, 124, 'X', 13, c31.tealInk, 'middle', '700'))
  for (const v of PX) {
    p.push(stat3DDot(X(v), 120, c31.tealInk, 6))
    p.push(stat3DTxt(X(v), v === 55 ? 92 : 96, String(v), 11.5, c31.tealInk, 'middle', '700'))
  }
  p.push(stat3DRing(297.5, 120, c31.tealInk, 10))
  p.push(stat3DTxt(420, 124, 'σ = 10', 12, c31.amber, 'start', '700'))
  p.push(stat3DBar(560, 96, 140, 50, c31.panel2, c31.tealInk, 2))
  p.push(stat3DTxt(630, 118, 'CV = 18.18%', 13, c31.tealInk, 'middle', '700'))
  p.push(stat3DTxt(630, 140, 'wilder', 11.5, c31.tealInk, 'middle', '600'))
  // row Y
  p.push(stat3DBar(225.3, 226, 144.4, 28, c31.panel2, c31.orange, 1.8))
  p.push(stat3DTxt(80, 244, 'Y', 13, c31.orange, 'middle', '700'))
  for (const v of PY) {
    p.push(stat3DDot(X(v), 240, c31.orange, 6))
    p.push(stat3DTxt(X(v), v === 55 ? 212 : 216, String(v), 11.5, c31.orange, 'middle', '700'))
  }
  p.push(stat3DRing(297.5, 240, c31.orange, 10))
  p.push(stat3DTxt(420, 244, 'σ = 5√2 ≈ 7.0711', 12, c31.amber, 'start', '700'))
  p.push(stat3DBar(560, 216, 140, 50, c31.panel2, c31.orange, 2))
  p.push(stat3DTxt(630, 238, 'CV = 12.86%', 13, c31.orange, 'middle', '700'))
  p.push(stat3DTxt(630, 260, 'more consistent', 11.5, c31.orange, 'middle', '700'))
  p.push(stat3DTxt(370, 320, 'same centre 55 — the relative spread alone decides: Y is the more consistent series', 12, c31.teal, 'middle', '600'))
  return stat3DSvg(W, H, 'The face-off of datasets X and Y: two dot rows sharing the centre 55 on a dashed guide, the sigma 10 band of X versus the narrower sigma 7.07 band of Y, with verdict boxes CV 18.18 percent wilder and CV 12.86 percent more consistent', p)
}

/* ------------------------------------------------------------------ */
/* F3 — the two-thermometers picture: the same sigma bar attached at   */
/* 20 deg C and at 68 deg F, the CV labels 25% vs 13.24%               */
/* ------------------------------------------------------------------ */
const stat3DThermoFig = (): string => {
  const W = 700, H = 380
  const T = (v: number): number => 260 - 4 * v
  const U = (v: number): number => 300 - 3 * v
  const p: string[] = []
  p.push(stat3DTxt(350, 26, 'the zero-shift trap: one climate, two CVs', 13, c31.ink, 'middle', '700'))
  // Celsius thermometer
  p.push(stat3DTxt(200, 108, 'Celsius', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3DBar(192, 120, 16, 160, c31.paper, c31.green, 2))
  p.push(stat3DBar(186, 160, 28, 40, c31.panel, c31.orange, 1.8))
  p.push(stat3DBar(195, 180, 10, 100, c31.orange, c31.orange, 1.2))
  p.push(`<circle cx="200" cy="300" r="20" fill="${c31.orange}" stroke="${c31.tealInk}" stroke-width="2"/>`)
  p.push(stat3DLine(186, 180, 214, 180, c31.orange, 2))
  for (const v of [0, 5, 10, 15, 20, 25]) {
    p.push(stat3DLine(184, T(v), 192, T(v), c31.tealInk, 1.6))
    p.push(stat3DTxt(178, T(v) + 4, String(v), 11.5, c31.tealInk, 'end', '600'))
  }
  p.push(stat3DTxt(250, 162, 'σ = 5°C', 12, c31.amber, 'start', '700'))
  p.push(stat3DTxt(250, 184, 'mean 20°C', 12, c31.orange, 'start', '700'))
  p.push(stat3DTxt(200, 344, 'CV = 5/20 × 100 = 25%', 12.5, c31.tealInk, 'middle', '700'))
  // the same-climate arrow
  p.push(stat3DArrow(240, 205, 460, 205, c31.orange, 2.4, '6 5'))
  p.push(stat3DTxt(350, 221, 'the same climate', 11.5, c31.amber, 'middle', '700'))
  // Fahrenheit thermometer
  p.push(stat3DTxt(500, 58, 'Fahrenheit', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3DBar(492, 80, 16, 220, c31.paper, c31.green, 2))
  p.push(stat3DBar(486, 69, 28, 54, c31.panel, c31.orange, 1.8))
  p.push(stat3DBar(495, 96, 10, 204, c31.orange, c31.orange, 1.2))
  p.push(`<circle cx="500" cy="320" r="20" fill="${c31.orange}" stroke="${c31.tealInk}" stroke-width="2"/>`)
  p.push(stat3DLine(486, 96, 514, 96, c31.orange, 2))
  for (const v of [0, 20, 40, 60]) {
    p.push(stat3DLine(484, U(v), 492, U(v), c31.tealInk, 1.6))
    p.push(stat3DTxt(478, U(v) + 4, String(v), 11.5, c31.tealInk, 'end', '600'))
  }
  p.push(stat3DTxt(550, 78, 'σ = 9°F', 12, c31.amber, 'start', '700'))
  p.push(stat3DTxt(550, 100, 'mean 68°F', 12, c31.orange, 'start', '700'))
  p.push(stat3DTxt(500, 352, 'CV = 9/68 × 100 ≈ 13.24%', 12.5, c31.tealInk, 'middle', '700'))
  p.push(stat3DTxt(350, 374, 'the spread rescales ×1.8, the zero re-anchors — the CV collapses from 25% to 13.24%', 12, c31.teal, 'middle', '600'))
  return stat3DSvg(W, H, 'Two thermometers holding the same climate: the Celsius tube shows mean 20 degrees with the sigma 5 band 15 to 25 and CV 25 percent, the Fahrenheit tube shows mean 68 with the sigma 9 band 59 to 77 and CV 13.24 percent, joined by a same-climate arrow', p)
}

/* ------------------------------------------------------------------ */
/* F4 — the grouped CV bars: G1 34.99% vs the ch.2 table 48.72%        */
/* ------------------------------------------------------------------ */
const stat3DGroupedBarsFig = (): string => {
  const W = 640, H = 320
  const p: string[] = []
  p.push(stat3DTxt(320, 22, 'the grouped verdict: two CV bars', 13, c31.ink, 'middle', '700'))
  p.push(stat3DLine(60, 170, 580, 170, c31.sep, 1.4, '4 4'))
  p.push(stat3DTxt(52, 174, '20%', 11.5, c31.tealInk, 'end', '600'))
  p.push(stat3DLine(60, 90, 580, 90, c31.sep, 1.4, '4 4'))
  p.push(stat3DTxt(52, 94, '40%', 11.5, c31.tealInk, 'end', '600'))
  p.push(stat3DLine(60, 250, 580, 250, c31.green, 2.5))
  p.push(stat3DBar(130, 110, 120, 140, c31.teal, c31.tealInk, 1.8, 0.75))
  p.push(stat3DTxt(190, 98, '34.99%', 13, c31.tealInk, 'middle', '700'))
  p.push(stat3DBar(340, 55, 120, 195, c31.panel2, c31.orange, 2))
  p.push(stat3DTxt(400, 44, '48.72%', 13, c31.orange, 'middle', '700'))
  p.push(stat3DTxt(190, 272, 'G1 (the 3.1 + 3.3 table)', 11.5, c31.ink, 'middle', '700'))
  p.push(stat3DTxt(190, 292, 'mean 35, σ = 5√6 ≈ 12.2474', 11.5, c31.tealInk, 'middle', '600'))
  p.push(stat3DTxt(400, 272, 'ch. 2 table', 11.5, c31.ink, 'middle', '700'))
  p.push(stat3DTxt(400, 292, 'mean 30.75, σ ≈ 14.9812', 11.5, c31.tealInk, 'middle', '600'))
  p.push(stat3DTxt(320, 314, 'the ch. 2 group is relatively more spread: 48.72% against 34.99%', 12, c31.teal, 'middle', '600'))
  return stat3DSvg(W, H, 'Two grouped CV bars against a percent axis: the G1 table bar at 34.99 percent and the chapter 2 forty student table bar at 48.72 percent, with means and sigmas beneath, the chapter 2 group relatively more spread', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S1 (Ex7) — the face-off fragment                    */
/* ------------------------------------------------------------------ */
const stat3DFaceMiniFig = (): string => {
  const W = 620, H = 230
  const X = (v: number): number => 70 + (v - 40) * 8
  const p: string[] = []
  p.push(stat3DTxt(310, 24, 'the X/Y face-off: same mean 55, lower CV wins', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3DLine(190, 50, 190, 190, c31.amber, 1.6, '4 4'))
  p.push(stat3DBar(110, 66, 160, 28, c31.panel, c31.tealInk, 1.8))
  p.push(stat3DTxt(46, 84, 'X', 12.5, c31.tealInk, 'middle', '700'))
  for (const v of PX) p.push(stat3DDot(X(v), 80, c31.tealInk, 5.5))
  p.push(stat3DRing(190, 80, c31.tealInk, 9))
  p.push(stat3DTxt(420, 84, 'CV = 18.18%', 12, c31.tealInk, 'start', '700'))
  p.push(stat3DBar(133.4, 136, 113.2, 28, c31.panel2, c31.orange, 1.8))
  p.push(stat3DTxt(46, 154, 'Y', 12.5, c31.orange, 'middle', '700'))
  for (const v of PY) p.push(stat3DDot(X(v), 150, c31.orange, 5.5))
  p.push(stat3DRing(190, 150, c31.orange, 9))
  p.push(stat3DTxt(420, 154, 'CV = 12.86%', 12, c31.orange, 'start', '700'))
  p.push(stat3DTxt(310, 200, 'Y is the more consistent: 12.86% < 18.18%', 12, c31.teal, 'middle', '600'))
  return stat3DSvg(W, H, 'Face-off fragment for exercise 7: the X row and the Y row about the shared centre 55, the Y band narrower, verdicts CV 18.18 percent and CV 12.86 percent', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S2 (Ex8) — the same-sigma band fragment             */
/* ------------------------------------------------------------------ */
const stat3DBandMiniFig = (): string => {
  const W = 640, H = 230
  const X = (v: number): number => 60 + (v - 20) * 3.4
  const p: string[] = []
  p.push(stat3DTxt(320, 24, 'the same σ = 9 band, two levels', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3DLine(60, 100, 320, 100, c31.green, 2.5))
  p.push(stat3DBar(91.8, 86, 61.2, 28, c31.panel2, c31.orange, 1.8))
  p.push(stat3DRing(122.4, 100, c31.orange, 9))
  p.push(stat3DTxt(122.4, 70, 'mean 36', 12, c31.orange, 'middle', '700'))
  for (const v of [20, 40, 60, 80]) {
    p.push(stat3DLine(X(v), 96, X(v), 104, c31.tealInk, 1.6))
    p.push(stat3DTxt(X(v), 118, String(v), 11.5, c31.tealInk, 'middle', '600'))
  }
  p.push(stat3DTxt(330, 104, 'CV = 25%', 12, c31.amber, 'start', '700'))
  p.push(stat3DLine(60, 180, 320, 180, c31.green, 2.5))
  p.push(stat3DBar(214.2, 166, 61.2, 28, c31.panel2, c31.orange, 1.8))
  p.push(stat3DRing(244.8, 180, c31.orange, 9))
  p.push(stat3DTxt(244.8, 150, 'mean 72', 12, c31.orange, 'middle', '700'))
  for (const v of [20, 40, 60, 80]) {
    p.push(stat3DLine(X(v), 176, X(v), 184, c31.tealInk, 1.6))
    p.push(stat3DTxt(X(v), 198, String(v), 11.5, c31.tealInk, 'middle', '600'))
  }
  p.push(stat3DTxt(330, 184, 'CV = 12.5%', 12, c31.amber, 'start', '700'))
  p.push(stat3DTxt(320, 220, 'same spread, different level — the lower level doubles the CV', 12, c31.teal, 'middle', '600'))
  return stat3DSvg(W, H, 'Band fragment for exercise 8: the same sigma 9 band drawn on the mean 36 ruler with CV 25 percent and on the mean 72 ruler with CV 12.5 percent', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S3 (Ex12) — the grouped CV bars fragment            */
/* ------------------------------------------------------------------ */
const stat3DBarsMiniFig = (): string => {
  const W = 560, H = 250
  const p: string[] = []
  p.push(stat3DTxt(260, 24, 'the grouped CV bars', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3DLine(50, 200, 510, 200, c31.green, 2.5))
  p.push(stat3DBar(110, 95, 120, 105, c31.teal, c31.tealInk, 1.8, 0.75))
  p.push(stat3DTxt(170, 83, '34.99%', 12.5, c31.tealInk, 'middle', '700'))
  p.push(stat3DBar(310, 54, 120, 146, c31.panel2, c31.orange, 2))
  p.push(stat3DTxt(380, 44, '48.72%', 12.5, c31.orange, 'middle', '700'))
  p.push(stat3DTxt(170, 220, 'G1', 11.5, c31.ink, 'middle', '700'))
  p.push(stat3DTxt(370, 220, 'ch. 2 table', 11.5, c31.ink, 'middle', '700'))
  p.push(stat3DTxt(280, 242, 'routes agree: σ² = 224.4375 both ways', 12, c31.teal, 'middle', '600'))
  return stat3DSvg(W, H, 'CV bars fragment for exercise 12: the G1 bar at 34.99 percent and the chapter 2 table bar at 48.72 percent with the two routes agreeing on sigma squared 224.4375', p)
}

/* ================================================================== */
/* LESSON 3.4 — The Coefficient of Variation                            */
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

export const lessonStat302: Lesson = {
  id: 'stat-mean-deviation',
  number: '3.2',
  title: 'Mean Deviation',
  concepts: [
    'mean deviation',
    'absolute deviation',
    'deviation about the mean',
    'deviation about the median',
    'minimality of the median',
    'grouped mean deviation',
    'class-mark smoothing',
  ],
  objectives: [
    'Define the mean deviation $\\text{MD}(a) = \\frac{\\sum |x_i - a|}{n}$ about any anchor $a$ and compute it about the mean and about the median',
    'Prove and apply the minimality theorem: $\\sum |x_i - a|$ is minimized at the median, and witness the V-curve on the pinned data',
    'Compute the mean deviation of grouped data about the mean, the median and the mode from class marks, and state honestly what class-mark smoothing does to the minimality verdict',
    'Explain why the absolute value obstructs calculus (the kink) and why the squared deviation wins the minimization game — the bridge to Lesson 3.3',
  ],
  prerequisites: ['stat-range-quartiles-and-box-plots', 'stat-the-mean-ungrouped-and-grouped'],
  sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Position to Distance: Pricing the Spread' },
    {
      kind: 'para',
      text: 'Lesson 3.1 built the positional instruments of dispersion: the range, the quartiles, the interquartile range and the box plot. They are honest tools, but they are positional — they look only at ORDER. The range measures the span between the two extreme values and ignores the middle $n - 2$ observations entirely: a dataset of a hundred readings could shuffle every interior value and the range would not blink. The quartile deviation does better by ignoring only the outer halves, but it still prices the spread from four positions and never asks what the typical observation is doing. Neither instrument answers the question an examiner actually asks: how far, ON AVERAGE, do the values sit from their centre?',
    },
    {
      kind: 'para',
      text: 'That question has a direct, honest answer, and this lesson builds it. The mean deviation of a dataset about an anchor $a$ is the average distance from $a$: add up how far each observation sits from the anchor, divide by the count. Distances are never negative, so the instrument cannot be fooled by cancellations — and that is precisely why it exists. Lesson 2.1 proved the deviation identity, $\\sum (x - \\bar{x}) = 0$: signed deviations about the mean cancel to exactly zero, which is the defining beauty of the mean but also its blind spot as a spread meter. A spread meter built from signed deviations would always read zero. The mean deviation breaks the cancellation on purpose: it measures the same arms, but refuses to let a left arm cancel a right arm.',
    },
    {
      kind: 'para',
      text: 'Two datasets run through the whole lesson, both inherited so the chapter keeps one continuous story. D1 is the ungrouped engine, the seven values $3, 4, 7, 8, 10, 12, 16$ — small enough for every fraction to be printed and checked, awkward enough (its mean is $60/7$, not a whole number) to show that the craft survives ugly means. D6 is the grouped frame of chapter 2: five classes from 10 to 60 with frequencies $5, 7, 10, 11, 7$, the 40-student table whose mean 37, median 38 and mode 42 are already pinned. Every number printed in this lesson is computed in the verify-first engine before any prose was written; the exercises then turn the same crafts loose on fifteen questions graded L1 to L6.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the mean deviation is the honest first spread meter',
      text: 'The mean deviation answers, in one number, the question a range cannot: what is the typical distance from the centre? It uses every observation, it cannot be dragged to infinity by one extreme value the way the range can, and it works identically about any anchor you choose — the mean, the median, the mode, or a guess. That freedom of anchor is not a loose end; it is the lesson\u2019s crown theorem. Of all possible anchors, exactly one minimizes the average distance, and it is not the mean.',
    },
    /* -------------------------------------------------------------- */
    /* 2. absolute deviation, defined                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Absolute Deviation, Defined' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Mean deviation about an anchor',
      text: 'For a dataset of $n$ observations $x_1, x_2, \\ldots, x_n$ and any constant $a$ (the ANCHOR), the mean deviation of the data about $a$ is the average of the absolute distances from $a$. Thus, in symbols, $\\text{MD}(a) = \\frac{\\sum_{i=1}^{n} |x_i - a|}{n}$. The quantity $|x_i - a|$ is the ABSOLUTE DEVIATION of $x_i$ from $a$ — the distance, with the sign stripped. When $a = \\bar{x}$ the result is called the deviation about the mean; when $a$ is the median, the deviation about the median. For grouped data with frequencies $f_i$ on class marks $x_i$, the definition becomes $\\text{MD}(a) = \\frac{\\sum f_i |x_i - a|}{\\sum f_i}$.',
    },
    {
      kind: 'para',
      text: 'The absolute value deserves a paragraph of respect, because everything in this lesson turns on it. A distance is a non-negative quantity: the value 3 sits $5.57$ from the mean $8.57$, and it makes no sense to let that be $-5.57$ — the observation is not less present for lying on the left. The signed deviation $x_i - a$ records direction; the absolute deviation $|x_i - a|$ records magnitude alone. Lesson 2.1 exploited direction beautifully: the signed deviations about the mean cancel, and that cancellation defined the mean. But the same cancellation makes signed deviations useless as a spread meter. The mean deviation strips the signs and adds what is left — the raw material of distance.',
    },
    {
      kind: 'para',
      text: 'Re-witness the cancellation on the new frame before breaking it. The signed deviations of D1 about its mean $60/7$ are, over the common denominator 7: $3 - 60/7 = -39/7$, then $-32/7$, $-11/7$, $-4/7$, $10/7$, $24/7$ and $52/7$. Sum the numerators: $-39 - 32 - 11 - 4 + 10 + 24 + 52 = 0$. The identity holds on D1 exactly as it held on every chapter 2 frame — the left arms sum to $-86/7$ and the right arms to $+86/7$, and the see-saw balances at $60/7$ just as it balanced at 6 on the study-hours data. Now strip the signs: the absolute arms are $39/7$, $32/7$, $11/7$, $4/7$, $10/7$, $24/7$, $52/7$, and they sum to $172/7$, not zero. That sum, divided by $n = 7$, is the average distance from the mean — the first spread meter of the chapter.',
    },
    {
      kind: 'derivation',
      title: 'Why the absolute value: the cancellation obstruction',
      statement: 'Show that the signed sum cannot measure spread — $\\sum (x_i - a)$ vanishes at the mean — and that the absolute value is the minimal repair: for every anchor $a$, $\\text{MD}(a) \\ge |\\bar{x} - a|$, with equality $\\text{MD}(a) = 0$ only when all observations coincide with $a$.',
      steps: [
        {
          label: 'The signed sum is a centre-finder, not a spread meter',
          formula: '\\sum_{i=1}^{n} (x_i - a) = \\sum x_i - n a = n(\\bar{x} - a)',
          explanation: 'The signed sum factors neatly: it is n times the signed distance from the anchor to the mean. Setting it to zero hands back exactly one anchor — the mean, the deviation identity of Lesson 2.1 — and for spread it reads the same number zero at that anchor however wild the data.',
        },
        {
          label: 'The triangle inequality repairs the meter',
          formula: '\\sum |x_i - a| \\; \\ge \\; \\Big| \\sum (x_i - a) \\Big| \\; = \\; n \\, |\\bar{x} - a| \\quad \\Longrightarrow \\quad \\text{MD}(a) \\ge |\\bar{x} - a|',
          explanation: 'The absolute value of a sum never exceeds the sum of absolute values. Dividing by n: the average distance from any anchor is at least the distance from that anchor to the mean — and the signed version, which could cancel arms, is bounded below by a genuinely positive quantity.',
        },
        {
          label: 'Zero only for a constant dataset',
          formula: '\\text{MD}(a) = 0 \\iff |x_i - a| = 0 \\ \\text{for every } i \\iff x_1 = \\cdots = x_n = a',
          explanation: 'A sum of non-negative terms vanishes only when every term vanishes. So MD reads zero exactly when the data have no spread at all — the meter is faithful at the bottom of its scale, which the signed sum was not.',
        },
        {
          label: 'The cost of the repair — the kink',
          formula: 'g(t) = |t| \\text{ has no derivative at } t = 0',
          explanation: 'The repair is not free: the absolute value has a corner at zero, so MD(a) has a corner at every data value. The meter is honest but non-differentiable — the obstruction that Lesson 3.3\u2019s square is invented to remove.',
        },
      ],
      result: 'MD(a) ≥ |x̄ − a| ≥ 0 for every anchor, with MD(a) = 0 only for a constant dataset: the absolute value is the minimal edit that turns the cancelling signed sum into a faithful spread meter, at the price of a kink at every observation.',
    },
    {
      kind: 'para',
      text: 'One grammar point before the machinery starts. The mean deviation is always non-negative, and it is zero exactly when every observation equals the anchor — a dataset with no spread at all. It inherits its units from the data: marks give a mean deviation in marks, hours in hours. And it is defined for any anchor whatsoever, which makes MD a FUNCTION of the anchor. That function, $\\text{MD}(a)$ as $a$ slides along the number line, is the object this lesson studies: it has a shape, a minimum, and a story, and the shape is the letter V.',
    },
    /* -------------------------------------------------------------- */
    /* 3. MD about the mean — the ungrouped engine                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'MD about the Mean: the Ungrouped Engine' },
    {
      kind: 'para',
      text: 'Compute the mean deviation of D1 about its mean, line by line, with the fraction craft that keeps everything exact. The mean is $\\bar{x} = 60/7$, which is not one of the observations — the craft must survive that. Clear every deviation to the common denominator 7 by computing $7x - 60$ for each value: the numerators are $-39, -32, -11, -4, 10, 24, 52$. Strip the signs and the absolute-deviation numerators are $39, 32, 11, 4, 10, 24, 52$. Their sum is $172$, so $\\sum |x - \\bar{x}| = 172/7$, and the mean deviation about the mean is $\\text{MD}(\\bar{x}) = \\frac{172/7}{7} = \\frac{172}{49} \\approx 3.5102$.',
    },
    {
      kind: 'table',
      caption: 'The D1 working table: every value, its signed deviation from the mean 60/7 over the common denominator 7, and the absolute deviation. The signed column sums to 0 (the identity); the absolute column sums to 172 over 7, and MD about the mean is 172/49 ≈ 3.5102.',
      head: ['x', 'x − 60/7 (signed, over 7)', '|x − 60/7| (over 7)'],
      rows: [
        ['3', '−39', '39'],
        ['4', '−32', '32'],
        ['7', '−11', '11'],
        ['8', '−4', '4'],
        ['10', '+10', '10'],
        ['12', '+24', '24'],
        ['16', '+52', '52'],
        ['Total', 'Σ = 0 (the identity)', 'Σ = 172, so MD = 172/49 ≈ 3.5102'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the table like an auditor. The signed column is the chapter 2 story retold: it sums to zero, and no other anchor would make it sum to zero. The absolute column is the new story: it sums to $172/7 \\approx 24.5714$ total distance, and shared over the seven observations that is $172/49 \\approx 3.5102$ marks of average distance from the mean. Notice what the absolute column does to the largest observation: the 16, sitting far right of the mean, contributes $52/7 \\approx 7.43$ of distance — over thirty percent of the whole sum from a single value. The mean deviation sees every observation, but it does not weight the far ones by their square; that weighting is the variance\u2019s idea, and the contrast is built in the last section.',
    },
    {
      kind: 'para',
      text: 'The grouped version of the same craft waits until D6 arrives, but the grammar is worth stating now because it is a definition, not an approximation: each observation in a class of frequency $f$ contributes the same absolute deviation, so the sum gains $f$ copies of it, and $\\text{MD}(a) = \\frac{\\sum f|x - a|}{N}$ with $N = \\sum f$. Nothing about the anchor changes — only the counting. The engine of this lesson verifies both forms to the last fraction.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the minimality theorem                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Minimality Theorem: the Median Owns the V' },
    {
      kind: 'para',
      text: 'Here is the question that gives the lesson its crown: as the anchor $a$ slides along the number line, where does $\\text{MD}(a)$ bottom out? The mean is one candidate — it owns the signed identity. The mode is another. But slide $a$ through D1 and a clear shape emerges: the average distance falls as $a$ approaches the middle of the data from either side, bottoms out, and rises again. The shape is a V, and the bottom of the V is not at the mean. It is at the median.',
    },
    {
      kind: 'derivation',
      title: 'The minimality theorem: Σ|x − a| is minimized at the median',
      statement: 'For any dataset $x_1, \\ldots, x_n$, show that the sum of absolute distances $S(a) = \\sum |x_i - a|$ is minimized when $a$ is the median (for odd $n$, at the middle observation; for even $n$, anywhere between the two middle observations).',
      steps: [
        {
          label: 'Watch the slope as a crosses a data value',
          formula: 'S(a + \\varepsilon) - S(a) = (\\,\\#\\{x_i \\le a\\} - \\#\\{x_i > a\\}\\,)\\,\\varepsilon \\quad \\text{(for small } \\varepsilon > 0 \\text{ crossing no data point)}',
          explanation: 'Moving the anchor right by a small ε: every point on the left is left behind, so its distance GROWS by ε; every point on the right comes closer, so its distance SHRINKS by ε. The net change is (points not overtaken − points overtaken) × ε — the slope of S is the count below minus the count above.',
        },
        {
          label: 'Read the sign of the slope',
          formula: 'S \\text{ falls while } \\#\\{x_i > a\\} > \\#\\{x_i \\le a\\}, \\quad S \\text{ rises once } \\#\\{x_i \\le a\\} > \\#\\{x_i > a\\}',
          explanation: 'While more observations sit to the right of the anchor than are not yet overtaken, a small step right reduces the total distance; after the anchor passes the halfway count, each step right increases it.',
        },
        {
          label: 'The sign flips exactly at the median',
          formula: '\\#\\{x_i \\le a\\} = \\#\\{x_i > a\\} \\iff a = \\text{the median}',
          explanation: 'The median is precisely the point where the counts balance: half the data on each side. For odd n the flip happens at the middle observation — the slope jumps from negative to positive there, a kink, and S is minimal. For even n the slope is zero between the two middle observations: a flat segment, every point of which minimizes S.',
        },
        {
          label: 'Witness on D1',
          formula: 'S(a) = \\sum |x_i - a| \\text{ on } [3, 4, 7, 8, 10, 12, 16]',
          explanation: 'Between 7 and 8: three points left, four right — slope 3 − 4 = −1 (falling). Between 8 and 10: four left, three right — slope +1 (rising). The kink at 8, the middle observation, is the minimum: MD(8) = 24/7, and every step away from 8 in either direction costs distance.',
        },
      ],
      result: 'The sum of absolute distances is minimized at the median — the point where the counts of observations below and above balance. Hence MD is smallest about the median, for every dataset, always.',
    },
    {
      kind: 'para',
      text: 'The theorem deserves its numeric witness on D1, and the engine computes the whole ladder of integer anchors. About the mean $60/7$: $\\text{MD} = 172/49 \\approx 3.5102$. About the median 8: the distances are $5, 4, 1, 0, 2, 4, 8$, summing to 24, so $\\text{MD}(8) = 24/7 = 168/49 \\approx 3.4286$ — smaller, as the theorem promises. Step off the median and the V rises on both sides: $\\text{MD}(7) = \\text{MD}(9) = 25/7 \\approx 3.5714$, each a rise of exactly $1/7$ per unit step, the slope the count argument predicted (four points on one side, three on the other, difference 1, divided by $n = 7$). Even the half-anchor obeys: $\\text{MD}(8.5) = 24.5/7 = 3.5$ exactly, a rise of $1/14$ for a half-step.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the V-curve of MD(c) on D1. Every integer anchor from 4 to 13 is plotted exactly and joined; the minimum ring sits at the median 8 with MD = 24/7 ≈ 3.43, and the mean anchor 60/7 ≈ 8.57 is marked just right of the minimum with MD = 172/49 ≈ 3.51. Each unit step away from 8 costs 1/7 of average distance.',
      svg: stat3BVcurveFig(),
    },
    {
      kind: 'para',
      text: 'The theorem carries one refinement for even-sized datasets, and it is a kindness rather than a wrinkle. When $n$ is even there is no single middle observation, and the count argument shows the slope is zero on the whole segment between the two middle values: every anchor in that segment minimizes the sum, because any anchor inside it leaves exactly half the data on each side. Witness the six values $2, 4, 6, 8, 10, 12$ (Exercise 11): the middle pair is 6 and 8, and $\\text{MD}(6) = \\text{MD}(7) = \\text{MD}(8) = 18/6 = 3$ — a flat bottom, not a single point. Conventional reports still quote the median $7$ as the anchor, the midpoint of the segment, but the honest statement of the theorem is: the minimum of $\\sum|x - a|$ is attained on the whole middle segment for even $n$, and at the middle observation alone for odd $n$. D1, with seven values, is the odd case, and its minimum is the single kink at 8.',
    },
    {
      kind: 'para',
      text: 'Figure F1 draws the whole V from exact points, and two features deserve the eye. First, the minimum is at 8 — the median — and it is a genuine kink, not a smooth dip: the curve falls with slope $-1/7$ up to 8 and rises with slope $+1/7$ after, because between data points the count difference is constant. Second, the mean anchor $60/7 \\approx 8.57$ sits visibly to the RIGHT of the minimum: D1 leans right (its tail value 16 pulls the mean), and the mean is dragged off the bottom of the V by exactly that lean. On symmetric data the mean and median coincide, and the V would bottom exactly under the mean — a coincidence of shape, not a law of anchoring.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the two-ruler contrast                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two Rulers on One Dataset' },
    {
      kind: 'para',
      text: 'Put the two anchors side by side and read them as two rulers measuring the same data. The mean-anchor ruler reads $172/49 \\approx 3.5102$: on average, a value of D1 sits about 3.51 marks from the mean. The median-anchor ruler reads $168/49 \\approx 3.4286$: on average, a value sits about 3.43 marks from the median. The median ruler is shorter by $4/49 \\approx 0.0816$ marks — a small margin, but a strict one, and it is the minimality theorem made arithmetic: $168 < 172$ over the common denominator 49.',
    },
    { kind: 'figure', caption: 'Figure F2 — the two-ruler contrast. The mean-anchor ruler reads 172/49 ≈ 3.5102; the median-anchor ruler reads 168/49 ≈ 3.4286, shorter by 4/49 ≈ 0.08. The honest note: for symmetric data the two rulers coincide; D1 leans right, so the median anchors tighter.', svg: stat3BRulersFig() },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Which anchor should a report quote?',
      text: 'The minimality theorem says the median gives the smallest possible mean deviation, so a report that wants to advertise the tightest average distance anchors at the median. But the mean is the anchor that variance, standard deviation and least squares (Lessons 3.3 and 3.4) are built on, and for symmetric data the two rulers read identically. The honest practice is to say which anchor was used — "MD about the mean" or "MD about the median" — because on skewed data they differ, and the difference is itself a measure of the skew.',
    },
    {
      kind: 'para',
      text: 'The contrast also explains why textbooks print both numbers on the same worked example, and why examination keys accept only the anchor the question names. Compute MD about the mean when the question asked for the median and the answer is wrong by the lean of the data — here by $4/49$. The two-ruler vocabulary also pre-loads the next lesson: the variance and standard deviation are built exclusively on the mean, because squares have their own minimality theorem that crowns the mean, not the median. One instrument, one anchor; the anchor is part of the definition.',
    },
    {
      kind: 'para',
      text: 'For comparing spread across DIFFERENT units — marks against wages, hours against kilometres — the raw MD inherits the unit and cannot be compared directly. The standard repair is the coefficient of mean deviation: the MD divided by its anchor, a pure number. On D6 the mean-anchor coefficient is $\\frac{10.7}{37} \\approx 0.2892$; on D1 it is $\\frac{172/49}{60/7} = \\frac{301}{735} \\approx 0.4095$. The comparison is honest and a little surprising: D1 is relatively the wilder dataset — each value sits, on average, at roughly 41 percent of the mean away from the mean, against roughly 29 percent for the 40-student table. Two datasets, two units, one unit-free verdict; the same divide-by-the-anchor craft returns in Lesson 3.4 as the coefficient of variation, where the anchor is the mean and the spread is the standard deviation.',
    },
    /* -------------------------------------------------------------- */
    /* 6. the grouped MD and the honest ladder                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Grouped Mean Deviation: the Three-Anchor Ladder' },
    {
      kind: 'para',
      text: 'Now the grouped craft, on the chapter 2 table reused one more time. D6 records 40 students in five equal classes from 10 to 60: frequencies $5, 7, 10, 11, 7$ on class marks $15, 25, 35, 45, 55$. The chapter 2 pins stand: the mean is $\\sum fx / N = 1480/40 = 37$, the median is 38 (from $30 + \\frac{20 - 12}{10} \\times 10$), and the mode is 42 (from the modal class 40–50: $40 + \\frac{11 - 10}{22 - 10 - 7} \\times 10$). The grouped mean deviation about an anchor $a$ weights each class mark\u2019s distance by its frequency: $\\text{MD}(a) = \\frac{\\sum f \\cdot |x - a|}{N}$ with $N = 40$. Three anchors are natural — mean, median, mode — so the honest computation runs the table three times.',
    },
    {
      kind: 'table',
      caption: 'The D6 working table: class marks against frequencies, and the three absolute-deviation columns about the mean 37, the median 38 and the mode 42, each weighted by f. The three weighted sums are 428, 432 and 448, and division by N = 40 gives MD routes 10.7, 10.8 and 11.2 — the honest ladder.',
      head: ['Class', 'Mark x', 'f', '|x − 37|', 'f·|x − 37|', '|x − 38|', 'f·|x − 38|', '|x − 42|', 'f·|x − 42|'],
      rows: [
        ['10–20', '15', '5', '22', '110', '23', '115', '27', '135'],
        ['20–30', '25', '7', '12', '84', '13', '91', '17', '119'],
        ['30–40', '35', '10', '2', '20', '3', '30', '7', '70'],
        ['40–50', '45', '11', '8', '88', '7', '77', '3', '33'],
        ['50–60', '55', '7', '18', '126', '17', '119', '13', '91'],
        ['Total', '', 'N = 40', '', 'Σ = 428', '', 'Σ = 432', '', 'Σ = 448'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the three routes off the totals row. About the mean 37: $\\sum f|x - 37| = 110 + 84 + 20 + 88 + 126 = 428$, so $\\text{MD}(37) = 428/40 = 10.7$ marks. About the median 38: $115 + 91 + 30 + 77 + 119 = 432$, so $\\text{MD}(38) = 432/40 = 10.8$. About the mode 42: $135 + 119 + 70 + 33 + 91 = 448$, so $\\text{MD}(42) = 448/40 = 11.2$. Figure F3 lays the three routes out as a ladder of rails, each carrying its weighted sum and its division by 40.',
    },
    {
      kind: 'para',
      text: 'Walk the mean-anchor column once, class by class, to see how the weighted craft thinks. The lowest class mark 15 sits 22 below the mean 37, and its 5 students contribute 110 of distance — a heavy vote from a light class. The mark 25 contributes 84, the mark 35 (nearest the mean) a mere 20, and then the votes build again on the right: the mark 45 contributes 88 and the mark 55, sitting 18 above the mean with 7 students behind it, contributes 126 — the largest single vote on the table. The total 428 is thus a tug-of-war receipt: five pockets of distance, deepest at the edges, shallowest at the middle. Dividing by the 40 students converts the receipt into the per-student rate 10.7 marks, and the same walk about 38 and about 42 reshuffles the pockets without changing the shape — deepest at the edges, shallowest near the anchor — which is exactly why the three totals 428, 432 and 448 sit so close together.',
    },
    { kind: 'figure', caption: 'Figure F3 — the grouped three-anchor ladder. Three rails carry the weighted sums 428, 432 and 448 over N = 40 and land on 10.7, 10.8 and 11.2. The computed median route EXCEEDS the mean route — the honest ladder, and the warn of the next callout.', svg: stat3BLadderFig() },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The computed median route beats the mean route — the theorem is NOT broken',
      text: 'On D6 the ladder reads 10.7 < 10.8 < 11.2: the median route (10.8) EXCEEDS the mean route (10.7), the opposite of the ungrouped verdict. The minimality theorem is exact for UNGROUPED data — it ranks individual observations. A grouped table replaces each class by its class mark, smoothing away the positions inside the class; the smoothing shifts the computed minimizer to the class mark nearest the true median, not the true median itself. The grouped MD is a class-mark estimate, and on this table the smoothing happens to favour the mean anchor. Never quote "the median minimizes MD" from a grouped table\u2019s computed routes as if it were a theorem — it is an estimate of one, and here the estimate misses.',
    },
    {
      kind: 'para',
      text: 'The warn is worth a second pass, because it is the most examination-relevant subtlety in the lesson. The minimality theorem is a statement about individual observations: among all anchors, the median of the DATA minimizes the average distance. The grouped formula cannot see the data — only five class marks, each weighted by a frequency. It computes the mean deviation of the MARKS, not of the students. The true median of the 40 students lies somewhere in the median class; the formula evaluates at the smoothed value 38 produced by the interpolation recipe of chapter 2. The ladder 10.7 < 10.8 < 11.2 is therefore an honest report of what the formula does, not a refutation of anything: the theorem promises a minimum for raw data, and the formula delivers an estimate from smoothed data. An examiner who asks "why does the median route exceed the mean route here?" is testing exactly this paragraph.',
    },
    /* -------------------------------------------------------------- */
    /* 7. why squares win the calculus game                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why Squares Win the Calculus Game' },
    {
      kind: 'para',
      text: 'If the mean deviation is the honest average distance, why does the rest of statistics abandon it for the variance — the average SQUARED distance? The first reason is calculus, and it is visible in Figure F1. The V-curve of $\\text{MD}(a)$ is piecewise linear with a KINK at every data value: left of 8 it falls with slope $-1/7$, right of 8 it rises with slope $+1/7$, and at 8 the derivative does not exist. A minimization craft that sets derivatives to zero stalls at every kink — the absolute value $|x - a|$ has no derivative at $x = a$, so the machinery of "differentiate, equate, solve" cannot even start. Figure F4 draws the contrast: the V with its kink ringed, beside the smooth parabola $(x - a)^2$, whose derivative $-2(x - a)$ exists everywhere and vanishes at exactly one point.',
    },
    { kind: 'figure', caption: 'Figure F4 — the kink versus the smooth bowl. Left: the V of y = |x − c| has no slope at its minimum — the kink is ringed. Right: the square y = (x − c)² is differentiable everywhere, and its unique smooth minimum is where the calculus craft lives. The square also punishes big misses harder.', svg: stat3BKinkParabFig() },
    {
      kind: 'para',
      text: 'The second reason is the weighting. Squaring a distance punishes big misses disproportionately, and the effect can be witnessed on chapter 2\u2019s study-hours frame, the engine\u2019s shared witness. The ten deviations from the mean 6 include one large value: the student who studies 11 hours carries deviation $+5$. That single deviation is $5/22 \\approx 22.7\\%$ of the total absolute distance $\\sum|x - 6| = 22$ — a large but not dominating share. Square everything and the same deviation contributes $25$ of the total squared distance $\\sum(x - 6)^2 = 70$: a share of $25/70 \\approx 35.7\\%$. The square grew the outlier\u2019s vote from about 23 percent to about 36 percent. If big misses matter more than small ones — and for consistency questions they usually do — the square is the honest weight, and Lesson 3.3 builds the variance on exactly that.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two crowns, two champions — and the bridge to Lesson 3.3',
      text: 'On D1 the absolute-distance sum $\\sum|x - a|$ is minimized at the median 8 (24 against 172/7 ≈ 24.57 at the mean), but the squared sum $\\sum(x - a)^2$ is minimized at the MEAN 60/7 (6062/49 ≈ 123.71 against 126 at 8). The same dataset, two different champions: the V crowns the median, the parabola crowns the mean. The square\u2019s crown is smooth — a differentiable minimum — which is why variance, standard deviation and least squares all live at the mean. The mean deviation is not the wrong instrument; it is the right instrument with the wrong calculus.',
    },
    /* -------------------------------------------------------------- */
    /* 8. worked illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Illustration 1 — Find the mean deviation of the data 3, 4, 7, 8, 10, 12, 16 about the mean.',
      steps: [
        'Take: the mean is $\\bar{x} = \\frac{3 + 4 + 7 + 8 + 10 + 12 + 16}{7} = \\frac{60}{7}$.',
        'Now, clear the deviations to the common denominator 7: the numerators $7x - 60$ are $-39, -32, -11, -4, 10, 24, 52$.',
        'So, the absolute deviations are $\\frac{39}{7}, \\frac{32}{7}, \\frac{11}{7}, \\frac{4}{7}, \\frac{10}{7}, \\frac{24}{7}, \\frac{52}{7}$, and their sum is $\\frac{39 + 32 + 11 + 4 + 10 + 24 + 52}{7} = \\frac{172}{7}$.',
        'Hence $\\text{MD}(\\bar{x}) = \\frac{172/7}{7} = \\frac{172}{49} \\approx 3.5102$.',
        'Check the identity on the way: the signed numerators sum to $-39 - 32 - 11 - 4 + 10 + 24 + 52 = 0$, confirming the anchor is the true mean.',
      ],
      answer: 'MD about the mean = 172/49 ≈ 3.5102 (the absolute numerators sum to 172 over the common denominator 49).',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — Find the mean deviation of the same data about the median, and state the minimality verdict.',
      steps: [
        'Take: the data in order are 3, 4, 7, 8, 10, 12, 16, so the median is the 4th value, 8.',
        'Now, the absolute deviations from 8 are $|3 - 8| = 5$, then $4, 1, 0, 2, 4$ and $8$.',
        'So, $\\sum |x - 8| = 5 + 4 + 1 + 0 + 2 + 4 + 8 = 24$, and $\\text{MD}(8) = \\frac{24}{7} = \\frac{168}{49} \\approx 3.4286$.',
        'Compare the rulers: $\\frac{168}{49} < \\frac{172}{49}$ — the median anchor is tighter by $\\frac{4}{49}$.',
        'Hence the minimality theorem is witnessed: no anchor beats the median, and stepping to 7 or 9 already costs $\\frac{25}{7} > \\frac{24}{7}$.',
      ],
      answer: 'MD about the median = 24/7 = 168/49 ≈ 3.4286 < 172/49 — the median anchors tightest.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — For the grouped table D6 (classes 10–60, frequencies 5, 7, 10, 11, 7, N = 40, mean 37, median 38, mode 42), compute the mean deviation about each of the three anchors.',
      steps: [
        'Take the mean anchor first: $|x - 37| = 22, 12, 2, 8, 18$, weighted by $f = 5, 7, 10, 11, 7$ to give $110, 84, 20, 88, 126$.',
        'So, $\\sum f|x - 37| = 428$ and $\\text{MD}(37) = \\frac{428}{40} = 10.7$.',
        'Now, the median anchor: $|x - 38| = 23, 13, 3, 7, 17$, weighted to $115, 91, 30, 77, 119$, sum 432; hence $\\text{MD}(38) = \\frac{432}{40} = 10.8$.',
        'The mode anchor: $|x - 42| = 27, 17, 7, 3, 13$, weighted to $135, 119, 70, 33, 91$, sum 448; hence $\\text{MD}(42) = \\frac{448}{40} = 11.2$.',
        'Hence the honest ladder: $10.7 < 10.8 < 11.2$ — and the computed median route EXCEEDS the mean route, the class-mark smoothing warn.',
      ],
      answer: 'MD routes: about the mean 428/40 = 10.7, about the median 432/40 = 10.8, about the mode 448/40 = 11.2.',
    },
    {
      kind: 'example',
      title: 'Illustration 4 — The c-scan proof-witness: compute MD(6), MD(8) and MD(10) for D1 and locate the minimum of the V.',
      steps: [
        'Take MD(6): the distances are $3, 2, 1, 2, 4, 6, 10$, summing to 28, so $\\text{MD}(6) = \\frac{28}{7} = 4$.',
        'Now, MD(8): the distances are $5, 4, 1, 0, 2, 4, 8$, summing to 24, so $\\text{MD}(8) = \\frac{24}{7} \\approx 3.4286$.',
        'And MD(10): the distances are $7, 6, 3, 2, 0, 2, 6$, summing to 26, so $\\text{MD}(10) = \\frac{26}{7} \\approx 3.7143$.',
        'So, the scan reads $4 > 3.7143 > 3.4286$: the V falls toward 8, bottoms there, and rises — the minimum sits at the median.',
        'Hence the count argument is verified in numbers: three points left and four right of 7.5 give slope $-1/7$; four left and three right of 8.5 give slope $+1/7$; the kink at 8 is where the counts balance.',
      ],
      answer: 'MD(6) = 4 > MD(10) = 26/7 ≈ 3.71 > MD(8) = 24/7 ≈ 3.43 — the V bottoms at the median 8.',
    },
    /* -------------------------------------------------------------- */
    /* 9. properties + exam corner                                     */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Set the new instrument beside the chapter 3.1 instruments before leaving it. The range used two values and answered to one extreme; the quartile deviation used the middle half and ignored the tails by design. The mean deviation uses ALL $n$ values, weights each by its own distance, and cannot be forced to any value by a single extreme: move the 16 of D1 to 160 and the MD about the mean grows steadily and finitely, while the range explodes from 13 to 157. That robustness is the MD\u2019s quiet advantage in consistency questions, and the reason SSC and aptitude papers rank series by MD or by its coefficient: an instrument every observation votes in, with no single value able to seize it. What the MD lacks — differentiability, and the big-miss weighting — is precisely what Lesson 3.3\u2019s variance supplies, and the two instruments together bracket the honest question of spread: how far on average, and how far when misses are punished.',
    },
    { kind: 'heading', text: 'Properties of the Mean Deviation' },
    {
      kind: 'para',
      text: 'Harvest the working properties in one place, each a one-line theorem with a verified instance on the pinned data:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'MD is non-negative and is zero exactly when every observation equals the anchor — a dataset with no spread.',
        'MD uses every observation; unlike the range, no value is ignored (the 16 of D1 contributes 52/7 of the total distance).',
        'MD about the mean equals MD about the median on symmetric data: witness [1, 3, 5, 7, 9], where both anchors are 5 and MD = 12/5 = 2.4.',
        'The minimality theorem: Σ|x − a| is minimized at the median; on D1, MD(8) = 24/7 < MD(60/7) = 172/49 (Figure F1).',
        'For even n the minimum is a flat segment between the two middle observations: witness [2, 4, 6, 8, 10, 12], where MD(6) = MD(7) = MD(8) = 3.',
        'The grouped MD is a class-mark estimate: on D6 the honest ladder 10.7 < 10.8 < 11.2 puts the median route ABOVE the mean route (the warn callout).',
        'The absolute value has a kink at every data value, so MD resists calculus minimization; the squared deviation is smooth and crowns the mean (Figure F4, Lesson 3.3).',
      ],
    },
    {
      kind: 'para',
      text: 'A reading protocol for the whole lesson, in one breath: name the anchor, build the distance column, sum it, divide by $n$ (or by $N$), and only then interpret — checking first whether the data are symmetric (the rulers will coincide), skewed (the median ruler reads tighter), or grouped (the ladder is an estimate). Every exercise that follows is that protocol rehearsed at increasing speed.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where examinations put the mean deviation',
      text: 'JEE Main 2026 keeps Statistics as a compact, high-yield unit, and its mean-deviation items come in exactly three costumes: an ungrouped MD about the mean (a fraction column like Illustration 1, kept small so the arithmetic is the test), an MD about the median with the minimality fact quoted as a one-liner ("MD is least about the median"), and the grouped MD from a frequency table with the Σf·|x − a| route. A-Level Statistics and IB Mathematics AI 4.2 ask for average-distance computations with commentary on which anchor was used and why the median can beat the mean; the SSC and aptitude Data-Interpretation set runs consistency tables where MD (or its cousin, the coefficient of mean deviation MD ÷ anchor) ranks two series; CUET repeats the grouped table craft at speed. Two traps recur: forgetting to divide the absolute sum by n (option 24 for MD 24/7), and quoting the median-minimality theorem from a grouped table\u2019s computed routes, where class-mark smoothing can flip the order. All items in this lesson\u2019s exercise sets that mimic such formats are labelled exam-style; they are practice questions, not past-paper quotations.',
    },
    /* -------------------------------------------------------------- */
    /* 10. terms                                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vocabulary of Average Distance' },
    {
      kind: 'terms',
      items: [
        { term: 'Mean deviation', def: 'The average absolute distance of the observations from an anchor $a$: $\\text{MD}(a) = \\frac{\\sum |x_i - a|}{n}$ ungrouped, $\\frac{\\sum f|x - a|}{N}$ grouped. The honest first spread meter.' },
        { term: 'Absolute deviation', def: 'The distance $|x_i - a|$ of an observation from the anchor, sign stripped. Signed deviations cancel at the mean; absolute ones never cancel.' },
        { term: 'Anchor', def: 'Any constant $a$ from which distances are measured. The mean, median and mode are the natural anchors; MD is a function of the choice, and the choice must be reported.' },
        { term: 'Deviation about the mean', def: 'The mean deviation evaluated at the mean: $\\text{MD}(\\bar{x}) = \\frac{\\sum|x_i - \\bar{x}|}{n}$. On D1 it reads $172/49 \\approx 3.5102$.' },
        { term: 'Deviation about the median', def: 'The mean deviation evaluated at the median: on D1, $\\text{MD}(8) = 24/7 = 168/49 \\approx 3.4286$, the smallest value MD ever attains on that data.' },
        { term: 'Minimality of the median', def: 'The theorem that $\\sum|x_i - a|$ is minimized at the median: the slope of the sum is (count below − count above), which flips sign exactly at the median. For even $n$ the minimum is a flat segment between the middle pair.' },
        { term: 'Signed deviation', def: 'The directed quantity $x_i - \\bar{x}$. Its sum is the zero identity of Lesson 2.1; its absolute value is the raw material of this lesson.' },
        { term: 'Grouped mean deviation', def: 'The class-mark estimate $\\frac{\\sum f|x - a|}{N}$. It computes the MD of the marks, not of the students, and its minimizer can shift (the honest ladder).' },
        { term: 'Class mark smoothing', def: 'The replacement of each class\u2019s observations by the class mark. It makes grouped tables computable and bends the computed minimizer away from the true median — on D6, 10.8 > 10.7.' },
        { term: 'The kink', def: 'The corner of the V-curve at each data value: $|x - a|$ has no derivative at $x = a$, so calculus minimization stalls. The squared deviation is smooth, which is why Lesson 3.3 prefers it.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 11. formula cards                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Formula Cards' },
    { kind: 'formula', name: 'Mean deviation about any anchor (ungrouped)', latex: '\\text{MD}(a) = \\frac{\\sum_{i=1}^{n} |x_i - a|}{n}', note: 'Average absolute distance from a. D1 at the mean: 172/7 ÷ 7 = 172/49 ≈ 3.5102.' },
    { kind: 'formula', name: 'Mean deviation about the mean', latex: '\\text{MD}(\\bar{x}) = \\frac{\\sum |x_i - \\bar{x}|}{n}, \\quad \\bar{x} = \\frac{\\sum x_i}{n}', note: 'The standard report anchor. D1: mean 60/7, column 39/7 … 52/7, MD = 172/49 ≈ 3.5102.' },
    { kind: 'formula', name: 'Mean deviation about the median (minimality)', latex: '\\text{MD}(\\text{median}) = \\frac{\\sum |x_i - \\text{median}|}{n} \\; = \\; \\min_{a} \\, \\text{MD}(a)', note: 'The median minimizes the average distance. D1: 24/7 = 168/49 ≈ 3.4286 < 172/49.' },
    { kind: 'formula', name: 'Mean deviation of grouped data', latex: '\\text{MD}(a) = \\frac{\\sum f \\cdot |x - a|}{\\sum f} = \\frac{\\sum f \\cdot |x - a|}{N}', note: 'Class marks weighted by frequencies. D6: 428/40 = 10.7, 432/40 = 10.8, 448/40 = 11.2 (the honest ladder).' },
    { kind: 'formula', name: 'Coefficient of mean deviation', latex: '\\text{Coeff.} = \\frac{\\text{MD}(a)}{a}', note: 'A pure number for comparing spread across units. D6 about the mean: 10.7 ÷ 37 ≈ 0.289.' },
    { kind: 'formula', name: 'The V-slope (count law)', latex: '\\frac{d}{da} \\sum |x_i - a| = \\#\\{x_i \\le a\\} - \\#\\{x_i > a\\} \\; \\text{(away from data points)}', note: 'The count argument behind the minimality theorem; on D1 the slope jumps from −1/7 to +1/7 at the median 8.' },
    /* -------------------------------------------------------------- */
    /* 12. quiz                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check on the mean deviation',
      items: [
        {
          q: 'For D1 = [3, 4, 7, 8, 10, 12, 16], the mean deviation about the MEDIAN is:',
          options: [
            '172/49 ≈ 3.51, the value the mean-anchor column produces',
            '25/7 ≈ 3.57, the value produced by the anchors 7 and 9',
            '3.5, the value at the half-anchor 8.5',
            '24, the raw sum Σ|x − 8| before any division',
            '24/7 ≈ 3.43, from Σ|x − 8|/7 = 24/7 = 168/49',
          ],
          answer: 4,
          explain: 'The median of the ordered data is the 4th value, 8, and the distances are 5, 4, 1, 0, 2, 4, 8 — summing to 24, so MD = 24 ÷ 7 ≈ 3.43. Option 172/49 ≈ 3.51 is the mean-anchor value (the question names the median); 25/7 ≈ 3.57 belongs to the neighbouring anchors 7 and 9, where the V has already risen by 1/7; 3.5 is the half-anchor 8.5; and 24 is the un-divided distance sum — the classic forgotten ÷n.',
        },
        {
          q: 'Among all possible anchors a, the sum of absolute distances Σ|x − a| is minimized at:',
          options: [
            'the mean, always — the centre of gravity of the data',
            'the mode, the most frequent value',
            'the median: the point where the counts of observations below and above balance',
            'the first observation of the ordered list',
            'any anchor — the sum is the same for every a',
          ],
          answer: 2,
          explain: 'The slope of Σ|x − a| is (count not overtaken − count overtaken); it is negative while more points lie ahead, positive once more lie behind, and flips sign exactly where the counts balance — the median. For odd n that is the middle observation (D1 bottoms at 8 with MD 24/7); for even n the minimum is the flat segment between the two middle values. The mean minimizes the SQUARED sum instead (Lesson 3.3), the mode merely marks peak frequency, and the sum certainly changes with a — it is a V, not a flat line.',
        },
        {
          q: 'For the grouped table D6 (marks 15–55, frequencies 5, 7, 10, 11, 7, N = 40, mean 37), the mean deviation about the mean is:',
          options: [
            '432/40 = 10.8, the median-anchor route',
            '448/40 = 11.2, the mode-anchor route',
            '1480/40 = 37, the mean itself',
            '428/40 = 10.7, from Σf·|x − 37|/N',
            '22 + 12 + 2 + 8 + 18 = 62, the bare |x − 37| sum',
          ],
          answer: 3,
          explain: 'Each class mark\u2019s distance from 37 must be weighted by its frequency: |x − 37| = 22, 12, 2, 8, 18 becomes f·|x − 37| = 110, 84, 20, 88, 126, summing to 428, and 428 ÷ 40 = 10.7. Option 10.8 is the median-anchor route (432/40) and 11.2 the mode route (448/40) — honest ladder neighbours, not the mean route; 37 is the anchor itself; and 62 divides the unweighted mark distances with no frequencies — the classic grouped-table omission of f.',
        },
        {
          q: 'Why does the mean deviation use absolute values |x − a| rather than the signed deviations x − a?',
          options: [
            'Because absolute values are easier to add than signed numbers',
            'Because signed deviations about the mean cancel to 0 and would hide the spread, while true distances never cancel',
            'Because absolute values always make the result larger than any signed version',
            'Because signs are unknown for grouped frequency data',
            'Because the mean is defined only through absolute values',
          ],
          answer: 1,
          explain: 'The deviation identity Σ(x − x̄) = 0 makes the signed sum exactly zero at the mean — witness D1, whose signed numerators −39 − 32 − 11 − 4 + 10 + 24 + 52 add to 0. A spread meter built on the signed sum would always read zero and see nothing; stripping the signs leaves 172/7 of real distance. Absolute values do not merely enlarge a signed total (they change what is being summed), signs are perfectly well defined for grouped marks, and the mean\u2019s definition involves the signed identity, not absolute values.',
        },
        {
          q: 'Why do variance and standard deviation (Lesson 3.3) square the deviations instead of taking absolute values?',
          options: [
            'Because the square is differentiable everywhere while |x − a| has a kink at the data values, and the square punishes big misses harder',
            'Because squares are always smaller than the corresponding absolute values',
            'Because squaring removes the median from every formula',
            'Because examinations prefer squared answers',
            'Because absolute sums grow without bound as n increases',
          ],
          answer: 0,
          explain: 'Two reasons, both witnessed in this lesson. Calculus: the V-curve of MD has a kink at every observation (no derivative at x = a), so set-the-derivative-to-zero minimization stalls; the parabola (x − a)² is smooth everywhere and its minimum is found by one derivative. Weighting: on the study-hours frame the outlier\u2019s deviation carries 5/22 ≈ 22.7% of the absolute sum but 25/70 ≈ 35.7% of the squared sum — the square amplifies big misses. Squares are larger, not smaller, than absolute values once |deviation| > 1, and absolute sums grow linearly, not uncontrollably.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 13. exercises                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises on the Mean Deviation',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Find the mean deviation of the four readings 2, 4, 6, 8 about their mean.',
              solution: [
                'Take: the mean is $\\frac{2 + 4 + 6 + 8}{4} = \\frac{20}{4} = 5$.',
                'Now, the absolute deviations from 5 are $3, 1, 1, 3$.',
                'So, $\\sum |x - 5| = 8$ with $n = 4$.',
                'Hence $\\text{MD} = \\frac{8}{4} = 2$.',
              ],
              answer: 'MD = 2',
            },
            {
              q: 'Find the mean deviation of the five values 10, 20, 30, 40, 50 about their mean.',
              solution: [
                'Take: the mean is $\\frac{10 + 20 + 30 + 40 + 50}{5} = \\frac{150}{5} = 30$.',
                'Now, the absolute deviations from 30 are $20, 10, 0, 10, 20$.',
                'So, $\\sum |x - 30| = 60$ with $n = 5$.',
                'Hence $\\text{MD} = \\frac{60}{5} = 12$ — the mean deviation scales with the data\u2019s span.',
              ],
              answer: 'MD = 12',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Compute the mean deviation of 2, 3, 5, 7, 8 about the mean, and verify that the median anchor gives the same value.',
              solution: [
                'Take: the mean is $\\frac{2 + 3 + 5 + 7 + 8}{5} = 5$ and the median (3rd of 5) is also 5.',
                'Now, the absolute deviations from 5 are $3, 2, 0, 2, 3$.',
                'So, $\\sum |x - 5| = 10$ and $\\text{MD} = \\frac{10}{5} = 2$ by the mean anchor.',
                'Check: the median is the same point 5, so the median-anchor column is identical — the data are symmetric.',
                'Hence MD = 2 by both anchors: on symmetric data the two rulers coincide.',
              ],
              answer: 'MD = 2 by both anchors (mean = median = 5; the data are symmetric)',
            },
            {
              q: 'The five observations 3, 5, 9, 10, 13 are given. Compute MD about the median and MD about the mean, and state which anchor is tighter.',
              solution: [
                'Take: the ordered data have median 9 (3rd of 5) and mean $\\frac{3 + 5 + 9 + 10 + 13}{5} = 8$.',
                'Now, MD about the median: the distances from 9 are $6, 4, 0, 1, 4$, summing to 15, so $\\text{MD}(9) = \\frac{15}{5} = 3$.',
                'And MD about the mean: the distances from 8 are $5, 3, 1, 2, 5$, summing to 16, so $\\text{MD}(8) = \\frac{16}{5} = 3.2$.',
                'So, $3 < 3.2$: the median anchor is tighter, as the minimality theorem promises (the data lean right, past the median).',
                'Hence MD(9) = 3 < MD(8) = 3.2 — quote the anchor with the number.',
              ],
              answer: 'MD about median = 3 < MD about mean = 3.2 (the median anchors tighter)',
            },
            {
              q: 'For 1, 2, 3, 4, 5, verify the deviation identity about the mean and then compute the mean deviation about the mean.',
              solution: [
                'Take: the mean is $\\frac{1 + 2 + 3 + 4 + 5}{5} = 3$.',
                'Now, the signed deviations are $-2, -1, 0, 1, 2$ and sum to $0$ — the identity of Lesson 2.1 holds.',
                'Strip the signs: the absolute deviations are $2, 1, 0, 1, 2$, summing to $6$.',
                'So, $\\text{MD}(3) = \\frac{6}{5} = 1.2$.',
                'Hence the identity confirms the anchor and the absolute column prices the spread: MD = 1.2.',
              ],
              answer: 'Σ(x − 3) = 0 (the identity); MD about the mean = 6/5 = 1.2',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Build the fraction column for D1 = [3, 4, 7, 8, 10, 12, 16] about the mean 60/7 and compute MD about the mean exactly.',
              solution: [
                'Take: the mean is $\\bar{x} = \\frac{60}{7}$; clear every deviation to the denominator 7 via $7x - 60$.',
                'Now, the signed numerators are $-39, -32, -11, -4, 10, 24, 52$ (they sum to 0 — the identity).',
                'Strip the signs: the absolute numerators are $39, 32, 11, 4, 10, 24, 52$, summing to $172$.',
                'So, $\\sum |x - \\bar{x}| = \\frac{172}{7}$ and $\\text{MD} = \\frac{172/7}{7} = \\frac{172}{49} \\approx 3.5102$.',
                'Hence MD about the mean is $\\frac{172}{49} \\approx 3.5102$, exact as a fraction.',
              ],
              answer: 'MD = 172/49 ≈ 3.5102 (absolute numerators 39 + 32 + 11 + 4 + 10 + 24 + 52 = 172)',
              figures: [
                { caption: 'The fraction column of Ex6: each value above its absolute distance from 60/7; the numerators sum to 172, so Σ|x − mean| = 172/7 and MD = 172/49.', svg: stat3BFracColFig() },
              ],
            },
            {
              q: 'Scan the anchors 6, 8 and 10 on D1 = [3, 4, 7, 8, 10, 12, 16]: compute MD at each and identify where the V bottoms.',
              solution: [
                'Take MD(6): the distances are $3, 2, 1, 2, 4, 6, 10$ — sum 28, so $\\text{MD}(6) = 4$.',
                'Now, MD(8): the distances are $5, 4, 1, 0, 2, 4, 8$ — sum 24, so $\\text{MD}(8) = \\frac{24}{7} \\approx 3.4286$.',
                'And MD(10): the distances are $7, 6, 3, 2, 0, 2, 6$ — sum 26, so $\\text{MD}(10) = \\frac{26}{7} \\approx 3.7143$.',
                'So, the scan reads $4 > 3.7143 > 3.4286$: the value falls into 8 and rises out of it.',
                'Hence the V bottoms at 8, the median — the minimality theorem witnessed by scan.',
              ],
              answer: 'MD(6) = 4, MD(8) = 24/7 ≈ 3.4286, MD(10) = 26/7 ≈ 3.7143; the minimum sits at the median 8',
            },
            {
              q: 'Exam-style (grouped table): a mini table has classes 0–10 (4 students), 10–20 (6), 20–30 (10). Compute the mean, then the mean deviation about the mean.',
              solution: [
                'Take the class marks: $5, 15, 25$ with frequencies $4, 6, 10$; check $n = 20$.',
                'Now, $\\sum fx = 4(5) + 6(15) + 10(25) = 20 + 90 + 250 = 360$, so the mean is $\\frac{360}{20} = 18$.',
                'Next the distance column: $|x - 18| = 13, 3, 7$.',
                'Weight by the frequencies: $f \\cdot |x - 18| = 52, 18, 70$, summing to $\\sum f|x - 18| = 140$.',
                'Hence $\\text{MD} = \\frac{140}{20} = 7$ marks.',
              ],
              answer: 'Mean = 18, MD = 140/20 = 7',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style (JEE pattern): for the grouped table D6 (classes 10–60, frequencies 5, 7, 10, 11, 7, N = 40, mean 37), compute the mean deviation about the mean.',
              solution: [
                'Take the distance column about the mean 37: $|x - 37| = 22, 12, 2, 8, 18$ on the marks $15, 25, 35, 45, 55$.',
                'Now, weight by the frequencies: $110, 84, 20, 88, 126$.',
                'So, $\\sum f|x - 37| = 110 + 84 + 20 + 88 + 126 = 428$.',
                'Hence $\\text{MD}(37) = \\frac{428}{40} = 10.7$ marks.',
                'Check the identity on the way: $\\sum f(x - 37) = -110 - 84 - 20 + 88 + 126 = 0$, confirming 37 is the true grouped mean.',
              ],
              answer: 'MD about the mean = 428/40 = 10.7',
              figures: [
                { caption: 'The three-anchor ladder of Ex9: the mean route 428/40 = 10.7 beside its ladder neighbours 432/40 = 10.8 and 448/40 = 11.2.', svg: stat3BGroupMiniFig() },
              ],
            },
            {
              q: 'Exam-style (JEE pattern): on the same table D6, compute the mean deviation about the median 38, and compare the two routes honestly.',
              solution: [
                'Take the distance column about the median 38: $|x - 38| = 23, 13, 3, 7, 17$.',
                'Now, weight by the frequencies: $115, 91, 30, 77, 119$, summing to $\\sum f|x - 38| = 432$.',
                'So, $\\text{MD}(38) = \\frac{432}{40} = 10.8$.',
                'Compare: the mean route gave $10.7$, so here the computed median route EXCEEDS the mean route — $10.8 > 10.7$.',
                'Hence the honest ladder $10.7 < 10.8 < 11.2$: the minimality theorem is exact for ungrouped data, and class-mark smoothing has shifted the computed minimizer on this table — quote the warn, not the theorem.',
              ],
              answer: 'MD about the median = 432/40 = 10.8; verdict 10.8 > 10.7 (the honest ladder, class-mark smoothing)',
            },
            {
              q: 'Exam-style (even-n flatness): for the six values 2, 4, 6, 8, 10, 12, compute MD at the anchors 6, 7 and 8 and explain the flat segment.',
              solution: [
                'Take: the median of the ordered six is $\\frac{6 + 8}{2} = 7$, between the middle pair.',
                'Now, MD(6): the distances are $4, 2, 0, 2, 4, 6$, sum 18, so $\\text{MD} = 3$.',
                'MD(7): the distances are $5, 3, 1, 1, 3, 5$, sum 18 — again 3.',
                'And MD(8): the distances are $6, 4, 2, 0, 2, 4$, sum 18 — 3 once more.',
                'Hence $\\text{MD}(6) = \\text{MD}(7) = \\text{MD}(8) = 3$: for even n the minimum is a flat segment between the two middle observations — the slope is 0 there, 3 points on each side of every anchor in [6, 8].',
              ],
              answer: 'MD = 3 at every anchor from 6 to 8 (median 7; the flat segment of even n)',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The data 1, 3, 5, 7, 9 are given. Show that the mean-anchor and median-anchor rulers read the same value, and explain why.',
              solution: [
                'Take: the mean is $\\frac{1 + 3 + 5 + 7 + 9}{5} = 5$ and the median (3rd of 5) is 5 — the same point.',
                'Now, the absolute deviations from 5 are $4, 2, 0, 2, 4$, summing to $12$.',
                'So, $\\text{MD}(5) = \\frac{12}{5} = 2.4$ by the mean anchor and by the median anchor alike.',
                'The reason: the data are symmetric about 5, so mean and median coincide, and with them the two rulers.',
                'Hence MD = 2.4 by both anchors — on symmetric data the two-ruler contrast of Figure F2 collapses to one ruler.',
              ],
              answer: 'MD = 2.4 by both anchors (mean = median = 5 on symmetric data)',
            },
            {
              q: 'Exam-style (SSC Data Interpretation): a table has classes 0–10 (3 workers), 10–20 (5), 20–30 (9), 30–40 (3). Compute the mean wage and the mean deviation of the wages about the mean.',
              solution: [
                'Take the class marks $5, 15, 25, 35$ with frequencies $3, 5, 9, 3$; check $n = 20$.',
                'Now, $\\sum fx = 15 + 75 + 225 + 105 = 420$, so the mean wage is $\\frac{420}{20} = 21$.',
                'Next the distance column about 21: $|x - 21| = 16, 6, 4, 14$.',
                'Weight by the frequencies: $48, 30, 36, 42$, summing to $\\sum f|x - 21| = 156$.',
                'Hence $\\text{MD} = \\frac{156}{20} = 7.8$ per worker; the coefficient of MD is $\\frac{7.8}{21} \\approx 0.371$ if two tables must be compared.',
              ],
              answer: 'Mean = 21, MD = 156/20 = 7.8',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'On D1, quantify the cost of leaving the minimum: compute MD(8), then the rises MD(8.5) − MD(8), MD(7) − MD(8) and MD(9) − MD(8), and connect each to the count law.',
              solution: [
                'Take the base: $\\text{MD}(8) = \\frac{24}{7}$, the bottom of the V (Illustration 2).',
                'Now, the half-step: $\\text{MD}(8.5) = \\frac{24.5}{7} = 3.5$, so the rise is $3.5 - \\frac{24}{7} = \\frac{1}{14}$.',
                'The full steps: $\\text{MD}(7) = \\text{MD}(9) = \\frac{25}{7}$, so each rise is $\\frac{25}{7} - \\frac{24}{7} = \\frac{1}{7}$.',
                'So, the rises are exactly the slope the count law predicts: between 8 and 9, four points sit behind and three ahead, slope $\\frac{4 - 3}{7} = \\frac{1}{7}$ per unit; a half-step costs half of that.',
                'Hence the V rises by $\\frac{1}{7}$ per unit step and $\\frac{1}{14}$ per half-step — the count law in arithmetic.',
              ],
              answer: 'MD(8) = 24/7; the rises are 1/14 (half-step to 8.5) and 1/7 (full steps to 7 or 9)',
              figures: [
                { caption: 'The V fragment of Ex14: MD runs 25/7 → 24/7 → 25/7 across the anchors 7, 8, 9; the half-step to 8.5 costs 1/14.', svg: stat3BVFragmentFig() },
              ],
            },
            {
              q: 'Prove the crown contrast on D1: the absolute-distance sum prefers the median while the squared-distance sum prefers the mean, and state what this means for Lesson 3.3.',
              solution: [
                'Take the absolute side first: $\\sum|x - 8| = 24$ against $\\sum|x - 60/7| = \\frac{172}{7} \\approx 24.57$; over the common denominator 49 the ruler gap is $\\frac{172}{49} - \\frac{168}{49} = \\frac{4}{49} \\approx 0.0816$ — the median wins.',
                'Now, the squared side: $\\sum(x - 8)^2 = 25 + 16 + 1 + 0 + 4 + 16 + 64 = 126$.',
                'At the mean: $\\sum (x - \\tfrac{60}{7})^2 = \\frac{39^2 + 32^2 + 11^2 + 4^2 + 10^2 + 24^2 + 52^2}{49} = \\frac{6062}{49} \\approx 123.71 < 126$ — the mean wins.',
                'So, the same dataset crowns two different champions: the kinked V bottoms at the median, the smooth parabola bottoms at the mean.',
                'Hence Lesson 3.3\u2019s choice is forced by calculus: the square is differentiable everywhere and its unique minimum sits at $\\bar{x}$, which is why variance is defined about the mean — the mean deviation is the honest distance, the variance the well-behaved one.',
              ],
              answer: 'The ruler gap is 172/49 − 168/49 = 4/49 ≈ 0.0816 (median wins); the square contrast is 6062/49 ≈ 123.71 < 126 (mean wins) — Lesson 3.3 lives at the mean',
              figures: [
                { caption: 'The crown contrast of Ex15: the absolute sum crowns the median 8, the squared sum crowns the mean 60/7.', svg: stat3BCrownFig() },
              ],
            },
          ],
        },
      ],
    },
  ],
}

export const lessonStat303: Lesson = {
  id: 'stat-variance-and-standard-deviation-derived',
  number: '3.3',
  title: 'Variance and Standard Deviation, Derived',
  concepts: [
    'variance',
    'standard deviation',
    'squared deviation',
    'the computational formula',
    'step-deviation sigma',
    'shift invariance',
    'scale linearity',
    'units law',
  ],
  objectives: [
    'Define variance $\\sigma^2 = \\frac{\\sum (x - \\bar{x})^2}{n}$ and standard deviation $\\sigma$, and compute both on ungrouped data by the definitional route',
    'Derive the computational identity $\\sigma^2 = \\frac{\\sum x^2}{n} - \\bar{x}^2$ step by step and use it as the examination speed craft',
    'Compute the variance of grouped data by the direct route and by the step-deviation route $\\sigma^2 = h^2\\left(\\frac{\\sum fu^2}{n} - \\left(\\frac{\\sum fu}{n}\\right)^2\\right)$, checking that the two agree',
    'State and witness the shift law ($\\sigma^2$ is invariant under adding a constant) and the scale law ($\\sigma^2$ scales by $a^2$), and price the outlier penalty that the square imposes',
    'Explain why the standard deviation, not the variance, is the reportable spread: the units law and the sampling caveat deferred to estimation',
  ],
  prerequisites: ['stat-mean-deviation', 'stat-the-mean-ungrouped-and-grouped'],
  sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Distance to Area: Why the Square' },
    {
      kind: 'para',
      text: 'Lesson 3.2 told the truth about spread and told it with a ruler: the mean deviation averages the absolute distances $|x - \\bar{x}|$ and lands on an honest, interpretable number. But the ruler has a known defect, and 3.2 ended staring at it. Absolute value has a kink at zero — the graph of $|t|$ turns a sharp corner where the line $t$ crosses the axis — and that kink is precisely where calculus loses its grip. Every deeper question one wants to ask of a spread measure (how it behaves under averaging, how it distributes, how it estimates) is a calculus question, and the kink answers none of them. The craft solution of 3.2, minimizing by scanning candidate centres, was honest arithmetic standing in for the differentiation that absolute value refuses to permit.',
    },
    {
      kind: 'para',
      text: 'This lesson changes instruments. Instead of averaging distances, it averages squared distances — and the square is an instrument that plays well with calculus and punishes big misses. The function $t^2$ is smooth everywhere: differentiable at zero, friendly to every derivative rule in the book, and quadratic in a way that finally closes the minimization argument 3.2 had to leave as a scan. The same curvature that pleases the calculus also tilts the ethics of measurement: a value twice as far from the centre contributes four times as much, a value five times as far contributes twenty-five times as much. The square is not a neutral recorder of distance; it is a deliberate amplifier of large deviations. Whether that amplifier is a distortion to be tolerated or a feature to be exploited is one of the running questions of this lesson, and the answer is priced exactly in the middle of it.',
    },
    {
      kind: 'para',
      text: 'Three frames run through the lesson like threads through a loom, all of them old friends wearing new clothes. D1 is the pristine five-value frame 2, 4, 6, 8, 10 — small enough that every square can be drawn literally, as Figure F1 does. D2 is the ten-student study-hours record of Chapter 2 — 3, 5, 7, 4, 6, 2, 9, 8, 5 and 11 hours — reused with its mean 6 exactly as pinned, so that the computational shortcut can be witnessed against the long route on real data. G1 is the chapter\u2019s shared table of 40 students in five classes from 10 to 60, introduced in Lesson 3.1 and already carried through its quartiles: here it yields its variance 150 by two independent routes. Every number is computed, re-computed and cross-checked before any prose was written; the exercises then turn the same crafts loose on fifteen questions graded L1 to L6.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the square deserves the crown despite its distortion',
      text: 'A spread measure owes the reader two services: to summarize and to support reasoning. The mean deviation summarizes beautifully and supports nothing — its kink blocks the calculus, so it cannot be averaged, estimated or optimized cleanly. The variance summarizes with distortion and supports everything: differentiable, decomposable, the seed of the entire inferential half of statistics. This lesson buys the distortion knowingly, prices it on the pinned data, and then heals the units with the square root. The standard deviation is the treaty between the two: the calculus-friendly machinery of the square underneath, the interpretable ruler of the data\u2019s own units on top.',
    },
    /* -------------------------------------------------------------- */
    /* 2. variance defined                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Variance Defined: the Average Square' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Variance and standard deviation',
      text: 'A dataset of $n$ observations $x_1, x_2, \\ldots, x_n$ with mean $\\bar{x}$ is said to have VARIANCE $\\sigma^2$ equal to the mean of the squared deviations from the mean. Thus, in symbols, $\\sigma^2 = \\frac{\\sum_{i=1}^{n} (x_i - \\bar{x})^2}{n}$ — sum the squares of the deviations, divide by the count. The STANDARD DEVIATION is its positive square root, $\\sigma = \\sqrt{\\sigma^2}$. The variance carries squared units (marks$^2$, hours$^2$); the standard deviation returns to the units of the data itself. For a frequency table with class marks $x$ and frequencies $f$, the definition reads $\\sigma^2 = \\frac{\\sum f(x - \\bar{x})^2}{\\sum f}$.',
    },
    {
      kind: 'para',
      text: 'Compute the variance of D1 = [2, 4, 6, 8, 10] and watch the definition work move by move. The sum is 30 and the mean is $\\bar{x} = \\frac{30}{5} = 6$, so the deviations $x - 6$ read $-4, -2, 0, 2, 4$ — and they sum to zero, exactly as the balance identity of Lesson 2.1 demands; the positive and negative arms cancel, which is why a plain average of deviations can never measure spread and squaring (or absolute value) is compulsory. Squaring each deviation gives $16, 4, 0, 4, 16$, the sum of squares is $\\sum(x - \\bar{x})^2 = 40$, and the variance is $\\sigma^2 = \\frac{40}{5} = 8$ marks$^2$. The standard deviation is $\\sigma = \\sqrt{8} = 2\\sqrt{2} \\approx 2.8284$ marks. Note the arithmetic is generous on this frame — whole-number deviations, whole-number squares — which is why D1 is the right frame in which to meet the definition.',
    },
    {
      kind: 'para',
      text: 'Figure F1 draws what the definition actually computes, and the drawing is worth more than the formula. Each squared deviation is rendered as a literal square: the value 2, four units below the mean, owns a square of side 4 and area 16; the value 4 owns a square of side 2 and area 4; the value 6, sitting exactly at the mean, owns a square of area 0 — a single point on the baseline; and the values 8 and 10 mirror the pattern on the right with areas 4 and 16. The five areas total 40, and the variance is nothing but the average area: $\\sigma^2 = \\frac{40}{5} = 8$. The picture also shows the asymmetry the square buys: the two outer values 2 and 10, each 4 from the centre, jointly own 32 of the 40 square-units — four fifths of the entire variance belongs to the two most distant points. Distance becomes area, and area concentrates at the extremes.',
    },
    { kind: 'figure', caption: 'Figure F1 — the squared-deviation area picture on D1 = [2, 4, 6, 8, 10]. Each deviation x − 6 is drawn as a literal square of area (x − 6)²; the five areas 16, 4, 0, 4, 16 total 40, so σ² = 40 ÷ 5 = 8 — the average square. The value 6 at the mean owns the zero-area square.', svg: stat3CSquaresFig() },
    {
      kind: 'para',
      text: 'The definition rewards two habits before any formula is memorized. First, always compute the mean before the deviations, and check the deviations sum to zero: on D1 they do, $-4 - 2 + 0 + 2 + 4 = 0$, and any nonzero total is a signal that the mean is wrong. Second, keep the squares attached to their signs\u2019 origins — the square erases the sign of the deviation, so the variance cannot tell direction, only magnitude. A dataset lopsided to the left and its mirror image lopsided to the right share the same variance; skew is measured by other instruments (Lesson 1.3\u2019s shape-reading, or moments in a later book). The variance answers one question — how spread out, on average, in squared units — and deliberately refuses all others.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the computational identity                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Computational Identity, Derived' },
    {
      kind: 'para',
      text: 'The definitional route forces a two-pass computation: find the mean first, then re-touch every observation to form its deviation, then square and sum. On ten values the labour is trivial; on an examination table of forty class marks it is a tax paid twice. The Cengage craft asks the computational question directly: can the variance be extracted from raw sums, without ever forming a deviation column? The answer is yes, and the algebra is four lines. It is worth doing slowly once — here, in full — because the identity it produces is the single most used formula of the examination statistics unit, and because its derivation is a model of the house discipline: no folklore, every step witnessed.',
    },
    {
      kind: 'derivation',
      title: 'The computational formula: sigma squared equals sum of x squared over n, minus x-bar squared',
      statement: 'For any dataset $x_1, x_2, \\ldots, x_n$ with mean $\\bar{x} = \\frac{\\sum x_i}{n}$, prove that $\\sigma^2 = \\sum_{i=1}^{n} \\frac{(x_i - \\bar{x})^2}{n} = \\frac{\\sum x_i^2}{n} - \\bar{x}^2$.',
      steps: [
        {
          label: 'Expand the square',
          formula: '\\sum_{i=1}^{n} (x_i - \\bar{x})^2 = \\sum_{i=1}^{n} \\left( x_i^2 - 2 x_i \\bar{x} + \\bar{x}^2 \\right)',
          explanation: 'Each squared deviation is a perfect trinomial: the observation squared, minus twice the observation times the mean, plus the mean squared.',
        },
        {
          label: 'Split the sum into three sums',
          formula: '\\sum (x_i - \\bar{x})^2 = \\sum x_i^2 - 2\\bar{x} \\sum x_i + n\\bar{x}^2',
          explanation: 'The sum of a difference is the difference of the sums; $\\bar{x}$ is a constant, so it factors out of the middle sum, and the last sum is $n$ copies of the constant $\\bar{x}^2$.',
        },
        {
          label: 'Substitute n·x-bar for the sum',
          formula: '\\sum x_i^2 - 2\\bar{x} \\cdot n\\bar{x} + n\\bar{x}^2 = \\sum x_i^2 - 2n\\bar{x}^2 + n\\bar{x}^2 = \\sum x_i^2 - n\\bar{x}^2',
          explanation: 'The definition $\\bar{x} = \\frac{\\sum x_i}{n}$ rearranges to $\\sum x_i = n\\bar{x}$; the two middle terms then merge and cancel, leaving the clean two-term identity.',
        },
        {
          label: 'Divide by n',
          formula: '\\sigma^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n} = \\frac{\\sum x_i^2}{n} - \\bar{x}^2',
          explanation: 'Dividing the identity by $n$ converts both sides to variance form: the mean of the squares, minus the square of the mean.',
        },
      ],
      result: 'The computational identity: $\\sigma^2 = \\frac{\\sum x^2}{n} - \\bar{x}^2$ — the mean of the squares minus the square of the mean. One pass over the data yields $\\sum x^2$; no deviation column is ever formed.',
    },
    {
      kind: 'para',
      text: 'Witness the identity on D1 immediately, before trusting it on anything larger. The raw squares of 2, 4, 6, 8, 10 are 4, 16, 36, 64, 100, and their sum is $\\sum x^2 = 220$. The identity reads $\\sigma^2 = \\frac{220}{5} - 6^2 = 44 - 36 = 8$ — the same 8 the definitional route produced from $\\frac{40}{5}$, reached without ever subtracting 6 from anything. The two routes agree because they must: the derivation above is algebra, not approximation. But agreement on one frame is a check on arithmetic; agreement on a second, different frame begins to look like proof by witnesses, and D2 supplies it.',
    },
    {
      kind: 'para',
      text: 'D2 is Chapter 2\u2019s study-hours record — 3, 5, 7, 4, 6, 2, 9, 8, 5, 11 hours — whose mean 6 was pinned in Lesson 2.1 and whose deviation multiset $-3, -1, 1, -2, 0, -4, 3, 2, -1, 5$ was already audited there. The definitional ruler needs the squared deviations $9, 1, 1, 4, 0, 16, 9, 4, 1, 25$, which sum to $70$; the variance is $\\sigma^2 = \\frac{70}{10} = 7$ hours$^2$ and the standard deviation is $\\sigma = \\sqrt{7} \\approx 2.6458$ hours. The computational ruler needs only the raw squares $9, 25, 49, 16, 36, 4, 81, 64, 25, 121$, which sum to $\\sum x^2 = 430$; the identity reads $\\sigma^2 = \\frac{430}{10} - 36 = 43 - 36 = 7$. Two rulers, one number — and Figure F2 draws the bridge between them explicitly.',
    },
    {
      kind: 'table',
      caption: 'The D2 deviation ledger: each of the ten study hours, its deviation from the mean 6, and its square. The signed deviations cancel at 0, the squares total 70, and the raw squares total 430 — both rulers of Figure F2 read off one ledger at σ² = 7 hours².',
      head: ['Hours x', 'x − 6', '(x − 6)²', 'x²'],
      rows: [
        ['3', '−3', '9', '9'],
        ['5', '−1', '1', '25'],
        ['7', '1', '1', '49'],
        ['4', '−2', '4', '16'],
        ['6', '0', '0', '36'],
        ['2', '−4', '16', '4'],
        ['9', '3', '9', '81'],
        ['8', '2', '4', '64'],
        ['5', '−1', '1', '25'],
        ['11', '5', '25', '121'],
        ['Σ = 60', '0', 'Σ = 70', 'Σ = 430'],
      ],
    },
    { kind: 'figure', caption: 'Figure F2 — the two-ruler computational bridge on D2. The definitional rail divides Σ(x − 6)² = 70 by n = 10; the computational rail computes Σx² ÷ 10 − 36 = 43 − 36. Both arrows terminate at the same variance 7, so σ = √7 ≈ 2.6458 either way.', svg: stat3CBridgeFig() },
    {
      kind: 'para',
      text: 'When the two rulers disagree, the disagreement is data about an error, and the ledger above shows where to hunt. The computational route shares no arithmetic with the definitional route until the final division — different subtractions, different multiplications — so a slip in one almost never forges the same wrong answer in the other. In practice the computational identity is the faster ruler on data whose mean is an awkward fraction (no deviation column to round), while the definitional route is the safer teacher on whole-number frames because every intermediate value means something. The examinations that matter to this book — JEE Main\u2019s statistics unit above all — accept either but time both, and the computational identity is the marked time-saver.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the outlier penalty, priced                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Outlier Penalty, Priced' },
    {
      kind: 'para',
      text: 'The distortion promised in the opening can now be priced to the penny, on D2, by asking one question: what does the single largest value contribute to each ruler? The 11 is the farthest observation from the mean — its deviation is 5, the largest in absolute value. Its share of the linear total is $\\frac{5}{22} \\approx 22.7\\%$ of $\\sum|x - \\bar{x}|$: roughly a fifth of the raw distance. Its share of the squared total is $\\frac{25}{70} \\approx 35.7\\%$ of $\\sum(x - \\bar{x})^2$: over a third of the entire variance from a single observation out of ten. The square grew the heavyweight\u2019s bill from 22.7 percent to 35.7 percent — a markup of thirteen points, charged entirely to distance. One value out of ten now owns two and a half times its proportional share of the spread story.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the statistician tolerates the square\u2019s distortion',
      text: 'The square charges outliers brutally — and that is half the reason it is kept. A spread measure that barely notices a catastrophic miss is a bad instrument for exactly the cases that matter; the square makes big misses expensive by design. The other half is differentiability: the kink in the absolute value is gone, so the variance can be optimized, decomposed and averaged — the entire machinery of Chapter 6\u2019s estimation and beyond stands on this smoothness. The standard deviation then refunds the reader\u2019s intuition, reporting the spread in the data\u2019s own units while the algebra keeps every one of its tools. Distortion in, tractability out: the trade is signed knowingly, with the receipt printed in this very section.',
    },
    {
      kind: 'para',
      text: 'The same pricing explains a practical asymmetry that Lesson 3.2 already hinted at. Under absolute deviation, moving an observation one unit moves the total by one unit — the penalty is linear, so outliers are merely loud. Under squared deviation the penalty is quadratic, so outliers are expensive: the 11\u2019s 5-unit distance costs 25 square-units, five times what its linear share would suggest. This is why variance-based instruments (the standard deviation, the box-plot\u2019s cousin the IQR notwithstanding) are the natural habitat of outlier detection rules, and why Chapter 6\u2019s least-squares fitting — which minimizes a squared quantity — pulls its line hard toward extreme points. The square\u2019s verdict on the 11 is not a rounding artifact; it is the instrument\u2019s declared value system.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the grouped engine + the step-deviation sigma                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Grouped Engine and the Step-Deviation Sigma' },
    {
      kind: 'para',
      text: 'Examination data arrive folded, and the variance must be computed from the fold. G1 is the chapter\u2019s shared table: the marks of 40 students in five classes from 10 to 60, each of width $h = 10$, with frequencies 6, 8, 10, 12 and 4 and class marks 15, 25, 35, 45, 55. Lesson 3.1 read its quartiles from the ogive — Q1 = 25, median 36, Q3 = 45 — and Lesson 3.2\u2019s handoff left the mean waiting. The direct products give $\\sum fx = 6 \\times 15 + 8 \\times 25 + 10 \\times 35 + 12 \\times 45 + 4 \\times 55 = 90 + 200 + 350 + 540 + 220 = 1400$, so the mean is $\\bar{x} = \\frac{1400}{40} = 35$ marks exactly — a whole number, which the step route below will turn into a small miracle of cancellation.',
    },
    {
      kind: 'para',
      text: 'The direct variance route weights each squared deviation by its frequency: $\\sigma^2 = \\frac{\\sum f(x - \\bar{x})^2}{N}$. Around the mean 35 the squared-deviation products run $6 \\times (-20)^2 = 2400$, then $8 \\times 100 = 800$, $10 \\times 0 = 0$, $12 \\times 100 = 1200$ and $4 \\times 400 = 1600$ — a total of $\\sum f(x - 35)^2 = 6000$. The variance is $\\sigma^2 = \\frac{6000}{40} = 150$ marks$^2$ and the standard deviation is $\\sigma = \\sqrt{150} = 5\\sqrt{6} \\approx 12.2474$ marks. Every square here is a round number because every class mark sits an exact multiple of 10 from the mean — the same generosity that made D1 the teaching frame, now at examination scale.',
    },
    {
      kind: 'table',
      caption: 'The G1 variance ledger in full: classes with marks x, frequencies f, the deviation x − 35, the step-deviation u = (x − 35)/10, the weighted columns fu and fu², and the direct squares f(x − 35)². The direct sum is 6000 and both routes land on σ² = 150 marks².',
      head: ['Class', 'Mark x', 'f', 'x − 35', 'u = (x − 35)/10', 'fu', 'fu²', 'f(x − 35)²'],
      rows: [
        ['10 – 20', '15', '6', '−20', '−2', '−12', '24', '2400'],
        ['20 – 30', '25', '8', '−10', '−1', '−8', '8', '800'],
        ['30 – 40', '35', '10', '0', '0', '0', '0', '0'],
        ['40 – 50', '45', '12', '10', '1', '12', '12', '1200'],
        ['50 – 60', '55', '4', '20', '2', '8', '16', '1600'],
        ['Total', '', 'N = 40', '', '', 'Σfu = 0', 'Σfu² = 60', 'Σ = 6000'],
      ],
    },
    {
      kind: 'para',
      text: 'The direct squares peak at 2400 — four-digit multiplications at examination speed are where slips are born. The step-deviation craft, already built for the mean in Lesson 2.1, extends to the variance with one honest algebraic turn. Because every class has the same width $h = 10$, each mark can be re-measured in steps: $u = \\frac{x - A}{h}$ with the anchor $A = 35$. The u column is $-2, -1, 0, 1, 2$; weighting by the frequencies gives the fu column $-12, -8, 0, 12, 8$ with sum $\\sum fu = 0$ — the balance again, a receipt that the mean really is 35 — and squaring before weighting gives the fu² column $24, 8, 0, 12, 16$ with sum $\\sum fu^2 = 60$. The largest product in the whole computation is 24.',
    },
    {
      kind: 'derivation',
      title: 'The step-deviation variance: sigma squared from the u column',
      statement: 'For a grouped table with equal class width $h$, marks $x$, frequencies $f$, anchor $A$ and step-deviations $u = \\frac{x - A}{h}$, show that $\\sigma^2 = h^2\\left( \\frac{\\sum fu^2}{n} - \\left( \\frac{\\sum fu}{n} \\right)^2 \\right)$.',
      steps: [
        {
          label: 'Express x in terms of u',
          formula: 'x = A + hu \\quad \\text{so} \\quad \\bar{x} = A + h\\bar{u}, \\quad \\text{where} \\quad \\bar{u} = \\frac{\\sum fu}{n}',
          explanation: 'This is the step-deviation mean formula of Lesson 2.1, read in reverse: the marks are a scaling of the u values, so every linear fact about x is the h-scaled fact about u.',
        },
        {
          label: 'Substitute into the definitional variance',
          formula: '\\sigma^2 = \\frac{\\sum f(x - \\bar{x})^2}{n} = \\frac{\\sum f\\left( (A + hu) - (A + h\\bar{u}) \\right)^2}{n} = \\frac{\\sum f h^2 (u - \\bar{u})^2}{n}',
          explanation: 'The anchor cancels inside the deviation — the shift-blindness the next section proves generally — and the constant $h^2$ factors out of the weighted sum.',
        },
        {
          label: 'Apply the computational identity to u',
          formula: '\\frac{\\sum f(u - \\bar{u})^2}{n} = \\frac{\\sum fu^2}{n} - \\bar{u}^2 = \\frac{\\sum fu^2}{n} - \\left( \\frac{\\sum fu}{n} \\right)^2',
          explanation: 'The u values are just data with frequencies; the computational formula of Section 3 applies to them verbatim.',
        },
        {
          label: 'Scale back by h squared',
          formula: '\\sigma^2 = h^2\\left( \\frac{\\sum fu^2}{n} - \\left( \\frac{\\sum fu}{n} \\right)^2 \\right)',
          explanation: 'The variance of the marks is the variance of the codes, squared up by the step length — the scale law of Section 6 at work inside the formula itself.',
        },
      ],
      result: 'On G1: $\\sigma^2 = 10^2\\left( \\frac{60}{40} - 0^2 \\right) = 100 \\times 1.5 = 150$ — the direct route\u2019s 150 returned from two one-digit sums, 0 and 60. The routes agree, as algebra demands.',
    },
    { kind: 'figure', caption: 'Figure F3 — the G1 step-deviation ladder. Three rails carry the u column (−2 to 2), the fu column (sum 0) and the fu² column (sum 60); the verdict badge builds σ² = 100 × (60 ÷ 40 − 0) = 150 from the two rail sums alone.', svg: stat3CLadderFig() },
    {
      kind: 'para',
      text: 'The two routes agree on G1 because they are the same computation at two magnifications, but the audit habit still pays: read $\\sum fu = 0$ as a checksum on the mean, not merely as a number. Had the mean been mis-copied as 34, the u column would still be integers (the anchor is arbitrary) but $\\sum fu$ would be nonzero — 4, in fact — and the formula\u2019s inner bracket would silently become $\\frac{60}{40} - 0.16$, returning a variance of 134 instead of 150. The ladder catches its own errors; that is what a well-engineered craft is for. Exercise 6 rebuilds the whole table from scratch, and its solution figure draws the three rails again as a strip of paired boxes.',
    },
    /* -------------------------------------------------------------- */
    /* 6. the shift and scale laws                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Shift and Scale Laws' },
    {
      kind: 'para',
      text: 'Two structural laws govern what happens to a variance when the data are re-measured, and both can be witnessed on D1 before any algebra. The shift law: add the same constant $c$ to every observation and the mean rides along — D1 shifted by $+5$ becomes 7, 9, 11, 13, 15 with mean $11 = 6 + 5$ — while every deviation is untouched, because $(x + c) - (\\bar{x} + c) = x - \\bar{x}$. The sum of squares about the new mean is still 40, so $\\sigma^2$ is STILL 8: the spread is shift-blind. The scale law: multiply every observation by a constant $a$ and every deviation is multiplied by $a$, so the squares are multiplied by $a^2$; D1 doubled becomes 4, 8, 12, 16, 20 with mean 12 and $\\sigma^2 = \\frac{160}{5} = 32 = 2^2 \\times 8$, while $\\sigma$ doubles from $2\\sqrt{2}$ to $4\\sqrt{2} \\approx 5.6569$.',
    },
    {
      kind: 'derivation',
      title: 'The shift and scale laws for the variance',
      statement: 'For a dataset with variance $\\sigma^2$, prove (i) $\\sigma^2_{x + c} = \\sigma^2$ for any constant shift $c$, and (ii) $\\sigma^2_{ax} = a^2 \\sigma^2$ for any constant scale $a$.',
      steps: [
        {
          label: 'Shift: the mean rides along',
          formula: '\\overline{x + c} = \\bar{x} + c \\quad \\Rightarrow \\quad (x_i + c) - \\overline{x + c} = x_i - \\bar{x}',
          explanation: 'Adding c to every observation adds c to the sum and hence to the mean; inside the deviation the two additions cancel exactly.',
        },
        {
          label: 'Shift: the deviations are untouched',
          formula: '\\sigma^2_{x + c} = \\frac{\\sum (x_i - \\bar{x})^2}{n} = \\sigma^2',
          explanation: 'The shift-blindness is structural: spread measures distance from the centre, and shifting moves the centre with the data.',
        },
        {
          label: 'Scale: the deviations scale',
          formula: '\\overline{ax} = a\\bar{x} \\quad \\Rightarrow \\quad ax_i - \\overline{ax} = a(x_i - \\bar{x}) \\quad \\Rightarrow \\quad \\sigma^2_{ax} = \\frac{\\sum a^2 (x_i - \\bar{x})^2}{n} = a^2 \\sigma^2',
          explanation: 'Every deviation is multiplied by a, so every square is multiplied by a squared — and $a^2$ factors out of the sum, whatever the sign of $a$.',
        },
        {
          label: 'Read the standard deviation',
          formula: '\\sigma_{ax} = \\sqrt{a^2 \\sigma^2} = |a|\\, \\sigma',
          explanation: 'The square root promotes the constant back to the data\u2019s units: the SD scales by the absolute value, because spread cannot be negative even when the scale factor is.',
        },
      ],
      result: 'Witnessed on D1: shift $+5$ moves the mean 6 to 11 and leaves $\\sigma^2 = 8$; scale $\\times 2$ moves the mean to 12 and lifts $\\sigma^2$ to $32 = 4 \\times 8$, $\\sigma$ to $4\\sqrt{2}$. Location is what shifts cannot touch; scale is what squares must obey.',
    },
    { kind: 'figure', caption: 'Figure F4 — the shift/scale strip. Three number lines: the original D1 (σ² = 8), D1 shifted by +5 (mean 11, σ² still 8 — the deviations ride along), and D1 scaled by ×2 (mean 12, σ² = 32, quadrupled). The spread marker is blind to the shift and obedient to the square of the scale.', svg: stat3CShiftScaleFig() },
    {
      kind: 'para',
      text: 'The laws compose, and composition is where examination questions live. Shift first, then scale: D1 shifted by 5 and doubled gives 14, 18, 22, 26, 30 — the deviations are the doubled originals, so $\\sigma^2 = 32$ still. Scale first, then shift: the same five values arrive at the same spread. Order never matters for $\\sigma^2$, because shifts do nothing to it and scales commute with each other. The general re-measurement $y = a x + b$ therefore carries $\\sigma^2_y = a^2 \\sigma^2_x$ and $\\sigma_y = |a|\\, \\sigma_x$ — the constant $b$ vanishing without a trace. Exercise 15 proves both laws from the definition and witnesses them on the pinned instances; Exercise 11 applies the scale law blind, to a variance 4 that is never re-computed from data at all.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The scale law is squared — the classic half-mark trap',
      text: 'The most common examination slip in this unit: doubling every value and reporting the variance doubled. The variance scales by $a^2$, the standard deviation by $a$. A variance of 4 doubled in data becomes a variance of 16, not 8; an SD of 3 becomes 6. The twin slip afflicts shifts: adding 5 to every value changes nothing about the spread — a question offered with tempting wrong answers such as “the variance also gains 5”. Anchor the instinct with Figure F4\u2019s strip: the middle line moved its whole population rightward and its σ² badge never flickered; the bottom line stretched and the badge obeyed the square.',
    },
    /* -------------------------------------------------------------- */
    /* 7. the units law + the reporting craft                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Units Law and the Reporting Craft' },
    {
      kind: 'para',
      text: 'Variance inherits its units from the data and squares them. If the observations are marks, the variance is in marks$^2$; if hours, hours$^2$; if centimetres, cm². A squared unit is a unit nobody thinks in: “the variance of the class is 8 marks-squared” communicates almost nothing, because there is no such thing as a mark-squared in the reader\u2019s experience. The standard deviation repairs this by construction: $\\sigma = \\sqrt{8} \\approx 2.83$ marks, the square root unwinding the square and returning the spread to the units the data was born in. This is the units law — variance squares units, standard deviation restores them — and it is the reason σ, not σ², is the reportable spread in every applied field from meteorology to pharmacology.',
    },
    {
      kind: 'para',
      text: 'The units law also explains the geometric reading that makes σ genuinely interpretable rather than merely unit-correct. On D1, σ ≈ 2.83 marks: the typical mark sits roughly 2.83 marks from the centre of 6 — visibly true in the frame itself, whose deviations are 2, 4 and 0. On D2, σ ≈ 2.65 hours against a mean of 6: a study list whose typical member is about two and a half hours from the average study load. Chebyshev\u2019s inequality (a later book\u2019s theorem) will show that σ controls the whole distribution\u2019s excursions, and for the near-bell-shaped data of practice, the famous two-thirds rule of thumb holds: most observations live within one σ of the mean. D2 plays along: eight of its ten values sit within 2.6458 of 6.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Report σ in data units; quote σ² only for algebra',
      text: 'A results table listing “variance = 7” next to marks measured in hours is a units error wearing a decimal point. Quote the standard deviation — σ = √7 ≈ 2.65 hours — and keep the variance for the algebra where it belongs: combining spreads, checking identities, feeding formulas. And never mix the two in one sentence: “the SD is 7” when 7 is the variance is the single most frequent error in marked scripts. When a question supplies a variance and asks for consistency comparisons, square-root it first; when it supplies an SD and asks for the scale law, square it first. The units of the number you hold tell you which instrument you are carrying.',
    },
    {
      kind: 'para',
      text: 'One honesty note, named and deferred. Everything in this lesson divides by $n$ — the population form of the variance, the σ of a complete dataset. When the data are a sample used to estimate a wider population\u2019s variance, the honest divisor is $n - 1$, and the resulting statistic is written $s^2$ with its own square root $s$; the correction, called Bessel\u2019s correction, exists because a sample\u2019s deviations are measured from the sample\u2019s own mean, which slightly flatters the spread. That story belongs to Chapter 6, where estimation is built; this lesson computes descriptive variance, describing exactly the data at hand, and says so. What Chapter 6 will need from here — the smoothness, the identity, the two structural laws — is now all in place.',
    },
    /* -------------------------------------------------------------- */
    /* 8. worked illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Find the variance and standard deviation of D1 = [2, 4, 6, 8, 10] by the definitional route, then verify by the computational identity.',
      steps: [
        'Take: the mean is $\\bar{x} = \\frac{2 + 4 + 6 + 8 + 10}{5} = \\frac{30}{5} = 6$.',
        'Now, the deviations $x - 6$ are $-4, -2, 0, 2, 4$, which sum to $0$ — the balance check passes.',
        'So, the squares are $16, 4, 0, 4, 16$ and $\\sum (x - \\bar{x})^2 = 40$.',
        'Hence $\\sigma^2 = \\frac{40}{5} = 8$ and $\\sigma = \\sqrt{8} = 2\\sqrt{2} \\approx 2.8284$ by the definitional route.',
        'Check (computational identity): $\\sum x^2 = 4 + 16 + 36 + 64 + 100 = 220$.',
        'So, $\\sigma^2 = \\frac{220}{5} - 6^2 = 44 - 36 = 8$ — the two rulers agree.',
      ],
      answer: 'σ² = 8 marks², σ = 2√2 ≈ 2.8284 marks, verified by both routes (40/5 and 220/5 − 36).',
    },
    {
      kind: 'example',
      title: 'The weekly study hours of ten students are 3, 5, 7, 4, 6, 2, 9, 8, 5, 11 with mean 6. Find the standard deviation by the computational identity and confirm the definitional route.',
      steps: [
        'Take: $\\sum x^2 = 9 + 25 + 49 + 16 + 36 + 4 + 81 + 64 + 25 + 121 = 430$ with $n = 10$ and $\\bar{x} = 6$.',
        'So, the computational identity reads $\\sigma^2 = \\frac{430}{10} - 6^2 = 43 - 36 = 7$.',
        'Hence $\\sigma = \\sqrt{7} \\approx 2.6458$ hours.',
        'Check (definitional): the deviations from 6 are $-3, -1, 1, -2, 0, -4, 3, 2, -1, 5$, which cancel at $0$.',
        'Now, the squared deviations are $9, 1, 1, 4, 0, 16, 9, 4, 1, 25$ and sum to $70$.',
        'So, $\\sigma^2 = \\frac{70}{10} = 7$ — the same variance, and the identity is witnessed on a second frame.',
      ],
      answer: 'σ² = 7 hours², σ = √7 ≈ 2.6458 hours; both rulers read 7.',
    },
    {
      kind: 'example',
      title: 'For the grouped table G1 (classes 10–60, marks 15/25/35/45/55, frequencies 6/8/10/12/4, mean 35), find σ² by the step-deviation route and cross-check by the direct route.',
      steps: [
        'Build the step column: with $A = 35$ and $h = 10$, $u = \\frac{x - 35}{10}$ gives $-2, -1, 0, 1, 2$.',
        'Now, weight by the frequencies: the fu column is $-12, -8, 0, 12, 8$, so $\\sum fu = 0$ — the mean really is 35.',
        'So, square before weighting: the fu² column is $24, 8, 0, 12, 16$, so $\\sum fu^2 = 60$.',
        'Hence $\\sigma^2 = h^2\\left( \\frac{\\sum fu^2}{N} - \\left( \\frac{\\sum fu}{N} \\right)^2 \\right) = 100 \\times \\left( \\frac{60}{40} - 0 \\right) = 100 \\times 1.5 = 150$.',
        'So, $\\sigma = \\sqrt{150} = 5\\sqrt{6} \\approx 12.2474$ marks.',
        'Check (direct route): $\\sum f(x - 35)^2 = 2400 + 800 + 0 + 1200 + 1600 = 6000$, so $\\sigma^2 = \\frac{6000}{40} = 150$ — the routes agree.',
      ],
      answer: 'σ² = 150 marks², σ = 5√6 ≈ 12.2474 marks, by both the step route (100 × (60/40 − 0)) and the direct route (6000/40).',
    },
    {
      kind: 'example',
      title: 'D1 = [2, 4, 6, 8, 10] has σ² = 8 and σ = 2√2. Find the variance and SD after (i) adding 5 to every value and (ii) doubling every value — without recomputing from the data.',
      steps: [
        'Take (i): the shift law says $\\sigma^2_{x + c} = \\sigma^2$ for any constant $c$.',
        'Now, D1 + 5 = [7, 9, 11, 13, 15] with mean $6 + 5 = 11$.',
        'So, the variance is still $\\sigma^2 = 8$ and $\\sigma$ is still $2\\sqrt{2} \\approx 2.8284$.',
        'Verify (i): the deviations from 11 are $-4, -2, 0, 2, 4$ — identical to the originals — so the sum of squares is still 40.',
        'Take (ii): the scale law says $\\sigma^2_{ax} = a^2 \\sigma^2$ and $\\sigma_{ax} = |a|\\, \\sigma$.',
        'So, with $a = 2$: the new variance is $2^2 \\times 8 = 32$ and the new SD is $2 \\times 2\\sqrt{2} = 4\\sqrt{2} \\approx 5.6569$.',
        'Verify (ii): [4, 8, 12, 16, 20] has mean 12 and deviations $\\pm 8, \\pm 4, 0$, squares $64 + 16 + 0 + 16 + 64 = 160$, and $\\frac{160}{5} = 32$.',
      ],
      answer: 'After +5: σ² = 8 unchanged, σ ≈ 2.8284. After ×2: σ² = 32 = 4 × 8, σ = 4√2 ≈ 5.6569.',
    },
    /* -------------------------------------------------------------- */
    /* 9. properties + exam corner                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Properties of the Variance, Harvested' },
    {
      kind: 'para',
      text: 'From the definitions, the identity and the two laws, the working properties of the variance can be harvested in one place. Each is a one-line theorem with a verified instance on the pinned data, and each is a complete answer to some examination question:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The variance is the mean of the squares minus the square of the mean: $\\sigma^2 = \\frac{\\sum x^2}{n} - \\bar{x}^2$ (D1: $\\frac{220}{5} - 36 = 8$; D2: $\\frac{430}{10} - 36 = 7$).',
        'The variance is never negative, and it is zero exactly when every observation equals the mean (D1\u2019s central value 6 contributes the zero square of Figure F1).',
        'The variance is shift-blind: adding $c$ to every observation leaves $\\sigma^2$ unchanged (D1 + 5 keeps $\\sigma^2 = 8$, mean 11).',
        'The variance scales by $a^2$: multiplying every observation by $a$ multiplies $\\sigma^2$ by $a^2$ and $\\sigma$ by $|a|$ (D1 × 2 gives $\\sigma^2 = 32$, $\\sigma = 4\\sqrt{2}$).',
        'The squared penalty concentrates weight at the extremes: on D2 the single 11 owns $\\frac{25}{70} \\approx 35.7\\%$ of the sum of squares against $\\frac{5}{22} \\approx 22.7\\%$ of the absolute deviations.',
        'The variance carries squared units; the standard deviation restores the data\u2019s units (D1: 8 marks$^2$ against 2.8284 marks), which is why σ is the reported spread.',
        'For grouped data with equal class width $h$, the step route compresses the whole computation to $\\sigma^2 = h^2\\left( \\frac{\\sum fu^2}{n} - \\left( \\frac{\\sum fu}{n} \\right)^2 \\right)$ (G1: $100 \\times (1.5 - 0) = 150$).',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where examinations put the variance',
      text: 'JEE Main 2026 keeps Statistics as a short, high-yield unit and its variance questions are formula work: compute σ or σ² of an ungrouped list — where the computational identity is the marked speed craft — or of a grouped table, where the step-deviation route with the full fu/fu² table is the expected solution; shift-and-scale questions (“if every observation is doubled, the new variance is…”) test the $a^2$ law and are answered in one line. A-Level Statistics asks for standard deviations from frequency tables and for commentary on what a large σ says about consistency; IB Mathematics AI 4.2 expects σ from GDC output but the paper still asks its meaning in context; CUET runs direct one-step computations; the digital SAT Problem Solving and Data Analysis set compares spreads qualitatively and occasionally asks which of two lists has the larger SD — answerable from the squared-penalty intuition alone. All items in this lesson\u2019s exercise sets that mimic such formats are labelled exam-style; they are practice questions, not past-paper quotations.',
    },
    /* -------------------------------------------------------------- */
    /* 10. terms                                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vocabulary of Spread, Squared' },
    {
      kind: 'terms',
      items: [
        { term: 'Variance', def: 'The mean of the squared deviations from the mean: $\\sigma^2 = \\frac{\\sum (x - \\bar{x})^2}{n}$ ungrouped, $\\sigma^2 = \\frac{\\sum f(x - \\bar{x})^2}{N}$ grouped. Carries squared units.' },
        { term: 'Standard deviation', def: 'The positive square root of the variance, $\\sigma = \\sqrt{\\sigma^2}$: the spread restored to the data\u2019s own units, and the reportable form.' },
        { term: 'Squared deviation', def: 'The quantity $(x - \\bar{x})^2$: a deviation rendered as area, growing quadratically with distance and blind to the deviation\u2019s sign.' },
        { term: 'Sum of squares', def: 'The total $\\sum (x - \\bar{x})^2$ of the squared deviations, the numerator of the variance (D1: 40; D2: 70; G1: 6000).' },
        { term: 'Computational formula', def: 'The identity $\\sigma^2 = \\frac{\\sum x^2}{n} - \\bar{x}^2$: the variance from raw squares alone, with no deviation column — the examination speed craft.' },
        { term: 'Step deviation (sigma form)', def: 'The equal-width grouped route $\\sigma^2 = h^2\\left( \\frac{\\sum fu^2}{n} - \\left( \\frac{\\sum fu}{n} \\right)^2 \\right)$, with $u = \\frac{x - A}{h}$; on G1 it reads 100 × (1.5 − 0) = 150.' },
        { term: 'Shift invariance', def: 'The law that adding a constant to every observation leaves the variance unchanged: $\\sigma^2_{x + c} = \\sigma^2$. Spread is blind to location.' },
        { term: 'Scale linearity', def: 'The law that multiplying every observation by $a$ multiplies $\\sigma^2$ by $a^2$ and $\\sigma$ by $|a|$: $\\sigma^2_{ax} = a^2 \\sigma^2$.' },
        { term: 'Units law', def: 'Variance squares the data\u2019s units (marks$^2$); the square root restores them. The reason σ, not σ², is the reported spread.' },
        { term: 'Outlier penalty', def: 'The square\u2019s deliberate overcharging of far values: on D2 the 11 pays 35.7% of the sum of squares against a 22.7% linear share.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 11. formula cards                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Formula Cards' },
    { kind: 'formula', name: 'Definitional variance (ungrouped)', latex: '\\sigma^2 = \\frac{\\sum_{i=1}^{n} (x_i - \\bar{x})^2}{n}', note: 'Mean of the squared deviations. D1: 40 ÷ 5 = 8.' },
    { kind: 'formula', name: 'Definitional variance (grouped)', latex: '\\sigma^2 = \\frac{\\sum f(x - \\bar{x})^2}{\\sum f}', note: 'Frequencies weight the squares. G1 direct: 6000 ÷ 40 = 150.' },
    { kind: 'formula', name: 'Computational formula', latex: '\\sigma^2 = \\frac{\\sum x^2}{n} - \\bar{x}^2', note: 'The mean of the squares minus the square of the mean. D1: 220/5 − 36 = 8; D2: 430/10 − 36 = 7.' },
    { kind: 'formula', name: 'Step-deviation variance', latex: '\\sigma^2 = h^2\\left( \\frac{\\sum fu^2}{n} - \\left( \\frac{\\sum fu}{n} \\right)^2 \\right), \\quad u = \\frac{x - A}{h}', note: 'Equal class widths only. G1: 100 × (60/40 − 0) = 150.' },
    { kind: 'formula', name: 'Standard deviation', latex: '\\sigma = \\sqrt{\\sigma^2}', note: 'The reportable spread, in data units. D1: √8 = 2√2 ≈ 2.8284.' },
    { kind: 'formula', name: 'Shift law', latex: '\\sigma^2_{x + c} = \\sigma^2', note: 'Adding a constant moves the mean and nothing else. D1 + 5: mean 11, σ² still 8.' },
    { kind: 'formula', name: 'Scale law', latex: '\\sigma^2_{ax} = a^2 \\sigma^2, \\quad \\sigma_{ax} = |a|\\, \\sigma', note: 'The variance obeys the square of the scale. D1 × 2: σ² = 32, σ = 4√2.' },
    /* -------------------------------------------------------------- */
    /* 12. quiz                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check on the variance',
      items: [
        {
          q: 'The variance of D1 = [2, 4, 6, 8, 10], whose mean is 6, is:',
          options: [
            '0, because the deviations −4, −2, 0, 2, 4 cancel',
            '6, the mean of the data itself',
            '16, the largest of the squared deviations',
            '10, half of the sum of squares 40 ÷ 2',
            '8, from $\\sigma^2 = \\frac{\\sum (x - 6)^2}{5} = \\frac{40}{5}$',
          ],
          answer: 4,
          explain: 'The deviations from 6 are −4, −2, 0, 2, 4; they cancel at zero, which is why they must be squared before averaging. The squares 16, 4, 0, 4, 16 sum to 40 and 40 ÷ 5 = 8, so σ² = 8 and σ = 2√2. Option 0 confuses the sum of deviations (zero) with the variance; 6 is the mean, a centre not a spread; 16 is one square, not their average; and 10 divides the sum of squares by 2 instead of by n = 5.',
        },
        {
          q: 'The study hours [3, 5, 7, 4, 6, 2, 9, 8, 5, 11] have mean 6 and Σx² = 430. Using the computational identity, σ² is:',
          options: [
            '43, the raw quotient Σx² ÷ n without the correction',
            '394, from 430 − 36',
            '−7, because the square of the mean is subtracted from zero',
            '7, from $\\sigma^2 = \\frac{430}{10} - 6^2 = 43 - 36$',
            '22, the sum of the absolute deviations',
          ],
          answer: 3,
          explain: 'The computational identity is the mean of the squares minus the square of the mean: σ² = 430/10 − 36 = 43 − 36 = 7, matching the definitional route 70/10 = 7. Option 43 forgets to subtract x̄²; 394 subtracts once instead of dividing first; −7 reverses the order of the subtraction, and a variance can never be negative; 22 is Σ|x − 6|, the linear total that Lesson 3.2\u2019s mean deviation would divide by 10 to give MD = 2.2.',
        },
        {
          q: 'For the grouped table G1 (h = 10, A = 35, Σfu = 0, Σfu² = 60, N = 40), the step-deviation route gives σ² =',
          options: [
            '150, from $h^2\\left( \\frac{\\sum fu^2}{n} - \\left( \\frac{\\sum fu}{n} \\right)^2 \\right) = 100 \\times (1.5 - 0)$',
            '60, the raw sum Σfu² itself',
            '6000, the direct sum Σf(x − 35)² without dividing',
            '15, from 600 ÷ 40',
            '5√6, quoted as a variance',
          ],
          answer: 0,
          explain: 'The step formula squares the step length: σ² = 10² × (60/40 − 0²) = 100 × 1.5 = 150, so σ = √150 = 5√6 ≈ 12.2474. Option 60 is the inner sum before scaling by h² and averaging; 6000 is the direct-route numerator awaiting division by N = 40; 15 divides by the wrong constant; and 5√6 ≈ 12.2474 is the standard deviation, not the variance — a units error in formula clothing.',
        },
        {
          q: 'D1 has σ² = 8. If 5 is added to every observation, the new variance is:',
          options: [
            '33, the old variance shifted up by 5',
            '8, because $\\sigma^2_{x + c} = \\sigma^2$ — the spread is shift-blind',
            '13, from 8 + 5² misapplied to a shift',
            '40, the shifted sum of squares about zero',
            '3, the old variance reduced by 5',
          ],
          answer: 1,
          explain: 'Adding a constant to every observation moves the mean with the data, so every deviation (x + 5) − (6 + 5) = x − 6 is unchanged and the sum of squares about the new mean 11 is still 40: σ² stays 8. Option 33 treats the shift as if it entered the variance linearly; 13 squares the constant against the wrong law — shifts never square; 40 is the sum of squares, not the variance (divide by 5); and 3 invents a downward drift that no shift produces.',
        },
        {
          q: 'A class\u2019s marks have variance 36 marks². The standard deviation is:',
          options: [
            '36 marks, the variance relabelled',
            '6 marks², still a squared unit',
            '6 marks — $\\sigma = \\sqrt{36}$, back in the data\u2019s units',
            '1296 marks, from squaring the variance',
            'undefined until the mean is known',
          ],
          answer: 2,
          explain: 'The standard deviation is the square root of the variance: σ = √36 = 6 marks, and the square root restores the units the variance had squared — this is the units law. Option 36 relabels the variance without the root; 6 marks² takes the root of the number but keeps the squared unit, the very error the SD exists to remove; 1296 squares the variance, a second square where a root is called for; and the mean is not needed — the SD is defined from the variance alone.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 13. exercises                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises on the Variance',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Find the variance and standard deviation of [2, 4, 6, 8, 10] by the definitional route.',
              solution: [
                'Take: the mean is $\\frac{2 + 4 + 6 + 8 + 10}{5} = \\frac{30}{5} = 6$.',
                'Now, the deviations $x - 6$ are $-4, -2, 0, 2, 4$, summing to $0$ — the balance check passes.',
                'So, the squares are $16, 4, 0, 4, 16$ with $\\sum (x - 6)^2 = 40$.',
                'Hence $\\sigma^2 = \\frac{40}{5} = 8$ and $\\sigma = \\sqrt{8} = 2\\sqrt{2} \\approx 2.8284$.',
              ],
              answer: 'σ² = 8, σ = 2√2 ≈ 2.8284',
            },
            {
              q: 'Find the variance and standard deviation of the first seven natural numbers 1, 2, 3, 4, 5, 6, 7.',
              solution: [
                'Take: the mean is $\\frac{1 + 2 + \\cdots + 7}{7} = \\frac{28}{7} = 4$.',
                'Now, the deviations from 4 are $-3, -2, -1, 0, 1, 2, 3$, which cancel at $0$.',
                'So, the squares are $9, 4, 1, 0, 1, 4, 9$ and their sum is $28$.',
                'Hence $\\sigma^2 = \\frac{28}{7} = 4$ and $\\sigma = \\sqrt{4} = 2$.',
              ],
              answer: 'σ² = 4, σ = 2',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Compute the variance of [2, 4, 6, 8, 10] by the computational identity and confirm it agrees with the definitional value.',
              solution: [
                'Take: $\\sum x^2 = 4 + 16 + 36 + 64 + 100 = 220$ and $\\bar{x} = 6$ with $n = 5$.',
                'So, the identity reads $\\sigma^2 = \\frac{220}{5} - 6^2 = 44 - 36 = 8$.',
                'Check (definitional): the deviations $-4, -2, 0, 2, 4$ square to $16, 4, 0, 4, 16$ and $\\frac{40}{5} = 8$.',
                'Hence both rulers read $\\sigma^2 = 8$; no deviation column was needed on the computational route.',
              ],
              answer: 'σ² = 8 (220/5 − 36 = 44 − 36, agreeing with 40/5)',
            },
            {
              q: 'The weekly study hours of ten students are 3, 5, 7, 4, 6, 2, 9, 8, 5, 11 with mean 6. Find the variance and standard deviation.',
              solution: [
                'Take: the deviations from 6 are $-3, -1, 1, -2, 0, -4, 3, 2, -1, 5$, summing to $0$.',
                'Now, the squares are $9, 1, 1, 4, 0, 16, 9, 4, 1, 25$ and $\\sum (x - 6)^2 = 70$.',
                'So, $\\sigma^2 = \\frac{70}{10} = 7$ hours$^2$.',
                'Hence $\\sigma = \\sqrt{7} \\approx 2.6458$ hours.',
                'Check: $\\sum x^2 = 430$ and $\\frac{430}{10} - 36 = 43 - 36 = 7$ — the identity agrees.',
              ],
              answer: 'σ² = 7 hours², σ = √7 ≈ 2.6458 hours',
            },
            {
              q: 'Five observations have deviations from their mean equal to −2, −1, 0, 1 and 2. Find the variance and standard deviation without knowing the observations.',
              solution: [
                'Take: the variance needs only the deviations, since $\\sigma^2$ is the mean of their squares.',
                'Now, the squares are $4, 1, 0, 1, 4$ and their sum is $10$.',
                'So, $\\sigma^2 = \\frac{10}{5} = 2$.',
                'Hence $\\sigma = \\sqrt{2} \\approx 1.4142$ — and the data themselves (any five values with this deviation pattern) are never needed.',
              ],
              answer: 'σ² = 2, σ = √2 ≈ 1.4142 (from squares 4 + 1 + 0 + 1 + 4 = 10)',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'For the grouped table G1 (marks 15, 25, 35, 45, 55; frequencies 6, 8, 10, 12, 4; mean 35), find σ² by the step-deviation route and cross-check by the direct route.',
              solution: [
                'Build the u column: with $A = 35$ and $h = 10$, $u = \\frac{x - 35}{10} = -2, -1, 0, 1, 2$.',
                'Now, the fu column is $-12, -8, 0, 12, 8$, so $\\sum fu = 0$ (the checksum on the mean 35).',
                'So, the fu² column is $24, 8, 0, 12, 16$, so $\\sum fu^2 = 60$.',
                'Hence $\\sigma^2 = 10^2\\left( \\frac{60}{40} - \\left( \\frac{0}{40} \\right)^2 \\right) = 100 \\times 1.5 = 150$.',
                'So, $\\sigma = \\sqrt{150} = 5\\sqrt{6} \\approx 12.2474$ marks.',
                'Check (direct): $\\sum f(x - 35)^2 = 2400 + 800 + 0 + 1200 + 1600 = 6000$ and $\\frac{6000}{40} = 150$ — the routes agree.',
              ],
              answer: 'σ² = 150, σ = 5√6 ≈ 12.2474 (Σfu = 0, Σfu² = 60; direct cross-check 6000 ÷ 40)',
              figures: [
                { caption: 'The G1 ladder of Ex6: the u column −2 to 2 weighted by f = 6, 8, 10, 12, 4 gives Σfu = 0 and Σfu² = 60, building σ² = 100 × (60/40 − 0) = 150.', svg: stat3CULadderFig() },
              ],
            },
            {
              q: 'Use the computational identity to find σ² of the study-hours record (mean 6, Σx² = 430, n = 10), and confirm the definitional route on the same ledger.',
              solution: [
                'Take: $\\sigma^2 = \\frac{\\sum x^2}{n} - \\bar{x}^2 = \\frac{430}{10} - 6^2$.',
                'So, $\\sigma^2 = 43 - 36 = 7$.',
                'Check (definitional): the squared deviations $9, 1, 1, 4, 0, 16, 9, 4, 1, 25$ sum to $70$, and $\\frac{70}{10} = 7$.',
                'Hence both rulers read $\\sigma^2 = 7$ and $\\sigma = \\sqrt{7} \\approx 2.6458$.',
              ],
              answer: 'σ² = 7 (430 ÷ 10 − 36 = 43 − 36; definitional 70 ÷ 10 = 7)',
              figures: [
                { caption: 'The two-ruler bridge of Ex7: the definitional ruler divides 70 by 10; the computational ruler computes 43 − 36. Both land on σ² = 7.', svg: stat3CBridgeMiniFig() },
              ],
            },
            {
              q: 'On the study-hours record (mean 6, n = 10), price the outlier: find the share of the single value 11 in Σ|x − 6| = 22 and in Σ(x − 6)² = 70, and compare.',
              solution: [
                'Take: the deviation of the 11 is $11 - 6 = 5$, the largest in absolute value.',
                'Now, its linear share is $\\frac{5}{22} \\approx 0.2273$, about $22.7\\%$ of the absolute deviations.',
                'So, its squared share is $\\frac{25}{70} \\approx 0.3571$, about $35.7\\%$ of the sum of squares.',
                'Compare: one value out of ten owns 35.7% of the variance\u2019s raw material against 22.7% of the distance total — the square\u2019s penalty raised the bill by thirteen points.',
                'Hence the square concentrates the spread story at the extremes, which is precisely its declared value system.',
              ],
              answer: 'the 11 carries 25/70 ≈ 35.7% of the squares against 5/22 ≈ 22.7% of the absolute deviations',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style (JEE pattern): every value of D1 = [2, 4, 6, 8, 10] is increased by 5. Find the new mean and the new variance, citing the law used.',
              solution: [
                'Take: the shift law — adding $c$ to every observation adds $c$ to the mean and leaves $\\sigma^2$ untouched.',
                'Now, the new values are $7, 9, 11, 13, 15$ with mean $6 + 5 = 11$.',
                'So, the deviations from 11 are $-4, -2, 0, 2, 4$ — identical to the originals.',
                'Hence the new variance is $\\sigma^2 = 8$ (sum of squares still 40, divisor still 5) and the new SD is still $2\\sqrt{2}$.',
              ],
              answer: 'mean 11, σ² = 8 unchanged (the shift law)',
            },
            {
              q: 'Exam-style (JEE pattern): every value of D1 = [2, 4, 6, 8, 10] is doubled. Find the new mean, variance and standard deviation.',
              solution: [
                'Take: the scale law — multiplying by $a$ multiplies the mean by $a$, the variance by $a^2$ and the SD by $|a|$.',
                'Now, the new values are $4, 8, 12, 16, 20$ with mean $2 \\times 6 = 12$.',
                'So, $\\sigma^2 = 2^2 \\times 8 = 32$.',
                'Hence $\\sigma = 2 \\times 2\\sqrt{2} = 4\\sqrt{2} \\approx 5.6569$.',
                'Check: the deviations from 12 are $\\pm 8, \\pm 4, 0$; the squares $64, 16, 0, 16, 64$ sum to $160$ and $\\frac{160}{5} = 32$.',
              ],
              answer: 'mean 12, σ² = 32, σ = 4√2 ≈ 5.6569 (the scale law)',
              figures: [
                { caption: 'The mini strip of Ex10: the original line at σ² = 8 and the doubled line at σ² = 32 — the scale obeys the square.', svg: stat3CShiftMiniFig() },
              ],
            },
            {
              q: 'Exam-style (JEE pattern): five observations have variance 4. Every observation is doubled. Find the new variance and the new standard deviation.',
              solution: [
                'Take: the scale law, with $a = 2$ — no data are needed.',
                'Now, $\\sigma^2_{ax} = a^2 \\sigma^2 = 4 \\times 4 = 16$.',
                'So, the new standard deviation is $\\sqrt{16} = 4$ — which is $2 \\times$ the old $\\sigma = 2$, as the law demands.',
                'Hence doubling the data squares the variance: $4 \\to 16$, never $4 \\to 8$.',
              ],
              answer: 'σ² = 16, σ = 4',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Exam-style (consistency comparison): a marks list has variance 49 marks². Report the standard deviation with its units, and explain why 49 marks² is not the number to publish.',
              solution: [
                'Take: the units law — variance squares the data\u2019s units; the square root restores them.',
                'Now, $\\sigma = \\sqrt{49} = 7$ marks.',
                'So, the honest report is “a spread of 7 marks about the mean”, not “49 marks-squared”.',
                'Compare: a mark-squared is a unit nobody thinks in, while 7 marks sits on the same ruler as the marks themselves — it can be compared with a deviation, an interval width, a pass mark.',
                'Hence publish σ = 7 marks and keep the variance for the algebra.',
              ],
              answer: 'σ = 7 marks (the variance 49 marks² is algebra\u2019s number, not the report\u2019s)',
            },
            {
              q: 'Dataset A = [1, 2, 3, 4, 5] has σ² = 2. Dataset B is formed by doubling every value of A. Find σ² and σ of B by the scale law, and verify B\u2019s variance from its own deviations.',
              solution: [
                'Take: the scale law with $a = 2$: $\\sigma^2_B = 4 \\times \\sigma^2_A = 4 \\times 2 = 8$.',
                'Now, $\\sigma_B = 2\\sigma_A = 2\\sqrt{2} \\approx 2.8284$.',
                'Verify: B = [2, 4, 6, 8, 10] has mean 6 and deviations $-4, -2, 0, 2, 4$.',
                'So, the squares are $16, 4, 0, 4, 16$ with sum $40$, and $\\frac{40}{5} = 8$ — the law\u2019s prediction lands exactly.',
                'Hence B is A re-measured on a doubled ruler, and the variance obeyed the square of the ruler.',
              ],
              answer: 'σ²(B) = 8 = 4 × 2 and σ(B) = 4√2 ≈ 2.8284 (verified 40/5)',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Derive the computational identity $\\sigma^2 = \\frac{\\sum x^2}{n} - \\bar{x}^2$ from the definition, and witness every step on D1 = [2, 4, 6, 8, 10].',
              solution: [
                'Prove: $\\sum (x - \\bar{x})^2 = \\sum (x^2 - 2x\\bar{x} + \\bar{x}^2) = \\sum x^2 - 2\\bar{x} \\sum x + n\\bar{x}^2$.',
                'Prove: with $\\sum x = n\\bar{x}$ this becomes $\\sum x^2 - 2n\\bar{x}^2 + n\\bar{x}^2 = \\sum x^2 - n\\bar{x}^2$; divide by $n$.',
                'Witness on D1: $\\sum x = 30$, so $n\\bar{x}^2 = 5 \\times 36 = 180$, and $\\sum x^2 = 220$.',
                'So, the identity reads $\\sum (x - 6)^2 = 220 - 180 = 40$, and $\\sigma^2 = \\frac{40}{5} = 8$.',
                'Hence the computational route (220 and 180, then one division) reproduces the definitional 8 with no deviation column at all.',
              ],
              answer: 'σ² = 8, via Σ(x − x̄)² = Σx² − n·x̄² = 220 − 180 = 40 and 40/5',
            },
            {
              q: 'Prove the shift law ($\\sigma^2_{x + c} = \\sigma^2$) and the scale law ($\\sigma^2_{ax} = a^2 \\sigma^2$) from the definition, and witness both on D1 with c = 5, a = 2. Then state which number is reported and why.',
              solution: [
                'Prove (shift): $\\overline{x + c} = \\bar{x} + c$, so every deviation $(x_i + c) - (\\bar{x} + c) = x_i - \\bar{x}$ is untouched and $\\sigma^2$ is unchanged.',
                'Prove (scale): $\\overline{ax} = a\\bar{x}$, so $ax_i - \\overline{ax} = a(x_i - \\bar{x})$, the squares gain a factor $a^2$, and $\\sigma^2_{ax} = a^2 \\sigma^2$, $\\sigma_{ax} = |a|\\sigma$.',
                'Witness (shift): D1 + 5 = [7, 9, 11, 13, 15] has mean 11 and deviations $-4, -2, 0, 2, 4$: $\\sigma^2 = 8$ still.',
                'Witness (scale): 2·D1 = [4, 8, 12, 16, 20] has mean 12 and $\\sigma^2 = \\frac{160}{5} = 32 = 4 \\times 8$, $\\sigma = 4\\sqrt{2}$.',
                'Report: the standard deviation — the shift law and scale law belong to $\\sigma^2$ algebraically, but the units law sends σ, in the data\u2019s own units, to the reader.',
              ],
              answer: 'shift: σ² = 8 unchanged; scale: σ² = 32 = 2² × 8; report σ (units law)',
            },
          ],
        },
      ],
    },
  ],
}

export const lessonStat304: Lesson = {
  id: 'stat-the-coefficient-of-variation',
  number: '3.4',
  title: 'The Coefficient of Variation',
  concepts: [
    'coefficient of variation',
    'relative spread',
    'consistency',
    'unit-free comparison',
    'zero-shift trap',
    'grouped coefficient of variation',
    'more-consistent verdict',
  ],
  objectives: [
    'Define the coefficient of variation $\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\cdot 100$ and compute it for ungrouped and grouped data',
    'Decide the more-consistent verdict between two series from their CVs, and say exactly when the verdict is licensed',
    'Diagnose the zero-shift trap: why the same climate shows CV 25% in Celsius and 13.24% in Fahrenheit, and why CV is honest only on ratio scales',
    'Compute grouped CVs from reused tables (G1 and the ch.2 40-student table) and rank them by relative spread',
    'State the scale law $\\text{CV}(kx) = \\text{CV}(x)$ and the shift law of the CV, and name the failure modes of relative spread',
  ],
  prerequisites: ['stat-variance-and-standard-deviation-derived', 'stat-the-mean-ungrouped-and-grouped'],
  sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Absolute to Relative: the Instrument That Carries No Units' },
    {
      kind: 'para',
      text: 'Lesson 3.3 handed this chapter its most powerful absolute instrument: the variance $\\sigma^2$ and its square root $\\sigma$, computed from squared deviations about the mean. With it, the spread of ten study hours and the spread of forty grouped marks both collapsed to single honest numbers. But the standard deviation carries its data’s units wherever it goes: a σ of 8 marks, a σ of 8 rupees and a σ of 8 minutes are three different animals wearing one symbol. Comparing an 8-mark spread with an 8-rupee spread is not a calculation, it is a category error — marks and rupees do not live on a common ruler, so no absolute number can arbitrate between them.',
    },
    {
      kind: 'para',
      text: 'What a cross-scale comparison needs is an instrument that sheds its units: the spread measured not in marks or rupees but as a FRACTION of the level. That instrument is the relative spread — σ taken as a proportion of the mean — and its percentaged public face is the coefficient of variation. A series with σ = 8 about a mean of 40 carries 0.2 units of spread per unit of level; a series with the same σ = 8 about a mean of 20 carries 0.4. The absolute spread is identical; the relative spread has doubled, because the same turbulence sits on half the base. Every comparison this lesson makes — across scales, across units, across tables — is decided by this one ratio, never by σ alone.',
    },
    {
      kind: 'para',
      text: 'Four pinned threads run through the lesson. The A/B pair carries the same σ = 5√2 ≈ 7.0711 on two different levels, and the two-ruler contrast of Figure F1 shows the identical band widening relatively as the level drops. The X/Y pair shares the mean 55 with different spreads, and the face-off of Figure F2 turns their CVs into the classic “more consistent” verdict. The two thermometers of Figure F3 hold ONE climate in two scales and expose the zero-shift trap — the CV’s darkest honesty. And the grouped pair, G1 against the ch.2 forty-student table, lands the CV bars of Figure F4 on real examination tables. Every number is recomputed by the engine before any prose; the exercises then grade the same crafts L1 to L6.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why relative spread deserves its own lesson',
      text: 'The mean, the deviation, the variance and σ all answer questions about ONE dataset at ONE scale. The coefficient of variation answers a different question entirely: how turbulent is this series FOR ITS SIZE? That is the question an investor asks of two funds, a coach asks of two batsmen, a quality engineer asks of two filling machines. The instrument is one division — but the division rewrites what comparisons are legal, which verdicts are licensed, and where the trapdoor sits. One ratio, audited honestly, closes the chapter.',
    },
    /* -------------------------------------------------------------- */
    /* 2. CV defined                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Coefficient of Variation, Defined' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The coefficient of variation',
      text: 'For a series with mean $\\bar{x}$ (with $\\bar{x} \\neq 0$) and standard deviation $\\sigma$, the coefficient of variation is $\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100$. It reads: the spread per hundred units of level. Its un-percentaged form $\\frac{\\sigma}{\\bar{x}}$ is the coefficient of standard deviation. The CV carries no units at all: marks cancel marks, rupees cancel rupees, so two series on any scales whatsoever can finally be compared — provided the comparison is honest about where zero sits (Section 4).',
    },
    {
      kind: 'para',
      text: 'Compute the CV of series A = [40, 45, 50, 55, 60] and watch the machinery engage. The deviations from the mean 50 are −10, −5, 0, 5, 10, their squares sum to 100 + 25 + 0 + 25 + 100 = 250, and σ² = 250/5 = 50 — so σ = √50 = 5√2 ≈ 7.0711 marks. The CV is therefore $\\text{CV}_A = \\frac{5\\sqrt{2}}{50} \\times 100 = 10\\sqrt{2} \\approx 14.14\\%$: per 100 marks of level, series A scatters about 14.14 marks. The number has no units left in it; the marks cancelled in the division. What remains is pure relative shape, portable across any scale in the book.',
    },
    {
      kind: 'para',
      text: 'Now series B = [30, 35, 40, 45, 50]. Its deviations from the mean 40 are −10, −5, 0, 5, 10 — the IDENTICAL multiset — so σ² = 50 and σ = 5√2 again, exactly as for A. But the CV is $\\text{CV}_B = \\frac{5\\sqrt{2}}{40} \\times 100 = 12.5\\sqrt{2} \\approx 17.68\\%$. Same absolute spread, higher relative spread: the engine’s ratio check confirms CV_B/CV_A = 50/40 = 1.25, the inverse ratio of the means. B is relatively wilder, not because it scatters more (it does not — the bands are the same width) but because the same turbulence stands on a lower base. Figure F1 draws this two-ruler contrast: one band of width 5√2, two levels, two CVs.',
    },
    {
      kind: 'derivation',
      title: 'The scale law: multiplying every value by k leaves the CV unchanged',
      statement: 'Prove that for any dataset and any positive constant $k$, $\\text{CV}(kx) = \\text{CV}(x)$.',
      steps: [
        {
          label: 'Apply the scale laws of Lessons 2.1 and 3.3',
          formula: '\\sigma(kx) = k\\,\\sigma(x), \\qquad \\overline{kx} = k\\bar{x}',
          explanation: 'Lesson 3.3 proved that scaling every observation by k multiplies σ by k, and Lesson 2.1 proved the mean obeys the same law. Both level and spread scale together.',
        },
        {
          label: 'Form the CV of the scaled series',
          formula: '\\text{CV}(kx) = \\frac{\\sigma(kx)}{\\overline{kx}} \\times 100 = \\frac{k\\,\\sigma(x)}{k\\,\\bar{x}} \\times 100',
          explanation: 'The factor k appears in both numerator and denominator.',
        },
        {
          label: 'Cancel',
          formula: '\\text{CV}(kx) = \\frac{\\sigma(x)}{\\bar{x}} \\times 100 = \\text{CV}(x)',
          explanation: 'The k cancels exactly. The CV measures the shape of the data, not its size — which is precisely why it is the honest cross-scale instrument.',
        },
      ],
      result: '$\\text{CV}(kx) = \\text{CV}(x)$: the coefficient of variation is invariant under uniform scaling. Witnessed by the engine on series A doubled: [80, 90, 100, 110, 120] has σ = 10√2 and CV = 14.14% — bit-for-bit the CV of A.',
    },
    { kind: 'figure', caption: 'Figure F1 — the two-ruler contrast of the A/B pair. The SAME σ band of width 5√2 ≈ 7.0711 rides both number lines; on the mean-50 ruler it is the relative band 14.14%, on the mean-40 ruler the identical band spans 17.68% of the level. B is relatively wilder though the absolute spread is bit-for-bit equal.', svg: stat3DTwoRulerFig() },
    {
      kind: 'para',
      text: 'Read the two-ruler picture until it is reflex. The amber bands are physically congruent — same width in pixels, same width in marks — yet the lower ruler owns the larger CV, because a fixed width is a larger FRACTION of a smaller level. This is the grammar every examination question of the “which is more consistent?” family is written in: equal σ never means equal relative behaviour. When two series share σ, the series with the higher mean is automatically the more consistent one, and the CVs make the verdict numeric: 14.14% against 17.68%. The scale law proved above is the deep reason: rescale B upwards onto A’s level and its CV cannot change — so the verdict must be read off the levels, not off σ.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the consistency verdict                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Consistency Verdict: Same Mean, Lower CV Wins' },
    {
      kind: 'para',
      text: 'The classic examination craft pairs two series with the SAME mean and asks which is more consistent — steadier, more uniform, more reliable. Here the pinned pair: X = [40, 60, 70, 50, 55] and Y = [55, 45, 50, 60, 65]. Both sum to 275, so both means are $\\bar{x} = 55$: the two series are two crowds hovering about one centre. For X the deviations are −15, 5, 15, −5, 0, the squares sum to 225 + 25 + 225 + 25 + 0 = 500, and σ² = 500/5 = 100, so σ_X = 10. Its CV is $\\text{CV}_X = \\frac{10}{55} \\times 100 = \\frac{200}{11} \\approx 18.18\\%$.',
    },
    {
      kind: 'para',
      text: 'For Y the deviations about the same 55 are 0, −10, −5, 5, 10, the squares sum to 0 + 100 + 25 + 25 + 100 = 250, and σ² = 50, so σ_Y = 5√2 ≈ 7.0711. The CV is $\\text{CV}_Y = \\frac{5\\sqrt{2}}{55} \\times 100 = \\frac{100\\sqrt{2}}{11} \\approx 12.86\\%$ (exactly 12.8565 to four decimals). Same centre, half the variance: the engine confirms 12.86% < 18.18%, and Y is declared the more consistent series. Because the means are equal here, σ alone tells the same story (7.07 < 10) — but the CV is the instrument you cite, because the verdict must survive even when the means drift apart.',
    },
    { kind: 'figure', caption: 'Figure F2 — the face-off at the shared centre 55. The X row scatters across a σ = 10 band; the Y row hugs a σ = 5√2 ≈ 7.07 band of the same amber family. The dashed guide pins the common mean; the verdict boxes read CV = 18.18% (wilder) against CV = 12.86% (more consistent).', svg: stat3DFaceoffFig() },
    {
      kind: 'para',
      text: 'The verdict grammar deserves its exact words. When the means are EQUAL, σ and CV agree — the smaller σ is automatically the smaller CV, and either citation earns the marks. When the means DIFFER, σ alone is disqualified (Section 1’s category error) and the CV is the only legal arbiter. And when the verdict is asked in the reverse voice — “which series is more variable?” — the same ratio answers: the larger CV belongs to the relatively more variable series. Exercise 13 stages the sharpest version: a batsman with σ = 9 about a mean of 45 (CV 20%) loses the consistency verdict to a batsman with the LARGER σ = 10.5 about a mean of 60 (CV 17.5%). The absolute spread grew; the relative spread shrank; the CV, not σ, holds the gavel.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Do not crown the winner from σ when the means differ',
      text: 'The single most repeated error in this unit: two series with different means, a glance at the two σ values, and a verdict. Wrong instrument. A σ of 12 about a mean of 60 (CV 20%) is MORE consistent than a σ of 9 about a mean of 30 (CV 30%), even though 9 < 12. Compare CVs always when means differ; σ may be cited only alongside equal means. If an option set offers a σ-based verdict for unequal means, it is a trap built from this exact mistake.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the zero-shift trap                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Zero-Shift Trap: the CV’s Dark Honesty' },
    {
      kind: 'para',
      text: 'Everything so far treated the CV as the honest instrument. It is — within a licence that must now be read carefully. The CV divides by the mean, and the mean depends on WHERE THE ZERO OF THE SCALE SITS. Slide the zero and the denominator moves while σ does not budge: the CV changes though the data’s scatter has not. A spread of 5 about a mean of 20 is 25% of the level; the same physical spread about a mean of 68 is 9/68 ≈ 13.24% — the witness below makes it concrete. The CV, unlike σ, is not shift-blind, and pretending it is produces the most elegant lie in elementary statistics.',
    },
    {
      kind: 'para',
      text: 'The witness is one city’s climate. In Celsius the daily means have average 20°C with σ = 5°C, so the CV is $\\text{CV}_C = \\frac{5}{20} \\times 100 = 25\\%$ — exactly, the engine confirms. Now report the same weather in Fahrenheit: the conversion $F = 1.8C + 32$ rescales the SPREAD by 1.8 (σ = 9°F, a pure multiplication, since $1.8 \\times 5 = 9$) and re-anchors the LEVEL ($1.8 \\times 20 + 32 = 68$°F). The CV becomes $\\text{CV}_F = \\frac{9}{68} \\times 100 \\approx 13.24\\%$. Same city, same days, same physical variability — two CVs, 25% against 13.24%. Nothing about the climate changed; only the zero moved, because the two scales anchor zero at different physical states.',
    },
    { kind: 'figure', caption: 'Figure F3 — the two thermometers holding one climate. The Celsius tube marks mean 20°C with its σ = 5 band (15–25°C) and CV = 25%; the Fahrenheit tube marks mean 68°F with its σ = 9 band (59–77°F) and CV ≈ 13.24%. The bands are the same physical weather; the zero-shift collapsed the ratio.', svg: stat3DThermoFig() },
    {
      kind: 'derivation',
      title: 'The shift law: adding c moves the CV even though σ stands still',
      statement: 'Prove that $\\text{CV}(x + c) = \\frac{\\sigma(x)}{\\bar{x} + c} \\times 100$, and derive the Fahrenheit collapse from it.',
      steps: [
        {
          label: 'Shift the series and recall the shift laws',
          formula: '\\overline{x + c} = \\bar{x} + c, \\qquad \\sigma(x + c) = \\sigma(x)',
          explanation: 'Lesson 2.1: adding a constant adds it to the mean. Lesson 3.3: adding a constant leaves σ untouched — the scatter does not care where zero sits.',
        },
        {
          label: 'Form the CV of the shifted series',
          formula: '\\text{CV}(x + c) = \\frac{\\sigma(x)}{\\bar{x} + c} \\times 100',
          explanation: 'The numerator is frozen; only the denominator moves. The CV therefore DRIFTS under every shift c, unlike σ.',
        },
        {
          label: 'Derive the Fahrenheit collapse',
          formula: '\\bar{x}_F = 1.8 \\times 20 + 32 = 68, \\quad \\sigma_F = 1.8 \\times 5 = 9, \\quad \\text{CV}_F = \\frac{9}{68} \\times 100 \\approx 13.24\\%',
          explanation: 'The 1.8 cancels if it appears top and bottom — but the +32 lands only in the denominator, breaking the proportionality. The engine’s ratio: CV_F/CV_C = 9/17 ≈ 0.5294; no clean rescaling survives.',
        },
        {
          label: 'Locate the trapdoor',
          formula: '\\text{CV} \\to \\infty \\quad \\text{as} \\quad \\bar{x} + c \\to 0',
          explanation: 'Shift the data until the mean approaches zero and the CV explodes without bound, though σ never changed. A denominator near zero is a lie amplifier.',
        },
      ],
      result: '$\\text{CV}(x + c) = \\frac{\\sigma}{\\bar{x} + c} \\times 100$: the CV is scale-invariant but NOT shift-invariant. It is licensed only on scales whose zero is a true zero.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Ratio scales only: the licence behind the instrument',
      text: 'A CV is honest exactly when the scale’s zero means ZERO — none of the quantity. Marks (0 = no marks), rupees (0 = no money), heights, masses, lifespans: ratio scales, and CV territory. Temperature in °C or °F is an interval scale: its zero is a convention (freezing water, a brine mix), not an absence of heat, so a temperature CV answers nothing. This is why the trap above is the lesson’s honesty crown: the instrument works everywhere EXCEPT where careless users most want it.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the grouped CV                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Grouped Coefficient of Variation' },
    {
      kind: 'para',
      text: 'Grouped data enter the CV through the same door — compute σ by any route of Lesson 3.3, divide by the mean, percentage. The chapter’s shared table G1 (classes 10–20 through 50–60, frequencies 6, 8, 10, 12, 4) already paid its dues: mean $\\bar{x} = 35$ exactly and σ² = 150, so σ = √150 = 5√6 ≈ 12.2474 marks. Its CV is $\\text{CV}_{G1} = \\frac{5\\sqrt{6}}{35} \\times 100 = \\frac{\\sqrt{6}}{7} \\times 100 \\approx 34.99\\%$. Per 100 marks of level, the G1 group scatters about 35 — a restless table, and the number is engine-verified to four decimals (34.9927%).',
    },
    {
      kind: 'para',
      text: 'The second grouped witness is the ch.2 forty-student table (classes 0–60, frequencies 4, 6, 10, 8, 7, 5, mean $\\bar{x} = 30.75$), whose σ² is computed HERE by both routes as the engine demands. Route one, about the mean: Σf(x − 30.75)² = 8977.5, so σ² = 8977.5/40 = 224.4375 and σ ≈ 14.9812. Route two, the assumed-mean craft at A = 25: Σf(x − 25)² = 10300 and Σf(x − 25) = 230, so σ² = 10300/40 − (230/40)² = 257.5 − 33.0625 = 224.4375 — the routes agree to the last decimal, as they must. The CV is $\\text{CV} = \\frac{14.9812}{30.75} \\times 100 \\approx 48.72\\%$. Table 1 lays out both routes column by column.',
    },
    {
      kind: 'table',
      caption: 'The ch.2 forty-student table, reused for its CV: route one about the mean (f(x − 30.75)²) and route two about A = 25 (f(x − 25)²) both land on the same σ² of 224.4375 (σ ≈ 14.9812); the CV is 14.9812 ÷ 30.75 × 100 ≈ 48.72%.',
      head: ['Class', 'f', 'mark x', 'fx', 'x − 30.75', 'f(x − 30.75)²', 'x − 25', 'f(x − 25)²'],
      rows: [
        ['0–10', '4', '5', '20', '−25.75', '2652.25', '−20', '1600'],
        ['10–20', '6', '15', '90', '−15.75', '1488.375', '−10', '600'],
        ['20–30', '10', '25', '250', '−5.75', '330.625', '0', '0'],
        ['30–40', '8', '35', '280', '4.25', '144.5', '10', '800'],
        ['40–50', '7', '45', '315', '14.25', '1421.4375', '20', '2800'],
        ['50–60', '5', '55', '275', '24.25', '2940.3125', '30', '4500'],
        ['Total', '40', '—', '1230', '0', '8977.5', '230', '10300'],
      ],
    },
    { kind: 'figure', caption: 'Figure F4 — the CV bars for the grouped pair. G1 (mean 35, σ = 5√6 ≈ 12.2474) reaches 34.99%; the ch.2 table (mean 30.75, σ ≈ 14.9812) reaches 48.72%. The taller bar is relatively more spread — the verdict the grouped craft exists to deliver.', svg: stat3DGroupedBarsFig() },
    {
      kind: 'para',
      text: 'The grouped verdict now writes itself. The ch.2 group’s CV bars stand at 48.72% against G1’s 34.99%, so the ch.2 forty students are relatively more spread — their marks wander further per unit of their own level. Note the engine’s quiet warning inside the comparison: here σ and CV agree in DIRECTION (14.9812 > 12.2474 and 48.72% > 34.99%) because the means 30.75 and 35 are close; with means this near each other the two instruments rarely quarrel. But the licensed instrument is still the CV, because the tables could have come from different scales entirely — one in marks, one in rupees — and only the unit-free ratio would have survived the trip.',
    },
    /* -------------------------------------------------------------- */
    /* 6. failure modes                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Failure Modes, Honestly' },
    {
      kind: 'para',
      text: 'An instrument this convenient attracts misuse, so the census of its failure modes is part of the lesson, not an appendix. Failure mode (a): the mean near zero. As the shift law showed, the CV explodes as the mean approaches zero — a series with mean 0 has NO coefficient of variation at all, and a series with mean 0.1 and σ 2 posts a CV of 2000% that means nothing except that the denominator is small. Exercise 9 witnesses the drift on real data: [12, 15, 18] has mean 15, σ = √6 ≈ 2.4495 and CV ≈ 16.33%; shifting every value by +30 leaves σ untouched but dilutes the CV to ≈ 5.44%, exactly one third, because the mean tripled. Nothing about the scatter changed — the zero moved.',
    },
    {
      kind: 'para',
      text: 'Failure mode (b): the CV is blind to SHAPE. Two series can share the same mean and the same σ — hence the same CV — while one is symmetric and the other badly skewed. The CV compresses an entire distribution into one ratio; skewness, outliers on one side only, bimodality, all vanish in the division. It is the same blindness σ itself suffers (both are moment-based instruments), inherited untouched. When shape matters, the quartile instruments of Lesson 3.1 — the IQR, the box plot, the fence test — see what the CV cannot.',
    },
    {
      kind: 'para',
      text: 'Failure mode (c): comparing CVs across DIFFERENT KINDS of things answers nothing. The CV was built to compare same-kind series across scales — two mark lists, two rupee incomes, two bulb lifetimes. Asking whether 12% of marks is “more variable” than 8% of body temperatures revives the category error in percentaged clothing: the quantities are not commensurable, so no ratio between them carries meaning. The licence is: same kind of thing, ratio-scale units, non-zero mean. Everything else is arithmetic without semantics.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three ways the CV lies if you let it',
      text: 'One: mean near zero — the CV explodes or vanishes into nonsense (the temperature trap is the canonical witness). Two: shape-blindness — equal CV never means equal distribution; the skew you ignored is still there. Three: cross-kind comparisons — a CV of marks versus a CV of weights decides nothing, because the units were never commensurable. Quote the CV with its licence attached, or not at all.',
    },
    /* -------------------------------------------------------------- */
    /* 7. worked illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Compute the coefficient of variation of A = [40, 45, 50, 55, 60] and B = [30, 35, 40, 45, 50] line by line, and state which series is relatively wilder.',
      steps: [
        'Split the work: both series have five values, so compute mean, σ², σ and CV for each in turn.',
        'Take A: the sum is 40 + 45 + 50 + 55 + 60 = 250, so the mean is 250 ÷ 5 = 50.',
        'Now, the deviations from 50 are −10, −5, 0, 5, 10; their squares sum to 250, so σ² = 50 and σ = 5√2 ≈ 7.0711.',
        'Hence CV_A = (5√2 ÷ 50) × 100 = 10√2 ≈ 14.14%.',
        'Take B: the sum is 30 + 35 + 40 + 45 + 50 = 200, so the mean is 40, and the deviations −10, −5, 0, 5, 10 give the same σ² = 50 and σ = 5√2.',
        'So, CV_B = (5√2 ÷ 40) × 100 = 12.5√2 ≈ 17.68%.',
        'Compare: the σ values are identical (5√2 both), so the verdict lives entirely in the denominators — B, at the lower level, is relatively wilder (17.68% > 14.14%).',
      ],
      answer: 'CV_A ≈ 14.14%, CV_B ≈ 17.68%; the same σ = 5√2 on two levels — B is relatively wilder.',
    },
    {
      kind: 'example',
      title: 'X = [40, 60, 70, 50, 55] and Y = [55, 45, 50, 60, 65] share the mean 55. Which series is more consistent? Give the full CV arithmetic.',
      steps: [
        'Check the centres: X sums to 275 and Y sums to 275, so both means are 55 — the verdict will be decided by spread alone.',
        'Take X: the deviations are −15, 5, 15, −5, 0; the squares sum to 500, so σ²_X = 100 and σ_X = 10.',
        'Hence CV_X = (10 ÷ 55) × 100 = 200/11 ≈ 18.18%.',
        'Take Y: the deviations are 0, −10, −5, 5, 10; the squares sum to 250, so σ²_Y = 50 and σ_Y = 5√2 ≈ 7.0711.',
        'So, CV_Y = (5√2 ÷ 55) × 100 = 100√2/11 ≈ 12.86% (exactly 12.8565 to four decimals).',
        'Compare: 12.86% < 18.18% at the same mean — Y is the more consistent series.',
        'Check the sanity clause: with equal means, σ agrees (7.07 < 10), so the two instruments tell one story here; the CV is cited because it is the verdict that survives unequal means.',
      ],
      answer: 'CV_X ≈ 18.18%, CV_Y ≈ 12.86%; Y is the more consistent series at the shared mean 55.',
    },
    {
      kind: 'example',
      title: 'One city reports a mean daily temperature of 20°C with σ = 5°C. Convert the climate to Fahrenheit and explain why the CV collapses from 25% to about 13.24%.',
      steps: [
        'Take the Celsius CV first: σ = 5 on a mean of 20 gives CV = (5 ÷ 20) × 100 = 25% exactly.',
        'Now, convert: F = 1.8C + 32 moves the level to 1.8 × 20 + 32 = 68°F and the spread to 1.8 × 5 = 9°F.',
        'So, the Fahrenheit CV is (9 ÷ 68) × 100 ≈ 13.24%.',
        'Check where the asymmetry entered: the factor 1.8 multiplies BOTH level and spread, so it cancels inside any ratio — but the +32 is added to the level only, and a sum cannot cancel.',
        'Compare: 25% against 13.24% for the SAME climate — the engine’s ratio check gives 9/17 ≈ 0.53, no clean rescaling.',
        'Hence the verdict: the CV depends on where the zero of the scale sits; it is licensed only on ratio scales (marks, rupees, heights), never on °C or °F, whose zeros are conventions.',
      ],
      answer: 'CV: 25% in Celsius → ≈ 13.24% in Fahrenheit for the same climate; the +32 re-anchored the zero.',
    },
    {
      kind: 'example',
      title: 'Compute the CV of the grouped pair: G1 (classes 10–60, f = 6, 8, 10, 12, 4, mean 35, σ² = 150) and the ch.2 forty-student table (classes 0–60, f = 4, 6, 10, 8, 7, 5, mean 30.75), and rank the two groups by relative spread.',
      steps: [
        'Take G1: reuse the Lesson 3.3 results — mean 35 exactly, σ² = 150, σ = 5√6 ≈ 12.2474.',
        'Hence CV_G1 = (5√6 ÷ 35) × 100 = (√6 ÷ 7) × 100 ≈ 34.99% (engine: 34.9927%).',
        'Take the ch.2 table by route one: Σf(x − 30.75)² = 8977.5, so σ² = 8977.5 ÷ 40 = 224.4375 and σ ≈ 14.9812.',
        'Check by route two (A = 25): Σf(x − 25)² = 10300 and Σf(x − 25) = 230, so σ² = 10300/40 − (230/40)² = 257.5 − 33.0625 = 224.4375 — the routes agree.',
        'So, the ch.2 CV is (14.9812 ÷ 30.75) × 100 ≈ 48.72% (engine: 48.7195%).',
        'Compare: 48.72% > 34.99% — the ch.2 group is relatively more spread, even though its mean is lower and its σ larger; the CV bars of Figure F4 carry the verdict.',
      ],
      answer: 'CV_G1 ≈ 34.99%, ch.2 table ≈ 48.72% (σ² = 224.4375 by both routes); the ch.2 group is relatively more spread.',
    },
    /* -------------------------------------------------------------- */
    /* 8. properties + exam corner                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Properties of the Coefficient of Variation' },
    {
      kind: 'para',
      text: 'From the derivations and witnesses above, the working properties of the CV can be harvested in one place. Each is a one-line theorem with an engine-verified instance on the pinned data:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The CV is unit-free: σ and x̄ carry the same units, which cancel — 14.14% of marks and 14.14% of rupees are the same relative statement.',
        'The CV is scale-invariant: CV(kx) = CV(x); doubling A to [80, 90, 100, 110, 120] moves σ to 10√2 and the mean to 100, and the CV stays 14.14% (E39).',
        'The CV is NOT shift-invariant: CV(x + c) = σ/(x̄ + c) × 100; adding 10 to A moves the mean to 60, keeps σ = 5√2, and dilutes the CV to ≈ 11.79% (E41).',
        'Lower CV means more consistent: at the shared mean 55, Y (12.86%) beats X (18.18%) — the verdict grammar of Section 3.',
        'Equal σ never implies equal relative spread: A and B share σ = 5√2 yet post 14.14% and 17.68% — the two-ruler contrast.',
        'The CV needs a licence: non-zero mean (it explodes near 0), ratio-scale zero (it lies on °C/°F), same-kind comparison (it is speechless across kinds).',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where examinations put the coefficient of variation',
      text: 'JEE Main 2026 keeps Statistics as a small, high-yield unit, and its consistency questions are almost always CV questions: two series with stated (or computable) means and σ² values, and the verdict “more consistent” decided by the lower CV — with unequal means planted precisely so that σ alone misleads. CUET and general aptitude data-interpretation sets run the same craft on business tables (two branches, two product lines) under the name “coefficient of variation” or “relative variability”. IB and A-Level Statistics ask for the relative spread explicitly and expect a sentence on why σ cannot be compared across units; SAT Problem Solving and Data Analysis prefers the plain-English version — which dataset is steadier relative to its size. All items in this lesson’s exercise sets that mimic such formats are labelled exam-style; they are practice questions, not past-paper quotations.',
    },
    /* -------------------------------------------------------------- */
    /* 9. terms                                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vocabulary of Relative Spread' },
    {
      kind: 'terms',
      items: [
        { term: 'Coefficient of variation', def: 'The percentaged relative spread $\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100$: units cancel, so series on different scales become comparable. The chapter’s closing instrument.' },
        { term: 'Relative spread', def: 'Spread measured as a fraction of level, σ/x̄, instead of in data units. The same absolute σ is a larger relative spread on a lower level (the two-ruler contrast).' },
        { term: 'Consistency', def: 'Steadiness relative to level: between two series, the lower CV is the more consistent one. The verdict is licensed for equal or unequal means alike — unlike a σ verdict.' },
        { term: 'Coefficient of standard deviation', def: 'The un-percentaged CV, σ/x̄. Same information as the CV without the × 100; some textbooks quote it when decimals are preferred to percentages.' },
        { term: 'Ratio scale', def: 'A measurement scale whose zero means none of the quantity (marks, rupees, heights). Only on ratio scales is the division σ/x̄ semantically honest.' },
        { term: 'Zero-shift trap', def: 'The CV changes when the scale’s zero moves, though σ and the data’s scatter do not: 25% in Celsius, 13.24% in Fahrenheit, one climate. The instrument’s darkest honesty.' },
        { term: 'More consistent verdict', def: 'The examination conclusion “Y is more consistent because CV_Y < CV_X”. Always computed from CVs; σ may corroborate only when the means are equal.' },
        { term: 'Grouped coefficient of variation', def: 'The CV of a frequency table: grouped σ (by any Lesson 3.3 route) divided by the grouped mean, × 100. G1 posts ≈ 34.99%, the ch.2 table ≈ 48.72%.' },
        { term: 'Scale law of the CV', def: 'CV(kx) = CV(x) for k > 0: uniform rescaling leaves the CV untouched, because σ and x̄ scale together. The CV measures shape, not size.' },
        { term: 'Shift law of the CV', def: 'CV(x + c) = σ/(x̄ + c) × 100: adding a constant freezes σ but moves the denominator, so the CV drifts — and explodes as the shifted mean approaches 0.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 10. formula cards                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Formula Cards' },
    { kind: 'formula', name: 'The coefficient of variation', latex: '\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100', note: 'Spread per hundred units of level. A: 5√2/50 × 100 = 10√2 ≈ 14.14%; B: 5√2/40 × 100 = 12.5√2 ≈ 17.68%.' },
    { kind: 'formula', name: 'The consistency verdict', latex: '\\text{CV}_Y < \\text{CV}_X \\; \\Rightarrow \\; \\text{Y more consistent}', note: 'X vs Y at mean 55: 18.18% > 12.86%, so Y wins. With unequal means the CV is the ONLY legal arbiter.' },
    { kind: 'formula', name: 'The scale law of the CV', latex: '\\text{CV}(kx) = \\text{CV}(x) \\quad (k > 0)', note: 'σ(kx) = kσ and x̄(kx) = kx̄ cancel. Witness: CV(2A) = 14.14% = CV(A), bit for bit.' },
    { kind: 'formula', name: 'The shift law of the CV', latex: '\\text{CV}(x + c) = \\frac{\\sigma}{\\bar{x} + c} \\times 100', note: 'The zero-shift engine: 20°C/5°C → 25% but 68°F/9°F → 13.24%; A + 10 → CV ≈ 11.79%.' },
    { kind: 'formula', name: 'The grouped CV', latex: '\\text{CV} = \\frac{\\sigma_{\\text{grouped}}}{\\bar{x}} \\times 100', note: 'G1: 5√6/35 × 100 ≈ 34.99%; ch.2 table: σ² = 224.4375 (both routes), σ ≈ 14.9812, CV ≈ 48.72%.' },
    /* -------------------------------------------------------------- */
    /* 11. quiz                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check on the coefficient of variation',
      items: [
        {
          q: 'Two bottling machines fill with the same σ = 6 ml: machine L at mean 300 ml, machine S at mean 30 ml. Which is relatively more variable, and what are the CVs?',
          options: [
            'Neither — equal σ forces equal CV',
            'Machine L, because 300 is the bigger number',
            'Machine S, because it fills less, so it must be worse',
            'The verdict is impossible without the raw fill data',
            'Machine S: CV = 6/30 × 100 = 20% against 2% for L',
          ],
          answer: 4,
          explain: 'The CV divides σ by the mean, so equal σ on unequal means gives unequal CVs: machine L posts 6/300 × 100 = 2% while machine S posts 6/30 × 100 = 20%. The smaller machine is relatively ten times wilder, even though both scatter by exactly 6 ml. Option “equal σ forces equal CV” forgets the denominator; “300 is bigger” confuses level with spread; “fills less so it must be worse” is not a statistical argument at all; and the raw fills are unnecessary — the pinned (σ, mean) pair already decides the verdict.',
        },
        {
          q: 'X = [40, 60, 70, 50, 55] and Y = [55, 45, 50, 60, 65] both have mean 55. Which series is more consistent?',
          options: [
            'X, because it contains the largest single value 70',
            'X, because its σ² = 100 is the larger variance',
            'Neither — the means are equal so the series tie',
            'Y: CV = 5√2/55 × 100 ≈ 12.86% < 18.18% = CV of X',
            'Y, because its values are all within 10 of the mean',
          ],
          answer: 3,
          explain: 'Y carries σ² = 50, σ = 5√2 ≈ 7.0711, and CV = 100√2/11 ≈ 12.86%; X carries σ² = 100, σ = 10, and CV = 200/11 ≈ 18.18%. At the same mean the lower CV wins, so Y is the more consistent series. Option X-by-70 confuses one extreme value with spread; X-by-larger-variance inverts the verdict (more variance is wilder, not more consistent); “the series tie” is false — equal means do not make equal spreads; and Y’s own values reach 10 from the mean, so “all within 10” is also true of X, whose values reach 15.',
        },
        {
          q: 'One climate shows CV 25% in Celsius (mean 20°C, σ 5°C) and CV ≈ 13.24% in Fahrenheit (mean 68°F, σ 9°F). What single principle explains the collapse?',
          options: [
            'Fahrenheit exaggerates the spread of the same weather',
            'CV is honest only on scales with a true zero (ratio scales); °C and °F re-anchor the zero, so the denominator moved',
            'The weather must have changed between the two measurements',
            'σ should be converted by subtracting 32, which was omitted',
            'CV is defined only in Celsius',
          ],
          answer: 1,
          explain: 'The conversion F = 1.8C + 32 multiplies the spread by 1.8 (5°C → 9°F) but re-anchors the level with +32 (20°C → 68°F). The CV’s numerator rescales, its denominator re-zeroes, and the ratio collapses — same climate, different CV. That is the zero-shift trap, and it is why CV comparisons are licensed only on ratio scales whose zero means none of the quantity. Fahrenheit does not exaggerate the spread (σ rescaled exactly 1.8×); the weather did not change; subtracting 32 from σ is a units error; and the CV formula is scale-blind — the fault is in the scale’s zero, not the formula.',
        },
        {
          q: 'The chapter’s grouped table G1 (classes 10–60, f = 6, 8, 10, 12, 4) has mean 35 and σ² = 150. Its coefficient of variation is:',
          options: [
            '≈ 34.99%, from σ = 5√6 ≈ 12.2474 divided by the mean 35',
            '150%, the variance read as a percentage',
            '≈ 12.25%, the σ alone with the division forgotten',
            '≈ 70%, doubling the CV for the two tails',
            'Undefined, because grouped data have no mean',
          ],
          answer: 0,
          explain: 'σ = √150 = 5√6 ≈ 12.2474 marks and the mean is exactly 35, so CV = (5√6/35) × 100 = (√6/7) × 100 ≈ 34.99%. Option 150% mistakes σ² for the CV — the square root and the division by 35 are both missing; 12.25% quotes σ without dividing by the level at all; 70% has no basis in any formula; and grouped data certainly have means — G1’s is 1400/40 = 35, computed back in Lesson 3.1 and reused ever since.',
        },
        {
          q: 'Every value of a dataset is doubled. What happens to the coefficient of variation?',
          options: [
            'It doubles, like σ',
            'It halves, because the mean doubles',
            'It is unchanged — CV(kx) = CV(x), since σ and the mean scale together',
            'It becomes the square of its old value',
            'It depends on whether the data are grouped',
          ],
          answer: 2,
          explain: 'Doubling every value doubles σ (the scale law of Lesson 3.3) and doubles the mean (Lesson 2.1); the factor k appears in numerator and denominator and cancels, so CV(kx) = CV(x). The engine witnesses it: 2A = [80, 90, 100, 110, 120] has σ = 10√2, mean 100, CV = 14.14% — bit-for-bit the CV of A. Option “doubles” tracks σ and forgets the denominator; “halves” tracks the mean and forgets the numerator; the square and the grouped-data clauses invent laws that no derivation supports.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 12. exercises                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises on the Coefficient of Variation',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Find the coefficient of variation of the readings 10, 20, 30, 40, 50.',
              solution: [
                'Take the mean: the sum is 150, so $\\bar{x} = \\frac{150}{5} = 30$.',
                'Now, the deviations from 30 are $-20, -10, 0, 10, 20$, and their squares sum to $400 + 100 + 0 + 100 + 400 = 1000$.',
                'So, $\\sigma^2 = \\frac{1000}{5} = 200$ and $\\sigma = \\sqrt{200} = 10\\sqrt{2} \\approx 14.1421$.',
                'Hence $\\text{CV} = \\frac{10\\sqrt{2}}{30} \\times 100 \\approx 47.14\\%$.',
              ],
              answer: 'CV ≈ 47.14% (mean 30, σ = 10√2)',
            },
            {
              q: 'Series P has σ = 4 about a mean of 25; series Q has σ = 5 about a mean of 50. Which series is relatively more variable?',
              solution: [
                'Take each CV in turn: $\\text{CV}_P = \\frac{4}{25} \\times 100 = 16\\%$.',
                'Now, $\\text{CV}_Q = \\frac{5}{50} \\times 100 = 10\\%$.',
                'Compare: 16% > 10%, so P carries the larger spread per unit of level.',
                'Hence P is relatively more variable — even though its σ (4) is the smaller one.',
              ],
              answer: 'CV_P = 16%, CV_Q = 10% — series P is relatively more variable',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A series has mean 32 and σ = 4. Compute its CV, and state what the number means.',
              solution: [
                'Take the definition: $\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100$.',
                'Now, $\\text{CV} = \\frac{4}{32} \\times 100 = 12.5\\%$.',
                'So, the series scatters 12.5 units for every 100 units of level.',
                'Hence the CV is 12.5% — a fairly steady series, and unit-free by construction.',
              ],
              answer: 'CV = 12.5% (12.5 units of spread per 100 of level)',
            },
            {
              q: 'Series P has mean 45 and σ = 9; series Q has mean 30 and σ = 7.5. Which is more consistent?',
              solution: [
                'Take $\\text{CV}_P = \\frac{9}{45} \\times 100 = 20\\%$.',
                'Now, $\\text{CV}_Q = \\frac{7.5}{30} \\times 100 = 25\\%$.',
                'Compare: 20% < 25%, so P carries the smaller relative spread.',
                'Check the trap: σ alone would have crowned Q (7.5 < 9) — but the means differ, so σ is disqualified and the CV decides.',
                'Hence P is the more consistent series.',
              ],
              answer: 'CV_P = 20%, CV_Q = 25% — P is more consistent (the σ-based verdict was the trap)',
            },
            {
              q: 'A series has CV = 25% and mean 80. Find its σ.',
              solution: [
                'Take the definition and solve for σ: $\\sigma = \\frac{\\text{CV} \\times \\bar{x}}{100}$.',
                'Now, $\\sigma = \\frac{25 \\times 80}{100} = 20$.',
                'Check: $\\frac{20}{80} \\times 100 = 25\\%$ — the CV is recovered.',
                'Hence σ = 20.',
              ],
              answer: 'σ = 20 (from CV 25% on mean 80)',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Compute the CVs of A = [40, 45, 50, 55, 60] and B = [30, 35, 40, 45, 50] in full, and state which series is relatively wilder.',
              solution: [
                'Take A: mean $\\frac{250}{5} = 50$; deviations $-10, -5, 0, 5, 10$; $\\sigma^2 = \\frac{250}{5} = 50$; $\\sigma = 5\\sqrt{2} \\approx 7.0711$.',
                'Hence $\\text{CV}_A = \\frac{5\\sqrt{2}}{50} \\times 100 = 10\\sqrt{2} \\approx 14.14\\%$.',
                'Take B: mean $\\frac{200}{5} = 40$; the SAME deviations; so $\\sigma^2 = 50$ and $\\sigma = 5\\sqrt{2}$ again.',
                'So, $\\text{CV}_B = \\frac{5\\sqrt{2}}{40} \\times 100 = 12.5\\sqrt{2} \\approx 17.68\\%$.',
                'Compare: equal σ, unequal means — B is relatively wilder (17.68% > 14.14%).',
              ],
              answer: 'CV_A ≈ 14.14%, CV_B ≈ 17.68% (σ² = 50 both) — B is relatively wilder',
            },
            {
              q: 'X = [40, 60, 70, 50, 55] and Y = [55, 45, 50, 60, 65] share the mean 55. Decide the more-consistent verdict by the full CV arithmetic.',
              solution: [
                'Check: both series sum to 275, so both means are 55.',
                'Take X: deviations $-15, 5, 15, -5, 0$ give $\\sigma^2 = 100$, $\\sigma = 10$, and $\\text{CV}_X = \\frac{10}{55} \\times 100 \\approx 18.18\\%$.',
                'Take Y: deviations $0, -10, -5, 5, 10$ give $\\sigma^2 = 50$, $\\sigma = 5\\sqrt{2}$, and $\\text{CV}_Y = \\frac{5\\sqrt{2}}{55} \\times 100 \\approx 12.86\\%$.',
                'Compare: 12.86% < 18.18% at the same mean.',
                'Hence Y is the more consistent series — the face-off fragment below shows the two bands about the shared centre.',
              ],
              answer: 'CV_X ≈ 18.18%, CV_Y ≈ 12.86% — Y is the more consistent series',
              figures: [
                { caption: 'The face-off fragment of Ex7: rows X and Y about the shared centre 55; the Y band is narrower and its CV 12.86% beats 18.18%.', svg: stat3DFaceMiniFig() },
              ],
            },
            {
              q: 'Two series have the same σ = 9, with means 36 and 72. Compute both CVs and explain the half-versus-double pattern.',
              solution: [
                'Take the low level: $\\text{CV} = \\frac{9}{36} \\times 100 = 25\\%$.',
                'Take the high level: $\\text{CV} = \\frac{9}{72} \\times 100 = 12.5\\%$.',
                'Compare: the identical σ band is 25% of the level 36 but 12.5% of the level 72.',
                'So, doubling the level (36 → 72) halves the relative spread while the absolute spread never moves.',
                'Hence the higher-level series is the more consistent one — the same-σ band fragment below shows one band on two rulers.',
              ],
              answer: 'CV = 25% and 12.5% — the higher level halves the relative spread',
              figures: [
                { caption: 'The same-σ band fragment of Ex8: one band of width 9 on the mean-36 ruler (CV 25%) and on the mean-72 ruler (CV 12.5%).', svg: stat3DBandMiniFig() },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The series 12, 15, 18 has mean 15 and σ = √6 ≈ 2.4495. Every value is shifted by +30. Compute the CV before and after, and explain the drift.',
              solution: [
                'Take the original: $\\text{CV} = \\frac{\\sqrt{6}}{15} \\times 100 \\approx 16.33\\%$.',
                'Now, shift: the values become 42, 45, 48; the mean is 45 and σ is STILL √6 (the shift law of Lesson 3.3).',
                'So, the new CV is $\\frac{\\sqrt{6}}{45} \\times 100 \\approx 5.44\\%$.',
                'Check the ratio: $16.33 \\div 5.44 = 3$, exactly the factor by which the mean grew (15 → 45) — the numerator froze, the denominator tripled.',
                'Hence the CV drifted from ≈ 16.33% to ≈ 5.44% though nothing about the scatter moved: the zero re-anchored.',
              ],
              answer: 'CV falls from ≈ 16.33% to ≈ 5.44% (σ = √6 unchanged; the mean moved 15 → 45)',
            },
            {
              q: 'Exam-style (the colder-city trap): a hill station reports mean 10°C with σ = 4°C. Compute the CV in Celsius; then convert to Fahrenheit (mean 50°F, σ = 7.2°F) and recompute. What does the pair teach?',
              solution: [
                'Take the Celsius CV: $\\frac{4}{10} \\times 100 = 40\\%$.',
                'Now, convert: $F = 1.8C + 32$ gives mean $1.8 \\times 10 + 32 = 50$°F and σ $= 1.8 \\times 4 = 7.2$°F.',
                'So, the Fahrenheit CV is $\\frac{7.2}{50} \\times 100 = 14.4\\%$.',
                'Compare: 40% against 14.4% — the SAME station, the SAME weather.',
                'Hence the lesson: temperature scales are interval scales with conventional zeros, so temperature CVs answer nothing; the pair is a pure zero-shift artifact.',
              ],
              answer: 'CV 40% in Celsius against 14.4% in Fahrenheit — one climate, two zeros',
            },
            {
              q: 'Exam-style (JEE pattern): for the grouped table G1 — classes 10–60, frequencies 6, 8, 10, 12, 4 — verify mean 35 and σ² = 150 from scratch, then compute the CV.',
              solution: [
                'Build the sums: class marks 15, 25, 35, 45, 55 give $\\sum fx = 90 + 200 + 350 + 540 + 220 = 1400$, so $\\bar{x} = \\frac{1400}{40} = 35$.',
                'Now, $\\sum f(x - 35)^2 = 6(400) + 8(100) + 10(0) + 12(100) + 4(400) = 2400 + 800 + 0 + 1200 + 1600 = 6000$.',
                'So, $\\sigma^2 = \\frac{6000}{40} = 150$ and $\\sigma = 5\\sqrt{6} \\approx 12.2474$.',
                'Hence $\\text{CV} = \\frac{5\\sqrt{6}}{35} \\times 100 \\approx 34.99\\%$ — the grouped craft, engine-verified.',
              ],
              answer: 'CV ≈ 34.99% (mean 35, σ = 5√6 ≈ 12.2474)',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Exam-style (the two-routes audit): for the ch.2 forty-student table — classes 0–60, f = 4, 6, 10, 8, 7, 5, mean 30.75 — compute σ² by BOTH routes, then the CV, and confirm the routes agree.',
              solution: [
                'Take route one (about the mean): $\\sum f(x - 30.75)^2 = 4(663.0625) + 6(248.0625) + 10(33.0625) + 8(18.0625) + 7(203.0625) + 5(588.0625) = 8977.5$.',
                'Now, $\\sigma^2 = \\frac{8977.5}{40} = 224.4375$ and $\\sigma \\approx 14.9812$.',
                'Take route two (A = 25): $\\sum f(x - 25)^2 = 1600 + 600 + 0 + 800 + 2800 + 4500 = 10300$ and $\\sum f(x - 25) = 230$.',
                'So, $\\sigma^2 = \\frac{10300}{40} - \\left(\\frac{230}{40}\\right)^2 = 257.5 - 33.0625 = 224.4375$ — the routes agree to the last decimal.',
                'Hence $\\text{CV} = \\frac{14.9812}{30.75} \\times 100 \\approx 48.72\\%$: the bars fragment below carries the verdict against G1’s 34.99%.',
              ],
              answer: 'σ² = 224.4375 by both routes; σ ≈ 14.9812; CV ≈ 48.72%',
              figures: [
                { caption: 'The CV bars fragment of Ex12: G1 at 34.99% against the ch.2 table at 48.72%; the routes agree on σ² = 224.4375.', svg: stat3DBarsMiniFig() },
              ],
            },
            {
              q: 'Exam-style (the gavel twist): batsman A averages 45 with σ = 9; batsman B averages 60 with σ = 10.5. Which batsman is more consistent, and why does the larger σ lose?',
              solution: [
                'Take the CVs: $\\text{CV}_A = \\frac{9}{45} \\times 100 = 20\\%$ and $\\text{CV}_B = \\frac{10.5}{60} \\times 100 = 17.5\\%$.',
                'Compare: 17.5% < 20%, so B scatters less per run of his own level.',
                'Now, face the twist: B’s σ (10.5) is the LARGER absolute spread — and yet B is the more consistent batsman.',
                'So, the means differ (45 ≠ 60), the σ verdict is disqualified, and the CV holds the gavel.',
                'Hence B is more consistent: relative spread, not absolute spread, is the licensed instrument for unequal levels.',
              ],
              answer: 'CV_A = 20%, CV_B = 17.5% — B is more consistent despite σ_B = 10.5 > 9',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove the shift law $\\text{CV}(x + c) = \\frac{\\sigma}{\\bar{x} + c} \\times 100$, witness it on the Celsius/Fahrenheit pair (20°C, σ 5°C against 68°F, σ 9°F), and conclude with the exact licence under which CV comparisons are honest.',
              solution: [
                'Prove: shifting adds c to the mean ($\\bar{x} + c$) and leaves σ untouched (Lesson 3.3), so $\\text{CV}(x + c) = \\frac{\\sigma}{\\bar{x} + c} \\times 100$ — the numerator is frozen while the denominator moves.',
                'Witness: the Celsius CV is $\\frac{5}{20} \\times 100 = 25\\%$; the Fahrenheit CV is $\\frac{1.8 \\times 5}{1.8 \\times 20 + 32} \\times 100 = \\frac{9}{68} \\times 100 \\approx 13.24\\%$.',
                'Now, locate the asymmetry: the factor 1.8 sits top and bottom and cancels, but the +32 lands only in the denominator — the proportionality breaks exactly where the zero re-anchors.',
                'So, one climate owns two CVs (25% against 13.24%; the engine’s ratio is 9/17 ≈ 0.53), and as $\\bar{x} + c \\to 0$ the CV explodes without bound.',
                'Hence the licence: CV comparisons are honest only for same-kind series on ratio scales (a true zero: marks, rupees, heights) with non-zero means — never across kinds, never on interval scales such as °C and °F.',
              ],
              answer: '25% → ≈ 13.24% under the same climate; the CV is licensed only on ratio scales with non-zero means',
            },
            {
              q: 'Prove the scale law $\\text{CV}(kx) = \\text{CV}(x)$ for k > 0, witness it on A = [40, 45, 50, 55, 60] doubled, and explain why this invariance is precisely what makes the CV the honest cross-scale instrument — and what it cannot see.',
              solution: [
                'Prove: scaling by k gives $\\sigma(kx) = k\\sigma(x)$ and $\\overline{kx} = k\\bar{x}$, so $\\text{CV}(kx) = \\frac{k\\sigma}{k\\bar{x}} \\times 100 = \\text{CV}(x)$ — the k cancels.',
                'Witness: $2A = [80, 90, 100, 110, 120]$ has mean 100 and $\\sigma = 10\\sqrt{2}$, so its CV is $\\frac{10\\sqrt{2}}{100} \\times 100 = 14.14\\%$ — bit-for-bit the CV of A.',
                'Now, read the meaning: the CV survives any change of unit (marks to percent, rupees to thousands), because changing units rescales both σ and the mean by the same factor.',
                'So, the CV measures the SHAPE of the scatter, never its SIZE — which is exactly the licence that lets it cross scales.',
                'Hence the boundary: shape-blindness is the price of the invariance — skew, outliers and bimodality hide inside one ratio, and the quartile instruments of Lesson 3.1 must be summoned when shape matters.',
              ],
              answer: 'CV(2A) = CV(A) = 14.14% unchanged — the CV measures shape, not size',
            },
          ],
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 13. the chapter close                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter Closes: the Census of Spread' },
    {
      kind: 'para',
      text: 'Chapter 3 set out to price spread, and it built five instruments in escalating order of ambition. The range (3.1) counts the poles and nothing between — two observations decide everything, which is exactly why one outlier shatters it. The interquartile range and the quartile deviation (3.1) buy immunity to the poles by reading only the middle half, and pay for it with blindness to the tails’ size. The mean deviation (3.2) finally consults every observation, but takes absolute values — a cost that makes the minimality theorem (MD about the median is the smallest MD) the price tag of its own honesty. The variance and σ (3.3) square instead of absolving, unlocking the algebra of shift and scale laws at the cost of units squared and of exaggerating distant outliers.',
    },
    {
      kind: 'para',
      text: 'This lesson added the fifth instrument and changed the question. Range, IQR, MD and σ all price spread in the data’s own units; the CV prices it per unit of level, and in doing so it is the only instrument in the census that crosses scales. Each census entry carries its named failure mode, and the lesson made the CV’s three explicit: it explodes near a zero mean, it is blind to shape, and it is speechless across different kinds of things — with the Celsius/Fahrenheit trap as the permanent witness that even the honest instrument needs a licence. The verdict grammar (“more consistent” = lower CV) and the two-ruler contrast (equal σ, unequal relative spread) are the two reflexes the chapter wants automated before the examination hall.',
    },
    {
      kind: 'para',
      text: 'One table carried the chapter’s craft across all four lessons: G1, the forty students of classes 10–60, introduced at the ogive in 3.1, deviation-audited in 3.2, step-deviated to σ² = 150 in 3.3, and CV-rated at 34.99% here; beside it, the ch.2 forty-student table returned with its σ² = 224.4375 certified by both routes and its CV of 48.72%. Reuse was the method: the same numbers, re-verified at each station, so that every new instrument was measured against old witnesses rather than fresh data. That is the book’s discipline in miniature — nothing is asserted that the engine has not recomputed.',
    },
    {
      kind: 'para',
      text: 'One variable, fully instrumented: centre (chapter 2) and spread (this chapter) — level and turbulence, each with its honest crafts and named failure modes. But data rarely arrive one variable at a time. A student’s study hours and marks rise and fall together; height and stride length, price and demand, hours practised and errors made — two columns, one question: do they MOVE TOGETHER? That question needs a new instrument that prices not scatter but alignment, and its name is correlation. Chapter 4 opens on exactly that doorstep: two variables at last, and the first joint instrument of the book.',
    },
  ],
}


export const chapter3: Chapter = {
  number: 3,
  slug: 'dispersion',
  title: 'Dispersion',
  summary:
    'The spread priced: range and quartiles (the interquartile range and box plots), mean deviation (its mean-centring minimality proved), variance and standard deviation (the grouped-data engine, the computational formula DERIVED from the definitional one — per house discipline), the coefficient of variation for honest comparison across scales, and the outlier sensitivity census of every measure.',
  status: 'complete',
  lessons: [lessonStat301, lessonStat302, lessonStat303, lessonStat304],
}
