import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c11 = {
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
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* stat1B SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, never a hyphen before a digit)              */
/* ------------------------------------------------------------------ */
const r1 = (v: number): number => Math.round(v * 10) / 10

const stat1BTxt = (
  x: number, y: number, s: string,
  size = 13, color = c11.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1(x)}" y="${r1(y)}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat1BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c11.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat1BDot = (x: number, y: number, color = c11.ink, r = 4): string =>
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${color}"/>`

const stat1BBar = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8, opacity = 1,
): string =>
  `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat1BHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r1(x)},${r1(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat1BArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c11.orange, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat1BLine(x1, y1, x2, y2, color, w, dash) + stat1BHead(x2, y2, a, color, 8.5)
}

const stat1BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE PINNED DATASETS — every derived number computed here in code,   */
/* never eyeballed (engine v-stat102.ts recomputes them all)           */
/* ------------------------------------------------------------------ */
/* the 40 heights (cm), register raw order (fixed-seed, pin engine) */
const S102_H_RAW = [151, 168, 164, 161, 154, 167, 164, 172, 162, 165, 150, 171, 163, 157, 179, 158, 169, 164, 166, 168, 163, 169, 171, 167, 163, 173, 156, 165, 162, 158, 176, 160, 170, 167, 168, 158, 171, 169, 164, 157]
const S102_H = [...S102_H_RAW].sort((a, b) => a - b)
const S102_CLASSES: Array<[number, number]> = [[150, 154], [155, 159], [160, 164], [165, 169], [170, 174], [175, 179]]
/* grouped frequencies FROM the sorted data: [3, 6, 11, 12, 6, 2] */
const S102_F = S102_CLASSES.map(([lo, hi]) => S102_H.filter((h) => h >= lo! && h <= hi!).length)
/* cumulative: [3, 9, 20, 32, 38, 40] */
const S102_CUM: number[] = []
{
  let run = 0
  for (const f of S102_F) {
    run += f
    S102_CUM.push(run)
  }
}
/* boundaries and marks */
const S102_BOUNDS: Array<[number, number]> = S102_CLASSES.map(([lo, hi]) => [lo! - 0.5, hi! + 0.5])
const S102_MARKS = S102_CLASSES.map(([lo, hi]) => (lo! + hi!) / 2)
/* relative frequencies (%): [7.5, 15, 27.5, 30, 15, 5] */
const S102_REL = S102_F.map((f) => (100 * f) / 40)
/* ogive knots: (149.5, 0) .. (179.5, 40) */
const S102_KNOTS: Array<[number, number]> = [[149.5, 0], ...S102_BOUNDS.map(([, hi], i) => [hi!, S102_CUM[i]!] as [number, number])]
/* polygon knots with the closure anchors: (147,0) .. (182,0) */
const S102_POLY: Array<[number, number]> = [
  [S102_MARKS[0]! - 5, 0],
  ...S102_MARKS.map((m, i) => [m, S102_F[i]!] as [number, number]),
  [S102_MARKS[5]! + 5, 0],
]
/* the 28 quiz scores, register raw order; the discrete census by value */
const S102_SCORES_RAW = [7, 5, 9, 7, 3, 6, 7, 6, 5, 9, 2, 7, 5, 6, 10, 8, 6, 6, 9, 8, 5, 4, 6, 7, 10, 8, 7, 4]
const S102_SCORES = [...S102_SCORES_RAW].sort((a, b) => a - b)
const S102_SC_VALUES = [2, 3, 4, 5, 6, 7, 8, 9, 10]
const S102_SC_FREQ = S102_SC_VALUES.map((s) => S102_SCORES.filter((v) => v === s).length)
/* the stem-and-leaf of the 40 heights: stems 15, 16, 17 */
const S102_STEMS = [15, 16, 17]
const S102_LEAVES = S102_STEMS.map((st) => S102_H.filter((h) => Math.floor(h / 10) === st).map((h) => (h % 10).toString()))
/* the Ex3 witness dataset: 20 values, sum 100, f = [2, 5, 7, 4, 2] */
const S102_EX3 = [1, 1, 3, 3, 3, 3, 4, 5, 5, 5, 5, 5, 5, 6, 7, 7, 7, 7, 9, 9]
const S102_EX3_CLASSES: Array<[number, number]> = [[1, 2], [3, 4], [5, 6], [7, 8], [9, 10]]
const S102_EX3_F = S102_EX3_CLASSES.map(([lo, hi]) => S102_EX3.filter((v) => v >= lo! && v <= hi!).length)
const S102_EX3_BOUNDS = S102_EX3_CLASSES.map(([lo, hi]) => [lo! - 0.5, hi! + 0.5] as [number, number])

/* ------------------------------------------------------------------ */
/* the scale functions — bar heights and knot positions are COMPUTED   */
/* from the pinned frequencies, never eyeballed                        */
/* ------------------------------------------------------------------ */
const stat1BX = (v: number): number => 64 + 16 * (v - 147) // body x map (F2, F3, F4)
const stat1BFY = (f: number): number => 378 - 24 * f // histogram / polygon y map
const stat1BCY = (cf: number): number => 380 - 8 * cf // ogive y map
const S102_BVALS = S102_BOUNDS.map(([, hi]) => hi!) // 154.5 .. 179.5

/* ------------------------------------------------------------------ */
/* F1 — the grouping flow: raw list -> sorted strip -> six class boxes */
/* ------------------------------------------------------------------ */
const stat1BFlowFig = (): string => {
  const W = 680, H = 372
  const parts: string[] = []
  parts.push(stat1BTxt(340, 24, 'from raw list to grouped table: the grouping machinery', 13, c11.ink, 'middle', '700'))
  const row = (vals: number[], y: number): void => {
    vals.forEach((v, i) => parts.push(stat1BTxt(24 + 31.6 * (i + 0.5), y, String(v), 11, c11.ink, 'middle', '500')))
  }
  // panel A — the raw list
  parts.push(stat1BBar(24, 42, 632, 78, c11.panel, c11.green, 1.8, 0.55))
  parts.push(stat1BTxt(40, 62, 'STEP 1 — the raw list, as collected (n = 40)', 12, c11.ink, 'start', '700'))
  row(S102_H_RAW.slice(0, 20), 84)
  row(S102_H_RAW.slice(20, 40), 106)
  parts.push(stat1BArrow(340, 121, 340, 131, c11.orange, 2.4))
  // panel B — sorted
  parts.push(stat1BBar(24, 132, 632, 78, c11.panel, c11.green, 1.8, 0.55))
  parts.push(stat1BTxt(40, 152, 'STEP 2 — sorted: the rank order appears', 12, c11.ink, 'start', '700'))
  row(S102_H.slice(0, 20), 174)
  row(S102_H.slice(20, 40), 196)
  parts.push(stat1BArrow(340, 211, 340, 221, c11.orange, 2.4))
  // panel C — the six classes
  parts.push(stat1BBar(24, 222, 632, 108, c11.panel2, c11.amber, 1.8, 0.5))
  parts.push(stat1BTxt(40, 242, 'STEP 3 — the six classes with their counts', 12, c11.ink, 'start', '700'))
  S102_CLASSES.forEach(([lo, hi], i) => {
    const x = 38 + 102 * i
    const hot = i === 3
    parts.push(stat1BBar(x, 252, 94, 66, hot ? c11.panel2 : c11.paper, hot ? c11.orange : c11.green, hot ? 2.4 : 1.8))
    parts.push(stat1BTxt(x + 47, 268, `${lo}–${hi}`, 12, c11.ink, 'middle', '600'))
    parts.push(stat1BTxt(x + 47, 290, `f = ${S102_F[i]}`, 12.5, hot ? c11.orange : c11.ink, 'middle', '700'))
    parts.push(stat1BTxt(x + 47, 310, `cf = ${S102_CUM[i]}`, 11, c11.tealInk, 'middle', '500'))
  })
  parts.push(stat1BTxt(340, 352, 'the counts 3, 6, 11, 12, 6, 2 become the frequency column of the grouped table', 12, c11.tealInk, 'middle', '500'))
  return stat1BSvg(W, H, 'The grouping flow for the forty heights: step one shows the raw list as collected, step two the same forty values sorted into rank order, and step three the six classes 150 to 154 through 175 to 179 with their counts f equal to 3, 6, 11, 12, 6 and 2 and cumulative counts 3, 9, 20, 32, 38 and 40.', parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the histogram: six touching bars, heights = 24 x f             */
/* ------------------------------------------------------------------ */
const stat1BHistFig = (): string => {
  const W = 680, H = 462
  const parts: string[] = []
  parts.push(stat1BTxt(340, 24, 'the histogram: six touching bars on one continuous scale', 13, c11.ink, 'middle', '700'))
  // gridlines every 2 counts
  for (let g = 2; g <= 12; g += 2) {
    const y = 378 - 24 * g
    parts.push(stat1BLine(64, y, 624, y, c11.faint, 1.2))
    parts.push(stat1BTxt(58, y + 4, String(g), 11, c11.mid, 'end', '500'))
  }
  parts.push(stat1BTxt(58, 382, '0', 11, c11.mid, 'end', '500'))
  // the six touching bars — heights from the scale function, NEVER eyeballed
  S102_BOUNDS.forEach(([lo, hi], i) => {
    const x = stat1BX(lo!)
    const w = stat1BX(hi!) - stat1BX(lo!)
    const h = 24 * S102_F[i]!
    const y = 378 - h
    const hot = i === 3 // the modal class 165–169
    parts.push(stat1BBar(x, y, w, h, hot ? c11.panel2 : c11.panel, hot ? c11.orange : c11.green, hot ? 2.4 : 1.8))
    parts.push(stat1BTxt(x + w / 2, y - 8, String(S102_F[i]), 12, hot ? c11.orange : c11.ink, 'middle', '700'))
  })
  // axes
  parts.push(stat1BLine(64, 56, 64, 378, c11.ink, 2.2))
  parts.push(stat1BLine(64, 378, 624, 378, c11.ink, 2.4))
  // boundary ticks + labels BELOW the axis line
  for (const v of [149.5, ...S102_BVALS]) {
    const x = stat1BX(v)
    parts.push(stat1BLine(x, 378, x, 385, c11.ink, 1.6))
    parts.push(stat1BTxt(x, 398, v.toFixed(1), 11, c11.tealInk, 'middle', '500'))
  }
  // the class marks ticked in a second row
  for (const m of S102_MARKS) {
    const x = stat1BX(m)
    parts.push(stat1BLine(x, 405, x, 411, c11.amber, 1.6))
    parts.push(stat1BTxt(x, 424, String(m), 11, c11.amber, 'middle', '600'))
  }
  parts.push(stat1BTxt(64, 48, 'frequency', 11, c11.mid, 'start', '600'))
  parts.push(stat1BTxt(344, 446, 'height (cm) — class boundaries on the axis, class marks beneath', 12, c11.tealInk, 'middle', '500'))
  return stat1BSvg(W, H, 'The histogram of the forty heights: six touching bars whose bases are the class boundaries 149.5 to 179.5, with frequencies 3, 6, 11, 12, 6 and 2 to exact scale on a vertical axis running from 0 to 12, the tallest bar being the 165 to 169 class at 12; gridlines are drawn every 2 counts and the class marks 152 to 177 are ticked in a second row below the axis.', parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the frequency polygon over a faint copy of the histogram       */
/* ------------------------------------------------------------------ */
const stat1BPolyFig = (): string => {
  const W = 680, H = 462
  const parts: string[] = []
  parts.push(stat1BTxt(340, 24, 'the frequency polygon over a faint copy of the histogram', 13, c11.ink, 'middle', '700'))
  for (let g = 2; g <= 12; g += 2) {
    const y = 378 - 24 * g
    parts.push(stat1BLine(64, y, 624, y, c11.faint, 1.2))
    parts.push(stat1BTxt(58, y + 4, String(g), 11, c11.mid, 'end', '500'))
  }
  parts.push(stat1BTxt(58, 382, '0', 11, c11.mid, 'end', '500'))
  // the faint histogram underneath
  S102_BOUNDS.forEach(([lo, hi], i) => {
    parts.push(stat1BBar(stat1BX(lo!), stat1BFY(S102_F[i]!), stat1BX(hi!) - stat1BX(lo!), 24 * S102_F[i]!, c11.faint, c11.teal, 1.2, 0.3))
  })
  // THE POLYGON — one polyline through the computed knots (147,0)..(182,0)
  const pts = S102_POLY.map(([v, f]) => `${r1(stat1BX(v))},${r1(stat1BFY(f))}`).join(' ')
  parts.push(`<polyline points="${pts}" fill="none" stroke="${c11.orange}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`)
  // knot dots: anchors red, class knots ink
  stat1BDotInto(parts, S102_POLY, true)
  // axes
  parts.push(stat1BLine(64, 56, 64, 378, c11.ink, 2.2))
  parts.push(stat1BLine(64, 378, 624, 378, c11.ink, 2.4))
  for (const v of [149.5, ...S102_BVALS]) {
    const x = stat1BX(v)
    parts.push(stat1BLine(x, 378, x, 385, c11.ink, 1.6))
    parts.push(stat1BTxt(x, 398, v.toFixed(1), 11, c11.tealInk, 'middle', '500'))
  }
  for (const m of S102_MARKS) {
    const x = stat1BX(m)
    parts.push(stat1BTxt(x, 424, String(m), 11, c11.amber, 'middle', '600'))
  }
  parts.push(stat1BTxt(64, 48, 'frequency', 11, c11.mid, 'start', '600'))
  // the closure anchors and the peak, labelled
  parts.push(stat1BTxt(64, 416, '(147, 0)', 11, c11.red, 'middle', '700'))
  parts.push(stat1BTxt(624, 416, '(182, 0)', 11, c11.red, 'middle', '700'))
  parts.push(stat1BTxt(384, 72, '(167, 12) — the peak', 11.5, c11.orange, 'middle', '700'))
  parts.push(stat1BTxt(344, 446, 'knots at the class marks; anchors one class width outside, on the axis', 12, c11.tealInk, 'middle', '500'))
  return stat1BSvg(W, H, 'The frequency polygon of the forty heights drawn over a faint copy of the histogram: one orange line through the knots at the class marks, namely (147, 0), (152, 3), (157, 6), (162, 11), (167, 12), (172, 6), (177, 2) and (182, 0), the first and last anchors sitting on the horizontal axis one class width outside the end marks.', parts)
}
const stat1BDotInto = (parts: string[], knots: Array<[number, number]>, anchorsRed: boolean): void => {
  knots.forEach(([v, f], i) => {
    const isAnchor = i === 0 || i === knots.length - 1
    parts.push(stat1BDot(stat1BX(v), stat1BFY(f), anchorsRed && isAnchor ? c11.red : c11.ink, isAnchor ? 4.5 : 4))
  })
}

/* ------------------------------------------------------------------ */
/* F4 — the ogive with the dashed across-and-down median read path     */
/* ------------------------------------------------------------------ */
const stat1BOgiveFig = (): string => {
  const W = 680, H = 462
  const parts: string[] = []
  parts.push(stat1BTxt(340, 24, 'the ogive: read the median off the cumulative curve', 13, c11.ink, 'middle', '700'))
  // gridlines at cf = 10, 20, 30, 40
  for (const g of [10, 20, 30, 40]) {
    const y = 380 - 8 * g
    parts.push(stat1BLine(64, y, 624, y, c11.faint, 1.2))
    parts.push(stat1BTxt(58, y + 4, String(g), 11, c11.mid, 'end', '500'))
  }
  parts.push(stat1BTxt(58, 384, '0', 11, c11.mid, 'end', '500'))
  // THE OGIVE — one polyline through the computed knots (149.5,0)..(179.5,40)
  const pts = S102_KNOTS.map(([v, cf]) => `${r1(stat1BX(v))},${r1(stat1BCY(cf))}`).join(' ')
  parts.push(`<polyline points="${pts}" fill="none" stroke="${c11.ink}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`)
  // knot dots
  S102_KNOTS.forEach(([, cf], i) => {
    const isMed = i === 3 // (164.5, 20)
    parts.push(stat1BDot(stat1BX(S102_KNOTS[i]![0]), stat1BCY(cf), isMed ? c11.orange : c11.ink, isMed ? 5 : 3.8))
  })
  // the median read path: N/2 = 20 -> across -> down -> 164.5 (dashed, arrows)
  parts.push(stat1BArrow(64, 220, 344, 220, c11.orange, 2.4, '7 5'))
  parts.push(stat1BArrow(344, 220, 344, 380, c11.orange, 2.4, '7 5'))
  // axes
  parts.push(stat1BLine(64, 56, 64, 380, c11.ink, 2.2))
  parts.push(stat1BLine(64, 380, 624, 380, c11.ink, 2.4))
  for (const v of [149.5, ...S102_BVALS]) {
    const x = stat1BX(v)
    parts.push(stat1BLine(x, 380, x, 387, c11.ink, 1.6))
    parts.push(stat1BTxt(x, 398, v.toFixed(1), 11, c11.tealInk, 'middle', '500'))
  }
  parts.push(stat1BTxt(64, 48, 'cumulative frequency', 11, c11.mid, 'start', '600'))
  parts.push(stat1BTxt(150, 210, 'N/2 = 20', 11.5, c11.orange, 'middle', '700'))
  parts.push(stat1BTxt(344, 422, 'median = 164.5', 12.5, c11.orange, 'middle', '700'))
  parts.push(stat1BTxt(344, 448, 'height (cm)', 12, c11.tealInk, 'middle', '500'))
  return stat1BSvg(W, H, 'The ogive of the forty heights: the cumulative frequency curve climbing through the knots (149.5, 0), (154.5, 3), (159.5, 9), (164.5, 20), (169.5, 32), (174.5, 38) and (179.5, 40), with the median read path dashed in orange from the level 20 on the cumulative axis across to the curve and down to the landing at 164.5 centimetres.', parts)
}

/* ------------------------------------------------------------------ */
/* F5 — the dot plot of the 28 quiz scores                             */
/* ------------------------------------------------------------------ */
const stat1BDotPlotFig = (): string => {
  const W = 680, H = 402
  const parts: string[] = []
  parts.push(stat1BTxt(340, 24, 'the dot plot: twenty-eight scores, every value kept', 13, c11.ink, 'middle', '700'))
  const sx = (s: number): number => 80 + 52 * s
  // the axis
  parts.push(stat1BLine(168, 334, 616, 334, c11.ink, 2.4))
  S102_SC_VALUES.forEach((s) => {
    parts.push(stat1BLine(sx(s), 334, sx(s), 340, c11.ink, 1.6))
    parts.push(stat1BTxt(sx(s), 356, String(s), 12, c11.ink, 'middle', '600'))
  })
  // the stacked dots — one per student
  S102_SC_VALUES.forEach((s, i) => {
    const twin = s === 6 || s === 7
    for (let k = 1; k <= S102_SC_FREQ[i]!; k++) {
      parts.push(`<circle cx="${r1(sx(s))}" cy="${r1(322 - 15 * (k - 1))}" r="5.5" fill="${twin ? c11.orange : c11.green}" stroke="${c11.ink}" stroke-width="1.2"/>`)
    }
  })
  // the mean = median line at 6.5
  parts.push(stat1BLine(sx(6.5), 76, sx(6.5), 330, c11.teal, 2.4, '7 5'))
  parts.push(stat1BTxt(sx(6.5), 66, 'mean = median = 6.5', 12, c11.tealInk, 'middle', '700'))
  parts.push(stat1BTxt(418, 232, 'twin peaks at 6 and 7', 11.5, c11.orange, 'middle', '700'))
  parts.push(stat1BTxt(392, 380, 'quiz score (each dot one student)', 12, c11.tealInk, 'middle', '500'))
  return stat1BSvg(W, H, 'The dot plot of the twenty-eight quiz scores: one dot per student stacked above the score value from 2 to 10, the tallest stacks being six dots high at the scores 6 and 7, with a dashed line marking the mean and median at 6.5.', parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the mini histogram of the Ex3 dataset         */
/* ------------------------------------------------------------------ */
const stat1BMiniHist = (): string => {
  const W = 620, H = 412
  const parts: string[] = []
  parts.push(stat1BTxt(310, 24, 'the mini histogram: five touching bars', 13, c11.ink, 'middle', '700'))
  const mx = (v: number): number => 90 + 44 * (v - 0.5)
  for (const g of [2, 4, 6]) {
    const y = 330 - 20 * g
    parts.push(stat1BLine(90, y, 530, y, c11.faint, 1.2))
    parts.push(stat1BTxt(84, y + 4, String(g), 11, c11.mid, 'end', '500'))
  }
  parts.push(stat1BTxt(84, 334, '0', 11, c11.mid, 'end', '500'))
  S102_EX3_BOUNDS.forEach(([lo, hi], i) => {
    const x = mx(lo!)
    const w = mx(hi!) - mx(lo!)
    const h = 20 * S102_EX3_F[i]!
    const y = 330 - h
    const hot = i === 2 // the modal class 5–6
    parts.push(stat1BBar(x, y, w, h, hot ? c11.panel2 : c11.panel, hot ? c11.orange : c11.green, hot ? 2.4 : 1.8))
    parts.push(stat1BTxt(x + w / 2, y - 8, String(S102_EX3_F[i]), 12, hot ? c11.orange : c11.ink, 'middle', '700'))
  })
  parts.push(stat1BLine(90, 160, 90, 330, c11.ink, 2.2))
  parts.push(stat1BLine(90, 330, 530, 330, c11.ink, 2.4))
  for (const [lo, hi] of S102_EX3_BOUNDS) {
    parts.push(stat1BLine(mx(hi!), 330, mx(hi!), 337, c11.ink, 1.6))
    parts.push(stat1BTxt(mx(hi!), 354, hi!.toFixed(1), 11, c11.tealInk, 'middle', '500'))
  }
  for (const [lo, hi] of S102_EX3_CLASSES) {
    parts.push(stat1BTxt((mx(lo!) + mx(hi!)) / 2, 378, ((lo! + hi!) / 2).toFixed(1), 11, c11.amber, 'middle', '600'))
  }
  parts.push(stat1BTxt(90, 152, 'frequency', 11, c11.mid, 'start', '600'))
  parts.push(stat1BTxt(310, 400, 'value (marks beneath the axis)', 12, c11.tealInk, 'middle', '500'))
  return stat1BSvg(W, H, 'The mini histogram of the twenty-value exercise dataset: five touching bars over the classes 1 to 2, 3 to 4, 5 to 6, 7 to 8 and 9 to 10 with frequencies 2, 5, 7, 4 and 2 to scale, the tallest bar being the 5 to 6 class at 7.', parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: two ogive reads (median and P80)              */
/* ------------------------------------------------------------------ */
const stat1BOgiveRead = (): string => {
  const W = 660, H = 434
  const parts: string[] = []
  parts.push(stat1BTxt(330, 24, 'two ogive reads: the median and the eightieth percentile', 13, c11.ink, 'middle', '700'))
  const gx = (v: number): number => 64 + 14 * (v - 147)
  const gy = (cf: number): number => 330 - 6 * cf
  for (const g of [10, 20, 30, 40]) {
    const y = gy(g)
    parts.push(stat1BLine(64, y, 584, y, c11.faint, 1.2))
    parts.push(stat1BTxt(58, y + 4, String(g), 11, c11.mid, 'end', '500'))
  }
  parts.push(stat1BTxt(58, 334, '0', 11, c11.mid, 'end', '500'))
  // the curve (polyline first — before any arrowhead polygons)
  const pts = S102_KNOTS.map(([v, cf]) => `${r1(gx(v))},${r1(gy(cf))}`).join(' ')
  parts.push(`<polyline points="${pts}" fill="none" stroke="${c11.ink}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`)
  S102_KNOTS.forEach(([v, cf], i) => {
    const isMed = i === 3
    const isP80 = i === 4
    parts.push(stat1BDot(gx(v), gy(cf), isMed ? c11.orange : isP80 ? c11.teal : c11.ink, isMed || isP80 ? 4.5 : 3.5))
  })
  // the two read paths
  parts.push(stat1BArrow(64, gy(20), gx(164.5), gy(20), c11.orange, 2.4, '7 5'))
  parts.push(stat1BArrow(gx(164.5), gy(20), gx(164.5), 330, c11.orange, 2.4, '7 5'))
  parts.push(stat1BArrow(64, gy(32), gx(169.5), gy(32), c11.teal, 2.2, '7 5'))
  parts.push(stat1BArrow(gx(169.5), gy(32), gx(169.5), 330, c11.teal, 2.2, '7 5'))
  // axes
  parts.push(stat1BLine(64, 56, 64, 330, c11.ink, 2.2))
  parts.push(stat1BLine(64, 330, 584, 330, c11.ink, 2.4))
  for (const v of [149.5, ...S102_BVALS]) {
    parts.push(stat1BLine(gx(v), 330, gx(v), 337, c11.ink, 1.6))
    parts.push(stat1BTxt(gx(v), 350, v.toFixed(1), 11, c11.tealInk, 'middle', '500'))
  }
  parts.push(stat1BTxt(64, 48, 'cumulative frequency', 11, c11.mid, 'start', '600'))
  parts.push(stat1BTxt(140, 202, 'N/2 = 20', 11.5, c11.orange, 'middle', '700'))
  parts.push(stat1BTxt(150, 130, 'P80: 32 of 40', 11.5, c11.tealInk, 'middle', '700'))
  parts.push(stat1BTxt(309, 372, 'median = 164.5', 12.5, c11.orange, 'middle', '700'))
  parts.push(stat1BTxt(379, 394, 'P80 = 169.5', 12.5, c11.tealInk, 'middle', '700'))
  parts.push(stat1BTxt(330, 422, 'height (cm)', 12, c11.tealInk, 'middle', '500'))
  return stat1BSvg(W, H, 'Two ogive reads on the cumulative curve of the forty heights: the median read dashed in orange from the level 20 across to the curve and down to 164.5, and the eightieth percentile read dashed in teal from the level 32 across and down to 169.5, both landings exactly on knots of the curve.', parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the stem-and-leaf panel                       */
/* ------------------------------------------------------------------ */
const stat1BStemLeaf = (): string => {
  const W = 660, H = 244
  const parts: string[] = []
  parts.push(stat1BTxt(330, 26, 'the stem-and-leaf: the table that forgot nothing', 13, c11.ink, 'middle', '700'))
  parts.push(stat1BLine(128, 54, 128, 164, c11.amber, 1.6))
  S102_STEMS.forEach((st, i) => {
    const y = 70 + 40 * i
    parts.push(stat1BTxt(120, y, String(st), 13, c11.ink, 'end', '700'))
    parts.push(stat1BTxt(136, y, S102_LEAVES[i]!.join(' '), 12.5, c11.ink, 'start', '500'))
    parts.push(stat1BTxt(575, y, `${S102_LEAVES[i]!.length} of 40`, 12, c11.tealInk, 'middle', '600'))
  })
  parts.push(stat1BTxt(330, 196, 'stem 15 means 150 to 159; each leaf is the units digit', 12, c11.tealInk, 'middle', '500'))
  parts.push(stat1BTxt(330, 222, 'rebuild: 15 | 0 1 4 6 7 7 8 8 8 reads 150, 151, 154, 156, 157, 157, 158, 158, 158', 12, c11.tealInk, 'middle', '500'))
  return stat1BSvg(W, H, 'The stem-and-leaf display of the forty heights: stem 15 with leaves 0 1 4 6 7 7 8 8 8, stem 16 with twenty-three leaves from 0 to 9, and stem 17 with leaves 0 1 1 1 2 3 6 9 — the whole sorted list readable from the display.', parts)
}

/* ------------------------------------------------------------------ */
/* S4 — solution figure: the median read alone, on the ogive          */
/* ------------------------------------------------------------------ */
const stat1BOgiveMedRead = (): string => {
  const W = 660, H = 434
  const parts: string[] = []
  parts.push(stat1BTxt(330, 24, 'the median read: level, across, down', 13, c11.ink, 'middle', '700'))
  const gx = (v: number): number => 64 + 14 * (v - 147)
  const gy = (cf: number): number => 330 - 6 * cf
  for (const g of [10, 20, 30, 40]) {
    const y = gy(g)
    parts.push(stat1BLine(64, y, 584, y, c11.faint, 1.2))
    parts.push(stat1BTxt(58, y + 4, String(g), 11, c11.mid, 'end', '500'))
  }
  parts.push(stat1BTxt(58, 334, '0', 11, c11.mid, 'end', '500'))
  // the curve (polyline first — before any arrowhead polygons)
  const pts = S102_KNOTS.map(([v, cf]) => `${r1(gx(v))},${r1(gy(cf))}`).join(' ')
  parts.push(`<polyline points="${pts}" fill="none" stroke="${c11.ink}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`)
  S102_KNOTS.forEach(([v, cf], i) => {
    parts.push(stat1BDot(gx(v), gy(cf), i === 3 ? c11.orange : c11.ink, i === 3 ? 4.5 : 3.5))
  })
  // the median read path: level, across, down
  parts.push(stat1BArrow(64, gy(20), gx(164.5), gy(20), c11.orange, 2.4, '7 5'))
  parts.push(stat1BArrow(gx(164.5), gy(20), gx(164.5), 330, c11.orange, 2.4, '7 5'))
  // axes
  parts.push(stat1BLine(64, 56, 64, 330, c11.ink, 2.2))
  parts.push(stat1BLine(64, 330, 584, 330, c11.ink, 2.4))
  for (const v of [149.5, ...S102_BVALS]) {
    parts.push(stat1BLine(gx(v), 330, gx(v), 337, c11.ink, 1.6))
    parts.push(stat1BTxt(gx(v), 350, v.toFixed(1), 11, c11.tealInk, 'middle', '500'))
  }
  parts.push(stat1BTxt(64, 48, 'cumulative frequency', 11, c11.mid, 'start', '600'))
  parts.push(stat1BTxt(140, 202, 'N/2 = 20', 11.5, c11.orange, 'middle', '700'))
  parts.push(stat1BTxt(309, 372, 'median = 164.5', 12.5, c11.orange, 'middle', '700'))
  parts.push(stat1BTxt(330, 422, 'height (cm)', 12, c11.tealInk, 'middle', '500'))
  return stat1BSvg(W, H, 'The median read on the ogive of the forty heights: from the level 20 on the cumulative axis, dashed across to the curve and down, landing at 164.5 centimetres — exactly the knot (164.5, 20), so the interpolation fraction vanishes.', parts)
}

/* ================================================================== */
/* LESSON 1.2 — Frequency Distributions and Their Graphs                */
/* ================================================================== */
export const lessonStat102: Lesson = {
  id: 'stat-frequency-distributions-and-their-graphs',
  number: '1.2',
  title: 'Frequency Distributions and Their Graphs',
  concepts: [
    'frequency distribution',
    'class limits and class boundaries',
    'class mark',
    'cumulative frequency',
    'histogram',
    'frequency polygon',
    'ogive',
    'relative frequency',
  ],
  objectives: [
    'Tally a discrete dataset by value, cash the check-sum law $\\Sigma f = N$ on every table you meet, and read relative frequencies as shares of the whole',
    'Group a continuous dataset into classes: state the limits, boundaries, width and mark, and place any value — whole, decimal, or on the seam — in its one home',
    'Choose a defensible class count with the power-of-two rule and the Sturges formula, then finish the choice with judgement',
    'Draw and read a histogram — touching bars, area carrying frequency — and contrast it with the bar chart of Lesson 10.2',
    'Draw the frequency polygon with its axis anchors, and the ogive of cumulative frequency through its knots',
    'Read the ogive backwards — median, quartiles, percentiles — with the interpolation formula derived from similar triangles',
  ],
  prerequisites: ['stat-populations-samples-data-types', 'fm-bar-charts-line-graphs-and-pie-charts'],
  sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-toc'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation — forty numbers the eye cannot rank        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Forty numbers the eye cannot rank' },
    {
      kind: 'para',
      text: 'Here, once more, is the sample that Lesson 1.1 drew from the school of 800 students: forty heights, in centimetres, exactly as the clipboard received them — 151, 168, 164, 161, 154, 167, 164, 172, 162, 165, 150, 171, 163, 157, 179, 158, 169, 164, 166, 168, 163, 169, 171, 167, 163, 173, 156, 165, 162, 158, 176, 160, 170, 167, 168, 158, 171, 169, 164, 157. Now stare at that line and answer honestly: What is the shortest height on the list? Where does the bulk of the class sit? Is 165 cm common or rare? Are there more students above 170 than below 155? The eye cannot do it. Forty unsorted numbers defeat reading in a way that four numbers never would — the values are all present, and the information is all absent. A table of raw readings is a locked room, and this lesson is the key.',
    },
    {
      kind: 'para',
      text: 'The fix is the oldest trick in the data craft, and this library has already taught it: Foundation Mathematics 10.1, *Collecting and Tallying Data*, turned a jumble of survey answers into a tally chart by asking one question of every value — *which group do you belong to?* — and drawing a stroke in that group\u2019s row. The tally chart, and the frequency table it becomes, is the first shape a dataset ever takes. What is new here is the kind of data. Quiz scores and favourite fruits are discrete: each value is its own pigeonhole, and the tally chart has one row per value. Heights are continuous: a height can land anywhere on a scale, 164.2 cm is as real as 164 cm, and no list of rows could name every possible value in advance. For continuous data the pigeonholes must be built first — intervals of the scale, called classes — and the craft of building them, filling them and drawing them is the whole of this lesson.',
    },
    {
      kind: 'para',
      text: 'The plan, in order: first re-run the tally craft on a small discrete dataset so the old discipline is warm; then build the full grouping machinery for continuous data — limits, boundaries, widths, marks; then decide how many classes a batch deserves; then draw the three great graphs of grouped data (the histogram, the frequency polygon and the ogive) and learn to read them backwards as well as forwards; and finally meet the two instruments that refuse to forget what grouping forgets. Every number in this lesson is one number: the forty heights above, grouped and regrouped, drawn and redrawn, until the room is unlocked.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why grouping is not cheating',
      text: 'Grouping trades exactness for shape, and the trade is voluntary. From the grouped table you can no longer recover the raw list — but you were never going to READ the raw list anyway. What you gain is what the eye needs: counts you can compare at a glance, a centre you can point to, a spread you can see. The honest price tag is printed in the honesty notes near the end of this lesson; pay it knowingly.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the discrete census first — tally by value                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The discrete census first: tally by value' },
    {
      kind: 'para',
      text: 'A class of 28 students sat a ten-mark quiz. The scores, in the order the papers were marked, were: 7, 5, 9, 7, 3, 6, 7, 6, 5, 9, 2, 7, 5, 6, 10, 8, 6, 6, 9, 8, 5, 4, 6, 7, 10, 8, 7, 4. This is the situation Lesson 10.1 trained us for, so run the old craft at full speed: list the possible values in a column (quiz scores run from 0 to 10; only the values from 2 to 10 actually occur), ask each paper *which value are you?*, and draw the tally. When the smoke clears, the tally marks are counted and the count is written beside them: the tally chart has become a FREQUENCY TABLE.',
    },
    {
      kind: 'table',
      caption: 'The discrete frequency table of the 28 quiz scores (the ungrouped census: one class per value).',
      head: ['Score x', 'Tally', 'Frequency f', 'Relative frequency'],
      rows: [
        ['2', '|', '1', '1/28 ≈ 3.6%'],
        ['3', '|', '1', '1/28 ≈ 3.6%'],
        ['4', '||', '2', '2/28 ≈ 7.1%'],
        ['5', '||||', '4', '4/28 ≈ 14.3%'],
        ['6', '|||| |', '6', '6/28 ≈ 21.4%'],
        ['7', '|||| |', '6', '6/28 ≈ 21.4%'],
        ['8', '|||', '3', '3/28 ≈ 10.7%'],
        ['9', '|||', '3', '3/28 ≈ 10.7%'],
        ['10', '||', '2', '2/28 ≈ 7.1%'],
        ['Total', '', '28', '100%'],
      ],
    },
    {
      kind: 'para',
      text: 'Two receipts must be cashed before the table is trusted, and both come from Lesson 10.1. First the check-sum law: the frequencies must add to the number of data values, $\\Sigma f = N$; here $1 + 1 + 2 + 4 + 6 + 6 + 3 + 3 + 2 = 28$, and a sum of 27 or 29 would mean a lost or double-counted paper. Second, the relative frequencies — each frequency as a share of the whole, $f/N$ — must add to exactly 1, that is 100%. They do; though notice a small honesty of arithmetic: the percents in the table are rounded to one decimal place, and the rounded column sums to 99.9%, not 100. The unrounded shares $1/28 + 2/28 + \\cdots + 2/28$ sum to exactly 1; rounding is a display choice, and a careful table-maker says so.',
    },
    {
      kind: 'equation',
      latex: '\\Sigma f = N \\tag{1}',
      note: 'The check-sum law: every frequency table is an accounting of the whole batch, so the frequency column must recover N exactly — 28 here, 40 for the heights.',
    },
    {
      kind: 'para',
      text: 'Read the shape of the quiz now, because the table already whispers it. The mean is $182/28 = 6.5$, and the median — the average of the 14th and 15th sorted scores, $6$ and $7$ — is also $6.5$. The tallest columns stand at the scores 6 and 7, six papers each, and no other value comes close: the distribution is BIMODAL, twin-peaked at 6 and 7. That two-humps reading is a genuine discovery of the tally, and it matters; but what it means for the mean-versus-median story belongs to the next lesson, 1.3, which is devoted to reading shape. One honest sentence forward and we move on: a bimodal batch often hides two different populations mixed together, and 1.3 will say exactly when to suspect it.',
    },
    /* -------------------------------------------------------------- */
    /* 3. grouping continuous data — the full machinery                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Grouping continuous data: limits, boundaries, marks' },
    {
      kind: 'para',
      text: 'Now the heights. They are recorded to the nearest centimetre, so the readings are whole numbers from 150 to 179 — thirty possible values. A tally with one row per value would work in principle and fail in practice: thirty skinny rows of mostly 1s and 2s is the raw list wearing a costume. The continuous craft is bolder: cut the whole scale into a handful of INTERVALS — the classes — and tally each height into the interval that contains it. For the forty heights the natural cut, as the class-count discipline below will confirm, is six classes of width 5: 150–154, 155–159, 160–164, 165–169, 170–174, 175–179, all in centimetres.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Frequency distribution, class limits and class boundaries',
      text: 'A FREQUENCY DISTRIBUTION of a dataset is a listing of the classes (or the individual values) together with the frequency of each — the number of data values that fall in it. For grouped continuous data, the CLASS LIMITS are the stated endpoints of a class, such as 150 and 154: for data recorded to the nearest unit, they name the readings the class collects. The CLASS BOUNDARIES are the true endpoints, half a unit beyond the limits: the class with limits 150–154 has boundaries 149.5 and 154.5. Thus, in symbols, the limits $150 \\le x \\le 154$ collect exactly the true heights $149.5 \\le x < 154.5$.',
    },
    {
      kind: 'para',
      text: 'Why half a unit beyond? Because a height recorded as 154 is not exactly 154 — the measuring tape read somewhere in $[153.5, 154.5)$ and 154 is what got written down. The reading 154 owns the band of true heights that round to it, and the reading 155 owns the next band $[154.5, 155.5)$. The two bands meet at exactly 154.5, which is therefore the seam between the two classes: the upper boundary of 150–154 and the lower boundary of 155–159 are the SAME number. That shared seam is the whole genius of boundaries — adjacent classes touch without overlapping, so every real height on the scale has exactly one home. The derivation below makes this precise.',
    },
    {
      kind: 'derivation',
      title: 'The boundary discipline: why 150–154 and 155–159 must share the seam 154.5',
      statement: 'Heights are recorded to the nearest centimetre. Show that the classes with limits 150–154 and 155–159 are, in true-value terms, the intervals [149.5, 154.5) and [154.5, 159.5) — a partition of the scale with no gap and no overlap.',
      steps: [
        {
          label: 'What one reading owns',
          formula: 'x = 154 \\iff 153.5 \\le x_{\\mathrm{true}} < 154.5',
          explanation: 'A value recorded as 154 is any true height that rounds to 154: the band of true values runs from half a unit below the reading to half a unit above it.',
        },
        {
          label: 'The neighbouring reading',
          formula: 'x = 155 \\iff 154.5 \\le x_{\\mathrm{true}} < 155.5',
          explanation: 'Likewise the reading 155 owns the band [154.5, 155.5). The two bands meet at exactly 154.5 and share no interior point.',
        },
        {
          label: 'Collect the readings into classes',
          formula: '150\\text{–}154 \\mapsto [149.5,\\; 154.5), \\quad 155\\text{–}159 \\mapsto [154.5,\\; 159.5)',
          explanation: 'Every reading from 150 through 174 owns a band of width one; stacking them end to end, the class of limits 150–154 is the interval [149.5, 154.5) and the next class begins exactly where the first ends.',
        },
        {
          label: 'No gap, no overlap',
          formula: '[149.5,\\; 179.5) = [149.5, 154.5) \\cup [154.5, 159.5) \\cup \\cdots \\cup [174.5, 179.5)',
          explanation: 'Each class hands its upper endpoint to the next class as that class\u2019s lower endpoint, and by the half-open convention a value sitting exactly on a seam belongs to the upper class. The six classes therefore partition the whole sampled range: every real height in it has exactly one home, none is lost and none is counted twice.',
        },
      ],
      result: 'Thus the class of limits 150–154 has boundaries 149.5 to 154.5, and the number 154.5 is the shared seam: no gap, no overlap, exactly one home for every value — the property that makes the check-sum law of Exercise 14 a theorem rather than a hope.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Frequency distribution', def: 'A listing of classes (or values) with their frequencies — the count of data values in each; the first shape a dataset takes.' },
        { term: 'Class limits', def: 'The stated endpoints of a class, such as 150 and 154: for data recorded to the nearest unit, the readings the class collects.' },
        { term: 'Class boundaries', def: 'The true endpoints of a class, half a unit beyond the limits: 149.5 and 154.5. Consecutive classes share a boundary, so the classes partition the scale — no gap, no overlap.' },
        { term: 'Class width', def: 'The difference of successive lower limits, equivalently the upper boundary minus the lower boundary: 5 cm for the height classes.' },
        { term: 'Class mark', def: 'The midpoint of a class, the average of its boundaries: 152, 157, 162, 167, 172, 177 — the single value the grouped mean pays to every member of the class.' },
        { term: 'Cumulative frequency', def: 'The running total of the frequencies up to and including a class: how many values lie below its upper boundary.' },
        { term: 'Relative frequency', def: 'A frequency as a share of the whole, $f/N$; the relative column of a table sums to exactly 1 (100% before rounding).' },
        { term: 'Histogram', def: 'The graph of a grouped continuous frequency distribution: touching bars, each base a class, each height the class frequency — with equal widths, area carries frequency.' },
        { term: 'Frequency polygon', def: 'The line graph joining the knots (class mark, frequency), closed to the horizontal axis at the marks of the assumed-empty neighbouring classes.' },
        { term: 'Ogive', def: 'The line graph of cumulative frequency against the class boundaries — a curve that never falls, and which reads backwards return medians, quartiles and percentiles.' },
        { term: 'Dot plot', def: 'A display stacking one dot per value above its position on a number line — every value kept visible; honest for small batches.' },
        { term: 'Stem-and-leaf plot', def: 'A display splitting each value into a stem (leading digits) and a leaf (final digit), so the sorted list survives inside the picture of its own shape.' },
      ],
    },
    {
      kind: 'para',
      text: 'Two more pieces of vocabulary complete the machinery. The CLASS WIDTH is the difference of successive lower limits — here $155 - 150 = 5$ — and it equals, for boundary-classes, the upper boundary minus the lower boundary, $154.5 - 149.5 = 5$. The CLASS MARK is the midpoint of the class, the average of its boundaries: for 150–154 that is $(149.5 + 154.5)/2 = 152$, and the six marks run 152, 157, 162, 167, 172, 177. The mark is the class\u2019s stand-in: when a grouped calculation needs ONE number to represent the whole class, the mark is what it is paid. Both definitions are worth a formula card, because every exam board asks for them cold.',
    },
    {
      kind: 'formula',
      name: 'Class width',
      latex: 'h = \\text{upper boundary} - \\text{lower boundary}',
      note: 'Also the difference of successive lower limits: 155 minus 150 is 5, and so is 154.5 minus 149.5.',
    },
    {
      kind: 'formula',
      name: 'Class mark',
      latex: 'm = \\frac{\\text{lower boundary} + \\text{upper boundary}}{2}',
      note: 'The mid-boundary: 152 for the class 150 to 154. The grouped mean pays every value in a class its class mark.',
    },
    {
      kind: 'para',
      text: 'For example, run the placement discipline on three witnesses, one of them deliberately awkward:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) The value $154$ belongs to the class $150$–$154$ by limits (154 is one of its readings) and to $[149.5, 154.5)$ by boundaries — the two notations agree, as they must for whole-unit readings.',
        '(ii) The value $154.7$ is no whole reading, so the limits have nothing to say; by boundaries, $154.5 \\le 154.7 < 159.5$, so it belongs to the class $155$–$159$.',
        '(iii) The value $155$ belongs to $155$–$159$ in both notations: it is one of the readings the limits collect, and it lies in $[154.5, 159.5)$.',
      ],
    },
    {
      kind: 'para',
      text: 'The awkward witness is the seam itself: where does $154.5$ belong? By the half-open convention of the derivation, to the UPPER class — $[154.5, 159.5)$ — together with every value arbitrarily close below it. Some textbooks instead write boundary classes with the closed-left convention reversed, and a few school syllabi keep limits inclusive on both ends and accept that a reading of exactly 154.5 cannot occur because heights are recorded to the nearest whole centimetre. Know the convention your table uses, state it when it matters, and the ambiguity dissolves: what must NEVER happen is a value with two homes or none.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the class-count discipline                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'How many classes? Two rules and a judgement' },
    {
      kind: 'para',
      text: 'Before any table is built, the classes must be chosen, and the choice is genuinely free — which is exactly why it needs discipline. Too few classes and the table hides everything: group the forty heights into just two classes, 150–164 and 165–179, and the whole census reads twenty and twenty — a table that says only *half below, half above 164.5* and forgets that 164 and 169 are different heights. Too many classes and the table is the raw list again in costume: forty classes for forty heights gives one value per class on average and draws nothing. The craft aims between the extremes, and two rules mark the corridor.',
    },
    {
      kind: 'para',
      text: 'The power-of-two rule: take the smallest number of classes $k$ with $2^k$ at least $n$. For $n = 40$: $2^5 = 32 < 40 \\le 64 = 2^6$, so about 6 classes. Sturges\u2019 rule, in one line: $k = 1 + 3.3 \\log_{10} n$, which at $n = 40$ gives $1 + 3.3 \\times 1.602 = 6.29$, so 6 classes again. The two rules agree here, and the width follows: the range is $179 - 150 = 29$, and 29 spread over 6 classes gives a width of $\\lceil 29/6 \\rceil = \\lceil 4.83 \\rceil = 5$ centimetres. Hence the classes 150–154 through 175–179 that this lesson has been using all along — they were not arbitrary, they were earned.',
    },
    {
      kind: 'formula',
      name: 'Sturges\u2019 rule for the class count',
      latex: 'k = 1 + 3.3\\, \\log_{10} n',
      note: 'A starting point, not a law: 6.29 at n = 40, so 6 classes; 7.6 at n = 100, so 7 to 8.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Rules are starting points; judgement finishes',
      text: 'Both rules are heuristics — convenient defaults, not theorems. A width of 5 also happens to match the tape-measure culture of round-number classes; a width of 4 would give 8 classes (two of them nearly empty), a width of 10 would give 3. When a rule\u2019s answer fights the purpose of the table — comparing against a previous year\u2019s classes, matching a syllabus convention, keeping an empty class honest — the purpose wins. Say which rule you used and why you possibly overrode it; that sentence is the mark of a professional table-builder.',
    },
    /* -------------------------------------------------------------- */
    /* 5. building the table                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Building the grouped table' },
    {
      kind: 'para',
      text: 'The full construction, end to end, is a three-step flow — and it deserves to be seen as one picture before it is read as one table. Step one: the raw list, as collected, forty readings in clipboard order. Step two: the sort, which lays the readings out in rank order and makes every class a contiguous RUN of the list — this is the quiet reason grouping works at all, and the reader who skips it will be tallying with a blindfold on. Step three: the six classes with their counts. The flow figure below follows the same forty heights through all three steps, and every count in it is one the table will cash.',
    },
    {
      kind: 'figure',
      caption: 'The grouping flow for the forty heights: the raw list as collected (step one), the same values sorted into rank order (step two), and the six classes 150–154 through 175–179 with their frequencies 3, 6, 11, 12, 6, 2 and cumulative counts 3, 9, 20, 32, 38, 40 (step three). The modal class 165–169 is highlighted — twelve of the forty heights, the tallest box in the flow.',
      svg: stat1BFlowFig(),
    },
    {
      kind: 'table',
      caption: 'The full grouped frequency distribution of the forty heights (the lesson\u2019s running table).',
      head: ['Class (limits)', 'Class boundaries', 'Class mark', 'Tally', 'Frequency f', 'Cumulative cf', 'Relative f (%)'],
      rows: [
        ['150–154', '149.5–154.5', '152', '|||', '3', '3', '7.5'],
        ['155–159', '154.5–159.5', '157', '|||| |', '6', '9', '15'],
        ['160–164', '159.5–164.5', '162', '|||| |||| |', '11', '20', '27.5'],
        ['165–169', '164.5–169.5', '167', '|||| |||| ||', '12', '32', '30'],
        ['170–174', '169.5–174.5', '172', '|||| |', '6', '38', '15'],
        ['175–179', '174.5–179.5', '177', '||', '2', '40', '5'],
        ['Total', '—', '—', '—', '40', '—', '100'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the table column by column, because each column answers a different question. The frequency column answers *how many in this band?* — three students between 149.5 and 154.5 cm, twelve (the modal class) between 164.5 and 169.5 cm. The cumulative column answers *how many below this boundary?* — it is the running total of the frequency column: $3$, then $3 + 6 = 9$, then $9 + 11 = 20$, then $20 + 12 = 32$, then $38$, then $40$. Twenty of the forty heights lie below 164.5 cm; the table says so without sorting anything again. The relative column answers *what share?* — $3/40 = 7.5\\%$, $12/40 = 30\\%$, and so on. And the receipts: $\\Sigma f = 3 + 6 + 11 + 12 + 6 + 2 = 40$ and the relative column totals 100, both exactly. The table is an accounting that audits itself.',
    },
    {
      kind: 'formula',
      name: 'The check-sum law',
      latex: '\\Sigma f = N, \\qquad \\Sigma (\\text{relative frequency}) = 100\\%',
      note: 'The receipt every frequency table must cash: 3 + 6 + 11 + 12 + 6 + 2 = 40 for the heights, and the relative column closes at 100%.',
    },
    /* -------------------------------------------------------------- */
    /* 6. the histogram                                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The histogram: bars that touch' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Histogram',
      text: 'A HISTOGRAM is said to be a graph of a grouped continuous frequency distribution in which each class is represented by a bar whose base spans the class boundaries and whose height is the class frequency. Thus, for equal class widths, adjacent bars share an edge — the bars touch — and the area of each bar carries the frequency of its class.',
    },
    {
      kind: 'para',
      text: 'The touching is not decoration; it is the honest picture of a continuous scale. In the bar chart of Lesson 10.2 — the graph this lesson directly grows out of — each bar is a CATEGORY, and the gaps between bars say so: favourite fruit and neighbouring favourite fruit are separate things, with nothing between them. In a histogram each bar is an INTERVAL of one unbroken scale, and the seam between neighbouring bars is the shared boundary — 154.5 is the right edge of the first class and the left edge of the second, so a gap would mean a band of heights belonging to nobody, and an overlap would mean heights with two homes. No gap, no overlap: the bars touch. The contrast deserves its own table.',
    },
    {
      kind: 'table',
      caption: 'The bar chart of Lesson 10.2 versus the histogram: five questions, five different answers.',
      head: ['Question', 'Bar chart (Lesson 10.2)', 'Histogram'],
      rows: [
        ['Do the bars touch?', 'No — gaps separate them', 'Yes — classes share their boundaries'],
        ['What is one bar?', 'A category, a label', 'A class, an interval of a continuous scale'],
        ['What is the horizontal axis?', 'Categorical; order is free (often sorted)', 'A true number line; order is forced'],
        ['What does bar length mean?', 'The count in that category', 'The frequency of that class; with equal widths, AREA carries frequency'],
        ['When is it the right tool?', 'Discrete or categorical data', 'Continuous grouped data'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The histogram of the forty heights: six touching bars, heights drawn exactly to scale (24 pixels per student) from the pinned frequencies 3, 6, 11, 12, 6, 2, on a frequency axis running 0 to 12 with gridlines every 2. The tallest bar is the modal class 165–169 at twelve students — highlighted in orange; the class boundaries 149.5 to 179.5 sit on the axis and the class marks 152 to 177 are ticked in a second row beneath them.',
      svg: stat1BHistFig(),
    },
    {
      kind: 'para',
      text: 'Now read the picture the way an examiner reads it. The tallest bar stands on 164.5–169.5 and reaches 12: twelve of the forty students, 30% of the sample, are in that one band. The bars fall away on both sides — 11 to the left of the peak, then 6, then 3 and 2 at the far edges — so the sample has a single crowded centre around the mid-160s with a shallow spread of about thirty centimetres. Whether the two flanks fall away SYMMETRICALLY, or one tail runs longer than the other, is a question of shape, and shape has its own lesson: 1.3 reads skewness, modality and outliers off exactly this drawing. For now, one sentence of honest shape-reading: the mass sits at 160–169, and the extreme classes are nearly empty.',
    },
    {
      kind: 'para',
      text: 'One more property, easily missed on first meeting: with equal class widths, the HEIGHT of each bar already compares the classes fairly — but the deeper invariant is AREA. Each bar\u2019s area is width times height, $5 \\times f$, so with all widths equal the areas rank the classes exactly as the heights do. This matters the moment widths are NOT equal (a wide class naturally collects more values, and a fair histogram then lowers its height so that area, not height, stays proportional to frequency). This lesson\u2019s classes are equal-width by construction, so height and area tell one story; store the area law anyway, because Chapter 3\u2019s density thinking is built on it.',
    },
    /* -------------------------------------------------------------- */
    /* 7. the frequency polygon                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The frequency polygon: one line through the marks' },
    {
      kind: 'para',
      text: 'The histogram answers with area; the frequency polygon answers with a line. Plot one point per class — at the CLASS MARK on the horizontal axis, at the frequency on the vertical — and join the points in order. For the heights the six knots are $(152, 3)$, $(157, 6)$, $(162, 11)$, $(167, 12)$, $(172, 6)$ and $(177, 2)$: the polygon climbs to its apex above 167 and falls away on both sides, tracing the same single-centre story as the histogram in three strokes instead of six slabs.',
    },
    {
      kind: 'para',
      text: 'One rule completes the construction: the polygon is CLOSED TO THE AXIS by two extra knots at $(147, 0)$ and $(182, 0)$. Neither is a class of the table — they are the marks of the classes that WOULD have come next, one width outside: $152 - 5 = 147$ and $177 + 5 = 182$. Since no height was recorded below 149.5 or above 179.5, those phantom classes are empty, and their knots sit on the axis. The closure is what makes the polygon a closed shape resting on the axis like the histogram — comparable in area, comparable in silhouette. Why exactly those anchors, and not the first bar\u2019s edge or nothing at all, is worth deriving once rather than memorising; Exercise 13 does the derivation, and the figure below shows the result.',
    },
    {
      kind: 'figure',
      caption: 'The frequency polygon of the forty heights, drawn over a faint copy of the histogram: one orange line through the knots (152, 3), (157, 6), (162, 11), (167, 12), (172, 6), (177, 2), closed to the axis at the anchor knots (147, 0) and (182, 0) — the marks of the assumed-empty classes one width outside the ends. The peak knot (167, 12) sits directly above the tallest bar.',
      svg: stat1BPolyFig(),
    },
    {
      kind: 'para',
      text: 'Why keep both graphs when they tell one story? Because polygons overlay and histograms collide. Put this year\u2019s polygon and last year\u2019s on the same frame and the eye compares the two batches centre-for-centre and tail-for-tail; put two histograms on the same frame and the bars fence each other out. The polygon is the comparison instrument, the histogram the census instrument — and the ogive, next, is the measuring instrument.',
    },
    /* -------------------------------------------------------------- */
    /* 8. the ogive                                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The ogive: the cumulative curve' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Cumulative frequency and the ogive',
      text: 'The CUMULATIVE FREQUENCY of a class is the running total of the frequencies up to and including that class — the number of data values lying below its upper boundary. An OGIVE is the line graph obtained by plotting cumulative frequency against the class boundaries and joining the points in order. Thus the ogive of the forty heights is the broken line through the knots $(149.5, 0)$, $(154.5, 3)$, $(159.5, 9)$, $(164.5, 20)$, $(169.5, 32)$, $(174.5, 38)$, $(179.5, 40)$ — a curve that starts at zero, ends at N, and never falls.',
    },
    {
      kind: 'para',
      text: 'The word deserves thirty seconds of respect. In architecture an ogive is the rib of a pointed arch — the S-shaped curve Gothic vaults are built from — and statisticians borrowed the name in the nineteenth century for a curve with the same rising, flattening character: steep where the data crowd (each class adds many values) and flat where the data thin out (each class adds few). Read it forward, the ogive is a running total: at 164.5 cm it has already counted twenty students, at 169.5 cm thirty-two. Read it BACKWARD — from a level on the cumulative axis, across to the curve, down to the height axis — it becomes a measuring engine that returns medians, quartiles and percentiles. The backward read is the craft of this section.',
    },
    {
      kind: 'figure',
      caption: 'The ogive of the forty heights with the median read path drawn: the cumulative curve climbs through the knots (149.5, 0), (154.5, 3), (159.5, 9), (164.5, 20), (169.5, 32), (174.5, 38), (179.5, 40). To read the median, find N/2 = 20 on the cumulative axis, dashed across-and-down the drawn path to the curve and drop to the height axis: the landing is 164.5 cm — exactly the knot (164.5, 20), so the interpolation term vanishes and the grouped median equals the raw median 164.5.',
      svg: stat1BOgiveFig(),
    },
    {
      kind: 'para',
      text: 'The median read, slowly, because every step is a transferable skill. The median of forty values is the average of the 20th and 21st sorted values — and the ogive\u2019s whole purpose is to find the height below which exactly twenty of the sample sits. So: find $N/2 = 40/2 = 20$ on the cumulative axis; travel horizontally to the curve; drop vertically to the height axis. The landing is $164.5$ cm. And here the honest footnote writes itself: the landing happens to sit exactly ON the knot $(164.5, 20)$, because the cumulative column reaches exactly 20 at that boundary — so the interpolated grouped median equals the raw median, $164.5$, by the good luck of the crossing. A read that lands INSIDE a class must interpolate, and that is the derivation below.',
    },
    {
      kind: 'derivation',
      title: 'The ogive interpolation formula, by similar triangles',
      statement: 'On an ogive, the segment above one class joins (L, cf) to (L + h, cf + f), where L is the class\u2019s lower boundary, h its width, f its frequency and cf the cumulative frequency below it; the segment is drawn straight. Derive the value x at which the curve crosses a chosen level y — in particular the level N/2 that locates the median.',
      steps: [
        {
          label: 'Set up the segment',
          formula: '(L,\\; cf) \\longrightarrow (L + h,\\; cf + f)',
          explanation: 'At the lower boundary the curve has already accumulated cf values; across the width h of the class it accumulates f more. The knots of the heights make this concrete: above the class 165–169 the segment runs from (164.5, 20) to (169.5, 32).',
        },
        {
          label: 'The straight-line assumption',
          formula: '\\frac{x - L}{h} = \\frac{y - cf}{f}',
          explanation: 'Drawing the segment straight IS an assumption: that the values inside the class spread evenly across it. Under that assumption, the fraction of the width travelled equals the fraction of the class\u2019s values accumulated — two similar triangles, one horizontal, one vertical.',
        },
        {
          label: 'Solve for the read',
          formula: 'x = L + \\frac{y - cf}{f} \\times h',
          explanation: 'Multiply through by h: the overshoot past L is the vertical shortfall (y − cf) times the width-per-value h/f. This is the read-back engine for every level y — median, quartile, percentile.',
        },
        {
          label: 'The median instance',
          formula: 'x = L + \\frac{N/2 - cf}{f} \\times h',
          explanation: 'Put y = N/2. For the heights: the level 20 is reached exactly at the knot, so with L = 164.5, cf = 20, f = 12, h = 5 the fraction is (20 − 20)/12 = 0 and x = 164.5. Had the level fallen inside the class, the fraction would do its work — see the quartiles below.',
        },
      ],
      result: 'Hence the ogive read formula $x = L + (N/2 - cf) \\times h/f$ — similar triangles on the straight segment above the class; honest because it declares its own assumption (even spread inside the class) and exact whenever the crossing lands on a knot.',
    },
    {
      kind: 'formula',
      name: 'The ogive median read',
      latex: 'x = L + \\frac{N/2 - cf}{f} \\times h',
      note: 'L: lower boundary of the class containing the median; cf: cumulative frequency below it; f: its frequency; h: its width. 164.5 for the heights, the fraction (20 − 20)/12 vanishing.',
    },
    {
      kind: 'para',
      text: 'The quartile reads land inside classes, so their fractions do real work. For the first quartile, $N/4 = 10$: the cumulative column reads 9 at 159.5 and 20 at 164.5, so the 10th value lies in the class 160–164, with $L = 159.5$, $cf = 9$, $f = 11$, $h = 5$. The read: $Q_1 = 159.5 + \\frac{10 - 9}{11} \\times 5 = 159.5 + \\frac{5}{11} = \\frac{3519}{22} \\approx 159.95$ cm. For the third quartile, $3N/4 = 30$: the class 165–169 holds ranks 21 through 32, with $L = 164.5$, $cf = 20$, $f = 12$, so $Q_3 = 164.5 + \\frac{30 - 20}{12} \\times 5 = 164.5 + \\frac{50}{12} = \\frac{506}{3} \\approx 168.67$ cm. The middle half of the class, by the ogive\u2019s convention, stands between about 159.95 and 168.67 cm — a spread of roughly 8.7 cm. (The raw-data quartile conventions differ slightly — the (n + 1)/4 school among them — and Chapter 3, which owns quartiles, compares them honestly; this lesson\u2019s reads are the ogive\u2019s.)',
    },
    {
      kind: 'para',
      text: 'The percent reads need no interpolation at all when the level is a knot — they are pure table lookups riding the curve. Below 159.5 cm sit 9 of the 40, that is $9/40 = 22.5\\%$. Below 169.5 cm sit 32 of the 40, that is $80\\%$ — and that sentence read backwards says the 80th percentile is 169.5 cm exactly, because $0.80 \\times 40 = 32$ lands on the knot $(169.5, 32)$. Below 174.5 cm sit 38 of the 40, that is $95\\%$. This back-and-forth — level to value, value to level — is the ogive\u2019s full circuit, and every question of the form *how many below* or *what height does the top decile clear* is one traversal of it.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The read-back craft',
      text: 'A graph that can only be read forward is half a graph. The ogive is the first curve in this book built to be read BACKWARDS: enter with a count, leave with a value. Train the motion as three moves — level, across, down — and check every landing against the table\u2019s cumulative column: the knot below your level bounds your answer from below, the knot above bounds it from above, and the interpolation fraction can never carry you outside that bracket. If it does, you have swapped cf and f — the classic slip.',
    },
    /* -------------------------------------------------------------- */
    /* 9. the keep-the-data instruments                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Instruments that keep the data: dot plot and stem-and-leaf' },
    {
      kind: 'para',
      text: 'Every table in this lesson so far has been an act of forgetting. The grouped table records that three heights lie in 149.5–154.5 — and destroys the knowledge of WHICH three. Two instruments refuse the trade, and both belong in the same toolbox as the histogram because each shows the SHAPE while keeping every value: the DOT PLOT, for small discrete batches, and the STEM-AND-LEAF, for small batches of any kind. Neither scales — a dot plot of four thousand values is a wall of ink, and a stem-and-leaf of four thousand leaves is a forest — but for the batches this chapter meets, they are the honest witnesses.',
    },
    {
      kind: 'para',
      text: 'The dot plot of the 28 quiz scores: draw a number line from 0 to 10, and stack one dot above its score for every paper. The six papers scoring 6 stack six dots; so do the six papers scoring 7; the scores 2 and 3 raise a single dot each. The picture IS the frequency table — column heights become stack heights — but with this difference: every dot is a student, and nothing is lost. The dashed marker at 6.5 shows the mean and median agreeing, and the twin peaks at 6 and 7 are visible exactly as the table\u2019s tally promised. Lesson 1.3 will read such shapes in detail; here, meet the instrument.',
    },
    {
      kind: 'figure',
      caption: 'The dot plot of the 28 quiz scores: one dot per student, stacked above the score — stacks of heights 1, 1, 2, 4, 6, 6, 3, 3, 2 at the scores 2 through 10. The twin peaks at 6 and 7 (highlighted) make the bimodal shape visible at a glance, and the dashed line marks the mean = median = 6.5. Every value is still recoverable from the picture: count the dots.',
      svg: stat1BDotPlotFig(),
    },
    {
      kind: 'para',
      text: 'The stem-and-leaf turns the sorted list into a display that is simultaneously a table and a graph. Split each height into a STEM — the leading digits, here 15, 16, 17 for the 150s, 160s and 170s — and a LEAF, the final digit. Write the stems in a column and the leaves in rows beside them, in order. The 150s row reads 0 1 4 6 7 7 8 8 8: that is 150, 151, 154, 156, 157, 157, 158, 158, 158 — nine students. The 160s row carries twenty-three leaves; the 170s row, eight. Turn your head sideways and the rows even look like a histogram laid on its side — same shape, but the exact values never left.',
    },
    {
      kind: 'table',
      caption: 'The stem-and-leaf display of the 40 heights (stem = the tens pair, leaf = the units digit; the count column audits each row).',
      head: ['Stem', 'Leaves', 'Count'],
      rows: [
        ['15', '0 1 4 6 7 7 8 8 8', '9'],
        ['16', '0 1 2 2 3 3 3 4 4 4 4 5 5 6 7 7 7 8 8 8 9 9 9', '23'],
        ['17', '0 1 1 1 2 3 6 9', '8'],
      ],
    },
    {
      kind: 'para',
      text: 'The receipt is the reconstruction: reading stem then leaf, row by row, reproduces the sorted list exactly — 150, 151, 154, then 156, 157, 157, 158, 158, 158, and so on to 179 — and the row counts 9 + 23 + 8 cash the check-sum law again, totalling 40. This is the property no grouped table has: the stem-and-leaf is its own raw data. The honest comparison closes the section: tables forget, shapes remain, and the stem-and-leaf is the one instrument that holds both at once — at a price, since it needs the whole batch printed and dies of crowding beyond a few hundred values.',
    },
    /* -------------------------------------------------------------- */
    /* 10. the honesty notes                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The price of grouping: two honesty notes' },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Caution — the grouped mean is not the mean',
      text: 'Compute the mean of the forty heights from the grouped table and the raw list, and the two disagree. The grouped engine pays every student the class MARK: $\\bar{x} = \\Sigma f m / \\Sigma f = (3 \\times 152 + 6 \\times 157 + 11 \\times 162 + 12 \\times 167 + 6 \\times 172 + 2 \\times 177)/40 = 6570/40 = 164.25$ cm. The raw mean is $6580/40 = 164.5$ cm. The 0.25 cm gap is not an arithmetic slip — it is the price of forgetting WHERE inside each class the values actually sat. Chapter 2, which owns the grouped engines, will meet this gap again; here the lesson is simply: a grouped calculation is an ESTIMATE of the raw one, and the honest table-builder says so.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Caution — the class choice is yours, and it shows',
      text: 'A different width tells a different story. At width 10 the forty heights make three classes with frequencies 9, 23, 8 — one broad hill; at width 2 they make fifteen classes whose ragged ups and downs suggest structure the data do not have. Neither picture lies, exactly; each is a true accounting at its own resolution. The defence is the class-count discipline of this lesson plus the shape-reading rules of Lesson 1.3 — and, in practice, the professional habit of stating the width whenever a histogram is quoted. When a histogram is used to persuade you, ask first: who chose the classes?',
    },
    {
      kind: 'para',
      text: 'Price the loss precisely, because a number teaches more than a warning. From the grouped table alone, the best estimate of the mean is 164.25 cm — off by a quarter of a centimetre, or 0.15% of the raw mean. From the stem-and-leaf, the mean is exact: the values are all there. Between those two instruments sits the whole trade of this lesson — the histogram\u2019s instant shape against the raw list\u2019s exact values — and Exercise 15 pushes the pricing all the way to what the table can never recover, whatever arithmetic you throw at it.',
    },
    /* -------------------------------------------------------------- */
    /* 11. worked illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked illustrations' },
    {
      kind: 'example',
      title: 'Build the full grouped table of the forty heights from the raw list, and cash both check-sums',
      steps: [
        'Sol. Sort the raw list first: the forty heights in rank order begin 150, 151, 154, 156, 157, 157, 158 and end 173, 176, 179 — every class is then a contiguous run of the sorted list.',
        'Choose the classes by the counting discipline: $2^5 = 32 < 40 \\le 64 = 2^6$ and Sturges $1 + 3.3 \\log_{10} 40 = 6.29$ both say about 6, and the width $\\lceil 29/6 \\rceil = 5$ fixes the classes $150$–$154$ up to $175$–$179$, boundaries $149.5$–$154.5$ up to $174.5$–$179.5$, marks $152$ to $177$.',
        'Tally class by class: three heights below $154.5$, six more below $159.5$, eleven more below $164.5$, twelve more below $169.5$, six more below $174.5$, and the last two below $179.5$ — so $f = 3, 6, 11, 12, 6, 2$.',
        'Run the cumulative column: $3, 9, 20, 32, 38, 40$; and the relative column divides each by 40: $7.5\\%, 15\\%, 27.5\\%, 30\\%, 15\\%, 5\\%$.',
        'Hence cash both receipts: $\\Sigma f = 3 + 6 + 11 + 12 + 6 + 2 = 40 = N$, and the relative column totals exactly $100\\%$ — the table is an accounting that audits itself.',
      ],
      answer: 'f = [3, 6, 11, 12, 6, 2]; cf = [3, 9, 20, 32, 38, 40]; relative = [7.5%, 15%, 27.5%, 30%, 15%, 5%]',
    },
    {
      kind: 'example',
      title: 'Read the median and the eightieth percentile off the ogive of the forty heights',
      steps: [
        'Sol. The median needs the 20th value: $N/2 = 40/2 = 20$. Find 20 on the cumulative axis, dashed across to the curve, and drop down.',
        'The cumulative column reaches exactly 20 at the boundary 164.5, so the crossing sits ON the knot $(164.5, 20)$ and the interpolation fraction $(20 - 20)/12 \\times 5$ is zero: the median reads $164.5$ cm.',
        'The eightieth percentile needs $0.80 \\times 40 = 32$ values below: the curve passes through the knot $(169.5, 32)$, so the read is $P_{80} = 169.5$ cm exactly, the fraction $(32 - 32)/6 \\times 5$ vanishing as well.',
        'Both landings fell on knots, which is why no interpolation arithmetic was needed; a read falling INSIDE a class would run the similar-triangles formula $L + (y - cf) \\times h/f$ derived above.',
        'Hence the median is $164.5$ cm and the eightieth percentile is $169.5$ cm: the middle of the sample, and the height below which four-fifths of it sits.',
      ],
      figures: [
        {
          caption: 'Two ogive reads on one curve: the median path dashed in orange from the level 20 across and down to 164.5, and the P80 path dashed in teal from the level 32 across and down to 169.5 — both landings exactly on knots of the curve.',
          svg: stat1BOgiveRead(),
        },
      ],
      answer: 'median = 164.5 cm; P80 = 169.5 cm',
    },
    {
      kind: 'example',
      title: 'A grouped table over the same six classes reads [3, 6, 11, x, 6, 3] and has grouped mean 164.5 cm. Find the missing frequency x',
      steps: [
        'Sol. The grouped mean condition is an equation in the marks: $\\Sigma f m = N \\bar{x}$, and here $40 \\times 164.5 = 6580$.',
        'The known part of the sum: $3 \\times 152 + 6 \\times 157 + 11 \\times 162 + 6 \\times 172 + 3 \\times 177 = 456 + 942 + 1782 + 1032 + 531 = 4743$.',
        'So the missing class contributes $167x = 6580 - 4743 = 1837$, giving $x = 1837/167 = 11$.',
        'Check the completed table $[3, 6, 11, 11, 6, 3]$: its frequencies sum to $40$ and its grouped sum is $4743 + 1837 = 6580$, so the grouped mean is exactly $164.5$ as required.',
        'Hence $x = 11$ — and note the shape of the solve: the check-sum law plus the mean condition pinned ONE unknown exactly.',
      ],
      answer: 'x = 11',
    },
    {
      kind: 'example',
      title: 'Place the values 154, 154.7 and 155.2 in their classes, first by limits, then by boundaries',
      steps: [
        'Sol. By LIMITS, the class $150$–$154$ collects the readings 150 through 154, so the whole-unit value $154$ belongs to $150$–$154$.',
        'By BOUNDARIES that class is $[149.5, 154.5)$: the value $154$ lies inside it, $149.5 \\le 154 < 154.5$ — the two notations agree on whole readings.',
        'The value $154.7$ is not a whole reading, so the limits have nothing to say; boundaries decide, and $154.5 \\le 154.7 < 159.5$ puts it in the class $155$–$159$.',
        'The value $155.2$ lies in $[154.5, 159.5)$ as well: class $155$–$159$ again — and the seam value $154.5$ itself would join them, belonging to the upper class by the half-open convention.',
        'Hence $154 \\to 150$–$154$ while $154.7$ and $155.2 \\to 155$–$159$: the boundary discipline gives every real value exactly one home.',
      ],
      answer: '154 belongs to 150–154; 154.7 and 155.2 belong to 155–159',
    },
    /* -------------------------------------------------------------- */
    /* 12. exam corner                                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Where examinations meet this lesson' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — the most examined graphs in school statistics',
      text: 'Digital SAT: the Problem Solving and Data Analysis domain — roughly 15% of the 44 questions — tests reading distributions in context, and a histogram with a percent question is its stock-in-trade. A-Level Mathematics (Pearson 2017): Statistics Topic 2 is titled, verbatim, Data Presentation and Interpretation. IB Mathematics AI: Topics 4.1–4.2 carry frequency tables and histograms as core SL material. JEE Main: the statistics unit computes on grouped data, and the grouped table built here is the substrate for every mean, variance and mean-deviation question. CUET and CAT data-interpretation sets begin from exactly such tables. In short: no exam in this book\u2019s scope skips this lesson\u2019s content.',
    },
    {
      kind: 'para',
      text: 'A note on labels, since examinations are strict about them. Items in this lesson\u2019s exercise sets that mimic a board\u2019s style are labelled exam-style — they are original questions in the register of the exam, not past-paper reproductions. The reads themselves (find a median from an ogive, complete a missing frequency, state the boundaries of a class) are near-universal question types: practise them until the three-move read — level, across, down — is reflex.',
    },
    /* -------------------------------------------------------------- */
    /* 13. quiz                                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Check yourself before moving on' },
    {
      kind: 'quiz',
      title: 'Frequency distributions and their graphs',
      items: [
        {
          q: 'The heights are recorded to the nearest centimetre. The class whose limits are 150–154 has which class boundaries?',
          options: [
            '150 to 154 — the boundaries are the limits themselves',
            '149.75 to 154.25 — half a unit inside the limits',
            '149.5 to 154.5 — half a unit beyond each limit',
            '150.5 to 154.5 — shifted up by half a unit',
          ],
          answer: 2,
          explain: 'A reading of 154 owns the band of true heights [153.5, 154.5), so the class collecting readings 150 through 154 runs from 149.5 to 154.5 — half a unit beyond each limit. Option A forgets that readings round; B shrinks the band the wrong way; D moves only one end, which would leave a gap between this class and the next.',
        },
        {
          q: 'The class mark of the class 165–169 is:',
          options: [
            '167, the average of the boundaries (164.5 + 169.5)/2',
            '164.5, the lower boundary',
            '169.5, the upper boundary',
            '165, the lower limit',
          ],
          answer: 0,
          explain: 'The class mark is the midpoint of the class: (164.5 + 169.5)/2 = 334/2 = 167, which also equals the average of the limits (165 + 169)/2. The boundaries (options B and C) are the class\u2019s edges, not its centre, and the lower limit (D) is not even the middle of the readings.',
        },
        {
          q: 'In a histogram the bars touch — no gaps. The reason is:',
          options: [
            'it simply looks better that way',
            'the classes are categories, as in a bar chart',
            'equal bar widths force the bars together',
            'the variable is continuous: classes share their boundaries, so no gap and no overlap is possible',
          ],
          answer: 3,
          explain: 'The horizontal axis of a histogram is one unbroken scale, and adjacent classes share a boundary — 154.5 is the right edge of 150–154 and the left edge of 155–159. A gap would claim a band of heights belonging to nobody; an overlap would give some heights two homes. Equal widths (C) are common but not the reason; categories (B) describe the bar chart, where gaps are honest.',
        },
        {
          q: 'An ogive plots:',
          options: [
            'class marks against frequencies',
            'class boundaries against cumulative frequency',
            'frequencies against relative frequencies',
            'class limits against class marks',
          ],
          answer: 1,
          explain: 'The ogive is the cumulative curve: at each class boundary it stands at the running total of frequencies, so it plots boundaries against cumulative frequency, climbing from (149.5, 0) to (179.5, 40) for the heights. Marks against frequencies (A) is the frequency polygon; the other pairings draw nothing anyone reads.',
        },
        {
          q: 'Reading the ogive of the forty heights at the level cf = 20 gives:',
          options: [
            'the third quartile, 168.67 cm',
            'the mode of the heights',
            'the first quartile, 159.95 cm',
            'the median, 164.5 cm',
          ],
          answer: 3,
          explain: 'The level N/2 = 20 is the median\u2019s level: across to the curve and down lands exactly on the knot (164.5, 20), so the median is 164.5 cm. The quartiles ride the levels 10 and 30 (options A and C quote their values but the wrong levels), and the mode is not readable from an ogive at all — the ogive accumulates, it does not locate peaks.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 14. exercises                                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exercises' },
    {
      kind: 'exercises',
      title: 'Frequency distributions and their graphs — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'For the class with limits 165–169 (heights recorded to the nearest centimetre), state the class boundaries, the class mark and the class width.',
              solution: [
                'Sol. The limits are 165 and 169, and the readings are to the nearest centimetre, so the class truly runs from half a unit below the lower limit to half a unit above the upper limit.',
                'The boundaries are therefore $164.5$ cm and $169.5$ cm — the lower is $165 - 0.5$ and the upper is $169 + 0.5$.',
                'The class mark is the mid-boundary: $(164.5 + 169.5)/2 = 334/2 = 167$ cm, which equals the average of the limits $(165 + 169)/2$ as it must.',
                'The class width is the difference of successive lower limits, $170 - 165 = 5$, which equals the upper boundary minus the lower boundary: $169.5 - 164.5 = 5$ cm.',
              ],
              answer: 'boundaries 164.5–169.5 cm; class mark 167 cm; class width 5 cm',
            },
            {
              q: 'In the grouped table of the forty heights, the class 160–164 has boundaries 159.5–164.5 and mark 162. Read the frequency, the cumulative frequency and the relative frequency of this class, and say what the cumulative frequency means.',
              solution: [
                'Sol. The frequency column gives $f = 11$: eleven of the forty heights lie in $[159.5, 164.5)$.',
                'The cumulative column gives $cf = 20$: the running total $3 + 6 + 11 = 20$, meaning twenty of the forty heights lie below $164.5$ cm.',
                'The relative frequency is the share $11/40 = 0.275$, that is $27.5\\%$ of the sample.',
                'Check the receipts: $\\Sigma f = 3 + 6 + 11 + 12 + 6 + 2 = 40$ and the relative column totals $100\\%$.',
              ],
              answer: 'f = 11; cf = 20 (twenty heights below 164.5 cm); relative frequency 27.5%',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Twenty students reported their weekly study hours as: 1, 1, 3, 3, 3, 3, 4, 5, 5, 5, 5, 5, 5, 6, 7, 7, 7, 7, 9, 9 (the values sum to 100). Group them into the classes 1–2, 3–4, 5–6, 7–8, 9–10 and build the full table: boundaries, marks, frequencies, cumulative frequencies and relative frequencies, cashing the check-sum law.',
              solution: [
                'Sol. The classes have width 2 and share the boundaries $0.5, 2.5, 4.5, 6.5, 8.5, 10.5$; the class marks are the mid-boundaries $1.5, 3.5, 5.5, 7.5, 9.5$.',
                'Tally value by value: class 1–2 collects the two 1s, $f_1 = 2$; class 3–4 collects $3, 3, 3, 3, 4$, $f_2 = 5$; class 5–6 collects $5, 5, 5, 5, 5, 5, 6$, $f_3 = 7$; class 7–8 collects the four 7s, $f_4 = 4$; class 9–10 collects the two 9s, $f_5 = 2$.',
                'Cumulative column: $2, 7, 14, 18, 20$. Relative column: $2/20 = 10\\%$, $5/20 = 25\\%$, $7/20 = 35\\%$, $4/20 = 20\\%$, $2/20 = 10\\%$.',
                'Hence the receipts: $\\Sigma f = 2 + 5 + 7 + 4 + 2 = 20 = N$ and the relative column totals exactly $100\\%$ — the table closes.',
              ],
              figures: [
                {
                  caption: 'The mini histogram of the twenty study-hour values: five touching bars over the classes 1–2, 3–4, 5–6, 7–8, 9–10 with frequencies 2, 5, 7, 4, 2 drawn to scale — the tallest bar is the modal class 5–6 at seven students.',
                  svg: stat1BMiniHist(),
                },
              ],
              answer: 'f = [2, 5, 7, 4, 2]; cf = [2, 7, 14, 18, 20]; relative = [10%, 25%, 35%, 20%, 10%]; Σf = 20',
            },
            {
              q: 'A batch of n = 100 measurements spans 36 units. Use both class-count rules to suggest a number of classes, and then a class width.',
              solution: [
                'Sol. Power-of-two rule: take the smallest $k$ with $2^k \\ge 100$; since $2^6 = 64 < 100 \\le 128 = 2^7$, the rule suggests about 7 classes.',
                'Sturges: $k = 1 + 3.3 \\log_{10} 100 = 1 + 3.3 \\times 2 = 7.6$, so 7 to 8 classes.',
                'The two rules agree on 7; the width follows from the range: $\\lceil 36/7 \\rceil = \\lceil 5.14 \\rceil = 6$ units.',
                'Hence about 7 classes of width 6 — and, as ever, the rules are starting points: if a width of 5 matched a syllabus convention better, the table-builder says so and moves on.',
              ],
              answer: 'about 7 classes (power-of-two gives 7, Sturges 7.6 → 7–8); width ceil(36/7) = 6 units',
            },
            {
              q: 'Five statements about bar charts and histograms. For each, say which graph it describes: (a) the bars touch; (b) each bar is a category; (c) the horizontal axis is a true number line; (d) gaps separate the bars; (e) the base of each bar is a class interval.',
              solution: [
                'Sol. Statement (a): touching bars are the histogram\u2019s signature — classes share boundaries on a continuous scale.',
                'Statement (b): a bar per category is the bar chart of Lesson 10.2; a histogram\u2019s bars are intervals, not labels.',
                'Statement (c): the number-line axis belongs to the histogram; the bar chart\u2019s category axis is ordered by choice, not by necessity.',
                'Statement (d): the gaps are the bar chart\u2019s honest way of saying *separate things*; statement (e) — bases as class intervals — is the histogram again.',
                'Hence the split: histogram — (a), (c), (e); bar chart — (b), (d).',
              ],
              answer: 'histogram: (a), (c), (e); bar chart: (b), (d)',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Read the median off the ogive of the forty heights — the knots run (149.5, 0), (154.5, 3), (159.5, 9), (164.5, 20), (169.5, 32), (174.5, 38), (179.5, 40) — showing the interpolation fraction in full.',
              solution: [
                'Sol. The median needs the level $N/2 = 40/2 = 20$: find 20 on the cumulative axis, across to the curve, down to the height axis.',
                'The cumulative column reaches exactly 20 at the boundary 164.5 — the class 160–164 closes there — so the crossing lands ON the knot $(164.5, 20)$ and the class above it (165–169, with $L = 164.5$, $cf = 20$, $f = 12$, $h = 5$) is the median class.',
                'The interpolation fraction is $(20 - 20)/12 \\times 5 = 0$, so the read is $164.5 + 0 = 164.5$ cm — no interpolation needed.',
                'Hence the ogive median is 164.5 cm; it equals the raw median here because the crossing lands exactly on a knot, a coincidence of the data that the next exercise shows is not guaranteed.',
              ],
              figures: [
                {
                  caption: 'The median read alone on the ogive: the level N/2 = 20, dashed across to the curve, then down — the landing 164.5 cm sits exactly on the knot (164.5, 20), so the interpolation fraction (20 − 20)/12 × 5 is zero.',
                  svg: stat1BOgiveMedRead(),
                },
              ],
              answer: '164.5 cm (the fraction (20 − 20)/12 × 5 = 0, so the read lands exactly on the boundary 164.5)',
            },
            {
              q: 'Read the first and third quartiles off the same ogive; give each as an exact fraction and as a value to one decimal place.',
              solution: [
                'Sol. $Q_1$ rides the level $N/4 = 40/4 = 10$: the cumulative column reads 9 at 159.5 and 20 at 164.5, so the 10th value lies in the class 160–164 with $L = 159.5$, $cf = 9$, $f = 11$, $h = 5$.',
                'Interpolate: $Q_1 = 159.5 + \\frac{10 - 9}{11} \\times 5 = 159.5 + \\frac{5}{11} = \\frac{3519}{22} \\approx 159.95$ cm to one decimal place.',
                '$Q_3$ rides the level $3N/4 = 30$: the class 165–169 holds ranks 21 through 32, so $L = 164.5$, $cf = 20$, $f = 12$, $h = 5$.',
                'Interpolate: $Q_3 = 164.5 + \\frac{30 - 20}{12} \\times 5 = 164.5 + \\frac{50}{12} = \\frac{506}{3} \\approx 168.67$ cm to one decimal place.',
                'Hence the middle half of the heights sits between about 159.95 and 168.67 cm — an interquartile range of roughly 8.71 cm by the ogive\u2019s convention.',
              ],
              answer: 'first quartile = 159.5 + 5/11 = 3519/22 ≈ 159.95 cm; third quartile = 164.5 + 50/12 = 506/3 ≈ 168.67 cm',
            },
            {
              q: 'From the ogive of the forty heights, what percent of the sample lies below 159.5 cm, below 169.5 cm and below 174.5 cm?',
              solution: [
                'Sol. Each of the three heights is a knot of the curve, so each read is a direct table lookup — no interpolation.',
                'Below 159.5 cm the curve stands at $cf = 9$: the share is $9/40 = 0.225 = 22.5\\%$.',
                'Below 169.5 cm the curve stands at $cf = 32$: the share is $32/40 = 0.80 = 80\\%$.',
                'Below 174.5 cm the curve stands at $cf = 38$: the share is $38/40 = 0.95 = 95\\%$.',
                'Hence the three reads: 22.5%, 80% and 95% — and read backwards, the middle one says the 80th percentile is exactly 169.5 cm.',
              ],
              answer: '22.5% below 159.5; 80% below 169.5; 95% below 174.5',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style. A grouped distribution over the classes 150–154, 155–159, 160–164, 165–169, 170–174, 175–179 has frequencies $3, 6, 11, x, 6, 3$ and grouped mean 164.5 cm. Find x, and write the completed cumulative column.',
              solution: [
                'Sol. The grouped mean condition is $\\Sigma f m = N \\bar{x}$ with marks $152, 157, 162, 167, 172, 177$: here $40 \\times 164.5 = 6580$.',
                'The known part: $3 \\times 152 + 6 \\times 157 + 11 \\times 162 + 6 \\times 172 + 3 \\times 177 = 456 + 942 + 1782 + 1032 + 531 = 4743$.',
                'So $167x = 6580 - 4743 = 1837$, giving $x = 1837/167 = 11$.',
                'The completed table $[3, 6, 11, 11, 6, 3]$ sums to $40$ — the check-sum law holds — and its grouped sum is $4743 + 1837 = 6580$, confirming the mean exactly.',
                'Hence $x = 11$ and the cumulative column runs $3, 9, 20, 31, 37, 40$.',
              ],
              answer: 'x = 11; the completed cumulative column is 3, 9, 20, 31, 37, 40',
            },
            {
              q: 'Exam-style. A small grouped table has class marks 5, 15, 25 with frequencies 4, 4, 2. Compute the grouped mean, and state the check that must pass first.',
              solution: [
                'Sol. The check first: $\\Sigma f = 4 + 4 + 2 = 10$, which must equal the number of data values $N = 10$ — the check-sum law.',
                'The grouped sum: $\\Sigma f m = 5 \\times 4 + 15 \\times 4 + 25 \\times 2 = 20 + 60 + 50 = 130$.',
                'The grouped mean is $\\Sigma f m / \\Sigma f = 130/10 = 13$.',
                'Hence the grouped mean is 13 — an estimate of the raw mean, exact only if the values inside each class really sit at the marks.',
              ],
              answer: 'the grouped mean is 130/10 = 13 (with Σf = 10 = N passing first)',
            },
            {
              q: 'Exam-style, digital-SAT register. The histogram of the forty heights shows the classes 150–154 through 175–179. How many students are taller than 164.5 cm, and what percent of the class is that?',
              solution: [
                'Sol. The height 164.5 is the upper boundary of the class 160–164; the cumulative frequency there is $cf = 20$.',
                'So the students above 164.5 cm number $40 - 20 = 20$.',
                'As a share: $20/40 = 0.50 = 50\\%$ — exactly half the class.',
                'Hence 20 of the 40 students, 50%, stand taller than 164.5 cm — a one-step read once the boundary (not the limit 164) is identified.',
              ],
              answer: '20 of the 40 students — 50%',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Explain, with the forty heights as witness, why the ogive\u2019s median read CAN differ from the raw median — and why for this particular sample it does not. State both values.',
              solution: [
                'Sol. The raw median is read off the sorted list: the average of the 20th and 21st values, $(164 + 165)/2 = 164.5$ cm — no assumption anywhere.',
                'The ogive read is an interpolation INSIDE a class: it assumes the values in the median class spread evenly, and prices the median at $L + (N/2 - cf) \\times h/f$ — a convention, not a fact about the raw data.',
                'The two conventions can disagree whenever the crossing falls inside a class: had the cumulative total at 164.5 been 19 instead of 20, the ogive would return $164.5 + (20 - 19)/12 \\times 5 = 164.92$ cm while the raw median could still sit at 164.5 — a gap born purely of the even-spread assumption.',
                'For THIS sample the level $N/2 = 20$ lands exactly on the knot $(164.5, 20)$, the interpolation fraction $(20 - 20)/12 \\times 5$ is zero, and the ogive returns 164.5 cm.',
                'Hence both values agree at 164.5 cm here — by the good luck of the crossing, not by necessity — and the honest report states the convention used alongside the number.',
              ],
              answer: 'the ogive interpolates under an even-spread assumption inside the class; the raw median reads the sorted list directly — here both give 164.5 cm because N/2 = 20 lands exactly on the knot (164.5, 20)',
            },
            {
              q: 'Derive the closure rule of the frequency polygon: why are the anchors of the forty-heights polygon the points (147, 0) and (182, 0)?',
              solution: [
                'Sol. Each knot of the polygon sits at (class mark, frequency): the six real knots are $(152, 3)$, $(157, 6)$, $(162, 11)$, $(167, 12)$, $(172, 6)$, $(177, 2)$.',
                'The class that would precede the first has mark $152 - 5 = 147$ (one width to the left), and the class that would follow the last has mark $177 + 5 = 182$.',
                'Neither phantom class exists in the table — no height was recorded below 149.5 or above 179.5 — so their frequencies are taken as zero: the polygon is closed by assuming the neighbouring classes empty.',
                'The anchors therefore sit at $(147, 0)$ and $(182, 0)$: the polygon rests on the axis like the histogram, enclosing a comparable area and a comparable silhouette.',
                'Hence the closure rule: extend one class width outside each end mark, at frequency zero — 147 and 182 for these heights.',
              ],
              answer: 'the anchors are the marks of the assumed-empty neighbouring classes — 152 − 5 = 147 and 177 + 5 = 182 — each at frequency 0',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove the check-sum law for grouped data: if a dataset of N values is tallied into classes that partition the sampled range, then Σf = N.',
              solution: [
                'Sol. Write the classes by their boundaries: $[149.5, 154.5), [154.5, 159.5), \\ldots, [174.5, 179.5)$ — each lower boundary is the previous upper boundary, the two ends excepted.',
                'The classes therefore partition the interval $[149.5, 179.5)$: no gap, because adjacent intervals touch at the shared boundary; no overlap, because the half-open convention $[a, b)$ assigns the shared point to exactly one class.',
                'Every one of the N sampled values lies in exactly one class: a value outside all classes would be untalliable — impossible, since the classes were built to cover the sampled range — and a value on a seam has exactly one home by the convention.',
                'Summing the class frequencies therefore counts every value exactly once: $\\Sigma f = 3 + 6 + 11 + 12 + 6 + 2 = 40 = N$ for the heights.',
                'Hence the check-sum law is a theorem about partitions, not a coincidence of arithmetic — and its failure in practice means exactly one of: a value lost, a value double-counted, or classes that overlap.',
              ],
              answer: 'the boundary classes chain into a partition of [149.5, 179.5), so each of the N values is counted exactly once: Σf = N',
            },
            {
              q: 'The reconstruction problem. What can the grouped table of the forty heights NOT recover, however clever the arithmetic? Price the loss exactly, and name the instrument that repairs it.',
              solution: [
                'Sol. The grouped table records only the COUNT per class: from $f = 3$ in the class $[149.5, 154.5)$ we know three heights lie there — but not which three. The samples $150, 151, 154$ and $150, 152, 153$ share the identical table.',
                'So the exact values are unrecoverable in principle: no manipulation of the f column can separate two raw samples with the same tally. What survives: the counts, the cumulative counts, the relative shares and the SHAPE — every sample with this table draws the same histogram.',
                'Price the loss on the mean: the grouped engine pays each value its class MARK and returns $6570/40 = 164.25$ cm, while the raw mean is $6580/40 = 164.5$ cm — a 0.25 cm error bought by forgetting where inside each class the values sat.',
                'The same forgetting prices every grouped statistic: medians, quartiles and percentiles read from the table are interpolations under an even-spread assumption, as the previous level showed.',
                'The instrument that repairs the loss at small N is the stem-and-leaf: its rows rebuild the sorted list exactly — stem 15 with leaves 0 1 4 6 7 7 8 8 8, stem 16 with twenty-three leaves, stem 17 with 0 1 1 1 2 3 6 9 — forty values, nothing forgotten, at the price of printing the whole batch.',
              ],
              figures: [
                {
                  caption: 'The stem-and-leaf panel of the forty heights: stems 15, 16, 17 with leaf counts 9, 23 and 8 — reading stem then leaf rebuilds the sorted list exactly, which no grouped table can do.',
                  svg: stat1BStemLeaf(),
                },
              ],
              answer: 'the exact values are unrecoverable (only counts, cumulatives and shape survive); the loss is priced at the grouped mean 164.25 against the raw 164.5 — a 0.25 cm error — and the stem-and-leaf repairs it at small N',
            },
          ],
        },
      ],
    },
  ],
}
