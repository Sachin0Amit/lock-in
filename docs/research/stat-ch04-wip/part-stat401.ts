import type { Lesson } from '/home/z/my-project/src/data/library/types'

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
  left(14, [[1, 2], [2, 4], [3, 6], [4, 8]], 'gentle outlier', 'r falls 1.000 \u2192 0.832', cA.orange, [11, 11])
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
        options: ['two independent univariate samples', 'bivariate data of nine paired observations', 'a single categorical variable', 'a frequency distribution'],
        answer: 1,
        explain: 'Each unit carries TWO measurements recorded together, so the nine pairs (hours, marks) are paired observations \u2014 bivariate data. The other choices drop the pairing that every bivariate statistic consumes.' },
      { q: 'The covariance of a census is negative. What does its sign certify?',
        options: ['the variables are unrelated', 'above-average x tends to go with below-average y', 'the variables move upward together', 'the relationship is curved'],
        answer: 1,
        explain: 'A negative covariance means the deviation products net out negative \u2014 high x with low y. Unrelatedness and curvature are exactly what covariance CANNOT certify (the parabola has cov 0; curves can have any sign).' },
      { q: 'In the Anscombe quartet, what do all four datasets share?',
        options: ['the same scatter shape', 'the same number of outliers', 'the same covariance units', 'identical scatters, plot for plot', 'nearly identical summary statistics (mean x 9.00, mean y 7.50, r \u2248 0.816, the same fitted line)'],
        answer: 4,
        explain: 'Anscombe\u2019s construction makes the summaries coincide \u2014 means, variances, r to three decimals, the line y = 3.00 + 0.500x \u2014 while the four scatters tell four incompatible stories. That is the entire lesson.' },
      { q: 'Adding the leverage point (10, 0) to the climbing pairs (0, 0), (1, 1), (2, 2), (3, 3) changes r from 1 to:',
        options: ['\u22120.252', '0.832', 'exactly 0', 'it stays 1'],
        answer: 0,
        explain: 'The far dot\u2019s deviation product outvotes the four honest positives, flipping the sign: r = \u22120.252. The 0.832 option is the GENTLE outlier\u2019s read \u2014 a different failure mode entirely.' },
      { q: 'Why is a covariance of 42.44 hour-marks not yet a usable measure of \u201cstrength\u201d?',
        options: ['covariances are always inexact', '42.44 is too small a number', 'covariance ignores the mean', 'it is unit-bound: another pair\u2019s covariance lives in different units, and rescaling one variable multiplies it'],
        answer: 3,
        explain: 'Covariance inherits scale factors (cov(2x, 3y) = 6 cov(x, y)) and carries unit products, so magnitudes across unit worlds are incomparable. Dividing by sx sy (lesson 4.2) cancels exactly this.' },
    ] },
  ],
}
