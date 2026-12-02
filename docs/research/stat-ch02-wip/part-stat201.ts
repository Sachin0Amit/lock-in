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
/* stat2A SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, never a hyphen before a digit)              */
/* ------------------------------------------------------------------ */
const r21 = (v: number): number => Math.round(v * 10) / 10

const stat2ATxt = (
  x: number, y: number, s: string,
  size = 13, color = c21.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r21(x)}" y="${r21(y)}" font-family="${f21}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat2ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c21.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${r21(x1)}" y1="${r21(y1)}" x2="${r21(x2)}" y2="${r21(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat2ADot = (x: number, y: number, color = c21.ink, r = 4): string =>
  `<circle cx="${r21(x)}" cy="${r21(y)}" r="${r}" fill="${color}"/>`

const stat2ARing = (x: number, y: number, color = c21.green, r = 10): string =>
  `<circle cx="${r21(x)}" cy="${r21(y)}" r="${r}" fill="${c21.panel}" stroke="${color}" stroke-width="2"/>`

const stat2ABar = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8, opacity = 1,
): string =>
  `<rect x="${r21(x)}" y="${r21(y)}" width="${r21(w)}" height="${r21(h)}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat2ARail = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8,
): string =>
  `<rect x="${r21(x)}" y="${r21(y)}" width="${r21(w)}" height="${r21(h)}" rx="10" fill="${fill}" fill-opacity="0.6" stroke="${stroke}" stroke-width="${sw}"/>`

const stat2AHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r21(x)},${r21(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat2AArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c21.orange, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat2ALine(x1, y1, x2, y2, color, w, dash) + stat2AHead(x2, y2, a, color, 8.5)
}

const stat2ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE PINNED DATASETS — every number computed here in code, never     */
/* eyeballed (engine v-stat201.ts recomputes them all)                 */
/* ------------------------------------------------------------------ */
/* D1 — weekly study hours of 10 students */
const D1 = [3, 5, 7, 4, 6, 2, 9, 8, 5, 11]
const D1_DEV = D1.map((x) => x - 6)
/* D2 — marks of 40 students: classes, midpoints, frequencies */
const D2_CLASSES = ['0–10', '10–20', '20–30', '30–40', '40–50', '50–60']
const D2_F = [4, 6, 10, 8, 7, 5]
const D2_MID = [5, 15, 25, 35, 45, 55]
const D2_D = D2_MID.map((m) => m - 25)
const D2_U = D2_D.map((v) => v / 10)
/* D3 — the credit-weighted frame */
const D3_W = [3, 4, 3]
const D3_G = [85, 78, 92]

/* ------------------------------------------------------------------ */
/* F1 — the see-saw of D1: ten dots on a beam pivoting at the mean 6,  */
/* every deviation arm drawn and labelled; the arms cancel             */
/* ------------------------------------------------------------------ */
const stat2ASeesawFig = (): string => {
  const W = 768, H = 330
  const X = (v: number): number => 60 + 54 * v // v = 0 .. 12
  const BEAM = 190
  const p: string[] = []
  p.push(stat2ATxt(384, 26, 'the see-saw of D1: ten study-hour values pivoting at the mean 6', 13, c21.ink, 'middle', '700'))
  // beam + fulcrum
  p.push(stat2ALine(80, BEAM, 690, BEAM, c21.green, 3))
  p.push(`<polygon points="384,${BEAM + 4} 370,${BEAM + 28} 398,${BEAM + 28}" fill="${c21.amber}" stroke="${c21.orange}" stroke-width="1.8"/>`)
  p.push(stat2ATxt(384, BEAM + 48, 'pivot = mean = 6', 12, c21.orange, 'middle', '700'))
  // the ten dots, arms and deviation labels (the two 5s stack; labels stagger)
  const labels: Array<[number, string, number?]> = [
    [3, '−3'], [5, '−1'], [7, '1'], [4, '−2'], [6, '0'], [2, '−4'], [9, '3'], [8, '2'], [5, '−1', 292], [11, '5'],
  ]
  const seen = new Set<number>()
  for (const [v, d, dy] of labels) {
    const x = X(v)
    if (!seen.has(x)) {
      p.push(stat2ALine(x, BEAM - 9, x, 246, c21.amber, 1.6, '4 4'))
      p.push(stat2ADot(x, BEAM - 16, c21.tealInk, 7))
      p.push(stat2ATxt(x, BEAM - 38, String(v), 12.5, c21.ink, 'middle', '700'))
      seen.add(x)
    }
    p.push(stat2ATxt(x, dy ?? 266, d, 12.5, c21.amber, 'middle', '700'))
  }
  // the balance receipt
  p.push(stat2ALine(90, 306, 678, 306, c21.sep, 1.4))
  p.push(stat2ATxt(200, 324, 'left arm: −3 − 1 − 2 − 4 − 1 = −11', 12.5, c21.tealInk, 'middle', '600'))
  p.push(stat2ATxt(540, 324, 'right arm: 1 + 3 + 2 + 5 = +11', 12.5, c21.tealInk, 'middle', '600'))
  return stat2ASvg(W, H, 'See-saw balance of dataset D1: ten dots on a beam pivoting at the mean 6, with all ten deviation arms labelled, negative arm minus 11 balancing positive arm plus 11', p)
}

/* ------------------------------------------------------------------ */
/* F2 — the three-methods ladder of D2: direct, assumed-mean and       */
/* step-deviation rails, each landing on the same arrow 30.75          */
/* ------------------------------------------------------------------ */
const stat2ALadderFig = (): string => {
  const W = 680, H = 320
  const p: string[] = []
  p.push(stat2ATxt(340, 26, 'three roads to one mean: the D2 ladder', 13, c21.ink, 'middle', '700'))
  const rail = (y: number, name: string, work: string): void => {
    p.push(stat2ARail(40, y, 480, 56, c21.panel, c21.green, 1.8))
    p.push(stat2ATxt(60, y + 24, name, 12.5, c21.ink, 'start', '700'))
    p.push(stat2ATxt(60, y + 44, work, 12, c21.tealInk, 'start', '600'))
    p.push(stat2AArrow(528, y + 28, 576, y + 28, c21.orange, 2.4))
    p.push(stat2ABar(584, y + 8, 88, 40, c21.panel2, c21.orange, 2))
    p.push(stat2ATxt(628, y + 33, '30.75', 14, c21.orange, 'middle', '700'))
  }
  rail(52, 'direct method', 'Σfx = 1230,  mean = 1230 ÷ 40')
  rail(138, 'assumed-mean method, A = 25', 'Σfd = 230,  mean = 25 + 230 ÷ 40')
  rail(224, 'step-deviation method, h = 10', 'Σfu = 23,  mean = 25 + (23 ÷ 40) × 10')
  p.push(stat2ATxt(340, 308, 'every road lands on the same number — the crafts differ in labour, never in result', 12, c21.teal, 'middle', '600'))
  return stat2ASvg(W, H, 'Three-methods ladder for grouped dataset D2: the direct, assumed-mean and step-deviation rails each ending in an arrow at the same mean 30.75', p)
}

/* ------------------------------------------------------------------ */
/* F3 — the weighted-vs-simple contrast bars (D3): bar widths are the  */
/* credits, the 4-credit 78 bar is shaded, the two means as lines      */
/* ------------------------------------------------------------------ */
const stat2AWeightedFig = (): string => {
  const W = 680, H = 372
  const Y = (g: number): number => 320 - (g - 70) * 12 // 85 -> 140, 78 -> 204, 92 -> 36
  const p: string[] = []
  p.push(stat2ATxt(340, 26, 'the weighted mean: credits are the levers', 13, c21.ink, 'middle', '700'))
  // reference mean lines (drawn first, bars render translucently over them)
  p.push(stat2ALine(50, Y(85), 560, Y(85), c21.tealInk, 1.8, '7 5'))
  p.push(stat2ALine(50, Y(84.3), 560, Y(84.3), c21.orange, 1.8, '2 5'))
  p.push(stat2ATxt(566, Y(85) - 4, 'simple 85', 12, c21.tealInk, 'start', '700'))
  p.push(stat2ATxt(566, Y(84.3) + 22, 'weighted 84.3', 12, c21.orange, 'start', '700'))
  // axis + three grade bars, width proportional to credits (3, 4, 3)
  p.push(stat2ALine(50, 320, 460, 320, c21.green, 2.5))
  p.push(stat2ABar(70, Y(85), 84, 320 - Y(85), c21.teal, c21.tealInk, 1.8, 0.75))
  p.push(stat2ATxt(112, Y(85) + 24, '85', 13, c21.white, 'middle', '700'))
  p.push(stat2ABar(186, Y(78), 112, 320 - Y(78), c21.panel2, c21.orange, 2.2))
  p.push(stat2ATxt(242, Y(78) + 24, '78', 13, c21.orange, 'middle', '700'))
  p.push(stat2ABar(330, Y(92), 84, 320 - Y(92), c21.teal, c21.tealInk, 1.8, 0.75))
  p.push(stat2ATxt(372, Y(92) + 24, '92', 13, c21.white, 'middle', '700'))
  p.push(stat2ATxt(112, 342, '3 credits', 11.5, c21.ink, 'middle', '600'))
  p.push(stat2ATxt(242, 342, '4 credits', 11.5, c21.orange, 'middle', '700'))
  p.push(stat2ATxt(372, 342, '3 credits', 11.5, c21.ink, 'middle', '600'))
  p.push(stat2ATxt(340, 364, 'the shaded 4-credit 78 drags the weighted mean 0.7 below the simple 85', 12, c21.teal, 'middle', '600'))
  return stat2ASvg(W, H, 'Weighted versus simple mean for dataset D3: three grade bars 85, 78 and 92 with widths equal to their credits, the 4-credit 78 shaded, dashed lines at the simple mean 85 and the weighted mean 84.3', p)
}

/* ------------------------------------------------------------------ */
/* F4 — the outlier-pull strip: [4, 6, 8, 7, 10] has mean 7; the       */
/* orange 20 replacing the 10 drags the green mean-marker to 9         */
/* ------------------------------------------------------------------ */
const stat2AOutlierFig = (): string => {
  const W = 740, H = 270
  const X = (v: number): number => 60 + 28 * (v - 2) // v = 2 .. 22
  const p: string[] = []
  p.push(stat2ATxt(370, 26, 'the outlier pull: one 20 drags the mean from 7 to 9', 13, c21.ink, 'middle', '700'))
  p.push(stat2ALine(50, 150, 640, 150, c21.green, 2.5))
  p.push(stat2ATxt(60, 172, '2', 11.5, c21.teal, 'middle', '600'))
  p.push(stat2ATxt(620, 172, '22', 11.5, c21.teal, 'middle', '600'))
  // the five original values
  for (const v of [4, 6, 7, 8, 10]) {
    p.push(stat2ADot(X(v), 134, c21.tealInk, 6))
    p.push(stat2ATxt(X(v), 112, String(v), 12.5, c21.ink, 'middle', '700'))
  }
  // the intruder
  p.push(stat2ALine(X(20), 141, X(20), 150, c21.orange, 1.6, '3 3'))
  p.push(stat2ADot(X(20), 134, c21.orange, 7))
  p.push(stat2ATxt(X(20), 112, '20', 12.5, c21.orange, 'middle', '700'))
  // the mean markers, old and new, with the pull arrow
  p.push(stat2ARing(200, 186, c21.green, 11))
  p.push(stat2AArrow(213, 186, 243, 186, c21.orange, 2.6))
  p.push(stat2ARing(256, 186, c21.orange, 11))
  p.push(stat2ATxt(200, 216, 'mean 7', 12.5, c21.green, 'middle', '700'))
  p.push(stat2ATxt(256, 244, 'mean 9', 12.5, c21.orange, 'middle', '700'))
  p.push(stat2ATxt(470, 216, 'the ten-sum grows 35 → 45, so the mean moves (20 − 10) ÷ 5 = 2', 12, c21.teal, 'middle', '600'))
  return stat2ASvg(W, H, 'Outlier pull strip: five values 4, 6, 7, 8, 10 with mean 7; replacing the 10 by an orange 20 drags the mean marker along the line from 7 to 9', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S1 (Ex6) — the u ladder: d column ÷ h = 10          */
/* ------------------------------------------------------------------ */
const stat2AULadderFig = (): string => {
  const W = 640, H = 210
  const p: string[] = []
  p.push(stat2ATxt(320, 24, 'the u ladder: divide every d by h = 10', 12.5, c21.ink, 'middle', '700'))
  p.push(stat2ATxt(40, 86, 'd', 13, c21.ink, 'middle', '700'))
  p.push(stat2ATxt(40, 148, 'u', 13, c21.orange, 'middle', '700'))
  const dvals = ['−20', '−10', '0', '10', '20', '30']
  const uvals = ['−2', '−1', '0', '1', '2', '3']
  for (let i = 0; i < 6; i++) {
    const x = 70 + 88 * i
    p.push(stat2ABar(x, 62, 76, 36, c21.panel, c21.green, 1.6))
    p.push(stat2ATxt(x + 38, 86, dvals[i]!, 12.5, c21.ink, 'middle', '600'))
    p.push(stat2AArrow(x + 38, 102, x + 38, 120, c21.amber, 1.8))
    p.push(stat2ABar(x, 124, 76, 36, c21.panel2, c21.orange, 1.6))
    p.push(stat2ATxt(x + 38, 148, uvals[i]!, 12.5, c21.orange, 'middle', '700'))
  }
  p.push(stat2ATxt(320, 190, 'f = 4, 6, 10, 8, 7, 5, so Σfu = −8 − 6 + 0 + 8 + 14 + 15 = 23', 12, c21.tealInk, 'middle', '600'))
  return stat2ASvg(W, H, 'The u ladder for exercise 6: the d column minus 20 to 30 divided by h 10 gives the u column minus 2 to 3, with the frequencies and sum of fu equal to 23', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S2 (Ex7) — the weighted-contrast bars               */
/* ------------------------------------------------------------------ */
const stat2AWeightMiniFig = (): string => {
  const W = 560, H = 240
  const Y = (g: number): number => 190 - (g - 60) * 6 // 72 -> 118, 86 -> 34
  const p: string[] = []
  p.push(stat2ATxt(280, 24, 'the weighted verdict: 0.3 and 0.7 are the levers', 12.5, c21.ink, 'middle', '700'))
  p.push(stat2ALine(40, Y(79), 430, Y(79), c21.tealInk, 1.6, '6 4'))
  p.push(stat2ALine(40, Y(81.8), 430, Y(81.8), c21.orange, 1.8, '2 4'))
  p.push(stat2ATxt(438, Y(79) + 16, 'simple 79', 12, c21.tealInk, 'start', '600'))
  p.push(stat2ATxt(438, Y(81.8) - 6, 'mean 81.8', 12, c21.orange, 'start', '700'))
  p.push(stat2ALine(40, 190, 460, 190, c21.green, 2.2))
  p.push(stat2ABar(90, Y(72), 84, 190 - Y(72), c21.teal, c21.tealInk, 1.6, 0.75))
  p.push(stat2ATxt(132, Y(72) + 22, '72', 12.5, c21.white, 'middle', '700'))
  p.push(stat2ABar(240, Y(86), 196, 190 - Y(86), c21.panel2, c21.orange, 2))
  p.push(stat2ATxt(338, Y(86) + 22, '86', 12.5, c21.orange, 'middle', '700'))
  p.push(stat2ATxt(132, 208, 'weight 0.3', 11.5, c21.ink, 'middle', '600'))
  p.push(stat2ATxt(338, 208, 'weight 0.7', 11.5, c21.orange, 'middle', '700'))
  p.push(stat2ATxt(280, 232, '0.3 × 72 + 0.7 × 86 = 21.6 + 60.2 = 81.8', 11.5, c21.tealInk, 'middle', '600'))
  return stat2ASvg(W, H, 'Weighted contrast bars for exercise 7: bar 72 carrying weight 0.3 and bar 86 carrying weight 0.7, with dashed lines at the simple 79 and the weighted 81.8', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S3 (Ex8) — the balance fragment: the arms cancel    */
/* ------------------------------------------------------------------ */
const stat2ABalanceFig = (): string => {
  const W = 620, H = 200
  const p: string[] = []
  p.push(stat2ATxt(310, 24, 'the missing deviation: the arms must cancel', 12.5, c21.ink, 'middle', '700'))
  p.push(stat2ALine(60, 100, 560, 100, c21.green, 2.5))
  p.push(`<polygon points="310,102 296,126 324,126" fill="${c21.amber}" stroke="${c21.orange}" stroke-width="1.6"/>`)
  const arms: Array<[number, string, string]> = [
    [130, '−4', c21.tealInk], [210, '−1', c21.tealInk], [290, 'x = ?', c21.orange], [410, '2', c21.tealInk], [470, '6', c21.tealInk],
  ]
  for (const [x, lab, col] of arms) {
    p.push(stat2ADot(x, 88, col === c21.orange ? c21.orange : c21.tealInk, 6))
    p.push(stat2ATxt(x, 66, lab, 12.5, col, 'middle', '700'))
  }
  p.push(stat2ATxt(170, 152, 'left so far: −5', 12, c21.tealInk, 'middle', '600'))
  p.push(stat2ATxt(440, 152, 'right: +8', 12, c21.tealInk, 'middle', '600'))
  p.push(stat2ATxt(310, 182, '−5 + 8 + x = 0, so x = −3', 12.5, c21.orange, 'middle', '700'))
  return stat2ASvg(W, H, 'Balance fragment for exercise 8: known deviations minus 4, minus 1, 2 and 6 on a beam with one missing arm x; the arms cancel only when x equals minus 3', p)
}

/* ================================================================== */
/* LESSON 2.1 — The Mean, Ungrouped and Grouped                         */
/* ================================================================== */
export const lessonStat201: Lesson = {
  id: 'stat-the-mean-ungrouped-and-grouped',
  number: '2.1',
  title: 'The Mean, Ungrouped and Grouped',
  concepts: [
    'arithmetic mean',
    'the deviation identity',
    'assumed mean',
    'step deviation',
    'class mark',
    'grouped frequency table',
    'weighted mean',
    'open-ended class',
  ],
  objectives: [
    'Compute the arithmetic mean of an ungrouped dataset, state it formally, and verify the deviation identity $\\sum (x - \\bar{x}) = 0$ on the data',
    'Derive and apply the assumed-mean craft $\\bar{x} = A + \\frac{\\sum d}{n}$ and its scaled form, the step-deviation method $\\bar{x} = A + h \\cdot \\frac{\\sum fu}{n}$',
    'Build a grouped frequency table with class marks and compute the mean of grouped data by all three methods, checking that they agree',
    'Compute a weighted mean $\\bar{x}_w = \\frac{\\sum wx}{\\sum w}$ and tell honest weights (credits, probabilities, group sizes) from fraudulent ones',
    'Diagnose the failure modes of the mean: outlier pull, open-ended classes, and the nonsense of averaging nominal codes',
  ],
  prerequisites: ['stat-populations-samples-data-types', 'fm-mean-median-and-mode'],
  sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Shape to Centre: Pricing the Data' },
    {
      kind: 'para',
      text: 'Chapter 1 taught data to speak its shape: Lesson 1.1 sorted the vocabulary of populations, samples and variables, Lesson 1.2 folded forty raw heights into a frequency distribution and drew its histogram, polygon and ogive, and Lesson 1.3 trained the eye to read skew, peaks and gaps off the curves. Shape, however, is only the first half of the story. Sooner or later every serious question about a dataset collapses to a single number: How long does this student really study? What is the typical mark of this class? Which course record is better, and by how much? This chapter prices the centre of the distribution, and this lesson builds its principal instrument, the arithmetic mean.',
    },
    {
      kind: 'para',
      text: 'The mean is not a stranger. Foundation Mathematics 10.4 defined it as the value obtained by dividing the sum of the observations by their number, and used it on small censuses; that first definition remains exactly correct and is recalled, not re-taught. What is new here is the upgrade. The mean now becomes a computed instrument with three working crafts — the direct method, the assumed-mean method and the step-deviation method — each engineered to reduce the arithmetic labour of the last, and each verified to land on the same number. It also becomes an instrument with honest failure modes: a single outlier can drag it, an open-ended class table can make it undefinable without an assumption, and feeding it nominal codes produces a number that means nothing. An instrument worth trusting is an instrument whose limits are written down.',
    },
    {
      kind: 'para',
      text: 'Three datasets run through the whole lesson like threads through a loom. D1 is the weekly study hours of ten students — ten small whole numbers on which every craft can be watched in full. D2 is the marks of 40 students already folded into a grouped frequency table, the standard examination habitat of the mean. D3 is a credit-weighted grade record, three courses of unequal weight, where the mean of the raw values and the honest mean of the record disagree — 84.3 against 85 — and the disagreement is the whole point. Every number printed in this lesson is computed, re-computed and cross-checked; the exercises then turn the same crafts loose on fifteen questions graded L1 to L6.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the mean deserves three crafts',
      text: 'The mean of ten two-digit numbers is a fifteen-second sum. The mean of forty class marks is a different labour: multiply each mark by its frequency, add the products, divide. The assumed-mean and step-deviation crafts exist because the multiplications can be made smaller — not because the answer changes. In an examination the saving is real marks; in practice it is the habit of checking that three roads, walked honestly, arrive at one destination.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the mean, ungrouped, formally                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Mean of Ungrouped Data, Formally' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The arithmetic mean',
      text: 'A dataset of $n$ observations $x_1, x_2, \\ldots, x_n$ is said to have arithmetic mean $\\bar{x}$ equal to the sum of the observations divided by their number. Thus, in symbols, $\\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n} = \\frac{x_1 + x_2 + \\cdots + x_n}{n}$. The mean is defined only for data in which addition is meaningful — numerical data, ordinal scores, never bare names.',
    },
    {
      kind: 'para',
      text: 'Compute the mean of D1 and watch the definition work. The weekly study hours of the ten students, in the order they were collected, are 3, 5, 7, 4, 6, 2, 9, 8, 5 and 11. The sum runs $3 + 5 + 7 + 4 + 6 + 2 + 9 + 8 + 5 + 11 = 60$, the count is $n = 10$, and the mean is $\\bar{x} = \\frac{60}{10} = 6$ hours — a whole number, by the kindness of the data rather than by law. Nothing in the definition guarantees a whole answer; means may be fractional, and Exercise 2 will produce 5.5 from the first ten natural numbers without embarrassment. The mean need not even be one of the observations: no student studies exactly 6 hours in this list, yet 6 hours is the honest centre of the list.',
    },
    {
      kind: 'para',
      text: 'OpenStax gives the mean a physical picture that is worth more than its brevity suggests: the mean is the balance point of the data. Place the ten observations as equal weights on a number line, and the line tilts until it rests on a knife-edge support at $\\bar{x}$. Values below the mean pull down on their side with force proportional to how far they sit below it; values above pull up likewise; the support settles exactly where the pulls cancel. Figure F1 draws this see-saw for D1: the beam pivots at 6, each value hangs at its position, and the arm of each value — its signed distance from the pivot — is printed beneath it. The arms on the left, $-3, -1, -2, -4$ and $-1$, sum to $-11$; the arms on the right, $1, 3, 2$ and $5$, sum to $+11$; the beam balances. That cancellation is not luck. It is a theorem, and it is proved in the next section.',
    },
    { kind: 'figure', caption: 'Figure F1 — the see-saw balance of D1. Each of the ten values rides the beam at its own position; the pivot settles at the mean 6, where the signed deviation arms (−3, −1, 1, −2, 0, −4, 3, 2, −1, 5) cancel exactly. The two 5s stack at the same point, as do their arms.', svg: stat2ASeesawFig() },
    {
      kind: 'para',
      text: 'One more piece of grammar, carried over from Lesson 1.1 and now load-bearing: the mean of a sample is a statistic, written $\\bar{x}$ (x-bar), while the mean of a whole population is a parameter, written $\\mu$ (mu). The ten students are a sample of their school, so 6 is $\\bar{x}$; if the school register itself were summed and divided, the result would be $\\mu$. The crafts of this lesson apply to both; the notation keeps the epistemology honest — a statistic estimates a parameter, and the estimate carries sampling error. Nothing in this lesson estimates that error; it belongs to probability, a later book.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the deviation identity                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Deviation Identity: the Defining Property of the Centre' },
    {
      kind: 'para',
      text: 'Subtract the mean from every observation. The results, $x_i - \\bar{x}$, are called the deviations of the observations, and they are the raw material of almost everything statistics does later — variance, standard deviation, least squares all begin here. For D1 the deviations are $3 - 6 = -3$, then $-1, 1, -2, 0, -4, 3, 2, -1$ and $11 - 6 = 5$: ten signed numbers, four of them negative, five positive, one zero. Their sum is $-3 - 1 + 1 - 2 + 0 - 4 + 3 + 2 - 1 + 5 = 0$. The see-saw balances because the arms cancel — and the theorem says the arms must cancel, for the mean and for the mean alone.',
    },
    {
      kind: 'derivation',
      title: 'The deviation identity: the sum of the deviations from the mean is zero',
      statement: 'For any dataset $x_1, x_2, \\ldots, x_n$ with mean $\\bar{x}$, prove that $\\sum_{i=1}^{n} (x_i - \\bar{x}) = 0$.',
      steps: [
        {
          label: 'Write the sum and split it',
          formula: '\\sum_{i=1}^{n} (x_i - \\bar{x}) = \\sum_{i=1}^{n} x_i - \\sum_{i=1}^{n} \\bar{x}',
          explanation: 'The sum of a difference is the difference of the sums — add the observations, add the constant separately.',
        },
        {
          label: 'Add the constant n times',
          formula: '\\sum_{i=1}^{n} \\bar{x} = n\\bar{x} = n \\cdot \\frac{\\sum x_i}{n} = \\sum x_i',
          explanation: 'The same number added $n$ times is $n$ times the number, and the definition $\\bar{x} = \\frac{\\sum x_i}{n}$ makes $n\\bar{x}$ exactly the total sum.',
        },
        {
          label: 'Subtract',
          formula: '\\sum_{i=1}^{n} (x_i - \\bar{x}) = \\sum x_i - \\sum x_i = 0',
          explanation: 'The two terms are identical, so the sum of deviations is zero — for every dataset whatever, without exception.',
        },
        {
          label: 'Uniqueness — the converse',
          formula: 'c = \\bar{x} \\iff \\sum (x_i - c) = 0',
          explanation: 'If some constant $c$ has cancelling deviations, then $\\sum x_i - nc = 0$, so $c = \\frac{\\sum x_i}{n} = \\bar{x}$. No other point balances the data.',
        },
      ],
      result: 'The mean is the unique point with $\\sum (x_i - \\bar{x}) = 0$: every dataset balances at its mean and nowhere else. This is the defining property of the centre.',
    },
    {
      kind: 'para',
      text: 'Sort the deviations of D1 and the identity can be witnessed by eye: the multiset $-4, -3, -2, -1, -1, 0, 1, 2, 3, 5$ pairs its negatives against its positives, $-11$ against $+11$. The identity is also a working tool. Exercise 8 hands you four deviations from an unknown mean, $-4, -1, 2, 6$ and $x$, and asks for $x$: the sum must be $0$, so $x = -3$, and no division is needed anywhere. The grouped version holds too — for a frequency table, $\\sum f(x - \\bar{x}) = 0$ — and the engine of this lesson verifies it on D2 against the mean 30.75 to nine decimal places.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The mean is the unique balance point',
      text: 'Many numbers claim to represent a dataset: the median claims typicality of position, the mode claims peak frequency. Only the mean balances the data — the sum of deviations below it equals the sum of deviations above it, exactly, always. This is why the mean is the centre used by variance and standard deviation, and why a single extreme value, which contributes a full arm of its own, drags the mean so efficiently. The property is a definition of centrality, not an accident of arithmetic.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the assumed-mean craft                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Assumed-Mean Craft' },
    {
      kind: 'para',
      text: 'Now a piece of computational engineering in the pure Cengage spirit. To find the mean of D1 directly, ten two-digit numbers must be summed; the arithmetic is small only because D1 is small. The craft asks: may the arithmetic be anchored anywhere convenient? Yes. Pick any constant $A$ — the assumed mean — and write every observation as $x = A + d$, that is, measure each observation not from zero but from $A$. The deviations from $A$ are smaller numbers, and the algebra below shows the true mean is recovered from them by one short correction.',
    },
    {
      kind: 'derivation',
      title: 'The assumed-mean formula: from x = A + d to x-bar = A + sum(d)/n',
      statement: 'Observations $x_1, \\ldots, x_n$ are re-measured from an arbitrary constant $A$ as $d_i = x_i - A$. Show that $\\bar{x} = A + \\frac{\\sum d_i}{n}$.',
      steps: [
        {
          label: 'Sum the re-measured data',
          formula: '\\sum x_i = \\sum (A + d_i) = nA + \\sum d_i',
          explanation: 'Each observation contributes the anchor $A$ plus its small offset $d_i$; summing gives $n$ copies of $A$ and the sum of the offsets.',
        },
        {
          label: 'Divide by n',
          formula: '\\bar{x} = \\frac{\\sum x_i}{n} = \\frac{nA + \\sum d_i}{n} = A + \\frac{\\sum d_i}{n}',
          explanation: 'The mean of the shifted data is the anchor corrected by the mean of the offsets.',
        },
        {
          label: 'Read the labour claim',
          formula: '\\bar{x} - A = \\frac{\\sum d_i}{n}',
          explanation: 'Only the correction term needs the data; the anchor was free. Choosing $A$ near the expected mean keeps the offsets small and the division easy.',
        },
      ],
      result: 'For any anchor $A$, $\\bar{x} = A + \\frac{\\sum d}{n}$ — the mean is the assumed mean plus the average deviation from the assumption.',
    },
    {
      kind: 'para',
      text: 'Witness the craft on D1 with the anchor $A = 5$. The offsets are $3-5 = -2$, then $0, 2, -1, 1, -3, 4, 3, 0$ and $6$, and their sum is $\\sum d = 10$. The formula returns $\\bar{x} = A + \\frac{\\sum d}{n} = 5 + \\frac{10}{10} = 5 + 1 = 6$ — the same 6 the direct method produced, at a fraction of the addition. The identity of Section 3 is the special case $A = \\bar{x}$: anchor exactly at the mean and the correction term vanishes.',
    },
    {
      kind: 'para',
      text: 'On the grouped data D2 the saving becomes dramatic, which is why the craft matters for examinations. Anchor D2 at $A = 25$, the mark of the third class: the class marks $5, 15, 25, 35, 45, 55$ become offsets $-20, -10, 0, 10, 20, 30$. Multiplying by the frequencies and adding, $\\sum(fd) = 4(-20) + 6(-10) + 10(0) + 8(10) + 7(20) + 5(30) = -80 - 60 + 0 + 80 + 140 + 150 = 230$, and $\\bar{x} = 25 + \\frac{230}{40} = 25 + 5.75 = 30.75$. The direct method must add the products $20 + 90 + 250 + 280 + 315 + 275$ to reach 1230 — the same mean, but the numbers handled peaked at 315 instead of 150, and the final division is uglier. The next section pushes the craft one step further and makes even the offsets small.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the grouped-data table                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Grouped-Data Table and the Direct Method' },
    {
      kind: 'para',
      text: 'Ungrouped data arrive as a list; examination data usually arrive already folded. D2 records the marks of 40 students in six classes of width 10: from 0 to 10 there are 4 students, from 10 to 20 there are 6, from 20 to 30 there are 10, from 30 to 40 there are 8, from 40 to 50 there are 7, and from 50 to 60 there are 5. The raw marks are gone — the table is all we have — so the mean must be computed from the table. The machinery, from Lesson 1.2: each class is represented by its class mark (also called midpoint) $x$, the average of the two class limits, and every student in the class is treated as standing exactly at that mark. The assumption costs a little accuracy — Lesson 1.2 measured the gap on the heights data — but it is the price of working from the table, and every method in this lesson pays it identically.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Grouped frequency table, class interval and class mark',
      text: 'A GROUPED FREQUENCY TABLE lists the class intervals of a continuous dataset together with the frequency of each — the number of observations falling in it. The CLASS INTERVAL is a stated range such as 20–30 with limits 20 and 30 and width $h = 10$. The CLASS MARK is the midpoint of the interval: for 20–30 it is $\\frac{20 + 30}{2} = 25$. Thus, in symbols, the class mark of limits $L$ and $U$ is $x = \\frac{L + U}{2}$, and the mean of grouped data is computed from the marks, not the limits.',
    },
    {
      kind: 'table',
      caption: 'The D2 table in full: classes, frequencies, class marks, and the working columns for all three methods (d = x − 25, u = d ÷ 10). The direct mean is 1230 ÷ 40 = 30.75 and each column sums to its receipt at the foot.',
      head: ['Class interval', 'Class mark x', 'Frequency f', 'f · x (direct)', 'd = x − 25', 'f · d (assumed)', 'u = d ÷ 10', 'f · u (step)'],
      rows: [
        ['0 – 10', '5', '4', '20', '−20', '−80', '−2', '−8'],
        ['10 – 20', '15', '6', '90', '−10', '−60', '−1', '−6'],
        ['20 – 30', '25', '10', '250', '0', '0', '0', '0'],
        ['30 – 40', '35', '8', '280', '10', '80', '1', '8'],
        ['40 – 50', '45', '7', '315', '20', '140', '2', '14'],
        ['50 – 60', '55', '5', '275', '30', '150', '3', '15'],
        ['Total', '', 'n = 40', 'Σfx = 1230', '', 'Σfd = 230', '', 'Σfu = 23'],
      ],
    },
    {
      kind: 'para',
      text: 'The DIRECT METHOD reads the third working column. Each class contributes $f$ students at mark $x$, hence the product $fx$; the products add to $\\sum fx = 1230$, and the mean is $\\bar{x} = \\frac{\\sum fx}{\\sum f} = \\frac{1230}{40} = 30.75$ marks. Check the table against two receipts before trusting any column of it: the frequencies must sum to $n$, here $4 + 6 + 10 + 8 + 7 + 5 = 40$ exactly, and the products column must be rebuilt from the marks column, never copied from memory. A table whose $\\sum f$ misses 40 is a table with a lost or duplicated student, and every downstream number inherits the error.',
    },
    {
      kind: 'para',
      text: 'Figure F2 lays the three methods side by side as a ladder of rails: the direct rail carrying $\\sum fx = 1230$ and the division $1230 \\div 40$; the assumed-mean rail carrying $\\sum fd = 230$ and the correction $25 + \\frac{230}{40}$; the step-deviation rail carrying $\\sum fu = 23$ and the correction $25 + \\frac{23}{40} \\times 10$. All three arrows land on the same badge, 30.75. The rails differ in labour, never in result — and the next two sections derive the second and third rails from the first.',
    },
    { kind: 'figure', caption: 'Figure F2 — the three-methods ladder of D2. Each rail is one craft: direct (Σfx = 1230 ÷ 40), assumed mean at A = 25 (25 + 230 ÷ 40), and step deviation with h = 10 (25 + (23 ÷ 40) × 10). All three arrows terminate at the same mean, 30.75.', svg: stat2ALadderFig() },
    {
      kind: 'para',
      text: 'The grouped deviation identity closes the audit trail. With the mean at 30.75, the column $x - \\bar{x}$ reads $-25.75, -15.75, -5.75, 4.25, 14.25, 24.25$; weighting by the frequencies and adding gives 0 to nine decimal places. The see-saw of Figure F1 stands on the grouped table too: 40 students balance on a pivot at 30.75 exactly as ten students balanced at 6.',
    },
    /* -------------------------------------------------------------- */
    /* 6. the step-deviation method                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Step-Deviation Method: Scaling the Craft' },
    {
      kind: 'para',
      text: 'The assumed-mean craft left one labour untouched: the offsets $d$ still had to be multiplied by the frequencies — the products reached 150, and on wide tables they reach thousands. When the class intervals are EQUAL, and only then, a second scaling is legal. Define the STEP DEVIATION of a class mark by $u = \\frac{x - A}{h}$, where $h$ is the common class width. Dividing by $h$ shrinks the offsets again — on D2 with $A = 25$ and $h = 10$ the $d$ column $-20, -10, 0, 10, 20, 30$ becomes the $u$ column $-2, -1, 0, 1, 2, 3$ — and the products $fu$ peak at 15. The formula arrives by re-scaling the assumed-mean result.',
    },
    {
      kind: 'equation',
      latex: 'u = \\frac{x - A}{h} \\quad \\Longrightarrow \\quad \\bar{x} = A + h \\cdot \\frac{\\sum fu}{n} \\tag{1}',
      note: 'The step-deviation formula: the mean is the assumed mean corrected by the scaled average, scaled back by h. Here h = 10, Σfu = 23, n = 40, so the mean is 25 + (23 ÷ 40) × 10 = 30.75.',
    },
    {
      kind: 'para',
      text: 'Run the column on D2: $\\sum fu = 4(-2) + 6(-1) + 10(0) + 8(1) + 7(2) + 5(3) = -8 - 6 + 0 + 8 + 14 + 15 = 23$, and $\\bar{x} = 25 + \\frac{23}{40} \\times 10 = 25 + 5.75 = 30.75$. Three methods, one answer. Exercise 6 rebuilds this exact computation, and its solution figure draws the $u$ ladder — the $d$ row dividing by 10 into the $u$ row — as a strip of paired boxes.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The step method needs equal class widths',
      text: 'The division by $h$ is legal only when every class has the same width. On a table mixing widths 10 and 20, a single $h$ mis-scales some classes and the formula returns a wrong mean — silently, with no error message. If the widths differ, fall back to the assumed-mean method, which never needed $h$. And when the examiner offers a choice of method, remember: all three return the same number, so the choice is about speed and safety, never about the answer.',
    },
    {
      kind: 'para',
      text: 'Why does the craft survive at all in an age of calculators? Two reasons, one practical and one pedagogical. Practically, examinations still time their questions, and the step method is the fastest: on D2 it multiplies frequencies by single digits, sums to 23, and finishes. Pedagogically, the three methods are the same algebra seen at three magnifications, and walking all three — as the Illustrations below do — is the cheapest possible check on your own arithmetic. The engine of this lesson verifies all three to a tolerance of one billionth before any prose was written.',
    },
    /* -------------------------------------------------------------- */
    /* 7. the weighted mean                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Weighted Mean: When Values Do Not Weigh the Same' },
    {
      kind: 'para',
      text: 'The ordinary mean treats every observation as one equal unit. Real records often disagree: a 4-credit course should count for more of a grade record than a 3-credit one; a group of 30 students should pull a combined average harder than a group of 20. The instrument for such records is the weighted mean. A set of observations $x_1, \\ldots, x_n$ with associated positive weights $w_1, \\ldots, w_n$ is said to have weighted mean $\\bar{x}_w = \\frac{\\sum wx}{\\sum w}$ — the sum of each value multiplied by its weight, divided by the sum of the weights. Setting every weight equal recovers the ordinary mean, which is therefore the special case, not the rule.',
    },
    {
      kind: 'para',
      text: 'Compute D3 and watch the honest mean diverge from the naive one. A student carries three courses: Analytics, 85 marks at 3 credits; Statistics, 78 marks at 4 credits; Modelling, 92 marks at 3 credits. The weighted products are $3 \\times 85 = 255$, $4 \\times 78 = 312$ and $3 \\times 92 = 276$, summing to $\\sum wx = 843$ on a credit total of $\\sum w = 10$, so $\\bar{x}_w = \\frac{843}{10} = 84.3$. The simple mean of the three marks is $\\frac{85 + 78 + 92}{3} = 85$ — seven tenths higher. The discrepancy is not noise: the 78 carries the largest weight, so the record honestly sits nearer 78 than the simple mean admits. Figure F3 draws the contrast: three bars whose widths are their credits, the wide 4-credit 78 shaded, and the two dashed lines at 85 and 84.3 showing exactly where each mean falls.',
    },
    { kind: 'figure', caption: 'Figure F3 — the weighted-vs-simple contrast for D3. Bar widths are the credits (3, 4, 3); the shaded 4-credit 78 is the heaviest single term of Σwx. The dashed teal line marks the simple mean 85; the dashed orange line marks the honest weighted mean 84.3.', svg: stat2AWeightedFig() },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Honest weights and fraudulent weights',
      text: 'A weight is honest when it records how much of the total each value genuinely represents: course credits, probabilities in an expectation, group sizes when combining class averages. A weight is fraudulent when it is chosen to move the answer — inflating a favourable component, deflating an unfavourable one — or when it double-counts, as when a combined mean uses the simple average of class means instead of weighting by class sizes. Exercise 13 re-reads D3 as a combined-means problem and Exercise 15 meets the oldest fraud of all: averaging nominal codes.',
    },
    {
      kind: 'para',
      text: 'One special case deserves its own line because examinations love it: weights that sum to 1. If $w_1 + w_2 + \\cdots + w_n = 1$, the formula collapses to $\\bar{x}_w = \\sum wx$, a bare weighted sum — the form used by grade calculators that count a final at 30% and coursework at 70%. Exercise 7 computes exactly such a case: $0.3 \\times 72 + 0.7 \\times 86 = 21.6 + 60.2 = 81.8$, and the solution figure draws the two bars with their weights as widths.',
    },
    /* -------------------------------------------------------------- */
    /* 8. failure modes                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Failure Modes, Honestly' },
    {
      kind: 'para',
      text: 'First failure: the outlier pull. Because every deviation contributes a full arm, one extreme value moves the mean with a force proportional to its distance. Take five marks $4, 6, 8, 7, 10$: the sum is 35 and the mean is 7. Replace the 10 with 20 and the sum becomes 45, so the mean jumps to 9 — a movement of $+2$, which is exactly the extra arm $(20 - 10)$ shared out over $n = 5$. Figure F4 draws the strip: five teal dots with the mean marker resting at 7, then the orange 20 lands at the far right and the marker is dragged to 9. No other value moved, yet the centre moved by a quarter of the intrusion\u2019s excess. This is the mean\u2019s documented sensitivity; the median, Lesson 2.2\u2019s instrument, is built to resist it, and choosing between them is the business of that lesson.',
    },
    { kind: 'figure', caption: 'Figure F4 — the outlier-pull strip. The original marks 4, 6, 7, 8, 10 balance at mean 7; replacing the 10 with the orange 20 moves the sum from 35 to 45 and drags the mean marker from 7 to 9 along the line.', svg: stat2AOutlierFig() },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Open-ended classes have no midpoint',
      text: 'A table with classes “below 20” and “above 60” cannot be averaged by the standard machinery: an open-ended class has no pair of limits, hence no class mark, hence no product $fx$. Any mean computed from such a table silently assumes midpoints for the open ends, and the assumed value moves the answer by $\\frac{f \\cdot \\Delta}{n}$, where $f$ is the frequency of the shifted class and $\\Delta$ the shift of its assumed midpoint. Exercise 14 quantifies this: moving one “above 60” midpoint from 65 to 70 with $f = 3$ and $n = 12$ moves the mean by exactly $\\frac{3 \\times 5}{12} = 1.25$.',
    },
    {
      kind: 'para',
      text: 'Second failure: nominal codes. Code the colours of five cars as 1 to 4 in some order and the codes have a mean — Lesson 1.1 already flagged this fraud — but the mean is an artifact of the coding order, not a fact about the cars. The identity itself convicts the practice: the deviations from that mean cancel, so the arithmetic runs flawlessly, and the result remains meaningless. The mean demands data on which addition is meaningful; on names, it is a number wearing a suit it did not earn.',
    },
    /* -------------------------------------------------------------- */
    /* 9. worked illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Find the mean of the ten weekly study hours 3, 5, 7, 4, 6, 2, 9, 8, 5, 11 by the direct method, then verify by the assumed-mean method with A = 5 and by the deviation identity.',
      steps: [
        'Direct method: add the observations in order.',
        'Now, $3 + 5 + 7 + 4 + 6 = 25$ and $2 + 9 + 8 + 5 + 11 = 35$.',
        'So, $\\sum x = 25 + 35 = 60$ with $n = 10$.',
        'Hence $\\bar{x} = \\frac{60}{10} = 6$ hours by the direct method.',
        'Check (assumed mean): take $A = 5$; the offsets $-2, 0, 2, -1, 1, -3, 4, 3, 0, 6$ sum to $\\sum d = 10$.',
        'Hence $\\bar{x} = A + \\frac{\\sum d}{n} = 5 + \\frac{10}{10} = 6$ — the same mean.',
        'Check (identity): the deviations from 6 are $-3, -1, 1, -2, 0, -4, 3, 2, -1, 5$ and sum to $0$.',
        'Hence the balance point is confirmed: the mean is 6.',
      ],
      answer: 'Mean = 6 hours, verified by all three routes (direct, assumed mean, identity).',
    },
    {
      kind: 'example',
      title: 'The marks of 40 students are grouped as 0–10 (4), 10–20 (6), 20–30 (10), 30–40 (8), 40–50 (7), 50–60 (5). Find the mean by the direct method, the assumed-mean method (A = 25) and the step-deviation method (h = 10).',
      steps: [
        'Build the table: class marks $5, 15, 25, 35, 45, 55$ against frequencies $4, 6, 10, 8, 7, 5$, and check $\\sum f = 40$.',
        'Direct: the products $fx$ are $20, 90, 250, 280, 315, 275$, so $\\sum fx = 1230$.',
        'Hence $\\bar{x} = \\frac{1230}{40} = 30.75$ by the direct method.',
        'Assumed mean: with $A = 25$ the $d$ column is $-20, -10, 0, 10, 20, 30$ and $\\sum fd = -80 - 60 + 0 + 80 + 140 + 150 = 230$.',
        'So, $\\bar{x} = 25 + \\frac{230}{40} = 25 + 5.75 = 30.75$ — agreeing with the direct method.',
        'Step deviation: with $h = 10$ the $u$ column is $-2, -1, 0, 1, 2, 3$ and $\\sum fu = -8 - 6 + 0 + 8 + 14 + 15 = 23$.',
        'Hence $\\bar{x} = 25 + \\frac{23}{40} \\times 10 = 25 + 5.75 = 30.75$ — all three methods agree.',
      ],
      answer: 'Mean = 30.75 marks, the same by the direct, assumed-mean and step-deviation methods.',
    },
    {
      kind: 'example',
      title: 'A student scores 85, 78 and 92 in courses carrying 3, 4 and 3 credits. Find the weighted mean of the marks and compare it with the simple mean.',
      steps: [
        'Write the products: $3 \\times 85 = 255$, $4 \\times 78 = 312$, $3 \\times 92 = 276$.',
        'So, $\\sum wx = 255 + 312 + 276 = 843$ and $\\sum w = 3 + 4 + 3 = 10$.',
        'Hence the weighted mean is $\\bar{x}_w = \\frac{843}{10} = 84.3$.',
        'Now, the simple mean is $\\frac{85 + 78 + 92}{3} = \\frac{255}{3} = 85$.',
        'Compare: the weighted mean sits $0.7$ below the simple one, because the 78 carries the heaviest weight (4 of 10 credits).',
        'Hence the record is honestly priced at 84.3, not 85.',
      ],
      answer: 'Weighted mean = 84.3, which is 0.7 below the simple mean of 85.',
    },
    {
      kind: 'example',
      title: 'The values 8, 10, 12, 14, 16 have mean 12. What happens to the mean if every value is increased by 3? And if every value is doubled?',
      steps: [
        'Shift: add 3 to each value, obtaining 11, 13, 15, 17, 19.',
        'Now, the new sum is $75 = 60 + 5 \\times 3$, so the new mean is $\\frac{75}{5} = 15$.',
        'Hence adding a constant to every value adds the same constant to the mean: $12 + 3 = 15$.',
        'Scale: double each value, obtaining 16, 20, 24, 28, 32.',
        'So, the new sum is $120 = 2 \\times 60$, and the new mean is $\\frac{120}{5} = 24 = 2 \\times 12$.',
        'Hence multiplying every value by a constant multiplies the mean by the same constant; in symbols, $\\overline{x + c} = \\bar{x} + c$ and $\\overline{kx} = k\\bar{x}$.',
      ],
      answer: 'The mean moves to 15 under +3 and to 24 under doubling — the shift and scale laws.',
    },
    /* -------------------------------------------------------------- */
    /* 10. properties list + exam corner                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Properties of the Mean' },
    {
      kind: 'para',
      text: 'From the discussion above, the working properties of the mean can be harvested in one place. For example, each property is a one-line theorem with a verified instance on the pinned data:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The mean is unique: only one number satisfies $\\sum (x_i - \\bar{x}) = 0$ (D1 balances at 6, and at no other point).',
        'The mean need not be an observation: no student in D1 studies exactly 6 hours.',
        'Adding a constant $c$ to every observation adds $c$ to the mean: D1 anchored at $A = 5$ recovered 6; the instance 8, 10, 12, 14, 16 moved 12 to 15 under $+3$ (Exercise 5).',
        'Multiplying every observation by $k$ multiplies the mean by $k$: the doubled instance moved 12 to 24.',
        'The mean is sensitive to outliers: replacing the 10 by 20 in 4, 6, 8, 7, 10 moved the mean from 7 to 9 (Figure F4).',
        'For grouped data the mean is computed from class marks: D2 gives 30.75 from marks 5, 15, 25, 35, 45, 55, never from raw limits.',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where examinations put the mean',
      text: 'JEE Main 2026 syllabus keeps Statistics as a small, high-yield unit, and its questions open with exactly the crafts of this lesson: a mean of grouped data by direct, assumed-mean or step-deviation method, with the step method the marked time-saver on equal-width tables; the deviation identity often appears as a one-line missing-value question. A-Level Statistics Topic 2 asks for means from frequency tables with honest commentary on outliers; IB Mathematics AI 4.2 expects means from grouped tables and weighted contexts such as grade calculators; HKDSE M1 examines the weighted mean in expectation clothing; the digital SAT Problem Solving and Data Analysis set tests means from tables and the missing-value pattern (average of a list with one unknown entry); BITSAT and CUET run speed rounds where the assumed-mean craft is the difference between finishing and not. All items in this lesson\u2019s exercise sets that mimic such formats are labelled exam-style; they are practice questions, not past-paper quotations.',
    },
    /* -------------------------------------------------------------- */
    /* 11. terms                                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vocabulary of the Centre' },
    {
      kind: 'terms',
      items: [
        { term: 'Arithmetic mean', def: 'The sum of the observations divided by their number: $\\bar{x} = \\frac{\\sum x}{n}$ ungrouped, $\\bar{x} = \\frac{\\sum fx}{\\sum f}$ grouped. The unique balance point of the data.' },
        { term: 'Deviation', def: 'The signed distance of an observation from a reference point, $x - \\bar{x}$ for the mean. The deviations from the mean sum to exactly zero.' },
        { term: 'Deviation identity', def: 'The theorem $\\sum (x - \\bar{x}) = 0$: every dataset balances at its mean and at no other point. The grouped form is $\\sum f(x - \\bar{x}) = 0$.' },
        { term: 'Assumed mean', def: 'An arbitrary anchor $A$ from which offsets $d = x - A$ are measured, so that $\\bar{x} = A + \\frac{\\sum d}{n}$. Chosen near the expected mean to keep the offsets small.' },
        { term: 'Step deviation', def: 'The scaled offset $u = \\frac{x - A}{h}$ for equal class width $h$, giving $\\bar{x} = A + h \\cdot \\frac{\\sum fu}{n}$ — the fastest of the three crafts.' },
        { term: 'Class interval', def: 'One stated range of a grouped table, such as 20–30, with lower and upper limits and width $h$ equal to the difference of successive lower limits.' },
        { term: 'Class mark', def: 'The midpoint of a class interval, $x = \\frac{L + U}{2}$; every observation in the class is treated as standing at the mark when the mean is computed.' },
        { term: 'Weighted mean', def: 'The mean of observations carrying unequal weights: $\\bar{x}_w = \\frac{\\sum wx}{\\sum w}$. Honest weights are credits, probabilities or group sizes.' },
        { term: 'Open-ended class', def: 'A class missing one limit (“below 20”, “above 60”), which therefore has no class mark; averaging such a table requires an assumed midpoint and says so.' },
        { term: 'Outlier', def: 'An observation far from the body of the data. It pulls the mean by (its excess over the value replaced) shared out over $n$.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 12. formula cards                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Formula Cards' },
    { kind: 'formula', name: 'Mean of ungrouped data (direct)', latex: '\\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n}', note: 'Sum the observations, divide by the count. D1: 60 ÷ 10 = 6.' },
    { kind: 'formula', name: 'Mean of grouped data (direct)', latex: '\\bar{x} = \\frac{\\sum fx}{\\sum f}', note: 'Products of class marks and frequencies. D2: 1230 ÷ 40 = 30.75.' },
    { kind: 'formula', name: 'Assumed-mean method', latex: '\\bar{x} = A + \\frac{\\sum d}{n}, \\quad d = x - A', note: 'Any anchor A works; D1 at A = 5 gives 5 + 10/10 = 6; D2 at A = 25 gives 25 + 230/40 = 30.75.' },
    { kind: 'formula', name: 'Step-deviation method', latex: '\\bar{x} = A + h \\cdot \\frac{\\sum fu}{n}, \\quad u = \\frac{x - A}{h}', note: 'Equal class widths only. D2: 25 + (23 ÷ 40) × 10 = 30.75.' },
    { kind: 'formula', name: 'Weighted mean', latex: '\\bar{x}_w = \\frac{\\sum wx}{\\sum w}', note: 'Weights that sum to 1 reduce it to the weighted sum Σwx. D3: 843 ÷ 10 = 84.3.' },
    { kind: 'formula', name: 'Deviation identity', latex: '\\sum (x - \\bar{x}) = 0 \\quad \\text{(and } \\sum f(x - \\bar{x}) = 0 \\text{ grouped)}', note: 'The defining property of the centre; the tool behind every missing-deviation question.' },
    /* -------------------------------------------------------------- */
    /* 13. quiz                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check on the mean',
      items: [
        {
          q: 'The marks of 40 students are grouped 0–10 (4), 10–20 (6), 20–30 (10), 30–40 (8), 40–50 (7), 50–60 (5). What is the mean of the grouped data?',
          options: [
            '30, the mark of the middle class 20–30',
            '31.5, the average of the first and last marks',
            '32, read off the peak of the histogram',
            '30.75, from $\\bar{x} = \\frac{\\sum fx}{\\sum f} = \\frac{1230}{40}$',
            '35, the mark of the modal class',
          ],
          answer: 3,
          explain: 'The grouped mean is computed from every class mark weighted by its frequency: Σfx = 20 + 90 + 250 + 280 + 315 + 275 = 1230, and 1230 ÷ 40 = 30.75. Option 30 uses one class mark alone and ignores 35 of the 40 students; 31.5 averages only the outer marks; 32 is the histogram peak misread as a centre (the peak class is 20–30 with mark 25, not 32); and 35 is the modal-class mark, which locates the most frequent class, not the balance point of the whole table.',
        },
        {
          q: 'In the assumed-mean method on the same table with A = 25, the d column is −20, −10, 0, 10, 20, 30. What is Σfd, and how does it enter the mean?',
          options: [
            'Σfd = 23, which is the u-column sum of the step method',
            'Σfd = 230, giving $\\bar{x} = 25 + \\frac{230}{40} = 30.75$',
            'Σfd = 1230, the same as the direct Σfx',
            'Σfd = 25, the assumed mean itself',
            'Σfd = 40, the total frequency',
          ],
          answer: 1,
          explain: 'The products of the d column with the frequencies are −80, −60, 0, 80, 140 and 150, summing to 230, and the assumed-mean formula returns 25 + 230/40 = 30.75. Option 23 is Σfu, the step-deviation sum — the same idea scaled by h = 10, not the d-column sum; 1230 is the direct-method Σfx, a different column entirely; the assumed mean 25 is the anchor, not the correction; and 40 is n, the divisor, not the numerator.',
        },
        {
          q: 'A record carries marks 85, 78, 92 at credits 3, 4, 3. What is the honest centre of this record?',
          options: [
            '85, the simple mean of the three marks',
            '78, the mark carrying the heaviest weight',
            '92, the best single mark',
            '86.5, the average of 85 and 88',
            '84.3, from $\\bar{x}_w = \\frac{\\sum wx}{\\sum w} = \\frac{843}{10}$',
          ],
          answer: 4,
          explain: 'The credits are part of the record: Σwx = 3·85 + 4·78 + 3·92 = 255 + 312 + 276 = 843 on Σw = 10 credits, so the weighted mean is 843 ÷ 10 = 84.3. The simple 85 treats the courses as equally heavy and flatters the record, because the 78 carries 4 of the 10 credits; 78 and 92 are single observations, not centres of the record; and 86.5 averages numbers that appear nowhere in the data.',
        },
        {
          q: 'The values 8, 10, 12, 14, 16 have mean 12. If 3 is added to every value, the new mean is:',
          options: [
            '15, because $\\overline{x + c} = \\bar{x} + c$',
            '9, because the spread absorbs the shift',
            '24, because shifts double the mean',
            '36, the shifted sum 75 divided by 2',
            'still 12, because adding constants cannot move a centre',
          ],
          answer: 0,
          explain: 'Adding a constant c to every observation adds c to the sum and hence to the mean: the new sum is 60 + 5 × 3 = 75 and the new mean is 75 ÷ 5 = 15. Option 9 subtracts the shift instead of adding it; 24 is the doubling answer, a scaling not a shift; 36 divides by the wrong n; and a centre does move when the whole batch moves — the mean follows the data exactly.',
        },
        {
          q: 'For any dataset, the sum of the deviations of the observations from their mean is:',
          options: [
            'n, the number of observations',
            'the mean itself',
            '0, always — the deviation identity',
            '1',
            'undefined for grouped data',
          ],
          answer: 2,
          explain: 'The identity Σ(x − x̄) = 0 holds for every dataset: Σx − n·x̄ = Σx − Σx = 0, and its grouped form Σf(x − x̄) = 0 holds for every frequency table. Option n confuses the count of deviations with their sum; the mean is not its own deviation; 1 has no basis here; and the identity is exactly as defined for grouped data, where the engine of this lesson checks it on D2 against 30.75.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 14. exercises                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises on the Mean',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Find the mean of the five readings 4, 8, 6, 10, 7.',
              solution: [
                'Split the sum into easy halves: $4 + 8 + 6 = 18$ and $10 + 7 = 17$.',
                'So, $\\sum x = 18 + 17 = 35$ with $n = 5$.',
                'Hence $\\bar{x} = \\frac{35}{5} = 7$.',
              ],
              answer: 'Mean = 7',
            },
            {
              q: 'Find the mean of the first ten natural numbers 1, 2, 3, …, 10.',
              solution: [
                'Pair the ends: $(1 + 10) + (2 + 9) + \\cdots + (5 + 6)$ makes 5 pairs, each summing to 11.',
                'So, $\\sum x = 5 \\times 11 = 55$ with $n = 10$.',
                'Hence $\\bar{x} = \\frac{55}{10} = 5.5$ — a mean need not be one of the observations.',
              ],
              answer: 'Mean = 5.5',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Using the assumed-mean method with A = 15, find the mean of 12, 15, 18, 20, 25, and verify the answer by the deviation identity.',
              solution: [
                'Write the offsets $d = x - 15$: they are $-3, 0, 3, 5, 10$, and $\\sum d = 15$ with $\\sum x = 90$.',
                'Now, $\\bar{x} = A + \\frac{\\sum d}{n} = 15 + \\frac{15}{5} = 15 + 3 = 18$.',
                'Check by the direct method: $\\frac{90}{5} = 18$ — agreement.',
                'Check by the identity: the deviations from 18 are $-6, -3, 0, 2, 7$ and sum to $0$.',
                'Hence the mean is 18 by all three routes.',
              ],
              answer: 'Mean = 18 (sum 90, Σd = 15; the deviations from 18 balance at 0)',
            },
            {
              q: 'The mean of the five observations 5, 7, x, 11, 10 is 8. Find x.',
              solution: [
                'Take: the required sum is $n\\bar{x} = 5 \\times 8 = 40$.',
                'Now, the known observations contribute $5 + 7 + 11 + 10 = 33$.',
                'So, $x = 40 - 33 = 7$.',
                'Check: $5 + 7 + 7 + 11 + 10 = 40$ and $\\frac{40}{5} = 8$.',
              ],
              answer: 'x = 7',
            },
            {
              q: 'A dataset of five values has mean 12. What is the new mean if every value is increased by 3? And if every value is doubled?',
              solution: [
                'Take the instance 8, 10, 12, 14, 16: the sum is 60 and the mean is 12.',
                'Shift: the new sum is $60 + 5 \\times 3 = 75$, so the new mean is $\\frac{75}{5} = 15$.',
                'So, adding 3 to every value moved the mean by exactly 3: $12 + 3 = 15$.',
                'Scale: doubling gives sum $120$, so the new mean is $\\frac{120}{5} = 24 = 2 \\times 12$.',
                'Hence $\\overline{x + c} = \\bar{x} + c$ and $\\overline{kx} = k\\bar{x}$.',
              ],
              answer: 'The mean becomes 15 under +3 and 24 under doubling',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Apply the step-deviation method to the grouped table 0–10 (4), 10–20 (6), 20–30 (10), 30–40 (8), 40–50 (7), 50–60 (5) with A = 25 and h = 10, and confirm the mean agrees with the direct method.',
              solution: [
                'Form the d column $x - 25$: $-20, -10, 0, 10, 20, 30$, then divide by $h = 10$ to get the u column $-2, -1, 0, 1, 2, 3$.',
                'Now, $\\sum fu = 4(-2) + 6(-1) + 10(0) + 8(1) + 7(2) + 5(3) = -8 - 6 + 0 + 8 + 14 + 15 = 23$.',
                'Hence $\\bar{x} = A + h \\cdot \\frac{\\sum fu}{n} = 25 + \\frac{23}{40} \\times 10 = 25 + 5.75 = 30.75$.',
                'Check by the direct method: $\\sum fx = 1230$ and $\\frac{1230}{40} = 30.75$ — the same number.',
                'Hence the step craft is verified: the u ladder lands where the direct road lands.',
              ],
              answer: 'Mean = 30.75 by both the step-deviation and the direct method',
              figures: [
                { caption: 'The u ladder of Ex6: the d column −20 to 30 divided by h = 10 becomes the u column −2 to 3; Σfu = 23.', svg: stat2AULadderFig() },
              ],
            },
            {
              q: 'A final examination counts 30% and coursework counts 70%. The examination mark is 72 and the coursework mark is 86. Compute the weighted final grade.',
              solution: [
                'Take: the weights sum to 1, so the weighted mean is the bare weighted sum $\\sum wx$.',
                'Now, $0.3 \\times 72 = 21.6$ and $0.7 \\times 86 = 60.2$.',
                'So, the weighted grade is $21.6 + 60.2 = 81.8$.',
                'Compare: the simple mean $\\frac{72 + 86}{2} = 79$ understates the record, because the stronger mark 86 carries the larger weight.',
                'Hence the honest final grade is 81.8.',
              ],
              answer: 'Weighted grade = 81.8 (against the misleading simple 79)',
              figures: [
                { caption: 'The weighted contrast of Ex7: bars 72 and 86 with widths 0.3 and 0.7; the weighted 81.8 sits above the simple 79.', svg: stat2AWeightMiniFig() },
              ],
            },
            {
              q: 'The deviations of five observations from their (unknown) mean are −4, −1, 2, 6 and x. Find x, and state the property used.',
              solution: [
                'Quote the deviation identity: $\\sum (x_i - \\bar{x}) = 0$ for any dataset.',
                'Now, $-4 - 1 + 2 + 6 = 3$, so the known deviations sum to 3.',
                'So, $3 + x = 0$, giving $x = -3$.',
                'Check: $-4 - 1 + 2 + 6 - 3 = 0$ — the arms cancel and the see-saw balances.',
                'Hence x = −3; the property is the defining balance of the mean.',
              ],
              answer: 'x = −3 (the deviation identity forces the arms to cancel at 0)',
              figures: [
                { caption: 'The balance fragment of Ex8: known arms −4, −1, 2, 6 sum to 3, so the missing arm is −3.', svg: stat2ABalanceFig() },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style (digital SAT table read): a grouped table of ten readings has classes 0–4 (3 students), 5–9 (5) and 10–14 (2). Find the mean of the grouped data.',
              solution: [
                'Take the class marks: $\\frac{0 + 4}{2} = 2$, $\\frac{5 + 9}{2} = 7$, $\\frac{10 + 14}{2} = 12$.',
                'Now, the products are $3 \\times 2 = 6$, $5 \\times 7 = 35$, $2 \\times 12 = 24$.',
                'So, $\\sum fx = 6 + 35 + 24 = 65$ with $n = 3 + 5 + 2 = 10$.',
                'Hence $\\bar{x} = \\frac{65}{10} = 6.5$.',
              ],
              answer: 'Mean = 6.5',
            },
            {
              q: 'Exam-style (JEE pattern): the mean of 9 observations is 8. One more observation is included and the mean becomes 9. Find the tenth observation.',
              solution: [
                'Take: the original sum is $9 \\times 8 = 72$.',
                'Now, the new sum must be $10 \\times 9 = 90$.',
                'So, the added observation is $90 - 72 = 18$.',
                'Check: $\\frac{72 + 18}{10} = \\frac{90}{10} = 9$.',
              ],
              answer: 'The tenth observation = 18',
            },
            {
              q: 'Exam-style (JEE pattern): twenty numbers have mean 30. The two numbers 5 and 7 are replaced by 11 and 9. Find the new mean.',
              solution: [
                'Take: the original sum is $20 \\times 30 = 600$.',
                'Now, the removed pair sums to $5 + 7 = 12$ and the new pair to $11 + 9 = 20$.',
                'So, the new sum is $600 - 12 + 20 = 608$.',
                'Hence the new mean is $\\frac{608}{20} = 30.4$ — the swap gains 8 on the sum, shared over 20 numbers.',
              ],
              answer: 'New mean = 30.4 (new sum 608)',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Exam-style (SAT weighted context): a grade is made of quizzes weighted 2 and a project weighted 3. The quiz average is 80 and the project mark is 90. Compute the weighted grade and explain why it is not 85.',
              solution: [
                'Take: the weighted mean is $\\frac{\\sum wx}{\\sum w}$ with products $2 \\times 80 = 160$ and $3 \\times 90 = 270$.',
                'So, $\\sum wx = 430$ on $\\sum w = 2 + 3 = 5$.',
                'Hence the weighted grade is $\\frac{430}{5} = 86$.',
                'Compare: the simple average $\\frac{80 + 90}{2} = 85$ ignores the weights; the project, being heavier, pulls the true centre up toward 90.',
                'Hence 86, not 85 — equal treatment of unequal weights is the fraud.',
              ],
              answer: 'Weighted grade = 86 (430 ÷ 5), not the naive 85',
            },
            {
              q: 'Read D3 — Analytics 85 at 3 credits, Statistics 78 at 4 credits, Modelling 92 at 3 credits — as a combined-means problem: three groups of sizes 3, 4, 3 with group means 85, 78, 92. Find the combined mean and explain why the simple average 85 mis-tells the story.',
              solution: [
                'Take: a combined mean weights each group mean by its group size, exactly the weighted mean $\\frac{\\sum wx}{\\sum w}$.',
                'Now, the group sums are $3 \\times 85 = 255$, $4 \\times 78 = 312$, $3 \\times 92 = 276$; together $\\sum wx = 843$ on $n = 10$.',
                'Hence the combined mean is $\\frac{843}{10} = 84.3$.',
                'Compare: the simple average of the three group means is $\\frac{85 + 78 + 92}{3} = 85$, which treats a 10-credit record as three equal students.',
                'So, the size-blind 85 flatters the record by 0.7 because the heaviest group is also the weakest (78).',
                'Hence the honest centre of the record is 84.3.',
              ],
              answer: 'Combined mean = 84.3, not 85 (weights are the group sizes)',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A frequency table has open-ended classes: “below 20” (4 students, assumed midpoint 10), 20–40 (5 students, mark 30) and “above 60” (3 students). (i) Explain why no exact mean exists. (ii) Compute the mean if “above 60” is assumed at 65, and again at 70, and quantify the shift.',
              solution: [
                'State (i): an open-ended class has no pair of limits, hence no class mark and no honest product $fx$; any mean from this table rests on assumed midpoints.',
                'Take (ii): with midpoints 10, 30, 65 the sum is $4 \\times 10 + 5 \\times 30 + 3 \\times 65 = 40 + 150 + 195 = 385$ on $n = 12$.',
                'So, the first mean is $\\frac{385}{12} \\approx 32.08$.',
                'Now, move the assumed midpoint to 70: the sum gains $3 \\times 5 = 15$ and becomes 400.',
                'So, the second mean is $\\frac{400}{12} \\approx 33.33$.',
                'Hence the shift is $\\frac{400}{12} - \\frac{385}{12} = \\frac{15}{12} = 1.25$, exactly $\\frac{f \\cdot \\Delta}{n} = \\frac{3 \\times 5}{12}$: the assumed midpoint moves the mean in proportion to the shifted class share.',
              ],
              answer: 'Mean moves from 385/12 ≈ 32.08 to 400/12 ≈ 33.33: a shift of f·Δ/n = 3·5/12 = 1.25',
            },
            {
              q: 'Prove the balance law: for any dataset, $\\sum (x - \\bar{x}) = 0$, and the mean is the unique such point. Witness it on D1. Then argue from the identity why the mean of nominal colour codes 1, 2, 2, 4, 3 is meaningless.',
              solution: [
                'Prove: $\\sum (x - \\bar{x}) = \\sum x - n\\bar{x}$, and $n\\bar{x} = n \\cdot \\frac{\\sum x}{n} = \\sum x$, so the difference is $0$.',
                'Prove uniqueness: if $\\sum (x - c) = 0$ then $\\sum x = nc$, so $c = \\bar{x}$ — no other constant balances.',
                'Witness on D1: the deviations $-3, -1, 1, -2, 0, -4, 3, 2, -1, 5$ sum to $-11 + 11 = 0$.',
                'Now, code five car colours as 1, 2, 2, 4, 3 in one assignment: the coded mean is $\\frac{12}{5} = 2.4$.',
                'Reverse the assignment and the same colours code as 4, 3, 3, 1, 2: the coded mean is $\\frac{13}{5} = 2.6$.',
                'So, one fleet of cars owns two different “means”, and both satisfy the identity perfectly.',
                'Hence the balance law holds for codes but says nothing about them: the identity verifies arithmetic, not meaning, and the mean of nominal codes is an artifact of the coding.',
              ],
              answer: 'Σ(x − x̄) = 0 always and uniquely (D1: −11 + 11 = 0); a nominal-code mean is meaningless because the coding order alone changes it (2.4 vs 2.6)',
            },
          ],
        },
      ],
    },
  ],
}





