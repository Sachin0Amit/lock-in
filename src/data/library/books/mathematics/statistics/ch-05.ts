import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Statistics — chapter 5 "Probability Meets Data: Sampling Distributions"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 42, 2026-12-22 — the ALL-SUBJECTS
 * rotation slot 1's mathematics visit completed from the run-41 staged
 * ground; the STATE-time collision checks were NEGATIVE — the maths lane
 * is on geometry cg-* ch.3 and every sibling pointer read clean). Seats:
 * A staged whole at run 41 (the wave died, the solo relaunch staged);
 * B/C/D ORCHESTRATOR-WRITES at run 42 per the standing empty-death ladder
 * (the wave + two solo relaunches died empty; the eng-RUN-31/cs-RUN-69
 * precedent). Helpers statA..statD with disjoint prefixes.
 *
 * THE PIN REGISTER: docs/research/stat-ch05-wip/pin_check_stat5.py
 * (171/171 GREEN, run BEFORE any prose; the t table and chi-square/F
 * criticals COMPUTED by numeric integration, cross-checked against scipy
 * to 3 dp). Pinned census this chapter: the die census (mu 3.5, sigma²
 * 35/12 = 2.9167, sigma 1.7078), the SD over root n ladder (1.7078,
 * 1.2078, 0.8539, 0.5693, 0.2846, 0.2135, 0.1708 at n = 1..100 rungs),
 * the enumerated {1,2,3} registers with/without replacement (Var 1/3 vs
 * 1/6), the N = 6 crew fpc register, Chebyshev 0.2848 vs normal 0.0610;
 * the skewed teaching population {1,2,2,3,7} (mu 3, var 4.4, sigma
 * 2.0976), SD(x-bar) 0.29966 at n = 49, z 1.6686 -> 0.0476; the die-36
 * honesty register (6^36 = 10314424798490535546171949056, EXACT
 * P(sum >= 144) = 0.04379, naive 0.0395 at z 1.7566, cc 0.0438 at
 * z 1.7078); the service register (0.25; 0.9452; 0.0228), the bolts
 * register (0.16; 0.1056; 0.9392); the proportion engine (SD(p-hat)
 * 0.030984, np 100, n(1-p) 150, 0.0533); the binomial trio (exact
 * 0.1013, naive 0.0786, cc 0.1015); the batch register (mean 10.1111,
 * s² 0.07361, s 0.2713, t 1.2286, df 8, crit 2.306, NOT significant)
 * and the brewing register (mean 13.1, s² 0.1 exactly, s 0.3162,
 * t 6.957, df 3, crit 3.182, significant); the tail prices at 2.0
 * (0.1476 Cauchy / 0.0697 df 3 / 0.0367 df 10 / 0.0228 normal); the
 * two-tail t table df 1..10 (12.706 .. 2.228), df 100 -> 1.984, z
 * 1.960; the chi-square construction laws and table df 1..10 (3.841 ..
 * 18.307), the dice teaser (n 110, E 18.3333, statistic 2.0364, crit
 * 11.070); the F family (F(1,5) = t(5)² = 6.608; cells F(5,10) 3.326,
 * F(10,5) 4.735, F(5,7) 3.972), the variance-ratio register (14/4.2 =
 * 3.3333 vs 3.972, NOT significant) and E[F] = d2/(d2-2) (1.25 at
 * d2 10). Quiz keys — A [1,3,0,4,1]; B [0,2,4,1,0]; C [4,0,4,3,4]
 * (RE-PINNED at RUN 42 STATE: [2,4,1,0,2] was shipped by the cs lane's
 * algorithms ch.3; the replacement probed FREE vs the LIVE 733-tuple
 * bank); D [1,1,3,0,4] — pairwise distinct across the WHOLE book
 * (ch.1-4's fourteen included) and free against the LIVE shipped bank.
 * Official ground: OpenStax Introductory Statistics (CC BY, the
 * sampling-distribution and CLT chapters — cited as ground, reproduced
 * nowhere), the Gosset 1908 Biometrika register (cited history, told in
 * OUR OWN words), the digital SAT / JEE Main / A-Level / IB / CUET-UG /
 * NEET-PG / USMLE exam drivers per the EXAM_REGISTRY research.
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 */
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

/* ==================================================================
 * seat B — lesson 5.2 'The Central Limit Engine, Applied'
 * Statistics ch.5 'Probability Meets Data: Sampling Distributions'
 * (EXAM-GAP LANE RUN 42 — ORCHESTRATOR-WRITES per the standing
 * empty-death precedent: the wave and two solo relaunches died empty,
 * so the orchestrator authored this seat directly, on the eng-RUN-31
 * and cs-RUN-69 ladder law.)
 *
 * Every arithmetic fact below is pinned in
 * docs/research/stat-ch05-wip/pin_check_stat5.py (171/171 GREEN, run
 * BEFORE any prose): the skewed teaching population {1, 2, 2, 3, 7}
 * (mu 3, var 4.4, sigma 2.0976), SD(x-bar) = 0.29966 at n = 49,
 * z = 1.6686 -> tail 0.0476; the die-36 honesty register (the outcome
 * space 6^36 = 10314424798490535546171949056, EXACT P(sum >= 144) =
 * 0.04379 by full enumeration, naive normal tail 0.0395 at
 * z = 1.7566, continuity-corrected tail 0.0438 at z = 1.7078); the
 * service register (SD 0.25, P(x-bar <= 4.4) = 0.9452, P(x-bar > 4.5)
 * = 0.0228); the bolts register (SD 0.16, tail 0.1056, within-band
 * 0.9392); the proportion engine (SD(p-hat) = 0.030984, np = 100,
 * n(1-p) = 150, tail 0.0533); the binomial honesty trio (EXACT 0.1013,
 * naive 0.0786, continuity-corrected 0.1015). Ground: OpenStax
 * Introductory Statistics (the sampling-distribution and CLT chapters
 * — CC BY, the standard open register this teaching line follows;
 * cited as ground, reproduced nowhere). Quiz key B: [0, 2, 4, 1, 0] —
 * probed FREE against the live shipped bank (733 tuples at RUN 42
 * STATE) and pairwise distinct across the whole statistics book.
 * STUDY-NEVER-REPRODUCE: every sentence, figure, table, exercise and
 * quiz item below is OUR OWN.
 * ================================================================== */

const cB = {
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
  x: number, y: number, s: string, size = 12, fill = cB.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="${cB.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rB(x)}" y="${rB(y)}" font-family="${fB}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const statBLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cB.ink, w = 2, dash = '',
): string =>
  `<line x1="${rB(x1)}" y1="${rB(y1)}" x2="${rB(x2)}" y2="${rB(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statBDot = (x: number, y: number, color = cB.orange, r = 4): string =>
  `<circle cx="${rB(x)}" cy="${rB(y)}" r="${r}" fill="${color}"/>`

const statBRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${rB(x)}" y="${rB(y)}" width="${rB(w)}" height="${rB(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const statBArrow = (x1: number, y1: number, x2: number, y2: number, color = cB.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return statBLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rB(x2)},${rB(y2)} ${rB(bx + px * 4)},${rB(by + py * 4)} ${rB(bx - px * 4)},${rB(by - py * 4)}" fill="${color}"/>`
}

const statBArr2 = (x1: number, y1: number, x2: number, y2: number, color = cB.amber, w = 1.8, dash = ''): string => {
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

/* a normal-bell polyline on a local panel: centre cx, sigma s mapped  */
/* so that the axis unit u corresponds to (px / uSpan) pixels.          */
const statBBell = (cx: number, baseY: number, s: number, uSpan: number, pxPerUnit: number, height: number, color: string): string => {
  const pts: string[] = []
  for (let k = -14; k <= 14; k++) {
    const du = (k / 14) * uSpan
    const y = baseY - height * Math.exp(-(du * du) / (2 * s * s))
    pts.push(`${rB(cx + du * pxPerUnit)},${rB(y)}`)
  }
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="2"/>`
}

/* ------------------------------------------------------------------ */
/* body figure 1 — the skewed teaching population {1, 2, 2, 3, 7}      */
/* ------------------------------------------------------------------ */
const statBFig1 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 250, cB.white, cB.white, 1.2, 0))
  p.push(statBTxt(200, 18, 'THE SKEWED TEACHING POPULATION: ONE LONG TAIL', 12, cB.tealInk, 'middle', '700'))
  const centers = [63, 133, 203, 273, 343]
  const values = [1, 2, 2, 3, 7]
  centers.forEach((cx, k) => {
    const h = (values[k] / 7) * 150
    p.push(statBRect(cx - 21, 210 - h, 42, h, values[k] === 7 ? cB.panel : cB.panel2, cB.structure, 1.8, 3))
    p.push(statBTxt(cx, 204 - h, `${values[k]}`, 12, cB.ink, 'middle', '700'))
    p.push(statBTxt(cx, 226, `unit ${k + 1}`, 11, cB.mid, 'middle'))
  })
  // the mu = 3 balance line
  p.push(statBLine(30, 210 - (3 / 7) * 150, 375, 210 - (3 / 7) * 150, cB.amber, 1.8, '5 4'))
  p.push(statBTxt(373, 210 - (3 / 7) * 150 - 7, 'mu = 3', 11.5, cB.amber, 'end', '700'))
  p.push(statBTxt(200, 245, 'values 1, 2, 2, 3, 7 —  mu = 3,  var = 4.4,  sigma = 2.0976', 11.5, cB.tealInk, 'middle'))
  return statBSvg(400, 250, 'The skewed teaching population: five bars of heights 1, 2, 2, 3 and 7 with the mean line mu = 3 and the register mu 3, var 4.4, sigma 2.0976', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the CLT convergence strip for the die census        */
/* ------------------------------------------------------------------ */
const statBFig2 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 640, 260, cB.white, cB.white, 1.2, 0))
  p.push(statBTxt(320, 18, 'THE ENGINE\u2019S FIRST THREE TURNS: SAME CENTRE 3.5, SHRINKING SPREAD', 12, cB.tealInk, 'middle', '700'))
  const panels = [
    { cx: 110, n: 'n = 1 (one roll)', s: 1.7078, label: 'SD(x-bar) = 1.7078' },
    { cx: 320, n: 'n = 9 (nine rolls)', s: 0.5693, label: 'SD(x-bar) = 0.5693' },
    { cx: 530, n: 'n = 36 (36 rolls)', s: 0.2846, label: 'SD(x-bar) = 0.2846' },
  ]
  panels.forEach((pn, idx) => {
    const x0 = idx * 210 + 10
    p.push(statBRect(x0, 40, 190, 150, idx === 2 ? cB.panel : cB.panel2, cB.structure, 1.4, 4))
    // axis from face 0 to 7 mapped to x0+15 .. x0+175
    p.push(statBLine(x0 + 15, 170, x0 + 175, 170, cB.ink, 1.6))
    for (let face = 0; face <= 7; face++) {
      const fx = x0 + 15 + (face / 7) * 160
      p.push(statBLine(fx, 170, fx, 175, cB.ink, 1.2))
      if (face % 2 === 1) p.push(statBTxt(fx, 186, `${face}`, 11, cB.mid, 'middle'))
    }
    // the bell: height scaled 110 for the widest so all three share centre
    const pxPerUnit = 160 / 7
    p.push(statBBell(x0 + 15 + (3.5 / 7) * 160, 170, pn.s, 3.2, pxPerUnit, 110, cB.tealInk))
    // the one-sigma band
    const sPx = pn.s * pxPerUnit
    const cX = x0 + 15 + (3.5 / 7) * 160
    p.push(`<rect x="${rB(cX - sPx)}" y="42" width="${rB(2 * sPx)}" height="${rB(128)}" fill="${cB.faint}" fill-opacity="0.25"/>`)
    p.push(statBTxt(x0 + 95, 56, pn.n, 11.5, cB.ink, 'middle', '700'))
    p.push(statBTxt(x0 + 95, 206, pn.label, 11, cB.tealInk, 'middle', '700'))
  })
  p.push(statBTxt(320, 235, 'same centre mu = 3.5 throughout; the shaded one-sigma band narrows as sigma over root n', 11.5, cB.tealInk, 'middle'))
  p.push(statBTxt(320, 252, 'schematic curves; the three printed spreads are the pinned ladder 1.7078 / 0.5693 / 0.2846', 11, cB.mid, 'middle'))
  return statBSvg(640, 260, 'The CLT convergence strip: three panels of the die census sampling distributions at n = 1, 9 and 36 with the same centre 3.5 and standard errors 1.7078, 0.5693 and 0.2846', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the die-36 honesty register (three priced tails)    */
/* ------------------------------------------------------------------ */
const statBFig3 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 240, cB.white, cB.white, 1.2, 0))
  p.push(statBTxt(200, 18, 'THE DIE-36 HONESTY REGISTER: THREE ANSWERS', 12, cB.tealInk, 'middle', '700'))
  p.push(statBTxt(200, 36, 'P(sum of 36 dice >= 144) — exact vs naive vs continuity-corrected', 11, cB.mid, 'middle'))
  const rows = [
    { y: 80, v: 0.0395, label: 'naive normal', val: '0.0395', color: cB.red, note: 'z = 1.7566, no correction' },
    { y: 124, v: 0.0438, label: 'continuity-corrected', val: '0.0438', color: cB.amber, note: 'z = 1.7078, the 143.5 half-step' },
    { y: 168, v: 0.04379, label: 'EXACT', val: '0.04379', color: cB.structure, note: 'the full 6-to-36 enumeration\u2019s verdict' },
  ]
  const x0 = 145, wMax = 190, scale = wMax / 0.05
  rows.forEach((rw) => {
    p.push(statBRect(x0, rw.y - 14, rw.v * scale, 28, rw.color, rw.color, 1.4, 3))
    p.push(statBTxt(x0 - 8, rw.y + 5, rw.label, 11, cB.ink, 'end', '700'))
    p.push(statBTxt(x0 + rw.v * scale + 8, rw.y + 5, rw.val, 12, rw.color, 'start', '700'))
    p.push(statBTxt(x0 + 4, rw.y + 26, rw.note, 10.5, cB.mid, 'start'))
  })
  p.push(statBTxt(200, 215, 'the naive tail misses by 0.0043; the corrected tail lands on it', 11.5, cB.tealInk, 'middle'))
  return statBSvg(400, 240, 'The die-36 honesty register: three horizontal bars pricing the same tail at 0.0395 naive, 0.0438 corrected and 0.04379 exact', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — the sample-proportion engine at p = 0.4, n = 250    */
/* ------------------------------------------------------------------ */
const statBFig4 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 640, 250, cB.white, cB.white, 1.2, 0))
  p.push(statBTxt(320, 18, 'THE SAMPLE-PROPORTION ENGINE: p = 0.4, n = 250', 12, cB.tealInk, 'middle', '700'))
  p.push(statBTxt(320, 36, 'SD(p-hat) = 0.030984; the success-failure law holds: np = 100, n(1\u2212p) = 150', 11, cB.mid, 'middle'))
  // axis 0.28 .. 0.52 mapped to 40 .. 600
  const x0 = 40, x1 = 600, y0 = 200
  const mx = (v: number): number => x0 + ((v - 0.28) / 0.24) * (x1 - x0)
  p.push(statBLine(x0, y0, x1, y0, cB.ink, 1.6))
  for (let v = 0.30; v <= 0.51; v += 0.05) {
    p.push(statBLine(mx(v), y0, mx(v), y0 + 5, cB.ink, 1.2))
    p.push(statBTxt(mx(v), y0 + 20, v.toFixed(2), 11, cB.mid, 'middle'))
  }
  // shaded tail beyond 0.45
  p.push(`<path d="M ${rB(mx(0.45))} ${y0} L ${rB(mx(0.52))} ${y0} L ${rB(mx(0.52))} ${y0 - 110} Z" fill="${cB.amber}" fill-opacity="0.35"/>`)
  p.push(statBBell(mx(0.40), y0, 0.030984, 0.09, (x1 - x0) / 0.24, 110, cB.tealInk))
  p.push(statBLine(mx(0.45), y0, mx(0.45), 60, cB.amber, 1.8, '5 4'))
  p.push(statBTxt(mx(0.45) + 8, 66, '0.45: z = 1.6137', 11.5, cB.amber, 'start', '700'))
  p.push(statBTxt(mx(0.45) + 8, 82, 'tail = 0.0533', 11.5, cB.amber, 'start', '700'))
  p.push(statBDot(mx(0.40), y0, cB.orange, 4.5))
  p.push(statBTxt(mx(0.40), y0 - 122, 'centre p = 0.40', 11.5, cB.ink, 'middle', '700'))
  p.push(statBTxt(320, 236, 'the shaded tail answers: P(p-hat > 0.45) = 0.0533 — the engine\u2019s first proportion price', 11.5, cB.tealInk, 'middle'))
  return statBSvg(640, 250, 'The sample-proportion engine: a normal curve centred at 0.40 with standard deviation 0.030984 and the 0.45 threshold shading a tail of 0.0533', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 1 — the service-time z recipe annotated on a curve  */
/* ------------------------------------------------------------------ */
const statBSol1 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 230, cB.white, cB.white, 1.2, 0))
  p.push(statBTxt(200, 18, 'THE SERVICE REGISTER: ONE z RECIPE, TWO QUESTIONS', 12, cB.tealInk, 'middle', '700'))
  const x0 = 40, x1 = 360, y0 = 180
  const mx = (v: number): number => x0 + ((v - 3.4) / 1.2) * (x1 - x0)
  p.push(statBLine(x0, y0, x1, y0, cB.ink, 1.6))
  for (let v = 3.5; v <= 4.51; v += 0.25) {
    p.push(statBLine(mx(v), y0, mx(v), y0 + 5, cB.ink, 1.2))
    p.push(statBTxt(mx(v), y0 + 19, v.toFixed(2), 10.5, cB.mid, 'middle'))
  }
  // shade P(x-bar <= 4.4) — the body left of 4.4
  p.push(`<rect x="${rB(x0)}" y="60" width="${rB(mx(4.4) - x0)}" height="${rB(y0 - 60)}" fill="${cB.faint}" fill-opacity="0.25"/>`)
  p.push(statBBell(mx(4.0), y0, 0.25, 0.7, (x1 - x0) / 1.2, 105, cB.tealInk))
  p.push(statBLine(mx(4.4), y0, mx(4.4), 55, cB.amber, 1.8, '5 4'))
  p.push(statBTxt(mx(4.4) + 6, 62, '4.4 min', 11.5, cB.amber, 'start', '700'))
  p.push(statBTxt(mx(4.0), 45, 'centre 4.0', 11.5, cB.ink, 'middle', '700'))
  p.push(statBTxt(x0 + 6, 96, 'shaded: 0.9452', 11, cB.tealInk, 'start', '700'))
  p.push(statBTxt(x0 + 6, 112, '(z = 1.6)', 11, cB.tealInk, 'start'))
  p.push(statBTxt(200, 216, 'the recipe: z = (4.4 \u2212 4.0) / 0.25 = 1.6, then Phi(1.6) = 0.9452', 11.5, cB.tealInk, 'middle'))
  return statBSvg(400, 230, 'The service-time solution figure: the sampling distribution of the mean centred at 4.0 minutes with standard error 0.25, the 4.4 threshold and the shaded probability 0.9452', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 2 — the success-failure law against the 10 floor    */
/* ------------------------------------------------------------------ */
const statBSol2 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 230, cB.white, cB.white, 1.2, 0))
  p.push(statBTxt(200, 18, 'THE SUCCESS-FAILURE LAW: BOTH COUNTS CLEAR THE FLOOR', 12, cB.tealInk, 'middle', '700'))
  const bars = [
    { x: 90, v: 100, label: 'np', val: '100', color: cB.structure },
    { x: 240, v: 150, label: 'n(1\u2212p)', val: '150', color: cB.teal },
  ]
  const scale = 110 / 150
  bars.forEach((b) => {
    const h = b.v * scale
    p.push(statBRect(b.x, 190 - h, 70, h, b.color, b.color, 1.6, 3))
    p.push(statBTxt(b.x + 35, 182 - h, b.val, 13, cB.ink, 'middle', '700'))
    p.push(statBTxt(b.x + 35, 208, b.label, 12, cB.mid, 'middle', '700'))
  })
  // the floor line at 10
  const fy = 190 - 10 * scale
  p.push(statBLine(40, fy, 360, fy, cB.red, 1.8, '5 4'))
  p.push(statBTxt(362, fy + 4, 'the floor: 10', 11, cB.red, 'end', '700'))
  p.push(statBTxt(200, 226, 'p = 0.4, n = 250: both counts sit an order of magnitude above the floor — the engine may run', 11, cB.tealInk, 'middle'))
  return statBSvg(400, 230, 'The success-failure solution figure: bars of 100 successes and 150 failures standing far above the red floor line at 10', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 3 — the lattice vs curve picture (29.5 boundary)    */
/* ------------------------------------------------------------------ */
const statBSol3 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 640, 250, cB.white, cB.white, 1.2, 0))
  p.push(statBTxt(320, 18, 'THE LATTICE AND THE CURVE: WHY THE HALF-STEP 29.5', 12, cB.tealInk, 'middle', '700'))
  // binomial bars n = 50, p = 0.5 for k = 23 .. 34 (true scale, peak 0.1123)
  const pmf: Record<number, number> = { 23: 0.0788, 24: 0.0962, 25: 0.1123, 26: 0.1080, 27: 0.0960, 28: 0.0788, 29: 0.0598, 30: 0.0419, 31: 0.0270, 32: 0.0160, 33: 0.0087, 34: 0.0044 }
  const bw = 26, gap = 6, x0 = 60, baseY = 190
  const hScale = 150 / 0.1123
  for (let k = 23; k <= 34; k++) {
    const x = x0 + (k - 23) * (bw + gap)
    const h = pmf[k] * hScale
    const shaded = k >= 30
    p.push(statBRect(x, baseY - h, bw, h, shaded ? cB.panel : cB.panel2, shaded ? cB.amber : cB.structure, 1.5, 2))
    if (k % 2 === 1 || k >= 29) p.push(statBTxt(x + bw / 2, baseY + 16, `${k}`, 10.5, cB.mid, 'middle'))
    p.push(statBLine(x, baseY, x + bw, baseY, cB.ink, 1.2))
  }
  // the 29.5 boundary
  const bX = x0 + (29.5 - 23) * (bw + gap) - gap / 2
  p.push(statBLine(bX, 60, bX, baseY, cB.red, 1.9, '5 4'))
  p.push(statBTxt(bX - 6, 55, 'the 29.5 boundary', 11.5, cB.red, 'end', '700'))
  p.push(statBTxt(bX + 6, 72, 'lattice half-step:', 11, cB.red, 'start'))
  p.push(statBTxt(bX + 6, 88, 'z = (29.5 \u2212 25) / 3.5355', 11, cB.red, 'start'))
  p.push(statBTxt(320, 222, 'amber bars are the counted tail k >= 30; the curve reads the SAME question at the half-step 29.5 — tail 0.1015 vs exact 0.1013', 11.5, cB.tealInk, 'middle'))
  p.push(statBTxt(320, 240, 'bar heights true to the binomial pmf at n = 50, p = 0.5 (peak 0.1123 at k = 25)', 11, cB.mid, 'middle'))
  return statBSvg(640, 250, 'The lattice-versus-curve solution figure: binomial bars for counts 23 to 34 with the shaded tail beyond 29.5 marking the continuity-corrected boundary', p.join(''))
}

/* ================================================================== */
/* the Lesson export — 5.2 'The Central Limit Engine, Applied'         */
/* ================================================================== */
export const lessonStatB: Lesson = {
  id: 'stat-the-central-limit-engine-applied',
  number: '5.2',
  title: 'The Central Limit Engine, Applied',
  prerequisites: ['stat-the-sample-mean-as-a-random-variable', 'stat-variance-and-standard-deviation-derived'],
  concepts: [
    'central limit theorem',
    'sampling distribution of the mean',
    'standard error of the mean',
    'continuity correction',
    'sample proportion',
    'success-failure condition',
    'lattice distribution',
    'normal approximation',
  ],
  objectives: [
    'State what the central limit theorem licenses in practice and what it still leaves unproved: the shape of the sample mean\u2019s distribution turns normal as n grows, whatever the population\u2019s shape, provided sigma is finite and the draws are independent.',
    'Run the z recipe for the sample mean end to end: standardise with sigma over root n, read the normal tail, and price the answer at four decimal places.',
    'Compare an exact enumeration against the naive and continuity-corrected normal approximations on the same question, and say precisely what the correction buys.',
    'Operate the sample-proportion engine with the success-failure condition as its gate: SD(p-hat) = sqrt(p(1\u2212p)/n), np >= 10 and n(1\u2212p) >= 10.',
    'Name the failure modes honestly — lattice boundaries, small n, infinite sigma — and hand each one to the right next engine (5.3\u2019s t, ch.6\u2019s intervals, ch.7\u2019s tests).',
  ],
  blocks: [
    /* ============================ section 1 ========================= */
    { kind: 'heading', text: 'Why the Shape Stops Mattering' },
    { kind: 'para', text: 'Lesson 5.1 built the sampling distribution of x-bar honestly: enumerate the samples, compute the mean on each, pair values with probabilities. That construction is exact for any population and any n — but it is also expensive, and for a continuous population it is impossible. The central limit theorem is the escape from that cost, and its practical claim is startling: **whatever shape the population has**, the distribution of the sample mean x-bar approaches a normal shape as the sample size grows, with centre mu and standard deviation sigma over root n. The theorem\u2019s proof lives in Probability Theory\u2019s house and this book borrows only the licence it grants — an honest borrowing, named as one.' },
    { kind: 'para', text: 'Two conditions gate the licence, and both deserve a sentence each. The population must have **finite standard deviation**: a distribution whose variance diverges (the Cauchy family is the canonical offender, and 5.3 meets it honestly at one degree of freedom) never hands the engine a working sigma, so the theorem\u2019s hypothesis is simply not met. And the draws must be **independent** — or at least behave nearly so; sampling without replacement from a small finite population bends the spread by the finite-population correction 5.1 derived, which is a small price the engine absorbs rather than a failure of the theorem.' },
    { kind: 'para', text: 'To see the promise against a hostile case, this lesson carries one deliberately ugly population everywhere it goes: the five-unit register {1, 2, 2, 3, 7} in the figure below. Its mean is mu = 15/5 = 3; its variance is the mean squared deviation (4 + 1 + 1 + 0 + 16)/5 = 22/5 = 4.4; its standard deviation is sigma = sqrt(4.4) = 2.0976. Nothing about it is bell-shaped — the unit 7 hangs off the right edge like a tail with no counterweight, and the figure shows it plainly. If the engine can squeeze near-normal means out of THIS, it can squeeze them out of almost anything an exam or a lab will serve you.' },
    { kind: 'figure', svg: statBFig1(), caption: 'The skewed teaching population {1, 2, 2, 3, 7}: five bars with the balance line mu = 3 and the register mu 3, var 4.4, sigma 2.0976 printed beneath. The right tail is the point — a normal engine must be built from this.' },
    { kind: 'table', caption: 'The skewed register pinned: five units, the deviations from mu = 3, their squares, and the variance 22/5 = 4.4 that the engine inherits as its sigma².', head: ['Unit value', 'Deviation from mu = 3', 'Deviation squared'], rows: [
      ['1', '\u22122', '4'],
      ['2', '\u22121', '1'],
      ['2', '\u22121', '1'],
      ['3', '0', '0'],
      ['7', '4', '16'],
      ['sum / mean', '\u22120 / 0', '22 / 4.4 = sigma²'],
    ] },

    /* ============================ section 2 ========================= */
    { kind: 'heading', text: 'The Engine\u2019s First Turn' },
    { kind: 'para', text: 'Run the engine on the skewed register at a realistic sample size: n = 49 units drawn independently from {1, 2, 2, 3, 7} with replacement. The sampling distribution of x-bar now has centre mu = 3 (lesson 5.1\u2019s unbiasedness, no computation needed) and standard error SD(x-bar) = sigma/sqrt(n) = 2.0976/7 = 0.29966 (5 dp). The ugly population has not changed — the ENGINE\u2019S output is what changed, and the strip in the figure below shows the same convergence on the die census, where every rung of the ladder 1.7078, 0.5693, 0.2846 is one division by a square root.' },
    { kind: 'para', text: 'Now ask a genuine applied question of the skewed register: in a sample of 49 units, how likely is the sample mean to reach 3.5 or more? The engine answers in one standardisation. The z recipe for the sample mean is z = (x-bar \u2212 mu)/(sigma/sqrt(n)) — the observed mean, pulled to the population centre, then scaled by the standard error. Here z = (3.5 \u2212 3)/0.29966 = 0.5/0.29966 = 1.6686 (4 dp), and the normal tail beyond 1.6686 is 0.0476 (4 dp). That is the whole craft: **standardise, read the tail**. The same two moves price every applied register in this lesson.' },
    { kind: 'para', text: 'Notice what did NOT go into that answer: the population\u2019s shape. The calculation used only mu, sigma and n — three numbers, none of them a histogram. That is the central limit theorem\u2019s everyday gift, and it is why the engine prices registers from service desks to bolt factories to opinion polls without ever meeting the raw population. The price is honesty at the edges: the answer 0.0476 is a normal-table price, not an enumeration, and the next section asks exactly how much that license costs on a question where the exact answer can be computed to the last digit.' },
    { kind: 'para', text: 'The table-reading craft deserves its own sentence, because every price in this lesson is a table lookup. Three anchors carry most of the traffic: beyond z = 1 the curve holds about 15.9% of its area, beyond z = 2 about 2.28% (the service register\u2019s second question priced exactly this), and within ±2 about 95.44% — the source of the famous 68-95-99.7 shorthand, whose 95% row the t family will spend a whole lesson refining in 5.3. Interpolating between the anchors is legitimate but must be named: the answer 0.0476 was read at z = 1.6686, between the 1.645 and 1.960 rows, and a coarser table that forced interpolation from 1.67 would print the same four decimals here. The engine\u2019s numbers live or die by the table\u2019s precision, which is why every register in this chapter prints four.' },
    { kind: 'figure', svg: statBFig2(), caption: 'The CLT convergence strip for the die census: three panels sharing the centre 3.5, with the pinned spreads 1.7078 at n = 1, 0.5693 at n = 9 and 0.2846 at n = 36. Curves are schematic; the printed standard errors are the pinned ladder.' },

    /* ============================ section 3 ========================= */
    { kind: 'heading', text: 'Exact vs Approximated: the Die-36 Honesty Register' },
    { kind: 'para', text: 'Here is a question big enough to be interesting and small enough to be settled forever: roll 36 honest dice and add the faces. What is the chance the sum reaches at least 144 — an average of 4 or better? The outcome space is enormous but finite: each of 36 dice shows one of six faces, so the register holds 6 to the power 36 equally likely outcomes. Written out once, because it is worth seeing once: **6 to the 36 = 10314424798490535546171949056**. A computer can enumerate every one of those outcomes by dynamic programming over the dice — no simulation, no rounding beyond the final decimal — and it reports the EXACT tail probability: P(sum >= 144) = 0.04379 (5 dp).' },
    { kind: 'para', text: 'The engine, run naively, disagrees. The sum of 36 dice has mean 36 × 3.5 = 126 and standard deviation sqrt(36) × 1.7078 = 10.2470, so the naive z reads z = (144 \u2212 126)/10.2470 = 1.7566 (4 dp) and prices the tail at 0.0395 (4 dp). Against the exact 0.04379 the naive answer is short by 0.0043 — more than a tenth of the true tail, all of it missing. The error has a name and a shape: the sum of dice lives on whole numbers (a **lattice distribution**), so the event \u2018sum >= 144\u2019 begins at the bar centred on 144, but the smooth curve was asked to start at the point 144 and silently threw away the lower half of that bar.' },
    { kind: 'para', text: 'The **continuity correction** repairs exactly that theft: treat the integer 144 as the interval it occupies, from 143.5 to 144.5, and ask the curve for the area beyond the half-step 143.5. The corrected z reads z = (143.5 \u2212 126)/10.2470 = 1.7078 (4 dp) — a pleasing coincidence that the digits echo the die\u2019s own sigma, and entirely accidental — and prices the tail at 0.0438 (4 dp), matching the exact enumeration to 3 decimal places. The register below lines the three answers up, and the moral is the section\u2019s whole point: **the engine is good, and the correction makes it honest at lattice boundaries**. When the quantity lives on whole numbers — counts, sums of dice, successes — spend the half-step.' },
    { kind: 'figure', svg: statBFig3(), caption: 'The die-36 honesty register: the naive tail 0.0395 (red), the continuity-corrected tail 0.0438 (amber) and the exact enumeration\u2019s 0.04379 (green) asked the identical question. The naive bar\u2019s shortfall is the theft the half-step repairs.' },
    { kind: 'callout', tone: 'definition', title: 'The continuity correction, stated once', text: 'When a normal curve approximates the distribution of a quantity that takes whole-number values, replace each integer k by the interval it occupies — from k \u2212 0.5 to k + 0.5 — before standardising. A right-tail event \u2018count >= k\u2019 becomes \u2018curve variable > k \u2212 0.5\u2019; a left-tail event \u2018count <= k\u2019 becomes \u2018curve variable < k + 0.5\u2019. The half-step adds no information the data did not carry; it restores the half of the boundary bar that the smooth curve was silently discarding.' },

    /* ============================ section 4 ========================= */
    { kind: 'heading', text: 'Aisles of the Engine' },
    { kind: 'para', text: 'Three applied registers, walked the same way, show how little changes from aisle to aisle — only the mu, the sigma and the question. **Aisle one: service times.** A help desk serves customers in a mean of 4 minutes with standard deviation 1.5 minutes; the serving times skew right (a few long calls), but a sample of n = 36 calls averages out the skew. The standard error is 1.5/6 = 0.25 exactly. What is the chance the MEAN service time of 36 calls stays at or below 4.4 minutes? z = (4.4 \u2212 4)/0.25 = 1.6, and Phi(1.6) = 0.9452 (4 dp). The companion question — the chance the mean EXCEEDS 4.5 minutes — reads z = 2 and prices 0.0228 (4 dp): one call may crawl, but the average of 36 calls rarely does.' },
    { kind: 'para', text: '**Aisle two: bolts.** A production line turns out bolts with nominal length 60.0 mm and standard deviation 0.8 mm; batches of n = 25 are clamped and measured. The standard error is 0.8/5 = 0.16. The chance a batch mean exceeds 60.2 mm is the tail beyond z = (60.2 \u2212 60)/0.16 = 1.25, priced 0.1056 (4 dp) — about one batch in ten, an honest alarm rate for a quality desk. The chance a batch mean lands within ±0.3 mm of nominal is the band between z = \u22121.875 and z = 1.875, which prices 0.9392 (4 dp). Two different questions, one recipe, no new machinery — that is the point of walking three aisles.' },
    { kind: 'para', text: '**Aisle three: proportions.** Opinion polls and defect counts average a different object: not the measurement itself but an indicator that is 1 when the property holds and 0 when it fails. The **sample proportion** p-hat — successes over n — is such an average, so the same engine prices it, with the population\u2019s p playing mu and the quantity sqrt(p(1\u2212p)/n) playing the standard error. At p = 0.4 and n = 250: SD(p-hat) = sqrt(0.4 × 0.6/250) = sqrt(0.24/250) = 0.030984 (6 dp). The gate before running: **the success-failure condition**, np >= 10 and n(1\u2212p) >= 10 — here np = 100 and n(1\u2212p) = 150, both clearing the floor an order of magnitude deep. The question \u2018is the true proportion above 45%?\u2019 then reads z = (0.45 \u2212 0.4)/0.030984 = 1.6137 (4 dp), tail 0.0533 (4 dp) — the figure below shades it.' },
    { kind: 'figure', svg: statBFig4(), caption: 'The sample-proportion engine at p = 0.4, n = 250: the curve centred 0.40 with the pinned spread 0.030984, the 0.45 threshold and its shaded tail 0.0533. The success-failure law holds with np = 100 and n(1\u2212p) = 150.' },
    { kind: 'derivation', title: 'Why the proportion engine is the same engine', statement: 'SD(p-hat) = sqrt(p(1\u2212p)/n) falls out of SD(x-bar) = sigma/sqrt(n) the moment the averaging object is a 0/1 indicator.', steps: [
      { label: 'The population', explanation: 'code success as 1 and failure as 0; the population mean of those indicators IS p, and p-hat (successes over n) IS the sample mean of the indicators — the same x-bar in different clothes.' },
      { label: 'The population variance', explanation: 'the squared deviations from p are (1 \u2212 p)² on the successes and p² on the failures; weighting by p and (1 \u2212 p) gives sigma² = p(1 \u2212 p)² + (1 \u2212 p)p² = p(1 \u2212 p)(p + 1 \u2212 p) = p(1 \u2212 p).' },
      { label: 'Substitute', explanation: 'feed that sigma² into the sample-mean engine: SD(p-hat) = sigma/sqrt(n) = sqrt(p(1 \u2212 p))/sqrt(n) = sqrt(p(1 \u2212 p)/n). At p = 0.4, n = 250: sqrt(0.24/250) = 0.030984 — the pinned register.' },
    ], result: 'One engine, two costumes: means and proportions share the standardise-then-read craft, differing only in the variance formula they inherit.' },

    /* ============================ section 5 ========================= */
    { kind: 'heading', text: 'When the Engine Misleads' },
    { kind: 'para', text: 'The engine\u2019s honesty register has a second floor, and it is the one exams love to probe: **small n on a lattice**. Ask the binomial question directly — n = 50 tosses of a fair coin, what is P(X >= 30 heads)? The exact count over the lattice is 0.1013 (4 dp). The naive engine, run without ceremony, standardises at z = (30 \u2212 25)/3.5355 = 1.4142 and prices 0.0786 (4 dp) — short of the truth by 0.0227, which is **22% of the true tail gone**. The continuity-corrected engine asks the curve from the half-step 29.5: z = (29.5 \u2212 25)/3.5355 = 1.2728 (4 dp), tail 0.1015 (4 dp), which lands within 0.0002 of the exact price. The solution figure below draws the picture: amber bars are the counted tail, and the red dashed boundary is the half-step the curve needed.' },
    { kind: 'para', text: 'The guard rails are three, and they are cheap to carry. First, the **success-failure law**: below np = 10 or n(1\u2212p) = 10 the lattice is too coarse for any curve, corrected or not — the approximation\u2019s own hypothesis fails before the correction can save it. Second, **always spend the half-step on a lattice**: the die-36 register priced the correction\u2019s value at 0.0043, and this register at 0.0227 — the smaller the tail, the larger the correction\u2019s relative worth. Third, **check the sigma exists**: a population without finite variance (the heavy-tailed Cauchy family 5.3 meets at df = 1) voids the engine\u2019s hypothesis outright, no matter how large the sample.' },
    { kind: 'para', text: 'What remains when the guard rails fail? When n is small and the population is roughly symmetric but sigma must be ESTIMATED from the sample, the z engine\u2019s denominator is a guess, and pretending otherwise overstates certainty — that is the small-sample wall, and 5.3\u2019s t distribution is the honest way through it. When the question is about a proportion and the counts are small, exact binomial computation (as the trio above shows) is cheap on any machine and always correct. The engine is a workhorse, not a religion: run it where its conditions hold, and name the tool it hands off to where they do not.' },
    { kind: 'para', text: 'One corner of the map deserves its own marker before the hand-off: **small n with sigma genuinely KNOWN**. If the population\u2019s spread really has been measured to death — a calibration standard, a physics constant, a supplier\u2019s certified sigma — then even a sample of 5 can run the z engine honestly, because the denominator carries no wobble to price. The small-sample wall is a wall about ESTIMATED spreads, not about sample counts alone; that is precisely why 5.3\u2019s t family prices the degrees of freedom of the ESTIMATE rather than inventing a blanket sample-size rule. Reading the two engines side by side — z when sigma is known, t when it is estimated — is the craft this chapter assembles, and the exercise sets below rehearse the diagnosis as often as the arithmetic.' },
    { kind: 'example', title: 'The trio, priced side by side', steps: [
      'Sol. Exact enumeration of the lattice: P(X >= 30) for n = 50, p = 0.5 counts every outcome from 30 heads to 50 — the price is 0.1013 (4 dp).',
      'Now, the naive curve: z = (30 \u2212 25)/sqrt(50 × 0.5 × 0.5) = 5/3.5355 = 1.4142; the tail is 0.0786 — off by 0.0227, a fifth of the truth.',
      'So, the corrected curve: z = (29.5 \u2212 25)/3.5355 = 1.2728; the tail is 0.1015 — off by 0.0002, inside the fourth decimal.',
      'Check, the die-36 register repeats the shape: exact 0.04379, naive 0.0395 (gap 0.0043), corrected 0.0438 (gap under 0.0001 at the printed digits).',
      'Hence the rule of practice: on a lattice, the half-step is not optional garnish — it is the difference between an answer and an apology.',
    ] },

    /* ============================ section 6 ========================= */
    { kind: 'heading', text: 'Closing Calibration: What the Engine Buys' },
    { kind: 'para', text: 'The central limit theorem\u2019s purchase, restated plainly: **normal prices from non-normal worlds**. A skewed service register, a dice sum, a defect count, an opinion poll — each yields to the same two moves (standardise, read the tail) using only mu, sigma and n. The engine\u2019s conditions are few and checkable: finite sigma, independent draws, and — on lattice questions — the half-step plus the success-failure floor. Everything this lesson priced sits at four decimal places, because exams price it there: the digital SAT asks sampling-proportion questions in exactly this grammar, JEE Main\u2019s probability unit runs the normal approximation of binomial sums, and A-Level and IB statistics papers walk the same recipe against the same tables.' },
    { kind: 'para', text: 'Where the engine hands off: small samples with estimated sigma go to 5.3\u2019s t distribution, which prices the extra randomness of s itself; questions about how far the estimate may sit from the truth go to ch.6\u2019s confidence intervals, which run the engine backwards; and questions that DECIDE — accept or reject — wait for ch.7\u2019s testing craft, which spends the z, t, chi-square and F engines this chapter is assembling. The engine\u2019s final gift is that vocabulary: after this lesson, \u2018standard error\u2019, \u2018continuity correction\u2019 and \u2018success-failure\u2019 are tools on your bench, not names on a page.' },
    { kind: 'terms', title: 'Terms this lesson pinned', items: [
      { term: 'central limit theorem', def: 'the license that the sample mean\u2019s distribution approaches a normal shape as n grows, whatever the population\u2019s shape, given finite sigma and independent draws; its proof stays Probability Theory\u2019s promise.' },
      { term: 'sampling distribution of the mean', def: 'the distribution of x-bar over all samples of size n drawn the stated way; built by enumeration in 5.1, approximated by the engine here.' },
      { term: 'standard error of the mean', def: 'SD(x-bar) = sigma/sqrt(n): the spread the method inherits; every extra factor of 4 in n halves it.' },
      { term: 'continuity correction', def: 'the half-step 0.5 spent at lattice boundaries before standardising; it restores the half of the boundary bar a smooth curve silently discards.' },
      { term: 'sample proportion', def: 'p-hat, the successes over n; the sample mean of 0/1 indicators, with variance p(1\u2212p)/n.' },
      { term: 'success-failure condition', def: 'np >= 10 and n(1\u2212p) >= 10 — the gate the proportion engine must clear before its normal price means anything.' },
      { term: 'lattice distribution', def: 'a distribution living on whole numbers (counts, dice sums, successes); the native habitat of the continuity correction.' },
      { term: 'normal approximation', def: 'pricing a non-normal question with the normal curve; honest only with its conditions met and its corrections spent.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Where the exams price this lesson', text: 'The digital SAT\u2019s Problem Solving and Data Analysis asks sampling-proportion questions in exactly this grammar (a sample proportion, its spread, a tail read). JEE Main\u2019s statistics-and-probability unit prices the normal approximation of binomial sums — the trio\u2019s naive-vs-corrected contrast is the trap they set. A-Level and IB statistics require the continuity correction by name and the success-failure floor as a checking step; CUET-UG\u2019s domain papers repeat both. No register here is decorative: every number above is an exam-table number.' },

    /* ============================ exercises ========================= */
    { kind: 'exercises', title: 'Exercises 5.2', sets: [
      { level: 'L1', questions: [
        { q: 'State in one sentence what the central limit theorem licenses in practice, and name the two conditions that must hold for the license to be valid.',
          solution: [
            'Sol. The license: whatever the population\u2019s shape, the sampling distribution of the sample mean x-bar approaches a normal shape as n grows, with centre mu and spread sigma over root n.',
            'Now, the two gates: the population must have finite standard deviation, and the draws must be independent (or nearly so, with the finite-population correction absorbing small departures).',
            'So, the theorem says nothing about how the proof is earned — that stays Probability Theory\u2019s promise — and nothing about small n on coarse lattices, where the corrections of this lesson carry the honesty.',
            'Hence the one-sentence form: finite sigma and independent draws buy a near-normal x-bar at large n, at whatever shape the population started.',
          ],
          answer: 'A near-normal x-bar at large n whatever the population\u2019s shape — gated by finite sigma and independent draws.' },
        { q: 'Explain, with no computation, why samples drawn from the skewed population {1, 2, 2, 3, 7} can still have near-normal sample means at n = 49.',
          solution: [
            'Sol. Averaging is a mixing operation: one draw may land on the tail unit 7, but a mean of 49 draws needs MANY of them to tilt far right, and independent draws rarely conspire that way.',
            'Now, the mean\u2019s sampling distribution is built from sums of many small independent contributions; the central limit theorem\u2019s content is precisely that such sums shed the population\u2019s shape as n grows.',
            'So, the population\u2019s skew lives on in each individual observation, but the AVERAGE of 49 of them wanders in a near-bell pattern centred on mu = 3 with spread 2.0976/7 = 0.29966.',
            'Hence the shape of the inputs does not survive averaging — the engine\u2019s whole promise — and the skewed register is the proof by hostile example.',
          ],
          answer: 'Averaging many independent draws washes out the population\u2019s shape; the mean of 49 units wanders near-bell around mu = 3.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Service times on a help desk have mu = 4 minutes and sigma = 1.5 minutes. For a sample of n = 36 calls, find P(x-bar <= 4.4) and state each step of the z recipe.',
          solution: [
            'Sol. The standard error first: SD(x-bar) = sigma/sqrt(n) = 1.5/sqrt(36) = 1.5/6 = 0.25 minutes.',
            'Now, standardise the threshold: z = (4.4 \u2212 4)/0.25 = 0.4/0.25 = 1.6.',
            'So, read the normal table: Phi(1.6) = 0.9452 — the chance the mean of 36 calls stays at or below 4.4 minutes.',
            'Hence P(x-bar <= 4.4) = 0.9452 (4 dp): one long call is common, but the average of 36 rarely drifts a full 1.6 standard errors high.',
          ],
          figures: [{ svg: statBSol1(), caption: 'The service register\u2019s z recipe annotated on the sampling curve: centre 4.0, standard error 0.25, the 4.4 threshold at z = 1.6 and the shaded answer 0.9452.' }],
          answer: 'SD(x-bar) = 0.25; z = 1.6; P(x-bar <= 4.4) = 0.9452.' },
        { q: 'For the same service register, find P(x-bar > 4.5) for n = 36 and interpret the price in one sentence.',
          solution: [
            'Sol. Standardise: z = (4.5 \u2212 4)/0.25 = 0.5/0.25 = 2 exactly.',
            'Now, read the upper tail: P(Z > 2) = 0.0228 (4 dp).',
            'So, the chance the 36-call average exceeds 4.5 minutes is about one in 44 samples of this size.',
            'Hence P(x-bar > 4.5) = 0.0228: individual waits may crawl past 4.5 often, but the AVERAGE crossing that line is a two-standard-error event — rare by design.',
          ],
          answer: 'z = 2; P(x-bar > 4.5) = 0.0228 — a two-standard-error event, roughly one sample in 44.' },
        { q: 'Bolts leave a line with mu = 60.0 mm and sigma = 0.8 mm; batches of n = 25 are measured. Find P(x-bar > 60.2) and state the standard error used.',
          solution: [
            'Sol. The standard error: SD(x-bar) = 0.8/sqrt(25) = 0.8/5 = 0.16 mm.',
            'Now, standardise the threshold: z = (60.2 \u2212 60)/0.16 = 0.2/0.16 = 1.25.',
            'So, read the tail: P(Z > 1.25) = 0.1056 (4 dp).',
            'Hence about one batch in ten runs more than 0.2 mm hot on the mean — the alarm rate a quality desk can plan around.',
          ],
          answer: 'SD(x-bar) = 0.16; z = 1.25; P(x-bar > 60.2) = 0.1056 — roughly one batch in ten.' },
      ] },
      { level: 'L3', questions: [
        { q: 'For the skewed teaching population {1, 2, 2, 3, 7} (mu = 3, sigma = 2.0976), compute SD(x-bar) at n = 49 and price P(x-bar >= 3.5) with the z recipe.',
          solution: [
            'Sol. The standard error: SD(x-bar) = 2.0976/sqrt(49) = 2.0976/7 = 0.29966 (5 dp).',
            'Now, standardise: z = (3.5 \u2212 3)/0.29966 = 0.5/0.29966 = 1.6686 (4 dp).',
            'So, read the upper tail: P(Z > 1.6686) = 0.0476 (4 dp).',
            'Hence the hostile register still submits to the two-move craft: 0.0476 — under five percent — with every digit pinned by the chapter\u2019s register.',
          ],
          answer: 'SD(x-bar) = 0.29966; z = 1.6686; P(x-bar >= 3.5) = 0.0476.' },
        { q: 'In the die-36 register, the naive normal engine prices P(sum >= 144) at 0.0395 while the exact enumeration says 0.04379. Show the naive z and name the theft the continuity correction repairs.',
          solution: [
            'Sol. The sum\u2019s engine numbers: mean 36 × 3.5 = 126, standard deviation sqrt(36) × 1.7078 = 10.2470.',
            'Now, the naive standardisation: z = (144 \u2212 126)/10.2470 = 1.7566, tail 0.0395 — short of the exact 0.04379 by 0.0043.',
            'So, the theft: the sum lives on whole numbers, the event starts at the bar centred on 144, and the smooth curve read from the POINT 144 discarded the lower half of that boundary bar.',
            'Hence the correction restores the half-step (the curve reads from 143.5) and pays the missing 0.0043 back — the honesty mechanism the next question verifies.',
          ],
          answer: 'z = 1.7566, tail 0.0395 vs exact 0.04379 — a 0.0043 shortfall caused by discarding half the boundary bar.' },
        { q: 'For the bolt register (mu = 60.0, sigma = 0.8, n = 25), find the probability a batch mean lands within ±0.3 mm of nominal, and show the z values that price it.',
          solution: [
            'Sol. The standard error: 0.8/5 = 0.16 mm; the band is 60.0 ± 0.3.',
            'Now, standardise both edges: z = ±0.3/0.16 = ±1.875.',
            'So, the band probability is P(\u22121.875 < Z < 1.875) = 2 × Phi(1.875) \u2212 1 = 2 × 0.9696 \u2212 1 = 0.9392 (4 dp).',
            'Hence 0.9392 of batch means sit inside the band — the twin-tail craft, priced once and reused forever.',
          ],
          answer: 'z = ±1.875; P(within ±0.3 mm) = 0.9392.' },
      ] },
      { level: 'L4', questions: [
        { q: 'For p = 0.4 and n = 250, compute SD(p-hat) and verify the success-failure condition; then price P(p-hat > 0.45).',
          solution: [
            'Sol. The spread: SD(p-hat) = sqrt(p(1 \u2212 p)/n) = sqrt(0.4 × 0.6/250) = sqrt(0.24/250) = 0.030984 (6 dp).',
            'Now, the gate: np = 250 × 0.4 = 100 and n(1 \u2212 p) = 250 × 0.6 = 150 — both an order of magnitude above the floor of 10.',
            'So, the engine may run: z = (0.45 \u2212 0.4)/0.030984 = 1.6137 (4 dp), and the tail is 0.0533 (4 dp).',
            'Hence P(p-hat > 0.45) = 0.0533 — a five-percent alarm, priced with the same standardise-then-read craft as the mean registers.',
          ],
          figures: [{ svg: statBSol2(), caption: 'The success-failure law verified: np = 100 and n(1\u2212p) = 150 both stand far above the red floor of 10, licensing the normal price that follows.' }],
          answer: 'SD(p-hat) = 0.030984; np = 100, n(1\u2212p) = 150 (both >= 10); z = 1.6137, tail 0.0533.' },
        { q: 'A poll with p = 0.4 and n = 250 is repeated many times. State what SD(p-hat) = 0.030984 quantifies, and why the sampling distribution of p-hat is centred at 0.4.',
          solution: [
            'Sol. SD(p-hat) is the standard error of the METHOD: over all samples of 250 respondents, the proportions p-hat wander around their centre with spread 0.030984.',
            'Now, the centre: p-hat is a sample mean of 0/1 indicators, and lesson 5.1\u2019s unbiasedness carries over — E[p-hat] = p = 0.4 for every n, no large-sample licence needed.',
            'So, one drawn poll\u2019s p-hat is one draw from that distribution; a two-standard-error miss (about ±0.062) covers roughly 95% of polls at this size.',
            'Hence the number 0.030984 prices the poll\u2019s wobble, and the centre 0.4 is guaranteed by linearity alone.',
          ],
          answer: 'It is the method\u2019s spread over all possible samples; the centre E[p-hat] = 0.4 holds by unbiasedness for every n.' },
        { q: 'Explain why the success-failure condition needs BOTH np >= 10 and n(1\u2212p) >= 10, using p close to 0 or close to 1 as the witness.',
          solution: [
            'Sol. The condition guards the LATTICE, not the mean: the binomial\u2019s bars must be numerous and finely spaced before any curve can shadow them.',
            'Now, at p = 0.02, n = 100: np = 2 — the distribution piles against the left edge with almost no counts available; the normal curve, symmetric about a centre near the boundary, cannot shadow a one-sided heap.',
            'So, a large n(1 \u2212 p) = 98 does not rescue it: the failing side is where the action is, and one clear count cannot license a curve over a sparse lattice.',
            'Hence BOTH counts clear the floor or the engine does not run — the pair of checks is one condition with two edges.',
          ],
          answer: 'Each edge of the lattice needs its own headroom: a p near 0 starves np, a p near 1 starves n(1\u2212p) — one failing edge voids the approximation.' },
      ] },
      { level: 'L5', questions: [
        { q: 'For n = 50, p = 0.5, price P(X >= 30) three ways — exact, naive normal, continuity-corrected normal — and state the honesty gap each approximation leaves.',
          solution: [
            'Sol. The exact enumeration over the lattice: P(X >= 30) = 0.1013 (4 dp).',
            'Now, the naive engine: z = (30 \u2212 25)/3.5355 = 1.4142, tail 0.0786 — short of the truth by 0.0227, a fifth of the tail lost.',
            'So, the corrected engine: z = (29.5 \u2212 25)/3.5355 = 1.2728, tail 0.1015 — within 0.0002 of the exact price.',
            'Hence the honesty ledger: naive 0.0786 (gap 0.0227), corrected 0.1015 (gap 0.0002), exact 0.1013 — the half-step is the whole difference.',
          ],
          figures: [{ svg: statBSol3(), caption: 'The trio\u2019s picture: the binomial bars at n = 50, p = 0.5 with the counted tail shaded amber and the continuity-corrected boundary drawn at the half-step 29.5.' }],
          answer: 'Exact 0.1013; naive 0.0786 (gap 0.0227); corrected 0.1015 (gap 0.0002).' },
        { q: 'Apply the continuity correction to the die-36 register: compute the corrected z for P(sum >= 144), price the tail, and compare it with the exact 0.04379.',
          solution: [
            'Sol. The lattice half-step: the event \u2018sum >= 144\u2019 is read from 143.5 — the boundary bar\u2019s lower edge.',
            'Now, the corrected standardisation: z = (143.5 \u2212 126)/10.2470 = 17.5/10.2470 = 1.7078 (4 dp).',
            'So, the corrected tail: P(Z > 1.7078) = 0.0438 (4 dp).',
            'Check, against the exact enumeration: 0.0438 vs 0.04379 — matching to 3 decimal places, while the naive 0.0395 missed by 0.0043.',
            'Hence the corrected engine is the honest engine on this register: the half-step bought back the boundary bar the naive run discarded.',
          ],
          answer: 'z = 1.7078; tail 0.0438, matching the exact 0.04379 to 3 dp (the naive 0.0395 missed by 0.0043).' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove SD(p-hat) = sqrt(p(1\u2212p)/n) from the sample-mean engine, using the 0/1 indicator coding; then verify the register at p = 0.4, n = 250.',
          solution: [
            'Sol. Code success as 1 and failure as 0. The population mean of these indicators is p, and the sample proportion p-hat is exactly the sample mean of the indicators — the x-bar engine in different clothes.',
            'Now, the population variance of the indicators: deviations are (1 \u2212 p) on the successes (mass p) and p on the failures (mass 1 \u2212 p), so sigma² = p(1 \u2212 p)² + (1 \u2212 p)p² = p(1 \u2212 p)(p + (1 \u2212 p)) = p(1 \u2212 p).',
            'So, substitute into SD(x-bar) = sigma/sqrt(n): SD(p-hat) = sqrt(p(1 \u2212 p))/sqrt(n) = sqrt(p(1 \u2212 p)/n).',
            'Check, the register: p = 0.4, n = 250 gives sqrt(0.4 × 0.6/250) = sqrt(0.00096) = 0.030984 — the pinned value, by derivation rather than decree.',
            'Hence one engine prices both aisles: means and proportions differ only in the variance formula the indicator coding hands over.',
          ],
          answer: 'sigma² = p(1\u2212p) for the 0/1 population, so SD(p-hat) = sqrt(p(1\u2212p)/n); at p = 0.4, n = 250 this is 0.030984.' },
        { q: 'Essay: when is the continuity correction worth its cost? Price both honesty registers — the die-36 gap pair and the n = 50 coin trio — and state the rule of practice you would carry into an exam.',
          solution: [
            'Sol. The cost side first: the correction is one subtraction of 0.5 before standardising — no new table, no extra assumption; its only \u2018cost\u2019 is remembering to spend it.',
            'Now, the die-36 ledger: naive 0.0395 vs exact 0.04379 misses by 0.0043; corrected 0.0438 lands within 0.0001 of the exact price at the printed digits.',
            'So, the coin trio\u2019s ledger is starker: naive 0.0786 vs exact 0.1013 misses by 0.0227 — a fifth of the tail — while corrected 0.1015 misses by 0.0002.',
            'Check, the pattern in both ledgers: the correction\u2019s worth is LARGEST when the tail is small relative to the lattice\u2019s spacing — exactly the regime exams set as traps.',
            'Hence the rule of practice: on any lattice question — counts, dice sums, successes — spend the half-step before reading the curve; the two tables above show it is never the expensive move, only the honest one.',
          ],
          answer: 'Spend it on every lattice question: die-36 naive gap 0.0043 vs corrected under 0.0001; coin trio naive gap 0.0227 vs corrected 0.0002.' },
      ] },
    ] },

    /* ============================ quiz ============================== */
    { kind: 'quiz', title: 'Check yourself — the central limit engine, applied', items: [
      { q: 'The central limit theorem\u2019s practical license is best stated as…',
        options: [
          'the sample mean\u2019s distribution turns normal as n grows, whatever the population\u2019s shape, provided sigma is finite and the draws are independent',
          'the population\u2019s own distribution turns normal as more data is collected',
          'any histogram of 30 or more observations is automatically normal',
          'the sample mean always equals mu once n exceeds 30',
          'skewed populations can never be analysed with normal tables',
        ],
        answer: 0,
        explain: 'Option 1 is the theorem\u2019s actual content: shape of the METHOD\u2019S distribution, gated by finite sigma and independence. Option 2 misplaces the normality — the population never changes, the sampling distribution does; option 3 invents a magic sample size and confuses data with the method\u2019s distribution; option 4 claims unbiasedness delivers equality in one sample, which no theorem grants; option 5 denies the very promise the skewed register proved, since {1,2,2,3,7} yields near-normal means at n = 49.' },
      { q: 'For samples of size n from a population with mean mu and standard deviation sigma, the z recipe for the sample mean reads…',
        options: [
          'z = (x-bar \u2212 mu) × sigma × n',
          'z = (x-bar \u2212 mu)/(sigma × n)',
          'z = (x-bar \u2212 mu)/(sigma/sqrt(n))',
          'z = (x-bar \u2212 mu)/(sigma²/n)',
          'z = (mu \u2212 x-bar)/sqrt(n)',
        ],
        answer: 2,
        explain: 'The denominator must be the STANDARD ERROR sigma/sqrt(n) — option 3 — as every register in the lesson priced it (service: 0.4/0.25 = 1.6). Option 1 multiplies where it should divide; option 2 scales by n instead of sqrt(n); option 4 inserts the variance sigma²/n, which is the square of the correct denominator; option 5 flips the sign and drops sigma entirely, changing the answer\u2019s meaning.' },
      { q: 'A question asks for P(X >= 30) where X counts heads in 50 fair tosses. The continuity-corrected z uses the threshold…',
        options: [
          '30.5, because the event starts above the top of the 30 bar',
          '29, one unit below the count',
          '30, unchanged — the correction applies only to two-sided questions',
          '25.5, the mid-lattice point',
          '29.5, the lower edge of the boundary bar that the point 30 occupies',
        ],
        answer: 4,
        explain: 'Option 5 is the half-step: the integer 30 occupies the interval 29.5 to 30.5, and the right-tail event \u2018X >= 30\u2019 is read from 29.5 — pricing 0.1015 against the exact 0.1013. Option 1 adds a full unit and answers a different event (X >= 31); option 2 shifts a whole unit the wrong way; option 3 is the classic misconception — the correction is precisely FOR one-sided lattice reads; option 4 invents a mid-lattice anchor no rule supplies.' },
      { q: 'The success-failure condition for running the normal engine on a sample proportion at p = 0.4, n = 250 is…',
        options: [
          'satisfied only if p = 0.5 exactly, where the lattice is symmetric',
          'satisfied: np = 100 and n(1\u2212p) = 150 both clear the floor of 10',
          'violated, because n(1\u2212p) = 150 exceeds 100',
          'satisfied only when n exceeds 1000 respondents',
          'violated whenever p is not a round decimal',
        ],
        answer: 1,
        explain: 'Option 2 checks both edges honestly: 100 successes and 150 failures each stand an order of magnitude above the floor. Option 1 invents a symmetry requirement the condition never states; option 3 misreads an abundance of failures as a violation — the condition asks counts >= 10, not equality; option 4 confuses the floor of 10 with an arbitrary big-n rule the lesson never sets; option 5 is numerology — the condition counts successes and failures, not decimal aesthetics.' },
      { q: 'In the n = 50 fair-coin trio, the naive normal answer (0.0786) against the exact price (0.1013) demonstrates that…',
        options: [
          'on a lattice, skipping the continuity correction can cost a fifth of the true tail — 0.0227 here',
          'the normal engine always overstates tail probabilities',
          'the exact answer must always be 0.5 for fair coins',
          'the continuity correction is only worth spending when n is below 30',
          'the naive answer fails because sigma was estimated from the sample',
        ],
        answer: 0,
        explain: 'Option 1 is the lesson\u2019s honesty ledger: naive 0.0786, exact 0.1013, gap 0.0227 — and the corrected price 0.1015 closes it. Option 2 gets the direction wrong (the naive engine UNDER-prices this right tail); option 3 confuses the coin\u2019s per-toss probability with a tail sum; option 4 invents an n-threshold the registers contradict (die-36 at n = 36 still needed the half-step); option 5 misattributes the failure — here sigma = 3.5355 is the KNOWN population spread, and the defect was the discarded boundary bar, not an estimated sigma.' },
    ] },
  ],
}

/* ==================================================================
 * seat C — lesson 5.3 "Student's t"
 * Statistics ch.5 'Probability Meets Data: Sampling Distributions'
 * (EXAM-GAP LANE RUN 42 — ORCHESTRATOR-WRITES per the standing
 * empty-death precedent: the wave and two solo relaunches died empty,
 * so the orchestrator authored this seat directly, on the eng-RUN-31
 * and cs-RUN-69 ladder law.)
 *
 * Every arithmetic fact below is pinned in
 * docs/research/stat-ch05-wip/pin_check_stat5.py (171/171 GREEN, run
 * BEFORE any prose; the t table and tail prices were COMPUTED by
 * numeric integration of the t density — closed forms at df 1-2 —
 * and cross-checked against scipy to 3 dp): the batch register
 * (n = 9 pigment batch strengths vs the 10.0 target — mean 10.1111,
 * s² 0.07361, s 0.2713, t = 1.2286, df 8, two-tail 0.05 critical
 * 2.306, NOT significant); the brewing register (n = 4 vs 12.0 —
 * mean 13.1, s² 0.1 exactly, s 0.3162, t = 6.957, df 3, critical
 * 3.182, significant); the tail prices at 2.0 (df 1 = 0.1476 by the
 * Cauchy closed form, df 3 = 0.0697, df 10 = 0.0367, normal
 * 0.0228); the two-tail 0.05 table df 1..10 (12.706, 4.303, 3.182,
 * 2.776, 2.571, 2.447, 2.365, 2.306, 2.262, 2.228), df 100 -> 1.984,
 * the z limit 1.960. Historical register (cited honestly, told in
 * OUR OWN words): William Sealy Gosset, Guinness brewery Dublin,
 * quality control on very small samples, published 1908 under the
 * pseudonym 'Student' — 'The Probable Error of the Mean',
 * Biometrika; the brewery's trade-secret concern motivated the pen
 * name. Ground: OpenStax Introductory Statistics (the t chapters —
 * CC BY, cited as ground, reproduced nowhere). Quiz key C:
 * [4, 0, 4, 3, 4] — RE-PINNED at RUN 42 STATE (the old [2,4,1,0,2]
 * was shipped by the cs lane's algorithms chapter; the replacement
 * probed FREE against the live shipped bank, 733 tuples) and
 * pairwise distinct across the whole statistics book.
 * STUDY-NEVER-REPRODUCE: every sentence, figure, table, exercise and
 * quiz item below is OUR OWN.
 * ================================================================== */

const cC = {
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
const fC = 'ui-sans-serif, system-ui, sans-serif'
const rC = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* seat C SVG helpers (plain text only — no TeX, no ^, minus U+2212)   */
/* ------------------------------------------------------------------ */
const statCTxt = (
  x: number, y: number, s: string, size = 12, fill = cC.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="${cC.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rC(x)}" y="${rC(y)}" font-family="${fC}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const statCLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cC.ink, w = 2, dash = '',
): string =>
  `<line x1="${rC(x1)}" y1="${rC(y1)}" x2="${rC(x2)}" y2="${rC(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statCDot = (x: number, y: number, color = cC.orange, r = 4): string =>
  `<circle cx="${rC(x)}" cy="${rC(y)}" r="${r}" fill="${color}"/>`

const statCRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${rC(x)}" y="${rC(y)}" width="${rC(w)}" height="${rC(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const statCArrow = (x1: number, y1: number, x2: number, y2: number, color = cC.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return statCLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rC(x2)},${rC(y2)} ${rC(bx + px * 4)},${rC(by + py * 4)} ${rC(bx - px * 4)},${rC(by - py * 4)}" fill="${color}"/>`
}

const statCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* a symmetric bell polyline with an adjustable tail weight: the      */
/* density value at horizontal distance du (in sigma units) is        */
/* height * (1 + du²/df)^( -(df+1)/2 )-style shaping, normalised at 0. */
const statCBell = (cx: number, baseY: number, height: number, pts: [number, number][], color: string): string => {
  const p = pts.map(([du, dv]) => `${rC(cx + du)},${rC(baseY - dv * height)}`).join(' ')
  return `<polyline points="${p}" fill="none" stroke="${color}" stroke-width="2"/>`
}

/* ------------------------------------------------------------------ */
/* body figure 1 — the t density vs the normal density at df 3         */
/* ------------------------------------------------------------------ */
const statCFig1 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 640, 280, cC.white, cC.white, 1.2, 0))
  p.push(statCTxt(320, 18, 'THE HEAVY-TAILED CONTEST: t AT df 3 AGAINST THE NORMAL', 12, cC.tealInk, 'middle', '700'))
  // axis: t from -5 to 5 mapped to 60..580; base y = 220
  const x0 = 60, x1 = 580, y0 = 220
  const mx = (t: number): number => x0 + ((t + 5) / 10) * (x1 - x0)
  p.push(statCLine(x0, y0, x1, y0, cC.ink, 1.6))
  for (let t = -4; t <= 4; t++) {
    p.push(statCLine(mx(t), y0, mx(t), y0 + 5, cC.ink, 1.2))
    p.push(statCTxt(mx(t), y0 + 20, `${t}`, 11, cC.mid, 'middle'))
  }
  // normal curve (shape values of the standard normal density)
  const nPts: [number, number][] = []
  for (let k = -20; k <= 20; k++) {
    const t = (k / 20) * 5
    nPts.push([mx(t) - mx(0), Math.exp(-t * t / 2)])
  }
  p.push(statCBell(mx(0), y0, 130, nPts, cC.structure))
  // t curve at df 3 (density proportional to (1 + t²/3)^-2)
  const tPts: [number, number][] = []
  for (let k = -20; k <= 20; k++) {
    const t = (k / 20) * 5
    tPts.push([mx(t) - mx(0), Math.pow(1 + (t * t) / 3, -2) / Math.pow(1, 1)])
  }
  p.push(statCBell(mx(0), y0, 96, tPts, cC.orange))
  // criticals
  p.push(statCLine(mx(1.960), y0, mx(1.960), 70, cC.amber, 1.8, '5 4'))
  p.push(statCTxt(mx(1.960), 62, 'normal 0.05 tail: 1.960', 11, cC.amber, 'middle', '700'))
  p.push(statCLine(mx(3.182), y0, mx(3.182), 110, cC.red, 1.8, '5 4'))
  p.push(statCTxt(mx(3.182) - 8, 104, 't df 3: 3.182', 11, cC.red, 'end', '700'))
  p.push(statCTxt(mx(-1.6), 92, 'the t curve rides LOWER at the centre and HIGHER in the tails', 11.5, cC.tealInk, 'middle'))
  p.push(statCTxt(320, 264, 'both curves schematic in shape, true to their density laws; the printed criticals are the pinned 1.960 and 3.182', 11, cC.mid, 'middle'))
  return statCSvg(640, 280, 'The t density at df 3 against the standard normal: the t curve lower at the centre, heavier in the tails, with the two-tail criticals 3.182 and 1.960 marked', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the tail-price ladder at 2.0                        */
/* ------------------------------------------------------------------ */
const statCFig2 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 240, cC.white, cC.white, 1.2, 0))
  p.push(statCTxt(200, 18, 'WHAT IS P(T > 2)? FOUR ENGINES, FOUR PRICES', 12, cC.tealInk, 'middle', '700'))
  const rows = [
    { y: 70, v: 0.1476, label: 'Cauchy (df 1)', val: '0.1476', color: cC.red, note: 'the t family\u2019s heaviest tail' },
    { y: 110, v: 0.0697, label: 't at df 3', val: '0.0697', color: cC.orange, note: 'still ~3x the normal price' },
    { y: 150, v: 0.0367, label: 't at df 10', val: '0.0367', color: cC.amber, note: '1.6x and closing' },
    { y: 190, v: 0.0228, label: 'normal Z', val: '0.0228', color: cC.structure, note: 'the limit the family approaches' },
  ]
  const x0 = 130, scale = 190 / 0.15
  rows.forEach((rw) => {
    p.push(statCRect(x0, rw.y - 12, rw.v * scale, 24, rw.color, rw.color, 1.4, 3))
    p.push(statCTxt(x0 - 8, rw.y + 4, rw.label, 11, cC.ink, 'end', '700'))
    p.push(statCTxt(x0 + rw.v * scale + 8, rw.y + 4, rw.val, 12, rw.color, 'start', '700'))
    p.push(statCTxt(x0 + 4, rw.y + 22, rw.note, 10.5, cC.mid, 'start'))
  })
  p.push(statCTxt(200, 228, 'the same threshold 2.0 — heavier tails, larger surprise mass', 11.5, cC.tealInk, 'middle'))
  return statCSvg(400, 240, 'The tail-price ladder at the threshold 2.0: bars of 0.1476 for the Cauchy, 0.0697 at df 3, 0.0367 at df 10 and 0.0228 for the normal', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the critical-value shrink curve df 1..10            */
/* ------------------------------------------------------------------ */
const statCFig3 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 640, 260, cC.white, cC.white, 1.2, 0))
  p.push(statCTxt(320, 18, 'THE CRITICALS COLLAPSE: TWO-TAIL 0.05 FROM df 1 TO df 10', 12, cC.tealInk, 'middle', '700'))
  const crits: [number, number][] = [[1, 12.706], [2, 4.303], [3, 3.182], [4, 2.776], [5, 2.571], [6, 2.447], [7, 2.365], [8, 2.306], [9, 2.262], [10, 2.228]]
  const x0 = 70, x1 = 560, y0 = 200
  const mx = (d: number): number => x0 + ((d - 1) / 9) * (x1 - x0)
  const my = (v: number): number => y0 - ((v - 2) / 11) * 150
  p.push(statCLine(x0, y0, x1, y0, cC.ink, 1.6))
  p.push(statCLine(x0, y0, x0, 40, cC.ink, 1.6))
  for (let d = 1; d <= 10; d++) {
    p.push(statCLine(mx(d), y0, mx(d), y0 + 5, cC.ink, 1.2))
    p.push(statCTxt(mx(d), y0 + 20, `${d}`, 11, cC.mid, 'middle'))
  }
  // polyline through the pinned criticals
  const poly = crits.map(([d, v]) => `${rC(mx(d))},${rC(my(v))}`).join(' ')
  p.push(`<polyline points="${poly}" fill="none" stroke="${cC.tealInk}" stroke-width="2.2"/>`)
  crits.forEach(([d, v]) => {
    p.push(statCDot(mx(d), my(v), d === 1 ? cC.red : d === 8 ? cC.orange : cC.tealInk, 4))
    if ([1, 2, 3, 5, 8, 10].includes(d)) p.push(statCTxt(mx(d) + (d === 1 ? 4 : 0), my(v) - 8, `${v}`, 11, cC.ink, d === 1 ? 'start' : 'middle', '700'))
  })
  // the z limit line (its label lives at the LEFT end — the right end crowds
  // the df 8/df 10 value labels and the df 100 point)
  p.push(statCLine(x0, my(1.960), x1, my(1.960), cC.amber, 1.8, '5 4'))
  p.push(statCTxt(x0 + 4, my(1.960) - 7, 'the z limit: 1.960', 11, cC.amber, 'start', '700'))
  p.push(statCDot(x1 + 12, my(1.984), cC.amber, 4))
  p.push(statCTxt(x1 + 8, my(1.984) + 14, 'df 100', 11, cC.amber, 'start', '700'))
  p.push(statCTxt(x1 + 8, my(1.984) + 28, '1.984', 11, cC.amber, 'start', '700'))
  p.push(statCTxt(320, 244, 'df 1\u2019s 12.706 is the family\u2019s shock value; the curve collapses onto the normal limit as df grows', 11.5, cC.tealInk, 'middle'))
  return statCSvg(640, 260, 'The critical-value shrink curve: the two-tail 0.05 criticals from 12.706 at df 1 down to 2.228 at df 10, with the 1.984 point at df 100 and the 1.960 z-limit line', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — the twin registers: batch vs brewing                */
/* ------------------------------------------------------------------ */
const statCFig4 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 640, 260, cC.white, cC.white, 1.2, 0))
  p.push(statCTxt(320, 18, 'THE TWIN REGISTERS: ONE t BELOW ITS LINE, ONE ABOVE ITS LINE', 12, cC.tealInk, 'middle', '700'))
  // left panel: batch register (df 8, t 1.2286 vs critical 2.306)
  p.push(statCRect(20, 40, 290, 180, cC.panel2, cC.structure, 1.6, 4))
  p.push(statCTxt(165, 60, 'BATCH REGISTER (df = 8)', 11.5, cC.ink, 'middle', '700'))
  const bl = 150, br = 300, base = 190
  p.push(statCLine(40, base, bl + 120, base, cC.ink, 1.5))
  p.push(statCRect(bl, base - 60, 40, 60, cC.structure, cC.structure, 1.5, 3))
  p.push(statCTxt(bl + 20, base - 66, 't = 1.2286', 12, cC.ink, 'middle', '700'))
  p.push(statCLine(40, base - 112, bl + 120, base - 112, cC.red, 1.8, '5 4'))
  p.push(statCTxt(52, base - 118, 'critical 2.306', 11, cC.red, 'start', '700'))
  p.push(statCTxt(165, 214, 't sits BELOW the line: not significant', 11.5, cC.red, 'middle', '700'))
  // right panel: brewing register (df 3, t 6.957 vs critical 3.182)
  p.push(statCRect(330, 40, 290, 180, cC.panel, cC.amber, 1.6, 4))
  p.push(statCTxt(465, 60, 'BREWING REGISTER (df 3)', 11.5, cC.ink, 'middle', '700'))
  p.push(statCLine(350, base, 460 + 120, base, cC.ink, 1.5))
  p.push(statCRect(560, base - 150, 40, 150, cC.amber, cC.amber, 1.5, 3))
  p.push(statCTxt(580, base - 156, 't = 6.957', 12, cC.ink, 'middle', '700'))
  p.push(statCLine(350, base - 72, 470 + 110, base - 72, cC.red, 1.8, '5 4'))
  p.push(statCTxt(362, base - 78, 'critical 3.182', 11, cC.red, 'start', '700'))
  p.push(statCTxt(475, 214, 't sits ABOVE the line: significant', 11.5, cC.amber, 'middle', '700'))
  p.push(statCTxt(320, 244, 'sample size caps CERTIFICATION, not discovery: nine quiet batches vs four loud ones', 11.5, cC.tealInk, 'middle'))
  return statCSvg(640, 260, 'The twin-register contrast: the batch register\u2019s t of 1.2286 below its 2.306 critical line and the brewing register\u2019s t of 6.957 above its 3.182 line', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 1 — the batch register's denominator arithmetic     */
/* ------------------------------------------------------------------ */
const statCSol1 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 230, cC.white, cC.white, 1.2, 0))
  p.push(statCTxt(200, 18, 'THE BATCH REGISTER\u2019S t, STEP BY STEP', 12, cC.tealInk, 'middle', '700'))
  const rows = [
    { y: 62, a: 'mean x-bar = 10.1111', b: 'target mu0 = 10.0', note: 'the signal: +0.1111 above target' },
    { y: 104, a: 's² = 0.07361', b: 's = 0.2713', note: 'the noise: nine batches\u2019 own scatter' },
    { y: 146, a: 's / sqrt(n) = 0.2713 / 3', b: 'denominator = 0.0904', note: 'the standard error replaces sigma/sqrt(n)' },
    { y: 188, a: 't = 0.1111 / 0.0904', b: 't = 1.2286', note: 'the price: 1.2286 against 2.306' },
  ]
  rows.forEach((rw) => {
    p.push(statCRect(30, rw.y - 17, 340, 38, cC.panel2, cC.structure, 1.2, 3))
    p.push(statCTxt(42, rw.y + 2, rw.a, 11.5, cC.ink, 'start', '700'))
    p.push(statCTxt(205, rw.y + 2, rw.b, 11.5, cC.tealInk, 'start', '700'))
    p.push(statCTxt(42, rw.y + 16, rw.note, 10.5, cC.mid, 'start'))
  })
  p.push(statCTxt(200, 222, 'every denominator is a GUESS at sigma — the t family prices it', 11.5, cC.tealInk, 'middle'))
  return statCSvg(400, 230, 'The batch-register solution figure: four rows pricing the signal 0.1111, the noise s 0.2713, the denominator 0.0904 and the t statistic 1.2286', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 2 — the df = n-1 ladder                            */
/* ------------------------------------------------------------------ */
const statCSol2 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 640, 220, cC.white, cC.white, 1.2, 0))
  p.push(statCTxt(320, 18, 'DEGREES OF FREEDOM: ONE CONSTRAINT SPENT ESTIMATING mu', 12, cC.tealInk, 'middle', '700'))
  const rungs = [[4, 'n = 4', 'df 3', 'critical 3.182'], [9, 'n = 9', 'df 8', 'critical 2.306'], [10, 'n = 10', 'df 9', 'critical 2.262']]
  rungs.forEach(([n, nl, dl, cl], k) => {
    const x = 80 + k * 180
    p.push(statCRect(x - 60, 60, 120, 110, k === 0 ? cC.panel : cC.panel2, cC.structure, 1.4, 4))
    p.push(statCTxt(x, 84, `${nl}`, 12.5, cC.ink, 'middle', '700'))
    p.push(statCTxt(x, 106, `${dl}`, 12, cC.orange, 'middle', '700'))
    p.push(statCTxt(x, 128, 'critical', 10.5, cC.mid, 'middle'))
    p.push(statCTxt(x, 146, `${cl}`, 12, cC.tealInk, 'middle', '700'))
    if (k > 0) p.push(statCArrow(x - 120, 115, x - 70, 115, cC.amber, 1.8))
  })
  p.push(statCTxt(320, 200, 'df = n \u2212 1 at every rung: the s in the denominator costs one piece of freedom, and the criticals climb as df falls', 11.5, cC.tealInk, 'middle'))
  return statCSvg(640, 220, 'The degrees-of-freedom ladder: n = 4 giving df 3 with critical 3.182, n = 9 giving df 8 with 2.306, n = 10 giving df 9 with 2.262', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 3 — the two-tail picture at df 8                    */
/* ------------------------------------------------------------------ */
const statCSol3 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 230, cC.white, cC.white, 1.2, 0))
  p.push(statCTxt(200, 18, 'TWO TAILS AT df 8: WHY 2.306, NOT 1.960', 12, cC.tealInk, 'middle', '700'))
  const x0 = 40, x1 = 360, y0 = 175
  const mx = (t: number): number => x0 + ((t + 5) / 10) * (x1 - x0)
  p.push(statCLine(x0, y0, x1, y0, cC.ink, 1.6))
  for (let t = -4; t <= 4; t += 2) {
    p.push(statCLine(mx(t), y0, mx(t), y0 + 5, cC.ink, 1.2))
    p.push(statCTxt(mx(t), y0 + 19, `${t}`, 10.5, cC.mid, 'middle'))
  }
  // t curve at df 8
  const tPts: [number, number][] = []
  for (let k = -16; k <= 16; k++) {
    const t = (k / 16) * 5
    tPts.push([mx(t) - mx(0), Math.pow(1 + (t * t) / 8, -4.5)])
  }
  p.push(statCBell(mx(0), y0, 110, tPts, cC.tealInk))
  // both tails beyond ±2.306
  p.push(`<rect x="${rC(mx(2.306))}" y="60" width="${rC(x1 - mx(2.306))}" height="${rC(y0 - 60)}" fill="${cC.red}" fill-opacity="0.22"/>`)
  p.push(`<rect x="${rC(x0)}" y="60" width="${rC(mx(-2.306) - x0)}" height="${rC(y0 - 60)}" fill="${cC.red}" fill-opacity="0.22"/>`)
  p.push(statCLine(mx(2.306), y0, mx(2.306), 66, cC.red, 1.8, '5 4'))
  p.push(statCLine(mx(-2.306), y0, mx(-2.306), 66, cC.red, 1.8, '5 4'))
  p.push(statCTxt(mx(2.306) - 6, 60, '+2.306', 11, cC.red, 'end', '700'))
  p.push(statCTxt(mx(-2.306) + 6, 60, '\u22122.306', 11, cC.red, 'start', '700'))
  p.push(statCTxt(200, 78, 'the two shaded tails together hold 5% — the batch register\u2019s t = 1.2286 never enters them', 11, cC.tealInk, 'middle'))
  p.push(statCTxt(200, 216, 'the batch verdict is honest: 1.2286 < 2.306 — a small sample cannot certify a small effect', 11.5, cC.tealInk, 'middle'))
  return statCSvg(400, 230, 'The two-tail solution figure: the t density at df 8 with both tails beyond plus-minus 2.306 shaded, holding 5% in total', p.join(''))
}

/* ================================================================== */
/* the Lesson export — 5.3 "Student's t"                               */
/* ================================================================== */
export const lessonStatC: Lesson = {
  id: 'stat-students-t',
  number: '5.3',
  title: "Student's t",
  prerequisites: ['stat-the-sample-mean-as-a-random-variable', 'stat-the-central-limit-engine-applied'],
  concepts: [
    "Student's t distribution",
    'degrees of freedom',
    't statistic',
    'heavy tails',
    'critical value',
    'two-tail probability',
    'Cauchy limit',
    'pseudonym Student',
  ],
  objectives: [
    'Explain why replacing a known sigma with an estimated s changes the game: the denominator itself wobbles, and the t family prices that extra randomness.',
    'Compute the t statistic t = (x-bar − mu0)/(s/sqrt(n)) with df = n − 1 and read a two-tail 0.05 critical from the computed table.',
    'Price the heavy tails: P(T > 2) at df 1, 3 and 10 against the normal 0.0228, and say what heavier tails do to every verdict.',
    'Tell the Gosset register honestly: Guinness quality control, very small samples, the 1908 Biometrika paper, the brewery-safe pseudonym.',
    'Judge the twin registers correctly: a big effect survives a tiny sample (t = 6.957 at df 3), a small effect is certified by nothing small (t = 1.2286 at df 8) — and significance is not importance.',
  ],
  blocks: [
    /* ============================ section 1 ========================= */
    { kind: 'heading', text: 'The Small-Sample Wall' },
    { kind: 'para', text: 'Lesson 5.2\u2019s engine has a quiet assumption hiding in its denominator: sigma, the population\u2019s standard deviation, is KNOWN. In a dice census or a bolt line under long stable production, that is fair — the population has been measured to death. But a new pigment batch, a revised process, a clinical pilot: the population\u2019s sigma has never been measured, and the only estimate on hand is the sample\u2019s own s. Swap the denominator and the engine\u2019s geometry changes, because s is itself a random quantity — one sample prices it one way, the next sample prices it another. The z recipe pretended the denominator was a constant; it never was.' },
    { kind: 'para', text: 'The CLT\u2019s honest caveat makes the wall visible: the theorem licenses the SHAPE of x-bar\u2019s distribution at large n, and at large n the wobble of s is small — s concentrates near sigma, and the denominator\u2019s randomness is a second-order affair. At n = 9 it is not second-order at all: dividing by a quantity that itself swings wildly fattens the tails of the resulting distribution far beyond the normal\u2019s. The small-sample wall is exactly this: the normal price understates surprise precisely when the sample is too small to pin sigma down. Pretending otherwise makes small samples look MORE certain than big ones — the backwards verdict no exam will forgive.' },
    { kind: 'para', text: 'The historical problem that cracked the wall was not academic. At the Guinness brewery in Dublin around the turn of the twentieth century, quality control ran on very small samples — a handful of barrels, a few lots of hops — because that is what the business could afford to test. Waiting for n = 100 was not caution; it was unsellable beer. The brewery\u2019s problem was the wall itself: with n as small as 4 to 8, what distribution DOES the quantity (x-bar \u2212 mu0)/(s/sqrt(n)) follow? Answering that question correctly, for workers who needed a usable table rather than an asymptotic promise, is the next section\u2019s story.' },

    /* ============================ section 2 ========================= */
    { kind: 'heading', text: 'Gosset, 1908' },
    { kind: 'para', text: 'William Sealy Gosset was Guinness\u2019s in-house chemist-brewer — Oxford science degrees hired into industrial quality control, a genuinely new species of job at the time. Working the small-sample register of barrel and hop-lot testing, he derived the distribution of the standardised mean with s in the denominator and wrote it up in 1908: \u2018The Probable Error of the Mean\u2019, in the journal Biometrika. What the paper priced was precisely the wall: the probable error — the honest spread — of a sample mean when the spread must be ESTIMATED from the same small sample that produced the mean.' },
    { kind: 'para', text: 'The paper carries a stranger\u2019s name on it: \u2018Student\u2019. Guinness\u2019s management worried that publishing even the mathematics of quality control would hand competitors the brewery\u2019s working methods — trade secrets lived in procedures, and a paper describing how small samples were handled was uncomfortably close to describing what the brewery did all day. The compromise was a pseudonym, and it stuck so thoroughly that the distribution itself is still called Student\u2019s t more than a century later: the statistician\u2019s name vanished into the brewery\u2019s need for quiet, and the small-sample world got its engine.' },
    { kind: 'para', text: 'The register is worth carrying for two reasons beyond the anecdote\u2019s charm. First, the t distribution\u2019s rise from brewery practice to every small-sample inference in science is a genuine arc: clinical trials, pilot studies, A/B tests, assay validations — anywhere n is small and sigma is estimated, Gosset\u2019s derivation is the operating engine, and NEET-PG and USMLE-style small clinical samples price it constantly. Second, the story is a lesson in what EXAM mathematics is for: the t table was computed so a working brewer could look up a verdict, and that table-first craft — a number, a df row, a comparison — is exactly what this lesson\u2019s exercises run. JEE Main\u2019s statistics unit stays descriptive and does not price the t table; A-Level and IB statistics do. Named honestly, both ways.' },
    { kind: 'callout', tone: 'definition', title: 'The historical register, pinned', text: 'William Sealy Gosset; the Guinness brewery, Dublin; quality control on very small samples (n as small as 4 to 8); \u2018The Probable Error of the Mean\u2019, Biometrika, 1908; published under the pseudonym \u2018Student\u2019 at the brewery\u2019s trade-secret insistence; the t distribution\u2019s subsequent rise to universal small-sample duty. Every element here is cited history told in this book\u2019s own words — his prose is quoted nowhere.' },

    /* ============================ section 3 ========================= */
    { kind: 'heading', text: 'The t Statistic and Its Degrees of Freedom' },
    { kind: 'para', text: 'The statistic keeps the z recipe\u2019s shape and swaps the known denominator for the estimated one: t = (x-bar \u2212 mu0)/(s/sqrt(n)), where mu0 is the target being tested against and s is the sample\u2019s own standard deviation — the n\u22121-divisor version ch.3 derived. The distribution of this quantity, when the population is normal (or nearly so), is Student\u2019s t with **degrees of freedom df = n \u2212 1**. The one constraint spent is precise: estimating mu from the sample consumes one piece of the sample\u2019s freedom — the deviations must sum to zero around x-bar, so only n \u2212 1 of them can move independently, and s inherits exactly that many degrees of freedom.' },
    { kind: 'para', text: 'Work the chapter\u2019s first register end to end. Nine pigment batch strengths are tested against the 10.0 target: the values are 10.2, 9.8, 10.5, 9.9, 10.1, 10.3, 9.7, 10.4, 10.1. The mean is x-bar = 10.1111 (4 dp); the sample variance is s² = 0.07361 (5 dp), so s = 0.2713 (4 dp); the standard error is s/sqrt(9) = 0.2713/3 = 0.0904. The statistic: t = (10.1111 \u2212 10)/0.0904 = 1.2286 (4 dp), on df = 8. The two-tail 0.05 critical at df 8 is 2.306. The comparison: 1.2286 < 2.306 — **not significant**. Nine batches showing a +0.1111 drift cannot certify the drift is real; the sample\u2019s own scatter (s = 0.2713, three times the signal) is too loud for the sample\u2019s size to quiet.' },
    { kind: 'para', text: 'Read the verdict honestly, because it is the lesson\u2019s most reusable sentence: **a small sample cannot certify a small effect**. The t engine did not say \u2018no drift\u2019 — it said \u2018this register cannot DEMONSTRATE drift\u2019. Those are different claims, and exams price the difference: a not-significant result with a small n is an insufficiency of evidence, never evidence of absence. The figure below prices the denominator\u2019s craft step by step, and the two-tail picture at df 8 shows where 1.2286 sits relative to the shaded 5% — comfortably inside, which is the whole verdict.' },
    { kind: 'figure', svg: statCSol1(), caption: 'The batch register\u2019s t, priced step by step: the signal 0.1111, the noise s = 0.2713, the estimated denominator 0.0904, and the statistic t = 1.2286 that the df 8 critical 2.306 overshadows.' },
    { kind: 'para', text: 'Where exactly does the z engine overstate its certainty here? In the denominator\u2019s relative wobble. The standard error 0.0904 was built from s = 0.2713, an estimate formed from eight free deviations; a second sample of nine batches would deliver a different s — this register\u2019s neighbours might price s anywhere near 0.20 to 0.35 — and the z engine treats the resulting 0.074 to 0.117 spread of denominators as if it were one fixed number. The t family\u2019s heavy tails are precisely that spread, folded honestly into the distribution\u2019s shape: the statistic\u2019s own uncertainty about its scale. At n = 49 the same wobble shrinks to a few percent and the two engines nearly agree; at n = 9 it is the dominant uncertainty, and pretending otherwise is how small samples purchase false confidence.' },

    /* ============================ section 4 ========================= */
    { kind: 'heading', text: 'The Heavy Tails, Priced' },
    { kind: 'para', text: 'What does admitting the wobble of s do to the distribution\u2019s shape? It fattens the tails, and the fattening is measurable to four decimals. Ask every engine the same question: what is P(engine variable > 2)? The normal answers 0.0228 (lesson 5.2\u2019s constant). Student\u2019s t answers 0.0697 at df 3 — about three times the normal price — 0.0367 at df 10, still 1.6 times, and 0.1476 at df 1, where the t family\u2019s first member (the **Cauchy** distribution) prices a tail more than six times the normal\u2019s. The figure below lines the four prices up: the fewer degrees of freedom, the heavier the tail, the larger the surprise mass at any threshold.' },
    { kind: 'figure', svg: statCFig2(), caption: 'The tail-price ladder at the threshold 2.0: 0.1476 for the Cauchy limit at df 1, 0.0697 at df 3, 0.0367 at df 10, 0.0228 for the normal — the same question priced by four engines.' },
    { kind: 'para', text: 'Heavier tails mean **more conservative verdicts**: the critical values grow, so a t statistic must clear a higher bar to be called significant. The two-tail 0.05 table — computed for this book by numerically integrating the t density, closed forms at df 1 and 2 and numerical elsewhere, cross-checked against scipy to 3 dp — reads: df 1: 12.706; df 2: 4.303; df 3: 3.182; df 4: 2.776; df 5: 2.571; df 6: 2.447; df 7: 2.365; df 8: 2.306; df 9: 2.262; df 10: 2.228. The collapse from 12.706 to 2.228 across ten rows is the family learning sigma from the data: every extra degree of freedom shrinks the bar, and the figure below draws the shrink against the normal\u2019s limit line.' },
    { kind: 'figure', svg: statCFig3(), caption: 'The critical-value shrink curve: the two-tail 0.05 criticals from 12.706 at df 1 to 2.228 at df 10, the 1.984 point at df 100, and the 1.960 z-limit the family approaches.' },
    { kind: 'para', text: 'The limit row completes the family\u2019s story: at df 100 the critical is 1.984, at df 1000 it would print 1.962, and the floor is the normal\u2019s 1.960 — **t collapses onto z as df grows**, because an s estimated from a hundred observations has almost no wobble left to price. This is the arithmetic behind the n >= 30 folklore: large samples do not change the recipe, they drive the t family onto the normal row. The craft is to know which row you are on: small df earns heavy tails and tall bars; large df earns the z engine back. The df 1 row\u2019s enormity — 12.706, a bar no ordinary experiment clears — is the Cauchy limit\u2019s shock value, priced honestly in the exercises.' },
    { kind: 'table', caption: 'The two-tail 0.05 criticals, computed by integration and cross-checked against scipy to 3 dp: the family\u2019s whole ladder from the Cauchy shock row to the normal floor.', head: ['df', 'critical', 'df', 'critical'], rows: [
      ['1', '12.706', '6', '2.447'],
      ['2', '4.303', '7', '2.365'],
      ['3', '3.182', '8', '2.306'],
      ['4', '2.776', '9', '2.262'],
      ['5', '2.571', '10', '2.228'],
      ['100', '1.984', 'limit', '1.960'],
    ] },
    { kind: 'para', text: 'One member of the family deserves a warning label, because it breaks a rule the rest of the book obeys. The Cauchy limit at df 1 has NO finite variance — its tails decay so slowly that the integral defining sigma² diverges — which means lesson 5.2\u2019s first gate (finite sigma) is not merely unmet at df 1 but unmeetable: no sample size, however large, drags a Cauchy\u2019s mean onto the CLT\u2019s normal rails. The t family walks right up to that edge and stops: the family\u2019s second moment E[T²] = df/(df \u2212 2) still divides by zero at df 2, and only from df 3 upward are the moments the practitioner prices actually finite. The lesson is not that heavy tails are strange; it is that the family\u2019s own boundary rows price what happens when the averaging engine\u2019s hypothesis is starved.' },
    { kind: 'figure', svg: statCFig1(), caption: 'The heavy-tailed contest at df 3: the t density rides lower at the centre and higher in the tails than the normal, and its 0.05 critical sits at 3.182 where the normal\u2019s sits at 1.960.' },

    /* ============================ section 5 ========================= */
    { kind: 'heading', text: 'The Brewing Register: a Big Effect in a Tiny Sample' },
    { kind: 'para', text: 'The second register is Gosset\u2019s own world in miniature. Four brewing lots are tested against the 12.0 target: the values are 12.9, 13.5, 12.8, 13.2. The mean is 13.1; the deviations from it are 0.2, 0.4, \u22120.3, 0.1, whose squares sum to 0.3, and s² = 0.3/3 = **0.1 exactly** — so s = 0.3162 (4 dp). The standard error is s/sqrt(4) = 0.3162/2 = 0.1581, and the statistic is t = (13.1 \u2212 12)/0.1581 = 6.957 (3 dp), on df = 3. The two-tail 0.05 critical at df 3 is 3.182. The comparison: 6.957 > 3.182 — **significant**. A sample of FOUR certifies a full-unit effect, because the effect is enormous relative to the scatter: the signal 1.1 is eleven times the standard error.' },
    { kind: 'para', text: 'Set the twin registers side by side and the family\u2019s economics appear. The batch register: n = 9, signal 0.1111, noise s = 0.2713 — t = 1.2286, below its 2.306 line, not significant. The brewing register: n = 4, signal 1.1, noise s = 0.3162 — t = 6.957, above its 3.182 line, significant. The SMALLER sample won, because significance prices the ratio of signal to noise scaled by sample size, not the sample size alone. **Sample size caps certification, not discovery**: four loud lots demonstrate what nine quiet batches cannot. The figure below draws the two verdicts against their critical lines, and the exercises ask you to design the register where even df 3 cannot certify — the mirror image that completes the craft.' },
    { kind: 'figure', svg: statCFig4(), caption: 'The twin registers: the batch register\u2019s t = 1.2286 sits below its df 8 critical 2.306; the brewing register\u2019s t = 6.957 clears its df 3 critical 3.182 — the smaller sample certifies the bigger effect.' },
    { kind: 'para', text: 'The natural next question is the design one: how many batches WOULD certify the batch register\u2019s quiet drift? The arithmetic is a fixed-point, because the critical falls as n rises. With the same scatter s = 0.2713 and signal 0.1111, certification needs t = 0.1111/(0.2713/sqrt(n)) to clear the df n \u2212 1 critical; at n = 25 the statistic reaches 2.0475 and just misses the df 24 bar of 2.064, while at n = 26 it reaches 2.0881 and clears the df 25 bar of 2.060. **Twenty-six batches, not twenty-five** — the fixed-point arithmetic the process engineer actually runs. The same ladder, read backwards, is ch.6\u2019s sample-size determination: the margin\u2013confidence\u2013size tradeoff priced exactly, with the t family\u2019s own criticals.' },
    { kind: 'para', text: 'One caution closes the section, and it is the sentence ch.7 will spend a whole chapter earning: **significance is not importance**. The brewing register\u2019s t = 6.957 licenses \u2018the lots\u2019 mean differs from 12.0\u2019 — it does not license \u2018the difference matters\u2019; that judgment needs the effect\u2019s size against the process\u2019s tolerance, the cost of the drift, and the register\u2019s context, none of which live in the t statistic. Conversely the batch register\u2019s not-significant verdict does not certify the process is on target — it confesses the sample cannot tell. The t engine prices evidence, and evidence is not the same currency as consequence. What ch.6 will do is put INTERVALS on the unknowns this lesson standardised; what ch.7 will do is make the accept/reject decision craft explicit, with the honest-limits census this chapter keeps promising.' },

    /* ============================ section 6 ========================= */
    { kind: 'heading', text: 'Closing Calibration: When t Is the Engine' },
    { kind: 'para', text: 'The t engine\u2019s working conditions, stated for the bench: the sample is small; the population\u2019s sigma is unknown and estimated by s; the population is roughly symmetric (a normal population is the textbook case; moderate skew is tolerated in practice by the CLT\u2019s averaging); and the question is about the MEAN against a target. Under those conditions t = (x-bar \u2212 mu0)/(s/sqrt(n)) on df = n \u2212 1 is the honest statistic, and the two-tail table\u2019s row at your df is the honest bar. Outside them the engine\u2019s price degrades: for very skewed small samples no table row is honest, and the register needs either more data or a different statistic — a boundary the next chapter\u2019s confidence intervals will mark again.' },
    { kind: 'para', text: 'What the chapter spends next: 5.4 introduces the chi-square and F families — the tables the testing chapters will spend — and ch.6 runs the t engine backwards to build confidence intervals (the same df = n \u2212 1 arithmetic, priced as a margin instead of a verdict). The Gosset register\u2019s last word belongs here: the t distribution was not invented to make exams harder. It was computed because beer had to ship, because four barrels were what the plant could spare, and because pretending a denominator is known when it is not ships bad beer and worse science. The table\u2019s every row is a price on honesty.' },
    { kind: 'para', text: 'One family member is named forward so the exercises\u2019 vocabulary is complete: the TWO-SAMPLE t, which ch.7 spends when two registers must be compared against each other rather than one register against a target. Its craft is the same lesson at a new address — each sample\u2019s estimated denominator contributes its own wobble, the degrees of freedom pool accordingly, and the family\u2019s heavy tails keep charging for every degree of freedom the pooling cannot borrow. Nothing in this lesson\u2019s arithmetic changes; only the numerator\u2019s question moves from \u2018differs from a target\u2019 to \u2018do two targets differ from each other\u2019, and the table rows this chapter computed serve both.' },
    { kind: 'terms', title: 'Terms this lesson pinned', items: [
      { term: "Student's t distribution", def: 'the distribution of (x-bar \u2212 mu0)/(s/sqrt(n)) when sigma is estimated from the sample; derived by Gosset at Guinness, published 1908 under the pseudonym Student.' },
      { term: 'degrees of freedom', def: 'df = n \u2212 1 for the single-sample t: one constraint spent estimating mu, leaving n \u2212 1 free deviations for s.' },
      { term: 't statistic', def: 't = (x-bar \u2212 mu0)/(s/sqrt(n)) — the z recipe\u2019s shape with the estimated denominator the family prices.' },
      { term: 'heavy tails', def: 'the fattened tails of the t family versus the normal; fewer df, heavier tails — more surprise mass at every threshold.' },
      { term: 'critical value', def: 'the bar a statistic must clear for a stated tail budget; the two-tail 0.05 row runs 12.706 at df 1 down to 2.228 at df 10.' },
      { term: 'two-tail probability', def: 'the price of deviations in EITHER direction; 5% total means 2.5% per tail at the printed critical.' },
      { term: 'Cauchy limit', def: 'the t family\u2019s df 1 member, with density 1/(pi(1 + t²)) and tail 0.1476 at the threshold 2.0 — the family\u2019s heaviest tail.' },
      { term: "pseudonym 'Student'", def: 'the brewery-safe pen name on the 1908 Biometrika paper; the name the distribution still carries.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Where the exams price this lesson', text: 'NEET-PG and USMLE-style small clinical samples price the t engine constantly (a mean against a target, df = n \u2212 1, a table read). A-Level and IB statistics require reading t tables and two-tail criticals; the Gosset register is a favourite context question. JEE Main\u2019s statistics unit stays descriptive and does not price the t table — named honestly. The twin-register contrast (a big effect certified at df 3, a small one not certified at df 8) is the discriminating question every such paper sets.' },

    /* ============================ exercises ========================= */
    { kind: 'exercises', title: 'Exercises 5.3', sets: [
      { level: 'L1', questions: [
        { q: 'Say in one sentence why the t distribution exists at all — what the z engine cannot price.',
          solution: [
            'Sol. The z engine\u2019s denominator sigma is treated as known; when sigma must be ESTIMATED by the sample\u2019s own s, the denominator itself wobbles, and the z price understates surprise.',
            'Now, the t distribution is the honest price of that wobble: the same standardised mean, with the extra randomness of s folded into heavier tails and larger criticals.',
            'So, the t exists to price the small-sample regime where the estimate\u2019s uncertainty is first-order — at large n the wobble vanishes and t collapses onto z.',
            'Hence the one sentence: t is the z engine\u2019s honesty surcharge for estimating sigma, priced by degrees of freedom.',
          ],
          answer: 't prices the wobble of the estimated denominator s that the z engine pretends is a known constant.' },
        { q: 'What exactly does the single degree of freedom get spent on when a sample of size n is reduced to df = n − 1?',
          solution: [
            'Sol. The constraint is the mean: the n deviations x_i − x-bar must sum to exactly zero by construction of x-bar.',
            'Now, that identity means any n \u2212 1 of the deviations determine the last one — only n \u2212 1 of them can vary freely.',
            'So, s, which is built entirely from those deviations, carries exactly n \u2212 1 degrees of freedom — one piece of the sample\u2019s freedom was spent buying the estimate of mu.',
            'Hence df = n \u2212 1 is not a ritual subtraction: it is the bookkeeping of the constraint the estimation imposes.',
          ],
          answer: 'The deviations must sum to zero around x-bar, so only n − 1 vary freely — the one spent constraint buys the estimate of mu.' },
      ] },
      { level: 'L2', questions: [
        { q: 'For the batch register (s² = 0.07361, n = 9), compute s, the standard error, and the t statistic against the 10.0 target with x-bar = 10.1111.',
          solution: [
            'Sol. The spread: s = sqrt(0.07361) = 0.2713 (4 dp).',
            'Now, the denominator: s/sqrt(n) = 0.2713/3 = 0.0904 — the estimated standard error replacing sigma/sqrt(n).',
            'So, the statistic: t = (10.1111 \u2212 10)/0.0904 = 0.1111/0.0904 = 1.2286 (4 dp).',
            'Hence t = 1.2286 on df = 8 — the number the df 8 critical will judge in the next part.',
          ],
          figures: [{ svg: statCSol1(), caption: 'The batch register\u2019s arithmetic priced step by step: s 0.2713 from s² 0.07361, the denominator 0.0904, and the statistic t = 1.2286.' }],
          answer: 's = 0.2713; standard error 0.0904; t = 1.2286 on df 8.' },
        { q: 'State the batch register\u2019s verdict against the df 8 two-tail 0.05 critical, and read the verdict honestly — what it does and does not claim.',
          solution: [
            'Sol. The comparison: t = 1.2286 vs critical 2.306 — the statistic sits inside the non-shaded middle, 1.2286 < 2.306.',
            'Now, the verdict: NOT significant at the two-tail 0.05 level.',
            'So, what it does claim: this register — nine batches, scatter s = 0.2713 — cannot DEMONSTRATE the +0.1111 drift.',
            'Check, what it does NOT claim: that there is no drift, or that the process is on target — absence of evidence is not evidence of absence at n = 9.',
            'Hence the honest sentence: a small sample cannot certify a small effect.',
          ],
          answer: '1.2286 < 2.306: not significant — the register cannot demonstrate the drift; it does not certify the process is on target.' },
        { q: 'Verify from the four deviations that the brewing register\u2019s sample variance is s² = 0.1 exactly (values 12.9, 13.5, 12.8, 13.2 against their mean 13.1).',
          solution: [
            'Sol. The deviations from 13.1: 12.9 \u2212 13.1 = \u22120.2; 13.5 \u2212 13.1 = 0.4; 12.8 \u2212 13.1 = \u22120.3; 13.2 \u2212 13.1 = 0.1.',
            'Now, the squares: 0.04, 0.16, 0.09, 0.01 — summing to 0.30.',
            'So, the n \u2212 1 divisor: s² = 0.30/3 = 0.1 exactly, and s = sqrt(0.1) = 0.3162 (4 dp).',
            'Hence the register\u2019s scatter is pinned: a standard deviation of 0.3162 around 13.1, one third the size of the signal 1.1 it must be judged against.',
          ],
          answer: 'Deviations ±0.2, 0.4, ±0.3, 0.1 square-sum to 0.30; s² = 0.30/3 = 0.1 exactly; s = 0.3162.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Read the two-tail 0.05 criticals at df 3 and df 8 from the computed table, and use them to re-state both registers\u2019 bars.',
          solution: [
            'Sol. The table rows: df 3 prints 3.182; df 8 prints 2.306.',
            'Now, the bars: the brewing register (df 3) must clear 3.182; the batch register (df 8) must clear 2.306.',
            'So, the SMALLER sample faces the TALLER bar — 3.182 vs 2.306 — because fewer degrees of freedom mean a less certain s and heavier tails to price.',
            'Hence the bars encode the estimation\u2019s cost: every df lost raises the critical the family demands.',
          ],
          figures: [{ svg: statCSol2(), caption: 'The degrees-of-freedom ladder: n = 4 earns df 3 and the 3.182 bar; n = 9 earns df 8 and the 2.306 bar; n = 10 earns df 9 and the 2.262 bar.' }],
          answer: 'df 3: 3.182; df 8: 2.306 — the smaller sample\u2019s bar is taller because its s is less certain.' },
        { q: 'Explain why the df 1 critical (12.706) is enormous, in terms of what one degree of freedom can and cannot know about sigma.',
          solution: [
            'Sol. At df 1 the estimate of sigma rests on a single free deviation — the least informed estimate of spread a sample can produce.',
            'Now, an s built from one deviation can be almost anything: tiny samples of a wide population will routinely understate the spread, and the t family must price that overshoot risk.',
            'So, the 0.05 tail budget is pushed absurdly far out — 12.706 — because the family refuses to let a one-deviation estimate buy a normal-like verdict.',
            'Hence the row\u2019s size is not a curiosity: it is the price of knowing almost nothing about sigma with confidence.',
          ],
          answer: 'One free deviation cannot pin sigma; the 12.706 bar is the family refusing to let that estimate claim normal-like certainty.' },
        { q: 'The df 100 critical is 1.984. State where the family is heading and what that limit means for the n >= 30 folklore.',
          solution: [
            'Sol. The heading: the normal\u2019s 1.960 — the df 100 row sits at 1.984, a df 1000 row would print 1.962, and the floor is 1.960.',
            'Now, the meaning: t collapses onto z as df grows, because an s estimated from many degrees of freedom has almost no wobble left to price.',
            'So, the folklore\u2019s arithmetic: large n does not change the recipe — it drives the t table onto the normal row the z engine already owns.',
            'Hence \u2018use z at large n\u2019 is not a different law; it is the t table\u2019s last row read aloud.',
          ],
          answer: 'The family collapses onto z: df 100 gives 1.984, the limit is 1.960 — the folklore is the t table\u2019s limit row, not a separate rule.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compare P(T > 2) at df 3 with the normal P(Z > 2), then with the Cauchy df 1 price; state each ratio to one decimal.',
          solution: [
            'Sol. The three prices: 0.0697 at df 3, 0.0228 for the normal, 0.1476 at df 1.',
            'Now, the ratios: 0.0697/0.0228 = 3.1 — about 3x; 0.1476/0.0228 = 6.5 — about 6.4x.',
            'So, the same threshold 2.0 buys three different surprise masses: the heavier the tail, the likelier the exceedance.',
            'Hence ignoring the family and reading z at small df understates the tail by a factor of 3 to 6 — the direction of the error is always over-confidence.',
          ],
          figures: [{ svg: statCFig2(), caption: 'The four prices of P(engine > 2): 0.1476 (Cauchy), 0.0697 (df 3), 0.0367 (df 10), 0.0228 (normal) — the lesson\u2019s tail-price ladder.' }],
          answer: 'df 3: 0.0697 (~3x normal 0.0228); df 1: 0.1476 (~6.4x) — z at small df always overstates certainty.' },
        { q: 'Why do heavier tails make tests more conservative? Answer with the critical-value table\u2019s movement, not with adjectives.',
          solution: [
            'Sol. A conservative test calls significant LESS often: its bar is higher, its rejection region smaller.',
            'Now, the table\u2019s movement: as df falls the two-tail 0.05 critical rises — 2.228 at df 10, 2.776 at df 4, 3.182 at df 3, 12.706 at df 1 — each step is the family charging for a noisier s.',
            'So, a statistic that would clear the normal\u2019s 1.960 may fail the df 3 bar of 3.182: the same data earns a more cautious verdict.',
            'Hence heavier tails are not decoration — they are the mechanism by which the family withholds significance until the evidence survives the estimation\u2019s cost.',
          ],
          answer: 'Heavier tails raise the criticals (2.228 at df 10 up to 12.706 at df 1), shrinking rejection regions — conservatism by arithmetic, not adjectives.' },
        { q: 'A pilot study of n = 5 measures a mean of 2.4 units above target with s = 3.0. Compute t, name the df, and say what the df 4 critical 2.776 decides.',
          solution: [
            'Sol. The denominator: s/sqrt(n) = 3.0/sqrt(5) = 3.0/2.2361 = 1.3416.',
            'Now, the statistic: t = 2.4/1.3416 = 1.7890 (4 dp), on df = n \u2212 1 = 4.',
            'So, the comparison: 1.7890 < 2.776 — not significant at the two-tail 0.05 level.',
            'Hence the pilot\u2019s honest verdict: a 2.4-unit signal against s = 3.0 noise at n = 5 cannot certify itself — the register needs more data or a louder effect, exactly the batch register\u2019s lesson at a new address.',
          ],
          answer: 't = 1.7890 on df 4; 1.7890 < 2.776 — not significant; the pilot cannot certify a 2.4-unit signal against s = 3.0.' },
      ] },
      { level: 'L5', questions: [
        { q: 'State the brewing register\u2019s full verdict (t = 6.957, df 3, critical 3.182) — what it licenses, and what it explicitly does NOT.',
          solution: [
            'Sol. The comparison: 6.957 > 3.182 — the statistic clears the df 3 bar; the verdict is significant at two-tail 0.05.',
            'Now, what it licenses: the four lots\u2019 mean genuinely differs from the 12.0 target — a full-unit effect surviving a tiny sample, because signal 1.1 towers over noise s = 0.3162.',
            'So, what it does NOT license: that the difference is IMPORTANT (that needs the process\u2019s tolerance and the drift\u2019s cost, not the t statistic), and it does not license any claim about future lots beyond the evidence\u2019s strength.',
            'Hence the twin sentence with 5.2\u2019s register: significance prices evidence, not consequence — significance is not importance.',
          ],
          answer: '6.957 > 3.182: significant — the effect is real; the verdict prices evidence, not importance or consequence.' },
        { q: 'Design a register where n = 4 CANNOT certify: pick a target-crossing whose signal-to-noise ratio fails at df 3, and show the arithmetic that convicts it.',
          solution: [
            'Sol. Mirror the brewing register\u2019s shape: n = 4 lots against a target, mean x-bar = 12.4 (signal 0.4 above 12.0), with the same scatter s = 0.3162.',
            'Now, the arithmetic: standard error 0.3162/2 = 0.1581; t = 0.4/0.1581 = 2.5302 (4 dp).',
            'So, the comparison at df 3: 2.5302 < 3.182 — NOT significant, even though the signal (0.4) exceeds the scatter\u2019s size.',
            'Check, the mirror\u2019s lesson: the brewing register certified because its signal was 1.1 (t = 6.957); a 0.4 signal at identical noise earns only 2.5302, and the df 3 bar refuses it.',
            'Hence the design principle: at tiny n only LOUD signals certify — quiet drift needs degrees of freedom, not courage.',
          ],
          answer: 'Signal 0.4 with s = 0.3162 at n = 4 gives t = 2.5302 < 3.182 — not significant; tiny samples certify only loud signals.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the Cauchy limit: the t density at df 1 is proportional to 1/(1 + t²); integrate to price P(T > 2) and verify the pinned 0.1476.',
          solution: [
            'Sol. The df 1 density: the t family\u2019s general shape (1 + t²/df)^{−(df+1)/2} specialises at df 1 to (1 + t²)^{−1} — the Cauchy density, up to the constant pi.',
            'Now, the tail integral: P(T > 2) = (1/pi) ∫ from 2 to infinity of dt/(1 + t²) = (1/pi) × [arctan t] from 2 to infinity = (1/pi)(pi/2 − arctan 2).',
            'So, the price: 0.5 − arctan(2)/pi = 0.5 − 1.10715/3.14159 = 0.5 − 0.35242 = 0.1476 (4 dp) — the pinned register, by hand.',
            'Hence the df 1 row\u2019s shock value is provable in one line of calculus: no table lookup was needed, only the family\u2019s shape and the arctan integral.',
          ],
          answer: 'P(T > 2) = 0.5 − arctan(2)/pi = 0.1476 — the Cauchy tail, derived from the df 1 density 1/(pi(1 + t²)).' },
        { q: 'Essay: why did a BREWERY produce the right mathematics for the small-sample problem? Argue from the register, not from folklore.',
          solution: [
            'Sol. The register first: Guinness\u2019s quality control ran on samples of 4 to 8 barrels and hop lots, because the business could not afford larger tests — the small sample was the POINT of the work, not an approximation to be tolerated.',
            'Now, the mathematics followed the need: the quantity that mattered (the mean against a target, with s in the denominator) had a distribution that only a small-sample theory could price, and Gosset computed it — the probable error of the mean when sigma is estimated.',
            'So, the brewery context supplied what a lecture hall could not: an industrial regime where n = 4 was routine, a tolerance for tables over proofs, and a management that (via the pseudonym) let the mathematics ship without the trade secrets.',
            'Check, the counterfactual: an asymptotic theory of large samples was already at hand in the universities; what was missing was the small-n row, and only a small-n industry needed it enough to compute it.',
            'Hence the essay\u2019s claim: the t distribution is industrial mathematics — the right answer produced by the right constraint — and every small-sample science since has been drinking from that barrel.',
          ],
          answer: 'The brewery needed small-n verdicts daily, so pricing the estimated denominator was the business problem itself — the t table is industrial mathematics, not academic decoration.' },
      ] },
    ] },

    /* ============================ quiz ============================== */
    { kind: 'quiz', title: "Check yourself — Student's t", items: [
      { q: 'The denominator of the t statistic differs from the z recipe\u2019s denominator because…',
        options: [
          'the sample mean x-bar is replaced by the sample median',
          'the degrees of freedom shrink the numerator',
          'the population mean mu0 is unknown and estimated from the sample',
          'the t statistic uses variance where z used standard deviation',
          'sigma is unknown and replaced by the sample\u2019s own estimate s, which itself wobbles',
        ],
        answer: 4,
        explain: 'Option 5 is the swap the whole lesson priced: s/sqrt(n) replaces sigma/sqrt(n), and s\u2019s own randomness is what the heavy tails pay for. Option 1 invents a median swap that no t recipe makes; option 2 misidentifies where the freedom goes — df prices the denominator, it does not shrink the numerator; option 3 misidentifies the unknown, since mu0 is the stated TARGET the numerator is built against; option 4 confuses variance with standard deviation, which the statistic never does.' },
      { q: 'A single-sample register with n = 10 carries how many degrees of freedom, and why?',
        options: [
          'df = 9 — one constraint is spent estimating the mean x-bar',
          'df = 10 — every observation contributes freely',
          'df = 8 — two constraints, for the mean and the variance',
          'df = 11 — the estimate adds one back',
          'df depends on the population\u2019s skew, not on n',
        ],
        answer: 0,
        explain: 'Option 1 is the bookkeeping: the n deviations must sum to zero around x-bar, so n \u2212 1 = 9 vary freely. Option 2 ignores the constraint the estimation imposes; option 3 double-counts — the variance is COMPUTED from the same n \u2212 1 free deviations, it spends no second constraint; option 4 runs the ledger backwards; option 5 confuses the distribution\u2019s df (a property of the statistic) with the population\u2019s shape.' },
      { q: 'Other things equal, what do heavier tails do to a test\u2019s two-tail 0.05 critical value?',
        options: [
          'they leave it unchanged — tails only affect probabilities beyond 3',
          'they lower it — heavier tails make significance easier to reach',
          'they make it depend on the sample\u2019s skew rather than df',
          'they remove the critical value entirely, leaving a p-value craft',
          'they raise it — the bar grows from 1.960 toward 3.182 at df 3 and 12.706 at df 1',
        ],
        answer: 4,
        explain: 'Option 5 is the table\u2019s movement: heavier tails push the 5% budget outward, so the bar rises as df falls — 2.228 at df 10, 2.776 at df 4, 3.182 at df 3, 12.706 at df 1. Option 1 underestimates the tails\u2019 reach; option 2 reverses the arithmetic — heavier tails make significance HARDER to reach at small df; option 3 confuses the df parameter with the population\u2019s shape; option 4 abolishes the machinery the lesson\u2019s registers actually used.' },
      { q: 'As degrees of freedom grow without bound, the t family…',
        options: [
          'diverges — the criticals grow without limit',
          'becomes the Cauchy distribution',
          'approaches a uniform distribution on the target\u2019s range',
          'collapses onto the standard normal, whose two-tail 0.05 critical is 1.960',
          'stays at 2.306 forever',
        ],
        answer: 3,
        explain: 'Option 4 is the limit row: df 100 prints 1.984, df 1000 would print 1.962, and the floor is the normal\u2019s 1.960 — an s estimated from many degrees of freedom has no wobble left to price. Option 1 reverses the family\u2019s movement (the criticals SHRINK with df); option 2 is the family\u2019s df 1 member, its starting point not its limit; option 3 invents a limit no distribution law supplies; option 5 freezes the family at its df 8 row.' },
      { q: 'The batch register (n = 9, t = 1.2286, critical 2.306) versus the brewing register (n = 4, t = 6.957, critical 3.182): the honest paired reading is…',
        options: [
          'the batch register is significant because n = 9 exceeds n = 4',
          'neither register can ever be judged at such small samples',
          'the brewing register\u2019s verdict is invalid because Gosset\u2019s table starts at df 5',
          'both registers say exactly the same thing about their populations',
          'the brewing register certifies a big effect at df 3 while the batch register cannot certify a small one at df 8 — sample size caps certification, not discovery',
        ],
        answer: 4,
        explain: 'Option 5 is the twin registers\u2019 whole lesson: significance prices the signal-to-noise ratio scaled by df, not n alone — four loud lots certify what nine quiet batches cannot, and 6.957 > 3.182 while 1.2286 < 2.306. Option 1 worships sample size over signal size; option 2 denies the family\u2019s entire purpose; option 3 is historically false — the 1908 table priced the smallest registers first, and this book\u2019s computed table prints df 1 through 10; option 4 erases the signal-to-noise difference that produced opposite verdicts.' },
    ] },
  ],
}

/* ==================================================================
 * seat D — lesson 5.4 'Chi-Square and F Introduced'
 * Statistics ch.5 'Probability Meets Data: Sampling Distributions'
 * (EXAM-GAP LANE RUN 42 whole-chapter swarm; spec register
 * docs/research/stat-ch05-wip/spec-stat504.md — seat D flies this
 * file alone, disjoint helpers from seats A/B/C).
 *
 * Every arithmetic fact below is pinned in
 * docs/research/stat-ch05-wip/pin_check_stat5.py (171/171 GREEN; the
 * chi-square and F criticals were COMPUTED by numeric integration of
 * the densities and cross-checked against scipy to 3 dp): the
 * chi-square construction laws (Z² ~ chi-square(1); sum of k squares
 * → mean k, variance 2k), the df 1..10 upper-0.05 table (3.841 …
 * 18.307), the dice teaser (counts 16/18/22/21/15/18, n = 110,
 * expected 18.3333, statistic 2.0364, df 5 critical 11.070), the F
 * identity (F(1,5) = 6.608 = 2.571² to 3 dp), the F cells (3.326,
 * 4.735, 3.972), the variance-ratio register (14.0/4.2 = 3.3333 vs
 * 3.972 — not significant, borderline) and E[F] = d2/(d2−2) at d2 =
 * 5, 8, 10 (1.6667, 1.3333, 1.25). Quiz key D: [1, 1, 3, 0, 4].
 * Ground: OpenStax Introductory Statistics (the sampling-distribution
 * and CLT chapters — CC BY, the standard open register this teaching
 * line follows; cited as ground, reproduced nowhere). The dice
 * teaser is a TEASER: the full testing craft is honestly named as
 * ch. 7's throughout. STUDY-NEVER-REPRODUCE: every sentence, figure,
 * Illustration, exercise and quiz item below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the vivid figure palette — warm hues only)   */
/* ------------------------------------------------------------------ */
const cD = {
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
const fD = 'ui-sans-serif, system-ui, sans-serif'
const rD = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* seat D SVG helpers (plain text only — no TeX, no ^, minus U+2212)   */
/* ------------------------------------------------------------------ */
const statDTxt = (
  x: number, y: number, s: string, size = 12, fill = cD.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="${cD.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rD(x)}" y="${rD(y)}" font-family="${fD}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const statDLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cD.ink, w = 2, dash = '',
): string =>
  `<line x1="${rD(x1)}" y1="${rD(y1)}" x2="${rD(x2)}" y2="${rD(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statDDot = (x: number, y: number, color = cD.orange, r = 4): string =>
  `<circle cx="${rD(x)}" cy="${rD(y)}" r="${r}" fill="${color}"/>`

const statDRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${rD(x)}" y="${rD(y)}" width="${rD(w)}" height="${rD(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const statDArrow = (x1: number, y1: number, x2: number, y2: number, color = cD.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return statDLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rD(x2)},${rD(y2)} ${rD(bx + px * 4)},${rD(by + py * 4)} ${rD(bx - px * 4)},${rD(by - py * 4)}" fill="${color}"/>`
}

const statDSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figure 1 — chi-square densities at df 1, 3, 5, 10              */
/* ------------------------------------------------------------------ */
const statDFig1 = (): string => {
  const p: string[] = []
  p.push(statDRect(0, 0, 400, 264, cD.white, cD.white, 1.2, 0))
  p.push(statDTxt(200, 18, 'THE CHI-SQUARE FAMILY: FOUR DENSITIES, ONE 0.05 LINE', 12, cD.tealInk, 'middle', '700'))
  // gridlines at density 0.1, 0.2, 0.3 (y = 210 − v×600)
  const grid: Array<[string, number]> = [['0.1', 150], ['0.2', 90], ['0.3', 30]]
  grid.forEach(([lab, gy]) => {
    p.push(statDLine(44, gy, 384, gy, cD.faint, 1.2, '2 4'))
    p.push(statDTxt(40, gy + 4, lab, 11, cD.mid, 'end'))
  })
  // legend, stacked top-right where no curve reaches
  const legend: Array<[string, string]> = [
    ['df 1', cD.red], ['df 3', cD.teal], ['df 5', cD.orange], ['df 10', cD.structure],
  ]
  legend.forEach(([lab, col], k) => {
    const ly = 44 + k * 14
    p.push(statDLine(300, ly, 320, ly, col, 2.4))
    p.push(statDTxt(324, ly + 4, lab, 11, col, 'start', '700'))
  })
  // df 1 spikes at zero (clipped at the panel top)
  p.push(statDTxt(86, 44, 'df 1 spikes at zero', 11, cD.red, 'start', '700'))
  // df 1 density (starts where it leaves the clipped top)
  p.push(`<polyline points="67.3,30 69.5,46.4 78,99.6 86.5,133.1 95,155.4 109.3,178.3 129,194.4 146,201.4 180,207.3 214,209.1 248,209.7" fill="none" stroke="${cD.red}" stroke-width="2.2"/>`)
  // df 3 density
  p.push(`<polyline points="48.3,104.4 52.5,78.1 61,64.8 69.5,71.4 78,85.4 86.5,101.6 95,117.5 112,145.2 129,166.1 146,180.8 163,190.9 176.9,196.5 197,202 214,204.9 248,207.9" fill="none" stroke="${cD.teal}" stroke-width="2.2"/>`)
  // df 5 density
  p.push(`<polyline points="48.3,201.2 52.5,188 61,161.6 69.5,140.7 78,127 86.5,119.6 95,117.5 112,123.6 129,136.8 146,151.6 163,165.4 180,177 197,186.1 214,193 231,198.1 248,201.8 282,206.2 316,208.3" fill="none" stroke="${cD.orange}" stroke-width="2.2"/>`)
  // df 10 density
  p.push(`<polyline points="61,209.5 78,205.4 95,195.9 112,182.9 129,169.9 146,159.6 163,153.4 180,151.4 197,153 214,157.4 231,163.2 248,169.8 265,176.4 282,182.6 299,188.1 316,192.8 333,196.7 350,199.9 367,202.4 384,204.3" fill="none" stroke="${cD.structure}" stroke-width="2.2"/>`)
  // peak annotations
  p.push(statDLine(61, 64.8, 77, 64, cD.teal, 1.2, '3 3'))
  p.push(statDTxt(80, 68, 'peak at 1', 11, cD.teal, 'start', '700'))
  p.push(statDTxt(180, 143, 'peak at 8', 11, cD.structure, 'middle', '700'))
  // axes
  p.push(statDArrow(44, 210, 388, 210, cD.ink, 2))
  p.push(statDArrow(44, 210, 44, 28, cD.ink, 2))
  p.push(statDTxt(50, 30, 'density f(x)', 11, cD.ink, 'start', '700'))
  // the four pinned upper-0.05 criticals as ticks
  const crits: Array<[number, string, string]> = [
    [109.3, '3.841', 'df 1'], [176.9, '7.815', 'df 3'], [232.2, '11.070', 'df 5'], [355.2, '18.307', 'df 10'],
  ]
  crits.forEach(([px, val, tag]) => {
    p.push(statDLine(px, 206, px, 214, cD.amber, 2))
    p.push(statDTxt(px, 226, val, 11, cD.amber, 'middle', '700'))
    p.push(statDTxt(px, 238, tag, 11, cD.ink, 'middle'))
  })
  p.push(statDTxt(216, 254, 'tails march right: 3.841, 7.815, 11.070, 18.307 at the 0.05 level', 11, cD.amber, 'middle', 'normal', 'italic'))
  return statDSvg(400, 264, 'The chi-square densities at df 1, 3, 5 and 10 overlaid on one axis: the df 1 curve spikes at zero and decays fastest, the df 3 peak sits at 1, the df 5 peak near 3 and the df 10 peak at 8, and the upper-tail 0.05 criticals 3.841, 7.815, 11.070 and 18.307 are marked as amber ticks marching right', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the chi-square table growth curve (df 1..10)        */
/* ------------------------------------------------------------------ */
const statDFig2 = (): string => {
  const p: string[] = []
  p.push(statDRect(0, 0, 400, 264, cD.white, cD.white, 1.2, 0))
  p.push(statDTxt(200, 18, 'THE CHI-SQUARE TABLE GROWS WITH df', 12, cD.tealInk, 'middle', '700'))
  // gridlines at 5, 10, 15, 20 (y = 210 − v×8.5)
  const grid: Array<[string, number]> = [['5', 167.5], ['10', 125], ['15', 82.5], ['20', 40]]
  grid.forEach(([lab, gy]) => {
    p.push(statDLine(48, gy, 384, gy, cD.faint, 1.2, '2 4'))
    p.push(statDTxt(38, gy + 4, lab, 11, cD.mid, 'end'))
  })
  // the ten pinned criticals: x = 52 + (k−1)×36.4, y = 210 − v×8.5
  const pts: Array<[number, number, string]> = [
    [52, 177.3, '3.841'], [88.4, 159.1, '5.991'], [124.8, 143.6, '7.815'], [161.2, 129.4, '9.488'],
    [197.6, 115.9, '11.070'], [234, 103, '12.592'], [270.4, 90.4, '14.067'], [306.8, 78.2, '15.507'],
    [343.2, 66.2, '16.919'], [379.6, 54.4, '18.307'],
  ]
  const poly = pts.map(([x, y]) => `${rD(x)},${rD(y)}`).join(' ')
  p.push(`<polyline points="${poly}" fill="none" stroke="${cD.orange}" stroke-width="2.4"/>`)
  pts.forEach(([x, y, val], k) => {
    p.push(statDDot(x, y, cD.orange, 4))
    // odd k below-right of the point, even k above it — clear of the rising line
    if (k % 2 === 0) p.push(statDTxt(x + 14, y + 14, val, 11, cD.ink, 'middle', '700'))
    else p.push(statDTxt(k === 9 ? x - 4 : x, y - 10, val, 11, cD.ink, 'middle', '700'))
    p.push(statDTxt(x, 227, `${k + 1}`, 11, cD.ink, 'middle', '700'))
  })
  // axes
  p.push(statDArrow(48, 210, 388, 210, cD.ink, 2))
  p.push(statDArrow(48, 210, 48, 34, cD.ink, 2))
  p.push(statDTxt(54, 38, 'critical', 11, cD.ink, 'start', '700'))
  p.push(statDTxt(216, 242, 'degrees of freedom (df)', 11.5, cD.ink, 'middle'))
  p.push(statDTxt(216, 257, 'monotone rise 3.841 → 18.307 — each square pushes the tail out', 11, cD.amber, 'middle', 'normal', 'italic'))
  return statDSvg(400, 264, 'The chi-square upper-tail 0.05 criticals plotted against df from 1 to 10: the ten labeled points rise monotonically from 3.841 through 5.991, 7.815, 9.488, 11.070, 12.592, 14.067, 15.507 and 16.919 to 18.307', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the dice teaser: observed vs expected counts        */
/* ------------------------------------------------------------------ */
const statDFig3 = (): string => {
  const p: string[] = []
  p.push(statDRect(0, 0, 400, 264, cD.white, cD.white, 1.2, 0))
  p.push(statDTxt(200, 18, 'THE DICE TEASER: OBSERVED VS EXPECTED', 12, cD.tealInk, 'middle', '700'))
  // gridlines at 5, 10, 15, 20 (y = 200 − v×6.6667)
  const grid: Array<[string, number]> = [['5', 166.7], ['10', 133.3], ['15', 100], ['20', 66.7]]
  grid.forEach(([lab, gy]) => {
    p.push(statDLine(44, gy, 388, gy, cD.faint, 1.2, '2 4'))
    p.push(statDTxt(40, gy + 4, lab, 11, cD.mid, 'end'))
  })
  // observed bars at centers 68..308, width 30
  const bars: Array<[number, number, string]> = [
    [68, 16, '16'], [116, 18, '18'], [164, 22, '22'], [212, 21, '21'], [260, 15, '15'], [308, 18, '18'],
  ]
  bars.forEach(([cx, v, lab]) => {
    const top = 200 - v * 6.6667
    p.push(statDRect(cx - 15, top, 30, 200 - top, cD.panel2, cD.structure, 1.8, 3))
    p.push(statDTxt(cx, top - 6, lab, 11.5, cD.orange, 'middle', '700'))
  })
  // the flat expected line at 18.3333 (its tag stacks in the free band between
  // the 'count' axis label and bar 3's value, with a dotted leader — every
  // spot along the line itself collides with a bar value or the margin box)
  p.push(statDLine(44, 77.8, 388, 77.8, cD.amber, 2, '6 4'))
  p.push(statDLine(98, 61, 98, 75, cD.amber, 1.5, '2 3'))
  p.push(statDTxt(112, 43, 'expected', 11, cD.amber, 'middle', '700'))
  p.push(statDTxt(112, 57, '18.3333', 11, cD.amber, 'middle', '700'))
  // the register box: statistic vs critical
  p.push(statDRect(250, 24, 138, 36, cD.panel, cD.sep, 1.6, 4))
  p.push(statDTxt(319, 37, 'statistic 2.0364', 11, cD.ink, 'middle', '700'))
  p.push(statDTxt(319, 53, 'critical 11.070 (df 5)', 11, cD.orange, 'middle', '700'))
  // axes
  p.push(statDArrow(44, 200, 388, 200, cD.ink, 2))
  p.push(statDArrow(44, 200, 44, 40, cD.ink, 2))
  p.push(statDTxt(48, 44, 'count', 11, cD.ink, 'start', '700'))
  bars.forEach(([cx], k) => p.push(statDTxt(cx, 214, `${k + 1}`, 11.5, cD.ink, 'middle', '700')))
  p.push(statDTxt(188, 230, 'face of the die', 11.5, cD.ink, 'middle'))
  p.push(statDTxt(216, 246, '2.0364 << 11.070 — these dice look fair', 11, cD.amber, 'middle', '700'))
  p.push(statDTxt(216, 259, 'the full decision craft is ch. 7\u2019s', 11, cD.teal, 'middle', 'normal', 'italic'))
  return statDSvg(400, 264, 'The dice teaser register: six observed bars of heights 16, 18, 22, 21, 15 and 18 against the dashed expected line at 18.3333, with a margin box holding the statistic 2.0364 and the df 5 critical 11.070', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — the F asymmetry contrast + the register read        */
/* ------------------------------------------------------------------ */
const statDFig4 = (): string => {
  const p: string[] = []
  p.push(statDRect(0, 0, 400, 264, cD.white, cD.white, 1.2, 0))
  p.push(statDTxt(200, 18, 'THE F TABLE\u2019S ASYMMETRY AND THE REGISTER', 12, cD.tealInk, 'middle', '700'))
  // scale y = 200 − v×32 ; small tick labels 1..5 on the left
  const ticks: Array<[string, number]> = [['1', 168], ['2', 136], ['3', 104], ['4', 72], ['5', 40]]
  ticks.forEach(([lab, ty]) => p.push(statDTxt(36, ty + 4, lab, 11, cD.mid, 'end')))
  // panel divider
  p.push(statDLine(205, 30, 205, 205, cD.sep, 1.2))
  p.push(statDTxt(115, 40, 'the asymmetry', 11.5, cD.tealInk, 'middle', '700'))
  p.push(statDTxt(290, 40, 'the register', 11.5, cD.tealInk, 'middle', '700'))
  // left: F(5,10) = 3.326 vs F(10,5) = 4.735
  p.push(statDRect(63, 93.6, 44, 106.4, cD.panel2, cD.structure, 1.8, 3))
  p.push(statDTxt(85, 86.6, '3.326', 11.5, cD.orange, 'middle', '700'))
  p.push(statDRect(128, 48.5, 44, 151.5, cD.panel, cD.structure, 1.8, 3))
  p.push(statDTxt(150, 66, '4.735', 11.5, cD.orange, 'middle', '700'))
  p.push(statDTxt(85, 216, 'F(5, 10)', 11, cD.ink, 'middle', '700'))
  p.push(statDTxt(150, 216, 'F(10, 5)', 11, cD.ink, 'middle', '700'))
  // right: the register ratio 3.3333 against the F(5,7) critical 3.972
  p.push(statDRect(268, 93.3, 44, 106.7, cD.panel2, cD.structure, 1.8, 3))
  p.push(statDTxt(290, 85, 'F = 3.3333', 11.5, cD.orange, 'middle', '700'))
  p.push(statDLine(215, 72.9, 390, 72.9, cD.red, 2, '6 4'))
  p.push(statDTxt(330, 66, 'critical 3.972', 11, cD.red, 'middle', '700'))
  p.push(statDTxt(290, 216, 'machine A over B', 11, cD.ink, 'middle', '700'))
  // axes
  p.push(statDArrow(40, 200, 390, 200, cD.ink, 2))
  p.push(statDTxt(216, 240, 'swap the df pair, the table answers differently', 11, cD.teal, 'middle', 'normal', 'italic'))
  p.push(statDTxt(216, 254, '3.3333 < 3.972 — not significant (borderline)', 11, cD.amber, 'middle', '700'))
  return statDSvg(400, 264, 'Left panel: the F table asymmetry as two bars, F(5, 10) at 3.326 and F(10, 5) at 4.735. Right panel: the machine register ratio 3.3333 as a bar against the dashed critical line at 3.972 — the verdict reads not significant, borderline', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 1 — how to enter the chi-square table               */
/* ------------------------------------------------------------------ */
const statDSol1 = (): string => {
  const p: string[] = []
  p.push(statDRect(0, 0, 400, 210, cD.white, cD.white, 1.2, 0))
  p.push(statDTxt(200, 18, 'READING THE CHI-SQUARE TABLE', 12, cD.tealInk, 'middle', '700'))
  // header
  p.push(statDTxt(90, 46, 'df', 11.5, cD.ink, 'middle', '700'))
  p.push(statDTxt(180, 46, 'upper-tail 0.05 critical', 11.5, cD.ink, 'middle', '700'))
  // five rows, df 5 highlighted
  const rows: Array<[string, string]> = [
    ['1', '3.841'], ['2', '5.991'], ['3', '7.815'], ['4', '9.488'], ['5', '11.070'],
  ]
  rows.forEach(([dfr, val], k) => {
    const ry = 64 + k * 20
    p.push(statDRect(60, ry - 14, 220, 18, k === 4 ? cD.panel : cD.white, cD.sep, 1.4, 2))
    p.push(statDTxt(90, ry, dfr, 11.5, k === 4 ? cD.tealInk : cD.ink, 'middle', k === 4 ? '700' : 'normal'))
    p.push(statDTxt(180, ry, val, 11.5, k === 4 ? cD.orange : cD.ink, 'middle', k === 4 ? '700' : 'normal'))
  })
  // circle the read cell
  p.push(`<ellipse cx="180" cy="144" rx="26" ry="11" fill="none" stroke="${cD.orange}" stroke-width="2"/>`)
  // annotations
  p.push(statDTxt(292, 88, 'enter at the df row', 11, cD.tealInk, 'start', '700'))
  p.push(statDArrow(288, 88, 282, 138, cD.amber, 1.8))
  p.push(statDTxt(292, 108, 'the 0.05 column', 11, cD.tealInk, 'start', '700'))
  p.push(statDArrow(288, 104, 252, 50, cD.amber, 1.8))
  p.push(statDTxt(292, 132, '→ 11.070', 11, cD.amber, 'start', '700'))
  p.push(statDTxt(200, 196, 'row df = 5, column 0.05 → 11.070 — the dice teaser\u2019s critical', 11, cD.mid, 'middle', 'normal', 'italic'))
  return statDSvg(400, 210, 'How to enter the chi-square table: the df column lists 1 to 5, the single column headed upper-tail 0.05 critical lists 3.841, 5.991, 7.815, 9.488 and 11.070, the df 5 row is highlighted and its cell 11.070 circled with enter-the-row and read-the-column arrows', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 2 — the six-cell (O−E)²/E arithmetic               */
/* ------------------------------------------------------------------ */
const statDSol2 = (): string => {
  const p: string[] = []
  p.push(statDRect(0, 0, 400, 232, cD.white, cD.white, 1.2, 0))
  p.push(statDTxt(200, 18, 'THE SIX-CELL ARITHMETIC OF 2.0364', 12, cD.tealInk, 'middle', '700'))
  // column separators
  const seps = [64, 108, 164, 228, 300]
  seps.forEach((sx) => p.push(statDLine(sx, 30, sx, 190, cD.sep, 1.2)))
  // header
  const heads: Array<[number, string]> = [
    [50, 'face'], [86, 'O'], [136, 'E = 18.3333'], [196, 'O−E'], [264, '(O−E)²'], [336, '(O−E)²/E'],
  ]
  heads.forEach(([hx, lab]) => p.push(statDTxt(hx, 42, lab, 11, cD.ink, 'middle', '700')))
  // six rows
  const rows: Array<[string, string, string, string, string, string]> = [
    ['1', '16', '18.3333', '−2.3333', '5.4444', '0.2970'],
    ['2', '18', '18.3333', '−0.3333', '0.1111', '0.0061'],
    ['3', '22', '18.3333', '3.6667', '13.4444', '0.7333'],
    ['4', '21', '18.3333', '2.6667', '7.1111', '0.3879'],
    ['5', '15', '18.3333', '−3.3333', '11.1111', '0.6061'],
    ['6', '18', '18.3333', '−0.3333', '0.1111', '0.0061'],
  ]
  rows.forEach(([f, o, e, d, sq, cell], k) => {
    const ry = 62 + k * 20
    p.push(statDTxt(50, ry, f, 11, cD.ink, 'middle'))
    p.push(statDTxt(86, ry, o, 11, cD.ink, 'middle'))
    p.push(statDTxt(136, ry, e, 11, cD.tealInk, 'middle'))
    p.push(statDTxt(196, ry, d, 11, cD.ink, 'middle'))
    p.push(statDTxt(264, ry, sq, 11, cD.ink, 'middle'))
    p.push(statDTxt(336, ry, cell, 11, cD.orange, 'middle', '700'))
  })
  // total row
  p.push(statDRect(36, 168, 336, 20, cD.panel, cD.sep, 1.4, 3))
  p.push(statDTxt(50, 182, 'sum', 11.5, cD.tealInk, 'middle', '700'))
  p.push(statDTxt(336, 182, '2.0364', 11.5, cD.orange, 'middle', '700'))
  p.push(statDTxt(204, 204, 'each cell is (O−E)²/E; the six cells sum to 2.0364', 11, cD.mid, 'middle', 'normal', 'italic'))
  p.push(statDTxt(204, 220, 'exactly: (49 + 1 + 121 + 64 + 100 + 1)/165 = 336/165 = 2.0364', 11, cD.mid, 'middle', 'normal', 'italic'))
  return statDSvg(400, 232, 'The six-cell arithmetic of the dice statistic: for each face the observed count O, the expected 18.3333, the deviation O−E, its square and the scaled cell (O−E)²/E of values 0.2970, 0.0061, 0.7333, 0.3879, 0.6061 and 0.0061, summing to 2.0364', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 3 — the variance ratio against its critical         */
/* ------------------------------------------------------------------ */
const statDSol3 = (): string => {
  const p: string[] = []
  p.push(statDRect(0, 0, 400, 180, cD.white, cD.white, 1.2, 0))
  p.push(statDTxt(200, 18, 'THE VARIANCE RATIO AGAINST ITS CRITICAL', 12, cD.tealInk, 'middle', '700'))
  // the fraction s²A / s²B
  p.push(statDRect(36, 78, 110, 26, cD.panel, cD.structure, 1.6, 3))
  p.push(statDTxt(91, 95, 's²A = 14.0', 11.5, cD.tealInk, 'middle', '700'))
  p.push(statDLine(36, 112, 146, 112, cD.ink, 2))
  p.push(statDRect(36, 120, 110, 26, cD.panel2, cD.structure, 1.6, 3))
  p.push(statDTxt(91, 137, 's²B = 4.2', 11.5, cD.tealInk, 'middle', '700'))
  p.push(statDTxt(156, 118, '= 3.3333', 11.5, cD.ink, 'start', '700'))
  p.push(statDTxt(91, 162, 'machine A over machine B', 11, cD.teal, 'middle', 'normal', 'italic'))
  // number line 0..5 at 32 px per unit, baseline y = 120
  p.push(statDArrow(230, 120, 392, 120, cD.ink, 2))
  const tickXs = [230, 262, 294, 326, 358, 390]
  tickXs.forEach((tx, k) => {
    p.push(statDLine(tx, 116, tx, 124, cD.ink, 1.6))
    p.push(statDTxt(tx, 138, `${k}`, 11, cD.ink, 'middle', '700'))
  })
  // borderline shade from F to the critical
  p.push(`<rect x="336.7" y="112" width="20.4" height="16" fill="${cD.faint}" fill-opacity="0.45"/>`)
  // F dot and critical tick
  p.push(statDDot(336.7, 120, cD.orange, 5))
  p.push(statDTxt(336.7, 88, 'F = 3.3333', 11, cD.orange, 'middle', '700'))
  p.push(statDLine(357.1, 108, 357.1, 132, cD.red, 2.4))
  p.push(statDTxt(357, 104, 'critical 3.972', 11, cD.red, 'middle', '700'))
  p.push(statDTxt(347, 154, 'borderline', 11, cD.amber, 'middle', '700'))
  p.push(statDTxt(200, 172, '84% of the critical — not significant, borderline', 11, cD.mid, 'middle', 'normal', 'italic'))
  return statDSvg(400, 180, 'The variance ratio as the fraction s squared A 14.0 over s squared B 4.2 equal to 3.3333, plotted as an orange dot on a number line from 0 to 5 sitting left of the red critical tick at 3.972, with the borderline gap shaded between them', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
export const lessonStatD: Lesson = {
  id: 'stat-chi-square-and-f-introduced',
  number: '5.4',
  title: 'Chi-Square and F Introduced',
  prerequisites: ['stat-the-central-limit-engine-applied', 'stat-variance-and-standard-deviation-derived'],
  sources: ['openstax-intro-stats-clt'],
  concepts: [
    'chi-square distribution',
    'degrees of freedom',
    'upper-tail critical value',
    'goodness of fit',
    'F distribution',
    'variance ratio',
    'numerator and denominator df',
    'mean of F',
  ],
  objectives: [
    'Construct the chi-square family from squared standard normals and state its mean k and variance 2k at every df.',
    'Read the chi-square table\u2019s upper-tail 0.05 criticals at df 1 to 10 and explain why they grow monotonically with df.',
    'Price a count register end to end: expected counts, the six-cell statistic 2.0364, df 5, and the critical 11.070 — naming honestly what ch. 7 will add.',
    'Verify the identity F(1, d2) = t²(d2) through 6.608 = 2.571² and explain why the F table\u2019s df pair is ordered.',
    'Price a variance ratio against its F critical (3.3333 against 3.972) and say what the borderline zone does and does not license.',
  ],
  blocks: [
    /* ============================ section 1 ========================= */
    { kind: 'heading', text: 'The Tables the Testing Chapters Will Spend' },
    { kind: 'para', text: 'Chapters 6 and 7 will spend two more sampling distributions beyond the sample mean\u2019s: the chi-square family, which owns counts, and the F family, which owns variance ratios. This lesson introduces both as DISTRIBUTIONS — their constructions, their laws and their table readings — and deliberately stops short of the testing procedures themselves, which are ch. 7\u2019s to spend. The discipline is the one 5.1 taught for the sample mean: a statistic computed from a random sample is itself random, it carries a distribution of its own, and every later method is a sentence about that distribution. Learn these two distributions now, and the testing chapters become readings of tables you already understand.' },
    { kind: 'para', text: 'The two families arrive together because both are built from squared quantities, and squares behave in ways raw measurements do not. A square is never negative, so both distributions live on the positive half-line only; the square of a standard normal has a simple centre and spread; and sums and ratios of such squares inherit laws simple enough to print as two short tables. The chi-square family answers “how big is a register of squared deviations, compared with what chance typically produces?” and the F family answers “how big is one variance RELATIVE to another?” — the two questions the testing chapters ask of counts and of spreads.' },
    { kind: 'para', text: 'Start from the smallest square there is. If Z is a standard normal — mean 0, variance 1 — then the random variable Z² takes a squared value: never negative, concentrated near zero, with a long right tail. Its centre and spread are computed in the derivation below from two facts the probability half of the book banked: the variance identity and the standard normal\u2019s fourth moment. The answer is the seed of the whole family: Z² follows the chi-square distribution with 1 degree of freedom, with mean 1 and variance 2. One squared normal is the df 1 atom; everything else in the family is built by adding such atoms.' },
    { kind: 'derivation', title: 'The squared normal: mean 1, variance 2', statement: 'For a standard normal Z (mean 0, variance 1), the squared variable $Z^2$ has mean 1 and variance 2, so $Z^2$ follows the chi-square distribution with 1 degree of freedom.', steps: [
      { label: 'Centre from the variance identity', formula: '\\mathbb{E}[Z^2] = \\operatorname{Var}(Z) + (\\mathbb{E}[Z])^2 = 1 + 0 = 1', explanation: 'The identity Var(X) = E[X²] − (E[X])² rearranges to hand over the second moment directly: for the standard normal it is exactly 1, so the squared normal centres on 1.' },
      { label: 'The fourth moment', formula: '\\mathbb{E}[Z^4] = 3', explanation: 'The standard normal\u2019s fourth moment is a banked fact of the probability half of the book — the average of Z⁴ over the bell is 3 — and this derivation spends it as given.' },
      { label: 'Spread by the definition', formula: '\\operatorname{Var}(Z^2) = \\mathbb{E}[Z^4] - (\\mathbb{E}[Z^2])^2 = 3 - 1 = 2', explanation: 'Variance is the second moment of the squared variable minus the square of its first moment: 3 minus 1 leaves 2.' },
    ], result: 'So $Z^2$ has mean $1$ and variance $2$ — which is precisely the chi-square distribution with 1 degree of freedom, the atom the whole family is built from.' },
    { kind: 'callout', tone: 'insight', title: 'Distributions now, tests later', text: 'This lesson prices the two distributions — their constructions, their laws, their tables — and stops at the table\u2019s edge. The decision craft that consumes them (goodness-of-fit tests, variance-ratio tests, the whole significance vocabulary) is ch. 7\u2019s, and the dice register of section 3 is named a teaser for exactly that reason. What you bank here is what those chapters will assume without apology: know the df, read the table, and you can follow every test they run.' },
    { kind: 'para', text: 'The phrase “degrees of freedom” now needs its working meaning: the number of independent squared standard normals summed to build the statistic. One squared normal carries 1 degree of freedom; a sum of k of them carries k. Later in this lesson the count will be of a different kind — the number of freely varying deviations in a register — and the dice teaser will show why six faces carry only 5: the counts are forced to total the number of rolls, so once five deviations are known the sixth is determined. Both meanings count FREELY VARYING pieces; holding that thread is what keeps the table\u2019s row choice honest.' },

    /* ============================ section 2 ========================= */
    { kind: 'heading', text: 'The Chi-Square Family' },
    { kind: 'para', text: 'The family grows by addition. If Z₁, Z₂, …, Z_k are k independent standard normals, the sum of their squares follows the chi-square distribution with k degrees of freedom — the construction law of the whole family. Independence matters: correlated squares would tangle the accounting, while independent ones contribute separately to both the centre and the spread. The statistic is then a census of k squared surprises, each measured in the same standardised unit, and the distribution records how large such a census typically runs — which is precisely the information a count register\u2019s test will need in ch. 7.' },
    { kind: 'equation', latex: '\\chi^2_k \\;=\\; Z_1^2 + Z_2^2 + \\cdots + Z_k^2 \\;\\sim\\; \\chi^2(k) \\tag{1}', note: 'The construction law: the sum of k independent squared standard normals follows chi-square with k degrees of freedom. Each Z_i is a standard normal — mean 0, variance 1 — and the df 1 atom is the single-square case.' },
    { kind: 'equation', latex: '\\mathbb{E}[\\chi^2_k] = k \\qquad \\operatorname{Var}(\\chi^2_k) = 2k \\tag{2}', note: 'The two laws every cell of the table leans on: the mean equals the degrees of freedom and the variance equals twice them — both inherited term by term from the df 1 atom whose mean 1 and variance 2 the derivation above computed.' },
    { kind: 'derivation', title: 'The chi-square laws, by addition', statement: 'If $X$ follows the chi-square distribution with $k$ degrees of freedom, then $\\mathbb{E}[X] = k$ and $\\operatorname{Var}(X) = 2k$.', steps: [
      { label: 'Split the sum', formula: 'X = Z_1^2 + \\cdots + Z_k^2', explanation: 'By the construction law the k-df variable is a sum of k independent squared standard normals, each carrying mean 1 and variance 2.' },
      { label: 'Add the centres', formula: '\\mathbb{E}[X] = \\mathbb{E}[Z_1^2] + \\cdots + \\mathbb{E}[Z_k^2] = k \\cdot 1 = k', explanation: 'Expectation adds across a sum with no independence needed — k atoms of mean 1 make k.' },
      { label: 'Add the spreads', formula: '\\operatorname{Var}(X) = \\operatorname{Var}(Z_1^2) + \\cdots + \\operatorname{Var}(Z_k^2) = k \\cdot 2 = 2k', explanation: 'Variance adds across INDEPENDENT summands — the cross-terms vanish exactly as they did for the sample mean in 5.1 — so k atoms of variance 2 make 2k.' },
    ], result: 'So the mean and variance of chi-square(k) are $k$ and $2k$ — at df 5 the centre is 5 and the spread 10, numbers the exercises verify and the table\u2019s growth reflects.' },
    { kind: 'para', text: 'The density\u2019s shape follows from what it measures. A chi-square variable is never negative — squares cannot be — so the density lives entirely on x > 0 and starts from a positive or infinite height at zero. At df 1 the squared normal\u2019s density actually SPIKES to infinity at zero (small squares are common: half of all standard normals land between −0.67 and +0.67, and all of those square below 0.45), then decays with the longest right tail of the family. As df grows, the sum of many squares is pulled toward its mean k by the same averaging engine the central limit theorem describes, so the density becomes bell-like, its peak sliding right toward k and its relative spread shrinking. The figure shows all four stages at once.' },
    { kind: 'figure', caption: 'The chi-square family\u2019s shapes at df 1, 3, 5 and 10: the df 1 curve spikes at zero and is clipped at the panel top; the peaks slide right (1 for df 3, near 3 for df 5, 8 for df 10) as the averaging engine pulls the sum toward its mean k; the amber ticks mark the upper-tail 0.05 criticals 3.841, 7.815, 11.070 and 18.307 marching right.', svg: statDFig1() },
    { kind: 'para', text: 'The table below is the one chapters 6 and 7 will open most often, and its reading rule is a single sentence: enter at the row your degrees of freedom names, and the cell is the value that leaves exactly 5% of the distribution ABOVE it — the upper-tail 0.05 critical. At df 1 the critical is 3.841; at df 5 it is 11.070; at df 10 it is 18.307. Values beyond the critical are the surprising ones: a statistic that lands there has done something the typical 95% of its distribution does not do. The dice teaser of section 3 and every count test of ch. 7 read this table in exactly that direction.' },
    { kind: 'table', caption: 'The chi-square register for df 1 to 10: the mean k and variance 2k columns are the two laws of tag 2; the critical column holds the computed upper-tail 0.05 points (verified by numeric integration of the densities and cross-checked against scipy to 3 dp). The criticals grow monotonically with df.', head: ['df (k)', 'Mean k', 'Variance 2k', 'Upper-tail 0.05 critical'], rows: [
      ['1', '1', '2', '3.841'],
      ['2', '2', '4', '5.991'],
      ['3', '3', '6', '7.815'],
      ['4', '4', '8', '9.488'],
      ['5', '5', '10', '11.070'],
      ['6', '6', '12', '12.592'],
      ['7', '7', '14', '14.067'],
      ['8', '8', '16', '15.507'],
      ['9', '9', '18', '16.919'],
      ['10', '10', '20', '18.307'],
    ] },
    { kind: 'figure', caption: 'The table\u2019s growth as a curve: the ten criticals 3.841, 5.991, 7.815, 9.488, 11.070, 12.592, 14.067, 15.507, 16.919 and 18.307 rise monotonically against df — each added square enlarges the typical sum, so the 5% tail point slides right.', svg: statDFig2() },
    { kind: 'para', text: 'The growth law has a one-line reason: more squares make bigger typical sums. The centre k rises one unit per degree of freedom and the spread √(2k) grows with it (from √2 ≈ 1.41 at df 1 to √20 ≈ 4.47 at df 10), so the point that leaves 5% above has no choice but to march right — from 3.841 at df 1 to 18.307 at df 10. The exercises ask you to state this law in words and to check the two moments at df 5; the figure shows the consequence, and the monotone rise is why a register\u2019s df must be fixed BEFORE the table is opened, never chosen after the statistic is seen.' },
    { kind: 'callout', tone: 'warn', title: 'df is the only key', text: 'The chi-square table has no sample-size column: df alone selects the row. The trap is importing n where it does not belong — the dice teaser below rolls n = 110, but its row is df 5, fixed by the six faces minus one, not by the number of rolls. Choose the row from the structure of the statistic (how many independent squares, or how many freely varying deviations), then read the column; n prices the expected counts, never the row.' },
    { kind: 'formula', name: 'Chi-square mean and variance', latex: '\\mathbb{E}[\\chi^2_k] = k, \\quad \\operatorname{Var}(\\chi^2_k) = 2k', note: 'For the sum of k independent squared standard normals. At df 5 the centre is 5 and the spread 10 — the numbers the growth law and the exercises lean on.' },

    /* ============================ section 3 ========================= */
    { kind: 'heading', text: 'A First Look at a Count Register' },
    { kind: 'para', text: 'Now the family meets data. Roll one die 110 times and tally the faces: the register reads 16, 18, 22, 21, 15 and 18 — six counts that sum to 16 + 18 + 22 + 21 + 15 + 18 = 110, as they must. If the die is fair, each face owns an expected count of 110/6 = 18.3333 (4 dp), and the question a count register poses is: do the observed counts wander from the expected ones about as much as honest chance would wander, or further? The chi-square family prices exactly that question, because each face\u2019s count is a total of independent trials and its deviation from expectation behaves like a squared surprise in standardised units.' },
    { kind: 'table', caption: 'The dice register: six observed counts against the flat expectation 110/6 = 18.3333 (4 dp). The deviations sum to 0 — a forced property of any count register, since the counts must total the 110 rolls.', head: ['Face', 'Observed O', 'Expected E = 110/6', 'Deviation O − E'], rows: [
      ['1', '16', '18.3333', '−2.3333'],
      ['2', '18', '18.3333', '−0.3333'],
      ['3', '22', '18.3333', '3.6667'],
      ['4', '21', '18.3333', '2.6667'],
      ['5', '15', '18.3333', '−3.3333'],
      ['6', '18', '18.3333', '−0.3333'],
    ] },
    { kind: 'para', text: 'The statistic that prices the register scales each squared deviation by its expected count and adds the cells: the sum over faces of (O − E)²/E. The scaling by E is the honest normaliser — a deviation of 3 is a big surprise at an expected count of 5 and a small one at 50 — and squaring makes the statistic blind to the sign of each deviation while keeping its size. Under the fair-die hypothesis the six scaled cells behave like a census of squared standardised surprises, and their sum follows the chi-square distribution with degrees of freedom fixed by the register\u2019s structure: one per freely varying deviation, which for six faces means 5.' },
    { kind: 'equation', latex: '\\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i} \\;\\text{ prices a register of } \\;k\\; \\text{ categories} \\tag{3}', note: 'The count-register statistic: O_i is the observed count in category i, E_i the expected count under the hypothesis being priced, and k the number of categories — the dice register runs k = 6, so df 5. Ch. 7 will show this sum follows the chi-square(k − 1) distribution.' },
    { kind: 'para', text: 'The six cells are small enough to check by hand, and the solution figure in the exercises lays them out row by row. Each deviation squares to 5.4444, 0.1111, 13.4444, 7.1111, 11.1111 and 0.1111; each square divides by the expected 18.3333 to give the scaled cells 0.2970, 0.0061, 0.7333, 0.3879, 0.6061 and 0.0061 (4 dp each); and the six cells sum to 2.0364 — the exact value is 336/165, which rounds to 2.0364 at 4 dp (the rounded cells alone display-sum to 2.0365, an honest half-tenth of cell-level rounding). So the register\u2019s whole discrepancy from fairness prices at 2.0364 — and the table says what such a sum typically reaches when chance alone is at work: at df 5, the upper 0.05 critical is 11.070.' },
    { kind: 'figure', caption: 'The dice teaser at a glance: observed bars 16, 18, 22, 21, 15 and 18 against the dashed expected line at 18.3333, with the margin box holding the register\u2019s statistic 2.0364 and its df 5 critical 11.070 — the comparison the prose runs.', svg: statDFig3() },
    { kind: 'para', text: 'The read is a one-line comparison: 2.0364 against 11.070. The statistic sits far below the critical — under 19% of it — so a fair die produces the observed wander easily; nothing in this register embarrasses fairness, and these dice look fair. The comparison has two halves, and this lesson owns only the first: pricing the statistic (2.0364, by the six-cell arithmetic) and reading the table (11.070 at df 5). What the comparison MEANS as a decision — significance, p-values, the verdict vocabulary — is the testing craft, and it belongs to ch. 7.' },
    { kind: 'callout', tone: 'insight', title: 'A teaser, honestly named', text: 'The dice register is a TEASER: it exercises every muscle this lesson built — expected counts, the six-cell statistic, the df row, the critical read — but it is not a full test, and this chapter does not claim to run one. Ch. 7 supplies the decision craft: how to state hypotheses, what a 0.05 level licenses, how to word a verdict, and what a borderline statistic deserves. What you can do NOW: compute 2.0364 and know it sits far below 11.070. What you must WAIT for: the vocabulary that turns that comparison into a tested claim.' },
    { kind: 'formula', name: 'The count-register statistic', latex: '\\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i}', note: 'Observed minus expected, squared, scaled by the expected count, summed over the k categories. The dice register prices at 2.0364 against a df 5 critical of 11.070; ch. 7 turns the comparison into a test.' },

    /* ============================ section 4 ========================= */
    { kind: 'heading', text: 'The F Family' },
    { kind: 'para', text: 'The F family is built for comparisons, not censuses. Let U and V be two independent chi-square variables — U with d1 degrees of freedom, V with d2 — and form the ratio of each divided by its OWN degrees of freedom: F = (U/d1)/(V/d2). The divisions by d1 and d2 are the fair averaging that makes the ratio scale-free: each side becomes an average squared surprise per unit of freedom, so the ratio centres near 1 when the two variances are really the same size and drifts away from 1 when they are not. The pair (d1, d2) names the distribution — numerator degrees of freedom first, denominator second — and the order will matter more than it first appears.' },
    { kind: 'equation', latex: 'F \\;=\\; \\frac{U/d_1}{V/d_2} \\qquad U \\sim \\chi^2(d_1), \\;\\; V \\sim \\chi^2(d_2), \\;\\; U \\perp V \\tag{4}', note: 'The variance-ratio construction: two independent chi-square variables, each divided by its own degrees of freedom, then ratioed. The distribution is named F(d1, d2) — numerator df first, denominator second — and the pair is ordered.' },
    { kind: 'para', text: 'Why a ratio? Because the honest comparison of two variances must cancel the units they carry. A machine\u2019s fill variance in grams² and a rival\u2019s in grams² cannot be differenced sensibly without a scale, but their ratio is a pure number: 2 means “twice the spread”, 0.5 means “half of it”, regardless of what is being measured. The F density lives on x > 0 like the chi-square densities it is built from, is right-skewed at every df pair, and its exact shape is steered by BOTH degrees of freedom — which is why its table needs two keys where the chi-square table needed one.' },
    { kind: 'para', text: 'The F family and the t family touch at one edge, and the touchpoint is worth verifying because examinations price it. A t variable with d2 degrees of freedom is itself a ratio — a standard normal over the square root of an independent chi-square(d2) divided by d2 — so SQUARING it stacks one squared normal (which is chi-square(1)) over another scaled chi-square(d2): exactly the F construction with d1 = 1. The register confirms the identity numerically: the F(1, 5) upper-tail 0.05 critical is 6.608, and t(5)\u2019s two-tail 0.05 critical is 2.571 — square 2.571 and, carrying the unrounded digits (2.5706…), you land on 6.608 at 3 dp. One t test\u2019s two-sided critical is thus the same number as an F ratio\u2019s critical with 1 numerator df — two costumes, one distribution.' },
    { kind: 'table', caption: 'Three computed cells of the F table\u2019s upper-tail 0.05 register (verified by numeric integration of the densities and cross-checked against scipy to 3 dp): F(5, 7) = 3.972, F(5, 10) = 3.326 and F(10, 5) = 4.735. The dash marks cells outside this register — and the asymmetry is already visible: row and column swapped, the answers differ (3.326 versus 4.735).', head: ['d1 ↓ / d2 →', '5', '7', '10'], rows: [
      ['5', '—', '3.972', '3.326'],
      ['10', '4.735', '—', '—'],
    ] },
    { kind: 'figure', caption: 'The asymmetry as bars and the register as a verdict: left, F(5, 10) = 3.326 against F(10, 5) = 4.735 — same two numbers, swapped df, different criticals; right, the machine register\u2019s ratio 3.3333 under the dashed critical line at 3.972 — not significant, and honestly borderline.', svg: statDFig4() },
    { kind: 'para', text: 'The asymmetry has a mechanical reason. The numerator U is an average of d1 squared surprises — averaging more of them tames its spread — while the denominator V is averaged over d2, and the RATIO\u2019S behaviour leans mainly on how well the denominator is tamed: dividing by an unstable denominator whips the ratio around, dividing by a stable one does not. That is why swapping d1 and d2 changes the distribution: F(5, 10) = 3.326 but F(10, 5) = 4.735 — the 10-df side is the more tamed one, and putting it in the denominator (as F(10, 5) does) leaves the ratio wilder, hence the larger critical. The mean law of the next paragraph says the same thing in one formula: the mean of F depends on d2 alone.' },
    { kind: 'para', text: 'The mean law prices the tilt: for d2 > 2, E[F] = d2/(d2 − 2) — it does not depend on d1 at all. At d2 = 10 the mean is 10/8 = 1.25; at d2 = 8 it is 8/6 = 1.3333; at d2 = 5 it is 5/3 = 1.6667. Notice what the law says: the F ratio\u2019s centre sits ABOVE 1 even when numerator and denominator variances are truly equal — the construction (an average of squares over another average of squares, with the denominator\u2019s remaining spread whipped through the reciprocal) tilts it upward, and the tilt shrinks only as d2 grows: 1.6667 at d2 = 5, 1.3333 at d2 = 8, 1.25 at d2 = 10, easing toward 1. For d2 ≤ 2 the law divides by zero or less — the mean does not exist — which is the asymmetry\u2019s starkest edge.' },
    { kind: 'callout', tone: 'warn', title: 'The df pair is ordered', text: 'F(5, 10) and F(10, 5) are different distributions — 3.326 versus 4.735 at the 0.05 level — and the mean law makes the point independently: E[F] depends on d2 alone, so swapping the pair moves the distribution\u2019s centre (1.25 becomes 1.6667). Write the numerator\u2019s df FIRST, always: the convention is numerator-then-denominator, and every cell of every F table — and every verdict in ch. 7 — assumes it.' },
    { kind: 'formula', name: 'Mean of the F distribution', latex: '\\mathbb{E}[F(d_1, d_2)] = \\frac{d_2}{d_2 - 2} \\quad (d_2 > 2)', note: 'Independent of the numerator df — the ratio\u2019s upward tilt priced: 1.6667 at d2 = 5, 1.3333 at d2 = 8, 1.25 at d2 = 10. For d2 ≤ 2 the mean does not exist.' },

    /* ============================ section 5 ========================= */
    { kind: 'heading', text: 'The Variance-Ratio Register' },
    { kind: 'para', text: 'Now the F family meets data. Two filling machines run the same product: machine A\u2019s six sampled fills give a sample variance of s²A = 14.0 (so n1 = 6), and machine B\u2019s eight sampled fills give s²B = 4.2 (n2 = 8). The question a production engineer actually asks is whether A\u2019s spread is GENUINELY the larger, or whether two machines with equal variances would produce a ratio this size by honest sampling wobble alone. The F construction was built for exactly this question: ratio the two sample variances and read the answer against F\u2019s table with the df pair the sample sizes fix.' },
    { kind: 'example', title: 'Is machine A\u2019s variance genuinely the larger? (14.0 against 4.2, read at F(5, 7))', steps: [
      'Sol. Ratio the sample variances: F = 14.0/4.2 = 3.3333 (4 dp) — machine A\u2019s fills spread about 3.33 times wider than B\u2019s in this sample.',
      'Now, the df pair the sample sizes fix: numerator n1 − 1 = 5, denominator n2 − 1 = 7, so the comparison is read at F(5, 7).',
      'So, the table\u2019s upper-tail 0.05 critical there is 3.972 — the value a ratio reaches only in the surprising 5% of draws when the two variances are truly equal.',
      'Check, the margin: 3.3333 is 84% of 3.972 — the ratio sits inside the ordinary 95%, but only just, which is what borderline means.',
      'Hence the ratio 3.3333 does not clear its critical 3.972: the register is NOT significant at the 0.05 level — A\u2019s larger spread is suggested, not demonstrated.',
    ], answer: 'F = 3.3333 < 3.972 at F(5, 7) — not significant at the 0.05 level, and honestly borderline.' },
    { kind: 'para', text: 'The verdict is the honest one, and the borderline zone is why. A ratio of 3.3333 against a critical of 3.972 is not a near-zero statistic timidly refusing to move; it is 84% of the way to the threshold, and a different sample of the same sizes could easily cross the line either way. Declaring significance here would be rounding up a near-miss — exactly the move this book\u2019s honesty laws forbid — while declaring A\u2019s variance “proven equal” would overstate what a non-significant ratio can say. The register supports one sentence only: the data do not demonstrate a variance difference at the 0.05 level, and the ratio\u2019s position suggests collecting more evidence rather than closing the question.' },
    { kind: 'para', text: 'What would have certified the difference? Not a bigger ratio — the true variances are whatever they are — but SMALLER criticals, and the df arithmetic delivers them: larger samples make larger degrees of freedom, and the F table\u2019s criticals shrink as the dfs grow (the same march the chi-square table ran, read in reverse). More fills from each machine would move the register from F(5, 7) toward df pairs whose 0.05 criticals sit lower, so a true ratio near 3.3 would eventually clear a shrunken threshold. That mechanism — sample size deciding whether a real effect can be seen — is the power idea, and it is ch. 7\u2019s to develop; here it is named honestly as a forward pointer, with no new numbers claimed.' },
    { kind: 'callout', tone: 'insight', title: 'The borderline zone', text: '84% of a critical is not 100% of it, and the difference is a discipline. A borderline ratio means the register cannot settle the question at its sample sizes — not that the effect is absent, and not that it is present. The honest moves are the boring ones: report the ratio against its critical, name the borderline, and say what more data would buy (smaller criticals, a settled verdict). Ch. 7\u2019s testing craft formalises exactly this vocabulary; this lesson\u2019s job is to make sure the numbers it will consume — 3.3333 and 3.972 — are already in hand.' },

    /* ============================ section 6 ========================= */
    { kind: 'heading', text: 'The Four-Engine Census' },
    { kind: 'para', text: 'The chapter\u2019s machinery is now complete enough to census. Four engines price four kinds of question, and each was built the same way — as the sampling distribution of a statistic, computed by construction laws and printed as a table. The z engine prices means when sigma is known; the t engine prices means when sigma must be estimated from the sample (5.3); the chi-square engine prices counts and category registers (this lesson); and the F engine prices variance ratios (this lesson). Chapters 6 and 7 will spend all four: every confidence interval and every test they run is one of these engines consuming one of these tables.' },
    { kind: 'table', caption: 'The four-engine census: every inference method of chapters 6 and 7 is one of these engines consuming one of these tables. The bottom two rows are this lesson\u2019s deposit.', head: ['Engine', 'Prices', 'This chapter banked', 'Ch. 7 spends it on'], rows: [
      ['z', 'means when sigma is known', 'the sigma/√n ladder (5.1–5.2)', 'mean tests and z-intervals'],
      ['t', 'means when sigma is estimated', 'the F(1, d2) = t²(d2) bridge', 't-tests and t-intervals'],
      ['chi-square', 'counts and category registers', 'the df 1..10 table and 2.0364', 'goodness-of-fit and independence tests'],
      ['F', 'variance ratios', 'the ordered-df table and 3.3333 vs 3.972', 'variance-ratio tests and ANOVA'],
    ] },
    { kind: 'para', text: 'The handover is specific. Ch. 7 will run goodness-of-fit tests on count registers — the dice statistic\u2019s full dress, where 2.0364 against 11.070 becomes a stated hypothesis, a chosen level and a worded verdict — and independence tests on two-way tables, where the same sum runs over rows and columns. It will run variance-ratio tests — the machine register\u2019s full dress — and the analysis-of-variance family, which spends F on comparing several means at once by ratioing variances. Every one of those procedures opens by doing what you did here: fix the df, compute the statistic, read the table. The tables are printed, the laws (k and 2k, the ordered pair, d2/(d2 − 2)) are derived, and the verdict vocabulary is the only thing still owed.' },
    { kind: 'terms', items: [
      { term: 'chi-square distribution', def: 'The distribution of the sum of k independent squared standard normals; lives on x > 0, right-skewed with the peak sliding toward k as df grows, mean k and variance 2k. The df 1 atom is one squared standard normal.' },
      { term: 'degrees of freedom', def: 'The count of freely varying pieces a statistic is built from: independent squared normals for chi-square and F, freely varying deviations for a count register (six faces carry df 5 because the counts must total the rolls).' },
      { term: 'upper-tail critical', def: 'The table value leaving exactly 5% of the distribution above it — 3.841 at chi-square df 1, 11.070 at df 5, 18.307 at df 10, 3.972 at F(5, 7). A statistic beyond it has done what the typical 95% does not do.' },
      { term: 'goodness of fit', def: 'The forward name for ch. 7\u2019s test of whether observed counts match a hypothesised pattern (a fair die\u2019s equal sixths); this lesson prices its statistic and reads its table, and ch. 7 runs the test.' },
      { term: 'F distribution', def: 'The distribution of the ratio (U/d1)/(V/d2) of two independent chi-square variables each divided by its own df; named by the ORDERED pair (d1, d2), living on x > 0, right-skewed at every df pair.' },
      { term: 'variance ratio', def: 'The scale-free comparison of two sample variances — machine A\u2019s 14.0 over machine B\u2019s 4.2 is 3.3333 — priced against an F critical whose df pair the two sample sizes fix.' },
      { term: 'numerator and denominator df', def: 'The ordered keys of the F table: d1 for the ratio\u2019s top (n1 − 1 here), d2 for its bottom (n2 − 1). Swapping them changes the distribution — F(5, 10) = 3.326 but F(10, 5) = 4.735.' },
      { term: 'mean of F', def: 'The ratio\u2019s centre, d2/(d2 − 2) for d2 > 2: 1.6667 at d2 = 5, 1.3333 at d2 = 8, 1.25 at d2 = 10 — above 1 even for equal variances, and independent of the numerator df.' },
    ] },
    { kind: 'para', text: 'Work the exercises with both tables open: they ask you to say the constructions in words, read each table at named rows, re-run the dice arithmetic cell by cell, verify the identity and the mean law, price the machine register, and prove the two closing results that make the family\u2019s laws honest. Every number in them is pinned — 3.841 through 18.307, 2.0364, 6.608, 3.326, 4.735, 3.972, 3.3333, 1.25, 1.6667, 1.3333 — and every one can be checked against the tables you now know how to read, or recomputed from the construction laws.' },
    { kind: 'callout', tone: 'exam', title: 'Where the exams price this lesson', text: 'A-Level and IB statistics price both tables directly — chi-square criticals at given df and F criticals at given df pairs are stock reads, and the “state the df, then the comparison” chain is their standard item. NEET- and USMLE-style data analyses quote chi-square statistics against df-keyed criticals, so the table read is the priced skill. The data-science doorstep prices it too: the A/B tests that gate product decisions spend F and chi-square on their registers. JEE Main stays descriptive in statistics — moments and correlation, not these tables — and this lesson is named honestly as beyond its syllabus.' },

    /* ============================ exercises ========================= */
    { kind: 'exercises', title: 'Exercises 5.4', sets: [
      { level: 'L1', questions: [
        { q: 'If Z is a standard normal random variable, what distribution does Z² follow, and what are its mean and variance?',
          solution: [
            'Sol. Z² follows the chi-square distribution with 1 degree of freedom — one squared standard normal is the family\u2019s atom.',
            'Now, the moments: $\\mathbb{E}[Z^2] = \\operatorname{Var}(Z) + (\\mathbb{E}[Z])^2 = 1 + 0 = 1$, so the mean is 1.',
            'So, the spread: $\\operatorname{Var}(Z^2) = \\mathbb{E}[Z^4] - (\\mathbb{E}[Z^2])^2 = 3 - 1 = 2$, spending the standard normal\u2019s fourth moment of 3.',
            'Hence Z² is chi-square(1) with mean 1 and variance 2 — the seed from which the k-df family grows by addition.',
          ],
          answer: 'Z² follows the chi-square distribution with 1 degree of freedom — mean 1, variance 2.' },
        { q: 'Explain in words — with no computation — why the chi-square density lives on x > 0 only, and why the df 1 curve spikes at zero.',
          solution: [
            'Sol. A chi-square variable is a sum of SQUARED standard normals, and a square — of any real number — is never negative, so the variable cannot visit x ≤ 0 and the density is zero there.',
            'Now, the spike: at df 1 the variable is one squared normal, and small squares are COMMON — half of all standard normals land between −0.67 and +0.67, and every one of those squares below 0.45.',
            'So, the density piles up near zero faster than any finite height can record, which is what an infinite spike at the origin means; it then decays over the long right tail where the rare large squares live.',
            'Hence positivity is structural (squares cannot be negative) and the spike is the honest picture of where the mass sits — the figure\u2019s clipped df 1 curve tells exactly that story.',
          ],
          answer: 'Squares are never negative, so the density lives on x > 0; at df 1 small squares are common, so the density spikes at zero.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Read the chi-square table at df 5 and at df 10 (upper-tail 0.05), and state in words what each number promises.',
          solution: [
            'Sol. Enter at the df row, read out at the upper-tail 0.05 column: df 5 gives 11.070 and df 10 gives 18.307.',
            'Now, what the number promises: if a statistic truly follows chi-square at that df, then 95% of all honest draws land BELOW the critical and only 5% climb above it.',
            'So, 11.070 is the df 5 threshold of surprise and 18.307 the df 10 one — beyond either, a register has done what the typical 95% does not do.',
            'Check, the growth law: 18.307 > 11.070 because ten squares typically sum larger than five — the row moves right as df grows.',
            'Hence the reading rule is one sentence — df picks the row, 0.05 picks the column — and these two cells are the thresholds this chapter\u2019s registers lean on.',
          ],
          figures: [{ svg: statDSol1(), caption: 'How to enter the table: pick the df row (df 5 highlighted), read out at the upper-tail 0.05 column, and the circled cell 11.070 is the critical — the same read the dice teaser runs.' }],
          answer: 'df 5 → 11.070 and df 10 → 18.307; each leaves exactly 5% of the distribution above it.' },
        { q: 'State the mean and variance of the chi-square distribution at k = 5, and verify the variance law\u2019s doubling structure from the df 1 atom.',
          solution: [
            'Sol. The laws of tag 2 at k = 5: mean 5 and variance 2 × 5 = 10.',
            'Now, the atom: one squared standard normal carries mean 1 and variance 2 (from E[Z²] = 1 and E[Z⁴] = 3).',
            'So, five independent atoms add their centres (5 × 1 = 5) and — independence killing the cross-terms — their spreads (5 × 2 = 10): the doubling is literally the atom\u2019s variance of 2 counted five times.',
            'Check, the structure: at any k the same counting gives k and 2k, so both laws scale linearly in df — no new machinery per row of the table.',
            'Hence at df 5 the centre is 5 and the spread 10, exactly as the table\u2019s first columns record.',
          ],
          answer: 'Mean 5 and variance 10 at k = 5 — the df 1 atom\u2019s 1 and 2 counted five times over.' },
        { q: 'Why do the chi-square criticals grow with df — from 3.841 at df 1 to 18.307 at df 10? Give the reason in one sentence, then the mechanism behind it.',
          solution: [
            'Sol. One sentence: more squares make bigger typical sums, so the value leaving 5% above must march right.',
            'Now, the mechanism: the centre k rises one unit per df (1 to 10 across the table) and the spread √(2k) grows with it (√2 ≈ 1.41 up to √20 ≈ 4.47).',
            'So, both the balance point and its wobble enlarge — the sum\u2019s distribution shifts right and stretches, and the 0.05 tail point rides up and out: 3.841, 5.991, 7.815, 9.488, 11.070, 12.592, 14.067, 15.507, 16.919, 18.307.',
            'Check, the monotonicity: nothing in the mechanism ever pushes the tail point left as k grows, which is why the table rises without exception.',
            'Hence the growth is structural, not a tabular accident — and it is why the df row must be fixed before the statistic is compared.',
          ],
          answer: 'More squares make bigger typical sums (centre k, spread √(2k)), so the 0.05 tail point marches right, 3.841 → 18.307.' },
      ] },
      { level: 'L3', questions: [
        { q: 'For the dice register (observed 16, 18, 22, 21, 15, 18 at n = 110), compute the statistic Σ(O − E)²/E cell by cell and give its 4 dp value.',
          solution: [
            'Sol. The expected count is E = 110/6 = 18.3333, so the deviations O − E are −2.3333, −0.3333, 3.6667, 2.6667, −3.3333 and −0.3333.',
            'Now, the squares: 5.4444, 0.1111, 13.4444, 7.1111, 11.1111 and 0.1111 — signs gone, sizes kept.',
            'So, scaled by E, the six cells are 0.2970, 0.0061, 0.7333, 0.3879, 0.6061 and 0.0061 (4 dp each).',
            'Check, the exact total: each cell is (3O − 55)²/165, and the numerators 49, 1, 121, 64, 100, 1 sum to 336 — so the statistic is 336/165 = 2.0364 (4 dp); the rounded cells alone display-sum to 2.0365, the honest cost of rounding each cell separately.',
            'Hence the register\u2019s whole discrepancy from fairness prices at 2.0364.',
          ],
          figures: [{ svg: statDSol2(), caption: 'The six-cell arithmetic annotated: O, E = 18.3333, the deviation O − E, its square and the scaled cell (O − E)²/E per face, with the sum row 2.0364 and the exact fraction 336/165 beneath.' }],
          answer: 'Σ(O − E)²/E = 336/165 = 2.0364 (4 dp).' },
        { q: 'Explain why the dice register\u2019s degrees of freedom are 5, not 6 — and state the general rule the example instantiates.',
          solution: [
            'Sol. The six counts are NOT free: they must total the 110 rolls, so the six deviations (O − E) satisfy a constraint that kills one of them.',
            'Now, count the free pieces: once any five deviations are known, the sixth is forced — it must cancel the other five, since deviations from a fixed total sum to 0.',
            'So, five deviations vary freely: df 5, the row the table is read at; six faces never mean df 6.',
            'Check, the general rule: k categories with expected counts fixed by a hypothesis carry k − 1 freely varying deviations — the constraint is always the fixed total.',
            'Hence df = faces − 1 = 5, and the critical read at that row is 11.070 — the register\u2019s comparison number.',
          ],
          answer: 'df = 6 − 1 = 5: the counts must total 110, so only five deviations are free.' },
        { q: 'State the verdict of the dice teaser against its df 5 critical of 11.070, and name honestly which parts of the comparison this chapter owns and which it defers.',
          solution: [
            'Sol. The comparison: 2.0364 against 11.070 — the statistic sits far below the critical, under 19% of it.',
            'Now, the meaning: a fair die produces this much wander easily; nothing in the register embarrasses fairness, so these dice look fair.',
            'So, the ownership: this chapter priced the statistic (2.0364, by the six-cell arithmetic) and read the table (11.070 at df 5) — that is the full extent of what is claimed here.',
            'Check, the deferral: the decision craft — hypothesis statement, significance level, verdict wording — is ch. 7\u2019s testing machinery, named as a teaser in the prose.',
            'Hence the honest verdict: 2.0364 << 11.070, the dice look fair — and the formal test that sentence belongs to is the next testing chapter\u2019s to run.',
          ],
          answer: '2.0364 << 11.070 — these dice look fair; the statistic and the table are priced here, the verdict craft is ch. 7\u2019s.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Verify the identity F(1, d2) = t²(d2) at d2 = 5 using the register\u2019s numbers (F(1, 5) upper 0.05 critical 6.608; t(5) two-tail 0.05 critical 2.571), and explain the rounding honestly.',
          solution: [
            'Sol. Square the t critical: 2.571² = 6.6100 by hand at the printed 3 dp — a hair above the F cell.',
            'Now, the honest reconciliation: 2.571 is t itself ROUNDED; carried unrounded (2.5706…), the square lands on 6.608 at 3 dp — exactly the F(1, 5) cell.',
            'So, the identity holds at 3 dp: F(1, 5) = 6.608 = t(5)²(two-tail 0.05), the naive check\u2019s tiny gap being the rounding of t, not a failure of the identity.',
            'Check, the construction: a t variable is a standard normal over the square root of an independent chi-square(d2)/d2, so t² stacks chi-square(1) over chi-square(d2)/d2 — the F construction with d1 = 1.',
            'Hence one distribution in two costumes: a two-sided t critical at df 5 IS an F critical at (1, 5) — 6.608 either way.',
          ],
          answer: '2.571² = 6.608 at 3 dp with t carried unrounded — F(1, 5) = t(5)², one distribution in two costumes.' },
        { q: 'The F table gives F(5, 10) = 3.326 and F(10, 5) = 4.735. Explain why the same two numbers in swapped roles produce different criticals — the asymmetry law.',
          solution: [
            'Sol. The pair (d1, d2) is ordered: d1 prices how many squared surprises are averaged in the RATIO\u2019S top, d2 how many in its bottom.',
            'Now, the mechanism: a denominator averaged over more df is more tamed, and an untamed denominator whips the ratio — so the distribution\u2019s shape depends on which side carries the larger df.',
            'So, F(10, 5) puts the tamed 10-df average in the denominator and the wilder 5-df one on top, leaving the ratio unstable — hence the larger critical 4.735; F(5, 10) tames the bottom and reads 3.326.',
            'Check, the mean law agrees: E[F] = d2/(d2 − 2) depends on d2 alone — 1.25 at d2 = 10 versus 1.6667 at d2 = 5 — so swapping the pair moves the distribution\u2019s centre too.',
            'Hence numerator and denominator df are NOT interchangeable: same numbers, swapped roles, different distributions.',
          ],
          answer: 'The df pair is ordered — the denominator\u2019s df steers the ratio\u2019s stability (and its mean) — so 3.326 and 4.735 differ.' },
        { q: 'Price E[F] at d2 = 10 and d2 = 5 with the mean law, and state what the numbers say about the ratio\u2019s centre when the two variances are truly equal.',
          solution: [
            'Sol. The law, for d2 > 2: E[F] = d2/(d2 − 2).',
            'Now, the prices: at d2 = 10, E[F] = 10/8 = 1.25; at d2 = 5, E[F] = 5/3 = 1.6667 (4 dp) — and for the record, d2 = 8 gives 8/6 = 1.3333.',
            'So, the centre sits ABOVE 1 in both cases even when numerator and denominator variances are truly equal — the ratio\u2019s construction tilts it upward, not symmetrically around 1.',
            'Check, the tilt\u2019s decay: 1.6667 at d2 = 5, 1.3333 at d2 = 8, 1.25 at d2 = 10 — the excess over 1 shrinks as the denominator\u2019s df grows, easing toward 1.',
            'Hence the mean law prices the F ratio\u2019s asymmetry exactly: its centre depends on d2 alone and sits above 1, approaching 1 only as d2 grows.',
          ],
          answer: 'E[F] = 1.25 at d2 = 10 and 1.6667 at d2 = 5 — the ratio centres above 1, tilting less as d2 grows.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The variance-ratio register: machine A\u2019s s² = 14.0 (n1 = 6) against machine B\u2019s s² = 4.2 (n2 = 8). Compute the ratio, fix the df pair, and state the verdict against the upper-tail 0.05 critical — with the borderline caveat.',
          solution: [
            'Sol. The ratio: F = 14.0/4.2 = 3.3333 (4 dp) — A\u2019s sampled fills spread about 3.33 times wider than B\u2019s.',
            'Now, the df pair the sample sizes fix: (n1 − 1, n2 − 1) = (5, 7), so the table is read at F(5, 7).',
            'So, the upper-tail 0.05 critical there is 3.972, and 3.3333 < 3.972: the ratio sits inside the ordinary 95% — NOT significant at the 0.05 level.',
            'Check, the borderline: 3.3333 is 84% of 3.972 — a near-miss, the zone where a different sample of the same sizes could cross the line either way, so no strong claim is licensed in either direction.',
            'Hence the honest verdict: not significant, suggested-but-not-demonstrated — the figure\u2019s dot under the red line is the whole story.',
          ],
          figures: [{ svg: statDSol3(), caption: 'The register as one picture: the fraction 14.0/4.2 = 3.3333, its dot on the 0-to-5 line left of the red critical tick at 3.972, and the borderline gap shaded between them.' }],
          answer: 'F = 14.0/4.2 = 3.3333 < 3.972 at F(5, 7) — not significant, honestly borderline (84% of the critical).' },
        { q: 'Design the certification: what change to the sampling would shrink the F(5, 7) critical and give a true ratio near 3.33 a chance to clear it? Name the mechanism honestly — no new numbers.',
          solution: [
            'Sol. The lever is SAMPLE SIZE, not the ratio: the true variances are whatever they are, so the register must earn smaller criticals.',
            'Now, the df arithmetic: more fills per machine make larger n1 and n2, hence larger dfs (n1 − 1, n2 − 1) for the same comparison.',
            'So, the F table\u2019s criticals shrink as the dfs grow — the same march the chi-square table ran, read in reverse — and a true ratio near 3.33 would eventually clear a shrunken threshold.',
            'Check, what is NOT claimed: no new numbers are quoted here — the exact criticals at larger dfs, and the probability of clearing them, are ch. 7\u2019s power machinery, named as a forward pointer.',
            'Hence the design: enlarge both samples, shrink the critical, and let a real difference surface — the mechanism is sample size\u2019s, and its craft is ch. 7\u2019s.',
          ],
          answer: 'Larger n1 and n2 → larger dfs → smaller F criticals, so a true ratio near 3.33 can clear them — the power idea, ch. 7\u2019s to formalise.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove that E[chi-square(k)] = k using E[Z²] = 1 and independence, naming exactly where each assumption is spent.',
          solution: [
            'Sol. Unfold by the construction law: chi-square(k) is Z₁² + … + Z_k² for k independent standard normals.',
            'Now, add the centres: $\\mathbb{E}[\\chi^2_k] = \\mathbb{E}[Z_1^2] + \\cdots + \\mathbb{E}[Z_k^2]$ — linearity of expectation, which needs NO independence.',
            'So, each atom contributes $\\mathbb{E}[Z^2] = 1$ (from the variance identity: $1 + 0^2$), giving k identical terms that sum to k.',
            'Check, where independence IS spent: nowhere in the mean — it is spent in the variance law (Var = 2k), where the cross-terms must vanish for the spreads to add.',
            'Hence E[chi-square(k)] = k: the centre is the atom\u2019s 1 counted k times, by linearity alone.',
          ],
          answer: 'E[chi-square(k)] = k × E[Z²] = k — linearity alone; independence is spent only in the variance law.' },
        { q: 'Essay. Why does the chi-square family own COUNTS while the F family owns VARIANCE RATIOS? Give the division of labour through the squared-deviation versus squared-normal census, with no new numeric claims.',
          solution: [
            'Sol. Both families price squared things, but the squares answer different questions: chi-square sums squared STANDARDISED surprises of one register; F ratios the squared spreads of TWO registers.',
            'Now, the count side: a category count is a total of independent trials, its deviation from expectation is one standardised surprise, and the register\u2019s whole mismatch is a SUM of squared surprises — the chi-square construction to the letter (the dice register\u2019s 2.0364 is exactly such a sum).',
            'So, the ratio side: comparing two variances must cancel their shared units, and a ratio of averaged squared spreads — each side a chi-square divided by its own df — is the scale-free object; that is the F construction (the machine register\u2019s 14.0/4.2 = 3.3333 is exactly such a ratio).',
            'Check, the census: one register of deviations → sum → chi-square; two registers of spreads → ratio of averages → F — the two operations exhaust the two questions the testing chapters ask of categorical and spread data.',
            'Hence the division of labour is structural, not conventional: sums of squared standardised surprises belong to chi-square, ratios of averaged squared spreads belong to F — and ch. 7 spends each on its own question.',
          ],
          answer: 'Chi-square owns counts (a SUM of squared standardised deviations); F owns variance ratios (a RATIO of averaged squared spreads) — structural, not conventional.' },
      ] },
    ] },

    /* ============================ quiz ============================== */
    { kind: 'quiz', title: 'Check yourself — chi-square and F introduced', items: [
      { q: 'If Z is a standard normal random variable, the distribution of Z² is…',
        options: [
          'normal, with mean 0 and variance 2',
          'chi-square with 1 degree of freedom — mean 1, variance 2',
          'chi-square with 2 degrees of freedom — mean 2, variance 4',
          'exponential, living on the whole real line',
          'uniform on the positive half-line',
        ],
        answer: 1,
        explain: 'Z² is one squared standard normal — the df 1 atom, whose mean E[Z²] = 1 and variance E[Z⁴] − 1 = 2 the lesson\u2019s derivation computed. Option 0 keeps the normal\u2019s name, but squaring destroys the bell\u2019s symmetry and its variance; option 2 double-counts the df (one square carries 1, not 2, degrees of freedom); option 3 is wrong twice over — the distribution lives on x > 0 only, so it cannot span the whole real line; option 4 has the positive half-line right but the flat shape wrong, since small squares are common and large ones rare.' },
      { q: 'A count register has 6 categories and n = 110 observed rolls. To read its upper-tail 0.05 chi-square critical, you enter…',
        options: [
          'the row n = 110 and the column headed 0.05',
          'the row df = categories − 1 = 5 and the column headed 0.05, reading out 11.070',
          'the row df = 6, one degree per face',
          'any row at all — the critical depends only on the tail probability',
          'the column headed n and the row headed 0.05',
        ],
        answer: 1,
        explain: 'The table\u2019s only key is df, fixed by the register\u2019s structure: six deviations would be six, but the counts must total 110, so only five vary freely — row df 5, column 0.05, cell 11.070. Option 0 imports n where it does not belong (there is no sample-size column; n prices the expected counts); option 2 forgets the total constraint that kills one df; option 3 ignores that the row is everything — 3.841 at df 1 and 18.307 at df 10 are different thresholds at the same 0.05; option 4 swaps the table\u2019s two keys entirely.' },
      { q: 'The dice register (counts 16, 18, 22, 21, 15, 18; n = 110) prices at 2.0364 with df 5, and the df 5 critical is 11.070. The honest verdict is…',
        options: [
          'the dice are unfair, because the statistic 2.0364 exceeds 2',
          'the dice are unfair, because the statistic is positive',
          'no verdict can even be approached without ch. 7\u2019s machinery',
          'the statistic sits far below the critical — these dice look fair, with the formal decision craft honestly deferred to ch. 7',
          'the dice are fair because every face came up at least 15 times',
        ],
        answer: 3,
        explain: 'The comparison this chapter owns is 2.0364 << 11.070: a fair die produces this much wander easily, so the register shows nothing embarrassing — and the formal test vocabulary is named as ch. 7\u2019s. Option 0 compares the statistic to the wrong yardstick (2 is not the critical; 11.070 is); option 1 mistakes positivity for evidence — the statistic is a sum of squares and is ALWAYS positive; option 2 overstates the deferral — pricing the statistic and reading the table are exactly what this chapter did; option 4 substitutes an eyeball rule (all counts at least 15) for the register\u2019s actual priced discrepancy.' },
      { q: 'The identity linking the F and t families at one numerator degree of freedom says…',
        options: [
          'F(1, d2) equals the square of t(d2) — verified by 6.608 = 2.571² at d2 = 5',
          'F(1, d2) equals t(d2) itself, unsquared',
          'F(1, d2) equals the square root of t(d2)',
          'F(d1, d2) equals t(d2)² for every numerator df d1, not just d1 = 1',
          'F(1, d2) equals t(d2)² only when d2 = 1 as well',
        ],
        answer: 0,
        explain: 'Squaring a t variable stacks chi-square(1) over chi-square(d2)/d2 — the F construction with numerator df 1 — and the register verifies it at d2 = 5: 2.571² carried unrounded is 6.608, the F(1, 5) cell. Option 1 forgets that t ranges over negatives while F lives on x > 0, so squaring is structural; option 2 inverts the operation; option 3 overreaches — with d1 > 1 the numerator averages d1 squares and is no longer one squared normal; option 4 invents a restriction the construction does not carry (the identity holds for every d2).' },
      { q: 'The F table lists F(5, 10) = 3.326 and F(10, 5) = 4.735. The reason the swapped pair gives different criticals is…',
        options: [
          'a typographical slip in one of the two cells',
          'the upper-tail probability differs between the two entries',
          'larger numerator df always means a larger critical, whatever the denominator',
          'the F distribution is symmetric, so the cells differ only by rounding',
          'numerator and denominator df play different roles — the ratio\u2019s two ends are not interchangeable, so swapping them changes the distribution',
        ],
        answer: 4,
        explain: 'The pair (d1, d2) is ordered: the denominator\u2019s df steers how tamed the ratio\u2019s bottom is, and the mean law E[F] = d2/(d2 − 2) depends on d2 alone — 1.25 at d2 = 10 versus 1.6667 at d2 = 5 — so the two cells are genuinely different distributions. Option 0 slanders the table (the cells are computed and cross-checked); option 1 is false — both cells are upper-tail 0.05 reads; option 2 invents a monotone rule that the cell pair itself refutes (3.326 < 4.735 with the larger df on top); option 3 is doubly wrong — F is right-skewed at every df pair, and a rounding gap cannot explain 3.326 versus 4.735.' },
    ] },
  ],
}


/* ==================================================================
 * the chapter export — statistics ch.5, COMPLETE
 * ================================================================== */

export const chapter5: Chapter = {
  number: 5,
  slug: 'probability-meets-data',
  title: 'Probability Meets Data: Sampling Distributions',
  summary:
    'The bridge from Probability Theory: random sampling done honestly, the sample mean as a random variable, the standard error, the sampling distribution of the mean for large samples (the central limit theorem APPLIED — its proof remaining Probability Theory’s promise), the finite-population correction, Student’s t introduced for small samples with its story verified (Gosset, 1908), and the chi-square and F distributions introduced as the tables the testing chapters will spend. Quiz keys pairwise distinct across the whole book and library-fresh. STUDY-NEVER-REPRODUCE: everything below is OUR OWN arithmetic on the pinned registers.',
  status: 'complete',
  lessons: [lessonStatA, lessonStatB, lessonStatC, lessonStatD],
}
