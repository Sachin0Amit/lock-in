import type { Lesson } from '/home/z/my-project/src/data/library/types'

/* ==================================================================
 * seat B — lesson 6.2 'Confidence Intervals for Means'
 * Statistics ch.6 'Estimation and Confidence'
 * (EXAM-GAP LANE RUN 56 — SECOND RELAUNCH, TASK 5-B: the first seat B
 * agent died before writing anything; this file is built from scratch
 * on the standing solo-relaunch precedent, runs 5-27 and every solo
 * relaunch since.)
 *
 * Every arithmetic fact below is pinned in
 * docs/research/stat-ch06-wip/pin_check_stat6.py (131/131 GREEN, run
 * BEFORE any prose this session): the z* census (1.6449 / 1.9600 /
 * 2.5758, erf-exact 1.959964), the sugar-bag register (sigma = 5 g
 * known, n = 25, x̄ = 502 g: SE 1.0, margins 1.6449 / 1.96 / 2.5758,
 * intervals [500.355,503.645] / [500.04,503.96] / [499.424,504.576],
 * widths 3.2898 / 3.92 / 5.1516), the width ladder 3.92 / 1.96 / 0.98
 * at n = 25 / 100 / 400, the capture identity 2Φ(1.959964) − 1 = 0.95,
 * the t* table (df 1: 12.706 … df 10: 2.228, df 30: 2.042, df 100:
 * 1.984), the fattening ratios (1.4166 / 1.1542 / 1.0420 / 1.0122)
 * and the brewing register (4 fills, x̄ 500.0, s² 1.0867, s 1.0424,
 * SE 0.5212, t*(0.95, df = 3) 3.1824 → margin 1.6587, CI
 * [498.3413, 501.6587]; t*(0.90, df = 3) 2.3534 → CI
 * [498.7734, 501.2266]). Quiz key B: [1, 3, 3, 4, 2]. Ground: OpenStax
 * Introductory Statistics 2e ch.8 (CC BY, cited as ground, reproduced
 * nowhere) and the JAM MS 2026 syllabus Section 9.
 * STUDY-NEVER-REPRODUCE: every sentence, figure, exercise and quiz
 * item below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the vivid figure palette — warm hues only)   */
/* ------------------------------------------------------------------ */
const cb = {
  structure: '#16a34a',
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
}
const fB = 'ui-sans-serif, system-ui, sans-serif'
const rB = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* seat B SVG helpers (plain text only — no TeX, no ^, minus U+2212)   */
/* ------------------------------------------------------------------ */
const statBTxt = (
  x: number, y: number, s: string, size = 12, fill = cb.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="${cb.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rB(x)}" y="${rB(y)}" font-family="${fB}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const statBLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cb.ink, w = 2, dash = '',
): string =>
  `<line x1="${rB(x1)}" y1="${rB(y1)}" x2="${rB(x2)}" y2="${rB(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statBDot = (x: number, y: number, color = cb.orange, r = 4): string =>
  `<circle cx="${rB(x)}" cy="${rB(y)}" r="${r}" fill="${color}"/>`

const statBRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${rB(x)}" y="${rB(y)}" width="${rB(w)}" height="${rB(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const statBArrow = (x1: number, y1: number, x2: number, y2: number, color = cb.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return statBLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rB(x2)},${rB(y2)} ${rB(bx + px * 4)},${rB(by + py * 4)} ${rB(bx - px * 4)},${rB(by - py * 4)}" fill="${color}"/>`
}

const statBArr2 = (x1: number, y1: number, x2: number, y2: number, color = cb.amber, w = 1.8, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const head = (hx: number, hy: number, dir: number) => {
    const bx = hx - ux * 9 * dir, by = hy - uy * 9 * dir
    return `<polygon points="${rB(hx)},${rB(hy)} ${rB(bx + px * 4)},${rB(by + py * 4)} ${rB(bx - px * 4)},${rB(by - py * 4)}" fill="${color}"/>`
  }
  return statBLine(x1 + ux * 7, y1 + uy * 7, x2 - ux * 7, y2 - uy * 7, color, w, dash) +
    head(x1, y1, 1) + head(x2, y2, -1)
}

const statBSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figure 1 — the anatomy: three nested intervals at one centre   */
/* ------------------------------------------------------------------ */
const statBFig1 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 240, cb.white, cb.white, 1.2, 0))
  p.push(statBTxt(200, 18, 'THE THREE INTERVALS AT ONE CENTRE: 502 g', 12, cb.tealInk, 'middle', '700'))
  // x map: 20 + (v − 496) × 32  → 496→20, 506→340, centre 502→212
  p.push(statBDot(212, 48, cb.orange, 4.5))
  p.push(statBTxt(212, 38, 'x̄ = 502 g — the centre all three share', 11.5, cb.orange, 'middle', '700'))
  p.push(statBLine(212, 52, 212, 190, cb.amber, 1.4, '4 4'))
  // 90%: [500.355, 503.645] → 159.36..264.64
  p.push(statBRect(159.36, 62, 105.28, 16, cb.panel, cb.structure, 1.8, 3))
  p.push(statBTxt(36, 74, '90%', 11.5, cb.ink, 'start', '700'))
  p.push(statBTxt(270.6, 74, 'width 3.2898', 11, cb.tealInk, 'start'))
  // 95%: [500.04, 503.96] → 149.28..274.72
  p.push(statBRect(149.28, 100, 125.44, 16, cb.panel2, cb.structure, 1.8, 3))
  p.push(statBTxt(36, 112, '95%', 11.5, cb.ink, 'start', '700'))
  p.push(statBTxt(280.7, 112, 'width 3.92', 11, cb.tealInk, 'start'))
  // 99%: [499.424, 504.576] → 129.57..294.43
  p.push(statBRect(129.57, 138, 164.86, 16, cb.panel, cb.structure, 1.8, 3))
  p.push(statBTxt(36, 150, '99%', 11.5, cb.ink, 'start', '700'))
  p.push(statBTxt(300.4, 150, 'width 5.1516', 11, cb.tealInk, 'start'))
  // axis
  p.push(statBArrow(20, 190, 380, 190, cb.ink, 2))
  const ticks: Array<[number, string]> = [[20, '496'], [84, '498'], [148, '500'], [212, '502'], [276, '504'], [340, '506']]
  ticks.forEach(([x, lab]) => {
    p.push(statBLine(x, 186, x, 194, cb.ink, 1.6))
    p.push(statBTxt(x, 208, lab, 11, cb.ink, 'middle', '700'))
  })
  p.push(statBTxt(200, 228, 'same centre, same SE — only the honesty margin z* grows', 11, cb.mid, 'middle', 'normal', 'italic'))
  return statBSvg(400, 240, 'Three nested confidence intervals drawn over one number line from 496 to 506 grams: the 90 percent interval 500.355 to 503.645 with width 3.2898, the 95 percent interval 500.04 to 503.96 with width 3.92 and the 99 percent interval 499.424 to 504.576 with width 5.1516, all centred on the estimate 502 grams', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the width ladder: quadruple n, halve the width      */
/* ------------------------------------------------------------------ */
const statBFig2 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 240, cb.white, cb.white, 1.2, 0))
  p.push(statBTxt(200, 18, 'THE WIDTH LADDER: QUADRUPLE n, HALVE THE WIDTH', 12, cb.tealInk, 'middle', '700'))
  // widths 3.92 / 1.96 / 0.98 g drawn at 38 px per gram over baseline 190
  const bars: Array<[number, number, string, string]> = [
    [100, 149, '3.92 g', 'n = 25'],
    [200, 74.5, '1.96 g', 'n = 100'],
    [300, 37.2, '0.98 g', 'n = 400'],
  ]
  bars.forEach(([cx, h, val, nlab]) => {
    p.push(statBRect(cx - 30, 190 - h, 60, h, cx === 200 ? cb.panel2 : cb.panel, cb.structure, 1.8, 3))
    p.push(statBTxt(cx, 190 - h - 8, val, 12, cb.orange, 'middle', '700'))
    p.push(statBTxt(cx, 206, nlab, 11.5, cb.ink, 'middle', '700'))
  })
  // halving brackets between the bars
  p.push(statBArr2(136, 108, 164, 108, cb.amber, 1.8))
  p.push(statBTxt(150, 100, '½', 12, cb.amber, 'middle', '700'))
  p.push(statBArr2(236, 155, 264, 155, cb.amber, 1.8))
  p.push(statBTxt(250, 147, '½', 12, cb.amber, 'middle', '700'))
  p.push(statBArrow(40, 190, 380, 190, cb.ink, 2))
  p.push(statBTxt(200, 228, 'width = 2 × 1.96 × 5/√n — the √n price of precision', 11, cb.mid, 'middle', 'normal', 'italic'))
  return statBSvg(400, 240, 'The 95 percent width ladder for the sugar-bag register as three falling bars: 3.92 grams at n 25, 1.96 grams at n 100 and 0.98 grams at n 400, each halving because the sample size quadrupled', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the honesty tax: t over z collapsing toward 1     */
/* ------------------------------------------------------------------ */
const statBFig3 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 244, cb.white, cb.white, 1.2, 0))
  p.push(statBTxt(200, 18, 'THE HONESTY TAX: t* ÷ z* BY DEGREES OF FREEDOM', 12, cb.tealInk, 'middle', '700'))
  // ratio v → top y = 150 − (v − 1) × 180; bar bottoms on 185
  const bars: Array<[number, number, string, string]> = [
    [80, 75, '1.4166', 'df = 4'],
    [165, 122.2, '1.1542', 'df = 9'],
    [250, 142.4, '1.0420', 'df = 30'],
    [335, 147.8, '1.0122', 'df = 100'],
  ]
  bars.forEach(([cx, top, val, lab]) => {
    p.push(statBRect(cx - 28, top, 56, 185 - top, cb.panel2, cb.structure, 1.8, 3))
    p.push(statBTxt(cx, top - 6, val, 11.5, cb.orange, 'middle', '700'))
    p.push(statBTxt(cx, 201, lab, 11.5, cb.ink, 'middle', '700'))
  })
  p.push(statBLine(46, 150, 372, 150, cb.amber, 1.6, '5 4'))
  p.push(statBTxt(44, 154, '1.0', 11, cb.amber, 'end', '700'))
  p.push(statBArrow(40, 185, 380, 185, cb.ink, 2))
  p.push(statBTxt(200, 220, 'dashed line: the z* ratio 1.0000 — the tax fades toward it as df grows', 11, cb.mid, 'middle', 'normal', 'italic'))
  p.push(statBTxt(200, 234, 'ratios priced against the erf-exact engine z* = 1.959964', 11, cb.teal, 'middle'))
  return statBSvg(400, 244, 'Four bars showing the ratio of the t critical value to z at degrees of freedom 4, 9, 30 and 100: 1.4166, 1.1542, 1.0420 and 1.0122, each bar shrinking toward the dashed ratio-one line', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — the brewing intervals: both stripes catch 500       */
/* ------------------------------------------------------------------ */
const statBFig4 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 224, cb.white, cb.white, 1.2, 0))
  p.push(statBTxt(200, 18, 'THE BREWING INTERVALS: FOUR FILLS, df = 3', 12, cb.tealInk, 'middle', '700'))
  // x map: 30 + (v − 497.5) × 68 → 497.5→30, 502.5→370, target 500→200
  p.push(statBTxt(200, 40, 'x̄ = 500.0 mL', 11.5, cb.orange, 'middle', '700'))
  p.push(statBLine(200, 46, 200, 170, cb.amber, 1.4, '4 4'))
  // 95%: [498.3413, 501.6587] → 87.21..312.79
  p.push(statBRect(87.21, 62, 225.58, 16, cb.panel2, cb.structure, 1.8, 3))
  p.push(statBTxt(36, 74, '95%', 11.5, cb.ink, 'start', '700'))
  p.push(statBTxt(87, 56, '498.3413', 11, cb.tealInk, 'middle'))
  p.push(statBTxt(313, 56, '501.6587', 11, cb.tealInk, 'middle'))
  // 90%: [498.7734, 501.2266] → 116.59..283.41
  p.push(statBRect(116.59, 106, 166.82, 16, cb.panel, cb.structure, 1.8, 3))
  p.push(statBTxt(36, 118, '90%', 11.5, cb.ink, 'start', '700'))
  p.push(statBTxt(117, 100, '498.7734', 11, cb.tealInk, 'middle'))
  p.push(statBTxt(283, 100, '501.2266', 11, cb.tealInk, 'middle'))
  p.push(statBArrow(30, 170, 370, 170, cb.ink, 2))
  const ticks: Array<[number, string]> = [[64, '498'], [132, '499'], [200, '500'], [268, '501'], [336, '502']]
  ticks.forEach(([x, lab]) => {
    p.push(statBLine(x, 166, x, 174, cb.ink, 1.6))
    p.push(statBTxt(x, 188, lab, 11, cb.ink, 'middle', '700'))
  })
  p.push(statBTxt(200, 210, 'SE 0.5212, t* 3.1824, margin 1.6587 — both stripes catch 500', 11, cb.mid, 'middle', 'normal', 'italic'))
  return statBSvg(400, 224, 'The brewing intervals over a number line from 497.5 to 502.5 millilitres: the 95 percent interval 498.3413 to 501.6587 and the 90 percent interval 498.7734 to 501.2266, both centred on 500.0 and both capturing the fill target', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 1 — the sugar-bag SE, annotated                     */
/* ------------------------------------------------------------------ */
const statBSol1 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 150, cb.white, cb.white, 1.2, 0))
  p.push(statBTxt(200, 20, 'THE SUGAR-BAG SE, ANNOTATED', 12, cb.tealInk, 'middle', '700'))
  const rows: Array<[string, string, boolean]> = [
    ['n = 25', 'SE = 5/√25 = 5/5 = 1.0 g', false],
    ['n = 100', 'SE = 5/√100 = 5/10 = 0.5 g', false],
    ['the engine', '√n divides sigma — the margin rides on this SE', true],
  ]
  rows.forEach(([a, b, panel], k) => {
    const ry = 42 + k * 32
    p.push(statBRect(16, ry - 19, 368, 28, panel ? cb.panel : cb.white, cb.sep, 1.4, 3))
    p.push(statBTxt(30, ry, a, 11.5, cb.tealInk, 'start', '700'))
    p.push(statBTxt(118, ry, b, 11, cb.ink, 'start'))
  })
  p.push(statBTxt(200, 142, 'one division of sigma by √n — everything else is multiplication', 11, cb.mid, 'middle', 'normal', 'italic'))
  return statBSvg(400, 150, 'The sugar-bag standard error arithmetic: 5 divided by root 25 gives 1.0 grams and by root 100 gives 0.5 grams, with the engine row naming the one division every rung shares', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 2 — the df = 3 margin arithmetic, annotated         */
/* ------------------------------------------------------------------ */
const statBSol2 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 178, cb.white, cb.white, 1.2, 0))
  p.push(statBTxt(200, 20, 'THE df = 3 MARGIN, ANNOTATED', 12, cb.tealInk, 'middle', '700'))
  const rows: Array<[string, string, boolean]> = [
    ['spread', 's² = 3.26/3 = 1.0867 → s = √1.0867 = 1.0424', false],
    ['the SE', 'SE = s/√4 = 1.0424/2 = 0.5212', false],
    ['the margin', 't* × SE = 3.1824 × 0.5212 = 1.6587', false],
    ['the interval', '500.0 ± 1.6587 → [498.3413, 501.6587]', true],
  ]
  rows.forEach(([a, b, panel], k) => {
    const ry = 42 + k * 30
    p.push(statBRect(16, ry - 18, 368, 26, panel ? cb.panel : cb.white, cb.sep, 1.4, 3))
    p.push(statBTxt(30, ry, a, 11.5, cb.tealInk, 'start', '700'))
    p.push(statBTxt(112, ry, b, 11, cb.ink, 'start'))
  })
  p.push(statBTxt(200, 168, 's replaces sigma, t* replaces z* — the honesty tax at work', 11, cb.mid, 'middle', 'normal', 'italic'))
  return statBSvg(400, 178, 'The brewing t-interval arithmetic: s squared 1.0867, s 1.0424, standard error 0.5212, margin 3.1824 times 0.5212 equals 1.6587, giving the interval 498.3413 to 501.6587 around 500.0', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 3 — the three widths nested at one centre           */
/* ------------------------------------------------------------------ */
const statBSol3 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 196, cb.white, cb.white, 1.2, 0))
  p.push(statBTxt(200, 20, 'THE THREE WIDTHS, NESTED AT ONE CENTRE', 12, cb.tealInk, 'middle', '700'))
  // 26 px per gram, centre 210: 3.2898 → 85.6, 3.92 → 102, 5.1516 → 134
  p.push(statBLine(210, 34, 210, 150, cb.amber, 1.4, '4 4'))
  p.push(statBRect(167.2, 44, 85.6, 16, cb.panel, cb.structure, 1.8, 3))
  p.push(statBTxt(36, 56, '90%', 11.5, cb.ink, 'start', '700'))
  p.push(statBTxt(258.8, 56, '3.2898', 11, cb.tealInk, 'start'))
  p.push(statBRect(159, 82, 102, 16, cb.panel2, cb.structure, 1.8, 3))
  p.push(statBTxt(36, 94, '95%', 11.5, cb.ink, 'start', '700'))
  p.push(statBTxt(267, 94, '3.92', 11, cb.tealInk, 'start'))
  p.push(statBRect(143, 120, 134, 16, cb.panel, cb.structure, 1.8, 3))
  p.push(statBTxt(36, 132, '99%', 11.5, cb.ink, 'start', '700'))
  p.push(statBTxt(283, 132, '5.1516', 11, cb.tealInk, 'start'))
  p.push(statBTxt(200, 172, '5.1516/3.92 = 1.3142 — about 31.4% wider for 4 more confidence points.', 11, cb.mid, 'middle', 'normal', 'italic'))
  p.push(statBTxt(200, 186, 'the centre never moves; only the honesty margin grows', 11, cb.teal, 'middle'))
  return statBSvg(400, 196, 'Three nested interval widths drawn at one centre: 3.2898 for 90 percent, 3.92 for 95 percent and 5.1516 for 99 percent, the widest 1.3142 times the middle bar', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
export const lessonStatB: Lesson = {
  id: 'stat-confidence-intervals-for-means',
  number: '6.2',
  title: 'Confidence Intervals for Means',
  prerequisites: ['stat-point-estimates-and-their-properties', 'stat-students-t', 'stat-the-central-limit-engine-applied'],
  concepts: [
    'confidence interval',
    'margin of error',
    'critical value',
    'standard error',
    'degrees of freedom',
    'Student t',
    'interval width',
    'capture rate',
  ],
  objectives: [
    'Build a confidence interval for a mean from its two parts — the estimate as centre and the margin of error as half-width — and say what each part is for.',
    'Walk the sugar-bag register at all three dial clicks: SE 1.0 g, margins 1.6449/1.96/2.5758 g, intervals and widths 3.2898/3.92/5.1516 g.',
    'Read the dial honestly: state the capture identity 2Φ(1.959964) − 1 = 0.95 as a property of the recipe, and name the CLT approximation for real data.',
    'Price precision with the width ladder — 3.92/1.96/0.98 g at n = 25/100/400 — and quote the quadruple-n law as the cost of every halving.',
    'Switch doors when sigma is unknown: estimate s (1.0424 mL), set df = n − 1, pay the t∗ fattening, and build the brewing interval [498.3413, 501.6587] mL.',
  ],
  sources: ['openstax-intro-stats-ci', 'jam-ms-2026-syllabus'],
  blocks: [
    /* ============================ section 1 ========================= */
    { kind: 'heading', text: 'From One Guess to an Honest Range' },
    { kind: 'para', text: 'Build a tower of blocks. A friend asks how tall it is. You could say "12 blocks". But your count can be off by a block or two — maybe you missed one at the bottom. So you say something smarter: "about 12 blocks, give or take two." That answer is honest. It admits it can be wrong, and it says by how much. Estimating from a sample works the same way. One lonely number pretends to be sure. A **confidence interval** — a range built around the guess — tells the truth instead: the mean lives near here, within this much, and no farther.' },
    { kind: 'para', text: 'Every interval in this lesson has two parts. The centre is the estimate itself: the sample mean x̄, the best single guess the sample can give. The half-width is the give-or-take stripe. It has an official name, the **margin of error** — the distance added above and below the estimate. Add it to the centre, you get the top of the range. Subtract it, you get the bottom. Two numbers, one honest sentence.' },
    { kind: 'para', text: 'The recipe is one line of math: $\\bar{x} \\pm z^{\\ast}\\,\\sigma/\\sqrt{n}$. You have met every symbol in it already. The centre $\\bar{x}$ is the sample mean. The spread $\\sigma/\\sqrt{n}$ is the **standard error** from chapter 5 — the typical wobble of a sample mean. And $z^{\\ast}$ is the **critical value**, the number the confidence dial picks. This section builds the recipe on real data. The derivation at its end proves why it works.' },
    { kind: 'callout', tone: 'definition', title: 'Confidence interval, formally', text: 'A $C$-level confidence interval for a population mean is said to be the range $\\bar{x} \\pm z^{\\ast}\\,\\sigma/\\sqrt{n}$, where $\\bar{x}$ is the sample mean, $\\sigma/\\sqrt{n}$ is the standard error, and $z^{\\ast}$ is the critical value that leaves probability $C$ in the middle of the normal curve. The number $C$ is the confidence level — 90%, 95% or 99% in this lesson. In five-year-old words: it is your guess plus a give-or-take stripe, and the stripe is cut so the recipe catches the truth $C$ times out of 100 when you repeat it.' },
    { kind: 'para', text: 'Why not just say "502 grams"? Because the pin claims a perfection you do not own. A fresh sample gives a fresh x̄: 501.2, then 503.1, then 500.8. Each pin fights the others. The range makes peace. Every honest sample drops its pin inside a stripe built the same way, and the stripe admits what the pin hides — the wobble.' },
    { kind: 'list', marker: 'roman', items: [
      'the **centre** — the estimate x̄, the best single guess the sample can give, sitting exactly halfway along the range;',
      'the **half-width** — the margin of error $z^{\\ast}\\sigma/\\sqrt{n}$, priced from the standard error and the dial, added and subtracted to make the two ends.',
    ] },

    /* ============================ section 2 ========================= */
    { kind: 'heading', text: 'The Confidence Interval, Built' },
    { kind: 'para', text: 'Time to build one for real. Meet a sugar-packing line. Every bag it fills lands near 500 grams, and the machine\u2019s wobble has been measured for years: sigma = 5 g, known and trusted. Today\u2019s check weighs n = 25 bags and finds x̄ = 502 g. That is the whole register — three numbers: 5, 25 and 502. Every digit below can be re-checked by hand.' },
    { kind: 'para', text: 'The standard error comes first, because the margin stands on it. Chapter 5\u2019s engine says a mean of n draws wobbles like sigma over √n. So the SE is $\\sigma/\\sqrt{n} = 5/\\sqrt{25} = 5/5 = 1.0$ g. One whole gram: that is how far a 25-bag mean typically strays from the true fill. The SE is the raw wobble. The margin will scale it.' },
    { kind: 'para', text: 'Now turn the dial to 95%. The critical value is $z^{\\ast} = 1.9600$ — the number with 95% of the bell between −z∗ and +z∗. The margin is $z^{\\ast} \\times \\mathrm{SE} = 1.9600 \\times 1.0 = 1.96$ g. So the interval is $502 \\pm 1.96$: from 500.04 up to 503.96 g. Four numbers built it — 502, 5, 25 and 1.9600. Nothing else came in.' },
    { kind: 'table', caption: 'The sugar-bag register priced three ways: sigma = 5 g known, n = 25, x̄ = 502 g, SE = 1.0 g. Each row is one dial setting — the critical value it picks, the margin it buys, the interval it draws and the interval\u2019s full width.', head: ['Dial', 'z∗', 'Margin (g)', 'Interval (g)', 'Width (g)'], rows: [
      ['90%', '1.6449', '1.6449', '[500.355, 503.645]', '3.2898'],
      ['95%', '1.9600', '1.96', '[500.04, 503.96]', '3.92'],
      ['99%', '2.5758', '2.5758', '[499.424, 504.576]', '5.1516'],
    ] },
    { kind: 'figure', caption: 'The anatomy of all three intervals on one number line: the estimate 502 g sits at the centre of every bar, and only the half-width changes — 1.6449, 1.96 and 2.5758 grams make widths 3.2898, 3.92 and 5.1516. Same centre, growing honesty stripe.', svg: statBFig1() },
    { kind: 'para', text: 'Read the figure and the table together; the anatomy is small. The centre never moves: 502 g at every dial click. The width is the only thing the dial owns, and it obeys one law: width = 2 × z∗ × SE. Double the margin, you double the width. The units ride along — grams here, minutes in a commute study, dollars in a price survey. That is why a manager can read an interval without a translator.' },
    { kind: 'para', text: 'Say the interval out loud, the way the line would: "the mean fill sits between 500.04 and 503.96 grams." Notice the subject. It is the MEAN, not one bag. Bags wander 5 g — that is sigma\u2019s story. The mean of 25 bags wanders 1 g — that is the SE\u2019s story. The stripe speaks for the mean alone. Mixing the two subjects is the oldest reading error in this trade, and the anatomy above keeps them apart by design.' },
    { kind: 'callout', tone: 'definition', title: 'Margin of error, formally', text: 'The margin of error is said to be the quantity $m = z^{\\ast}\\,\\sigma/\\sqrt{n}$ — the critical value times the standard error — the fixed distance added to and subtracted from the estimate to form the interval\u2019s two ends. In five-year-old words: it is the number you say after "give or take". A bigger wobble or a higher dial makes it grow; more bags makes it shrink.' },
    { kind: 'example', title: 'Build the 95% interval for the sugar bags', steps: [
      'Sol. The SE first: $\\sigma/\\sqrt{n} = 5/\\sqrt{25} = 1.0$ g — the raw wobble of a 25-bag mean.',
      'Now, the dial: 95% gives $z^{\\ast} = 1.9600$, so the margin is $1.9600 \\times 1.0 = 1.96$ g.',
      'So, the ends: $502 - 1.96 = 500.04$ and $502 + 1.96 = 503.96$ — the interval [500.04, 503.96] g.',
      'Check, the width: $503.96 - 500.04 = 3.92 = 2 \\times 1.96$ — twice the margin, as the anatomy law says.',
      'Hence the line can report: the mean fill is between 500.04 and 503.96 g, built at the 95% dial.',
    ], answer: '[500.04, 503.96] g — centre 502, margin 1.96, width 3.92' },
    { kind: 'formula', name: 'The z-interval for a mean (sigma known)', latex: '\\bar{x} \\pm z^{\\ast}\\,\\frac{\\sigma}{\\sqrt{n}}', note: 'Centre x̄, half-width z∗ × SE. The sugar-bag register: 502 ± 1.9600 × 1.0 = [500.04, 503.96] g at the 95% dial.' },
    { kind: 'para', text: 'The recipe deserves its proof, not just its use. The derivation below runs the engine of chapter 5 backwards: the bell assigns probability C to the middle stripe, and algebra turns that stripe into one around the estimate. Watch step 4 especially. The interval ends up with random ends around a FIXED target — mu sits still while the stripe moves. That flip is where the whole reading discipline of 6.4 will grow from.' },
    { kind: 'derivation', title: 'The interval, inverted from the engine', statement: 'Suppose the CLT engine holds, so $\\bar{x}$ is approximately normal with mean $\\mu$ and standard error $\\sigma/\\sqrt{n}$. Then the recipe $\\bar{x} \\pm z^{\\ast}\\sigma/\\sqrt{n}$ captures $\\mu$ with confidence $C$.', steps: [
      { label: 'Lend the shape', formula: '\\bar{x} \\approx \\mathrm{Normal}\\left(\\mu,\\ \\sigma^2/n\\right)', explanation: 'Chapter 5\u2019s central limit engine is the licence: with enough draws, the sample mean\u2019s distribution is a bell centred on mu with spread sigma over root n.' },
      { label: 'Standardise the distance', formula: 'P\\left(-z^{\\ast} \\le \\dfrac{\\bar{x}-\\mu}{\\sigma/\\sqrt{n}} \\le z^{\\ast}\\right) = C', explanation: 'Divide the miss by the SE and the bell becomes the standard Z. The middle C of it lies between −z∗ and +z∗ — that is exactly what z∗ means.' },
      { label: 'Undo the division', formula: '-z^{\\ast}\\,\\tfrac{\\sigma}{\\sqrt{n}} \\le \\bar{x}-\\mu \\le z^{\\ast}\\,\\tfrac{\\sigma}{\\sqrt{n}}', explanation: 'Multiply all three sides by the SE — positive, so the inequality arrows stay put. The miss is at most one margin either way, with probability C.' },
      { label: 'Isolate mu', formula: '\\bar{x} - z^{\\ast}\\tfrac{\\sigma}{\\sqrt{n}} \\ \\le \\ \\mu \\ \\le \\ \\bar{x} + z^{\\ast}\\tfrac{\\sigma}{\\sqrt{n}}', explanation: 'Add x̄ everywhere, then read the chain as "mu inside". The random centre became fixed ends around the fixed target — the interval is born.' },
    ], result: 'So the capturing range is $\\bar{x} \\pm z^{\\ast}\\,\\sigma/\\sqrt{n}$: centre $\\bar{x}$, half-width $z^{\\ast}\\,\\mathrm{SE}$ — and the confidence $C$ belongs to the recipe, as section 3 will insist.' },

    /* ============================ section 3 ========================= */
    { kind: 'heading', text: 'The Confidence Dial' },
    { kind: 'para', text: 'A shower tap has one dial. Turn it and the water changes. The confidence interval has a dial too, and it does not set temperature — it sets how sure you demand to be. Three clicks matter in this book: 90%, 95% and 99%. Each click picks its own critical value: $z^{\\ast} = 1.6449$, then $1.9600$, then $2.5758$. Each value stretches the stripe by its own amount.' },
    { kind: 'para', text: 'The table above priced all three clicks. Watch the widths: 3.2898, then 3.92, then 5.1516 g. The 99% stripe is the widest — $5.1516/3.92 = 1.3142$ times the 95% stripe, about 31.4% wider. Why? Higher confidence must catch the truth even when the sample strays far. Far strays need a longer stripe. So confidence is bought with width, and width is usefulness spent.' },
    { kind: 'callout', tone: 'insight', title: 'The dial tradeoff', text: 'Push the dial up and two things happen at once: the stripe grows more trustworthy and less useful. The 99% stripe [499.424, 504.576] is so wide it barely sorts 500 from 504 — you knew that much already. The 90% stripe is tight but misses one sample in ten. Most working science parks at 95% and buys width back with data instead — which is the ladder of section 4.' },
    { kind: 'para', text: 'Where do the z∗ numbers come from? The normal engine answers exactly. The erf-exact 95% point is 1.959964 — tables round it to 1.9600 — and it satisfies a small identity: $2\\,\\Phi(1.959964) - 1 = 0.95$. In words: the bell holds 95% of itself between ±1.959964 standard errors. So a recipe built at that dial catches mu on 95% of honest samples. The identity is exact for the bell. Real data only borrows the bell — the CLT licence of 5.2 — so for real registers the capture rate is the approximation the licence permits, and honest writing names it so.' },
    { kind: 'callout', tone: 'theorem', title: 'The capture identity', text: 'For the normal engine the capture identity is exact: $2\\,\\Phi(z^{\\ast}) - 1 = C$, erf-verified at the 95% point — $2\\,\\Phi(1.959964) - 1 = 0.95$. The identity is what makes "95% confidence" a statement about the recipe: build the stripe the same way on every sample, and 95% of the stripes catch mu. For a real finite register the bell is borrowed under the CLT licence, so the capture rate carries that approximation\u2019s honesty — exact machinery, approximate loan, named as such.' },
    { kind: 'para', text: 'Notice what the dial does not say. "95%" is not a promise that this stripe holds the truth. This sample made one stripe. The true mean is fixed, and the stripe either holds it or misses it. The 95% lives in the method — across many samples, the recipe\u2019s hit rate. Lesson 6.4 turns that discipline into a full toolkit. Here, hold the shape of it.' },
    { kind: 'para', text: 'What does a miss look like? The recipe draws 25 bags, computes its stripe, and the true mean lands just outside — a tail event the dial permitted. At 95%, about five honest samples in a hundred miss this way. That is not sloppiness. It is the price the dial posted in advance. The stripe never promises perfection. It promises a rate, and the rate includes its misses.' },
    { kind: 'callout', tone: 'warn', title: 'One stripe is not 95% likely', text: 'Saying "there is a 95% chance mu is in [500.04, 503.96]" spends confidence on the wrong object — this one interval. The procedure owns the probability, not the product: 95% is the long-run capture rate of stripes built this way. The swap is the single most common reading error in this chapter, and 6.4 exists to drill it. When you feel tempted, move the probability back to the recipe.' },

    /* ============================ section 4 ========================= */
    { kind: 'heading', text: 'The Width Ladder and Its Price' },
    { kind: 'para', text: 'There is a second knob besides the dial: the sample size n. It hides inside the SE. Weigh 100 bags instead of 25 and the SE falls from 1.0 to 0.5 g. The margin falls with it, and the 95% width falls to 1.96 g. A tighter stripe was bought with nothing but more bags. The ladder below prices every rung of that purchase.' },
    { kind: 'table', caption: 'The width ladder at the 95% dial, sigma = 5 g: the SE falls as 5/√n and the width — twice the margin — falls with it. Each halving costs a quadrupling of bags.', head: ['n (bags)', '√n', 'SE = 5/√n (g)', '95% width = 2 × 1.96 × SE (g)'], rows: [
      ['25', '5', '1.0', '3.92'],
      ['100', '10', '0.5', '1.96'],
      ['400', '20', '0.25', '0.98'],
    ] },
    { kind: 'figure', caption: 'The width ladder drawn as falling bars: 3.92 g at n = 25, 1.96 g at n = 100, 0.98 g at n = 400, each bracket marking a halving. The bars are the square-root law made visible — every halving rides on a quadrupling.', svg: statBFig2() },
    { kind: 'para', text: 'Read the ladder\u2019s price. To halve the width, quadruple the bags: 25 → 100 takes 3.92 to 1.96 g, and 100 → 400 takes 1.96 to 0.98 g. That is chapter 5\u2019s square-root law wearing interval clothes. The SE scales as 1/√n, so the width scales as 1/√n too. Halving sounds cheap until you price it: fourfold data, every single time. A tenfold tighter stripe costs a hundredfold.' },
    { kind: 'list', marker: 'roman', items: [
      'the **dial** — raise C and z∗ grows: 1.6449 → 1.9600 → 2.5758. The confidence knob, paid in width;',
      'the **sample size** — quadruple n, halve the width: 3.92 → 1.96 → 0.98 g. The data knob, paid in money and time;',
      '**sigma itself** — a steadier machine shrinks every stripe at once. The engineering knob, paid in process improvement, not statistics.',
    ] },
    { kind: 'para', text: 'The ladder\u2019s price is why sample-size planning is a real question. How many bags must today\u2019s check weigh, so the 95% stripe is no wider than 2 g? Section 6.3 turns the ladder around and solves for n. Here, hold the law: precision is bought quadratically in data, and no dial click can substitute for it.' },
    { kind: 'formula', name: 'The quadruple-n width law', latex: '\\mathrm{width}(4n) = \\tfrac{1}{2}\\,\\mathrm{width}(n)', note: 'At a fixed dial, quadrupling the sample halves the interval\u2019s width — the sugar-bag ladder: 3.92 → 1.96 → 0.98 g at n = 25 → 100 → 400.' },

    /* ============================ section 5 ========================= */
    { kind: 'heading', text: 'When Sigma Is Unknown: Student\u2019s t' },
    { kind: 'para', text: 'Now the honest complication. The sugar line knew sigma from years of records. Most days you are not so lucky. Meet a brewing line: it fills batches, and nobody has a trusted sigma for the fill volume. Today the quality check pulls just four fills: 501.2, 498.7, 500.3 and 499.8 mL. Four numbers — and both sigma and mu are unknown. A new door must open.' },
    { kind: 'para', text: 'The sample must pay its own way. Its mean is $\\bar{x} = 2000/4 = 500.0$ mL. The deviations are +1.2, −1.3, +0.3 and −0.2, and their squares sum to 3.26. So the sample variance is $s^2 = 3.26/3 = 1.0867$ and the sample SD is $s = \\sqrt{1.0867} = 1.0424$ mL. Now the SE itself must be estimated: $s/\\sqrt{4} = 1.0424/2 = 0.5212$ mL. An estimated wobble wobbles too — and that extra uncertainty wants payment.' },
    { kind: 'table', caption: 'The brewing register: four batch fills, their deviations from x̄ = 500.0 mL and their squares. The sum of squares 3.26, divided by df = 3, gives s² = 1.0867 and s = 1.0424 mL.', head: ['Fill (mL)', 'Deviation', 'Squared deviation'], rows: [
      ['501.2', '+1.2', '1.44'],
      ['498.7', '−1.3', '1.69'],
      ['500.3', '+0.3', '0.09'],
      ['499.8', '−0.2', '0.04'],
    ] },
    { kind: 'para', text: 'The divisor 3 is not a typo. It is n − 1, the **degrees of freedom** — the count of independent deviations the sample still owns. Say it the child way: four fills must first spend one number to name their own centre, the mean 500.0. What is left to measure spread is three, not four. Lesson 5.3 built a whole distribution on this spending; here the count sets the dial reading.' },
    { kind: 'callout', tone: 'definition', title: 'Degrees of freedom, formally', text: 'The degrees of freedom of a sample-based estimate are said to be the number of independent pieces of information it carries — for the sample variance $s^2$ with divisor $n-1$, that count is $n-1$, one piece having been spent fitting the sample mean before spread could be measured. In five-year-old words: if four friends must first agree on a meeting spot, only three pockets of wiggle-room remain for choosing the route. The t curve\u2019s fatness is set by that count.' },
    { kind: 'para', text: 'With s in for sigma, the bell tables stop being exact. The estimated SE adds wobble to the wobble, so the tails must thicken to pay. The 95% point of the t curve at df = 3 is $t^{\\ast} = 3.1824$ — tables print 3.182 — vastly fatter than z∗ = 1.9600. The ratio is $3.1824/1.959964 = 1.4166$: a 41.66% honesty tax at four fills. So the 95% interval is $500.0 \\pm 3.1824 \\times 0.5212 = 500.0 \\pm 1.6587$, running from 498.3413 to 501.6587 mL. At the 90% dial, $t^{\\ast} = 2.3534$ gives the stripe [498.7734, 501.2266].' },
    { kind: 'figure', caption: 'The brewing intervals on a number line from 497.5 to 502.5 mL: the 95% stripe [498.3413, 501.6587] and the 90% stripe [498.7734, 501.2266], both centred on x̄ = 500.0 and both catching the 500 target. The df = 3 t∗ stretches both stripes well past what z∗ would have drawn.', svg: statBFig4() },
    { kind: 'example', title: 'Build the 95% t interval for the brewing line', steps: [
      'Sol. The centre: the four fills 501.2, 498.7, 500.3, 499.8 give $\\bar{x} = 2000/4 = 500.0$ mL.',
      'Now, the spread: deviations +1.2, −1.3, +0.3, −0.2 square to 3.26, so $s^2 = 3.26/3 = 1.0867$ and $s = 1.0424$ mL.',
      'So, the SE: $s/\\sqrt{4} = 1.0424/2 = 0.5212$ mL — the estimated wobble of the four-fill mean.',
      'Check, the dial: at df = n − 1 = 3 the 95% t∗ is 3.1824 (tables print 3.182), so the margin is $3.1824 \\times 0.5212 = 1.6587$ mL.',
      'Hence $500.0 \\pm 1.6587$ runs from 498.3413 to 501.6587 mL — the honest 95% stripe for the fill mean.',
    ], answer: '[498.3413, 501.6587] mL — centre 500.0, margin 1.6587 at df = 3' },
    { kind: 'table', caption: 'The 95% t∗ table this book prices by: closed forms for df 1 and 2, symmetric Simpson elsewhere, cross-checked against scipy to 3 dp. Note the collapse — 12.706 at df = 1 falls to 2.228 by df = 10 and 1.984 by df = 100, nearly z∗.', head: ['df', 't∗ (95%)', 'df', 't∗ (95%)'], rows: [
      ['1', '12.706', '6', '2.447'],
      ['2', '4.303', '7', '2.365'],
      ['3', '3.182', '8', '2.306'],
      ['4', '2.776', '9', '2.262'],
      ['5', '2.571', '10', '2.228'],
      ['30', '2.042', '100', '1.984'],
    ] },
    { kind: 'para', text: 'The table prints the 3-dp values that tables love to carry. The engine keeps four digits: 3.1824 at df 3, 2.7764 at df 4, 2.2622 at df 9, 2.0423 at df 30 and 1.9840 at df 100. This lesson prices its margins with the four-digit values. The brewing margin below uses 3.1824, not 3.182, for exactly that reason — the third digit would shave the stripe without telling you.' },
    { kind: 'para', text: 'The tax fades fast as samples grow. Priced against the engine z∗ = 1.959964, the ratio t∗/z∗ runs 1.4166 at df = 4, 1.1542 at df = 9, 1.0420 at df = 30 and 1.0122 at df = 100. That ladder is the lesson\u2019s mercy. With thirty-plus draws the tax is a rounding error. With a hundred it has all but vanished. Small samples pay full fare; big ones barely tip.' },
    { kind: 'figure', caption: 'The honesty tax drawn: bars of t∗/z∗ at df = 4, 9, 30 and 100 — 1.4166, 1.1542, 1.0420, 1.0122 — collapsing onto the dashed ratio-1.0000 line. The fattening is a small-sample problem, and it dissolves as df grows.', svg: statBFig3() },
    { kind: 'callout', tone: 'historical', title: 'Gosset, Guinness and the small samples', text: 'William Sealy Gosset faced exactly this register: a Dublin brewery, few barrels per batch, unknown spread, decisions to make anyway. His 1908 paper priced the fattened tails — published under the pen name "Student", because the brewery discouraged bylines. Lesson 5.3 told that story and built the distribution. This lesson spends it: every t∗ read from the table above is a ride on Gosset\u2019s curve.' },
    { kind: 'derivation', title: 'The t interval, s in for sigma', statement: 'When $\\sigma$ is unknown and the sample is small, the interval $\\bar{x} \\pm t^{\\ast}\\, s/\\sqrt{n}$ at $n-1$ degrees of freedom captures $\\mu$ with confidence $C$.', steps: [
      { label: 'Estimate the spread', formula: 's^2 = \\tfrac{1}{n-1}\\sum_{i=1}^{n}(x_i - \\bar{x})^2', explanation: 'The sample variance with divisor n − 1 estimates sigma²; chapter 2\u2019s divisor choice is exactly what makes the estimate honest about its own spending.' },
      { label: 'Estimate the SE', formula: '\\mathrm{SE} = \\dfrac{s}{\\sqrt{n}}', explanation: 's stands in for sigma in the standard error — but the stand-in itself wobbles from sample to sample, and that wobble must be paid.' },
      { label: 'Standardise with the stand-in', formula: 't = \\dfrac{\\bar{x}-\\mu}{s/\\sqrt{n}} \\sim t_{n-1}', explanation: 'Dividing by an ESTIMATED spread thickens the tails: Gosset\u2019s 1908 curve, indexed by df = n − 1. This is the price of not knowing sigma.' },
      { label: 'Read the dial off the t table', formula: 'P\\left(-t^{\\ast} \\le t \\le t^{\\ast}\\right) = C', explanation: 'The t table answers where the middle C sits for your df — at df = 3 and C = 0.95, t∗ = 3.1824, fatter than any z∗.' },
    ], result: 'So the honest stripe is $\\bar{x} \\pm t^{\\ast}\\, s/\\sqrt{n}$: for the four fills, $500.0 \\pm 3.1824 \\times 0.5212 = 500.0 \\pm 1.6587$ mL — $[498.3413,\\ 501.6587]$.' },
    { kind: 'formula', name: 'The t-interval for a mean (sigma unknown)', latex: '\\bar{x} \\pm t^{\\ast}\\,\\frac{s}{\\sqrt{n}}, \\quad \\mathrm{df} = n - 1', note: 'Brewing register: 500.0 ± 3.1824 × 0.5212 = [498.3413, 501.6587] mL at 95%, df = 3. At 90%: t∗ = 2.3534 gives [498.7734, 501.2266].' },

    /* ============================ section 6 ========================= */
    { kind: 'heading', text: 'Two Doors, and What the Range Still Cannot Say' },
    { kind: 'para', text: 'Stand back and see the two doors side by side. The known-sigma door: sigma comes from history, a spec sheet or years of machine records — use z∗ and the bell. The t door: sigma must be squeezed from the same small sample — use s, df = n − 1 and the fattened t∗. Which door is honest is not taste. It is bookkeeping. If sigma was truly known before today\u2019s sample existed, walk the first door. If sigma is estimated from the sample itself, the t door is the only honest one — the tax is real, and t∗ collects it.' },
    { kind: 'para', text: 'And one more honesty: the stripe cannot say everything. It says where the mean plausibly sits. It does not say most bags land there — that is sigma\u2019s story. It does not say this batch is good enough — that is a decision, not a range. Reading an interval well is its own craft: what 95% means, what it does not, how not to over-speak. Lesson 6.4 owns that discipline and drills it hard.' },
    { kind: 'para', text: 'Next come the exercises. They ask you to name the two parts, rebuild the sugar-bag stripes at all three dial clicks, walk the brewing line\u2019s t arithmetic, price the width ladder, and argue when each door is the honest one. Keep the pinned numbers near. Every answer lives in the register you have now checked twice.' },
    { kind: 'para', text: 'One habit will carry you through the exercises and beyond: name the door before you compute. Ask first — was sigma known before this sample existed? The answer chooses z∗ or t∗ for you, and every number that follows changes with it: 1.9600 against 3.1824 in the two registers here, [500.04, 503.96] against [498.3413, 501.6587]. Same dial, similar data size — different doors, different stripes. The bookkeeping IS the statistics.' },
    { kind: 'terms', items: [
      { term: 'confidence interval', def: 'A range built around an estimate — here x̄ ± z∗σ/√n or x̄ ± t∗s/√n — designed so the recipe that makes it captures the true mean on C% of honest samples; the centre is the estimate, the half-width is the margin of error.' },
      { term: 'margin of error', def: 'The quantity m = z∗σ/√n (or t∗s/√n): critical value times standard error; the give-or-take distance added and subtracted from the estimate to make the interval\u2019s ends. Doubled, it is the full width.' },
      { term: 'critical value', def: 'The dial\u2019s number: z∗ = 1.6449, 1.9600, 2.5758 at the 90/95/99% clicks of the normal engine, or the t-table value t∗ at (C, df) — chosen so the middle C of the curve lies between ±value.' },
      { term: 'standard error', def: 'The typical wobble of the sample mean: σ/√n when sigma is known, s/√n when estimated; the raw material the margin scales. Chapter 5\u2019s engine, carried into inference.' },
      { term: 'degrees of freedom', def: 'The count of independent pieces a sample-based estimate owns — df = n − 1 for s², one piece spent naming the sample mean; it sets which fattened t curve, and so which t∗, the interval must use.' },
      { term: 'Student\u2019s t', def: 'The fattened-tailed curve Gosset ("Student", 1908) derived for a mean standardised by an estimated spread s/√n; indexed by df, it pays the honesty tax and converges to the normal as df grows.' },
      { term: 'interval width', def: 'The full length of the stripe, 2 × margin = 2z*σ/√n; obeys width = 2 × z∗ × SE and the quadruple-n law width(4n) = ½ width(n). Confidence and precision pull it in opposite directions.' },
      { term: 'capture rate', def: 'The long-run share of honest samples whose intervals contain mu — 95% for the 95% dial: exact for the normal engine (2Φ(1.959964) − 1 = 0.95), a CLT approximation for real registers; a property of the recipe, never of one stripe.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Where the exams price this lesson', text: 'AP Statistics units 7–8 own this craft: constructing and interpreting z- and t-intervals for a mean is a free-response staple, and the reading discipline — what 95% does not say — is a recurring rubric line. A-Level and IB statistics ask the same construction with the same tables. JEE\u2019s statistics unit prices the SE arithmetic: margin = z∗ × σ/√n is a ready two-mark question. IIT JAM MS Section 9 names "confidence intervals and confidence coefficient" among its estimation lines, and its t-distribution items lean on exactly the df bookkeeping this lesson taught.' },

    /* ============================ exercises ========================= */
    { kind: 'exercises', title: 'Exercises 6.2', sets: [
      { level: 'L1', questions: [
        { q: 'Name the two parts of a confidence interval and say, in your own words, what each part is for.',
          solution: [
            'Sol. Part one is the centre: the estimate x̄, the best single guess the sample can give — 502 g in the sugar register.',
            'Now, part two is the half-width: the margin of error $z^{\\ast}\\sigma/\\sqrt{n}$, the give-or-take stripe added above and below the centre.',
            'So, the centre says where we guess; the half-width says how much guessing wobble we admit — [500.04, 503.96] is centre 502 wearing a ± 1.96 stripe.',
            'Hence one interval, two honest jobs: the centre aims, the margin admits.',
          ],
          answer: 'Centre = the estimate x̄; half-width = the margin of error z∗σ/√n — aim plus admitted wobble.' },
        { q: 'With no computation, explain why a 99% interval is "more honest but less useful" than a 95% one on the same data.',
          solution: [
            'Sol. More honest: the 99% dial demands a stripe that catches the truth even when the sample strays far — its z∗ is 2.5758 against 1.9600.',
            'Now, the price: the width grows from 3.92 to 5.1516 g in the sugar register — a ratio of $5.1516/3.92 = 1.3142$, about 31.4% wider.',
            'So, less useful: a stripe from 499.424 to 504.576 g barely sorts 500 from 504 — it covers so much that it pins down little.',
            'Hence confidence and precision pull one stripe in opposite directions: you choose the dial\u2019s seat, and pay width for every click up.',
          ],
          answer: '99% buys capture (z∗ 2.5758 vs 1.9600) with width (5.1516 vs 3.92 g) — more honest, less pinning.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The sugar-bag register: sigma = 5 g known, n = 25 bags. Compute the standard error of the mean.',
          solution: [
            'Sol. Chapter 5\u2019s engine: $\\mathrm{SE} = \\sigma/\\sqrt{n}$ — the wobble of a mean of n draws.',
            'Now, substitute: $\\mathrm{SE} = 5/\\sqrt{25} = 5/5 = 1.0$ g.',
            'So, a 25-bag mean typically strays 1.0 g from the true fill — the raw wobble the margin will scale.',
            'Check, the ladder: at n = 100 the SE would be $5/\\sqrt{100} = 0.5$ g — quadruple the bags, halve the wobble.',
            'Hence SE = 1.0 g, the number every sugar-bag margin in this lesson stands on.',
          ],
          figures: [{ svg: statBSol1(), caption: 'The sugar-bag SE annotated: 5/√25 = 1.0 g at n = 25 and 5/√100 = 0.5 g at n = 100 — one division of sigma by √n, and the margin rides on whatever it returns.' }],
          answer: 'SE = 5/√25 = 1.0 g.' },
        { q: 'Same register: today\u2019s 25 bags give x̄ = 502 g and the dial sits at 95% (z∗ = 1.9600). Build the interval.',
          solution: [
            'Sol. The margin: $z^{\\ast}\\,\\mathrm{SE} = 1.9600 \\times 1.0 = 1.96$ g.',
            'Now, the ends: $502 - 1.96 = 500.04$ and $502 + 1.96 = 503.96$.',
            'So, the 95% interval is [500.04, 503.96] g — centre 502, width 3.92.',
            'Check, the anatomy: width = 2 × margin = 2 × 1.96 = 3.92 g — the law holds.',
            'Hence the line reports: mean fill between 500.04 and 503.96 g at the 95% dial.',
          ],
          answer: '[500.04, 503.96] g — margin 1.96, width 3.92.' },
        { q: 'At n = 100 bags the 95% width is 1.96 g. What exactly halved it from the n = 25 width of 3.92 g?',
          solution: [
            'Sol. The width rides on the SE: width $= 2 \\times 1.96 \\times \\sigma/\\sqrt{n}$.',
            'Now, the SE at n = 100: $\\sigma/\\sqrt{n} = 5/10 = 0.5$ g — half the n = 25 value of 1.0 g.',
            'So, the width halves too: $2 \\times 1.96 \\times 0.5 = 1.96$ g — the √n division is what halved it.',
            'Check, the price: n grew 25 → 100, a factor of 4, and √4 = 2 — the quadruple-n law at work.',
            'Hence quadrupling the bags halved the width: 3.92 → 1.96 g.',
          ],
          answer: 'The SE halved (5/√100 = 0.5 vs 1.0 g) because n quadrupled — width 3.92 → 1.96 g.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Build BOTH the 90% and the 99% intervals for the sugar-bag register (SE = 1.0 g, x̄ = 502 g).',
          solution: [
            'Sol. The 90% dial: z∗ = 1.6449, so the margin is $1.6449 \\times 1.0 = 1.6449$ g and $502 \\pm 1.6449$ = [500.355, 503.645] g.',
            'Now, the 99% dial: z∗ = 2.5758, so the margin is 2.5758 g and $502 \\pm 2.5758$ = [499.424, 504.576] g.',
            'So, the widths: 3.2898 and 5.1516 g — the dial clicks stretch the stripe around the fixed centre 502.',
            'Hence 90%: [500.355, 503.645] g; 99%: [499.424, 504.576] g — same centre, honesty bought with width.',
          ],
          answer: '90%: [500.355, 503.645] g; 99%: [499.424, 504.576] g — widths 3.2898 and 5.1516.' },
        { q: 'Explain, using the critical values, why the 99% stripe is wider than the 95% stripe for the same sample.',
          solution: [
            'Sol. The dial is the only thing that changed: the SE stays 1.0 g and the centre stays 502 g.',
            'Now, the critical values: 99% needs z∗ = 2.5758, because 99% of the bell sits between ±2.5758 SEs; 95% needs only 1.9600.',
            'So, the margins scale with z∗: 2.5758 g against 1.96 g — the 99% stripe is $5.1516/3.92 = 1.3142$ times as wide.',
            'Hence wider, because the dial must catch the truth even on far-straying samples — and far strays need a longer stripe.',
          ],
          answer: 'z∗ grows 1.9600 → 2.5758, so the margin grows 1.96 → 2.5758 g and the width 3.92 → 5.1516 g.' },
        { q: 'State the capture identity in words, and say honestly what changes for a real register like the sugar bags.',
          solution: [
            'Sol. For the normal engine the identity is exact: $2\\Phi(1.959964) - 1 = 0.95$ — the bell puts 95% of itself between ±1.959964 standard errors.',
            'Now, in words: build the 95% stripe the same way on every honest sample, and 95% of those stripes catch mu — the rate belongs to the recipe.',
            'So, for real data the bell is borrowed: the CLT licence (5.2) makes x̄ approximately normal, so the 0.95 capture rate inherits that approximation — exact machinery, honest loan.',
            'Hence quote the capture rate as the procedure\u2019s long-run hit rate — carried by the identity for the bell, and by the CLT approximation for registers like the bags.',
          ],
          answer: '2Φ(1.959964) − 1 = 0.95 exactly for the bell; for real registers the rate rides the CLT approximation.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The brewing register: four fills 501.2, 498.7, 500.3, 499.8 mL. Compute s² and s from them.',
          solution: [
            'Sol. The centre: $\\bar{x} = (501.2 + 498.7 + 500.3 + 499.8)/4 = 2000/4 = 500.0$ mL.',
            'Now, the deviations: +1.2, −1.3, +0.3, −0.2 — they sum to 0 and square to 1.44 + 1.69 + 0.09 + 0.04 = 3.26.',
            'So, the sample variance: $s^2 = 3.26/(n-1) = 3.26/3 = 1.0867$, and $s = \\sqrt{1.0867} = 1.0424$ mL.',
            'Check, the divisor: df = n − 1 = 3 — one freedom spent naming the mean, chapter 2\u2019s honest divisor.',
            'Hence s² = 1.0867 and s = 1.0424 mL — the sample pays its own spread.',
          ],
          answer: 's² = 3.26/3 = 1.0867, s = 1.0424 mL.' },
        { q: 'Build the 95% t interval for the brewing fill mean (x̄ = 500.0 mL, s = 1.0424 mL, n = 4, df = 3).',
          solution: [
            'Sol. The SE: $s/\\sqrt{4} = 1.0424/2 = 0.5212$ mL.',
            'Now, the dial: at df = 3 the 95% t∗ is 3.1824 (tables print 3.182) — the fattened tails of Gosset\u2019s curve.',
            'So, the margin: $3.1824 \\times 0.5212 = 1.6587$ mL, and the interval is $500.0 \\pm 1.6587$ = [498.3413, 501.6587] mL.',
            'Check, the honest comparison: z∗ would have given a margin of $1.9600 \\times 0.5212 = 1.0216$ mL — the stripe [498.98, 501.02] — so the t∗ tax widened it to [498.3413, 501.6587].',
            'Hence [498.3413, 501.6587] mL — the honest 95% stripe when sigma is unknown at df = 3.',
          ],
          figures: [{ svg: statBSol2(), caption: 'The df = 3 margin arithmetic annotated: s² = 1.0867 from sum of squares 3.26, s = 1.0424, SE = 0.5212, then margin 3.1824 × 0.5212 = 1.6587 — landing on [498.3413, 501.6587] around 500.0.' }],
          answer: '[498.3413, 501.6587] mL — margin 3.1824 × 0.5212 = 1.6587 at df = 3.' },
        { q: 'Why is t∗ = 3.182 at df = 3 so much bigger than z∗ = 1.9600? Name the mechanism, not just the fact.',
          solution: [
            'Sol. The mechanism is the estimated spread: dividing by s/√n — an estimate that itself wobbles — fattens the tails of the standardised curve.',
            'Now, at df = 3 the sample spent 1 of its 4 freedoms naming the mean, so s rests on just 3 independent deviations — an unsteady stand-in for sigma.',
            'So, the tails must thicken to keep the middle C honest: t∗ = 3.1824 against z∗ = 1.9600 — a ratio of $3.1824/1.959964 = 1.4166$, a 41.66% honesty tax.',
            'Hence the fattening is the price of not knowing sigma at tiny n — the t table collects it, and Gosset\u2019s 1908 curve explains it (5.3).',
          ],
          answer: 'Estimated spread adds wobble to the wobble; df = 3 tails fatten — t∗ 3.1824 vs z∗ 1.9600, ratio 1.4166.' },
      ] },
      { level: 'L5', questions: [
        { q: 'At the 95% dial with sigma = 5 g, how many bags halve the width from 3.92 g to 1.96 g — and what law says so?',
          solution: [
            'Sol. The width scales as 1/√n, so halving needs √n to double — and that means n must quadruple.',
            'Now, the ladder: n = 25 → 100 gives width 3.92 → 1.96 g, exactly the halving asked.',
            'So, the quadruple-n law prices it: 4 times the bags for half the width — and 1.96 → 0.98 g would cost 100 → 400 again.',
            'Hence 100 bags halve the width; the price of precision is quadratic in the tightness demanded.',
          ],
          answer: 'Quadruple n: 25 → 100 bags — width(4n) = ½ width(n), 3.92 → 1.96 g.' },
        { q: 'Price the dial click from 95% to 99% for the sugar register: what is the width ratio, and what percentage does the click cost?',
          solution: [
            'Sol. The widths are pinned: 5.1516 g at 99% against 3.92 g at 95% — same SE, same centre, bigger z∗.',
            'Now, the ratio: $5.1516/3.92 = 1.3142$ — the 99% stripe is 1.3142 times the 95% stripe.',
            'So, the percentage: about 31.4% wider — the price of 4 more confidence points.',
            'Check, the source: the ratio is exactly $z_{99}/z_{95} = 2.5758/1.9600 = 1.3142$ — only the dial changed.',
            'Hence the click costs 31.4% of width; buying capture with data instead is the quadruple-n ladder\u2019s game.',
          ],
          figures: [{ svg: statBSol3(), caption: 'The three widths nested at one centre: 3.2898 (90%), 3.92 (95%) and 5.1516 g (99%) — the widest 1.3142 times the middle bar, the 31.4% click from 95% to 99% drawn to scale.' }],
          answer: 'Width ratio 5.1516/3.92 = 1.3142 — about 31.4% wider for 4 more confidence points.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive the interval recipe $\\bar{x} \\pm z^{\\ast}\\sigma/\\sqrt{n}$ from the CLT engine, naming the step where the probability lands on the procedure.',
          solution: [
            'Sol. The engine lends the shape: $\\bar{x} \\approx \\mathrm{Normal}(\\mu, \\sigma^2/n)$ — a bell, centred on mu, spread sigma/√n (5.2\u2019s licence).',
            'Now, standardise: $P(-z^{\\ast} \\le (\\bar{x}-\\mu)/(\\sigma/\\sqrt{n}) \\le z^{\\ast}) = C$ — the middle C of the bell lies between ±z∗ SEs.',
            'So, undo the division and isolate mu: $\\bar{x} - z^{\\ast}\\sigma/\\sqrt{n} \\le \\mu \\le \\bar{x} + z^{\\ast}\\sigma/\\sqrt{n}$ — the recipe, with random ends around a fixed target.',
            'Check, where the probability lives: C stated the chance that the RANDOM interval catches the FIXED mu, before any sample was drawn — it is the recipe\u2019s capture rate, never one built stripe\u2019s.',
            'Hence the whole derivation is one inversion of $P(|\\bar{x} - \\mu| \\le z^{\\ast}\\mathrm{SE}) = C$ — the interval is the engine\u2019s middle C, turned inside out.',
          ],
          answer: 'x̄ ± z∗σ/√n — the bell\u2019s middle C inverted; C is the procedure\u2019s capture rate.' },
        { q: 'Essay. When may you honestly walk the known-sigma door (z∗), and when must you walk the t door? Name where each door\u2019s sigma comes from.',
          solution: [
            'Sol. The known-sigma door is honest when sigma was measured BEFORE the sample existed and is trusted — a spec sheet, years of machine records, a calibration history, like the sugar line\u2019s 5 g.',
            'Now, the t door is mandatory when sigma must be squeezed from the same small sample: the brewing four fills had no history, so s replaced sigma and df = n − 1 = 3 set the dial.',
            'So, the bookkeeping rule: sigma estimated from THIS sample fattens the tails — t∗ = 3.1824 at df = 3 against z∗ = 1.9600 — and pretending otherwise understates every stripe.',
            'Check, the grey zone: a large n makes the choice nearly moot — at df = 100 the tax is 1.0122, under 1.3% — but honesty still names the door walked, not the one wished for.',
            'Hence: history-known sigma → z∗ and the bell; sample-estimated sigma → s, df = n − 1, and Gosset\u2019s fattened curve. Name the door, then walk it.',
          ],
          answer: 'Sigma from history/spec → z∗; sigma squeezed from the same sample → t with df = n − 1.' },
      ] },
    ] },

    /* ============================ quiz ============================== */
    { kind: 'quiz', title: 'Quiz 6.2', items: [
      { q: 'The sugar-bag register: x̄ = 502 g, SE = 1.0 g, dial at 95%. The margin of error is…',
        options: [
          'the SE itself — 1.0 g, the raw wobble',
          'z∗ × SE = 1.9600 × 1.0 = 1.96 g — the give-or-take added either side of 502',
          '2 × SE = 2.0 g — double the raw wobble',
          'x̄ = 502 g — the number the interval hangs on',
          'sigma = 5 g — the machine\u2019s own spread',
        ],
        answer: 1,
        explain: 'The margin is the critical value times the SE: 1.9600 × 1.0 = 1.96 g — the half-width that makes [500.04, 503.96]. The rivals each fail alone: the first option is the SE itself, the raw wobble the dial has not yet scaled; the third option prices the full width 2 × 1.96 = 3.92 g, not the half; the fourth is the centre, which the margin moves around, never replaces; and the last is sigma = 5 g, which n = 25 has already divided by √25 = 5 inside the SE.' },
      { q: 'Same register (SE = 1.0 g, centre 502 g). Turning the dial from 90% up to 99%…',
        options: [
          'narrows the stripe — more confidence focuses the interval',
          'leaves the stripe unchanged — confidence is just a label',
          'moves the centre off 502 g toward the true fill',
          'widens the stripe from 3.2898 g to 5.1516 g as z∗ climbs 1.6449 → 2.5758',
          'changes the SE, since 99% demands a bigger sample',
        ],
        answer: 3,
        explain: 'Only z∗ moves: the margin grows 1.6449 → 2.5758 g and the width 3.2898 → 5.1516 g, with the centre still 502. The first option has the direction backwards — more confidence BUYS width, never focus; the second fails because the dial genuinely re-prices the stripe (1.3142 times wider at the top click); the third confuses the fixed estimate with the moving margin — the centre never tracks the truth; and the last invents an SE change, yet SE = 5/√25 stays 1.0 g until n itself moves.' },
      { q: 'A quality team builds 95% stripes every day for a year. The claim "95% confidence" means…',
        options: [
          'today\u2019s stripe has a 95% probability of containing mu',
          'exactly 95% of the year\u2019s stripes contain mu, no more, no less',
          '95% of the individual bags weigh inside today\u2019s stripe',
          'the recipe catches mu on about 95% of honest samples in the long run — a property of the method',
          'the team is 95% sure that x̄ equals mu',
        ],
        answer: 3,
        explain: 'The capture rate belongs to the recipe, not to any one stripe: 2Φ(1.959964) − 1 = 0.95 for the bell, a CLT approximation for real data. The first option spends the probability on the wrong object — today\u2019s stripe either holds mu or misses it; the second promises a count no random year owes (95% is a long-run rate, not a contract on 365 draws); the third confuses the mean\u2019s stripe with the bags\u2019 own spread — sigma\u2019s job; and the last claims certainty about x̄ = mu that no interval states.' },
      { q: 'The brewing line uses t∗ = 3.182 rather than z∗ = 1.9600 because…',
        options: [
          'the four fills failed a normality test',
          's² = 1.0867 is too large a variance to trust',
          'n = 4 is large enough for the normal engine',
          'the fill volumes are continuous data',
          'sigma is unknown, so s/√n estimates the SE and df = n − 1 = 3 fattens the tails',
        ],
        answer: 4,
        explain: 'Standardising with an ESTIMATED spread is the mechanism: s replaces sigma, df = n − 1 = 3 indexes Gosset\u2019s fattened curve, and t∗ pays the honesty tax (ratio 1.4166 vs z∗). The first option invents a shape test the argument never needs — the fattening comes from the estimated SE, not the fills\u2019 shape; the second blames the variance\u2019s size, yet ANY s at df = 3 fattens the tails, big or small; the third has n = 4 exactly backwards — four fills is the small-sample regime where the normal licence fails; and the fourth notes a harmless property — continuous data never picks the critical value.' },
      { q: 'At the 95% dial (sigma = 5 g), you want the width halved from 3.92 g to 1.96 g. The honest move is…',
        options: [
          'double the bags: n = 25 → 50',
          'click the dial up to 99% — confidence tightens intervals',
          'quadruple the bags: n = 25 → 100, since the width rides on 1/√n',
          'swap s in for sigma — estimates beat known values',
          'reweigh the same 25 bags five times and average',
        ],
        answer: 2,
        explain: 'The width scales as 1/√n, so halving needs √n to double: n 25 → 100 gives 3.92 → 1.96 g, the quadruple-n law. The first option buys only √2 ≈ 1.41 — a width near 2.77 g, not 1.96; the second moves the dial the WRONG way — 99% widens to 5.1516 g; the fourth swaps the doors backwards — s belongs when sigma is UNKNOWN and it fattens, never tightens, the stripe; and the last re-weighs one sample, which adds no new bags — the SE still divides by n = 25.' },
    ] },
  ],
}
