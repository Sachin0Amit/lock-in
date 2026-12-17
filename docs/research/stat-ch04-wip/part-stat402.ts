import type { Lesson } from '/home/z/my-project/src/data/library/types'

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
  parts.push(statBTxt(190, 242, 'No universal rule converts an r into words \u2014 context and the scatter speak first', 11.5, cB.tealInk, 'middle'))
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
        options: ['r changes when x is rescaled by a positive constant', 'r can exceed 1 for very tight datasets', 'r is unit-free and symmetric in its two variables', 'r measures the slope of the fitted line'],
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
