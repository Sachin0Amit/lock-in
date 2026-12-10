import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only),    */
/* copied verbatim from the chapter exemplar and renamed c31/f31       */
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
const D1 = [3, 4, 7, 8, 10, 12, 16]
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
  const pts = cs.map((c) => [X(c), Y(sumAbs(D1, c))] as [number, number])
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
