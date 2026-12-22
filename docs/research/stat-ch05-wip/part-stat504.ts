import type { Lesson } from '/home/z/my-project/src/data/library/types'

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



