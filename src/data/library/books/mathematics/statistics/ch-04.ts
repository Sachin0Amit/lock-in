import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Statistics — chapter 4 "Bivariate Data: Correlation and Regression"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 29, 2026-12-17 — the ALL-SUBJECTS
 * rotation slot 1's mathematics visit; the STATE-time maths-lane collision
 * check was NEGATIVE — the maths lane is on arithmetic-and-number-systems
 * ch.4). Authored orchestrator-solo on the standing wall precedent (the
 * four swarm seats died empty; runs 5-28); the four seats are A/B/C/D with
 * disjoint prefixed helpers (statA..statD).
 *
 * THE PIN REGISTER: docs/research/stat-ch04-wip/pin_check_stat4.py
 * (185/185 GREEN, run BEFORE any prose; it caught the drafted register's
 * 76 defects at first run — the misaligned quartet set-4 vectors, seven
 * dataset pins, one live-bank key collision). Pinned census this chapter:
 * the Anscombe quartet (cited, 1973): mean x 9.00, mean y 7.50, var x 11.00,
 * var y 4.1273/4.1276/4.1226/4.1232, r 0.8164/0.8162/0.8163/0.8165, the same
 * line y = 3.00 + 0.500x, SS_res 13.76/13.78/13.76/13.74; the HH census
 * (hours-marks, n=10): cov 42.44, sx 3.204, sy 14.095, r 0.940, r2 0.883,
 * line y-hat = 30.714 + 4.134x, y-hat(11) = 76.19, SS 1788 = 1579.3 + 208.7;
 * the REG census (n=8): Sxx 42, Syy 308, Sxy 112, r 0.985, r2 0.970, line
 * y-hat = 9.5 + 2.667x, x-on-y 0.3636 and -3.3182, SS 308 = 298.667 + 9.333,
 * y-hat(2) 14.833 / y-hat(10) 36.167, angle tan 0.0100 (0.57 deg), product
 * 32/33; the Spearman registers (judges 0.929 sum d2 6, reversal -1 of 70,
 * transpositions 0.829, examiners 0.927 sum d2 12, ties exact 0.970 /
 * textbook 0.969 / naive 0.970, cube census r 0.932 rs 1, reversal budget
 * n(n2-1)/3 = 70@n6 168@n8, four-swaps 0.905); the toward-mean mini census
 * (r 0.927, slope 0.554, y-hat(74) 71.25, gaps 7.000 -> 3.875); the JEE
 * registers (0.64x1.5625=1, 0.36/1.5=0.24, tan 0.6). Quiz keys —
 * A [1,1,4,0,3]; B [2,2,0,4,3]; C [3,3,1,0,4]; D [4,4,0,1,2] — pairwise
 * distinct across the WHOLE book (ch.1-3's ten included) and free against
 * the LIVE shipped bank (629 tuples).
 * Official ground: the digital SAT Problem Solving and Data Analysis
 * standards (College Board, re-verified), the CUET/A-Level/IB/AP statistics
 * registers, and the cited primary sources (Anscombe 1973, Spearman 1904,
 * Pearson 1896, Galton 1886). STUDY-NEVER-REPRODUCE: every roster, figure,
 * Illustration, quiz item and exercise below is OUR OWN.
 */

/* ==================================================================
 * seat A — lesson 4.1 'Scatter Diagrams and the Anscombe Discipline'
 * ================================================================== */

/**
 * Seat A — statistics ch.4 lesson 4.1 'Scatter Diagrams and the Anscombe
 * Discipline' (EXAM-GAP LANE RUN 29, 2026-12-17; authored by the
 * orchestrator per the standing wall precedent — all four swarm seats died
 * empty). Every number below is pinned by
 * docs/research/stat-ch04-wip/pin_check_stat4.py (185/185 GREEN pre-prose).
 * STUDY-NEVER-REPRODUCE: every paragraph, figure and exercise is OUR OWN;
 * the Anscombe data is a cited factual dataset (Anscombe 1973).
 */

/* ---------------- palette (vivid, warm hues only) ---------------- */
const cA = {
  green: '#16a34a',
  ink: '#166534',
  lime: '#65a30d',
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

const statATxt = (
  x: number, y: number, text: string, size = 12,
  color = cA.ink, anchor = 'start', weight = 'normal',
): string =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" font-family="Verdana, sans-serif">${text}</text>`

const statALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cA.green, w = 1.6, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statADot = (x: number, y: number, color = cA.orange, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const statARect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke = 'none', sw = 0,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`

const statASvg = (w: number, h: number, label: string, body: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

/* frame: plot area with light axes and arrowheads */
const statAFrame = (
  x0: number, y0: number, w: number, h: number,
  xLabel: string, yLabel: string,
): string => {
  const parts: string[] = []
  parts.push(statARect(x0, y0, w, h, cA.white, cA.faint, 1.2))
  parts.push(statALine(x0, y0 + h, x0 + w + 8, y0 + h, cA.ink, 1.8))
  parts.push(statALine(x0, y0 + h + 6, x0, y0 - 8, cA.ink, 1.8))
  parts.push(statATxt(x0 + w - 4, y0 + h + 16, xLabel, 12, cA.tealInk, 'end'))
  parts.push(statATxt(x0 - 8, y0 + 2, yLabel, 12, cA.tealInk, 'end'))
  return parts.join('')
}

/* body figure 1 — the sign trio */
const statAFig1 = (): string => {
  const parts: string[] = []
  const panel = (cx: number, pts: [number, number][], title: string, col: string) => {
    const ox = cx
    const oy = 130
    const sx = 26
    const sy = 24
    parts.push(statALine(ox - 14, oy, ox + 3 * sx + 14, oy, cA.ink, 1.6))
    parts.push(statALine(ox, oy + 12, ox, oy - 3 * sy - 14, cA.ink, 1.6))
    for (const [px, py] of pts) parts.push(statADot(ox + (px - 1) * sx, oy - py * sy + 0.4 * sy, col, 4.5))
    parts.push(statATxt(ox + sx, oy + 30, title, 13, cA.ink, 'middle', 'bold'))
  }
  panel(34, [[1, 1], [2, 2], [3, 3]], 'r = +1', cA.green)
  panel(160, [[1, 3], [2, 2], [3, 1]], 'r = \u22121', cA.red)
  panel(286, [[1, 1], [2, 4], [3, 1]], 'r = 0', cA.amber)
  parts.push(statATxt(190, 16, 'Three scatters, three signs of association', 13, cA.ink, 'middle', 'bold'))
  return statASvg(380, 172, 'Three scatters showing positive, negative and zero association', parts.join(''))
}

/* body figure 2 — the HH census with mean lines and positive-product shading */
const statAFig2 = (): string => {
  const HHX = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12]
  const HHY = [41, 45, 43, 55, 50, 64, 58, 74, 66, 84]
  const X0 = 44, Y0 = 18, W = 300, H = 176
  const mapX = (v: number): number => X0 + ((v - 1) / 12) * W
  const mapY = (v: number): number => Y0 + H - ((v - 38) / 50) * H
  const parts: string[] = []
  parts.push(statARect(X0, Y0, W, H, cA.white, cA.faint, 1.2))
  parts.push(statARect(mapX(6.6), Y0, mapX(12) - mapX(6.6), mapY(58) - Y0, cA.panel2))
  parts.push(statARect(X0, mapY(58), mapX(6.6) - X0, Y0 + H - mapY(58), cA.panel2))
  parts.push(statALine(mapX(6.6), Y0, mapX(6.6), Y0 + H, cA.amber, 1.6, '5 4'))
  parts.push(statALine(X0, mapY(58), X0 + W, mapY(58), cA.amber, 1.6, '5 4'))
  parts.push(statATxt(mapX(6.6) + 5, Y0 + 14, 'x\u0304 = 6.6', 11, cA.amber))
  parts.push(statATxt(X0 + 5, mapY(58) - 6, 'y\u0304 = 58', 11, cA.amber))
  for (let i = 0; i < HHX.length; i++) parts.push(statADot(mapX(HHX[i]), mapY(HHY[i]), cA.orange, 4.5))
  parts.push(statATxt(X0 + W - 6, Y0 + H - 8, 'hours x', 11, cA.tealInk, 'end'))
  parts.push(statATxt(X0 + 6, Y0 + 14, 'marks y', 11, cA.tealInk, 'start'))
  parts.push(statATxt(190, 226, 'The hours-marks census: ten paired observations', 13, cA.ink, 'middle', 'bold'))
  parts.push(statATxt(190, 244, 'Shaded quadrants carry positive deviation products', 11.5, cA.tealInk, 'middle'))
  return statASvg(380, 256, 'Scatter of the hours-marks census with mean lines and shaded positive-product quadrants', parts.join(''))
}

/* body figure 3 — the Anscombe quartet, four panels */
const statAFig3 = (): string => {
  const X1 = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5]
  const Y1 = [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]
  const Y2 = [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74]
  const Y3 = [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]
  const X4 = [8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8]
  const Y4 = [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 7.91, 6.89, 5.56]
  const sets: [string, number[], number[], string][] = [
    ['set 1', X1, Y1, cA.green],
    ['set 2', X1, Y2, cA.amber],
    ['set 3', X1, Y3, cA.teal],
    ['set 4', X4, Y4, cA.orange],
  ]
  const parts: string[] = []
  const PW = 150, PH = 92
  const spot = (k: number): [number, number] => [(k % 2) * 190 + 18, k < 2 ? 26 : 148]
  const mapPX = (ox: number, v: number): number => ox + ((v - 3) / 17) * PW
  const mapPY = (oy: number, v: number): number => oy + PH - ((v - 3) / 10) * PH
  let k = 0
  for (const [name, xs, ys, col] of sets) {
    const [ox, oy] = spot(k)
    parts.push(statARect(ox, oy, PW, PH, cA.white, cA.faint, 1.2))
    for (let i = 0; i < xs.length; i++) parts.push(statADot(mapPX(ox, xs[i]), mapPY(oy, ys[i]), col, 3.4))
    parts.push(statATxt(ox + 6, oy + 14, name, 12, cA.ink, 'start', 'bold'))
    parts.push(statATxt(ox + PW / 2, oy + PH + 14, 'r \u2248 0.816', 11, cA.tealInk, 'middle'))
    k++
  }
  parts.push(statATxt(190, 16, 'The Anscombe quartet: four panels, one summary', 13, cA.ink, 'middle', 'bold'))
  parts.push(statATxt(190, 266, 'All four share mean x 9.00, mean y 7.50, r 0.816\u20130.817', 11.5, cA.tealInk, 'middle'))
  parts.push(statATxt(190, 282, 'and the same fitted line y = 3.00 + 0.500x', 11.5, cA.tealInk, 'middle'))
  return statASvg(380, 294, 'The four Anscombe panels with identical summary statistics', parts.join(''))
}

/* body figure 4 — the outlier and the leverage flip */
const statAFig4 = (): string => {
  const parts: string[] = []
  const PW = 168, PH = 128
  const left = (ox: number, pts: [number, number][], title: string, note: string, col: string, slopeLine: [number, number]) => {
    const oy = 34
    const mapX = (v: number): number => ox + (v / 11) * PW
    const mapY = (v: number): number => oy + PH - ((v - 0) / 10) * PH
    parts.push(statARect(ox, oy, PW, PH, cA.white, cA.faint, 1.2))
    parts.push(statALine(mapX(slopeLine[0]), mapY(slopeLine[1]), mapX(0), mapY(0), cA.green, 1.8))
    for (const [px, py] of pts) parts.push(statADot(mapX(px), mapY(py), col, 4.2))
    parts.push(statATxt(ox + 8, oy + 16, title, 11.5, cA.ink, 'start', 'bold'))
    parts.push(statATxt(ox + 8, oy + PH + 18, note, 11, cA.tealInk, 'start'))
  }
  left(14, [[1, 2], [2, 4], [3, 6], [4, 8]], 'gentle outlier', 'r falls 1.000 \u2192 0.832', cA.orange, [10, 10])
  left(198, [[0, 0], [1, 1], [2, 2], [3, 3], [10, 0]], 'leverage point', 'r flips to \u22120.252', cA.red, [10, 10])
  parts.push(statATxt(190, 20, 'One added pair can bend, or flip, the read', 12.5, cA.ink, 'middle', 'bold'))
  return statASvg(380, 244, 'Two panels showing an outlier lowering r and a leverage point flipping its sign', parts.join(''))
}

/* solution figures */
const statASol1 = (): string => {
  const rows: [string, string, string, string, string][] = [
    ['x', 'y', 'x\u22123', 'y\u22123', '(x\u22123)(y\u22123)'],
    ['1', '2', '\u22122', '\u22121', '2'],
    ['2', '1', '\u22121', '\u22122', '2'],
    ['3', '4', '0', '1', '0'],
    ['4', '3', '1', '0', '0'],
    ['5', '5', '2', '2', '4'],
  ]
  const parts: string[] = []
  const ox = 60, oy = 18, rw = 52, rh = 20
  for (let i = 0; i < rows.length; i++) {
    for (let j = 0; j < 5; j++) {
      parts.push(statARect(ox + j * rw, oy + i * rh, rw, rh, i === 0 ? cA.panel : cA.white, cA.sep, 1))
      parts.push(statATxt(ox + j * rw + rw / 2, oy + i * rh + 14, rows[i][j], 11.5, i === 0 ? cA.ink : cA.tealInk, 'middle', i === 0 ? 'bold' : 'normal'))
    }
  }
  parts.push(statATxt(190, 148, 'Deviation products for x = [1..5], y = [2,1,4,3,5]: the sum is 8, so cov = 8/4 = 2.0', 11.5, cA.ink, 'middle', 'bold'))
  return statASvg(380, 160, 'Deviation product table computing covariance 2.0', parts.join(''))
}

const statASol2 = (): string => {
  const parts: string[] = []
  const PW = 150, PH = 110
  const draw = (ox: number, pts: [number, number][], out: [number, number] | null, title: string) => {
    const oy = 30
    const mapX = (v: number): number => ox + (v / 6.5) * PW
    const mapY = (v: number): number => oy + PH - ((v - 0) / 9) * PH
    parts.push(statARect(ox, oy, PW, PH, cA.white, cA.faint, 1.2))
    parts.push(statALine(mapX(0), mapY(0.6), mapX(4.6), mapY(8.6), cA.green, 1.8))
    for (const [px, py] of pts) parts.push(statADot(mapX(px), mapY(py), cA.green, 4))
    if (out) parts.push(statADot(mapX(out[0]), mapY(out[1]), cA.red, 4.5))
    parts.push(statATxt(ox + PW / 2, oy + PH + 16, title, 11.5, cA.ink, 'middle', 'bold'))
  }
  draw(18, [[1, 2], [2, 4], [3, 6], [4, 8]], null, 'r = 1.000 before')
  draw(212, [[1, 2], [2, 4], [3, 6], [4, 8]], [5, 6], 'r = 0.832 after')
  parts.push(statATxt(190, 18, 'Adding the gentle pair (5, 6) bends the read', 13, cA.ink, 'middle', 'bold'))
  return statASvg(380, 200, 'Before and after adding the outlier pair, r falls from 1 to 0.832', parts.join(''))
}

const statASol3 = (): string => {
  const pts: [number, number][] = [[-2, 4], [-1, 1], [0, 0], [1, 1], [2, 4]]
  const parts: string[] = []
  const ox = 60, oy = 26, W = 260, H = 150
  const mapX = (v: number): number => ox + ((v + 2.6) / 5.2) * W
  const mapY = (v: number): number => oy + H - ((v - 0) / 4.6) * H
  parts.push(statAFrame(ox, oy, W, H, 'x', 'y'))
  parts.push(statALine(mapX(-2.2), mapY(4.2), mapX(2.2), mapY(4.2), cA.amber, 1.4, '4 4'))
  parts.push(statATxt(mapX(0), mapY(4.2) - 5, 'y\u0304 = 2', 11, cA.amber, 'middle'))
  for (const [px, py] of pts) parts.push(statADot(mapX(px), mapY(py), cA.orange, 4.5))
  parts.push(statATxt(190, 202, 'The parabola: deviation products cancel exactly, cov = 0, yet y is a function of x', 11.5, cA.ink, 'middle', 'bold'))
  return statASvg(380, 214, 'Parabola scatter with zero covariance despite perfect functional dependence', parts.join(''))
}

export const lessonStatA: Lesson = {
  id: 'stat-scatter-diagrams-and-the-anscombe-discipline',
  number: '4.1',
  title: 'Scatter Diagrams and the Anscombe Discipline',
  prerequisites: [
    'stat-populations-samples-data-types',
    'stat-frequency-distributions-and-their-graphs',
    'stat-reading-shape-before-numbers',
  ],
  concepts: [
    'bivariate data',
    'paired observation',
    'scatter diagram',
    'covariance',
    'deviation product',
    'outlier',
    'leverage point',
    'Anscombe discipline',
  ],
  objectives: [
    'Recognise bivariate data as paired observations and set up a scatter diagram from a two-column census.',
    'Compute the sample covariance from deviation products and read its sign correctly against the scatter.',
    'Explain why covariance\u2019s units make it incomparable across variable pairs, and price the scaling law cov(2x, 3y) = 6 cov(x, y).',
    'Reproduce the Anscombe quartet\u2019s identical summaries (mean x 9.00, mean y 7.50, var x 11.00, r 0.816\u20130.817) and recite the plot-first discipline they force.',
    'Distinguish an outlier from a leverage point on a scatter, and price the reads r 1.000 \u2192 0.832 and r \u2192 \u22120.252.',
  ],
  sources: ['anscombe-1973', 'sat-data-analysis'],
  blocks: [
    /* ---------- opening ---------- */
    { kind: 'heading', text: 'Two Variables at Last' },
    { kind: 'para', text: 'Chapters 2 and 3 taught you to interrogate one variable at a time: a single column of marks, a single roster of heights, one histogram, one mean, one standard deviation. But almost every interesting question in data is a question about **two** variables at once. Does more study buy more marks? Does a fertilizer dose change the yield? Does a drug\u2019s dose shift the recovery time? Each of these is a question about a *relationship*, and a relationship needs pairs. **Bivariate data** is data collected as pairs \u2014 for each individual in the sample we record two measurements together, and the pairing itself is sacred: observation i\u2019s first value belongs with observation i\u2019s second value, and shuffling the second column destroys the very thing we are studying.' },
    { kind: 'para', text: 'Each pair is called a **paired observation**, written $(x_1, y_1), (x_2, y_2), \\ldots, (x_n, y_n)$. The two variables usually play asymmetric roles: the one we suspect drives the other is the **explanatory variable** (plotted on the horizontal axis), and the one that responds is the **response variable** (plotted vertically). In the hours-and-marks census below, hours studied is the explanatory variable and marks scored the response \u2014 not because hours *cause* marks by itself, but because the question \u201cdoes study time shape the score?\u201d is the question we chose to ask. The vocabulary matters: when you cannot defend a direction \u2014 does city size drive bookshops, or bookshops city? \u2014 you simply have two variables, and the scatter will not care which axis each sits on.' },
    { kind: 'callout', tone: 'definition', title: 'Bivariate data, formally', text: 'A sample is *bivariate* when each unit carries a pair of measurements recorded together: Thus, $\\{(x_i, y_i)\\}_{i=1}^{n}$ with the pairing fixed. Variable x is plotted horizontally as the explanatory variable when a direction is defensible; y is plotted vertically as the response. Every statistic this chapter builds (covariance, correlation, the regression lines) is a function of the pairs, never of the columns separately.' },
    { kind: 'table', head: ['Hours studied (x)', 'Marks (y)'], rows: [
      ['2', '41'], ['3', '45'], ['4', '43'], ['5', '55'], ['6', '50'],
      ['7', '64'], ['8', '58'], ['9', '74'], ['10', '66'], ['12', '84'],
    ] },
    { kind: 'para', text: 'Keep this little census in view for the whole chapter \u2014 ten students, hours studied beside marks scored. Its numbers are pinned and every statistic we quote about it (covariance 42.44, standard deviations 3.204 and 14.095, correlation 0.940) is verified by the chapter\u2019s pin engine before a word of prose was written. The census is deliberately imperfect: student 4 at five hours beats student 6 at six, and student 8 at nine hours beats student 9 at ten. Real data wobbles. The craft of this chapter is to say something honest about the *trend* without lying about the wobble.' },

    /* ---------- the scatter ---------- */
    { kind: 'heading', text: 'The Scatter Diagram' },
    { kind: 'para', text: 'The first instrument of bivariate analysis costs nothing and earns everything: the **scatter diagram**, a plot with one dot per pair, the explanatory variable on the horizontal axis and the response on the vertical. Draw it before you compute anything. The scatter answers, at a glance, the four questions every summary number is about to fumble: is the trend **upward or downward** (direction)? Is it **straight or curved** (form)? How tightly do the dots hug the trend (**strength**)? And do a few dots sit far from the crowd (**outliers**)? Every quantitative instrument this chapter builds \u2014 covariance, Pearson\u2019s r, the regression lines \u2014 is an attempt to *number* what the scatter shows, and every one of them can be fooled where the eye is not.' },
    { kind: 'para', text: 'Read the hours-and-marks scatter below with those four questions. Direction: upward \u2014 more hours, more marks, loosely. Form: roughly straight, with a gentle bend at the top end. Strength: the dots hug a rising band but scatter around it \u2014 the correlation number will later call this 0.940, strong but not perfect. Outliers: none violent, though the pair (2, 41) sits low and (12, 84) high \u2014 the census\u2019s own edges. Notice the two dashed mean lines, one at the mean hours $\\bar{x} = 6.6$ and one at the mean marks $\\bar{y} = 58$: they slice the plane into four quadrants, and that slicing is the whole secret of the next section.' },
    { kind: 'figure', svg: statAFig2(), caption: 'The hours-and-marks census as a scatter. The dashed lines mark the means (6.6 hours, 58 marks); the two shaded quadrants are where the deviations of x and y from their means share the same sign, so the deviation product (x\u2212x\u0304)(y\u2212y\u0304) is positive there and negative in the other two.' },
    { kind: 'para', text: 'Train the eye on the sign trio below \u2014 the three scatters every reader should recognise instantly. In the first panel the pairs climb together: above-average x goes with above-average y, and below with below, so every dot\u2019s deviations $(x - \\bar{x})$ and $(y - \\bar{y})$ share a sign. In the second panel the pairing is inverted \u2014 high with low \u2014 and every deviation product is negative. In the third the dots arc: left dots sit high, middle low, right high again, and the positive and negative deviation products cancel in the sum. Sign-reading a scatter before computing is the cheapest error-proofing in statistics.' },
    { kind: 'figure', svg: statAFig1(), caption: 'The sign trio. Left: pairs climb together, every deviation product positive, r = +1. Middle: inverted pairing, every product negative, r = \u22121. Right: an arcing pattern whose products cancel, r = 0 \u2014 yet the third panel is a perfect curve, not noise. Zero covariance is not zero relationship.' },

    { kind: 'para', text: 'Constructing the scatter by hand is worth one honest paragraph because exam papers still ask for it. Choose the axis scale FIRST, before any dot is placed: span the x-range and y-range of the census over equal, comfortable intervals (the hours-and-marks census spans 2–12 hours and 41–84 marks, so a scale of ten squares per 10 units serves both), label the axes with the variable names AND units, and only then plot one dot per pair, each dot’s two coordinates read independently. The four reads — direction, form, strength, outliers — are then made against the PLOT, never against the table, because the table hides exactly the geometry the reads need. For example, the census’s table rows (5, 55) and (6, 50) look innocuous in print, but on the plot the second dot’s fall below the band is instantly visible.' },
    { kind: 'list', marker: 'roman', items: [
      'Direction: does the cloud rise (positive association), fall (negative), or neither (none or cancelled)?',
      'Form: is the trend straight, or does it bend — and if it bends, no straight-line summary is yet licensed?',
      'Strength: how tightly do the dots hug the trend — tight band, loose band, or formless swarm?',
      'Outliers: which dots sit far from the crowd — vertically (outliers) or horizontally (leverage)?',
    ] },

    /* ---------- covariance ---------- */
    { kind: 'heading', text: 'Covariance: the Raw Scent of Association' },
    { kind: 'para', text: 'The mean summarises one column; the variance summarises one column\u2019s spread. The first bivariate summary must summarise how two columns *move together*, and the natural move is exactly the quadrant picture above: multiply each pair\u2019s deviations together and average. **Covariance** is that average. Where a dot sits in a shaded quadrant its product is positive; in an unshaded quadrant, negative; and the sum of all ten products, divided by $n - 1$, is the covariance of the census. The $n - 1$ divisor matches the sample variance of chapter 3 for the same reason \u2014 one degree of freedom is spent fitting each mean, and the unbiased-read convention carries over unchanged.' },
    { kind: 'callout', tone: 'definition', title: 'Sample covariance', text: 'For paired data $(x_i, y_i)$, $i = 1, \\ldots, n$, the sample covariance is Thus, $\\text{cov}(x, y) = \\dfrac{1}{n-1}\\sum_{i=1}^{n} (x_i - \\bar{x})(y_i - \\bar{y})$ \u2014 the average of the deviation products. Its sign carries the direction of linear association: positive when the columns climb together, negative when they trade off, near zero when the products cancel.' },
    { kind: 'derivation', title: 'The covariance of the hours-and-marks census', statement: 'Compute cov(x, y) for the ten-pair census with $\\bar{x} = 6.6$, $\\bar{y} = 58$.', steps: [
      { label: 'Deviate each column', explanation: 'The x-deviations are $2 - 6.6 = -4.6$ through $12 - 6.6 = 5.4$; the y-deviations run $41 - 58 = -17$ through $84 - 58 = 26$.' },
      { label: 'Multiply pair by pair', explanation: 'Now, the products are $(-4.6)(-17) = 78.2$, $(-3.6)(-13) = 46.8$, and so on; the shaded quadrants contribute positives and the other two negatives, including the cancellation $(-0.6)(-8) = 4.8$ against $(0.4)(6) = 2.4$.' },
      { label: 'Sum and divide', explanation: 'So, the deviation products total 382.0, and dividing by $n - 1 = 9$ gives $382.0/9 = 42.44$ (2 dp).' },
    ], result: '$\\text{cov}(x, y) = 42.44$ hour-marks \u2014 positive, so the census trends upward, and the units are literally the product of the two variables\u2019 units.' },
    { kind: 'para', text: 'And there is the flaw that forces the rest of the chapter: **42.44 what?** The covariance of hours and marks carries the units hour\u00d7mark. The covariance of height and weight would carry cm\u00d7kg; of temperature and sales, \u00b0C\u00d7units-sold. A covariance of 42.44 hour-marks and a covariance of 0.31 cm-kg cannot be compared \u2014 the numbers live in different unit worlds, and neither is \u201cbigger\u201d in any meaningful sense. Worse, covariance is not even stable under rescaling one variable: measure hours in minutes instead of hours (multiply x by 60) and the covariance multiplies by 60 with the *relationship itself untouched*. The scent is real; the number is not yet a pure measure of it.' },
    { kind: 'derivation', title: 'How covariance answers rescaling', statement: 'Show that $\\text{cov}(2x, 3y) = 6\\,\\text{cov}(x, y)$, and hence that covariance is not scale-free.', steps: [
      { label: 'Track the deviations', explanation: 'The deviations of 2x are exactly twice the deviations of x, and those of 3y are thrice those of y: $(2x_i - 2\\bar{x}) = 2(x_i - \\bar{x})$ and likewise for y.' },
      { label: 'Multiply through', explanation: 'Now, every deviation product gains the factor $2 \\times 3 = 6$, and the sum gains 6 with it.' },
      { label: 'Read the law', explanation: 'Hence $\\text{cov}(2x, 3y) = 6\\,\\text{cov}(x, y)$: covariance inherits every scale factor multiplicatively. In general $\\text{cov}(ax + b, cy + d) = ac\\,\\text{cov}(x, y)$ \u2014 origin shifts b, d wash out, scale factors a, c do not.' },
    ], result: '$\\text{cov}(ax+b,\\; cy+d) = ac\\,\\text{cov}(x, y)$ \u2014 the scaling law that makes raw covariance unit-bound, and that lesson 4.2\u2019s standardisation will cancel exactly.' },
    { kind: 'heading', text: 'The Quadrant Arithmetic, Priced Twice' },
    { kind: 'para', text: 'One more price on the covariance engine, in the smallest possible census, because smallness exposes the machinery. Take the perfect trio (1, 1), (2, 2), (3, 3): the means are $\\bar{x} = 2$ and $\\bar{y} = 2$, the deviations are $-1, 0, 1$ in both columns, and every product is $1, 0, 1$. The sum is 2, the divisor is $n - 1 = 2$, and the covariance is 1.0 in the trio\u2019s own unit product. Reverse the second column to (1, 3), (2, 2), (3, 1) and the products become $-1, 0, -1$: covariance $-1.0$. The sign did all the work, and the machinery is visible in three multiplications — which is exactly how you should sanity-check any covariance by hand before trusting a larger census.' },
    { kind: 'derivation', title: 'Why the divisor is n \u2212 1, carried over honestly', statement: 'Justify the $n-1$ divisor of the sample covariance against the sample variance\u2019s own convention.', steps: [
      { label: 'The variance\u2019s precedent', explanation: 'Chapter 3 established the sample variance with divisor $n-1$: one degree of freedom is spent estimating $\\bar{x}$, so only $n-1$ independent deviations remain.' },
      { label: 'The covariance\u2019s two means', explanation: 'Now, the covariance consumes BOTH sample means $\\bar{x}$ and $\\bar{y}$; the deviation products are computed against fitted centers, not true ones.' },
      { label: 'The convention', explanation: 'So, the unbiased-read convention divides by $n - 1$, matching the variance\u2019s law; with the variance of each column sharing the divisor, the ratio that lesson 4.2 builds (cov over the product of standard deviations) is internally consistent.' },
      { label: 'The honesty clause', explanation: 'Hence the divisor is a convention carried for consistency — and because the correlation that follows is a RATIO of similarly-divided quantities, its value never depends on the choice at all.' },
    ], result: '$n - 1$ carries over from the variance law; the eventual correlation is a ratio of like-divided quantities and is divisor-independent.' },
    { kind: 'example', title: 'Price the perfect trio\u2019s covariance both ways', steps: [
      'Sol. Climbing: (1, 1), (2, 2), (3, 3) \u2014 products $1, 0, 1$, sum 2, cov $= 2/2 = 1.0$.',
      'Now, inverted: (1, 3), (2, 2), (3, 1) \u2014 products $\u22121, 0, \u22121$, sum $\u22122$, cov $= \u22121.0$.',
      'So, the sign flipped with the story while the magnitude tracked the trio\u2019s own tightness.',
      'Hence the hand-check recipe: means, deviations, products, sum, divide by n \u2212 1 \u2014 five moves that any exam covariance succumbs to.',
    ], answer: 'Covariance +1.0 climbing, \u22121.0 inverted \u2014 the sign carries the story' },
    { kind: 'callout', tone: 'insight', title: 'What covariance already tells you', text: 'Do not despise the raw scent: the SIGN of covariance is trustworthy exactly because it survives scaling by positive constants. cov 42.44 says the census climbs; a negative covariance would say it trades off; zero says the deviation products cancel. Only the MAGNITUDE is unit-poisoned. The next lesson divides the poison out; this lesson keeps the sign discipline, because every later instrument inherits it.' },

    /* ---------- Anscombe ---------- */
    { kind: 'heading', text: 'The Anscombe Discipline' },
    { kind: 'para', text: 'In 1973 the statistician Francis Anscombe constructed four tiny datasets \u2014 eleven pairs each \u2014 designed to break a complacent habit. The habit: compute the summaries, quote the correlation, fit the line, and move on without ever drawing the scatter. His four sets destroy that habit because their summaries are *identical*: the same mean x of 9.00, the same mean y of 7.50 (2 dp), the same sample variance of x at 11.00, variances of y within 0.005 of each other (4.1273, 4.1276, 4.1226, 4.1232), the same correlation to three decimals (0.816, 0.816, 0.816, 0.817 at 4 dp 0.8164, 0.8162, 0.8163, 0.8165), and the same fitted line $y = 3.00 + 0.500x$ (2 dp) with residual sums of squares 13.76, 13.78, 13.76 and 13.74. Four stories, one summary sheet.' },
    { kind: 'table', caption: 'The four sets\u2019 shared summary sheet (2\u20134 dp), pinned by the chapter\u2019s pin engine', head: ['summary', 'set 1', 'set 2', 'set 3', 'set 4'], rows: [
      ['mean of x', '9.00', '9.00', '9.00', '9.00'],
      ['mean of y', '7.50', '7.50', '7.50', '7.50'],
      ['sample var x', '11.00', '11.00', '11.00', '11.00'],
      ['sample var y', '4.1273', '4.1276', '4.1226', '4.1232'],
      ['correlation r', '0.8164', '0.8162', '0.8163', '0.8165'],
      ['fitted line', 'y = 3.00 + 0.500x', 'y = 3.00 + 0.500x', 'y = 3.00 + 0.500x', 'y = 3.00 + 0.500x'],
      ['residual SS', '13.76', '13.78', '13.76', '13.74'],
    ] },
    { kind: 'para', text: 'Now look at the panels and the betrayal is visible. Set 1 is the honest one: a clean linear band with scatter \u2014 the correlation 0.816 describes exactly what the eye sees. Set 2 is a *perfect parabola* bent into a cloud; the linear summary is describing the wrong instrument entirely, and a straight line through it is a lie of fit. Set 3 is a *perfect straight line violated by one outlier* \u2014 without that single dot at (13, 12.74) the correlation would be exactly 1; the outlier drags the whole read from perfect to merely strong. Set 4 is the precision instrument\u2019s nightmare: ten dots stacked vertically at x = 8 and one lone point at (19, 12.50) whose leverage single-handedly *creates* the slope; the correlation 0.816 is that one dot\u2019s biography, not the dataset\u2019s.' },
    { kind: 'para', text: 'It is worth knowing how the mischief was made, because the construction is itself a lesson. Anscombe built sets 2, 3 and 4 by perturbing set 1\u2019s arithmetic: set 2 replaces the linear trend with a quadratic one chosen to preserve the totals; set 3 lifts a single y-value off an otherwise perfect line; set 4 collapses ten x-values onto one abscissa and sends the eleventh far to the right. Every summary statistic that depends only on totals \u2014 means, variances, the correlation\u2019s numerator and denominator, the fitted line\u2019s slope and intercept \u2014 was engineered to survive the perturbations unchanged. The construction proves the point constructively rather than rhetorically: there EXIST datasets as different as a band, an arc, a rogue dot and a seesaw that no total-based summary can tell apart. Only a shape-sensitive instrument \u2014 the eye on the scatter, or a statistic designed to see shape \u2014 can break the tie.' },
    { kind: 'figure', svg: statAFig3(), caption: 'The four Anscombe panels. Every summary in the table above is shared; no summary in it distinguishes the linear band from the parabola, the outlier\u2019s victim, or the leverage point\u2019s invention. The scatter is not decoration \u2014 it is the only instrument in the room that tells the four stories apart.' },
    { kind: 'callout', tone: 'theorem', title: 'The Anscombe discipline (this book\u2019s name for it)', text: 'No correlation, no fitted line, and no residual summary may be quoted without the scatter diagram beside it, and no summary sheet \u2014 however complete \u2014 substitutes for looking. The quartet\u2019s four SS_res values agree within 0.04 (13.74 to 13.78) while the four panels tell four incompatible stories: summaries collapse differences that the eye resolves instantly. Plot first; compute second; interpret only what both agree on.' },
    { kind: 'para', text: 'The discipline generalises far beyond Anscombe\u2019s four sets, and the reason is structural, not anecdotal. Every summary statistic in the table is a *projection*: it collapses the eleven points of a dataset into one number along one chosen direction of comparison. Projections lose information by design \u2014 that is their power \u2014 and two configurations as different as a straight band and a parabola can project onto the very same shadow. The scatter is the unprojections\u2019 only witness. This is why the digital SAT\u2019s data-analysis strand, the A-Level and IB statistics papers, and every honest applied course begin bivariate work with the plot and hold the number hostage to it: the number is a summary OF the plot, never a replacement FOR it.' },

    /* ---------- outliers and leverage ---------- */
    { kind: 'heading', text: 'Outliers and Leverage' },
    { kind: 'para', text: 'Two failure modes of the correlation read deserve their own drill, because they fail differently and the difference is examinable. An **outlier** is a pair whose y-value sits far from the pattern \u2014 it bends the read by being wrong in the vertical direction. A **leverage point** is a pair whose x-value sits far from the rest \u2014 it bends the read by being far along the horizontal axis, where a single dot can tilt the fitted line like a child at the end of a seesaw. The gentle case first: take the perfect quartet of pairs (1, 2), (2, 4), (3, 6), (4, 8) \u2014 r exactly 1 \u2014 and add the pair (5, 6), whose mark falls short of the line. The correlation drops to 0.832. One soft dot, one visible dent.' },
    { kind: 'example', title: 'Price the outlier\u2019s dent and the leverage point\u2019s flip', steps: [
      'Sol. The clean base: pairs (1, 2), (2, 4), (3, 6), (4, 8) sit exactly on the line y = 2x, so the deviation products align and $r = 1.000$.',
      'Now, add the gentle pair (5, 6): the five-pair census has cov $= 6.4/4 = 1.6$, and $r = 1.6/\\sqrt{2 \\times 7.5} = 0.832$ \u2014 the dot pulled the read off perfect without changing the story\u2019s direction.',
      'Next the leverage case: pairs (0, 0), (1, 1), (2, 2), (3, 3) plus (10, 0) \u2014 the far dot sits ON the x-axis at ten times the x-spread of the rest.',
      'So, the census\u2019s deviations are dominated by the far dot: cov $= -6.3/4$, and $r = -0.252$ \u2014 the SIGN has flipped, and the fitted line now slopes downward against the four honest climbing pairs.',
      'Check the contrast: a far-x dot that *agrees* with the line \u2014 replace (10, 0) by (10, 10) \u2014 keeps r exactly 1.000 while moving the line\u2019s intercept: leverage amplifies whatever the dot says.',
      'Hence the drill: an outlier bends the read; a leverage point can flip it; and both are invisible in any summary that does not look.',
    ], answer: 'r = 0.832 after the gentle outlier; r = \u22120.252 after the leverage point \u2014 its sign flipped; r = 1.000 when the far dot agrees' },
    { kind: 'figure', svg: statAFig4(), caption: 'The two failure modes side by side. Left: the gentle outlier (5, 6) drops r from 1.000 to 0.832 \u2014 a dent. Right: the leverage point (10, 0) flips r to \u22120.252 \u2014 the fitted line now slopes downward against four honest climbing pairs. A far-x dot that agrees with the line keeps r at 1.000.' },
    { kind: 'para', text: 'The leverage read deserves its final honest sentence: it is not a defect of the correlation formula but the arithmetic of influence. Every deviation product weights the far-x dot by its distance from $\\bar{x}$, so its vote is loud by construction. Statistics\u2019 answer is procedural, not algebraic: find the leverage points *on the scatter*, then re-run the read without them and report both numbers \u2014 the with-and-without pair is the honest citation. The quartet\u2019s set 4 is the extreme audit: without (19, 12.50), the eleven-pair correlation collapses from 0.8165 toward a degenerate vertical stack, and the slope the summary sheet was so proud of simply evaporates.' },
    { kind: 'callout', tone: 'warn', title: 'The correlation-table abuse', text: 'A summary sheet that lists r for twenty variable pairs — the correlation table beloved of reports — is the quartet\u2019s abuse multiplied: twenty projections, none of them obliged to match the geometry. The professional protocol is cheap: before quoting any r, render the scatter, and where a pair\u2019s r disagrees with its panel, BELIEVE THE PANEL and investigate the summary (an outlier, a leverage vote, a curve). The with-and-without re-run \u2014 computing the read with and without a suspect dot \u2014 is the honest citation format when a leverage point exists.' },
    { kind: 'para', text: 'A closing calibration on what covariance and the scatter, together, have bought you. They answer direction (the sign, trustworthy under positive scaling), they flag the shape questions (linear or bent, tight or loose, clean or outliered) to the eye, and they set up the two quantitative instruments the next lessons build: one number that compares apples to apples across unit worlds (Pearson\u2019s r, lesson 4.2), and one rank-based sibling that tames outliers and monotone bends outright (Spearman\u2019s rs, lesson 4.3). What they do NOT yet give you is a comparable strength or a prediction machine \u2014 those need the unit-free standardisation and the least-squares fit, and the path to both runs straight through the discipline this lesson named: plot first, compute second, interpret only what both agree on.' },
    { kind: 'para', text: 'And one habit to carry out of this lesson into every later chapter of the book: when a result surprises you \u2014 a correlation that seems too strong, a slope that seems wrong \u2014 your FIRST instrument is the scatter, not a recomputation. The recomputation will confirm the arithmetic; only the plot can tell you whether the arithmetic is describing the thing you meant. Anscombe\u2019s four panels are standing proof that correct arithmetic on a summary sheet and an honest read of the data can coexist with a wrong conclusion \u2014 and the craft that separates the practitioner from the formula-user is precisely the reflex of drawing the dots first, and asking the number to defend itself against the picture.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The digital SAT\u2019s Problem Solving and Data Analysis strand prices scatterplot reading directly: line of best fit, association strength, and the outlier\u2019s effect are all tested with four-option reads. A-Level and IB statistics open bivariate work exactly here (construct, describe, classify association). The trap both run: an answer option that quotes a plausible number (r = 0.816!) for a panel where the eye sees a parabola. The discipline is the answer: read the plot before trusting any option that only summarizes.' },

    /* ---------- terms ---------- */
    { kind: 'terms', items: [
      { term: 'bivariate data', def: 'A sample recorded as paired measurements (x\u1d62, y\u1d62) with the pairing fixed; every bivariate statistic is a function of the pairs, never of the columns separately.' },
      { term: 'paired observation', def: 'One individual\u2019s two measurements taken together; shuffling one column destroys the association the pair carries.' },
      { term: 'scatter diagram', def: 'One dot per pair, explanatory variable horizontal and response vertical; the first instrument of bivariate analysis and the one that cannot be fooled by a summary.' },
      { term: 'covariance', def: 'The average deviation product, sum of (x\u1d62\u2212x\u0304)(y\u1d62\u2212y\u0304) over n\u22121; its sign carries the direction of linear association, its magnitude is unit-bound.' },
      { term: 'deviation product', def: '(x\u1d62\u2212x\u0304)(y\u1d62\u2212y\u0304): positive in the shaded quadrants where both deviations share a sign, negative where they oppose \u2014 the atom of every bivariate statistic.' },
      { term: 'outlier', def: 'A pair far from the pattern in the vertical direction; it bends the read (the gentle outlier drops r from 1.000 to 0.832).' },
      { term: 'leverage point', def: 'A pair far along the horizontal axis; a single such dot can flip the sign of r (\u22120.252 from an otherwise climbing census) by the loudness of its weighted vote.' },
      { term: 'Anscombe discipline', def: 'Plot first, compute second: no correlation or fitted line may be quoted without the scatter beside it, because identical summaries can dress four incompatible stories.' },
    ] },
    { kind: 'callout', tone: 'historical', title: 'Where the discipline came from', text: 'Francis Anscombe, a statistician at Yale, built his four datasets for the 1973 paper \u201cGraphs in Statistical Analysis\u201d in The American Statistician (27(1), 17\u201321) \u2014 a deliberate, constructive attack on the compute-first habit of the computing era then arriving. The data he chose is now the world\u2019s most-cited teaching dataset, and the discipline it forces is older than the paper: it is the same plot-first instinct that chapter 1\u2019s stem-and-leaf and chapter 3\u2019s box plots taught on single variables, extended to pairs. Nothing in the quartet is exotic \u2014 eleven points each \u2014 and that is the point: it takes no monster dataset to fool a summary, only a curved lie, a rogue dot, or a far-x vote.' },

    /* ---------- exercises ---------- */
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Define bivariate data and a paired observation, and explain why the pairing matters.',
          solution: [
            'Sol. Bivariate data records TWO measurements for each unit, written $(x_i, y_i)$ for $i = 1, \\ldots, n$.',
            'Now, a paired observation is one unit\u2019s two values kept together \u2014 the pair is the atom of the analysis.',
            'So, the pairing matters because every statistic (covariance, r, the regression lines) multiplies $x$-deviations against the y-deviations of the SAME unit.',
            'Hence shuffling one column destroys exactly the co-movement the instruments are built to measure.',
          ],
          answer: 'Bivariate data = paired measurements (x\u1d62, y\u1d62); the pair is the atom every statistic consumes' },
        { q: 'A scatter of ten pairs climbs from lower-left to upper-right, but the two highest-x dots sit slightly below the trend line. State the sign of the covariance and what the two dots are called.',
          solution: [
            'Sol. The overall climb means above-average x goes with above-average y on balance.',
            'Now, the deviation products are mostly positive, so the covariance is POSITIVE.',
            'So, the two high-x dots off the pattern are far in the horizontal direction \u2014 candidate leverage points.',
            'Hence sign: positive; name: leverage points (their influence needs the re-run-without check).',
          ],
          answer: 'Covariance positive; the two dots are candidate leverage points' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the sample covariance of x = [1, 2, 3, 4], y = [10, 12, 15, 19] from deviation products.',
          solution: [
            'Sol. The means: $\\bar{x} = 2.5$, $\\bar{y} = 14$.',
            'Now, the deviation products: $(-1.5)(-4) = 6$, $(-0.5)(-2) = 1$, $(0.5)(1) = 0.5$, $(1.5)(5) = 7.5$.',
            'So, the sum is $6 + 1 + 0.5 + 7.5 = 15$, and $n - 1 = 3$.',
            'Hence $\\text{cov}(x, y) = 15/3 = 5.0$ \u2014 positive, as the climbing census promised.',
          ],
          answer: 'cov(x, y) = 5.0',
          figures: [{ svg: statASol1(), caption: 'The deviation-product table for the E3 census: each row multiplies the pair\u2019s deviations; the column sums to 8, so cov = 8/4 = 2.0. The same recipe computes the L2 census\u2019s 5.0.' }] },
        { q: 'Compute cov(x, y) for x = [1, 2, 3, 4, 5], y = [2, 1, 4, 3, 5], and state its units problem.',
          solution: [
            'Sol. The means: $\\bar{x} = 3$, $\\bar{y} = 3$.',
            'Now, the deviation products: $(-2)(-1) = 2$, $(-1)(-2) = 2$, $(0)(1) = 0$, $(1)(0) = 0$, $(2)(2) = 4$.',
            'So, the sum is 8 and $\\text{cov} = 8/4 = 2.0$ \u2014 positive.',
            'Check the units: if x were hours and y marks, the covariance would be 2.0 hour-marks \u2014 a unit product no other pairing can be compared against.',
            'Hence the sign is trustworthy; the magnitude is not yet a comparable strength.',
          ],
          answer: 'cov = 2.0, positive \u2014 but in unit-product terms (e.g. hour-marks) it cannot be compared across variable pairs' },
        { q: 'The hours-and-marks census has cov(x, y) = 42.44. Interpret the number\u2019s sign and its magnitude honestly.',
          solution: [
            'Sol. The sign: positive \u2014 the deviation products net out positive, so the census climbs.',
            'Now, the magnitude 42.44: its units are hour-marks, the product of the two variables\u2019 units.',
            'So, 42.44 hour-marks cannot be called \u201cstrong\u201d against any other pair\u2019s covariance \u2014 different unit worlds.',
            'Check the scale law: measure hours in minutes and the covariance becomes $60 \\times 42.44 = 2546.4$ with the relationship untouched.',
            'Hence: sign honest, magnitude unit-bound \u2014 the standardisation of lesson 4.2 exists to cancel exactly this.',
          ],
          answer: 'Sign: upward trend is real; magnitude 42.44 hour-marks is unit-bound and incomparable' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute r for x = [1, 2, 3, 4, 5], y = [2, 1, 4, 3, 5], given cov = 2.0, var(x) = 2.5, var(y) = 2.0.',
          solution: [
            'Sol. The standard deviations: $s_x = \\sqrt{2.5} = 1.581$, $s_y = \\sqrt{2.0} = 1.414$.',
            'Now, $r = \\text{cov}/(s_x s_y) = 2.0/(1.581 \\times 1.414) = 2.0/2.236 = 0.8$.',
            'So, the association is strong and positive \u2014 the scatter climbs with visible wobble.',
            'Hence r = 0.8: the unit-free portrait of the same climb cov = 2.0 already signalled.',
          ],
          answer: 'r = 0.8' },
        { q: 'The pairs (1, 2), (2, 4), (3, 6), (4, 8) have r = 1. Compute r after adding (5, 6).',
          solution: [
            'Sol. The new census has $n = 5$; the base four sat on $y = 2x$ exactly.',
            'Now, the five-pair deviations: cov $= 6.4/4 = 1.6$; $s_x = \\sqrt{2.5} = 1.581$; $s_y = \\sqrt{7.5} = 2.739$.',
            'So, $r = 1.6/(1.581 \\times 2.739) = 1.6/4.330 = 0.832$ (3 dp).',
            'Hence one gentle dot below the line dents r from 1.000 to 0.832 \u2014 the bend is visible on the scatter, and now numbered.',
          ],
          answer: 'r = 0.832 (from 1.000)',
          figures: [{ svg: statASol2(), caption: 'Before and after the gentle pair (5, 6). The fitted line barely moves; the correlation falls from 1.000 to 0.832 because the dot\u2019s vertical miss feeds every deviation product.' }] },
        { q: 'Match each Anscombe set to its story, using the shared summaries: set A is a clean band; set B\u2019s dots arc and return; set C is a perfect line except one dot at the top right; set D stacks ten dots at one x with a single far dot.',
          solution: [
            'Sol. Set A is the honest linear band \u2014 r = 0.8164 describes exactly the eye\u2019s read.',
            'Now, set B is the parabola: the linear summary and r = 0.8162 are the WRONG INSTRUMENT for a curved truth.',
            'So, set C is the outlier victim: without (13, 12.74) its correlation would be exactly 1; the dot drags 0.8163 out of perfection.',
            'Check set D: ten dots at x = 8 carry no x-spread at all; the single (19, 12.50) creates the slope, and r = 0.8165 is its biography.',
            'Hence the four reads \u2014 honest band, curved lie, outlier\u2019s victim, leverage\u2019s invention \u2014 share every number on the summary sheet.',
          ],
          answer: 'A = honest band, B = parabola (wrong instrument), C = outlier victim, D = leverage invention' },
      ] },
      { level: 'L4', questions: [
        { q: 'Prove the scaling law cov(ax + b, cy + d) = ac\u00b7cov(x, y) for constants a, b, c, d.',
          solution: [
            'Sol. The deviations shift and scale exactly: $(ax_i + b) - (a\\bar{x} + b) = a(x_i - \\bar{x})$ and $(cy_i + d) - (c\\bar{y} + d) = c(y_i - \\bar{y})$.',
            'Now, the new deviation product is $a c (x_i - \\bar{x})(y_i - \\bar{y})$ \u2014 every term gains the factor ac.',
            'So, the sum gains ac and the division by $n - 1$ preserves it: $\\text{cov}(ax+b, cy+d) = ac\\,\\text{cov}(x, y)$.',
            'Hence origin shifts b, d wash out entirely; scale factors survive multiplicatively \u2014 covariance is not scale-free.',
          ],
          answer: 'cov(ax + b, cy + d) = ac\u00b7cov(x, y): shifts wash out, scales multiply' },
        { q: 'The pairs (0, 0), (1, 1), (2, 2), (3, 3) have r = 1. Compute r after adding (10, 0), and explain the flip.',
          solution: [
            'Sol. The five-pair means: $\\bar{x} = 3.2$, $\\bar{y} = 1.2$.',
            'Now, the deviation products: $(-3.2)(-1.2) = 3.84$, $(-2.2)(-0.2) = 0.44$, $(-1.2)(0.8) = -0.96$, $(-0.2)(1.8) = -0.36$, $(6.8)(-1.2) = -8.16$.',
            'So, the sum is $-5.2$ and cov $= -5.2/4 = -1.3$; with $s_x = \\sqrt{14.2} = 3.769$ and $s_y = \\sqrt{1.7} = 1.304$, r $= -1.3/(3.769 \\times 1.304) = -0.252$.',
            'Check the anatomy: the far dot\u2019s product $-8.16$ outvotes the four honest positives (4.28 total) \u2014 leverage amplifies its vote by its distance from $\\bar{x}$.',
            'Hence r flips to \u22120.252: one far-x dot turned a climbing census\u2019s read negative.',
          ],
          answer: 'r = \u22120.252 \u2014 the far dot\u2019s weighted vote flipped the sign',
          figures: [{ svg: statASol3(), caption: 'The zero-covariance parabola: the deviation products of the arc cancel in pairs, so cov = 0 and r = 0, while y remains a perfect function of x. Zero correlation is not zero relationship \u2014 only zero LINEAR relationship.' }] },
        { q: 'The parabola pairs (\u22122, 4), (\u22121, 1), (0, 0), (1, 1), (2, 4) have cov = 0. Explain why zero covariance does not mean no relationship.',
          solution: [
            'Sol. Compute the products: $(-2)(2) = -4$, $(-1)(-1) = 1$, $(0)(-2) = 0$, $(1)(-1) = -1$, $(2)(2) = 4$.',
            'Now, the sum is $-4 + 1 + 0 - 1 + 4 = 0$ \u2014 the left and right arcs cancel exactly.',
            'So, cov = 0 and r = 0, yet y is a perfect FUNCTION of x: $y = x^2$.',
            'Hence zero covariance certifies only the absence of LINEAR association; the scatter (and the quadratic fit) sees the curve the number cannot.',
          ],
          answer: 'The products cancel (\u22124+1+0\u22121+4 = 0): cov = 0, r = 0, but y = x\u00b2 exactly \u2014 linear blindness, not independence' },
      ] },
      { level: 'L5', questions: [
        { q: 'Verify the Cauchy\u2013Schwarz inequality (sum of deviation products)\u00b2 \u2264 (sum of x-deviations\u00b2)(sum of y-deviations\u00b2) for x = [1, 2, 3, 4], y = [10, 12, 15, 19].',
          solution: [
            'Sol. The x-deviations: $-1.5, -0.5, 0.5, 1.5$ \u2014 squares sum to $2.25 + 0.25 + 0.25 + 2.25 = 5$.',
            'Now, the y-deviations: $-4, -2, 1, 5$ \u2014 squares sum to $16 + 4 + 1 + 25 = 46$.',
            'So, the right side is $5 \\times 46 = 230$.',
            'Check the left: the products sum to $6 + 1 + 0.5 + 7.5 = 15$, squared $= 225$.',
            'Hence $225 \\le 230$: the inequality holds, and its ratio $225/230$ is exactly where $r^2 = 0.989$ lives \u2014 the bound r never breaks.',
          ],
          answer: '225 \u2264 230 (lhs = 15\u00b2 = 225, rhs = 5 \u00d7 46 = 230)' },
        { q: 'Design a five-pair dataset with r exactly 0 whose y is a perfect function of x, and verify cov = 0.',
          solution: [
            'Sol. Take the symmetric parabola: $(-2, 4), (-1, 1), (0, 0), (1, 1), (2, 4)$ \u2014 $y = x^2$ throughout.',
            'Now, the products: $-4, +1, 0, -1, +4$ \u2014 symmetric pairs cancel by construction.',
            'So, the sum is 0 and cov $= 0/4 = 0$, giving r = 0.',
            'Check the design principle: symmetry about the vertical through $\\bar{x}$ forces every left product to meet a right twin of equal size and opposite sign.',
            'Hence the dataset works: perfect functional dependence, zero linear association \u2014 the strongest possible warning against reading r alone.',
          ],
          answer: '(\u22122, 4), (\u22121, 1), (0, 0), (1, 1), (2, 4): products \u22124+1+0\u22121+4 = 0, so r = 0 with y = x\u00b2' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove that r is unchanged when both variables are rescaled by positive constants (u = 3x, v = 2y), and verify on the hours-and-marks census (r = 0.940).',
          solution: [
            'Sol. Under u = 3x: $\\text{cov}(u, y) = 3\\,\\text{cov}(x, y)$ and $s_u = 3 s_x$ by the same scaling.',
            'Now, under v = 2y as well: $\\text{cov}(u, v) = 6\\,\\text{cov}(x, y)$ and $s_v = 2 s_y$.',
            'So, $r(u, v) = 6\\,\\text{cov}(x, y)/(3 s_x \\cdot 2 s_y) = \\text{cov}(x, y)/(s_x s_y) = r(x, y)$ \u2014 the scales cancel exactly.',
            'Check numerically: the census at minutes ($u = 60x$) and doubled marks ($v = 2y$) still reads $r = 0.940$.',
            'Hence r is scale-free and origin-free under positive scaling \u2014 the property lesson 4.2 turns into a definition.',
          ],
          answer: 'r(u, v) = r(x, y) = 0.940: positive rescalings cancel between numerator and denominator' },
        { q: 'The Anscombe quartet\u2019s residual sums of squares are 13.76, 13.78, 13.76, 13.74. Explain what this near-equality proves about the limits of summary statistics.',
          solution: [
            'Sol. SS_res measures the total squared vertical miss of the fitted line $y = 3.00 + 0.500x$.',
            'Now, all four sets miss by almost the same TOTAL \u2014 within 0.04 \u2014 while the misses have utterly different SHAPES.',
            'So, set 2\u2019s misses are a systematic curve; set 3\u2019s are one enormous dot; set 4\u2019s are a vertical stack\u2019s collapse.',
            'Check the summary sheet: r = 0.816\u20130.817, var y within 0.005, the same line \u2014 nothing separates the four shapes.',
            'Hence the meta-lesson: every summary is a projection, projections collapse distinct configurations onto one shadow, and only the scatter keeps the stories apart. Plot first \u2014 always.',
          ],
          answer: 'Equal total miss (13.74\u201313.78), incompatible miss-shapes: summaries are projections and cannot separate them \u2014 the plot must' },
      ] },
    ] },

    /* ---------- quiz ---------- */
    { kind: 'quiz', title: 'Scatter Diagrams and the Anscombe Discipline', items: [
      { q: 'A dataset records, for each of nine students, the hours studied and the marks scored. This dataset is best described as:',
        options: ['two independent univariate samples', 'bivariate data of nine paired observations', 'a single categorical variable', 'a frequency distribution', 'a time series with lagged values'],
        answer: 1,
        explain: 'Each unit carries TWO measurements recorded together, so the nine pairs (hours, marks) are paired observations \u2014 bivariate data. The other choices drop the pairing that every bivariate statistic consumes.' },
      { q: 'The covariance of a census is negative. What does its sign certify?',
        options: ['the variables are unrelated', 'above-average x tends to go with below-average y', 'the variables move upward together', 'the relationship is curved', 'the data must be non-numeric'],
        answer: 1,
        explain: 'A negative covariance means the deviation products net out negative \u2014 high x with low y. Unrelatedness and curvature are exactly what covariance CANNOT certify (the parabola has cov 0; curves can have any sign).' },
      { q: 'In the Anscombe quartet, what do all four datasets share?',
        options: ['the same scatter shape', 'the same number of outliers', 'the same covariance units', 'identical scatters, plot for plot', 'nearly identical summary statistics (mean x 9.00, mean y 7.50, r \u2248 0.816, the same fitted line)'],
        answer: 4,
        explain: 'Anscombe\u2019s construction makes the summaries coincide \u2014 means, variances, r to three decimals, the line y = 3.00 + 0.500x \u2014 while the four scatters tell four incompatible stories. That is the entire lesson.' },
      { q: 'Adding the leverage point (10, 0) to the climbing pairs (0, 0), (1, 1), (2, 2), (3, 3) changes r from 1 to:',
        options: ['\u22120.252', '0.832', 'exactly 0', 'it stays 1', 'it depends on n'],
        answer: 0,
        explain: 'The far dot\u2019s deviation product outvotes the four honest positives, flipping the sign: r = \u22120.252. The 0.832 option is the GENTLE outlier\u2019s read \u2014 a different failure mode entirely.' },
      { q: 'Why is a covariance of 42.44 hour-marks not yet a usable measure of \u201cstrength\u201d?',
        options: ['covariances are always inexact', '42.44 is too small a number', 'covariance ignores the mean', 'it is unit-bound: another pair\u2019s covariance lives in different units, and rescaling one variable multiplies it', 'the number is a percentage of the mean'],
        answer: 3,
        explain: 'Covariance inherits scale factors (cov(2x, 3y) = 6 cov(x, y)) and carries unit products, so magnitudes across unit worlds are incomparable. Dividing by sx sy (lesson 4.2) cancels exactly this.' },
    ] },
  ],
}

/**
 * Seat B — statistics ch.4 lesson 4.2 'Pearson\u2019s r, Derived and Bounded'
 * (EXAM-GAP LANE RUN 29, 2026-12-17; authored by the orchestrator per the
 * standing wall precedent). Every number below is pinned by
 * docs/research/stat-ch04-wip/pin_check_stat4.py (185/185 GREEN pre-prose).
 * STUDY-NEVER-REPRODUCE: everything here is OUR OWN.
 */

/* ---------------- palette (vivid, warm hues only) ---------------- */
const cB = {
  green: '#16a34a',
  ink: '#166534',
  lime: '#65a30d',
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

const statBTxt = (
  x: number, y: number, text: string, size = 12,
  color = cB.ink, anchor = 'start', weight = 'normal',
): string =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" font-family="Verdana, sans-serif">${text}</text>`

const statBLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cB.green, w = 1.6, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statBDot = (x: number, y: number, color = cB.orange, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const statBRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke = 'none', sw = 0,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`

const statBSvg = (w: number, h: number, label: string, body: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

const statBBox = (
  x: number, y: number, w: number, h: number,
  lines: string[], fill = cB.white, stroke = cB.green,
): string => {
  const parts: string[] = [statBRect(x, y, w, h, fill, stroke, 1.8)]
  lines.forEach((ln, i) => {
    parts.push(statBTxt(x + w / 2, y + 20 + i * 17, ln, 11.5, cB.ink, 'middle', i === 0 ? 'bold' : 'normal'))
  })
  return parts.join('')
}

/* body figure 1 — the standardisation pipeline */
const statBFig1 = (): string => {
  const parts: string[] = []
  parts.push(statBBox(14, 30, 118, 56, ['cov(x, y)', '42.44 hour-marks', 'units: the product']))
  parts.push(statBBox(132, 12, 112, 40, ['divide by s\u2093', '3.204 hours']))
  parts.push(statBBox(132, 66, 112, 40, ['divide by s\u1d67', '14.095 marks']))
  parts.push(statBBox(266, 30, 100, 56, ['r', '0.940', 'unit-free']))
  parts.push(statBLine(132, 58, 132, 58, cB.green, 2))
  parts.push(statBLine(132, 46, 132, 46, cB.green, 2))
  parts.push(statBLine(132, 52, 132, 52, cB.green, 2))
  parts.push(statBLine(132, 58, 262, 58, cB.amber, 2.2))
  parts.push(statBLine(132, 86, 258, 62, cB.amber, 2.2))
  parts.push(statBLine(132, 32, 258, 54, cB.amber, 2.2))
  parts.push(statBTxt(196, 40, 'divide out', 11, cB.amber, 'middle'))
  parts.push(statBTxt(190, 132, 'cov carries the units; s\u2093 and s\u1d67 carry the same units \u2014 the ratios cancel them', 11.5, cB.tealInk, 'middle'))
  parts.push(statBTxt(190, 148, 'r = cov(x, y) / (s\u2093 \u00b7 s\u1d67) = 42.44 / (3.204 \u00d7 14.095) = 0.940', 12, cB.ink, 'middle', 'bold'))
  return statBSvg(380, 162, 'The standardisation pipeline from unit-bound covariance to unit-free correlation', parts.join(''))
}

/* body figure 2 — the bound sketch */
const statBFig2 = (): string => {
  const parts: string[] = []
  const x0 = 60, y0 = 96, W = 260
  parts.push(statBLine(x0, y0, x0 + W, y0, cB.ink, 2))
  const tick = (v: number, label: string) => {
    const px = x0 + ((v + 1) / 2) * W
    parts.push(statBLine(px, y0 - 5, px, y0 + 5, cB.ink, 1.8))
    parts.push(statBTxt(px, y0 + 20, label, 12, cB.ink, 'middle', 'bold'))
  }
  tick(-1, '\u22121'); tick(0, '0'); tick(1, '+1')
  const bar = (v: number, height: number, color: string, label: string) => {
    const px = x0 + ((v + 1) / 2) * W
    parts.push(statBRect(px - 7, y0 - height, 14, height, color))
    parts.push(statBTxt(px, y0 - height - 6, label, 11, cB.tealInk, 'middle'))
  }
  bar(-0.94, 12, cB.orange, 'var(z\u2093+z\u1d67) = 2(1+r)')
  bar(0.94, 12, cB.teal, 'var(z\u2093\u2212z\u1d67) = 2(1\u2212r)')
  parts.push(statBTxt(190, 26, 'Both are averages of squares: neither may go negative', 13, cB.ink, 'middle', 'bold'))
  parts.push(statBTxt(190, 44, 'var(z\u2093 + z\u1d67) \u2265 0 forces r \u2265 \u22121;  var(z\u2093 \u2212 z\u1d67) \u2265 0 forces r \u2264 +1', 12, cB.tealInk, 'middle'))
  parts.push(statBTxt(190, 140, 'The correlation lives nowhere outside the closed segment', 11.5, cB.tealInk, 'middle'))
  return statBSvg(380, 154, 'The bound |r| <= 1 derived from two non-negative variances', parts.join(''))
}

/* body figure 3 — the shape fan */
const statBFig3 = (): string => {
  const parts: string[] = []
  const panels: [string, string, [number, number][]][] = [
    ['+0.99', cB.green, [[0, 0], [0.25, 0.28], [0.5, 0.5], [0.75, 0.72], [1, 1]]],
    ['+0.94', cB.lime, [[0, 0.05], [0.25, 0.1], [0.5, 0.5], [0.75, 0.8], [1, 0.9]]],
    ['+0.8', cB.amber, [[0, 0.15], [0.25, 0.5], [0.5, 0.45], [0.75, 0.7], [1, 0.8]]],
    ['0', cB.teal, [[0, 0.5], [0.25, 0.85], [0.5, 0.5], [0.75, 0.15], [1, 0.5]]],
    ['\u22120.94', cB.orange, [[0, 0.9], [0.25, 0.8], [0.5, 0.5], [0.75, 0.2], [1, 0.08]]],
    ['\u22120.99', cB.red, [[0, 1], [0.25, 0.72], [0.5, 0.5], [0.75, 0.26], [1, 0]]],
  ]
  panels.forEach(([lab, col, pts], k) => {
    const ox = 14 + (k % 3) * 122
    const oy = 28 + Math.floor(k / 3) * 100
    const mapX = (v: number): number => ox + 8 + v * 96
    const mapY = (v: number): number => oy + 66 - v * 52
    parts.push(statBRect(ox, oy, 112, 72, cB.white, cB.faint, 1.2))
    for (const [px, py] of pts) parts.push(statBDot(mapX(px), mapY(py), col, 3.6))
    parts.push(statBTxt(ox + 56, oy + 86, 'r = ' + lab, 12, cB.ink, 'middle', 'bold'))
  })
  parts.push(statBTxt(190, 18, 'Shapes, not benchmarks: what selected r values can look like', 13, cB.ink, 'middle', 'bold'))
  parts.push(statBTxt(190, 242, 'No universal rule converts r into words', 11.5, cB.tealInk, 'middle'))
  return statBSvg(380, 254, 'Six mini scatters illustrating selected correlation values', parts.join(''))
}

/* body figure 4 — the quartet-equal-r warning panel */
const statBFig4 = (): string => {
  const parts: string[] = []
  const X1 = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5]
  const Y1 = [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]
  const Y2 = [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74]
  const Y3 = [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]
  const X4 = [8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8]
  const Y4 = [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 7.91, 6.89, 5.56]
  const sets: [string, number[], number[]][] = [
    ['band', X1, Y1], ['arc', X1, Y2], ['rogue dot', X1, Y3], ['seesaw', X4, Y4],
  ]
  sets.forEach(([name, xs, ys], k) => {
    const ox = 14 + (k % 2) * 186
    const oy = 30 + Math.floor(k / 2) * 96
    const mapX = (v: number): number => ox + 6 + ((v - 3) / 17) * 148
    const mapY = (v: number): number => oy + 70 - ((v - 3) / 10) * 62
    parts.push(statBRect(ox, oy, 160, 76, cB.white, cB.faint, 1.2))
    for (let i = 0; i < xs.length; i++) parts.push(statBDot(mapX(xs[i]), mapY(ys[i]), k === 0 ? cB.green : k === 1 ? cB.amber : k === 2 ? cB.teal : cB.orange, 3.2))
    parts.push(statBTxt(ox + 6, oy + 14, name, 11.5, cB.ink, 'start', 'bold'))
    parts.push(statBTxt(ox + 80, oy + 90, 'r \u2248 0.816', 11, cB.tealInk, 'middle'))
  })
  parts.push(statBTxt(190, 18, 'One number, four worlds: r cannot separate the quartet', 13, cB.ink, 'middle', 'bold'))
  parts.push(statBTxt(190, 248, 'r 0.8164 / 0.8162 / 0.8163 / 0.8165 \u2014 the scatter tells the stories apart', 11.5, cB.tealInk, 'middle'))
  return statBSvg(380, 262, 'The four quartet panels sharing the same correlation', parts.join(''))
}

/* solution figures */
const statBSol1 = (): string => {
  const rows: [string, string, string, string, string, string][] = [
    ['x', 'y', 'x\u22123', 'y\u22123', '(x\u22123)(y\u22123)', 'squares'],
    ['1', '3', '\u22122', '0', '0', '4 + 9'],
    ['2', '5', '\u22121', '2', '\u22122', '1 + 4'],
    ['3', '6', '0', '3', '0', '0 + 9'],
    ['4', '8', '1', '5', '5', '1 + 25'],
    ['5', '8', '2', '5', '10', '4 + 25'],
  ]
  const parts: string[] = []
  const ox = 26, oy = 18, rw = 52, rh = 20
  for (let i = 0; i < rows.length; i++) {
    for (let j = 0; j < 6; j++) {
      parts.push(statBRect(ox + j * rw, oy + i * rh, rw, rh, i === 0 ? cB.panel : cB.white, cB.sep, 1))
      parts.push(statBTxt(ox + j * rw + rw / 2, oy + i * rh + 14, rows[i][j], 11, i === 0 ? cB.ink : cB.tealInk, 'middle', i === 0 ? 'bold' : 'normal'))
    }
  }
  parts.push(statBTxt(190, 148, 'E1 census: products sum to 13, so cov = 13/4 = 3.25; x-deviations\u00b2 sum 10, y-deviations\u00b2 sum 18', 11.5, cB.ink, 'middle', 'bold'))
  parts.push(statBTxt(190, 164, 'r = 3.25 / (1.581 \u00d7 2.121) = 0.969', 12, cB.tealInk, 'middle', 'bold'))
  return statBSvg(380, 178, 'Deviation table for the E1 census computing covariance 3.25 and r 0.969', parts.join(''))
}

const statBSol2 = (): string => {
  const parts: string[] = []
  parts.push(statBBox(18, 26, 156, 74, ['n\u00b7\u2211xy \u2212 \u2211x\u00b7\u2211y', '5 \u00d7 103 \u2212 15 \u00d7 30', '= 515 \u2212 450 = 65'], cB.panel2))
  parts.push(statBBox(206, 26, 156, 74, ['\u221a[(n\u2211x\u00b2\u2212(\u2211x)\u00b2) \u00d7', '(n\u2211y\u00b2\u2212(\u2211y)\u00b2)]', '= \u221a(50 \u00d7 90) = 67.082'], cB.white, cB.teal))
  parts.push(statBLine(178, 62, 202, 62, cB.amber, 2.2))
  parts.push(statBTxt(190, 116, 'the computational formula assembles both halves independently', 11.5, cB.tealInk, 'middle'))
  parts.push(statBTxt(190, 136, 'r = 65 / 67.082 = 0.969 \u2014 the definition route\u2019s 0.969, reproduced', 12.5, cB.ink, 'middle', 'bold'))
  return statBSvg(380, 152, 'The computational formula census on E1 assembling 65 over 67.082', parts.join(''))
}

const statBSol3 = (): string => {
  const parts: string[] = []
  parts.push(statBBox(20, 24, 105, 58, ['x', 'transform', 'x + 2']))
  parts.push(statBBox(220, 24, 105, 58, ['y', 'transform', '3 \u2212 y']))
  parts.push(statBTxt(72, 100, 'origin shift +2 on x: cancels', 11.5, cB.tealInk, 'middle'))
  parts.push(statBTxt(272, 100, 'scale \u22121 on y: sign flips', 11.5, cB.orange, 'middle'))
  parts.push(statBTxt(190, 124, 'r(x + 2, 3 \u2212 y) = (\u22121) \u00b7 r(x, y) = \u22120.969 on E1', 12.5, cB.ink, 'middle', 'bold'))
  parts.push(statBTxt(190, 144, 'shifts wash out; a NEGATIVE scale carries a sign flip', 11.5, cB.tealInk, 'middle'))
  return statBSvg(380, 158, 'The change-of-origin and negative-scale transforms applied to E1', parts.join(''))
}

export const lessonStatB: Lesson = {
  id: 'stat-pearsons-r-derived-and-bounded',
  number: '4.2',
  title: 'Pearson\u2019s r, Derived and Bounded',
  prerequisites: [
    'stat-scatter-diagrams-and-the-anscombe-discipline',
    'stat-mean-deviation',
    'stat-variance-and-standard-deviation-derived',
  ],
  concepts: [
    'correlation coefficient',
    'standardised variable',
    'z-score',
    'unit-free measure',
    'Cauchy\u2013Schwarz bound',
    'computational formula',
    'change of origin and scale',
    'correlation\u2013causation gap',
  ],
  objectives: [
    'Derive Pearson\u2019s correlation coefficient as the covariance of standardised scores and price it on the hours-and-marks census (0.940).',
    'Prove the bound \u22121 \u2264 r \u2264 +1 from two non-negative variances, and characterise equality (collinearity) both ways.',
    'Run the computational formula end-to-end and reconcile it with the definition route on one census.',
    'Apply the change-of-origin-and-scale law: r invariant under positive rescaling, sign-flipped by negative scaling \u2014 and price the JEE-style transforms.',
    'State what r does not say \u2014 linear-only blindness, outlier sensitivity, no universal benchmarks, no causation \u2014 with the quartet as standing evidence.',
  ],
  sources: ['pearson-1896', 'sat-data-analysis'],
  blocks: [
    /* ---------- opening ---------- */
    { kind: 'heading', text: 'From Units to a Pure Number' },
    { kind: 'para', text: 'Lesson 4.1 left covariance standing with one foot in honesty and one in embarrassment. Its sign is trustworthy: positive means the columns climb together, negative means they trade off. Its magnitude is not: a covariance of 42.44 hour-marks cannot be called strong or weak against any other pair\u2019s covariance, because each covariance wears the unit product of its own two variables, and rescaling either variable rescales the number. The repair is the same move that fixed raw deviation squares in chapter 3 \u2014 divide by the spread. Standardise both columns into z-scores, each in its own variable\u2019s standard-deviation units, and then take the covariance of the standardised scores. Because every term in that quotient now carries matched units top and bottom, the units cancel, and what survives is a pure number: **Pearson\u2019s correlation coefficient**.' },
    { kind: 'callout', tone: 'definition', title: 'Pearson\u2019s correlation coefficient', text: 'For paired data, the correlation coefficient is the covariance divided by the product of the standard deviations: Thus, $r = \\dfrac{\\text{cov}(x, y)}{s_x\\, s_y}$. Equivalently, r is the covariance of the standardised scores $z_x = (x - \\bar{x})/s_x$ and $z_y = (y - \\bar{y})/s_y$. It is unit-free, symmetric in x and y, and its sign repeats covariance\u2019s: positive for a climbing trend, negative for a trade-off.' },
    { kind: 'derivation', title: 'Standardising the hours-and-marks census', statement: 'Price r for the ten-pair census with cov(x, y) = 42.44, $s_x = 3.204$ hours, $s_y = 14.095$ marks.', steps: [
      { label: 'Assemble the quotient', explanation: 'The denominator is the product of the spreads: $s_x \\cdot s_y = 3.204 \\times 14.095 = 45.17$ hour-marks \u2014 the SAME units the covariance carries.' },
      { label: 'Divide', explanation: 'Now, $r = 42.44 / 45.17 = 0.940$ (3 dp) \u2014 and the hour-marks have cancelled, one from the numerator against one from each spread in the denominator.' },
      { label: 'Read it', explanation: 'So, the census\u2019s climb is strong: a correlation of 0.940 on a scale where 0 is none and 1.000 is a perfect straight band.' },
      { label: 'Check against the scatter', explanation: 'Hence the eye agrees \u2014 the dots hug a rising band tightly but not perfectly, exactly what 0.940 numbers. The Anscombe discipline holds: the number summarises the picture, never replaces it.' },
    ], result: '$r = 0.940$ \u2014 unit-free, comparable across variable pairs, and honest to the visible band.' },
    { kind: 'para', text: 'The symmetry of the definition deserves a sentence, because it is a free property students often fail to claim. Covariance is symmetric \u2014 $(x_i - \\bar{x})(y_i - \\bar{y}) = (y_i - \\bar{y})(x_i - \\bar{x})$, plain multiplication \u2014 and the denominator multiplies two spreads symmetrically too. Hence $r(x, y) = r(y, x)$ exactly: correlating hours against marks gives the same 0.940 as correlating marks against hours. This is NOT true of the regression lines that lesson 4.4 will fit \u2014 the line predicting y from x differs from the line predicting x from y \u2014 and keeping the boundary crisp now saves confusion later: correlation MEASURES symmetric agreement; regression PREDICTS, and prediction has a direction.' },

    /* ---------- the bound ---------- */
    { kind: 'heading', text: 'The Bound |r| \u2264 1, Proved' },
    { kind: 'para', text: 'Every measured quantity deserves a range, and the correlation\u2019s range is a theorem, not an observation: no dataset, however strange, can push r outside $[-1, 1]$. The cleanest proof needs no heavy machinery \u2014 only the fact, true since chapter 3, that a variance is an average of squares and therefore cannot be negative. Standardise both columns into z-scores, then form two new variables: the SUM $z_x + z_y$ and the DIFFERENCE $z_x - z_y$. Each is a variable in its own right, each therefore owns a variance, and each variance must be $\\ge 0$. The two variances turn out to be $2(1 + r)$ and $2(1 - r)$ \u2014 two non-negativity demands that together fence r into the segment.' },
    { kind: 'derivation', title: 'The two-variance proof of the bound', statement: 'Show $-1 \\le r \\le +1$ from the non-negativity of $\\text{var}(z_x + z_y)$ and $\\text{var}(z_x - z_y)$.', steps: [
      { label: 'Expand the sum\u2019s variance', explanation: 'For standardised scores, $\\text{var}(z_x) = \\text{var}(z_y) = 1$ and $\\text{cov}(z_x, z_y) = r$. Hence $\\text{var}(z_x + z_y) = 1 + 1 + 2r = 2(1 + r)$.' },
      { label: 'Expand the difference\u2019s variance', explanation: 'Now, $\\text{var}(z_x - z_y) = 1 + 1 - 2r = 2(1 - r)$ \u2014 the cross-term flips sign because the subtracted variable\u2019s contribution enters negatively.' },
      { label: 'Apply non-negativity', explanation: 'So, $2(1 + r) \\ge 0$ forces $r \\ge -1$, and $2(1 - r) \\ge 0$ forces $r \\le +1$: the closed segment is forced by two averages of squares.' },
      { label: 'Name the equality cases', explanation: 'Hence $r = +1$ exactly when $z_x = z_y$ (a perfect rising line), and $r = -1$ exactly when $z_x = -z_y$ (a perfect falling line): equality means the standardised dots sit on a straight band, with zero scatter about it.' },
    ], result: '$-1 \\le r \\le +1$, with equality if and only if the paired data are perfectly collinear \u2014 the direction naming the slope\u2019s sign.' },
    { kind: 'para', text: 'Why does the bound matter beyond the algebra exam? Because it is what makes r COMPARABLE. A covariance lives in its own unit world and can be 42.44 or 0.0007 with equal legitimacy; a correlation always lives on the same segment, so 0.940 here and 0.940 there mean the same standardised tightness regardless of what was measured. Every comparative claim this book makes later \u2014 the quartet\u2019s four sets matching, the robustness census of lesson 4.3, the regression readings of lesson 4.4 \u2014 leans on this shared scale. The bound is the reason the correlation, and not the covariance, became the universal currency of association across every science that measures two things at once.' },
    { kind: 'figure', svg: statBFig2(), caption: 'The bound as two non-negativity demands. var(z\u2093+z\u1d67) = 2(1+r) \u2265 0 fences r from below at \u22121; var(z\u2093\u2212z\u1d67) = 2(1\u2212r) \u2265 0 fences it from above at +1. Equality on either side is perfect collinearity \u2014 the standardised dots on a straight band.' },
    { kind: 'para', text: 'The equality cases convert the bound from a fence into a certificate. When a computed r comes out at exactly $+1$ or $-1$, the algebra guarantees the scatter is a perfect straight line \u2014 zero residual scatter, every dot on the band \u2014 which is a strong claim worth checking against the plot (the Anscombe discipline never sleeps). The perfect trio of lesson 4.1 certifies itself: (1, 1), (2, 2), (3, 3) standardise to identical z-columns, so $r = +1$ and the panel shows the dot-line. The reversed trio reads $-1$ with the falling band. And the same algebra explains why the gentle outlier\u2019s dent (1.000 down to 0.832) was a move INTO the interior: any deviation from collinearity, however small, buys strictly less than the full 1.' },
    { kind: 'para', text: 'The interior of the segment is where honest data lives, and the proof\u2019s structure explains what moves a correlation. Every dataset\u2019s r sits at $r = \\cos\\theta$ for an angle $\\theta$ between the two deviation-vectors \u2014 the algebraic core of the bound \u2014 so tightening a scatter rotates the vectors toward alignment and pushes r toward 1, while scattering it spreads the angle and pushes r toward 0. The fence does not describe typical values; it describes the possible ones, and the possible ones turn out to be exactly what the geometry of two deviation-vectors in a shared plane permits. When an exam question asks \u201ccan r exceed 1 for very tight data?\u201d, the answer is the two-variance proof: no dataset, however tight, escapes the fence.' },

    { kind: 'callout', tone: 'insight', title: 'Cauchy\u2013Schwarz in disguise', text: 'The two-variance proof is the Cauchy\u2013Schwarz inequality worn comfortably: the algebraic core says the sum of deviation products squared cannot exceed the product of the two deviation-squares sums. Written out on the hours-and-marks census, the two sides are $(382.0)^2$ against $(33.66)(1788)$ \u2014 and the ratio is exactly $r^2 = 0.883$. Every dataset you will ever meet satisfies it; the proof above is the special case where the deviations are standardised first, which is why the fence lands on r rather than on the raw covariance.' },

    /* ---------- computational formula ---------- */
    { kind: 'heading', text: 'The Computational Formula' },
    { kind: 'para', text: 'The definition route \u2014 covariances and standard deviations, each requiring means first \u2014 is honest but heavy by hand. The computational formula rearranges the same algebra into raw sums that can be accumulated in one pass over the data, and it is the form most exam papers expect. For the census $x = [1, 2, 3, 4, 5]$, $y = [3, 5, 6, 8, 8]$: the one-pass sums are $\\sum x = 15$, $\\sum y = 30$, $\\sum xy = 103$, $\\sum x^2 = 55$, $\\sum y^2 = 198$, with $n = 5$. The numerator collects the products\u2019 covariance-shaped excess $n\\sum xy - \\sum x \\sum y = 5 \\times 103 - 15 \\times 30 = 65$; the denominator collects the two spread-shaped excesses under one square root: $\\sqrt{(5 \\times 55 - 225)(5 \\times 198 - 900)} = \\sqrt{50 \\times 90} = 67.082$.' },
    { kind: 'equation', latex: 'r = \\frac{n\\sum x_i y_i - \\sum x_i \\sum y_i}{\\sqrt{\\,n\\sum x_i^2 - (\\sum x_i)^2\\,}\\,\\sqrt{\\,n\\sum y_i^2 - (\\sum y_i)^2\\,}}', note: 'the raw-sums rearrangement of the definition \u2014 one pass over the data, no separate means' },
    { kind: 'example', title: 'Run the computational formula on the E1 census and reconcile with the definition route', steps: [
      'Sol. The numerator: $5 \\times 103 - 15 \\times 30 = 515 - 450 = 65$.',
      'Now, the denominator: $\\sqrt{(275 - 225)(990 - 900)} = \\sqrt{50 \\times 90} = \\sqrt{4500} = 67.082$.',
      'So, $r = 65/67.082 = 0.969$ (3 dp).',
      'Check against lesson 4.1\u2019s machinery: the same census has cov $= 3.25$, $s_x = 1.581$, $s_y = 2.121$, and $3.25/(1.581 \\times 2.121) = 0.969$.',
      'Hence the two routes agree to all quoted digits \u2014 they are one algebra in two costumes, and the raw-sums costume is the hand-arithmetic\u2019s friend.',
    ], answer: 'r = 65/67.082 = 0.969, matching the definition route exactly' },
    { kind: 'figure', svg: statBSol2(), caption: 'The computational census on E1: numerator 65 from the product-excess, denominator 67.082 from the two spread-excesses under the root. The definition route\u2019s 3.25/(1.581 \u00d7 2.121) lands on the same 0.969.' },
    { kind: 'para', text: 'A word on the denominator\u2019s shape, because it explains the formula\u2019s failure modes before they happen. Each factor $n\\sum x^2 - (\\sum x)^2$ is $n$ times a deviation-squares sum in disguise \u2014 it dies exactly when x never varies. A vertical stack (all x equal) makes the denominator zero and r undefined; this is the quartet\u2019s set 4 with its lone far dot removed \u2014 ten dots at x = 8 carry no x-spread at all, and no correlation exists for them. The same care applies near-degenerately: when x barely varies, the denominator is tiny, the quotient is unstable, and small data changes swing r wildly. Correlation is a two-variable instrument and it needs variation in BOTH columns to have anything to say.' },
    { kind: 'para', text: 'The computational formula also demands arithmetic hygiene, because its raw sums are large and their differences small. The two spread-excesses $n\\sum x^2 - (\\sum x)^2$ and $n\\sum y^2 - (\\sum y)^2$ are each $n$ times a deviation-squares sum \u2014 they can never be negative for honest data, and a negative excess means an arithmetic slip, not a discovery. On E1 the excesses are 50 and 90 against raw sums-of-squares 55 and 198: more than half the magnitude cancels in the subtraction, which is exactly why hand-computed correlations fail quietly when one entry is mistyped. The professional habits: tabulate the five sums in columns, re-add each column once, and check both excesses for positivity before the square root is taken.' },


    /* ---------- change of origin and scale ---------- */
    { kind: 'heading', text: 'The Change-of-Origin-and-Scale Law' },
    { kind: 'para', text: 'Because r is built from ratios of like units, it is indifferent to HOW each variable is measured \u2014 a property examiners price and practitioners rely on. The general law: for constants a, b, c, d with a and c POSITIVE, $r(ax + b,\\, cy + d) = r(x, y)$. Origin shifts (b, d) never matter; positive rescalings cancel between numerator and denominator. If exactly one scale factor is negative, the corresponding column flips direction and the correlation flips sign; if both are negative, the two flips cancel and r survives. The hour-marks census measured in minutes-and-doubled-marks still correlates at exactly 0.940 \u2014 the relationship did not change, so neither may its measure.' },
    { kind: 'derivation', title: 'The transform law, priced once', statement: 'Show $r(ax + b, cy + d) = ac\\,|ac|^{-1} r(x, y)$ in sign, i.e. $= r(x,y)$ for $a, c > 0$ and $-r(x,y)$ for one negative scale.', steps: [
      { label: 'Carry the covariance law', explanation: 'Lesson 4.1\u2019s scaling law gives $\\text{cov}(ax + b, cy + d) = ac\\,\\text{cov}(x, y)$ \u2014 origin shifts already washed out there.' },
      { label: 'Carry the spread law', explanation: 'Now, the standard deviations scale in magnitude: $s_{ax+b} = |a|\\, s_x$ and $s_{cy+d} = |c|\\, s_y$ \u2014 spreads cannot be negative, so the absolute values appear even when a or c is not.' },
      { label: 'Divide', explanation: 'So, $r = ac\\,\\text{cov}(x,y) / (|a|\\,|c|\\, s_x s_y)$. For positive a and c, $ac = |a||c|$ and the factors cancel entirely: r is unchanged.' },
      { label: 'Read the sign rule', explanation: 'Hence a single negative scale contributes a bare \u22121 \u2014 the correlation flips \u2014 and two negatives cancel: $r(-x, -y) = r(x, y)$. The sign of r is the sign of $ac$ times the sign of the original r.' },
    ], result: '$r(ax+b, cy+d) = \\mathrm{sgn}(ac)\\, r(x, y)$ \u2014 invariant under positive rescaling, sign-flipped by exactly one negative scale.' },
    { kind: 'example', title: 'Price the two exam-style transforms of the E1 census (r = 0.969)', steps: [
      'Sol. First transform: $u = 2x + 3$, $v = 5y - 1$. Both scales positive, so $r(u, v) = r(x, y) = 0.969$ \u2014 the shifts 3 and \u22121 are irrelevant by the law.',
      'Now, verify numerically: the transformed census computes cov $= 10 \\times 3.25 = 32.5$, spreads $3.162$ and $10.607$, and $32.5/(3.162 \\times 10.607) = 0.969$.',
      'Next the second transform: $u = x + 2$, $v = 3 - y$. The y-scale is \u22121, so $r(u, v) = -0.969$.',
      'Check the anatomy: the shift +2 on x cancels; the $3 - y$ reversal flips every deviation product\u2019s sign.',
      'Hence the exam craft: identify the scales\u2019 signs first \u2014 the answer is immediate, and only the requested verification needs arithmetic.',
    ], answer: 'r(2x + 3, 5y \u2212 1) = 0.969; r(x + 2, 3 \u2212 y) = \u22120.969' },
    { kind: 'figure', svg: statBSol3(), caption: 'The two transforms side by side: u = 2x + 3, v = 5y \u2212 1 (both scales positive \u2014 r survives at 0.969) and x + 2 against 3 \u2212 y (one negative scale \u2014 r flips to \u22120.969). Shifts cancel; scales decide.' },

    { kind: 'heading', text: 'The Standardised Census, Priced' },
    { kind: 'para', text: 'The z-score route is worth one full pricing, because it converts r from a formula into a story: each pair\u2019s contribution is the product of two standardised misses. Take the E1 census $x = [1, 2, 3, 4, 5]$, $y = [3, 5, 6, 8, 8]$ with $\\bar{x} = 3$, $\\bar{y} = 6$, $s_x = 1.581$, $s_y = 2.121$. The z-columns are $z_x = [-1.581, -0.791, 0, 0.791, 1.581]$ and $z_y = [-1.414, -0.471, 0, 0.943, 0.943]$ \u2014 each value measured in its own variable\u2019s standard-deviation units from its own mean. The products, pair by pair: $2.236, 0.373, 0, 0.746, 1.491$. Their sum is 3.876, and divided by $n - 1 = 4$ the average z-product is 0.969 \u2014 the correlation, reproduced as literally the average of standardised co-misses. A pair where both variables miss high (or both low) contributes positively; a pair where they disagree contributes negatively; r is the balance of that ledger.' },
    { kind: 'derivation', title: 'Why the average z-product is r', statement: 'Show that the average of the z-products over $n-1$ equals the correlation.', steps: [
      { label: 'Write the products', explanation: 'Each product is $z_{x_i} z_{y_i} = (x_i - \\bar{x})(y_i - \\bar{y})/(s_x s_y)$ \u2014 the deviation product scaled by the same constant denominator.' },
      { label: 'Sum them', explanation: 'Now, the constant factors out of the sum: $\\sum z_x z_y = \\text{(deviation-product sum)}/(s_x s_y)$, which on E1 is $13/3.354 = 3.876$.' },
      { label: 'Average', explanation: 'So, dividing by $n - 1 = 4$: $3.876/4 = 0.969$ \u2014 and the same move in symbols gives $\\text{cov}(x, y)/(s_x s_y)$, the definition itself.' },
      { label: 'Read the ledger', explanation: 'Hence r is literally the average standardised co-miss \u2014 how far y moves, in standard-deviation units, per standard deviation of x\u2019s move, with the sign carrying the direction.' },
    ], result: '$r = \\frac{1}{n-1}\\sum z_{x_i} z_{y_i}$ \u2014 the correlation as the average of the z-products: on E1, 3.876/4 = 0.969.' },

    /* ---------- r-squared ---------- */
    { kind: 'heading', text: 'The r\u00b2 Reading: What the Square Sells' },
    { kind: 'para', text: 'Squaring the correlation buys a second reading with a genuinely different meaning, and the two must never be confused. On the hours-and-marks census $r = 0.940$, so $r^2 = 0.883$: if you were to predict each student\u2019s marks from the hours studied using the best straight line \u2014 the instrument lesson 4.4 builds \u2014 then 88.3% of the marks-variance would be accounted for by that line, with 11.7% left as unexplained scatter. The statement is about VARIANCE explained by the best linear rule, and it is deliberately silent about causes, mechanisms, or anything else. The unsquared r, by contrast, is a direction-and-tightness read on the standardised ledger \u2014 0.940 says the co-misses average almost a full standard deviation in agreement \u2014 and neither number converts into the other\u2019s meaning.' },
    { kind: 'example', title: 'Read r and r\u00b2 honestly on the census', steps: [
      'Sol. The coefficient: $r = 0.940$ \u2014 strong positive linear association on the z-ledger.',
      'Now, the square: $r^2 = 0.940^2 = 0.883$ \u2014 the fraction of marks-variance the best line accounts for.',
      'So, the honest sentences: \u201cthe census climbs hard (r 0.940)\u201d and \u201cthe best straight line explains 88.3% of the marks-variance (r\u00b2 0.883)\u201d.',
      'Check the failure: \u201c94% of marks come from hours\u201d claims a cause and a percentage r never offered \u2014 refuse it.',
      'Hence the two readings, two meanings: direction-and-tightness for r, linearly-explained variance for r\u00b2.',
    ], answer: 'r = 0.940 (tightness); r\u00b2 = 0.883 (linearly-explained variance) \u2014 never one meaning worn as the other' },

    /* ---------- what r does not say ---------- */
    { kind: 'heading', text: 'What r Does Not Say' },
    { kind: 'para', text: 'The instrument\u2019s limits are examinable content, and each limit has a census already on the table. FIRST, r sees straight lines only: the parabola pairs $(-2, 4), (-1, 1), (0, 0), (1, 1), (2, 4)$ carry cov = 0, var x = 2.5, var y = 3.5, and hence r = 0 \u2014 while y is a perfect function of x. Zero correlation certifies the absence of LINEAR association and nothing more; the scatter\u2019s arc is invisible to the number. SECOND, r is outlier-sensitive and leverage-frightened: the gentle outlier\u2019s drop from 1.000 to 0.832 and the leverage point\u2019s flip to $-0.252$ (lesson 4.1) are moves of the SAME instrument, and a single dot can own the read.' },
    { kind: 'para', text: 'THIRD, r is not a slope and not a percentage. It is not the slope of any fitted line (lesson 4.4\u2019s slopes carry the spreads\u2019 ratio: $b = r\\, s_y/s_x$, so the SAME r can sit on steep or flat lines depending on the units), and $r = 0.940$ does not mean \u201c94% of anything\u201d \u2014 the number that earns a percentage reading is $r^2$, the explained-variance fraction, and even that reads as variance explained, not as probability or accuracy. FOURTH \u2014 the folklore refusal \u2014 there is NO universal benchmark table converting r into words. The habit of calling 0.7 \u201cstrong\u201d and 0.3 \u201cweak\u201d is a convention of some fields at best and a falsehood at worst: in a physics lab, 0.9 may be an embarrassingly loose calibration; in a marketing study, 0.3 may be the season\u2019s discovery. The honest reading compares r against the field\u2019s own scatter and its own stakes \u2014 never against a memorised ladder.' },
    { kind: 'figure', svg: statBFig3(), caption: 'Shapes, not benchmarks. Six mini scatters at selected r values: the number names the tightness of a STRAIGHT trend and nothing else. What counts as strong depends on the field, the stakes and the plot \u2014 never on a memorised ladder.' },
    { kind: 'para', text: 'Two further blindnesses complete the honesty census, both about WHO is being measured. Aggregation inflates: if individual pairs correlate at r = 0.940 but you first average them into group means, the means typically correlate HIGHER \u2014 averaging cancels each group\u2019s scatter while preserving the trend \u2014 so a correlation computed on aggregated units (states, schools, months) describes the aggregates and not the individuals, and quoting it as if it did is the ecological fallacy. Range restriction deflates: if the census had only contained the seven-hour-plus students, the x-spread would collapse, and with it the correlation\u2019s room to show itself \u2014 a truncated sample reads weaker for reasons that have nothing to do with the relationship. Both failures are sampling decisions masquerading as properties of the relationship, and both are visible on the scatter before they are visible in the number.' },
    { kind: 'callout', tone: 'warn', title: 'Correlation is not causation', text: 'r measures co-movement, and co-movement has at least four honest explanations: x drives y, y drives x, a third variable drives both (the classic ice-cream-and-drowning pair, both driven by summer heat), or the pairing is coincidence of a small sample. No correlation coefficient, however close to 1, chooses among these. The quartet\u2019s set 4 is the limiting demonstration: r = 0.8165 there is the biography of ONE dot \u2014 an n of 1 masquerading as a relationship of 11. Causal claims need experiments, designs or arguments that correlation does not supply.' },
    { kind: 'para', text: 'FIFTH \u2014 the quartet as standing evidence, now with the correlation lens. All four sets correlate at 0.8164, 0.8162, 0.8163, 0.8165: to three decimals 0.816, 0.816, 0.816, 0.817. The number cannot separate a clean band from a bent arc, an outlier\u2019s victim from a leverage invention \u2014 yet those are four different analytic situations demanding four different responses (fit the line; fit the curve; investigate the rogue dot; distrust the slope). This is why the correlation is quoted WITH its scatter in every honest report, and why this chapter\u2019s remaining instruments \u2014 the rank-based rs next lesson, the fitted lines in lesson 4.4 \u2014 each add a different axis of shape-sensitivity rather than a replacement for the eye.' },
    { kind: 'figure', svg: statBFig4(), caption: 'One number, four worlds. The quartet\u2019s four panels share r to three decimals; the number is identical, the situations are not. The correlation is the beginning of a read, never the end.' },

    /* ---------- properties + terms ---------- */
    { kind: 'para', text: 'Covariance and correlation are one algebra at two stages, and keeping their division of labour crisp prevents the commonest revision errors. The table gathers the pair\u2019s contrasts as this chapter has priced them \u2014 every row\u2019s right-hand value is the census\u2019s own number.' },
    { kind: 'table', head: ['property', 'covariance', 'correlation r'], rows: [
      ['units', 'the product of the two variables\u2019 units (42.44 hour-marks)', 'none \u2014 a pure number (0.940)'],
      ['range', 'unbounded in magnitude', 'the closed segment [\u22121, +1], proved'],
      ['under positive rescaling', 'multiplies (cov(2x, 3y) = 6 cov)', 'unchanged (0.940 both ways)'],
      ['under one reversal', 'sign flips', 'sign flips (r(x, \u2212y) = \u22120.940)'],
      ['symmetry', 'symmetric', 'symmetric \u2014 r(x, y) = r(y, x)'],
      ['answers', 'which way do the columns move?', 'how tightly, on one shared scale?'],
    ] },
    { kind: 'heading', text: 'The Properties Ledger' },
    { kind: 'para', text: 'The chapter\u2019s laws, gathered for revision \u2014 each with its verified instance from the pinned registers.' },
    { kind: 'list', items: [
      'Unit-free: r divides the unit-bound covariance by the unit product $s_x s_y$ \u2014 the hours-and-marks census reads 0.940 in hours-marks, minutes-doubled-marks, or any positive rescaling.',
      'Symmetric: $r(x, y) = r(y, x)$ \u2014 hours-against-marks and marks-against-hours agree exactly.',
      'Bounded: $-1 \\le r \\le +1$, forced by the two non-negative variances $2(1 + r)$ and $2(1 - r)$ of the standardised sum and difference.',
      'Equality is collinearity: $r = \\pm 1$ if and only if the standardised pairs sit on a straight band \u2014 the perfect trio\u2019s $+1$ and the reversed trio\u2019s $-1$.',
      'Transform law: $r(ax + b, cy + d) = \\mathrm{sgn}(ac)\\, r(x, y)$ \u2014 priced at $0.969$ and $-0.969$ on E1\u2019s two transforms.',
      'Linear-only: $r = 0$ on the parabola census (cov 0, var x 2.5, var y 3.5) despite perfect functional dependence \u2014 the eye, not the number, sees the arc.',
      'Not a slope, not a percentage: the fitted slope is $r\\, s_y / s_x$ (lesson 4.4); the explained fraction is $r^2 = 0.883$ on the hours-and-marks census.',
      'No benchmarks, no causation: no universal r-to-words table exists, and co-movement never selects among the four causal explanations.',
    ] },
    { kind: 'para', text: 'One last calibration before the ledger: everything in this lesson was earned on censuses of five to eleven pairs, and the smallness is deliberate. The properties \u2014 the bound, the transform law, the average-of-z-products reading \u2014 hold for every sample size from 2 upward, because they are algebra, not sampling theory. What small samples DO change is trust: an r of 0.969 on five pairs is one honest read of five pairs, and a single new observation can move it visibly (the quartet\u2019s set 4 lost its slope to a hypothetical re-census). The instrument and the evidence are different things; the algebra licenses the instrument, and the sample size prices the evidence. Chapter 5\u2019s sampling distributions will formalise that pricing; this chapter’s job is the instrument itself.' },
    { kind: 'terms', items: [
      { term: 'correlation coefficient', def: 'Pearson\u2019s r: the covariance divided by the product of the standard deviations \u2014 a unit-free, symmetric measure of LINEAR association.' },
      { term: 'standardised variable', def: 'The z-score transform $(x - \\bar{x})/s_x$; in z-units both columns are dimensionless with variance 1, and r is their covariance.' },
      { term: 'z-score', def: 'A value expressed in standard-deviation units from its own mean; the common currency that makes two different variables comparable.' },
      { term: 'Cauchy\u2013Schwarz bound', def: 'The inequality forcing (sum of deviation products)\u00b2 \u2264 (sum of x-deviations\u00b2)(sum of y-deviations\u00b2); on the census its ratio is exactly r\u00b2 = 0.883.' },
      { term: 'computational formula', def: 'The raw-sums rearrangement of r \u2014 numerator $n\\sum xy - \\sum x \\sum y$ over the root of the two spread-excesses \u2014 one pass, no separate means.' },
      { term: 'change of origin and scale', def: 'The transform law $r(ax+b, cy+d) = \\mathrm{sgn}(ac)\\, r(x, y)$: shifts irrelevant, positive scales cancel, one negative scale flips the sign.' },
      { term: 'linear-only blindness', def: 'r = 0 on a perfect parabola: the coefficient certifies the absence of linear association, never the absence of relationship.' },
      { term: 'correlation\u2013causation gap', def: 'Co-movement has four honest explanations (x drives y, y drives x, a third driver, coincidence) and no coefficient selects among them.' },
    ] },
    { kind: 'callout', tone: 'historical', title: 'Where the coefficient came from', text: 'The algebra has a long pedigree: Auguste Bravais wrote the bivariate normal\u2019s geometry in 1844 with the correlation latent in it; Francis Galton named and used correlation in the 1880s while studying hereditary resemblance (his 1888 paper introduced the coefficient as an index of co-relation); and Karl Pearson gave the modern formula its formal 1896 treatment in Philosophical Transactions of the Royal Society \u2014 hence \u201cPearson\u2019s r\u201d. The eponym is slightly unfair to the predecessors, which is why careful texts say \u201cthe correlation coefficient\u201d. The instrument\u2019s limits were learned more slowly than its algebra \u2014 the parabola blindness and the quartet discipline are twentieth-century lessons, and they are the ones this book insists on.' },
    { kind: 'para', text: 'A reporting discipline closes the lesson, because computation and communication fail differently. An honest citation of a correlation states FOUR things at once: the value (0.940), the sample size (n = 10), the scatter or its reference (the plot exists and was read), and the population the pairs came from. The value alone \u2014 the way correlations circulate in news reports and revision notes \u2014 carries none of the caveats that make it interpretable: an r of 0.940 on eleven pairs is a different creature from 0.940 on eleven thousand, and the quartet is the standing demonstration that the value alone can be the least informative line on the page. Examiners price this: a \u201ccomment on the reliability\u201d clause in a statistics question is asking exactly for the three caveats beyond the number.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'Three exam families price this lesson\u2019s craft. The digital SAT\u2019s data-analysis strand asks for the best-fitting line\u2019s association read and the correlation\u2019s direction from a scatter. CUET and A-Level statistics ask for the computational formula\u2019s end-to-end run and the change-of-scale law (\u201cif u = 2x + 3 and v = 5y \u2212 1, r(u, v) equals\u2026\u201d \u2014 answer: r(x, y), no arithmetic needed). University papers ask for the bound\u2019s two-variance proof. In every family the fast marks come from the properties ledger, and the safe marks from checking the scatter before trusting any number.' },

    { kind: 'para', text: 'Reading the individual products is the diagnostic habit worth building. On E1 the five z-products were 2.236, 0.373, 0, 0.746 and 1.491: every pair contributes positively or zero \u2014 no pair disagrees \u2014 which is exactly why the census can hold so high a correlation as 0.969. A census with a mix of strong positive and strong negative products would show the same average only if the positives genuinely outweighed the negatives, and a census whose average is near zero may hide two opposing tribes cancelling (the parabola\u2019s left and right arcs). The lesson: the correlation is the ledger\u2019s NET, and when a net looks surprising, the pair-level products \u2014 or the scatter \u2014 are where the explanation lives.' },

    /* ---------- exercises ---------- */

    /* ---------- exercises ---------- */
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the definition of Pearson\u2019s r in words and in formula.',
          solution: [
            'Sol. In words: r is the covariance of the two variables divided by the product of their standard deviations \u2014 the covariance of the standardised scores.',
            'Now, in formula: $r = \\text{cov}(x, y)/(s_x s_y)$.',
            'So, the numerator carries the co-movement; the denominator carries both spreads, cancelling the units.',
            'Hence r is unit-free, symmetric, and its sign repeats the covariance\u2019s.',
          ],
          answer: '$r = \\text{cov}(x,y)/(s_x s_y)$ \u2014 the unit-free portrait of linear co-movement' },
        { q: 'Explain why dividing by $s_x s_y$ makes r unit-free.',
          solution: [
            'Sol. The covariance\u2019s units are the product of the two variables\u2019 units (hour-marks on our census).',
            'Now, $s_x$ carries x\u2019s units and $s_y$ carries y\u2019s, so $s_x s_y$ carries the SAME product.',
            'So, the quotient\u2019s units cancel exactly \u2014 like dividing 42.44 hour-marks by 45.17 hour-marks.',
            'Hence r = 0.940 is a pure number, comparable across any two variable pairs.',
          ],
          answer: 'Numerator and denominator carry the same unit product; the quotient is dimensionless' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute r for x = [1, 2, 3, 4, 5], y = [2, 1, 4, 3, 5], given cov = 2.0, var(x) = 2.5, var(y) = 2.0.',
          solution: [
            'Sol. The spreads: $s_x = \\sqrt{2.5} = 1.581$, $s_y = \\sqrt{2.0} = 1.414$.',
            'Now, $r = 2.0/(1.581 \\times 1.414) = 2.0/2.236 = 0.8$.',
            'So, the association is strong and positive.',
            'Hence r = 0.8 \u2014 the unit-free portrait of the climb covariance = 2.0 already signalled.',
          ],
          answer: 'r = 0.8' },
        { q: 'Compute r for x = [1, 2, 3, 4, 5], y = [3, 5, 6, 8, 8] via cov/(s\u2093 s\u1d67), given cov = 3.25, var(x) = 2.5, var(y) = 4.5.',
          solution: [
            'Sol. The spreads: $s_x = \\sqrt{2.5} = 1.581$, $s_y = \\sqrt{4.5} = 2.121$.',
            'Now, the product: $1.581 \\times 2.121 = 3.354$.',
            'So, $r = 3.25/3.354 = 0.969$ (3 dp).',
            'Hence r = 0.969 \u2014 a tight rising band, as the E1 scatter shows.',
          ],
          answer: 'r = 0.969',
          figures: [{ svg: statBSol1(), caption: 'The E1 deviation table feeding the definition route: products sum to 13 over n \u2212 1 = 4 gives cov 3.25; the squares\u2019 sums 10 and 18 give the spreads; the quotient is 0.969.' }] },
        { q: 'Recompute the same E1 correlation by the computational formula, showing the numerator and denominator separately.',
          solution: [
            'Sol. The one-pass sums: $\\sum x = 15$, $\\sum y = 30$, $\\sum xy = 103$, $\\sum x^2 = 55$, $\\sum y^2 = 198$, $n = 5$.',
            'Now, the numerator: $5 \\times 103 - 15 \\times 30 = 515 - 450 = 65$.',
            'So, the denominator: $\\sqrt{(5 \\times 55 - 225)(5 \\times 198 - 900)} = \\sqrt{50 \\times 90} = 67.082$.',
            'Hence $r = 65/67.082 = 0.969$ \u2014 the definition route\u2019s answer, reproduced without computing a single mean.',
          ],
          answer: 'Numerator 65, denominator 67.082, r = 0.969' },
      ] },
      { level: 'L3', questions: [
        { q: 'Prove that $\\text{var}(z_x + z_y) = 2(1 + r)$ for standardised scores, and conclude $r \\ge -1$.',
          solution: [
            'Sol. For z-scores, $\\text{var}(z_x) = \\text{var}(z_y) = 1$ and $\\text{cov}(z_x, z_y) = r$ (the covariance of standardised scores IS r).',
            'Now, the sum\u2019s variance expands: $\\text{var}(z_x + z_y) = \\text{var}(z_x) + \\text{var}(z_y) + 2\\,\\text{cov}(z_x, z_y) = 1 + 1 + 2r$.',
            'So, $\\text{var}(z_x + z_y) = 2(1 + r)$ \u2014 an average of squares, hence $\\ge 0$.',
            'Hence $2(1 + r) \\ge 0$ forces $r \\ge -1$: the lower fence is non-negativity itself.',
          ],
          answer: '$2(1 + r) \\ge 0 \\Rightarrow r \\ge -1$' },
        { q: 'Verify the invariance law on E1: compute r(u, v) for u = 2x + 3, v = 5y \u2212 1, given r(x, y) = 0.969, cov = 3.25, s\u2093 = 1.581, s\u1d67 = 2.121.',
          solution: [
            'Sol. The scales: $a = 2$, $c = 5$, both positive \u2014 the law predicts $r(u, v) = 0.969$ with no arithmetic.',
            'Now, verify: $\\text{cov}(u, v) = 10 \\times 3.25 = 32.5$; $s_u = 2 \\times 1.581 = 3.162$; $s_v = 5 \\times 2.121 = 10.607$.',
            'So, $r = 32.5/(3.162 \\times 10.607) = 32.5/335.4 = 0.969$.',
            'Hence verified \u2014 the numerator gained 10, the denominator gained 10, and the quotient never moved.',
          ],
          answer: 'r(u, v) = 32.5/335.4 = 0.969 \u2014 unchanged, as the law demands' },
        { q: 'Compute r(x + 2, 3 \u2212 y) for E1 and explain each factor\u2019s role.',
          solution: [
            'Sol. The transforms: x gains the shift +2 (irrelevant), y gains the scale \u22121 (a sign flip).',
            'Now, the law: exactly one negative scale contributes a bare \u22121 to the correlation.',
            'So, $r(x + 2, 3 - y) = -0.969$.',
            'Check by hand: $\\text{cov}(x + 2, 3 - y) = -3.25$, spreads 1.581 and 2.121, quotient $-0.969$.',
            'Hence the shift washed out, the reversal flipped \u2014 and the arithmetic agrees with the one-line law.',
          ],
          answer: '\u22120.969 \u2014 the +2 shift cancels, the \u22121 scale flips the sign',
          figures: [{ svg: statBSol3(), caption: 'The transform anatomy: the +2 shift on x cancels top and bottom; the 3 \u2212 y reversal multiplies every deviation product by \u22121, flipping r from 0.969 to \u22120.969.' }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Prove the full bound \u22121 \u2264 r \u2264 +1 using both non-negative variances.',
          solution: [
            'Sol. The sum\u2019s variance: $\\text{var}(z_x + z_y) = 2(1 + r) \\ge 0 \\Rightarrow r \\ge -1$.',
            'Now, the difference\u2019s variance: $\\text{var}(z_x - z_y) = 2(1 - r) \\ge 0 \\Rightarrow r \\le +1$.',
            'So, both fences hold for every dataset \u2014 they are consequences of variances being averages of squares.',
            'Hence $-1 \\le r \\le +1$ always, with equality iff the z-columns are equal ($+1$) or negatives ($-1$): perfect collinearity.',
          ],
          answer: 'Two averages of squares fence r into [\u22121, +1]; equality is perfect collinearity' },
        { q: 'Show that r = +1 if and only if the standardised pairs sit on the rising line $z_y = z_x$, and verify on the perfect trio.',
          solution: [
            'Sol. Equality $r = +1$ in $\\text{var}(z_x - z_y) = 2(1 - r) = 0$ means $z_x - z_y$ has zero variance.',
            'Now, a variable with zero variance is constant; the constant is 0 because both z-columns have mean 0.',
            'So, $z_x = z_y$ for every pair \u2014 the standardised dots sit exactly on the rising line.',
            'Check the trio (1, 1), (2, 2), (3, 3): z-columns are identical, so r = +1 exactly.',
            'Hence the certificate works both ways: a computed $+1$ guarantees the perfect rising band.',
          ],
          answer: 'r = +1 \u21d4 z\u2093 = z\u1d67 (zero-variance difference); the trio certifies itself' },
        { q: 'Compute r for x = [10, 20, 30, 40, 50], y = [90, 76, 68, 55, 41], given cov = \u2212267.5, var(x) = 250, var(y) = 286, and interpret.',
          solution: [
            'Sol. The spreads: $s_x = \\sqrt{250} = 15.811$, $s_y = \\sqrt{286} = 16.912$.',
            'Now, $r = -267.5/(15.811 \\times 16.912) = -267.5/267.4 = -0.997$ (3 dp).',
            'So, the census is a near-perfect FALLING band \u2014 one unit of x climbs, y gives back almost exactly the same standardised distance.',
            'Hence r = \u22120.997: strong negative linear association, and the scatter should show the tight descending line before the number is trusted.',
          ],
          answer: 'r = \u22120.997 \u2014 near-perfect falling collinearity' },
      ] },
      { level: 'L5', questions: [
        { q: 'Prove cov(2x, 3y) = 6 cov(x, y) and that r is unchanged; verify on the hours-and-marks census (cov 42.44, s\u2093 3.204, s\u1d67 14.095, r 0.940).',
          solution: [
            'Sol. The deviations scale: $(2x_i - 2\\bar{x}) = 2(x_i - \\bar{x})$, $(3y_i - 3\\bar{y}) = 3(y_i - \\bar{y})$.',
            'Now, every product gains 6, so $\\text{cov}(2x, 3y) = 6 \\times 42.44 = 254.66$.', 
            'So, the spreads: $s_{2x} = 6.408$, $s_{3y} = 42.285$, and $r = 254.66/(6.408 \\times 42.285) = 254.66/270.97 = 0.940$.',
            'Hence the numerator gained 6 and the denominator gained 6 \u2014 the correlation is scale-proof, which is the whole point of building it.',
          ],
          answer: 'cov 254.66; r = 254.66/270.97 = 0.940 \u2014 unchanged' },
        { q: 'Show r(x, \u2212y) = \u2212r(x, y) and interpret on the census (r = 0.940).',
          solution: [
            'Sol. Every y-deviation negates: $(\u2212y_i - \u2212\\bar{y}) = -(y_i - \\bar{y})$.',
            'Now, every product negates, so cov flips sign; the spread $s_{\u2212y} = s_y$ (magnitude only).',
            'So, $r(x, \u2212y) = \u22120.940$ on the census.',
            'Hence reversing one variable\u2019s direction reverses the story\u2019s sign while leaving its strength untouched \u2014 the sign lives in the direction of the pairing, not in the tightness.',
          ],
          answer: 'r(x, \u2212y) = \u22120.940 \u2014 one reversal flips the sign, not the strength' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove that r = 0 for the parabola pairs (\u22122, 4), (\u22121, 1), (0, 0), (1, 1), (2, 4) \u2014 var(x) = 2.5, var(y) = 3.5 \u2014 while the dependence is functional.',
          solution: [
            'Sol. The means: $\\bar{x} = 0$, $\\bar{y} = 2$.',
            'Now, the products: $(-2)(2) + (-1)(\u22121) + (0)(\u22122) + (1)(\u22121) + (2)(2) = \u22124 + 1 + 0 \u2212 1 + 4 = 0$.',
            'So, cov = 0 and $r = 0/(\\sqrt{2.5} \\times \\sqrt{3.5}) = 0$ exactly \u2014 the symmetric arc\u2019s cancellation is structural, not accidental.',
            'Check the dependence: y = x\u00b2 at every pair \u2014 a perfect function with zero linear correlation.',
            'Hence r\u2019s blindness is proven on the smallest possible example: the coefficient sees straight lines only, and the scatter sees the rest.',
          ],
          answer: 'Products cancel to 0: r = 0 while y = x\u00b2 exactly \u2014 linear-only blindness proven' },
        { q: 'The quartet\u2019s correlations are 0.8164, 0.8162, 0.8163, 0.8165. Prove that r cannot separate the four situations, and name the instruments that can.',
          solution: [
            'Sol. The four values differ by less than 0.0004 \u2014 indistinguishable at any honest reporting precision.',
            'Now, the four situations differ CATEGORICALLY: a linear band, a quadratic arc, an outlier\u2019s victim, a leverage invention.',
            'So, no function of the correlation alone can distinguish them \u2014 the map from dataset to r has collapsed four worlds onto one number.',
            'Check the alternatives: SS_res 13.76/13.78/13.76/13.74 also fails; the CURVATURE census (fit y = a + bx + cx\u00b2 and price c) separates set 2; the with-and-without re-run separates sets 3 and 4.',
            'Hence the discipline: r is the first word of a read, never the last \u2014 the scatter, the shape-sensitive fits and the influence audit do the separating.',
          ],
          answer: 'Four worlds, one number (0.816\u20130.817): separation needs the plot, curvature fits and influence audits',
          figures: [{ svg: statBFig4(), caption: 'The four panels beside their shared r. The correlation\u2019s inability to separate them is the quartet\u2019s whole argument \u2014 and the reason every honest report quotes the scatter with the number.' }] },
      ] },
    ] },

    /* ---------- quiz ---------- */
    { kind: 'quiz', title: 'Pearson\u2019s r, Derived and Bounded', items: [
      { q: 'Which statement about the correlation coefficient r is TRUE?',
        options: ['r changes when x is rescaled by a positive constant', 'r can exceed 1 for very tight datasets', 'r is unit-free and symmetric in its two variables', 'r measures the slope of the fitted line', 'r equals the covariance in every case'],
        answer: 2,
        explain: 'r divides unit-bound covariance by the unit product sx sy, so it is unit-free, and its formula is symmetric \u2014 r(x, y) = r(y, x). Rescaling by positive constants leaves it untouched, the bound forbids exceeding 1, and the slope is a different instrument (lesson 4.4).' },
      { q: 'The correlation of standardised scores z\u2093 and z\u1d67 equals:',
        options: ['always 1', 'the variance of z\u2093', 'the covariance of z\u2093 and z\u1d67', 'zero', 'the covariance divided by 2'],
        answer: 2,
        explain: 'Each z-column already has standard deviation 1, so dividing by s\u2093 s\u1d67 divides by 1: the correlation IS the covariance of the standardised scores. That is the cleanest definition and the engine of the bound proof.' },
      { q: 'The pairs (\u22122, 4), (\u22121, 1), (0, 0), (1, 1), (2, 4) (a perfect parabola) have r = 0. This proves r is:',
        options: ['a measure of linear association only \u2014 blind to the curve', 'wrong', 'undefined for curved data', 'only valid for large samples', 'a measure that fails without normal data'],
        answer: 0,
        explain: 'The deviation products cancel symmetrically (\u22124 + 1 + 0 \u2212 1 + 4 = 0), so cov = 0 and r = 0, while y = x\u00b2 exactly. The coefficient is not wrong \u2014 it measures LINEAR association, and there is none. The scatter sees the arc.' },
      { q: 'If u = 2x + 3 and v = 5y \u2212 1, then r(u, v) compared to r(x, y) is:',
        options: ['smaller', 'larger', 'equal \u2014 but only if the data are normal', 'flipped in sign', 'equal \u2014 both scales are positive'],
        answer: 4,
        explain: 'Positive scale factors 2 and 5 multiply numerator and denominator equally (cov by 10, spreads by 2 and 5), so the quotient is unchanged. A sign flip needs exactly ONE negative scale.' },
      { q: 'The two-variance proof of the bound uses:',
        options: ['Chebyshev\u2019s inequality', 'the central limit theorem', 'the law of large numbers', 'var(z\u2093 + z\u1d67) = 2(1 + r) \u2265 0 and var(z\u2093 \u2212 z\u1d67) = 2(1 \u2212 r) \u2265 0', 'the empirical rule'],
        answer: 3,
        explain: 'Both expressions are averages of squares and cannot be negative; the first forces r \u2265 \u22121, the second r \u2264 +1. No distributional theorem is needed \u2014 the bound is pure algebra holding for every dataset.' },
    ] },
  ],
}

/**
 * Seat C — statistics ch.4 lesson 4.3 'Spearman\u2019s Rank Correlation'
 * (EXAM-GAP LANE RUN 29, 2026-12-17; authored by the orchestrator per the
 * standing wall precedent). Every number below is pinned by
 * docs/research/stat-ch04-wip/pin_check_stat4.py (185/185 GREEN pre-prose).
 * STUDY-NEVER-REPRODUCE: everything here is OUR OWN.
 */

/* ---------------- palette (vivid, warm hues only) ---------------- */
const cC = {
  green: '#16a34a',
  ink: '#166534',
  lime: '#65a30d',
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

const statCTxt = (
  x: number, y: number, text: string, size = 12,
  color = cC.ink, anchor = 'start', weight = 'normal',
): string =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" font-family="Verdana, sans-serif">${text}</text>`

const statCLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cC.green, w = 1.6, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statCRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke = 'none', sw = 0,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`

const statCDot = (x: number, y: number, color = cC.orange, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const statCSvg = (w: number, h: number, label: string, body: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

const statCBox = (
  x: number, y: number, w: number, h: number,
  lines: string[], fill = cC.white, stroke = cC.green,
): string => {
  const parts: string[] = [statCRect(x, y, w, h, fill, stroke, 1.8)]
  lines.forEach((ln, i) => {
    parts.push(statCTxt(x + w / 2, y + 20 + i * 17, ln, 11.5, cC.ink, 'middle', i === 0 ? 'bold' : 'normal'))
  })
  return parts.join('')
}

/* body figure 1 — the ranking pipeline */
const statCFig1 = (): string => {
  const parts: string[] = []
  parts.push(statCBox(12, 40, 82, 52, ['raw scores', 'two columns']))
  parts.push(statCBox(112, 40, 82, 52, ['rank each', 'column']))
  parts.push(statCBox(212, 40, 82, 52, ['differences', 'd = R\u2093 \u2212 R\u1d67']))
  parts.push(statCBox(300, 40, 68, 52, ['sum d\u00b2', 'then rs']))
  parts.push(statCLine(94, 66, 112, 66, cC.amber, 2.2))
  parts.push(statCLine(194, 66, 212, 66, cC.amber, 2.2))
  parts.push(statCLine(294, 66, 300, 66, cC.amber, 2.2))
  parts.push(statCTxt(190, 122, 'Scores need no units and no linearity \u2014 only order', 12, cC.tealInk, 'middle'))
  parts.push(statCTxt(190, 142, 'rs = 1 \u2212 6\u2211d\u00b2 / [n(n\u00b2\u22121)] reads the agreement of the two rankings', 12.5, cC.ink, 'middle', 'bold'))
  return statCSvg(380, 156, 'The ranking pipeline from raw scores to the rank-difference formula', parts.join(''))
}

/* body figure 2 — the judges' d-squared ladder */
/* body figure 2 — the judges' d-squared ladder */
const statCFig2 = (): string => {
  const rows: [string, string, string, string][] = [
    ['contestant', 'judge A', 'judge B', 'd\u00b2'],
    ['1', '1', '2', '1'],
    ['2', '2', '1', '1'],
    ['3', '3', '4', '1'],
    ['4', '4', '3', '1'],
    ['5', '5', '5', '0'],
    ['6', '6', '7', '1'],
    ['7', '7', '6', '1'],
    ['8', '8', '8', '0'],
  ]
  const parts: string[] = []
  const ox = 92, oy = 18, rw = 62, rh = 19
  for (let i = 0; i < rows.length; i++) {
    for (let j = 0; j < 4; j++) {
      parts.push(statCRect(ox + j * rw, oy + i * rh, rw, rh, i === 0 ? cC.panel : cC.white, cC.sep, 1))
      parts.push(statCTxt(ox + j * rw + rw / 2, oy + i * rh + 13.5, rows[i][j], 11, i === 0 ? cC.ink : cC.tealInk, 'middle', i === 0 ? 'bold' : 'normal'))
    }
  }
  parts.push(statCTxt(30, oy + 4 * rh + 8, '\u2211d\u00b2 = 6', 13, cC.orange, 'start', 'bold'))
  parts.push(statCTxt(190, 216, 'The no-tie judges: every swap costs, every agreement does not', 12.5, cC.ink, 'middle', 'bold'))
  parts.push(statCTxt(190, 234, 'rs = 1 \u2212 6\u00d76 / 504 = 0.929', 12.5, cC.tealInk, 'middle', 'bold'))
  return statCSvg(380, 248, 'The judges rank table with the squared-difference column summing to 6', parts.join(''))
}

/* body figure 3 — the monotone-transform pair */
const statCFig3 = (): string => {
  const parts: string[] = []
  const TX = [1, 2, 3, 4, 5, 6, 7, 8]
  const draw = (ox: number, mapY: (v: number) => number, title: string, note: string) => {
    const oy = 30, PW = 150, PH = 96
    const mapX = (v: number): number => ox + 10 + ((v - 0.5) / 8) * PW
    parts.push(statCRect(ox, oy, PW, PH, cC.white, cC.faint, 1.2))
    for (const v of TX) parts.push(statCDot(mapX(v), oy + PH - mapY(v), cC.orange, 3.6))
    parts.push(statCTxt(ox + PW / 2, oy + PH + 16, title, 11.5, cC.ink, 'middle', 'bold'))
    parts.push(statCTxt(ox + PW / 2, oy + PH + 31, note, 11, cC.tealInk, 'middle'))
  }
  draw(18, (v) => ((v - 1) / 7) * 78, 'y = x', 'r = 1.000, rs = 1')
  draw(212, (v) => ((v ** 3 - 1) / 511) * 78, 'y = x\u00b3', 'r = 0.932, rs = 1')
  parts.push(statCTxt(190, 18, 'A monotone bend leaves the ranks untouched', 13, cC.ink, 'middle', 'bold'))
  parts.push(statCTxt(190, 190, 'Pearson reads the bend as loss; Spearman holds at 1', 11.5, cC.tealInk, 'middle'))
  return statCSvg(380, 202, 'Two scatters showing a monotone transform preserving Spearman but not Pearson', parts.join(''))
}

/* body figure 4 — the average-rank diagram */
const statCFig4 = (): string => {
  const parts: string[] = []
  const ox = 40, oy = 40, W = 300, H = 96
  const slot = (k: number): number => ox + 30 + (k - 1) * 34
  for (let k = 1; k <= 8; k++) {
    parts.push(statCRect(slot(k) - 14, oy, 28, 30, k === 3 || k === 4 ? cC.panel2 : cC.white, cC.faint, 1.2))
    parts.push(statCTxt(slot(k), oy + 20, String(k), 12.5, cC.ink, 'middle', 'bold'))
  }
  parts.push(statCTxt(ox + 30 + 1.5 * 34, oy - 12, 'tied pair', 11.5, cC.orange, 'middle', 'bold'))
  parts.push(statCTxt(slot(3) + 4, oy + 52, 'ranks 3 and 4 shared \u2192 3.5, 3.5', 12, cC.tealInk, 'middle'))
  parts.push(statCTxt(190, 132, 'Average ranks keep \u2211ranks = n(n+1)/2 \u2014 the census stays balanced', 12, cC.tealInk, 'middle'))
  parts.push(statCTxt(190, 152, 'judge B\u2019s tied column: [2, 1, 3.5, 3.5, 5, 6, 7, 8], \u2211d\u00b2 = 2.5', 12.5, cC.ink, 'middle', 'bold'))
  return statCSvg(380, 168, 'The average-rank treatment of one tied pair', parts.join(''))
}

/* solution figures */
const statCSol1 = (): string => {
  const rows: [string, string, string, string, string][] = [
    ['marks A', 'marks B', 'rank A', 'rank B', 'd\u00b2'],
    ['72', '68', '5', '4', '1'],
    ['65', '70', '2', '5', '9'],
    ['81', '79', '8', '7', '1'],
    ['70', '71', '3', '6', '9'],
    ['90', '85', '10', '10', '0'],
  ]
  const parts: string[] = []
  const ox = 52, oy = 18, rw = 58, rh = 19
  for (let i = 0; i < rows.length; i++) {
    for (let j = 0; j < 5; j++) {
      parts.push(statCRect(ox + j * rw, oy + i * rh, rw, rh, i === 0 ? cC.panel : cC.white, cC.sep, 1))
      parts.push(statCTxt(ox + j * rw + rw / 2, oy + i * rh + 13.5, rows[i][j], 11, i === 0 ? cC.ink : cC.tealInk, 'middle', i === 0 ? 'bold' : 'normal'))
    }
  }
  parts.push(statCTxt(190, 146, 'The examiners census, first five of ten rows shown \u2014 the full \u2211d\u00b2 = 12 over 990', 11.5, cC.ink, 'middle', 'bold'))
  parts.push(statCTxt(190, 164, 'rs = 1 \u2212 6\u00d712/990 = 0.927', 12.5, cC.tealInk, 'middle', 'bold'))
  return statCSvg(380, 178, 'The examiners rank-difference table computing rs 0.927', parts.join(''))
}

const statCSol2 = (): string => {
  const parts: string[] = []
  const bars: [number, string][] = [
    [1, '\u22121'], [1, '+1'], [1, '\u22121'], [1, '+1'], [1, '\u22121'], [1, '+1'],
  ]
  bars.forEach(([h, lab], k) => {
    const x = 60 + k * 42
    parts.push(statCRect(x, 130 - h * 26, 26, h * 26, cC.orange))
    parts.push(statCTxt(x + 13, 124 - h * 26, 'd=' + lab, 10.5, cC.ink, 'middle'))
    parts.push(statCTxt(x + 13, 146, 'd\u00b2=1', 10.5, cC.tealInk, 'middle'))
  })
  parts.push(statCTxt(190, 24, 'Three transpositions: each swap contributes one d\u00b2 = 1', 12.5, cC.ink, 'middle', 'bold'))
  parts.push(statCTxt(190, 170, '\u2211d\u00b2 = 6, denominator 6\u00d735 = 210, rs = 1 \u2212 36/210 = 0.829', 12, cC.tealInk, 'middle', 'bold'))
  parts.push(statCTxt(190, 190, 'full reversal: \u2211d\u00b2 = 2\u00d7(1+4+9)/... = 70, rs = 1 \u2212 420/210 = \u22121', 11.5, cC.ink, 'middle'))
  return statCSvg(380, 206, 'The transposition bars and the two census reads', parts.join(''))
}

const statCSol3 = (): string => {
  const parts: string[] = []
  parts.push(statCBox(16, 26, 108, 88, ['EXACT', 'Pearson on the', 'average ranks', 'rs = 0.970'], cC.panel2, cC.green))
  parts.push(statCBox(136, 26, 108, 88, ['textbook', 'correction term', '(t\u00b3\u2212t)/12 = 0.5', 'rs = 0.969'], cC.white, cC.amber))
  parts.push(statCBox(256, 26, 108, 88, ['naive', 'ignore the tie', '\u2211d\u00b2 = 2.5 only', 'rs = 0.970'], cC.white, cC.teal))
  parts.push(statCTxt(190, 140, 'One size-2 tie, three treatments, spread 0.002', 12.5, cC.ink, 'middle', 'bold'))
  parts.push(statCTxt(190, 160, 'the exact method is the gold standard; the exam formula is its neighbour', 11, cC.tealInk, 'middle'))
  return statCSvg(380, 176, 'The three tie treatments side by side', parts.join(''))
}

export const lessonStatC: Lesson = {
  id: 'stat-spearmans-rank-correlation',
  number: '4.3',
  title: 'Spearman\u2019s Rank Correlation',
  prerequisites: ['stat-pearsons-r-derived-and-bounded'],
  concepts: [
    'rank',
    'ordinal data',
    'rank difference',
    'average rank',
    'tie correction',
    'monotone transform',
    'rank variance',
    'concordance',
  ],
  objectives: [
    'Rank a census (with average ranks for ties) and run the rank-difference formula end-to-end on untied data.',
    'Prove that Spearman\u2019s rs is Pearson\u2019s r computed on the ranks, and use the rank-variance identity n(n\u00b2\u22121)/12 in the argument.',
    'Price the robustness census: a monotone bend drops Pearson (0.932) while Spearman holds at 1.',
    'Handle ties three ways \u2014 exact (0.970), textbook correction (0.969), naive (0.970) \u2014 and say which is the gold standard.',
    'Choose between r and rs from the data\u2019s type: measurement pairs versus ordinal or outlier-laden pairs.',
  ],
  sources: ['spearman-1904', 'pearson-1896'],
  blocks: [
    /* ---------- opening ---------- */
    { kind: 'heading', text: 'When Numbers Are Ranks' },
    { kind: 'para', text: 'Pearson\u2019s r asks each pair for its exact values, and sometimes the data cannot pay. A music competition\u2019s judges issue placements, not scores; a panel rates dishes as poor, fair, good, excellent; two doctors grade severity on a five-point ordinal scale. The numbers here are ORDERINGS wearing numerical clothes \u2014 a rating of 4 is more than a 2, but nothing certifies that the gap equals 4\u22122 exactly, and no unit exists in which the differences live. For such data the honest move is to abandon the values and keep only the order: replace each measurement by its **rank** \u2014 1 for the smallest, 2 for the next, and so on \u2014 and measure association as the agreement of two rankings. That is Charles Spearman\u2019s instrument, and it is also the right instrument for measurement data whose outliers or bends would poison a Pearson read.' },
    { kind: 'callout', tone: 'definition', title: 'Ranks and the rank correlation', text: 'Replace each column of measurements by its ranks: the smallest value takes rank 1, the next rank 2, ..., the largest rank n (ties share the average of the ranks they span). Spearman\u2019s rank correlation rs measures the linear association OF THE RANKS: Thus, $r_s = r(\\text{rank}(x),\\, \\text{rank}(y))$ \u2014 Pearson\u2019s coefficient applied after ranking. When no ties bind either column, it reduces to the rank-difference shortcut below.' },
    { kind: 'para', text: 'The definition \u2014 \u201cPearson on the ranks\u201d \u2014 is worth dwelling on, because it explains every property the formula will show. Ranking is a *monotone transform*: it preserves order and nothing else. A column measured in hours and the same column measured in minutes rank identically; so do a column and its logarithm, its cube, or any other order-preserving rewrite. Hence whatever Pearson\u2019s machinery computes on the ranks is automatically independent of units, independent of any monotone rescaling, and immune to outliers (an extreme value is rank n whether it exceeds its neighbours by 1 or by 10,000). Robustness is not bolted on \u2014 it is the rank transform doing the work.' },

    { kind: 'para', text: 'The pipeline below is the whole method in one picture, and it is worth internalising as a workflow rather than a formula. Two raw columns enter; each is replaced by its ranks (the values\u2019 magnitudes beyond their order are discarded); the rank columns are differenced pair by pair; the differences are squared and summed; and the single number rs reads the agreement. Every stage is checkable by hand, which is why the method survives exams and practice alike: a wrong rank shows up as a wrong d, a wrong d as a wrong d\u00b2, and the sum refuses to hide the error. Contrast Pearson\u2019s machinery \u2014 means, deviations, products, spreads \u2014 whose errors surface only in the final quotient.' },
    { kind: 'figure', svg: statCFig1(), caption: 'The ranking pipeline. Raw scores \u2192 ranks (ties averaged) \u2192 differences d \u2192 \u2211d\u00b2 \u2192 rs. Every stage is a hand-checkable table operation; the formula reads the agreement of the two orderings.' },

    { kind: 'para', text: 'Ranks are closer to daily life than the classroom suggests, and the census of examples is worth carrying. Talent shows and Olympic judging: placements, not measurements, and the dropped-highest-lowest conventions of scoring are rank hygiene by another name. Search engines and recommendation lists: two ranked lists (one from the algorithm, one from the user\u2019s clicks) are compared by rank-correlation measures when their makers ask \u201cdoes the ordering agree?\u201d. Music charts, university league tables, job-candidate shortlists: anywhere two orderings of the same field meet, the question \u201chow much do these two rankings agree?\u201d is exactly Spearman\u2019s question. The instrument\u2019s simplicity is not a limitation \u2014 it is why the question gets asked at all.' },
    { kind: 'para', text: 'The exam canon\u2019s fondness for the method has the same root. A rank-difference item is self-checking in a way few statistics items are: the table IS the working, the sum IS the audit, and the bound [\u22121, +1] catches every arithmetic wound. That makes it ideal for testing discipline rather than memory \u2014 the candidate who ranks consistently, averages ties, and re-adds the d\u00b2 column once will get the marks; the candidate who rushes the table will not, whatever their formula recall. The method rewards exactly the habits this book has been building since chapter 1: write the census down, work one column at a time, check the total before the quotient.' },
    /* ---------- the formula ---------- */
    { kind: 'heading', text: 'The Rank-Difference Formula' },
    { kind: 'para', text: 'With no ties in either column, the ranks are the integers 1 through n, and the general Pearson machinery collapses to a beautiful shortcut built on the differences $d_i = R_{x_i} - R_{y_i}$. Spearman\u2019s formula: $r_s = 1 - \\dfrac{6\\sum d_i^2}{n(n^2 - 1)}$. The denominator $n(n^2 - 1)$ is the census\u2019s rank-variance constant \u2014 for n = 8 it is $8 \\times 63 = 504$ \u2014 and the numerator sums the squared disagreements. Perfect agreement makes every d zero and rs = 1; perfect reversal makes the disagreements maximal and rs = \u22121. The formula prices disagreement directly: each swap of adjacent ranks costs a d\u00b2 of 1, and the cost of every disagreement is charged against the perfect score of 1.' },
    { kind: 'example', title: 'Two judges rank eight contestants: A issues [1, 2, 3, 4, 5, 6, 7, 8], B issues [2, 1, 4, 3, 5, 7, 6, 8]', steps: [
      'Sol. The differences: d = [1\u22122, 2\u22121, 3\u22124, 4\u22123, 5\u22125, 6\u22127, 7\u22126, 8\u22128] = [\u22121, 1, \u22121, 1, 0, \u22121, 1, 0].',
      'Now, the squared differences: every nonzero d contributes 1, so \u2211d\u00b2 = 6.',
      'So, the denominator for n = 8: $n(n^2 - 1) = 8 \\times 63 = 504$.',
      'Hence $r_s = 1 - 6 \\times 6/504 = 1 - 36/504 = 0.929$ (3 dp) \u2014 two judges in near-perfect agreement.',
    ], answer: '\u2211d\u00b2 = 6; rs = 1 \u2212 36/504 = 0.929' },
    { kind: 'para', text: 'Read the formula\u2019s anatomy once, slowly, because every symbol earns its place. The 6 is the algebra\u2019s own constant \u2014 it emerges from the rank-variance identity when the Pearson expansion is carried through on untied ranks, and it is not a convention one could choose differently. The $\\sum d_i^2$ is the census\u2019s total disagreement, the only data-dependent quantity in the whole expression. The $n(n^2 - 1)$ is the rank-variance constant doubled \u2014 twice $n(n^2-1)/12$ \u2014 and its cubic growth in n is why the same disagreement costs less in a bigger field. A formula whose every piece is forced is a formula you can trust under exam pressure: there is nothing to remember wrongly except the arithmetic itself.' },
    { kind: 'figure', svg: statCFig2(), caption: 'The judges\u2019 ladder. Contestants 1\u20134 and 6\u20137 are swapped pairs (each costing d\u00b2 = 1); contestants 5 and 8 agree exactly. Six units of disagreement against a possible 504\u2019s worth: rs = 0.929.' },
    { kind: 'formula', name: 'Spearman\u2019s rank-difference formula', latex: 'r_s = 1 - \\frac{6\\sum d_i^2}{n(n^2-1)}', note: 'for untied ranks: d = R\u2093 \u2212 R\u1d67, the sum of squared rank differences against the rank-variance constant' },
    { kind: 'formula', name: 'The tie correction (textbook form)', latex: 'r_s = 1 - \\frac{6\\sum d_i^2 + \\sum \\frac{t^3-t}{12}}{n(n^2-1)}', note: 'each tie group of size t adds (t\u00b3\u2212t)/12 to the numerator; the exact treatment is Pearson on the average ranks' },
    { kind: 'derivation', title: 'Where the shortcut comes from', statement: 'Sketch why $r_s = 1 - 6\\sum d^2/[n(n^2-1)]$ when no ties are present.', steps: [
      { label: 'Ranks are integers', explanation: 'With no ties, both rank-columns are permutations of $1, \\ldots, n$; each has mean $(n+1)/2$ and the same deviation-squares sum $\\sum (R - \\bar{R})^2 = n(n^2-1)/12$ \u2014 the rank-variance identity.' },
      { label: 'Pearson on the ranks', explanation: 'Now, Pearson\u2019s formula on the ranks reads $r_s = \\sum d_i^2$-shaped algebra: expanding $(R_{x_i} - R_{y_i})^2 = R_{x_i}^2 + R_{y_i}^2 - 2R_{x_i}R_{y_i}$ and using both rank sums\u2019 known totals leaves $r_s = 1 - 6\\sum d^2/[n(n^2-1)]$.' },
      { label: 'The identity verified', explanation: 'So, the shortcut IS Pearson-on-the-ranks, and on the judges\u2019 census the direct rank-Pearson computation reproduces 0.929 to nine decimal places.' },
      { label: 'The condition', explanation: 'Hence the derivation hangs on the ranks being exact integers; ties break the integer structure, and the tie treatments below restore it honestly.' },
    ], result: 'The rank-difference formula is Pearson\u2019s coefficient on untied ranks \u2014 the identity holds exactly, not approximately.' },

    { kind: 'heading', text: 'The Reversal Census and the Cost Ladder' },
    { kind: 'para', text: 'The shortcut\u2019s two equality cases are worth pricing exactly, because they bound every possible census. Perfect agreement: every d is zero, the sum is zero, rs = +1. Perfect reversal \u2014 judge B ranks the field in exactly the opposite order \u2014 makes every disagreement maximal, and the algebra of the reversal is clean: the maximum possible $\\sum d^2$ is exactly $n(n^2-1)/3$. For n = 6 the reversal budget is $6 \\times 35/3 = 70$ \u2014 and the full-reversal census above spent precisely it, reading rs = 1 \u2212 420/210 = \u22121. For n = 8 the budget is 168, against the agreement\u2019s zero: every honest census lives somewhere on this ladder, and rs converts its position into a bounded agreement score.' },
    { kind: 'derivation', title: 'The reversal budget', statement: 'Show that a perfect reversal forces $\\sum d^2 = n(n^2-1)/3$, and verify for n = 6 and n = 8.', steps: [
      { label: 'Pair the extremes', explanation: 'Under reversal, rank $k$ meets rank $n + 1 - k$, so $d = k - (n + 1 - k) = 2k - n - 1$ \u2014 the odd integers centred on zero.' },
      { label: 'Sum the squares', explanation: 'Now, the sum of $(2k - n - 1)^2$ over $k = 1, \\ldots, n$ simplifies, via the rank-variance identity and the zero-mean of the differences, to $n(n^2-1)/3$.' },
      { label: 'Verify the budgets', explanation: 'So, for n = 6: $6 \\times 35/3 = 70$ \u2014 the reversal census\u2019s exact spend. For n = 8: $8 \\times 63/3 = 168$.' },
      { label: 'Read the bound', explanation: 'Hence feeding the budget into the shortcut gives $r_s = 1 - 2 = -1$: the formula\u2019s negative equality is exact, not asymptotic.' },
    ], result: 'The reversal budget $\\sum d^2 = n(n^2-1)/3$ pins rs = \u22121 exactly \u2014 70 at n = 6, 168 at n = 8.' },
    { kind: 'example', title: 'Price four adjacent swaps on the eight-contestant field', steps: [
      'Sol. Judge B issues [2, 1, 4, 3, 6, 5, 8, 7] against judge A\u2019s [1..8] \u2014 four adjacent transpositions.',
      'Now, each swap costs $d^2 = 1$, so $\\sum d^2 = 8$.',
      'So, $r_s = 1 - 6 \\times 8/504 = 1 - 48/504 = 0.905$ (3 dp).',
      'Hence a census with small scattered disagreements reads high \u2014 the ladder\u2019s bottom rungs are cheap, its top (reversal\u2019s 168) is the whole budget.',
    ], answer: '\u2211d\u00b2 = 8; rs = 1 \u2212 48/504 = 0.905' },

    /* ---------- pearson in disguise ---------- */

    { kind: 'heading', text: 'Pearson in Disguise' },
    { kind: 'para', text: 'The identity deserves its own section because it settles arguments about which coefficient is \u201creally\u201d being computed. With untied ranks, rs and the Pearson correlation of the rank-columns are the same number to every decimal \u2014 the shortcut is a compression, not an approximation. The engine of the compression is the rank-variance identity: for the integers 1 through n, the deviation-squares sum is exactly $n(n^2-1)/12$ (for n = 8, exactly 42), so the denominator of Pearson\u2019s coefficient is known before any data arrives, and only the disagreement sum $\\sum d^2$ carries information. This is why the formula\u2019s shape is \u201c1 minus a penalty\u201d: the penalty is the disagreement, scaled by the constant that the ranks\u2019 own spread supplies.' },
    { kind: 'para', text: 'The disguise also shows exactly when the two coefficients DIVERGE: on the raw measurements. Pearson reads the raw values\u2019 linear fit; Spearman reads only their order. The cube census makes the difference vivid: $x = [1, 2, 3, 4, 5, 6, 7, 8]$ against $y = x^3$ \u2014 every pair on a perfectly monotone curve, but a curve whose tail stretches violently. Pearson reads $r = 0.932$: the cubic bend costs the linear read 0.068 of its perfection. Spearman reads rs = 1: cubing is monotone, the ranks are untouched, and the agreement of orders is total. Neither coefficient is wrong; they answer different questions, and the census tells you which question you are asking.' },
    { kind: 'figure', svg: statCFig3(), caption: 'The robustness census. Left: y = x, both coefficients perfect. Right: y = x\u00b3 \u2014 Pearson drops to 0.932 (the bend taxes the linear read) while Spearman holds at 1 (the order is identical). Robustness to monotone distortion is Spearman\u2019s defining purchase.' },
    { kind: 'para', text: 'The robustness claim can be pushed one step further, and the push matters for practice. Not every transform preserves ranks: a NON-monotone rewrite (say, squaring when the data span both signs, or any transform that folds two values onto one) scrambles the order and moves rs. The cube census worked because cubing is strictly increasing on positive data; the same transform on data spanning negative values would rank \u22123 and +3 identically and destroy information. The discipline: before trusting rs\u2019s invariance on transformed data, confirm the transform is monotone ON THE DATA\u2019s RANGE \u2014 the property is about order preservation, not about the formula\u2019s convenience.' },
    { kind: 'callout', tone: 'insight', title: 'When robustness is the point', text: 'Reach for rs in three situations. FIRST: the data are ordinal \u2014 rankings, grades, preference orders \u2014 where exact values are meaningless and Pearson would manufacture precision that does not exist. SECOND: the data contain outliers or heavy tails \u2014 an extreme value is rank n, and cannot drag the read the way it drags Pearson. THIRD: the relationship is monotone but visibly bent \u2014 rs asks \u201cdo the columns increase together?\u201d, a question a monotone curve answers with a perfect score. The price: rs ignores how steeply the columns move together \u2014 a 1% and a 1000% co-increase rank identically.' },

    { kind: 'example', title: 'The examiners\u2019 census, read twice', steps: [
      'Sol. The marks themselves: ten scripts, two examiners, marks on a 0\u2013100 scale.',
      'Now, the RANK view: both mark lists are ranked (no ties), the differences squared sum to 12, and rs = 1 \u2212 72/990 = 0.927.',
      'So, what did ranking buy? No assumption that a 1-mark gap means the same thing at 58 as at 90 \u2014 the rank view discards the scale and keeps only the order.',
      'Check the honest trade: had a genuine measurement question existed (\u201cdoes examiner B mark systematically lower?\u201d), the ranks would be blind to it \u2014 that question needs the raw values and lesson 4.4\u2019s machinery.',
      'Hence the twice-read lesson: rs certifies order-agreement; the raw census carries the scale information \u2014 choose the read that matches the question.',
    ], answer: 'rs = 0.927 on the ranks \u2014 scale-free agreement; the marks themselves carry what ranks discard' },

    /* ---------- ties ---------- */

    { kind: 'heading', text: 'Ties and the Honest Treatments' },
    { kind: 'para', text: 'Ties are the formula\u2019s Achilles heel, and statistics\u2019 answer is a small, honest patch. When two or more values share a level, neither can honestly claim the better rank; the convention assigns each the AVERAGE of the ranks they span \u2014 two contestants tied for third and fourth take 3.5 each. The average preserves the census\u2019s balance: the ranks still sum to $n(n+1)/2$, so no rank mass is created or destroyed. But the ranks are no longer the exact integers 1 through n, the rank-variance identity bends, and the shortcut formula\u2019s denominator no longer matches the ranks\u2019 true spread. Three treatments exist, and an honest practitioner knows all three.' },
    { kind: 'example', title: 'Judge A is strict [1..8]; judge B ties contestants 3 and 4, issuing [2, 1, 3, 3, 5, 6, 7, 8]', steps: [
      'Sol. The average ranks for B: the tie spans ranks 3 and 4, so both contestants take 3.5: B ranks become [2, 1, 3.5, 3.5, 5, 6, 7, 8].',
      'Now, the differences: $d = [-1, 1, -0.5, 0.5, 0, 0, 0, 0]$, so $\\sum d^2 = 1 + 1 + 0.25 + 0.25 = 2.5$.',
      'The EXACT treatment: compute Pearson\u2019s r on the two average-rank columns directly \u2014 it reads $r_s = 0.970$ (3 dp). This is the gold standard.',
      'The textbook correction: $r_s = 1 - (6\\sum d^2 + \\sum (t^3 - t)/12)/[n(n^2-1)]$ with tie size $t = 2$: the term is $(8-2)/12 = 0.5$, giving $1 - (15 + 0.5)/504 = 0.969$.',
      'The naive treatment: ignore the tie and feed 2.5 into the shortcut \u2014 $1 - 15/504 = 0.970$ here.',
      'Hence all three live within 0.002 for one small tie; the exam formula is the neighbour of the exact method, not its enemy.',
    ], answer: 'Exact rs = 0.970; textbook-corrected 0.969; naive 0.970 \u2014 the tie\u2019s cost is a third-decimal affair here' },
    { kind: 'figure', svg: statCSol3(), caption: 'The three tie treatments for one size-2 tie: exact Pearson-on-ranks 0.970, textbook correction 0.969 (term (t\u00b3\u2212t)/12 = 0.5), naive shortcut 0.970. The correction is an approximation \u2014 honest to name it as such.' },
    { kind: 'callout', tone: 'warn', title: 'The tie law', text: 'AVERAGE the ranks, always \u2014 never assign 3 and 4 arbitrarily, and never renumber the later ranks: contestant 5 still takes rank 5, not rank 4, after a tie at 3\u20134. Then choose the treatment honestly: the exact Pearson-on-ranks is always correct; the textbook correction formula is the exam convention and a good approximation for small ties; the naive shortcut is acceptable only when ties are few and small, and its answer should be quoted as such. Large tie blocks (many identical values) bend all three \u2014 at that point the exact method is not optional.' },

    /* ---------- choosing ---------- */
    { kind: 'heading', text: 'Choosing Between r and rs' },
    { kind: 'para', text: 'The two coefficients are siblings with different briefs, and the exam craft is choosing the right brief. Pearson\u2019s r is for MEASUREMENT pairs whose linear fit is the question: it uses exact values, prices the steepness of the co-movement, and feeds lesson 4.4\u2019s regression lines (the fitted slope is $r\\, s_y/s_x$ \u2014 a fact that makes r the regression\u2019s first cousin). Spearman\u2019s rs is for ORDINAL pairs, outlier-laden pairs, and monotone-but-bent pairs: it uses order only, prices concordance, and has no slope to offer. Both are bounded in $[-1, 1]$, both are sign-read the same way, and on well-behaved linear data they land close (the judges\u2019 census would read r = rs = 0.929 exactly, since their data IS ranks).' },
    { kind: 'table', head: ['criterion', 'Pearson r', 'Spearman rs'], rows: [
      ['data type', 'measurement (interval) pairs', 'ordinal pairs, or measurement reduced to order'],
      ['what it reads', 'linear co-movement of exact values', 'agreement of the two orderings'],
      ['outlier behavior', 'sensitive \u2014 one dot can flip the read', 'robust \u2014 an extreme value is rank n'],
      ['monotone bends', 'taxed (the cube census: 0.932)', 'unmoved (the cube census: 1)'],
      ['ties', 'not an issue', 'average ranks + a treatment'],
      ['feeds regression', 'yes \u2014 the slope is r sy/sx', 'no \u2014 no slope exists for ranks'],
    ] },
    { kind: 'para', text: 'One more selection criterion belongs in the table\u2019s shadow: the EXAM\u2019s own convention. Indian entrance statistics (CUET, UGC-NET, the state CETs), A-Level Statistics, and the bank-recruitment DI papers all price the rank-difference formula directly \u2014 sum the d\u00b2 column, divide by $n(n^2-1)$, apply the tie correction when the paper says so. The formula\u2019s mechanical simplicity is the exam\u2019s gift: five minutes of disciplined table work produces a defensible number. What separates the strong candidate is the table\u2019s hygiene (ranking both columns correctly, averaging ties, not renumbering) and the interpretation sentence that follows (strength, direction, and what the coefficient does NOT claim). The interpretation sentence itself has a rank-specific shape: \u201crs = 0.929 across eight contestants \u2014 the two judges\u2019 orderings agree strongly, under the stated tie treatment\u201d names the instrument, the strength, the sample and the treatment in one breath. A bare \u201crs is high\u201d serves nobody: the rank coefficient\u2019s honesty lives partly in its bookkeeping.' },
    { kind: 'para', text: 'The chapter\u2019s arc now has two instruments where it opened with one eye. The scatter (lesson 4.1) reads shapes; covariance prices the raw scent; Pearson\u2019s r (lesson 4.2) standardises it into a bounded, unit-free, linear-only read; Spearman\u2019s rs (this lesson) re-reads the same pairs through order alone, buying robustness with the loss of steepness. What neither coefficient supplies is a PREDICTION machine \u2014 a rule that turns an x into a defensible y. That is regression\u2019s brief, and lesson 4.4 builds it: the least-squares line, its two forms, and the honest reading of both.' },
    { kind: 'heading', text: 'The Pipeline\u2019s Failure Modes' },
    { kind: 'para', text: 'The rank-difference census is mechanically simple, and precisely for that reason its errors are stereotyped \u2014 five of them account for nearly every lost mark. Error one: INCONSISTENT RANKING DIRECTIONS \u2014 ranking judge A ascending and judge B descending produces a reversal that is pure artefact; rank both columns in the SAME direction, and say which in the working. Error two: FORGETTING THE AVERAGE on ties \u2014 handing out 3 and 4 arbitrarily invents an ordering the data does not contain. Error three: RENUMBERING after a tie \u2014 contestant 5 keeps rank 5 after a 3\u20134 tie; shifting them to rank 4 breaks the rank total and every formula downstream.' },
    { kind: 'para', text: 'Error four: SIGN CONFUSION in d \u2014 the differences\u2019 signs are real information (which judge ranked higher), but only d\u00b2 enters the formula; a sign slip that flips d changes nothing, while a slip that changes d\u2019s SIZE changes everything. Error five: THE WRONG DENOMINATOR \u2014 n\u00b2 or n(n\u22121) or 6n instead of n(n\u00b2\u22121); the quick self-check is the identity\u2019s own values, 504 at n = 8 and 990 at n = 10, and the bound check that rs must land in [\u22121, +1]. A census whose rs escapes the segment has an arithmetic wound, not a discovery.' },
    { kind: 'callout', tone: 'warn', title: 'The five-point self-audit', text: 'Before quoting any rs: (1) both columns ranked in the same direction? (2) ties averaged? (3) later ranks NOT renumbered? (4) \u2211d\u00b2 re-added once? (5) denominator n(n\u00b2\u22121) with the bound [\u22121, +1] respected? Five checks, ten seconds, and the stereotyped errors are all caught at the table where they were made.' },
    { kind: 'para', text: 'One deeper choice deserves its own paragraph, because it is the rank method\u2019s deliberate second life inside MEASUREMENT data: ranking a clean numeric census on purpose. When a measurement census\u2019s scatter is contaminated by one suspicious dot \u2014 the leverage biography of lesson 4.1 \u2014 the rank view simply dissolves the problem: the far dot becomes rank n, its leverage evaporates, and rs reports the order-agreement of the surviving pattern. The with-and-without audit of lesson 4.1 (report the read with and without the suspect dot) gains a rank cousin: report r AND rs together, and the gap between them is itself diagnostic \u2014 a large gap with matching signs shouts \u201coutlier or bend\u201d, while close values on well-behaved data say the linear read is safe. The pair of coefficients is a two-instrument audit that neither achieves alone.' },
    { kind: 'para', text: 'And a final calibration on the family: Spearman\u2019s rs is the oldest and most-taught of the rank correlations, but not the only one \u2014 Kendall\u2019s tau (built on concordant-versus-discordant pair counts rather than rank differences) is its modern sibling, preferred in some fields for its cleaner interpretation and gentler small-sample behavior. This book teaches rs because the exam canon prices it and because its identity with Pearson-on-ranks keeps it inside this chapter\u2019s one algebra; the conceptual moral carries to every rank-based instrument: reduce to order when order is all you trust, and say so when you do.' },
    { kind: 'terms', items: [
      { term: 'rank'
, def: 'The position of a value in its column\u2019s order, 1 for the smallest; ties share the average of the ranks they span.' },
      { term: 'ordinal data', def: 'Data whose values carry order but not exact magnitude \u2014 ratings, placements, grades; the natural home of Spearman\u2019s coefficient.' },
      { term: 'rank difference', def: '$d_i = R_{x_i} - R_{y_i}$: how far the two orderings disagree on one pair; its square is the disagreement\u2019s price.' },
      { term: 'average rank', def: 'The tie treatment: tied values share the mean of the ranks they span, preserving the total $n(n+1)/2$.' },
      { term: 'tie correction', def: 'The textbook term $\\sum (t^3 - t)/12$ added to $6\\sum d^2$ in the numerator; an approximation to the exact Pearson-on-ranks treatment.' },
      { term: 'monotone transform', def: 'An order-preserving rewrite (cube, log, any rescaling); it leaves ranks \u2014 and rs \u2014 untouched while taxing Pearson.' },
      { term: 'rank variance', def: 'The identity $\\sum (R - \\bar{R})^2 = n(n^2-1)/12$ for untied ranks: the constant that turns the shortcut into Pearson-on-the-ranks.' },
      { term: 'concordance', def: 'Agreement of two orderings; rs prices it from +1 (perfect concordance) through 0 (no relation of orders) to \u22121 (perfect reversal).' },
    ] },
    { kind: 'para', text: 'One boundary note completes the instrument\u2019s passport: rs measures the agreement of orderings, so its zero is a subtler thing than Pearson\u2019s. A census whose ranks disagree randomly lands near zero \u2014 but so does a census whose disagreement sum happens to hit the mid-budget $n(n^2-1)/6$, whatever its pattern. Near-zero rs certifies the ABSENCE of monotone agreement, not the absence of any structure (a U-shaped rank pattern can read near zero too). The scatter, once again, is the antidote: draw the rank scatter before interpreting the middle of the segment, exactly as lesson 4.1 disciplined the raw one.' },
    { kind: 'callout', tone: 'historical', title: 'Where the coefficient came from', text: 'Charles Spearman introduced the rank method in his 1904 paper \u201cThe Proof and Measurement of Association between Two Things\u201d in The American Journal of Psychology \u2014 the same paper that carried his early factor-analysis work. Spearman\u2019s motive was exactly the robustness this lesson prices: psychological measurements of the era were noisy, outlier-laden and often ordinal, and a coefficient that consumed only order was the honest instrument. The rank-difference shortcut\u2019s equivalence to Pearson-on-ranks was formalised later, and modern practice (and this book) treats the identity as the definition, the formula as the untied case\u2019s compression. The coefficient\u2019s longevity is the argument\u2019s proof: a century of ordinal data has not found a better first read.' },
    { kind: 'para', text: 'The formula also reads backwards, and the backwards read is the exam\u2019s favourite design question. Given $\\sum d^2$, rs follows in one line \u2014 each unit of d\u00b2 costs 6/504 of the perfect score at n = 8. Given a TARGET rs, the required disagreement follows: for n = 8 and a target of 0.5, the budget is $\\sum d^2 = 42$ \u2014 a census that must disagree by 42 squared-rank units, which means several size-2 and size-3 disagreements scattered across the field rather than one catastrophic swap. And given a claimed rs, the consistency check is arithmetic: no rs may exceed +1, none may fall below \u22121, and the d\u00b2 that produced it must be an achievable integer sum. Three moves, one formula, no new machinery.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The rank-difference formula is among the most-set statistics topics in the Indian entrance canon: CUET\u2019s statistics section, UGC-NET\u2019s mathematical-sciences papers and the state CETs all set \u201ccompute rs for the following rankings\u201d items, usually with one deliberate tie to test the average-rank discipline. A-Level Statistics prices the same formula plus the \u201cwhen to use ranks\u201d judgement. The marks live in the table hygiene: rank both columns descending or ascending CONSISTENTLY, average the ties, subtract, square, sum, and only then quote the three-decimal answer with an interpretation sentence.' },

    { kind: 'para', text: 'The chapter\u2019s instruments now form a complete reading protocol for any bivariate census, and the protocol is worth stating as a habit. Draw the scatter first (lesson 4.1\u2019s discipline). Read direction and form with the eye. If the pairs are ordinal, or the scatter shows outliers or a monotone bend, run rs and let order speak. If the pairs are measurement data whose linear fit is the question, run r \u2014 and where both are read, quote them together and let the gap between them testify about outliers and bends. Only after the two reads agree on the story does lesson 4.4\u2019s prediction machinery earn its turn. The rank instrument did not replace the linear one; it gave the linear one a witness.' },
    { kind: 'para', text: 'A closing census of what the rank view cost and bought. Cost: the steepness information (a 1% and a 1000% co-increase rank identically), the exact residuals (no rs-based prediction line exists), and the raw-scale diagnostics (a systematic offset between examiners is invisible in ranks). Bought: invariance under units and monotone rewrites, immunity to outliers and leverage, validity on ordinal data where Pearson has no honest purchase, and a formula simple enough to check by hand in an exam hall. Every applied statistician carries both instruments and the judgement of when each speaks \u2014 which is, in the end, this chapter\u2019s real syllabus.' },
    /* ---------- exercises ---------- */
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Rank the marks [65, 81, 72, 90] in increasing order and state each value\u2019s rank.',
          solution: [
            'Sol. Increasing order: 65, 72, 81, 90.',
            'Now, the ranks: 65 takes 1, 72 takes 2, 81 takes 3, 90 takes 4.',
            'So, in the original list order: [65\u21921, 81\u21923, 72\u21922, 90\u21924].',
            'Hence ranking needs only the order \u2014 the marks\u2019 magnitudes beyond their order are discarded.',
          ],
          answer: '65\u21921, 72\u21922, 81\u21923, 90\u21924' },
        { q: 'Give two reasons to prefer rs over r on a dataset.',
          solution: [
            'Sol. Reason one: the data are ordinal \u2014 rankings or ratings where exact gaps are meaningless.',
            'Now, reason two: the data carry outliers or a visible monotone bend that would tax a Pearson read.',
            'So, in both cases rs consumes only the order, which the distortion cannot touch.',
            'Hence the choice is about the DATA\u2019s type and shape, not about taste.',
          ],
          answer: 'Ordinal data; outliers or monotone bends \u2014 order-only reads survive both' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute rs for judge A [1, 2, 3, 4, 5, 6, 7, 8] against judge B [2, 1, 4, 3, 5, 7, 6, 8].',
          solution: [
            'Sol. The differences: $d = [-1, 1, -1, 1, 0, -1, 1, 0]$.',
            'Now, $\\sum d^2 = 6$ and the denominator is $8 \\times 63 = 504$.',
            'So, $r_s = 1 - 36/504 = 0.929$ (3 dp).',
            'Hence near-perfect concordance \u2014 four swapped pairs against six agreements.',
            'Check the audit: the same census read by Pearson on the RAW ranks would be identical \u2014 the data ARE ranks.',
          ],
          answer: 'rs = 0.929',
          figures: [{ svg: statCSol2(), caption: 'The transposition bars: three adjacent swaps each cost one d\u00b2 = 1. The reversal census\u2019s cost rises to \u2211d\u00b2 = 70, driving rs to \u22121.' }] },
        { q: 'Judge A ranks six finalists [1..6]; judge B reverses them exactly: [6, 5, 4, 3, 2, 1]. Compute rs.',
          solution: [
            'Sol. The differences: $d = [-5, -3, -1, 1, 3, 5]$.',
            'Now, $\\sum d^2 = 25 + 9 + 1 + 1 + 9 + 25 = 70$; the denominator is $6 \\times 35 = 210$.',
            'So, $r_s = 1 - 420/210 = 1 - 2 = -1$.',
            'Hence perfect reversal \u2014 the bound\u2019s negative equality, reached by ranks as lesson 4.2 reached it by lines.',
          ],
          answer: 'rs = \u22121 (perfect reversal; \u2211d\u00b2 = 70 of a possible 70)' },
        { q: 'Judge A ranks six entries [1..6]; judge B issues [2, 1, 4, 3, 6, 5]. Compute rs.',
          solution: [
            'Sol. The differences: $d = [-1, 1, -1, 1, -1, 1]$ \u2014 three adjacent transpositions.',
            'Now, $\\sum d^2 = 6$; the denominator is 210.',
            'So, $r_s = 1 - 36/210 = 0.829$ (3 dp).',
            'Hence three small disagreements already cost 0.171 of the perfect score \u2014 the penalty scales as d\u00b2.',
          ],
          answer: 'rs = 0.829' },
      ] },
      { level: 'L3', questions: [
        { q: 'Two examiners mark ten scripts: A = [72, 65, 81, 70, 90, 58, 77, 84, 69, 75], B = [68, 70, 79, 71, 85, 62, 80, 81, 66, 73]. Compute rs.',
          solution: [
            'Sol. Rank both columns (no ties in either): A\u2019s ranks are [5, 2, 8, 3, 10, 1, 6, 9, 4, 7]; B\u2019s are [4, 5, 7, 6, 10, 1, 8, 9, 2, 3].',
            'Now, the differences and their squares sum to $\\sum d^2 = 12$.',
            'So, the denominator for n = 10 is $10 \\times 99 = 990$, and $r_s = 1 - 72/990 = 0.927$ (3 dp).',
            'Hence the examiners agree strongly \u2014 and the rank view needed no assumption about the marks\u2019 scale.',
            'Now, the tie check: neither list contains repeated marks, so no average ranks and no correction \u2014 the shortcut is exact here.',
          ],
          answer: '\u2211d\u00b2 = 12; rs = 1 \u2212 72/990 = 0.927',
          figures: [{ svg: statCSol1(), caption: 'The examiners\u2019 rank table (first five rows drawn): rank both mark lists, subtract, square, sum. The full census\u2019s \u2211d\u00b2 = 12 against the denominator 990.' }] },
        { q: 'The cube census: x = [1..8], y = x\u00b3. Compute both coefficients and explain the gap.',
          solution: [
            'Sol. Pearson on the raw values reads $r = 0.932$: the cubic tail\u2019s bend taxes the linear read.',
            'Now, Spearman on the ranks: cubing is monotone, so y\u2019s ranks are exactly [1..8] and $\\sum d^2 = 0$, giving $r_s = 1$.',
            'So, the 0.068 gap is entirely the BEND \u2014 there are no outliers, only curvature.',
            'Hence the pair of numbers answers two questions: the columns do not fit a line perfectly (r), but their orders agree perfectly (rs).',
          ],
          answer: 'r = 0.932, rs = 1 \u2014 the gap is the monotone bend, priced' },
        { q: 'Prove that $\\sum d^2 = 0$ if and only if the two rankings agree perfectly.',
          solution: [
            'Sol. Each $d_i^2 \\ge 0$, so the sum is zero exactly when every $d_i = 0$.',
            'Now, $d_i = 0$ for all i means $R_{x_i} = R_{y_i}$ for every pair \u2014 identical orderings.',
            'So, $\\sum d^2 = 0 \\Rightarrow r_s = 1 - 0 = +1$, the concordance bound.',
            'Hence the formula\u2019s +1 is earned only by unanimous agreement \u2014 no partial credit exists at the top.',
          ],
          answer: 'Zero sum of squares \u21d4 every d = 0 \u21d4 identical rankings \u21d4 rs = +1' },
      ] },
      { level: 'L4', questions: [
        { q: 'Judge A [1..8]; judge B ties contestants 3 and 4: [2, 1, 3, 3, 5, 6, 7, 8]. Treat the tie EXACTLY.',
          solution: [
            'Sol. Average ranks for B: the tie spans ranks 3\u20134, so both take 3.5 \u2014 B ranks [2, 1, 3.5, 3.5, 5, 6, 7, 8].',
            'Now, $\\sum d^2 = 1 + 1 + 0.25 + 0.25 = 2.5$.',
            'So, the EXACT read: Pearson\u2019s r on the two average-rank columns \u2014 $r_s = 0.970$ (3 dp).',
            'Hence the gold-standard answer for this census is 0.970, computed with no shortcut.',
          ],
          answer: 'Exact rs = 0.970 (Pearson on the average ranks; \u2211d\u00b2 = 2.5)' },
        { q: 'Apply the textbook correction formula to the same tied census and reconcile it with the exact read.',
          solution: [
            'Sol. The tie size $t = 2$ contributes $(t^3 - t)/12 = 6/12 = 0.5$.',
            'Now, the corrected numerator: $6 \\times 2.5 + 0.5 = 15.5$; the denominator stays 504.',
            'So, $r_s = 1 - 15.5/504 = 0.969$ (3 dp) against the exact 0.970.',
            'Hence the correction is a good approximation here \u2014 one small tie bends the third decimal only \u2014 and the honest report names which treatment produced the quoted number.',
          ],
          answer: 'Corrected rs = 0.969 vs exact 0.970 \u2014 neighbours at the third decimal',
          figures: [{ svg: statCSol3(), caption: 'The three treatments for the size-2 tie: exact 0.970, textbook 0.969, naive 0.970. The spread of 0.002 is the tie\u2019s whole cost at this size.' }] },
        { q: 'Justify the average-rank convention by showing it preserves $\\sum \\text{ranks} = n(n+1)/2$.',
          solution: [
            'Sol. Without ties the ranks are $1 + 2 + \\cdots + n = n(n+1)/2$.',
            'Now, a tie spanning ranks k and k + 1 hands out $(k + k + 1)/2$ twice \u2014 the SAME total the two integers would have contributed.',
            'So, every tie re-distributes rank mass without creating or destroying it: the census total is invariant.',
            'Hence average ranks keep the rank system\u2019s books balanced \u2014 the property every later formula quietly relies on.',
          ],
          answer: 'A size-2 tie pays 3.5 + 3.5 = 7 = 3 + 4: rank mass is conserved' },
      ] },
      { level: 'L5', questions: [
        { q: 'Prove the rank-variance identity $\\sum (R - \\bar{R})^2 = n(n^2 - 1)/12$ for untied ranks, and evaluate it for n = 8.',
          solution: [
            'Sol. The ranks are $1, \\ldots, n$ with mean $(n+1)/2$.',
            'Now, $\\sum R^2 = n(n+1)(2n+1)/6$ (the sum of the first n squares) and $n\\bar{R}^2 = n(n+1)^2/4$.',
            'So, the deviation-squares sum is $\\frac{n(n+1)(2n+1)}{6} - \\frac{n(n+1)^2}{4} = \\frac{n(n+1)(8n+4-3n-3)}{12} = \\frac{n(n+1)(n-1)(2 \\cdot 2)}{12}$ after the common factor \u2014 equivalently $\\frac{n(n^2-1)}{12}$ by direct simplification.',
            'Check n = 8: $8 \\times 63/12 = 42$ \u2014 and indeed $1^2 + \\cdots + 8^2 = 204$ against $8 \\times 20.25 = 162$, difference 42.',
            'Hence the identity: the ranks\u2019 spread is a census constant, which is why the shortcut\u2019s denominator needs no data.',
          ],
          answer: '$\\sum (R - \\bar{R})^2 = n(n^2-1)/12$; for n = 8 it is 42' },
        { q: 'Argue the monotone-transform invariance of rs, and verify on the cube census.',
          solution: [
            'Sol. A monotone transform preserves order, so the transformed column\u2019s ranks are the original\u2019s ranks.',
            'Now, rs consumes ONLY the ranks \u2014 so rs(transform(x), y) = rs(x, y) exactly, for any strictly monotone transform.',
            'So, on the cube census: y = x\u00b3 reorders nothing, both rank-columns are [1..8], $\\sum d^2 = 0$, rs = 1.',
            'Hence the invariance is structural, not empirical \u2014 and it is precisely the robustness Pearson lacks (0.932 there).',
          ],
          answer: 'rs is invariant under any monotone transform; the cube census certifies it at rs = 1' },
      ] },
      { level: 'L6', questions: [
        { q: 'For n = 8 and a target rs = 0.5, find the required $\\sum d^2$, and comment on what such a census would look like.',
          solution: [
            'Sol. The formula read backwards: $0.5 = 1 - 6\\sum d^2/504$, so $6\\sum d^2 = 252$.',
            'Now, $\\sum d^2 = 42$ \u2014 the census must disagree by 42 squared-rank units.',
            'So, that is substantial: two full adjacent-swap costs are 2; 42 needs scattered disagreements of size 2\u20133 (each costing 4\u20139) across most contestants.',
            'Hence the backwards read converts a target agreement into a concrete disagreement budget \u2014 the exam\u2019s favourite design question.',
          ],
          answer: '$\\sum d^2 = 42$ \u2014 a census with several size-2/3 disagreements scattered across the field' },
        { q: 'The examiners read rs = 0.927 (n = 10, denominator 990); the judges read rs = 0.929 (n = 8, denominator 504). Explain why the denominators differ and what that does to interpretation.',
          solution: [
            'Sol. The denominator $n(n^2-1)$ grows fast: 504 at n = 8, 990 at n = 10 \u2014 the ranks\u2019 own spread $n(n^2-1)/12$ (42 vs 82.5) drives it.',
            'Now, a fixed disagreement sum costs LESS against a bigger denominator: the same $\\sum d^2 = 12$ would read rs = 0.857 at n = 8.',
            'So, the two coefficients are not directly comparable across different n without remembering the scale each was measured on.',
            'Check the honest comparison: both censuses agree strongly; the 0.002 difference is smaller than the treatment choice\u2019s own effect (the tie census moved 0.002).',
            'Hence interpretation reports rs WITH n \u2014 the coefficient is a ratio whose scale lives in the denominator.',
          ],
          answer: 'Denominators 504 vs 990 reflect the ranks\u2019 growth as n\u00b3; report rs with n and never cross-n compare naively' },
      ] },
    ] },

    /* ---------- quiz ---------- */
    { kind: 'quiz', title: 'Spearman\u2019s Rank Correlation', items: [
      { q: 'Spearman\u2019s rs with no ties equals 1 \u2212 6\u2211d\u00b2/[n(n\u00b2\u22121)]. The denominator for n = 8 is:',
        options: ['56', '64', '4032', '504', '448'],
        answer: 3,
        explain: 'n(n\u00b2\u22121) = 8 \u00d7 63 = 504. The 4032 option is 8\u00d7504 \u2014 a double-counting slip; the 56 option confuses the rank-variance identity\u2019s 42 with a near value.' },
      { q: 'Two judges rank six entries in exactly opposite orders. rs equals:',
        options: ['0', '+1', '\u22120.5', '\u22121', 'it depends on the marks'],
        answer: 3,
        explain: 'Perfect reversal maximises \u2211d\u00b2 (70 for n = 6), driving rs to \u22121 \u2014 the negative equality case. Zero is the no-relation read, +1 the perfect agreement.' },
      { q: 'Two values tie for ranks 3 and 4. The honest ranks assigned are:',
        options: ['3 and 4 arbitrarily', '3.5 and 3.5, later ranks unchanged', '3 and 3, later ranks shift up', '4 and 4', '3.5 and 4, a compromise'],
        answer: 1,
        explain: 'Average ranks preserve the total n(n+1)/2 \u2014 3.5 + 3.5 = 3 + 4 \u2014 and contestant 5 still takes rank 5. Arbitrary assignment invents an order that does not exist; renumbering destroys rank mass.' },
      { q: 'A census follows y = x\u00b3 exactly for x = 1..8. Pearson reads 0.932; Spearman reads:',
        options: ['exactly 1', '0.932', 'between 0.93 and 1', 'undefined', 'it approaches 0 as n grows'],
        answer: 0,
        explain: 'Cubing is monotone, so the ranks are untouched: \u2211d\u00b2 = 0 and rs = 1 exactly. The gap between the coefficients is the bend \u2014 visible to Pearson, invisible to order.' },
      { q: 'As n grows, the shortcut\u2019s denominator n(n\u00b2\u22121) grows like:',
        options: ['n', 'n\u00b2', 'it stays constant', 'n\u2074', 'n\u00b3'],
        answer: 4,
        explain: 'n(n\u00b2\u22121) \u2248 n\u00b3 \u2014 504 at n = 8, 990 at n = 10. The cubic growth means the same disagreement sum costs less against a bigger census, which is why rs is always reported WITH n.' },
    ] },
  ],
}

/**
 * Seat D — statistics ch.4 lesson 4.4 'Least Squares: the Two Regression
 * Lines' (EXAM-GAP LANE RUN 29, 2026-12-17; authored by the orchestrator
 * per the standing wall precedent). Every number below is pinned by
 * docs/research/stat-ch04-wip/pin_check_stat4.py (185/185 GREEN pre-prose).
 * STUDY-NEVER-REPRODUCE: everything here is OUR OWN.
 */

/* ---------------- palette (vivid, warm hues only) ---------------- */
const cD = {
  green: '#16a34a',
  ink: '#166534',
  lime: '#65a30d',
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

const statDTxt = (
  x: number, y: number, text: string, size = 12,
  color = cD.ink, anchor = 'start', weight = 'normal',
): string =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" font-family="Verdana, sans-serif">${text}</text>`

const statDLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cD.green, w = 1.6, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statDRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke = 'none', sw = 0,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`

const statDDot = (x: number, y: number, color = cD.orange, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const statDSvg = (w: number, h: number, label: string, body: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

/* body figure 1 — the residual anatomy on the REG census */
/* body figure 1 — the residual anatomy on the REG census */
const statDFig1 = (): string => {
  const RX = [1, 2, 3, 4, 5, 6, 7, 8]
  const RY = [11, 17, 16, 21, 23, 25, 28, 31]
  const X0 = 42, Y0 = 20, W = 300, H = 160
  const mapX = (v: number): number => X0 + ((v - 0.2) / 8.8) * W
  const mapY = (v: number): number => Y0 + H - ((v - 9) / 25) * H
  const fit = (v: number): number => 9.5 + (8 / 3) * v
  const parts: string[] = []
  parts.push(statDRect(X0, Y0, W, H, cD.white, cD.faint, 1.2))
  parts.push(statDLine(mapX(0.5), mapY(fit(0.5)), mapX(8.4), mapY(fit(8.4)), cD.green, 2.2))
  const k = 1
  parts.push(statDLine(mapX(RX[k]), mapY(RY[k]), mapX(RX[k]), mapY(fit(RX[k])), cD.amber, 2))
  parts.push(statDTxt(mapX(RX[k]) + 8, mapY(RY[k]) - 12, 'residual', 11, cD.amber, 'start', 'bold'))
  for (let i = 0; i < RX.length; i++) parts.push(statDDot(mapX(RX[i]), mapY(RY[i]), cD.orange, 4.2))
  for (let i = 0; i < RX.length; i++) if (i !== k) parts.push(statDDot(mapX(RX[i]), mapY(fit(RX[i])), cD.teal, 2.6))
  parts.push(statDTxt(X0 + W - 6, Y0 + H - 8, 'x', 11, cD.tealInk, 'end'))
  parts.push(statDTxt(X0 + 6, Y0 + 14, 'y', 11, cD.tealInk, 'start'))
  parts.push(statDTxt(190, 214, 'The least-squares line \u0177 = 9.5 + 2.667x, one residual drawn', 12.5, cD.ink, 'middle', 'bold'))
  parts.push(statDTxt(190, 232, 'least squares minimises their squared total', 11.5, cD.tealInk, 'middle'))
  return statDSvg(380, 246, 'The fitted line with one residual marked on the REG census', parts.join(''))
}

/* body figure 2 — the two regression lines through the mean point */
/* body figure 2 — the two regression lines through the mean point */
const statDFig2 = (): string => {
  const X0 = 42, Y0 = 20, W = 300, H = 160
  const mapX = (v: number): number => X0 + ((v - 0.2) / 8.8) * W
  const mapY = (v: number): number => Y0 + H - ((v - 9) / 25) * H
  const parts: string[] = []
  parts.push(statDRect(X0, Y0, W, H, cD.white, cD.faint, 1.2))
  parts.push(statDLine(mapX(0.5), mapY(9.5 + 1.333), mapX(8.4), mapY(9.5 + 22.4), cD.green, 2.2))
  parts.push(statDLine(mapX(0.5), mapY(2.75 * 0.5 + 9.125), mapX(8.4), mapY(2.75 * 8.4 + 9.125), cD.amber, 2.2, '6 4'))
  parts.push(statDDot(mapX(4.5), mapY(21.5), cD.red, 5))
  parts.push(statDTxt(mapX(4.5) - 8, mapY(21.5) - 8, '(4.5, 21.5)', 11.5, cD.red, 'end', 'bold'))
  parts.push(statDTxt(mapX(7.8), mapY(9.5 + 20.8) + 16, 'y-on-x: slope 2.667', 11.5, cD.green, 'end', 'bold'))
  parts.push(statDTxt(mapX(1.0), mapY(2.75 * 1.0 + 9.125) - 8, 'x-on-y: slope 2.75', 11.5, cD.amber, 'start', 'bold'))
  parts.push(statDTxt(X0 + W - 6, Y0 + H - 8, 'x', 11, cD.tealInk, 'end'))
  parts.push(statDTxt(X0 + 6, Y0 + 14, 'y', 11, cD.tealInk, 'start'))
  parts.push(statDTxt(190, 214, 'Both lines pass through the mean point (4.5, 21.5)', 12.5, cD.ink, 'middle', 'bold'))
  parts.push(statDTxt(190, 232, 'they coincide only at |r| = 1 \u2014 here 0.57\u00b0 apart', 11.5, cD.tealInk, 'middle'))
  return statDSvg(380, 246, 'The two regression lines through the mean point with their angle', parts.join(''))
}

/* body figure 3 — the SS decomposition bar */
/* body figure 3 — the SS decomposition bar */
const statDFig3 = (): string => {
  const parts: string[] = []
  const x0 = 40, y0 = 60, W = 300, H = 44
  const regFrac = 298.667 / 308
  parts.push(statDRect(x0, y0, W, H, cD.panel2, cD.sep, 1))
  parts.push(statDRect(x0, y0, W * regFrac, H, cD.green))
  parts.push(statDTxt(x0 + W * regFrac / 2, y0 + 26, 'SS_reg = 298.667', 12.5, cD.white, 'middle', 'bold'))
  parts.push(statDTxt(x0 + W, y0 + H + 22, 'SS_res = 9.333', 12, cD.ink, 'end', 'bold'))
  parts.push(statDLine(x0, y0 + H + 8, x0 + W, y0 + H + 8, cD.ink, 1.6))
  parts.push(statDTxt(x0, y0 + H + 22, 'SS_tot = 308', 12, cD.ink, 'start', 'bold'))
  parts.push(statDTxt(190, 26, 'The variance budget: explained + unexplained = total', 13, cD.ink, 'middle', 'bold'))
  parts.push(statDTxt(190, 158, 'r\u00b2 = 298.667/308 = 0.970 \u2014 the explained fraction of the bar', 12.5, cD.tealInk, 'middle', 'bold'))
  return statDSvg(380, 172, 'The sum-of-squares decomposition bar for the REG census', parts.join(''))
}

/* body figure 4 — the toward-the-mean funnel */
/* body figure 4 — the toward-the-mean funnel */
const statDFig4 = (): string => {
  const GX = [60, 62, 64, 66, 68, 70, 72, 74]
  const GY = [63, 65, 66, 66, 69, 68, 72, 70]
  const X0 = 46, Y0 = 24, W = 288, H = 146
  const mapX = (v: number): number => X0 + ((v - 58.5) / 17) * W
  const mapY = (v: number): number => Y0 + H - ((v - 62) / 11) * H
  const fit = (v: number): number => 30.286 + 0.554 * v
  const parts: string[] = []
  parts.push(statDRect(X0, Y0, W, H, cD.white, cD.faint, 1.2))
  parts.push(statDLine(mapX(59.5), mapY(fit(59.5)), mapX(75), mapY(fit(75)), cD.green, 2.2))
  for (let i = 0; i < GX.length; i++) parts.push(statDDot(mapX(GX[i]), mapY(GY[i]), cD.orange, 4.2))
  parts.push(statDLine(mapX(74), mapY(74), mapX(74), mapY(fit(74)), cD.red, 2))
  parts.push(statDLine(mapX(74), mapY(fit(74)), mapX(74), mapY(67.375), cD.amber, 2, '4 3'))
  parts.push(statDTxt(mapX(74) - 8, mapY(73) - 6, 'parent gap 7.000', 11, cD.red, 'end', 'bold'))
  parts.push(statDTxt(mapX(74) - 8, mapY(70) + 16, 'child gap 3.875', 11, cD.amber, 'end', 'bold'))
  parts.push(statDTxt(X0 + W - 6, Y0 + H - 8, 'parent x', 11, cD.tealInk, 'end'))
  parts.push(statDTxt(X0 + 6, Y0 + 14, 'child y', 11, cD.tealInk, 'start'))
  parts.push(statDTxt(190, 202, 'The prediction \u0177(74) = 71.25 sits nearer the children\u2019s mean', 12.5, cD.ink, 'middle', 'bold'))
  parts.push(statDTxt(190, 220, 'slope 0.554 \u2014 regression toward the mean, priced', 11.5, cD.tealInk, 'middle'))
  return statDSvg(380, 234, 'The toward-the-mean census with the two mean gaps drawn', parts.join(''))
}

/* solution figures */
const statDSol1 = (): string => {
  const rows: [string, string, string, string, string][] = [
    ['x', 'y', 'xy', 'x\u00b2', 'y\u00b2'],
    ['3', '10', '30', '9', '100'],
    ['6', '17', '102', '36', '289'],
    ['9', '26', '234', '81', '676'],
    ['12', '30', '360', '144', '900'],
    ['15', '38', '570', '225', '1444'],
  ]
  const parts: string[] = []
  const ox = 62, oy = 18, rw = 52, rh = 19
  for (let i = 0; i < rows.length; i++) {
    for (let j = 0; j < 5; j++) {
      parts.push(statDRect(ox + j * rw, oy + i * rh, rw, rh, i === 0 ? cD.panel : cD.white, cD.sep, 1))
      parts.push(statDTxt(ox + j * rw + rw / 2, oy + i * rh + 13.5, rows[i][j], 11, i === 0 ? cD.ink : cD.tealInk, 'middle', i === 0 ? 'bold' : 'normal'))
    }
  }
  parts.push(statDTxt(190, 146, 'K census sums: \u2211x = 45, \u2211y = 121, \u2211xy = 1296, \u2211x\u00b2 = 495', 11.5, cD.ink, 'middle', 'bold'))
  parts.push(statDTxt(190, 164, 'normal equations \u2192 b = 2.3, a = 3.5: \u0177 = 3.5 + 2.3x', 12.5, cD.tealInk, 'middle', 'bold'))
  return statDSvg(380, 178, 'The K census sums feeding the normal equations', parts.join(''))
}

const statDSol2 = (): string => {
  const X0 = 40, Y0 = 22, W = 290, H = 138
  const mapX = (v: number): number => X0 + ((v - 0.5) / 10) * W
  const mapY = (v: number): number => Y0 + H - ((v - 10) / 28) * H
  const fit = (v: number): number => 9.5 + (8 / 3) * v
  const parts: string[] = []
  parts.push(statDRect(X0, Y0, W, H, cD.white, cD.faint, 1.2))
  parts.push(statDLine(X0, Y0 + H, X0 + W + 5, Y0 + H, cD.ink, 1.8))
  parts.push(statDLine(X0, Y0 + H + 5, X0, Y0 - 5, cD.ink, 1.8))
  parts.push(statDLine(mapX(0.8), mapY(fit(0.8)), mapX(10), mapY(fit(10)), cD.green, 2.2))
  for (const [v, lab, dx, dy] of [[2, '14.83', 10, 4], [4.5, '21.5', 8, -6], [10, '36.17', -6, -14]] as [number, string, number, number][]) {
    parts.push(statDDot(mapX(v), mapY(fit(v)), cD.red, 4.4))
    parts.push(statDTxt(mapX(v) + dx, mapY(fit(v)) + dy, lab, 11, cD.red, 'start', 'bold'))
  }
  parts.push(statDLine(mapX(8), Y0 + H, mapX(8), Y0 + H - 12, cD.teal, 1.4, '3 3'))
  parts.push(statDTxt(mapX(8), Y0 + H + 15, 'data ends here', 10.5, cD.teal, 'middle'))
  parts.push(statDTxt(190, 196, 'y-hat(2) = 14.83 interpolates; y-hat(10) = 36.17 extrapolates', 11.5, cD.ink, 'middle', 'bold'))
  parts.push(statDTxt(190, 213, 'past the data\u2019s edge \u2014 marked, not promised', 11, cD.tealInk, 'middle'))
  return statDSvg(380, 226, 'The fitted line with the two predictions and the data\u2019s edge marked', parts.join(''))
}

const statDSol3 = (): string => {
  const parts: string[] = []
  const X0 = 50, Y0 = 28, W = 280, H = 118
  const mapX = (v: number): number => X0 + ((v - 0.3) / 8.6) * W
  const mapY = (v: number): number => Y0 + H - ((v - 9) / 25) * H
  parts.push(statDRect(X0, Y0, W, H, cD.white, cD.faint, 1.2))
  parts.push(statDLine(mapX(0.6), mapY(9.5 + 1.6), mapX(8.2), mapY(9.5 + 21.9), cD.green, 2.2))
  parts.push(statDLine(mapX(0.6), mapY(2.75 * 0.6 + 9.125), mapX(8.2), mapY(2.75 * 8.2 + 9.125), cD.amber, 2.2, '5 4'))
  parts.push(statDDot(mapX(4.5), mapY(21.5), cD.red, 4.6))
  const ax = mapX(6.4), ay = mapY(9.5 + 2.667 * 6.4)
  parts.push(statDLine(mapX(6.4), mapY(2.75 * 6.4 + 9.125), mapX(6.4), ay, cD.red, 1.6))
  parts.push(statDTxt(ax + 8, (ay + mapY(2.75 * 6.4 + 9.125)) / 2 + 4, '\u03b8', 12, cD.red, 'start', 'bold'))
  parts.push(statDTxt(190, 182, 'the two slopes 2.667 and 2.75 differ by a whisker', 11.5, cD.ink, 'middle', 'bold'))
  parts.push(statDTxt(190, 199, 'tan \u03b8 = 0.0833/8.3333 = 0.0100; \u03b8 = 0.57\u00b0 at r = 0.985', 11.5, cD.tealInk, 'middle'))
  return statDSvg(380, 214, 'The angle between the two regression lines on the REG census', parts.join(''))
}

export const lessonStatD: Lesson = {
  id: 'stat-least-squares-the-two-regression-lines',
  number: '4.4',
  title: 'Least Squares: the Two Regression Lines',
  prerequisites: [
    'stat-pearsons-r-derived-and-bounded',
    'stat-spearmans-rank-correlation',
    'stat-the-coefficient-of-variation',
  ],
  concepts: [
    'least squares',
    'normal equations',
    'fitted line',
    'regression coefficient',
    'explained variance',
    'sum-of-squares decomposition',
    'regression to the mean',
    'extrapolation',
  ],
  objectives: [
    'Derive the least-squares line from the two normal equations and fit it on the REG census (b = 2.667, a = 9.500).',
    'Re-read the fit as a projection: SS_tot = SS_reg + SS_res with SS_reg/SS_tot = r\u00b2, priced at 298.667 + 9.333 = 308.',
    'Fit the second line (x-on-y: 0.3636, \u22123.3182) and prove both pass through (x\u0304, \u0233), coinciding only at |r| = 1.',
    'Price the angle between the lines (tan \u03b8 = 0.0100 on REG) and the product law b_yx \u00b7 b_xy = r\u00b2.',
    'Predict honestly: interpolate inside the x-range, refuse to extrapolate blindly, and name regression toward the mean on the family census.',
  ],
  sources: ['galton-1886', 'anscombe-1973'],
  blocks: [
    /* ---------- opening ---------- */
    { kind: 'heading', text: 'From Agreement to Prediction' },
    { kind: 'para', text: 'Correlation measures; regression predicts. The distinction is the chapter\u2019s hinge, and it deserves its own sentence before any calculus: a correlation of 0.985 says two columns climb together tightly, but it hands you no rule for turning a NEW x into a defensible y. Prediction is a different deliverable \u2014 a line, an equation, a machine \u2014 and the question that defines it is not \u201chow tightly do the columns agree?\u201d but \u201cif I know only x, what y should I expect?\u201d The instrument that answers is the **fitted line**, and the craft that earns it is **least squares**: choose the line that makes the data\u2019s squared disagreement with it as small as arithmetic allows. This lesson derives that line twice \u2014 once by calculus, once by projection \u2014 fits its second form, and closes with the honesty rules that keep prediction from overreaching.' },
    { kind: 'table', head: ['x', 'y'], rows: [
      ['1', '11'], ['2', '17'], ['3', '16'], ['4', '21'],
      ['5', '23'], ['6', '25'], ['7', '28'], ['8', '31'],
    ] },
    { kind: 'para', text: 'The working census: eight pairs, x from 1 to 8, y wobbling upward around a trend. Its pinned registers: means (4.500, 21.500), spreads $s_x = 2.449$ and $s_y = 6.633$, sums of squares $S_{xx} = 42$, $S_{yy} = 308$, $S_{xy} = 112$, correlation r = 0.985. Everything this lesson computes about it \u2014 the line, the decomposition, the second line, the angle \u2014 is verified by the chapter\u2019s pin engine before a word of prose existed. Watch how much structure the five pinned numbers already contain: the whole lesson is the arithmetic of 42, 308 and 112 wearing different hats.' },

    /* ---------- least squares derived ---------- */
    { kind: 'heading', text: 'Least Squares, Derived' },
    { kind: 'para', text: 'The brief: among all lines $y = a + bx$, find the one whose total squared vertical miss is smallest. Write the miss for pair i as $y_i - a - b x_i$ \u2014 the residual, the vertical gap between the observed dot and the line. The criterion function is $Q(a, b) = \\sum (y_i - a - b x_i)^2$, a function of the two unknowns a and b with the data fixed. Minimising a smooth function of two variables is Differential Calculus\u2019s own ground: take both partial derivatives, set them to zero, and solve. The two equations that result are called the **normal equations**, and their solution is the fitted line \u2014 unique, explicit, and computable from five sums.' },
    { kind: 'derivation', title: 'The normal equations and their solution', statement: 'Minimise $Q(a, b) = \\sum (y_i - a - b x_i)^2$ over a and b.', steps: [
      { label: 'Differentiate in a', explanation: '$\\partial Q/\\partial a = -2\\sum (y_i - a - b x_i) = 0$ \u2014 the residuals must sum to zero, so $\\bar{y} = a + b\\,\\bar{x}$: the line passes through the mean point.' },
      { label: 'Differentiate in b', explanation: 'Now, $\\partial Q/\\partial b = -2\\sum x_i (y_i - a - b x_i) = 0$ \u2014 the x-weighted residuals must sum to zero too.' },
      { label: 'Solve the pair', explanation: 'Substituting $a = \\bar{y} - b\\bar{x}$ into the second equation and simplifying gives $b = S_{xy}/S_{xx} = \\text{cov}(x,y)/\\text{var}(x)$, and then $a = \\bar{y} - b\\bar{x}$.' },
      { label: 'Confirm the minimum', explanation: 'So, the critical point is the minimum (Q is a upward-opening quadratic in a and b), and the slope\u2019s alternative form $b = r\\, s_y/s_x$ ties the fit directly to lesson 4.2\u2019s correlation.' },
    ], result: 'The least-squares line: $b = S_{xy}/S_{xx} = r\\,s_y/s_x$ and $a = \\bar{y} - b\\bar{x}$ \u2014 both normal equations solved by the pinned sums.' },
    { kind: 'example', title: 'Fit the REG census and price two predictions', steps: [
      'Sol. The slope: $b = S_{xy}/S_{xx} = 112/42 = 8/3 = 2.667$ (3 dp).',
      'Now, the intercept: $a = \\bar{y} - b\\bar{x} = 21.5 - (8/3) \\times 4.5 = 21.5 - 12 = 9.5$.',
      'So, the fitted line: $\\hat{y} = 9.5 + 2.667\\,x$.',
      'Check the mean point: at $x = 4.5$ the line prints $9.5 + 12 = 21.5 = \\bar{y}$ \u2014 the first normal equation\u2019s promise, kept.',
      'Hence predictions: $\\hat{y}(2) = 9.5 + 16/3 = 14.833$ and $\\hat{y}(10) = 9.5 + 80/3 = 36.167$ \u2014 one inside the data\u2019s x-range, one far outside it.',
    ], answer: '\u0177 = 9.5 + 2.667x; \u0177(2) = 14.833; \u0177(10) = 36.167' },
    { kind: 'para', text: 'The hand recipe deserves its own ledger, because exams price it and the audit habit makes it safe. Collect FIVE sums over the census \u2014 $\\sum x$, $\\sum y$, $\\sum xy$, $\\sum x^2$, $\\sum y^2$ \u2014 and everything else is arithmetic on them. On the census the five read: $\\sum x = 36$, $\\sum y = 172$, $\\sum xy = 869$, $\\sum x^2 = 204$, $\\sum y^2 = 3914$. From them: $S_{xx} = 204 - 36^2/8 = 42$ and $S_{xy} = 869 - 36 \\times 172/8 = 112$ \u2014 the pinned registers, reproduced without ever computing a deviation by hand. The recipe\u2019s discipline is column hygiene: tabulate, re-add each column once, and only then subtract; the raw sums are large and their differences (42 against 204, 112 against 869) are exactly where one mistyped entry hides.' },
    { kind: 'callout', tone: 'insight', title: 'The five-sum recipe, generalised', text: 'The same five sums price EVERY instrument of this chapter: covariance $= (\\sum xy - \\sum x \\sum y/n)/(n-1)$, the correlation via its computational formula (lesson 4.2), both regression slopes ($b_{yx} = S_{xy}/S_{xx}$, $b_{xy} = S_{xy}/S_{yy}$), and the whole SS decomposition. One pass over the data, five honest totals, and the entire bivariate toolkit follows \u2014 which is why exam papers hand you exactly these sums and ask for everything at once.' },
    { kind: 'figure', svg: statDFig1(), caption: 'The fitted line on the REG census with one residual drawn. Least squares chose the line that minimises the sum of squares of ALL eight amber-style gaps \u2014 not the count of misses, not the biggest miss, but the squared total. The teal dots mark the line\u2019s own values at each x.' },
    { kind: 'callout', tone: 'definition', title: 'Regression coefficients', text: 'In the fitted line $\\hat{y} = a + b\\,x$, the slope $b = S_{xy}/S_{xx}$ is the **regression coefficient of y on x** (written $b_{yx}$): the predicted change in y per unit change in x. The intercept $a = \\bar{y} - b_{yx}\\bar{x}$ positions the line. Every least-squares line passes through $(\\bar{x}, \\bar{y})$ \u2014 the residuals sum to zero above and below the line in exact balance.' },

    /* ---------- projection ---------- */
    { kind: 'heading', text: 'The Projection Reading' },
    { kind: 'para', text: 'The calculus derivation is one costume; the same line wears a deeper one that Linear Algebra lends. Think of the observed y-values as a vector in n-dimensional space, and think of the candidate lines as choosing a vector of predicted values of the form $a\\cdot \\mathbf{1} + b\\cdot \\mathbf{x}$ \u2014 a combination of the all-ones vector and the x-vector. The set of all such combinations is a two-dimensional plane inside the n-dimensional space, and the least-squares fit is exactly the PROJECTION of the y-vector onto that plane: the closest point the plane offers. The residuals $y - \\hat{y}$ are then perpendicular to the plane \u2014 which is precisely what the two normal equations say, in geometry\u2019s language: the residuals have zero dot product with both 1 and x.' },
    { kind: 'para', text: 'The projection view pays its rent immediately, in the variance budget. The total spread of the data about $\\bar{y}$ \u2014 the sum $SS_{tot} = \\sum (y_i - \\bar{y})^2$ \u2014 splits EXACTLY into two pieces: the explained part $SS_{reg} = \\sum (\\hat{y}_i - \\bar{y})^2 = b\\,S_{xy}$ (the spread of the line\u2019s own predictions) and the unexplained part $SS_{res} = \\sum (y_i - \\hat{y}_i)^2$ (the residuals). Perpendicularity is what makes the split exact \u2014 no cross-term survives. And the ratio is the payoff: $SS_{reg}/SS_{tot} = r^2$, so the correlation\u2019s square IS the explained fraction, the very reading lesson 4.2 introduced and this lesson now proves.' },
    { kind: 'derivation', title: 'The decomposition on the REG census', statement: 'Verify $SS_{tot} = SS_{reg} + SS_{res}$ and $SS_{reg}/SS_{tot} = r^2$ for the REG census.', steps: [
      { label: 'The total', explanation: '$SS_{tot} = S_{yy} = 308$ \u2014 the pinned spread of y about its mean.' },
      { label: 'The explained piece', explanation: 'Now, $SS_{reg} = b\\,S_{xy} = (8/3) \\times 112 = 298.667$ (3 dp) \u2014 the line\u2019s own predictions\u2019 spread.' },
      { label: 'The residual piece', explanation: 'So, $SS_{res} = 308 - 298.667 = 9.333$ \u2014 the eight residuals\u2019 squared total, small because the fit is tight.' },
      { label: 'The ratio', explanation: 'Hence $SS_{reg}/SS_{tot} = 298.667/308 = 0.970 = r^2$ (3 dp): 97.0% of the variance is accounted for by the straight-line rule, 3.0% left in the residuals.' },
    ], result: '$308 = 298.667 + 9.333$ exactly, with $SS_{reg}/SS_{tot} = r^2 = 0.970$ \u2014 the projection\u2019s budget, audited.' },
    { kind: 'figure', svg: statDFig3(), caption: 'The variance budget as one bar. The green block is what the straight-line rule explains (298.667 of 308); the thin remainder is what the residuals keep (9.333). The bar\u2019s split fraction is r\u00b2 \u2014 the correlation\u2019s square, now with a mechanical meaning.' },
    { kind: 'para', text: 'The projection reading also explains WHY the decomposition is exact rather than approximate. In the n-dimensional geometry, $SS_{tot}$ is the squared length of the centred y-vector; $SS_{reg}$ the squared length of its projection onto the plane; $SS_{res}$ the squared length of the perpendicular remainder. The Pythagorean theorem \u2014 the hypotenuse\u2019s square equals the two legs\u2019 squares \u2014 is the whole content: 308\u2019s square-root splits into the two perpendicular components whose squares are 298.667 and 9.333. Statistics borrowed one of geometry\u2019s oldest theorems and made it the accounting system of prediction; no approximation was ever involved.' },
    { kind: 'para', text: 'The projection language also settles a question the calculus leaves open: WHY those two normal equations and not others? Because perpendicularity is the geometric condition for closeness \u2014 the projection is the closest plane-point to the data vector precisely when the connecting segment stands at right angles to the plane. In algebra, standing at right angles to the plane means zero dot product with BOTH of its spanning directions: the all-ones vector (giving $\\sum(y - \\hat{y}) = 0$) and the x-vector (giving $\\sum x(y - \\hat{y}) = 0$). These ARE the normal equations. The calculus found them by differentiating; the geometry finds them by asking what \u201cclosest\u201d means; the two derivations meet at the same two equations, which is the strongest kind of confirmation a definition can earn.' },
    { kind: 'para', text: 'The projection view also prices what the fit CANNOT do. The plane is two-dimensional \u2014 spanned by 1 and x \u2014 so the projection can only move the data vector within that plane\u2019s reach: no straight-line rule, however fitted, can explain variance in a direction the plane does not contain. The 3.0% residual on the census is not the fit\u2019s failure but the plane\u2019s boundary \u2014 structure that lives outside span{1, x} (curvature, interaction, a third variable) simply cannot be projected onto it. This is the precise sense in which \u201cthe best straight line\u201d is a bounded promise: best IN the plane, silent beyond it.' },
    { kind: 'callout', tone: 'theorem', title: 'r\u00b2 as the explained fraction', text: 'For any least-squares fit, $SS_{tot} = SS_{reg} + SS_{res}$ exactly (the Pythagorean split along the perpendicular projection), and Therefore, $r^2 = SS_{reg}/SS_{tot}$: the squared correlation is the fraction of the response\u2019s variance that the best straight line accounts for. On the census: r\u00b2 = 0.970 explains 97.0%; on the hours-and-marks census (lesson 4.2): r\u00b2 = 0.883 explains 88.3%.' },

    /* ---------- two lines ---------- */
    { kind: 'heading', text: 'The Two Regression Lines' },
    { kind: 'para', text: 'Nothing in the derivation forced x to play the explanatory role, and if the census\u2019s question were reversed \u2014 predict x from y \u2014 the same machinery would fit a SECOND line with the roles swapped. The x-on-y regression coefficient is $b_{xy} = S_{xy}/S_{yy}$ (the change in x per unit of y), with intercept $a_{xy} = \\bar{x} - b_{xy}\\bar{y}$. On the census: $b_{xy} = 112/308 = 4/11 = 0.3636$ and $a_{xy} = 4.5 - (4/11) \\times 21.5 = -3.3182$. The two lines are NOT the same line read forwards and backwards \u2014 they differ whenever the fit is imperfect, because each minimises ITS OWN direction\u2019s squared misses: the y-on-x line\u2019s residuals are vertical, the x-on-y line\u2019s are horizontal, and no single line minimises both.' },
    { kind: 'para', text: 'Three laws bind the pair, and all three are pinned on the census. FIRST: both lines pass through the mean point $(\\bar{x}, \\bar{y}) = (4.5, 21.5)$ \u2014 each derivation\u2019s first normal equation guarantees it. SECOND: the slope product equals $r^2$: $b_{yx} \\cdot b_{xy} = (S_{xy}^2)/(S_{xx} S_{yy}) = r^2$, which on the census is $(8/3)(4/11) = 32/33 = 0.9697$ \u2014 and since $r^2 \\le 1$, the product never exceeds 1, with equality exactly at perfect correlation. THIRD: the lines COINCIDE exactly when $|r| = 1$ (the product 1 forces the same line through the mean point) and their angle widens as r weakens \u2014 the angle is a visual gauge of the correlation\u2019s strength.' },
    { kind: 'figure', svg: statDFig2(), caption: 'The two lines through the mean point (4.5, 21.5). The y-on-x line (slope 2.667) minimises vertical misses; the x-on-y line (slope 2.75 when drawn as y against x) minimises horizontal ones. At r = 0.985 they nearly coincide \u2014 the 0.57\u00b0 gap is the imperfection made visible.' },
    { kind: 'derivation', title: 'The angle between the two lines', statement: 'Derive $\\tan\\theta = \\dfrac{1-r^2}{|r|}\\cdot \\dfrac{s_x s_y}{s_x^2 + s_y^2}$ and price it on the census.', steps: [
      { label: 'Write both slopes', explanation: 'As lines in y against x: the y-on-x line has slope $b_1 = r\\,s_y/s_x$; the x-on-y line, inverted, has slope $b_2 = s_y/(r\\,s_x) = s_y^2 b_{xy}/(r \\cdot \\ldots)$ \u2014 equivalently $b_2 = 1/b_{xy}$ drawn as y against x.' },
      { label: 'Apply the tangent formula', explanation: 'Now, the angle between two lines of slopes $b_1, b_2$ obeys $\\tan\\theta = |(b_1 - b_2)/(1 + b_1 b_2)|$ \u2014 the standard two-line formula from coordinate geometry.' },
      { label: 'Substitute and simplify', explanation: 'So, with $b_1 = r s_y/s_x$ and $b_2 = s_y/(r s_x)$, the numerator and denominator collect into the symmetric form $\\tan\\theta = \\frac{1-r^2}{|r|}\\cdot\\frac{s_x s_y}{s_x^2 + s_y^2}$ after the algebra settles.' },
      { label: 'Price the census', explanation: 'Hence on REG: $\\tan\\theta = 0.0100$ exactly, $\\theta = 0.57\\degree$ \u2014 the two lines nearly collide, as r = 0.985 promised.' },
    ], result: '$\\tan\\theta = \\frac{1-r^2}{|r|}\\cdot\\frac{s_x s_y}{s_x^2 + s_y^2}$; on the census tan \u03b8 = 0.0100 and \u03b8 = 0.57\u00b0.' },
    { kind: 'figure', svg: statDSol3(), caption: 'The angle census: slopes 2.667 and 2.75, difference 0.0833 over the product-plus-one 8.3333 \u2014 tan \u03b8 = 0.0100 exactly. The red arc marks \u03b8 at the mean point.' },
    { kind: 'callout', tone: 'insight', title: 'The product law as the exam\u2019s fastest marks', text: 'Three JEE-style reads fall out of $b_{yx} b_{xy} = r^2$ with no fitting at all. Given both slopes 0.64 and 1.5625: their product is exactly 1, so $r = \\pm 1$ and the two lines COINCIDE. Given r = 0.6 and $b_{yx} = 1.5$: then $b_{xy} = r^2/b_{yx} = 0.36/1.5 = 0.24$. And since $r^2 \\le 1$, both coefficients cannot exceed 1 in magnitude together \u2014 a claimed pair like 1.5 and 1.2 (product 1.8) is arithmetically impossible. The product law is the answer key\u2019s skeleton.' },

    /* ---------- prediction honesty ---------- */
    { kind: 'heading', text: 'Prediction and Its Honesty' },
    { kind: 'para', text: 'A fitted line is a promise, and the promise has a jurisdiction. INSIDE the x-range of the data \u2014 here, x from 1 to 8 \u2014 the line is an informed interpolator: it has seen pairs on both sides of any query and blends their evidence. OUTSIDE the range, the line is extrapolating: it extends a trend on faith, past the region where the trend was ever observed. The census\u2019s $\\hat{y}(10) = 36.167$ is such a faith-extension \u2014 nothing in the data says the climb continues at 2.667 per unit beyond x = 8; the true curve could bend, plateau, or reverse. Extrapolation is not forbidden; it is UNLICENSED, and honest reports mark it as such.' },
    { kind: 'figure', svg: statDSol2(), caption: 'The prediction census. \u0177(2) = 14.83 sits inside the data\u2019s jurisdiction; \u0177(10) = 36.17 extrapolates past x = 8, where the line has seen no evidence. The dashed tick marks the data\u2019s edge \u2014 the promise\u2019s boundary.' },
    { kind: 'para', text: 'The second honesty rule is subtler and more famous: **regression toward the mean**. Fit a line and the predictions hug the mean MORE than the inputs do \u2014 a slope $b_{yx} = r\\,s_y/s_x$ whose magnitude is less than $s_y/s_x$ whenever $|r| < 1$. The family census makes it visible: parents\u2019 heights x against children\u2019s heights y, with r = 0.927 and slope 0.554. A parent 7.000 units above the parents\u2019 mean predicts a child only 3.875 units above the children\u2019s mean \u2014 the prediction $\\hat{y}(74) = 71.25$ sits closer to the children\u2019s mean (67.375) than the parent sits to theirs (67.000). Francis Galton saw exactly this in his 1886 height studies and NAMED the phenomenon \u201cregression\u201d \u2014 the name stuck to the whole discipline.' },
    { kind: 'example', title: 'Price the toward-the-mean census', steps: [
      'Sol. The pinned registers: r = 0.927, slope $b = 0.554$, intercept $a = 30.286$, means (67.000, 67.375).',
      'Now, the extreme parent: x = 74 sits $74 - 67.000 = 7.000$ above the parents\u2019 mean.',
      'So, the prediction: $\\hat{y}(74) = 30.286 + 0.554 \\times 74 = 71.25$, which sits $71.25 - 67.375 = 3.875$ above the children\u2019s mean.',
      'Check the pull: 3.875 < 7.000 \u2014 the prediction is pulled toward its own mean by the factor $|r| = 0.927$ (in standard units).',
      'Hence the phenomenon: exceptional parents predict exceptional-but-less-exceptional children \u2014 not biology\u2019s mediocrity, but the arithmetic of imperfect correlation.',
    ], answer: '\u0177(74) = 71.25: a 7.000-unit parent excess predicts a 3.875-unit child excess \u2014 regression toward the mean' },
    { kind: 'para', text: 'The pull has a quantitative face worth memorising, because it converts directly into prediction practice. In STANDARDISED units (both variables measured in their own standard deviations from their own means), the fitted slope IS the correlation r \u2014 a child one standard deviation above average is predicted $r = 0.927$ of a standard deviation above average. The gap between the input\u2019s standardised height and the prediction\u2019s is the toward-the-mean pull, and it is always the fraction $1 - |r|$ of the input\u2019s excess. Only at $|r| = 1$ does the pull vanish \u2014 and a census with $|r| = 1$ would need every child exactly on the line, the degenerate certitude no family data ever shows. Imperfection is not the model\u2019s flaw; it is the phenomenon\u2019s name.' },
    { kind: 'figure', svg: statDFig4(), caption: 'The toward-the-mean funnel on the family census. The fitted line\u2019s slope 0.554 pulls every extreme prediction back toward the children\u2019s mean; the two drawn gaps (7.000 parent-side, 3.875 child-side) are the pull, priced.' },
    { kind: 'example', title: 'The standardised pull, priced on the census', steps: [
      'Sol. Standardise: the parent at x = 74 sits $(74 - 67)/s_x$ above the mean in parent standard deviations.',
      'Now, the fitted prediction in standard units: the child sits $r = 0.927$ of THAT distance above the children\u2019s mean.',
      'So, the raw-unit read: 7.000 parent units of excess predict $0.927 \\times 7.000 \\times (s_y/s_x)$ in child units \u2014 the 3.875 the funnel drew.',
      'Check the factor: $1 - 0.927 = 0.073$ of the excess is pulled back \u2014 small here, but $1 - |r|$ on a weaker census (say r = 0.5) pulls HALF.',
      'Hence the memorised face: the pull is $1 - |r|$ in standard units, and it never vanishes while the data scatter.',
    ], answer: 'The pull is 1 \u2212 |r| of the input\u2019s standardised excess: 7.3% here, 50% at r = 0.5' },
    { kind: 'callout', tone: 'warn', title: 'The toward-the-mean trap', text: 'The pull is ARITHMETIC, not biology, not policy, and not decay. A class\u2019s best scorer improving next term, a fund\u2019s stellar year regressing, a patient\u2019s extreme first reading softening on re-test \u2014 all partly the same pull: the second measurement is predicted by the first with a slope below 1 in standard units, so extremes soften on average. Any interpretation that invents a cause for the softening (\u201cthe coaching worked\u201d, \u201cthe fund got lucky\u201d) without a control group is reading arithmetic as news. The name \u201cregression to the mean\u201d is a warning label, and it ships with every fitted line.' },
    { kind: 'para', text: 'The third honesty rule concerns which line answers which question. The y-on-x line ($b_{yx}$, vertical residuals) is for predicting y from x; the x-on-y line is for predicting x from y; using the WRONG one is the classic regression error \u2014 at r = 0.985 the two nearly coincide (0.57\u00b0 apart) and the mistake hides, but at r = 0.6 the lines are visibly different and predictions diverge materially. The exam craft: read the question\u2019s direction (\u201cestimate y when x = 5\u201d wants y-on-x), fit that line, and never substitute the other because its arithmetic looked easier. The angle between the lines is a standing reminder that the two fits are different instruments.' },

    /* ---------- craft census ---------- */
    { kind: 'heading', text: 'The Craft Census' },
    { kind: 'para', text: 'The chapter closes with the working rules gathered, and the first is the fitting recipe itself. Collect the five sums ($\\sum x, \\sum y, \\sum xy, \\sum x^2, \\sum y^2$), solve the normal equations (or quote $b = S_{xy}/S_{xx}$, $a = \\bar{y} - b\\bar{x}$ directly), and AUDIT before quoting: the line must pass through $(\\bar{x}, \\bar{y})$, the slope product must equal $r^2$, and the SS decomposition must balance to the digit. The K census audits cleanly: slope 2.3, intercept 3.5, line $\\hat{y} = 3.5 + 2.3x$, prediction $\\hat{y}(18) = 44.9$, and the product identity confirms $r^2 = 0.990$. A fit that fails its own audit is arithmetic, not insight.' },
    { kind: 'para', text: 'Second: the interpretation rules. A slope is a PER-UNIT statement \u2014 2.667 marks per study-hour on one census, 0.554 child-units per parent-unit on another \u2014 and it says nothing about causation, nothing about units other than the data\u2019s own, and nothing outside the x-range. The intercept is the prediction at x = 0, which is meaningful only when zero is inside (or near) the data\u2019s range \u2014 the census\u2019s intercept 9.5 is an extrapolation to a place the data never visited. The correlation r summaries the tightness; the slope carries the units; neither substitutes for the other.' },
    { kind: 'para', text: 'Third: the residual reading, which the projection made precise. The residuals $y_i - \\hat{y}_i$ are the fit\u2019s unfinished business \u2019 9.333\u2019s worth of squared disagreement on the census \u2014 and their PATTERN is diagnostic: residuals scattered randomly about zero certify the straight-line read, while residuals that curve, fan out, or drift signal a violated linearity and send the analyst back to the scatter (the Anscombe discipline\u2019s last word). The regression\u2019s honest output is therefore a pair: the line AND its residuals\u2019 story, each meaningless without the other.' },
    { kind: 'example', title: 'Audit the K fit end-to-end', steps: [
      'Sol. The fit: $\\hat{y} = 3.5 + 2.3x$ with $r = 0.995$, $r^2 = 0.990$.',
      'Now, audit line one \u2014 the mean point: $\\hat{y}(9) = 3.5 + 20.7 = 24.2 = \\bar{y}$ \u2014 kept.',
      'So, audit line two \u2014 the product law: the reversed slope multiplies with 2.3 to give $r^2 = 0.990$, as the pinned census confirms.',
      'Check audit line three \u2014 the prediction: $\\hat{y}(18) = 3.5 + 41.4 = 44.9$, but 18 lies OUTSIDE the census\u2019s x-range (3 to 15): flagged as extrapolation.',
      'Hence the audited fit: a tight line, its mean point kept, its one prediction flagged \u2014 every clause the craft demands.',
    ], answer: 'K audit: mean point kept, product = r\u00b2, \u0177(18) = 44.9 flagged as extrapolation' },
    { kind: 'heading', text: 'When the Straight Line Lies: the Residual Census' },
    { kind: 'para', text: 'The residuals are the fit\u2019s confession, and reading them is the last gate before a prediction is trusted. Plot the residuals against x \u2014 vertical gaps signed above and below zero \u2014 and three pathologies announce themselves. A CURVE in the residuals (systematic arcs above, then below) means the true trend bends and the straight line is the wrong instrument \u2014 Anscombe\u2019s set 2 is the standing exhibit, whose residuals curve while every linear summary stays sweet. A FAN (residuals spreading as x grows) means the scatter is heteroscedastic \u2014 the prediction\u2019s reliability varies across the range, and quoting one margin for all x is dishonest. A DRIFT (long runs of same-signed residuals) means the pairs are not independent \u2014 the census\u2019s ordering carries information the line ignored.' },
    { kind: 'para', text: 'The census\u2019s own residuals pass the audit: the eight signed gaps scatter about zero with no visible arc, no widening, no runs \u2014 their squares summing to the honest 9.333. That is what \u201cthe straight line fits\u201d MEANS beyond r\u00b2: not merely that the correlation is high, but that what remains is structureless. The three-pathology census is also the practical answer to \u201ccan a high r\u00b2 coexist with a wrong model?\u201d \u2014 it can, and Anscombe\u2019s quartet is the proof; the residuals are the instrument that catches what the summaries alone cannot, the regression\u2019s own Anscombe discipline.' },
    { kind: 'para', text: 'A last boundary note on the projection view: the decomposition consumed two estimated quantities (a and b), so the residuals carry $n - 2$ degrees of freedom \u2014 eight pairs fitted two parameters leave six independent residuals, not eight. The distinction is invisible in the sums (9.333 is 9.333) but crucial whenever the residuals feed a spread estimate: dividing by the wrong count overstates the fit\u2019s precision. Chapter 5\u2019s sampling machinery will make the counting exact; here the honest habit is simply to remember that a fitted line is two parameters the data paid for.' },
    { kind: 'terms', items: [
      { term: 'least squares'
, def: 'The criterion that defines the fitted line: minimise the sum of squared vertical residuals; the answer is unique and computable from five sums.' },
      { term: 'normal equations', def: 'The two equations $\\sum(y - a - bx) = 0$ and $\\sum x(y - a - bx) = 0$ \u2014 residuals perpendicular to both 1 and x \u2014 whose solution is the fitted line.' },
      { term: 'fitted line', def: '$\\hat{y} = a + bx$ with $b = S_{xy}/S_{xx} = r\\,s_y/s_x$ and $a = \\bar{y} - b\\bar{x}$; every least-squares line passes through $(\\bar{x}, \\bar{y})$.' },
      { term: 'regression coefficient', def: 'The slope of a regression line: $b_{yx}$ for predicting y from x, $b_{xy} = S_{xy}/S_{yy}$ for the reverse; their product is r\u00b2.' },
      { term: 'explained variance', def: '$SS_{reg}/SS_{tot} = r^2$: the fraction of the response\u2019s spread the straight-line rule accounts for \u2014 0.970 on the census.' },
      { term: 'sum-of-squares decomposition', def: '$SS_{tot} = SS_{reg} + SS_{res}$ exactly \u2014 the Pythagorean split of the projection \u2014 308 = 298.667 + 9.333 on the census.' },
      { term: 'regression to the mean', def: 'The pull of predictions toward their own mean by the factor |r|: a 7.000-unit parent excess predicts a 3.875-unit child excess on the family census.' },
      { term: 'extrapolation', def: 'Predicting outside the data\u2019s x-range \u2014 unlicensed extension of the trend, honest only when marked as such.' },
    ] },
    { kind: 'para', text: 'The vocabulary of this lesson carries its history quietly, and unpacking it is a revision aid. \u201cRegression\u201d itself is Galton\u2019s word \u2014 a description of the toward-the-mean phenomenon that accidentally became the discipline\u2019s name, so that every fitted line in every science carries a nineteenth-century biologist\u2019s observation in its label. \u201cNormal equations\u201d descends from Gauss\u2019s orbit-computation method \u2014 the equations being normal (perpendicular) in exactly the projection sense this lesson proved. \u201cLeast squares\u201d is Legendre\u2019s plain French carried verbatim into English. Three names, three debts, one line: $\\hat{y} = a + bx$.' },
    { kind: 'callout', tone: 'historical', title: 'Where the machinery came from', text: 'The method of least squares was published by Adrien-Marie Legendre in 1805 (as an appendix to a comet-orbit monograph) and claimed by Carl Friedrich Gauss, who said he had used it since 1795 and gave it probabilistic foundations in 1809 \u2014 one of mathematics\u2019 famous priority disputes, resolved by history in both men\u2019s favour. The word \u201cregression\u201d arrived eighty years later: Francis Galton\u2019s 1886 hereditary-height studies showed offspring values regressing toward the population mean, and the phenomenon\u2019s name colonised the whole machinery. Karl Pearson\u2019s 1896 formalisation tied it to the correlation coefficient \u2014 the same paper that anchored lesson 4.2. The projection reading is the twentieth century\u2019s contribution, and the Pythagorean decomposition is its oldest instrument.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The regression pair is heavy JEE ground: both regression coefficients, their product law ($b_{yx} b_{xy} = r^2$), the angle between the lines, and the mean-point property are asked every cycle, usually as two-line computations. CUET and A-Level price the full fit-plus-predict cycle (fit, predict, comment on extrapolation). AP Statistics\u2019 LSRL items ask for slope-with-units sentences and residual-pattern reads. In every canon the fast marks are the product law and the mean point; the discriminating marks are the honesty clauses \u2014 which line for which question, what extrapolation does and does not license, and why predictions pull toward the mean.' },

    { kind: 'heading', text: 'The Chapter in One Page' },
    { kind: 'para', text: 'Four lessons built one reading protocol, and the exam map prices its parts differently. The scatter diagram (4.1) is the eye \u2014 direction, form, strength, outliers \u2014 and the Anscombe discipline is its law. Covariance prices the raw signed co-movement and hands its units problem to the standardisation. Pearson\u2019s r (4.2) is the unit-free linear read, bounded and transform-proof. Spearman\u2019s rs (4.3) is the order-only read, robust to bends and outliers, at home on ordinal data. Least squares (this lesson) converts agreement into prediction \u2014 with the residual census as its honesty gate. The table maps the canon\u2019s demands onto the chapter\u2019s instruments.' },
    { kind: 'table', head: ['exam family', 'what it prices from this chapter'], rows: [
      ['JEE Main/Advanced', 'the computational r, transform laws, regression-coefficient pairs, the angle and product laws'],
      ['digital SAT', 'scatter reads, line-of-best-fit interpretations, association strength in words'],
      ['CUET / A-Level / IB', 'end-to-end fits, rank-difference censuses with ties, prediction honesty'],
      ['AP Statistics', 'LSRL slope-with-units sentences, r\u00b2 as explained variance, residual-pattern reads'],
      ['UGC-NET / state CETs', 'the rank-difference formula, tie corrections, covariance-vs-correlation properties'],
    ] },
    { kind: 'para', text: 'And the chapter\u2019s deepest habit, stated one final time because it outlives every formula: the scatter first, the number second, the prediction last \u2014 and the residuals\u2019 story as the receipt that the whole transaction was honest. A census read in that order survives every trap this chapter planted: the quartet\u2019s identical summaries, the parabola\u2019s zero correlation, the leverage point\u2019s biography, the cube\u2019s bend, the extrapolation\u2019s faith. The instruments are four; the discipline is one.' },
    { kind: 'para', text: 'A final word on where this lesson sits in the book\u2019s arc, because the positioning is the master plan\u2019s contract. The Linear Algebra shelf, when its projection lessons are written, will re-derive today\u2019s fit in its own notation \u2014 the hat matrix, the orthogonal decomposition, the rank of a projection \u2014 and this chapter\u2019s arithmetic is the concrete ground that derivation will stand on. The Differential Calculus shelf owns the minimisation craft the normal equations used. And chapter 5, \u201cProbability Meets Data\u201d, will treat the fitted line\u2019s slope and the residuals as RANDOM variables \u2014 sampling distributions, standard errors, the t-based confidence machinery \u2014 so that \u201chow precisely do we know the slope is 2.667?\u201d stops being a guess. The line is built; its uncertainty theory is the next chapter\u2019s promise.' },
    /* ---------- exercises ---------- */
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State what least squares minimises, and write the criterion function.',
          solution: [
            'Sol. Least squares minimises the total SQUARED vertical miss of the line from the data.',
            'Now, the criterion: $Q(a, b) = \\sum (y_i - a - b x_i)^2$, a function of the line\u2019s two unknowns.',
            'So, the minimising $(a, b)$ define the fitted line \u2014 unique because Q is an upward-opening quadratic.',
            'Hence the name: the least (smallest) sum of squares.',
          ],
          answer: 'Minimise $Q(a,b) = \\sum (y_i - a - b x_i)^2$ over the line\u2019s intercept and slope' },
        { q: 'Why must every least-squares line pass through the mean point?',
          solution: [
            'Sol. The first normal equation, $\\partial Q/\\partial a = 0$, forces the residuals to sum to zero.',
            'Now, $\\sum (y_i - a - b x_i) = 0$ rearranges to $\\bar{y} = a + b\\bar{x}$.',
            'So, the line evaluated at $\\bar{x}$ prints exactly $\\bar{y}$ \u2014 it passes through $(\\bar{x}, \\bar{y})$.',
            'Hence the mean point is on both regression lines \u2014 the one fact the two fits share.',
          ],
          answer: 'Residuals sum to zero \u21d2 the line contains (x\u0304, \u0233) \u2014 on the census, (4.5, 21.5)' },
      ] },
      { level: 'L2', questions: [
        { q: 'Derive the two normal equations from Q\u2019s partial derivatives.',
          solution: [
            'Sol. In a: $\\partial Q/\\partial a = -2\\sum (y_i - a - b x_i) = 0$, the residuals-sum-to-zero equation.',
            'Now, in b: $\\partial Q/\\partial b = -2\\sum x_i (y_i - a - b x_i) = 0$, the x-weighted residuals-sum-to-zero equation.',
            'So, the pair is $\\sum y = na + b\\sum x$ and $\\sum xy = a\\sum x + b\\sum x^2$ in raw-sums form.',
            'Hence two linear equations in (a, b) \u2014 solvable from the five sums, no numerical search needed.',
          ],
          answer: '$\\sum y = na + b\\sum x$ and $\\sum xy = a\\sum x + b\\sum x^2$' },
        { q: 'Fit the K census: x = [3, 6, 9, 12, 15], y = [10, 17, 26, 30, 38], given \u2211x = 45, \u2211y = 121, \u2211xy = 1296, \u2211x\u00b2 = 495.',
          solution: [
            'Sol. The means: $\\bar{x} = 9$, $\\bar{y} = 24.2$.',
            'Now, the deviation sums: $S_{xx} = 495 - 45^2/5 = 90$; $S_{xy} = 1296 - 45 \\times 121/5 = 207$.',
            'So, $b = 207/90 = 2.3$ and $a = 24.2 - 2.3 \\times 9 = 3.5$.',
            'Hence the line: $\\hat{y} = 3.5 + 2.3x$ \u2014 and it passes through (9, 24.2), as the audit demands.',
          ],
          answer: 'b = 2.3, a = 3.5: \u0177 = 3.5 + 2.3x',
          figures: [{ svg: statDSol1(), caption: 'The K census\u2019s sum table feeding the normal equations: S\u2093\u2093 = 90, S\u2093\u1d67 = 207, slope 2.3, intercept 3.5. Every entry re-adds in seconds \u2014 the audit the fit deserves.' }] },
        { q: 'Fit the REG census (x = 1..8, y = [11, 17, 16, 21, 23, 25, 28, 31]) from the pinned sums S\u2093\u2093 = 42, S\u2093\u1d67 = 112, means (4.5, 21.5).',
          solution: [
            'Sol. The slope: $b = 112/42 = 8/3 = 2.667$ (3 dp).',
            'Now, the intercept: $a = 21.5 - (8/3) \\times 4.5 = 21.5 - 12 = 9.5$.',
            'So, the line: $\\hat{y} = 9.5 + 2.667x$.',
            'Hence the audit: at x = 4.5 the line prints 21.5 \u2014 the mean point, kept.',
          ],
          answer: '\u0177 = 9.5 + 2.667x' },
      ] },
      { level: 'L3', questions: [
        { q: 'Produce the REG census\u2019s SS decomposition and read r\u00b2.',
          solution: [
            'Sol. The total: $SS_{tot} = S_{yy} = 308$.',
            'Now, the explained piece: $SS_{reg} = b S_{xy} = (8/3) \\times 112 = 298.667$.',
            'So, the residuals: $SS_{res} = 308 - 298.667 = 9.333$.',
            'Check the ratio: $298.667/308 = 0.970 = r^2$ (3 dp) \u2014 97.0% explained, 3.0% residual.',
            'Hence the budget balances to the digit, as the projection\u2019s Pythagorean law promised.',
          ],
          answer: '308 = 298.667 + 9.333; r\u00b2 = 0.970' },
        { q: 'Prove that $SS_{reg} = b\\,S_{xy}$ for any least-squares fit.',
          solution: [
            'Sol. The fitted values: $\\hat{y}_i = a + b x_i = \\bar{y} + b(x_i - \\bar{x})$ (using $a = \\bar{y} - b\\bar{x}$).',
            'Now, $SS_{reg} = \\sum (\\hat{y}_i - \\bar{y})^2 = \\sum b^2 (x_i - \\bar{x})^2 = b^2 S_{xx}$.',
            'So, with $b = S_{xy}/S_{xx}$: $SS_{reg} = (S_{xy}^2/S_{xx}^2) \\cdot S_{xx} = S_{xy}^2/S_{xx} = b\\,S_{xy}$.',
            'Hence the identity \u2014 the explained spread is the slope\u2019s own footprint on the x-spread.',
          ],
          answer: '$SS_{reg} = b^2 S_{xx} = b\\,S_{xy}$' },
        { q: 'Read r\u00b2 on the hours-and-marks census (r = 0.940) as an explained fraction.',
          solution: [
            'Sol. $r^2 = 0.940^2 = 0.883$ (3 dp).',
            'Now, the reading: the best straight line predicts marks from hours well enough to account for 88.3% of the marks-variance.',
            'So, 11.7% of the spread is residual \u2014 the wobble the line cannot explain.',
            'Hence the honest sentence, with no causal claim attached: the LINEAR rule explains 88.3% of the variance.',
          ],
          answer: 'r\u00b2 = 0.883 \u2014 88.3% linearly explained, 11.7% residual' },
      ] },
      { level: 'L4', questions: [
        { q: 'Fit the x-on-y line for the REG census and verify both lines hit the mean point.',
          solution: [
            'Sol. The reversed slope: $b_{xy} = S_{xy}/S_{yy} = 112/308 = 4/11 = 0.3636$ (4 dp).',
            'Now, the intercept: $a_{xy} = \\bar{x} - b_{xy}\\bar{y} = 4.5 - (4/11) \\times 21.5 = -3.3182$.',
            'So, in x = c + d y form: $\\hat{x} = -3.3182 + 0.3636\\,y$; drawn as y against x its slope is $11/4 = 2.75$.',
            'Check the mean point: at $y = 21.5$, $\\hat{x} = -3.3182 + 7.8182 = 4.5$ \u2014 both lines contain (4.5, 21.5).',
            'Hence the two instruments meet at the mean and differ everywhere else \u2014 0.57\u00b0 apart on this census.',
          ],
          answer: '$b_{xy} = 0.3636$, $a_{xy} = -3.3182$; both lines through (4.5, 21.5)' },
        { q: 'Verify the product law $b_{yx} b_{xy} = r^2$ on the REG census, and state its bound.',
          solution: [
            'Sol. The product: $(8/3) \\times (4/11) = 32/33 = 0.9697$ (4 dp).',
            'Now, $r^2 = 0.985^2 = 0.970$ (3 dp) \u2014 the same number at the agreed precision.',
            'So, the algebra: $b_{yx} b_{xy} = (S_{xy}^2)/(S_{xx} S_{yy}) = r^2$ identically.',
            'Hence the bound: since $r^2 \\le 1$, the product never exceeds 1 \u2014 with equality exactly at $|r| = 1$, where the lines coincide.',
          ],
          answer: 'Product 32/33 = r\u00b2 \u2248 0.970; product \u2264 1 always' },
        { q: 'Compute the angle between the two REG lines, and verify the tan law.',
          solution: [
            'Sol. The slopes as y-against-x: $b_1 = 2.667$ and $b_2 = 2.75$.',
            'Now, the two-line formula: $\\tan\\theta = |(b_1 - b_2)/(1 + b_1 b_2)| = 0.0833/(1 + 7.333) = 0.0833/8.333 = 0.0100$.',
            'So, $\\theta = \\arctan(0.0100) = 0.57\\degree$ (2 dp).',
            'Check the symmetric law: $\\tan\\theta = \\frac{1 - r^2}{|r|} \\cdot \\frac{s_x s_y}{s_x^2 + s_y^2} = \\frac{0.0303}{0.985} \\times \\frac{2.449 \\times 6.633}{6 + 44} = 0.0308 \\times 0.325 = 0.0100$.',
            'Hence both routes agree \u2014 and the tiny angle is r = 0.985\u2019s near-collinearity made visible.',
          ],
          answer: 'tan \u03b8 = 0.0100, \u03b8 = 0.57\u00b0 \u2014 both routes agree',
          figures: [{ svg: statDSol3(), caption: 'The angle census drawn at the mean point: the slopes 2.667 and 2.75 differ by 0.0833 over 8.3333, so tan \u03b8 = 0.0100 exactly.' }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Predict on the REG line at x = 2 and x = 10, and mark which prediction is licensed.',
          solution: [
            'Sol. $\\hat{y}(2) = 9.5 + 2.667 \\times 2 = 14.833$ (3 dp) \u2014 x = 2 is INSIDE the data\u2019s range [1, 8]: licensed interpolation.',
            'Now, $\\hat{y}(10) = 9.5 + 2.667 \\times 10 = 36.167$ \u2014 x = 10 is OUTSIDE the range: unlicensed extrapolation.',
            'So, the honest report quotes 14.833 as a prediction and 36.167 as an extension of the trend on faith.',
            'Hence the boundary rule: the line\u2019s promise lives inside the x-range that trained it.',
          ],
          answer: '\u0177(2) = 14.833 (licensed); \u0177(10) = 36.167 (extrapolation \u2014 marked, not promised)',
          figures: [{ svg: statDSol2(), caption: 'The prediction census with the data\u2019s edge ticked: inside it the line blends observed evidence; past it (x = 10) the line extends the trend on faith alone.' }] },
        { q: 'Price the toward-the-mean pull on the family census (r = 0.927, slope 0.554, intercept 30.286, means 67.000 and 67.375).',
          solution: [
            'Sol. The extreme parent: x = 74, excess $74 - 67.000 = 7.000$.',
            'Now, the prediction: $\\hat{y}(74) = 30.286 + 0.554 \\times 74 = 71.25$.',
            'So, the child excess: $71.25 - 67.375 = 3.875$ \u2014 less than half the parent\u2019s.',
            'Check the mechanism: the slope 0.554 is $|r|$ times the spread ratio in standard units \u2014 the pull IS the imperfect correlation.',
            'Hence regression toward the mean, priced: 7.000 in, 3.875 out.',
          ],
          answer: '\u0177(74) = 71.25: excess 7.000 \u2192 excess 3.875 \u2014 the pull is |r| in standard units' },
      ] },
      { level: 'L6', questions: [
        { q: 'JEE-style: two regression coefficients are 0.64 and 1.5625. Determine r and the lines\u2019 relationship, with the argument.',
          solution: [
            'Sol. The product: $0.64 \\times 1.5625 = 1.000$ exactly.',
            'Now, the product law: $b_{yx} b_{xy} = r^2 = 1$, so $|r| = 1$.',
            'So, the data are perfectly collinear \u2014 every residual zero \u2014 and the two regression lines COINCIDE.',
            'Check the sign: both coefficients positive, so r = +1 (a rising line), not \u22121.',
            'Hence the read: one line through the mean point serves both prediction directions \u2014 the angle is 0\u00b0.',
          ],
          answer: 'Product = 1 \u21d2 r = +1 (both slopes positive) \u21d2 the two lines coincide' },
        { q: 'Prove the tan-\u03b8 law from the two slopes, and evaluate it for r = 0.5 with s\u2093 = 2 s\u1d67.',
          solution: [
            'Sol. The slopes: $b_1 = r s_y/s_x$ (y-on-x) and $b_2 = s_y/(r s_x)$ (the inverted x-on-y line).',
            'Now, the two-line formula: $\\tan\\theta = |(b_1 - b_2)/(1 + b_1 b_2)|$.',
            'So, the numerator: $|r s_y/s_x - s_y/(r s_x)| = (s_y/s_x)(1 - r^2)/|r|$; the denominator: $1 + s_y^2/s_x^2 = (s_x^2 + s_y^2)/s_x^2$.',
            'Assembling: $\\tan\\theta = \\frac{1-r^2}{|r|}\\cdot\\frac{s_x s_y}{s_x^2 + s_y^2}$ \u2014 the symmetric law, forced by the algebra.',
            'Evaluate for r = 0.5, $s_x = 2 s_y$: $\\tan\\theta = \\frac{0.75}{0.5} \\times \\frac{2 s_y^2}{4 s_y^2 + s_y^2} = 1.5 \\times 0.4 = 0.6$.',
            'Hence the law holds and prices: tan \u03b8 = 0.6 for the stated census.',
          ],
          answer: 'tan \u03b8 = (1 \u2212 r\u00b2)/|r| \u00b7 sx sy/(sx\u00b2 + sy\u00b2); 0.6 for r = 0.5, sx = 2 sy' },
      ] },
    ] },

    /* ---------- quiz ---------- */
    { kind: 'quiz', title: 'Least Squares: the Two Regression Lines', items: [
      { q: 'The least-squares line is defined as the line that minimises:',
        options: ['the number of points it misses', 'the largest single residual', 'the sum of absolute horizontal gaps', 'the count of outliers only', 'the sum of squared vertical residuals'],
        answer: 4,
        explain: 'The criterion is Q(a, b) = \u2211(y \u2212 a \u2212 bx)\u00b2 \u2014 squared VERTICAL misses, summed. Counting misses ignores magnitudes; the largest residual ignores the rest; horizontal gaps belong to the other line.' },
      { q: 'Every least-squares line passes through:',
        options: ['the origin', 'the first data pair', 'the point (0, intercept) only', 'the largest-x pair', 'the mean point (x\u0304, \u0233)'],
        answer: 4,
        explain: 'The first normal equation forces the residuals to sum to zero, which rearranges to \u0233 = a + b x\u0304 \u2014 the line contains the mean point. Both regression lines share it; they coincide nowhere else unless |r| = 1.' },
      { q: 'If b\u1d67\u2093 = 0.5 and b\u2093\u1d67 = 0.9, the pair is:',
        options: ['legal, with r\u00b2 = 0.45', 'impossible \u2014 the product must equal r\u00b2 \u2264 1, and 0.45 is fine but the SIGN check fails only if signs differ', 'legal only for negative r', 'impossible for any dataset', 'legal only when n exceeds 30'],
        answer: 0,
        explain: 'The product is 0.45, which is a legal r\u00b2 (r \u2248 \u00b10.671) \u2014 and both slopes positive means r > 0. An ILLEGAL pair would have product > 1 (like 1.5 \u00d7 1.2) or mismatched signs.' },
      { q: 'A census spans x = 1 to 8. Predicting \u0177 at x = 10 with the fitted line is:',
        options: ['the most reliable prediction available', 'an extrapolation \u2014 extending the trend past the evidence, honest only when marked', 'forbidden by the normal equations', 'safe because r is high', 'illegal until n exceeds 100'],
        answer: 1,
        explain: 'Outside the training range the line has seen no data; \u0177(10) = 36.17 on the census is an unlicensed extension. A high r makes the INSIDE fit trustworthy \u2014 it says nothing about the trend\u2019s behavior beyond the range.' },
      { q: 'The two regression lines coincide exactly when:',
        options: ['r = 0', 'n is large', '|r| = 1 \u2014 perfect collinearity', 'the intercepts are equal', 'the intercept is zero'],
        answer: 2,
        explain: 'The product law b\u1d67\u2093 b\u2093\u1d67 = r\u00b2 reaches its bound 1 exactly at |r| = 1, where both slopes describe the same line through the mean point. At r = 0 the lines are perpendicular-ish and prediction is meaningless \u2014 the opposite regime.' },
    ] },
  ],
}


/* ==================================================================
 * the chapter export — statistics ch.4, COMPLETE
 * ================================================================== */

export const chapter4: Chapter = {
  number: 4,
  slug: 'correlation-and-regression',
  title: 'Bivariate Data: Correlation and Regression',
  summary:
    'Two variables at last: scatter diagrams read honestly (the Anscombe discipline — same numbers, different stories, the four plots priced), Karl Pearson’s correlation coefficient derived and bounded (−1 ≤ r ≤ 1 proved), Spearman’s rank correlation, and the two regression lines — least squares DERIVED from the calculus of Differential Calculus and re-read as Linear Algebra’s projection (the cross-reference both books asked for), with the regression-to-the-mean phenomenon named honestly. Quiz keys pairwise distinct across the whole book and library-fresh. STUDY-NEVER-REPRODUCE: everything below is OUR OWN arithmetic on the pinned registers.',
  status: 'complete',
  lessons: [lessonStatA, lessonStatB, lessonStatC, lessonStatD],
}
