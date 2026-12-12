import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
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
/* stat3C SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, never a hyphen before a digit)              */
/* ------------------------------------------------------------------ */
const r31 = (v: number): number => Math.round(v * 10) / 10

const stat3CTxt = (
  x: number, y: number, s: string,
  size = 13, color = c31.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r31(x)}" y="${r31(y)}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat3CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c31.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${r31(x1)}" y1="${r31(y1)}" x2="${r31(x2)}" y2="${r31(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat3CDot = (x: number, y: number, color = c31.ink, r = 4): string =>
  `<circle cx="${r31(x)}" cy="${r31(y)}" r="${r}" fill="${color}"/>`

const stat3CBar = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8, opacity = 1,
): string =>
  `<rect x="${r31(x)}" y="${r31(y)}" width="${r31(w)}" height="${r31(h)}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat3CRail = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8,
): string =>
  `<rect x="${r31(x)}" y="${r31(y)}" width="${r31(w)}" height="${r31(h)}" rx="10" fill="${fill}" fill-opacity="0.6" stroke="${stroke}" stroke-width="${sw}"/>`

const stat3CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r31(x)},${r31(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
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
const G1_F = [6, 8, 10, 12, 4]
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
