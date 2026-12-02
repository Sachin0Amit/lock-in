import type { Chapter, Lesson } from '../../../types'

/**
 * Statistics — chapter 2 "Central Tendency" (OPENED + CLOSED COMPLETE by
 * the EXAM-GAP LANE RUN 2, 2026-11-29/30 — the owner's internet-research
 * gap directive, rotation slot 1: mathematics/statistics; the whole
 * chapter as a three-seat swarm, one lesson per seat).
 *
 * The three seats: 2.1 'The Mean, Ungrouped and Grouped' (stat201 —
 * 104/104, 6,931 words, 4 body + 3 solution figures, the see-saw balance,
 * the three-methods ladder 1230 / 25+230/40 / 25+(23/40)*10 all landing
 * at 30.75); 2.2 'Median and Mode' (stat202 — 103/103 via the
 * amendment-5 smaller retry seat after the first seat's wall death, with
 * the orchestrator-built engine; 7,198 words, 4 + 4 figures; THE ENGINE
 * CAUGHT THE SPEC: the drop-the-12 median is UNMOVED at 5, not 4.5 —
 * the part was fixed to the engine's truth); 2.3 'The Empirical Relation
 * and Combined Means' (stat203 — 98/98 after the orchestrator's census
 * fix, 4 + 3+ figures; the trio 37 < 38 < 42, the honest witnesses 40 vs
 * 42 and 45/11 vs 5, the combined 66.8 against the naive 68).
 *
 * THE PIN REGISTER: docs/research/stat-ch02-wip/pin_check_stat201.py
 * (79/79 GREEN) — D1 the study-hours frame (mean 6, deviations sum 0),
 * D2 the 40-student marks table (three methods agree on 30.75), D3 the
 * credit weights (84.3 vs 85), D4/D5 the median frames (5 unmoved under
 * the outlier; 5.5), D6/D7 the shared grouped table (cf [5,12,22,33,40],
 * median 38, mode 42, mean 37), E1-E3 the empirical witnesses, the skew
 * law and the combined-mean algebra (66.8, the naive-68 trap, the
 * equal-size law). Engine law held: verify-first, all three engines
 * green before assembly. The assembler keeps the c21/f21 palette + each
 * seat's prefixed helpers (stat2A/stat2B/stat2C); the shipped lesson
 * objects are byte-pass-through from the parts.
 */


/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c21 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // warning / negative verdict
  green: '#16a34a', // structure strokes — vivid green
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint grids, unpicked borders, dots
  white: '#ffffff',
  paper: '#fffdf5',
}
const f21 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* stat2A SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, never a hyphen before a digit)              */
/* ------------------------------------------------------------------ */
const r21 = (v: number): number => Math.round(v * 10) / 10

const stat2ATxt = (
  x: number, y: number, s: string,
  size = 13, color = c21.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r21(x)}" y="${r21(y)}" font-family="${f21}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat2ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c21.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${r21(x1)}" y1="${r21(y1)}" x2="${r21(x2)}" y2="${r21(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat2ADot = (x: number, y: number, color = c21.ink, r = 4): string =>
  `<circle cx="${r21(x)}" cy="${r21(y)}" r="${r}" fill="${color}"/>`

const stat2ARing = (x: number, y: number, color = c21.green, r = 10): string =>
  `<circle cx="${r21(x)}" cy="${r21(y)}" r="${r}" fill="${c21.panel}" stroke="${color}" stroke-width="2"/>`

const stat2ABar = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8, opacity = 1,
): string =>
  `<rect x="${r21(x)}" y="${r21(y)}" width="${r21(w)}" height="${r21(h)}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat2ARail = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8,
): string =>
  `<rect x="${r21(x)}" y="${r21(y)}" width="${r21(w)}" height="${r21(h)}" rx="10" fill="${fill}" fill-opacity="0.6" stroke="${stroke}" stroke-width="${sw}"/>`

const stat2AHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r21(x)},${r21(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat2AArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c21.orange, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat2ALine(x1, y1, x2, y2, color, w, dash) + stat2AHead(x2, y2, a, color, 8.5)
}

const stat2ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE PINNED DATASETS — every number computed here in code, never     */
/* eyeballed (engine v-stat201.ts recomputes them all)                 */
/* ------------------------------------------------------------------ */
/* D1 — weekly study hours of 10 students */
const D1 = [3, 5, 7, 4, 6, 2, 9, 8, 5, 11]
const D1_DEV = D1.map((x) => x - 6)
/* D2 — marks of 40 students: classes, midpoints, frequencies */
const D2_CLASSES = ['0–10', '10–20', '20–30', '30–40', '40–50', '50–60']
const D2_F = [4, 6, 10, 8, 7, 5]
const D2_MID = [5, 15, 25, 35, 45, 55]
const D2_D = D2_MID.map((m) => m - 25)
const D2_U = D2_D.map((v) => v / 10)
/* D3 — the credit-weighted frame */
const D3_W = [3, 4, 3]
const D3_G = [85, 78, 92]

/* ------------------------------------------------------------------ */
/* F1 — the see-saw of D1: ten dots on a beam pivoting at the mean 6,  */
/* every deviation arm drawn and labelled; the arms cancel             */
/* ------------------------------------------------------------------ */
const stat2ASeesawFig = (): string => {
  const W = 768, H = 330
  const X = (v: number): number => 60 + 54 * v // v = 0 .. 12
  const BEAM = 190
  const p: string[] = []
  p.push(stat2ATxt(384, 26, 'the see-saw of D1: ten study-hour values pivoting at the mean 6', 13, c21.ink, 'middle', '700'))
  // beam + fulcrum
  p.push(stat2ALine(80, BEAM, 690, BEAM, c21.green, 3))
  p.push(`<polygon points="384,${BEAM + 4} 370,${BEAM + 28} 398,${BEAM + 28}" fill="${c21.amber}" stroke="${c21.orange}" stroke-width="1.8"/>`)
  p.push(stat2ATxt(384, BEAM + 48, 'pivot = mean = 6', 12, c21.orange, 'middle', '700'))
  // the ten dots, arms and deviation labels (the two 5s stack; labels stagger)
  const labels: Array<[number, string, number?]> = [
    [3, '−3'], [5, '−1'], [7, '1'], [4, '−2'], [6, '0'], [2, '−4'], [9, '3'], [8, '2'], [5, '−1', 292], [11, '5'],
  ]
  const seen = new Set<number>()
  for (const [v, d, dy] of labels) {
    const x = X(v)
    if (!seen.has(x)) {
      p.push(stat2ALine(x, BEAM - 9, x, 246, c21.amber, 1.6, '4 4'))
      p.push(stat2ADot(x, BEAM - 16, c21.tealInk, 7))
      p.push(stat2ATxt(x, BEAM - 38, String(v), 12.5, c21.ink, 'middle', '700'))
      seen.add(x)
    }
    p.push(stat2ATxt(x, dy ?? 266, d, 12.5, c21.amber, 'middle', '700'))
  }
  // the balance receipt
  p.push(stat2ALine(90, 306, 678, 306, c21.sep, 1.4))
  p.push(stat2ATxt(200, 324, 'left arm: −3 − 1 − 2 − 4 − 1 = −11', 12.5, c21.tealInk, 'middle', '600'))
  p.push(stat2ATxt(540, 324, 'right arm: 1 + 3 + 2 + 5 = +11', 12.5, c21.tealInk, 'middle', '600'))
  return stat2ASvg(W, H, 'See-saw balance of dataset D1: ten dots on a beam pivoting at the mean 6, with all ten deviation arms labelled, negative arm minus 11 balancing positive arm plus 11', p)
}

/* ------------------------------------------------------------------ */
/* F2 — the three-methods ladder of D2: direct, assumed-mean and       */
/* step-deviation rails, each landing on the same arrow 30.75          */
/* ------------------------------------------------------------------ */
const stat2ALadderFig = (): string => {
  const W = 680, H = 320
  const p: string[] = []
  p.push(stat2ATxt(340, 26, 'three roads to one mean: the D2 ladder', 13, c21.ink, 'middle', '700'))
  const rail = (y: number, name: string, work: string): void => {
    p.push(stat2ARail(40, y, 480, 56, c21.panel, c21.green, 1.8))
    p.push(stat2ATxt(60, y + 24, name, 12.5, c21.ink, 'start', '700'))
    p.push(stat2ATxt(60, y + 44, work, 12, c21.tealInk, 'start', '600'))
    p.push(stat2AArrow(528, y + 28, 576, y + 28, c21.orange, 2.4))
    p.push(stat2ABar(584, y + 8, 88, 40, c21.panel2, c21.orange, 2))
    p.push(stat2ATxt(628, y + 33, '30.75', 14, c21.orange, 'middle', '700'))
  }
  rail(52, 'direct method', 'Σfx = 1230,  mean = 1230 ÷ 40')
  rail(138, 'assumed-mean method, A = 25', 'Σfd = 230,  mean = 25 + 230 ÷ 40')
  rail(224, 'step-deviation method, h = 10', 'Σfu = 23,  mean = 25 + (23 ÷ 40) × 10')
  p.push(stat2ATxt(340, 308, 'every road lands on the same number — the crafts differ in labour, never in result', 12, c21.teal, 'middle', '600'))
  return stat2ASvg(W, H, 'Three-methods ladder for grouped dataset D2: the direct, assumed-mean and step-deviation rails each ending in an arrow at the same mean 30.75', p)
}

/* ------------------------------------------------------------------ */
/* F3 — the weighted-vs-simple contrast bars (D3): bar widths are the  */
/* credits, the 4-credit 78 bar is shaded, the two means as lines      */
/* ------------------------------------------------------------------ */
const stat2AWeightedFig = (): string => {
  const W = 680, H = 372
  const Y = (g: number): number => 320 - (g - 70) * 12 // 85 -> 140, 78 -> 204, 92 -> 36
  const p: string[] = []
  p.push(stat2ATxt(340, 26, 'the weighted mean: credits are the levers', 13, c21.ink, 'middle', '700'))
  // reference mean lines (drawn first, bars render translucently over them)
  p.push(stat2ALine(50, Y(85), 560, Y(85), c21.tealInk, 1.8, '7 5'))
  p.push(stat2ALine(50, Y(84.3), 560, Y(84.3), c21.orange, 1.8, '2 5'))
  p.push(stat2ATxt(566, Y(85) - 4, 'simple 85', 12, c21.tealInk, 'start', '700'))
  p.push(stat2ATxt(566, Y(84.3) + 22, 'weighted 84.3', 12, c21.orange, 'start', '700'))
  // axis + three grade bars, width proportional to credits (3, 4, 3)
  p.push(stat2ALine(50, 320, 460, 320, c21.green, 2.5))
  p.push(stat2ABar(70, Y(85), 84, 320 - Y(85), c21.teal, c21.tealInk, 1.8, 0.75))
  p.push(stat2ATxt(112, Y(85) + 24, '85', 13, c21.white, 'middle', '700'))
  p.push(stat2ABar(186, Y(78), 112, 320 - Y(78), c21.panel2, c21.orange, 2.2))
  p.push(stat2ATxt(242, Y(78) + 24, '78', 13, c21.orange, 'middle', '700'))
  p.push(stat2ABar(330, Y(92), 84, 320 - Y(92), c21.teal, c21.tealInk, 1.8, 0.75))
  p.push(stat2ATxt(372, Y(92) + 24, '92', 13, c21.white, 'middle', '700'))
  p.push(stat2ATxt(112, 342, '3 credits', 11.5, c21.ink, 'middle', '600'))
  p.push(stat2ATxt(242, 342, '4 credits', 11.5, c21.orange, 'middle', '700'))
  p.push(stat2ATxt(372, 342, '3 credits', 11.5, c21.ink, 'middle', '600'))
  p.push(stat2ATxt(340, 364, 'the shaded 4-credit 78 drags the weighted mean 0.7 below the simple 85', 12, c21.teal, 'middle', '600'))
  return stat2ASvg(W, H, 'Weighted versus simple mean for dataset D3: three grade bars 85, 78 and 92 with widths equal to their credits, the 4-credit 78 shaded, dashed lines at the simple mean 85 and the weighted mean 84.3', p)
}

/* ------------------------------------------------------------------ */
/* F4 — the outlier-pull strip: [4, 6, 8, 7, 10] has mean 7; the       */
/* orange 20 replacing the 10 drags the green mean-marker to 9         */
/* ------------------------------------------------------------------ */
const stat2AOutlierFig = (): string => {
  const W = 740, H = 270
  const X = (v: number): number => 60 + 28 * (v - 2) // v = 2 .. 22
  const p: string[] = []
  p.push(stat2ATxt(370, 26, 'the outlier pull: one 20 drags the mean from 7 to 9', 13, c21.ink, 'middle', '700'))
  p.push(stat2ALine(50, 150, 640, 150, c21.green, 2.5))
  p.push(stat2ATxt(60, 172, '2', 11.5, c21.teal, 'middle', '600'))
  p.push(stat2ATxt(620, 172, '22', 11.5, c21.teal, 'middle', '600'))
  // the five original values
  for (const v of [4, 6, 7, 8, 10]) {
    p.push(stat2ADot(X(v), 134, c21.tealInk, 6))
    p.push(stat2ATxt(X(v), 112, String(v), 12.5, c21.ink, 'middle', '700'))
  }
  // the intruder
  p.push(stat2ALine(X(20), 141, X(20), 150, c21.orange, 1.6, '3 3'))
  p.push(stat2ADot(X(20), 134, c21.orange, 7))
  p.push(stat2ATxt(X(20), 112, '20', 12.5, c21.orange, 'middle', '700'))
  // the mean markers, old and new, with the pull arrow
  p.push(stat2ARing(200, 186, c21.green, 11))
  p.push(stat2AArrow(213, 186, 243, 186, c21.orange, 2.6))
  p.push(stat2ARing(256, 186, c21.orange, 11))
  p.push(stat2ATxt(200, 216, 'mean 7', 12.5, c21.green, 'middle', '700'))
  p.push(stat2ATxt(256, 244, 'mean 9', 12.5, c21.orange, 'middle', '700'))
  p.push(stat2ATxt(470, 216, 'the ten-sum grows 35 → 45, so the mean moves (20 − 10) ÷ 5 = 2', 12, c21.teal, 'middle', '600'))
  return stat2ASvg(W, H, 'Outlier pull strip: five values 4, 6, 7, 8, 10 with mean 7; replacing the 10 by an orange 20 drags the mean marker along the line from 7 to 9', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S1 (Ex6) — the u ladder: d column ÷ h = 10          */
/* ------------------------------------------------------------------ */
const stat2AULadderFig = (): string => {
  const W = 640, H = 210
  const p: string[] = []
  p.push(stat2ATxt(320, 24, 'the u ladder: divide every d by h = 10', 12.5, c21.ink, 'middle', '700'))
  p.push(stat2ATxt(40, 86, 'd', 13, c21.ink, 'middle', '700'))
  p.push(stat2ATxt(40, 148, 'u', 13, c21.orange, 'middle', '700'))
  const dvals = ['−20', '−10', '0', '10', '20', '30']
  const uvals = ['−2', '−1', '0', '1', '2', '3']
  for (let i = 0; i < 6; i++) {
    const x = 70 + 88 * i
    p.push(stat2ABar(x, 62, 76, 36, c21.panel, c21.green, 1.6))
    p.push(stat2ATxt(x + 38, 86, dvals[i]!, 12.5, c21.ink, 'middle', '600'))
    p.push(stat2AArrow(x + 38, 102, x + 38, 120, c21.amber, 1.8))
    p.push(stat2ABar(x, 124, 76, 36, c21.panel2, c21.orange, 1.6))
    p.push(stat2ATxt(x + 38, 148, uvals[i]!, 12.5, c21.orange, 'middle', '700'))
  }
  p.push(stat2ATxt(320, 190, 'f = 4, 6, 10, 8, 7, 5, so Σfu = −8 − 6 + 0 + 8 + 14 + 15 = 23', 12, c21.tealInk, 'middle', '600'))
  return stat2ASvg(W, H, 'The u ladder for exercise 6: the d column minus 20 to 30 divided by h 10 gives the u column minus 2 to 3, with the frequencies and sum of fu equal to 23', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S2 (Ex7) — the weighted-contrast bars               */
/* ------------------------------------------------------------------ */
const stat2AWeightMiniFig = (): string => {
  const W = 560, H = 240
  const Y = (g: number): number => 190 - (g - 60) * 6 // 72 -> 118, 86 -> 34
  const p: string[] = []
  p.push(stat2ATxt(280, 24, 'the weighted verdict: 0.3 and 0.7 are the levers', 12.5, c21.ink, 'middle', '700'))
  p.push(stat2ALine(40, Y(79), 430, Y(79), c21.tealInk, 1.6, '6 4'))
  p.push(stat2ALine(40, Y(81.8), 430, Y(81.8), c21.orange, 1.8, '2 4'))
  p.push(stat2ATxt(438, Y(79) + 16, 'simple 79', 12, c21.tealInk, 'start', '600'))
  p.push(stat2ATxt(438, Y(81.8) - 6, 'mean 81.8', 12, c21.orange, 'start', '700'))
  p.push(stat2ALine(40, 190, 460, 190, c21.green, 2.2))
  p.push(stat2ABar(90, Y(72), 84, 190 - Y(72), c21.teal, c21.tealInk, 1.6, 0.75))
  p.push(stat2ATxt(132, Y(72) + 22, '72', 12.5, c21.white, 'middle', '700'))
  p.push(stat2ABar(240, Y(86), 196, 190 - Y(86), c21.panel2, c21.orange, 2))
  p.push(stat2ATxt(338, Y(86) + 22, '86', 12.5, c21.orange, 'middle', '700'))
  p.push(stat2ATxt(132, 208, 'weight 0.3', 11.5, c21.ink, 'middle', '600'))
  p.push(stat2ATxt(338, 208, 'weight 0.7', 11.5, c21.orange, 'middle', '700'))
  p.push(stat2ATxt(280, 232, '0.3 × 72 + 0.7 × 86 = 21.6 + 60.2 = 81.8', 11.5, c21.tealInk, 'middle', '600'))
  return stat2ASvg(W, H, 'Weighted contrast bars for exercise 7: bar 72 carrying weight 0.3 and bar 86 carrying weight 0.7, with dashed lines at the simple 79 and the weighted 81.8', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S3 (Ex8) — the balance fragment: the arms cancel    */
/* ------------------------------------------------------------------ */
const stat2ABalanceFig = (): string => {
  const W = 620, H = 200
  const p: string[] = []
  p.push(stat2ATxt(310, 24, 'the missing deviation: the arms must cancel', 12.5, c21.ink, 'middle', '700'))
  p.push(stat2ALine(60, 100, 560, 100, c21.green, 2.5))
  p.push(`<polygon points="310,102 296,126 324,126" fill="${c21.amber}" stroke="${c21.orange}" stroke-width="1.6"/>`)
  const arms: Array<[number, string, string]> = [
    [130, '−4', c21.tealInk], [210, '−1', c21.tealInk], [290, 'x = ?', c21.orange], [410, '2', c21.tealInk], [470, '6', c21.tealInk],
  ]
  for (const [x, lab, col] of arms) {
    p.push(stat2ADot(x, 88, col === c21.orange ? c21.orange : c21.tealInk, 6))
    p.push(stat2ATxt(x, 66, lab, 12.5, col, 'middle', '700'))
  }
  p.push(stat2ATxt(170, 152, 'left so far: −5', 12, c21.tealInk, 'middle', '600'))
  p.push(stat2ATxt(440, 152, 'right: +8', 12, c21.tealInk, 'middle', '600'))
  p.push(stat2ATxt(310, 182, '−5 + 8 + x = 0, so x = −3', 12.5, c21.orange, 'middle', '700'))
  return stat2ASvg(W, H, 'Balance fragment for exercise 8: known deviations minus 4, minus 1, 2 and 6 on a beam with one missing arm x; the arms cancel only when x equals minus 3', p)
}

/* ================================================================== */
/* LESSON 2.1 — The Mean, Ungrouped and Grouped                         */
/* ================================================================== */


/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* stat2B SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, never a hyphen before a digit)              */
/* ------------------------------------------------------------------ */
const stat2BR = (v: number): number => Math.round(v * 10) / 10

const stat2BTxt = (
  x: number, y: number, s: string,
  size = 13, color = c21.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${stat2BR(x)}" y="${stat2BR(y)}" font-family="${f21}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat2BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c21.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${stat2BR(x1)}" y1="${stat2BR(y1)}" x2="${stat2BR(x2)}" y2="${stat2BR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat2BDot = (x: number, y: number, color = c21.tealInk, r = 5): string =>
  `<circle cx="${stat2BR(x)}" cy="${stat2BR(y)}" r="${r}" fill="${color}"/>`

const stat2BRing = (x: number, y: number, color = c21.orange, r = 11): string =>
  `<circle cx="${stat2BR(x)}" cy="${stat2BR(y)}" r="${r}" fill="none" stroke="${color}" stroke-width="2.5"/>`

const stat2BBar = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8,
): string =>
  `<rect x="${stat2BR(x)}" y="${stat2BR(y)}" width="${stat2BR(w)}" height="${stat2BR(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat2BRail = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8,
): string =>
  `<rect x="${stat2BR(x)}" y="${stat2BR(y)}" width="${stat2BR(w)}" height="${stat2BR(h)}" rx="10" fill="${fill}" fill-opacity="0.6" stroke="${stroke}" stroke-width="${sw}"/>`

const stat2BHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const q1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const q2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${stat2BR(x)},${stat2BR(y)} ${q1[0]!.toFixed(1)},${q1[1]!.toFixed(1)} ${q2[0]!.toFixed(1)},${q2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat2BArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c21.orange, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat2BLine(x1, y1, x2, y2, color, w, dash) + stat2BHead(x2, y2, a, color, 8.5)
}

const stat2BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE PINNED DATASETS — every number computed in code, never          */
/* eyeballed (the verify engine recomputes them all)                   */
/* ------------------------------------------------------------------ */
/* D4 — eleven raw readings (odd n = 11): the median by position       */
const D4 = [2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5]
const D4S = [...D4].sort((a, b) => a - b) // [1, 2, 3, 4, 5, 5, 5, 6, 8, 9, 12]
/* D5 — ten readings (even n = 10): the middle-pair rule               */
const D5 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 15]
/* D6 — marks of 40 students grouped in five classes of width 10       */
const D6CLS = ['10–20', '20–30', '30–40', '40–50', '50–60']
const D6F = [5, 7, 10, 11, 7]
const D6CF = [5, 12, 22, 33, 40]
/* D8 — the bimodal honesty frame: two clusters, two modes             */
const BIMOD8 = [1, 2, 2, 3, 7, 8, 8, 9]

/* ------------------------------------------------------------------ */
/* F1 — the sorted strip of D4: the 6th position ringed, the outlier   */
/* 12 marked at the far right                                          */
/* ------------------------------------------------------------------ */
const stat2BFigMedianStrip = (): string => {
  const W = 780, H = 252
  const X = (v: number): number => 60 + 52 * v
  const ay = 148
  const p: string[] = []
  p.push(stat2BTxt(390, 24, 'D4 sorted: eleven values, one position — the median lives at rank 6', 13, c21.ink, 'middle', '700'))
  p.push(stat2BLine(50, ay, 720, ay, c21.teal, 2))
  // single dots at their values; the three 5s stack upward
  const singles: Array<[number, string]> = [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [6, '8'], [8, '9'], [9, '10']]
  for (const [v, lab] of singles) {
    const x = X(v)
    p.push(stat2BDot(x, ay, c21.tealInk, 5))
    p.push(stat2BTxt(x, ay - 18, lab, 11.5, c21.amber, 'middle', '700'))
    p.push(stat2BTxt(x, ay + 30, String(v), 12, c21.ink, 'middle', '700'))
  }
  // the 5 stack: ranks 5, 6, 7 bottom to top; the middle dot is the median
  const xs = X(5)
  p.push(stat2BDot(xs, ay, c21.tealInk, 5))
  p.push(stat2BDot(xs, ay - 12, c21.tealInk, 5))
  p.push(stat2BDot(xs, ay - 24, c21.tealInk, 5))
  p.push(stat2BRing(xs, ay - 12, c21.orange, 12))
  p.push(stat2BTxt(xs - 30, ay + 9, '5', 11.5, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(xs - 30, ay - 10, '6', 11.5, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(xs - 30, ay - 30, '7', 11.5, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(xs, ay + 30, '5', 12, c21.ink, 'middle', '700'))
  p.push(stat2BLine(xs, ay - 56, xs, ay - 40, c21.tealInk, 1.6, '4 4'))
  p.push(stat2BTxt(xs, ay - 64, 'the median: rank 6 of 11 = 5', 12.5, c21.tealInk, 'middle', '700'))
  // the outlier
  p.push(stat2BDot(X(12), ay, c21.orange, 5.5))
  p.push(stat2BTxt(X(12), ay - 18, '11', 11.5, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(X(12), ay - 46, 'the outlier: 12', 12, c21.orange, 'middle', '700'))
  p.push(stat2BTxt(X(12), ay + 30, '12', 12, c21.ink, 'middle', '700'))
  p.push(stat2BTxt(390, ay + 64, 'n = 11, so the median sits at rank (n + 1) ÷ 2 = 6 — read it only after sorting', 12, c21.teal, 'middle', '600'))
  return stat2BSvg(W, H, 'Sorted strip of dataset D4: eleven dots in increasing order with the three 5s stacked, the rank 6 dot ringed as the median 5, and the outlier 12 marked orange at the far right', p)
}

/* ------------------------------------------------------------------ */
/* F2 — the even-n rule on D5: the middle pair 5 and 6 bracketed,      */
/* averaged to the dashed midpoint 5.5                                 */
/* ------------------------------------------------------------------ */
const stat2BFigEvenRule = (): string => {
  const W = 780, H = 238
  const X = (v: number): number => 56 + 44 * v
  const ay = 140
  const p: string[] = []
  p.push(stat2BTxt(390, 24, 'D5 sorted: ten values — when n is even, average the two middle values', 13, c21.ink, 'middle', '700'))
  p.push(stat2BLine(46, ay, 740, ay, c21.teal, 2))
  for (const v of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
    const x = X(v)
    p.push(stat2BDot(x, ay, c21.tealInk, 5))
    p.push(stat2BTxt(x, ay - 18, String([1, 2, 3, 4, 5, 6, 7, 8, 9].indexOf(v) + 1), 11.5, c21.amber, 'middle', '700'))
    p.push(stat2BTxt(x, ay + 30, String(v), 12, c21.ink, 'middle', '700'))
  }
  // the 10th value 15 sits far right, powerless over the middle pair
  p.push(stat2BDot(X(15), ay, c21.orange, 5.5))
  p.push(stat2BTxt(X(15), ay - 18, '10', 11.5, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(X(15), ay + 30, '15', 12, c21.ink, 'middle', '700'))
  p.push(stat2BTxt(X(15) - 40, ay - 46, 'the far 15', 12, c21.orange, 'middle', '700'))
  // the bracket over ranks 5 and 6
  p.push(stat2BRail(250, 58, 96, 32, c21.panel, c21.teal, 1.8))
  p.push(stat2BTxt(298, 48, 'ranks 5 and 6 of n = 10', 12, c21.tealInk, 'middle', '700'))
  // the midpoint: median 5.5
  p.push(stat2BLine(298, ay - 46, 298, ay - 12, c21.orange, 2, '4 4'))
  p.push(stat2BDot(298, ay, c21.orange, 6))
  p.push(stat2BTxt(430, 100, 'median = (5 + 6) ÷ 2 = 5.5', 12.5, c21.orange, 'start', '700'))
  p.push(stat2BTxt(390, ay + 72, 'the far 15 cannot touch the middle pair: the median stays 5.5 while the mean drifts to 6.0', 12, c21.teal, 'middle', '600'))
  return stat2BSvg(W, H, 'Even n rule on dataset D5: ten sorted dots with ranks 5 and 6 bracketed by a rail, the two middle values 5 and 6 averaged to the median 5.5 marked on the axis, and the far 15 powerless', p)
}

/* ------------------------------------------------------------------ */
/* F3 — the cumulative-frequency ladder of D6: five rising bars, the   */
/* dashed line at n ÷ 2 = 20 crossing ON the 30–40 bar                 */
/* ------------------------------------------------------------------ */
const stat2BFigLadder = (): string => {
  const W = 780, H = 380
  const base = 272
  const s = 5.2 // px per student
  const p: string[] = []
  p.push(stat2BTxt(390, 24, 'the cumulative-frequency ladder of D6: where the line n ÷ 2 = 20 first lands', 13, c21.ink, 'middle', '700'))
  for (let i = 0; i < 5; i++) {
    const x = 70 + i * 120
    const top = base - D6CF[i]! * s
    const med = i === 2
    p.push(stat2BBar(x, top, 96, base - top, med ? c21.panel2 : c21.panel, med ? c21.orange : c21.green, med ? 2.2 : 1.8))
    p.push(stat2BTxt(x + 48, top - 10, String(D6CF[i]!), 12, med ? c21.orange : c21.mid, 'middle', '700'))
    p.push(stat2BTxt(x + 48, base + 22, D6CLS[i]!, 12, med ? c21.orange : c21.ink, 'middle', med ? '700' : '600'))
  }
  // the n ÷ 2 level line
  p.push(stat2BLine(60, base - 20 * s, 660, base - 20 * s, c21.amber, 2, '7 5'))
  p.push(stat2BTxt(668, base - 20 * s + 4, 'n ÷ 2 = 20', 12, c21.amber, 'start', '700'))
  // the cf-before level entering the median class
  p.push(stat2BLine(150, base - 12 * s, 188, base - 12 * s, c21.teal, 1.8, '4 4'))
  p.push(stat2BTxt(144, base - 12 * s - 6, 'cf = 12', 11.5, c21.teal, 'end', '700'))
  // inside the median class: f bracket and the limits
  p.push(stat2BLine(320, 166, 320, 204, c21.orange, 2))
  p.push(stat2BTxt(332, 192, 'f = 10', 11.5, c21.orange, 'start', '700'))
  p.push(stat2BTxt(322, 264, 'L = 30', 11.5, c21.amber, 'start', '700'))
  p.push(stat2BArrow(316, 308, 400, 308, c21.amber, 2.2))
  p.push(stat2BTxt(358, 326, 'h = 10', 11.5, c21.amber, 'middle', '700'))
  // receipts
  p.push(stat2BTxt(390, 348, 'the median class 30–40: L = 30, cf = 12, f = 10, h = 10', 12.5, c21.tealInk, 'middle', '700'))
  p.push(stat2BTxt(390, 368, 'cf 12 &lt; 20 ≤ 22: the first bar over the line — median = 30 + ((20 − 12) ÷ 10) × 10 = 38', 12, c21.teal, 'middle', '600'))
  return stat2BSvg(W, H, 'Cumulative-frequency ladder of D6: five rising bars labelled 5, 12, 22, 33 and 40, a dashed line at n half equals 20 that first crosses the highlighted 30 to 40 bar, annotated with L 30, cf 12, f 10 and h 10, landing the median at 38', p)
}

/* ------------------------------------------------------------------ */
/* F4 — the histogram of D6 with the modal-bar geometry: the three     */
/* class tops 10, 11, 7 and the (1 ÷ 5) × 10 = 2 step landing at 42    */
/* ------------------------------------------------------------------ */
const stat2BFigModeHist = (): string => {
  const W = 780, H = 352
  const base = 258
  const s = 12 // px per student
  const p: string[] = []
  p.push(stat2BTxt(390, 24, 'the histogram of D6 and the modal-bar geometry: the pull lands the mode at 42', 13, c21.ink, 'middle', '700'))
  for (let i = 0; i < 5; i++) {
    const x = 80 + i * 124
    const top = base - D6F[i]! * s
    const mod = i === 3
    p.push(stat2BBar(x, top, 120, base - top, mod ? c21.panel2 : c21.panel, mod ? c21.orange : c21.green, mod ? 2.2 : 1.8))
    p.push(stat2BTxt(x + 60, top - 8, String(D6F[i]!), 12, mod ? c21.orange : c21.mid, 'middle', '700'))
    p.push(stat2BTxt(x + 60, base + 22, D6CLS[i]!, 12, mod ? c21.orange : c21.ink, 'middle', mod ? '700' : '600'))
  }
  // the interpolated peak inside the modal bar 40–50
  const xm = 452 + 2 * s // 42 sits 2 units (24 px) in from L = 40
  p.push(stat2BLine(xm, 130, xm, base, c21.teal, 2, '5 4'))
  p.push(stat2BTxt(584, 140, 'mode = 42', 12.5, c21.tealInk, 'start', '700'))
  p.push(stat2BArrow(458, 240, 472, 240, c21.amber, 2.4))
  p.push(stat2BTxt(448, 272, '40', 11.5, c21.amber, 'end', '700'))
  p.push(stat2BTxt(xm, 272, '42', 11.5, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(388, 210, '(11 − 10) ÷ 5 × 10 = 2', 11.5, c21.tealInk, 'middle', '700'))
  // receipts
  p.push(stat2BTxt(390, 312, 'the modal class 40–50: f0 = 10, f1 = 11, f2 = 7 → the denominator 2 × 11 − 10 − 7 = 5', 12.5, c21.tealInk, 'middle', '700'))
  p.push(stat2BTxt(390, 334, 'the peak splits the width in the ratio 1 : 4 — 2 units in from L = 40', 12, c21.teal, 'middle', '600'))
  return stat2BSvg(W, H, 'Histogram of D6 with bars 5, 7, 10, 11 and 7, the tallest 40 to 50 bar highlighted, the three neighbouring tops 10, 11 and 7 labelled, and the interpolated mode line landing at 42 inside the modal bar', p)
}

/* ------------------------------------------------------------------ */
/* S1 (Ex9) — the sorted-strip fragment of D4: read rank 6             */
/* ------------------------------------------------------------------ */
const stat2BSolStrip = (): string => {
  const W = 680, H = 196
  const X = (v: number): number => 36 + 50 * v
  const ay = 112
  const p: string[] = []
  p.push(stat2BTxt(340, 22, 'Ex9: D4 sorted — the median is read at a rank, not computed from values', 12.5, c21.ink, 'middle', '700'))
  p.push(stat2BLine(30, ay, 660, ay, c21.teal, 2))
  const singles: Array<[number, string]> = [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [6, '8'], [8, '9'], [9, '10']]
  for (const [v, rank] of singles) {
    const x = X(v)
    p.push(stat2BDot(x, ay, c21.tealInk, 4.5))
    p.push(stat2BTxt(x, ay - 16, rank, 11, c21.amber, 'middle', '700'))
    p.push(stat2BTxt(x, ay + 26, String(v), 11.5, c21.ink, 'middle', '700'))
  }
  const xs = X(5)
  p.push(stat2BDot(xs, ay, c21.tealInk, 4.5))
  p.push(stat2BDot(xs, ay - 11, c21.tealInk, 4.5))
  p.push(stat2BDot(xs, ay - 22, c21.tealInk, 4.5))
  p.push(stat2BRing(xs, ay - 11, c21.orange, 10))
  p.push(stat2BTxt(xs - 26, ay + 10, '5', 11, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(xs - 26, ay - 9, '6', 11, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(xs - 26, ay - 28, '7', 11, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(xs, ay + 26, '5', 11.5, c21.ink, 'middle', '700'))
  p.push(stat2BDot(X(12), ay, c21.orange, 5))
  p.push(stat2BTxt(X(12), ay + 26, '12', 11.5, c21.ink, 'middle', '700'))
  p.push(stat2BTxt(340, 172, 'n = 11 → (n + 1) ÷ 2 = 6: the 6th sorted value, 5, is the median', 12, c21.tealInk, 'middle', '600'))
  return stat2BSvg(W, H, 'Solution strip for exercise 9: dataset D4 sorted with ranks 1 to 11, the three 5s stacked and the rank 6 dot ringed, showing the median 5; the 12 stands orange at the far right', p)
}

/* ------------------------------------------------------------------ */
/* S2 (Ex6) — the cf-ladder fragment: n ÷ 2 = 14 lands on 15–25        */
/* ------------------------------------------------------------------ */
const stat2BSolLadder = (): string => {
  const W = 700, H = 312
  const base = 232
  const s = 6 // px per student
  const cls = ['5–15', '15–25', '25–35', '35–45']
  const f = [6, 8, 10, 4]
  const cf = [6, 14, 24, 28]
  const p: string[] = []
  p.push(stat2BTxt(350, 22, 'Ex6: the cf ladder — the line at n ÷ 2 = 14 lands on class 15–25', 12.5, c21.ink, 'middle', '700'))
  for (let i = 0; i < 4; i++) {
    const x = 46 + i * 152
    const top = base - cf[i]! * s
    const med = i === 1
    p.push(stat2BBar(x, top, 130, base - top, med ? c21.panel2 : c21.panel, med ? c21.orange : c21.green, med ? 2.2 : 1.8))
    p.push(stat2BTxt(x + 65, top - 8, String(cf[i]!), 11.5, med ? c21.orange : c21.mid, 'middle', '700'))
    p.push(stat2BTxt(x + 65, base + 22, cls[i]!, 12, med ? c21.orange : c21.ink, 'middle', med ? '700' : '600'))
  }
  p.push(stat2BLine(36, base - 14 * s, 600, base - 14 * s, c21.amber, 2, '7 5'))
  p.push(stat2BTxt(608, base - 14 * s + 4, 'n ÷ 2 = 14', 11.5, c21.amber, 'start', '700'))
  p.push(stat2BLine(150, base - 6 * s, 194, base - 6 * s, c21.teal, 1.8, '4 4'))
  p.push(stat2BTxt(96, base - 6 * s - 6, 'cf = 6', 11, c21.teal, 'end', '700'))
  p.push(stat2BLine(212, 154, 212, 190, c21.orange, 2))
  p.push(stat2BTxt(224, 176, 'f = 8', 11, c21.orange, 'start', '700'))
  p.push(stat2BTxt(173.6, 226.4, 'L = 15', 11, c21.amber, 'end', '700'))
  p.push(stat2BTxt(350, 288, 'median = 15 + ((14 − 6) ÷ 8) × 10 = 25', 12.5, c21.tealInk, 'middle', '700'))
  return stat2BSvg(W, H, 'Solution ladder for exercise 6: four rising bars labelled 6, 14, 24 and 28 with the dashed line at n half equals 14 grazing the top of the highlighted 15 to 25 bar, annotated with L 15, cf 6 and f 8, landing the median at 25', p)
}

/* ------------------------------------------------------------------ */
/* S3 (Ex7) — the modal-bar fragment: the pull lands at 16             */
/* ------------------------------------------------------------------ */
const stat2BSolModal = (): string => {
  const W = 640, H = 300
  const base = 218
  const s = 11 // px per student
  const cls = ['0–10', '10–20', '20–30']
  const f = [6, 9, 7]
  const p: string[] = []
  p.push(stat2BTxt(320, 22, 'Ex7: the modal bar 10–20 — the neighbour pull lands at 16', 12.5, c21.ink, 'middle', '700'))
  for (let i = 0; i < 3; i++) {
    const x = 56 + i * 180
    const top = base - f[i]! * s
    const mod = i === 1
    p.push(stat2BBar(x, top, 170, base - top, mod ? c21.panel2 : c21.panel, mod ? c21.orange : c21.green, mod ? 2.2 : 1.8))
    p.push(stat2BTxt(x + 85, top - 8, String(f[i]!), 11.5, mod ? c21.orange : c21.mid, 'middle', '700'))
    p.push(stat2BTxt(x + 85, base + 22, cls[i]!, 12, mod ? c21.orange : c21.ink, 'middle', mod ? '700' : '600'))
  }
  const xm = 236 + 6 * 17 // 16 sits 6 units in from L = 10
  p.push(stat2BLine(xm, 102, xm, base, c21.teal, 2, '5 4'))
  p.push(stat2BTxt(348, 94, 'mode = 16', 12, c21.tealInk, 'start', '700'))
  p.push(stat2BArrow(240, 200, 330, 200, c21.amber, 2.2))
  p.push(stat2BTxt(285, 188, '(3 ÷ 5) × 10 = 6', 11, c21.amber, 'middle', '700'))
  p.push(stat2BTxt(320, 272, 'mode = 10 + ((9 − 6) ÷ 5) × 10 = 16', 12.5, c21.tealInk, 'middle', '700'))
  p.push(stat2BTxt(320, 292, 'the denominator: 2 × 9 − 6 − 7 = 5', 11.5, c21.teal, 'middle', '600'))
  return stat2BSvg(W, H, 'Solution histogram for exercise 7: bars 6, 9 and 7 over classes 0 to 10, 10 to 20 and 20 to 30, the modal 10 to 20 bar highlighted with the dashed mode line landing at 16 and the pull arrow showing 6 units in from L 10', p)
}

/* ------------------------------------------------------------------ */
/* S4 (Ex11) — the bimodal shirt-size stacks: modes 7 and 8            */
/* ------------------------------------------------------------------ */
const stat2BSolBimodal = (): string => {
  const W = 620, H = 236
  const ay = 148
  const p: string[] = []
  p.push(stat2BTxt(310, 20, 'Ex11: shirt sizes — two clusters of nine, two honest modes', 12.5, c21.ink, 'middle', '700'))
  const sizes: Array<[number, number, boolean]> = [[6, 4, false], [7, 9, true], [8, 9, true], [9, 3, false]]
  for (const [v, fr, mode] of sizes) {
    const x = 80 + (v - 6) * 120
    for (let k = 0; k < fr; k++) p.push(stat2BDot(x, ay - k * 12, c21.mid, 4.5))
    if (mode) p.push(stat2BRing(x, ay - (fr - 1) * 12, c21.teal, 10))
    p.push(stat2BTxt(x, ay + 28, String(v), 12, mode ? c21.tealInk : c21.ink, 'middle', mode ? '700' : '600'))
  }
  p.push(stat2BTxt(310, 208, 'frequencies 4, 9, 9, 3 for sizes 6, 7, 8, 9 — the modes are 7 and 8', 12, c21.teal, 'middle', '600'))
  return stat2BSvg(W, H, 'Solution stacks for exercise 11: shirt sizes 6, 7, 8 and 9 with frequencies 4, 9, 9 and 3 drawn as dot stacks, the tops of the 7 and 8 stacks ringed as the two modes', p)
}

/* ================================================================== */
/* LESSON 2.2 — Median and Mode                                         */
/* ================================================================== */


/* ------------------------------------------------------------------ */
/* stat203 — lesson 2.3 "The Empirical Relation and Combined Means"    */
/* EXAM-GAP LANE RUN 2, statistics ch. 2, seat 13.                     */
/* Every number in this file is pinned in pin_check_stat201.py and     */
/* recomputed by v-stat203.ts before any prose was written.            */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* stat2C SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, never a hyphen before a digit)              */
/* ------------------------------------------------------------------ */
const r2 = (v: number): number => Math.round(v * 10) / 10

const stat2CTxt = (
  x: number, y: number, s: string,
  size = 12, color = c21.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2(x)}" y="${r2(y)}" font-family="${f21}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat2CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c21.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat2CDot = (x: number, y: number, color = c21.ink, r = 5): string =>
  `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r}" fill="${color}"/>`

const stat2CRing = (x: number, y: number, color = c21.amber, r = 6): string =>
  `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r}" fill="${c21.paper}" stroke="${color}" stroke-width="2"/>`

const stat2CBar = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, dash = '',
): string =>
  `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat2CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r2(x)},${r2(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat2CArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c21.orange, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat2CLine(x1, y1, x2, y2, color, w, dash) + stat2CHead(x2, y2, a, color, 8.5)
}

const stat2CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE PINNED FRAMES — every number computed in code, never eyeballed  */
/* ------------------------------------------------------------------ */
/* D6, 2.2's grouped table: classes 10–20(5) 20–30(7) 30–40(10)        */
/* 40–50(11) 50–60(7); n = 40; sum(fx) = 1480; mean 37; median 38;     */
/* mode 42 — the negative-skew ladder 37 < 38 < 42.                    */
const F6 = [5, 7, 10, 11, 7]
const MID6 = [15, 25, 35, 45, 55]
const FX6 = F6.map((f, i) => f * MID6[i]!) // [75, 175, 350, 495, 385]
const SFX6 = FX6.reduce((s, v) => s + v, 0) // 1480
const MEAN6 = SFX6 / 40 // 37
/* E3, the combined-mean frame: A (n = 30, mean 62), B (n = 20, mean 74) */
const N1 = 30, M1 = 62, N2 = 20, M2 = 74
const T1 = N1 * M1 // 1860
const T2 = N2 * M2 // 1480
const TM = T1 + T2 // 3340
const COMB = TM / (N1 + N2) // 66.8

/* ------------------------------------------------------------------ */
/* F1 — the skew law: two stacked number lines, one reading rule       */
/* ------------------------------------------------------------------ */
const stat2CSkewLawFig = (): string => {
  const W = 680, H = 430
  const p: string[] = []
  p.push(stat2CTxt(340, 26, 'the skew law: mean versus median decides the tail', 13, c21.ink, 'middle', '700'))
  // top line — D6, the negative (left) skew ladder
  p.push(stat2CLine(80, 170, 600, 170, c21.ink, 2.4))
  p.push(stat2CHead(600, 170, 0, c21.ink, 8.5))
  p.push(stat2CArrow(150, 158, 104, 158, c21.amber, 2, '5 4'))
  p.push(stat2CDot(202, 170, c21.teal))
  p.push(stat2CDot(218, 170, c21.green))
  p.push(stat2CDot(274, 170, c21.orange))
  p.push(stat2CTxt(202, 134, 'mean 37', 12, c21.teal))
  p.push(stat2CTxt(218, 108, 'median 38', 12, c21.green))
  p.push(stat2CTxt(274, 210, 'mode 42', 12, c21.orange))
  p.push(stat2CTxt(190, 244, 'negative (left) skew', 12, c21.ink, 'middle', '700'))
  // bottom line — D4, the positive (right) skew pair
  p.push(stat2CLine(80, 340, 600, 340, c21.ink, 2.4))
  p.push(stat2CHead(600, 340, 0, c21.ink, 8.5))
  for (const v of [4, 5, 6]) {
    const x = 100 + (v - 3) * 90
    p.push(stat2CLine(x, 334, x, 346, c21.ink, 1.4))
    p.push(stat2CTxt(x, 368, String(v), 11, c21.mid, 'middle', '500'))
  }
  p.push(stat2CDot(280, 340, c21.green))
  p.push(stat2CDot(320.9, 340, c21.teal))
  p.push(stat2CArrow(450, 328, 496, 328, c21.amber, 2, '5 4'))
  p.push(stat2CTxt(280, 304, 'median 5', 12, c21.green))
  p.push(stat2CTxt(321, 392, 'mean 60/11', 12, c21.teal))
  p.push(stat2CTxt(180, 414, 'positive (right) skew', 12, c21.ink, 'middle', '700'))
  return stat2CSvg(W, H, 'Two stacked number lines showing the skew law. On the marks table the ladder runs mean 37, median 38, mode 42, a negative left skew with the tail arrow pointing left. On the eleven readings the median 5 sits left of the mean 60 over 11, a positive right skew with the tail arrow pointing right.', p)
}

/* ------------------------------------------------------------------ */
/* F2 — the empirical relation as a two-step extrapolation             */
/* ------------------------------------------------------------------ */
const stat2CExtrapFig = (): string => {
  const W = 680, H = 310
  const p: string[] = []
  p.push(stat2CTxt(340, 24, 'the empirical relation as a two-step extrapolation', 13, c21.ink, 'middle', '700'))
  p.push(stat2CLine(80, 190, 620, 190, c21.ink, 2.4))
  p.push(stat2CHead(620, 190, 0, c21.ink, 8.5))
  p.push(stat2CDot(240, 190, c21.teal))
  p.push(stat2CDot(260, 190, c21.green))
  p.push(stat2CRing(300, 190, c21.amber))
  p.push(stat2CDot(340, 190, c21.orange))
  p.push(stat2CTxt(240, 150, 'mean 37', 12, c21.teal))
  p.push(stat2CTxt(260, 116, 'median 38', 12, c21.green))
  p.push(stat2CTxt(300, 228, 'predicted 40', 12, c21.amber))
  p.push(stat2CTxt(340, 266, 'actual 42', 12, c21.orange))
  p.push(stat2CTxt(340, 296, 'the median−mean gap steps once more; the honest error of 2 remains', 12, c21.tealInk, 'middle', '500'))
  return stat2CSvg(W, H, 'A number line with four markers: the mean 37 in teal, the median 38 in green, the predicted mode 40 as an open amber ring one more median minus mean gap past the median, and the actual mode 42 in orange beside it, showing the honest error of 2 marks.', p)
}

/* ------------------------------------------------------------------ */
/* F3 — the merge diagram: totals add, sizes add                       */
/* ------------------------------------------------------------------ */
const stat2CMergeFig = (): string => {
  const W = 680, H = 370
  const p: string[] = []
  p.push(stat2CTxt(340, 24, 'the merge diagram: totals add, sizes add', 13, c21.ink, 'middle', '700'))
  p.push(stat2CBar(50, 60, 210, 120, c21.panel, c21.green))
  p.push(stat2CTxt(155, 88, 'GROUP A', 13, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(155, 114, 'n = 30 students, mean 62', 12, c21.ink))
  p.push(stat2CTxt(155, 142, 'total = 30 × 62 = 1860', 12.5, c21.orange, 'middle', '700'))
  p.push(stat2CTxt(285, 126, '+', 14.5, c21.ink, 'middle', '700'))
  p.push(stat2CBar(310, 60, 210, 120, c21.panel, c21.green))
  p.push(stat2CTxt(415, 88, 'GROUP B', 13, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(415, 114, 'n = 20 students, mean 74', 12, c21.ink))
  p.push(stat2CTxt(415, 142, 'total = 20 × 74 = 1480', 12.5, c21.orange, 'middle', '700'))
  p.push(stat2CArrow(415, 190, 415, 222, c21.orange))
  p.push(stat2CBar(170, 226, 340, 110, c21.panel2, c21.orange, 2.4))
  p.push(stat2CTxt(340, 254, 'GROUP A + B — THE MERGED CLASS', 12.5, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(340, 282, 'n = 50, total = 3340', 12.5, c21.ink))
  p.push(stat2CTxt(340, 312, 'combined mean = 3340/50 = 66.8', 13, c21.orange, 'middle', '700'))
  p.push(stat2CTxt(340, 348, 'each group pays total = size × mean; the merge adds the totals and the sizes', 12, c21.tealInk, 'middle', '500'))
  return stat2CSvg(W, H, 'The merge diagram. Group A with 30 students at mean 62 pays total 1860; group B with 20 students at mean 74 pays total 1480; the merged class holds 50 students with total 3340 and combined mean 3340 over 50 equal to 66.8.', p)
}

/* ------------------------------------------------------------------ */
/* F4 — the naive 68 versus the true 66.8: the widths are the weights  */
/* ------------------------------------------------------------------ */
const stat2CContrastFig = (): string => {
  const W = 680, H = 400
  const p: string[] = []
  const yOf = (v: number): number => 340 - (v - 50) * 8
  p.push(stat2CTxt(340, 24, 'why the naive 68 lies: the sizes are the weights', 13, c21.ink, 'middle', '700'))
  for (const v of [60, 65, 70, 75]) {
    const y = yOf(v)
    p.push(stat2CLine(100, y, 600, y, c21.faint, 1.2))
    p.push(stat2CTxt(94, y + 4, String(v), 11, c21.mid, 'end', '500'))
  }
  p.push(stat2CLine(100, 340, 600, 340, c21.ink, 2.4))
  // the naive bar: two EQUAL segments (the sizes ignored), value 68
  p.push(stat2CBar(120, 196, 98, 144, c21.panel, c21.red, 2, '6 4'))
  p.push(stat2CBar(218, 196, 98, 144, c21.panel, c21.red, 2, '6 4'))
  p.push(stat2CTxt(169, 320, '62', 12, c21.ink))
  p.push(stat2CTxt(267, 320, '74', 12, c21.ink))
  p.push(stat2CTxt(218, 184, 'naive: (62 + 74)/2 = 68', 12, c21.red, 'middle', '700'))
  // the true bar: segments 117.6 and 78.4 wide (30 and 20 students), value 66.8
  p.push(stat2CBar(380, 205.6, 117.6, 134.4, c21.panel2, c21.green))
  p.push(stat2CBar(497.6, 205.6, 78.4, 134.4, c21.panel2, c21.green))
  p.push(stat2CTxt(438.8, 320, '62', 12, c21.ink))
  p.push(stat2CTxt(536.8, 320, '74', 12, c21.ink))
  p.push(stat2CTxt(478, 194, 'true: weigh by size = 66.8', 12, c21.green, 'middle', '700'))
  p.push(stat2CTxt(340, 368, 'mean value', 11.5, c21.tealInk, 'middle', '500'))
  p.push(stat2CTxt(340, 392, 'both bars span 196 px; the split 98/98 versus 117.6/78.4 is the whole fraud', 12, c21.tealInk, 'middle', '500'))
  return stat2CSvg(W, H, 'Two contrast bars on a mean-value scale. The naive bar of value 68 is split into two equal 50 50 segments for the means 62 and 74. The true bar of value 66.8 is split 30 to 20, segment widths 117.6 and 78.4, so the larger slower group weighs more and the true mean sits lower.', p)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the D6 ladder fragment                        */
/* ------------------------------------------------------------------ */
const stat2CLadderFrag = (): string => {
  const W = 660, H = 170
  const p: string[] = []
  p.push(stat2CTxt(330, 24, 'the D6 ladder: 37, 38, 42 in rank order', 13, c21.ink, 'middle', '700'))
  p.push(stat2CLine(50, 96, 610, 96, c21.ink, 2.2))
  p.push(stat2CHead(610, 96, 0, c21.ink, 8.5))
  p.push(stat2CDot(252, 96, c21.teal, 4.5))
  p.push(stat2CDot(288, 96, c21.green, 4.5))
  p.push(stat2CDot(408, 96, c21.orange, 4.5))
  p.push(stat2CTxt(252, 64, '37', 12, c21.teal))
  p.push(stat2CTxt(288, 64, '38', 12, c21.green))
  p.push(stat2CTxt(408, 64, '42', 12, c21.orange))
  p.push(stat2CTxt(330, 148, 'mean, then median, then mode: the tail sits left', 12, c21.tealInk, 'middle', '500'))
  return stat2CSvg(W, H, 'The D6 ladder as a number line: the mean 37 in teal, the median 38 in green and the mode 42 in orange, in that rank order, so the tail sits to the left and the skew is negative.', p)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the two-section merge fragment                */
/* ------------------------------------------------------------------ */
const stat2CMergeFrag = (): string => {
  const W = 660, H = 330
  const p: string[] = []
  p.push(stat2CTxt(330, 22, 'the two-section merge', 13, c21.ink, 'middle', '700'))
  p.push(stat2CBar(40, 46, 190, 100, c21.panel, c21.green))
  p.push(stat2CTxt(135, 72, 'SECTION A', 12, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(135, 96, 'n = 40, mean 55', 12, c21.ink))
  p.push(stat2CTxt(135, 122, 'total 40 × 55 = 2200', 12, c21.orange, 'middle', '700'))
  p.push(stat2CTxt(247, 100, '+', 14.5, c21.ink, 'middle', '700'))
  p.push(stat2CBar(266, 46, 190, 100, c21.panel, c21.green))
  p.push(stat2CTxt(361, 72, 'SECTION B', 12, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(361, 96, 'n = 10, mean 85', 12, c21.ink))
  p.push(stat2CTxt(361, 122, 'total 10 × 85 = 850', 12, c21.orange, 'middle', '700'))
  p.push(stat2CArrow(330, 154, 330, 180, c21.orange))
  p.push(stat2CBar(170, 180, 320, 100, c21.panel2, c21.orange, 2.4))
  p.push(stat2CTxt(330, 206, 'A + B MERGED', 12.5, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(330, 232, 'n = 50, total 3050', 12.5, c21.ink))
  p.push(stat2CTxt(330, 260, 'true mean = 3050/50 = 61', 13, c21.orange, 'middle', '700'))
  p.push(stat2CTxt(330, 306, 'the naive (55 + 85)/2 = 70 runs 9 marks high', 12, c21.red, 'middle', '700'))
  return stat2CSvg(W, H, 'The two-section merge fragment: section A with 40 students at mean 55 pays 2200, section B with 10 students at mean 85 pays 850, the merge holds 50 students with total 3050 and true mean 61, while the naive 70 runs 9 marks high.', p)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the extrapolation fragment                    */
/* ------------------------------------------------------------------ */
const stat2CExtrapFrag = (): string => {
  const W = 660, H = 200
  const p: string[] = []
  p.push(stat2CTxt(330, 24, 'the empirical prediction on the D6 table', 13, c21.ink, 'middle', '700'))
  p.push(stat2CDot(90, 44, c21.teal, 4.5))
  p.push(stat2CTxt(103, 48, 'mean', 11.5, c21.ink, 'start', '600'))
  p.push(stat2CDot(150, 44, c21.green, 4.5))
  p.push(stat2CTxt(163, 48, 'median', 11.5, c21.ink, 'start', '600'))
  p.push(stat2CRing(225, 44, c21.amber, 5))
  p.push(stat2CTxt(238, 48, 'predicted', 11.5, c21.ink, 'start', '600'))
  p.push(stat2CDot(320, 44, c21.orange, 4.5))
  p.push(stat2CTxt(333, 48, 'actual', 11.5, c21.ink, 'start', '600'))
  p.push(stat2CLine(50, 110, 610, 110, c21.ink, 2.2))
  p.push(stat2CHead(610, 110, 0, c21.ink, 8.5))
  p.push(stat2CLine(216, 110, 260, 110, c21.amber, 3.5, '5 4'))
  p.push(stat2CLine(260, 110, 304, 110, c21.red, 3.5, '5 4'))
  p.push(stat2CDot(194, 110, c21.teal, 4.5))
  p.push(stat2CDot(216, 110, c21.green, 4.5))
  p.push(stat2CRing(260, 110, c21.amber, 5))
  p.push(stat2CDot(304, 110, c21.orange, 4.5))
  p.push(stat2CTxt(194, 84, '37', 12, c21.teal))
  p.push(stat2CTxt(216, 84, '38', 12, c21.green))
  p.push(stat2CTxt(260, 84, '40', 12, c21.amber))
  p.push(stat2CTxt(304, 84, '42', 12, c21.orange))
  p.push(stat2CTxt(330, 150, 'predicted 40, actual 42 — an honest error of 2', 12, c21.tealInk, 'middle', '500'))
  return stat2CSvg(W, H, 'The extrapolation fragment on the D6 table: mean 37, median 38, the predicted mode 40 as an open ring one gap past the median, and the actual mode 42, with the honest error of 2 marked in red between 40 and 42.', p)
}

/* ------------------------------------------------------------------ */
/* S4 — solution figure: the before-and-after merge fragment           */
/* ------------------------------------------------------------------ */
const stat2CBeforeAfterFrag = (): string => {
  const W = 660, H = 330
  const p: string[] = []
  p.push(stat2CTxt(330, 22, 'the before-and-after merge', 13, c21.ink, 'middle', '700'))
  p.push(stat2CBar(40, 46, 200, 100, c21.panel, c21.green))
  p.push(stat2CTxt(140, 72, 'ORIGINAL CLASS', 12, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(140, 96, 'n = 50, mean 66.8', 12, c21.ink))
  p.push(stat2CTxt(140, 122, 'total 50 × 66.8 = 3340', 12, c21.orange, 'middle', '700'))
  p.push(stat2CTxt(255, 100, '+', 14.5, c21.ink, 'middle', '700'))
  p.push(stat2CBar(272, 46, 190, 100, c21.panel, c21.green))
  p.push(stat2CTxt(367, 72, 'NEWCOMERS', 12, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(367, 96, 'n = 10, mean 40', 12, c21.ink))
  p.push(stat2CTxt(367, 122, 'total 10 × 40 = 400', 12, c21.orange, 'middle', '700'))
  p.push(stat2CArrow(330, 154, 330, 180, c21.orange))
  p.push(stat2CBar(170, 180, 320, 100, c21.panel2, c21.orange, 2.4))
  p.push(stat2CTxt(330, 206, 'THE MERGED 60', 12.5, c21.ink, 'middle', '700'))
  p.push(stat2CTxt(330, 232, 'total 3340 + 400 = 3740', 12.5, c21.ink))
  p.push(stat2CTxt(330, 260, 'mean 3740/60 = 187/3 ≈ 62.33', 13, c21.orange, 'middle', '700'))
  p.push(stat2CTxt(330, 306, 'the ten newcomers pull the mean down from 66.8', 12, c21.tealInk, 'middle', '500'))
  return stat2CSvg(W, H, 'The before-and-after merge fragment: the original class of 50 students at mean 66.8 pays 3340, ten newcomers at mean 40 pay 400, and the merged 60 students carry total 3740, giving mean 3740 over 60 equal to 187 over 3, about 62.33.', p)
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */

export const lessonStat201: Lesson = {
  id: 'stat-the-mean-ungrouped-and-grouped',
  number: '2.1',
  title: 'The Mean, Ungrouped and Grouped',
  concepts: [
    'arithmetic mean',
    'the deviation identity',
    'assumed mean',
    'step deviation',
    'class mark',
    'grouped frequency table',
    'weighted mean',
    'open-ended class',
  ],
  objectives: [
    'Compute the arithmetic mean of an ungrouped dataset, state it formally, and verify the deviation identity $\\sum (x - \\bar{x}) = 0$ on the data',
    'Derive and apply the assumed-mean craft $\\bar{x} = A + \\frac{\\sum d}{n}$ and its scaled form, the step-deviation method $\\bar{x} = A + h \\cdot \\frac{\\sum fu}{n}$',
    'Build a grouped frequency table with class marks and compute the mean of grouped data by all three methods, checking that they agree',
    'Compute a weighted mean $\\bar{x}_w = \\frac{\\sum wx}{\\sum w}$ and tell honest weights (credits, probabilities, group sizes) from fraudulent ones',
    'Diagnose the failure modes of the mean: outlier pull, open-ended classes, and the nonsense of averaging nominal codes',
  ],
  prerequisites: ['stat-populations-samples-data-types', 'fm-mean-median-and-mode'],
  sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Shape to Centre: Pricing the Data' },
    {
      kind: 'para',
      text: 'Chapter 1 taught data to speak its shape: Lesson 1.1 sorted the vocabulary of populations, samples and variables, Lesson 1.2 folded forty raw heights into a frequency distribution and drew its histogram, polygon and ogive, and Lesson 1.3 trained the eye to read skew, peaks and gaps off the curves. Shape, however, is only the first half of the story. Sooner or later every serious question about a dataset collapses to a single number: How long does this student really study? What is the typical mark of this class? Which course record is better, and by how much? This chapter prices the centre of the distribution, and this lesson builds its principal instrument, the arithmetic mean.',
    },
    {
      kind: 'para',
      text: 'The mean is not a stranger. Foundation Mathematics 10.4 defined it as the value obtained by dividing the sum of the observations by their number, and used it on small censuses; that first definition remains exactly correct and is recalled, not re-taught. What is new here is the upgrade. The mean now becomes a computed instrument with three working crafts — the direct method, the assumed-mean method and the step-deviation method — each engineered to reduce the arithmetic labour of the last, and each verified to land on the same number. It also becomes an instrument with honest failure modes: a single outlier can drag it, an open-ended class table can make it undefinable without an assumption, and feeding it nominal codes produces a number that means nothing. An instrument worth trusting is an instrument whose limits are written down.',
    },
    {
      kind: 'para',
      text: 'Three datasets run through the whole lesson like threads through a loom. D1 is the weekly study hours of ten students — ten small whole numbers on which every craft can be watched in full. D2 is the marks of 40 students already folded into a grouped frequency table, the standard examination habitat of the mean. D3 is a credit-weighted grade record, three courses of unequal weight, where the mean of the raw values and the honest mean of the record disagree — 84.3 against 85 — and the disagreement is the whole point. Every number printed in this lesson is computed, re-computed and cross-checked; the exercises then turn the same crafts loose on fifteen questions graded L1 to L6.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the mean deserves three crafts',
      text: 'The mean of ten two-digit numbers is a fifteen-second sum. The mean of forty class marks is a different labour: multiply each mark by its frequency, add the products, divide. The assumed-mean and step-deviation crafts exist because the multiplications can be made smaller — not because the answer changes. In an examination the saving is real marks; in practice it is the habit of checking that three roads, walked honestly, arrive at one destination.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the mean, ungrouped, formally                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Mean of Ungrouped Data, Formally' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The arithmetic mean',
      text: 'A dataset of $n$ observations $x_1, x_2, \\ldots, x_n$ is said to have arithmetic mean $\\bar{x}$ equal to the sum of the observations divided by their number. Thus, in symbols, $\\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n} = \\frac{x_1 + x_2 + \\cdots + x_n}{n}$. The mean is defined only for data in which addition is meaningful — numerical data, ordinal scores, never bare names.',
    },
    {
      kind: 'para',
      text: 'Compute the mean of D1 and watch the definition work. The weekly study hours of the ten students, in the order they were collected, are 3, 5, 7, 4, 6, 2, 9, 8, 5 and 11. The sum runs $3 + 5 + 7 + 4 + 6 + 2 + 9 + 8 + 5 + 11 = 60$, the count is $n = 10$, and the mean is $\\bar{x} = \\frac{60}{10} = 6$ hours — a whole number, by the kindness of the data rather than by law. Nothing in the definition guarantees a whole answer; means may be fractional, and Exercise 2 will produce 5.5 from the first ten natural numbers without embarrassment. The mean need not even be one of the observations: no student studies exactly 6 hours in this list, yet 6 hours is the honest centre of the list.',
    },
    {
      kind: 'para',
      text: 'OpenStax gives the mean a physical picture that is worth more than its brevity suggests: the mean is the balance point of the data. Place the ten observations as equal weights on a number line, and the line tilts until it rests on a knife-edge support at $\\bar{x}$. Values below the mean pull down on their side with force proportional to how far they sit below it; values above pull up likewise; the support settles exactly where the pulls cancel. Figure F1 draws this see-saw for D1: the beam pivots at 6, each value hangs at its position, and the arm of each value — its signed distance from the pivot — is printed beneath it. The arms on the left, $-3, -1, -2, -4$ and $-1$, sum to $-11$; the arms on the right, $1, 3, 2$ and $5$, sum to $+11$; the beam balances. That cancellation is not luck. It is a theorem, and it is proved in the next section.',
    },
    { kind: 'figure', caption: 'Figure F1 — the see-saw balance of D1. Each of the ten values rides the beam at its own position; the pivot settles at the mean 6, where the signed deviation arms (−3, −1, 1, −2, 0, −4, 3, 2, −1, 5) cancel exactly. The two 5s stack at the same point, as do their arms.', svg: stat2ASeesawFig() },
    {
      kind: 'para',
      text: 'One more piece of grammar, carried over from Lesson 1.1 and now load-bearing: the mean of a sample is a statistic, written $\\bar{x}$ (x-bar), while the mean of a whole population is a parameter, written $\\mu$ (mu). The ten students are a sample of their school, so 6 is $\\bar{x}$; if the school register itself were summed and divided, the result would be $\\mu$. The crafts of this lesson apply to both; the notation keeps the epistemology honest — a statistic estimates a parameter, and the estimate carries sampling error. Nothing in this lesson estimates that error; it belongs to probability, a later book.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the deviation identity                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Deviation Identity: the Defining Property of the Centre' },
    {
      kind: 'para',
      text: 'Subtract the mean from every observation. The results, $x_i - \\bar{x}$, are called the deviations of the observations, and they are the raw material of almost everything statistics does later — variance, standard deviation, least squares all begin here. For D1 the deviations are $3 - 6 = -3$, then $-1, 1, -2, 0, -4, 3, 2, -1$ and $11 - 6 = 5$: ten signed numbers, four of them negative, five positive, one zero. Their sum is $-3 - 1 + 1 - 2 + 0 - 4 + 3 + 2 - 1 + 5 = 0$. The see-saw balances because the arms cancel — and the theorem says the arms must cancel, for the mean and for the mean alone.',
    },
    {
      kind: 'derivation',
      title: 'The deviation identity: the sum of the deviations from the mean is zero',
      statement: 'For any dataset $x_1, x_2, \\ldots, x_n$ with mean $\\bar{x}$, prove that $\\sum_{i=1}^{n} (x_i - \\bar{x}) = 0$.',
      steps: [
        {
          label: 'Write the sum and split it',
          formula: '\\sum_{i=1}^{n} (x_i - \\bar{x}) = \\sum_{i=1}^{n} x_i - \\sum_{i=1}^{n} \\bar{x}',
          explanation: 'The sum of a difference is the difference of the sums — add the observations, add the constant separately.',
        },
        {
          label: 'Add the constant n times',
          formula: '\\sum_{i=1}^{n} \\bar{x} = n\\bar{x} = n \\cdot \\frac{\\sum x_i}{n} = \\sum x_i',
          explanation: 'The same number added $n$ times is $n$ times the number, and the definition $\\bar{x} = \\frac{\\sum x_i}{n}$ makes $n\\bar{x}$ exactly the total sum.',
        },
        {
          label: 'Subtract',
          formula: '\\sum_{i=1}^{n} (x_i - \\bar{x}) = \\sum x_i - \\sum x_i = 0',
          explanation: 'The two terms are identical, so the sum of deviations is zero — for every dataset whatever, without exception.',
        },
        {
          label: 'Uniqueness — the converse',
          formula: 'c = \\bar{x} \\iff \\sum (x_i - c) = 0',
          explanation: 'If some constant $c$ has cancelling deviations, then $\\sum x_i - nc = 0$, so $c = \\frac{\\sum x_i}{n} = \\bar{x}$. No other point balances the data.',
        },
      ],
      result: 'The mean is the unique point with $\\sum (x_i - \\bar{x}) = 0$: every dataset balances at its mean and nowhere else. This is the defining property of the centre.',
    },
    {
      kind: 'para',
      text: 'Sort the deviations of D1 and the identity can be witnessed by eye: the multiset $-4, -3, -2, -1, -1, 0, 1, 2, 3, 5$ pairs its negatives against its positives, $-11$ against $+11$. The identity is also a working tool. Exercise 8 hands you four deviations from an unknown mean, $-4, -1, 2, 6$ and $x$, and asks for $x$: the sum must be $0$, so $x = -3$, and no division is needed anywhere. The grouped version holds too — for a frequency table, $\\sum f(x - \\bar{x}) = 0$ — and the engine of this lesson verifies it on D2 against the mean 30.75 to nine decimal places.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The mean is the unique balance point',
      text: 'Many numbers claim to represent a dataset: the median claims typicality of position, the mode claims peak frequency. Only the mean balances the data — the sum of deviations below it equals the sum of deviations above it, exactly, always. This is why the mean is the centre used by variance and standard deviation, and why a single extreme value, which contributes a full arm of its own, drags the mean so efficiently. The property is a definition of centrality, not an accident of arithmetic.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the assumed-mean craft                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Assumed-Mean Craft' },
    {
      kind: 'para',
      text: 'Now a piece of computational engineering in the pure Cengage spirit. To find the mean of D1 directly, ten two-digit numbers must be summed; the arithmetic is small only because D1 is small. The craft asks: may the arithmetic be anchored anywhere convenient? Yes. Pick any constant $A$ — the assumed mean — and write every observation as $x = A + d$, that is, measure each observation not from zero but from $A$. The deviations from $A$ are smaller numbers, and the algebra below shows the true mean is recovered from them by one short correction.',
    },
    {
      kind: 'derivation',
      title: 'The assumed-mean formula: from x = A + d to x-bar = A + sum(d)/n',
      statement: 'Observations $x_1, \\ldots, x_n$ are re-measured from an arbitrary constant $A$ as $d_i = x_i - A$. Show that $\\bar{x} = A + \\frac{\\sum d_i}{n}$.',
      steps: [
        {
          label: 'Sum the re-measured data',
          formula: '\\sum x_i = \\sum (A + d_i) = nA + \\sum d_i',
          explanation: 'Each observation contributes the anchor $A$ plus its small offset $d_i$; summing gives $n$ copies of $A$ and the sum of the offsets.',
        },
        {
          label: 'Divide by n',
          formula: '\\bar{x} = \\frac{\\sum x_i}{n} = \\frac{nA + \\sum d_i}{n} = A + \\frac{\\sum d_i}{n}',
          explanation: 'The mean of the shifted data is the anchor corrected by the mean of the offsets.',
        },
        {
          label: 'Read the labour claim',
          formula: '\\bar{x} - A = \\frac{\\sum d_i}{n}',
          explanation: 'Only the correction term needs the data; the anchor was free. Choosing $A$ near the expected mean keeps the offsets small and the division easy.',
        },
      ],
      result: 'For any anchor $A$, $\\bar{x} = A + \\frac{\\sum d}{n}$ — the mean is the assumed mean plus the average deviation from the assumption.',
    },
    {
      kind: 'para',
      text: 'Witness the craft on D1 with the anchor $A = 5$. The offsets are $3-5 = -2$, then $0, 2, -1, 1, -3, 4, 3, 0$ and $6$, and their sum is $\\sum d = 10$. The formula returns $\\bar{x} = A + \\frac{\\sum d}{n} = 5 + \\frac{10}{10} = 5 + 1 = 6$ — the same 6 the direct method produced, at a fraction of the addition. The identity of Section 3 is the special case $A = \\bar{x}$: anchor exactly at the mean and the correction term vanishes.',
    },
    {
      kind: 'para',
      text: 'On the grouped data D2 the saving becomes dramatic, which is why the craft matters for examinations. Anchor D2 at $A = 25$, the mark of the third class: the class marks $5, 15, 25, 35, 45, 55$ become offsets $-20, -10, 0, 10, 20, 30$. Multiplying by the frequencies and adding, $\\sum(fd) = 4(-20) + 6(-10) + 10(0) + 8(10) + 7(20) + 5(30) = -80 - 60 + 0 + 80 + 140 + 150 = 230$, and $\\bar{x} = 25 + \\frac{230}{40} = 25 + 5.75 = 30.75$. The direct method must add the products $20 + 90 + 250 + 280 + 315 + 275$ to reach 1230 — the same mean, but the numbers handled peaked at 315 instead of 150, and the final division is uglier. The next section pushes the craft one step further and makes even the offsets small.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the grouped-data table                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Grouped-Data Table and the Direct Method' },
    {
      kind: 'para',
      text: 'Ungrouped data arrive as a list; examination data usually arrive already folded. D2 records the marks of 40 students in six classes of width 10: from 0 to 10 there are 4 students, from 10 to 20 there are 6, from 20 to 30 there are 10, from 30 to 40 there are 8, from 40 to 50 there are 7, and from 50 to 60 there are 5. The raw marks are gone — the table is all we have — so the mean must be computed from the table. The machinery, from Lesson 1.2: each class is represented by its class mark (also called midpoint) $x$, the average of the two class limits, and every student in the class is treated as standing exactly at that mark. The assumption costs a little accuracy — Lesson 1.2 measured the gap on the heights data — but it is the price of working from the table, and every method in this lesson pays it identically.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Grouped frequency table, class interval and class mark',
      text: 'A GROUPED FREQUENCY TABLE lists the class intervals of a continuous dataset together with the frequency of each — the number of observations falling in it. The CLASS INTERVAL is a stated range such as 20–30 with limits 20 and 30 and width $h = 10$. The CLASS MARK is the midpoint of the interval: for 20–30 it is $\\frac{20 + 30}{2} = 25$. Thus, in symbols, the class mark of limits $L$ and $U$ is $x = \\frac{L + U}{2}$, and the mean of grouped data is computed from the marks, not the limits.',
    },
    {
      kind: 'table',
      caption: 'The D2 table in full: classes, frequencies, class marks, and the working columns for all three methods (d = x − 25, u = d ÷ 10). The direct mean is 1230 ÷ 40 = 30.75 and each column sums to its receipt at the foot.',
      head: ['Class interval', 'Class mark x', 'Frequency f', 'f · x (direct)', 'd = x − 25', 'f · d (assumed)', 'u = d ÷ 10', 'f · u (step)'],
      rows: [
        ['0 – 10', '5', '4', '20', '−20', '−80', '−2', '−8'],
        ['10 – 20', '15', '6', '90', '−10', '−60', '−1', '−6'],
        ['20 – 30', '25', '10', '250', '0', '0', '0', '0'],
        ['30 – 40', '35', '8', '280', '10', '80', '1', '8'],
        ['40 – 50', '45', '7', '315', '20', '140', '2', '14'],
        ['50 – 60', '55', '5', '275', '30', '150', '3', '15'],
        ['Total', '', 'n = 40', 'Σfx = 1230', '', 'Σfd = 230', '', 'Σfu = 23'],
      ],
    },
    {
      kind: 'para',
      text: 'The DIRECT METHOD reads the third working column. Each class contributes $f$ students at mark $x$, hence the product $fx$; the products add to $\\sum fx = 1230$, and the mean is $\\bar{x} = \\frac{\\sum fx}{\\sum f} = \\frac{1230}{40} = 30.75$ marks. Check the table against two receipts before trusting any column of it: the frequencies must sum to $n$, here $4 + 6 + 10 + 8 + 7 + 5 = 40$ exactly, and the products column must be rebuilt from the marks column, never copied from memory. A table whose $\\sum f$ misses 40 is a table with a lost or duplicated student, and every downstream number inherits the error.',
    },
    {
      kind: 'para',
      text: 'Figure F2 lays the three methods side by side as a ladder of rails: the direct rail carrying $\\sum fx = 1230$ and the division $1230 \\div 40$; the assumed-mean rail carrying $\\sum fd = 230$ and the correction $25 + \\frac{230}{40}$; the step-deviation rail carrying $\\sum fu = 23$ and the correction $25 + \\frac{23}{40} \\times 10$. All three arrows land on the same badge, 30.75. The rails differ in labour, never in result — and the next two sections derive the second and third rails from the first.',
    },
    { kind: 'figure', caption: 'Figure F2 — the three-methods ladder of D2. Each rail is one craft: direct (Σfx = 1230 ÷ 40), assumed mean at A = 25 (25 + 230 ÷ 40), and step deviation with h = 10 (25 + (23 ÷ 40) × 10). All three arrows terminate at the same mean, 30.75.', svg: stat2ALadderFig() },
    {
      kind: 'para',
      text: 'The grouped deviation identity closes the audit trail. With the mean at 30.75, the column $x - \\bar{x}$ reads $-25.75, -15.75, -5.75, 4.25, 14.25, 24.25$; weighting by the frequencies and adding gives 0 to nine decimal places. The see-saw of Figure F1 stands on the grouped table too: 40 students balance on a pivot at 30.75 exactly as ten students balanced at 6.',
    },
    /* -------------------------------------------------------------- */
    /* 6. the step-deviation method                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Step-Deviation Method: Scaling the Craft' },
    {
      kind: 'para',
      text: 'The assumed-mean craft left one labour untouched: the offsets $d$ still had to be multiplied by the frequencies — the products reached 150, and on wide tables they reach thousands. When the class intervals are EQUAL, and only then, a second scaling is legal. Define the STEP DEVIATION of a class mark by $u = \\frac{x - A}{h}$, where $h$ is the common class width. Dividing by $h$ shrinks the offsets again — on D2 with $A = 25$ and $h = 10$ the $d$ column $-20, -10, 0, 10, 20, 30$ becomes the $u$ column $-2, -1, 0, 1, 2, 3$ — and the products $fu$ peak at 15. The formula arrives by re-scaling the assumed-mean result.',
    },
    {
      kind: 'equation',
      latex: 'u = \\frac{x - A}{h} \\quad \\Longrightarrow \\quad \\bar{x} = A + h \\cdot \\frac{\\sum fu}{n} \\tag{1}',
      note: 'The step-deviation formula: the mean is the assumed mean corrected by the scaled average, scaled back by h. Here h = 10, Σfu = 23, n = 40, so the mean is 25 + (23 ÷ 40) × 10 = 30.75.',
    },
    {
      kind: 'para',
      text: 'Run the column on D2: $\\sum fu = 4(-2) + 6(-1) + 10(0) + 8(1) + 7(2) + 5(3) = -8 - 6 + 0 + 8 + 14 + 15 = 23$, and $\\bar{x} = 25 + \\frac{23}{40} \\times 10 = 25 + 5.75 = 30.75$. Three methods, one answer. Exercise 6 rebuilds this exact computation, and its solution figure draws the $u$ ladder — the $d$ row dividing by 10 into the $u$ row — as a strip of paired boxes.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The step method needs equal class widths',
      text: 'The division by $h$ is legal only when every class has the same width. On a table mixing widths 10 and 20, a single $h$ mis-scales some classes and the formula returns a wrong mean — silently, with no error message. If the widths differ, fall back to the assumed-mean method, which never needed $h$. And when the examiner offers a choice of method, remember: all three return the same number, so the choice is about speed and safety, never about the answer.',
    },
    {
      kind: 'para',
      text: 'Why does the craft survive at all in an age of calculators? Two reasons, one practical and one pedagogical. Practically, examinations still time their questions, and the step method is the fastest: on D2 it multiplies frequencies by single digits, sums to 23, and finishes. Pedagogically, the three methods are the same algebra seen at three magnifications, and walking all three — as the Illustrations below do — is the cheapest possible check on your own arithmetic. The engine of this lesson verifies all three to a tolerance of one billionth before any prose was written.',
    },
    /* -------------------------------------------------------------- */
    /* 7. the weighted mean                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Weighted Mean: When Values Do Not Weigh the Same' },
    {
      kind: 'para',
      text: 'The ordinary mean treats every observation as one equal unit. Real records often disagree: a 4-credit course should count for more of a grade record than a 3-credit one; a group of 30 students should pull a combined average harder than a group of 20. The instrument for such records is the weighted mean. A set of observations $x_1, \\ldots, x_n$ with associated positive weights $w_1, \\ldots, w_n$ is said to have weighted mean $\\bar{x}_w = \\frac{\\sum wx}{\\sum w}$ — the sum of each value multiplied by its weight, divided by the sum of the weights. Setting every weight equal recovers the ordinary mean, which is therefore the special case, not the rule.',
    },
    {
      kind: 'para',
      text: 'Compute D3 and watch the honest mean diverge from the naive one. A student carries three courses: Analytics, 85 marks at 3 credits; Statistics, 78 marks at 4 credits; Modelling, 92 marks at 3 credits. The weighted products are $3 \\times 85 = 255$, $4 \\times 78 = 312$ and $3 \\times 92 = 276$, summing to $\\sum wx = 843$ on a credit total of $\\sum w = 10$, so $\\bar{x}_w = \\frac{843}{10} = 84.3$. The simple mean of the three marks is $\\frac{85 + 78 + 92}{3} = 85$ — seven tenths higher. The discrepancy is not noise: the 78 carries the largest weight, so the record honestly sits nearer 78 than the simple mean admits. Figure F3 draws the contrast: three bars whose widths are their credits, the wide 4-credit 78 shaded, and the two dashed lines at 85 and 84.3 showing exactly where each mean falls.',
    },
    { kind: 'figure', caption: 'Figure F3 — the weighted-vs-simple contrast for D3. Bar widths are the credits (3, 4, 3); the shaded 4-credit 78 is the heaviest single term of Σwx. The dashed teal line marks the simple mean 85; the dashed orange line marks the honest weighted mean 84.3.', svg: stat2AWeightedFig() },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Honest weights and fraudulent weights',
      text: 'A weight is honest when it records how much of the total each value genuinely represents: course credits, probabilities in an expectation, group sizes when combining class averages. A weight is fraudulent when it is chosen to move the answer — inflating a favourable component, deflating an unfavourable one — or when it double-counts, as when a combined mean uses the simple average of class means instead of weighting by class sizes. Exercise 13 re-reads D3 as a combined-means problem and Exercise 15 meets the oldest fraud of all: averaging nominal codes.',
    },
    {
      kind: 'para',
      text: 'One special case deserves its own line because examinations love it: weights that sum to 1. If $w_1 + w_2 + \\cdots + w_n = 1$, the formula collapses to $\\bar{x}_w = \\sum wx$, a bare weighted sum — the form used by grade calculators that count a final at 30% and coursework at 70%. Exercise 7 computes exactly such a case: $0.3 \\times 72 + 0.7 \\times 86 = 21.6 + 60.2 = 81.8$, and the solution figure draws the two bars with their weights as widths.',
    },
    /* -------------------------------------------------------------- */
    /* 8. failure modes                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Failure Modes, Honestly' },
    {
      kind: 'para',
      text: 'First failure: the outlier pull. Because every deviation contributes a full arm, one extreme value moves the mean with a force proportional to its distance. Take five marks $4, 6, 8, 7, 10$: the sum is 35 and the mean is 7. Replace the 10 with 20 and the sum becomes 45, so the mean jumps to 9 — a movement of $+2$, which is exactly the extra arm $(20 - 10)$ shared out over $n = 5$. Figure F4 draws the strip: five teal dots with the mean marker resting at 7, then the orange 20 lands at the far right and the marker is dragged to 9. No other value moved, yet the centre moved by a quarter of the intrusion\u2019s excess. This is the mean\u2019s documented sensitivity; the median, Lesson 2.2\u2019s instrument, is built to resist it, and choosing between them is the business of that lesson.',
    },
    { kind: 'figure', caption: 'Figure F4 — the outlier-pull strip. The original marks 4, 6, 7, 8, 10 balance at mean 7; replacing the 10 with the orange 20 moves the sum from 35 to 45 and drags the mean marker from 7 to 9 along the line.', svg: stat2AOutlierFig() },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Open-ended classes have no midpoint',
      text: 'A table with classes “below 20” and “above 60” cannot be averaged by the standard machinery: an open-ended class has no pair of limits, hence no class mark, hence no product $fx$. Any mean computed from such a table silently assumes midpoints for the open ends, and the assumed value moves the answer by $\\frac{f \\cdot \\Delta}{n}$, where $f$ is the frequency of the shifted class and $\\Delta$ the shift of its assumed midpoint. Exercise 14 quantifies this: moving one “above 60” midpoint from 65 to 70 with $f = 3$ and $n = 12$ moves the mean by exactly $\\frac{3 \\times 5}{12} = 1.25$.',
    },
    {
      kind: 'para',
      text: 'Second failure: nominal codes. Code the colours of five cars as 1 to 4 in some order and the codes have a mean — Lesson 1.1 already flagged this fraud — but the mean is an artifact of the coding order, not a fact about the cars. The identity itself convicts the practice: the deviations from that mean cancel, so the arithmetic runs flawlessly, and the result remains meaningless. The mean demands data on which addition is meaningful; on names, it is a number wearing a suit it did not earn.',
    },
    /* -------------------------------------------------------------- */
    /* 9. worked illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Find the mean of the ten weekly study hours 3, 5, 7, 4, 6, 2, 9, 8, 5, 11 by the direct method, then verify by the assumed-mean method with A = 5 and by the deviation identity.',
      steps: [
        'Direct method: add the observations in order.',
        'Now, $3 + 5 + 7 + 4 + 6 = 25$ and $2 + 9 + 8 + 5 + 11 = 35$.',
        'So, $\\sum x = 25 + 35 = 60$ with $n = 10$.',
        'Hence $\\bar{x} = \\frac{60}{10} = 6$ hours by the direct method.',
        'Check (assumed mean): take $A = 5$; the offsets $-2, 0, 2, -1, 1, -3, 4, 3, 0, 6$ sum to $\\sum d = 10$.',
        'Hence $\\bar{x} = A + \\frac{\\sum d}{n} = 5 + \\frac{10}{10} = 6$ — the same mean.',
        'Check (identity): the deviations from 6 are $-3, -1, 1, -2, 0, -4, 3, 2, -1, 5$ and sum to $0$.',
        'Hence the balance point is confirmed: the mean is 6.',
      ],
      answer: 'Mean = 6 hours, verified by all three routes (direct, assumed mean, identity).',
    },
    {
      kind: 'example',
      title: 'The marks of 40 students are grouped as 0–10 (4), 10–20 (6), 20–30 (10), 30–40 (8), 40–50 (7), 50–60 (5). Find the mean by the direct method, the assumed-mean method (A = 25) and the step-deviation method (h = 10).',
      steps: [
        'Build the table: class marks $5, 15, 25, 35, 45, 55$ against frequencies $4, 6, 10, 8, 7, 5$, and check $\\sum f = 40$.',
        'Direct: the products $fx$ are $20, 90, 250, 280, 315, 275$, so $\\sum fx = 1230$.',
        'Hence $\\bar{x} = \\frac{1230}{40} = 30.75$ by the direct method.',
        'Assumed mean: with $A = 25$ the $d$ column is $-20, -10, 0, 10, 20, 30$ and $\\sum fd = -80 - 60 + 0 + 80 + 140 + 150 = 230$.',
        'So, $\\bar{x} = 25 + \\frac{230}{40} = 25 + 5.75 = 30.75$ — agreeing with the direct method.',
        'Step deviation: with $h = 10$ the $u$ column is $-2, -1, 0, 1, 2, 3$ and $\\sum fu = -8 - 6 + 0 + 8 + 14 + 15 = 23$.',
        'Hence $\\bar{x} = 25 + \\frac{23}{40} \\times 10 = 25 + 5.75 = 30.75$ — all three methods agree.',
      ],
      answer: 'Mean = 30.75 marks, the same by the direct, assumed-mean and step-deviation methods.',
    },
    {
      kind: 'example',
      title: 'A student scores 85, 78 and 92 in courses carrying 3, 4 and 3 credits. Find the weighted mean of the marks and compare it with the simple mean.',
      steps: [
        'Write the products: $3 \\times 85 = 255$, $4 \\times 78 = 312$, $3 \\times 92 = 276$.',
        'So, $\\sum wx = 255 + 312 + 276 = 843$ and $\\sum w = 3 + 4 + 3 = 10$.',
        'Hence the weighted mean is $\\bar{x}_w = \\frac{843}{10} = 84.3$.',
        'Now, the simple mean is $\\frac{85 + 78 + 92}{3} = \\frac{255}{3} = 85$.',
        'Compare: the weighted mean sits $0.7$ below the simple one, because the 78 carries the heaviest weight (4 of 10 credits).',
        'Hence the record is honestly priced at 84.3, not 85.',
      ],
      answer: 'Weighted mean = 84.3, which is 0.7 below the simple mean of 85.',
    },
    {
      kind: 'example',
      title: 'The values 8, 10, 12, 14, 16 have mean 12. What happens to the mean if every value is increased by 3? And if every value is doubled?',
      steps: [
        'Shift: add 3 to each value, obtaining 11, 13, 15, 17, 19.',
        'Now, the new sum is $75 = 60 + 5 \\times 3$, so the new mean is $\\frac{75}{5} = 15$.',
        'Hence adding a constant to every value adds the same constant to the mean: $12 + 3 = 15$.',
        'Scale: double each value, obtaining 16, 20, 24, 28, 32.',
        'So, the new sum is $120 = 2 \\times 60$, and the new mean is $\\frac{120}{5} = 24 = 2 \\times 12$.',
        'Hence multiplying every value by a constant multiplies the mean by the same constant; in symbols, $\\overline{x + c} = \\bar{x} + c$ and $\\overline{kx} = k\\bar{x}$.',
      ],
      answer: 'The mean moves to 15 under +3 and to 24 under doubling — the shift and scale laws.',
    },
    /* -------------------------------------------------------------- */
    /* 10. properties list + exam corner                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Properties of the Mean' },
    {
      kind: 'para',
      text: 'From the discussion above, the working properties of the mean can be harvested in one place. For example, each property is a one-line theorem with a verified instance on the pinned data:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The mean is unique: only one number satisfies $\\sum (x_i - \\bar{x}) = 0$ (D1 balances at 6, and at no other point).',
        'The mean need not be an observation: no student in D1 studies exactly 6 hours.',
        'Adding a constant $c$ to every observation adds $c$ to the mean: D1 anchored at $A = 5$ recovered 6; the instance 8, 10, 12, 14, 16 moved 12 to 15 under $+3$ (Exercise 5).',
        'Multiplying every observation by $k$ multiplies the mean by $k$: the doubled instance moved 12 to 24.',
        'The mean is sensitive to outliers: replacing the 10 by 20 in 4, 6, 8, 7, 10 moved the mean from 7 to 9 (Figure F4).',
        'For grouped data the mean is computed from class marks: D2 gives 30.75 from marks 5, 15, 25, 35, 45, 55, never from raw limits.',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where examinations put the mean',
      text: 'JEE Main 2026 syllabus keeps Statistics as a small, high-yield unit, and its questions open with exactly the crafts of this lesson: a mean of grouped data by direct, assumed-mean or step-deviation method, with the step method the marked time-saver on equal-width tables; the deviation identity often appears as a one-line missing-value question. A-Level Statistics Topic 2 asks for means from frequency tables with honest commentary on outliers; IB Mathematics AI 4.2 expects means from grouped tables and weighted contexts such as grade calculators; HKDSE M1 examines the weighted mean in expectation clothing; the digital SAT Problem Solving and Data Analysis set tests means from tables and the missing-value pattern (average of a list with one unknown entry); BITSAT and CUET run speed rounds where the assumed-mean craft is the difference between finishing and not. All items in this lesson\u2019s exercise sets that mimic such formats are labelled exam-style; they are practice questions, not past-paper quotations.',
    },
    /* -------------------------------------------------------------- */
    /* 11. terms                                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vocabulary of the Centre' },
    {
      kind: 'terms',
      items: [
        { term: 'Arithmetic mean', def: 'The sum of the observations divided by their number: $\\bar{x} = \\frac{\\sum x}{n}$ ungrouped, $\\bar{x} = \\frac{\\sum fx}{\\sum f}$ grouped. The unique balance point of the data.' },
        { term: 'Deviation', def: 'The signed distance of an observation from a reference point, $x - \\bar{x}$ for the mean. The deviations from the mean sum to exactly zero.' },
        { term: 'Deviation identity', def: 'The theorem $\\sum (x - \\bar{x}) = 0$: every dataset balances at its mean and at no other point. The grouped form is $\\sum f(x - \\bar{x}) = 0$.' },
        { term: 'Assumed mean', def: 'An arbitrary anchor $A$ from which offsets $d = x - A$ are measured, so that $\\bar{x} = A + \\frac{\\sum d}{n}$. Chosen near the expected mean to keep the offsets small.' },
        { term: 'Step deviation', def: 'The scaled offset $u = \\frac{x - A}{h}$ for equal class width $h$, giving $\\bar{x} = A + h \\cdot \\frac{\\sum fu}{n}$ — the fastest of the three crafts.' },
        { term: 'Class interval', def: 'One stated range of a grouped table, such as 20–30, with lower and upper limits and width $h$ equal to the difference of successive lower limits.' },
        { term: 'Class mark', def: 'The midpoint of a class interval, $x = \\frac{L + U}{2}$; every observation in the class is treated as standing at the mark when the mean is computed.' },
        { term: 'Weighted mean', def: 'The mean of observations carrying unequal weights: $\\bar{x}_w = \\frac{\\sum wx}{\\sum w}$. Honest weights are credits, probabilities or group sizes.' },
        { term: 'Open-ended class', def: 'A class missing one limit (“below 20”, “above 60”), which therefore has no class mark; averaging such a table requires an assumed midpoint and says so.' },
        { term: 'Outlier', def: 'An observation far from the body of the data. It pulls the mean by (its excess over the value replaced) shared out over $n$.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 12. formula cards                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Formula Cards' },
    { kind: 'formula', name: 'Mean of ungrouped data (direct)', latex: '\\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n}', note: 'Sum the observations, divide by the count. D1: 60 ÷ 10 = 6.' },
    { kind: 'formula', name: 'Mean of grouped data (direct)', latex: '\\bar{x} = \\frac{\\sum fx}{\\sum f}', note: 'Products of class marks and frequencies. D2: 1230 ÷ 40 = 30.75.' },
    { kind: 'formula', name: 'Assumed-mean method', latex: '\\bar{x} = A + \\frac{\\sum d}{n}, \\quad d = x - A', note: 'Any anchor A works; D1 at A = 5 gives 5 + 10/10 = 6; D2 at A = 25 gives 25 + 230/40 = 30.75.' },
    { kind: 'formula', name: 'Step-deviation method', latex: '\\bar{x} = A + h \\cdot \\frac{\\sum fu}{n}, \\quad u = \\frac{x - A}{h}', note: 'Equal class widths only. D2: 25 + (23 ÷ 40) × 10 = 30.75.' },
    { kind: 'formula', name: 'Weighted mean', latex: '\\bar{x}_w = \\frac{\\sum wx}{\\sum w}', note: 'Weights that sum to 1 reduce it to the weighted sum Σwx. D3: 843 ÷ 10 = 84.3.' },
    { kind: 'formula', name: 'Deviation identity', latex: '\\sum (x - \\bar{x}) = 0 \\quad \\text{(and } \\sum f(x - \\bar{x}) = 0 \\text{ grouped)}', note: 'The defining property of the centre; the tool behind every missing-deviation question.' },
    /* -------------------------------------------------------------- */
    /* 13. quiz                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check on the mean',
      items: [
        {
          q: 'The marks of 40 students are grouped 0–10 (4), 10–20 (6), 20–30 (10), 30–40 (8), 40–50 (7), 50–60 (5). What is the mean of the grouped data?',
          options: [
            '30, the mark of the middle class 20–30',
            '31.5, the average of the first and last marks',
            '32, read off the peak of the histogram',
            '30.75, from $\\bar{x} = \\frac{\\sum fx}{\\sum f} = \\frac{1230}{40}$',
            '35, the mark of the modal class',
          ],
          answer: 3,
          explain: 'The grouped mean is computed from every class mark weighted by its frequency: Σfx = 20 + 90 + 250 + 280 + 315 + 275 = 1230, and 1230 ÷ 40 = 30.75. Option 30 uses one class mark alone and ignores 35 of the 40 students; 31.5 averages only the outer marks; 32 is the histogram peak misread as a centre (the peak class is 20–30 with mark 25, not 32); and 35 is the modal-class mark, which locates the most frequent class, not the balance point of the whole table.',
        },
        {
          q: 'In the assumed-mean method on the same table with A = 25, the d column is −20, −10, 0, 10, 20, 30. What is Σfd, and how does it enter the mean?',
          options: [
            'Σfd = 23, which is the u-column sum of the step method',
            'Σfd = 230, giving $\\bar{x} = 25 + \\frac{230}{40} = 30.75$',
            'Σfd = 1230, the same as the direct Σfx',
            'Σfd = 25, the assumed mean itself',
            'Σfd = 40, the total frequency',
          ],
          answer: 1,
          explain: 'The products of the d column with the frequencies are −80, −60, 0, 80, 140 and 150, summing to 230, and the assumed-mean formula returns 25 + 230/40 = 30.75. Option 23 is Σfu, the step-deviation sum — the same idea scaled by h = 10, not the d-column sum; 1230 is the direct-method Σfx, a different column entirely; the assumed mean 25 is the anchor, not the correction; and 40 is n, the divisor, not the numerator.',
        },
        {
          q: 'A record carries marks 85, 78, 92 at credits 3, 4, 3. What is the honest centre of this record?',
          options: [
            '85, the simple mean of the three marks',
            '78, the mark carrying the heaviest weight',
            '92, the best single mark',
            '86.5, the average of 85 and 88',
            '84.3, from $\\bar{x}_w = \\frac{\\sum wx}{\\sum w} = \\frac{843}{10}$',
          ],
          answer: 4,
          explain: 'The credits are part of the record: Σwx = 3·85 + 4·78 + 3·92 = 255 + 312 + 276 = 843 on Σw = 10 credits, so the weighted mean is 843 ÷ 10 = 84.3. The simple 85 treats the courses as equally heavy and flatters the record, because the 78 carries 4 of the 10 credits; 78 and 92 are single observations, not centres of the record; and 86.5 averages numbers that appear nowhere in the data.',
        },
        {
          q: 'The values 8, 10, 12, 14, 16 have mean 12. If 3 is added to every value, the new mean is:',
          options: [
            '15, because $\\overline{x + c} = \\bar{x} + c$',
            '9, because the spread absorbs the shift',
            '24, because shifts double the mean',
            '36, the shifted sum 75 divided by 2',
            'still 12, because adding constants cannot move a centre',
          ],
          answer: 0,
          explain: 'Adding a constant c to every observation adds c to the sum and hence to the mean: the new sum is 60 + 5 × 3 = 75 and the new mean is 75 ÷ 5 = 15. Option 9 subtracts the shift instead of adding it; 24 is the doubling answer, a scaling not a shift; 36 divides by the wrong n; and a centre does move when the whole batch moves — the mean follows the data exactly.',
        },
        {
          q: 'For any dataset, the sum of the deviations of the observations from their mean is:',
          options: [
            'n, the number of observations',
            'the mean itself',
            '0, always — the deviation identity',
            '1',
            'undefined for grouped data',
          ],
          answer: 2,
          explain: 'The identity Σ(x − x̄) = 0 holds for every dataset: Σx − n·x̄ = Σx − Σx = 0, and its grouped form Σf(x − x̄) = 0 holds for every frequency table. Option n confuses the count of deviations with their sum; the mean is not its own deviation; 1 has no basis here; and the identity is exactly as defined for grouped data, where the engine of this lesson checks it on D2 against 30.75.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 14. exercises                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises on the Mean',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Find the mean of the five readings 4, 8, 6, 10, 7.',
              solution: [
                'Split the sum into easy halves: $4 + 8 + 6 = 18$ and $10 + 7 = 17$.',
                'So, $\\sum x = 18 + 17 = 35$ with $n = 5$.',
                'Hence $\\bar{x} = \\frac{35}{5} = 7$.',
              ],
              answer: 'Mean = 7',
            },
            {
              q: 'Find the mean of the first ten natural numbers 1, 2, 3, …, 10.',
              solution: [
                'Pair the ends: $(1 + 10) + (2 + 9) + \\cdots + (5 + 6)$ makes 5 pairs, each summing to 11.',
                'So, $\\sum x = 5 \\times 11 = 55$ with $n = 10$.',
                'Hence $\\bar{x} = \\frac{55}{10} = 5.5$ — a mean need not be one of the observations.',
              ],
              answer: 'Mean = 5.5',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Using the assumed-mean method with A = 15, find the mean of 12, 15, 18, 20, 25, and verify the answer by the deviation identity.',
              solution: [
                'Write the offsets $d = x - 15$: they are $-3, 0, 3, 5, 10$, and $\\sum d = 15$ with $\\sum x = 90$.',
                'Now, $\\bar{x} = A + \\frac{\\sum d}{n} = 15 + \\frac{15}{5} = 15 + 3 = 18$.',
                'Check by the direct method: $\\frac{90}{5} = 18$ — agreement.',
                'Check by the identity: the deviations from 18 are $-6, -3, 0, 2, 7$ and sum to $0$.',
                'Hence the mean is 18 by all three routes.',
              ],
              answer: 'Mean = 18 (sum 90, Σd = 15; the deviations from 18 balance at 0)',
            },
            {
              q: 'The mean of the five observations 5, 7, x, 11, 10 is 8. Find x.',
              solution: [
                'Take: the required sum is $n\\bar{x} = 5 \\times 8 = 40$.',
                'Now, the known observations contribute $5 + 7 + 11 + 10 = 33$.',
                'So, $x = 40 - 33 = 7$.',
                'Check: $5 + 7 + 7 + 11 + 10 = 40$ and $\\frac{40}{5} = 8$.',
              ],
              answer: 'x = 7',
            },
            {
              q: 'A dataset of five values has mean 12. What is the new mean if every value is increased by 3? And if every value is doubled?',
              solution: [
                'Take the instance 8, 10, 12, 14, 16: the sum is 60 and the mean is 12.',
                'Shift: the new sum is $60 + 5 \\times 3 = 75$, so the new mean is $\\frac{75}{5} = 15$.',
                'So, adding 3 to every value moved the mean by exactly 3: $12 + 3 = 15$.',
                'Scale: doubling gives sum $120$, so the new mean is $\\frac{120}{5} = 24 = 2 \\times 12$.',
                'Hence $\\overline{x + c} = \\bar{x} + c$ and $\\overline{kx} = k\\bar{x}$.',
              ],
              answer: 'The mean becomes 15 under +3 and 24 under doubling',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Apply the step-deviation method to the grouped table 0–10 (4), 10–20 (6), 20–30 (10), 30–40 (8), 40–50 (7), 50–60 (5) with A = 25 and h = 10, and confirm the mean agrees with the direct method.',
              solution: [
                'Form the d column $x - 25$: $-20, -10, 0, 10, 20, 30$, then divide by $h = 10$ to get the u column $-2, -1, 0, 1, 2, 3$.',
                'Now, $\\sum fu = 4(-2) + 6(-1) + 10(0) + 8(1) + 7(2) + 5(3) = -8 - 6 + 0 + 8 + 14 + 15 = 23$.',
                'Hence $\\bar{x} = A + h \\cdot \\frac{\\sum fu}{n} = 25 + \\frac{23}{40} \\times 10 = 25 + 5.75 = 30.75$.',
                'Check by the direct method: $\\sum fx = 1230$ and $\\frac{1230}{40} = 30.75$ — the same number.',
                'Hence the step craft is verified: the u ladder lands where the direct road lands.',
              ],
              answer: 'Mean = 30.75 by both the step-deviation and the direct method',
              figures: [
                { caption: 'The u ladder of Ex6: the d column −20 to 30 divided by h = 10 becomes the u column −2 to 3; Σfu = 23.', svg: stat2AULadderFig() },
              ],
            },
            {
              q: 'A final examination counts 30% and coursework counts 70%. The examination mark is 72 and the coursework mark is 86. Compute the weighted final grade.',
              solution: [
                'Take: the weights sum to 1, so the weighted mean is the bare weighted sum $\\sum wx$.',
                'Now, $0.3 \\times 72 = 21.6$ and $0.7 \\times 86 = 60.2$.',
                'So, the weighted grade is $21.6 + 60.2 = 81.8$.',
                'Compare: the simple mean $\\frac{72 + 86}{2} = 79$ understates the record, because the stronger mark 86 carries the larger weight.',
                'Hence the honest final grade is 81.8.',
              ],
              answer: 'Weighted grade = 81.8 (against the misleading simple 79)',
              figures: [
                { caption: 'The weighted contrast of Ex7: bars 72 and 86 with widths 0.3 and 0.7; the weighted 81.8 sits above the simple 79.', svg: stat2AWeightMiniFig() },
              ],
            },
            {
              q: 'The deviations of five observations from their (unknown) mean are −4, −1, 2, 6 and x. Find x, and state the property used.',
              solution: [
                'Quote the deviation identity: $\\sum (x_i - \\bar{x}) = 0$ for any dataset.',
                'Now, $-4 - 1 + 2 + 6 = 3$, so the known deviations sum to 3.',
                'So, $3 + x = 0$, giving $x = -3$.',
                'Check: $-4 - 1 + 2 + 6 - 3 = 0$ — the arms cancel and the see-saw balances.',
                'Hence x = −3; the property is the defining balance of the mean.',
              ],
              answer: 'x = −3 (the deviation identity forces the arms to cancel at 0)',
              figures: [
                { caption: 'The balance fragment of Ex8: known arms −4, −1, 2, 6 sum to 3, so the missing arm is −3.', svg: stat2ABalanceFig() },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style (digital SAT table read): a grouped table of ten readings has classes 0–4 (3 students), 5–9 (5) and 10–14 (2). Find the mean of the grouped data.',
              solution: [
                'Take the class marks: $\\frac{0 + 4}{2} = 2$, $\\frac{5 + 9}{2} = 7$, $\\frac{10 + 14}{2} = 12$.',
                'Now, the products are $3 \\times 2 = 6$, $5 \\times 7 = 35$, $2 \\times 12 = 24$.',
                'So, $\\sum fx = 6 + 35 + 24 = 65$ with $n = 3 + 5 + 2 = 10$.',
                'Hence $\\bar{x} = \\frac{65}{10} = 6.5$.',
              ],
              answer: 'Mean = 6.5',
            },
            {
              q: 'Exam-style (JEE pattern): the mean of 9 observations is 8. One more observation is included and the mean becomes 9. Find the tenth observation.',
              solution: [
                'Take: the original sum is $9 \\times 8 = 72$.',
                'Now, the new sum must be $10 \\times 9 = 90$.',
                'So, the added observation is $90 - 72 = 18$.',
                'Check: $\\frac{72 + 18}{10} = \\frac{90}{10} = 9$.',
              ],
              answer: 'The tenth observation = 18',
            },
            {
              q: 'Exam-style (JEE pattern): twenty numbers have mean 30. The two numbers 5 and 7 are replaced by 11 and 9. Find the new mean.',
              solution: [
                'Take: the original sum is $20 \\times 30 = 600$.',
                'Now, the removed pair sums to $5 + 7 = 12$ and the new pair to $11 + 9 = 20$.',
                'So, the new sum is $600 - 12 + 20 = 608$.',
                'Hence the new mean is $\\frac{608}{20} = 30.4$ — the swap gains 8 on the sum, shared over 20 numbers.',
              ],
              answer: 'New mean = 30.4 (new sum 608)',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Exam-style (SAT weighted context): a grade is made of quizzes weighted 2 and a project weighted 3. The quiz average is 80 and the project mark is 90. Compute the weighted grade and explain why it is not 85.',
              solution: [
                'Take: the weighted mean is $\\frac{\\sum wx}{\\sum w}$ with products $2 \\times 80 = 160$ and $3 \\times 90 = 270$.',
                'So, $\\sum wx = 430$ on $\\sum w = 2 + 3 = 5$.',
                'Hence the weighted grade is $\\frac{430}{5} = 86$.',
                'Compare: the simple average $\\frac{80 + 90}{2} = 85$ ignores the weights; the project, being heavier, pulls the true centre up toward 90.',
                'Hence 86, not 85 — equal treatment of unequal weights is the fraud.',
              ],
              answer: 'Weighted grade = 86 (430 ÷ 5), not the naive 85',
            },
            {
              q: 'Read D3 — Analytics 85 at 3 credits, Statistics 78 at 4 credits, Modelling 92 at 3 credits — as a combined-means problem: three groups of sizes 3, 4, 3 with group means 85, 78, 92. Find the combined mean and explain why the simple average 85 mis-tells the story.',
              solution: [
                'Take: a combined mean weights each group mean by its group size, exactly the weighted mean $\\frac{\\sum wx}{\\sum w}$.',
                'Now, the group sums are $3 \\times 85 = 255$, $4 \\times 78 = 312$, $3 \\times 92 = 276$; together $\\sum wx = 843$ on $n = 10$.',
                'Hence the combined mean is $\\frac{843}{10} = 84.3$.',
                'Compare: the simple average of the three group means is $\\frac{85 + 78 + 92}{3} = 85$, which treats a 10-credit record as three equal students.',
                'So, the size-blind 85 flatters the record by 0.7 because the heaviest group is also the weakest (78).',
                'Hence the honest centre of the record is 84.3.',
              ],
              answer: 'Combined mean = 84.3, not 85 (weights are the group sizes)',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A frequency table has open-ended classes: “below 20” (4 students, assumed midpoint 10), 20–40 (5 students, mark 30) and “above 60” (3 students). (i) Explain why no exact mean exists. (ii) Compute the mean if “above 60” is assumed at 65, and again at 70, and quantify the shift.',
              solution: [
                'State (i): an open-ended class has no pair of limits, hence no class mark and no honest product $fx$; any mean from this table rests on assumed midpoints.',
                'Take (ii): with midpoints 10, 30, 65 the sum is $4 \\times 10 + 5 \\times 30 + 3 \\times 65 = 40 + 150 + 195 = 385$ on $n = 12$.',
                'So, the first mean is $\\frac{385}{12} \\approx 32.08$.',
                'Now, move the assumed midpoint to 70: the sum gains $3 \\times 5 = 15$ and becomes 400.',
                'So, the second mean is $\\frac{400}{12} \\approx 33.33$.',
                'Hence the shift is $\\frac{400}{12} - \\frac{385}{12} = \\frac{15}{12} = 1.25$, exactly $\\frac{f \\cdot \\Delta}{n} = \\frac{3 \\times 5}{12}$: the assumed midpoint moves the mean in proportion to the shifted class share.',
              ],
              answer: 'Mean moves from 385/12 ≈ 32.08 to 400/12 ≈ 33.33: a shift of f·Δ/n = 3·5/12 = 1.25',
            },
            {
              q: 'Prove the balance law: for any dataset, $\\sum (x - \\bar{x}) = 0$, and the mean is the unique such point. Witness it on D1. Then argue from the identity why the mean of nominal colour codes 1, 2, 2, 4, 3 is meaningless.',
              solution: [
                'Prove: $\\sum (x - \\bar{x}) = \\sum x - n\\bar{x}$, and $n\\bar{x} = n \\cdot \\frac{\\sum x}{n} = \\sum x$, so the difference is $0$.',
                'Prove uniqueness: if $\\sum (x - c) = 0$ then $\\sum x = nc$, so $c = \\bar{x}$ — no other constant balances.',
                'Witness on D1: the deviations $-3, -1, 1, -2, 0, -4, 3, 2, -1, 5$ sum to $-11 + 11 = 0$.',
                'Now, code five car colours as 1, 2, 2, 4, 3 in one assignment: the coded mean is $\\frac{12}{5} = 2.4$.',
                'Reverse the assignment and the same colours code as 4, 3, 3, 1, 2: the coded mean is $\\frac{13}{5} = 2.6$.',
                'So, one fleet of cars owns two different “means”, and both satisfy the identity perfectly.',
                'Hence the balance law holds for codes but says nothing about them: the identity verifies arithmetic, not meaning, and the mean of nominal codes is an artifact of the coding.',
              ],
              answer: 'Σ(x − x̄) = 0 always and uniquely (D1: −11 + 11 = 0); a nominal-code mean is meaningless because the coding order alone changes it (2.4 vs 2.6)',
            },
          ],
        },
      ],
    },
  ],
}

export const lessonStat202: Lesson = {
  id: 'stat-median-and-mode',
  number: '2.2',
  title: 'Median and Mode',
  concepts: [
    'median',
    'cumulative frequency',
    'median class',
    'interpolation',
    'mode',
    'modal class',
    'bimodal',
    'robustness',
  ],
  objectives: [
    'Define the median by position, compute it for odd and even n from ordered data, and state both position rules symbolically',
    'Quantify the robustness of the median against outliers and contrast it with the sensitivity of the mean on D4 and D5',
    'Find the mode of ungrouped data, count modes honestly (including the bimodal case), and explain why averaging two modes is a fraud',
    'Build the cumulative-frequency column of a grouped table, locate the median class, and derive and apply the interpolation formula on D6',
    'Derive the grouped-mode formula from the neighbour-pull argument, apply it to D7, and choose the honest centre from the three-measure census',
  ],
  prerequisites: ['stat-the-mean-ungrouped-and-grouped', 'stat-frequency-distributions-and-their-graphs'],
  sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two Ways to Price a Centre' },
    {
      kind: 'para',
      text: 'Lesson 2.1 priced the centre by arithmetic: add every observation, divide by the count, and the balance point $\\bar{x}$ falls out, the deviation identity guaranteeing the arms cancel there and nowhere else. This lesson prices the centre a second way — by POSITION. Order the data and ask which value sits in the middle of the line: that value is the median. No sum is taken; the magnitudes serve only to decide the ORDER. A centre priced by rank and a centre priced by arithmetic are different instruments, and this lesson is about when each tells the truth.',
    },
    {
      kind: 'para',
      text: 'The difference becomes dramatic the day a rich outlier walks in. Give one value a huge surplus and the mean must honour it: the surplus enters the sum in full and drags $\\bar{x}$ toward itself. The median asks only whether the changed value is still on the same side of the middle — and if it stays there, the middle does not move at all. This resistance has a name, ROBUSTNESS, and it is the spine of the lesson: the mean is the honest centre for balanced data, the median for skewed data, and a working statistician must say which situation they are in before quoting either number.',
    },
    {
      kind: 'para',
      text: 'The lesson runs on five pinned datasets, as Lesson 2.1 ran on D1, D2 and D3. D4 is eleven raw readings with an outlier built in, on which the odd-sized median is computed. D5 is ten readings whose even size forces the middle-pair rule. D6 is the marks of 40 students in five classes — Lesson 2.1\u2019s grouped table, now carrying a cumulative-frequency column — from which the grouped median and mode are derived and witnessed at 38 and 42. D8 is a tiny bimodal frame on which the very idea of a single mode breaks, honestly. The mode needs no sum and no order — only a count — and it will prove to be the only centre a categorical variable can own, completing the census begun in Foundation Mathematics 10.4.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why a second centre at all',
      text: 'If the mean were flawless, a second centre would be redundant. It is not: it obeys every value with equal obedience, so a single extreme observation commands it. The median answers a different question — where is the middle RANK — and rank ignores how far the extremes sit from it. Two instruments with different failure modes are a diagnosis kit, not a redundancy: when the two centres disagree sharply, the data is telling you its shape, and Lesson 2.3 will read that disagreement as skew.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the median, defined                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Median: the Centre by Position' },
    {
      kind: 'para',
      text: 'The definition is surgical about one preliminary step: the data must be ORDERED first. Given raw data, nothing about the median can be said — the middle of an unordered list is an accident of recording, not a property of the data. Once the readings are arranged in increasing (or decreasing) order, the middle position is fixed by $n$ alone, and the whole definition becomes a lookup.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The median',
      text: 'A dataset of $n$ observations, arranged in increasing order of magnitude, is said to have MEDIAN $m$ equal to the middle observation when $n$ is odd, and equal to the average of the two middle observations when $n$ is even. Thus, in symbols, for odd $n$ the median is the value at position $\\frac{n+1}{2}$ of the ordered list, and for even $n$ it is $m = \\frac{1}{2}\\left(x_{\\frac{n}{2}} + x_{\\frac{n}{2}+1}\\right)$, where $x_k$ denotes the $k$-th ordered value. The median is defined for numerical and ordinal data alike — anything that can be ranked — strictly more than the mean can claim.',
    },
    {
      kind: 'para',
      text: 'Two working rules fall out of the definition, one for each parity of $n$:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'ODD $n$: the median is an actual observation — the $\\frac{n+1}{2}$-th of the ordered list. For $n = 11$ the median is the 6th value; exactly half the data (five readings) lies below it and half (five readings) above.',
        'EVEN $n$: the median is an averaged value, $\\frac{1}{2}\\left(x_{\\frac{n}{2}} + x_{\\frac{n}{2}+1}\\right)$ — it need not be one of the observations, exactly as the mean need not be. For $n = 10$ the median is the mean of the 5th and 6th values.',
        'In both cases the median splits the ordered data into equal halves — which is why the word MEDIAN, the middle of a line, is the right name.',
      ],
    },
    {
      kind: 'para',
      text: 'Witness the odd rule on D4, the eleven readings $2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5$. Sorted, they read $1, 2, 3, 4, 5, 5, 5, 6, 8, 9, 12$. Since $n = 11$ is odd, the median lives at position $\\frac{n+1}{2} = \\frac{12}{2} = 6$ — and the 6th value of the sorted list is $5$. Three of the eleven readings are 5, occupying positions 5, 6 and 7 of the sorted list, so the median 5 is a genuine observation, ringed in Figure F1 at the centre of the stack. Note what the definition did NOT do: it never added the values. The magnitudes 1 through 12 matter only for their order.',
    },
    { kind: 'figure', caption: 'Figure F1 — the sorted strip of D4. The three 5s stack at one position, with ranks 5, 6 and 7 labelled beside the stack and the rank 6 dot ringed as the median. The outlier 12 stands orange at rank 11 — one rank past everything else, and powerless over rank 6.', svg: stat2BFigMedianStrip() },
    {
      kind: 'para',
      text: 'Now put the two centres side by side on the same data. The mean of D4 is $\\bar{x} = \\frac{60}{11}$ — the sum 60 is exact and the division irreducible — which is $5.4545\\ldots$ as a decimal, roughly $5.45$. The median is $5$. The mean sits to the RIGHT of the median, pulled by the outlier 12: that single reading contributes its full excess to the sum, while the median only notes that 12 is somewhere on the high side and stops caring. Figure F1 shows the geography: the ringed median sits inside the pack; the outlier drags the arithmetic centre off it. Keep both numbers — mean $\\frac{60}{11} \\approx 5.45$ and median $5$ — because Section 3 makes the gap the whole argument.',
    },
    {
      kind: 'para',
      text: 'The even rule witnesses on D5, the ten readings $1, 2, 3, 4, 5, 6, 7, 8, 9, 15$. Here $n = 10$ is even, so the median is the average of the 5th and 6th ordered values: $\\frac{5 + 6}{2} = 5.5$. Two honest remarks. First, 5.5 is NOT an observation — with an even count there is no middle reading, and the rule manufactures a middle value, exactly as the mean need not be an observation. Second, the outlier 15 sits at rank 10, four ranks past the middle pair; the rule never looks at it. Figure F2 draws the bracket over the middle pair and the dashed midpoint at 5.5, beside which the mean $6.0$ has already drifted toward the 15.',
    },
    { kind: 'figure', caption: 'Figure F2 — the even-n rule on D5. The rail brackets ranks 5 and 6 of the ten sorted readings; their average, (5 + 6) ÷ 2 = 5.5, is the dashed orange midpoint on the axis. The 15 stands at rank 10, outside the bracket: however far it travels right, the middle pair — hence the median — cannot hear it.', svg: stat2BFigEvenRule() },
    /* -------------------------------------------------------------- */
    /* 3. robustness                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why Position Beats Arithmetic: Robustness' },
    {
      kind: 'para',
      text: 'The structural reason first. The mean is a vote in which every value casts its full magnitude: change one reading from $x$ to $x + d$ and the mean moves by exactly $\\frac{d}{n}$ — Lesson 2.1\u2019s shift arithmetic, shown live in that lesson\u2019s Figure F4. The median counts ranks instead: moving a reading from 12 to 120 changes no ranks at all (12 is already the largest; so is 120), so the median cannot see the change until it crosses the middle. Formally: as long as an altered observation stays on the same side of the middle position, the median is UNCHANGED — a stability no mean can claim.',
    },
    {
      kind: 'para',
      text: 'Now quantify it on D4, which carries its outlier honestly. With the 12 in place: mean $\\frac{60}{11} \\approx 5.45$, median $5$. Delete the 12: the ten remaining readings sum to $48$, so the mean is $\\frac{48}{10} = 4.8$; sorted, they read $1, 2, 3, 4, 5, 5, 5, 6, 8, 9$, and the even rule gives median $\\frac{5 + 5}{2} = 5$ — unmoved. Read the moves together: the mean fell by $\\frac{60}{11} - 4.8 \\approx 0.65$, the median did not move a tick. The mean moved MORE — and the mechanisms differ: the mean absorbs the outlier\u2019s full excess above the pack, while the median never even notices, because the middle of the ordered list has not changed.',
    },
    {
      kind: 'para',
      text: 'D5\u2019s 15 makes the point from the other side. The mean $6.0$ already includes the 15\u2019s excess of 9 in full; the median $5.5$ is computed from the middle pair alone. Widen the 15 to 150 and the mean climbs to $\\frac{195}{10} = 19.5$, more than three times the median, which stays pinned at 5.5 because ranks 5 and 6 have not moved. One value, moved arbitrarily far, moves the mean arbitrarily far and the median not at all: bounded response against unbounded response is the technical content of the word robust.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Choosing the centre to flatter the story is the fraud to avoid',
      text: 'Robustness is a property to be HONEST about, not a weapon. Income, house-price and hospital-wait data are right-skewed: a few large values drag the mean above the crowd, and the median is the honest centre there — quoting the mean inflates the typical case. Balanced physical data (repeated measurements, symmetric errors) is the mean\u2019s home turf: it uses every digit of information and no reading dominates. The fraud runs both directions — a median hiding a genuine heavy tail, a mean inflating a wage brochure. Name the skew first, then name the centre it justifies.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the mode, ungrouped                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Mode: the Centre by Frequency' },
    {
      kind: 'para',
      text: 'The third centre needs no order and no sum — only a count. It asks the most direct question in statistics: which value occurs most often?',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The mode',
      text: 'A dataset is said to have MODE equal to the observation that occurs with the greatest frequency. Thus, in symbols, the mode is the value $x$ maximizing the frequency count $\\#\\{x_i = x\\}$ over the dataset. A dataset in which every value occurs exactly once has NO mode; a dataset in which two values tie for the greatest frequency is BIMODAL and owns both modes; generally a dataset may be multimodal. The mode is the one centre defined for every kind of data — numerical, ordinal and nominal alike — because counting needs no arithmetic on the values.',
    },
    {
      kind: 'para',
      text: 'On D4 the counts are immediate: the value 5 occurs three times (ranks 5, 6 and 7 of the sorted list) and every other value — 1, 2, 3, 4, 6, 8, 9, 12 — occurs once. The mode of D4 is $5$, with frequency 3. That it agrees with the median here is an accident, not a law: the median prices the middle rank, the mode prices the peak count, and D8 below will show them separating sharply. Note also that the mode sits entirely inside the pack — a lone outlier has frequency 1 and cannot win.',
    },
    {
      kind: 'para',
      text: 'The mode\u2019s deepest right is categorical. Lesson 1.1 sorted variables into numerical, ordinal and nominal, and Lesson 2.1 proved that averaging nominal codes is fraud — recode the same colours and the \u201cmean\u201d changes. But the modal travel mode, the modal shirt size, the modal first language are honest quantities: no sum over names was ever attempted, only a count. That is why the mode survives into every later chapter that touches categorical data, while the mean of such data never appears at all.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two modes are reported, never averaged',
      text: 'The bimodal frame $1, 2, 2, 3, 7, 8, 8, 9$ has two clusters: values 2 and 8 each occur TWICE, every other value once. The modes are 2 AND 8 — a list of two answers, not one. The average $(2 + 8) \\div 2 = 5$ is NOT a mode: it occurs once in the data and no count crowns it. Worse, 5 is precisely the mean of this frame (the sum 40 on $n = 8$) and precisely its median (the average of the 4th and 5th ordered values, 3 and 7) — a number that describes NEITHER cluster, standing in the empty valley between them. When the data is bimodal, no single centre is honest; report the shape.',
    },
    {
      kind: 'para',
      text: 'The bimodal frame deserves the slow read, because it is the counting objection to every single-number summary. Its two clusters (around 2 and around 8) are real populations mixed in one dataset — two shops, two machines, two species. The mean 5 and median 5 are arithmetically flawless and physically meaningless: no observation sits there. The modes 2 and 8 mark the clusters truthfully — the shape-first habit of Lesson 1.3, applied to centres.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the grouped median                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Median of Grouped Data' },
    {
      kind: 'para',
      text: 'Grouped data hides the readings, so no ordered list exists — yet the median survives, because its real engine was never the list: it was the POSITION $\\frac{n}{2}$. What replaces the list is the cumulative-frequency column, the same column that drew Lesson 1.2\u2019s ogive. The recipe has two moves: find WHERE the $\\frac{n}{2}$-th reading lives (the median class), then estimate where inside it the median stands (interpolation).',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Cumulative frequency, median class, interpolation',
      text: 'The CUMULATIVE FREQUENCY $cf$ of a class is the number of observations up to and including that class — the running total of the frequency column. The MEDIAN CLASS of a grouped table with $n$ observations is the first class whose cumulative frequency reaches $\\frac{n}{2}$. INTERPOLATION estimates the median\u2019s position INSIDE that class: the readings are assumed to spread uniformly across the class width, so the median advances in proportion to how much of the $\\frac{n}{2}$ quota the classes before it already met.',
    },
    {
      kind: 'para',
      text: 'D6 is the marks of 40 students in five classes of width 10 — Lesson 2.1\u2019s grouped table, which yielded the mean 30.75, now read for position. Build the cumulative-frequency column by running the frequencies 5, 7, 10, 11, 7 into a running total, giving $5, 12, 22, 33, 40$. The whole median hunt is now a reading exercise on this one table.',
    },
    {
      kind: 'table',
      caption: 'The D6 table with its cumulative-frequency column. The quota is n ÷ 2 = 20; the first class whose cf reaches 20 is 30–40 (cf runs 12 → 22 across it), so 30–40 is the median class.',
      head: ['Class interval', 'Frequency f', 'Cumulative frequency cf'],
      rows: [
        ['10 – 20', '5', '5'],
        ['20 – 30', '7', '12'],
        ['30 – 40', '10', '22 — the median class'],
        ['40 – 50', '11', '33'],
        ['50 – 60', '7', '40 = n'],
        ['Total', 'n = 40', ''],
      ],
    },
    {
      kind: 'para',
      text: 'The class hunt, in exam language. The quota is $\\frac{n}{2} = \\frac{40}{2} = 20$. Walk the cf column: after 10–20 the total is $5 < 20$; after 20–30 it is $12 < 20$; after 30–40 it is $22 \\ge 20$. The first class whose cf reaches 20 is 30–40 — in symbols, $12 < 20 \\le 22$ — so the median class is 30–40, with lower limit $L = 30$, frequency $f = 10$, width $h = 10$, and $cf = 12$ before it. Figure F3 shows the hunt as a picture: the first bar over the dashed line at $n \\div 2 = 20$ is the median class.',
    },
    {
      kind: 'derivation',
      title: 'The grouped median: interpolation from the uniform-spread assumption',
      statement: 'For a grouped table with total frequency $n$, median class with lower limit $L$, frequency $f$, width $h$, and cumulative frequency $cf$ before the median class, show that the median is $m = L + \\frac{\\frac{n}{2} - cf}{f} \\cdot h$.',
      steps: [
        {
          label: 'Locate the needed reading',
          formula: '\\frac{n}{2} - cf',
          explanation: 'The median is the $\\frac{n}{2}$-th reading, and the classes before the median class have supplied $cf$ of them, so the median is reading number $\\frac{n}{2} - cf$ INSIDE the class — for D6, $20 - 12 = 8$.',
        },
        {
          label: 'Assume the readings spread uniformly',
          formula: '\\text{depth} = \\frac{\\frac{n}{2} - cf}{f} \\cdot h',
          explanation: 'The class holds $f$ readings across width $h$; spread evenly, each unit of width carries $\\frac{f}{h}$ readings, so the need of $\\frac{n}{2} - cf$ readings carries the estimate a depth of $\\frac{\\frac{n}{2} - cf}{f} \\cdot h$.',
        },
        {
          label: 'Add the depth to the lower limit',
          formula: 'm = L + \\frac{\\frac{n}{2} - cf}{f} \\cdot h',
          explanation: 'The class starts at $L$, so the median is the lower limit plus the interpolated depth — the grouped analogue of the even rule.',
        },
      ],
      result: 'The grouped median is $m = L + \\frac{\\frac{n}{2} - cf}{f} \\cdot h$: find the median class from the cf column, then interpolate the middle reading inside it at a depth proportional to the unfilled quota $\\frac{n}{2} - cf$.',
    },
    {
      kind: 'para',
      text: 'Witness the formula on D6, where every ingredient is on the table: $L = 30$, $n \\div 2 = 20$, $cf = 12$, $f = 10$, $h = 10$. The quota deficit is $20 - 12 = 8$ readings; the fraction of the class is $\\frac{8}{10}$; the depth is $\\frac{8}{10} \\times 10 = 8$ marks; and the median is $30 + 8 = 38$ — exactly, no rounding anywhere. Contrast the mean of the same table, $\\frac{1480}{40} = 37$ from Lesson 2.1: the centres differ by one mark, and the direction of that difference is itself evidence about the shape, read formally in Lesson 2.3. Figure F3 closes the loop: the dashed quota line enters the highlighted bar, and the interpolation walks 8 marks deep into it.',
    },
    { kind: 'figure', caption: 'Figure F3 — the cumulative-frequency ladder of D6. The bars rise through cf = 5, 12, 22, 33, 40; the dashed line at n ÷ 2 = 20 first crosses the highlighted 30–40 bar (cf runs 12 → 22 across it). Its annotations read off the formula: L = 30 at the base, cf = 12 at entry, f = 10 as the rise, h = 10 as the width — and 30 + ((20 − 12) ÷ 10) × 10 lands at 38.', svg: stat2BFigLadder() },
    /* -------------------------------------------------------------- */
    /* 6. the grouped mode                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Mode of Grouped Data' },
    {
      kind: 'para',
      text: 'The grouped mode begins where the ungrouped one ends: with the most frequent class. The MODAL CLASS of a grouped table is the class with the greatest frequency — for D6 that is 40–50, with $f = 11$ against neighbours 10 and 7. But a class is an interval, not a value, so the grouped mode must answer a finer question: WHERE inside the modal class does the peak of the underlying distribution stand? The answer is a two-neighbour argument, and the derivation is a piece of ratio reasoning worth knowing cold for examinations.',
    },
    {
      kind: 'derivation',
      title: 'The grouped mode: the neighbour-pull ratio',
      statement: 'Let the modal class have lower limit $L$, width $h$, frequency $f_1$, with the preceding class at $f_0$ and the following class at $f_2$. Show that the mode is $M_o = L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\cdot h$.',
      steps: [
        {
          label: 'Name the two pulls',
          formula: 'f_1 - f_0 \\quad \\text{and} \\quad f_1 - f_2',
          explanation: 'Inside the modal class the peak is pulled by BOTH neighbours: the left pull is proportional to the gap $f_1 - f_0$, the right pull to $f_1 - f_2$ — for D6, $1$ and $4$.',
        },
        {
          label: 'Split the width in the ratio of the pulls',
          formula: '(f_1 - f_0) : (f_1 - f_2)',
          explanation: 'The stronger pull drags the peak FURTHER from its own side, so the peak divides the width in the ratio $(f_1 - f_0) : (f_1 - f_2)$ — for D6, $1 : 4$, the bigger share on the weaker left side because the strong right neighbour pulls the peak toward itself.',
        },
        {
          label: 'Convert the share to a depth',
          formula: '\\text{depth} = \\frac{f_1 - f_0}{(f_1 - f_0) + (f_1 - f_2)} \\cdot h = \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\cdot h',
          explanation: 'The left share of a width split in ratio $a : b$ is $\\frac{a}{a + b}$ of the whole, and $a + b = 2f_1 - f_0 - f_2$, the famous denominator — for D6, $5$.',
        },
        {
          label: 'Add the depth to the lower limit',
          formula: 'M_o = L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\cdot h',
          explanation: 'The peak stands at the lower limit plus its depth; even a vanished neighbour ($f_0 = 0$) is handled by the same denominator.',
        },
      ],
      result: 'The grouped mode is $M_o = L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\cdot h$: the peak splits the modal class width in the ratio $(f_1 - f_0) : (f_1 - f_2)$, pulled toward the stronger neighbour.',
    },
    {
      kind: 'para',
      text: 'Witness the formula on D7, the modal geometry of D6\u2019s own table: modal class 40–50 with $f_1 = 11$, left neighbour $f_0 = 10$, right neighbour $f_2 = 7$, width $h = 10$. The denominator is $2 \\times 11 - 10 - 7 = 5$; the numerator is $11 - 10 = 1$; the depth is $\\frac{1}{5} \\times 10 = 2$ marks; and the mode is $40 + 2 = 42$ — exactly. The ratio form says the same in one breath: the peak splits 40–50 in the ratio $1 : 4$. Figure F4 draws the histogram with its neighbouring tops 10, 11, 7 and the dashed mode line landing 2 marks inside the modal bar. The trio of centres on this one table now reads: mean $37$, median $38$, mode $42$ — three instruments, three answers, one shape.',
    },
    { kind: 'figure', caption: 'Figure F4 — the histogram of D6 and the modal-bar geometry. The neighbouring tops read f0 = 10, f1 = 11, f2 = 7, giving the denominator 2 × 11 − 10 − 7 = 5; the amber step marks the pull (11 − 10) ÷ 5 × 10 = 2 from L = 40, and the dashed teal line lands the mode at 42 inside the highlighted 40–50 bar.', svg: stat2BFigModeHist() },
    /* -------------------------------------------------------------- */
    /* 7. the three-measure census                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Choosing the Centre: a Three-Measure Census' },
    {
      kind: 'para',
      text: 'Three centres are now on the bench, each with a documented failure mode and a home ground. The census below is the working rule of the chapter: read the data\u2019s kind and shape FIRST, then quote the centre the evidence justifies. The last row previews Lesson 2.3, which reads the ORDER of the three answers as a measurement of skew.',
    },
    {
      kind: 'table',
      caption: 'The three-measure census. Every row is a verdict with a reason, not a habit.',
      head: ['The data in front of you', 'The honest centre', 'Why it wins'],
      rows: [
        ['Balanced, symmetric numeric data', 'the mean (Lesson 2.1)', 'every value counts equally; the balance property is the right summary'],
        ['Skewed money, income or waiting-time data', 'the median', 'the tail drags the mean; the median holds its position — robustness, quantified on D4 and D5'],
        ['Categorical data, or a “most typical” question', 'the mode', 'names cannot be summed or ranked; only the mode counts, so it is the sole centre a nominal variable owns'],
        ['Bimodal data — two real clusters', 'the two modes, reported', 'the mean and median stand in the empty valley; no single centre is honest (D8)'],
        ['D6\u2019s own marks table', 'the median 38', 'mean 37 < median 38 < mode 42 — the ordered ladder Lesson 2.3 names negative skew'],
      ],
    },
    {
      kind: 'para',
      text: 'The census also explains why examinations love this lesson. A grouped median question is two skills chained — build the cf column, then interpolate — each step checkable, none forgivable if skipped; a grouped mode question is one formula with a denominator that punishes slips; and choice-of-centre questions award marks for exactly the reasoning in the table above. The illustrations run all three at full length.',
    },
    /* -------------------------------------------------------------- */
    /* 8. worked illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Find the median of 2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5, and compare it with the mean',
      steps: [
        'Take: order the data first — sort the eleven readings.',
        'Now, the ordered list reads $1, 2, 3, 4, 5, 5, 5, 6, 8, 9, 12$, and $n = 11$ is odd.',
        'So, the median sits at position $\\frac{n + 1}{2} = \\frac{12}{2} = 6$ of the sorted list.',
        'Read the 6th value: $5$, the middle of the three 5s (ranks 5, 6, 7).',
        'Compare: the mean is $\\frac{60}{11} \\approx 5.45$, dragged above the median by the outlier 12.',
        'Hence median = 5; the outlier moved the mean but not the middle rank.',
      ],
      answer: 'Median = 5 (the 6th of 11 sorted values); mean = 60/11 ≈ 5.45',
    },
    {
      kind: 'example',
      title: 'Find the median of the grouped table: marks of 40 students in classes 10–20 (5), 20–30 (7), 30–40 (10), 40–50 (11), 50–60 (7)',
      steps: [
        'Take: build the cumulative-frequency column first — run the frequencies into a running total.',
        'Now, the cf column reads $5, 12, 22, 33, 40$, and the quota is $\\frac{n}{2} = \\frac{40}{2} = 20$.',
        'Hunt the median class: $12 < 20 \\le 22$, so the first class whose cf reaches 20 is 30–40.',
        'Read its ingredients: $L = 30$, $cf = 12$ (before), $f = 10$, $h = 10$.',
        'So, the median is $m = L + \\frac{\\frac{n}{2} - cf}{f} \\cdot h = 30 + \\frac{20 - 12}{10} \\times 10 = 30 + 8 = 38$.',
        'Hence median = 38, exactly — and the mean of the same table is $\\frac{1480}{40} = 37$.',
      ],
      answer: 'Median = 38 (median class 30–40; interpolation depth 8 marks)',
    },
    {
      kind: 'example',
      title: 'Find the mode of the same table, and state the mean–median–mode trio for the marks of these 40 students',
      steps: [
        'Take: the modal class is the one with the greatest frequency.',
        'Now, the frequencies are $5, 7, 10, 11, 7$, so the modal class is 40–50 with $f_1 = 11$.',
        'Read the neighbours: $f_0 = 10$ (class 30–40) and $f_2 = 7$ (class 50–60).',
        'So, the denominator is $2f_1 - f_0 - f_2 = 22 - 17 = 5$, and the numerator is $f_1 - f_0 = 1$.',
        'Hence the mode is $40 + \\frac{1}{5} \\times 10 = 40 + 2 = 42$ — the peak splits 40–50 in the ratio $1 : 4$.',
        'Compare the trio: mean $\\frac{1480}{40} = 37$, median $38$ (Illustration 2), mode $42$ — three centres, ordered, on one table.',
      ],
      answer: 'Mode = 42; the trio reads mean 37 < median 38 < mode 42',
    },
    {
      kind: 'example',
      title: 'A shop census of shirt sizes 6, 7, 8, 9 recorded frequencies 4, 9, 9, 3. Find the mode(s), and decide whether a single mode exists',
      steps: [
        'Take: the mode is a count — tally the sizes.',
        'Now, sizes 7 and 8 both carry the greatest frequency, 9 — a tie for the top.',
        'So, the data is bimodal: the modes are 7 AND 8, both to be reported.',
        'Check the fraud: $(7 + 8) \\div 2 = 7.5$ occurs once (frequency 1) — no count crowns it, so it is NOT a mode.',
        'Compare: the mean of the coded sizes would stand between the two clusters, describing neither.',
        'Hence report the pair of modes 7 and 8; a single mode does not exist for this census.',
      ],
      answer: 'Bimodal: modes 7 and 8 (each frequency 9); 7.5 is not a mode',
    },
    /* -------------------------------------------------------------- */
    /* 9. exam corner                                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where examinations put the median and the mode',
      text: 'JEE Main treats the grouped median and grouped mode as direct formula applications: know the median-class hunt from the cumulative-frequency column and the mode denominator $2f_1 - f_0 - f_2$ cold — one slip in reading $cf$ (before, not after) is the whole mark lost; the missing-observation median puzzle (an unknown $x$ pinned by a stated median and range) is a JEE regular and appears as Exercise 10. A-Level Statistics Topic 2 asks for medians and modes from grouped tables with interpolation shown; IB Mathematics AI 4.2 expects medians from ogives — Lesson 1.2\u2019s cumulative read drawn as a picture; HKDSE examines the median class explicitly; the digital SAT Problem Solving and Data Analysis set reads medians and modes off dot plots and histograms (Exercises 9 and 11 are the pattern); CUET and BITSAT run speed rounds on the position rules. All exercise items mimicking these formats are labelled exam-style — practice questions written for this lesson, not past-paper quotations.',
    },
    /* -------------------------------------------------------------- */
    /* 10. terms                                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vocabulary of Position and Peak' },
    {
      kind: 'terms',
      items: [
        { term: 'Median', def: 'The middle value of data arranged in order: the $\\frac{n+1}{2}$-th observation for odd $n$, the average of the $\\frac{n}{2}$-th and $\\frac{n}{2}+1$-th for even $n$. A centre priced by position, not by arithmetic.' },
        { term: 'Cumulative frequency', def: 'The running total $cf$ of observations up to and including a class — the column that drew Lesson 1.2\u2019s ogive and locates the median class.' },
        { term: 'Median class', def: 'The first class of a grouped table whose cumulative frequency reaches $\\frac{n}{2}$; it holds the middle reading: $cf \\text{ (before)} < \\frac{n}{2} \\le cf \\text{ (after)}$.' },
        { term: 'Interpolation', def: 'The estimate of the median\u2019s position inside the median class, assuming the readings spread uniformly across the class width: depth $= \\frac{\\frac{n}{2} - cf}{f} \\cdot h$.' },
        { term: 'Uniform spread assumption', def: 'The assumption behind grouped interpolation: a class\u2019s readings are treated as evenly spread along its width, so counts convert to depths proportionally.' },
        { term: 'Mode', def: 'The observation with the greatest frequency; the only centre defined for every data kind, and the only one a nominal variable can own. Data may have one mode, several, or none.' },
        { term: 'Modal class', def: 'The class of a grouped table with the greatest frequency; the grouped mode interpolates the peak inside it from the two neighbouring frequencies.' },
        { term: 'Bimodal', def: 'Owning two modes — two values tying for the greatest frequency, usually marking two real clusters. Both modes are reported; averaging them produces a number that is not a mode.' },
        { term: 'Robustness', def: 'Insensitivity of a centre to extreme observations. The median changes only if a change crosses the middle rank; the mean absorbs every excess in full.' },
        { term: 'Middle pair', def: 'For even $n$, the observations at ranks $\\frac{n}{2}$ and $\\frac{n}{2}+1$; their average is the median, which need not be an observation.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 11. formula cards                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Formula Cards' },
    { kind: 'formula', name: 'Median, ungrouped (odd n)', latex: 'm = x_{\\left(\\frac{n+1}{2}\\right)}', note: 'Order the data first, then read the position. D4: the 6th of 11 sorted values = 5.' },
    { kind: 'formula', name: 'Median, ungrouped (even n)', latex: 'm = \\frac{1}{2}\\left(x_{\\frac{n}{2}} + x_{\\frac{n}{2}+1}\\right)', note: 'Average the middle pair. D5: (5 + 6) ÷ 2 = 5.5 — the median need not be an observation.' },
    { kind: 'formula', name: 'Median, grouped (interpolation)', latex: 'm = L + \\frac{\\frac{n}{2} - cf}{f} \\cdot h', note: 'Median class from the cf column, then interpolate. D6: 30 + ((20 − 12) ÷ 10) × 10 = 38.' },
    { kind: 'formula', name: 'Mode, grouped (interpolation)', latex: 'M_o = L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\cdot h', note: 'Neighbour pull: the peak splits the modal class in ratio (f1 − f0) : (f1 − f2). D7: 40 + (1 ÷ 5) × 10 = 42.' },
    /* -------------------------------------------------------------- */
    /* 12. quiz                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check on the median and the mode',
      items: [
        {
          q: 'What is the median of the readings 2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5 (dataset D4)?',
          options: [
            '5 — the 6th of the 11 sorted values, at position (n + 1) ÷ 2',
            '60/11 ≈ 5.45 — the mean of the eleven readings',
            '5.5 — the average of the two middle readings',
            '6 — the value that follows the three 5s in the sorted list',
            '12 — the largest reading, since the median must exceed most values',
          ],
          answer: 0,
          explain: 'Sorting gives 1, 2, 3, 4, 5, 5, 5, 6, 8, 9, 12 with n = 11 odd, so the median is the (11 + 1)/2 = 6th value: 5. Option 60/11 ≈ 5.45 is the mean — arithmetic, not position; 5.5 would need an even n; 6 is the 8th value, not the 6th; and the largest reading is the extreme the median ignores.',
        },
        {
          q: 'For the ten readings 1, 2, 3, 4, 5, 6, 7, 8, 9, 15 (dataset D5), what is the median?',
          options: [
            '5, the 5th sorted value',
            '6, the 6th sorted value',
            '10, the average of the two extreme values 5 and 15',
            '6.5, the mean of the ten readings\u2019 middle region',
            '5.5, the average of the 5th and 6th sorted values',
          ],
          answer: 4,
          explain: 'With n = 10 even, the median is the average of the 5th and 6th ordered values: (5 + 6)/2 = 5.5. Option 5 stops at one member of the middle pair; 6 takes the other; 10 averages the extremes, the wrong pair; and 6.5 guesses at the mean — which is 6.0, itself shifted by the 15.',
        },
        {
          q: 'The marks of 40 students are grouped 10–20 (5), 20–30 (7), 30–40 (10), 40–50 (11), 50–60 (7). What is the median of the grouped data?',
          options: [
            '30, the lower limit of the median class',
            '35, the class mark of the median class 30–40',
            '38, from 30 + ((20 − 12) ÷ 10) × 10',
            '37, the mean of the same table',
            '40, the upper limit of the median class',
          ],
          answer: 2,
          explain: 'The cf column reads 5, 12, 22, 33, 40 and the quota n/2 = 20 first lands in class 30–40 (12 < 20 ≤ 22), so m = 30 + ((20 − 12)/10) × 10 = 38. Option 30 stops at the class entry, ignoring the 8-mark interpolation; 35 is the class mark — the mean\u2019s assumption, not the median\u2019s position; 37 is the mean 1480/40, a different centre; and 40 takes the depth to the full width instead of the 8/10 fraction.',
        },
        {
          q: 'On the same table, what is the mode of the grouped data?',
          options: [
            '40, the lower limit of the modal class 40–50',
            '45, the class mark of the modal class',
            '11, the greatest frequency in the table',
            '42, from 40 + ((11 − 10) ÷ (2 × 11 − 10 − 7)) × 10',
            '38, the median of the table',
          ],
          answer: 3,
          explain: 'The modal class is 40–50 with f1 = 11, neighbours f0 = 10 and f2 = 7; the denominator 2 × 11 − 10 − 7 = 5 gives mode 40 + (1/5) × 10 = 42. Option 40 quotes the class entry, ignoring the neighbour pull; 45 is the class mark, right only when the neighbours balance; 11 is a frequency, not a mark; and 38 is this table\u2019s median.',
        },
        {
          q: 'The frame 1, 2, 2, 3, 7, 8, 8, 9 has mean 5 and median 5. What is the honest reading of its centre?',
          options: [
            '5, because the mean and the median agree',
            'two modes, 2 and 8 — report both, since each occurs twice and no single centre is honest',
            '5 is also the mode, because (2 + 8) ÷ 2 = 5',
            '2, the mode that comes first in the sorted list',
            '8, the mode on the larger side of the data',
          ],
          answer: 1,
          explain: 'Values 2 and 8 each occur twice, every other value once, so the frame is bimodal and the honest summary names both modes. Option 5 misreads the mean–median agreement as honesty — both stand in the empty valley where no observation lives; (2 + 8)/2 = 5 is not a mode because 5 occurs only once; and picking 2 or 8 alone hides half the data.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 13. exercises                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises on the Median and the Mode',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Find the median of the five readings 7, 3, 9, 5, 11.',
              solution: [
                'Take: order the five readings first — $3, 5, 7, 9, 11$.',
                'Now, $n = 5$ is odd, so the median sits at position $\\frac{5 + 1}{2} = 3$.',
                'Read the 3rd value: it is $7$.',
                'Check: two readings (3, 5) lie below and two (9, 11) above — the split is exact.',
                'Hence median = 7, an actual observation.',
              ],
              answer: 'Median = 7',
            },
            {
              q: 'Find the mode of the six readings 2, 4, 4, 7, 9, 4.',
              solution: [
                'Take: the mode needs only a count of each value — no ordering.',
                'Now, the value 4 occurs three times; 2, 7 and 9 occur once each.',
                'So, the greatest frequency is 3, and it belongs to 4 alone.',
                'Hence mode = 4 (frequency 3).',
              ],
              answer: 'Mode = 4',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the median of the four readings 12, 5, 9, 3.',
              solution: [
                'Take: order the four readings — $3, 5, 9, 12$.',
                'Now, $n = 4$ is even, so the median is the average of ranks $\\frac{4}{2} = 2$ and $3$: the values $5$ and $9$.',
                'So, median $= \\frac{5 + 9}{2} = 7$.',
                'Hence median = 7 — not an observation, exactly as the even rule allows.',
              ],
              answer: 'Median = 7',
            },
            {
              q: 'Find the median of the first nine natural numbers.',
              solution: [
                'Take: the list $1, 2, 3, \\ldots, 9$ is already ordered, with $n = 9$.',
                'Now, the median position is $\\frac{9 + 1}{2} = 5$.',
                'Read the 5th value: it is $5$.',
                'Check: four readings (1 to 4) sit below and four (6 to 9) above — the split is exact.',
                'Hence median = 5.',
              ],
              answer: 'Median = 5',
            },
            {
              q: 'A dataset has $n = 15$ observations. At which position of the ordered list does its median sit?',
              solution: [
                'Take: for odd $n$ the median position is $\\frac{n + 1}{2}$.',
                'Now, with $n = 15$: $\\frac{15 + 1}{2} = 8$.',
                'So, the median is the 8th value of the ordered list.',
                'Check: seven readings lie below it and seven above — exactly half each side.',
                'Hence the median is the 8th value.',
              ],
              answer: 'The median is the 8th value (position (15 + 1)/2 = 8)',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Find the median of the grouped table: classes 5–15 (6 students), 15–25 (8), 25–35 (10), 35–45 (4).',
              solution: [
                'Take: build the cf column — the frequencies $6, 8, 10, 4$ run into $cf = 6, 14, 24, 28$, with $n = 28$.',
                'Now, the quota is $\\frac{n}{2} = 14$, and the cf column shows $6 < 14 \\le 14$: the first class whose cf reaches 14 is 15–25.',
                'Read the ingredients: $L = 15$, $cf = 6$ (before), $f = 8$, $h = 10$.',
                'So, median $= L + \\frac{\\frac{n}{2} - cf}{f} \\cdot h = 15 + \\frac{14 - 6}{8} \\times 10 = 15 + 10 = 25$.',
                'Check on the figure: the dashed quota line at $n \\div 2 = 14$ lands exactly on the top of the highlighted 15–25 bar.',
                'Hence median = 25, exactly.',
              ],
              answer: 'Median = 25 (median class 15–25; depth (14 − 6)/8 × 10 = 10 marks)',
              figures: [
                { caption: 'The cf ladder of Ex6: cf 6, 14, 24, 28, the dashed quota line grazing the top of the highlighted 15–25 bar; interpolation from L = 15, cf = 6, f = 8 lands at 25.', svg: stat2BSolLadder() },
              ],
            },
            {
              q: 'Find the mode of the grouped table: classes 0–10 (6 students), 10–20 (9), 20–30 (7).',
              solution: [
                'Take: the modal class is the one with the greatest frequency — the counts $6, 9, 7$ name 10–20, with $f_1 = 9$.',
                'Now, the neighbours are $f_0 = 6$ and $f_2 = 7$, so the denominator is $2 \\times 9 - 6 - 7 = 5$.',
                'So, the depth is $\\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\cdot h = \\frac{3}{5} \\times 10 = 6$ marks in from $L = 10$.',
                'Check the ratio form: the pull gaps $3 : 2$ split the width 10 as shares 6 and 4 — the left share is 6.',
                'Hence mode $= 10 + 6 = 16$, exactly.',
              ],
              answer: 'Mode = 16 (modal class 10–20; pull (9 − 6)/5 × 10 = 6 marks in from 10)',
              figures: [
                { caption: 'The modal geometry of Ex7: bars 6, 9, 7, the dashed mode line landing 6 marks inside the highlighted 10–20 bar, at 16.', svg: stat2BSolModal() },
              ],
            },
            {
              q: 'For the table of D6 — 40 students in classes 10–20 (5), 20–30 (7), 30–40 (10), 40–50 (11), 50–60 (7) — identify the median class. (No interpolation is asked.)',
              solution: [
                'Take: build the cumulative-frequency column of D6.',
                'Now, the running totals are $5, 12, 22, 33, 40$, and the quota is $\\frac{40}{2} = 20$.',
                'So, walk the column: $5 < 20$, $12 < 20$, $22 \\ge 20$ — the first cf to reach 20 sits at class 30–40.',
                'State the check: $12 < 20 \\le 22$, that is, cf before < quota ≤ cf after.',
                'Hence the median class is 30–40 — the class hunt is the skill this exercise isolates.',
              ],
              answer: 'Median class = 30–40 (cf before = 12 < 20 ≤ 22 = cf after)',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Write the sorted list of D4 — 2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5 — and find the median by the position law alone.',
              solution: [
                'Take: sort the eleven readings — $1, 2, 3, 4, 5, 5, 5, 6, 8, 9, 12$ — and count $n = 11$.',
                'Now, the median position for odd $n$ is $\\frac{11 + 1}{2} = 6$.',
                'So, read the 6th value of the sorted list: $5$, the middle dot of the three 5s in the figure.',
                'Check: five readings lie below it and five above — the split is exact.',
                'Hence the median of D4 is 5, read from a position, never computed from a sum.',
              ],
              answer: 'Median = 5 (the 6th sorted value of 11)',
              figures: [
                { caption: 'The sorted strip of D4 for Ex9: the three 5s stacked with ranks 5, 6, 7 labelled and the rank 6 dot ringed — the median 5 is read, not computed.', svg: stat2BSolStrip() },
              ],
            },
            {
              q: 'Exam-style (JEE pattern): the median of the five observations 5, 7, x, 11, 13 is 9, where $7 \\le x \\le 11$. Find x.',
              solution: [
                'Take: with $7 \\le x \\le 11$, the list $5, 7, x, 11, 13$ is already in increasing order — x sits third.',
                'Now, $n = 5$ is odd, so the median is the 3rd value, and it is given to be 9.',
                'So, the 3rd value of the sorted list is $x$ itself: $x = 9$.',
                'Check the condition: $7 \\le 9 \\le 11$ holds, so the ordering assumption was legitimate — the list sorts to $5, 7, 9, 11, 13$, whose 3rd value is 9.',
                'Hence x = 9; outside $7 \\le x \\le 11$ a fixed reading would occupy the 3rd rank instead.',
              ],
              answer: 'x = 9 (the median pins the 3rd sorted value; 7 ≤ x ≤ 11 makes x that value)',
            },
            {
              q: 'Exam-style (digital SAT pattern): a shop census records shirt sizes 6, 7, 8, 9 with frequencies 4, 9, 9, 3. Find the mode(s), and explain why the average of the tied values is not a mode.',
              solution: [
                'Take: the mode is a count — tally the census: sizes 6, 7, 8, 9 carry 4, 9, 9, 3 shirts.',
                'Now, the greatest frequency 9 occurs twice: sizes 7 AND 8 tie for the top.',
                'So, the census is bimodal — the honest report names both modes, 7 and 8.',
                'Check the fraud: $(7 + 8) \\div 2 = 7.5$ occurs once in the whole census — no count crowns it as a mode.',
                'Compare on the figure: two separate stacks of nine stand at 7 and 8.',
                'Hence report the two modes 7 and 8; no single mode exists.',
              ],
              answer: 'Bimodal: modes 7 and 8 (frequency 9 each); 7.5 is not a mode',
              figures: [
                { caption: 'The shirt-size stacks of Ex11: frequencies 4, 9, 9, 3, the 7- and 8-stacks ringed as the two tied modes.', svg: stat2BSolBimodal() },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Robustness quantified: compute the mean and the median of D4 with the outlier 12 in place, recompute both with the 12 deleted, and state which centre moved more.',
              solution: [
                'Take: with the 12 in place, the mean is $\\frac{60}{11} \\approx 5.45$ and the median is 5 (the 6th of 11 sorted values).',
                'Now, delete the 12: the ten remaining readings sum to 48, so the mean is $\\frac{48}{10} = 4.8$.',
                'So, sort the ten — $1, 2, 3, 4, 5, 5, 5, 6, 8, 9$ — and the even rule gives median $= \\frac{5 + 5}{2} = 5$: unmoved.',
                'Compare the moves: the mean fell by $\\frac{60}{11} - 4.8 \\approx 0.65$; the median fell by $5 - 5 = 0$.',
                'Hence the mean moved more ($0.65$ against $0$): the outlier\u2019s full excess is a drag the median\u2019s rank-counting never feels.',
              ],
              answer: 'Mean moved ≈ 0.65 (60/11 → 4.8); median moved 0 (5 → 5, unmoved) — the mean moved more',
            },
            {
              q: 'Exam-style (ratio argument): show that the mode of D6\u2019s table splits the modal class 40–50 in the ratio 1 : 4, recover the mode 42 from the ratio alone, and explain why the formula\u2019s denominator is $2f_1 - f_0 - f_2$.',
              solution: [
                'Take: name the three frequencies of the modal region — $f_0 = 10$ (class 30–40), $f_1 = 11$ (class 40–50), $f_2 = 7$ (class 50–60).',
                'Now, the pull gaps are $f_1 - f_0 = 1$ on the left and $f_1 - f_2 = 4$ on the right, so the peak splits the width in the ratio $1 : 4$.',
                'So, the left share of the width is $\\frac{1}{1 + 4} \\times 10 = 2$ marks, placing the peak at $40 + 2 = 42$.',
                'Explain the denominator: $2f_1 - f_0 - f_2 = (f_1 - f_0) + (f_1 - f_2) = 1 + 4 = 5$ — exactly the whole of the ratio, which is why the formula reads $M_o = L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\cdot h$.',
                'Verify by the formula: $40 + \\frac{1}{5} \\times 10 = 42$ — the ratio argument and the formula are one statement.',
                'Hence mode = 42, with the split $1 : 4$ witnessed two ways.',
              ],
              answer: 'Mode = 42 (the 1 : 4 split gives depth 2; the denominator 5 is the split\u2019s whole)',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The choice census on D6: the mean is 37, the median 38, the mode 42. Assemble the trio, read the shape it describes, and argue which single measure honestly reports the centre of these marks — or whether none does.',
              solution: [
                'Take: assemble the trio — mean $\\frac{1480}{40} = 37$, median $38$ (the cf ladder), mode $42$ (the neighbour pull).',
                'Now, read the shape: the peak class 40–50 sits right of centre; the thin run $f = 7$ at 50–60 caps the right and the light $f = 5$ at 10–20 opens a longer left run.',
                'So, the ladder $37 < 38 < 42$ is the signature Lesson 2.3 names for a left-running tail — the low marks drag the mean down while the crowded high classes hold the mode up.',
                'Argue the verdict: marks are money-like, skewed data quoted for a typical student — the census of this lesson hands it to the median.',
                'Check the alternatives: the mean 37 is the dragged instrument; the mode 42 names the crowd, not the balance.',
                'Hence the honest single centre is the median 38, with the ladder 37 < 38 < 42 reported as the shape\u2019s testimony.',
              ],
              answer: 'Median = 38 — the honest centre for skewed marks-like data; the ladder mean 37 < median 38 < mode 42 is reported as the shape',
            },
            {
              q: 'Two essays. (i) Prove the grouped-median formula $m = L + \\frac{\\frac{n}{2} - cf}{f} \\cdot h$ from the uniform-spread assumption, and witness it on D6. (ii) On the frame 1, 2, 2, 3, 7, 8, 8, 9, compute the mean, median and modes, and argue what an honest summary must look like.',
              solution: [
                'Take (i): the median class holds $f$ readings assumed spread evenly across the width $h$, so the class carries $\\frac{f}{h}$ readings per unit of width.',
                'Now, the classes before the median class have already supplied $cf$ readings, so the median is reading number $\\frac{n}{2} - cf$ inside the class.',
                'So, depth = readings needed ÷ readings per unit $= \\frac{\\frac{n}{2} - cf}{f} \\cdot h$, and $m = L + \\text{depth}$.',
                'Witness on D6: $m = 30 + \\frac{20 - 12}{10} \\times 10 = 30 + 8 = 38$ — exactly the cf-ladder answer.',
                'Take (ii): the frame sums to 40 on $n = 8$, so the mean is $\\frac{40}{8} = 5$; the even rule gives median $= \\frac{3 + 7}{2} = 5$; and the counts 2, 2 and 8, 8 give modes $2$ AND $8$.',
                'Now, the modes mark two real clusters; the agreeing mean and median stand at 5, a value occurring only once, in the empty valley.',
                'So, every single-number summary is arithmetically correct and physically false: no observation lives at 5.',
                'Hence the honest summary reports the shape — modes $\\{2, 8\\}$ — and the formula stands proved.',
              ],
              answer: 'm = L + ((n/2 − cf)/f) · h, witnessed at 38 on D6; the bimodal frame is honestly read as modes {2, 8} — its mean and median 5 stand in the empty valley',
            },
          ],
        },
      ],
    },
  ],
}

export const lessonStat203: Lesson = {
  id: 'stat-the-empirical-relation-and-combined-means',
  number: '2.3',
  title: 'The Empirical Relation and Combined Means',
  concepts: [
    'empirical relation',
    'moderate skew',
    'skew direction',
    'combined mean',
    'group total',
    'mean of means',
    'equal-size law',
    'reverse problem',
  ],
  objectives: [
    'State the skew-direction law — mean above median is a right tail, mean below median is a left tail — and read the D6 ladder 37 < 38 < 42 at sight',
    'Apply the empirical relation mode ≈ 3 × median − 2 × mean as a prediction, and price its error honestly on both chapter witnesses',
    'Derive the combined mean from the group totals and merge any number of groups by weighing with sizes, never by habit',
    'Name the mean-of-means fraud, quantify it, and prove the one case — equal sizes — where the simple average is legal',
    'Run the reverse problem: recover a missing group mean from the combined mean, the sizes and the other group',
  ],
  prerequisites: ['stat-median-and-mode', 'stat-reading-shape-before-numbers'],
  sources: ['cengage-m2-statistics', 'openstax-intro-statistics', 'ncert-11-statistics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Three Measures Start Talking' },
    {
      kind: 'para',
      text: 'Chapter 2 has spent two lessons building its instruments one at a time. Lesson 2.1 constructed the mean, first for a bare list of values and then for grouped data, and it left behind the single most useful accounting identity in statistics: a group of $n$ values with mean $\\bar{x}$ carries the total $n\\bar{x}$, because the mean was defined as exactly that total shared out evenly. Lesson 2.2 constructed the median and the mode — position and peak, the two measures that do not need every value on stage — and it closed by displaying the three of them side by side on one shared table. This lesson makes the three measures talk to each other. The conversation runs along two bridges: an approximate bridge, the empirical relation, which connects all three measures on moderately skewed data and predicts one from the other two; and an exact bridge, the combined mean, which tells you what happens when two or more groups are merged into one and which reduces, in the end, to the weighted mean you already own.',
    },
    {
      kind: 'para',
      text: 'The shared table deserves one more look before anything is built on it, because every witness in the first half of this lesson lives there. Lesson 2.2 grouped the marks of 40 students into five classes and read three measures off the finished table: the mean from the $fx$ column, the median from the cumulative column, and the mode from the modal class. The table is reproduced below exactly as 2.2 left it, with the $fx$ column added — the ground the whole chapter stands on.',
    },
    {
      kind: 'table',
      caption: 'The D6 grouped table: marks of 40 students, the shared frame of Lessons 2.2 and 2.3. The fx column sums to 1480, so the mean is 37; the cumulative column locates the median at 38 and the modal interpolation lands the mode at 42.',
      head: ['Class', 'Midpoint x', 'Frequency f', 'f × x', 'Cumulative cf'],
      rows: [
        ['10–20', '15', '5', '75', '5'],
        ['20–30', '25', '7', '175', '12'],
        ['30–40', '35', '10', '350', '22'],
        ['40–50', '45', '11', '495', '33'],
        ['50–60', '55', '7', '385', '40'],
        ['Total', '', '40', '1480', ''],
      ],
    },
    {
      kind: 'para',
      text: 'From that one table, three numbers: the mean is $1480/40 = 37$; the median is $30 + ((20 - 12)/10) \\times 10 = 38$; the mode is $40 + ((11 - 10)/5) \\times 10 = 42$. And here is the observation that opens the lesson\'s first bridge: the three measures arrive in a strict rank order, mean 37, then median 38, then mode 42. Order is information. A symmetric batch would have put all three measures at the same point; this batch refuses, and the direction of its refusal is the direction of its tail. Reading the order of the measures is therefore a way of reading the shape of the data without drawing anything — the discipline Lesson 1.3 practised by eye, now practised by arithmetic.',
    },
    {
      kind: 'para',
      text: 'The plan, in order: first the ladder and the skew law, which converts any mean-versus-median comparison into a statement about the tail; then the empirical relation, Pearson\'s approximate formula that predicts the mode from the median and the mean, with both of its chapter witnesses and both of its honest failures; then the combined mean, derived from group totals and merged without loss; then the mean-of-means fraud, its one legal case, and the reverse problem that runs the algebra backwards; then the unification with the weighted mean of Lesson 2.1; and finally four worked Illustrations, the exam corner, and the exercise set. Every number that appears is one of the chapter\'s pinned numbers — nothing is invented for display.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two bridges, one chapter close',
      text: 'Keep the two bridges separate in your mind, because their statuses differ. The empirical relation is APPROXIMATE — a reading heuristic with a stated lane (moderately skewed, unimodal) and a measurable error. The combined mean is EXACT — an algebraic identity that follows from the definition of the mean and holds for every group, skewed or not, large or small. Examiners test both; only one of them can be proved. Know which is which before you write a solution.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the ladder and the skew law                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Ladder and the Skew Law' },
    {
      kind: 'para',
      text: 'Lesson 1.3 taught you to read skew by eye: a histogram with a long right tail drags its mean above its median, and a long left tail drags the mean below. Lesson 2.2 handed you the three measures as numbers. Put the two lessons together and the eye becomes unnecessary: the SIGN of the difference between mean and median is itself the skew reading. The law deserves a formal statement, because it is the workhorse of every "which way does the tail run" question an examination can ask.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The skew-direction law',
      text: 'A unimodal distribution is said to be POSITIVELY (right) SKEWED if its mean exceeds its median, and NEGATIVELY (left) SKEWED if its mean is less than its median. Thus, in symbols, $\\bar{x} > m \\Rightarrow$ positive (right) skew, and $\\bar{x} < m \\Rightarrow$ negative (left) skew, where $m$ denotes the median. The reading: the tail pulls the mean toward itself, while the median holds the middle position — so the mean always lies on the tail\'s side of the median.',
    },
    {
      kind: 'para',
      text: 'The chapter\'s own frames certify the law in both directions, and it is worth running all three checks explicitly. For example:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) On the D4 frame (eleven readings with the outlier 12), the mean is $60/11 \\approx 5.45$ and the median is $5$: the mean exceeds the median, so the batch is positively (right) skewed — the outlier 12 is the right tail, and it has dragged the mean past the median exactly as the law predicts.',
        '(ii) On the D5 frame (the values 1 through 9 together with 15), the mean is $60/10 = 6.0$ and the median is $5.5$: again the mean sits above, so the skew is positive — the lone 15 is the tail.',
        '(iii) On the D6 table, the ladder runs $37 < 38 < 42$: the mean lies BELOW the median, so the skew is negative (left) — the low-mark tail drags the mean down while the peak of the distribution, priced by the mode at 42, stays high.',
      ],
    },
    {
      kind: 'para',
      text: 'The skew law picture below draws both directions on two stacked number lines — the D6 ladder on top, the D4 pair beneath — so the geometry is visible at a glance: on the left-skew line the mean sits lowest, the median next, the mode highest; on the right-skew line the order flips. One picture, one rule: find the mean, find the median, and the tail\'s direction is settled.',
    },
    {
      kind: 'figure',
      caption: 'The skew law on the chapter\'s frames. Top line: the D6 ladder mean 37 < median 38 < mode 42 — a negative (left) skew, tail arrow pointing left. Bottom line: the D4 pair median 5 and mean 60/11 ≈ 5.45 — a positive (right) skew, tail arrow pointing right. The mean always lies on the tail\'s side of the median.',
      svg: stat2CSkewLawFig(),
    },
    {
      kind: 'formula',
      name: 'The skew rules',
      latex: '\\bar{x} > m \\Rightarrow \\text{positive (right) skew}, \\quad \\bar{x} < m \\Rightarrow \\text{negative (left) skew}',
      note: 'The mean is pulled toward the tail; the median holds the middle. Read the skew from the sign of mean minus median.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The law compares mean and median, not all three',
      text: 'The rigorous skew reading uses the mean and the median only. The mode joins the story through the LADDER — in moderate skew the mode lies beyond the median, on the side away from the mean — but the mode is the least reliable of the three measures (small samples and bimodal data break it), so an examination answer should always ground the skew claim in mean versus median and treat the mode\'s position as supporting evidence, not as the proof.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the empirical relation                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Empirical Relation' },
    {
      kind: 'para',
      text: 'With the ladder in hand, a natural question asks itself: if the three measures line up in a fixed order on skewed data, do they also keep a fixed DISTANCE? Karl Pearson observed, on a great many moderately skewed unimodal datasets, that they very nearly do — so nearly that the observation is worth writing as a formula, with the honest warning that it is a formula about experience, not about proof. The relation connects all three measures of central tendency in one line.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The empirical relation (Karl Pearson, approximate)',
      text: 'For a MODERATELY skewed unimodal distribution, the mode is approximately given by $\\text{mode} \\approx 3m - 2\\bar{x}$, where $m$ is the median and $\\bar{x}$ the mean. Thus the mode can be PREDICTED from the other two measures: take twice the mean from three times the median. The relation is empirical — it is an observed regularity with a stated lane, not an identity — and every answer built on it must say "approximately".',
    },
    {
      kind: 'para',
      text: 'Test the relation on the chapter\'s witnesses, because a formula for examiners is best learned through its successes AND its failures. Witness 1, the D6 table: the median is 38 and the mean is 37, so the predicted mode is $3 \\times 38 - 2 \\times 37 = 114 - 74 = 40$. The actual mode, from 2.2\'s interpolation on the modal class, is 42. The prediction misses by 2 marks — about $2/42 \\approx 4.8\\%$ of the true value — close enough to be useful, honest enough to report. Witness 2, the D4 frame: the median is 5 and the mean is $60/11$, so the predicted mode is $3 \\times 5 - 2 \\times (60/11) = 15 - 120/11 = 45/11 \\approx 4.09$. The actual mode is 5. This time the miss is $5 - 45/11 = 10/11 \\approx 0.91$, which is $(10/11)/5 = 2/11 \\approx 18.2\\%$ of the true mode — nearly four times the relative error of the first witness.',
    },
    {
      kind: 'para',
      text: 'Side by side, the two witnesses teach more than either alone. The relation honoured the D6 table (forty values, a smooth single peak, moderate skew) to within five percent, and embarrassed itself on D4 (eleven values, one violent outlier at 12, skew driven by a single point). That contrast is the lesson\'s honesty spine: the approximation DEGRADES as samples shrink and as skew stops being moderate, and a careful solver prices the degradation instead of hiding it. Both relative errors — $2/42 \\approx 4.8\\%$ and $2/11 \\approx 18.2\\%$ — are pinned numbers of this chapter, and Exercise 13 asks you to rank them and say why they rank as they do.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A reading heuristic, not an identity',
      text: 'The empirical relation fails in three declared places: on SMALL samples, where a single value can move the mean more than the whole shape can; on BIMODAL data, where "the" mode is an ambiguous object to begin with; and FAR from moderate skew, where the ladder itself loses its fixed spacing. It is a READING heuristic for moderately skewed unimodal data, and examination questions use it only in that lane — typically "given the mean and the median, estimate the mode". State the approximation in your solution; an answer that presents 40 as THE mode of the D6 table, silently, is a wrong answer wearing a right costume.',
    },
    {
      kind: 'formula',
      name: 'The empirical relation',
      latex: '\\text{mode} \\approx 3\\,\\text{median} - 2\\,\\text{mean}',
      note: 'Pearson\'s approximate relation, moderate skew only. On D6: 3(38) − 2(37) = 40 against an actual mode of 42.',
    },
    /* -------------------------------------------------------------- */
    /* 4. why the mode lands beyond the median                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why the Mode Lands Beyond the Median' },
    {
      kind: 'para',
      text: 'The relation $\\text{mode} \\approx 3m - 2\\bar{x}$ looks, at first meeting, like numerology — why would the coefficients 3 and 2 know anything about a distribution? The derivation below answers with a shape argument: on skewed data the three measures fall at ordered distances from the bulk of the values, and the relation is nothing more than the natural two-step extrapolation along that order. Nothing mystical survives the derivation, which is exactly the point.',
    },
    {
      kind: 'derivation',
      title: 'The shape argument: the relation as a two-step extrapolation',
      statement: 'On moderately skewed unimodal data, show that the ladder mean, median, mode is evenly enough spaced that the mode is approximated by stepping past the median by the median−mean gap: mode ≈ 3m − 2x-bar.',
      steps: [
        {
          label: 'Where the tail pulls each measure',
          formula: '\\bar{x} \\text{ moves most}, \\quad m \\text{ moves less}, \\quad \\text{mode moves least}',
          explanation: 'The tail is a small number of extreme values. The mean responds to every value\'s size, so the tail drags it furthest; the median responds only to position, so it moves less; the mode sits on the peak, deep in the mass of the data, and barely moves at all.',
        },
        {
          label: 'The ladder on the line',
          formula: '\\text{left skew: } \\bar{x} < m < \\text{mode}; \\quad \\text{right skew: mode} < m < \\bar{x}',
          explanation: 'Ordering the three measures along the value axis, the mean lies at one end (the tail\'s side), the mode at the other (the peak\'s side), and the median between them — the D6 ladder 37 < 38 < 42 read left to right.',
        },
        {
          label: 'The observed spacing',
          formula: 'm - \\bar{x} \\approx \\text{mode} - m',
          explanation: 'On a great many moderately skewed unimodal datasets, Pearson observed that the median sits roughly at the MIDPOINT of the mean-to-mode span: the two gaps, median minus mean and mode minus median, are approximately equal. This is the empirical content — an observation, not a theorem.',
        },
        {
          label: 'Solve the spacing for the mode',
          formula: '\\text{mode} \\approx m + (m - \\bar{x}) = 3m - 2\\bar{x}',
          explanation: 'If the two gaps are equal, the mode is found by stepping past the median by exactly the median−mean gap — a two-step extrapolation along the ladder. Collect the terms and the 3 and the 2 appear: the coefficients were never magic, only arithmetic.',
        },
      ],
      result: 'Thus the empirical relation $\\text{mode} \\approx 3m - 2\\bar{x}$ is the equal-spacing assumption of the ladder written as a formula — reasonable on moderately skewed unimodal data, unreliable outside that lane, and always a prediction to be checked against the actual mode when one is available.',
    },
    {
      kind: 'para',
      text: 'The extrapolation picture below draws the mechanics on the D6 numbers. The mean 37 and the median 38 sit one gap apart; the prediction steps the SAME gap once more past the median and lands the open ring at 40; the actual mode 42 stands beside it, and the two-mark stretch between ring and marker is the approximation\'s honest gap — shown, not hidden. On D4 the same construction overshoots more visibly (45/11 against an actual 5), which is the small-sample warning of the previous section drawn in numbers.',
    },
    {
      kind: 'figure',
      caption: 'The empirical relation as an extrapolation on the D6 table: from mean 37 to median 38 is one gap; stepping the same gap once more past the median predicts the mode at 40 (the open ring); the actual mode 42 stands beside it — the honest error of 2 marks left in view.',
      svg: stat2CExtrapFig(),
    },
    /* -------------------------------------------------------------- */
    /* 5. the combined mean                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Combined Mean' },
    {
      kind: 'para',
      text: 'The second bridge is exact, and it begins with a story every school knows: two sections finish the same examination, and the year wants ONE mean for the whole cohort. Section A has 30 students averaging 62; section B has 20 students averaging 74. The naive reflex reaches for $(62 + 74)/2 = 68$ — and, as Section 6 will show, that reflex is a fraud. The honest question is: what does a combined mean actually have to be? It has to be the mean of the merged group, which means it has to be the merged group\'s TOTAL shared by the merged group\'s SIZE. So the whole algebra of merging rests on one ingredient Lesson 2.1 already built: each group\'s total is its size times its mean.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Group total and combined mean',
      text: 'A group of $n_1$ values with mean $\\bar{x}_1$ is said to carry the GROUP TOTAL $T_1 = n_1\\bar{x}_1$; likewise $T_2 = n_2\\bar{x}_2$. The COMBINED MEAN of the merged group of $n_1 + n_2$ values is $\\bar{x} = \\dfrac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$ — the sum of the group totals divided by the sum of the group sizes. Thus the merge adds the totals and adds the sizes, and divides the one by the other.',
    },
    {
      kind: 'derivation',
      title: 'The combined mean from the group totals',
      statement: 'Groups A and B carry $n_1$ and $n_2$ values with means $\\bar{x}_1$ and $\\bar{x}_2$. Derive the mean of the merged group of all $n_1 + n_2$ values.',
      steps: [
        {
          label: 'Each total from its mean',
          formula: '\\sum_{A} x = n_1\\bar{x}_1, \\quad \\sum_{B} x = n_2\\bar{x}_2',
          explanation: 'By the definition of the mean, each group\'s sum is its size times its mean — this is Lesson 2.1\'s ground identity, and it holds whatever the values inside the group look like.',
        },
        {
          label: 'The merged total adds the totals',
          formula: '\\sum_{A \\cup B} x = n_1\\bar{x}_1 + n_2\\bar{x}_2',
          explanation: 'Merging the groups does nothing to the values but put them in one list, so the merged sum is the sum of the two group sums — no weighting decisions, no choices, just bookkeeping.',
        },
        {
          label: 'The merged size adds the sizes',
          formula: 'n = n_1 + n_2',
          explanation: 'Likewise the merged group holds exactly $n_1 + n_2$ values; the sizes add because no value is counted twice and none is lost.',
        },
        {
          label: 'Divide total by size',
          formula: '\\bar{x} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}',
          explanation: 'The merged mean is the merged total over the merged size. Each group\'s mean enters WEIGHTED by its own size — a big group\'s mean counts for more, exactly in proportion to how many values stand behind it.',
        },
      ],
      result: 'Thus the combined mean is $\\bar{x} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$, an identity — exact for every pair of groups, with no moderate-skew lane and no small-sample caveat.',
    },
    {
      kind: 'para',
      text: 'Run the identity on the two sections. Section A pays the total $30 \\times 62 = 1860$; section B pays $20 \\times 74 = 1480$. The merged total is $1860 + 1480 = 3340$, carried by $30 + 20 = 50$ students, so the combined mean is $3340/50 = 66.8$ — and not a round-number coincidence: 66.8 is what the data says, and it sits 1.2 marks BELOW the naive 68, because the larger section is the slower one and its weight drags the merge down. The merge diagram below shows the whole computation as one picture: every number a box needs is printed on the box.',
    },
    {
      kind: 'figure',
      caption: 'The merge diagram for the two sections: group A (30 students × mean 62 = total 1860) plus group B (20 students × mean 74 = total 1480) flows into the merged class — 50 students, total 3340, combined mean 3340/50 = 66.8.',
      svg: stat2CMergeFig(),
    },
    {
      kind: 'formula',
      name: 'The combined mean of two groups',
      latex: '\\bar{x} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}',
      note: 'Totals over sizes: (30 × 62 + 20 × 74)/(30 + 20) = 3340/50 = 66.8. Each mean is weighted by its own group size.',
    },
    {
      kind: 'formula',
      name: 'The k-group extension',
      latex: '\\bar{x} = \\frac{\\sum_{i=1}^{k} n_i \\bar{x}_i}{\\sum_{i=1}^{k} n_i}',
      note: 'Any number of groups: add the k totals, add the k sizes, divide. Three groups of 10/20/20 at 50/60/75 give 3200/50 = 64.',
    },
    /* -------------------------------------------------------------- */
    /* 6. the mean-of-means fraud and the equal-size law               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Mean-of-Means Fraud and the Equal-Size Law' },
    {
      kind: 'para',
      text: 'Now prosecute the reflex. The naive computation $(62 + 74)/2 = 68$ treats the two group means as if they deserved equal votes — as if 30 students and 20 students were the same quantity of evidence. They are not. In the true combined mean, the 62 appears with weight $30/50$ and the 74 with weight $20/50$; in the naive average, each appears with weight $1/2$. The fraud is precisely this re-weighting, and it has a measurable price here: the naive 68 overstates the true 66.8 by 1.2 marks. On harsher imbalances it does worse — Exercise 6 meets a 40-versus-10 split where the fraud reaches 9 marks.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The mean of means is a fraud',
      text: 'Averaging two group means WITHOUT their sizes is legal exactly once: when the sizes are equal. Any other case is a numerical lie — and the direction of the lie is predictable: the naive average overstates the true combined mean whenever the LARGER group has the SMALLER mean, and understates it in the mirror case. In an examination, "average the two means" is a favourite distractor option; the discipline is to reach for the totals first, every time.',
    },
    {
      kind: 'para',
      text: 'The one legal case deserves its own proof, because it explains WHY the reflex feels right: it is the identity of the general formula in the special case $n_1 = n_2$. When the sizes match, the size-weights collapse to $1/2$ each and the combined mean steps down to the simple average — the derivation below, in three lines.',
    },
    {
      kind: 'derivation',
      title: 'The equal-size law: when the simple average is legal',
      statement: 'Show that the combined mean of two groups of EQUAL size $n$ equals the simple average of the two group means.',
      steps: [
        {
          label: 'Equal sizes into the formula',
          formula: 'n_1 = n_2 = n \\Rightarrow \\bar{x} = \\frac{n\\bar{x}_1 + n\\bar{x}_2}{2n}',
          explanation: 'Substitute the equal sizes into the combined-mean identity; nothing else changes, and the denominators are ready to cancel.',
        },
        {
          label: 'Cancel the common factor',
          formula: '\\bar{x} = \\frac{n(\\bar{x}_1 + \\bar{x}_2)}{2n} = \\frac{\\bar{x}_1 + \\bar{x}_2}{2}',
          explanation: 'Factor the $n$ out of the numerator and cancel it against one $n$ of the denominator — the sizes vanish from the formula precisely because they are equal.',
        },
        {
          label: 'Verify on the chapter witness',
          formula: '(25 \\times 62 + 25 \\times 74)/50 = (1550 + 1850)/50 = 68 = (62 + 74)/2',
          explanation: 'The 25-and-25 witness lands the identity in numbers: the combined mean is 68, exactly the naive value — legal at last, because the fraud\'s precondition (unequal sizes) is absent.',
        },
      ],
      result: 'Thus $(\\bar{x}_1 + \\bar{x}_2)/2$ is the combined mean IF AND ONLY IF the two sizes are equal — the mean of means is not an error, it is a special case, and using it outside the special case is the fraud.',
    },
    {
      kind: 'para',
      text: 'The algebra also runs BACKWARDS, and the backwards run is a favourite examination question. Suppose the merged cohort\'s mean 66.8 is known, the sizes 30 and 20 are known, and section A\'s mean 62 is known — recover section B\'s mean. The merged total is $50 \\times 66.8 = 3340$; section A\'s share is $30 \\times 62 = 1860$; so B\'s total is $3340 - 1860 = 1480$, and B\'s mean is $1480/20 = 74$ — the original number recovered exactly, as an identity demands. The same engine solves for the OTHER side: $A = (3340 - 1480)/30 = 1860/30 = 62$. One formula card carries the craft.',
    },
    {
      kind: 'formula',
      name: 'The reverse problem',
      latex: '\\bar{x}_2 = \\frac{(n_1 + n_2)\\bar{x} - n_1\\bar{x}_1}{n_2}',
      note: 'Recover a missing group mean: (50 × 66.8 − 30 × 62)/20 = (3340 − 1860)/20 = 74. The combined mean, run backwards.',
    },
    {
      kind: 'para',
      text: 'The contrast bars below put the fraud on the ruler. Both bars span the same total width — 196 pixels of evidence — but the naive bar splits it 98 and 98, granting the two means equal votes, while the true bar splits it 117.6 and 78.4 in the ratio 30 to 20. Same evidence, different weights, and the bar tops land at 68 and 66.8: the 1.2-mark gap between them is the fraud, drawn.',
    },
    {
      kind: 'figure',
      caption: 'The fraud on the ruler: both bars span 196 px, but the naive bar (top, red dashed, value 68) splits its width equally — 98/98 — while the true bar (bottom, value 66.8) splits it 117.6/78.4 in the ratio of the group sizes 30/20. The size-weights, drawn, are the whole difference.',
      svg: stat2CContrastFig(),
    },
    /* -------------------------------------------------------------- */
    /* 7. the unification with the weighted mean                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'One Family: the Weighted Mean and the k-Group Merge' },
    {
      kind: 'para',
      text: 'Here is the chapter\'s quietest and best result: Lesson 2.1\'s weighted mean was never a separate tool. Look again at its credit-weighted grade — weights (3, 4, 3) on grades (85, 78, 92) — through the combined mean\'s eyes. Treat each course as a GROUP: a group of 3 credits all earning 85, a group of 4 credits all earning 78, a group of 3 credits all earning 92. The groups\' totals are $3 \\times 85 = 255$, $4 \\times 78 = 312$ and $3 \\times 92 = 276$; the combined total is 843, carried by $3 + 4 + 3 = 10$ credits; the combined mean is $843/10 = 84.3$ — exactly 2.1\'s weighted mean, digit for digit. The weighted mean IS a combined mean whose groups happen to be internally uniform.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One formula family, one discipline',
      text: 'The grouped mean of 2.1, the weighted mean of 2.1, the combined mean of 2.3 and its k-group extension are all ONE formula: add the totals, add the sizes, divide. The grouped mean weights class marks by frequencies; the weighted mean weights grades by credits; the combined mean weights group means by group sizes. The discipline they all encode: WEIGH BY SIZE, NEVER BY HABIT — and the mean-of-means fraud is what happens when habit wins.',
    },
    {
      kind: 'para',
      text: 'The k-group extension closes the family. Merge three groups of sizes 10, 20 and 20 with means 50, 60 and 75: the totals are $10 \\times 50 = 500$, $20 \\times 60 = 1200$ and $20 \\times 75 = 1500$; the sum check is $500 + 1200 + 1500 = 3200$ exactly; the combined size is $10 + 20 + 20 = 50$; the combined mean is $3200/50 = 64$. For example, the family in one census:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) two unequal groups, 30 and 20 students at 62 and 74: combined $3340/50 = 66.8$ — the sizes do the weighting;',
        '(ii) the same means with equal sizes 25 and 25: combined $3400/50 = 68$, and the simple average is legal;',
        '(iii) three groups, 10/20/20 at 50/60/75: combined $3200/50 = 64$ — the k-group extension;',
        '(iv) credits as sizes, (3, 4, 3) on (85, 78, 92): combined $843/10 = 84.3$ — Lesson 2.1\'s weighted mean, recognised as family.',
      ],
    },
    /* -------------------------------------------------------------- */
    /* 8. the vocabulary of the chapter's close                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vocabulary of the Close' },
    {
      kind: 'terms',
      items: [
        { term: 'Empirical relation', def: 'Pearson\'s approximate connection between the three measures: mode ≈ 3 × median − 2 × mean, valid as a prediction on moderately skewed unimodal data and always to be reported as an approximation.' },
        { term: 'Moderate skew', def: 'The lane in which the empirical relation and the mode-ladder behave: the tail is present but not extreme, no bimodality, and the sample is large enough that single values cannot hijack the mean.' },
        { term: 'Positive skew', def: 'Right skew: the mean exceeds the median (60/11 > 5 on D4; 6.0 > 5.5 on D5) — the tail runs to the right and drags the mean with it.' },
        { term: 'Negative skew', def: 'Left skew: the mean is below the median — on D6 the ladder 37 < 38 < 42 puts the tail to the left of the middle position.' },
        { term: 'Unimodal', def: 'Having a single clear peak, the precondition that lets "the" mode speak for the distribution\'s centre; bimodal data breaks both the ladder and the empirical relation.' },
        { term: 'Combined mean', def: 'The mean of a merged group: (n₁x̄₁ + n₂x̄₂)/(n₁ + n₂) — exact, derived from the group totals, needing no shape assumptions.' },
        { term: 'Group total', def: 'A group\'s size times its mean, T = nx̄: Lesson 2.1\'s ground identity and the only ingredient the merge algebra needs.' },
        { term: 'Mean of means', def: 'The naive average (x̄₁ + x̄₂)/2 of two group means with their sizes ignored — legal exactly when n₁ = n₂, a numerical fraud otherwise.' },
        { term: 'Equal-size law', def: 'The theorem that the combined mean of equal-sized groups equals the simple average of the group means: n(x̄₁ + x̄₂)/2n = (x̄₁ + x̄₂)/2.' },
        { term: 'Reverse problem', def: 'Recovering a hidden group mean from the combined mean: x̄₂ = ((n₁ + n₂)x̄ − n₁x̄₁)/n₂ — the merge algebra run backwards.' },
        { term: 'Extrapolation', def: 'The reading of the empirical relation as stepping past the median by the median−mean gap: the ladder\'s equal-spacing assumption written as 3m − 2x̄.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 9. worked Illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'para',
      text: 'Four Illustrations, one per instrument: the ladder with its prediction, the merge with its trap, the algebra run backwards, and the k-group merge. Each is worked in the full solution chain — one move per line — because these are the four moves an examination paper asks for, in the order it asks for them.',
    },
    {
      kind: 'example',
      title: 'On the D6 table the mean is 37 and the median is 38. Read the skew, predict the mode by the empirical relation, and price the error.',
      steps: [
        'Sol. The measures of the table are already read: the mean is $1480/40 = 37$ and the median is $38$.',
        'Now, the ladder orders them $37 < 38 < 42$: the mean sits below the median, so by the skew law the batch is negatively (left) skewed, and the mode is expected beyond the median.',
        'The empirical relation predicts $\\text{mode} \\approx 3 \\times 38 - 2 \\times 37 = 114 - 74 = 40$.',
        'Check against the actual mode read in Lesson 2.2: $42 - 40 = 2$, a miss of $2/42 \\approx 4.8\\%$ of the true value.',
        'Hence the prediction is approximately 40 against an actual mode of 42 — the relation honours this table, and the honest answer reports both numbers and the gap.',
      ],
      answer: 'negative (left) skew; predicted mode 40 vs actual 42 — an honest error of 2 marks, about 4.8%',
    },
    {
      kind: 'example',
      title: 'Section A has 30 students averaging 62; section B has 20 students averaging 74. Find the combined mean, and name the naive trap.',
      steps: [
        'Sol. Each group pays its total: $T_A = 30 \\times 62 = 1860$ and $T_B = 20 \\times 74 = 1480$.',
        'So the merged total is $1860 + 1480 = 3340$, carried by $30 + 20 = 50$ students.',
        'The combined mean is $3340/50 = 66.8$.',
        'Check the trap: the naive $(62 + 74)/2 = 68$ ignores the sizes, overweights the small fast group, and overstates the truth by 1.2 marks.',
        'Hence the combined mean is 66.8 — and 68 is a fraud, legal only if the two sections had equal sizes.',
      ],
      answer: 'the combined mean is 3340/50 = 66.8 (the naive 68 overstates by 1.2 marks)',
    },
    {
      kind: 'example',
      title: 'The merged class of 50 students has mean 66.8, and section A (30 students) averaged 62. Find the mean of section B.',
      steps: [
        'Sol. Run the algebra backwards: the merged total is $50 \\times 66.8 = 3340$.',
        'Section A\'s share is $30 \\times 62 = 1860$.',
        'Now, B\'s total is whatever is left: $3340 - 1860 = 1480$.',
        'So B\'s mean is its total over its size: $1480/20 = 74$.',
        'Check forward: $30 \\times 62 + 20 \\times 74 = 1860 + 1480 = 3340$, and $3340/50 = 66.8$ — the reverse answer closes the loop.',
      ],
      answer: 'B\u2019s mean is (3340 − 1860)/20 = 74',
    },
    {
      kind: 'example',
      title: 'Three groups of 10, 20 and 20 students average 50, 60 and 75 respectively. Find the mean of the merged group of 50.',
      steps: [
        'Sol. The k-group extension adds the totals: $10 \\times 50 = 500$, $20 \\times 60 = 1200$, $20 \\times 75 = 1500$.',
        'The sum check: $500 + 1200 + 1500 = 3200$ exactly.',
        'The merged size is $10 + 20 + 20 = 50$.',
        'So the combined mean is $3200/50 = 64$.',
        'Hence the merged group of 50 averages 64 — the same totals-over-sizes discipline, one group more.',
      ],
      answer: 'the combined mean is 3200/50 = 64',
    },
    /* -------------------------------------------------------------- */
    /* 10. exam corner                                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam Corner' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where examinations meet this lesson',
      text: 'Exam-style, in the pattern of JEE Main statistics questions: the empirical relation appears as a DIRECT formula item — two of the three measures given, the third demanded — and the marks are won by writing the relation WITH its approximate status and moderate-skew lane stated. The combined mean appears in word problems (two sections of a class, two schools in a district, staff joining a firm), where the trap option is always the mean of means; in a multiple-choice paper expect $(\\bar{x}_1 + \\bar{x}_2)/2$ as a distractor, and in CUET/SAT-style items expect it dressed with plausible numbers. The reverse problem — one group\'s mean hidden — is the standard extension, and university papers push it to k groups and to before-and-after admissions. Practise the four Illustration moves until each is a ten-second reflex: totals first, sizes second, divide; never average means on unequal sizes.',
    },
    {
      kind: 'para',
      text: 'One examination craft deserves its own sentence: when a question hands you a combined mean and asks for a missing group mean, WRITE the totals equation first — sizes times means, both sides — and solve it as an equation in the unknown. The reverse-problem formula card is that equation, rearranged; a solver who writes the totals equation never needs to memorise the card, and a solver who memorises the card without the equation will misapply it the first time the unknown sits on the other side (Exercise 10 hides A instead of B, to force exactly this discipline).',
    },
    /* -------------------------------------------------------------- */
    /* 11. quiz                                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Check Yourself Before Moving On' },
    {
      kind: 'quiz',
      title: 'The empirical relation and combined means',
      items: [
        {
          q: 'On the D6 table the three measures line up as mean 37, median 38, mode 42. The skew-direction law reads this as:',
          options: [
            'positive (right) skew — the mean above the median says the tail runs right',
            'no skew — the three measures are too close together to decide',
            'negative (left) skew — the mean below the median says the tail runs left',
            'bimodal — two peaks must be present in the data',
            'undecidable without the raw values of all 40 students',
          ],
          answer: 2,
          explain: 'The law compares mean with median: 37 < 38 puts the mean BELOW the median, which is negative (left) skew — the low-mark tail has dragged the mean down, and the mode 42 beyond the median completes the ladder. Option A reverses the sign of the reading; B is wrong because any strict order already breaks symmetry; D invents a second peak the grouped table does not show; and E is wrong because the mean-versus-median comparison is decisive on its own — no raw values are needed.',
        },
        {
          q: 'A batch has mean 12 and median 10. The empirical relation predicts the mode as:',
          options: [
            '16 — since 3 × 10 − 2 × 12 = 30 − 24 = 16, approximately',
            '14 — since 3 × 12 − 2 × 11 = 14, misreading the median as 11',
            '8 — subtracting the mean from twice the median',
            '10 — the mode must equal the median',
            'no prediction is possible from the mean and median alone',
          ],
          answer: 0,
          explain: 'The relation is mode ≈ 3 × median − 2 × mean: 3 × 10 − 2 × 12 = 30 − 24 = 16, and the answer must say approximately — moderate skew assumed. Option B swaps the roles of mean and median (and its own arithmetic gives 16, not 14 — a double error); C invents a different formula; D confuses the mode with the median, which coincide only in symmetric data; and E is wrong in the relation\'s lane — the whole point of the empirical relation is that two measures DO predict the third, approximately.',
        },
        {
          q: 'Sections A (30 students, mean 62) and B (20 students, mean 74) merge into one class of 50. The combined mean is:',
          options: [
            '68, the average of the two means',
            '66.8, the merged total 3340 over the merged size 50',
            '62, the larger group\u2019s mean, since it dominates the merge',
            '74, the faster group\u2019s mean',
            '70, midway between the two means',
          ],
          answer: 1,
          explain: 'The merge adds totals and sizes: 30 × 62 + 20 × 74 = 1860 + 1480 = 3340, and 3340/50 = 66.8. Option A is the mean-of-means fraud — it weights the two means equally when the sizes are 30 and 20, overstating by 1.2; C and D mistake influence for takeover (neither mean survives as THE mean); E is not even the naive average — (62 + 74)/2 is 68, not 70.',
        },
        {
          q: 'The shortcut (x\u0304\u2081 + x\u0304\u2082)/2 gives the correct combined mean exactly when:',
          options: [
            'the two means are numerically close to each other',
            'the combined mean lies above both group means',
            'the two groups are only moderately skewed',
            'the sizes are unequal — that is when weighting matters most',
            'the group sizes are equal, n\u2081 = n\u2082',
          ],
          answer: 4,
          explain: 'The equal-size law proves it: with n\u2081 = n\u2082 = n the combined mean is n(x\u2081\u0304 + x\u2082\u0304)/2n, and the n cancels to give the simple average — legal exactly once. Option A is the habit the lesson prosecutes: closeness of the means has nothing to do with the legality of the shortcut; B is impossible for a mean of a merge of two groups (it must lie BETWEEN them); C imports a shape condition that the exact algebra never needs; and D states the opposite of the truth.',
        },
        {
          q: 'A class of 50 students with mean 66.8 is joined by 10 students averaging 40. The new class mean is:',
          options: [
            '66.8 — adding students cannot move a settled mean',
            '53.4 — the average of 66.8 and 40',
            '60 — a round number between the two means',
            '187/3 ≈ 62.33 — the new total 3740 over the new size 60',
            '40 — the newcomers drag the mean all the way down',
          ],
          answer: 3,
          explain: 'New total: 50 × 66.8 + 10 × 40 = 3340 + 400 = 3740; new size 60; new mean 3740/60 = 187/3 ≈ 62.33. Option A forgets that new VALUES re-average the whole batch; B is the mean-of-means fraud again — the groups are 50 and 10, not equal, so 66.8 must weigh five times as much as 40, and it does: 62.33 sits much nearer 66.8; C is a guess with no algebra behind it; D\u2019s neighbor option E overcorrects — ten students cannot drag a fifty-student mean down to their own level.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 12. exercises                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exercises' },
    {
      kind: 'exercises',
      title: 'The empirical relation and combined means — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A moderately skewed unimodal batch has mean 10 and median 11. Use the empirical relation to predict the mode.',
              solution: [
                'Sol. The empirical relation reads $\\text{mode} \\approx 3 \\times \\text{median} - 2 \\times \\text{mean}$.',
                'Substitute: $3 \\times 11 - 2 \\times 10 = 33 - 20 = 13$.',
                'Now, state the lane: the answer is an approximation, valid because the batch is declared moderately skewed and unimodal.',
                'Hence the predicted mode is 13 — reported as approximately 13, never as an exact value.',
              ],
              answer: 'the predicted mode is approximately 13',
            },
            {
              q: 'A batch has mean 12 and median 10. Which way does its tail run, and by which law?',
              solution: [
                'Sol. The skew-direction law compares the mean with the median: here $12 > 10$.',
                'So the mean sits ABOVE the median, which is the signature of positive (right) skew.',
                'The reading: the tail runs to the right, and the extreme high values have dragged the mean past the median — the median holds the middle.',
                'Hence the batch is positively (right) skewed, by the law mean above median implies right skew.',
              ],
              answer: 'positive (right) skew — the mean 12 exceeds the median 10',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'On the D6 table the mean is 37, the median is 38 and the mode is 42. Order the three measures, name the skew, and say which measure is the largest.',
              solution: [
                'Sol. Order the measures: $37 < 38 < 42$, mean, then median, then mode.',
                'Now apply the skew law: the mean lies BELOW the median, so the skew is negative (left).',
                'The mode is the largest of the three: it sits beyond the median, on the side away from the mean, exactly where a left-skew ladder puts the peak.',
                'Hence the ordered ladder is 37, 38, 42 with negative (left) skew and the mode the largest measure.',
              ],
              figures: [
                {
                  caption: 'The D6 ladder as a number line: mean 37, median 38, mode 42 — the tail sits left, so the skew is negative.',
                  svg: stat2CLadderFrag(),
                },
              ],
              answer: 'the ladder 37 < 38 < 42 orders mean, median, mode; negative (left) skew; the mode 42 is the largest',
            },
            {
              q: 'One group of 10 values has mean 20 and another group of 10 values has mean 30. Find the combined mean, and state which law makes the shortcut legal.',
              solution: [
                'Sol. The totals are $10 \\times 20 = 200$ and $10 \\times 30 = 300$.',
                'The merged total is $200 + 300 = 500$, carried by $10 + 10 = 20$ values.',
                'So the combined mean is $500/20 = 25$.',
                'Check the shortcut: $(20 + 30)/2 = 25$ — the same answer, because the sizes are EQUAL.',
                'Hence the combined mean is 25, and the equal-size law is what makes the simple average legal here.',
              ],
              answer: 'the combined mean is 25 — the equal-size law makes (20 + 30)/2 legal',
            },
            {
              q: 'One group of 10 values has mean 20; another group of 30 values has mean 30. Find the combined mean, and say why it is not 25.',
              solution: [
                'Sol. The totals: $10 \\times 20 = 200$ and $30 \\times 30 = 900$.',
                'The merged total is $200 + 900 = 1100$, carried by $10 + 30 = 40$ values.',
                'So the combined mean is $1100/40 = 27.5$.',
                'Now, 25 fails because the sizes are unequal: the naive average $(20 + 30)/2$ gives the two means equal votes, but the 30-value group contributes three quarters of the data.',
                'Hence the combined mean is 27.5 — the bigger group drags it toward its own 30.',
              ],
              answer: 'the combined mean is (200 + 900)/40 = 27.5, not the naive 25',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Section A has 40 students averaging 55; section B has 10 students averaging 85. Compute the true combined mean, compute the naive average of the means, and quantify the fraud.',
              solution: [
                'Sol. The totals first: $40 \\times 55 = 2200$ and $10 \\times 85 = 850$.',
                'The merged total is $2200 + 850 = 3050$, carried by $40 + 10 = 50$ students.',
                'So the true combined mean is $3050/50 = 61$.',
                'The naive computation: $(55 + 85)/2 = 70$ — it weights the two sections equally though A is four times the size.',
                'Hence the fraud is $70 - 61 = 9$ marks: the naive average overstates by 9 because the large slow section is under-weighted.',
              ],
              figures: [
                {
                  caption: 'The two-section merge fragment: A pays 2200, B pays 850, the merge carries 3050 over 50 students — a true mean of 61 against the naive 70.',
                  svg: stat2CMergeFrag(),
                },
              ],
              answer: 'true mean 3050/50 = 61; naive (55 + 85)/2 = 70; the fraud is 9 marks',
            },
            {
              q: 'Exam-style. Two groups of 30 and 20 values merge to a combined mean of 60. The first group averages 54. Find the mean of the second group.',
              solution: [
                'Sol. Write the totals equation first: $(30 + 20) \\times 60 = 3000$ is the merged total.',
                'The first group pays $30 \\times 54 = 1620$.',
                'Now, the second group’s total is the remainder: $3000 - 1620 = 1380$.',
                'So its mean is $1380/20 = 69$.',
                'Check forward: $1620 + 1380 = 3000$, and $3000/50 = 60$ — the given combined mean, recovered.',
              ],
              answer: 'the second group\u2019s mean is (3000 − 1620)/20 = 69',
            },
            {
              q: 'On the D6 table the median is 38 and the mean is 37. Predict the mode by the empirical relation, compare with the actual mode 42, and state the error both in marks and as a percentage of the true mode.',
              solution: [
                'Sol. The relation: $\\text{mode} \\approx 3 \\times 38 - 2 \\times 37 = 114 - 74 = 40$.',
                'The actual mode, from 2.2\u2019s interpolation on the modal class 40–50, is 42.',
                'So the error is $42 - 40 = 2$ marks.',
                'As a share of the true mode: $2/42 \\approx 4.8\\%$.',
                'Hence the prediction is approximately 40 against an actual 42 — useful, with the honest gap of 2 reported, not hidden.',
              ],
              figures: [
                {
                  caption: 'The extrapolation fragment: mean 37, median 38, the predicted mode 40 one gap past the median, the actual 42 beside it — an honest error of 2.',
                  svg: stat2CExtrapFrag(),
                },
              ],
              answer: 'predicted 40 vs actual 42 — an error of 2 marks, about 4.8% of the mode',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style. A merged class of 50 students has mean 66.8. Section A has 30 students and section B has 20 students averaging 74. Find the mean of section A.',
              solution: [
                'Sol. The merged total is $50 \\times 66.8 = 3340$.',
                'Section B pays its total: $20 \\times 74 = 1480$.',
                'Now, A\u2019s total is the remainder: $3340 - 1480 = 1860$.',
                'So A\u2019s mean is $1860/30 = 62$.',
                'Check forward: $30 \\times 62 + 20 \\times 74 = 1860 + 1480 = 3340$, and $3340/50 = 66.8$ — the loop closes on the given mean.',
              ],
              answer: 'section A\u2019s mean is (3340 − 1480)/30 = 62',
            },
            {
              q: 'Lesson 2.1 weighted a grade by credits: weights 3, 4, 3 on grades 85, 78, 92, giving 84.3. Read the same computation as a combined mean of three groups, and state why the two readings must agree.',
              solution: [
                'Sol. Read each course as a group: 3 credits all at 85, 4 credits all at 78, 3 credits all at 92.',
                'The group totals are $3 \\times 85 = 255$, $4 \\times 78 = 312$, $3 \\times 92 = 276$.',
                'The merged total is $255 + 312 + 276 = 843$, carried by $3 + 4 + 3 = 10$ credits.',
                'So the combined mean is $843/10 = 84.3$.',
                'Hence the two readings agree because the weighted mean IS a combined mean — credits are group sizes, and both formulas are the same totals-over-sizes division.',
              ],
              answer: 'the combined mean of the three credit-groups is 843/10 = 84.3 — identical because the weighted mean is a combined mean',
            },
            {
              q: 'Three groups of 10, 20 and 20 students average 50, 60 and 75. Perform the sum check on the group totals, then find the combined mean.',
              solution: [
                'Sol. The totals: $10 \\times 50 = 500$, $20 \\times 60 = 1200$, $20 \\times 75 = 1500$.',
                'The sum check: $500 + 1200 + 1500 = 3200$ exactly.',
                'The merged size is $10 + 20 + 20 = 50$.',
                'So the combined mean is $3200/50 = 64$.',
                'Hence the merged group of 50 students averages 64 — the k-group extension, cashed with its check.',
              ],
              answer: 'the sum check gives 3200 exactly, and the combined mean is 3200/50 = 64',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The empirical relation was tested twice in this lesson: on D6 (predicted 40, actual 42) and on D4 (predicted 45/11, actual 5). Compute both relative errors, rank them, and explain the ranking.',
              solution: [
                'Sol. On D6 the error is $42 - 40 = 2$, so the relative error is $2/42 \\approx 4.8\\%$.',
                'On D4 the predicted mode is $45/11$, so the error is $5 - 45/11 = 10/11$, and the relative error is $(10/11)/5 = 2/11 \\approx 18.2\\%$.',
                'The ranking: $2/42 < 2/11$ — D6 honours the relation nearly four times better than D4.',
                'Now, the explanation: D6 has forty values, a smooth single peak and moderate skew — exactly the relation\u2019s lane; D4 has only eleven values and its skew is manufactured by a single outlier (12), which hijacks the mean while leaving the mode and median in place.',
                'Hence D6 is the witness the relation was built for, and D4 is the small-sample warning: the approximation degrades as the sample shrinks and the skew stops being moderate.',
              ],
              answer: 'D6\u2019s relative error 2/42 ≈ 4.8% is far below D4\u2019s 2/11 ≈ 18.2% — moderate skew plus a larger sample honours the relation',
            },
            {
              q: 'A class of 50 students with mean 66.8 is joined by 10 late admissions averaging 40. Find the new mean of the 60 students, as an exact fraction and as a decimal.',
              solution: [
                'Sol. The old total is $50 \\times 66.8 = 3340$; the newcomers pay $10 \\times 40 = 400$.',
                'The new total is $3340 + 400 = 3740$, carried by $50 + 10 = 60$ students.',
                'So the new mean is $3740/60$, which simplifies to $187/3$ exactly.',
                'As a decimal: $187/3 \\approx 62.33$.',
                'Hence the ten newcomers pull the mean down from 66.8 to 187/3 — the before-and-after merge, run with the same totals-over-sizes engine.',
              ],
              figures: [
                {
                  caption: 'The before-and-after merge fragment: the original 50 pay 3340, the ten newcomers pay 400, and the merged 60 carry 3740 — a mean of 187/3 ≈ 62.33.',
                  svg: stat2CBeforeAfterFrag(),
                },
              ],
              answer: 'the new mean is 187/3 ≈ 62.33 (the total 3740 over the 60 students)',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove the total-sum identity: the combined mean of two groups is (n₁x̄₁ + n₂x̄₂)/(n₁ + n₂), starting only from the definition of each group mean. Then prove the mean-of-means shortcut is legal exactly when all group sizes are equal.',
              solution: [
                'Sol. By definition, group A\u2019s mean satisfies $\\bar{x}_1 = (\\Sigma_A x)/n_1$, so its total is $\\Sigma_A x = n_1 \\bar{x}_1$; likewise $\\Sigma_B x = n_2 \\bar{x}_2$.',
                'Merging adds the values without changing any of them: $\\Sigma_{A \\cup B} x = n_1 \\bar{x}_1 + n_2 \\bar{x}_2$, and the merged count is $n_1 + n_2$.',
                'So the merged mean is $\\bar{x} = (n_1 \\bar{x}_1 + n_2 \\bar{x}_2)/(n_1 + n_2)$ — the total-sum identity, exact with no assumptions about shape.',
                'Now, set $n_1 = n_2 = n$: the formula becomes $n(\\bar{x}_1 + \\bar{x}_2)/2n = (\\bar{x}_1 + \\bar{x}_2)/2$, so the shortcut is legal in the equal-size case.',
                'For the converse, take means 0 and 100: the shortcut returns 50 for every size pair, while the true combined mean is $100 n_2/(n_1 + n_2)$, which varies with the sizes — so unequal sizes force the shortcut to fail, and legality holds only under equality.',
                'Hence the combined mean is the exact merge law, and the mean of means is its single special case: weigh by size, because the sizes are the weights.',
              ],
              answer: 'the combined mean is the exact merge law, and the mean of means is legal exactly when all group sizes are equal',
            },
            {
              q: 'A district runs three schools: 25 pupils averaging 62, 25 pupils averaging 74, and 50 pupils averaging 50. A clerk reports the district mean as (62 + 74 + 50)/3. Rebuild the correct value, quantify the clerk\u2019s error, and state the general condition under which the clerk\u2019s reflex would be legal.',
              solution: [
                'Sol. The correct engine is the k-group formula: add the totals, add the sizes, divide.',
                'The totals: $25 \\times 62 = 1550$, $25 \\times 74 = 1850$, $50 \\times 50 = 2500$; the sum check gives $1550 + 1850 + 2500 = 5900$.',
                'The district has $25 + 25 + 50 = 100$ pupils, so the true mean is $5900/100 = 59$.',
                'The clerk\u2019s reflex returns $(62 + 74 + 50)/3 = 186/3 = 62$ — an overstatement of $62 - 59 = 3$ marks, because the fifty-pupil school at 50 is under-weighted.',
                'Now, the general condition: the reflex is legal exactly when all the sizes are equal, for the same cancellation reason as the two-school equal-size law — with sizes $n_1 = n_2 = \\cdots = n_k$, every school contributes the same weight and the means may be averaged plainly.',
                'Hence the true district mean is 59, the clerk overstates by 3, and the reflex is legal only in the all-sizes-equal special case.',
              ],
              answer: 'the true district mean is 5900/100 = 59; the clerk\u2019s reflex overstates by 3 marks; it is legal only when all sizes are equal',
            },
          ],
        },
      ],
    },
  ],
}


export const chapter2: Chapter = {
  number: 2,
  slug: 'central-tendency',
  title: 'Central Tendency',
  summary:
    'The centre priced three ways: the mean (ungrouped and grouped, with the assumed-mean craft), the median (its class-interval interpolation for grouped data), the mode (grouped and the relation the module banks — the empirical mean–median–mode tie), the weighted mean, and the combined-means algebra. Every measure’s failure mode shown on data built to break it — the honest census the house style demands.',
  status: 'complete',
  lessons: [lessonStat201, lessonStat202, lessonStat203],
}
