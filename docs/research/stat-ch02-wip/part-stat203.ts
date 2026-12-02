import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* stat203 — lesson 2.3 "The Empirical Relation and Combined Means"    */
/* EXAM-GAP LANE RUN 2, statistics ch. 2, seat 13.                     */
/* Every number in this file is pinned in pin_check_stat201.py and     */
/* recomputed by v-stat203.ts before any prose was written.            */
/* ------------------------------------------------------------------ */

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
/* stat2C SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, never a hyphen before a digit)              */
/* ------------------------------------------------------------------ */
const r2 = (v: number): number => Math.round(v * 10) / 10

const stat2CTxt = (
  x: number, y: number, s: string,
  size = 12, color = c21.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2(x)}" y="${r2(y)}" font-family="${f21}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat2CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c21.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat2CDot = (x: number, y: number, color = c21.ink, r = 5): string =>
  `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r}" fill="${color}"/>`

const stat2CRing = (x: number, y: number, color = c21.amber, r = 6): string =>
  `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r}" fill="${c21.paper}" stroke="${color}" stroke-width="2"/>`

const stat2CBar = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, dash = '',
): string =>
  `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat2CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r2(x)},${r2(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat2CArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c21.orange, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat2CLine(x1, y1, x2, y2, color, w, dash) + stat2CHead(x2, y2, a, color, 8.5)
}

const stat2CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE PINNED FRAMES — every number computed in code, never eyeballed  */
/* ------------------------------------------------------------------ */
/* D6, 2.2's grouped table: classes 10–20(5) 20–30(7) 30–40(10)        */
/* 40–50(11) 50–60(7); n = 40; sum(fx) = 1480; mean 37; median 38;     */
/* mode 42 — the negative-skew ladder 37 < 38 < 42.                    */
const F6 = [5, 7, 10, 11, 7]
const MID6 = [15, 25, 35, 45, 55]
const FX6 = F6.map((f, i) => f * MID6[i]!) // [75, 175, 350, 495, 385]
const SFX6 = FX6.reduce((s, v) => s + v, 0) // 1480
const MEAN6 = SFX6 / 40 // 37
/* E3, the combined-mean frame: A (n = 30, mean 62), B (n = 20, mean 74) */
const N1 = 30, M1 = 62, N2 = 20, M2 = 74
const T1 = N1 * M1 // 1860
const T2 = N2 * M2 // 1480
const TM = T1 + T2 // 3340
const COMB = TM / (N1 + N2) // 66.8

/* ------------------------------------------------------------------ */
/* F1 — the skew law: two stacked number lines, one reading rule       */
/* ------------------------------------------------------------------ */
const stat2CSkewLawFig = (): string => {
  const W = 680, H = 430
  const p: string[] = []
  p.push(stat2CTxt(340, 26, 'the skew law: mean versus median decides the tail', 13, c21.ink, 'middle', '700'))
  // top line — D6, the negative (left) skew ladder
  p.push(stat2CLine(80, 170, 600, 170, c21.ink, 2.4))
  p.push(stat2CHead(600, 170, 0, c21.ink, 8.5))
  p.push(stat2CArrow(150, 158, 104, 158, c21.amber, 2, '5 4'))
  p.push(stat2CDot(202, 170, c21.teal))
  p.push(stat2CDot(218, 170, c21.green))
  p.push(stat2CDot(274, 170, c21.orange))
  p.push(stat2CTxt(202, 134, 'mean 37', 12, c21.teal))
  p.push(stat2CTxt(218, 108, 'median 38', 12, c21.green))
  p.push(stat2CTxt(274, 210, 'mode 42', 12, c21.orange))
  p.push(stat2CTxt(190, 244, 'negative (left) skew', 12, c21.ink, 'middle', '700'))
  // bottom line — D4, the positive (right) skew pair
  p.push(stat2CLine(80, 340, 600, 340, c21.ink, 2.4))
  p.push(stat2CHead(600, 340, 0, c21.ink, 8.5))
  for (const v of [4, 5, 6]) {
    const x = 100 + (v - 3) * 90
    p.push(stat2CLine(x, 334, x, 346, c21.ink, 1.4))
    p.push(stat2CTxt(x, 368, String(v), 11, c21.mid, 'middle', '500'))
  }
  p.push(stat2CDot(280, 340, c21.green))
  p.push(stat2CDot(320.9, 340, c21.teal))
  p.push(stat2CArrow(450, 328, 496, 328, c21.amber, 2, '5 4'))
  p.push(stat2CTxt(280, 304, 'median 5', 12, c21.green))
  p.push(stat2CTxt(321, 392, 'mean 60/11', 12, c21.teal))
  p.push(stat2CTxt(180, 414, 'positive (right) skew', 12, c21.ink, 'middle', '700'))
  return stat2CSvg(W, H, 'Two stacked number lines showing the skew law. On the marks table the ladder runs mean 37, median 38, mode 42, a negative left skew with the tail arrow pointing left. On the eleven readings the median 5 sits left of the mean 60 over 11, a positive right skew with the tail arrow pointing right.', p)
}

/* ------------------------------------------------------------------ */
/* F2 — the empirical relation as a two-step extrapolation             */
/* ------------------------------------------------------------------ */
const stat2CExtrapFig = (): string => {
  const W = 680, H = 310
  const p: string[] = []
  p.push(stat2CTxt(340, 24, 'the empirical relation as a two-step extrapolation', 13, c21.ink, 'middle', '700'))
  p.push(stat2CLine(80, 190, 620, 190, c21.ink, 2.4))
  p.push(stat2CHead(620, 190, 0, c21.ink, 8.5))
  p.push(stat2CDot(240, 190, c21.teal))
  p.push(stat2CDot(260, 190, c21.green))
  p.push(stat2CRing(300, 190, c21.amber))
  p.push(stat2CDot(340, 190, c21.orange))
  p.push(stat2CTxt(240, 150, 'mean 37', 12, c21.teal))
  p.push(stat2CTxt(260, 116, 'median 38', 12, c21.green))
  p.push(stat2CTxt(300, 228, 'predicted 40', 12, c21.amber))
  p.push(stat2CTxt(340, 266, 'actual 42', 12, c21.orange))
  p.push(stat2CTxt(340, 296, 'the median−mean gap steps once more; the honest error of 2 remains', 12, c21.tealInk, 'middle', '500'))
  return stat2CSvg(W, H, 'A number line with four markers: the mean 37 in teal, the median 38 in green, the predicted mode 40 as an open amber ring one more median minus mean gap past the median, and the actual mode 42 in orange beside it, showing the honest error of 2 marks.', p)
}

/* ------------------------------------------------------------------ */
/* F3 — the merge diagram: totals add, sizes add                       */
/* ------------------------------------------------------------------ */
const stat2CMergeFig = (): string => {
  const W = 680, H = 370
  const p: string[] = []
  p.push(stat2CTxt(340, 24, 'the merge diagram: totals add, sizes add', 13, c21.ink, 'middle', '700'))
  p.push(stat2CBar(50, 60, 210, 120, c21.panel, c21.green))
  p.push(stat2CTxt(155, 88, 'GROUP A', 13, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(155, 114, 'n = 30 students, mean 62', 12, c21.ink))
  p.push(stat2CTxt(155, 142, 'total = 30 × 62 = 1860', 12.5, c21.orange, 'middle', '700'))
  p.push(stat2CTxt(285, 126, '+', 14.5, c21.ink, 'middle', '700'))
  p.push(stat2CBar(310, 60, 210, 120, c21.panel, c21.green))
  p.push(stat2CTxt(415, 88, 'GROUP B', 13, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(415, 114, 'n = 20 students, mean 74', 12, c21.ink))
  p.push(stat2CTxt(415, 142, 'total = 20 × 74 = 1480', 12.5, c21.orange, 'middle', '700'))
  p.push(stat2CArrow(415, 190, 415, 222, c21.orange))
  p.push(stat2CBar(170, 226, 340, 110, c21.panel2, c21.orange, 2.4))
  p.push(stat2CTxt(340, 254, 'GROUP A + B — THE MERGED CLASS', 12.5, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(340, 282, 'n = 50, total = 3340', 12.5, c21.ink))
  p.push(stat2CTxt(340, 312, 'combined mean = 3340/50 = 66.8', 13, c21.orange, 'middle', '700'))
  p.push(stat2CTxt(340, 348, 'each group pays total = size × mean; the merge adds the totals and the sizes', 12, c21.tealInk, 'middle', '500'))
  return stat2CSvg(W, H, 'The merge diagram. Group A with 30 students at mean 62 pays total 1860; group B with 20 students at mean 74 pays total 1480; the merged class holds 50 students with total 3340 and combined mean 3340 over 50 equal to 66.8.', p)
}

/* ------------------------------------------------------------------ */
/* F4 — the naive 68 versus the true 66.8: the widths are the weights  */
/* ------------------------------------------------------------------ */
const stat2CContrastFig = (): string => {
  const W = 680, H = 400
  const p: string[] = []
  const yOf = (v: number): number => 340 - (v - 50) * 8
  p.push(stat2CTxt(340, 24, 'why the naive 68 lies: the sizes are the weights', 13, c21.ink, 'middle', '700'))
  for (const v of [60, 65, 70, 75]) {
    const y = yOf(v)
    p.push(stat2CLine(100, y, 600, y, c21.faint, 1.2))
    p.push(stat2CTxt(94, y + 4, String(v), 11, c21.mid, 'end', '500'))
  }
  p.push(stat2CLine(100, 340, 600, 340, c21.ink, 2.4))
  // the naive bar: two EQUAL segments (the sizes ignored), value 68
  p.push(stat2CBar(120, 196, 98, 144, c21.panel, c21.red, 2, '6 4'))
  p.push(stat2CBar(218, 196, 98, 144, c21.panel, c21.red, 2, '6 4'))
  p.push(stat2CTxt(169, 320, '62', 12, c21.ink))
  p.push(stat2CTxt(267, 320, '74', 12, c21.ink))
  p.push(stat2CTxt(218, 184, 'naive: (62 + 74)/2 = 68', 12, c21.red, 'middle', '700'))
  // the true bar: segments 117.6 and 78.4 wide (30 and 20 students), value 66.8
  p.push(stat2CBar(380, 205.6, 117.6, 134.4, c21.panel2, c21.green))
  p.push(stat2CBar(497.6, 205.6, 78.4, 134.4, c21.panel2, c21.green))
  p.push(stat2CTxt(438.8, 320, '62', 12, c21.ink))
  p.push(stat2CTxt(536.8, 320, '74', 12, c21.ink))
  p.push(stat2CTxt(478, 194, 'true: weigh by size = 66.8', 12, c21.green, 'middle', '700'))
  p.push(stat2CTxt(340, 368, 'mean value', 11.5, c21.tealInk, 'middle', '500'))
  p.push(stat2CTxt(340, 392, 'both bars span 196 px; the split 98/98 versus 117.6/78.4 is the whole fraud', 12, c21.tealInk, 'middle', '500'))
  return stat2CSvg(W, H, 'Two contrast bars on a mean-value scale. The naive bar of value 68 is split into two equal 50 50 segments for the means 62 and 74. The true bar of value 66.8 is split 30 to 20, segment widths 117.6 and 78.4, so the larger slower group weighs more and the true mean sits lower.', p)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the D6 ladder fragment                        */
/* ------------------------------------------------------------------ */
const stat2CLadderFrag = (): string => {
  const W = 660, H = 170
  const p: string[] = []
  p.push(stat2CTxt(330, 24, 'the D6 ladder: 37, 38, 42 in rank order', 13, c21.ink, 'middle', '700'))
  p.push(stat2CLine(50, 96, 610, 96, c21.ink, 2.2))
  p.push(stat2CHead(610, 96, 0, c21.ink, 8.5))
  p.push(stat2CDot(252, 96, c21.teal, 4.5))
  p.push(stat2CDot(288, 96, c21.green, 4.5))
  p.push(stat2CDot(408, 96, c21.orange, 4.5))
  p.push(stat2CTxt(252, 64, '37', 12, c21.teal))
  p.push(stat2CTxt(288, 64, '38', 12, c21.green))
  p.push(stat2CTxt(408, 64, '42', 12, c21.orange))
  p.push(stat2CTxt(330, 148, 'mean, then median, then mode: the tail sits left', 12, c21.tealInk, 'middle', '500'))
  return stat2CSvg(W, H, 'The D6 ladder as a number line: the mean 37 in teal, the median 38 in green and the mode 42 in orange, in that rank order, so the tail sits to the left and the skew is negative.', p)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the two-section merge fragment                */
/* ------------------------------------------------------------------ */
const stat2CMergeFrag = (): string => {
  const W = 660, H = 330
  const p: string[] = []
  p.push(stat2CTxt(330, 22, 'the two-section merge', 13, c21.ink, 'middle', '700'))
  p.push(stat2CBar(40, 46, 190, 100, c21.panel, c21.green))
  p.push(stat2CTxt(135, 72, 'SECTION A', 12, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(135, 96, 'n = 40, mean 55', 12, c21.ink))
  p.push(stat2CTxt(135, 122, 'total 40 × 55 = 2200', 12, c21.orange, 'middle', '700'))
  p.push(stat2CTxt(247, 100, '+', 14.5, c21.ink, 'middle', '700'))
  p.push(stat2CBar(266, 46, 190, 100, c21.panel, c21.green))
  p.push(stat2CTxt(361, 72, 'SECTION B', 12, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(361, 96, 'n = 10, mean 85', 12, c21.ink))
  p.push(stat2CTxt(361, 122, 'total 10 × 85 = 850', 12, c21.orange, 'middle', '700'))
  p.push(stat2CArrow(330, 154, 330, 180, c21.orange))
  p.push(stat2CBar(170, 180, 320, 100, c21.panel2, c21.orange, 2.4))
  p.push(stat2CTxt(330, 206, 'A + B MERGED', 12.5, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(330, 232, 'n = 50, total 3050', 12.5, c21.ink))
  p.push(stat2CTxt(330, 260, 'true mean = 3050/50 = 61', 13, c21.orange, 'middle', '700'))
  p.push(stat2CTxt(330, 306, 'the naive (55 + 85)/2 = 70 runs 9 marks high', 12, c21.red, 'middle', '700'))
  return stat2CSvg(W, H, 'The two-section merge fragment: section A with 40 students at mean 55 pays 2200, section B with 10 students at mean 85 pays 850, the merge holds 50 students with total 3050 and true mean 61, while the naive 70 runs 9 marks high.', p)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the extrapolation fragment                    */
/* ------------------------------------------------------------------ */
const stat2CExtrapFrag = (): string => {
  const W = 660, H = 200
  const p: string[] = []
  p.push(stat2CTxt(330, 24, 'the empirical prediction on the D6 table', 13, c21.ink, 'middle', '700'))
  p.push(stat2CDot(90, 44, c21.teal, 4.5))
  p.push(stat2CTxt(103, 48, 'mean', 11.5, c21.ink, 'start', '600'))
  p.push(stat2CDot(150, 44, c21.green, 4.5))
  p.push(stat2CTxt(163, 48, 'median', 11.5, c21.ink, 'start', '600'))
  p.push(stat2CRing(225, 44, c21.amber, 5))
  p.push(stat2CTxt(238, 48, 'predicted', 11.5, c21.ink, 'start', '600'))
  p.push(stat2CDot(320, 44, c21.orange, 4.5))
  p.push(stat2CTxt(333, 48, 'actual', 11.5, c21.ink, 'start', '600'))
  p.push(stat2CLine(50, 110, 610, 110, c21.ink, 2.2))
  p.push(stat2CHead(610, 110, 0, c21.ink, 8.5))
  p.push(stat2CLine(216, 110, 260, 110, c21.amber, 3.5, '5 4'))
  p.push(stat2CLine(260, 110, 304, 110, c21.red, 3.5, '5 4'))
  p.push(stat2CDot(194, 110, c21.teal, 4.5))
  p.push(stat2CDot(216, 110, c21.green, 4.5))
  p.push(stat2CRing(260, 110, c21.amber, 5))
  p.push(stat2CDot(304, 110, c21.orange, 4.5))
  p.push(stat2CTxt(194, 84, '37', 12, c21.teal))
  p.push(stat2CTxt(216, 84, '38', 12, c21.green))
  p.push(stat2CTxt(260, 84, '40', 12, c21.amber))
  p.push(stat2CTxt(304, 84, '42', 12, c21.orange))
  p.push(stat2CTxt(330, 150, 'predicted 40, actual 42 — an honest error of 2', 12, c21.tealInk, 'middle', '500'))
  return stat2CSvg(W, H, 'The extrapolation fragment on the D6 table: mean 37, median 38, the predicted mode 40 as an open ring one gap past the median, and the actual mode 42, with the honest error of 2 marked in red between 40 and 42.', p)
}

/* ------------------------------------------------------------------ */
/* S4 — solution figure: the before-and-after merge fragment           */
/* ------------------------------------------------------------------ */
const stat2CBeforeAfterFrag = (): string => {
  const W = 660, H = 330
  const p: string[] = []
  p.push(stat2CTxt(330, 22, 'the before-and-after merge', 13, c21.ink, 'middle', '700'))
  p.push(stat2CBar(40, 46, 200, 100, c21.panel, c21.green))
  p.push(stat2CTxt(140, 72, 'ORIGINAL CLASS', 12, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(140, 96, 'n = 50, mean 66.8', 12, c21.ink))
  p.push(stat2CTxt(140, 122, 'total 50 × 66.8 = 3340', 12, c21.orange, 'middle', '700'))
  p.push(stat2CTxt(255, 100, '+', 14.5, c21.ink, 'middle', '700'))
  p.push(stat2CBar(272, 46, 190, 100, c21.panel, c21.green))
  p.push(stat2CTxt(367, 72, 'NEWCOMERS', 12, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(367, 96, 'n = 10, mean 40', 12, c21.ink))
  p.push(stat2CTxt(367, 122, 'total 10 × 40 = 400', 12, c21.orange, 'middle', '700'))
  p.push(stat2CArrow(330, 154, 330, 180, c21.orange))
  p.push(stat2CBar(170, 180, 320, 100, c21.panel2, c21.orange, 2.4))
  p.push(stat2CTxt(330, 206, 'THE MERGED 60', 12.5, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(330, 232, 'total 3340 + 400 = 3740', 12.5, c21.ink))
  p.push(stat2CTxt(330, 260, 'mean 3740/60 = 187/3 ≈ 62.33', 13, c21.orange, 'middle', '700'))
  p.push(stat2CTxt(330, 306, 'the ten newcomers pull the mean down from 66.8', 12, c21.tealInk, 'middle', '500'))
  return stat2CSvg(W, H, 'The before-and-after merge fragment: the original class of 50 students at mean 66.8 pays 3340, ten newcomers at mean 40 pay 400, and the merged 60 students carry total 3740, giving mean 3740 over 60 equal to 187 over 3, about 62.33.', p)
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
export const lessonStat203: Lesson = {
  id: 'stat-the-empirical-relation-and-combined-means',
  number: '2.3',
  title: 'The Empirical Relation and Combined Means',
  concepts: [
    'empirical relation',
    'moderate skew',
    'skew direction',
    'combined mean',
    'group total',
    'mean of means',
    'equal-size law',
    'reverse problem',
  ],
  objectives: [
    'State the skew-direction law — mean above median is a right tail, mean below median is a left tail — and read the D6 ladder 37 < 38 < 42 at sight',
    'Apply the empirical relation mode ≈ 3 × median − 2 × mean as a prediction, and price its error honestly on both chapter witnesses',
    'Derive the combined mean from the group totals and merge any number of groups by weighing with sizes, never by habit',
    'Name the mean-of-means fraud, quantify it, and prove the one case — equal sizes — where the simple average is legal',
    'Run the reverse problem: recover a missing group mean from the combined mean, the sizes and the other group',
  ],
  prerequisites: ['stat-median-and-mode', 'stat-reading-shape-before-numbers'],
  sources: ['cengage-m2-statistics', 'openstax-intro-statistics', 'ncert-11-statistics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Three Measures Start Talking' },
    {
      kind: 'para',
      text: 'Chapter 2 has spent two lessons building its instruments one at a time. Lesson 2.1 constructed the mean, first for a bare list of values and then for grouped data, and it left behind the single most useful accounting identity in statistics: a group of $n$ values with mean $\\bar{x}$ carries the total $n\\bar{x}$, because the mean was defined as exactly that total shared out evenly. Lesson 2.2 constructed the median and the mode — position and peak, the two measures that do not need every value on stage — and it closed by displaying the three of them side by side on one shared table. This lesson makes the three measures talk to each other. The conversation runs along two bridges: an approximate bridge, the empirical relation, which connects all three measures on moderately skewed data and predicts one from the other two; and an exact bridge, the combined mean, which tells you what happens when two or more groups are merged into one and which reduces, in the end, to the weighted mean you already own.',
    },
    {
      kind: 'para',
      text: 'The shared table deserves one more look before anything is built on it, because every witness in the first half of this lesson lives there. Lesson 2.2 grouped the marks of 40 students into five classes and read three measures off the finished table: the mean from the $fx$ column, the median from the cumulative column, and the mode from the modal class. The table is reproduced below exactly as 2.2 left it, with the $fx$ column added — the ground the whole chapter stands on.',
    },
    {
      kind: 'table',
      caption: 'The D6 grouped table: marks of 40 students, the shared frame of Lessons 2.2 and 2.3. The fx column sums to 1480, so the mean is 37; the cumulative column locates the median at 38 and the modal interpolation lands the mode at 42.',
      head: ['Class', 'Midpoint x', 'Frequency f', 'f × x', 'Cumulative cf'],
      rows: [
        ['10–20', '15', '5', '75', '5'],
        ['20–30', '25', '7', '175', '12'],
        ['30–40', '35', '10', '350', '22'],
        ['40–50', '45', '11', '495', '33'],
        ['50–60', '55', '7', '385', '40'],
        ['Total', '', '40', '1480', ''],
      ],
    },
    {
      kind: 'para',
      text: 'From that one table, three numbers: the mean is $1480/40 = 37$; the median is $30 + ((20 - 12)/10) \\times 10 = 38$; the mode is $40 + ((11 - 10)/5) \\times 10 = 42$. And here is the observation that opens the lesson\'s first bridge: the three measures arrive in a strict rank order, mean 37, then median 38, then mode 42. Order is information. A symmetric batch would have put all three measures at the same point; this batch refuses, and the direction of its refusal is the direction of its tail. Reading the order of the measures is therefore a way of reading the shape of the data without drawing anything — the discipline Lesson 1.3 practised by eye, now practised by arithmetic.',
    },
    {
      kind: 'para',
      text: 'The plan, in order: first the ladder and the skew law, which converts any mean-versus-median comparison into a statement about the tail; then the empirical relation, Pearson\'s approximate formula that predicts the mode from the median and the mean, with both of its chapter witnesses and both of its honest failures; then the combined mean, derived from group totals and merged without loss; then the mean-of-means fraud, its one legal case, and the reverse problem that runs the algebra backwards; then the unification with the weighted mean of Lesson 2.1; and finally four worked Illustrations, the exam corner, and the exercise set. Every number that appears is one of the chapter\'s pinned numbers — nothing is invented for display.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two bridges, one chapter close',
      text: 'Keep the two bridges separate in your mind, because their statuses differ. The empirical relation is APPROXIMATE — a reading heuristic with a stated lane (moderately skewed, unimodal) and a measurable error. The combined mean is EXACT — an algebraic identity that follows from the definition of the mean and holds for every group, skewed or not, large or small. Examiners test both; only one of them can be proved. Know which is which before you write a solution.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the ladder and the skew law                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Ladder and the Skew Law' },
    {
      kind: 'para',
      text: 'Lesson 1.3 taught you to read skew by eye: a histogram with a long right tail drags its mean above its median, and a long left tail drags the mean below. Lesson 2.2 handed you the three measures as numbers. Put the two lessons together and the eye becomes unnecessary: the SIGN of the difference between mean and median is itself the skew reading. The law deserves a formal statement, because it is the workhorse of every "which way does the tail run" question an examination can ask.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The skew-direction law',
      text: 'A unimodal distribution is said to be POSITIVELY (right) SKEWED if its mean exceeds its median, and NEGATIVELY (left) SKEWED if its mean is less than its median. Thus, in symbols, $\\bar{x} > m \\Rightarrow$ positive (right) skew, and $\\bar{x} < m \\Rightarrow$ negative (left) skew, where $m$ denotes the median. The reading: the tail pulls the mean toward itself, while the median holds the middle position — so the mean always lies on the tail\'s side of the median.',
    },
    {
      kind: 'para',
      text: 'The chapter\'s own frames certify the law in both directions, and it is worth running all three checks explicitly. For example:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) On the D4 frame (eleven readings with the outlier 12), the mean is $60/11 \\approx 5.45$ and the median is $5$: the mean exceeds the median, so the batch is positively (right) skewed — the outlier 12 is the right tail, and it has dragged the mean past the median exactly as the law predicts.',
        '(ii) On the D5 frame (the values 1 through 9 together with 15), the mean is $60/10 = 6.0$ and the median is $5.5$: again the mean sits above, so the skew is positive — the lone 15 is the tail.',
        '(iii) On the D6 table, the ladder runs $37 < 38 < 42$: the mean lies BELOW the median, so the skew is negative (left) — the low-mark tail drags the mean down while the peak of the distribution, priced by the mode at 42, stays high.',
      ],
    },
    {
      kind: 'para',
      text: 'The skew law picture below draws both directions on two stacked number lines — the D6 ladder on top, the D4 pair beneath — so the geometry is visible at a glance: on the left-skew line the mean sits lowest, the median next, the mode highest; on the right-skew line the order flips. One picture, one rule: find the mean, find the median, and the tail\'s direction is settled.',
    },
    {
      kind: 'figure',
      caption: 'The skew law on the chapter\'s frames. Top line: the D6 ladder mean 37 < median 38 < mode 42 — a negative (left) skew, tail arrow pointing left. Bottom line: the D4 pair median 5 and mean 60/11 ≈ 5.45 — a positive (right) skew, tail arrow pointing right. The mean always lies on the tail\'s side of the median.',
      svg: stat2CSkewLawFig(),
    },
    {
      kind: 'formula',
      name: 'The skew rules',
      latex: '\\bar{x} > m \\Rightarrow \\text{positive (right) skew}, \\quad \\bar{x} < m \\Rightarrow \\text{negative (left) skew}',
      note: 'The mean is pulled toward the tail; the median holds the middle. Read the skew from the sign of mean minus median.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The law compares mean and median, not all three',
      text: 'The rigorous skew reading uses the mean and the median only. The mode joins the story through the LADDER — in moderate skew the mode lies beyond the median, on the side away from the mean — but the mode is the least reliable of the three measures (small samples and bimodal data break it), so an examination answer should always ground the skew claim in mean versus median and treat the mode\'s position as supporting evidence, not as the proof.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the empirical relation                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Empirical Relation' },
    {
      kind: 'para',
      text: 'With the ladder in hand, a natural question asks itself: if the three measures line up in a fixed order on skewed data, do they also keep a fixed DISTANCE? Karl Pearson observed, on a great many moderately skewed unimodal datasets, that they very nearly do — so nearly that the observation is worth writing as a formula, with the honest warning that it is a formula about experience, not about proof. The relation connects all three measures of central tendency in one line.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The empirical relation (Karl Pearson, approximate)',
      text: 'For a MODERATELY skewed unimodal distribution, the mode is approximately given by $\\text{mode} \\approx 3m - 2\\bar{x}$, where $m$ is the median and $\\bar{x}$ the mean. Thus the mode can be PREDICTED from the other two measures: take twice the mean from three times the median. The relation is empirical — it is an observed regularity with a stated lane, not an identity — and every answer built on it must say "approximately".',
    },
    {
      kind: 'para',
      text: 'Test the relation on the chapter\'s witnesses, because a formula for examiners is best learned through its successes AND its failures. Witness 1, the D6 table: the median is 38 and the mean is 37, so the predicted mode is $3 \\times 38 - 2 \\times 37 = 114 - 74 = 40$. The actual mode, from 2.2\'s interpolation on the modal class, is 42. The prediction misses by 2 marks — about $2/42 \\approx 4.8\\%$ of the true value — close enough to be useful, honest enough to report. Witness 2, the D4 frame: the median is 5 and the mean is $60/11$, so the predicted mode is $3 \\times 5 - 2 \\times (60/11) = 15 - 120/11 = 45/11 \\approx 4.09$. The actual mode is 5. This time the miss is $5 - 45/11 = 10/11 \\approx 0.91$, which is $(10/11)/5 = 2/11 \\approx 18.2\\%$ of the true mode — nearly four times the relative error of the first witness.',
    },
    {
      kind: 'para',
      text: 'Side by side, the two witnesses teach more than either alone. The relation honoured the D6 table (forty values, a smooth single peak, moderate skew) to within five percent, and embarrassed itself on D4 (eleven values, one violent outlier at 12, skew driven by a single point). That contrast is the lesson\'s honesty spine: the approximation DEGRADES as samples shrink and as skew stops being moderate, and a careful solver prices the degradation instead of hiding it. Both relative errors — $2/42 \\approx 4.8\\%$ and $2/11 \\approx 18.2\\%$ — are pinned numbers of this chapter, and Exercise 13 asks you to rank them and say why they rank as they do.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A reading heuristic, not an identity',
      text: 'The empirical relation fails in three declared places: on SMALL samples, where a single value can move the mean more than the whole shape can; on BIMODAL data, where "the" mode is an ambiguous object to begin with; and FAR from moderate skew, where the ladder itself loses its fixed spacing. It is a READING heuristic for moderately skewed unimodal data, and examination questions use it only in that lane — typically "given the mean and the median, estimate the mode". State the approximation in your solution; an answer that presents 40 as THE mode of the D6 table, silently, is a wrong answer wearing a right costume.',
    },
    {
      kind: 'formula',
      name: 'The empirical relation',
      latex: '\\text{mode} \\approx 3\\,\\text{median} - 2\\,\\text{mean}',
      note: 'Pearson\'s approximate relation, moderate skew only. On D6: 3(38) − 2(37) = 40 against an actual mode of 42.',
    },
    /* -------------------------------------------------------------- */
    /* 4. why the mode lands beyond the median                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why the Mode Lands Beyond the Median' },
    {
      kind: 'para',
      text: 'The relation $\\text{mode} \\approx 3m - 2\\bar{x}$ looks, at first meeting, like numerology — why would the coefficients 3 and 2 know anything about a distribution? The derivation below answers with a shape argument: on skewed data the three measures fall at ordered distances from the bulk of the values, and the relation is nothing more than the natural two-step extrapolation along that order. Nothing mystical survives the derivation, which is exactly the point.',
    },
    {
      kind: 'derivation',
      title: 'The shape argument: the relation as a two-step extrapolation',
      statement: 'On moderately skewed unimodal data, show that the ladder mean, median, mode is evenly enough spaced that the mode is approximated by stepping past the median by the median−mean gap: mode ≈ 3m − 2x-bar.',
      steps: [
        {
          label: 'Where the tail pulls each measure',
          formula: '\\bar{x} \\text{ moves most}, \\quad m \\text{ moves less}, \\quad \\text{mode moves least}',
          explanation: 'The tail is a small number of extreme values. The mean responds to every value\'s size, so the tail drags it furthest; the median responds only to position, so it moves less; the mode sits on the peak, deep in the mass of the data, and barely moves at all.',
        },
        {
          label: 'The ladder on the line',
          formula: '\\text{left skew: } \\bar{x} < m < \\text{mode}; \\quad \\text{right skew: mode} < m < \\bar{x}',
          explanation: 'Ordering the three measures along the value axis, the mean lies at one end (the tail\'s side), the mode at the other (the peak\'s side), and the median between them — the D6 ladder 37 < 38 < 42 read left to right.',
        },
        {
          label: 'The observed spacing',
          formula: 'm - \\bar{x} \\approx \\text{mode} - m',
          explanation: 'On a great many moderately skewed unimodal datasets, Pearson observed that the median sits roughly at the MIDPOINT of the mean-to-mode span: the two gaps, median minus mean and mode minus median, are approximately equal. This is the empirical content — an observation, not a theorem.',
        },
        {
          label: 'Solve the spacing for the mode',
          formula: '\\text{mode} \\approx m + (m - \\bar{x}) = 3m - 2\\bar{x}',
          explanation: 'If the two gaps are equal, the mode is found by stepping past the median by exactly the median−mean gap — a two-step extrapolation along the ladder. Collect the terms and the 3 and the 2 appear: the coefficients were never magic, only arithmetic.',
        },
      ],
      result: 'Thus the empirical relation $\\text{mode} \\approx 3m - 2\\bar{x}$ is the equal-spacing assumption of the ladder written as a formula — reasonable on moderately skewed unimodal data, unreliable outside that lane, and always a prediction to be checked against the actual mode when one is available.',
    },
    {
      kind: 'para',
      text: 'The extrapolation picture below draws the mechanics on the D6 numbers. The mean 37 and the median 38 sit one gap apart; the prediction steps the SAME gap once more past the median and lands the open ring at 40; the actual mode 42 stands beside it, and the two-mark stretch between ring and marker is the approximation\'s honest gap — shown, not hidden. On D4 the same construction overshoots more visibly (45/11 against an actual 5), which is the small-sample warning of the previous section drawn in numbers.',
    },
    {
      kind: 'figure',
      caption: 'The empirical relation as an extrapolation on the D6 table: from mean 37 to median 38 is one gap; stepping the same gap once more past the median predicts the mode at 40 (the open ring); the actual mode 42 stands beside it — the honest error of 2 marks left in view.',
      svg: stat2CExtrapFig(),
    },
    /* -------------------------------------------------------------- */
    /* 5. the combined mean                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Combined Mean' },
    {
      kind: 'para',
      text: 'The second bridge is exact, and it begins with a story every school knows: two sections finish the same examination, and the year wants ONE mean for the whole cohort. Section A has 30 students averaging 62; section B has 20 students averaging 74. The naive reflex reaches for $(62 + 74)/2 = 68$ — and, as Section 6 will show, that reflex is a fraud. The honest question is: what does a combined mean actually have to be? It has to be the mean of the merged group, which means it has to be the merged group\'s TOTAL shared by the merged group\'s SIZE. So the whole algebra of merging rests on one ingredient Lesson 2.1 already built: each group\'s total is its size times its mean.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Group total and combined mean',
      text: 'A group of $n_1$ values with mean $\\bar{x}_1$ is said to carry the GROUP TOTAL $T_1 = n_1\\bar{x}_1$; likewise $T_2 = n_2\\bar{x}_2$. The COMBINED MEAN of the merged group of $n_1 + n_2$ values is $\\bar{x} = \\dfrac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$ — the sum of the group totals divided by the sum of the group sizes. Thus the merge adds the totals and adds the sizes, and divides the one by the other.',
    },
    {
      kind: 'derivation',
      title: 'The combined mean from the group totals',
      statement: 'Groups A and B carry $n_1$ and $n_2$ values with means $\\bar{x}_1$ and $\\bar{x}_2$. Derive the mean of the merged group of all $n_1 + n_2$ values.',
      steps: [
        {
          label: 'Each total from its mean',
          formula: '\\sum_{A} x = n_1\\bar{x}_1, \\quad \\sum_{B} x = n_2\\bar{x}_2',
          explanation: 'By the definition of the mean, each group\'s sum is its size times its mean — this is Lesson 2.1\'s ground identity, and it holds whatever the values inside the group look like.',
        },
        {
          label: 'The merged total adds the totals',
          formula: '\\sum_{A \\cup B} x = n_1\\bar{x}_1 + n_2\\bar{x}_2',
          explanation: 'Merging the groups does nothing to the values but put them in one list, so the merged sum is the sum of the two group sums — no weighting decisions, no choices, just bookkeeping.',
        },
        {
          label: 'The merged size adds the sizes',
          formula: 'n = n_1 + n_2',
          explanation: 'Likewise the merged group holds exactly $n_1 + n_2$ values; the sizes add because no value is counted twice and none is lost.',
        },
        {
          label: 'Divide total by size',
          formula: '\\bar{x} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}',
          explanation: 'The merged mean is the merged total over the merged size. Each group\'s mean enters WEIGHTED by its own size — a big group\'s mean counts for more, exactly in proportion to how many values stand behind it.',
        },
      ],
      result: 'Thus the combined mean is $\\bar{x} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$, an identity — exact for every pair of groups, with no moderate-skew lane and no small-sample caveat.',
    },
    {
      kind: 'para',
      text: 'Run the identity on the two sections. Section A pays the total $30 \\times 62 = 1860$; section B pays $20 \\times 74 = 1480$. The merged total is $1860 + 1480 = 3340$, carried by $30 + 20 = 50$ students, so the combined mean is $3340/50 = 66.8$ — and not a round-number coincidence: 66.8 is what the data says, and it sits 1.2 marks BELOW the naive 68, because the larger section is the slower one and its weight drags the merge down. The merge diagram below shows the whole computation as one picture: every number a box needs is printed on the box.',
    },
    {
      kind: 'figure',
      caption: 'The merge diagram for the two sections: group A (30 students × mean 62 = total 1860) plus group B (20 students × mean 74 = total 1480) flows into the merged class — 50 students, total 3340, combined mean 3340/50 = 66.8.',
      svg: stat2CMergeFig(),
    },
    {
      kind: 'formula',
      name: 'The combined mean of two groups',
      latex: '\\bar{x} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}',
      note: 'Totals over sizes: (30 × 62 + 20 × 74)/(30 + 20) = 3340/50 = 66.8. Each mean is weighted by its own group size.',
    },
    {
      kind: 'formula',
      name: 'The k-group extension',
      latex: '\\bar{x} = \\frac{\\sum_{i=1}^{k} n_i \\bar{x}_i}{\\sum_{i=1}^{k} n_i}',
      note: 'Any number of groups: add the k totals, add the k sizes, divide. Three groups of 10/20/20 at 50/60/75 give 3200/50 = 64.',
    },
    /* -------------------------------------------------------------- */
    /* 6. the mean-of-means fraud and the equal-size law               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Mean-of-Means Fraud and the Equal-Size Law' },
    {
      kind: 'para',
      text: 'Now prosecute the reflex. The naive computation $(62 + 74)/2 = 68$ treats the two group means as if they deserved equal votes — as if 30 students and 20 students were the same quantity of evidence. They are not. In the true combined mean, the 62 appears with weight $30/50$ and the 74 with weight $20/50$; in the naive average, each appears with weight $1/2$. The fraud is precisely this re-weighting, and it has a measurable price here: the naive 68 overstates the true 66.8 by 1.2 marks. On harsher imbalances it does worse — Exercise 6 meets a 40-versus-10 split where the fraud reaches 9 marks.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The mean of means is a fraud',
      text: 'Averaging two group means WITHOUT their sizes is legal exactly once: when the sizes are equal. Any other case is a numerical lie — and the direction of the lie is predictable: the naive average overstates the true combined mean whenever the LARGER group has the SMALLER mean, and understates it in the mirror case. In an examination, "average the two means" is a favourite distractor option; the discipline is to reach for the totals first, every time.',
    },
    {
      kind: 'para',
      text: 'The one legal case deserves its own proof, because it explains WHY the reflex feels right: it is the identity of the general formula in the special case $n_1 = n_2$. When the sizes match, the size-weights collapse to $1/2$ each and the combined mean steps down to the simple average — the derivation below, in three lines.',
    },
    {
      kind: 'derivation',
      title: 'The equal-size law: when the simple average is legal',
      statement: 'Show that the combined mean of two groups of EQUAL size $n$ equals the simple average of the two group means.',
      steps: [
        {
          label: 'Equal sizes into the formula',
          formula: 'n_1 = n_2 = n \\Rightarrow \\bar{x} = \\frac{n\\bar{x}_1 + n\\bar{x}_2}{2n}',
          explanation: 'Substitute the equal sizes into the combined-mean identity; nothing else changes, and the denominators are ready to cancel.',
        },
        {
          label: 'Cancel the common factor',
          formula: '\\bar{x} = \\frac{n(\\bar{x}_1 + \\bar{x}_2)}{2n} = \\frac{\\bar{x}_1 + \\bar{x}_2}{2}',
          explanation: 'Factor the $n$ out of the numerator and cancel it against one $n$ of the denominator — the sizes vanish from the formula precisely because they are equal.',
        },
        {
          label: 'Verify on the chapter witness',
          formula: '(25 \\times 62 + 25 \\times 74)/50 = (1550 + 1850)/50 = 68 = (62 + 74)/2',
          explanation: 'The 25-and-25 witness lands the identity in numbers: the combined mean is 68, exactly the naive value — legal at last, because the fraud\'s precondition (unequal sizes) is absent.',
        },
      ],
      result: 'Thus $(\\bar{x}_1 + \\bar{x}_2)/2$ is the combined mean IF AND ONLY IF the two sizes are equal — the mean of means is not an error, it is a special case, and using it outside the special case is the fraud.',
    },
    {
      kind: 'para',
      text: 'The algebra also runs BACKWARDS, and the backwards run is a favourite examination question. Suppose the merged cohort\'s mean 66.8 is known, the sizes 30 and 20 are known, and section A\'s mean 62 is known — recover section B\'s mean. The merged total is $50 \\times 66.8 = 3340$; section A\'s share is $30 \\times 62 = 1860$; so B\'s total is $3340 - 1860 = 1480$, and B\'s mean is $1480/20 = 74$ — the original number recovered exactly, as an identity demands. The same engine solves for the OTHER side: $A = (3340 - 1480)/30 = 1860/30 = 62$. One formula card carries the craft.',
    },
    {
      kind: 'formula',
      name: 'The reverse problem',
      latex: '\\bar{x}_2 = \\frac{(n_1 + n_2)\\bar{x} - n_1\\bar{x}_1}{n_2}',
      note: 'Recover a missing group mean: (50 × 66.8 − 30 × 62)/20 = (3340 − 1860)/20 = 74. The combined mean, run backwards.',
    },
    {
      kind: 'para',
      text: 'The contrast bars below put the fraud on the ruler. Both bars span the same total width — 196 pixels of evidence — but the naive bar splits it 98 and 98, granting the two means equal votes, while the true bar splits it 117.6 and 78.4 in the ratio 30 to 20. Same evidence, different weights, and the bar tops land at 68 and 66.8: the 1.2-mark gap between them is the fraud, drawn.',
    },
    {
      kind: 'figure',
      caption: 'The fraud on the ruler: both bars span 196 px, but the naive bar (top, red dashed, value 68) splits its width equally — 98/98 — while the true bar (bottom, value 66.8) splits it 117.6/78.4 in the ratio of the group sizes 30/20. The size-weights, drawn, are the whole difference.',
      svg: stat2CContrastFig(),
    },
    /* -------------------------------------------------------------- */
    /* 7. the unification with the weighted mean                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'One Family: the Weighted Mean and the k-Group Merge' },
    {
      kind: 'para',
      text: 'Here is the chapter\'s quietest and best result: Lesson 2.1\'s weighted mean was never a separate tool. Look again at its credit-weighted grade — weights (3, 4, 3) on grades (85, 78, 92) — through the combined mean\'s eyes. Treat each course as a GROUP: a group of 3 credits all earning 85, a group of 4 credits all earning 78, a group of 3 credits all earning 92. The groups\' totals are $3 \\times 85 = 255$, $4 \\times 78 = 312$ and $3 \\times 92 = 276$; the combined total is 843, carried by $3 + 4 + 3 = 10$ credits; the combined mean is $843/10 = 84.3$ — exactly 2.1\'s weighted mean, digit for digit. The weighted mean IS a combined mean whose groups happen to be internally uniform.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One formula family, one discipline',
      text: 'The grouped mean of 2.1, the weighted mean of 2.1, the combined mean of 2.3 and its k-group extension are all ONE formula: add the totals, add the sizes, divide. The grouped mean weights class marks by frequencies; the weighted mean weights grades by credits; the combined mean weights group means by group sizes. The discipline they all encode: WEIGH BY SIZE, NEVER BY HABIT — and the mean-of-means fraud is what happens when habit wins.',
    },
    {
      kind: 'para',
      text: 'The k-group extension closes the family. Merge three groups of sizes 10, 20 and 20 with means 50, 60 and 75: the totals are $10 \\times 50 = 500$, $20 \\times 60 = 1200$ and $20 \\times 75 = 1500$; the sum check is $500 + 1200 + 1500 = 3200$ exactly; the combined size is $10 + 20 + 20 = 50$; the combined mean is $3200/50 = 64$. For example, the family in one census:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) two unequal groups, 30 and 20 students at 62 and 74: combined $3340/50 = 66.8$ — the sizes do the weighting;',
        '(ii) the same means with equal sizes 25 and 25: combined $3400/50 = 68$, and the simple average is legal;',
        '(iii) three groups, 10/20/20 at 50/60/75: combined $3200/50 = 64$ — the k-group extension;',
        '(iv) credits as sizes, (3, 4, 3) on (85, 78, 92): combined $843/10 = 84.3$ — Lesson 2.1\'s weighted mean, recognised as family.',
      ],
    },
    /* -------------------------------------------------------------- */
    /* 8. the vocabulary of the chapter's close                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vocabulary of the Close' },
    {
      kind: 'terms',
      items: [
        { term: 'Empirical relation', def: 'Pearson\'s approximate connection between the three measures: mode ≈ 3 × median − 2 × mean, valid as a prediction on moderately skewed unimodal data and always to be reported as an approximation.' },
        { term: 'Moderate skew', def: 'The lane in which the empirical relation and the mode-ladder behave: the tail is present but not extreme, no bimodality, and the sample is large enough that single values cannot hijack the mean.' },
        { term: 'Positive skew', def: 'Right skew: the mean exceeds the median (60/11 > 5 on D4; 6.0 > 5.5 on D5) — the tail runs to the right and drags the mean with it.' },
        { term: 'Negative skew', def: 'Left skew: the mean is below the median — on D6 the ladder 37 < 38 < 42 puts the tail to the left of the middle position.' },
        { term: 'Unimodal', def: 'Having a single clear peak, the precondition that lets "the" mode speak for the distribution\'s centre; bimodal data breaks both the ladder and the empirical relation.' },
        { term: 'Combined mean', def: 'The mean of a merged group: (n₁x̄₁ + n₂x̄₂)/(n₁ + n₂) — exact, derived from the group totals, needing no shape assumptions.' },
        { term: 'Group total', def: 'A group\'s size times its mean, T = nx̄: Lesson 2.1\'s ground identity and the only ingredient the merge algebra needs.' },
        { term: 'Mean of means', def: 'The naive average (x̄₁ + x̄₂)/2 of two group means with their sizes ignored — legal exactly when n₁ = n₂, a numerical fraud otherwise.' },
        { term: 'Equal-size law', def: 'The theorem that the combined mean of equal-sized groups equals the simple average of the group means: n(x̄₁ + x̄₂)/2n = (x̄₁ + x̄₂)/2.' },
        { term: 'Reverse problem', def: 'Recovering a hidden group mean from the combined mean: x̄₂ = ((n₁ + n₂)x̄ − n₁x̄₁)/n₂ — the merge algebra run backwards.' },
        { term: 'Extrapolation', def: 'The reading of the empirical relation as stepping past the median by the median−mean gap: the ladder\'s equal-spacing assumption written as 3m − 2x̄.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 9. worked Illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'para',
      text: 'Four Illustrations, one per instrument: the ladder with its prediction, the merge with its trap, the algebra run backwards, and the k-group merge. Each is worked in the full solution chain — one move per line — because these are the four moves an examination paper asks for, in the order it asks for them.',
    },
    {
      kind: 'example',
      title: 'On the D6 table the mean is 37 and the median is 38. Read the skew, predict the mode by the empirical relation, and price the error.',
      steps: [
        'Sol. The measures of the table are already read: the mean is $1480/40 = 37$ and the median is $38$.',
        'Now, the ladder orders them $37 < 38 < 42$: the mean sits below the median, so by the skew law the batch is negatively (left) skewed, and the mode is expected beyond the median.',
        'The empirical relation predicts $\\text{mode} \\approx 3 \\times 38 - 2 \\times 37 = 114 - 74 = 40$.',
        'Check against the actual mode read in Lesson 2.2: $42 - 40 = 2$, a miss of $2/42 \\approx 4.8\\%$ of the true value.',
        'Hence the prediction is approximately 40 against an actual mode of 42 — the relation honours this table, and the honest answer reports both numbers and the gap.',
      ],
      answer: 'negative (left) skew; predicted mode 40 vs actual 42 — an honest error of 2 marks, about 4.8%',
    },
    {
      kind: 'example',
      title: 'Section A has 30 students averaging 62; section B has 20 students averaging 74. Find the combined mean, and name the naive trap.',
      steps: [
        'Sol. Each group pays its total: $T_A = 30 \\times 62 = 1860$ and $T_B = 20 \\times 74 = 1480$.',
        'So the merged total is $1860 + 1480 = 3340$, carried by $30 + 20 = 50$ students.',
        'The combined mean is $3340/50 = 66.8$.',
        'Check the trap: the naive $(62 + 74)/2 = 68$ ignores the sizes, overweights the small fast group, and overstates the truth by 1.2 marks.',
        'Hence the combined mean is 66.8 — and 68 is a fraud, legal only if the two sections had equal sizes.',
      ],
      answer: 'the combined mean is 3340/50 = 66.8 (the naive 68 overstates by 1.2 marks)',
    },
    {
      kind: 'example',
      title: 'The merged class of 50 students has mean 66.8, and section A (30 students) averaged 62. Find the mean of section B.',
      steps: [
        'Sol. Run the algebra backwards: the merged total is $50 \\times 66.8 = 3340$.',
        'Section A\'s share is $30 \\times 62 = 1860$.',
        'Now, B\'s total is whatever is left: $3340 - 1860 = 1480$.',
        'So B\'s mean is its total over its size: $1480/20 = 74$.',
        'Check forward: $30 \\times 62 + 20 \\times 74 = 1860 + 1480 = 3340$, and $3340/50 = 66.8$ — the reverse answer closes the loop.',
      ],
      answer: 'B\u2019s mean is (3340 − 1860)/20 = 74',
    },
    {
      kind: 'example',
      title: 'Three groups of 10, 20 and 20 students average 50, 60 and 75 respectively. Find the mean of the merged group of 50.',
      steps: [
        'Sol. The k-group extension adds the totals: $10 \\times 50 = 500$, $20 \\times 60 = 1200$, $20 \\times 75 = 1500$.',
        'The sum check: $500 + 1200 + 1500 = 3200$ exactly.',
        'The merged size is $10 + 20 + 20 = 50$.',
        'So the combined mean is $3200/50 = 64$.',
        'Hence the merged group of 50 averages 64 — the same totals-over-sizes discipline, one group more.',
      ],
      answer: 'the combined mean is 3200/50 = 64',
    },
    /* -------------------------------------------------------------- */
    /* 10. exam corner                                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam Corner' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where examinations meet this lesson',
      text: 'Exam-style, in the pattern of JEE Main statistics questions: the empirical relation appears as a DIRECT formula item — two of the three measures given, the third demanded — and the marks are won by writing the relation WITH its approximate status and moderate-skew lane stated. The combined mean appears in word problems (two sections of a class, two schools in a district, staff joining a firm), where the trap option is always the mean of means; in a multiple-choice paper expect $(\\bar{x}_1 + \\bar{x}_2)/2$ as a distractor, and in CUET/SAT-style items expect it dressed with plausible numbers. The reverse problem — one group\'s mean hidden — is the standard extension, and university papers push it to k groups and to before-and-after admissions. Practise the four Illustration moves until each is a ten-second reflex: totals first, sizes second, divide; never average means on unequal sizes.',
    },
    {
      kind: 'para',
      text: 'One examination craft deserves its own sentence: when a question hands you a combined mean and asks for a missing group mean, WRITE the totals equation first — sizes times means, both sides — and solve it as an equation in the unknown. The reverse-problem formula card is that equation, rearranged; a solver who writes the totals equation never needs to memorise the card, and a solver who memorises the card without the equation will misapply it the first time the unknown sits on the other side (Exercise 10 hides A instead of B, to force exactly this discipline).',
    },
    /* -------------------------------------------------------------- */
    /* 11. quiz                                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Check Yourself Before Moving On' },
    {
      kind: 'quiz',
      title: 'The empirical relation and combined means',
      items: [
        {
          q: 'On the D6 table the three measures line up as mean 37, median 38, mode 42. The skew-direction law reads this as:',
          options: [
            'positive (right) skew — the mean above the median says the tail runs right',
            'no skew — the three measures are too close together to decide',
            'negative (left) skew — the mean below the median says the tail runs left',
            'bimodal — two peaks must be present in the data',
            'undecidable without the raw values of all 40 students',
          ],
          answer: 2,
          explain: 'The law compares mean with median: 37 < 38 puts the mean BELOW the median, which is negative (left) skew — the low-mark tail has dragged the mean down, and the mode 42 beyond the median completes the ladder. Option A reverses the sign of the reading; B is wrong because any strict order already breaks symmetry; D invents a second peak the grouped table does not show; and E is wrong because the mean-versus-median comparison is decisive on its own — no raw values are needed.',
        },
        {
          q: 'A batch has mean 12 and median 10. The empirical relation predicts the mode as:',
          options: [
            '16 — since 3 × 10 − 2 × 12 = 30 − 24 = 16, approximately',
            '14 — since 3 × 12 − 2 × 11 = 14, misreading the median as 11',
            '8 — subtracting the mean from twice the median',
            '10 — the mode must equal the median',
            'no prediction is possible from the mean and median alone',
          ],
          answer: 0,
          explain: 'The relation is mode ≈ 3 × median − 2 × mean: 3 × 10 − 2 × 12 = 30 − 24 = 16, and the answer must say approximately — moderate skew assumed. Option B swaps the roles of mean and median (and its own arithmetic gives 16, not 14 — a double error); C invents a different formula; D confuses the mode with the median, which coincide only in symmetric data; and E is wrong in the relation\'s lane — the whole point of the empirical relation is that two measures DO predict the third, approximately.',
        },
        {
          q: 'Sections A (30 students, mean 62) and B (20 students, mean 74) merge into one class of 50. The combined mean is:',
          options: [
            '68, the average of the two means',
            '66.8, the merged total 3340 over the merged size 50',
            '62, the larger group\u2019s mean, since it dominates the merge',
            '74, the faster group\u2019s mean',
            '70, midway between the two means',
          ],
          answer: 1,
          explain: 'The merge adds totals and sizes: 30 × 62 + 20 × 74 = 1860 + 1480 = 3340, and 3340/50 = 66.8. Option A is the mean-of-means fraud — it weights the two means equally when the sizes are 30 and 20, overstating by 1.2; C and D mistake influence for takeover (neither mean survives as THE mean); E is not even the naive average — (62 + 74)/2 is 68, not 70.',
        },
        {
          q: 'The shortcut (x\u0304\u2081 + x\u0304\u2082)/2 gives the correct combined mean exactly when:',
          options: [
            'the two means are numerically close to each other',
            'the combined mean lies above both group means',
            'the two groups are only moderately skewed',
            'the sizes are unequal — that is when weighting matters most',
            'the group sizes are equal, n\u2081 = n\u2082',
          ],
          answer: 4,
          explain: 'The equal-size law proves it: with n\u2081 = n\u2082 = n the combined mean is n(x\u2081\u0304 + x\u2082\u0304)/2n, and the n cancels to give the simple average — legal exactly once. Option A is the habit the lesson prosecutes: closeness of the means has nothing to do with the legality of the shortcut; B is impossible for a mean of a merge of two groups (it must lie BETWEEN them); C imports a shape condition that the exact algebra never needs; and D states the opposite of the truth.',
        },
        {
          q: 'A class of 50 students with mean 66.8 is joined by 10 students averaging 40. The new class mean is:',
          options: [
            '66.8 — adding students cannot move a settled mean',
            '53.4 — the average of 66.8 and 40',
            '60 — a round number between the two means',
            '187/3 ≈ 62.33 — the new total 3740 over the new size 60',
            '40 — the newcomers drag the mean all the way down',
          ],
          answer: 3,
          explain: 'New total: 50 × 66.8 + 10 × 40 = 3340 + 400 = 3740; new size 60; new mean 3740/60 = 187/3 ≈ 62.33. Option A forgets that new VALUES re-average the whole batch; B is the mean-of-means fraud again — the groups are 50 and 10, not equal, so 66.8 must weigh five times as much as 40, and it does: 62.33 sits much nearer 66.8; C is a guess with no algebra behind it; D\u2019s neighbor option E overcorrects — ten students cannot drag a fifty-student mean down to their own level.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 12. exercises                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exercises' },
    {
      kind: 'exercises',
      title: 'The empirical relation and combined means — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A moderately skewed unimodal batch has mean 10 and median 11. Use the empirical relation to predict the mode.',
              solution: [
                'Sol. The empirical relation reads $\\text{mode} \\approx 3 \\times \\text{median} - 2 \\times \\text{mean}$.',
                'Substitute: $3 \\times 11 - 2 \\times 10 = 33 - 20 = 13$.',
                'Now, state the lane: the answer is an approximation, valid because the batch is declared moderately skewed and unimodal.',
                'Hence the predicted mode is 13 — reported as approximately 13, never as an exact value.',
              ],
              answer: 'the predicted mode is approximately 13',
            },
            {
              q: 'A batch has mean 12 and median 10. Which way does its tail run, and by which law?',
              solution: [
                'Sol. The skew-direction law compares the mean with the median: here $12 > 10$.',
                'So the mean sits ABOVE the median, which is the signature of positive (right) skew.',
                'The reading: the tail runs to the right, and the extreme high values have dragged the mean past the median — the median holds the middle.',
                'Hence the batch is positively (right) skewed, by the law mean above median implies right skew.',
              ],
              answer: 'positive (right) skew — the mean 12 exceeds the median 10',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'On the D6 table the mean is 37, the median is 38 and the mode is 42. Order the three measures, name the skew, and say which measure is the largest.',
              solution: [
                'Sol. Order the measures: $37 < 38 < 42$, mean, then median, then mode.',
                'Now apply the skew law: the mean lies BELOW the median, so the skew is negative (left).',
                'The mode is the largest of the three: it sits beyond the median, on the side away from the mean, exactly where a left-skew ladder puts the peak.',
                'Hence the ordered ladder is 37, 38, 42 with negative (left) skew and the mode the largest measure.',
              ],
              figures: [
                {
                  caption: 'The D6 ladder as a number line: mean 37, median 38, mode 42 — the tail sits left, so the skew is negative.',
                  svg: stat2CLadderFrag(),
                },
              ],
              answer: 'the ladder 37 < 38 < 42 orders mean, median, mode; negative (left) skew; the mode 42 is the largest',
            },
            {
              q: 'One group of 10 values has mean 20 and another group of 10 values has mean 30. Find the combined mean, and state which law makes the shortcut legal.',
              solution: [
                'Sol. The totals are $10 \\times 20 = 200$ and $10 \\times 30 = 300$.',
                'The merged total is $200 + 300 = 500$, carried by $10 + 10 = 20$ values.',
                'So the combined mean is $500/20 = 25$.',
                'Check the shortcut: $(20 + 30)/2 = 25$ — the same answer, because the sizes are EQUAL.',
                'Hence the combined mean is 25, and the equal-size law is what makes the simple average legal here.',
              ],
              answer: 'the combined mean is 25 — the equal-size law makes (20 + 30)/2 legal',
            },
            {
              q: 'One group of 10 values has mean 20; another group of 30 values has mean 30. Find the combined mean, and say why it is not 25.',
              solution: [
                'Sol. The totals: $10 \\times 20 = 200$ and $30 \\times 30 = 900$.',
                'The merged total is $200 + 900 = 1100$, carried by $10 + 30 = 40$ values.',
                'So the combined mean is $1100/40 = 27.5$.',
                'Now, 25 fails because the sizes are unequal: the naive average $(20 + 30)/2$ gives the two means equal votes, but the 30-value group contributes three quarters of the data.',
                'Hence the combined mean is 27.5 — the bigger group drags it toward its own 30.',
              ],
              answer: 'the combined mean is (200 + 900)/40 = 27.5, not the naive 25',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Section A has 40 students averaging 55; section B has 10 students averaging 85. Compute the true combined mean, compute the naive average of the means, and quantify the fraud.',
              solution: [
                'Sol. The totals first: $40 \\times 55 = 2200$ and $10 \\times 85 = 850$.',
                'The merged total is $2200 + 850 = 3050$, carried by $40 + 10 = 50$ students.',
                'So the true combined mean is $3050/50 = 61$.',
                'The naive computation: $(55 + 85)/2 = 70$ — it weights the two sections equally though A is four times the size.',
                'Hence the fraud is $70 - 61 = 9$ marks: the naive average overstates by 9 because the large slow section is under-weighted.',
              ],
              figures: [
                {
                  caption: 'The two-section merge fragment: A pays 2200, B pays 850, the merge carries 3050 over 50 students — a true mean of 61 against the naive 70.',
                  svg: stat2CMergeFrag(),
                },
              ],
              answer: 'true mean 3050/50 = 61; naive (55 + 85)/2 = 70; the fraud is 9 marks',
            },
            {
              q: 'Exam-style. Two groups of 30 and 20 values merge to a combined mean of 60. The first group averages 54. Find the mean of the second group.',
              solution: [
                'Sol. Write the totals equation first: $(30 + 20) \\times 60 = 3000$ is the merged total.',
                'The first group pays $30 \\times 54 = 1620$.',
                'Now, the second group’s total is the remainder: $3000 - 1620 = 1380$.',
                'So its mean is $1380/20 = 69$.',
                'Check forward: $1620 + 1380 = 3000$, and $3000/50 = 60$ — the given combined mean, recovered.',
              ],
              answer: 'the second group\u2019s mean is (3000 − 1620)/20 = 69',
            },
            {
              q: 'On the D6 table the median is 38 and the mean is 37. Predict the mode by the empirical relation, compare with the actual mode 42, and state the error both in marks and as a percentage of the true mode.',
              solution: [
                'Sol. The relation: $\\text{mode} \\approx 3 \\times 38 - 2 \\times 37 = 114 - 74 = 40$.',
                'The actual mode, from 2.2\u2019s interpolation on the modal class 40–50, is 42.',
                'So the error is $42 - 40 = 2$ marks.',
                'As a share of the true mode: $2/42 \\approx 4.8\\%$.',
                'Hence the prediction is approximately 40 against an actual 42 — useful, with the honest gap of 2 reported, not hidden.',
              ],
              figures: [
                {
                  caption: 'The extrapolation fragment: mean 37, median 38, the predicted mode 40 one gap past the median, the actual 42 beside it — an honest error of 2.',
                  svg: stat2CExtrapFrag(),
                },
              ],
              answer: 'predicted 40 vs actual 42 — an error of 2 marks, about 4.8% of the mode',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style. A merged class of 50 students has mean 66.8. Section A has 30 students and section B has 20 students averaging 74. Find the mean of section A.',
              solution: [
                'Sol. The merged total is $50 \\times 66.8 = 3340$.',
                'Section B pays its total: $20 \\times 74 = 1480$.',
                'Now, A\u2019s total is the remainder: $3340 - 1480 = 1860$.',
                'So A\u2019s mean is $1860/30 = 62$.',
                'Check forward: $30 \\times 62 + 20 \\times 74 = 1860 + 1480 = 3340$, and $3340/50 = 66.8$ — the loop closes on the given mean.',
              ],
              answer: 'section A\u2019s mean is (3340 − 1480)/30 = 62',
            },
            {
              q: 'Lesson 2.1 weighted a grade by credits: weights 3, 4, 3 on grades 85, 78, 92, giving 84.3. Read the same computation as a combined mean of three groups, and state why the two readings must agree.',
              solution: [
                'Sol. Read each course as a group: 3 credits all at 85, 4 credits all at 78, 3 credits all at 92.',
                'The group totals are $3 \\times 85 = 255$, $4 \\times 78 = 312$, $3 \\times 92 = 276$.',
                'The merged total is $255 + 312 + 276 = 843$, carried by $3 + 4 + 3 = 10$ credits.',
                'So the combined mean is $843/10 = 84.3$.',
                'Hence the two readings agree because the weighted mean IS a combined mean — credits are group sizes, and both formulas are the same totals-over-sizes division.',
              ],
              answer: 'the combined mean of the three credit-groups is 843/10 = 84.3 — identical because the weighted mean is a combined mean',
            },
            {
              q: 'Three groups of 10, 20 and 20 students average 50, 60 and 75. Perform the sum check on the group totals, then find the combined mean.',
              solution: [
                'Sol. The totals: $10 \\times 50 = 500$, $20 \\times 60 = 1200$, $20 \\times 75 = 1500$.',
                'The sum check: $500 + 1200 + 1500 = 3200$ exactly.',
                'The merged size is $10 + 20 + 20 = 50$.',
                'So the combined mean is $3200/50 = 64$.',
                'Hence the merged group of 50 students averages 64 — the k-group extension, cashed with its check.',
              ],
              answer: 'the sum check gives 3200 exactly, and the combined mean is 3200/50 = 64',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The empirical relation was tested twice in this lesson: on D6 (predicted 40, actual 42) and on D4 (predicted 45/11, actual 5). Compute both relative errors, rank them, and explain the ranking.',
              solution: [
                'Sol. On D6 the error is $42 - 40 = 2$, so the relative error is $2/42 \\approx 4.8\\%$.',
                'On D4 the predicted mode is $45/11$, so the error is $5 - 45/11 = 10/11$, and the relative error is $(10/11)/5 = 2/11 \\approx 18.2\\%$.',
                'The ranking: $2/42 < 2/11$ — D6 honours the relation nearly four times better than D4.',
                'Now, the explanation: D6 has forty values, a smooth single peak and moderate skew — exactly the relation\u2019s lane; D4 has only eleven values and its skew is manufactured by a single outlier (12), which hijacks the mean while leaving the mode and median in place.',
                'Hence D6 is the witness the relation was built for, and D4 is the small-sample warning: the approximation degrades as the sample shrinks and the skew stops being moderate.',
              ],
              answer: 'D6\u2019s relative error 2/42 ≈ 4.8% is far below D4\u2019s 2/11 ≈ 18.2% — moderate skew plus a larger sample honours the relation',
            },
            {
              q: 'A class of 50 students with mean 66.8 is joined by 10 late admissions averaging 40. Find the new mean of the 60 students, as an exact fraction and as a decimal.',
              solution: [
                'Sol. The old total is $50 \\times 66.8 = 3340$; the newcomers pay $10 \\times 40 = 400$.',
                'The new total is $3340 + 400 = 3740$, carried by $50 + 10 = 60$ students.',
                'So the new mean is $3740/60$, which simplifies to $187/3$ exactly.',
                'As a decimal: $187/3 \\approx 62.33$.',
                'Hence the ten newcomers pull the mean down from 66.8 to 187/3 — the before-and-after merge, run with the same totals-over-sizes engine.',
              ],
              figures: [
                {
                  caption: 'The before-and-after merge fragment: the original 50 pay 3340, the ten newcomers pay 400, and the merged 60 carry 3740 — a mean of 187/3 ≈ 62.33.',
                  svg: stat2CBeforeAfterFrag(),
                },
              ],
              answer: 'the new mean is 187/3 ≈ 62.33 (the total 3740 over the 60 students)',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove the total-sum identity: the combined mean of two groups is (n₁x̄₁ + n₂x̄₂)/(n₁ + n₂), starting only from the definition of each group mean. Then prove the mean-of-means shortcut is legal exactly when all group sizes are equal.',
              solution: [
                'Sol. By definition, group A\u2019s mean satisfies $\\bar{x}_1 = (\\Sigma_A x)/n_1$, so its total is $\\Sigma_A x = n_1 \\bar{x}_1$; likewise $\\Sigma_B x = n_2 \\bar{x}_2$.',
                'Merging adds the values without changing any of them: $\\Sigma_{A \\cup B} x = n_1 \\bar{x}_1 + n_2 \\bar{x}_2$, and the merged count is $n_1 + n_2$.',
                'So the merged mean is $\\bar{x} = (n_1 \\bar{x}_1 + n_2 \\bar{x}_2)/(n_1 + n_2)$ — the total-sum identity, exact with no assumptions about shape.',
                'Now, set $n_1 = n_2 = n$: the formula becomes $n(\\bar{x}_1 + \\bar{x}_2)/2n = (\\bar{x}_1 + \\bar{x}_2)/2$, so the shortcut is legal in the equal-size case.',
                'For the converse, take means 0 and 100: the shortcut returns 50 for every size pair, while the true combined mean is $100 n_2/(n_1 + n_2)$, which varies with the sizes — so unequal sizes force the shortcut to fail, and legality holds only under equality.',
                'Hence the combined mean is the exact merge law, and the mean of means is its single special case: weigh by size, because the sizes are the weights.',
              ],
              answer: 'the combined mean is the exact merge law, and the mean of means is legal exactly when all group sizes are equal',
            },
            {
              q: 'A district runs three schools: 25 pupils averaging 62, 25 pupils averaging 74, and 50 pupils averaging 50. A clerk reports the district mean as (62 + 74 + 50)/3. Rebuild the correct value, quantify the clerk\u2019s error, and state the general condition under which the clerk\u2019s reflex would be legal.',
              solution: [
                'Sol. The correct engine is the k-group formula: add the totals, add the sizes, divide.',
                'The totals: $25 \\times 62 = 1550$, $25 \\times 74 = 1850$, $50 \\times 50 = 2500$; the sum check gives $1550 + 1850 + 2500 = 5900$.',
                'The district has $25 + 25 + 50 = 100$ pupils, so the true mean is $5900/100 = 59$.',
                'The clerk\u2019s reflex returns $(62 + 74 + 50)/3 = 186/3 = 62$ — an overstatement of $62 - 59 = 3$ marks, because the fifty-pupil school at 50 is under-weighted.',
                'Now, the general condition: the reflex is legal exactly when all the sizes are equal, for the same cancellation reason as the two-school equal-size law — with sizes $n_1 = n_2 = \\cdots = n_k$, every school contributes the same weight and the means may be averaged plainly.',
                'Hence the true district mean is 59, the clerk overstates by 3, and the reflex is legal only in the all-sizes-equal special case.',
              ],
              answer: 'the true district mean is 5900/100 = 59; the clerk\u2019s reflex overstates by 3 marks; it is legal only when all sizes are equal',
            },
          ],
        },
      ],
    },
  ],
}
