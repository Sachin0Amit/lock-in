import type { Lesson } from '/home/z/my-project/src/data/library/types'

/* ==================================================================
 * seat A — lesson 6.1 'Point Estimates and Their Properties'
 * Statistics ch.6 'Estimation and Confidence'
 * (EXAM-GAP LANE RUN 56 — SOLO RELAUNCH, task 5-a: the seat flies
 * alone on the standing wall precedent, runs 5-27 and every solo
 * relaunch since).
 *
 * Every arithmetic fact below is pinned in
 * docs/research/stat-ch06-wip/pin_check_stat6.py (131/131 GREEN, run
 * BEFORE any prose and re-verified live this session): the die census
 * (mu 3.5, sigma² 35/12 = 2.9167, sigma 1.7078), the {2,4,6} sample
 * register (xbar 4.0, sum of squared deviations 8, s² 4 with the
 * n−1 divisor versus 2.6667 with n), the algebra identity
 * 8.75 − 0.75 = 8, the exact 36-ordered-pair enumeration
 * (E[xbar] = 3.5, E[s² with n−1] = 2.9167, E[s² with n] = 1.4583),
 * the bias ladder (n−1)/n at n = 2, 4, 9, 36, 100, the 216-triple
 * median-versus-mean efficiency census (Var(mean) 0.9722,
 * Var(median) 1.8796, relative efficiency 0.5172, E[median] 3.5),
 * and the consistency ladder (Chebyshev 0.4667 / 0.1167 / 0.0292
 * versus the normal approximation 0.0034 at n = 100, z = 2.9277).
 * Ground: OpenStax Introductory Statistics (the estimation chapter —
 * CC BY, the standard open register this teaching line follows) and
 * the JAM 2026 MS syllabus Section 9 (unbiasedness, consistency,
 * relative efficiency — scope ground only; cited as ground,
 * reproduced nowhere). Quiz key A: [1, 2, 3, 1, 4].
 * STUDY-NEVER-REPRODUCE: every sentence, figure, Illustration,
 * exercise and quiz item below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the vivid figure palette — warm hues only)   */
/* ------------------------------------------------------------------ */
const ca = {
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
const statAFont = 'ui-sans-serif, system-ui, sans-serif'
const statARnd = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* seat A SVG helpers (plain text only — no TeX, no ^, minus U+2212)   */
/* ------------------------------------------------------------------ */
const statATxt = (
  x: number, y: number, s: string, size = 12, fill = ca.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="${ca.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${statARnd(x)}" y="${statARnd(y)}" font-family="${statAFont}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const statALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = ca.ink, w = 2, dash = '',
): string =>
  `<line x1="${statARnd(x1)}" y1="${statARnd(y1)}" x2="${statARnd(x2)}" y2="${statARnd(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statADot = (x: number, y: number, color = ca.orange, r = 4): string =>
  `<circle cx="${statARnd(x)}" cy="${statARnd(y)}" r="${r}" fill="${color}"/>`

const statARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${statARnd(x)}" y="${statARnd(y)}" width="${statARnd(w)}" height="${statARnd(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const statAArrow = (x1: number, y1: number, x2: number, y2: number, color = ca.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return statALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${statARnd(x2)},${statARnd(y2)} ${statARnd(bx + px * 4)},${statARnd(by + py * 4)} ${statARnd(bx - px * 4)},${statARnd(by - py * 4)}" fill="${color}"/>`
}

const statAArr2 = (x1: number, y1: number, x2: number, y2: number, color = ca.amber, w = 1.8, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const head = (hx: number, hy: number, dir: number) => {
    const bx = hx - ux * 9 * dir, by = hy - uy * 9 * dir
    return `<polygon points="${statARnd(hx)},${statARnd(hy)} ${statARnd(bx + px * 4)},${statARnd(by + py * 4)} ${statARnd(bx - px * 4)},${statARnd(by - py * 4)}" fill="${color}"/>`
  }
  return statALine(x1 + ux * 7, y1 + uy * 7, x2 - ux * 7, y2 - uy * 7, color, w, dash) +
    head(x1, y1, 1) + head(x2, y2, -1)
}

const statASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figure 1 — the teaching census: the die, fully known           */
/* ------------------------------------------------------------------ */
const statAFig1 = (): string => {
  const p: string[] = []
  p.push(statARect(0, 0, 400, 230, ca.white, ca.white, 1.2, 0))
  p.push(statATxt(200, 18, 'THE DIE CENSUS: NOTHING HIDDEN', 12, ca.tealInk, 'middle', '700'))
  p.push(statAArrow(40, 160, 384, 160, ca.ink, 2))
  // six equal bars — every face carries probability 1/6
  const faces = [68.3, 125, 181.7, 238.3, 295, 351.7]
  faces.forEach((cx, k) => {
    p.push(statARect(cx - 22, 105, 44, 55, ca.panel2, ca.structure, 1.8, 3))
    p.push(statATxt(cx, 99, '1/6', 11, ca.mid, 'middle', '700'))
    p.push(statATxt(cx, 174, `${k + 1}`, 12, ca.ink, 'middle', '700'))
  })
  // the one-sigma band 3.5 ± 1.7078 → faces 1.79 to 5.21, drawn over the bars
  p.push(`<rect x="113.1" y="62" width="193.8" height="98" fill="${ca.faint}" fill-opacity="0.3"/>`)
  p.push(statAArr2(113.1, 72, 306.9, 72, ca.amber, 1.8))
  p.push(statATxt(216, 76, 'one sigma either side: 1.7078', 11, ca.amber, 'start', '700'))
  // the mu balance line at face 3.5
  p.push(statALine(210, 44, 210, 160, ca.amber, 1.8, '5 4'))
  p.push(statATxt(210, 38, 'mu = 3.5 — the balance point', 11.5, ca.amber, 'middle', '700'))
  p.push(statATxt(113.1, 188, '1.79', 11, ca.mid, 'middle'))
  p.push(statATxt(306.9, 188, '5.21', 11, ca.mid, 'middle'))
  p.push(statATxt(200, 206, 'the census is fully known: six faces, probability 1/6 each', 11, ca.teal, 'middle'))
  p.push(statATxt(200, 220, 'sigma² = 35/12 = 2.9167 — the truth our guesses will chase', 11, ca.mid, 'middle', 'normal', 'italic'))
  return statASvg(400, 230, 'The die population as six equal bars of probability one over six each over faces 1 to 6, with the balance line at mu 3.5 and the one-sigma band from face 1.79 to 5.21 shaded over them', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the 36-pair sampling distribution of the mean       */
/* ------------------------------------------------------------------ */
const statAFig2 = (): string => {
  const p: string[] = []
  p.push(statARect(0, 0, 400, 250, ca.white, ca.white, 1.2, 0))
  p.push(statATxt(200, 18, 'ALL 36 PAIRS: THE MEAN\u2019S OWN DISTRIBUTION', 12, ca.tealInk, 'middle', '700'))
  // eleven bars at xbar 1, 1.5, …, 6 — counts 1…6…1 out of 36
  const counts = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1]
  counts.forEach((c, k) => {
    const cx = 60 + k * 30
    const h = c * 22
    p.push(statARect(cx - 11, 200 - h, 22, h, ca.panel2, ca.structure, 1.8, 3))
    p.push(statATxt(cx, 200 - h - 6, `${c}/36`, 11, ca.mid, 'middle', '700'))
    const tick = ['1', '1.5', '2', '2.5', '3', '3.5', '4', '4.5', '5', '5.5', '6'][k]
    p.push(statATxt(cx, 214, tick, 11, ca.ink, 'middle', '700'))
  })
  // the expectation line at 3.5 (the sixth bar, x = 210)
  p.push(statALine(210, 44, 210, 200, ca.structure, 1.8, '5 4'))
  p.push(statATxt(218, 48, 'E[x̄] = 3.5 = mu, exactly', 11.5, ca.ink, 'start', '700'))
  p.push(statAArrow(40, 200, 384, 200, ca.ink, 2))
  p.push(statATxt(200, 232, 'x̄ — the mean of the two rolls', 11.5, ca.ink, 'middle'))
  p.push(statATxt(200, 246, '36 pairs fold into a pyramid balancing exactly at mu = 3.5', 11, ca.teal, 'middle', 'normal', 'italic'))
  return statASvg(400, 250, 'The sampling distribution of the mean of two die rolls over all 36 ordered pairs: eleven bars with heights 1 to 6 to 1 out of 36 over the values 1 to 6 in half-steps, balancing exactly at E of xbar equals 3.5', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the bias ladder: (n−1)/n climbing to 1              */
/* ------------------------------------------------------------------ */
const statAFig3 = (): string => {
  const p: string[] = []
  p.push(statARect(0, 0, 400, 260, ca.white, ca.white, 1.2, 0))
  p.push(statATxt(200, 18, 'THE n-DIVISOR SHORTFALL: (n−1)/n CLIMBS TO 1', 12, ca.tealInk, 'middle', '700'))
  // the unbiased ceiling at factor 1 (y = 55)
  p.push(statALine(46, 55, 372, 55, ca.orange, 1.8, '6 4'))
  p.push(statATxt(56, 48, 'ceiling: factor 1', 11, ca.orange, 'start', '700'))
  // five bars: n = 2, 4, 9, 36, 100 — heights factor × 150
  const rungs: Array<[number, number, string, string]> = [
    [80, 0.5, '0.5', 'n = 2'], [140, 0.75, '0.75', 'n = 4'], [200, 0.8889, '0.8889', 'n = 9'],
    [260, 0.9722, '0.9722', 'n = 36'], [320, 0.99, '0.99', 'n = 100'],
  ]
  rungs.forEach(([cx, f, val, nlab]) => {
    const h = f * 150
    p.push(statARect(cx - 20, 205 - h, 40, h, ca.panel, ca.structure, 1.8, 3))
    p.push(statATxt(cx, 205 - h - 7, val, 11.5, ca.amber, 'middle', '700'))
    p.push(statATxt(cx, 221, nlab, 11.5, ca.ink, 'middle', '700'))
  })
  p.push(statAArrow(46, 205, 384, 205, ca.ink, 2))
  p.push(statAArrow(46, 205, 46, 62, ca.ink, 2))
  p.push(statATxt(44, 58, 'n−1/n', 11, ca.ink, 'end', '700'))
  p.push(statATxt(200, 236, 'the shortfall 1/n fades: 0.5, 0.25, 0.1111, 0.0278, 0.01', 11, ca.mid, 'middle', 'normal', 'italic'))
  p.push(statATxt(200, 250, 'but only n − 1 removes it exactly', 11, ca.mid, 'middle', 'normal', 'italic'))
  return statASvg(400, 260, 'The bias ladder: the share of sigma squared caught by the n-divisor sample variance, bars of heights 0.5, 0.75, 0.8889, 0.9722 and 0.99 at n = 2, 4, 9, 36 and 100, climbing toward the dashed unbiased ceiling at factor 1', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — the efficiency race: mean of 3 vs median of 3       */
/* ------------------------------------------------------------------ */
const statAFig4 = (): string => {
  const p: string[] = []
  p.push(statARect(0, 0, 400, 262, ca.white, ca.white, 1.2, 0))
  p.push(statATxt(200, 18, 'THE EFFICIENCY RACE: MEAN OF 3 VERSUS MEDIAN OF 3', 12, ca.tealInk, 'middle', '700'))
  // face axis: f in [0.5, 6.5] → x in [46, 370] (54 px per unit), mu at 208
  const px = (f: number): number => 46 + (f - 0.5) * 54
  p.push(statALine(px(3.5), 36, px(3.5), 210, ca.amber, 1.8, '5 4'))
  p.push(statATxt(px(3.5), 30, 'mu = 3.5 — both centre here', 11.5, ca.amber, 'middle', '700'))
  // two sketched sampling curves, spreads drawn to the true SDs
  const sMean = 0.9860 * 54, sMed = 1.3710 * 54, cx = px(3.5)
  const meanPts: string[] = [], medPts: string[] = []
  for (let x = 46; x <= 370; x += 4) {
    const dm = Math.exp(-((x - cx) * (x - cx)) / (2 * sMean * sMean))
    const dv = Math.exp(-((x - cx) * (x - cx)) / (2 * sMed * sMed))
    meanPts.push(`${statARnd(x)},${statARnd(210 - 130 * dm)}`)
    medPts.push(`${statARnd(x)},${statARnd(210 - 93.5 * dv)}`)
  }
  p.push(`<polyline points="${medPts.join(' ')}" fill="none" stroke="${ca.teal}" stroke-width="2.4"/>`)
  p.push(`<polyline points="${meanPts.join(' ')}" fill="none" stroke="${ca.orange}" stroke-width="2.4"/>`)
  p.push(statADot(cx, 80, ca.orange, 4))
  p.push(statADot(cx, 116.5, ca.teal, 4))
  p.push(statATxt(120, 96, 'mean of 3', 11.5, ca.orange, 'middle', '700'))
  p.push(statATxt(120, 110, 'Var 0.9722, SD 0.9860', 11, ca.ink, 'middle'))
  p.push(statATxt(300, 108, 'median of 3', 11.5, ca.teal, 'middle', '700'))
  p.push(statATxt(300, 122, 'Var 1.8796, SD 1.3710', 11, ca.ink, 'middle'))
  // axes + face ticks
  p.push(statAArrow(44, 210, 384, 210, ca.ink, 2))
  for (let f = 1; f <= 6; f++) p.push(statATxt(px(f), 224, `${f}`, 11, ca.ink, 'middle', '700'))
  p.push(statATxt(200, 244, 'both unbiased; the mean also spreads less — relative efficiency 0.5172', 11, ca.mid, 'middle', 'normal', 'italic'))
  p.push(statATxt(200, 256, 'curves sketched to the true SDs (0.9860 vs 1.3710); shapes stylised', 11, ca.teal, 'middle'))
  return statASvg(400, 262, 'The efficiency race over one face axis: two sketched sampling distributions both centred on mu 3.5, the mean of 3 rolls tight with variance 0.9722 and the median of 3 rolls wide with variance 1.8796, spreads drawn to the true standard deviations 0.9860 and 1.3710', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 1 — the {2,4,6} identity, annotated                 */
/* ------------------------------------------------------------------ */
const statASol1 = (): string => {
  const p: string[] = []
  p.push(statARect(0, 0, 400, 172, ca.white, ca.white, 1.2, 0))
  p.push(statATxt(200, 20, 'THE {2, 4, 6} IDENTITY, ANNOTATED', 12, ca.tealInk, 'middle', '700'))
  const rows: Array<[string, string, boolean]> = [
    ['from x̄ = 4', 'deviations −2, 0, +2 → squares sum to 8', false],
    ['from mu = 3.5', 'squares 2.25 + 0.25 + 6.25 = 8.75', false],
    ['the shift', '3 × (4 − 3.5)² = 0.75', false],
    ['the undo', '8.75 − 0.75 = 8 — the spread recovered', true],
  ]
  rows.forEach(([a, b, panel], k) => {
    const ry = 40 + k * 30
    p.push(statARect(16, ry - 19, 368, 26, panel ? ca.panel : ca.white, ca.sep, 1.4, 3))
    p.push(statATxt(30, ry, a, 11.5, ca.tealInk, 'start', '700'))
    p.push(statATxt(118, ry, b, 11, ca.ink, 'start'))
  })
  p.push(statATxt(200, 164, 'the sample never sees the 0.75 it spends buying its own centre', 11, ca.mid, 'middle', 'normal', 'italic'))
  return statASvg(400, 172, 'The identity on the sample two four six annotated: squared deviations around xbar 4 sum to 8, around mu 3.5 they sum to 8.75, the shift is 3 times 0.5 squared equals 0.75, and 8.75 minus 0.75 returns the 8', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 2 — the bias-factor ladder with E[s²] products      */
/* ------------------------------------------------------------------ */
const statASol2 = (): string => {
  const p: string[] = []
  p.push(statARect(0, 0, 400, 176, ca.white, ca.white, 1.2, 0))
  p.push(statATxt(200, 20, 'THE BIAS-FACTOR LADDER: (n−1)/n AT FIVE SIZES', 12, ca.tealInk, 'middle', '700'))
  const rows: Array<[string, string, boolean]> = [
    ['n = 2', 'factor 0.5 — E[s²] = 0.5 × 2.9167 = 1.4583', false],
    ['n = 4', 'factor 0.75 — E[s²] = 0.75 × 2.9167 = 2.1875', false],
    ['n = 9', 'factor 0.8889 — E[s²] = 2.5926, short 0.1111', false],
    ['n = 36', 'factor 0.9722 — E[s²] = 2.8356, short 0.0278', false],
    ['n = 100', 'factor 0.99 — E[s²] = 2.8875; n − 1 lands 2.9167', true],
  ]
  rows.forEach(([a, b, panel], k) => {
    const ry = 38 + k * 28
    p.push(statARect(16, ry - 18, 368, 24, panel ? ca.panel : ca.white, ca.sep, 1.4, 3))
    p.push(statATxt(30, ry, a, 11.5, ca.tealInk, 'start', '700'))
    p.push(statATxt(100, ry, b, 11, ca.ink, 'start'))
  })
  p.push(statATxt(200, 168, 'the ladder climbs toward sigma² — only the n − 1 divisor touches it exactly', 11, ca.mid, 'middle', 'normal', 'italic'))
  return statASvg(400, 176, 'The bias-factor ladder: the n-divisor variance catches factors 0.5, 0.75, 0.8889, 0.9722 and 0.99 of sigma squared at n = 2, 4, 9, 36 and 100, giving expectations 1.4583, 2.1875, 2.5926, 2.8356 and 2.8875 against the true 2.9167', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 3 — the Chebyshev ceiling falling, engine beneath   */
/* ------------------------------------------------------------------ */
const statASol3 = (): string => {
  const p: string[] = []
  p.push(statARect(0, 0, 400, 296, ca.white, ca.white, 1.2, 0))
  p.push(statATxt(200, 18, 'THE CONSISTENCY CEILING FALLS, THE ENGINE BENEATH', 12, ca.tealInk, 'middle', '700'))
  // log-scale y axis: log10(bound) in [−2.6, 0] → y in [250, 50]
  const yLog = (b: number): number => 50 + (-b / 2.6) * 200
  ;[[0, '1'], [-1, '0.1'], [-2, '0.01']].forEach(([b, lab]) => {
    const gy = yLog(b as number)
    p.push(statALine(46, gy, 372, gy, ca.faint, 1.2, '2 4'))
    p.push(statATxt(40, gy + 4, lab as string, 11, ca.mid, 'end'))
  })
  // three Chebyshev rungs (grouped x) + the normal price at n = 100
  const rungs: Array<[number, number, string, string]> = [
    [110, yLog(Math.log10(0.4667)), '0.4667', 'n = 25'],
    [200, yLog(Math.log10(0.1167)), '0.1167', 'n = 100'],
    [290, yLog(Math.log10(0.0292)), '0.0292', 'n = 400'],
  ]
  const poly = rungs.map(([x, y]) => `${statARnd(x)},${statARnd(y)}`).join(' ')
  p.push(`<polyline points="${poly}" fill="none" stroke="${ca.orange}" stroke-width="2.4"/>`)
  rungs.forEach(([x, y, val, nlab]) => {
    p.push(statADot(x, y, ca.orange, 4))
    p.push(statATxt(x, y - 9, val, 11, ca.amber, 'middle', '700'))
    p.push(statATxt(x, 264, nlab, 11, ca.ink, 'middle', '700'))
  })
  p.push(statADot(200, yLog(Math.log10(0.0034)), ca.red, 4))
  p.push(statATxt(200, yLog(Math.log10(0.0034)) - 9, 'normal at n = 100: 0.0034', 11, ca.red, 'middle', '700'))
  p.push(statAArrow(46, 250, 384, 250, ca.ink, 2))
  p.push(statAArrow(46, 250, 46, 44, ca.ink, 2))
  p.push(statATxt(200, 278, 'n spaced for reading; the bound axis is a true log scale', 11, ca.teal, 'middle'))
  p.push(statATxt(200, 291, 'equal steps are the quadruple-n law; the engine sits 34× below at n = 100', 11, ca.mid, 'middle', 'normal', 'italic'))
  return statASvg(400, 296, 'The consistency ceiling on a log scale: the Chebyshev bound falls from 0.4667 at n 25 to 0.1167 at n 100 and 0.0292 at n 400 in equal log steps, while the normal approximation prices the same event at n 100 at 0.0034, far beneath the ceiling', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
export const lessonStatA: Lesson = {
  id: 'stat-point-estimates-and-their-properties',
  number: '6.1',
  title: 'Point Estimates and Their Properties',
  prerequisites: ['stat-the-sample-mean-as-a-random-variable', 'stat-variance-and-standard-deviation-derived'],
  concepts: [
    'point estimate',
    'unbiased estimator',
    'biased estimator',
    'efficiency',
    'relative efficiency',
    'consistency',
    'n-1 correction',
    'Chebyshev bound',
  ],
  objectives: [
    'Say what a point estimate is — one number from a small sample standing in for a big population truth, the one-spoon-tastes-the-pot move — and name the three everyday stand-ins: x̄ for mu, s for sigma, p̂ for p.',
    'Grade a guessing rule as unbiased or biased: check where its guesses centre over ALL samples, and show the n-divisor s² missing the share 1/n of sigma² on the bias ladder (0.5 at n = 2, climbing to 0.99 at n = 100).',
    'Derive the n − 1 divisor from the identity Σ(xi − x̄)² = Σ(xi − mu)² − n(x̄ − mu)², and show 8.75 − 0.75 = 8 on the sample {2, 4, 6} before the general proof.',
    'Race two unbiased estimators and score the race with relative efficiency: read 0.9722/1.8796 = 0.5172 as “the mean of 3 needs about half the median\u2019s data”.',
    'State consistency in words and in Chebyshev\u2019s ceiling sigma²/(n·ε²), and keep the shape-free bound (0.1167 at n = 100) honestly apart from the bell-priced 0.0034.',
  ],
  sources: ['openstax-intro-stats-ci', 'jam-ms-2026-syllabus'],
  blocks: [
    /* ============================ section 1 ========================= */
    { kind: 'heading', text: 'Guessing the Whole Population from a Handful' },
    { kind: 'para', text: 'Soup first. You want to know whether the whole pot is too salty. You cannot drink the pot. So you stir it well and taste one spoon. The spoon is tiny; the pot is huge. Yet the spoon tells you what the pot tastes like. That little trick is one of the oldest ideas in statistics, and it has a name: a **point estimate** — one number, computed from a small sample, standing in for a big population truth.' },
    { kind: 'para', text: 'Now make the game precise. The pot is the whole population. The spoon is the sample. The number you write down after tasting is the **estimate** — the guess itself. The recipe that produced it is the **estimator** — the rule for guessing. One rule, many possible guesses: stir again, taste again, and the spoon\u2019s verdict wobbles a little. So we judge the rule, not one lucky or unlucky spoon. That is the whole attitude of this chapter.' },
    { kind: 'para', text: 'Our teaching pot is one fair six-sided die. Nothing about it is hidden. Each face shows with probability 1/6. The centre is mu = 3.5. The spread is sigma² = 35/12 = 2.9167, so sigma = 1.7078. We KNOW these numbers — and that is exactly the point. When the truth sits on the table, we can watch a guessing rule miss it, again and again, and measure how good the rule really is.' },
    { kind: 'table', caption: 'The teaching population: six faces, each with probability 1/6. The deviations from mu = 3.5 square to 17.5 in total, and 17.5/6 = 35/12 = 2.9167 is the population variance sigma².', head: ['Face', 'Probability', 'Deviation from mu', 'Deviation squared'], rows: [
      ['1', '1/6', '−2.5', '6.25'],
      ['2', '1/6', '−1.5', '2.25'],
      ['3', '1/6', '−0.5', '0.25'],
      ['4', '1/6', '0.5', '0.25'],
      ['5', '1/6', '1.5', '2.25'],
      ['6', '1/6', '2.5', '6.25'],
    ] },
    { kind: 'figure', caption: 'The teaching population as a strip: six equal faces, each carrying probability 1/6, the balance line at mu = 3.5, and the one-sigma band from face 1.79 to face 5.21 shaded. This census is the fixed ground of the lesson: every estimator below guesses at numbers this die contains, so every miss can be seen and priced.', svg: statAFig1() },
    { kind: 'para', text: 'A sample can stand in for several different truths at once, and it is worth naming the three you will use most. For example:' },
    { kind: 'list', marker: 'roman', items: [
      'the **sample mean** x̄ stands in for mu — the centre of the handful guesses the centre of the population;',
      'the **sample standard deviation** s stands in for sigma — the spread of the handful guesses the spread of the population;',
      'the **sample proportion** p̂ stands in for p — the share seen in the handful guesses the share in the whole pot.',
    ] },
    { kind: 'para', text: 'Each of these is a point estimate — the same spoon trick in three flavours. One number, one spot, one job: stand in for the population\u2019s value. The word point is doing honest work here. It marks that the answer is a single spot on the number line, with nothing yet said about how far that spot probably sits from the truth. That missing sentence is the subject of lesson 6.2; this lesson builds the machinery it will need.' },
    { kind: 'callout', tone: 'definition', title: 'Point estimate, formally', text: 'A statistic computed from a sample is said to be a **point estimate** of a population quantity when that single number is used as the standing guess for the quantity: $\\bar{x}$ for $\\mu$, $s$ for $\\sigma$, $\\hat{p}$ for $p$. The rule — the estimator — is fixed first; the number it returns on the data actually drawn is the estimate. In five-year-old words: one taste of the spoon, written as one number, doing the job of the whole pot. The number stands at one spot on the line — which is why it is called a point.' },
    { kind: 'example', title: 'One spoon from the pot: the sample {2, 4, 6}', steps: [
      'Sol. Roll the die three times: the faces come up 2, 4, 6. The sample mean is (2 + 4 + 6)/3 = 12/3 = 4.0 — the point estimate of mu = 3.5.',
      'Now, the spread: the deviations from the sample\u2019s own centre are −2, 0, +2, the squares sum to 4 + 0 + 4 = 8, and with the n − 1 divisor $s^2 = 8/2 = 4$ — the point estimate of sigma² = 2.9167 (so $s = 2$ estimates sigma = 1.7078).',
      'So, both guesses sit near the truth but not on it: 4.0 against 3.5, and 4 against 2.9167. One honest spoon is not the pot.',
      'Hence the rest of this lesson judges the guessing procedure — where its guesses CENTRE and how far they SPREAD — not the single sample\u2019s luck.',
    ], answer: 'x̄ = 4.0 estimates mu = 3.5; s² = 4 estimates sigma² = 2.9167 — close, not exact' },

    /* ============================ section 2 ========================= */
    { kind: 'heading', text: 'What Makes a Guess Good? Unbiasedness' },
    { kind: 'para', text: 'Picture two dart players throwing at a bullseye. The first player\u2019s darts land all around the target — high, low, left, right — but centred ON it. The second player\u2019s darts cluster tightly together, but the whole cluster sits a hand\u2019s width too high. Which player is better? Neither, yet. One aims true and wobbles. One is steady and aims wrong. A good guessing rule needs the first virtue first: aim true. Its formal name is **unbiasedness** — the guesses are right on average.' },
    { kind: 'para', text: 'Right on average does NOT mean right on your sample. Roll the die three times and you may see 2, 4, 6: their mean is 4.0, which misses the true 3.5 by half a face, high. One spoon proves nothing either way. The honest question is: roll three faces again and again, average each handful, and ask where ALL those averages gather. For the mean of two rolls, the gathering place can be counted exactly — there are only 36 possibilities.' },
    { kind: 'para', text: 'Two rolls give 6 × 6 = 36 ordered pairs, all equally likely. Their means run from 1 to 6 in half-steps, and they pile into a clean pyramid: 1 pair gives mean 1, then 2, 3, 4 and 5 pairs give the means 1.5, 2, 2.5 and 3, then 6 pairs give 3.5, and the counts walk back down the far side to 1. Weight the eleven bars by their chances and the balance point is 3.5 — EXACTLY mu, with no rounding anywhere. The mean of two rolls wobbles. But it wobbles AROUND the truth. (The sampling distribution here — the statistic\u2019s own distribution over all possible samples — is the one 5.1 taught you to build.)' },
    { kind: 'figure', caption: 'The sampling distribution of the mean of two rolls: eleven bars with pair counts 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 out of 36 over the means 1, 1.5, …, 6. The pyramid is symmetric about 3.5, so E[x̄] = 3.5 = mu exactly — the unbiasedness picture, counted by hand.', svg: statAFig2() },
    { kind: 'para', text: 'The sample variance carries the same lesson with one twist. Run the same 36 pairs and compute s² on each with the n − 1 divisor: the 36 values average to EXACTLY sigma² = 2.9167. Run them again with the plain n divisor: the average drops to 1.4583 — half the truth. The n-divisor rule aims LOW, always. And its aim error is no mystery: it catches only the share (n − 1)/n of sigma², missing 1/n. The scorecard below collects the three verdicts; the ladder prices the shortfall.' },
    { kind: 'table', caption: 'The 36-pair scorecard: each average is taken over all 36 ordered pairs of two rolls. The n − 1 divisor lands on the truth exactly; the n divisor lands half-short at n = 2.', head: ['Estimator on each pair', 'Average over the 36 pairs', 'Verdict'], rows: [
      ['x̄, the pair mean', '3.5', 'unbiased — lands exactly on mu'],
      ['s² with divisor n − 1', '2.9167 = sigma²', 'unbiased — lands exactly on sigma²'],
      ['s² with divisor n', '1.4583 = sigma²/2', 'biased low — half-short at n = 2'],
    ] },
    { kind: 'callout', tone: 'definition', title: 'Unbiased estimator, formally', text: 'An estimator is said to be **unbiased** if the expectation of its sampling distribution equals the population quantity it estimates: $\\mathbb{E}[\\text{estimate}] = \\text{truth}$. The long-run average of its guesses — over every sample the rule could ever draw, each weighted by its chance — lands exactly on the target. In five-year-old words: one dart may miss, but if you pinned every dart the player will EVER throw on one wall, the middle of the cloud would sit exactly on the bullseye. Bias is the whole cloud pushed off-centre, never any one dart.' },
    { kind: 'para', text: 'The word biased sounds like cheating. It is not. A biased rule can be perfectly honest and perfectly careful — it simply leans. The n-divisor s² leans low at every sample size: 0.8889 of the truth at n = 9, 0.9722 at n = 36, 0.99 at n = 100. The lean shrinks as data grows, but it never reaches zero at any finite n. That is the whole content of the ladder in the table and figure below.' },
    { kind: 'table', caption: 'The bias ladder: the share of sigma² the n-divisor s² catches, (n − 1)/n, and the share it misses, 1/n. The miss fades as n grows but never quite dies.', head: ['n', 'Share caught (n − 1)/n', 'Share missed 1/n'], rows: [
      ['2', '0.5', '0.5'],
      ['4', '0.75', '0.25'],
      ['9', '0.8889', '0.1111'],
      ['36', '0.9722', '0.0278'],
      ['100', '0.99', '0.01'],
    ] },
    { kind: 'figure', caption: 'The bias ladder as bars: the n-divisor s² catches 0.5 of sigma² at n = 2, 0.75 at n = 4, 0.8889 at n = 9, 0.9722 at n = 36 and 0.99 at n = 100, climbing toward the dashed unbiased ceiling at factor 1. Only the n − 1 divisor stands on the ceiling, at every n.', svg: statAFig3() },
    { kind: 'callout', tone: 'warn', title: 'Which divisor does your calculator use?', text: 'Many calculators and spreadsheets offer BOTH buttons — a “sample” variance with divisor n − 1 and a “population” variance with divisor n. The two buttons are different estimators of different things. Divisor n is right when your data IS the whole population — then there is nothing left to estimate. Divisor n − 1 is right when the data is a sample standing in for something bigger. Picking the n button on sample data under-reports the spread by the factor (n − 1)/n — 0.5 at n = 2, 0.8889 at n = 9. Look at the button before you trust the number.' },
    { kind: 'para', text: 'Bigger samples heal the n-divisor only slowly. The caught share climbs 0.5 → 0.75 → 0.8889 → 0.9722 → 0.99 as n runs 2 → 4 → 9 → 36 → 100, and each visible improvement costs roughly four times the data of the one before. The missed share 1/n never quite dies. Meanwhile the n − 1 divisor sits ON the ceiling at every rung. Why should one little subtraction perform this exact repair? Not folklore — algebra. The next section does it in the open.' },

    /* ============================ section 3 ========================= */
    { kind: 'heading', text: 'The n − 1, Derived (Not Folklore)' },
    { kind: 'para', text: 'Ask a grown-up why the variance divides by n − 1 and you will often hear folklore: “it is the formula”, “it is safer”, “a teacher said so”. There is a real reason, and you can hold it in one picture. Think of a sample of n numbers as a small work team with two jobs: find WHERE the middle is, and say HOW WIDE the spread is around that middle. The first job spends one worker. Once the sample has found its own centre, only n − 1 workers remain to measure the width around it.' },
    { kind: 'para', text: 'The {2, 4, 6} register shows the theft in plain numbers. Around the sample\u2019s own centre x̄ = 4, the squared deviations sum to 8. Around the TRUE centre mu = 3.5, they sum to 8.75. The gap is 0.75 — and 0.75 is exactly n(x̄ − mu)² = 3 × 0.5²: every face in the sample, times the square of how far the sample\u2019s centre sits from the true one. The sample never SEES that 0.75. It is spent buying the centre. The worked chain below makes the arithmetic visible; the derivation then runs the same move for every sample of every size.' },
    { kind: 'example', title: 'The identity on {2, 4, 6}: 8.75 − 0.75 = 8', steps: [
      'Sol. The squares around the true centre mu = 3.5: $(2-3.5)^2 + (4-3.5)^2 + (6-3.5)^2 = 2.25 + 0.25 + 6.25 = 8.75$.',
      'Now, the shift: the sample\u2019s own centre x̄ = 4 sits 0.5 above mu, so $n(\\bar{x} - \\mu)^2 = 3 \\times 0.25 = 0.75$.',
      'So, $8.75 - 0.75 = 8$ — and 8 is exactly the squared deviations around the sample\u2019s own centre (4 + 0 + 4), the sum that s² divides.',
      'Check, the reading: the spread around the sample\u2019s OWN centre is always the true spread MINUS the shift — the sample pays the shift to know its centre at all.',
      'Hence 8.75 − 0.75 = 8 on this register; the derivation below shows the same equation holds for every sample of every size, exactly.',
    ], answer: '8.75 (around mu) − 0.75 = 3 × (0.5)² (the shift) = 8 (around x̄) — verified' },
    { kind: 'derivation', title: 'The n − 1 undo, from the identity to E[s²] = sigma²', statement: 'For a sample of any size $n$ drawn from a population with variance $\\sigma^2$, the squared deviations around the sample mean satisfy $\\sum_i (x_i - \\bar{x})^2 = \\sum_i (x_i - \\mu)^2 - n(\\bar{x} - \\mu)^2$, and dividing by $n - 1$ makes the long-run average come out exactly $\\sigma^2$.', steps: [
      { label: 'Split each deviation', formula: 'x_i - \\bar{x} = (x_i - \\mu) - (\\bar{x} - \\mu)', explanation: 'Every deviation from the sample\u2019s centre walks two legs: from the face to the TRUE centre, then from the true centre to the sample\u2019s own centre. Nothing has been assumed — this is just rearranging.' },
      { label: 'Square and sum the legs', formula: '\\sum_i (x_i - \\bar{x})^2 = \\sum_i (x_i - \\mu)^2 - 2(\\bar{x} - \\mu)\\sum_i (x_i - \\mu) + n(\\bar{x} - \\mu)^2', explanation: 'Squaring the two-leg walk makes three pieces: the true spread, a cross-piece, and the shift repeated on every face. The middle piece carries the sign that will do the work.' },
      { label: 'Fold the cross-piece away', formula: '\\sum_i (x_i - \\mu) = n(\\bar{x} - \\mu) \\;\\Rightarrow\\; \\sum_i (x_i - \\bar{x})^2 = \\sum_i (x_i - \\mu)^2 - n(\\bar{x} - \\mu)^2', explanation: 'The deviations from the TRUE centre must average to the sample\u2019s own miss, so the cross-piece collapses into a second copy of the shift — two halves make one whole shift, subtracted.' },
      { label: 'Take expectations, piece by piece', formula: '\\mathbb{E}\\Big[\\sum_i (x_i - \\mu)^2\\Big] = n\\sigma^2 \\qquad \\mathbb{E}\\Big[n(\\bar{x} - \\mu)^2\\Big] = n \\cdot \\frac{\\sigma^2}{n} = \\sigma^2', explanation: 'Each face carries sigma² of spread around the true centre — n copies in all. And the shift\u2019s expectation is n times the variance of the sample mean, which chapter 5 priced at sigma²/n: exactly ONE sigma².' },
      { label: 'Divide by n − 1', formula: '\\mathbb{E}\\big[s^2\\big] = \\frac{(n-1)\\sigma^2}{n-1} = \\sigma^2', explanation: 'The visible spread therefore averages (n − 1) copies of sigma² — and the divisor n − 1 cancels them exactly, whatever n is.' },
    ], result: 'So $\\sum_i (x_i - \\bar{x})^2$ averages $(n-1)\\sigma^2$, and $s^2$ with the $n-1$ divisor satisfies $\\mathbb{E}[s^2] = \\sigma^2$ for every $n$ — the subtraction is the exact refund of the one square the sample spends estimating its own centre.' },
    { kind: 'callout', tone: 'theorem', title: 'The n − 1 undo', text: 'For a sample of size $n$ drawn from a population with variance $\\sigma^2$, the estimator $s^2 = \\frac{1}{n-1}\\sum_i (x_i - \\bar{x})^2$ satisfies $\\mathbb{E}[s^2] = \\sigma^2$ for every $n$ — unbiased, with no bell shape assumed. The divisor-$n$ cousin satisfies $\\mathbb{E}\\big[\\tfrac{1}{n}\\sum_i (x_i - \\bar{x})^2\\big] = \\tfrac{n-1}{n}\\,\\sigma^2$ — short by exactly the share spent estimating the centre.' },
    { kind: 'para', text: 'Why not divide by n − 2, to be extra safe? Because the theft is EXACTLY one sigma², not more: the shift term $n(\\bar{x} - \\mu)^2$ averages $n \\times \\sigma^2/n = \\sigma^2$ — one variance\u2019s worth, one refund. Divide by n − 2 and you hand back too much, so the estimator aims HIGH. Divide by n and you hand back too little, so it aims low — that is the ladder of section 2. The derivation fixes the price to the penny, which is why the identity was worth doing in full.' },
    { kind: 'formula', name: 'The unbiased sample variance', latex: 's^2 = \\frac{1}{n-1}\\sum_{i=1}^{n} (x_i - \\bar{x})^2, \\qquad \\mathbb{E}[s^2] = \\sigma^2', note: 'Divide by n − 1: the estimator aims exactly at sigma² for every sample size and any population shape.' },
    { kind: 'formula', name: 'The biased cousin (divisor n)', latex: '\\mathbb{E}\\Big[\\frac{1}{n}\\sum_{i=1}^{n} (x_i - \\bar{x})^2\\Big] = \\frac{n-1}{n}\\,\\sigma^2', note: 'Catches the share (n − 1)/n of the truth; the missed share 1/n is the bias the ladder prices.' },

    /* ============================ section 4 ========================= */
    { kind: 'heading', text: 'Efficiency: Two Good Guesses Race' },
    { kind: 'para', text: 'Two kids guess how many cookies are in a jar, round after round. After many rounds, BOTH are exactly right on average — neither aims high, neither aims low. But the first kid\u2019s guesses swing wildly: 60, then 12, then 95. The second kid\u2019s guesses stay in a narrow band near the truth. Same aim, very different wobble. When two guessing rules both aim true, you take the steadier one. That second virtue has a name: **efficiency**.' },
    { kind: 'para', text: 'The die census stages a fair race. Roll three faces and compute two statistics on each triple: the mean of the three, and the median — the middle face when the three are lined up. Enumerate all 6 × 6 × 6 = 216 ordered triples, compute both statistics on every one, and price each rule\u2019s spread around its own average. Both centre on 3.5 EXACTLY — both are unbiased here, so the race is purely about wobble. The spreads split them: the mean\u2019s variance is sigma²/3 = 0.9722, the median\u2019s is 1.8796 — nearly double.' },
    { kind: 'para', text: 'The comparison number is the ratio of the variances, and it has an official name. The **relative efficiency** of the mean against the median is 0.9722/1.8796 = 0.5172. Read it out loud: to match the median\u2019s steadiness, the mean needs only about 0.5172 times as much work — roughly HALF the data. Or run the ratio the other way: the median needs about 1.9333 times as many triples to be as steady as the mean. Same aim, half the price. That is what efficiency buys, and why the mean is the default statistic of the whole book.' },
    { kind: 'callout', tone: 'definition', title: 'Relative efficiency, formally', text: 'When two estimators are both unbiased for the same population quantity, the relative efficiency of A against B is said to be the ratio $\\operatorname{Var}(A)/\\operatorname{Var}(B)$ of their sampling variances — a value below 1 marks A as the tighter, steadier guesser. In five-year-old words: two kids both guess the cookies right on average; divide how widely the first swings by how widely the second swings. Small ratio — first kid wins the race.' },
    { kind: 'table', caption: 'The race scorecard from the 216-triple census: both statistics centre exactly on mu = 3.5, so the race is decided on spread alone — relative efficiency 0.9722/1.8796 = 0.5172.', head: ['Statistic on three rolls', 'Centre E', 'Spread Var', 'Verdict'], rows: [
      ['the mean of the 3 faces', '3.5', '0.9722 = sigma²/3', 'unbiased and tighter — wins the race'],
      ['the median of the 3 faces', '3.5', '1.8796', 'unbiased but wider — loses, fairly'],
    ] },
    { kind: 'figure', caption: 'The efficiency race over one axis: both statistics centre on mu = 3.5, but the mean of 3 (Var 0.9722) hugs the centre while the median of 3 (Var 1.8796) sprawls. Relative efficiency 0.5172: the mean reaches the median\u2019s steadiness with about half the data.', svg: statAFig4() },
    { kind: 'para', text: 'Unbiased AND tight — the professional bar needs both virtues at once. A guess that aims true but swings wildly wastes data. A guess that is steady but aims wrong lies confidently, with a straight face. The mean of 3 passes both tests against the median on this census. Not every contest in statistics ends so cleanly, and later lessons will meet estimators that win one virtue and lose another — but you now own the two dials any contest is scored on: where the guesses centre, and how far they spread.' },
    { kind: 'callout', tone: 'warn', title: '“My sample said so” is not a virtue', text: 'Unbiasedness and efficiency are properties of a RULE, judged over all samples — never of one sample\u2019s number. The register {2, 4, 6} gave s² = 4, ABOVE the true 2.9167: that one sample over-states the spread. Another triple would under-state it. The n − 1 rule is still exactly unbiased, because across ALL samples its misses cancel to zero — the 36-pair enumeration showed it landing on 2.9167 exactly. One spoon can flatter or slander the pot; only the census of spoons grades the spoon.' },

    /* ============================ section 5 ========================= */
    { kind: 'heading', text: 'Consistency: More Data, Less Error' },
    { kind: 'para', text: 'One spoon can fool you. Ten spoons, stirred well, cannot fool you much. A hundred make the pot\u2019s verdict a sure thing. That everyday faith — more data, less error — is a real property a rule can have, and it has a name: **consistency**. A consistent estimator is one whose error shrinks as the sample grows, so that with enough data the guess and the truth become arbitrarily close. Not every rule has it; the good ones do.' },
    { kind: 'para', text: 'Chebyshev\u2019s inequality — met in the probability half of the book — turns the faith into a guarantee that assumes almost nothing. For the sample mean it prices the chance of a big miss: $P(|\\bar{x} - \\mu| > 0.5) \\le \\sigma^2/(n \\times 0.5^2) = 2.9167/(0.25\\,n)$. At n = 25 the ceiling is 0.4667 — barely better than a coin flip, and honest about it. At n = 100 it falls to 0.1167. At n = 400 it is 0.0292. Every quadrupling of n cuts the ceiling to a quarter — the square-root law of chapter 5, heard again in probability units.' },
    { kind: 'para', text: 'The normal approximation answers the same question with a stronger licence and a far tighter price. At n = 100 the standard error of the mean is 1.7078/√100 = 0.17078; a miss of 0.5 is z = 0.5/0.17078 = 2.9277 standard errors; and under the bell, the two-sided tail is 0.0034 — about 34 times tighter than Chebyshev\u2019s 0.1167. Both numbers are honest. They are honest about DIFFERENT contracts, and keeping the contracts apart is the discipline:' },
    { kind: 'list', marker: 'roman', items: [
      'the **Chebyshev ceiling** is true for EVERY population with this variance — any shape, however ugly, and any sample size; it buys universality and pays in looseness;',
      'the **normal price** is the honest figure when the bell licence holds — many draws and a CLT-eligible population, the contract 5.2 wrote down;',
      'the **honest habit** is to name which contract you are quoting: a ceiling when you must guarantee, a price when you may assume.',
    ] },
    { kind: 'callout', tone: 'definition', title: 'Consistency, formally', text: 'An estimator is said to be **consistent** for a population quantity if, as the sample size $n$ grows, its sampling distribution squeezes down onto the true value: for every tolerated miss $\\varepsilon > 0$, the probability $P(|\\text{estimate} - \\text{truth}| > \\varepsilon)$ falls to $0$ as $n$ grows. In five-year-old words: taste more spoons and the chance of a badly wrong verdict fades away — with enough spoons it fades to nothing. For the sample mean, the Chebyshev ceiling $\\sigma^2/(n\\varepsilon^2)$ is a certificate of exactly that, valid for any population.' },
    { kind: 'table', caption: 'The consistency ladder: Chebyshev\u2019s ceiling on a half-face miss, sigma²/(0.25 n). Every quadrupling of n quarters the ceiling — and the bound, unlike a computed error, is guaranteed for any population.', head: ['n', 'Ceiling on P(|x̄ − 3.5| > 0.5)', 'How to read it'], rows: [
      ['25', '0.4667', 'no real guarantee yet — a coin-flip risk'],
      ['100', '0.1167', 'about one chance in nine, worst case'],
      ['400', '0.0292', 'about one chance in thirty-four, worst case'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'A bound and a price are different kinds of honest', text: 'Chebyshev\u2019s 0.1167 at n = 100 and the bell\u2019s 0.0034 do not contradict each other. The ceiling is a WORST-CASE promise: no population shape can push the true miss chance past it. The price is a SHAPE-DEPENDENT estimate: for populations the CLT actually covers, 0.0034 is what the miss costs. A ceiling must sit above the price it shelters — 0.1167 above 0.0034 is the design, not a dispute. Quoting the ceiling as the expected error overstates; quoting the price as a promise overclaims.' },
    { kind: 'formula', name: 'The consistency ceiling for the sample mean', latex: 'P\\left(|\\bar{x} - \\mu| > \\varepsilon\\right) \\le \\frac{\\sigma^2}{n\\,\\varepsilon^2} \\;\\longrightarrow\\; 0 \\quad \\text{as } n \\text{ grows}', note: 'Shape-free (Chebyshev): any population with variance sigma², any n. Quadruple n and the ceiling quarters — consistency certified.' },

    /* ============================ section 6 ========================= */
    { kind: 'heading', text: 'What a Point Estimate Cannot Say' },
    { kind: 'para', text: 'Here is the confession that ends the lesson. A point estimate is ONE number. It stands there — 4.0, or 2 — with no badge saying how far off it probably is, no honest word about its own wobble. The spoon tells you the taste, but not how sure the taste is. Two samples of the same size hand you different numbers (4.0 here, 3.5 there), and the point estimate cannot say which to trust. That missing honesty is not a flaw to repair in this lesson. It is the door into 6.2, where one number grows into an honest range.' },
    { kind: 'para', text: 'Three virtues now sit on your shelf, and you can work each one. Aim true: **unbiasedness**, graded by $\\mathbb{E}$ against the truth. Wobble less: **efficiency**, graded by the variance ratio. Steady down: **consistency**, graded by the falling ceiling. The lessons ahead build every interval and every test on these dials — the n − 1 divisor you now DERIVE rather than memorise, and the variance of the mean, sigma²/n, prices every confidence interval to come. When 6.2 grows one number into a range, it will be spending exactly what this lesson banked.' },
    { kind: 'para', text: 'The terms below collect the eight phrases this lesson owns. Then come the exercises: they ask you to say the ideas in words, walk the {2, 4, 6} register and the 36-pair census, derive the identity that makes n − 1 honest, race the mean against the median, and climb the consistency ladder. Work them with the register at hand and check every digit against the tables — nothing here is too small to verify.' },
    { kind: 'terms', items: [
      { term: 'point estimate', def: 'One number computed from a sample and used as the standing guess for a population quantity — $\\bar{x}$ for mu, $s$ for sigma, $\\hat{p}$ for p. The spoon-taste number that stands in for the pot; it says nothing yet about its own wobble.' },
      { term: 'estimator', def: 'The RULE that turns a sample into a guess — the sample mean, the sample variance, the sample median. The estimate is the number the rule returns on one particular sample. The rule is judged over all possible samples, never one.' },
      { term: 'unbiased estimator', def: 'An estimator whose sampling distribution centres exactly on the quantity it estimates: $\\mathbb{E}[\\bar{x}] = \\mu$ for every n, and with the n − 1 divisor $\\mathbb{E}[s^2] = \\sigma^2$ — right on average over every possible sample, though any single sample may miss.' },
      { term: 'biased estimator', def: 'An estimator whose long-run average misses the target. The n-divisor s² is biased low: it catches the share (n − 1)/n of sigma² — 1.4583 instead of 2.9167 at n = 2, 0.8889 of the truth at n = 9, never quite the whole at any finite n.' },
      { term: 'efficiency', def: 'The tightness virtue: between estimators that aim equally true, the one whose guesses spread less is the more efficient. Graded by the sampling variance — the mean of 3 rolls at 0.9722 beats the median of 3 at 1.8796 on the die census.' },
      { term: 'relative efficiency', def: 'The ratio $\\operatorname{Var}(A)/\\operatorname{Var}(B)$ for two unbiased estimators of the same quantity; 0.5172 for the mean of 3 against the median of 3 — the mean needs about half the data to match the median\u2019s steadiness.' },
      { term: 'consistency', def: 'The property that the estimator\u2019s error shrinks as n grows: for every tolerated miss ε, the probability of exceeding it falls to 0 as the sample grows. The Chebyshev ceiling sigma²/(n·ε²) is a shape-free certificate — 0.4667 at n = 25, 0.1167 at n = 100, 0.0292 at n = 400.' },
      { term: 'sampling variability', def: 'The fact that the same statistic on fresh same-size samples takes different values — x̄ = 4.0 for {2, 4, 6}, other values for other triples. The wobble that unbiasedness centres, efficiency tightens, and consistency fades as data grows.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Where the exams price this lesson', text: 'JEE Main\u2019s statistics unit prices the mean and standard deviation machinery this lesson stands on — the computational base the census sits on. The digital SAT\u2019s data-inference items hand you a sample statistic against a population claim, and the hidden grading key is unbiasedness: does the statistic centre on the truth, and what happens to the wobble when the sample grows? A-Level and IB statistics open their estimation half exactly here — “point estimate” is often the first technical term on the paper. And IIT JAM MS Section 9 (Estimation: unbiasedness, consistency, relative efficiency) owns this same ground at university depth; the three virtues you just derived are its opening weeks.' },

    /* ============================ exercises ========================= */
    { kind: 'exercises', title: 'Exercises 6.1', sets: [
      { level: 'L1', questions: [
        { q: 'In your own words, say what a point estimate is. Use the soup-and-pot picture: what plays the pot, what plays the spoon, and why is one number enough to stand in for the whole?',
          solution: [
            'Sol. The pot is the whole population — every face, every unit, the complete truth. The spoon is a sample stirred out of it, and the number you compute from the spoon (a mean, a spread, a share) is the point estimate.',
            'Now, one number is enough because the sample was drawn to mirror the pot: a well-stirred spoon really does taste like the soup, so a well-drawn sample really does carry real information about the population.',
            'So, the estimate is one number standing at one spot — a point — for a quantity that belongs to the whole population: $\\bar{x}$ stands in for mu, $s$ for sigma.',
            'Hence a point estimate is the spoon\u2019s verdict written as a single number: honest information about the pot, bought with a taste instead of the whole pot — and this lesson grades how well such stand-ins behave.',
          ],
          answer: 'One number from the sample standing in for a population truth — the spoon tasted so the pot need not be drunk.' },
        { q: 'The die census has mu = 3.5. In words, with no computation, explain why the sample mean x̄ is an unbiased estimator of mu whatever the sample size n.',
          solution: [
            'Sol. Unbiased means the guesses centre on the truth when averaged over every sample the rule can draw — so the question is where the sampling distribution of x̄ balances.',
            'Now, averaging cannot move a centre: each roll carries expectation mu = 3.5, and the mean of n rolls is their sum divided by n, so n copies of 3.5 divide by n back to 3.5.',
            'So, the die treats every face even-handedly and the mean preserves that even-handedness — no face is systematically favoured, so no systematic lean can appear.',
            'Hence E[x̄] = 3.5 = mu for every n: the sample mean is unbiased for the die census by linearity of expectation alone, with no computation and no bell needed.',
          ],
          answer: 'E[x̄] = 3.5 = mu for every n — averaging preserves the centre, so the mean aims true.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The sample {2, 4, 6} is drawn from the die census (sigma² = 2.9167). Compute s² with the n − 1 divisor AND with the plain n divisor, and say which version is the unbiased estimator.',
          solution: [
            'Sol. The sample mean is (2 + 4 + 6)/3 = 4.0, the deviations from it are −2, 0, +2, and their squares sum to 4 + 0 + 4 = 8.',
            'Now, the two divisors: with n − 1, $s^2 = 8/(3-1) = 8/2 = 4$; with the plain n, $8/3 = 2.6667$.',
            'So, the n − 1 version (4) is the unbiased one — over all samples it averages to exactly sigma² = 2.9167 — while the n version aims low, catching only the share (n − 1)/n of the truth.',
            'Check, the long run: one sample can over-state (4 is above 2.9167) and another under-state; unbiasedness lives in the AVERAGE over all samples, where the n − 1 divisor lands exactly.',
            'Hence s² = 4 with the n − 1 divisor is the honest estimate; 2.6667 with the n divisor is the short-changed cousin.',
          ],
          figures: [{ caption: 'The {2, 4, 6} identity annotated: the squares around mu = 3.5 sum to 8.75, the sample\u2019s own shift costs 3 × (4 − 3.5)² = 0.75, and 8.75 − 0.75 = 8 — exactly the squared deviations around x̄ = 4 that s² divides by n − 1.', svg: statASol1() }],
          answer: 's² = 8/2 = 4 with the n − 1 divisor (unbiased); 8/3 = 2.6667 with the n divisor.' },
        { q: 'Over the complete 36-pair enumeration of two rolls, E[s²] = 2.9167 with the n − 1 divisor but 1.4583 with the n divisor. Explain in words why one subtraction repairs the estimator EXACTLY.',
          solution: [
            'Sol. On every ordered pair the two versions divide the SAME squared deviations: with n − 1 = 1 the divisor gives the whole sum; with n = 2 it gives exactly HALF the sum.',
            'Now, halving every value halves the average: if the n − 1 version averages 2.9167 over the 36 pairs, the n version averages 2.9167/2 = 1.4583 — short by the share 1/n = 1/2.',
            'So, the repair must restore exactly what the denominator stole, sample by sample. Dividing by n − 1 instead of n hands back the missing share every time, so the aim error vanishes — not shrinks, vanishes.',
            'Check, the ladder: at bigger n the stolen share is smaller (0.75 at n = 4, 0.8889 at n = 9, 0.9722 at n = 36), but only the n − 1 divisor catches it fully at EVERY n.',
            'Hence one subtraction is the exact undo: 2.9167 with n − 1, 1.4583 with n — the bias ladder is this same share, caught and missed.',
          ],
          answer: 'n − 1 divisor lands on 2.9167 exactly; divisor n lands on 1.4583 = sigma²/2 — the subtraction restores the stolen share.' },
        { q: 'Compute the bias factor (n − 1)/n of the n-divisor s² at n = 9, and state what share of sigma² that version catches and what share it misses.',
          solution: [
            'Sol. The factor is $(n-1)/n = (9-1)/9 = 8/9 = 0.8889$ — the share of sigma² the n-divisor version catches in the long run.',
            'Now, the missed share is $1/n = 1/9 = 0.1111$: on average, that slice of the true variance never reaches the estimate.',
            'So, at n = 9 the n-divisor s² still under-reports the spread by about eleven percent — the ladder\u2019s middle rung, healing only as n grows (0.9722 at n = 36, 0.99 at n = 100).',
            'Check, the repair: the n − 1 divisor catches the share 1 — ALL of sigma² — at every n, which is why it is the unbiased choice and the one this book\u2019s formulae use.',
            'Hence the bias factor at n = 9 is 0.8889: catch 0.8889, miss 0.1111, repair with n − 1.',
          ],
          figures: [{ caption: 'The (n − 1)/n ladder priced against sigma² = 2.9167: the n-divisor version catches 1.4583 at n = 2, 2.5926 at n = 9 and 2.8356 at n = 36, while the n − 1 divisor alone catches all of 2.9167 at every n.', svg: statASol2() }],
          answer: '(n − 1)/n = 8/9 = 0.8889 caught; 1/9 = 0.1111 missed; the n − 1 divisor catches all of sigma².' },
      ] },
      { level: 'L3', questions: [
        { q: 'On the sample {2, 4, 6}, verify the identity “squares around mu − n(x̄ − mu)² = squares around x̄” piece by piece, and confirm 8.75 − 0.75 = 8.',
          solution: [
            'Sol. The squares around the true centre mu = 3.5: $(2-3.5)^2 + (4-3.5)^2 + (6-3.5)^2 = 2.25 + 0.25 + 6.25 = 8.75$.',
            'Now, the shift piece: the sample\u2019s centre x̄ = 4 sits 0.5 above mu, so $n(\\bar{x} - \\mu)^2 = 3 \\times 0.25 = 0.75$.',
            'So, $8.75 - 0.75 = 8$ — and 8 is exactly the squared deviations around the sample\u2019s own centre (4 + 0 + 4), the sum s² divides.',
            'Check, the reading: the sample never sees the 0.75 — that square is spent buying the centre, so its own spread-sum is the true one MINUS the shift, always.',
            'Hence 8.75 − 0.75 = 8: the identity verified on the register, piece by piece.',
          ],
          answer: '8.75 (around mu) − 0.75 = 3 × (0.5)² (the shift) = 8 (around x̄) — verified.' },
        { q: 'State the identity in symbols for a sample of size n, and say what each of its three pieces measures.',
          solution: [
            'Sol. In symbols: $\\sum_i (x_i - \\bar{x})^2 = \\sum_i (x_i - \\mu)^2 - n(\\bar{x} - \\mu)^2$ — exact for every sample, no assumptions.',
            'Now, the first piece $\\sum_i (x_i - \\bar{x})^2$ is what the sample can compute: its own spread around its own centre — the numerator of s².',
            'So, the second piece $\\sum_i (x_i - \\mu)^2$ is the spread around the TRUE centre — bigger or equal, because mu is where the squares are smallest — and the third piece $n(\\bar{x} - \\mu)^2$ is the gap: n faces times the square of the sample centre\u2019s own miss.',
            'Check, the {2, 4, 6} pricing: 8 (own spread) = 8.75 (true spread) − 0.75 (the gap) — symbols and register agree to the digit.',
            'Hence the identity says: the sample\u2019s visible spread is the true spread with the centre-purchase subtracted — one clean, checkable equation.',
          ],
          answer: 'Σ(xi − x̄)² = Σ(xi − mu)² − n(x̄ − mu)²: own spread = true spread − the centre\u2019s price.' },
        { q: 'Taking expectations of the identity, explain why the n − 1 divisor makes E[s²] = sigma². Name the expectation of each piece.',
          solution: [
            'Sol. Average the identity over all samples — expectation is linear, so it walks through sums and constants untouched.',
            'Now, the true-spread piece: each of the n faces carries sigma² of spread around mu, so its expectation is $n\\sigma^2$.',
            'So, the shift piece: $\\mathbb{E}\\big[n(\\bar{x} - \\mu)^2\\big] = n \\times \\operatorname{Var}(\\bar{x}) = n \\times \\sigma^2/n = \\sigma^2$ — exactly ONE sigma², no more.',
            'Check, the assembly: the visible spread averages $n\\sigma^2 - \\sigma^2 = (n-1)\\sigma^2$, so dividing by n − 1 returns $\\sigma^2$ — and dividing by anything else leaves a lean.',
            'Hence the n − 1 divisor is the precise undo: one square spent on the centre, one refund in the denominator.',
          ],
          answer: 'E[visible sum] = nσ² − σ² = (n − 1)σ², so ÷ (n − 1) returns E[s²] = σ² exactly.' },
      ] },
      { level: 'L4', questions: [
        { q: 'In the 216-triple census, the mean of 3 has variance 0.9722 and the median of 3 has variance 1.8796, both centred on 3.5. Which estimator wins the race, and by roughly what factor is one steadier than the other?',
          solution: [
            'Sol. Both centre on E = 3.5 exactly, so the race is run on spread alone: 0.9722 for the mean against 1.8796 for the median.',
            'Now, the mean\u2019s variance is the SMALLER, so the mean of 3 wins: its guesses hug 3.5 more tightly than the median\u2019s do.',
            'So, the factor: $1.8796/0.9722 = 1.9333$ — the median\u2019s spread is nearly twice the mean\u2019s, so the median needs about twice the replication to be as steady.',
            'Check, fairness: the median is unbiased here too (E = 3.5), so it loses on efficiency only — a fair loss of steadiness, not an aim error.',
            'Hence the mean of 3 wins the race, steadier by a factor of about 1.93.',
          ],
          answer: 'The mean of 3 wins: Var 0.9722 versus 1.8796 — steadier by a factor of 1.9333.' },
        { q: 'Compute the relative efficiency of the mean of 3 against the median of 3, and read the number aloud in plain words.',
          solution: [
            'Sol. Relative efficiency is the ratio of the sampling variances: $\\operatorname{Var}(\\text{mean})/\\operatorname{Var}(\\text{median}) = 0.9722/1.8796 = 0.5172$.',
            'Now, read it: below 1 marks the first estimator (the mean) as the tighter — and 0.5172 says the mean needs only about 0.5172 times as much data to match the median\u2019s steadiness.',
            'So, run the ratio the other way for the same fact: the median needs $1/0.5172 = 1.9333$ times as many triples — roughly TWICE the work — to be as steady as the mean.',
            'Check, what the number ignores: both statistics are unbiased here, so the ratio compares pure wobble — no aim error hides inside it.',
            'Hence relative efficiency 0.5172: same aim, about half the price — and that is why the mean is the default statistic.',
          ],
          answer: '0.9722/1.8796 = 0.5172 — the mean matches the median\u2019s steadiness with about half the data.' },
        { q: 'The sample {2, 4, 6} gave s² = 4, ABOVE the true sigma² = 2.9167. Does that one sample disprove unbiasedness of the n − 1 estimator? Explain what unbiasedness does and does not claim.',
          solution: [
            'Sol. No — and the reason is the heart of the lesson: unbiasedness is a claim about the RULE averaged over ALL samples, never about one sample\u2019s number.',
            'Now, this sample\u2019s s² = 4 over-states the spread; another triple would under-state it. The misses run in both directions across the census of samples.',
            'So, what the n − 1 rule promises: over ALL samples its errors cancel — the average lands exactly on 2.9167, as the 36-pair enumeration showed (E[s²] = 2.9167, exact).',
            'Check, the darts picture: one dart high is not an aim error; the aim error is where the WHOLE cloud of darts centres. One sample is one dart.',
            'Hence {2, 4, 6} over-stating says nothing against the rule: “my sample said so” grades the dart, and unbiasedness grades the player.',
          ],
          answer: 'No — unbiasedness lives in the average over all samples (E[s²] = 2.9167 exactly); one sample\u2019s 4 is one dart, not the aim.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Prove from the variance-of-a-sum law that Var(mean of 3) = sigma²/3 = 0.9722 for three independent rolls of the die census. State the law you use and where independence enters.',
          solution: [
            'Sol. The law: for INDEPENDENT random variables, the variance of a sum is the sum of the variances — every cross-term vanishes. The mean of 3 is $\\bar{x} = (x_1 + x_2 + x_3)/3$.',
            'Now, $\\operatorname{Var}(\\bar{x}) = \\tfrac{1}{9}\\operatorname{Var}(x_1 + x_2 + x_3) = \\tfrac{1}{9}\\left(\\sigma^2 + \\sigma^2 + \\sigma^2\\right) = \\tfrac{3\\sigma^2}{9}$ — independence is spent exactly here, killing the cross-terms.',
            'So, $\\operatorname{Var}(\\bar{x}) = \\sigma^2/3 = (35/12)/3 = 35/36 = 0.9722$ — exact, no enumeration needed.',
            'Check, the census agrees: averaging the 216 triples\u2019 means reproduces 0.9722 to all four digits — law and census, one answer.',
            'Hence Var(mean of 3) = sigma²/3 = 0.9722: averaging n independent rolls divides the variance by n — the engine behind every tightening ladder.',
          ],
          answer: 'Var = 3σ²/9 = σ²/3 = (35/12)/3 = 0.9722 — variance-of-a-sum, cross-terms zero by independence.' },
        { q: 'The consistency ladder prices P(|x̄ − 3.5| > 0.5) at n = 100: Chebyshev\u2019s ceiling says at most 0.1167, the normal approximation says about 0.0034 (z = 2.9277). Explain how BOTH can be honest statements about the same event.',
          solution: [
            'Sol. They are different KINDS of claims. Chebyshev\u2019s 0.1167 is a ceiling proved with NO shape assumption: any population with variance 2.9167, however ugly, cannot push the miss chance past it.',
            'Now, the 0.0034 is a price computed UNDER the bell licence: at n = 100 the standard error is 1.7078/√100 = 0.17078, the miss 0.5 is z = 2.9277 standard errors, and the CLT (5.2) says x̄\u2019s distribution is then near-bell — the two-sided tail is about 0.0034.',
            'So, a ceiling must sit above the price it shelters: 0.1167 ≥ 0.0034 is the design, not a dispute — the ceiling also covers populations the bell licence never reaches.',
            'Check, the reading discipline: quote 0.1167 when you must GUARANTEE for any population; quote 0.0034 when you may ASSUME the near-bell regime that large n buys.',
            'Hence both are honest about different contracts — a worst-case promise and a shape-dependent price — and naming your contract is the whole discipline.',
          ],
          figures: [{ caption: 'The Chebyshev ceiling falling on a true log scale: 0.4667 at n = 25, 0.1167 at n = 100, 0.0292 at n = 400 — equal steps, because every quadrupling of n quarters the bound — with the normal price 0.0034 (z = 2.9277) far beneath at n = 100.', svg: statASol3() }],
          answer: 'Ceiling 0.1167 (any population) versus price 0.0034 (bell licence, z = 2.9277) — both honest, different contracts.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive E[s²] = sigma² for a sample of any size n, starting from the identity Σ(xi − x̄)² = Σ(xi − mu)² − n(x̄ − mu)². Show every step and name where each expectation law enters.',
          solution: [
            'Sol. Average the identity over all samples — linearity of expectation walks straight through sums and constants: $\\mathbb{E}\\big[\\sum_i (x_i - \\bar{x})^2\\big] = \\mathbb{E}\\big[\\sum_i (x_i - \\mu)^2\\big] - \\mathbb{E}\\big[n(\\bar{x} - \\mu)^2\\big]$.',
            'Now, the first piece: each face carries sigma² of spread around the true centre, so the expectation is $n\\sigma^2$ — n copies, no independence needed.',
            'So, the second piece: $\\mathbb{E}\\big[(\\bar{x} - \\mu)^2\\big] = \\operatorname{Var}(\\bar{x}) = \\sigma^2/n$ (chapter 5\u2019s engine), so $\\mathbb{E}\\big[n(\\bar{x} - \\mu)^2\\big] = \\sigma^2$ — exactly one variance\u2019s worth.',
            'Check, the assembly: $n\\sigma^2 - \\sigma^2 = (n-1)\\sigma^2$, so $\\mathbb{E}[s^2] = (n-1)\\sigma^2/(n-1) = \\sigma^2$ — exact at every n, with no bell assumed anywhere.',
            'Hence the n − 1 divisor is derived, not folklore: one sigma² is spent estimating the centre, and subtracting one from n is its exact refund.',
          ],
          answer: 'E[visible sum] = nσ² − σ² = (n − 1)σ², so E[s²] = σ² for every n — the exact undo.' },
        { q: 'Essay. The three virtues — unbiasedness, efficiency, consistency — are separate dials. Can an estimator carry two and miss the third? Name at least one concrete case and say what the miss costs.',
          solution: [
            'Sol. Yes — the dials move separately, and the die census supplies a clean case: the MEDIAN of 3 is unbiased (E = 3.5 exactly) yet inefficient (Var 1.8796 against the mean\u2019s 0.9722, relative efficiency 0.5172).',
            'Now, the median keeps the other two virtues — it is consistent too, since its spread also fades as n grows — so it holds aim and the fade while losing the steadiness race at every finite n.',
            'So, the reverse case exists as well: the n-DIVISOR s² is consistent (its missed share 1/n fades to zero) but BIASED at every finite n — 1.4583 against 2.9167 at n = 2 on the 36-pair census.',
            'Check, the price of each miss: the biased estimator lies a little at every finite n, shrinking only slowly; the inefficient one wastes data forever — twice the work for the median\u2019s steadiness here.',
            'Hence the three virtues are genuinely separate dials — aim, wobble, fade — and a professional choice names which dial it sacrifices, and what that sacrifice costs.',
          ],
          answer: 'Yes — the median of 3: unbiased and consistent but inefficient (0.5172); the n-divisor s²: consistent but biased low. The dials move separately.' },
      ] },
    ] },

    /* ============================ quiz ============================== */
    { kind: 'quiz', title: 'Quiz 6.1', items: [
      { q: 'A point estimate is best described as…',
        options: [
          'a range of values built to cover the truth with stated confidence',
          'one number computed from the sample, standing in for a population quantity',
          'the population\u2019s own true value, read off exactly',
          'any guess made before the data is collected',
          'the full list of values every possible sample would give',
        ],
        answer: 1,
        explain: 'A point estimate is ONE number from the sample standing in for a population quantity — the spoon-taste number of this lesson. Option 0 describes a confidence INTERVAL (the honesty 6.2 adds on top); option 2 is the population truth itself, which no sample hands you for free; option 3 is a guess with no data behind it, not an estimator\u2019s output; option 4 describes the sampling distribution — the method\u2019s whole cloud of possible values, not the single number you report.' },
      { q: 'The sample variance computed with divisor n (not n − 1) is biased. Averaged over all samples, it lands on…',
        options: [
          'sigma² exactly — the divisor cannot move a long-run average',
          'MORE than sigma² — sample spreads always over-state',
          'the share (n − 1)/n of sigma² — short by exactly 1/n',
          'zero — the deviations around x̄ average to nothing',
          '(n + 1)/n of sigma² — it over-corrects above the truth',
        ],
        answer: 2,
        explain: 'The n-divisor version catches only the share (n − 1)/n of the truth: 1.4583 against 2.9167 at n = 2 on the 36-pair census, 0.8889 of sigma² at n = 9, never quite the whole at any finite n. Option 0 is the n − 1 divisor\u2019s achievement, not this one; option 1 inverts the direction — the visible sum loses the centre-square, so divisor n aims LOW; option 3 confuses the deviations\u2019 average (zero) with the SQUARED deviations\u2019 average (positive); option 4 invents an over-correction — the ladder climbs to 1 from below, never past it.' },
      { q: 'On the die census the 216-triple race is scored: Var(mean of 3) = 0.9722, Var(median of 3) = 1.8796, both centred on 3.5. The relative efficiency of the mean against the median is…',
        options: [
          '1.8796/0.9722 = 1.9333 — the median is nearly twice as steady',
          'exactly 1 — both are unbiased, so they must tie',
          '2.9167 — the population variance itself prices every race',
          '0.9722/1.8796 = 0.5172 — the mean needs about half the data to match the median',
          '0 — unbiasedness forces one of the variances to vanish',
        ],
        answer: 3,
        explain: 'Relative efficiency divides the chosen estimator\u2019s variance by the rival\u2019s: 0.9722/1.8796 = 0.5172, below 1 because the mean is the tighter. Option 0 inverts the ratio and thereby crowns the loser; option 1 confuses equal CENTRES with equal SPREADS — unbiasedness says nothing about variances; option 2 quotes sigma², the quantity both estimators chase, not the race score; option 4 is impossible — both spreads are positive and measured (0.9722 and 1.8796).' },
      { q: 'At n = 100 from the die census, Chebyshev\u2019s ceiling on P(|x̄ − 3.5| > 0.5) is…',
        options: [
          '0.0034 — the exact miss probability for ANY population',
          '0.1167 — a ceiling guaranteed for any population with this variance',
          '0.9722 — the bias factor prices the miss too',
          'sigma² = 2.9167 — a variance bounds every probability directly',
          '0.4667 — the n = 25 rung, unchanged by sample size',
        ],
        answer: 1,
        explain: 'Chebyshev prices the miss with sigma²/(n·0.5²) = 2.9167/25 = 0.1167 at n = 100 — shape-free, true for every population. Option 0 is the normal approximation\u2019s price (z = 2.9277), which needs the CLT licence and is NOT guaranteed for ugly shapes; option 2 is the (n − 1)/n variance-share of the biased s², a different instrument entirely; option 3 confuses a variance with the bound\u2019s form sigma²/(n·ε²); option 4 is the n = 25 rung — quadruple n and the ceiling quarters to 0.1167.' },
      { q: 'Which statement about consistency is exactly right?',
        options: [
          'A consistent estimator must also be unbiased — the two always travel together',
          'Consistency means one huge sample\u2019s estimate EQUALS the truth exactly',
          'Consistency says the estimator\u2019s error GROWS as the sample grows',
          'Consistency holds only for bell-shaped populations',
          'A consistent estimator\u2019s error shrinks as n grows — for every tolerated miss, the chance of exceeding it fades to 0',
        ],
        answer: 4,
        explain: 'Consistency is the fading-error property: the ceiling sigma²/(n·ε²) quarters with every quadrupling of n — 0.4667 at n = 25, 0.1167 at n = 100, 0.0292 at n = 400 — guaranteed for any population with this variance, no bell assumed. Option 0 overstates the company: a biased estimator whose bias fades (the n-divisor s², short by the share 1/n) is consistent yet biased at every finite n. Option 1 confuses the limit with one sample: no finite estimate EQUALS the truth exactly — the shrinking happens as n grows. Option 2 inverts the direction: the error falls with more data, never grows. Option 3 invents a shape licence: the ceiling holds for any population with the stated variance — Chebyshev never asks for a bell.' },
    ] },
  ],
}
