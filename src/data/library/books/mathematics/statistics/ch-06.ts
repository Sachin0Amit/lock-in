import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Statistics — chapter 6 "Estimation and Confidence"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 56, 2026-12-28 — the ALL-SUBJECTS
 * rotation slot 1's mathematics visit completed from the run-55 staged
 * ground; the STATE-time collision checks were NEGATIVE — the figures lane
 * is on elementary-algebra and every sibling pointer read clean; no dedicated
 * statistics sibling exists. Seats A/B/D staged by swarm agents on the banked
 * specs; seat C ORCHESTRATOR-WRITTEN on its spec after the wave and two solo
 * relaunches died empty — the run-42 standing empty-death ladder. Helpers
 * statA..statD with disjoint prefixes.)
 *
 * THE PIN REGISTER: docs/research/stat-ch06-wip/pin_check_stat6.py
 * (131/131 GREEN, run BEFORE any prose; closed forms df 1-2 + symmetric
 * Simpson df>=3, scipy cross-checked 12/12; the engine caught 4 real pin
 * slips + the Simpson infinite-tail bug before any prose). Pinned census
 * this chapter: the die census carried (mu 3.5, sigma² 35/12 = 2.9167,
 * sigma 1.7078); the {2,4,6} sample register (xbar 4.0, sum sq dev 8, s²
 * 4 with n-1 vs 2.6667 with n); the algebra identity 8.75 − 0.75 = 8;
 * the exact 36-ordered-pair enumeration (E[xbar] 3.5 EXACT, E[s²] 2.9167
 * with n-1 vs 1.4583 with n); the bias ladder (n-1)/n = 0.5, 0.75, 0.8889,
 * 0.9722, 0.99; the 216-triple median-vs-mean efficiency census (Var mean
 * 0.9722 vs Var median 1.8796, relative efficiency 0.5172, E[median] 3.5);
 * the Chebyshev consistency ladder 0.4667/0.1167/0.0292 vs the normal
 * approximation 0.0034 at n=100 (z 2.9277); the z* census (90% 1.6449,
 * 95% 1.9600 erf-exact 1.959964, 99% 2.5758); the sugar-bag register
 * (sigma 5 g, n 25, xbar 502 g: SE 1.0; intervals 90% [500.355, 503.645],
 * 95% [500.04, 503.96], 99% [499.424, 504.576]; widths 3.2898/3.92/5.1516);
 * the width ladder 3.92/1.96/0.98 at n 25/100/400; the capture identity
 * 2*Phi(1.959964) − 1 = 0.95 exactly; the t* table df 1..10 (12.706 ..
 * 2.228), df 30 2.042, df 100 1.984; the fattening ratios 1.4166/1.1542/
 * 1.0420/1.0122 at df 4/9/30/100; the brewing register (fills {501.2,
 * 498.7, 500.3, 499.8}: xbar 500.0, s² 1.0867, s 1.0424, SE 0.5212, 95%
 * CI [498.3413, 501.6587], 90% CI [498.7734, 501.2266]); the seedling
 * register (240/400: p-hat 0.6, SE 0.0245, margin 0.0480, CI [0.5520,
 * 0.6480]); the rare-event register (1/40: p-hat 0.025, Wald SE 0.0247,
 * margin 0.0484, Wald CI [−0.0234, 0.0734] with the negative lower end
 * NAMED); the Wilson register (center 0.0666, half-width 0.0622, CI
 * [0.0044, 0.1288]); the plus-four register (p-tilde 3/44 = 0.0682, SE
 * 0.0380, CI [−0.0063, 0.1427]); the sample-size ladder (worst case
 * p = 0.5, ROUND UP: 385/1068/1537/9604 at m 0.05/0.03/0.025/0.01; the
 * quadruple law 385 → 1537; prior-p raw 1024.4267 → 1025, 43 studies
 * saved); the mean design version (raw 96.04 → 97 at m 1; raw 384.16 →
 * 385 at m 0.5); the polling standard (±3 points = n 1068); the binomial
 * capture census (P(exactly 95 of 100) = 0.1800; P(≥97) = 0.2578; P(≤92)
 * = 0.1280; P(93..96) = 0.6142); the individuals-vs-mean contrast (CI
 * width 3.92 vs band width 19.6 — ratio exactly 5); the price register
 * (99%/95% width 1.3142, 99/90 1.5659); the three hypothetical die
 * intervals at n = 64 (SE 0.2135, margin 0.4184: [2.8616, 3.6984] and
 * [3.4816, 4.3184] capture, [2.6316, 3.4684] misses).
 * Quiz keys — A [1,2,3,1,4]; B [1,3,3,4,2]; C [3,0,0,4,1]; D [1,4,4,3,0]
 * — pairwise distinct across the WHOLE book (ch.1-5's eighteen included)
 * and FREE against the LIVE shipped bank (the run-55 probe, census dumped
 * 1152 lessons, 810 distinct keys).
 * Official ground: OpenStax Introductory Statistics 2e ch.8 (the
 * confidence-interval chapter — CC BY, cited as ground, reproduced
 * nowhere) and the IIT JAM MS 2026 syllabus Section 9 'Estimation' (the
 * official JAM 2026 MS syllabus PDF, transcribed verbatim in SOURCE_LOG).
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 */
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

/* ==================================================================
 * seat C — lesson 6.3 'Proportions and Sample Size'
 * Statistics ch.6 'Estimation and Confidence'
 * (EXAM-GAP LANE RUN 56 — ORCHESTRATOR DIRECT-WRITE: the swarm wave
 * and both solo relaunches died empty, no staged remains; the run-42
 * standing empty-death ladder, the eng-RUN-31/cs-RUN-69 precedent,
 * applies. Written on the banked spec by the orchestrator.)
 *
 * Every arithmetic fact below is pinned in
 * docs/research/stat-ch06-wip/pin_check_stat6.py (131/131 GREEN, run
 * BEFORE any prose and re-verified live this session): the seedling
 * register (240 of 400 germinate — p-hat 0.6, SE 0.0245, 95% margin
 * 0.0480, CI [0.5520, 0.6480]), the rare-event register (1 of 40 —
 * p-hat 0.025, Wald SE 0.0247, margin 0.0484, Wald CI [-0.0234,
 * 0.0734] with its NEGATIVE lower end named honestly), the Wilson
 * score register (center 0.0666, half-width 0.0622, CI [0.0044,
 * 0.1288] — all positive), the plus-four register (p-tilde 3/44 =
 * 0.0682, SE 0.0380, CI [-0.0063, 0.1427]), the sample-size ladder
 * (worst case p = 0.5, z = 1.96, ROUND UP: 385 at m 0.05, 1068 at
 * m 0.03, 1537 at m 0.025, 9604 at m 0.01 — the quadruple law
 * 385 -> 1537 priced), the prior-p saving (raw 1024.4267 -> 1025,
 * 43 studies fewer than the worst case), the mean version (sigma 5:
 * raw 96.04 -> 97 at m 1; raw 384.16 -> 385 at m 0.5) and the polling
 * register (n = 1068 is the 'plus or minus 3 points' industry
 * standard at 95%). Quiz key C: [3, 0, 0, 4, 1].
 * Ground: OpenStax Introductory Statistics 2e ch.8 (the proportion
 * interval section) — cited as ground, reproduced nowhere; IIT JAM
 * MS 2026 Section 9 prices the confidence-coefficient language.
 * STUDY-NEVER-REPRODUCE: every sentence, figure, Illustration,
 * exercise and quiz item below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the vivid figure palette — warm hues only)   */
/* ------------------------------------------------------------------ */
const cc = {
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
  x: number, y: number, s: string, size = 12, fill = cc.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="${cc.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rC(x)}" y="${rC(y)}" font-family="${fC}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const statCLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cc.ink, w = 2, dash = '',
): string =>
  `<line x1="${rC(x1)}" y1="${rC(y1)}" x2="${rC(x2)}" y2="${rC(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statCDot = (x: number, y: number, color = cc.orange, r = 4): string =>
  `<circle cx="${rC(x)}" cy="${rC(y)}" r="${r}" fill="${color}"/>`

const statCRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${rC(x)}" y="${rC(y)}" width="${rC(w)}" height="${rC(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const statCArrow = (x1: number, y1: number, x2: number, y2: number, color = cc.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return statCLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rC(x2)},${rC(y2)} ${rC(bx + px * 4)},${rC(by + py * 4)} ${rC(bx - px * 4)},${rC(by - py * 4)}" fill="${color}"/>`
}

const statCArr2 = (x1: number, y1: number, x2: number, y2: number, color = cc.amber, w = 1.8, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const head = (hx: number, hy: number, dir: number) => {
    const bx = hx - ux * 9 * dir, by = hy - uy * 9 * dir
    return `<polygon points="${rC(hx)},${rC(hy)} ${rC(bx + px * 4)},${rC(by + py * 4)} ${rC(bx - px * 4)},${rC(by - py * 4)}" fill="${color}"/>`
  }
  return statCLine(x1 + ux * 7, y1 + uy * 7, x2 - ux * 7, y2 - uy * 7, color, w, dash) +
    head(x1, y1, 1) + head(x2, y2, -1)
}

const statCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figure 1 — the seedling interval on a proportion axis          */
/* ------------------------------------------------------------------ */
const statCFig1 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 240, cc.white, cc.white, 1.2, 0))
  p.push(statCTxt(200, 18, 'THE SEEDLING INTERVAL: 240 OF 400 GERMINATE', 12, cc.tealInk, 'middle', '700'))
  // axis maps p in [0.45, 0.75] to x in [40, 376]
  const X = (v: number): number => 40 + (v - 0.45) * 1120
  p.push(statCArrow(40, 160, 376, 160, cc.ink, 2))
  for (const t of [0.5, 0.6, 0.7]) {
    p.push(statCLine(X(t), 156, X(t), 164, cc.ink, 1.6))
    p.push(statCTxt(X(t), 178, `${t.toFixed(1)}`, 11, cc.ink, 'middle'))
  }
  p.push(statCTxt(376, 178, 'p', 12, cc.ink, 'middle', '700'))
  // the 95% interval bar [0.5520, 0.6480]
  p.push(statCRect(X(0.552), 106, X(0.648) - X(0.552), 20, cc.panel2, cc.structure, 1.8, 4))
  p.push(statCTxt(X(0.552) - 6, 120, '0.5520', 11, cc.ink, 'end', '700'))
  p.push(statCTxt(X(0.648) + 6, 120, '0.6480', 11, cc.ink, 'start', '700'))
  // the p-hat dot
  p.push(statCLine(X(0.6), 96, X(0.6), 140, cc.amber, 1.8, '4 3'))
  p.push(statCDot(X(0.6), 116, cc.orange, 5))
  p.push(statCTxt(X(0.6), 92, 'p-hat = 0.6', 11.5, cc.amber, 'middle', '700'))
  // the width double arrow
  p.push(statCArr2(X(0.552), 146, X(0.648), 146, cc.structure, 1.6))
  p.push(statCTxt(X(0.6), 200, '95% interval [0.5520, 0.6480] — width 0.0960', 11, cc.teal, 'middle'))
  p.push(statCTxt(X(0.6), 214, 'margin 0.0480 each side of p-hat', 11, cc.teal, 'middle'))
  p.push(statCTxt(372, 60, 'true p', 11, cc.amber, 'end', '700'))
  p.push(statCTxt(372, 74, 'lives here?', 11, cc.amber, 'end', 'normal', 'italic'))
  p.push(statCTxt(200, 230, 'the interval is OUR net; the true share p is the fish we cannot see', 11, cc.mid, 'middle', 'normal', 'italic'))
  return statCSvg(400, 240, 'A proportion axis from 0.45 to 0.75 with the p-hat dot at 0.6 and the 95 percent confidence bar spanning 0.5520 to 0.6480, width 0.0960, the unknown true share marked with a question at the axis end', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the Wald failure picture (1 of 40)                  */
/* ------------------------------------------------------------------ */
const statCFig2 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 240, cc.white, cc.white, 1.2, 0))
  p.push(statCTxt(200, 18, 'ONE GERMINATED OF 40: WALD BREAKS THE BOUNDARY', 12, cc.tealInk, 'middle', '700'))
  // axis maps p in [-0.05, 0.15] to x in [40, 376]
  const X = (v: number): number => 40 + (v + 0.05) * 1680
  // the impossible zone p < 0
  p.push(`<rect x="40" y="58" width="${rC(X(0) - 40)}" height="140" fill="${cc.red}" fill-opacity="0.12"/>`)
  p.push(statCLine(X(0), 58, X(0), 198, cc.red, 1.8, '5 4'))
  p.push(statCTxt(X(0) + 4, 208, '0', 11.5, cc.red, 'middle', '700'))
  p.push(statCTxt(70, 208, 'impossible zone', 11, cc.red, 'middle', '700'))
  // the Wald bar [-0.0234, 0.0734] — sticks LEFT of zero
  p.push(statCRect(X(-0.0234), 84, X(0.0734) - X(-0.0234), 20, cc.white, cc.red, 1.8, 4))
  p.push(statCTxt(X(-0.0234) - 4, 98, '−0.0234', 11, cc.red, 'end', '700'))
  p.push(statCTxt(X(0.0734) + 6, 98, 'Wald [−0.0234, 0.0734]', 11, cc.red, 'start', '700'))
  // the Wilson bar [0.0044, 0.1288] — fully in bounds
  p.push(statCRect(X(0.0044), 138, X(0.1288) - X(0.0044), 20, cc.panel2, cc.structure, 1.8, 4))
  p.push(statCTxt(178, 132, 'Wilson [0.0044, 0.1288]', 11, cc.ink, 'start', '700'))
  // the p-hat dot at 0.025
  p.push(statCLine(X(0.025), 74, X(0.025), 172, cc.amber, 1.8, '4 3'))
  p.push(statCDot(X(0.025), 121, cc.orange, 5))
  p.push(statCTxt(X(0.025), 66, 'p-hat = 0.025', 11.5, cc.amber, 'middle', '700'))
  p.push(statCArrow(40, 178, 376, 178, cc.ink, 2))
  p.push(statCTxt(200, 226, 'the Wald bar walks past zero; the Wilson bar stays inside the world', 11, cc.mid, 'middle', 'normal', 'italic'))
  return statCSvg(400, 240, 'A proportion axis from minus 0.05 to 0.15 showing the Wald interval bar crossing into the shaded impossible zone left of zero at minus 0.0234 while the Wilson interval bar from 0.0044 to 0.1288 stays fully inside the legal range, both centered near the p-hat dot at 0.025', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the sample-size ladder (sqrt scale)                 */
/* ------------------------------------------------------------------ */
const statCFig3 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 240, cc.white, cc.white, 1.2, 0))
  p.push(statCTxt(200, 18, 'THE SAMPLE-SIZE LADDER: PRECISION COSTS DATA', 12, cc.tealInk, 'middle', '700'))
  // sqrt-scaled bars: n 385, 1537, 9604 at m 0.05, 0.025, 0.01
  const rungs = [
    { m: '0.05', n: '385', v: 385, x: 120 },
    { m: '0.025', n: '1537', v: 1537, x: 200 },
    { m: '0.01', n: '9604', v: 9604, x: 280 },
  ]
  for (const rg of rungs) {
    const h = 14 + Math.sqrt(rg.v) * 1.4
    p.push(statCRect(rg.x - 26, 196 - h, 52, h, cc.panel2, cc.structure, 1.8, 3))
    p.push(statCTxt(rg.x, 196 - h - 8, rg.n, 11.5, cc.ink, 'middle', '700'))
    p.push(statCTxt(rg.x, 212, `m = ${rg.m}`, 11, cc.amber, 'middle', '700'))
  }
  p.push(statCLine(60, 196, 340, 196, cc.ink, 2))
  p.push(statCTxt(200, 232, 'bar height drawn on a square-root scale — the ladder really is a cliff', 11, cc.mid, 'middle', 'normal', 'italic'))
  p.push(statCTxt(340, 88, 'n = studies', 11, cc.teal, 'end', '700'))
  p.push(statCTxt(340, 104, 'you must run', 11, cc.teal, 'end', 'normal'))
  return statCSvg(400, 240, 'Three rising bars on a square-root scale showing the worst-case sample size 385 at margin 0.05, 1537 at margin 0.025 and 9604 at margin 0.01, the cost of precision drawn as a ladder', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — worst case vs prior guess                           */
/* ------------------------------------------------------------------ */
const statCFig4 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 240, cc.white, cc.white, 1.2, 0))
  p.push(statCTxt(200, 18, 'KNOWING A LITTLE SAVES 43 STUDIES', 12, cc.tealInk, 'middle', '700'))
  // two bars: worst case 1068 vs prior p-hat 0.6 -> 1025 (m = 0.03)
  const H = (n: number): number => (n / 1068) * 130
  p.push(statCRect(110, 196 - H(1068), 70, H(1068), cc.panel, cc.orange, 1.8, 3))
  p.push(statCTxt(145, 196 - H(1068) - 8, '1068', 11.5, cc.orange, 'middle', '700'))
  p.push(statCTxt(145, 212, 'worst case', 11, cc.ink, 'middle', '700'))
  p.push(statCTxt(145, 226, '(no guess)', 11, cc.mid, 'middle'))
  p.push(statCRect(230, 196 - H(1025), 70, H(1025), cc.panel2, cc.structure, 1.8, 3))
  p.push(statCTxt(265, 196 - H(1025) - 8, '1025', 11.5, cc.ink, 'middle', '700'))
  p.push(statCTxt(265, 212, 'prior guess', 11, cc.ink, 'middle', '700'))
  p.push(statCTxt(265, 226, 'p-hat 0.6', 11, cc.mid, 'middle'))
  // the saving bracket
  const yTop = Math.min(196 - H(1068), 196 - H(1025)) - 18
  p.push(statCArr2(180, yTop, 230, yTop, cc.amber, 1.8))
  p.push(statCTxt(205, yTop - 6, '43 fewer', 11.5, cc.amber, 'middle', '700'))
  return statCSvg(400, 240, 'Two bars comparing the worst-case sample size 1068 against 1025 when a prior guess of 0.6 is available at margin 0.03, with a bracket marking 43 fewer studies', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 1 — the SE computation, annotated                   */
/* ------------------------------------------------------------------ */
const statCSol1 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 170, cc.white, cc.white, 1.2, 0))
  p.push(statCTxt(200, 20, 'SE = √( p-hat × (1 − p-hat) ÷ n )', 13, cc.ink, 'middle', '700'))
  p.push(statCArr2(196, 30, 120, 58, cc.amber, 1.5))
  p.push(statCTxt(120, 70, 'p-hat = 0.6', 11.5, cc.amber, 'middle', '700'))
  p.push(statCArr2(210, 30, 250, 58, cc.amber, 1.5))
  p.push(statCTxt(250, 70, '1 − 0.6 = 0.4', 11.5, cc.amber, 'middle', '700'))
  p.push(statCArr2(230, 30, 330, 58, cc.amber, 1.5))
  p.push(statCTxt(330, 70, 'n = 400', 11.5, cc.amber, 'middle', '700'))
  p.push(statCRect(70, 92, 260, 30, cc.panel2, cc.structure, 1.6, 4))
  p.push(statCTxt(200, 112, '√(0.6 × 0.4 ÷ 400) = √0.0006 = 0.0245', 12, cc.ink, 'middle', '700'))
  p.push(statCTxt(200, 148, 'the wobble of a 400-seed share is about 2.45 share-points', 11, cc.teal, 'middle'))
  return statCSvg(400, 170, 'The standard error computation for the seedling register annotated: the square root of 0.6 times 0.4 divided by 400 equals the square root of 0.0006 which is 0.0245', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 2 — the raw-to-ceiling round-up ladder              */
/* ------------------------------------------------------------------ */
const statCSol2 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 190, cc.white, cc.white, 1.2, 0))
  p.push(statCTxt(200, 20, 'THE ROUND-UP LAW: NEVER TRUNCATE A SAMPLE SIZE', 12, cc.tealInk, 'middle', '700'))
  const rows = [
    { raw: 'raw 384.16', ceil: 'ceiling 385', y: 48 },
    { raw: 'raw 1067.1111', ceil: 'ceiling 1068', y: 92 },
    { raw: 'raw 1536.64', ceil: 'ceiling 1537', y: 136 },
  ]
  for (const row of rows) {
    p.push(statCRect(40, row.y - 14, 170, 28, cc.panel2, cc.structure, 1.6, 4))
    p.push(statCTxt(125, row.y + 5, row.raw, 11.5, cc.ink, 'middle'))
    p.push(statCArrow(216, row.y, 248, row.y, cc.amber, 1.8))
    p.push(statCRect(254, row.y - 14, 110, 28, cc.panel, cc.orange, 1.6, 4))
    p.push(statCTxt(309, row.y + 5, row.ceil, 11.5, cc.orange, 'middle', '700'))
  }
  p.push(statCTxt(200, 178, '0.84 of a study is not a study — round UP or your margin silently grows', 11, cc.teal, 'middle'))
  return statCSvg(400, 190, 'Three rows showing raw sample sizes 384.16, 1067.1111 and 1536.64 each rounded up to the ceilings 385, 1068 and 1537, the round-up law drawn', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 3 — the quadruple law priced                        */
/* ------------------------------------------------------------------ */
const statCSol3 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 170, cc.white, cc.white, 1.2, 0))
  p.push(statCTxt(200, 20, 'HALVING THE MARGIN QUADRUPLES THE STUDY', 12, cc.tealInk, 'middle', '700'))
  // bars proportional to 385 and 1537
  const H = (n: number): number => (n / 1537) * 100
  p.push(statCRect(80, 140 - H(385), 80, H(385), cc.panel2, cc.structure, 1.8, 3))
  p.push(statCTxt(120, 140 - H(385) - 8, '385', 11.5, cc.ink, 'middle', '700'))
  p.push(statCTxt(120, 156, 'm = 0.05', 11, cc.amber, 'middle', '700'))
  p.push(statCRect(240, 140 - H(1537), 80, H(1537), cc.panel, cc.orange, 1.8, 3))
  p.push(statCTxt(280, 140 - H(1537) - 8, '1537', 11.5, cc.orange, 'middle', '700'))
  p.push(statCTxt(280, 156, 'm = 0.025', 11, cc.amber, 'middle', '700'))
  p.push(statCArr2(170, 90, 230, 90, cc.amber, 1.8))
  p.push(statCTxt(200, 80, '× 4', 13, cc.amber, 'middle', '700'))
  p.push(statCTxt(200, 168, 'margin halved 0.05 to 0.025: 385 seeds become 1537 seeds', 11, cc.teal, 'middle'))
  return statCSvg(400, 170, 'Two proportional bars showing 385 studies at margin 0.05 quadrupling to 1537 studies when the margin halves to 0.025, the quadruple law priced', p.join(''))
}

export const lessonStatC: Lesson = {
  id: 'stat-proportions-and-sample-size',
  number: '6.3',
  title: 'Proportions and Sample Size',
  prerequisites: ['stat-confidence-intervals-for-means', 'stat-the-sample-mean-as-a-random-variable'],
  concepts: [
    'sample proportion',
    'Wald interval',
    'Wilson score interval',
    'plus-four',
    'margin of error',
    'sample size',
    'worst case',
    'round-up law',
  ],
  objectives: [
    'Compute a sample proportion p-hat and its standard error, and wrap both into a 95% interval you can read aloud.',
    'Name exactly why the Wald interval breaks for a rare share — and check the break on the 1-of-40 register.',
    'Apply the two repairs, Wilson and plus-four, and pick the right one for a dashboard or a quick tally.',
    'Design a study backwards: from a chosen margin m to the sample size n, with the worst case and the round-up law.',
    'Price the tradeoff honestly — halving the margin costs four times the study, and knowing a little p saves studies.',
  ],
  sources: ['openstax-intro-stats-ci', 'jam-ms-2026-syllabus'],
  blocks: [
    /* ============================ section 1 ========================= */
    { kind: 'heading', text: 'Estimating a Share' },
    { kind: 'para', text: 'Suppose a jar holds hundreds of cookies. Some have raisins. You cannot check every cookie. So you pull out a handful and count. Say 12 of your 20 cookies have raisins. Your guess for the whole jar is 12 out of 20 — a share. A share of "yes" answers is called a **sample proportion**. It is one number that stands for a whole jar you never fully saw.' },
    { kind: 'para', text: 'This lesson asks the same question lesson 6.2 asked about means. One guess wobbles. So we wrap it in an honest range. The tool is the same — estimate plus margin — but the engine underneath changes, because a share is not a mean. A share comes from counting. Its wobble follows the binomial law you met in Probability Theory, and that law gives the spread a new formula. Let us walk the new formula on a real census.' },
    { kind: 'para', text: 'A nursery plants 400 seeds. Later, 240 sprout. The sample share is $\\hat{p} = 240/400 = 0.6$. Six of every ten seeds made it. How much can this 0.6 wobble? The **standard error** of a share is $\\sqrt{\\hat{p}(1-\\hat{p})/n}$. Feed in our numbers: $\\sqrt{0.6 \\times 0.4 / 400} = \\sqrt{0.0006} = 0.0245$. Tiny sentence, big meaning: a 400-seed share wobbles about 0.0245 from study to study.' },
    { kind: 'para', text: 'Now build the interval exactly as lesson 6.2 taught. Take 1.96 standard errors. $1.96 \\times 0.0245 = 0.0480$. That is the **margin of error** — the honesty margin. Add and subtract it around 0.6. The 95% interval is $[0.5520,\\ 0.6480]$. In plain words: our best guess is 60%, and the honest range runs from about 55% to 65%. The table below shows every number in one line.' },
    { kind: 'table', caption: 'The seedling register, walked number by number: 240 of 400 seeds sprouted, so p-hat = 0.6, the standard error is 0.0245, the 95% margin is 0.0480, and the interval is [0.5520, 0.6480].', head: ['Piece', 'Value', 'Where it comes from'], rows: [
      ['sample size n', '400', 'the seeds planted and checked'],
      ['successes x', '240', 'the seeds that sprouted'],
      ['p-hat', '0.6', '240 ÷ 400'],
      ['standard error', '0.0245', '√(0.6 × 0.4 ÷ 400) = √0.0006'],
      ['z∗ at 95%', '1.96', 'the dial setting from lesson 6.2'],
      ['margin of error', '0.0480', '1.96 × 0.0245'],
      ['95% interval', '[0.5520, 0.6480]', '0.6 ± 0.0480'],
    ] },
    { kind: 'figure', caption: 'The seedling interval on a proportion axis: the p-hat dot sits at 0.6, the 95% bar spans 0.5520 to 0.6480 (width 0.0960), and the true share p stays out of sight past the right edge — the fish our net may or may not hold.', svg: statCFig1() },
    { kind: 'callout', tone: 'definition', title: 'Sample proportion, formally', text: 'A statistic is said to be the **sample proportion** when it equals the number of "successes" x in the sample divided by the sample size, $\\hat{p} = x/n$. For a binomial count with true share p, its mean is E[p-hat] = p and its variance is p(1−p)/n for independent draws, so its standard error is $\\sqrt{p(1-p)/n}$ — estimated by swapping the true p for the observed p-hat. In five-year-old words: count the yes-cookies, divide by all the cookies you drew, and the wobble of that share is biggest near half-and-half and smallest near all-yes or all-no.' },
    { kind: 'example', title: 'Wrap the seedling share in a 95% interval', steps: [
      'Sol. The count is 240 successes in 400 seeds, so the sample proportion is 240/400 = 0.6.',
      'Now, the standard error: √(0.6 × 0.4 ÷ 400) = √(0.24 ÷ 400) = √0.0006 = 0.0245.',
      'So, the 95% margin is 1.96 × 0.0245 = 0.0480 — the honesty margin either side.',
      'Check, the interval: 0.6 − 0.0480 = 0.5520 and 0.6 + 0.0480 = 0.6480, both inside 0-to-1.',
      'Hence the nursery reports: "about 60% sprout, honest range 55.2% to 64.8%."',
    ], answer: 'p-hat = 0.6, SE = 0.0245, 95% interval [0.5520, 0.6480]' },
    { kind: 'para', text: 'One more thing before the trouble. Why does the spread shrink as 1/√n, the same square-root law as means? Because 400 independent seeds act like 400 small votes. The variance of a share is p(1−p)/n — one p(1−p) per seed, divided by n seeds. Double the seeds and the wobble falls by √2, not by 2. The ladder you learned on means in chapter 5 repeats here, rung for rung. What does NOT repeat is where the formula can snap — and that is next.' },
    { kind: 'para', text: 'Look inside the spread term p(1−p) for a moment. Each seed is a tiny coin: it sprouts with chance p. Its yes-or-no outcome wobbles by p(1−p) — biggest at half-and-half (0.25) and shrinking to zero at the ends. So a share near 0.5 has the most room to disagree between studies, and a share near 0 or 1 has almost none. Almost — but the room it has is ALL of its size, and that is where the danger hides. The derivation below builds the whole formula from one seed upward, no magic in any line.' },
    { kind: 'derivation', title: 'The share\u2019s standard error, from one seed up', statement: 'Design law: the SE of a share is the binomial engine carried over the sample size \u2014 four one-line laws, no magic.', steps: [
      { label: 'One seed is a coin', explanation: 'A single seed sprouts with chance p, so its yes-or-no outcome carries the Bernoulli variance p(1\u2212p).', formula: 'Var(\\text{one seed}) = p(1-p)' },
      { label: 'n seeds are independent votes', explanation: 'Variances of independent draws add; n seeds carry n copies of the same small variance.', formula: 'Var(x) = n\\,p(1-p)' },
      { label: 'The share divides by n', explanation: 'p-hat = x/n scales a sum by 1/n, and a scaled variable\u2019s variance scales by the square of the factor.', formula: '\\hat{p} = x/n \\Rightarrow Var(\\hat{p}) = p(1-p)/n' },
      { label: 'Take the square root', explanation: 'The standard error is the root of the variance \u2014 back into share units, estimated with p-hat in place of p.', formula: 'SE(\\hat{p}) = \\sqrt{p(1-p)/n}' },
    ], result: '$SE = \\sqrt{p(1-p)/n}$ \u2014 estimated by swapping the true p for the observed p-hat' },

    /* ============================ section 2 ========================= */
    { kind: 'heading', text: 'When the Share Is Rare, Wald Breaks' },
    { kind: 'para', text: 'Now a sadder nursery. The gardener plants 40 seeds of a rare orchid. One sprouts. The sample share is 1/40 = 0.025. One seed in forty. The arithmetic of the last section runs the same way, so let us run it and watch.' },
    { kind: 'para', text: 'The standard error: $\\sqrt{0.025 \\times 0.975 / 40} = \\sqrt{0.000609375} = 0.0247$. Notice something odd already — this tiny share wobbles MORE than the big 0.6 share did (0.0247 versus 0.0245), because p(1−p) is largest near 0.5 and rare counts have huge relative wobble. The 95% margin: $1.96 \\times 0.0247 = 0.0484$. Now add and subtract around 0.025. Up: $0.025 + 0.0484 = 0.0734$, fine. Down: $0.025 - 0.0484 = -0.0234$.' },
    { kind: 'para', text: 'Stop there. The interval is $[-0.0234,\\ 0.0734]$. Read the lower end aloud: "the true share of sprouting seeds is minus 2.34 percent." That sentence is nonsense. You cannot sprout fewer than no seeds. A share lives between 0 and 1 — always, in every world. The formula just walked off the edge of the map.' },
    { kind: 'figure', caption: 'The Wald failure picture for 1 seedling in 40: the Wald bar [−0.0234, 0.0734] walks past zero into the shaded impossible zone, while the Wilson bar [0.0044, 0.1288] — one of the two repairs of the next section — stays fully inside the legal 0-to-1 world.', svg: statCFig2() },
    { kind: 'callout', tone: 'warn', title: 'The Wald interval can leave the world', text: 'The estimate ± z∗ × SE recipe (the **Wald interval**, named for Abraham Wald) is honest arithmetic with an honest weakness: it trusts a bell-shaped approximation that runs from minus infinity to plus infinity, while a share is boxed inside 0 and 1. Near the box edge — p-hat near 0 or 1, or small n — the bell sticks out past the wall and prints impossible numbers like a negative share. In five-year-old words: the ruler works in the middle of the paper, but near the edge of the paper it keeps measuring right off the page.' },
    { kind: 'para', text: 'Why does the bell stick out? The Wald interval is really the normal engine of chapter 5 borrowed for counts. A bell has tails forever. A share has hard walls at 0 and 1. When p-hat sits far from both walls — say 0.6 with 400 seeds — the wall is many standard errors away and the tails never reach it. When p-hat = 0.025 with 40 seeds, the lower wall sits less than two standard errors below the guess, the tail walks straight through it, and the nonsense prints. Two fixes exist. One bends the arithmetic to respect the walls. The other pads the count first. Both are next.' },
    { kind: 'para', text: 'Measure the closeness with relative wobble and it stings more. The rare share’s standard error is 0.0247 against a share of 0.025 — the wobble is 0.9874 of the thing itself, almost 100%. The seedling share wobbles 0.0408 of its 0.6, barely 4%. A rare count’s study-to-study dance is enormous RELATIVE to its size even when the absolute SE looks small. That is why rare rates are the classic place intervals break \u2014 the wall is close in absolute units exactly because the share is small.' },
    { kind: 'example', title: 'Show the 1-of-40 Wald break on the register', steps: [
      'Sol. One sprout in 40 seeds gives p-hat = 1/40 = 0.025.',
      'Now, the Wald standard error: √(0.025 × 0.975 ÷ 40) = √0.000609375 = 0.0247.',
      'So, the 95% margin is 1.96 × 0.0247 = 0.0484.',
      'Check, the two ends: upper 0.025 + 0.0484 = 0.0734 (legal); lower 0.025 − 0.0484 = −0.0234 (impossible).',
      'Hence the Wald interval [−0.0234, 0.0734] is unquotable — its lower end names a share that cannot exist.',
    ], answer: 'Wald 95% interval [−0.0234, 0.0734] — the lower end is negative, so the recipe has broken' },

    /* ============================ section 3 ========================= */
    { kind: 'heading', text: 'Two Repairs' },
    { kind: 'para', text: 'A broken interval needs a repair, and there are two good ones. The first is the grown-up fix: change the formula so the walls are built into the arithmetic. The second is the quick fix: pad the count with two imaginary successes and two imaginary failures before you start. Both keep the bar inside the 0-to-1 world. They differ in cost and in craft.' },
    { kind: 'para', text: 'The grown-up fix is the **Wilson score interval**. It re-centers the interval on a pulled-toward-half value and carries the boundary pressure inside the half-width. For our 1-of-40 register at 95%, it lands on center 0.0666 with half-width 0.0622 — the interval $[0.0044,\\ 0.1288]$. Look at that lower end: 0.0044, positive, legal. The Wilson bar in the figure above stayed inside the world with no manual patching. The walls are respected by construction, not by luck.' },
    { kind: 'callout', tone: 'definition', title: 'Wilson score interval, formally', text: 'An interval is said to be the **Wilson score interval** at confidence z∗ when its center is $(\\hat{p} + z^{\\ast 2}/2n)/(1 + z^{\\ast 2}/n)$ and its half-width is $z^{\\ast} \\sqrt{\\hat{p}(1-\\hat{p})/n + z^{\\ast 2}/4n^2}/(1 + z^{\\ast 2}/n)$. Unlike the Wald recipe it never quotes an endpoint outside 0-to-1 — the denominator grows exactly where the boundary crowds in. In five-year-old words: the Wilson bar is drawn with rubber ends that squash against the walls instead of poking through them.' },
    { kind: 'para', text: 'The quick fix is **plus-four**. Before computing anything, pretend you saw 2 extra successes and 2 extra failures. The count grows from 1 to 3 successes and from 40 to 44 trials, so the padded share is $\\tilde{p} = 3/44 = 0.0682$ — pulled up and away from the wall. Its standard error is $\\sqrt{0.0682 \\times 0.9318 / 44} = 0.0380$, the 95% margin is $1.96 \\times 0.0380 = 0.0745$, and the interval is $[-0.0063,\\ 0.1427]$. The lower end still dips a whisker below zero here (−0.0063) — plus-four shrinks the nonsense but, on this extreme register, does not fully erase it. That honesty matters: plus-four is the fast, friendly repair for middling counts, while Wilson is the one that guarantees the walls.' },
    { kind: 'callout', tone: 'definition', title: 'Plus-four, formally', text: 'An interval is said to be a **plus-four** (or Agresti–Coull style with two added successes and two added failures) when the count x is replaced by x + 2 and the sample size n by n + 4, and the Wald recipe then runs on the padded share. The two phantom successes and two phantom failures act like a tiny prior tug toward the middle. In five-year-old words: before counting, sneak two yes-cookies and two no-cookies into your handful so a nearly-empty handful cannot report something silly.' },
    { kind: 'table', caption: 'The three 95% intervals for the 1-of-40 register, side by side: Wald breaks the wall, Wilson respects it by construction, plus-four shrinks the break to a whisker.', head: ['Recipe', 'Center', '95% interval', 'Inside 0-to-1?'], rows: [
      ['Wald (plain ± z∗ SE)', '0.025', '[−0.0234, 0.0734]', 'NO — lower end negative'],
      ['Wilson score', '0.0666', '[0.0044, 0.1288]', 'yes — by construction'],
      ['plus-four (p-tilde 0.0682)', '0.0682', '[−0.0063, 0.1427]', 'almost — dips −0.0063 here'],
    ] },
    { kind: 'para', text: 'So which repair do you reach for? A dashboard that others read — a hospital infection rate, a conversion rate, a germination report — should never print an impossible number. Run Wilson there; the guarantee is worth one extra line of arithmetic. A quick hand tally, or a classroom check where the count is middling and n is comfortable, can use plus-four and stay sane. The plain Wald recipe stays correct only in its home territory: p-hat near the middle, n large, both walls many standard errors away. Lesson 6.4 will add the reading discipline that keeps any of these honest.' },
    { kind: 'example', title: 'Check plus-four on the MIDDLING register (240 of 400)', steps: [
      'Sol. Pad first: successes 240 + 2 = 242, trials 400 + 4 = 404, so p-tilde = 242/404 = 0.5990.',
      'Now, SE = \u221a(0.5990 \u00d7 0.4010 \u00f7 404) = \u221a0.000594552 = 0.0244 and the margin is 1.96 \u00d7 0.0244 = 0.0478.',
      'So, the interval is 0.5990 \u00b1 0.0478 = [0.5512, 0.6468] \u2014 the plain Wald answer [0.5520, 0.6480], barely moved.',
      'Hence plus-four is harmless when the share sits mid-range (the two phantom seeds drown in 404) and rescues nothing here \u2014 its power lives near the walls.',
    ], answer: 'plus-four on 240/400: p-tilde 0.5990, interval [0.5512, 0.6468] \u2014 near-identical to Wald, as promised' },
    { kind: 'example', title: 'Compute the Wilson interval for 1 of 40 and compare', steps: [
      'Sol. Register: p-hat = 0.025, n = 40, z∗ = 1.96, so z∗² = 3.8416.',
      'Now, the Wilson center: (0.025 + 3.8416/80) ÷ (1 + 3.8416/40) = (0.025 + 0.04802) ÷ 1.09604 = 0.0666.',
      'So, the half-width: 1.96 × √(0.025 × 0.975/40 + 3.8416/6400) ÷ 1.09604 = 1.96 × 0.034779 ÷ 1.09604 = 0.0622.',
      'Check, the ends: 0.0666 − 0.0622 = 0.0044 and 0.0666 + 0.0622 = 0.1288 — both positive, both legal.',
      'Hence Wilson reports [0.0044, 0.1288] where Wald printed [−0.0234, 0.0734]: same register, same confidence, no impossible numbers.',
    ], answer: 'Wilson 95% interval [0.0044, 0.1288] — the boundary-respecting repair' },

    /* ============================ section 4 ========================= */
    { kind: 'heading', text: 'Designing the Study: the Sample-Size Ladder' },
    { kind: 'para', text: 'Everything so far reacted to data you already had. Now flip the timeline. You have NOT planted the seeds yet. You get to choose n first. The question becomes a design question: how many seeds must I plant so my interval is exactly as honest as I promised? The knob you turn is the **margin of error** m — the half-width you are willing to live with.' },
    { kind: 'para', text: 'The design equation falls straight out of the margin recipe. You want $z^{\\ast} \\sqrt{p(1-p)/n} \\le m$. Solve for n and the square root unwinds: $n = z^{\\ast 2} p(1-p)/m^2$. Two inputs sit inside it: the confidence dial z∗ and the true share p. The first you choose. The second you do NOT know — designing a study about p is the whole point. So statistics uses the safest legal value: p = 0.5, where p(1−p) is largest. That is the **worst case** — the share that wobbles most, so the sample size that never under-promises.' },
    { kind: 'derivation', title: 'From the margin promise to the sample size', statement: 'Design law: choose n so a 95% interval never promises a margin tighter than m.', steps: [
      { label: 'Start from the promise', explanation: 'The margin of a share interval is z∗ times the standard error; you require it to stay under m.', formula: 'z^* \\sqrt{p(1-p)/n} \\le m' },
      { label: 'Isolate the root', explanation: 'Divide both sides by z∗ — the dial setting moves across.', formula: '\\sqrt{p(1-p)/n} \\le m / z^*' },
      { label: 'Square both sides', explanation: 'Squaring unwinds the square root; both sides are positive so the inequality survives.', formula: 'p(1-p)/n \\le m^2 / z^{*2}' },
      { label: 'Solve for n', explanation: 'Flip both sides (larger n means smaller spread) and the design equation appears.', formula: 'n \\ge z^{*2} p(1-p) / m^2' },
    ], result: '$n = z^{\\ast 2} p(1-p)/m^2$ — with the worst case $p = 0.5$, $n = z^{\\ast 2}/(4m^2)$' },
    { kind: 'para', text: 'Now walk the ladder. At 95%, $z^{\\ast 2} = 3.8416$, so the worst case reads $n = 3.8416/(4m^2) = 0.9604/m^2$. Ask for margin 0.05: $0.9604/0.0025 = 384.16$. Ask for 0.03: $0.9604/0.0009 = 1067.1111$. Ask for 0.025: $0.9604/0.000625 = 1536.64$. Ask for 0.01: $0.9604/0.0001 = 9604$. The table and the figure below line the rungs up — and the rungs are a cliff.' },
    { kind: 'table', caption: 'The worst-case sample-size ladder at 95% confidence: n = z²/(4m²) = 0.9604/m², rounded UP to the next whole study every time.', head: ['Margin m', 'Raw n = 0.9604/m²', 'Sample size (ROUND UP)', 'Read it as'], rows: [
      ['0.05 (±5 points)', '384.16', '385', 'the quick poll'],
      ['0.03 (±3 points)', '1067.1111', '1068', 'the industry standard'],
      ['0.025 (±2.5 points)', '1536.64', '1537', 'the careful poll'],
      ['0.01 (±1 point)', '9604.0', '9604', 'the census-grade poll'],
    ] },
    { kind: 'figure', caption: 'The sample-size ladder drawn on a square-root scale: 385 studies at margin 0.05, 1537 at margin 0.025, 9604 at margin 0.01. The bars rise like a cliff because the margin sits in the denominator squared.', svg: statCFig3() },
    { kind: 'para', text: 'The raw values carry one more lesson. 384.16 is not a sample size. You cannot plant 0.16 of a seed or survey 0.16 of a person. And rounding DOWN is quietly dishonest: 384 seeds would deliver a margin slightly WIDER than the 0.05 you promised. So statistics has a **round-up law**: always take the ceiling. Raw 384.16 becomes 385; raw 1067.1111 becomes 1068; raw 1536.64 becomes 1537. The law costs you at most one study and buys you the promise kept.' },
    { kind: 'para', text: 'The worst case is safe but pricey. If you already know SOMETHING about p — last season the share sprouted near 0.6 — you may plug that guess in. The prior-guess design at m = 0.03 gives $n = 3.8416 \\times 0.6 \\times 0.4/0.0009 = 0.921984/0.0009 = 1024.4267$, which rounds up to 1025. Against the worst case 1068, that is 43 studies fewer — real money, real time. The figure below prices the saving. The gamble is real too: if the true p turns out closer to 0.5 than your guess, your margin quietly grows beyond the promise.' },
    { kind: 'formula', name: 'Sample-size design, share', latex: 'n = \\frac{z^{\\ast 2}\\, p(1-p)}{m^2} \\quad\\Rightarrow\\quad n = \\frac{z^{\\ast 2}}{4m^2} \\text{ (worst case)}', note: 'round UP to the next whole study \u2014 the raw value is a floor, not a plan; at 95% the worst case reads 0.9604/m\u00b2.' },
    { kind: 'formula', name: 'Sample-size design, mean', latex: 'n = \\left( \\frac{z^{\\ast} \\sigma}{m} \\right)^2', note: 'the same inversion with sigma in place of p(1\u2212p) \u2014 at sigma = 5, m = 0.5 it lands on 385, echoing the share ladder.' },
    { kind: 'figure', caption: 'Worst case versus prior guess at margin 0.03: plugging in last season\u2019s p-hat 0.6 trims the design from 1068 studies to 1025 — 43 fewer, drawn to scale.', svg: statCFig4() },
    { kind: 'example', title: 'Design a poll at margin 0.03, then with a prior guess', steps: [
      'Sol. Worst case, no guess: n = z∗²/(4m²) = 3.8416/(4 × 0.0009) = 3.8416/0.0036 = 1067.1111.',
      'Now, the round-up law: 1067.1111 is not a poll, so take the ceiling — 1068 respondents.',
      'So, with a prior guess p-hat = 0.6: n = 3.8416 × 0.6 × 0.4 ÷ 0.0009 = 0.921984 ÷ 0.0009 = 1024.4267.',
      'Check, the ceiling again: 1024.4267 rounds up to 1025 — and 1068 − 1025 = 43 studies saved.',
      'Hence design honestly: worst case 1068, prior-informed 1025, and never round either one down.',
    ], answer: 'worst case 1068 (raw 1067.1111); prior-guess 1025 (raw 1024.4267) — 43 studies fewer' },

    /* ============================ section 5 ========================= */
    { kind: 'heading', text: 'The Mean Version and the Polling Standard' },
    { kind: 'para', text: 'Shares are not the only thing we design studies for. Lesson 6.2 measured sugar bags: sigma known, margin wanted. The same inversion works there. You want $z^{\\ast} \\sigma/\\sqrt{n} \\le m$, so $n = (z^{\\ast} \\sigma/m)^2$. With sigma = 5 grams and z∗ = 1.96: asking margin m = 1 gives $n = (9.8)^2 = 96.04$, rounding up to 97 bags. Asking m = 0.5 gives $n = (19.6)^2 = 384.16$, rounding up to 385.' },
    { kind: 'para', text: 'Savor that last number. 385 — the same ceiling the share design gave at m = 0.05. It is not a coincidence; it is the same equation wearing different units. In the share version, the spread term p(1−p) peaked at 0.25 and m played m. In the mean version, sigma plays the spread and m plays m. One design law underneath both: margin in the denominator, squared. Precision is bought in square units of data.' },
    { kind: 'example', title: 'Design the bag study: how many bags for a 1-gram margin?', steps: [
      'Sol. Design law for a mean: n = (z∗ σ ÷ m)², with sigma = 5 g and z∗ = 1.96 at 95%.',
      'Now, margin m = 1: n = (1.96 × 5 ÷ 1)² = 9.8² = 96.04.',
      'So, the round-up law: 96.04 → 97 bags — 96 would quietly over-promise.',
      'Check, margin m = 0.5: n = (1.96 × 5 ÷ 0.5)² = 19.6² = 384.16 → 385 bags.',
      'Hence halving the margin from 1 g to 0.5 g quadrupled the study, 97 → 385 — the same ×4 price as the share ladder.',
    ], answer: 'n = 97 bags at m = 1 g (raw 96.04); n = 385 bags at m = 0.5 g (raw 384.16)' },
    { kind: 'para', text: 'Now you can derive a number you have seen your whole life. News polls say "plus or minus 3 points." Where does that come from? From this ladder, at its second rung: margin m = 0.03 at 95% costs the worst case $n = 1067.1111$, rounded up to 1068 respondents. That is the industry standard — and note the honesty it hides. Poll houses quote ±3 points BEFORE they know p, so they must buy the worst case. If the true share later sits at 0.6 or 0.3, their real margin is tighter than advertised. The promise is built to survive the dark.' },
    { kind: 'callout', tone: 'insight', title: 'The margin is a design choice you pay for', text: 'Nothing forces m = 0.03 on a pollster or m = 1 gram on a bakery. The margin is chosen, then paid for in data — and the price is quadratic: margin 0.05 costs 385, margin 0.025 costs 1537, margin 0.01 costs 9604. Halve the promise, quadruple the study. In five-year-old words: asking "how sure, how sharp" is easy; paying for it is the ladder.' },

    /* ============================ section 6 ========================= */
    { kind: 'heading', text: 'The Craft in One Page' },
    { kind: 'para', text: 'Chapter 6 now holds the whole estimation craft in four moves. Move one: point estimates and their properties — a good guess is unbiased, tight, and consistent (lesson 6.1). Move two: wrap the guess in an honest range — estimate ± z∗ SE, widened by t when sigma is unknown (lesson 6.2). Move three: repair the wrap when the quantity has walls — Wilson by construction, plus-four by padding (this lesson). Move four: design the study backwards from the promise — the margin equation, the worst case, the round-up law (also this lesson). Every exam question about "margin of error" or "how large a sample" is one of these four moves wearing different clothes.' },
    { kind: 'para', text: 'One thread runs through every move. Statistics keeps its promises by naming its limits out loud. The seedling interval says "55.2% to 64.8%" and means the procedure, not one jar. The rare-event report refuses to print minus 2.34 percent. The design table rounds up rather than over-promise. Lesson 6.4 closes the chapter with the sentence-level discipline: what a 95% interval actually claims, and the four ways people misread it. That discipline is where marks are won and lost.' },
    { kind: 'terms', items: [
      { term: 'sample proportion', def: 'The share of successes in a sample, x/n — one number standing for the population\u2019s true share p, with standard error √(p(1−p)/n).' },
      { term: 'Wald interval', def: 'The plain recipe p-hat ± z∗ × SE; honest in the middle of the range, but it can print impossible endpoints (like a negative share) near the 0-to-1 walls.' },
      { term: 'Wilson score interval', def: 'The boundary-respecting repair: a re-centered interval that never quotes an endpoint outside 0-to-1, by construction.' },
      { term: 'plus-four', def: 'The padding repair: add 2 imaginary successes and 2 imaginary failures, then run the plain recipe on the padded share p-tilde.' },
      { term: 'margin of error', def: 'The half-width m of the interval — z∗ times the standard error; the honesty margin you add and subtract around the estimate.' },
      { term: 'sample-size determination', def: 'Designing backwards: choose n so the promised margin holds — n = z²p(1−p)/m² for shares, n = (zσ/m)² for means.' },
      { term: 'worst case', def: 'Designing with p = 0.5, the share with maximal wobble p(1−p) = 0.25 — the sample size that never under-promises when p is unknown.' },
      { term: 'round-up law', def: 'Always take the ceiling of a raw sample size (384.16 → 385); rounding down silently widens the margin beyond the promise.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: where this lesson is priced', text: 'AP Statistics unit 7 owns this craft outright — proportional confidence intervals, the conditions checks, and "find the sample size for a given margin" appear nearly every year. The digital SAT\u2019s data-inference items quote ±m polls and ask what they mean. CUET and A-Level applied statistics price the margin arithmetic and the round-up ceiling. At university depth, IIT JAM MS Section 9 prices the confidence-coefficient language and the interval families this chapter assembles — the JAM 2026 syllabus names "confidence intervals and confidence coefficient" verbatim in its Estimation section. Every one of them grades the two honest habits this lesson drills: check the walls, and round the study up.' },
    { kind: 'exercises', title: 'Exercises 6.3', sets: [
      { level: 'L1', questions: [
        { q: 'In your own words, what is a sample proportion p-hat, and what is its standard error measuring?',
          solution: [
            'Sol. p-hat is the share: the number of yes-outcomes divided by the sample size, x/n — one number standing for the whole population\u2019s share.',
            'Now, the standard error √(p-hat(1 − p-hat)/n) measures the wobble: how far a fresh sample\u2019s share typically lands from this one.',
            'So, it is the recipe from lesson 6.2 wearing counting clothes — estimate plus wobble, ready for an interval.',
          ],
          answer: 'p-hat = x/n, the sample share; its SE √(p-hat(1−p-hat)/n) measures sample-to-sample wobble.' },
        { q: 'A proportion interval can print an endpoint below 0 when p-hat is near 0. Why is that endpoint nonsense, and what does it tell you about the recipe?',
          solution: [
            'Sol. A share cannot be negative — no jar holds fewer than zero raisin-cookies, no seed sprouts fewer than zero times.',
            'Now, the Wald recipe is honest arithmetic on a bell-shaped approximation with endless tails; near the 0-to-1 wall the tail walks past it.',
            'So, the negative endpoint (like −0.0234 in the 1-of-40 register) is the recipe\u2019s weak spot speaking, not the world\u2019s.',
          ],
          answer: 'A negative share cannot exist — it means the Wald recipe has walked past the 0-to-1 wall.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the standard error of the seedling register: 240 germinated of 400 planted.',
          figures: [{ svg: statCSol1(), caption: 'The SE computation annotated: √(0.6 × 0.4 ÷ 400) = √0.0006 = 0.0245, each input arrowed to its value.' }],
          solution: [
            'Sol. p-hat = 240/400 = 0.6.',
            'Now, SE = √(0.6 × 0.4 ÷ 400) = √(0.24 ÷ 400) = √0.0006 = 0.0245.',
            'Hence a 400-seed share wobbles about 0.0245 from study to study.',
          ],
          answer: 'SE = 0.0245 (√0.0006).' },
        { q: 'Build the 95% Wald interval for the seedling register and read it aloud.',
          solution: [
            'Sol. The margin is z∗ × SE = 1.96 × 0.0245 = 0.0480.',
            'Now, the ends: 0.6 − 0.0480 = 0.5520 and 0.6 + 0.0480 = 0.6480.',
            'So, the honest range is 55.2% to 64.8% sprouting, centered on 60%.',
            'Hence the interval [0.5520, 0.6480] — both ends legal, the promise kept.',
          ],
          answer: '95% interval [0.5520, 0.6480] — margin 0.0480 either side of 0.6.' },
        { q: 'For the rare register (1 sprout in 40), compute the Wald interval\u2019s lower end and say exactly why it is unquotable.',
          solution: [
            'Sol. p-hat = 1/40 = 0.025; SE = √(0.025 × 0.975 ÷ 40) = √0.000609375 = 0.0247.',
            'Now, the margin is 1.96 × 0.0247 = 0.0484, so the lower end is 0.025 − 0.0484 = −0.0234.',
            'So, a share of minus 2.34 percent names something that cannot exist — no orchid sprouts fewer than zero seeds.',
            'Hence the Wald interval [−0.0234, 0.0734] is unquotable; the wall was too close for the bell\u2019s tail.',
          ],
          answer: 'lower end −0.0234 — impossible, so the Wald recipe has broken on this register.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the Wilson score interval for 1 of 40 at 95% and name what changed versus Wald.',
          solution: [
            'Sol. With z∗² = 3.8416: Wilson center = (0.025 + 3.8416/80) ÷ (1 + 3.8416/40) = 0.07302 ÷ 1.09604 = 0.0666.',
            'Now, half-width = 1.96 × √(0.000609375 + 0.00060025) ÷ 1.09604 = 1.96 × 0.034779 ÷ 1.09604 = 0.0622.',
            'So, the interval is [0.0666 − 0.0622, 0.0666 + 0.0622] = [0.0044, 0.1288].',
            'Hence what changed: the lower end is now positive — the walls are respected by construction, not by luck.',
          ],
          answer: 'Wilson 95% interval [0.0044, 0.1288] — same register, no impossible endpoint.' },
        { q: 'Compute the plus-four share and interval for the 1-of-40 register, and state honestly where it still dips.',
          solution: [
            'Sol. Pad first: successes 1 + 2 = 3, trials 40 + 4 = 44, so p-tilde = 3/44 = 0.0682.',
            'Now, SE = √(0.0682 × 0.9318 ÷ 44) = 0.0380 and the margin is 1.96 × 0.0380 = 0.0745.',
            'So, the interval is 0.0682 ± 0.0745 = [−0.0063, 0.1427] — the lower end still dips a whisker below zero.',
            'Hence plus-four shrinks the nonsense (−0.0063 versus Wald\u2019s −0.0234) but only Wilson guarantees the walls here.',
          ],
          answer: 'p-tilde = 0.0682, plus-four interval [−0.0063, 0.1427] — nearly repaired, dip −0.0063 remains.' },
        { q: 'Which repair would you trust on a public dashboard reporting a rare rate, and why?',
          solution: [
            'Sol. The dashboard is read by others; it must never print an impossible number.',
            'Now, plus-four merely shrinks the dip (it printed −0.0063 on our register); Wilson never leaves 0-to-1.',
            'So, Wilson is the dashboard repair — its guarantee is worth one extra line of arithmetic.',
            'Hence reach for Wilson whenever others must read the number; keep plus-four for quick hand tallies.',
          ],
          answer: 'Wilson — it respects the 0-to-1 walls by construction, which plus-four does not guarantee.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Design the worst-case study for margin m = 0.03 at 95% confidence: compute the raw n and apply the round-up law.',
          figures: [{ svg: statCSol2(), caption: 'The raw-to-ceiling ladder: 384.16 → 385, 1067.1111 → 1068, 1536.64 → 1537 — never truncate a study.' }],
          solution: [
            'Sol. Worst case: n = z∗²/(4m²) = 3.8416/(4 × 0.0009) = 3.8416/0.0036 = 1067.1111.',
            'Now, the round-up law: 1067.1111 of a study is not a study, and rounding down would widen the margin.',
            'So, take the ceiling — 1068 respondents.',
            'Hence design = 1068 studies, exactly the polling standard this lesson prices below.',
          ],
          answer: 'raw 1067.1111 → ceiling 1068 (round up, never down).' },
        { q: 'How many studies does a margin of m = 0.01 demand in the worst case? Compute and round.',
          solution: [
            'Sol. n = 0.9604/m² = 0.9604/0.0001 = 9604 exactly.',
            'Now, 9604.0 is already whole — the ceiling changes nothing this time.',
            'So, a ±1-point national poll is a census-grade study: 9604 respondents.',
            'Hence the cliff: 385 → 1068 → 1537 → 9604 as the margin tightens.',
          ],
          answer: 'n = 9604 (raw 9604.0 — already whole).' },
        { q: 'Recompute the m = 0.03 design with the prior guess p-hat = 0.6 and price the saving against the worst case.',
          solution: [
            'Sol. n = z∗² × p-hat(1 − p-hat)/m² = 3.8416 × 0.24 ÷ 0.0009 = 0.921984 ÷ 0.0009 = 1024.4267.',
            'Now, the round-up law: 1024.4267 → 1025 studies.',
            'So, the saving is 1068 − 1025 = 43 studies — real time and money at the same promised margin.',
            'Hence knowing a little p buys 43 studies; the gamble is that the true p sits near your guess.',
          ],
          answer: 'prior-guess design 1025 (raw 1024.4267) — 43 studies fewer than the worst case 1068.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Price the quadruple law exactly: how does the worst-case n move when the margin halves from 0.05 to 0.025?',
          figures: [{ svg: statCSol3(), caption: 'The quadruple law priced: 385 at margin 0.05 quadruples to 1537 at margin 0.025 — the ×4 area.' }],
          solution: [
            'Sol. At m = 0.05: n = 0.9604/0.0025 = 384.16 → 385.',
            'Now, at m = 0.025: n = 0.9604/0.000625 = 1536.64 → 1537.',
            'So, 1537 ÷ 385 = 4 (with the ceilings absorbed) — halving the margin quadrupled the study.',
            'Hence precision is bought in square units: m sits in the denominator squared.',
          ],
          answer: '385 → 1537 — the ×4 quadruple law, ceilings included.' },
        { q: 'The mean version: how many sugar bags give a 1-gram margin when sigma = 5 g? Compute raw and ceiling.',
          solution: [
            'Sol. Mean design law: n = (z∗ σ ÷ m)² = (1.96 × 5 ÷ 1)² = 9.8² = 96.04.',
            'Now, the round-up law: 96.04 → 97 bags.',
            'So, the echo: at m = 0.5 the same design gives (19.6)² = 384.16 → 385 — the share ladder\u2019s number reappearing.',
            'Hence one design law underneath both: margin in the denominator, squared.',
          ],
          answer: 'raw 96.04 → ceiling 97 bags (and the m = 0.5 echo lands on 385).' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive the design equation n = z²p(1−p)/m² from the margin promise, naming each algebraic move.',
          solution: [
            'Sol. The promise: z∗ × √(p(1−p)/n) ≤ m — the interval\u2019s half-width must stay under m.',
            'Now, divide by z∗: √(p(1−p)/n) ≤ m/z∗, then square both sides (both positive, inequality survives): p(1−p)/n ≤ m²/z∗².',
            'So, flip the sides — larger n shrinks the spread — and n ≥ z∗² p(1−p)/m².',
            'Check, the worst case: p(1−p) peaks at 0.25, giving n = z∗²/(4m²), the ladder\u2019s engine.',
            'Hence the design equation is the margin recipe run backwards — nothing new, just the promise inverted.',
          ],
          answer: 'n = z∗² p(1−p)/m², worst case n = z∗²/(4m²) — the margin promise solved for n.' },
        { q: 'News polls advertise "±3 points." Explain why media houses buy the worst case at n = 1068, and what that choice costs them.',
          solution: [
            'Sol. Pollsters must state a margin BEFORE knowing the true p, so the promise must survive any p.',
            'Now, the worst case p = 0.5 is the only legal choice: n = 3.8416/(4 × 0.0009) = 1067.1111 → 1068.',
            'So, the cost: for a true p like 0.6, the real margin is tighter than advertised — 1.96 × √(0.24/1068) = 0.0294, about ±2.9 points.',
            'Hence they overpay slightly every poll to buy a promise that never breaks — honesty priced in data.',
          ],
          answer: 'worst case n = 1068 buys a margin that survives every p; for mid-range p the true margin is tighter than ±3.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Quiz 6.3', items: [
      { q: 'A seedling report gives 240 germinated of 400 planted. Its 95% Wald interval is…',
        options: [
          '[0.5900, 0.6100] — one standard error each side',
          '[0.5700, 0.6300] — two standard errors each side',
          '[0.6000, 0.6480] — the margin added upward only',
          '[0.5520, 0.6480] — 1.96 × 0.0245 wrapped around 0.6',
          'not computable without knowing the true p',
        ],
        answer: 3,
        explain: 'The register walks: SE = √(0.6 × 0.4 ÷ 400) = 0.0245, margin = 1.96 × 0.0245 = 0.0480, and the interval is 0.6 ± 0.0480 = [0.5520, 0.6480]. Option 1 quotes one standard error instead of 1.96; option 2 uses 2 SE instead of 1.96 and is not a real setting of the dial; option 3 adds the margin only upward, forgetting the lower end; option 5 is wrong because the Wald recipe needs no true p — the observed p-hat stands in for it.' },
      { q: 'The standard error of a sample share comes from…',
        options: [
          '√( p-hat × (1 − p-hat) ÷ n ) — the binomial spread carried over the sample size',
          'σ/√n with σ taken from a table of known constants',
          'p-hat ÷ n, because the share shrinks with the sample',
          'the same formula as the sample mean\u2019s SE, with σ² = 1 always',
          'z∗ × p-hat, the share inflated by the dial setting',
        ],
        answer: 0,
        explain: 'A share is a binomial mean, so its variance is p(1−p)/n and the SE is √(p-hat(1−p-hat)/n) with the true p swapped for p-hat. Option 2 invents a known sigma that shares do not have; option 3 confuses the share with its standard error (p-hat ÷ n has no meaning here); option 4 plants σ² = 1 where the real spread is p(1−p), largest at 0.25; option 5 multiplies the estimate by z∗, mixing the margin\u2019s dial into the spread\u2019s definition.' },
      { q: 'The 1-of-40 register breaks the Wald recipe because…',
        options: [
          'the Wald bar [−0.0234, 0.0734] walks past the wall at 0 into impossible territory',
          'n = 40 is an even number and Wald needs odd samples',
          'p-hat = 0.025 makes the SE exactly zero',
          'the Wilson center 0.0666 is larger than p-hat, which Wald forbids',
          'a 95% interval cannot be built from a single success',
        ],
        answer: 0,
        explain: 'The lower Wald end is 0.025 − 0.0484 = −0.0234, and a negative share cannot exist — the bell\u2019s endless tail walked through the 0 wall. Option 2 invents an odd/even rule that exists nowhere; option 3 is numerically false (the SE is 0.0247, larger than for the 0.6 register); option 4 misreads Wilson — its center is DESIGNED to sit above p-hat near a low wall; option 5 is too strong: single-success intervals are legal, they just need a boundary-respecting recipe.' },
      { q: 'You want a margin of m = 0.025 with no prior guess about p, at 95% confidence. The sample size is…',
        options: [
          '385 — the m = 0.05 ceiling reused',
          '1536 — the raw value truncated down',
          '769 — half of 1537, for a two-sided poll',
          'you cannot tell without knowing the true p',
          '1537 — raw 1536.64 rounded UP by the round-up law',
        ],
        answer: 4,
        explain: 'The worst case gives n = z²/(4m²) = 3.8416/0.0025 = 1536.64, and the round-up law takes the ceiling — 1537, because 1536 studies would silently promise a margin wider than 0.025. Option 1 quotes the m = 0.05 rung; option 2 truncates, exactly the dishonest rounding the law forbids; option 3 invents a half-for-two-sided discount that no design law carries; option 4 is wrong because NOT knowing p is precisely what the worst case p = 0.5 is for.' },
      { q: 'Halving the promised margin from 0.05 to 0.025 multiplies the worst-case sample size by…',
        options: [
          '2 — half the promise, half the study',
          '4 — the quadruple law: 385 → 1537',
          '√2 ≈ 1.41 — the square-root law carried over',
          '8 — two halvings stack twice',
          'it stays the same — only confidence changes n',
        ],
        answer: 1,
        explain: 'The margin sits in the denominator SQUARED, so halving it multiplies n by 2² = 4: the ladder prices 385 at m = 0.05 and 1537 at m = 0.025 (1537 ÷ 385 = 4, ceilings absorbed). Option 1 reads the margin as linear; option 3 carries the √n spread law in the wrong direction; option 4 confuses halving twice with halving once; option 5 swaps the two dials — confidence changes z∗, the margin changes m, and here the margin is the knob being turned.' },
    ] },
  ],
}

/* ==================================================================
 * seat D — lesson 6.4 'What Confidence Does and Does Not Mean'
 * Statistics ch.6 (EXAM-GAP LANE RUN 56 whole-chapter swarm; spec
 * register docs/research/stat-ch06-wip/spec-stat604.md — seat D
 * flies this file alone, helpers disjoint from seats A/B/C).
 *
 * PIN REGISTER: docs/research/stat-ch06-wip/pin_check_stat6.py
 * 131/131 GREEN — run BEFORE any prose. Every arithmetic fact below
 * is pinned there and was re-verified while writing: the binomial
 * census (P(exactly 95 capture) = 0.1800; P(≥97) = 0.2578;
 * P(≤92) = 0.1280; P(93..96) = 0.6142), the sugar-bag contrast
 * (the CI [500.04, 503.96] about mu vs the individuals band
 * mu ± 1.96 sigma = [490.2, 509.8]; widths 3.92 vs 19.6 — ratio
 * exactly 5), the confidence-price register (99/95 = 1.3142, the
 * 31.4% price; 99/90 = 1.5659), the three die intervals (n = 64,
 * 95%, SE 0.2135, margin 0.4184: xbar 3.28 → [2.8616, 3.6984]
 * CAPTURES mu 3.5; xbar 3.90 → [3.4816, 4.3184] captures barely;
 * xbar 3.05 → [2.6316, 3.4684] MISSES) and the derivation pin
 * P(exactly 95) = C(100,95) × 0.95⁹⁵ × 0.05⁵ = 0.1800.
 * Quiz key D: [1, 4, 4, 3, 0]. Sources: openstax-intro-stats-ci +
 * jam-ms-2026-syllabus (both keys banked in SOURCE_LOG.md).
 * STUDY-NEVER-REPRODUCE: every sentence, figure, Illustration,
 * exercise and quiz item below is OUR OWN original work.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the vivid figure palette — warm hues only)   */
/* ------------------------------------------------------------------ */
const cd = {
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
  x: number, y: number, s: string, size = 12, fill = cd.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="${cd.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rD(x)}" y="${rD(y)}" font-family="${fD}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const statDLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cd.ink, w = 2, dash = '',
): string =>
  `<line x1="${rD(x1)}" y1="${rD(y1)}" x2="${rD(x2)}" y2="${rD(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statDDot = (x: number, y: number, color = cd.orange, r = 4): string =>
  `<circle cx="${rD(x)}" cy="${rD(y)}" r="${r}" fill="${color}"/>`

const statDRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${rD(x)}" y="${rD(y)}" width="${rD(w)}" height="${rD(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const statDArrow = (x1: number, y1: number, x2: number, y2: number, color = cd.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return statDLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rD(x2)},${rD(y2)} ${rD(bx + px * 4)},${rD(by + py * 4)} ${rD(bx - px * 4)},${rD(by - py * 4)}" fill="${color}"/>`
}

/* double-headed arrow (for "5x wider" and price-gap brackets) */
const statDArr2 = (x1: number, y1: number, x2: number, y2: number, color = cd.ink, w = 1.8): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const ax1 = x1 + ux * 9, ay1 = y1 + uy * 9
  const ax2 = x2 - ux * 9, ay2 = y2 - uy * 9
  return statDLine(ax1, ay1, ax2, ay2, color, w) +
    `<polygon points="${rD(x1)},${rD(y1)} ${rD(ax1 + px * 4)},${rD(ay1 + py * 4)} ${rD(ax1 - px * 4)},${rD(ay1 - py * 4)}" fill="${color}"/>` +
    `<polygon points="${rD(x2)},${rD(y2)} ${rD(ax2 + px * 4)},${rD(ay2 + py * 4)} ${rD(ax2 - px * 4)},${rD(ay2 - py * 4)}" fill="${color}"/>`
}

const statDSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figure 1 — the ring-toss game: three thrown interval rings     */
/* at one fixed mu peg on the die-mean axis (the 95% procedure in      */
/* miniature: two rings encircle the peg, one stops short of it)       */
/* ------------------------------------------------------------------ */
const statDFig1 = (): string => {
  const p: string[] = []
  p.push(statDRect(0, 0, 400, 252, cd.white, cd.white, 1.2, 0))
  p.push(statDTxt(200, 16, 'THE RING-TOSS GAME: THREE THROWS AT ONE PEG', 12, cd.tealInk, 'middle', '700'))
  // the peg: mu = 3.5 mapped to x = 40 + (3.5 − 2.5) × 175 = 215
  p.push(statDLine(215, 46, 215, 168, cd.amber, 2, '6 4'))
  p.push(statDDot(215, 44, cd.amber, 4))
  p.push(statDTxt(215, 38, 'the peg: mu = 3.5', 11, cd.amber, 'middle', '700'))
  // ring 1 — [2.8616, 3.6984] from xbar 3.28: x 103.3 → 249.7, captures
  p.push(statDLine(103.3, 70, 249.7, 70, cd.structure, 3.5))
  p.push(statDLine(103.3, 64, 103.3, 76, cd.structure, 2.5))
  p.push(statDLine(249.7, 64, 249.7, 76, cd.structure, 2.5))
  p.push(statDDot(176.5, 70, cd.amber, 3.5))
  p.push(statDTxt(176.5, 58, 'throw 1: x̄ 3.28', 11, cd.structure, 'middle', '700'))
  p.push(statDTxt(176.5, 86, 'captures', 11, cd.structure, 'middle', '700'))
  // ring 2 — [3.4816, 4.3184] from xbar 3.90: x 211.8 → 358.2, captures barely
  p.push(statDLine(211.8, 110, 358.2, 110, cd.teal, 3.5))
  p.push(statDLine(211.8, 104, 211.8, 116, cd.teal, 2.5))
  p.push(statDLine(358.2, 104, 358.2, 116, cd.teal, 2.5))
  p.push(statDDot(285, 110, cd.amber, 3.5))
  p.push(statDTxt(285, 98, 'throw 2: x̄ 3.90', 11, cd.teal, 'middle', '700'))
  p.push(statDTxt(285, 126, 'captures — barely', 11, cd.teal, 'middle', '700'))
  // ring 3 — [2.6316, 3.4684] from xbar 3.05: x 63.0 → 209.5, misses
  p.push(statDLine(63, 150, 209.5, 150, cd.red, 3.5))
  p.push(statDLine(63, 144, 63, 156, cd.red, 2.5))
  p.push(statDLine(209.5, 144, 209.5, 156, cd.red, 2.5))
  p.push(statDDot(136.3, 150, cd.amber, 3.5))
  p.push(statDTxt(136.3, 138, 'throw 3: x̄ 3.05', 11, cd.red, 'middle', '700'))
  p.push(statDTxt(136.3, 166, 'misses', 11, cd.red, 'middle', '700'))
  // axis with ticks 2.6..4.4
  p.push(statDArrow(40, 178, 392, 178, cd.ink, 2))
  const ticks = [57.5, 92.5, 127.5, 162.5, 197.5, 232.5, 267.5, 302.5, 337.5, 372.5]
  const labs = ['2.6', '2.8', '3.0', '3.2', '3.4', '3.6', '3.8', '4.0', '4.2', '4.4']
  ticks.forEach((tx, k) => {
    p.push(statDLine(tx, 174, tx, 182, cd.ink, 1.6))
    p.push(statDTxt(tx, 194, labs[k], 11, cd.ink, 'middle'))
  })
  p.push(statDTxt(216, 210, 'the die-mean axis (mean of 64 rolls)', 11.5, cd.ink, 'middle'))
  p.push(statDTxt(216, 228, 'two rings on the peg, one beside it — 95% in miniature', 11, cd.amber, 'middle', 'normal', 'italic'))
  return statDSvg(400, 252, 'The ring-toss picture of confidence: a fixed peg at mu 3.5 on the die-mean axis, and three thrown interval rings — the intervals for sample means 3.28 and 3.90 encircle the peg, the second one barely, while the ring for 3.05 stops short of it; two hits in three throws', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the exact binomial census: probabilities of the     */
/* capture counts 88..100 from 100 intervals of a 95% procedure        */
/* ------------------------------------------------------------------ */
const statDFig2 = (): string => {
  const p: string[] = []
  p.push(statDRect(0, 0, 400, 264, cd.white, cd.white, 1.2, 0))
  p.push(statDTxt(200, 16, 'THE 100-INTERVAL CENSUS, COMPUTED EXACTLY', 12, cd.tealInk, 'middle', '700'))
  // gridlines at 0.05, 0.10, 0.15 (y = 210 − p × 720)
  const grid: Array<[string, number]> = [['0.05', 174], ['0.10', 138], ['0.15', 102]]
  grid.forEach(([lab, gy]) => {
    p.push(statDLine(46, gy, 390, gy, cd.faint, 1.2, '2 4'))
    p.push(statDTxt(42, gy + 4, lab, 11, cd.mid, 'end'))
  })
  // thirteen bars, counts 88..100, centers 60..360 step 25, width 19
  // heights = p × 720 for X ~ Bin(100, 0.95), computed exactly
  const bars: Array<[number, number, string, string, number]> = [
    // [center, height, fill, stroke, stroke-width]
    [60, 2.02, cd.panel, cd.amber, 1.6],
    [85, 5.18, cd.panel, cd.amber, 1.6],
    [110, 12.02, cd.panel, cd.amber, 1.6],
    [135, 25.13, cd.panel, cd.amber, 1.6],
    [160, 46.73, cd.panel, cd.amber, 1.6],
    [185, 76.32, cd.panel2, cd.structure, 1.8],
    [210, 108.0, cd.panel2, cd.structure, 1.8],
    [235, 129.6, cd.panel2, cd.orange, 2.4],
    [260, 128.23, cd.panel2, cd.structure, 1.8],
    [285, 100.51, cd.panel, cd.red, 1.6],
    [310, 58.46, cd.panel, cd.red, 1.6],
    [335, 22.46, cd.panel, cd.red, 1.6],
    [360, 4.25, cd.panel, cd.red, 1.6],
  ]
  bars.forEach(([cx, h, fill, stroke, sw]) => {
    p.push(statDRect(cx - 9.5, 210 - h, 19, h, fill, stroke, sw, 2))
  })
  // zone labels + dotted leaders into the two tails
  p.push(statDTxt(105, 60, 'P(≤ 92) = 0.1280', 11, cd.amber, 'middle', '700'))
  p.push(statDLine(105, 66, 105, 204, cd.amber, 1.4, '2 3'))
  p.push(statDTxt(310, 42, 'P(≥ 97) = 0.2578', 11, cd.red, 'middle', '700'))
  p.push(statDLine(310, 48, 310, 183, cd.red, 1.4, '2 3'))
  // the peak: exactly 95 captures at 0.1800
  p.push(statDTxt(185, 46, 'exactly 95 captures', 11, cd.orange, 'middle', '700'))
  p.push(statDTxt(210, 60, '0.1800', 12, cd.orange, 'middle', '700'))
  // selective value labels
  p.push(statDTxt(160, 157, '0.0649', 11, cd.ink, 'middle'))
  p.push(statDTxt(135, 127.7, '0.1060', 11, cd.ink, 'middle'))
  p.push(statDTxt(285, 103.5, '0.1396', 11, cd.red, 'middle', '700'))
  // axes
  p.push(statDArrow(46, 210, 392, 210, cd.ink, 2))
  p.push(statDArrow(46, 210, 46, 30, cd.ink, 2))
  p.push(statDTxt(52, 36, 'probability', 11, cd.ink, 'start', '700'))
  const counts = ['88', '89', '90', '91', '92', '93', '94', '95', '96', '97', '98', '99', '100']
  bars.forEach(([cx], k) => p.push(statDTxt(cx, 224, counts[k], 11, cd.ink, 'middle')))
  p.push(statDTxt(216, 240, 'how many of the 100 intervals capture mu', 11.5, cd.ink, 'middle'))
  p.push(statDTxt(216, 254, 'confidence is the long-run rate — no batch is promised 95', 11, cd.amber, 'middle', 'normal', 'italic'))
  return statDSvg(400, 264, 'The exact binomial census for 100 intervals from an honest 95 percent procedure: bars for capture counts 88 through 100, peaking at exactly 95 with probability 0.1800, with the cold zone of at most 92 captures shaded amber and totalling 0.1280 and the hot zone of at least 97 captures shaded red and totalling 0.2578', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the 5× contrast: the CI width 3.92 against the      */
/* individuals band width 19.6 on one grams axis                       */
/* ------------------------------------------------------------------ */
const statDFig3 = (): string => {
  const p: string[] = []
  p.push(statDRect(0, 0, 400, 264, cd.white, cd.white, 1.2, 0))
  p.push(statDTxt(200, 16, 'DIFFERENT QUESTIONS, DIFFERENT WIDTHS', 12, cd.tealInk, 'middle', '700'))
  // gridlines at 5, 10, 15 grams (y = 210 − w × 8)
  const grid: Array<[string, number]> = [['5', 170], ['10', 130], ['15', 90]]
  grid.forEach(([lab, gy]) => {
    p.push(statDLine(46, gy, 390, gy, cd.faint, 1.2, '2 4'))
    p.push(statDTxt(42, gy + 4, lab, 11, cd.mid, 'end'))
  })
  // the two width bars
  p.push(statDRect(90, 178.64, 60, 31.36, cd.panel2, cd.structure, 1.8, 3))
  p.push(statDTxt(120, 172.6, '3.92', 11.5, cd.orange, 'middle', '700'))
  p.push(statDRect(250, 53.2, 60, 156.8, cd.panel, cd.structure, 1.8, 3))
  p.push(statDTxt(280, 47.2, '19.6', 11.5, cd.orange, 'middle', '700'))
  // the 95%-width level carried across, and the 5× marker
  p.push(statDLine(150, 178.64, 250, 178.64, cd.sep, 1.2, '4 4'))
  p.push(statDArr2(170, 178.64, 170, 53.2, cd.amber, 1.8))
  p.push(statDTxt(203, 118, '5× wider', 11, cd.amber, 'start', '700'))
  // band identities under the bars
  p.push(statDTxt(120, 226, 'CI for the mean', 11, cd.ink, 'middle', '700'))
  p.push(statDTxt(120, 240, '[500.04, 503.96]', 11, cd.tealInk, 'middle'))
  p.push(statDTxt(280, 226, 'individuals band', 11, cd.ink, 'middle', '700'))
  p.push(statDTxt(280, 240, '[490.2, 509.8]', 11, cd.tealInk, 'middle'))
  // axes
  p.push(statDArrow(46, 210, 392, 210, cd.ink, 2))
  p.push(statDArrow(46, 210, 46, 40, cd.ink, 2))
  p.push(statDTxt(52, 44, 'grams of width', 11, cd.ink, 'start', '700'))
  p.push(statDTxt(216, 256, 'the mean question is 5× tighter than the one-bag question', 11, cd.amber, 'middle', 'normal', 'italic'))
  return statDSvg(400, 264, 'The 5-times contrast on one grams axis: the confidence interval for the mean spans 3.92 grams while the individuals band for single bags spans 19.6 grams — exactly 5 times wider, marked by a double arrow between the two bar tops', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — the two dials: width at the 90 / 95 / 99 settings   */
/* ------------------------------------------------------------------ */
const statDFig4 = (): string => {
  const p: string[] = []
  p.push(statDRect(0, 0, 400, 264, cd.white, cd.white, 1.2, 0))
  p.push(statDTxt(200, 16, 'THE TWO DIALS: CONFIDENCE AGAINST WIDTH', 12, cd.tealInk, 'middle', '700'))
  // guide verticals from the baseline to each point
  p.push(statDLine(90, 210, 90, 124.47, cd.faint, 1.2, '2 4'))
  p.push(statDLine(200, 210, 200, 108.08, cd.faint, 1.2, '2 4'))
  p.push(statDLine(330, 210, 330, 76.06, cd.faint, 1.2, '2 4'))
  // the 95% width level carried across to the 99% column
  p.push(statDLine(206, 108.08, 390, 108.08, cd.sep, 1.2, '4 4'))
  // the tradeoff curve (heights = width × 26)
  p.push(`<polyline points="90,124.47 200,108.08 330,76.06" fill="none" stroke="${cd.orange}" stroke-width="2.4"/>`)
  p.push(statDDot(90, 124.47, cd.orange, 5))
  p.push(statDDot(200, 108.08, cd.orange, 5))
  p.push(statDDot(330, 76.06, cd.orange, 5))
  p.push(statDTxt(90, 108, '90%: width 3.2898', 11, cd.ink, 'middle', '700'))
  p.push(statDTxt(200, 92, '95%: width 3.92', 11, cd.ink, 'middle', '700'))
  p.push(statDTxt(330, 60, '99%: width 5.1516', 11, cd.ink, 'middle', '700'))
  // the 95 → 99 price gap
  p.push(statDArr2(344, 108.08, 344, 76.06, cd.amber, 1.8))
  p.push(statDTxt(344, 124, '+31.4%', 11, cd.amber, 'middle', '700'))
  // axes
  p.push(statDArrow(46, 210, 392, 210, cd.ink, 2))
  p.push(statDArrow(46, 210, 46, 40, cd.ink, 2))
  p.push(statDTxt(52, 44, 'interval width', 11, cd.ink, 'start', '700'))
  const dials: Array<[number, string]> = [[90, '90'], [200, '95'], [330, '99']]
  dials.forEach(([tx, lab]) => {
    p.push(statDLine(tx, 206, tx, 214, cd.ink, 1.6))
    p.push(statDTxt(tx, 224, lab, 11, cd.ink, 'middle', '700'))
  })
  p.push(statDTxt(216, 242, 'confidence level chosen (%)', 11.5, cd.ink, 'middle'))
  p.push(statDTxt(216, 256, 'turn the confidence dial up and the width dial pays', 11, cd.amber, 'middle', 'normal', 'italic'))
  return statDSvg(400, 264, 'The two dials as one tradeoff curve: interval width rises from 3.2898 at 90 percent confidence through 3.92 at 95 percent to 5.1516 at 99 percent, and the final step costs 31.4 percent more width than the 95 percent ring', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 1 — the three die throws checked against the peg    */
/* (endpoint values printed, verdicts marked)                          */
/* ------------------------------------------------------------------ */
const statDSol1 = (): string => {
  const p: string[] = []
  p.push(statDRect(0, 0, 400, 232, cd.white, cd.white, 1.2, 0))
  p.push(statDTxt(200, 16, 'THE THREE THROWS, CHECKED AGAINST THE PEG', 12, cd.tealInk, 'middle', '700'))
  // the peg
  p.push(statDLine(215, 44, 215, 168, cd.amber, 2, '6 4'))
  p.push(statDTxt(215, 38, 'peg: mu = 3.5', 11, cd.amber, 'middle', '700'))
  // throw 1: [2.8616, 3.6984] at y 64
  p.push(statDLine(103.3, 64, 249.7, 64, cd.structure, 3.2))
  p.push(statDLine(103.3, 58, 103.3, 70, cd.structure, 2.5))
  p.push(statDLine(249.7, 58, 249.7, 70, cd.structure, 2.5))
  p.push(statDDot(176.5, 64, cd.amber, 3.5))
  p.push(statDTxt(103.3, 54, '2.8616', 11, cd.ink, 'middle'))
  p.push(statDTxt(249.7, 54, '3.6984', 11, cd.ink, 'middle'))
  p.push(statDTxt(176.5, 80, 'captures', 11, cd.structure, 'middle', '700'))
  // throw 2: [3.4816, 4.3184] at y 104
  p.push(statDLine(211.8, 104, 358.2, 104, cd.teal, 3.2))
  p.push(statDLine(211.8, 98, 211.8, 110, cd.teal, 2.5))
  p.push(statDLine(358.2, 98, 358.2, 110, cd.teal, 2.5))
  p.push(statDDot(285, 104, cd.amber, 3.5))
  p.push(statDTxt(211.8, 94, '3.4816', 11, cd.ink, 'middle'))
  p.push(statDTxt(358.2, 94, '4.3184', 11, cd.ink, 'middle'))
  p.push(statDTxt(285, 120, 'captures — barely', 11, cd.teal, 'middle', '700'))
  // throw 3: [2.6316, 3.4684] at y 144
  p.push(statDLine(63, 144, 209.5, 144, cd.red, 3.2))
  p.push(statDLine(63, 138, 63, 150, cd.red, 2.5))
  p.push(statDLine(209.5, 138, 209.5, 150, cd.red, 2.5))
  p.push(statDDot(136.3, 144, cd.amber, 3.5))
  p.push(statDTxt(63, 134, '2.6316', 11, cd.ink, 'middle'))
  p.push(statDTxt(209.5, 134, '3.4684', 11, cd.ink, 'middle'))
  p.push(statDTxt(136.3, 160, 'misses', 11, cd.red, 'middle', '700'))
  // axis
  p.push(statDArrow(40, 176, 392, 176, cd.ink, 2))
  const ticks = [57.5, 92.5, 127.5, 162.5, 197.5, 232.5, 267.5, 302.5, 337.5, 372.5]
  const labs = ['2.6', '2.8', '3.0', '3.2', '3.4', '3.6', '3.8', '4.0', '4.2', '4.4']
  ticks.forEach((tx, k) => {
    p.push(statDLine(tx, 172, tx, 180, cd.ink, 1.6))
    p.push(statDTxt(tx, 193, labs[k], 11, cd.ink, 'middle'))
  })
  p.push(statDTxt(216, 209, 'sample mean x̄ of 64 rolls', 11.5, cd.ink, 'middle'))
  p.push(statDTxt(216, 224, '3.5 inside twice, outside once — the procedure in miniature', 11, cd.amber, 'middle', 'normal', 'italic'))
  return statDSvg(400, 232, 'The three die throws checked against the peg at mu 3.5 with every endpoint printed: 2.8616 to 3.6984 captures, 3.4816 to 4.3184 captures barely, and 2.6316 to 3.4684 misses because its top end 3.4684 stops short of 3.5', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 2 — the census peak annotated: P(exactly 95)        */
/* = 0.1800 with the 93..96 bracket at 0.6142                          */
/* ------------------------------------------------------------------ */
const statDSol2 = (): string => {
  const p: string[] = []
  p.push(statDRect(0, 0, 400, 224, cd.white, cd.white, 1.2, 0))
  p.push(statDTxt(200, 16, 'THE CENSUS PEAK, ANNOTATED', 12, cd.tealInk, 'middle', '700'))
  // gridlines at 0.05, 0.10, 0.15 (y = 190 − p × 720)
  const grid: Array<[string, number]> = [['0.05', 154], ['0.10', 118], ['0.15', 82]]
  grid.forEach(([lab, gy]) => {
    p.push(statDLine(46, gy, 390, gy, cd.faint, 1.2, '2 4'))
    p.push(statDTxt(42, gy + 4, lab, 11, cd.mid, 'end'))
  })
  // the bracket over 93..96
  p.push(statDLine(83, 44, 297, 44, cd.tealInk, 1.6))
  p.push(statDLine(83, 44, 83, 50, cd.tealInk, 1.6))
  p.push(statDLine(297, 44, 297, 50, cd.tealInk, 1.6))
  p.push(statDTxt(190, 38, '93..96 together: 0.6142', 11.5, cd.tealInk, 'middle', '700'))
  // five bars, counts 93..97, centers 100..340 step 60, width 34
  p.push(statDRect(83, 133.68, 34, 76.32, cd.panel2, cd.structure, 1.8, 2))
  p.push(statDRect(143, 102, 34, 108, cd.panel2, cd.structure, 1.8, 2))
  p.push(statDRect(203, 80.4, 34, 129.6, cd.panel2, cd.orange, 2.4, 2))
  p.push(statDRect(263, 81.77, 34, 128.23, cd.panel2, cd.structure, 1.8, 2))
  p.push(statDRect(323, 109.49, 34, 100.51, cd.panel, cd.red, 1.8, 2))
  // value labels
  p.push(statDTxt(100, 127.7, '0.1060', 11, cd.ink, 'middle'))
  p.push(statDTxt(160, 96, '0.1500', 11, cd.ink, 'middle'))
  p.push(statDTxt(220, 74.4, '0.1800', 12, cd.orange, 'middle', '700'))
  p.push(statDTxt(280, 75.8, '0.1781', 11, cd.ink, 'middle'))
  p.push(statDTxt(340, 103.5, '0.1396', 11, cd.red, 'middle', '700'))
  // axes
  p.push(statDArrow(46, 190, 392, 190, cd.ink, 2))
  p.push(statDArrow(46, 190, 46, 30, cd.ink, 2))
  p.push(statDTxt(52, 34, 'probability', 11, cd.ink, 'start', '700'))
  const counts = ['93', '94', '95', '96', '97']
  counts.forEach((c, k) => p.push(statDTxt(100 + k * 60, 204, c, 11, cd.ink, 'middle')))
  p.push(statDTxt(220, 220, 'even the peak owns under a fifth of the chances', 11, cd.amber, 'middle', 'normal', 'italic'))
  return statDSvg(400, 224, 'The census peak annotated: bars for capture counts 93 through 97 with the 95 bar highlighted at probability 0.1800, the bracket showing counts 93 through 96 together at 0.6142, and the first hot-zone bar 97 at 0.1396', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 3 — the confidence-price ratio as one picture       */
/* (the 95% width 3.92 against the 99% width 5.1516, the extra         */
/* 31.4% shaded)                                                       */
/* ------------------------------------------------------------------ */
const statDSol3 = (): string => {
  const p: string[] = []
  p.push(statDRect(0, 0, 400, 200, cd.white, cd.white, 1.2, 0))
  p.push(statDTxt(200, 16, 'THE PRICE OF FOUR EXTRA POINTS', 12, cd.tealInk, 'middle', '700'))
  // the 95% row (30 px per gram)
  p.push(statDRect(160, 60, 117.6, 22, cd.panel2, cd.structure, 1.8, 3))
  p.push(statDTxt(154, 75, '95% width', 11, cd.ink, 'end', '700'))
  p.push(statDTxt(284, 75, '3.92', 11.5, cd.orange, 'start', '700'))
  // the 99% row, with the extra 31.4% segment highlighted
  p.push(statDRect(160, 118, 154.55, 22, cd.panel, cd.structure, 1.8, 3))
  p.push(statDRect(277.6, 118, 36.95, 22, cd.panel2, cd.orange, 2, 3))
  p.push(statDTxt(154, 133, '99% width', 11, cd.ink, 'end', '700'))
  p.push(statDTxt(321, 133, '5.1516', 11.5, cd.orange, 'start', '700'))
  // the 95% level carried down, and the extra-width bracket
  p.push(statDLine(277.6, 52, 277.6, 148, cd.sep, 1.2, '4 4'))
  p.push(statDArr2(277.6, 158, 314.55, 158, cd.amber, 1.8))
  p.push(statDTxt(296, 174, '+31.4%', 11, cd.amber, 'middle', '700'))
  p.push(statDTxt(216, 190, '5.1516 / 3.92 = 1.3142 — the price of 4 extra points', 11.5, cd.ink, 'middle', '700'))
  return statDSvg(400, 200, 'The confidence price as one picture: the 95 percent width 3.92 and the 99 percent width 5.1516 as bars on one scale, the extra 31.4 percent segment shaded and bracketed, and the ratio 5.1516 over 3.92 equals 1.3142 printed beneath', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
export const lessonStatD: Lesson = {
  id: 'stat-what-confidence-does-and-does-not-mean',
  number: '6.4',
  title: 'What Confidence Does and Does Not Mean',
  prerequisites: ['stat-confidence-intervals-for-means', 'stat-proportions-and-sample-size', 'stat-the-sample-mean-as-a-random-variable'],
  concepts: [
    'capture rate',
    'repeated sampling',
    'long-run frequency',
    'credible interval',
    'frequentist',
    'Bayesian',
    'individuals band',
    'misreading',
  ],
  objectives: [
    'Say what 95% really counts: the procedure\u2019s capture rate over many repeated studies — never a promise about one finished interval.',
    'Build a z-interval from its SE and margin, walk three real throws against a fixed mean, and mark each capture or miss calmly.',
    'Read the 100-interval census — peak 0.1800, hot tail 0.2578, cold tail 0.1280 — and tell long-run rate from batch luck.',
    'Correct the four classic misreadings, using the 5× width contrast (3.92 against 19.6) wherever the one-bag confusion appears.',
    'Price confidence on purpose: compute the 1.3142× cost of 99% over 95% and choose the dial that the risk deserves.',
  ],
  sources: ['openstax-intro-stats-ci', 'jam-ms-2026-syllabus'],
  blocks: [
    /* ============================ section 1 ========================= */
    { kind: 'heading', text: 'What 95% Actually Counts' },
    { kind: 'para', text: 'Play a small game before any symbols arrive. A peg stands in the ground. The peg is the true mean, and it never moves. You hold rings, and each ring is an interval. Throw one ring: it lands around the peg, or it does not. There is no third outcome. There is no half-capture. Now throw many rings, all made by the same careful thrower. Count the hits. If about 95 in every 100 land around the peg, you are a 95% thrower. That is the whole picture. Hold onto it, because every hard part later is just this game wearing a suit.' },
    { kind: 'para', text: 'The game has grown-up names, and each name arrives second, on purpose. Building the interval again and again on fresh data is called **repeated sampling** — the throw, made many times. The thrower\u2019s hit share is called the **capture rate** — the share of intervals that hold the fixed mean. And the 95% itself is a **long-run frequency** — a rate counted over many tries, never a bet on one throw. Notice where the 95% lives: in the thrower, not in any one ring. A ring already thrown has already landed. Can you see why the same holds for every interval you will ever compute? The next paragraphs spend exactly that idea.' },
    { kind: 'para', text: 'Now put real numbers into the game, borrowed from 6.2\u2019s machinery. One fair die carries sigma = 1.7078 per roll. Average 64 rolls, and the average\u2019s wobble shrinks to SE = 0.2135. The 95% margin is 1.96 × 0.2135 = 0.4184, so every ring is x̄ ± 0.4184 — a ring 0.8368 wide. Only the centre moves with the data. The Illustration below builds one ring slowly, step by step. Then the table throws three.' },
    { kind: 'example', title: 'Build one 95% ring from 64 rolls, step by step', steps: [
      'Sol. One fair die carries $\\sigma^2 = 35/12$, so $\\sigma = 1.7078$ (4 dp) — the wobble of a single roll.',
      'Now, average 64 rolls: $SE = \\sigma/\\sqrt{64} = 1.7078/8 = 0.2135$ — averaging shrinks the wobble by the square root of n.',
      'So, the 95% margin: $1.96 \\times 0.2135 = 0.4184$ — the reach on each side of the sample mean x̄.',
      'Check, for x̄ = 3.28: the ring is $3.28 \\pm 0.4184$, that is [2.8616, 3.6984] — 0.8368 wide, end to end.',
      'Hence every ring from this procedure is x̄ ± 0.4184: the width never changes, only the centre moves with the data.',
    ], answer: 'SE 0.2135, margin 0.4184, width 0.8368 — for x̄ = 3.28 the ring is [2.8616, 3.6984].' },
    { kind: 'table', caption: 'The three hypothetical throws of the 95% procedure (n = 64, SE 0.2135, margin 0.4184): two rings land around the peg at mu = 3.5 and one stops short — a 2-of-3 day, which is an honest day.', head: ['Throw', 'Sample mean x̄', '95% interval', 'Verdict'], rows: [
      ['1', '3.28', '[2.8616, 3.6984]', 'captures mu = 3.5'],
      ['2', '3.90', '[3.4816, 4.3184]', 'captures — barely'],
      ['3', '3.05', '[2.6316, 3.4684]', 'misses'],
    ] },
    { kind: 'figure', caption: 'The ring-toss picture: the peg at mu = 3.5 on the die-mean axis, and three thrown rings — the intervals [2.8616, 3.6984] and [3.4816, 4.3184] encircle the peg (the second barely), while [2.6316, 3.4684] stops short of it. Two hits in three throws is an honest day for a 95% thrower.', svg: statDFig1() },
    { kind: 'para', text: 'Read the table like a scoreboard. Two hits, one miss. Is the thrower broken? No. Would you demand three hits from a 95% thrower? Also no. Even a perfect 95% thrower misses about 5 throws in every 100, so small batches wobble hard. Wobble is not a flaw; it is arithmetic. The scoreboard belongs to many throws, not to three. The next section throws a big batch — 100 rings — and counts it EXACTLY.' },
    { kind: 'callout', tone: 'definition', title: 'Confidence level (the grown-up sentence)', text: 'A confidence level of 95% is said to hold for an interval procedure when, over many independent uses of the procedure on fresh samples, about 95% of the intervals produced capture the fixed parameter. In five-year-old words: the thrower hits the peg about 95 times in 100 throws — the promise describes the thrower\u2019s record, never the ring already lying on the ground.' },
    { kind: 'callout', tone: 'insight', title: 'One ring, one fact', text: 'Once your interval is computed, the probability question is over. It captured, or it missed. You usually cannot tell which — and that is the honest ache of statistics. The 95% was never a property of YOUR interval. It is the thrower\u2019s record, and it stays with the method. Any sentence that gives your finished interval a 95% chance of being right has already misread the game. Section 3 will fix that sentence carefully.' },

    /* ============================ section 2 ========================= */
    { kind: 'heading', text: 'The 100-Intervals Demonstration, Exactly' },
    { kind: 'para', text: 'Ask the sharp question: if the thrower is 95%, what EXACTLY happens in 100 throws? Guessing is not allowed. The throws can be counted by exact mathematics. Each ring is one independent trial with capture chance 0.95. The number of hits among 100 such trials follows the binomial law. So the whole demonstration is one formula, evaluated honestly. No simulations, no rounding games — the census below is exact.' },
    { kind: 'equation', latex: 'X \\sim \\mathrm{Bin}(100,\\; 0.95) \\qquad P(X = k) = \\binom{100}{k}(0.95)^{k}(0.05)^{100-k} \\tag{1}', note: 'The capture count X among 100 independent intervals, each capturing with probability 0.95. Every census number in this lesson is this law evaluated exactly — the register\u2019s four pins all come from it.' },
    { kind: 'derivation', title: 'The census formula, from the binomial law', statement: 'If 100 independent intervals each capture with probability 0.95, the chance that exactly 95 capture is $\\binom{100}{95}(0.95)^{95}(0.05)^{5}$, and it evaluates to 0.1800.', steps: [
      { label: 'Name the count', formula: 'X \\sim \\mathrm{Bin}(100,\\; 0.95)', explanation: 'X is the number of capturing intervals among the 100. Each interval is one independent trial, and each trial captures with the same chance 0.95. That is the binomial setting exactly.' },
      { label: 'One path\u2019s probability', formula: '0.95^{95} \\times 0.05^{5}', explanation: 'Take one named arrangement — 95 specified intervals capture, 5 specified ones miss. Its probability multiplies the 95 successes with the 5 failures: 0.95⁹⁵ × 0.05⁵. Every arrangement carries this same tiny probability.' },
      { label: 'Count the arrangements', formula: '\\binom{100}{95} = \\binom{100}{5} = 75287520', explanation: 'The 5 miss-slots may sit anywhere among the 100 trials. Choosing their seats gives 75287520 equally likely arrangements — the same number read as C(100, 5).' },
      { label: 'Add the paths', formula: '\\binom{100}{95}(0.95)^{95}(0.05)^{5} = 0.1800', explanation: 'Multiply the one-path probability by the number of paths. The product lands at 0.1800 (4 dp) — the census\u2019s peak, pinned by the register and re-verified here.' },
    ], result: 'So $P(X = 95) = \\binom{100}{95}(0.95)^{95}(0.05)^{5} = 0.1800$ — even the likeliest batch owns under a fifth of the chances.' },
    { kind: 'para', text: 'Stand at the peak first. The single most likely count is exactly 95 captures. Even so, its probability is only 0.1800 — under one fifth. Read that twice. The BEST batch of 100 owns barely 18% of the chances. A batch landing at 95 beats every other single count, yet it is still unlikely in itself. So real batches usually miss the target by a little. That is normal, expected, and no cause for doubt.' },
    { kind: 'table', caption: 'The exact binomial census for 100 intervals from an honest 95% procedure: the peak count and the three zones, each evaluated exactly. The zones partition the throws: 0.1280 + 0.6142 + 0.2578 = 1.0000.', head: ['Capture count in 100 throws', 'Exact probability', 'How to read it'], rows: [
      ['at most 92', '0.1280', 'a cold batch — about one in eight'],
      ['exactly 95', '0.1800', 'the likeliest single count — still under one fifth'],
      ['93 through 96', '0.6142', 'the common zone — about three batches in five'],
      ['at least 97', '0.2578', 'a hot batch — about one in four'],
    ] },
    { kind: 'figure', caption: 'The census as bars: the exact probability of each capture count from 88 to 100, peaking at exactly 95 with probability 0.1800. The cold zone (at most 92, total 0.1280) and the hot zone (at least 97, total 0.2578) are shaded — both are everyday weather for an honest procedure.', svg: statDFig2() },
    { kind: 'para', text: 'Now read the whole picture at once. In 100 tries, the hit count wanders across a wide band. At most 92 captures happens with probability 0.1280. At least 97 happens with probability 0.2578. Between them sits the common zone, 93 through 96, at 0.6142. Check the total yourself: 0.1280 + 0.6142 + 0.2578 = 1.0000. A hot batch of 97 or more is roughly a one-in-four event. Hot weather, yes. Shocking news, no.' },
    { kind: 'callout', tone: 'insight', title: 'Long run, not batch promise', text: 'Here is the lesson\u2019s spine. Confidence is a LONG-RUN frequency, and no batch is promised anything. A batch of 100 may run cold at 0.1280 or hot at 0.2578, and the procedure stays exactly as honest as before. So never audit confidence on one batch. Audit it on the thrower\u2019s whole record — many studies, many intervals — where the 95% rate finally shows itself.' },
    { kind: 'callout', tone: 'warn', title: 'Do not grade your batch', text: 'Seeing 97 captures in 100 does not prove the procedure is better than 95%. Seeing 92 does not prove it is worse. Both counts live inside the exact census of an honest 95% thrower. The wobble belongs to the batch; the rate belongs to the procedure. Mixing those two up is the oldest misreading in this chapter — and the exercises will ask you to keep them apart.' },
    { kind: 'para', text: 'Why 100 as the demonstration batch? Because 100 is big enough to show the wobble and small enough to compute by hand. The same laws run at any batch size — the binomial law does the counting, and the census just moves. So when a reader asks “why did my study see 92 captures?”, the honest answer starts here: price the census at YOUR batch size, and ask where 92 sits inside it. Small batches wobble harder. Big batches huddle nearer the target. That is the whole machine, and you now own it.' },

    /* ============================ section 3 ========================= */
    { kind: 'heading', text: 'The Four Misreadings, Corrected' },
    { kind: 'para', text: 'Confidence gets misheard in four ways, and every mishearing sounds sensible. Say each one out loud once, so you recognise it in the wild. Then correct it with one honest sentence. Four small fixes. Take them slowly, and you will read like a statistician.' },
    { kind: 'list', marker: 'roman', items: [
      'Misreading (a): “there is a 95% probability that mu is in THIS interval.” Wrong — mu is a fixed peg, and your interval is already built. The honest sentence: “this interval came from a procedure that captures mu in about 95% of its uses.”',
      'Misreading (b): “95% of the data lies in the interval.” Wrong — that is the individuals band\u2019s job, and that band is 5× wider. The honest sentence: “about 95% of bags lie in mu ± 1.96 sigma = [490.2, 509.8]; the interval [500.04, 503.96] answers the mean question.”',
      'Misreading (c): “there is a 95% chance the next sample\u2019s mean lands in the interval.” Wrong — the next sample builds its own fresh ring with its own 95%. An old ring never catches new throws.',
      'Misreading (d): “95% confident just means 95% sure.” Wrong — sureness is a degree of belief, and this machinery never issues one. The honest sentence names the record: about 95 captures per 100 uses.',
    ] },
    { kind: 'para', text: 'Now zoom into misreading (b), because it owns the widest gap. The mean question and the one-bag question sound alike. They are not alike. The CI [500.04, 503.96] is 3.92 grams wide, because averaging 25 bags shrinks the wobble to SE = 1. The individuals band mu ± 1.96 sigma = [490.2, 509.8] is 19.6 grams wide, because one bag carries the full sigma = 5. Divide the widths: 19.6 / 3.92 = 5, exactly. Five times wider — the square root of 25, undone. Different questions, different widths.' },
    { kind: 'equation', latex: '\\mu \\pm 1.96\\,\\sigma \\;=\\; [490.2,\\; 509.8] \\qquad \\frac{\\text{band width}}{\\text{CI width}} = \\frac{19.6}{3.92} = 5 \\tag{2}', note: 'The individuals band for a normal population: about 95% of single bags land inside it. Its width keeps the full sigma, while the CI\u2019s width divides sigma by √n — here √25 = 5, so the ratio is exactly 5.' },
    { kind: 'figure', caption: 'The 5× contrast on one axis: the CI for the mean is 3.92 grams wide; the individuals band for single bags is 19.6 grams wide — exactly 5 times wider. Different questions, different widths; quote the band that matches the question.', svg: statDFig3() },
    { kind: 'para', text: 'One honest aside, because the demonstration knows what the baker does not. The filling line\u2019s true mean is mu = 500 grams. Look at the carried interval\u2019s lower edge: 500.04. So THIS interval is one of the 5% misses — it stops 0.04 grams short of the true mean. Nothing broke. The baker cannot see it, and the procedure is as honest as ever. That is precisely the ache this lesson teaches you to carry calmly.' },
    { kind: 'callout', tone: 'definition', title: 'Individuals band', text: 'An individuals band is said to be the range mu ± 1.96 sigma, which holds about 95% of the individual values of a normal population. In five-year-old words: it is the wide ribbon where single bags live — here [490.2, 509.8], five times wider than the mean\u2019s narrow ring.' },
    { kind: 'para', text: 'All four corrections share one root. This machinery is **frequentist** — it treats mu as fixed and the data as the only random thing in the room. So the only probability it may speak is a long-run frequency over repeated sampling. Ask it for a probability about mu, and it truthfully answers: none. That refusal is not shyness. It is the school\u2019s whole grammar, and naming it is part of reading honestly.' },
    { kind: 'callout', tone: 'insight', title: 'The other philosophy, named', text: 'There is a second school: **Bayesian**. It treats mu as random, starts from a prior, and updates that prior with data. Its interval is a **credible interval** — and there, “mu sits inside with probability 0.95” is a legal sentence. Same numbers, different grammar. This book stays frequentist until chapter 8, where the Bayesian door opens on its own doorstep. Until then, name your school whenever you quote an interval.' },

    /* ============================ section 4 ========================= */
    { kind: 'heading', text: 'What You Paid For: the Price Register' },
    { kind: 'para', text: 'Think of confidence and width as two dials on one machine. Turn the confidence dial up, and the machine demands a wider ring. Turn it down, and the ring tightens but misses more often. You never set one dial alone. Every interval you report has paid SOME price. The skill is knowing the price and choosing it on purpose.' },
    { kind: 'para', text: 'Put prices on the dial turns, using the sugar register where SE = 1. At 90%, the margin is 1.6449 and the width 3.2898. At 95%, the margin is 1.96 and the width 3.92. At 99%, the margin is 2.5758 and the width 5.1516. The upgrade from 95% to 99% costs 5.1516 / 3.92 = 1.3142. That is 31.4% more width for 4 more points of confidence. From 90% to 99% the price is 1.5659×. The top of the dial is dear.' },
    { kind: 'table', caption: 'The confidence-price register on the sugar register (sigma = 5, n = 25, SE = 1): the three standard dial settings with their z∗ multipliers, margins, widths, and each price against the 95% reference. The 99% dial costs 1.3142×; against the 90% dial it costs 1.5659×.', head: ['Confidence', 'z∗ multiplier', 'Margin (SE = 1)', 'Width', 'Price vs 95%'], rows: [
      ['90%', '1.6449', '1.6449', '3.2898', '0.8392× (narrower)'],
      ['95%', '1.9600', '1.9600', '3.92', 'the reference'],
      ['99%', '2.5758', '2.5758', '5.1516', '1.3142× — 31.4% wider'],
    ] },
    { kind: 'figure', caption: 'The two dials as one picture: interval width rises as confidence climbs — 3.2898 at 90%, 3.92 at 95%, 5.1516 at 99% — and the last step costs 31.4% more width than the 95% ring. Confidence and width are one tradeoff, never two free choices.', svg: statDFig4() },
    { kind: 'example', title: 'Price the upgrade from 95% to 99%, then decide', steps: [
      'Sol. The 95% ring on the sugar register spans 3.92 grams; the 99% ring spans 5.1516 grams.',
      'Now, the price: $5.1516 / 3.92 = 1.3142$ — the 99% ring is 31.4% wider, for 4 extra points of confidence.',
      'So, the other rung: against the 90% width 3.2898, the 99% price is $5.1516 / 3.2898 = 1.5659$ — the top of the dial is dear.',
      'Check, the dial logic: the margin scales with z∗, and z∗ climbs 1.6449 → 1.9600 → 2.5758, so the widths must follow.',
      'Hence pay the 1.3142× price when a miss is costly — a safety limit, a medical dose — and stay at 95% when wobble is cheap.',
    ], answer: '99% costs 1.3142× the 95% width (31.4% wider; 1.5659× against 90%) — pay when misses hurt.' },
    { kind: 'formula', name: 'The confidence-price ratio', latex: '\\frac{\\text{width at } 99\\%}{\\text{width at } 95\\%} = \\frac{2.5758}{1.9600} = 1.3142', note: 'The price register: 99% confidence buys its smaller miss rate with 31.4% more width; against the 90% dial the price is 1.5659×. Every ratio is exact at the printed digits.' },
    { kind: 'para', text: '6.3 taught the other lever: sample size. More data shrinks the SE, so EVERY width falls. Confidence and sample size work the two ends of one trade. The design choice is always a pair: pick the confidence the risk deserves, then buy the width down with n. A wide ring from lazy data is not “careful”. It is the price register talking — and an honest reader hears it.' },

    /* ============================ section 5 ========================= */
    { kind: 'heading', text: 'The Honest Reader\u2019s Checklist' },
    { kind: 'para', text: 'Before you quote ANY interval, walk five questions. The walk takes a minute. It catches every misreading in this lesson. Say the questions in order, every time, until they are automatic. Then report what they found.' },
    { kind: 'list', items: [
      'What parameter? Name the exact thing the interval is about — a mean, a proportion — in one plain phrase.',
      'What procedure? Name the method and its assumptions: z or t, sigma known or estimated, the sample size.',
      'What capture rate? State the confidence as the procedure\u2019s long-run rate — never as a probability about this interval.',
      'What width? Report how wide the ring is, and whether it answers a mean question or a single-item question.',
      'What population? Say where the data came from. The claim travels no further than that crowd.',
    ] },
    { kind: 'para', text: 'Watch the checklist work. Row 1 kills “95% of bags weigh 500.04 to 503.96 grams” — the parameter is the MEAN, not the bags. Row 3 kills “there is a 95% probability mu is in this interval”. Row 4 kills the one-bag confusion with the width check: 3.92 against 19.6, a factor of 5. Row 5 stops a filling-line claim from travelling to every factory on Earth. Five rows, four misreadings dead, every time.' },
    { kind: 'para', text: 'Practice the walk once here, on throw 1 of the die register. Parameter: mu, the long-run average of 64-roll batches. Procedure: a 95% z-interval with sigma = 1.7078 known and n = 64. Capture rate: about 95 of every 100 such intervals. Width: 0.8368, answering a MEAN question. Population: throws of THIS die. Five answers, one breath — and the interval is now an honest claim instead of a naked pair of numbers.' },
    { kind: 'callout', tone: 'definition', title: 'Credible interval', text: 'A credible interval is said to be a Bayesian range for which, given the observed data and a stated prior, the parameter has the stated posterior probability of lying inside it. In five-year-old words: the Bayesian\u2019s ribbon really does come with a probability tag, because their grammar lets mu wiggle — that is the other philosophy\u2019s gift, and chapter 8 opens that door properly.' },
    { kind: 'para', text: 'So the two schools sit side by side, and honest readers name which one they are using. The **frequentist** interval promises a capture rate over repeated sampling; mu stays a fixed peg. The **Bayesian** credible interval promises a probability about mu, bought with a prior; the peg is allowed to wobble. Neither is cheating. But mixing the grammars — quoting a capture rate as if it were a belief, or a belief as if it were a rate — is exactly the misreading this lesson exists to kill.' },

    /* ============================ section 6 ========================= */
    { kind: 'heading', text: 'The Chapter\u2019s Arc, Read Honestly' },
    { kind: 'para', text: 'Stand back and see the chapter whole. 6.1 replaced a single guess with a wobble-aware point estimate. 6.2 turned the point into an interval with a stated confidence price. 6.3 rebuilt the whole engine for proportions, where sigma hides inside p. And 6.4 — this lesson — taught the reading discipline: what the promise counts, what it costs, and what it never said. Point, interval, proportion, discipline. That is the arc.' },
    { kind: 'table', caption: 'The chapter\u2019s arc in one table: each lesson banked a tool and a reading rule, and 6.4\u2019s rule sits on top of all three — the discipline that turns printed intervals into honest claims.', head: ['Lesson', 'What it banked', 'The reading rule it demands'], rows: [
      ['6.1', 'the sample mean as a random variable', 'an estimate without its wobble is a rumour'],
      ['6.2', 'the z-interval and its width dial', 'name the confidence as a procedure rate'],
      ['6.3', 'proportions and the sample-size dial', 'a poll\u2019s margin is a design choice, priced in n'],
      ['6.4', 'what confidence does and does not mean', 'quote parameter, procedure, rate, width, population'],
    ] },
    { kind: 'terms', items: [
      { term: 'capture rate', def: 'The long-run share of intervals a procedure captures: about 95 in every 100 for a 95% method. It belongs to the procedure, never to one built interval.' },
      { term: 'repeated sampling', def: 'The imaginary stack of studies: build the interval again on fresh data, many times over. Confidence describes the whole stack, not one study in it.' },
      { term: 'long-run frequency', def: 'A probability read as a rate over many tries — the ring-toss thrower\u2019s hit share — rather than a bet on any single throw.' },
      { term: 'credible interval', def: 'The Bayesian range: given the data and a stated prior, mu has the stated probability of lying inside it. The other philosophy\u2019s interval — chapter 8\u2019s doorstep.' },
      { term: 'frequentist', def: 'The school that treats mu as fixed and data as random. Confidence is this school\u2019s long-run capture promise, not a degree of belief about any one interval.' },
      { term: 'Bayesian', def: 'The school that treats mu as random and updates a prior with data. Its reward is probability sentences about mu that a frequentist cannot make.' },
      { term: 'individuals band', def: 'The range mu ± 1.96 sigma holding about 95% of single items in a normal population — 19.6 grams wide here, exactly 5× the mean\u2019s interval width of 3.92.' },
      { term: 'misreading', def: 'One of the four classic ways to hear confidence wrongly: a probability about mu, the data inside the interval, the next sample\u2019s landing, or private sureness.' },
    ] },
    { kind: 'para', text: 'Work the exercises with the census table open. They ask you to say what 95% counts, to walk the three die throws, to correct each misreading with its honest sentence, to price the dial turns, and to prove the census peak exactly. Every number is pinned — 0.1800, 0.2578, 0.1280, 0.6142, 3.92, 19.6, 1.3142, 1.5659, 0.2135, 0.4184 — and every one can be recomputed from the machinery you now own.' },
    { kind: 'callout', tone: 'exam', title: 'Where the exams price this lesson', text: 'AP Statistics grades interpretation items EXACTLY on this discipline — “interpret the 95% confidence level” is a stock free-response point, and answers that attach the probability to the fixed interval lose it. The digital SAT\u2019s inference items test the same skill in smaller clothes: which sentence describes the METHOD, not the one result. A-Level and IB award reading marks for naming the procedure behind a quoted interval. IIT JAM MS prices the language directly — Section 9\u2019s “confidence intervals and confidence coefficient” expects the frequentist grammar stated without slipping, and the Bayesian alternative named when it appears.' },
    { kind: 'para', text: 'One last word, coach to reader. You will compute hundreds of intervals in your life. Some will miss — about 5 in every 100, forever, no matter how good you are. Let them. The promise was never about the one in your hands. It was about you, the thrower. Now you can say so, honestly, in one sentence. That is the whole lesson. Really.' },

    /* ============================ exercises ========================= */
    { kind: 'exercises', title: 'Exercises 6.4', sets: [
      { level: 'L1', questions: [
        { q: 'In one honest sentence: when a procedure is called “95% confident”, what does the 95% count?',
          solution: [
            'Sol. The 95% counts the PROCEDURE\u2019s long-run hits: over many studies, about 95 of every 100 intervals it builds capture the fixed mean $\\mu$.',
            'Now, the scene: think of ring toss — the ring is the interval, the peg is $\\mu$, and 95 is the thrower\u2019s hit share over many throws.',
            'So, the promise is about the thrower (the method), never about one ring: a single interval is born captured or missed, already decided.',
            'Hence 95% is a rate of success across repeated sampling — the capture rate belongs to the method, not to the interval.',
          ],
          answer: '95% counts the procedure\u2019s capture rate — about 95 of every 100 intervals capture mu over many repeated studies.' },
        { q: 'One interval from the 95% procedure is [2.8616, 3.6984], and the true mean is 3.5. Why is there no “95% probability” left over for THIS one interval?',
          solution: [
            'Sol. Look once: 3.5 lies between 2.8616 and 3.6984, so this interval captured — and once built, the die is cast.',
            'Now, where the randomness was spent: in the sampling. The data wobbled, the interval wobbled, and the numbers landed where they landed.',
            'So, mu never moved: it is a fixed peg, so “3.5 is inside this interval” is simply TRUE here — no 95% is needed about it.',
            'Check, the mirror case: had the interval been [2.6316, 3.4684], the sentence “3.5 is inside” would be simply FALSE — still no probability.',
            'Hence one built interval either captures or does not: the 95% lives in the method\u2019s repeat performance, not in any finished ring.',
          ],
          answer: 'No probability remains: this interval captured, so mu inside [2.8616, 3.6984] is a settled fact; the 95% describes the method\u2019s long-run rate.' },
      ] },
      { level: 'L2', questions: [
        { q: 'A 95% z-procedure from n = 64 rolls of one die has SE = 0.2135 and margin 0.4184. For sample means x̄ = 3.28, 3.90 and 3.05, state each interval and decide: capture or miss (mu = 3.5)?',
          solution: [
            'Sol. Each interval is x̄ ± 0.4184: the three throws are [2.8616, 3.6984], [3.4816, 4.3184] and [2.6316, 3.4684].',
            'Now, the first: 3.5 lies between 2.8616 and 3.6984 — captured, with room to spare.',
            'So, the second: $3.4816 < 3.5 < 4.3184$ — captured, but barely: the peg sits only 0.0184 above the lower end.',
            'Check, the third: its top end is 3.4684, and $3.4684 < 3.5$ — the peg sits outside, so this throw MISSES.',
            'Hence two captures and one miss: a 66% day for the 95% procedure — allowed, ordinary in small batches, and no evidence of anything broken.',
          ],
          figures: [{ svg: statDSol1(), caption: 'The three throws checked against the peg: the intervals for x̄ 3.28, 3.90 and 3.05 on one die-mean axis, every endpoint printed, with the dashed mu = 3.5 line — two rings encircle the peg and one stops just short of it.' }],
          answer: '[2.8616, 3.6984] captures; [3.4816, 4.3184] captures (barely); [2.6316, 3.4684] misses mu = 3.5.' },
        { q: 'Throw 3 missed. What does that ONE miss prove — and what does it not prove?',
          solution: [
            'Sol. One miss proves only that this sample wobbled the unlucky way: 5% of all throws from an honest 95% procedure MUST miss, by design.',
            'Now, what it does not prove: nothing about the procedure is broken, and nothing new about mu was learned — mu stayed at 3.5 the whole time.',
            'So, judge the method by many throws, never by one: a single missed ring is the price of playing the game at all.',
            'Check, the symmetry: had throw 3 captured, you would not claim the procedure was BETTER than 95% — so a miss must not damn it either.',
            'Hence the honest sentence is “this interval missed” — not “the method failed”, and not “the confidence was wrong”.',
          ],
          answer: 'A miss proves only that this batch landed in the unlucky 5% — it breaks neither the procedure nor mu\u2019s value.' },
        { q: 'Rebuild the machinery from scratch: with n = 64 and sigma = 1.7078 for one fair die, verify SE = 0.2135 and the 95% margin 0.4184.',
          solution: [
            'Sol. One fair die carries $\\sigma^2 = 35/12$, so $\\sigma = 1.7078$ (4 dp) — the wobble of a single roll.',
            'Now, the SE ladder: $SE = \\sigma/\\sqrt{n} = 1.7078/\\sqrt{64} = 1.7078/8 = 0.2135$.',
            'So, the 95% margin: $1.96 \\times 0.2135 = 0.4184$ (4 dp) — the reach on each side of x̄.',
            'Check, the width: $2 \\times 0.4184 = 0.8368$, and each pinned interval spans exactly that — 3.6984 − 2.8616 = 0.8368.',
            'Hence the register checks end to end: SE 0.2135, margin 0.4184, width 0.8368 — all three intervals built from the same two numbers.',
          ],
          answer: 'SE = 1.7078/8 = 0.2135 and margin = 1.96 × 0.2135 = 0.4184, so every 95% ring spans 0.8368.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A newsreader says: “There is a 95% probability that the true mean lies in THIS interval.” Correct the sentence (misreading (a)).',
          solution: [
            'Sol. The corrected sentence: “This interval was built by a procedure that captures the true mean in about 95% of its uses.”',
            'Now, why the swap matters: mu is a fixed peg — it either is inside this finished interval or is not, so no 95% probability can attach to it.',
            'So, what is actually random: the SAMPLING — the data that built the interval — and the 95% is that randomness\u2019s long-run success rate.',
            'Hence the correction moves the percentage from the interval to the procedure: confidence describes the thrower, never one thrown ring.',
          ],
          answer: '“This interval came from a procedure that captures mu in about 95% of repeated uses” — the 95% belongs to the procedure, not to this interval.' },
        { q: 'A reader says: “So 95% of the bags weigh between 500.04 and 503.96 grams.” Fix this with the width contrast (misreading (b)).',
          solution: [
            'Sol. The sentence confuses two bands: the CI [500.04, 503.96] is about the MEAN mu, while single bags live in mu ± 1.96 sigma = [490.2, 509.8].',
            'Now, the widths: the CI is 3.92 grams wide; the individuals band is 19.6 grams wide — exactly 5 times wider.',
            'So, the honest data sentence: about 95% of bags lie in [490.2, 509.8] (normal population), while the CI answers a different question — where the mean sits.',
            'Check, the ratio\u2019s engine: 19.6 / 3.92 = 5 exactly, because the CI divides sigma by √25 = 5 while single bags carry the full sigma = 5.',
            'Hence the correction: different questions, different widths — never quote a mean-interval as a range for single bags.',
          ],
          answer: 'No: the CI [500.04, 503.96] is about mu; about 95% of bags lie in the 19.6-gram individuals band [490.2, 509.8] — exactly 5× wider.' },
        { q: 'In 100 intervals from the 95% procedure, seeing 97 or more captures has exact probability 0.2578. Why is a 97+ batch NOT shocking news?',
          solution: [
            'Sol. The census says it directly: $P(X \\geq 97) = 0.2578$ — roughly one batch in four runs that hot.',
            'Now, the feel: if a quarter of all batches run 97+, then a 97+ batch is everyday weather, not a miracle.',
            'So, the honest read: a hot batch is a mildly lucky day inside an honest procedure\u2019s spread — not proof that the rate rose, and not proof that anything failed.',
            'Check, the other tail: 92 or fewer captures runs at probability 0.1280 — cold days are equally ordinary.',
            'Hence only the census tells you what is shocking: confidence promises the LONG RUN, and any single batch may run hot or cold.',
          ],
          answer: 'P(≥ 97 captures) = 0.2578 — about one batch in four; a hot batch is ordinary wobble, not news.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The same register priced at 95% spans 3.92; at 99% it spans 5.1516. Compute the price of the upgrade and say when it is worth paying.',
          solution: [
            'Sol. The price: $5.1516 / 3.92 = 1.3142$ — the 99% interval is 31.4% wider than the 95% one.',
            'Now, the other rung: against the 90% width 3.2898, the 99% width ratios to $5.1516 / 3.2898 = 1.5659$ — the top of the dial is dear.',
            'So, when to pay: when a missed peg is costly — a safety limit, a medical dose — the extra width buys a smaller miss rate.',
            'Check, the dial logic: confidence and width are the two dials of one machine; turn either and the other turns too.',
            'Hence 1.3142× is the fair price of 4 extra confidence points — pay it when misses hurt, not for decoration.',
          ],
          figures: [{ svg: statDSol3(), caption: 'The price as one picture: the 95% width 3.92 and the 99% width 5.1516 as bars on one scale, the extra 31.4% segment shaded and bracketed, and the ratio 5.1516 / 3.92 = 1.3142 printed beneath.' }],
          answer: '5.1516 / 3.92 = 1.3142 — the 99% interval is 31.4% wider; pay when a miss is costly.' },
        { q: 'A baker asks: “Where will the NEXT bag land — 500.04 to 503.96 grams?” Which band answers her, and why?',
          solution: [
            'Sol. Her question is about ONE bag — an individual — so the answering band is mu ± 1.96 sigma = [490.2, 509.8] (normal population).',
            'Now, why not the CI: [500.04, 503.96] is the mean\u2019s range — averaging 25 bags cancels bag-to-bag wobble, so it is far too narrow for a single bag.',
            'So, the width check: 19.6 against 3.92 — the individuals band is exactly 5 times wider, the √n shrinkage undone.',
            'Hence quote the band that matches the question: the mean → the CI; the next bag → the individuals band [490.2, 509.8].',
          ],
          answer: 'The individuals band mu ± 1.96 sigma = [490.2, 509.8] answers “the next bag”; the CI answers the mean only.' },
        { q: 'For 100 intervals from an honest 95% procedure, evaluate P(exactly 95 capture) and read it honestly.',
          solution: [
            'Sol. The capture count is binomial: $P(X = 95) = \\binom{100}{95}(0.95)^{95}(0.05)^{5}$.',
            'Now, evaluate: the paths number C(100, 95) = 75287520, and the product lands at 0.1800 — the census\u2019s peak.',
            'So, the honest read: even the MOST LIKELY batch — exactly 95 captures — owns under a fifth of the chances; batches rarely land exactly on target.',
            'Check, the spread: from at most 92 (0.1280), through 93..96 (0.6142), to at least 97 (0.2578) — the counts scatter, and no batch is promised anything.',
            'Hence 0.1800 read honestly: 95 in 100 is the long-run AVERAGE, and any one batch of 100 usually misses it by a little.',
          ],
          figures: [{ svg: statDSol2(), caption: 'The census peak annotated: bars for capture counts 93 to 97 with the 95 bar highlighted at P = 0.1800, the bracket showing 93..96 together at 0.6142, and the first hot-zone bar 97 at 0.1396.' }],
          answer: 'P(exactly 95 of 100) = 0.1800 — the likeliest batch still owns under a fifth of the chances.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Run the honest reader\u2019s checklist on the sugar-bag register: parameter, procedure, capture rate, width, population.',
          solution: [
            'Sol. Parameter: mu, the mean fill of ALL bags on this line — [500.04, 503.96] is a claim about that one number, nothing else.',
            'Now, procedure and rate: a 95% z-interval with sigma = 5 known and n = 25 — a procedure that captures mu in about 95 of every 100 uses.',
            'So, width and population: the interval is 3.92 grams wide, and it speaks only for bags from THIS filling line — no other machine, no other week.',
            'Check, the echo: each checklist row kills one classic misreading — this interval is not about one bag (row 4) and not a probability sentence about mu (row 3).',
            'Hence the checklist turns a naked pair of numbers into an honest claim, ready for a report.',
          ],
          answer: 'Parameter mu; 95% z-procedure (sigma = 5 known, n = 25); capture rate 95 in 100; width 3.92 g; population = this line\u2019s bags.' },
        { q: 'A Bayesian colleague writes: “Given the data and my prior, mu lies in [499.1, 504.9] with probability 0.95.” Why may SHE say that sentence — and why may you not?',
          solution: [
            'Sol. She works the OTHER philosophy: her interval is a credible interval, where mu is treated as random and the data update a stated prior.',
            'Now, your machinery: the frequentist interval holds mu FIXED and lets the sampling wander — so “probability 0.95 that mu is inside” has no meaning for it.',
            'So, the same numbers, two meanings: a credible interval\u2019s 95% is a degree-of-belief statement; a confidence interval\u2019s 95% is a long-run capture rate.',
            'Hence she may speak the probability sentence because her construction licenses it — and your honest sentence stays about the procedure, until chapter 8 opens the door.',
          ],
          answer: 'She may: a credible interval treats mu as random given a prior. A frequentist CI may not — its 95% is a procedure rate (chapter 8\u2019s doorstep).' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the census pin: with 100 independent intervals from an honest 95% procedure, P(exactly 95 capture) = C(100, 95) × 0.95⁹⁵ × 0.05⁵. Then evaluate the product.',
          solution: [
            'Sol. Name the count: X = the number of intervals among the 100 that capture. Each capture is an independent trial of chance 0.95, so X is binomial(100, 0.95).',
            'Now, one path: any SPECIFIC arrangement — 95 named captures, 5 named misses — has probability $0.95^{95} \\times 0.05^{5}$, successes and failures multiplied.',
            'So, count the paths: the 5 miss-slots choose seats among 100, giving $\\binom{100}{95} = \\binom{100}{5} = 75287520$ equally likely arrangements.',
            'Check, the product: $\\binom{100}{95}(0.95)^{95}(0.05)^{5} = 0.1800$ (4 dp) — the census\u2019s peak, exactly as pinned.',
            'Hence the pin stands: $P(X = 95) = 0.1800$, and the theory\u2019s derivation ran precisely these four moves.',
          ],
          answer: 'P(exactly 95 of 100 capture) = C(100, 95) × 0.95⁹⁵ × 0.05⁵ = 0.1800.' },
        { q: 'Essay. A journalist writes: “The poll is 95% sure the true share is inside ±3 points.” Rewrite the sentence honestly in two sentences.',
          solution: [
            'Sol. Honest rewrite, sentence one: “This poll\u2019s method captures the true share within its stated margin in about 95 of every 100 polls like this one.”',
            'Now, sentence two: “This particular poll\u2019s interval either holds the share or does not — the 95% describes the method\u2019s record, not this one result.”',
            'So, what was fixed: “95% sure” traded a procedure rate for a private feeling of certainty — misreading (d) in newsroom clothes.',
            'Check, the two-sentence shape: one sentence about the method, one about this interval — the checklist\u2019s first rows, compressed.',
            'Hence the rewrite keeps every number (95, ±3 points) and loses only the misattribution.',
          ],
          answer: '“The method captures the true share in about 95 of 100 polls like this; this one poll\u2019s interval either holds it or does not.”' },
      ] },
    ] },

    /* ============================ quiz ============================== */
    { kind: 'quiz', title: 'Quiz 6.4', items: [
      { q: 'Over many studies, what does a procedure\u2019s “95% confidence” actually count?',
        options: [
          'a promise that THIS interval holds the true mean',
          'the long-run share of intervals — about 95 in every 100 — that capture the fixed mean',
          'the share of the sample data that lies inside the interval',
          'the chance that the next sample\u2019s mean lands inside the interval',
          'the chance that mu drifts into the interval after more data arrive',
        ],
        answer: 1,
        explain: 'The 95% is the procedure\u2019s capture rate over repeated sampling — the thrower\u2019s record, never one ring. Option 0 attaches a probability to a finished interval, misreading (a): mu is fixed, so the interval simply captured or missed. Option 2 is misreading (b) — data shares belong to the 19.6-gram individuals band, five times wider than the 3.92-gram CI. Option 3 is misreading (c): the next sample builds its own fresh interval with its own 95%. Option 4 invents a moving mu — the peg never drifts to meet a ring.' },
      { q: 'In the 100-interval census, the chance of seeing 97 or more captures is exactly 0.2578. The honest lesson of that number is…',
        options: [
          'the procedure\u2019s true rate must be above 95%, since 97 appeared',
          'a batch with 97 captures proves the procedure failed',
          'every honest batch of 100 must land between 93 and 96 captures',
          'confidence promises each batch a count near 95 captures',
          'even in 100 tries the capture count wobbles — a 97+ batch is a roughly one-in-four surprise, not a broken promise',
        ],
        answer: 4,
        explain: 'P(≥ 97) = 0.2578 makes a hot batch ordinary weather for an honest 95% procedure. Option 0 upgrades the procedure on the strength of one hot batch — grading the batch, not the thrower. Option 1 calls success a failure, exactly backwards. Option 2 denies the census: the zones 0.1280, 0.6142 and 0.2578 all live inside honesty, so no count band is forced. Option 3 over-promises — the peak probability is only 0.1800, so even the likeliest batch is unlikely in itself; the promise is the long-run rate, not any batch.' },
      { q: 'The sugar register\u2019s 95% CI is [500.04, 503.96] about mu, and the individuals band is mu ± 1.96 sigma = [490.2, 509.8]. A reader asks: “where will the NEXT bag land?” The honest band to quote is…',
        options: [
          'the CI [500.04, 503.96] — it answers every question about bags',
          'either band — both are 95% ranges for the same thing',
          'a narrower band around the CI\u2019s centre, since the CI is more precise',
          'no band at all can answer a question about a single bag',
          'the individuals band [490.2, 509.8] — it is about one bag, not about the mean',
        ],
        answer: 4,
        explain: 'A single bag carries the full sigma = 5, so its 95% ribbon is mu ± 1.96 sigma = [490.2, 509.8], 19.6 grams wide. Option 0 overextends the CI, whose 3.92 width answers the mean question — it is 5× too tight for one bag. Option 1 erases the parameter distinction: one band is about mu, the other about individuals, and the widths differ by exactly 5. Option 2 tightens the wrong thing further — precision about the mean is precision about the wrong question. Option 3 surrenders a question the individuals band answers exactly.' },
      { q: 'Moving a z-interval from 95% confidence to 99% confidence costs…',
        options: [
          'nothing — the width is set by the sample size alone',
          'about 4% wider — a small fee for 4 extra points of confidence',
          'a NARROWER interval, since higher confidence removes wobble',
          'a 1.3142× width — 31.4% wider — because the margin scales with the larger z∗ multiplier',
          'a doubling of the width — 99% needs twice the margin of 95%',
        ],
        answer: 3,
        explain: 'The price register is exact: width = 2 z∗ × SE, and z∗ climbs from 1.9600 to 2.5758, so the width ratios 5.1516 / 3.92 = 1.3142 — 31.4% wider. Option 0 confuses the two dials: n sets the SE, but the multiplier is the confidence dial. Option 1 reads “4 more points” as the price — the price is paid in width, and it is 31.4%. Option 2 has the dial backwards: higher confidence demands a WIDER ring to catch mu more often. Option 4 overstates the fee — the true multiple is 1.3142, not 2.' },
      { q: 'A colleague writes: “Given my data and my prior, mu sits in [499.1, 504.9] with probability 0.95.” You may make that probability sentence if…',
        options: [
          'you work the Bayesian way — the interval is a credible interval, the other philosophy\u2019s construction, and chapter 8 opens that door',
          'you computed a 95% z-interval — the sentence is then exactly true',
          'the interval came from a very large sample, which makes the sentence legal',
          'you swap the word “probability” for the word “confidence”',
          'the interval happens to capture mu — then the sentence becomes true',
        ],
        answer: 0,
        explain: 'A probability sentence about mu needs mu to be random — the Bayesian grammar, whose credible interval carries exactly that meaning. Option 1 is misreading (a): a frequentist CI holds mu fixed, so its finished interval admits no 95% probability. Option 2 changes nothing — no sample size converts a capture rate into a probability about a fixed peg. Option 3 only relabels: “95% confident” still means the procedure\u2019s long-run rate, not a belief about this interval. Option 4 cannot help — you rarely know whether the interval captured, and even knowing would make the sentence trivially true or false, never 95%.' },
    ] },
  ],
}


/* ==================================================================
 * the chapter export — statistics ch.6, COMPLETE
 * ================================================================== */

export const chapter6: Chapter = {
  number: 6,
  slug: 'estimation-and-confidence',
  title: 'Estimation and Confidence',
  summary:
    'Speaking about the unknown: point estimates and their properties (unbiasedness, efficiency — the sample variance’s n−1 explained by derivation, not folklore), confidence intervals for means (known and unknown σ, the t cases), for proportions (with the Wald interval’s honest weakness named and the Wilson and plus-four repairs seated), sample-size determination (the margin–confidence–size tradeoff priced exactly, the round-up law), and the reading discipline: what a confidence interval does and does not promise. Quiz keys pairwise distinct across the whole book and library-fresh. STUDY-NEVER-REPRODUCE: everything below is OUR OWN arithmetic on the pinned registers.',
  status: 'complete',
  lessons: [lessonStatA, lessonStatB, lessonStatC, lessonStatD],
}
