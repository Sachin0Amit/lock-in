import type { Lesson } from '/home/z/my-project/src/data/library/types'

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
  parts.push(statDTxt(190, 232, 'each amber segment is a squared-off miss; least squares minimises their total', 11.5, cD.tealInk, 'middle'))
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
  parts.push(statDTxt(x0 + W, y0 + H + 22, 'SS_res = 9.333 (the remainder)', 12, cD.ink, 'end', 'bold'))
  parts.push(statDLine(x0, y0 + H + 8, x0 + W, y0 + H + 8, cD.ink, 1.6))
  parts.push(statDTxt(x0 + W * regFrac / 2, y0 + H + 22, 'SS_tot = 308', 12, cD.ink, 'middle', 'bold'))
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
        options: ['legal, with r\u00b2 = 0.45', 'impossible \u2014 the product must equal r\u00b2 \u2264 1, and 0.45 is fine but the SIGN check fails only if signs differ', 'legal only for negative r', 'impossible for any dataset'],
        answer: 0,
        explain: 'The product is 0.45, which is a legal r\u00b2 (r \u2248 \u00b10.671) \u2014 and both slopes positive means r > 0. An ILLEGAL pair would have product > 1 (like 1.5 \u00d7 1.2) or mismatched signs.' },
      { q: 'A census spans x = 1 to 8. Predicting \u0177 at x = 10 with the fitted line is:',
        options: ['the most reliable prediction available', 'an extrapolation \u2014 extending the trend past the evidence, honest only when marked', 'forbidden by the normal equations', 'safe because r is high'],
        answer: 1,
        explain: 'Outside the training range the line has seen no data; \u0177(10) = 36.17 on the census is an unlicensed extension. A high r makes the INSIDE fit trustworthy \u2014 it says nothing about the trend\u2019s behavior beyond the range.' },
      { q: 'The two regression lines coincide exactly when:',
        options: ['r = 0', 'n is large', '|r| = 1 \u2014 perfect collinearity', 'the intercepts are equal'],
        answer: 2,
        explain: 'The product law b\u1d67\u2093 b\u2093\u1d67 = r\u00b2 reaches its bound 1 exactly at |r| = 1, where both slopes describe the same line through the mean point. At r = 0 the lines are perpendicular-ish and prediction is meaningless \u2014 the opposite regime.' },
    ] },
  ],
}
