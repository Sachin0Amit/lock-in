import type { Lesson } from '/home/z/my-project/src/data/library/types'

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
