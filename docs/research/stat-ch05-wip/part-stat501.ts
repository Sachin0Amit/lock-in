import type { Lesson } from '/home/z/my-project/src/data/library/types'

/* ==================================================================
 * seat A — lesson 5.1 'The Sample Mean as a Random Variable'
 * Statistics ch.5 'Probability Meets Data: Sampling Distributions'
 * (EXAM-GAP LANE RUN 41 — SOLO RELAUNCH: the 4-seat wave died empty,
 * so this seat flies alone on the standing wall precedent, runs 5-27
 * and every solo relaunch since).
 *
 * Every arithmetic fact below is pinned in
 * docs/research/stat-ch05-wip/pin_check_stat5.py (171/171 GREEN, run
 * BEFORE any prose and re-verified live this session): the die census
 * (mu 3.5, sigma² 35/12 = 2.9167, sigma 1.7078), the sigma over root
 * n ladder at n = 1, 4, 9, 25, 36, 64, 100, the enumerated {1,2,3}
 * registers with and without replacement, the N = 6 crew register
 * with the finite-population correction, and the Chebyshev/normal
 * contrast pair at n = 64 (bound 0.2848 vs engine 0.0610, z 1.8737).
 * Ground: OpenStax Introductory Statistics (the sampling-distribution
 * and CLT chapters — CC BY, the standard open register this teaching
 * line follows; cited as ground, reproduced nowhere). Quiz key A:
 * [1, 3, 0, 4, 1]. STUDY-NEVER-REPRODUCE: every sentence, figure,
 * Illustration, exercise and quiz item below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the vivid figure palette — warm hues only)   */
/* ------------------------------------------------------------------ */
const cA = {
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
const fA = 'ui-sans-serif, system-ui, sans-serif'
const rA = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* seat A SVG helpers (plain text only — no TeX, no ^, minus U+2212)   */
/* ------------------------------------------------------------------ */
const statATxt = (
  x: number, y: number, s: string, size = 12, fill = cA.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="${cA.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rA(x)}" y="${rA(y)}" font-family="${fA}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const statALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cA.ink, w = 2, dash = '',
): string =>
  `<line x1="${rA(x1)}" y1="${rA(y1)}" x2="${rA(x2)}" y2="${rA(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statADot = (x: number, y: number, color = cA.orange, r = 4): string =>
  `<circle cx="${rA(x)}" cy="${rA(y)}" r="${r}" fill="${color}"/>`

const statARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${rA(x)}" y="${rA(y)}" width="${rA(w)}" height="${rA(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const statAArrow = (x1: number, y1: number, x2: number, y2: number, color = cA.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return statALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rA(x2)},${rA(y2)} ${rA(bx + px * 4)},${rA(by + py * 4)} ${rA(bx - px * 4)},${rA(by - py * 4)}" fill="${color}"/>`
}

const statAArr2 = (x1: number, y1: number, x2: number, y2: number, color = cA.amber, w = 1.8, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const head = (hx: number, hy: number, dir: number) => {
    const bx = hx - ux * 9 * dir, by = hy - uy * 9 * dir
    return `<polygon points="${rA(hx)},${rA(hy)} ${rA(bx + px * 4)},${rA(by + py * 4)} ${rA(bx - px * 4)},${rA(by - py * 4)}" fill="${color}"/>`
  }
  return statALine(x1 + ux * 7, y1 + uy * 7, x2 - ux * 7, y2 - uy * 7, color, w, dash) +
    head(x1, y1, 1) + head(x2, y2, -1)
}

const statASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figure 1 — the die population strip (the teaching census)      */
/* ------------------------------------------------------------------ */
const statAFig1 = (): string => {
  const p: string[] = []
  p.push(statARect(0, 0, 400, 240, cA.white, cA.white, 1.2, 0))
  p.push(statATxt(200, 18, 'THE DIE POPULATION: SIX FACES, ONE CENSUS', 12, cA.tealInk, 'middle', '700'))
  // the one-sigma band 3.5 ± 1.7078 → faces 1.79 to 5.21
  p.push(`<rect x="116.5" y="96" width="188" height="94" fill="${cA.faint}" fill-opacity="0.3"/>`)
  // six equal bars — every face carries probability 1/6
  const centers = [73, 128, 183, 238, 293, 348]
  centers.forEach((cx, k) => {
    p.push(statARect(cx - 21, 110, 42, 80, cA.panel2, cA.structure, 1.8, 3))
    p.push(statATxt(cx, 104, '1/6', 11, cA.mid, 'middle', '700'))
    p.push(statATxt(cx, 206, `${k + 1}`, 12, cA.ink, 'middle', '700'))
  })
  // the mu balance line at face 3.5
  p.push(statALine(210.5, 40, 210.5, 190, cA.amber, 1.8, '5 4'))
  p.push(statATxt(210.5, 34, 'the balance point: mu = 3.5', 11.5, cA.amber, 'middle', '700'))
  // the one-sigma span arrow
  p.push(statAArr2(116.5, 66, 304.6, 66, cA.amber, 1.8))
  p.push(statATxt(218, 80, 'sigma = 1.7078 either side', 11.5, cA.amber, 'start', '700'))
  // axes
  p.push(statAArrow(46, 190, 388, 190, cA.ink, 2))
  p.push(statAArrow(46, 190, 46, 96, cA.ink, 2))
  p.push(statATxt(46, 90, 'probability', 11, cA.ink, 'middle', '700'))
  p.push(statATxt(200, 226, 'sigma² = 35/12 = 2.9167 — the census every mean inherits', 11, cA.mid, 'middle', 'normal', 'italic'))
  return statASvg(400, 240, 'The die population as six equal bars of probability one over six each, with the balance line at mu 3.5 and the one-sigma band from face 1.79 to 5.21 shaded', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the enumerated n = 2 sampling distribution          */
/* ------------------------------------------------------------------ */
const statAFig2 = (): string => {
  const p: string[] = []
  p.push(statARect(0, 0, 400, 240, cA.white, cA.white, 1.2, 0))
  p.push(statATxt(200, 18, 'THE n = 2 SAMPLING DISTRIBUTION FROM {1, 2, 3}', 12, cA.tealInk, 'middle', '700'))
  // bars at xbar 1, 1.5, 2, 2.5, 3 — heights 30 px per 1/9
  const bars: Array<[number, number, number, string]> = [
    [98, 156, 30, '1/9'], [162, 126, 60, '2/9'], [226, 96, 90, '3/9'], [290, 126, 60, '2/9'], [354, 156, 30, '1/9'],
  ]
  bars.forEach(([cx, top, h, lab]) => {
    p.push(statARect(cx - 20, top, 40, h, cA.panel, cA.structure, 1.8, 3))
    p.push(statATxt(cx, top - 7, lab, 11.5, cA.mid, 'middle', '700'))
  })
  // the expectation line
  p.push(statALine(226, 44, 226, 186, cA.structure, 1.8, '5 4'))
  p.push(statATxt(232, 52, 'E[x̄] = mu = 2', 11.5, cA.ink, 'start', '700'))
  // axes + ticks
  p.push(statAArrow(50, 186, 388, 186, cA.ink, 2))
  bars.forEach(([cx, , ,], k) => {
    const tick = ['1', '1.5', '2', '2.5', '3'][k]
    p.push(statATxt(cx, 202, tick, 11.5, cA.ink, 'middle', '700'))
  })
  p.push(statATxt(219, 220, 'x̄ — the mean of the two draws', 11.5, cA.ink, 'middle'))
  p.push(statATxt(200, 234, 'nine ordered draws fold into five bars — total probability 9/9 = 1', 11, cA.teal, 'middle', 'normal', 'italic'))
  return statASvg(400, 240, 'The sampling distribution of the two-draw mean from population one two three: bars of heights one, two, three, two and one ninths over the values 1 to 3, balancing at E of xbar equals 2', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the standard-error ladder (grouped line)            */
/* ------------------------------------------------------------------ */
const statAFig3 = (): string => {
  const p: string[] = []
  p.push(statARect(0, 0, 400, 264, cA.white, cA.white, 1.2, 0))
  p.push(statATxt(200, 18, 'THE STANDARD-ERROR LADDER: σ/√n FALLS AS n GROWS', 12, cA.tealInk, 'middle', '700'))
  // gridlines at 0, 0.5, 1.0, 1.5 (y = 214 − v×90)
  const grid: Array<[string, number]> = [['0', 214], ['0.5', 169], ['1.0', 124], ['1.5', 79]]
  grid.forEach(([lab, gy]) => {
    p.push(statALine(46, gy, 380, gy, cA.faint, 1.2, '2 4'))
    p.push(statATxt(40, gy + 4, lab, 11, cA.mid, 'end'))
  })
  // the seven pinned rungs, evenly grouped
  const pts: Array<[number, number, string, string]> = [
    [62, 60, '1.7078', 'n = 1'], [106, 137, '0.8539', 'n = 4'], [150, 163, '0.5693', 'n = 9'],
    [194, 183, '0.3416', 'n = 25'], [238, 188, '0.2846', 'n = 36'], [282, 195, '0.2135', 'n = 64'],
    [326, 199, '0.1708', 'n = 100'],
  ]
  const poly = pts.map(([x, y]) => `${rA(x)},${rA(y)}`).join(' ')
  p.push(`<polyline points="${poly}" fill="none" stroke="${cA.orange}" stroke-width="2.4"/>`)
  pts.forEach(([x, y, val, nlab], i) => {
    p.push(statADot(x, y, cA.orange, 4))
    // the first rung's value sits clear of the y-axis arrow (a middle-anchored
    // label here grazes the axis line and its arrowhead)
    if (i === 0) p.push(statATxt(x + 9, y - 9, val, 11, cA.amber, 'start', '700'))
    else p.push(statATxt(x, y - 9, val, 11, cA.amber, 'middle', '700'))
    p.push(statATxt(x, 230, nlab, 11, cA.ink, 'middle', '700'))
  })
  // axes
  p.push(statAArrow(46, 214, 388, 214, cA.ink, 2))
  p.push(statAArrow(46, 214, 46, 40, cA.ink, 2))
  p.push(statATxt(44, 36, 'SD(x̄)', 11.5, cA.ink, 'end', '700'))
  p.push(statATxt(200, 246, 'the sqrt law: quadruple n, halve the error (n 1→4 and n 9→36)', 11, cA.amber, 'middle', '700'))
  p.push(statATxt(200, 258, 'grouped spacing, axis not to scale — the fall is the √n curve\u2019s shape', 11, cA.teal, 'middle', 'normal', 'italic'))
  return statASvg(400, 264, 'The standard-error ladder for the die census: the SD of xbar falls from 1.7078 at n 1 through 0.8539, 0.5693, 0.3416, 0.2846, 0.2135 and 0.1708 at n 100, tracing the sigma over root n curve', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — the crew register: the fpc at work                  */
/* ------------------------------------------------------------------ */
const statAFig4 = (): string => {
  const p: string[] = []
  p.push(statARect(0, 0, 400, 264, cA.white, cA.white, 1.2, 0))
  p.push(statATxt(200, 18, 'THE CREW REGISTER: THE CORRECTION AT WORK', 12, cA.tealInk, 'middle', '700'))
  const bars: Array<[number, number, string, string, string, string]> = [
    [90, 120, '6.6667', 'with replacement', '13.3333/2', 'fpc 1 (none)'],
    [205, 96, '5.3333', 'without, n = 2', '6.6667 × 4/5', 'fpc 0.8944'],
    [310, 48, '2.6667', 'without, n = 3', '6.6667 × 3/10', 'fpc 0.7746'],
  ]
  bars.forEach(([cx, h, val, lab1, lab2, fpc]) => {
    p.push(statARect(cx - 32, 190 - h, 64, h, cA.panel2, cA.structure, 1.8, 3))
    p.push(statATxt(cx, 190 - h - 8, val, 12, cA.orange, 'middle', '700'))
    p.push(statATxt(cx, 206, lab1, 11, cA.ink, 'middle', '700'))
    p.push(statATxt(cx, 220, lab2, 11, cA.mid, 'middle'))
    p.push(statATxt(cx, 190 - h / 2 + 4, fpc, 11, cA.tealInk, 'middle', '700'))
  })
  p.push(statAArrow(40, 190, 372, 190, cA.ink, 2))
  p.push(statATxt(40, 182, 'Var(x̄)', 11, cA.ink, 'end', '700'))
  p.push(statATxt(200, 244, 'population {1, 2, 4, 4, 7, 12} — mu = 5, sigma = 3.6515', 11, cA.teal, 'middle'))
  p.push(statATxt(200, 256, 'the correction moves the spread, never the centre', 11, cA.mid, 'middle', 'normal', 'italic'))
  return statASvg(400, 264, 'The crew register variance bars: 6.6667 with replacement at n 2, 5.3333 without replacement at n 2 with correction factor 0.8944, and 2.6667 without replacement at n 3 with factor 0.7746', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 1 — the standard-error arithmetic, annotated        */
/* ------------------------------------------------------------------ */
const statASol1 = (): string => {
  const p: string[] = []
  p.push(statARect(0, 0, 400, 150, cA.white, cA.white, 1.2, 0))
  p.push(statATxt(200, 20, 'THE STANDARD-ERROR ARITHMETIC, ANNOTATED', 12, cA.tealInk, 'middle', '700'))
  const rows: Array<[string, string, boolean]> = [
    ['n = 9', 'SD(x̄) = 1.7078/√9 = 1.7078/3 = 0.5693', false],
    ['n = 36', 'SD(x̄) = 1.7078/√36 = 1.7078/6 = 0.2846', false],
    ['the engine', '√n divides sigma — every rung is one division', true],
  ]
  rows.forEach(([a, b, panel], k) => {
    const ry = 40 + k * 32
    p.push(statARect(16, ry - 19, 368, 28, panel ? cA.panel : cA.white, cA.sep, 1.4, 3))
    p.push(statATxt(30, ry, a, 11.5, cA.tealInk, 'start', '700'))
    p.push(statATxt(120, ry, b, 11, cA.ink, 'start'))
  })
  p.push(statATxt(200, 142, 'same engine at every n — the ladder is this division at seven rungs', 11, cA.mid, 'middle', 'normal', 'italic'))
  return statASvg(400, 150, 'The standard error arithmetic annotated: 1.7078 divided by root 9 gives 0.5693 and by root 36 gives 0.2846', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 2 — the correction ladder sqrt((N−n)/(N−1))         */
/* ------------------------------------------------------------------ */
const statASol2 = (): string => {
  const p: string[] = []
  p.push(statARect(0, 0, 400, 168, cA.white, cA.white, 1.2, 0))
  p.push(statATxt(200, 20, 'THE CORRECTION LADDER: sqrt((N−n)/(N−1))', 12, cA.tealInk, 'middle', '700'))
  const rows: Array<[string, string, boolean]> = [
    ['N = 25, n = 5', 'sqrt(20/24) = sqrt(5/6) = 0.9129', false],
    ['N = 10, n = 4', 'sqrt(6/9) = sqrt(2/3) = 0.8165', false],
    ['N = 6, n = 2', 'sqrt(4/5) = 0.8944', false],
    ['the trend', 'deeper samples pull the factor further below 1', true],
  ]
  rows.forEach(([a, b, panel], k) => {
    const ry = 42 + k * 30
    p.push(statARect(16, ry - 18, 368, 26, panel ? cA.panel : cA.white, cA.sep, 1.4, 3))
    p.push(statATxt(30, ry, a, 11.5, cA.tealInk, 'start', '700'))
    p.push(statATxt(120, ry, b, 11, cA.ink, 'start'))
  })
  p.push(statATxt(200, 160, 'multiplied onto the variance, its sqrt scales the SD', 11, cA.mid, 'middle', 'normal', 'italic'))
  return statASvg(400, 168, 'The finite-population correction ladder: factors 0.9129 at N 25 n 5, 0.8165 at N 10 n 4, and 0.8944 at N 6 n 2, falling as the sample digs deeper into the population', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 3 — nine ordered draws fold into five bars          */
/* ------------------------------------------------------------------ */
const statASol3 = (): string => {
  const p: string[] = []
  p.push(statARect(0, 0, 400, 196, cA.white, cA.white, 1.2, 0))
  p.push(statATxt(200, 20, 'NINE ORDERED DRAWS FOLD INTO FIVE BARS', 12, cA.tealInk, 'middle', '700'))
  const pairs = ['(1,1) → 1', '(1,2) → 1.5', '(1,3) → 2', '(2,1) → 1.5', '(2,2) → 2', '(2,3) → 2.5', '(3,1) → 2', '(3,2) → 2.5', '(3,3) → 3']
  pairs.forEach((s, k) => p.push(statATxt(24, 42 + k * 13, s, 11, cA.tealInk, 'start')))
  p.push(statAArrow(150, 96, 186, 96, cA.amber, 2.2))
  p.push(statATxt(168, 86, 'fold', 11, cA.amber, 'middle', '700'))
  // five bars, heights 24/48/72/48/24 over baseline 160
  const bars: Array<[number, number, number, string]> = [
    [216, 136, 24, '1/9'], [244, 112, 48, '2/9'], [272, 88, 72, '3/9'], [300, 112, 48, '2/9'], [328, 136, 24, '1/9'],
  ]
  bars.forEach(([cx, top, h, lab]) => {
    p.push(statARect(cx - 10, top, 20, h, cA.panel, cA.structure, 1.6, 2))
    p.push(statATxt(cx, top - 6, lab, 11, cA.mid, 'middle', '700'))
  })
  p.push(statALine(272, 70, 272, 160, cA.structure, 1.6, '4 3'))
  p.push(statATxt(280, 64, 'E[x̄] = 2', 11, cA.ink, 'start', '700'))
  p.push(statAArrow(200, 160, 352, 160, cA.ink, 1.8))
  bars.forEach(([cx], k) => {
    const tick = ['1', '1.5', '2', '2.5', '3'][k]
    p.push(statATxt(cx, 174, tick, 11, cA.ink, 'middle', '700'))
  })
  p.push(statATxt(200, 190, 'E[x̄] = 2 = mu, Var(x̄) = 1/3 = sigma²/n', 11, cA.mid, 'middle', 'normal', 'italic'))
  return statASvg(400, 196, 'The nine ordered two-draw samples from population one two three listed at left fold into the five-bar sampling distribution at right, balancing at E of xbar equals 2 with variance one third', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
export const lessonStatA: Lesson = {
  id: 'stat-the-sample-mean-as-a-random-variable',
  number: '5.1',
  title: 'The Sample Mean as a Random Variable',
  prerequisites: ['stat-populations-samples-data-types', 'stat-variance-and-standard-deviation-derived'],
  concepts: [
    'sampling distribution',
    'standard error',
    'sampling variability',
    'finite-population correction',
    'unbiased estimator',
    'with and without replacement',
    'Chebyshev inequality',
    'square-root law',
  ],
  objectives: [
    'Define the sampling distribution of the sample mean and keep it distinct from the population\u2019s distribution and one sample\u2019s own data distribution.',
    'Verify E[x̄] = mu on a complete enumeration and argue it from linearity of expectation for every sample size n.',
    'Compute the standard error σ/√n at any n and use the quadruple-n law to halve the error.',
    'Apply the finite-population correction sqrt((N−n)/(N−1)) with and without replacement, and say honestly when it can be ignored.',
    'Contrast the Chebyshev bound with the normal approximation at n = 64 and name precisely what each statement owns.',
  ],
  blocks: [
    /* ============================ section 1 ========================= */
    { kind: 'heading', text: 'From One Number to a Random Variable' },
    { kind: 'para', text: 'Everything in chapters 1–4 described data that had already happened: a collected register of units, its mean, its spread, its shape. This chapter changes the question. The sample has not happened yet — it is about to be drawn, by a stated rule, from a stated population — so the number we were going to compute from it, the sample mean x̄, inherits the randomness of the draw. The sample mean is no longer a description of what was observed; it is a **random variable**, with a distribution of its own, and every method in chapters 6 and 7 is a statement about that distribution.' },
    { kind: 'para', text: 'The move is easiest to see on the smallest honest population there is: one fair six-sided die. Rolled once, the face is a random variable uniform on {1, 2, 3, 4, 5, 6} — the census in the table below. Its mean is mu = 21/6 = 3.5, its variance is sigma² = 35/12 = 2.9167, and its standard deviation is sigma = 1.7078. These three numbers are the whole population; nothing about the die is hidden. The chapter reuses them at every step, so every claim made about them can be re-checked by hand.' },
    { kind: 'table', caption: 'The die census: six faces, each with probability 1/6; the deviations from mu = 3.5 square to 17.5 in total, and 17.5/6 = 35/12 = 2.9167 is the population variance sigma².', head: ['Face', 'Probability', 'Deviation face − mu', 'Deviation squared'], rows: [
      ['1', '1/6', '−2.5', '6.25'],
      ['2', '1/6', '−1.5', '2.25'],
      ['3', '1/6', '−0.5', '0.25'],
      ['4', '1/6', '0.5', '0.25'],
      ['5', '1/6', '1.5', '2.25'],
      ['6', '1/6', '2.5', '6.25'],
    ] },
    { kind: 'figure', caption: 'The die population as a strip: six equal bars, each carrying probability 1/6, the balance line at mu = 3.5, and the one-sigma band from face 1.79 to face 5.21 shaded. The strip is the fixed ground; every sampling distribution in this lesson is built by drawing from it.', svg: statAFig1() },
    { kind: 'para', text: 'Now draw a sample of, say, n = 4 rolls and compute their mean. Because each face carries probability 1/6, the sample mean x̄ of four rolls is itself a random variable: it can land anywhere from 1 to 6, though values near 3.5 arise far more often than extremes. Three distributions now coexist, and the whole chapter depends on keeping them apart. For example:' },
    { kind: 'list', marker: 'roman', items: [
      'the **population distribution** — the six faces with probabilities 1/6 each; fixed, given, never sampled, and fully summarised by mu = 3.5 and sigma = 1.7078;',
      'the **data distribution** — the handful of values one observed sample actually contains, say {6, 6, 2, 1}; one random realisation, the object chapters 2–3 taught you to describe;',
      'the **sampling distribution** — the distribution of the means x̄ computed over ALL samples of size 4 drawn the stated way; the method\u2019s own distribution, and the subject of this chapter.',
    ] },
    { kind: 'callout', tone: 'definition', title: 'Sampling distribution, formally', text: 'The *sampling distribution* of a statistic is the probability distribution of the values the statistic takes over all samples of a stated size drawn the stated way from the population. For the sample mean: enumerate (or simulate) every sample of size n the rule can produce, compute x̄ on each, and pair each value with the probability of arising — that table IS the distribution. It belongs to the method, not to any one sample: two researchers with the same rule, population and size carry the identical sampling distribution even though their actual samples differ.' },
    { kind: 'example', title: 'Two fresh samples of size 4 from the die census', steps: [
      'Sol. Roll one honest sample of 4: the faces come up 6, 6, 2, 1 — the sample mean is (6 + 6 + 2 + 1)/4 = 15/4 = 3.75.',
      'Now, roll a second independent sample of 4: the faces come up 5, 2, 4, 3 — the mean is (5 + 2 + 4 + 3)/4 = 14/4 = 3.5.',
      'So, same population, same size, same rule — two different means: 3.75 and 3.5, both honest reports about the same mu = 3.5.',
      'Hence the reported number itself wobbles from sample to sample; the distribution of that wobble is the sampling distribution, and the rest of this lesson measures it.',
    ], answer: 'x̄ = 3.75 and x̄ = 3.5 — one population, one rule, many possible means' },

    /* ============================ section 2 ========================= */
    { kind: 'heading', text: 'The Expectation Law: E[x̄] = mu' },
    { kind: 'para', text: 'The first question to put to any sampling distribution is: where does it centre? For the sample mean the answer is exact and needs no computation — the distribution centres on the population mean mu, whatever the population looks like and whatever the sample size. This one-line law is the reason the sample mean is usable at all: the procedure “draw n, average” aims straight at the truth, with no systematic lean. Statisticians call the property *unbiasedness*, and it is the first property chapter 6 will demand of any estimator worth the name.' },
    { kind: 'para', text: 'The cleanest way to see the law is on an enumeration small enough to hold in one glance. Take the population {1, 2, 3}, whose mean is mu = 2, and draw samples of n = 2 WITH replacement — after the first draw the population is restored, so the second draw sees the full {1, 2, 3} again. There are 3 × 3 = 9 ordered pairs, all equally likely with probability 1/9 each, and the table below is the complete census of them.' },
    { kind: 'table', caption: 'The complete enumeration with replacement from {1, 2, 3} at n = 2: nine ordered draws, each carrying probability 1/9.', head: ['Draw 1', 'Draw 2', 'Pair sum', 'Pair mean x̄'], rows: [
      ['1', '1', '2', '1'],
      ['1', '2', '3', '1.5'],
      ['1', '3', '4', '2'],
      ['2', '1', '3', '1.5'],
      ['2', '2', '4', '2'],
      ['2', '3', '5', '2.5'],
      ['3', '1', '4', '2'],
      ['3', '2', '5', '2.5'],
      ['3', '3', '6', '3'],
    ] },
    { kind: 'para', text: 'The nine pair-means collapse into five distinct values, and folding equal values together gives the five-bar distribution in the figure and table below: x̄ = 1 carries probability 1/9, x̄ = 1.5 carries 2/9, x̄ = 2 carries 3/9, x̄ = 2.5 carries 2/9, and x̄ = 3 carries 1/9. The shape is a clean pyramid, symmetric about 2 — and 2 is exactly mu. Weighting the five bars by their probabilities gives E[x̄] = (1 + 3 + 6 + 5 + 3)/9 = 2, which the pyramid\u2019s symmetry makes visible on sight: the balance point of a symmetric distribution sits at its symmetry centre.' },
    { kind: 'table', caption: 'The five-bar sampling distribution of x̄ at n = 2, with replacement, from {1, 2, 3}.', head: ['x̄', 'Pairs folding in', 'Probability'], rows: [
      ['1', '(1, 1)', '1/9'],
      ['1.5', '(1, 2) and (2, 1)', '2/9'],
      ['2', '(1, 3), (2, 2) and (3, 1)', '3/9'],
      ['2.5', '(2, 3) and (3, 2)', '2/9'],
      ['3', '(3, 3)', '1/9'],
    ] },
    { kind: 'figure', caption: 'The enumerated sampling distribution: five bars of heights 1/9, 2/9, 3/9, 2/9, 1/9 over x̄ = 1, 1.5, 2, 2.5, 3, balancing at E[x̄] = mu = 2. The pyramid is symmetric, so its centre needs no computing — only confirming.', svg: statAFig2() },
    { kind: 'para', text: 'The enumeration CONFIRMS the law rather than discovering it. The derivation below shows the law holds for any population and any n, because expectation is linear and averaging cannot move a centre. Note what the argument does not spend: no normality, no large n, not even independence — linearity of expectation holds for any draws whatsoever. The centre of the sampling distribution sits on mu by arithmetic alone.' },
    { kind: 'derivation', title: 'The expectation law, from linearity', statement: 'For any population with mean $\\mu$ and a sample of any size $n$, the sample mean satisfies $\\mathbb{E}[\\bar{x}] = \\mu$.', steps: [
      { label: 'Name the draws', formula: '\\mathbb{E}[x_i] = \\mu, \\quad i = 1, 2, \\ldots, n', explanation: 'Each draw is a random variable carrying the population\u2019s mean — the act of sampling does not move the centre of a single draw.' },
      { label: 'Unfold the mean', formula: '\\bar{x} = \\tfrac{1}{n}\\left(x_1 + x_2 + \\cdots + x_n\\right)', explanation: 'The sample mean is a fixed linear combination of the draws, with the constants 1/n as coefficients.' },
      { label: 'Apply linearity', formula: '\\mathbb{E}[\\bar{x}] = \\tfrac{1}{n}\\left(\\mathbb{E}[x_1] + \\mathbb{E}[x_2] + \\cdots + \\mathbb{E}[x_n]\\right)', explanation: 'Expectation is linear: the expectation of a sum is the sum of the expectations and constants slide out — no independence needed.' },
      { label: 'Collect the terms', formula: '\\mathbb{E}[\\bar{x}] = \\tfrac{1}{n}\\,(n\\mu) = \\mu', explanation: 'The n draws contribute n identical copies of mu, and the 1/n cancels them exactly, whatever n is.' },
    ], result: 'So $\\mathbb{E}[\\bar{x}] = \\mu$ for every $n$ — the sample mean is an unbiased estimator of the population mean, and chapter 6 builds its estimation theory on this line.' },
    { kind: 'callout', tone: 'theorem', title: 'The expectation law', text: 'For any population with finite mean mu and a sample of any size n drawn with replacement (or from a population so large the draws barely disturb it), $\\mathbb{E}[\\bar{x}] = \\mu$. Without replacement the centre still sits at mu — the finite-population correction of section 4 moves the SPREAD of the sampling distribution, never its centre. The law is linearity\u2019s, not the bell\u2019s.' },
    { kind: 'para', text: 'The word unbiasedness deserves its own sentence, since chapter 6 will spend it heavily. An estimator is unbiased when the centre of its sampling distribution coincides with the quantity it estimates — formally $\\mathbb{E}[\\bar{x}] = \\mu$ here — so that over many honest replications the procedure is right on average, erring now high, now low, with no permanent drift. The sample mean qualifies automatically. Not every statistic does: the sample variance computed with divisor n, for instance, centres slightly below sigma², which is exactly why chapter 2\u2019s divisor n − 1 existed and why chapter 6 re-derives that choice from this same sampling-distribution view.' },

    /* ============================ section 3 ========================= */
    { kind: 'heading', text: 'The Standard Error: σ/√n' },
    { kind: 'para', text: 'Centring is half the story; the other half is spread — how far a typical x̄ wanders from mu. The standard deviation OF the sampling distribution has its own name, the **standard error**, precisely so it is never confused with the population\u2019s sigma: sigma prices the wobble of ONE draw, the standard error prices the wobble of the MEAN of n draws. For independent draws the answer is the most-used square root in statistics: $\\sigma_{\\bar{x}} = \\sigma/\\sqrt{n}$. The die census makes the ladder concrete — divide 1.7078 by √n at each rung and the errors fall as the table and figure record.' },
    { kind: 'table', caption: 'The standard-error ladder for the die census: sigma = 1.7078 divided by √n at the seven rungs n = 1, 4, 9, 25, 36, 64, 100. The pairs 1→4 and 9→36 both halve the error — the square-root law at work.', head: ['n', '√n', 'SD(x̄) = 1.7078/√n'], rows: [
      ['1', '1', '1.7078'],
      ['4', '2', '0.8539'],
      ['9', '3', '0.5693'],
      ['25', '5', '0.3416'],
      ['36', '6', '0.2846'],
      ['64', '8', '0.2135'],
      ['100', '10', '0.1708'],
    ] },
    { kind: 'figure', caption: 'The standard-error ladder as a falling line: seven rungs from 1.7078 at n = 1 to 0.1708 at n = 100, tracing the sigma/√n curve. The annotations price the law: quadruple the sample and the error halves.', svg: statAFig3() },
    { kind: 'para', text: 'The ladder shows its law in two pairs of rungs: from n = 1 to n = 4 the error halves (1.7078 → 0.8539), and from n = 9 to n = 36 it halves again (0.5693 → 0.2846) — both pairs quadruple n. That is the square-root law of the standard error, stated as a price: to cut the error in half, quadruple the sample size; to cut it to a tenth, multiply the sample size by a hundred. Three consequences are worth naming now, because exam questions price each of them directly:' },
    { kind: 'list', marker: 'roman', items: [
      '**Diminishing returns**: each further halving costs four times the data of the last — precision is quadratically expensive, and no finite n drives the error to zero;',
      '**the mean beats the single draw fast**: at n = 25 the standard error 0.3416 is exactly 1.7078/5, so the mean of 25 rolls is five times tighter than a single roll;',
      '**the law is shape-blind**: the √n division never consults the population\u2019s shape — only sigma and n enter, which is why the same ladder serves every interval formula of chapter 6.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'sigma versus the standard error', text: 'sigma = 1.7078 answers “how far does ONE roll wander from 3.5?” The standard error 0.3416 (at n = 25) answers “how far does the MEAN of 25 rolls wander?” They are different instruments for different questions, and swapping them inflates every stated uncertainty by a factor of √n. Exam items love this trap: whenever a question asks about the variability of the sample MEAN, the divisor √n must appear.' },
    { kind: 'formula', name: 'Standard error of the sample mean', latex: '\\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}}', note: 'For independent draws (with replacement, or an effectively infinite population). Quadruple n to halve it.' },
    { kind: 'formula', name: 'The quadruple-n law', latex: '\\sigma_{\\bar{x}}(4n) = \\tfrac{1}{2}\\, \\sigma_{\\bar{x}}(n)', note: 'The honest price of precision: every halving of the standard error costs four times the sample.' },

    /* ============================ section 4 ========================= */
    { kind: 'heading', text: 'Sampling Without Replacement and the Finite-Population Correction' },
    { kind: 'para', text: 'Everything above restored the population after each draw. Real registers usually cannot: survey a household twice and you hear the same answers, test a bolt twice and you learn nothing new — honest sampling from a finite list draws WITHOUT replacement, each drawn unit removed from the frame. The removal does two things at once. It kills repeat pairs (the ordered draws (1, 2) and (2, 1) collapse into one unordered pair), and it makes the draws lean on each other: if the first draw lands high, the remaining population\u2019s mean dips, so the later draws are pulled slightly low. Both effects tighten the sampling distribution.' },
    { kind: 'para', text: 'The tiny register {1, 2, 3} shows the tightening exactly. Without replacement at n = 2 there are just three unordered pairs — {1, 2}, {1, 3} and {2, 3} — giving x̄ = 1.5, 2.0, 2.5 with probability 1/3 each. The mean still sits at 2 (the centre never moves), but the variance is now (0.25 + 0 + 0.25)/3 = 1/6 — exactly HALF the with-replacement 1/3. The half is not an accident of this register: it is the finite-population correction factor (N−n)/(N−1) = (3−2)/(3−1) = 1/2 at work, with square root 0.7071.' },
    { kind: 'table', caption: 'The {1, 2, 3} contrast at n = 2: the same centre E[x̄] = 2, half the variance without replacement — the factor (N−n)/(N−1) = 1/2, square root 0.7071.', head: ['Sampling style', 'x̄ values', 'Probabilities', 'Var(x̄)'], rows: [
      ['with replacement', '1, 1.5, 2, 2.5, 3', '1/9, 2/9, 3/9, 2/9, 1/9', '1/3'],
      ['without replacement', '1.5, 2.0, 2.5', '1/3 each', '1/6 = (1/3) × 1/2'],
    ] },
    { kind: 'derivation', title: 'The finite-population correction, from covariances', statement: 'When the $n$ draws are made without replacement from a population of size $N$, the variance of the sample mean acquires the factor $\\tfrac{N-n}{N-1}$.', steps: [
      { label: 'Start from the square', formula: '\\operatorname{Var}(\\bar{x}) = \\tfrac{1}{n^2}\\Big(\\textstyle\\sum_i \\operatorname{Var}(x_i) + \\sum_{i \\ne j} \\operatorname{Cov}(x_i, x_j)\\Big)', explanation: 'The variance of any sum splits into the n self-terms and the n(n−1) cross-terms — this bilinear expansion holds for draws of ANY sampling style.' },
      { label: 'Price the self-terms', formula: '\\operatorname{Var}(x_i) = \\sigma^2 \\quad \\text{for every } i', explanation: 'Each draw alone sees the full population spread with divisor N, so the marginal variance is sigma² whatever the sampling style.' },
      { label: 'Price the cross-terms', formula: '\\operatorname{Cov}(x_i, x_j) = -\\tfrac{\\sigma^2}{N-1} \\quad \\text{for every } i \\ne j', explanation: 'Without replacement the draws lean negatively: a high first draw leaves the rest of the population lower, so every covariance is the same negative constant.' },
      { label: 'Assemble the pieces', formula: '\\operatorname{Var}(\\bar{x}) = \\tfrac{\\sigma^2}{n} - \\tfrac{n-1}{n} \\cdot \\tfrac{\\sigma^2}{N-1} = \\tfrac{\\sigma^2}{n} \\cdot \\tfrac{N-n}{N-1}', explanation: 'The self-contribution sigma²/n and the negative cross-contribution combine into sigma²/n times one clean factor — the correction.' },
    ], result: 'So $\\operatorname{Var}(\\bar{x}) = \\tfrac{\\sigma^2}{n} \\cdot \\tfrac{N-n}{N-1}$ without replacement — the factor is $1$ when $n = 1$ and $0$ when $n = N$ (the full census leaves nothing to guess), and its square root is the standard error\u2019s multiplier.' },
    { kind: 'para', text: 'The correction earns its keep on a register with real units. A six-person crew has years of service {1, 2, 4, 4, 7, 12}: mu = 5, sigma² = 80/6 = 13.3333 and sigma = 3.6515. Sampling n = 2 WITH replacement gives Var(x̄) = 13.3333/2 = 6.6667 and SD(x̄) = 2.5820. Sampling WITHOUT replacement multiplies by (6−2)/(6−1) = 4/5: the variance falls to 5.3333 and the SD to 2.3094 — and the correction\u2019s square root sqrt(4/5) = 0.8944 IS the SD ratio 2.3094/2.5820, exactly as the derivation promised. At n = 3 the factor sqrt(3/5) = 0.7746 bites harder still, and the variance drops to 2.6667 with SD 1.6330, as the figure and table record.' },
    { kind: 'table', caption: 'The crew register priced three ways: the correction tightens the variance from 6.6667 to 5.3333 (n = 2) and on to 2.6667 (n = 3), while the centre stays at mu = 5 throughout.', head: ['Register', 'Var(x̄)', 'SD(x̄)', 'fpc applied'], rows: [
      ['n = 2, with replacement', '6.6667', '2.5820', '1 (none)'],
      ['n = 2, without replacement', '5.3333', '2.3094', 'sqrt(4/5) = 0.8944'],
      ['n = 3, without replacement', '2.6667', '1.6330', 'sqrt(3/5) = 0.7746'],
    ] },
    { kind: 'figure', caption: 'The crew register\u2019s three variance bars: 6.6667 with replacement, 5.3333 without at n = 2, and 2.6667 without at n = 3, each carrying its fpc. The bars shrink; the centre at mu = 5 never moves.', svg: statAFig4() },
    { kind: 'para', text: 'When may the correction be ignored? The factor (N−n)/(N−1) sits close to 1 exactly when n is small compared with N: at n = 5 from N = 25 it is still 0.9129, and at n = 50 from N = 10,000 it is 0.9951 — under one percent off. The working rule of thumb says ignore the correction when the sample is under about 5% of the population, and that habit is honest as long as it is named a rule of THUMB, not a theorem: the exact instrument is always the factor itself, priced by the formula above. What matters is the RATIO, not the absolute sizes — a sample of 5,000 is deep in a population of 100,000 (5% of it) but shallow in one of 10 million (0.05% of it).' },
    { kind: 'callout', tone: 'warn', title: 'The 5% rule is a rule of thumb', text: 'The “ignore the correction below 5%” habit is a convenience, not a law: at n = 5 from N = 25 the factor is already 0.9129 — a variance cut of more than 16% that no honest analysis should silently drop. Use the factor whenever N is known and small; lean on the rule only when N is large, the ratio is tiny, and a missing fraction of a percent cannot move any decision. Naming the rule as a rule is the honesty this book asks of you.' },
    { kind: 'formula', name: 'Finite-population correction', latex: '\\operatorname{Var}(\\bar{x}) = \\frac{\\sigma^2}{n} \\cdot \\frac{N-n}{N-1}', note: 'Without replacement from a finite population of size N; its square root scales the standard error. Equals 1 at n = 1 and 0 at n = N.' },

    /* ============================ section 5 ========================= */
    { kind: 'heading', text: 'How Tight Is the Guarantee? Chebyshev Versus the Engine' },
    { kind: 'para', text: 'Knowing the standard error is one thing; converting it into a probability statement — “how likely is x̄ to miss mu by more than this much?” — is another, and it splits by what you are willing to assume. Chebyshev\u2019s inequality, met in the probability half of the book, needs NOTHING but a finite variance: any random variable strays k or more standard deviations from its mean with probability at most 1/k². Applied to x̄ at n = 64 from the die census, the standard error is 1.7078/8 = 0.2135, so a miss of 0.4 is k = 0.4/0.2135 = 1.8737 standard errors, and the bound is 1/1.8737² = 0.2848.' },
    { kind: 'para', text: 'The normal approximation answers the same question by lending x̄ a bell shape — a loan the central limit engine (the whole subject of 5.2) justifies for large n. Under the bell, a z-score of 1.8737 leaves a two-sided tail of 0.0610. The two numbers differ by a factor of almost five (0.2848/0.0610 ≈ 4.7), and BOTH are true statements about the same event at the same n. The reconciliation is the lesson\u2019s discipline: Chebyshev\u2019s 0.2848 is a ceiling valid for every population shape whatsoever, including shapes far uglier than any die; 0.0610 is the shape-dependent price that holds when the bell licence is in force. A ceiling must sit above the honest price — 0.2848 ≥ 0.0610 is the design, not a contradiction.' },
    { kind: 'table', caption: 'The same event priced twice at n = 64 (miss 0.4 from mu = 3.5): the shape-free ceiling and the bell-shaped price. The ceiling must, and does, sit above the price.', head: ['Instrument', 'Assumes', 'Answer'], rows: [
      ['Chebyshev bound', 'nothing but finite variance', 'P ≤ 0.2848 — a guarantee for any population'],
      ['normal approximation', 'the CLT licence (5.2), large n', 'P ≈ 0.0610 (z = 1.8737) — the honest price'],
    ] },
    { kind: 'example', title: 'Price the bound and the engine at n = 64, miss 0.4', steps: [
      'Sol. The engine first: at n = 64 the standard error is 1.7078/√64 = 1.7078/8 = 0.2135.',
      'Now, the miss asked: 0.4 from mu = 3.5 is k = 0.4/0.2135 = 1.8737 standard errors.',
      'So, Chebyshev (no shape assumed): P(|x̄ − 3.5| ≥ 0.4) ≤ 1/k² = 1/3.5107 = 0.2848.',
      'Check, the engine (the bell, licence pending in 5.2): P(|Z| ≥ 1.8737) = 0.0610 — the same event, priced nearly five times tighter.',
      'Hence a ceiling and a price, both true: the bound never lies anywhere, the engine tells what the die-shaped world actually pays.',
    ], answer: 'bound 0.2848 versus engine 0.0610 (z = 1.8737)' },
    { kind: 'callout', tone: 'insight', title: 'A bound is not an estimate', text: 'Chebyshev\u2019s 0.2848 and the engine\u2019s 0.0610 are different KINDS of statements. The bound is a worst-case ceiling proved with no shape assumption at all; the engine\u2019s figure is a shape-dependent price valid when the central limit licence holds. Quoting the bound AS the expected error overstates by ≈ 4.7× here; quoting the engine AS a guarantee claims a certainty no shape-loaner owns. Lesson 5.2 exists to tell you which regime you are in.' },
    { kind: 'formula', name: 'Chebyshev bound for the sample mean', latex: 'P\\left(|\\bar{x} - \\mu| \\ge k\\,\\sigma_{\\bar{x}}\\right) \\le \\frac{1}{k^2}', note: 'Shape-free: any population with finite variance, any n. Honest as a ceiling, loose as an estimate — the n = 64 exhibit prices the gap at 0.2848 versus 0.0610.' },

    /* ============================ section 6 ========================= */
    { kind: 'heading', text: 'What the View Buys, and Where It Hands Over' },
    { kind: 'para', text: 'The view bought in this lesson is small to state and enormous to spend: the sample mean is a random variable, its distribution has a centre (mu, always), a spread (sigma/√n, trimmed by the finite-population correction without replacement) and — from 5.2 — a shape. Every tool of chapters 6 and 7 is a sentence about THAT distribution. A confidence interval is a statement that the sampling distribution puts most of its mass near mu; a hypothesis test asks whether an observed x̄ sits far enough out in its own sampling distribution to embarrass the null hypothesis. Learn the distribution once, and the inference chapters become readings of it.' },
    { kind: 'para', text: 'The handover is equally specific. Section 5.2 supplies the SHAPE the engine lent this lesson — the central limit theorem applied, with its honest conditions stated and the exact die-36 convolution as the checkable exhibit. Section 5.3 re-opens the spread question when sigma is unknown and n is small, and Student\u2019s t enters with its verified 1908 story. Section 5.4 adds the chi-square and F distributions — sampling distributions of two more statistics, built exactly the way this lesson built x̄\u2019s. The ladder, the correction and the Chebyshev discipline taught here are the grammar those sections will assume without apology.' },
    { kind: 'para', text: 'The terms block below collects the eight phrases this chapter owns from here on. Then come the exercises: they ask you to say the definitions in words, walk the die census and the enumerated registers exactly as the tables did, price the crew register with its correction, and finish by proving the two laws — expectation from linearity, variance from the vanishing covariances — that make the whole engine honest. Work them with the register at hand and check every digit against the tables; nothing in this lesson is too small to verify.' },
    { kind: 'terms', items: [
      { term: 'sampling distribution', def: 'The probability distribution of a statistic — here the sample mean x̄ — over all possible samples of a fixed size n drawn the stated way; the method\u2019s own distribution, distinct from the population\u2019s distribution and from any one sample\u2019s data distribution.' },
      { term: 'standard error', def: 'The standard deviation of a sampling distribution; for the sample mean, σ/√n for independent draws. It prices the typical distance between x̄ and mu, and shrinks like the square root of n.' },
      { term: 'sampling variability', def: 'The fact that the same statistic recomputed on fresh samples of the same size takes different values (3.75 versus 3.5 in the opening Illustration); the variation the sampling distribution describes and the standard error measures.' },
      { term: 'sampling frame', def: 'The list of population units the draws are actually made from; the register that the with/without-replacement distinction and the finite-population correction attach to.' },
      { term: 'with and without replacement', def: 'With replacement, each draw sees the restored population, the draws are independent and Var(x̄) = σ²/n. Without replacement a drawn unit is removed, the draws lean negatively on each other, and the variance picks up the finite-population correction.' },
      { term: 'finite-population correction', def: 'The factor (N−n)/(N−1) multiplied onto σ²/n for without-replacement sampling from a population of size N; equals 1 at n = 1, 0 at n = N, and close enough to 1 to ignore only when n sits well inside N.' },
      { term: 'unbiased estimator', def: 'A statistic whose sampling distribution centres exactly on the population quantity it estimates; the sample mean qualifies because E[x̄] = mu for every n — the property chapter 6 builds its estimation theory on.' },
      { term: 'Chebyshev inequality', def: 'The shape-free guarantee P(|X − mu| ≥ k·sigma) ≤ 1/k², true for any random variable with finite variance; applied to x̄ it bounds the sampling error using only the standard error, honestly loose because it pays nothing for shape.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Where the exams price this lesson', text: 'The digital SAT prices sampling variability directly — margin-of-error items and the quadruple-n rule are its stock-in-trade, and the “double n, what happens to the error?” swap is a recurring trap. JEE Main\u2019s statistics unit prices the mean and standard deviation of grouped data — the computational base this lesson\u2019s census stands on. A-Level and IB statistics open their inference half exactly here: the sampling distribution is the doorway to every confidence interval and significance test they ask for.' },

    /* ============================ exercises ========================= */
    { kind: 'exercises', title: 'Exercises 5.1', sets: [
      { level: 'L1', questions: [
        { q: 'Define the sampling distribution of the sample mean in words, keeping it distinct from the population\u2019s distribution and from one observed sample\u2019s data distribution.',
          solution: [
            'Sol. The sampling distribution of x̄ is the probability distribution of the values x̄ takes over ALL samples of a fixed size n drawn the stated way from the population.',
            'Now, it is a distribution of the METHOD: every possible sample contributes its own x̄, weighted by its probability of being drawn — two researchers with the same rule carry the identical distribution even if their actual samples differ.',
            'So, it is distinct from the population distribution (the faces or units themselves, fixed and given) and from a sample\u2019s data distribution (the handful of values actually observed — one random input, not the answer).',
            'Hence one population, one sampling rule and one sample size determine a whole distribution of possible means — and that distribution, not any single x̄, is what chapters 6 and 7 reason from.',
          ],
          answer: 'The distribution of x̄ over all samples of size n drawn the stated way — the method\u2019s distribution, not one sample\u2019s.' },
        { q: 'For the die census (faces 1 to 6, mu = 3.5), explain in words — with no computation — why E[x̄] = 3.5 no matter what sample size n is used.',
          solution: [
            'Sol. Symmetry first: the die treats every face equally, and averaging preserves that even-handedness — no face is systematically favoured or penalised by taking a mean.',
            'Now, the formal engine is linearity of expectation: E[x̄] is the average of the n draws\u2019 expectations, each of which is mu, so n copies of mu divide by n back to mu.',
            'So, sampling shuffles values around but never shifts the centre of a draw; the mean of fair draws still centres on the population\u2019s centre.',
            'Hence E[x̄] = 3.5 for every n — the die census\u2019s sampling distribution always balances over 3.5, by argument rather than arithmetic.',
          ],
          answer: 'E[x̄] = 3.5 for every n — linearity of expectation, no computation needed.' },
      ] },
      { level: 'L2', questions: [
        { q: 'For the die census (sigma = 1.7078), compute SD(x̄) at n = 9 and at n = 36, and state how many times tighter the mean of 36 rolls is than a single roll.',
          solution: [
            'Sol. The engine is $\\sigma_{\\bar{x}} = \\sigma/\\sqrt{n}$, so each rung costs one square root and one division.',
            'Now, at n = 9: $\\sigma_{\\bar{x}} = 1.7078/\\sqrt{9} = 1.7078/3 = 0.5693$.',
            'So, at n = 36: $\\sigma_{\\bar{x}} = 1.7078/\\sqrt{36} = 1.7078/6 = 0.2846$.',
            'Check, the single-observation comparison: 1.7078/0.2846 = 6.0004 ≈ 6 — and √36 = 6 is exactly why: the mean of 36 is six times tighter than one draw.',
            'Hence the two rungs sit at 0.5693 and 0.2846, each one division of 1.7078 by a square root.',
          ],
          figures: [{ svg: statASol1(), caption: 'The standard-error arithmetic annotated: the same division of sigma by √n at n = 9 (0.5693) and n = 36 (0.2846), with the engine row naming the single move every rung shares.' }],
          answer: 'SD(x̄) = 0.5693 at n = 9 and 0.2846 at n = 36 — six times tighter than a single roll.' },
        { q: 'A population register holds N = 25 units and a sample of n = 5 is drawn without replacement. Compute the finite-population correction factor and the standard-error multiplier it supplies.',
          solution: [
            'Sol. The variance factor is $\\frac{N-n}{N-1} = \\frac{25-5}{25-1} = \\frac{20}{24} = \\frac{5}{6}$.',
            'Now, its square root: $\\sqrt{5/6} = \\sqrt{0.8333} = 0.9129$ (4 dp) — the multiplier on SD(x̄).',
            'So, the without-replacement standard error is 91.29% of the with-replacement one — a modest but real tightening, worth 8.71% of the wobble.',
            'Check, the trend: n = 5 sits at 20% of N, already deep enough to move the factor visibly off 1; the factor would fall toward 0 only as n approaches N.',
            'Hence the correction here prices out at 0.9129 — honest, exact, and clearly not ignorable at a 20% sampling fraction.',
          ],
          figures: [{ svg: statASol2(), caption: 'The correction ladder: sqrt((N−n)/(N−1)) priced at three registers — 0.9129 at N = 25, n = 5; 0.8165 at N = 10, n = 4; 0.8944 at N = 6, n = 2 — each falling as the sample digs deeper into its population.' }],
          answer: 'fpc = sqrt(20/24) = sqrt(5/6) = 0.9129 — the SD multiplier.' },
        { q: 'Read the standard-error ladder backwards: what happens to the error going from n = 100 (SD 0.1708) down to n = 25 (SD 0.3416), and what does that price?',
          solution: [
            'Sol. The ratio: 0.3416/0.1708 = 2.0000 — cutting the sample from 100 to 25 DOUBLES the error.',
            'Now, the size ratio: 100/25 = 4 — the sample fell to a quarter and the error rose by √4 = 2, the square-root law running in reverse.',
            'So, restoring the old error would take n from 25 back to 100: quadruple the size, halve the error — the same price quoted forward.',
            'Hence the ladder prices data honestly: small samples are quadratically expensive to improve, and every halving of the error costs a quadrupling of n.',
          ],
          answer: 'The error doubles (0.3416 versus 0.1708); restoring it needs 4× the data — the sqrt law in reverse.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The population {1, 2, 3} is sampled with replacement at n = 2. Verify E[x̄] = 2 directly from the five-bar table (1: 1/9, 1.5: 2/9, 2: 3/9, 2.5: 2/9, 3: 1/9).',
          solution: [
            'Sol. Weight the bars: $\\mathbb{E}[\\bar{x}] = 1 \\cdot \\tfrac{1}{9} + 1.5 \\cdot \\tfrac{2}{9} + 2 \\cdot \\tfrac{3}{9} + 2.5 \\cdot \\tfrac{2}{9} + 3 \\cdot \\tfrac{1}{9}$.',
            'Now, the numerators: 1 + 3 + 6 + 5 + 3 = 18.',
            'So, $\\mathbb{E}[\\bar{x}] = 18/9 = 2$ — exactly the population mean mu of {1, 2, 3}.',
            'Check, the balance: the pyramid is symmetric about 2 (the bars pair 1 with 3 and 1.5 with 2.5, and the centre bar sits on 2), so 2 must be the balance point on sight.',
            'Hence the enumeration confirms the expectation law on a register small enough to hold whole.',
          ],
          figures: [{ svg: statASol3(), caption: 'The nine ordered draws at left fold into the five-bar distribution at right: bars 1/9, 2/9, 3/9, 2/9, 1/9 over x̄ = 1 to 3, balancing at E[x̄] = 2 with variance 1/3.' }],
          answer: 'E[x̄] = 18/9 = 2 = mu — verified bar by bar.' },
        { q: 'For the same with-replacement register, verify Var(x̄) = 1/3 from the five-bar table and check it against σ²/n using the population variance with divisor N = 3.',
          solution: [
            'Sol. The second moment: $\\mathbb{E}[\\bar{x}^2] = 1 \\cdot \\tfrac{1}{9} + 2.25 \\cdot \\tfrac{2}{9} + 4 \\cdot \\tfrac{3}{9} + 6.25 \\cdot \\tfrac{2}{9} + 9 \\cdot \\tfrac{1}{9} = \\tfrac{39}{9} = \\tfrac{13}{3}$.',
            'Now, the variance: $\\operatorname{Var}(\\bar{x}) = \\tfrac{13}{3} - 2^2 = \\tfrac{13}{3} - \\tfrac{12}{3} = \\tfrac{1}{3}$.',
            'So, the engine check: the population variance of {1, 2, 3} is σ² = 2/3 (deviations −1, 0, 1, divisor N = 3), and σ²/n = (2/3)/2 = 1/3 — the enumeration MATCHES the formula.',
            'Hence the with-replacement engine is exact even at N = 3: the nine ordered draws carry variance 1/3, and the formula reproduces it with nothing swept under the rug.',
          ],
          answer: 'Var(x̄) = 13/3 − 4 = 1/3 = σ²/n with σ² = 2/3 — matched exactly.' },
        { q: 'The same population sampled WITHOUT replacement at n = 2 gives just three unordered pairs. Show Var(x̄) = 1/6 and explain why the variance halves relative to the with-replacement 1/3.',
          solution: [
            'Sol. The three unordered pairs {1, 2}, {1, 3}, {2, 3} give x̄ = 1.5, 2.0, 2.5 with probability 1/3 each.',
            'Now, the centre: E[x̄] = (1.5 + 2.0 + 2.5)/3 = 2, and the second moment is E[x̄²] = (2.25 + 4 + 6.25)/3 = 12.5/3.',
            'So, $\\operatorname{Var}(\\bar{x}) = \\tfrac{12.5}{3} - 4 = \\tfrac{1}{6}$ — half the with-replacement variance.',
            'Check, the correction: (N−n)/(N−1) = (3−2)/(3−1) = 1/2, and (1/3) × 1/2 = 1/6 — the finite-population correction explains the halving exactly.',
            'Hence removing the drawn unit kills the repeats ((1, 2) and (2, 1) become one pair) and leans the draws negatively — the spread tightens by precisely the promised factor, square root 0.7071.',
          ],
          answer: 'Var(x̄) = 1/6 = (1/3) × fpc 1/2 — the repeats die, the draws lean negative.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The crew register (years of service {1, 2, 4, 4, 7, 12}, N = 6, σ² = 13.3333) is sampled at n = 2. Compute Var(x̄) and SD(x̄) with and without replacement, and verify the SD ratio equals the correction\u2019s square root.',
          solution: [
            'Sol. With replacement: Var(x̄) = σ²/n = 13.3333/2 = 6.6667, so SD(x̄) = √6.6667 = 2.5820.',
            'Now, without replacement: the factor is (N−n)/(N−1) = (6−2)/(6−1) = 4/5, so Var(x̄) = 6.6667 × 4/5 = 5.3333.',
            'So, SD(x̄) = √5.3333 = 2.3094 — the correction shaved 0.2726 off the SD.',
            'Check, the ratio: 2.3094/2.5820 = 0.8944 = sqrt(4/5) — the SD multiplier IS the square root of the variance factor, as the derivation promised.',
            'Hence the register prices the correction in real units: about a 10.6% tightening of the two-crew mean\u2019s wobble, with the centre still at mu = 5.',
          ],
          answer: 'Var 6.6667 → 5.3333 and SD 2.5820 → 2.3094; the ratio 0.8944 = sqrt(4/5).' },
        { q: 'Using the standard-error ladder for the die census, price the cost of halving the error of x̄: by what factor must n grow, and which two rung pairs show it twice?',
          solution: [
            'Sol. The engine $\\sigma_{\\bar{x}} = \\sigma/\\sqrt{n}$ says the error scales as 1/√n, so halving the error needs √n to double — that is, n to quadruple.',
            'Now, rung pair one: n = 1 → 4 moves the error 1.7078 → 0.8539, ratio exactly 2 for a 4× sample.',
            'So, rung pair two: n = 9 → 36 moves 0.5693 → 0.2846, again ratio 2 for 4×.',
            'Check, off the perfect squares: n = 25 → 100 moves 0.3416 → 0.1708, the same 4× → ½ — the law holds away from the perfect squares too.',
            'Hence the price of precision is quadratic: every halving of the error costs a quadrupling of data, with no exceptions anywhere on the ladder.',
          ],
          answer: 'Quadruple n to halve the error — shown at 1→4 and 9→36 (both ratio 2), confirmed at 25→100.' },
        { q: 'At n = 64 from the die census BOTH statements are true: P(|x̄ − 3.5| ≥ 0.4) ≤ 0.2848 (Chebyshev) and the normal approximation prices the same event at 0.0610 (z = 1.8737). Reconcile them — why can both stand at once?',
          solution: [
            'Sol. They are different KINDS of statements: Chebyshev\u2019s 0.2848 is a worst-case CEILING proved with no shape assumption whatever; the engine\u2019s 0.0610 is a shape-dependent ESTIMATE borrowed from the bell.',
            'Now, a ceiling must dominate every legitimate price: 0.2848 ≥ 0.0610 is not a conflict but the design — the bound covers populations far uglier than the die, for which no bell statement would be licensed.',
            'So, the bound pays for its universality: for the die-shaped world the ceiling sits 0.2848/0.0610 ≈ 4.7 times above the honest price.',
            'Check, the misuse modes: quoting 0.2848 AS the expected error overstates it; quoting 0.0610 AS a guarantee claims a certainty that only the CLT licence (5.2) could underwrite.',
            'Hence both stand simultaneously — a guarantee and a price — and keeping the two kinds apart is precisely the discipline this lesson exists to teach.',
          ],
          answer: 'A shape-free ceiling (0.2848) and a shape-priced estimate (0.0610); the ceiling must, and does, sit above the estimate.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Prove from linearity of expectation that E[x̄] = mu for a sample of any size n of independent draws from a population with mean mu, quoting only E[x_i] = mu for each draw.',
          solution: [
            'Sol. Unfold the mean as the linear combination $\\bar{x} = \\tfrac{1}{n}\\left(x_1 + x_2 + \\cdots + x_n\\right)$.',
            'Now, apply linearity — constants slide out and expectations add: $\\mathbb{E}[\\bar{x}] = \\tfrac{1}{n}\\left(\\mathbb{E}[x_1] + \\mathbb{E}[x_2] + \\cdots + \\mathbb{E}[x_n]\\right)$.',
            'So, substituting $\\mathbb{E}[x_i] = \\mu$ gives $n$ identical terms: $\\mathbb{E}[\\bar{x}] = \\tfrac{1}{n}(n\\mu) = \\mu$.',
            'Check, what was never spent: no independence (linearity holds for any draws), no normality, no large n — the proof is three lines long and fully general.',
            'Hence E[x̄] = mu for every n — unbiasedness is a structural fact about the mean, the foundation chapter 6 builds its estimation theory on.',
          ],
          answer: 'E[x̄] = (1/n)(n mu) = mu for every n — linearity alone.' },
        { q: 'Design a register where the finite-population correction genuinely matters: take N = 10 and n = 4. Compute the correction factor, its square root, and the fraction of variance the correction removes.',
          solution: [
            'Sol. The variance factor: (N−n)/(N−1) = (10−4)/(10−1) = 6/9 = 2/3.',
            'Now, its square root: sqrt(2/3) = 0.8165 (4 dp) — the standard-error multiplier.',
            'So, the variance removed: 1 − 2/3 = 1/3 — a full third of the with-replacement variance, gone by drawing honestly without replacement.',
            'Check, the depth view: n = 4 is 40% of the population, deep enough that killed repeats and negative leans are no longer negligible.',
            'Hence the design principle: the correction matters when n/N is large — small populations sampled deeply — and is negligible when n sits well inside N.',
          ],
          answer: 'fpc = sqrt(6/9) = sqrt(2/3) = 0.8165; a third of the variance removed.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove Var(x̄) = σ²/n for n independent draws, using the bilinear expansion of the variance of a sum and the zero-covariance fact. Name precisely where independence enters, and what replaces it without replacement.',
          solution: [
            'Sol. Unfold and expand the square: $\\operatorname{Var}(\\bar{x}) = \\tfrac{1}{n^2}\\operatorname{Var}(x_1 + \\cdots + x_n)$, and the variance of the sum splits into $\\sum_i \\operatorname{Var}(x_i) + \\sum_{i \\ne j} \\operatorname{Cov}(x_i, x_j)$.',
            'Now, independence enters exactly at the cross-terms: independent draws satisfy $\\operatorname{Cov}(x_i, x_j) = 0$ for every $i \\ne j$, so the entire cross-sum vanishes.',
            'So, each self-term is σ² (every draw sees the full population spread), leaving $\\operatorname{Var}(\\bar{x}) = \\tfrac{1}{n^2}(n\\sigma^2) = \\tfrac{\\sigma^2}{n}$.',
            'Check, the without-replacement contrast: there the covariances are NOT zero but −σ²/(N−1), and that single change is precisely how the factor (N−n)/(N−1) enters — the derivation localises exactly what the sampling style alters.',
            'Hence Var(x̄) = σ²/n and SD(x̄) = σ/√n for independent draws — the engine behind this lesson\u2019s whole ladder.',
          ],
          answer: 'Var(x̄) = (1/n²)(n σ²) = σ²/n; independence kills every cross-term, and the fpc is what replaces them.' },
        { q: 'Essay. When is the Chebyshev bound the honest instrument for x̄, and when is the normal approximation (the CLT engine of 5.2) honest? Give the division of labour, using the n = 64 contrast (0.2848 versus 0.0610) as the worked exhibit.',
          solution: [
            'Sol. Chebyshev is honest when NOTHING is assumed: any population shape, any n, one finite variance — its 0.2848 is a certified ceiling, the only universal statement available.',
            'Now, the engine is honest when its licence is valid: many draws (large n) from a not-too-pathological population, so the CLT makes x̄\u2019s distribution near-bell — then 0.0610 is the honest price, not merely an estimate.',
            'So, the two numbers answer different questions: “how bad can it possibly be?” (the bound) versus “how bad is it here, for this shape and size?” (the engine).',
            'Check, both misuse modes on the exhibit: quoting 0.2848 as the expected error overstates by ≈ 4.7×; quoting 0.0610 as a guarantee overclaims in exactly the small-n, weird-population regime where the licence fails.',
            'Hence the division of labour: the bound for universality, the engine for price — and 5.2 supplies the licence that decides which regime you are standing in.',
          ],
          answer: 'The bound is the universal ceiling; the engine is the honest price under the CLT licence — 5.2 arbitrates which regime holds.' },
      ] },
    ] },

    /* ============================ quiz ============================== */
    { kind: 'quiz', title: 'Check yourself — the sample mean as a random variable', items: [
      { q: 'The sampling distribution of the sample mean is best described as…',
        options: [
          'the histogram of the raw values inside one observed sample',
          'the distribution of x̄ over all possible samples of a fixed size n drawn the stated way',
          'the population\u2019s own distribution of faces or units, re-labelled as a mean',
          'any probability distribution that happens to look bell-shaped',
          'the distribution of x̄ for one sample redrawn with bigger and bigger n',
        ],
        answer: 1,
        explain: 'The sampling distribution belongs to the METHOD: every possible sample of the fixed size n contributes its own x̄, weighted by its drawing probability. The one-sample histogram (option 1) is the data distribution; the re-labelled population (option 3) is the population distribution; the shape claim (option 4) confuses a property one distribution may have with the definition; and option 5 describes n growing, not a fixed n — the sampling distribution is defined for each fixed size.' },
      { q: 'For independent draws from a population with standard deviation sigma, the standard error of the sample mean is…',
        options: [
          'sigma — it does not depend on the sample size',
          'sigma/n — the spread falls linearly with n',
          'sigma²/√n — the population variance scaled by √n',
          'sigma/√n — sigma divided by the square root of n',
          'sigma/√(n−1) — the divisor the sample variance uses',
        ],
        answer: 3,
        explain: 'Var(x̄) = σ²/n for independent draws, so SD(x̄) = sigma/√n — the die ladder prices it: 1.7078/√9 = 0.5693. Option 1 ignores the tightening that n buys; option 2 confuses the variance\u2019s 1/n rate with the SD\u2019s 1/√n rate; option 3 mixes variance units into a standard deviation; option 5 misappropriates the n−1 divisor, which belongs to estimating sigma from a sample, not to the standard error\u2019s definition.' },
      { q: 'For ANY population with mean mu and ANY sample size n, the expected value of the sample mean over all samples equals…',
        options: [
          'mu exactly, for every n',
          'mu only once n is large enough (n ≥ 30) for the CLT',
          'slightly below mu, by the finite-population correction',
          'sigma/√n — the standard error sets the centre too',
          'mu plus or minus one standard error',
        ],
        answer: 0,
        explain: 'E[x̄] = mu by linearity of expectation alone — no large-n licence, no shape, not even independence is spent (the {1,2,3} enumeration confirms it: 18/9 = 2). Option 2 wrongly makes unbiasedness wait for the CLT, which is about SHAPE, not centre; option 3 misreads the fpc, which moves the spread and never the centre; option 4 confuses the spread measure with the centre; option 5 invents a plus-or-minus centre that no expectation takes.' },
      { q: 'Sampling WITHOUT replacement instead of with replacement makes the spread of the sample mean\u2019s sampling distribution…',
        options: [
          'larger, because the same unit can no longer appear twice',
          'unchanged — the draws are still statistically independent',
          'larger, scaled up by the factor N/n',
          'smaller only when the population is bell-shaped',
          'smaller, scaled by sqrt((N−n)/(N−1)) — the finite-population correction',
        ],
        answer: 4,
        explain: 'Without replacement the draws lean negatively and repeats die, so the variance falls to σ²/n × (N−n)/(N−1): the {1,2,3} register halves from 1/3 to 1/6, and the crew register tightens 6.6667 → 5.3333. Option 1 gets the direction right but the reason backwards — no repeats TIGHTEN the mean; option 2 is false because the draws are no longer independent; option 3 inverts the direction; option 4 makes the tightening shape-conditional when it is covariance arithmetic, valid for any shape.' },
      { q: 'To halve the standard error of the sample mean, you must…',
        options: [
          'double the sample size n',
          'quadruple the sample size n',
          'multiply n by √2 — the square root runs the other way',
          'multiply n by 8, since the error falls as 1/n²',
          'halve the population size N',
        ],
        answer: 1,
        explain: 'SD(x̄) = sigma/√n scales as 1/√n, so halving the error needs √n to double — n quadrupled (the ladder shows it twice: 1→4 and 9→36 both halve the error). Option 1 buys only a factor of √2 ≈ 1.41; option 3 confuses the √n divisor with the multiplier on n; option 4 prices a 1/n² fall the error does not follow (that would halve the VARIANCE twice over); option 5 shrinks the wrong quantity — the law prices the SAMPLE size, not the population\u2019s.' },
    ] },
  ],
}
