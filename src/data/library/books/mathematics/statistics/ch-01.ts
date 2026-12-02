import type { Chapter, Lesson } from '../../../types'

/**
 * Statistics — chapter 1 "Data and Its Shapes" (OPENED + CLOSED COMPLETE by
 * the EXAM-GAP LANE RUN 1, 2026-11-29 — the owner's internet-research
 * directive: every world exam's data-analysis ground, authored; the whole
 * chapter as a three-seat swarm, one lesson per seat).
 *
 * The three seats: 1.1 'Populations, Samples and Data Types' (stat101 —
 * the first seat staged 20% at the gateway wall, the S2 salvage seat landed
 * it whole: 80/80, 11,402 words, 4 body + 4 solution figures); 1.2
 * 'Frequency Distributions and Their Graphs' (stat102 — 111/111, 9,832
 * words, 5 body + 4 solution figures, the histogram/ogive drawn from
 * computed pinned coordinates); 1.3 'Reading Shape before Numbers'
 * (stat103 — 111/111 staged whole at the wall, 4 body + 3+ solution
 * figures, the shape datasets priced exactly).
 *
 * THE PIN REGISTER: docs/research/stat-ch01-wip/pin_check_stat101.py
 * (84/84 GREEN) — the 40-height sample (sum 6580, mean 164.5, median
 * 164.5, mode 164, range 29), the grouped table f [3,6,11,12,6,2] cum
 * [3,9,20,32,38,40], the ogive knots and reads, the shape datasets.
 * Engine law held: verify-first, all three engines green before prose.
 * The assembler keeps the c11/f11 palette + each seat's prefixed helpers;
 * the shipped lesson objects are byte-pass-through from the parts.
 */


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
  red: '#dc2626', // refusal / negative verdict
  green: '#16a34a', // structure strokes, verdicts that hold
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* stat1A SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const r11 = (v: number): number => Math.round(v * 10) / 10

const stat1ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c11.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r11(x)}" y="${r11(y)}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat1ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c11.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r11(x1)}" y1="${r11(y1)}" x2="${r11(x2)}" y2="${r11(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat1ADot = (x: number, y: number, color = c11.ink, r = 3.4): string =>
  `<circle cx="${r11(x)}" cy="${r11(y)}" r="${r}" fill="${color}"/>`

const stat1ARing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r11(x)}" cy="${r11(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const stat1AEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r11(cx)}" cy="${r11(cy)}" rx="${r11(rx)}" ry="${r11(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const stat1ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat1ABlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r11(x)}" y="${r11(y)}" width="${r11(w)}" height="${r11(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat1AHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r11(x)},${r11(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat1AArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c11.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat1ALine(x1, y1, x2, y2, color, w, dash) + stat1AHead(x2, y2, a, color, 8.5)
}

const stat1ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* deterministic scatter (Lehmer RNG — same dots on every render) */
const stat1ALcg = (seed: number): (() => number) => {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 48271) % 2147483647
    return s / 2147483647
  }
}

const stat1AField = (o: {
  cx: number; cy: number; rx: number; ry: number
  n: number; color: string; r: number; seed: number
  cluster?: { cx: number; cy: number; rad: number }
  exclude?: Array<{ l: number; r: number; t: number; b: number }>
  avoid?: Array<{ cx: number; cy: number; rad: number }>
}): string => {
  const rnd = stat1ALcg(o.seed)
  const parts: string[] = []
  let placed = 0
  let guard = 0
  while (placed < o.n && guard < o.n * 600) {
    guard++
    const a = rnd() * 2 * Math.PI
    const d = Math.sqrt(rnd())
    let x: number
    let y: number
    if (o.cluster) {
      const ca = rnd() * 2 * Math.PI
      const cd = Math.sqrt(rnd()) * o.cluster.rad
      x = o.cluster.cx + cd * Math.cos(ca)
      y = o.cluster.cy + cd * Math.sin(ca)
    } else {
      x = o.cx + d * o.rx * Math.cos(a)
      y = o.cy + d * o.ry * Math.sin(a)
    }
    const ex = (x - o.cx) / o.rx
    const ey = (y - o.cy) / o.ry
    if (ex * ex + ey * ey > 0.9) continue
    if (o.exclude?.some((b) => x > b.l && x < b.r && y > b.t && y < b.b)) continue
    if (o.avoid?.some((c) => Math.hypot(x - c.cx, y - c.cy) < c.rad)) continue
    parts.push(stat1ADot(x, y, o.color, o.r))
    placed++
  }
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* F1 — the population ellipse and the sampled 40                      */
/* ------------------------------------------------------------------ */
const stat1AF1 = (o: { aria: string }): string => {
  const W = 760, H = 470
  const parts: string[] = []
  parts.push(stat1ATxt(380, 30, 'the population and the sample — one school, 800 students, 40 measured', 13, c11.ink, 'middle', '700'))
  parts.push(stat1AEllipse(200, 230, 145, 135, c11.panel, c11.green))
  parts.push(stat1AField({ cx: 200, cy: 230, rx: 145, ry: 135, n: 60, color: c11.faint, r: 3.2, seed: 11, exclude: [{ l: 125, r: 275, t: 205, b: 258 }] }))
  parts.push(stat1ATxt(200, 224, 'all 800 students', 12.5, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(200, 248, '(the population)', 12, c11.tealInk))
  parts.push(stat1AArrow(333, 175, 462, 175, c11.amber, 2.6))
  parts.push(stat1ATxt(400, 150, 'n = 40 sampled', 12.5, c11.amber, 'middle', '700'))
  for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) parts.push(stat1ARing(470 + 24 * i, 190 + 24 * j, 4.6, c11.orange, c11.amber, 1.8))
  parts.push(stat1ATxt(554, 324, 'the sample: n = 40 heights (cm)', 12.5, c11.tealInk))
  parts.push(stat1ARing(98, 396, 4.5, c11.paper, c11.faint, 2))
  parts.push(stat1ATxt(130, 400, 'faint dots: 60 drawn dots stand for all 800 students', 12, c11.ink, 'start'))
  parts.push(stat1ARing(98, 418, 4.8, c11.paper, c11.amber, 2.2))
  parts.push(stat1ATxt(130, 422, 'amber-ringed dots: the 40 sampled students, one dot each', 12, c11.ink, 'start'))
  parts.push(stat1ATxt(130, 444, 'sample fraction: 40 of 800 = 5% = 0.05', 12, c11.tealInk, 'start'))
  return stat1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the data-type tree                                             */
/* ------------------------------------------------------------------ */
const stat1AF2 = (o: { aria: string }): string => {
  const W = 925, H = 560
  const parts: string[] = []
  parts.push(stat1ATxt(462, 30, 'the data-type tree: every variable lands on one of four leaves', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ARect(270, 56, 220, 80, c11.panel, c11.green))
  parts.push(stat1ATxt(380, 90, 'DATA', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(380, 112, 'one variable, one type', 12, c11.tealInk))
  parts.push(stat1ARect(90, 185, 280, 80, c11.panel, c11.green))
  parts.push(stat1ATxt(230, 219, 'Categorical (qualitative)', 12.5, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(230, 241, 'the values are names or ranks', 12, c11.tealInk))
  parts.push(stat1ARect(555, 185, 280, 80, c11.panel, c11.green))
  parts.push(stat1ATxt(695, 219, 'Quantitative (numerical)', 12.5, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(695, 241, 'the values carry amounts', 12, c11.tealInk))
  parts.push(stat1ALine(450, 136, 230, 185, c11.amber, 2.4))
  parts.push(stat1ALine(450, 136, 695, 185, c11.amber, 2.4))
  parts.push(stat1ALine(230, 265, 230, 300, c11.amber, 2.4))
  parts.push(stat1ALine(695, 265, 695, 300, c11.amber, 2.4))
  parts.push(stat1ALine(125, 300, 350, 300, c11.amber, 2.4))
  parts.push(stat1ALine(575, 300, 800, 300, c11.amber, 2.4))
  parts.push(stat1ALine(125, 300, 125, 350, c11.amber, 2.4))
  parts.push(stat1ALine(350, 300, 350, 350, c11.amber, 2.4))
  parts.push(stat1ALine(575, 300, 575, 350, c11.amber, 2.4))
  parts.push(stat1ALine(800, 300, 800, 350, c11.amber, 2.4))
  parts.push(stat1ARect(20, 350, 210, 130, c11.panel2, c11.amber))
  parts.push(stat1ATxt(125, 384, 'Nominal', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(125, 406, 'categories, no order', 12, c11.ink))
  parts.push(stat1ATxt(125, 428, 'travel mode', 12, c11.mid))
  parts.push(stat1ATxt(125, 450, 'blood group', 12, c11.mid))
  parts.push(stat1ARect(245, 350, 210, 130, c11.panel2, c11.amber))
  parts.push(stat1ATxt(350, 384, 'Ordinal', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(350, 406, 'categories, ranked', 12, c11.ink))
  parts.push(stat1ATxt(350, 428, 'letter grades', 12, c11.mid))
  parts.push(stat1ATxt(350, 450, 'satisfaction scale', 12, c11.mid))
  parts.push(stat1ARect(470, 350, 210, 130, c11.panel2, c11.amber))
  parts.push(stat1ATxt(575, 384, 'Discrete', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(575, 406, 'counted in steps', 12, c11.ink))
  parts.push(stat1ATxt(575, 428, 'shoe size', 12, c11.mid))
  parts.push(stat1ATxt(575, 450, 'number of siblings', 12, c11.mid))
  parts.push(stat1ARect(695, 350, 210, 130, c11.panel2, c11.amber))
  parts.push(stat1ATxt(800, 384, 'Continuous', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(800, 406, 'measured on a scale', 12, c11.ink))
  parts.push(stat1ATxt(800, 428, 'height', 12, c11.mid))
  parts.push(stat1ATxt(800, 450, 'time and mass', 12, c11.mid))
  parts.push(stat1ATxt(462, 530, 'the type decides the picture and the centre — the next section reads this tree as a table', 12.5, c11.tealInk))
  return stat1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the bias panel: the honest hat vs the library corner           */
/* ------------------------------------------------------------------ */
const stat1AF3 = (o: { aria: string }): string => {
  const W = 760, H = 450
  const parts: string[] = []
  parts.push(stat1ATxt(380, 30, 'two ways to draw 40: the honest hat against the Monday-morning corner', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ARect(30, 60, 340, 310, c11.panel, c11.green))
  parts.push(stat1ATxt(200, 94, 'THE HONEST HAT', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(200, 116, 'every name had an equal chance', 12, c11.tealInk))
  parts.push(stat1AEllipse(200, 225, 120, 75, c11.paper, c11.teal))
  parts.push(stat1AField({ cx: 200, cy: 225, rx: 120, ry: 75, n: 40, color: c11.orange, r: 3.4, seed: 31 }))
  parts.push(stat1ATxt(200, 345, 'representative', 13, c11.green, 'middle', '700'))
  parts.push(stat1ARect(390, 60, 340, 310, c11.panel2, c11.amber))
  parts.push(stat1ATxt(560, 94, 'THE MONDAY-MORNING CORNER', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(560, 116, 'only whoever the corner catches', 12, c11.tealInk))
  parts.push(stat1AEllipse(560, 225, 120, 75, c11.paper, c11.teal))
  parts.push(stat1AField({ cx: 560, cy: 225, rx: 120, ry: 75, n: 40, color: c11.orange, r: 3.4, seed: 47, cluster: { cx: 505, cy: 180, rad: 30 } }))
  parts.push(stat1AField({ cx: 560, cy: 225, rx: 120, ry: 75, n: 24, color: c11.faint, r: 3.4, seed: 59, avoid: [{ cx: 505, cy: 180, rad: 42 }] }))
  parts.push(stat1ATxt(560, 345, 'convenience-biased', 13, c11.red, 'middle', '700'))
  parts.push(stat1ATxt(380, 404, 'orange dots: 1 of the 40 sampled students in each panel — same size, same fraction', 12, c11.tealInk))
  parts.push(stat1ATxt(380, 426, 'the hat samples the whole school; the corner samples only itself', 12, c11.tealInk))
  return stat1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the parameter/statistic flow                                   */
/* ------------------------------------------------------------------ */
const stat1AF4 = (o: { aria: string }): string => {
  const W = 760, H = 350
  const parts: string[] = []
  parts.push(stat1ATxt(380, 30, 'the parameter, the statistic, and the arrow between them', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ARect(30, 70, 280, 190, c11.panel, c11.green))
  parts.push(stat1ATxt(170, 104, 'THE POPULATION', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(170, 126, 'all N = 800 students', 12.5, c11.ink))
  parts.push(stat1ATxt(170, 148, 'the true mean height μ', 12.5, c11.ink))
  parts.push(stat1ATxt(170, 170, 'μ = ? — fixed but unknown', 12.5, c11.ink))
  parts.push(stat1ARect(450, 70, 280, 190, c11.panel2, c11.amber))
  parts.push(stat1ATxt(590, 104, 'THE SAMPLE', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(590, 126, 'the n = 40 drawn', 12.5, c11.ink))
  parts.push(stat1ATxt(590, 148, 'the sample mean x̄ = 164.5 cm', 12.5, c11.ink))
  parts.push(stat1ATxt(590, 170, 'computed — it varies', 12.5, c11.ink))
  parts.push(stat1AArrow(312, 160, 448, 160, c11.orange, 3))
  parts.push(stat1ATxt(380, 132, 'draw 40', 12.5, c11.orange, 'middle', '700'))
  parts.push(stat1ALine(170, 260, 170, 285, c11.amber, 2.2, '6 5'))
  parts.push(stat1ALine(590, 260, 590, 285, c11.amber, 2.2, '6 5'))
  parts.push(stat1AArrow(590, 285, 170, 285, c11.amber, 2.2, '6 5'))
  parts.push(stat1ATxt(380, 320, 'the statistic estimates the parameter', 12, c11.tealInk))
  return stat1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the 500-household village frame               */
/* ------------------------------------------------------------------ */
const stat1AS1 = (o: { aria: string }): string => {
  const W = 760, H = 345
  const parts: string[] = []
  parts.push(stat1ATxt(380, 30, 'a new frame: the village of 500 households, 25 visited', 13, c11.ink, 'middle', '700'))
  parts.push(stat1AEllipse(170, 195, 120, 105, c11.panel, c11.green))
  parts.push(stat1AField({ cx: 170, cy: 195, rx: 120, ry: 105, n: 30, color: c11.faint, r: 3.2, seed: 71, exclude: [{ l: 125, r: 215, t: 170, b: 220 }] }))
  parts.push(stat1ATxt(170, 188, 'all 500', 12.5, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(170, 210, 'households', 12, c11.tealInk))
  parts.push(stat1AArrow(295, 175, 415, 175, c11.amber, 2.4))
  parts.push(stat1ATxt(370, 142, 'n = 25 sampled', 12.5, c11.amber, 'middle', '700'))
  for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) parts.push(stat1ADot(470 + 24 * i, 155 + 24 * j, c11.orange, 4.4))
  parts.push(stat1ATxt(518, 290, 'the sample: 25 households', 12.5, c11.tealInk))
  parts.push(stat1ATxt(380, 333, 'sample fraction: 25 of 500 = 5% = 0.05 — the same fraction as the school frame', 12, c11.tealInk))
  return stat1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the tree fragment for six variables           */
/* ------------------------------------------------------------------ */
const stat1AS2 = (o: { aria: string }): string => {
  const W = 780, H = 365
  const parts: string[] = []
  parts.push(stat1ATxt(390, 30, 'the tree fragment: where the six variables land', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ARect(70, 70, 240, 60, c11.panel, c11.green))
  parts.push(stat1ATxt(190, 104, 'Categorical', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ARect(450, 70, 240, 60, c11.panel, c11.green))
  parts.push(stat1ATxt(570, 104, 'Quantitative', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ALine(190, 130, 190, 200, c11.amber, 2.4))
  parts.push(stat1ALine(570, 130, 570, 165, c11.amber, 2.4))
  parts.push(stat1ALine(455, 165, 665, 165, c11.amber, 2.4))
  parts.push(stat1ALine(455, 165, 455, 200, c11.amber, 2.4))
  parts.push(stat1ALine(665, 165, 665, 200, c11.amber, 2.4))
  parts.push(stat1ARect(30, 200, 320, 104, c11.panel2, c11.amber))
  parts.push(stat1ATxt(190, 234, 'Nominal — names, no order', 12.5, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(190, 256, 'favourite subject', 12, c11.mid))
  parts.push(stat1ATxt(190, 278, 'blood group', 12, c11.mid))
  parts.push(stat1ARect(360, 200, 190, 104, c11.panel2, c11.amber))
  parts.push(stat1ATxt(455, 234, 'Discrete — steps', 12.5, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(455, 256, 'family members', 12, c11.mid))
  parts.push(stat1ATxt(455, 278, 'shoe size', 12, c11.mid))
  parts.push(stat1ARect(570, 200, 190, 104, c11.panel2, c11.amber))
  parts.push(stat1ATxt(665, 234, 'Continuous — scale', 12.5, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(665, 256, 'distance (km)', 12, c11.mid))
  parts.push(stat1ATxt(665, 278, 'homework minutes', 12, c11.mid))
  parts.push(stat1ATxt(390, 338, 'two nominal, two discrete, two continuous — the type is read off the values, never off the units', 12.5, c11.tealInk))
  return stat1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the Digest-style undercoverage panel          */
/* ------------------------------------------------------------------ */
const stat1AS3 = (o: { aria: string }): string => {
  const W = 700, H = 330
  const parts: string[] = []
  parts.push(stat1ATxt(350, 30, 'the Digest-style frame: the sample never left the listed corner', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ARect(30, 60, 640, 240, c11.panel, c11.amber))
  parts.push(stat1ATxt(350, 94, 'THE FRAME', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(350, 116, 'registered car owners and telephone subscribers only', 12, c11.tealInk))
  parts.push(stat1AEllipse(350, 190, 250, 45, c11.paper, c11.teal))
  parts.push(stat1AField({ cx: 350, cy: 190, rx: 250, ry: 45, n: 40, color: c11.orange, r: 3.4, seed: 83, cluster: { cx: 255, cy: 175, rad: 22 } }))
  parts.push(stat1AField({ cx: 350, cy: 190, rx: 250, ry: 45, n: 20, color: c11.faint, r: 3.4, seed: 97, avoid: [{ cx: 255, cy: 175, rad: 42 }] }))
  parts.push(stat1ATxt(350, 272, 'undercoverage — whole districts absent', 12.5, c11.red, 'middle', '700'))
  return stat1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S4 — solution figure: the sample-fraction strip                     */
/* ------------------------------------------------------------------ */
const stat1AS4 = (o: { aria: string }): string => {
  const W = 700, H = 240
  const parts: string[] = []
  parts.push(stat1ATxt(350, 30, 'the sample fraction as a strip: 40 of 800 = 5%', 13, c11.ink, 'middle', '700'))
  parts.push(stat1ATxt(30, 64, 'one block = 40 students', 12, c11.ink, 'start'))
  for (let k = 0; k < 20; k++) parts.push(stat1ABlock(30 + 32 * k, 90, 32, 40, k === 0 ? c11.orange : c11.panel, c11.green, 2))
  parts.push(stat1ATxt(30, 163, 'the sample: 1 block of 20 = 5%', 12, c11.orange, 'start', '700'))
  parts.push(stat1ATxt(670, 163, 'a 240-student sample: 6 blocks = 30%', 12, c11.tealInk, 'end'))
  parts.push(stat1ATxt(350, 210, 'the fraction counts size — 6 of 20 blocks is 30%, and still says nothing about fairness', 12, c11.tealInk))
  return stat1ASvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* LESSON 1.1 — Populations, Samples and Data Types                    */
/* ================================================================== */


/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */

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


/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* stat1C SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const r11c = (v: number): number => Math.round(v * 100) / 100

const stat1CTxt = (
  x: number, y: number, s: string,
  size = 13, color = c11.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r11c(x)}" y="${r11c(y)}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c11.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${r11c(x1)}" y1="${r11c(y1)}" x2="${r11c(x2)}" y2="${r11c(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat1CDot = (x: number, y: number, color = c11.ink, r = 5, rim = 0): string =>
  `<circle cx="${r11c(x)}" cy="${r11c(y)}" r="${r}" fill="${color}"${rim ? ` stroke="${c11.white}" stroke-width="${rim}"` : ''}/>`

const stat1CRing = (x: number, y: number, r: number, color = c11.orange, w = 3): string =>
  `<circle cx="${r11c(x)}" cy="${r11c(y)}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"/>`

const stat1CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r11c(x)}" y="${r11c(y)}" width="${r11c(w)}" height="${r11c(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat1CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r11c(x)},${r11c(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat1CArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c11.amber, w = 2.4,
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat1CLine(x1, y1, x2, y2, color, w) + stat1CHead(x2, y2, a, color, 8.5)
}

const stat1CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** filled shape polygon drawn from an EXPLICIT computed knot list [t, height] */
const stat1CShape = (
  ox: number, base: number, w: number,
  prof: Array<[number, number]>, fill: string, stroke: string,
): string => {
  const pts = prof.map(([t, h]) => `${r11c(ox + t * w)},${r11c(base - h)}`).join(' ')
  return `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
}

/** stacked dot strip: repeats stack upward from the axis at pitch px */
const stat1CStack = (
  values: number[], axisY: number, color = c11.mid, r = 5, pitch = 11,
): string => {
  const counts = new Map<number, number>()
  const order: number[] = []
  for (const v of values) {
    if (!counts.has(v)) order.push(v)
    counts.set(v, (counts.get(v) ?? 0) + 1)
  }
  const parts: string[] = []
  for (const v of order) {
    const c = counts.get(v)!
    for (let k = 0; k < c; k++) parts.push(stat1CDot(v, axisY - k * pitch, color, r))
  }
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* the pinned shape profiles (F1's computed knot lists — never freehand) */
/* ------------------------------------------------------------------ */
const PROF_SYMM: Array<[number, number]> = [[0, 0], [0.1, 14], [0.2, 34], [0.3, 56], [0.4, 76], [0.5, 88], [0.6, 76], [0.7, 56], [0.8, 34], [0.9, 14], [1, 0]]
const PROF_RIGHT: Array<[number, number]> = [[0, 0], [1 / 14, 34], [2 / 14, 61], [3 / 14, 79], [4 / 14, 88], [5 / 14, 90], [6 / 14, 81], [7 / 14, 68], [8 / 14, 54], [9 / 14, 41], [10 / 14, 30], [11 / 14, 21], [12 / 14, 13], [13 / 14, 7], [1, 0]]
const PROF_LEFT: Array<[number, number]> = PROF_RIGHT.map((p) => [1 - p[0], p[1]] as [number, number]).reverse()
const PROF_BIMODAL: Array<[number, number]> = [[0, 0], [1 / 12, 18], [2 / 12, 44], [3 / 12, 64], [4 / 12, 72], [5 / 12, 52], [0.5, 28], [7 / 12, 52], [8 / 12, 72], [9 / 12, 64], [10 / 12, 44], [11 / 12, 18], [1, 0]]
const PROF_UNIFORM: Array<[number, number]> = [[0, 0], [0, 56], [1, 56], [1, 0]]

/* ------------------------------------------------------------------ */
/* F1 — the five-panel shape gallery (shared mini-axes, pinned knots)   */
/* ------------------------------------------------------------------ */
const stat1CGallery = (aria: string): string => {
  const W = 660, H = 196
  const base = 168
  const origins = [12, 141, 270, 399, 528]
  const pw = 120
  const names = ['symmetric', 'right skew', 'left skew', 'bimodal', 'uniform']
  const profs = [PROF_SYMM, PROF_RIGHT, PROF_LEFT, PROF_BIMODAL, PROF_UNIFORM]
  const parts: string[] = []
  parts.push(stat1CTxt(330, 22, 'the five shapes of a distribution — read the tail before any number', 13, c11.ink, 'middle', '700'))
  for (let i = 0; i < 5; i++) {
    const ox = origins[i]!
    const fill = i === 1 || i === 2 ? c11.panel2 : c11.panel
    const stroke = i === 1 || i === 2 ? c11.orange : c11.green
    parts.push(stat1CShape(ox, base, pw, profs[i]!, fill, stroke))
    parts.push(stat1CLine(ox, base, ox + pw, base, c11.teal, 2))
    parts.push(stat1CTxt(ox + pw / 2, 52, names[i]!, 12.5, c11.ink, 'middle', '700'))
  }
  return stat1CSvg(W, H, aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the mean–median position trio (three axis panels)              */
/* ------------------------------------------------------------------ */
const stat1CTrio = (aria: string): string => {
  const W = 660, H = 452
  const parts: string[] = []
  const axis = (y: number): string => stat1CLine(90, y, 570, y, c11.teal, 2)
  // panel 1 — SYMM: both centres at 55 (scale 40..70, 16 px/unit)
  {
    const py = 40, ay = py + 78
    parts.push(stat1CTxt(330, py, 'symmetric — SYMM: the mean and the median coincide at 55', 12.5, c11.ink, 'middle', '700'))
    parts.push(axis(ay))
    const x = 90 + (55 - 40) * 16
    parts.push(stat1CDot(x, ay, c11.teal, 6, 1.5))
    parts.push(stat1CRing(x, ay, 10.5, c11.orange, 3))
    parts.push(stat1CTxt(x, ay + 40, 'mean = median = 55', 11.5, c11.ink))
  }
  // panel 2 — INCOME: median 32.5, mean 114.85 (scale 0..900)
  {
    const py = 176, ay = py + 78
    parts.push(stat1CTxt(330, py, 'right skew — INCOME: the mean 114.85 sits right of the median 32.5', 12.5, c11.ink, 'middle', '700'))
    parts.push(axis(ay))
    const xm = 90 + (32.5 / 900) * 480
    const xmean = 90 + (114.85 / 900) * 480
    parts.push(stat1CDot(xm, ay, c11.teal, 6, 1.5))
    parts.push(stat1CDot(xmean, ay, c11.orange, 6, 1.5))
    parts.push(stat1CArrow(xm + 6, ay - 16, xmean - 7, ay - 16))
    parts.push(stat1CTxt(330, ay - 46, 'the tail drags the mean right', 12, c11.tealInk))
    parts.push(stat1CTxt(xm, ay + 40, '32.5', 11.5, c11.teal, 'middle', '700'))
    parts.push(stat1CTxt(xmean, ay + 40, '114.85', 11.5, c11.orange, 'middle', '700'))
  }
  // panel 3 — LEFTSKEW: median 7, mean 6.4 (scale 0..10, 48 px/unit)
  {
    const py = 312, ay = py + 78
    parts.push(stat1CTxt(330, py, 'left skew — LEFTSKEW: the mean 6.4 sits left of the median 7', 12.5, c11.ink, 'middle', '700'))
    parts.push(axis(ay))
    const xmean = 90 + 6.4 * 48
    const xm = 90 + 7 * 48
    parts.push(stat1CDot(xm, ay, c11.teal, 6, 1.5))
    parts.push(stat1CDot(xmean, ay, c11.orange, 6, 1.5))
    parts.push(stat1CArrow(xm - 7, ay - 16, xmean + 7, ay - 16))
    parts.push(stat1CTxt(330, ay - 46, 'the low tail drags the mean left', 12, c11.tealInk))
    parts.push(stat1CTxt(xm, ay + 40, '7', 11.5, c11.teal, 'middle', '700'))
    parts.push(stat1CTxt(xmean, ay + 40, '6.4', 11.5, c11.orange, 'middle', '700'))
  }
  return stat1CSvg(W, H, aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the outlier before/after dot strips (BASE, then WITH 100)      */
/* ------------------------------------------------------------------ */
const xW = (v: number): number => 90 + (v - 6) * (470 / 34) // WITH strip: 6..40 over x 90..560

const stat1COutlier = (aria: string): string => {
  const W = 660, H = 396
  const parts: string[] = []
  parts.push(stat1CTxt(330, 22, 'one outlier, two centres: the mean moves, the median does not', 13, c11.ink, 'middle', '700'))
  // strip 1 — BASE, scale 6..14 at 60 px/unit
  parts.push(stat1CTxt(330, 64, 'BASE — nine values, no outlier: mean = median = 10', 12.5, c11.ink, 'middle', '700'))
  {
    const ay = 142
    parts.push(stat1CLine(90, ay, 570, ay, c11.teal, 2))
    const xs = [8, 9, 9, 10, 10, 10, 11, 11, 12].map((v) => 90 + (v - 6) * 60)
    parts.push(stat1CStack(xs, ay, c11.mid, 5, 11))
    parts.push(stat1CDot(330, ay + 16, c11.teal, 6, 1.5))
    parts.push(stat1CRing(330, ay + 16, 10.5, c11.orange, 3))
    parts.push(stat1CTxt(330, ay + 44, 'mean = median = 10', 11.5, c11.ink))
  }
  // strip 2 — WITH the outlier 100, broken axis
  parts.push(stat1CTxt(330, 246, 'WITH the outlier 100 — ten values: the median stays, the mean climbs', 12.5, c11.ink, 'middle', '700'))
  {
    const ay = 324
    parts.push(stat1CLine(90, ay, 560, ay, c11.teal, 2))
    parts.push(stat1CLine(568, ay - 8, 576, ay + 8, c11.red, 2))
    parts.push(stat1CLine(578, ay - 8, 586, ay + 8, c11.red, 2))
    parts.push(stat1CLine(592, ay, 648, ay, c11.teal, 2))
    const xs = [8, 9, 9, 10, 10, 10, 11, 11, 12].map(xW)
    parts.push(stat1CStack(xs, ay, c11.mid, 5, 11))
    parts.push(stat1CDot(618, ay, c11.red, 5.5, 1.5))
    const xm = xW(10), xmean = xW(19)
    parts.push(stat1CDot(xm, ay + 16, c11.teal, 6, 1.5))
    parts.push(stat1CDot(xmean, ay + 16, c11.orange, 6, 1.5))
    parts.push(stat1CArrow(xW(12) + 8, ay - 16, xmean - 8, ay - 16))
    parts.push(stat1CTxt(221, ay - 46, 'the mean slides from 10 to 19', 12, c11.tealInk))
    parts.push(stat1CTxt(xm, ay + 48, 'median = 10 (unmoved)', 11.5, c11.teal, 'middle', '700'))
    parts.push(stat1CTxt(xmean, ay + 48, 'mean = 19', 11.5, c11.orange, 'middle', '700'))
    parts.push(stat1CTxt(650, ay - 34, 'the outlier: 100', 11.5, c11.red, 'end', '700'))
  }
  return stat1CSvg(W, H, aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the A vs B twin dot strips (one shared scale, twin 50-marks)   */
/* ------------------------------------------------------------------ */
const xAB = (v: number): number => 90 + (v - 10) * 6 // scale 10..90 at 6 px/unit

const stat1CTwins = (aria: string): string => {
  const W = 660, H = 340
  const parts: string[] = []
  parts.push(stat1CTxt(330, 22, 'same centres, different shapes: street A vs street B', 13, c11.ink, 'middle', '700'))
  // strip A — symmetric
  parts.push(stat1CTxt(330, 56, 'A — symmetric: one hump across the centre (50 twice)', 12.5, c11.ink, 'middle', '700'))
  {
    const ay = 126
    parts.push(stat1CLine(90, ay, 570, ay, c11.teal, 2))
    parts.push(stat1CLine(330, ay - 34, 330, ay - 6, c11.teal, 2, '5 4'))
    parts.push(stat1CStack([30, 35, 40, 45, 50, 50, 55, 60, 65, 70].map(xAB), ay, c11.mid, 5, 11))
    for (const v of [20, 30, 50, 70, 80]) parts.push(stat1CTxt(xAB(v), ay + 38, String(v), 11.5, c11.ink))
  }
  // strip B — bimodal
  parts.push(stat1CTxt(330, 210, 'B — bimodal: two clusters, an empty valley across 50', 12.5, c11.ink, 'middle', '700'))
  {
    const ay = 280
    parts.push(stat1CLine(90, ay, 570, ay, c11.teal, 2))
    parts.push(stat1CLine(330, ay - 34, 330, ay - 6, c11.teal, 2, '5 4'))
    parts.push(stat1CStack([20, 25, 30, 30, 35, 65, 70, 70, 75, 80].map(xAB), ay, c11.mid, 5, 11))
    for (const v of [20, 35, 50, 65, 80]) parts.push(stat1CTxt(xAB(v), ay + 38, String(v), 11.5, c11.ink))
  }
  return stat1CSvg(W, H, aria, parts)
}

/* ------------------------------------------------------------------ */
/* F5 — the 40 heights histogram read (f = 3, 6, 11, 12, 6, 2)        */
/* ------------------------------------------------------------------ */
const stat1CHist = (aria: string): string => {
  const W = 660, H = 264
  const f = [3, 6, 11, 12, 6, 2]
  const cls = ['150–154', '155–159', '160–164', '165–169', '170–174', '175–179']
  const axisY = 188
  const parts: string[] = []
  parts.push(stat1CTxt(330, 22, 'the 40 heights: the shape-first read', 13, c11.ink, 'middle', '700'))
  for (let i = 0; i < 6; i++) {
    const x = 90 + i * 80
    const h = f[i]! * 9.5
    const top = axisY - h
    const peak = i === 3
    parts.push(stat1CRect(x, top, 80, h, peak ? c11.panel2 : c11.panel, peak ? c11.orange : c11.green, peak ? 2.5 : 2))
    parts.push(stat1CTxt(x + 40, top - 26, String(f[i]!), 11.5, c11.mid, 'middle', '700'))
    parts.push(stat1CTxt(x + 40, axisY + 38, cls[i]!, 11.5, c11.ink))
  }
  parts.push(stat1CLine(90, axisY, 570, axisY, c11.teal, 2))
  parts.push(stat1CTxt(330, 256, 'one dominant peak (f = 12 of 40), tails falling evenly either side', 12, c11.tealInk))
  return stat1CSvg(W, H, aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the INCOME strip (Ex3)                        */
/* ------------------------------------------------------------------ */
const stat1CIncome = (aria: string): string => {
  const W = 660, H = 296
  const ay = 210
  const parts: string[] = []
  parts.push(stat1CTxt(330, 22, 'the 20 monthly incomes (thousand INR): the crowd, the tail, the two centres', 13, c11.ink, 'middle', '700'))
  parts.push(stat1CLine(90, ay, 570, ay, c11.teal, 2))
  const dots = [12, 14, 15, 16, 18, 20, 22, 25, 28, 30, 35, 42, 50, 65, 85, 110].map((v) => 90 + v * 4)
  for (const x of dots) parts.push(stat1CDot(x, ay, c11.mid, 3.5))
  parts.push(stat1CDot(220, ay, c11.teal, 6, 1.5))
  parts.push(stat1CDot(90 + 114.85 * 4, ay, c11.orange, 6, 1.5))
  parts.push(stat1CArrow(228, ay - 16, 90 + 114.85 * 4 - 8, ay - 16))
  parts.push(stat1CTxt(384, ay - 46, 'the tail drags the mean to 114.85', 12, c11.tealInk))
  parts.push(stat1CTxt(220, ay + 40, 'median = 32.5', 11.5, c11.teal, 'middle', '700'))
  parts.push(stat1CTxt(90 + 114.85 * 4, ay + 40, 'mean = 114.85', 11.5, c11.orange, 'middle', '700'))
  parts.push(stat1CTxt(330, ay + 66, 'the last four values — 150, 240, 420, 900 — run on past the axis end (120)', 11.5, c11.tealInk))
  return stat1CSvg(W, H, aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the LEFTSKEW dot strip (Ex4)                  */
/* ------------------------------------------------------------------ */
const stat1CLeft = (aria: string): string => {
  const W = 660, H = 272
  const ay = 180
  const parts: string[] = []
  parts.push(stat1CTxt(330, 22, 'the ten easy-marks scores: the hump is right, the tail runs left', 13, c11.ink, 'middle', '700'))
  parts.push(stat1CLine(90, ay, 570, ay, c11.teal, 2))
  parts.push(stat1CStack([1, 2, 3, 5, 6, 8, 9, 10, 10, 10].map((v) => 90 + v * 48), ay, c11.mid, 4.5, 10))
  parts.push(stat1CDot(90 + 7 * 48, ay, c11.teal, 6, 1.5))
  parts.push(stat1CDot(90 + 6.4 * 48, ay, c11.orange, 6, 1.5))
  parts.push(stat1CArrow(90 + 7 * 48 - 7, ay - 16, 90 + 6.4 * 48 + 7, ay - 16))
  parts.push(stat1CTxt(330, ay - 46, 'the low tail drags the mean left of the median', 12, c11.tealInk))
  parts.push(stat1CTxt(90 + 7 * 48, ay + 40, 'median = 7', 11.5, c11.teal, 'middle', '700'))
  parts.push(stat1CTxt(90 + 6.4 * 48, ay + 66, 'mean = 6.4', 11.5, c11.orange, 'middle', '700'))
  parts.push(stat1CTxt(90, ay + 40, '0', 11.5, c11.ink))
  parts.push(stat1CTxt(570, ay + 40, '10', 11.5, c11.ink))
  return stat1CSvg(W, H, aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the WITH outlier strip (Ex5)                  */
/* ------------------------------------------------------------------ */
const stat1CWith = (aria: string): string => {
  const W = 660, H = 288
  const ay = 210
  const parts: string[] = []
  parts.push(stat1CTxt(330, 22, 'the WITH strip: the pack, the dragged mean, the unmoved median', 13, c11.ink, 'middle', '700'))
  parts.push(stat1CLine(90, ay, 560, ay, c11.teal, 2))
  parts.push(stat1CLine(568, ay - 8, 576, ay + 8, c11.red, 2))
  parts.push(stat1CLine(578, ay - 8, 586, ay + 8, c11.red, 2))
  parts.push(stat1CLine(592, ay, 648, ay, c11.teal, 2))
  parts.push(stat1CStack([8, 9, 9, 10, 10, 10, 11, 11, 12].map(xW), ay, c11.mid, 5, 11))
  parts.push(stat1CDot(618, ay, c11.red, 5.5, 1.5))
  const xm = xW(10), xmean = xW(19)
  parts.push(stat1CDot(xm, ay + 16, c11.teal, 6, 1.5))
  parts.push(stat1CDot(xmean, ay + 16, c11.orange, 6, 1.5))
  parts.push(stat1CArrow(xW(12) + 8, ay - 16, xmean - 8, ay - 16))
  parts.push(stat1CTxt(221, ay - 46, 'the mean slides from 10 to 19', 12, c11.tealInk))
  parts.push(stat1CTxt(xm, ay + 48, 'median = 10 (unmoved)', 11.5, c11.teal, 'middle', '700'))
  parts.push(stat1CTxt(xmean, ay + 48, 'mean = 19', 11.5, c11.orange, 'middle', '700'))
  parts.push(stat1CTxt(650, ay - 34, 'the outlier: 100', 11.5, c11.red, 'end', '700'))
  return stat1CSvg(W, H, aria, parts)
}

/* ================================================================== */
/* LESSON 1.3 — Reading Shape before Numbers                            */
/* ================================================================== */

export const lessonStat101: Lesson = {
  id: 'stat-populations-samples-data-types',
  number: '1.1',
  title: 'Populations, Samples and Data Types',
  concepts: [
    'population and sample',
    'census',
    'parameter vs statistic',
    'categorical vs quantitative data',
    'nominal vs ordinal',
    'discrete vs continuous',
    'sampling bias',
    'random sample',
  ],
  objectives: [
    'Define population, sample and census formally, and identify all three in any stated survey frame',
    'Distinguish parameter from statistic, and label N, μ, σ against n, x̄, s in the school frame',
    'Classify any variable as nominal, ordinal, discrete or continuous, and choose the matching picture and centre',
    'Compute a sample fraction n/N and explain why it certifies size, not fairness (the coverage condition)',
    'Diagnose convenience sampling and undercoverage in a described survey, and prescribe the random-draw cure',
  ],
  prerequisites: ['fm-collecting-and-tallying-data', 'fm-mean-median-and-mode'],
  sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'pearson-a-level-math-2017-spec'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The library counts every book; the poll asks forty students' },
    {
      kind: 'para',
      text: 'Every year the school librarian closes the library for two days, walks every shelf, and counts every book. The answer is exact: so many thousand volumes, so many unreturned, so many waiting to be repaired. Two days of a salary buy a number that is simply TRUE — not nearly true, not true for most shelves, but true, because every member of the collection was observed. The librarian runs a census, and the census is the gold standard of counting: when you have seen everything, nothing is left to estimate.',
    },
    {
      kind: 'para',
      text: 'Down the corridor, a smaller drama. The physical-education department wants to know how tall the students of the school are — not out of curiosity, but because the new gym equipment has height limits and the uniform order needs sizes. Measuring all eight hundred students would take the same two days of disruption the librarian accepts, plus a nurse, plus a queue down the corridor. So the department does what surveyors have always done: it measures forty students, chosen from the whole school, and reports the heights of those forty as the answer to the question about the eight hundred. One clipboard against two days of queues — that is the bargain this chapter teaches you to audit.',
    },
    {
      kind: 'para',
      text: 'The bargain is not a cheat, but it is a contract, and the contract has fine print. The forty heights are not the eight hundred heights; they are a witness to them. Whether the witness is trustworthy depends on three questions that this lesson asks and answers in order. WHAT was collected — names, ranks, counts or measurements? Because the answer decides every calculation you will ever be allowed to perform on the data. FROM WHOM was it collected — all eight hundred, or forty, and which forty? Because the answer decides whom the resulting numbers describe. And HOW was the forty chosen? Because a number computed from a badly chosen forty describes the choosing corner, not the school. Every examination board in the world now opens its statistics with exactly these three questions; the digital SAT, the A-Level, the IB and the JEE Main differ in their formulas but not in this doorway.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The chapter\u2019s question',
      text: 'A number is only as good as the answers to three questions: WHAT was measured, FROM WHOM, and HOW were they chosen. This lesson builds the vocabulary for all three — population, sample, census, parameter, statistic, data type, sampling bias — and the rest of the book is the controlled use of that vocabulary.',
    },
    /* -------------------------------------------------------------- */
    /* 2. population, sample, census                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Population, sample and census: the formal definitions' },
    {
      kind: 'para',
      text: 'Fix the running frame first, because every definition in this lesson will be tested against it. A school has $N = 800$ students on its register. The PE department measures the heights of $n = 40$ of them. The question the department wants answered is about all eight hundred; the data it actually holds is about forty. Everything in this lesson is the grammar of that gap.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Population, sample and census',
      text: 'The POPULATION is said to be the entire group of people or objects about which the question is asked — every member, with no exceptions and no substitutions. A SAMPLE is the part of the population that is actually observed. A CENSUS is the observation of every member of the population, so that the sample and the population coincide. Thus, writing $P$ for the population and $S$ for the observed part, a census is the case $S = P$, while a sample satisfies $S \\subset P$ with $n < N$, where $n$ is the sample size and $N$ the population size.',
    },
    {
      kind: 'para',
      text: 'The definition is deliberately greedy: the population is EVERY member about which the question is asked, not every member that is convenient, typical or nearby. The librarian\u2019s population is every book on every shelf, including the misshelved one behind the atlas. The PE department\u2019s population is every student on the register, including the two in the sick-bay and the forty newly admitted since August. A sentence that begins "the students of the school" has committed itself to eight hundred names, and any counting that quietly drops the awkward ones has changed the question while pretending to answer it.',
    },
    {
      kind: 'para',
      text: 'For example, run the definition over the school frame and its neighbours:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) all $N = 800$ students on the register — the population; the question ("how tall are the students of this school?") is asked about each of them equally;',
        '(ii) the $n = 40$ students whose heights were actually measured — the sample; the part observed;',
        '(iii) the librarian walking every shelf — a census, because $S = P$: the observed part is the whole group;',
        '(iv) the fraction $n/N = 40/800 = 0.05 = 5\\%$ — the sample fraction: one student in twenty was measured, and nineteen in twenty were not.',
      ],
    },
    {
      kind: 'formula',
      name: 'The sample fraction',
      latex: '\\text{sample fraction} = \\dfrac{n}{N}',
      note: 'The share of the population actually observed. For the school frame: $40/800 = 0.05 = 5\\%$. A statement of size — never of fairness, as Derivation 2 proves.',
    },
    {
      kind: 'para',
      text: 'Why sample at all, if the census is the gold standard? First, COST: two days of a librarian\u2019s time is affordable for books, but a national census of a billion people is a decade-long enterprise mounted once in ten years. Second, SPEED: the canteen needs this term\u2019s answer this month; the census of every student would arrive after the uniform order closed. Third, and most decisively, DESTRUCTION: some measurements consume their subject. To test how long a matchbox\u2019s match burns, you must burn the match; to test whether a batch of tea is correctly blended, the taster\u2019s cup is gone. A census of matches would be a census of ash. Where the measurement destroys the measured, sampling is not a cheaper substitute for the census — it is the only honest option, because the population would not survive its own census.',
    },
    {
      kind: 'para',
      text: 'Fourth, some populations cannot be walked even in principle. How many fish are in the lake? The question is meaningful, the lake is finite, and yet no net can hold the population still while it is counted. The standard escape is the capture story: net a sample, mark every fish caught, release them, net again, and read the population size from the overlap between the two catches. The point for this lesson is not the arithmetic (it belongs to later chapters) but the shape of the thought — the population exists, the question is about all of it, and the only access anyone will ever have is through a sample. The lake is the honest extreme of the PE department\u2019s corridor: reachability, not size, is what forces the sample.',
    },
    {
      kind: 'figure',
      caption: 'The school frame as a picture. Left: the population — an ellipse of 60 faint drawn dots standing for all 800 students (a little over thirteen students per drawn dot), labelled from within. Right: the sample — the 40 amber-ringed dots, one dot per measured student, drawn at their true relative size as a group: 40 of 800, a sample fraction of 5%. The arrow carries the only act that happened: n = 40 sampled. The legend keeps the counts honest: the faint field is a suggestion of a crowd, the amber dots are an exact census of the sample.',
      svg: stat1AF1({
        aria: 'The population ellipse of a school with 800 students suggested by sixty faint dots, an arrow labelled n equals 40 sampled pointing to a grid of forty amber-ringed dots, the sample of 40 measured heights.',
      }),
    },
    {
      kind: 'para',
      text: 'Read the figure the way an examiner would. The ellipse is the population: all 800 students, drawn as sixty faint dots because eight hundred dots would be an ink spill — the drawing SUGGESTS a crowd, the label COUNTS it. The amber ringed dots are the sample: exactly forty, one dot per student, no scaling trick. And the gap between the two drawings is the entire subject of this chapter: the sample is visibly a small part of the whole, chosen so that what is true of the forty can be said, carefully, of the eight hundred.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the sample speaks — the raw list once, and its read          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The sample speaks: forty heights on one clipboard' },
    {
      kind: 'para',
      text: 'Here is the sample itself — the whole of the evidence, nothing withheld. The PE department measured forty students, and the clipboard received the heights, in centimetres, in the order the students happened to reach the tape: 151, 168, 164, 161, 154, 167, 164, 172, 162, 165, 150, 171, 163, 157, 179, 158, 169, 164, 166, 168, 163, 169, 171, 167, 163, 173, 156, 165, 162, 158, 176, 160, 170, 167, 168, 158, 171, 169, 164, 157. This list will never be printed again in this book: every table, every graph and every statistic of Lessons 1.1 through 1.3 is built from it, and the reader who doubts any later number may return here and rebuild it. Forty numbers, one clipboard — that is everything the department actually holds.',
    },
    {
      kind: 'para',
      text: 'Now read the sample with instruments this library has already taught — Foundation Mathematics 10.4, Mean, Median and Mode, recalled here, not redefined. The sum of the forty heights is $\\Sigma x = 6580$ cm. The mean is $\\bar{x} = 6580/40 = 164.5$ cm: forty students, 6580 centimetres of height between them, 164.5 centimetres each. Sorted, the 20th and 21st heights are 164 cm and 165 cm, so the median is $(164 + 165)/2 = 164.5$ cm — mean and median agree, a first hint of a fairly balanced batch. The mode is 164 cm, the height of four students; six rival heights (158, 163, 167, 168, 169 and 171) occur three times each, so the mode wins by a single student. The shortest student measured 150 cm, the tallest 179 cm, and the range is $179 - 150 = 29$ cm. All of these are SAMPLE numbers — computed, checkable, and about the forty alone.',
    },
    {
      kind: 'para',
      text: 'Notice what has not been said. Nobody has said the school\u2019s average height is 164.5 cm; that sentence is about the eight hundred, and only forty were measured. Nobody has said the school\u2019s tallest student is 179 cm; the tallest MEASURED student is. The gap between what was computed and whom it describes is the rest of this lesson, and the first tool for crossing it honestly is a pair of words.',
    },
    {
      kind: 'table',
      caption: 'The school frame at a glance: every number this lesson and the next two will use.',
      head: ['Quantity', 'Symbol', 'Value', 'Who owns it'],
      rows: [
        ['Population size (students on the register)', '$N$', '800', 'the population'],
        ['Sample size (students measured)', '$n$', '40', 'the sample'],
        ['Sum of the sampled heights', '$\\Sigma x$', '6580 cm', 'the sample'],
        ['Sample mean', '$\\bar{x}$', '164.5 cm', 'the sample'],
        ['Sample median', '\u2014', '164.5 cm', 'the sample'],
        ['Sample mode', '\u2014', '164 cm (four students)', 'the sample'],
        ['Sample range', '\u2014', '29 cm (from 150 to 179)', 'the sample'],
        ['Population mean height', '$\\mu$', 'unknown', 'the population'],
      ],
    },
    {
      kind: 'derivation',
      title: 'The partition law at sample level: the relative frequencies of the forty heights sum to exactly 1',
      statement: 'The forty heights take 22 distinct values. Show that their relative frequencies — each frequency as a share of the sample — sum to exactly 1, and cash the check on the mode and on the minimum. This is 10.1\u2019s tally law, restated at sample level.',
      steps: [
        {
          label: 'Partition the sample by value',
          formula: '\\sum_{v} f(v) = 40 = n',
          explanation: 'Each of the forty heights equals exactly one of its 22 distinct values, so sorting the heights into value-classes counts every height exactly once: the frequencies sum to the sample size.',
        },
        {
          label: 'Divide the identity by n',
          formula: '\\frac{1}{n} \\sum_{v} f(v) = \\frac{40}{40} = 1',
          explanation: 'Dividing both sides by 40 turns counts into shares — and turns the check on counts into a check on shares.',
        },
        {
          label: 'Name the shares',
          formula: '\\sum_{v} \\frac{f(v)}{n} = \\sum_{v} r(v) = 1',
          explanation: 'The quantity $f(v)/n$ is the RELATIVE FREQUENCY of the value $v$: the fraction of the sample carrying it. The identity says the shares partition the whole sample — 100% of it, no more and no less.',
        },
        {
          label: 'Cash the check twice',
          formula: 'r(164) = \\frac{4}{40} = 0.10, \\;\\; r(150) = \\frac{1}{40} = 0.025',
          explanation: 'The mode owns 10% of the sample and the minimum owns 2.5%; the remaining twenty shares bring the total to exactly 1. A tally whose shares summed to 0.97 or 1.02 would mean a height lost or a height counted twice.',
        },
      ],
      result: 'The relative frequencies of a sample always sum to exactly 1 — $\\Sigma f/n = 1$ — because the value-classes partition the sample exactly as the tally-classes of 10.1 partitioned the batch. The law is the sample-level twin of the check-sum law, and every frequency table of Lesson 1.2 will cash it before it is trusted.',
    },
    {
      kind: 'formula',
      name: 'The relative-frequency check: the shares of a sample sum to 1',
      latex: '\\sum_{\\text{all values}} \\frac{f}{n} = 1',
      note: 'Recalled from 10.1\u2019s tally law and restated at sample level by the derivation above: for the forty heights the 22 shares sum to exactly 1 — 4/40 = 0.10 for the mode 164, and 1/40 = 0.025 for the minimum 150.',
    },
    /* -------------------------------------------------------------- */
    /* 4. parameter vs statistic                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Parameter and statistic: the number you want against the number you have' },
    {
      kind: 'para',
      text: 'The department now holds $\\bar{x} = 164.5$ cm, and the question it was asked — how tall are the students of this school? — is still a question about the eight hundred. Two families of numbers live in that gap, and statistics names them precisely. The POPULATION\u2019S numbers are its PARAMETERS: fixed constants, true of the whole group whether anyone computes them or not. The population size $N = 800$ is a parameter the school office happens to know. The population\u2019s true mean height, written $\\mu$, is a parameter nobody knows: it sits out there, fixed, waiting for a census (or a careful argument) to reveal it. The population\u2019s spread has a parameter too, written $\\sigma$ — named here once and then left strictly alone, because Chapter 2 builds it and Chapter 5 hunts with it.',
    },
    {
      kind: 'para',
      text: 'The SAMPLE\u2019S numbers are its STATISTICS: quantities computed from the observed part, known to the last digit, and different for every sample. The sample size $n = 40$, the mean $\\bar{x} = 164.5$ cm, the median 164.5 cm, the mode 164 cm, the range 29 cm — all statistics. The grammar that keeps the families apart is one sentence: a PARAMETER belongs to the population and is usually unknown; a STATISTIC belongs to the sample and is always computable. Examination boards test exactly this grammar, because every inference in the rest of this book is one line long — the STATISTIC is used as the ESTIMATE of the PARAMETER — and every misreading of a data question begins by blurring it.',
    },
    {
      kind: 'table',
      caption: 'The grammar of the two means: the same question asked of the sample and of the population.',
      head: ['The number', 'Its name', 'Its symbol and value', 'Its status'],
      rows: [
        ['Mean height of the 40 measured students', 'a statistic', '$\\bar{x} = 164.5$ cm', 'computed from the sample — known exactly'],
        ['Mean height of all 800 students', 'a parameter', '$\\mu$, unknown', 'fixed by the population — not yet known'],
        ['Range of the 40 measured heights', 'a statistic', '29 cm', 'computed — describes the sample'],
        ['True range of all 800 heights', 'a parameter', 'unknown', 'fixed — a census would be needed'],
      ],
    },
    {
      kind: 'formula',
      name: 'Parameter and statistic: the grammar pair',
      latex: 'N, \\mu, \\sigma: \\text{ parameters of the population} \\;\\;\\big|\\;\\; n, \\bar{x}, s: \\text{ statistics of the sample}',
      note: 'The statistic estimates the parameter: the sample mean x̄ = 164.5 cm is the working estimate of the population mean μ. Chapters 2 and 5 own σ and s; this lesson only fixes the grammar.',
    },
    {
      kind: 'para',
      text: 'One honest paragraph before the picture. The statistic is not the parameter and does not pretend to be: it ESTIMATES it. Draw another forty students from the same eight hundred tomorrow, and the new clipboard will carry new numbers — the sum will not be 6580 again, and the mean will be another 164-something, a little higher or a little lower. This sample-to-sample wobble has a name, SAMPLING VARIABILITY, and measuring it precisely is the business of Chapter 5; this lesson only plants the flag. What the wobble does not license is despair: a fairly drawn forty is a witness worth hearing, and the whole discipline of statistics is the art of saying exactly how far such a witness may be trusted.',
    },
    {
      kind: 'figure',
      caption: 'The parameter\u2013statistic flow. Left: the population box — all N = 800 students, whose true mean height \u03bc is fixed but unknown (\u03bc = ?). The only act anyone performed on the population is the draw: n = 40 sampled. Right: the sample box — the forty measured, whose mean x\u0304 = 164.5 cm is computed and known. The dashed return arrow carries the inference: the statistic estimates the parameter. One direction is arithmetic; the other is an argument.',
      svg: stat1AF4({
        aria: 'The parameter versus statistic flow: a population panel labelled all N equals 800 students with the true mean height mu unknown, a solid arrow labelled draw 40 leading to a sample panel with the sample mean x-bar 164.5 cm computed, and a dashed return arrow meaning the statistic estimates the parameter.',
      }),
    },
    {
      kind: 'para',
      text: 'Read the flow diagram left to right, then right to left. Left to right is the only part anyone did: the population sat there with its unknown \u03bc, forty students were drawn, and a mean was computed — that arrow is pure arithmetic. Right to left is the inference — the dashed arrow — and it is an ARGUMENT, not a computation: the claim that 164.5 cm is a good stand-in for \u03bc. Everything in Chapters 4 and 5 is the slow, careful justification of that dashed arrow; everything in this chapter is making sure the solid arrow was drawn honestly in the first place.',
    },
    /* -------------------------------------------------------------- */
    /* 5. data types — the full tree                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Data types: every variable lands on one of four leaves' },
    {
      kind: 'para',
      text: 'The doorway\u2019s first question — WHAT was collected? — has a complete answer, and the answer is a tree. The forty heights are one kind of data; the travel-mode survey the class ran in Foundation Mathematics was another; the letter grades on last term\u2019s report were a third. Statistics sorts every variable by asking two questions in order. First: are the values NAMES or AMOUNTS? A variable whose values are names or labels — bus, walk, cycle — is CATEGORICAL (the textbooks also say qualitative). A variable whose values are amounts — 164 cm of height, 7 siblings — is QUANTITATIVE (numerical). Second, one level down: categorical values either carry an order or they do not, and quantitative values either come in countable steps or flow along a continuous scale. Two questions, four leaves, and no variable in any dataset anywhere lands on none of them or on two.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The four data types',
      text: 'A CATEGORICAL variable takes values that are names or labels. It is NOMINAL when the names carry no order — travel mode (bus, walk, car, cycle), blood group (A, B, AB, O). It is ORDINAL when the names are ranks — letter grades (A above B above C), a satisfaction scale (dissatisfied, neutral, satisfied). A QUANTITATIVE variable takes numerical values that measure an amount. It is DISCRETE when the possible values are counted in steps — number of siblings (0, 1, 2, 3, ...), shoe size (5, 5.5, 6, ...) — and CONTINUOUS when the possible values flow through an interval — height, mass, time. In symbols: a discrete variable\u2019s value set can be listed, $x \\in \\{x_1, x_2, x_3, \\ldots\\}$, while a continuous variable\u2019s value set is a whole interval, $x \\in [a, b]$.',
    },
    {
      kind: 'figure',
      caption: 'The data-type tree. One variable enters at the top; two questions route it to one of four leaves. First: names or amounts — categorical on the left, quantitative on the right. Second: ordered or not, steps or scale — nominal against ordinal, discrete against continuous. Each leaf carries its school-frame examples: travel mode and blood group are nominal; letter grades and the satisfaction scale are ordinal; shoe size and the sibling count are discrete; height, time and mass are continuous. Every label in the tree is a term of this lesson\u2019s glossary.',
      svg: stat1AF2({
        aria: 'The data-type tree diagram: data splits into categorical, with leaves nominal holding travel mode and blood group and ordinal holding letter grades and satisfaction scale, and quantitative, with leaves discrete holding shoe size and number of siblings and continuous holding height and time and mass.',
      }),
    },
    {
      kind: 'para',
      text: 'Walk two variables through the tree to feel how it decides. Travel mode enters at the top: its values (bus, walk, car, cycle) are names, not amounts — categorical; and no ordering of bus above walk is anything but a habit — nominal. Height enters: its values are amounts on a scale — quantitative; and no step of the tape is the natural next value, because any two marks on the tape have a between — continuous. The tree is exhaustive and its leaves do not overlap, which is precisely what makes it an instrument rather than a diagram: every column of every dataset this book will ever open can be routed to exactly one leaf, and the leaf then decides what may lawfully be done with the column.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Categorical (qualitative) data', def: 'Values that are names or labels, not amounts: travel mode, blood group, letter grade. Subdivided into nominal (no order) and ordinal (ranked).' },
        { term: 'Quantitative (numerical) data', def: 'Values that measure an amount on a scale: height, siblings, time, mass. Subdivided into discrete (counted in steps) and continuous (flowing through intervals).' },
        { term: 'Nominal data', def: 'Categorical values with no natural order — bus, walk, cycle; blood group A, B, AB, O. The only centre available is the mode; the picture is the bar chart.' },
        { term: 'Ordinal data', def: 'Categorical values that are ranks — letter grades, satisfaction scales. Order exists, distance does not: the gap between satisfied and neutral is not a number. Median and mode are available; means of the ranks are fragile.' },
        { term: 'Discrete data', def: 'Quantitative values that come in countable steps: 0, 1, 2 siblings; shoe sizes in half-steps. Tallied value by value (10.1\u2019s craft) and drawn as dot plots.' },
        { term: 'Continuous data', def: 'Quantitative values that flow through an interval: any height between 149.5 cm and 179.5 cm is possible. Grouped into classes and drawn as histograms — Lesson 1.2\u2019s instrument.' },
      ],
    },
    {
      kind: 'para',
      text: 'One more rung sits under the tree, and examination boards love it. The four leaves also define four LEVELS OF MEASUREMENT — a classification of what the numbers are able to SAY, in increasing strength. Nominal values say only *which*; ordinal values say *which and how ranked*; interval values say *which, ranked, and how far apart*; ratio values say all of that and *how many times* — because they own a true zero. The zero test is the whole boundary between the top two levels, and it deserves its own table.',
    },
    {
      kind: 'table',
      caption: 'The four levels of measurement: what the values can and cannot say.',
      head: ['Level', 'The values say', 'School example', 'The zero test'],
      rows: [
        ['Nominal', 'name only — no order, no arithmetic', 'travel mode: bus, walk, car, cycle', 'no zero at all'],
        ['Ordinal', 'rank only — order without distance', 'letter grades: A, B, C', 'no meaningful zero'],
        ['Interval', 'distance — differences are numbers, ratios are not', 'temperature in \u00b0C', '0 \u00b0C is not \u201cno temperature\u201d'],
        ['Ratio', 'distance and ratio — a true zero makes multiples meaningful', 'height in cm', '0 cm IS no height; 170 cm is twice 85 cm'],
      ],
    },
    {
      kind: 'para',
      text: 'For example, run four variables of the school frame down the tree, giving the reason each time — the reason is the craft, the label only its shorthand:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) blood group, values A, B, AB, O — names with no order, so NOMINAL; the honest centre is the most common blood group, the mode;',
        '(ii) letter grade on the term report, A above B above C — ranks with order but no measurable distance between them, so ORDINAL; the median grade is meaningful, a \u201cmean grade\u201d of the letters is not;',
        '(iii) number of siblings, 0, 1, 2, 3, ... — amounts counted in whole steps, so DISCRETE quantitative; mean, median and mode are all available;',
        '(iv) height in centimetres — measured along a scale on which any value inside an interval can occur, so CONTINUOUS quantitative; the instrument is the histogram of Lesson 1.2.',
      ],
    },
    /* -------------------------------------------------------------- */
    /* 6. why the type decides the instrument                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why the type decides the instrument' },
    {
      kind: 'para',
      text: 'The tree is not decoration; it is a set of permissions. Each leaf licenses some pictures and some centres and forbids the rest — and the permissions follow from what the values can SAY. The MEAN adds the values and divides, so it assumes that distances between values mean something; that assumption becomes true the moment the leaf is quantitative. The MEDIAN only ranks, so it assumes an order exists; ordinal data has one, nominal data does not. The MODE only counts — and counting needs nothing but names, which is why the mode is the one centre that nominal data cannot lose. The pictures climb the same ladder: the bar chart of Foundation Mathematics 10.2 draws separate things separately (categories ARE separate things, so the gaps are honest); the histogram of Lesson 1.2 draws touching bars over touching classes (a continuous scale has no gaps to draw).',
    },
    {
      kind: 'table',
      caption: 'The type decides the instrument: which picture and which centre each leaf licenses.',
      head: ['Data type', 'The picture', 'The centre(s)'],
      rows: [
        ['Nominal (categorical, unordered)', 'bar chart (10.2\u2019s instrument; bars separated, categories are separate things)', 'the mode only'],
        ['Ordinal (categorical, ranked)', 'bar chart, categories drawn in their natural order', 'median and mode'],
        ['Discrete (quantitative, steps)', 'dot plot / tally chart (10.1\u2019s instrument), one column per value', 'mean, median and mode all available'],
        ['Continuous (quantitative, scale)', 'the histogram — Lesson 1.2\u2019s instrument; touching bars over classes', 'mean and median (and the mode of the modal class)'],
      ],
    },
    {
      kind: 'para',
      text: 'An instrument used above its leaf still produces numbers — the arithmetic runs, the printout looks fine — but the numbers describe the coding, not the world. This is the single most common data error in school statistics, and it deserves the lesson\u2019s only Caution box.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Caution — the mean of nominal codes is nonsense',
      text: 'A survey codes travel mode as 1 = bus and 2 = walk. Of the forty sampled students, 24 travel by bus and 16 walk. The arithmetic mean of the codes is $(24 \\times 1 + 16 \\times 2)/40 = 56/40 = 1.4$ — and the report announces \u201cthe mean travel mode is 1.4\u201d. The arithmetic is flawless; the sentence is meaningless. 1.4 is not a travel mode, no student travels by \u201cpoint four of a bus\u201d, and the number moves to 1.6 the instant the labels are swapped (1 = walk, 2 = bus) although not one student changed how they travel. A statistic that depends on arbitrary labels describes the labels. For nominal data the ceiling is the MODE — here: most students, 24 of the 40, travel by bus. Any examination item that computes a mean of nominal codes is testing whether you will refuse.',
    },
    {
      kind: 'para',
      text: 'The bar chart, the line graph and the pie chart of Foundation Mathematics 10.2 are recalled by name here because they are the instruments of the categorical leaves — and because Lesson 1.2 will need them as foils: its histogram looks like a bar chart and is not one, since its bars touch over classes of a continuous scale where a bar chart\u2019s bars stand apart over separate categories. Keep the tree, the table above and this paragraph in one mental pocket: when a question hands you data, the first move is always the leaf, and the leaf decides everything downstream.',
    },
    /* -------------------------------------------------------------- */
    /* 7. sampling honestly — the three named disciplines               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Sampling honestly: the three named disciplines' },
    {
      kind: 'para',
      text: 'The doorway\u2019s third question — HOW were the forty chosen? — is where surveys live or die, because the sample is a witness for the eight hundred, and everything about a witness depends on where it was found. The found-where is decided by the SAMPLING METHOD, and this section names the one gold standard and the two traps that every syllabus expects you to recognise on sight. The traps are worth naming precisely because they are common, cheap and produce plausible-looking numbers: a badly drawn sample does not fail loudly — it computes, prints and lies.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) RANDOM SAMPLING — every member of the population has an equal chance of being chosen. In the school frame: all 800 names into a hat (or the register numbers into a spreadsheet column, shuffled honestly), and 40 drawn. Each student\u2019s chance of inclusion is the sample fraction, $40/800 = 0.05$ — one in twenty, the same one in twenty for the head girl and for the newest admission. The equal chance is the entire moral claim of the method: no corner of the school is systematically favoured, so no characteristic of the school is systematically exaggerated.',
        '(ii) CONVENIENCE SAMPLING — asking whoever is easy to ask: the students in the library on Monday morning, the friends of the surveyor, the first forty through the gate. It is not a smaller version of random sampling; it is a different act with a different target. The Monday-morning library sample measures the Monday-morning library crowd and smuggles in that crowd\u2019s habits under the school\u2019s name. The error has a name, SAMPLING BIAS: a systematic tendency of the method to misrepresent the population — sample after sample, always in the same direction.',
        '(iii) UNDERCOVERAGE — a sampling frame that fails to list the whole population. The class list that still omits the forty new admissions is a frame of 760, not 800: a perfectly random draw from it is perfectly fair to the wrong group. Undercoverage is the quietest trap of the three, because the draw looks honest and the arithmetic checks out while the population has quietly become whoever the frame listed.',
      ],
    },
    {
      kind: 'figure',
      caption: 'Two ways to draw 40. Left — the honest hat: forty orange dots scattered across the whole school ellipse, every name in the register holding the same 1-in-20 chance; the verdict label reads representative. Right — the Monday-morning corner: forty orange dots of the same size clustered in one region of the ellipse while the rest of the field is greyed out; the verdict reads convenience-biased. Same n, same 5% fraction, same arithmetic — different witness. The greyed dots are the school the corner could never catch.',
      svg: stat1AF3({
        aria: 'Two side-by-side panels: the honest hat, an ellipse with forty orange dots scattered across it and the verdict representative; and the Monday-morning corner, an ellipse with forty orange dots clustered in one region, twenty-four greyed dots elsewhere, and the verdict convenience-biased.',
      }),
    },
    {
      kind: 'para',
      text: 'Stare at the right-hand panel until the fraud is visible. The clustered forty are not fewer, not lazier and no worse at arithmetic — they are forty students drawn from a corner, and a corner has a shape: it over-holds some habits and never holds others. The left panel\u2019s forty scatter because the hat has no memory and no favourite — and scatter, evenly spread with no pattern and no blank region, is simply what fairness looks like from above. This picture is worth carrying into every data question you ever meet: before reading any number, ask which panel the study was drawn from, and remember that the two panels are indistinguishable in a results table. Only the METHOD tells you which one you are reading.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The Literary Digest, 1936: the landslide that missed',
      text: 'The most famous sampling failure in the history of the subject is a frame failure. In 1936 the Literary Digest magazine polled for the United States presidential election and received about 2.4 million ballots returned, a landslide sample — and the 1936 US election was called for the wrong winner: the sample was drawn from car registrations and telephone directories in a depression decade, a frame that reached the Americans who owned cars and telephones and missed the millions who owned neither. No number beyond the 2.4 million is needed for the moral, and none is invented here: those millions of ballots were millions of witnesses from the SAME short frame, so their precision was precision about the frame — and smaller, better-framed samples called the election right that year. Size measures effort; coverage measures truth.',
    },
    {
      kind: 'derivation',
      title: 'Why the sample fraction alone cannot certify representativeness: the two-frame argument',
      statement: 'Two proposed samples of the school, each of size 40: sample A is an entire class that happens to number 40 students; sample B is 40 students drawn at random from the full register of 800. Both have sample fraction $n/N = 40/800 = 0.05$. Show that the fraction cannot distinguish them, and state the condition that can.',
      steps: [
        {
          label: 'The fraction is identical',
          formula: '\\frac{n_A}{N} = \\frac{n_B}{N} = \\frac{40}{800} = 0.05',
          explanation: 'Both samples measure 5% of the register. If the sample fraction certified fairness, A and B would be equally trustworthy witnesses for the school.',
        },
        {
          label: 'But the frames differ',
          formula: '\\text{frame}(A) = \\text{one class} \\;(40), \\quad \\text{frame}(B) = \\text{the register} \\;(800)',
          explanation: 'Sample A was drawn from — indeed exhausted — a single classroom: a frame whose members share one teacher, one age band, one timetable. Sample B was drawn from the register, which lists every student the question is actually about.',
        },
        {
          label: 'What each sample estimates',
          formula: '\\bar{x}_A \\approx \\mu_{\\text{class}}, \\quad \\bar{x}_B \\approx \\mu_{\\text{school}}',
          explanation: 'A sample estimates the mean of the FRAME it was drawn from. A\u2019s mean is a fine estimate of one classroom\u2019s mean and says nothing controlled about the eight hundred — 760 of them had probability zero of appearing on A\u2019s clipboard.',
        },
        {
          label: 'The coverage condition',
          formula: '\\text{fair} \\implies \\text{frame covers all of } P \\text{ and every member had chance } n/N',
          explanation: 'A sample can only represent a population that its frame fully covers. Fairness has two clauses: coverage first — the frame lists every member of the population — and the equal-chance draw second. The fraction $n/N$ is a statement about size alone.',
        },
      ],
      result: 'The sample fraction certifies how MUCH was observed — 5% in both cases — never WHO could be observed: sample A reaches the school through a frame containing one class of it, sample B through a frame containing all of it. Same fraction, different fairness. This is why the exercise set pairs every fraction computation with a frame question: size is arithmetic, fairness is the coverage condition.',
    },
    /* -------------------------------------------------------------- */
    /* 8. the vocabulary census                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The vocabulary census' },
    {
      kind: 'para',
      text: 'Every term this lesson has used is gathered below for the glossary, in the order the running frame introduced it. The census is deliberate: these ten entries are the load-bearing vocabulary of the entire statistics book, and the examination boards listed in the next section open their statistics units by testing them cold. A reader who can define each term with the school frame as the example — 800 students, 40 measured, μ unknown, x̄ computed — owns this lesson.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Population', def: 'The entire group about which the question is asked — every member, no exceptions and no substitutions: all 800 students on the register, every book on every shelf.' },
        { term: 'Sample', def: 'The part of the population actually observed: the 40 students whose heights were measured, the 25 households visited.' },
        { term: 'Census', def: 'The observation of every member of the population, so that sample and population coincide. The gold standard of counting — costly, slow, sometimes destructive, sometimes impossible.' },
        { term: 'Parameter', def: 'A fixed number describing the whole population — the size N, the true mean \u03bc, the true spread \u03c3 — usually unknown; the target every estimate aims at.' },
        { term: 'Statistic', def: 'A number computed from the sample — the size n, the sample mean x\u0304, the sample median — always known, different for every sample; the estimate of the matching parameter.' },
        { term: 'Sample fraction', def: 'The share of the population actually observed, n/N: 40/800 = 0.05 = 5% for the school frame. A statement of size, never of fairness — the coverage condition decides fairness.' },
        { term: 'Random sample', def: 'A sample chosen so that every member of the population has an equal chance of inclusion — the lottery draw from the full frame; the gold standard among methods.' },
        { term: 'Convenience sample', def: 'A sample chosen by asking whoever is near — the Monday-morning library corner. Biased toward its own corner\u2019s habits; the classic sampling fraud.' },
        { term: 'Undercoverage', def: 'A sampling frame that fails to list the whole population — the class list missing the new admissions. A random draw from a short frame is fair to the wrong group.' },
        { term: 'Sampling bias', def: 'A systematic tendency of the sampling method to misrepresent the population, sample after sample in the same direction. The disease the disciplines guard against — and the one no sample size cures.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 9. worked illustrations                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked illustrations' },
    {
      kind: 'example',
      title: 'Illustration 1 \u2014 classify five variables of the school frame, with reasons',
      steps: [
        'Sol. Take each variable\u2019s VALUES as they were actually recorded, and ask the tree\u2019s two questions of them: names or amounts; then, one level down, ordered or not, steps or scale.',
        'Travel mode (bus, walk, car, cycle): names, no order \u2014 NOMINAL. The honest summaries are the modal travel mode and a bar chart of the counts.',
        'Grade level (year 6, year 7, year 8, ...): the values function as ordered stages of progress \u2014 ranks whose distances are not numbers \u2014 ORDINAL. The median grade level is meaningful; a \u201cmean grade level\u201d of 7.4 names no student\u2019s stage.',
        'Height (150\u2013179 cm as recorded): amounts on a scale with a between-value always possible \u2014 CONTINUOUS quantitative, ratio level, since 0 cm is no height. Instrument: the histogram of Lesson 1.2.',
        'Number of siblings (0, 1, 2, 3, ...): amounts counted in whole steps \u2014 DISCRETE quantitative; a dot plot serves, and all three centres are lawful.',
        'Marks out of 100, recorded as whole numbers: amounts in steps \u2014 DISCRETE quantitative (the honest note: the class average 71.4 need not be a whole mark; the RECORDING CONVENTION decides the leaf, and honesty says so out loud).',
        'Hence the five: nominal, ordinal, continuous, discrete, discrete \u2014 and notice that the reasons, which read the values, are the answer; the labels are only shorthand for them.',
      ],
      answer: 'travel mode: nominal; grade level: ordinal; height: continuous; siblings: discrete; marks: discrete (whole-number recording)',
    },
    {
      kind: 'example',
      title: 'Illustration 2 \u2014 the 800/40 arithmetic: the sample fraction and the 240 read',
      steps: [
        'Sol. The sample fraction is the share of the population actually observed: $n/N = 40/800$. Simplify honestly: $40/800 = 4/80 = 1/20 = 0.05 = 5\\%$ \u2014 one student in twenty was measured.',
        'Read the fraction the other way too: 19 of every 20 students \u2014 that is, $800 - 40 = 760$ of them \u2014 carry no height on the clipboard at all. The poll is a small witness speaking for many unheard.',
        'Now the rival proposal: measuring 240 students. Its fraction is $240/800 = 24/80 = 3/10 = 0.30 = 30\\%$ \u2014 six times the original poll, since $240 = 6 \\times 40$.',
        'What six times the size buys: six times the cost, and \u2014 Chapter 5 will price this exactly \u2014 much less than six times the accuracy. And 240 of 800 still leaves $800 - 240 = 560$ students, 70% of the school, unmeasured.',
        'Hence both reads: the 40-student poll sampled $5\\%$; the 240-student plan would sample $30\\%$ \u2014 and by the two-frame derivation, neither fraction by itself says one word about fairness. Size is arithmetic; fairness is coverage.',
      ],
      answer: 'sample fraction 40/800 = 0.05 = 5%; the 240-student plan is 240/800 = 0.30 = 30%, leaving 560 of 800 unmeasured',
    },
    {
      kind: 'example',
      title: 'Illustration 3 \u2014 diagnose the library-corner survey, and prescribe the cure',
      steps: [
        'Sol. The described survey: to learn the school\u2019s average daily reading time, a volunteer asked the forty students who happened to be in the library on Monday morning. The diagnosis comes before any number is touched.',
        'The trap is CONVENIENCE SAMPLING: the frame was not the register but the Monday-morning library crowd \u2014 a corner of the school selected by the very habit under study, so asking readers about reading over-samples readers.',
        'The consequence is sampling bias with a direction: the sample\u2019s mean reading time will tend to read high, sample after sample, because the method itself prefers heavy readers. No arithmetic on the forty can repair a frame that never included the playground.',
        'The cure is one sentence: draw the forty from the full register by lot \u2014 every one of the 800 holding the same 1-in-20 chance \u2014 so that reading time, large or small, has no hand in choosing the clipboard.',
        'Hence the full audit trail the doorway demands: WHAT (minutes per day, continuous quantitative); FROM WHOM (a 40-of-800 sample); HOW (conveniently, and therefore biased upward, until re-drawn at random).',
      ],
      answer: 'a convenience sample biased toward library-goers (reading time will read high); the cure is a random draw from the full 800-name register',
    },
    {
      kind: 'example',
      title: 'Illustration 4 \u2014 label the frame: parameter or statistic',
      steps: [
        'Sol. Four statements from the school frame; label each number and name its owner. The grammar: parameters belong to the population, statistics to the sample.',
        '\u201cThe school has 800 students\u201d \u2014 $N = 800$, a PARAMETER (the population\u2019s size), and a known one, because the office keeps the register.',
        '\u201cThe mean height of the measured forty is 164.5 cm\u201d \u2014 $\\bar{x} = 164.5$ cm, a STATISTIC: computed from the sample, known exactly, and the working estimate of $\\mu$.',
        '\u201cThe school\u2019s true mean height\u201d \u2014 the parameter $\\mu$: fixed, unknown, owning all 800 heights, measured and unmeasured alike.',
        '\u201cThree of the forty measured students are 158 cm tall\u201d \u2014 a raw sample fact; as a share it is the statistic $3/40 = 0.075 = 7.5\\%$, which estimates the parameter \u201cfraction of all 800 students at 158 cm\u201d.',
        'Hence the grammar in one line: the population owns parameters (fixed, mostly unknown); the sample owns statistics (computed, always known); the statistic estimates the parameter \u2014 and nothing in this book will ever claim more.',
      ],
      answer: 'N = 800 and \u03bc are parameters (population); x\u0304 = 164.5 cm and 3/40 = 7.5% are statistics (sample)',
    },
    /* -------------------------------------------------------------- */
    /* 10. exam corner                                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Where examinations meet this lesson' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner \u2014 the vocabulary every board opens with',
      text: 'Digital SAT: the Problem Solving and Data Analysis domain \u2014 roughly 15% of the 44 math questions \u2014 begins from exactly this vocabulary, and its favourite device is the scope error: a question computes a statistic and offers statements about the population, of which only one is justified. A-Level Mathematics (Pearson 2017): Statistics Topic 1 is titled, verbatim, Statistical sampling \u2014 population, sample, sampling units, sampling frame, and the case for sampling against census are its opening definitions. IB Mathematics AI: Topic 4.1 opens with population, sample, random sample, and discrete versus continuous data. JEE Main: the statistics unit is calculation-heavy, but its word problems still open with \u201ca sample of 40 students...\u201d \u2014 and the first marks are always WHAT and FROM WHOM. The craft this lesson drills: identify what was measured and from whom BEFORE computing anything.',
    },
    {
      kind: 'para',
      text: 'A note on labels, since examinations are strict about them. Items in the exercise set below that mimic a board\u2019s register are labelled exam-style \u2014 original questions written in the exam\u2019s manner, not past-paper reproductions. And a warning about the SAT\u2019s scope error, because it is worth marks every year: when a test says \u201ca sample of 40 of 800 students has mean height 164.5 cm\u201d, the number 164.5 describes THE SAMPLE; the only statement about all 800 that this licenses is an estimate. Options claiming exact knowledge of the population are the distractors, and refusing them is a vocabulary question before it is a mathematics one.',
    },
    /* -------------------------------------------------------------- */
    /* 11. the lesson in one frame                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The lesson in one frame' },
    {
      kind: 'para',
      text: 'Close the loop on the running example, because every term of this lesson lives inside it. The school of 800 is the POPULATION; the forty measured are the SAMPLE; measuring all 800 would be a CENSUS, honest but costly, slow, and \u2014 for matches or tea \u2014 destructive. The sample\u2019s read \u2014 sum 6580, mean 164.5, median 164.5, mode 164, range 29 \u2014 is a set of STATISTICS; the population\u2019s mean \u03bc is the PARAMETER they estimate, and another forty would give another 164-something: sampling variability, named here, measured in Chapter 5. The heights are CONTINUOUS quantitative data at ratio level; travel mode is NOMINAL; letter grades are ORDINAL; the sibling count is DISCRETE \u2014 and the type licenses the instrument: histogram for the continuous leaf, bar chart and mode for the nominal leaf, bar chart and median for the ordinal leaf, dot plot and all three centres for the discrete leaf. The draw was honest if every student held the same $1/20$ chance \u2014 the equal-chance principle \u2014 and the traps have names: CONVENIENCE (the corner crowd), UNDERCOVERAGE (the short frame), and the fraud of arithmetic on labels (the mean code 1.4 that names nothing). Lesson 1.2 takes the forty heights and builds their tables and their graphs; nothing further needs introducing \u2014 only these forty numbers, handled honestly.',
    },
    /* -------------------------------------------------------------- */
    /* 12. quiz                                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Check yourself before moving on' },
    {
      kind: 'quiz',
      title: 'Populations, samples and data types',
      items: [
        {
          q: 'In the school frame of this lesson, the population is:',
          options: [
            'the 40 students whose heights were measured',
            'all 800 students on the school register',
            'the 760 students whose heights were not measured',
            'the students who happen to be in the library on Monday morning',
          ],
          answer: 1,
          explain: 'The population is the entire group the question is asked about: every student on the register, $N = 800$ \u2014 option B. Option A names the SAMPLE, the part actually observed; option C names the sample\u2019s complement, which is neither population nor sample; option D names a convenience corner \u2014 a frame, and a biased one. The population is fixed by the QUESTION, never by who was asked.',
        },
        {
          q: 'The mean height of the measured forty is 164.5 cm. This number is:',
          options: [
            'a parameter \u2014 it describes the whole school',
            'the true value of \u03bc, the population mean',
            'a census of the forty heights',
            'a statistic \u2014 computed from the sample, and the estimate of \u03bc',
          ],
          answer: 3,
          explain: '164.5 cm was COMPUTED from the 40 observed heights, which makes it a statistic \u2014 option D \u2014 and the estimate of the unknown parameter \u03bc. Option A blurs the grammar: a parameter belongs to the population and is fixed and unknown. Option B claims more than the draw licenses: \u03bc is exactly what we do not know. Option C is a category error \u2014 a census observes a whole population, not a part of one.',
        },
        {
          q: 'The travel mode of a student (bus, walk, car, cycle) is recorded. The variable is:',
          options: [
            'nominal \u2014 named categories with no natural order',
            'ordinal \u2014 categories with a natural ranking',
            'discrete \u2014 numerical values counted in steps',
            'continuous \u2014 numerical values flowing through a scale',
          ],
          answer: 0,
          explain: 'Travel modes are names, and no ordering of bus above walk is anything but habit: nominal \u2014 option A. They are not ordinal (option B), because ranks need a genuine order such as letter grades have; and they are not numerical at all, so options C and D have already misread the tree\u2019s first question. The honest summaries for this leaf are the mode and the bar chart.',
        },
        {
          q: 'To learn the school\u2019s average reading time, a volunteer surveys the forty students in the library on Monday morning. The sample is:',
          options: [
            'a random sample \u2014 every student had an equal chance',
            'a census of the library',
            'a convenience sample \u2014 it samples whoever was near, and is biased toward library-goers',
            'an undercovered random draw from the register',
          ],
          answer: 2,
          explain: 'Nobody drew from the register: the frame was the Monday-morning library crowd, chosen by sheer proximity \u2014 a convenience sample (option C), and for a reading-time question it is biased in a direction: it over-samples readers. Option A is what should have happened; option B is wrong because a census observes a whole population, not a corner of one; option D names the OTHER trap \u2014 undercoverage is a short frame, not a corner crowd.',
        },
        {
          q: 'The school has 800 students; 40 were measured. The sample fraction is:',
          options: [
            '0.5 = 50% \u2014 half the school',
            '0.05 = 5% \u2014 one student in twenty',
            '0.4 = 40% \u2014 forty of the hundred',
            '0.005 = 0.5% \u2014 a twentieth of a tenth',
          ],
          answer: 1,
          explain: 'The sample fraction is $n/N = 40/800 = 1/20 = 0.05 = 5\\%$ \u2014 option B: one student in twenty measured, nineteen in twenty not. Option A misplaces a zero; option C invents a hundred; option D misplaces two. And remember the two-frame derivation: the 5% certifies SIZE only \u2014 who could be chosen is the coverage condition\u2019s business.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 13. exercises                                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exercises' },
    {
      kind: 'exercises',
      title: 'Populations, samples and data types \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Classify each of these six variables from the school register, giving the reason in each case: (a) favourite subject; (b) blood group; (c) number of family members; (d) shoe size; (e) distance from home to school, in kilometres; (f) minutes spent on homework yesterday.',
              solution: [
                'Sol. Ask the tree\u2019s two questions of each variable: are the values names or amounts; then, one level down, ordered or not, steps or scale.',
                '(a) Favourite subject (mathematics, history, music, ...) \u2014 names with no natural order: NOMINAL. (b) Blood group (A, B, AB, O) \u2014 names again, with no order that any science assigns: NOMINAL.',
                '(c) Number of family members (2, 3, 4, ...) \u2014 amounts counted in whole steps: DISCRETE quantitative. (d) Shoe size (5, 5.5, 6, 6.5, ...) \u2014 a scale of fixed half-steps rather than a flow: DISCRETE quantitative, with the honest note that half-steps are still steps.',
                '(e) Distance to school in kilometres \u2014 an amount that can land anywhere on an interval (1.24 km is as real as 1 km): CONTINUOUS quantitative.',
                '(f) Minutes on homework \u2014 recorded time, flowing: CONTINUOUS quantitative (though a survey that forces whole minutes has recorded it in steps \u2014 the recording convention, not the physics, decides the leaf).',
                'Hence two nominal, two discrete, two continuous \u2014 and the reasons, which read the VALUES, are the answer; the labels are only shorthand for them.',
              ],
              figures: [
                {
                  caption: 'The tree fragment for this exercise: the six variables land two on the nominal leaf (favourite subject, blood group), two on the discrete leaf (family members, shoe size) and two on the continuous leaf (distance in km, homework minutes). The leaf is read off the values and the recording convention, never off the column heading.',
                  svg: stat1AS2({
                    aria: 'A fragment of the data-type tree: a nominal leaf holding favourite subject and blood group, a discrete leaf holding family members and shoe size, and a continuous leaf holding distance in kilometres and homework minutes.',
                  }),
                },
              ],
              answer: 'favourite subject and blood group: nominal; family members and shoe size: discrete; distance and homework minutes: continuous',
            },
            {
              q: 'Population or sample? Name the population and the observed part in each scenario: (a) the librarian walks every shelf and counts every book; (b) a village of 500 households, of which the council visits 25 to ask about solar panels; (c) a match factory burns 40 matches from each batch of 5,000 to test burning time; (d) the PE department measures 40 of the school\u2019s 800 students.',
              solution: [
                'Sol. In each scenario ask the two frame questions: what is the WHOLE group the question is about, and what part of it was actually observed?',
                '(a) The population is every book in the library; every book is observed \u2014 a CENSUS, the sample and the population coinciding.',
                '(b) The population is the 500 households of the village; the sample is the 25 visited \u2014 a sample fraction of $25/500 = 0.05 = 5\\%$, the same fraction as the school frame.',
                '(c) The population is the batch of 5,000 matches; the sample is the 40 burned \u2014 and the measurement DESTROYS the subject, so sampling is not the cheaper option but the only honest one.',
                '(d) The population is the 800 students on the register; the sample is the 40 measured \u2014 the running frame of this lesson.',
                'Hence (a) a census; (b) population 500 households, sample 25; (c) population the batch of 5,000, sample 40 burned; (d) population 800 students, sample 40 measured.',
              ],
              figures: [
                {
                  caption: 'The village frame of scenario (b): an ellipse of 30 faint drawn dots standing for all 500 households, the arrow labelled n = 25 sampled, and the 25 orange dots \u2014 one per visited household. The sample fraction 25/500 = 5% = 0.05 matches the school frame\u2019s 40/800 exactly: different frames, same honest size.',
                  svg: stat1AS1({
                    aria: 'A village frame: an ellipse labelled all 500 households with thirty faint dots, an arrow labelled n equals 25 sampled, and a grid of 25 orange dots for the visited households, the sample fraction 25 of 500 being 5 percent.',
                  }),
                },
              ],
              answer: '(a) a census of every book; (b) population 500 households, sample 25 (fraction 25/500 = 5%); (c) population the batch of 5,000, sample 40 burned; (d) population 800 students, sample 40 measured',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The school frame has N = 800 students and a sample of n = 40 measured heights. (a) Compute the sample fraction. (b) A rival proposal would measure 240 students \u2014 what fraction is that? (c) How many students does the original poll leave unmeasured?',
              solution: [
                'Sol. (a) The sample fraction is the share of the population actually observed: $n/N = 40/800 = 1/20 = 0.05 = 5\\%$ \u2014 one student in twenty measured.',
                '(b) The rival proposal: $240/800 = 24/80 = 3/10 = 0.30 = 30\\%$ \u2014 six times the original poll, since $240 = 6 \\times 40$.',
                '(c) The original poll leaves $800 - 40 = 760$ students unmeasured: nineteen in every twenty carry no height on the clipboard.',
                'Check the two fractions against each other: $30\\% = 6 \\times 5\\%$, exactly as $240 = 6 \\times 40$ \u2014 the strip below draws this, twenty blocks of forty students with one filled and six bracketed.',
                'Hence: fraction $0.05 = 5\\%$; rival fraction $0.30 = 30\\%$; unmeasured $760$ \u2014 and neither fraction, by the two-frame derivation, says anything about fairness.',
              ],
              figures: [
                {
                  caption: 'The fraction strip: twenty blocks of 40 students \u2014 the whole school of 800 \u2014 with ONE block filled (the measured 40 = 5%) and six blocks marked for a 240-student plan (30%). Six times the ink buys thirty percent coverage, never fairness: the strip counts size only.',
                  svg: stat1AS4({
                    aria: 'A strip of twenty blocks each representing 40 students, one block filled orange for the measured forty illustrating 40 of 800 equals 5 percent, with six blocks marked for a 240-student plan at 30 percent.',
                  }),
                },
              ],
              answer: 'sample fraction 40/800 = 0.05 = 5%; the rival 240/800 = 0.30 = 30%; the original poll leaves 800 \u2212 40 = 760 students unmeasured',
            },
            {
              q: 'Parameter or statistic? Label each quantity and name its owner: (a) the mean height of all 800 students; (b) the mean of the 40 measured heights, 164.5 cm; (c) the proportion of all 800 students who travel by bus; (d) the proportion of bus-travellers among the 40 measured students.',
              solution: [
                'Sol. Apply the grammar: a PARAMETER is fixed by the population and usually unknown; a STATISTIC is computed from the sample and always known.',
                '(a) The mean height of all 800 \u2014 the parameter $\\mu$, fixed and unknown until a census (or an inference) reaches it.',
                '(b) The mean 164.5 cm of the measured forty \u2014 the statistic $\\bar{x}$, computed, known, and the working estimate of $\\mu$.',
                '(c) The proportion of bus-travellers among all 800 \u2014 a population proportion: a parameter, unknown.',
                '(d) The proportion among the measured 40 \u2014 a sample proportion: a statistic, computable the moment the clipboard is read. Hence (a) and (c) are parameters owned by the population; (b) and (d) are statistics owned by the sample \u2014 each statistic existing to estimate its parameter twin.',
              ],
              answer: '(a) parameter \u03bc; (b) statistic x\u0304 = 164.5 cm; (c) parameter (population proportion); (d) statistic (sample proportion)',
            },
            {
              q: 'Discrete or continuous? (a) number of siblings; (b) the mass of a school bag, in kilograms; (c) shoe size; (d) the time taken to run 100 m; (e) the number of school days in a year; (f) the temperature of the classroom, in \u00b0C.',
              solution: [
                'Sol. Ask whether the possible values are counted in steps (discrete) or flow through an interval (continuous).',
                '(a) Siblings: 0, 1, 2, 3, ... \u2014 whole steps only: DISCRETE. (b) Bag mass: a reading like 4.13 kg is as possible as 4.1 kg \u2014 the scale flows: CONTINUOUS.',
                '(c) Shoe size: 5, 5.5, 6, 6.5 \u2014 fixed steps of half a size with no value between them: DISCRETE (the honest borderline, decided by the half-step recording convention).',
                '(d) The time to run 100 m: a stopwatch reading like 14.82 s can be refined indefinitely \u2014 CONTINUOUS. (e) School days in a year: counted whole \u2014 DISCRETE.',
                '(f) Classroom temperature in \u00b0C: flows along the thermometer\u2019s scale \u2014 CONTINUOUS (and at interval level, not ratio: 0 \u00b0C is not \u201cno temperature\u201d).',
                'Hence discrete: (a), (c), (e); continuous: (b), (d), (f).',
              ],
              answer: 'discrete: siblings, shoe size, school days; continuous: bag mass, 100 m time, classroom temperature',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A survey codes travel mode as 1 = bus and 2 = walk. Of the 40 sampled students, 24 travel by bus and 16 walk. A report computes the mean code $(24 \\times 1 + 16 \\times 2)/40 = 1.4$ and announces \u201cthe mean travel mode is 1.4\u201d. Diagnose the error and give the honest summary.',
              solution: [
                'Sol. Check the arithmetic first, because the error is not there: $24 \\times 1 + 16 \\times 2 = 24 + 32 = 56$, and $56/40 = 1.4$ \u2014 the computation is flawless.',
                'Now check the GRAMMAR: travel mode is nominal \u2014 named categories with no order \u2014 and a mean requires values whose sizes mean something. The codes 1 and 2 are labels, not amounts.',
                'The proof that the number is empty: reverse the coding (1 = walk, 2 = bus) and the very same students give $(24 \\times 2 + 16 \\times 1)/40 = 64/40 = 1.6$ \u2014 the \u201cmean travel mode\u201d moved from 1.4 to 1.6 although not one student changed how they travel. A statistic that moves when only the labels move describes the labels, not the world.',
                'The honest summary of nominal data is the MODE with its count: 24 of the 40 sampled students \u2014 that is $24/40 = 0.60 = 60\\%$ \u2014 travel by bus, so the modal travel mode is bus.',
                'Hence the diagnosis: a mean of nominal codes, arithmetic without meaning; the honest read: modal travel mode bus, 24 of 40.',
              ],
              answer: 'the mean of nominal codes is meaningless \u2014 1.4 names no travel mode (recode and it becomes 1.6); the honest summary is the mode: bus, 24 of 40 = 60%',
            },
            {
              q: 'A famous magazine poll meant to predict a national election drew its sample from its own subscriber and directory lists, received about 2.4 million ballots back \u2014 and called the wrong winner. Name the trap, explain why the huge size did not save the poll, and prescribe one cure.',
              solution: [
                'Sol. Identify the frame before counting anything: the sample was drawn from the magazine\u2019s lists \u2014 subscribers, car registrations, telephone directories \u2014 not from the nation\u2019s voters.',
                'The trap is UNDERCOVERAGE: a sampling frame that fails to list the whole population. In a depression decade, the voters who owned neither car nor telephone were simply absent from the frame \u2014 no draw from it could ever have reached them.',
                'Why size cannot save it: the 2.4 million returned ballots are 2.4 million witnesses from the SAME short frame. Precision about the frame grows with the count; the blindness to everyone outside the frame does not shrink with it. A sample of millions from a short frame still loses to the coverage condition.',
                'The cure is one sentence: rebuild the frame to cover the whole population \u2014 for an election, the electoral register \u2014 and then draw from it at random, every voter holding the same chance.',
                'Hence: the trap is undercoverage; the size was effort spent precisely; the cure is a full-coverage frame plus the random draw.',
              ],
              figures: [
                {
                  caption: 'The Digest-style frame: inside the panel, the sample of orange dots crowds the listed corner \u2014 car registrations and telephone directories \u2014 while the greyed dots mark the voters the frame never listed. About 2.4 million ballots, all from the corner; the rest of the country had probability zero of being asked.',
                  svg: stat1AS3({
                    aria: 'A Digest-style undercoverage panel: a large frame rectangle containing an ellipse where forty orange dots cluster in the listed corner beside twenty greyed dots, labelled undercoverage, whole districts absent.',
                  }),
                },
              ],
              answer: 'undercoverage \u2014 the frame (car registrations and telephone directories) omitted much of the population, and no sample size repairs a short frame; the cure is a full-coverage frame (the electoral register) plus a random draw',
            },
            {
              q: 'Apply the levels of measurement: classify (a) height in centimetres; (b) temperature in \u00b0C; (c) letter grades A, B, C; (d) travel mode (bus, walk, car, cycle) \u2014 justifying (a) and (b) by the zero test.',
              solution: [
                'Sol. Run each variable down the levels: name only (nominal), rank only (ordinal), distance (interval), distance and ratio (ratio).',
                '(a) Height in centimetres: differences are numbers AND the zero is true \u2014 0 cm is no height \u2014 so ratios mean what they say (170 cm is twice 85 cm): RATIO.',
                '(b) Temperature in \u00b0C: differences are numbers (20 \u00b0C is 5 \u00b0C warmer than 15 \u00b0C), but the zero is a convention \u2014 0 \u00b0C is not \u201cno temperature\u201d \u2014 so 20 \u00b0C is NOT twice 10 \u00b0C: INTERVAL.',
                '(c) Letter grades: A ranks above B ranks above C, but the distance from B to A is not a number: ORDINAL. (d) Travel mode: names with no order at all: NOMINAL.',
                'Hence ratio, interval, ordinal, nominal \u2014 and the zero test is what separates the top two levels: a true zero buys ratios; a conventional zero buys only differences.',
              ],
              answer: 'height: ratio; temperature in \u00b0C: interval; letter grades: ordinal; travel mode: nominal',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style (JEE Main register). \u201cA sample of 40 students drawn from a school of 800 has mean height 164.5 cm...\u201d Before any computation: identify the population, the sample, the parameter and the statistic, and state exactly what the 164.5 cm estimates.',
              solution: [
                'Sol. JEE word problems open with a frame sentence exactly like this one, and the marks for reading it are earned before any formula appears.',
                'The POPULATION: all 800 students of the school \u2014 the whole group the question is about. The SAMPLE: the 40 students drawn, the part actually observed.',
                'The PARAMETER: $\\mu$, the true mean height of all 800 \u2014 fixed, unknown, the target. The STATISTIC: $\\bar{x} = 164.5$ cm, computed from the 40 \u2014 known, and different for every sample.',
                'What the 164.5 cm estimates: $\\mu$, and nothing more precise \u2014 it is the sample\u2019s witness about the population\u2019s mean, not a measurement of it.',
                'Hence, one line each: population = the 800; sample = the 40; parameter = \u03bc, unknown; statistic = x\u0304 = 164.5 cm, the estimate of \u03bc. Only now may the computation begin.',
              ],
              answer: 'population: all 800 students; sample: the 40 drawn; parameter: \u03bc, the unknown population mean; statistic: x\u0304 = 164.5 cm, which estimates \u03bc',
            },
            {
              q: 'Exam-style (digital-SAT register). A sample of 40 of the 800 students of a school has mean height 164.5 cm. Which statement is justified? (i) The mean height of all 800 students is exactly 164.5 cm. (ii) 164.5 cm describes the sample, and serves as an estimate of the school\u2019s mean height. (iii) Since 5% of the school was measured, the school\u2019s mean is 5% of 164.5 cm.',
              solution: [
                'Sol. This is the SAT\u2019s scope error in its natural habitat: statements about the POPULATION dressed as facts, when the number computed describes the SAMPLE.',
                'Statement (i) claims exact knowledge of \u03bc \u2014 but only 40 of the 800 were measured, 760 were not, and another honest 40 would give another 164-something: unjustified.',
                'Statement (ii) is the honest grammar: 164.5 cm is a statistic of the sample of 40, used as the estimate of the school\u2019s mean height \u03bc: JUSTIFIED.',
                'Statement (iii) is a category error wearing arithmetic: the sample fraction $40/800 = 0.05 = 5\\%$ says how many were measured, not how a mean scales \u2014 means do not shrink by the fraction measured.',
                'Hence statement (ii) \u2014 the only claim the clipboard licenses.',
              ],
              answer: 'statement (ii): 164.5 cm describes the sample of 40 and serves as the estimate of the school\u2019s mean height',
            },
            {
              q: 'Why is counting every mango tree in one orchard a population study, while learning about the nation\u2019s mango trees requires a sample? Answer in terms of populations, frames and feasibility \u2014 framing, not arithmetic.',
              solution: [
                'Sol. The population is fixed by the QUESTION, not by the biology: ask \u201chow many mango trees in THIS orchard?\u201d and the population is the orchard\u2019s trees \u2014 finite, bounded, listed on the owner\u2019s plan.',
                'That population is reachable: a surveyor with a clipboard can walk every row, tag every trunk, and observe every member. The census is feasible, exact, and worth its cost \u2014 a population study in the strict sense, like the librarian\u2019s shelves.',
                'Now ask \u201chow healthy are the nation\u2019s mango trees?\u201d and the population is millions of trees across thousands of orchards, smallholdings and courtyards \u2014 partly unregistered, certainly unlistable in any practical frame.',
                'A census of that population fails on every axis at once: cost, speed, and reachability \u2014 no register lists every courtyard tree. The honest option is a sample from the best available frame, drawn so that every tree the frame lists holds the same chance of inclusion.',
                'Hence the contrast is not size but ENUMERABILITY: the orchard is a population a census can cover; the nation\u2019s trees are a population only a well-framed sample can witness \u2014 and any report must say which of the two its number describes.',
              ],
              answer: 'the orchard\u2019s trees are a finite, enumerable population, so a census is feasible and exact; the nation\u2019s trees are too many and too dispersed to enumerate, so a sample from the best available frame is the only honest instrument',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Essay. Argue, via the every-member-equal-chance principle, that a random sample of 40 is a fairer estimator of the school\u2019s mean height than a convenience 40 from the library corner \u2014 and state exactly what fairness does and does not guarantee.',
              solution: [
                'Sol. Set up the two methods as PROCEDURES, then compare what each procedure tends to produce \u2014 fairness is a property of the procedure, not of any one sample.',
                'The random draw: all 800 names in the frame, 40 drawn by lot, so each student\u2019s inclusion probability is $40/800 = 0.05$ \u2014 the same 5% for every student, tall or short, library-lover or playground regular.',
                'Equal chances mean no systematic exclusion: no subgroup of the school \u2014 no age band, no height band, no crowd with a habit \u2014 is shut out by the method itself, so no characteristic is systematically over- or under-represented. That absence of systematic tilt is precisely what an unbiased procedure IS.',
                'The convenience 40 from the library corner: inclusion probability is near one for habitual Monday-morning library-goers and near zero for everyone else. The method prefers a crowd with habits, and for any question that touches those habits (reading time, indoor-ness, even height if the corner happens to be one exam class) the sample mean tilts the same way, sample after sample: bias.',
                'The honest hedge: fairness of the procedure guarantees that NO single sample mirrors the school \u2014 a random 40 can land unluckily and tilt by chance. What it guarantees is that the tilt has no direction baked in: over many draws the errors cancel, which is exactly what a biased method cannot claim. Hence the random 40 is the fairer estimator \u2014 process fairness, never single-sample perfection.',
              ],
              answer: 'the random draw gives every one of the 800 an equal 5% chance, so no subgroup is systematically excluded; the corner draw does not \u2014 fairness of the process, never perfection of any one sample, is the guarantee',
            },
            {
              q: 'Two different random samples of 40 students are drawn from the same school of 800. The first gives a sample mean of 164.5 cm; the second gives 165.8 cm. Explain why neither sample is \u201cwrong\u201d, and what the two numbers together illustrate.',
              solution: [
                'Sol. Check each sample\u2019s honesty before touching the numbers: both were drawn at random from the full register, so every student held the same 1-in-20 chance in both draws \u2014 no short frame, no favoured corner.',
                'Each sample is a different 40 of the 800 \u2014 different witnesses, each with its own clipboard: the first carries heights summing to $40 \\times 164.5 = 6580$ cm; the second carries heights summing to $40 \\times 165.8 = 6632$ cm.',
                'The parameter \u03bc is ONE fixed number \u2014 the mean height of all 800 \u2014 and it did not move between the two draws. What moved is the STATISTIC: the sample mean is a function of the sample, and the samples differ.',
                'Neither is \u201cwrong\u201d: wrong would be a mis-drawn frame (bias \u2014 a systematic tilt, sample after sample in the same direction) or an arithmetic slip. Two honest random samples giving two means is not error; it is SAMPLING VARIABILITY \u2014 the wobble this lesson named and Chapter 5 will measure.',
                'Hence the two numbers together illustrate the deepest grammar of the subject: parameters are fixed, statistics vary, and the variation of honest statistics around the parameter is the raw material of inference.',
              ],
              answer: 'each is an honest random draw; the parameter \u03bc is fixed while the statistic varies from sample to sample \u2014 164.5 cm and 165.8 cm are sampling variability, not error',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design a sampling plan for a survey of the school canteen\u2019s food quality: name the population, the frame, the draw, and one safeguard against each of the three traps (convenience sampling, undercoverage, and the mean-of-codes fraud).',
              solution: [
                'Sol. Fix the question first: \u201chow satisfied is the school with the canteen?\u201d \u2014 so the POPULATION is all 800 students (the canteen\u2019s customers), not \u201cthe students who buy lunch\u201d, which would quietly change the question.',
                'The FRAME: the official register of 800, updated this week \u2014 and the update is the undercoverage safeguard: the forty new admissions are entered BEFORE the draw, so the frame lists all of the population. A draw from a stale list of 760 would be perfectly fair to the wrong group.',
                'The DRAW: 40 register numbers by lot (a shuffled spreadsheet column is a hat) \u2014 the anti-convenience safeguard: no surveyor\u2019s friends, no corridor crowd, every student the same 1-in-20 chance. Drawing at arm\u2019s length from the register is exactly what makes the scatter of the honest-hat panel.',
                'The QUESTIONNAIRE safeguard against the code-mean fraud: satisfaction is recorded on an ordinal scale and reported by its MEDIAN and its bar chart \u2014 never by a mean of numeric codes \u2014 so the Caution box\u2019s lesson (the \u201cmean code\u201d that names nothing) is applied before the data even exists.',
                'Hence the plan: population all 800; frame the updated register; draw 40 by lot; report the median and its bar chart \u2014 one named safeguard per trap, each checkable by an auditor who reads the plan cold.',
              ],
              answer: 'population: all 800 students; frame: the register updated with the new admissions (the undercoverage safeguard); draw: 40 by lot from the register (the convenience safeguard); report: the median and bar chart of the ordinal scale, never a mean of codes (the code-fraud safeguard)',
            },
            {
              q: 'Derive the instrument ceiling: argue from the mean-of-codes fraud why nominal data caps at the mode (and the bar chart), and state what each higher level of the tree unlocks.',
              solution: [
                'Sol. The claim to prove: for NOMINAL data, every legitimate summary must be invariant under relabelling \u2014 unchanged when the names are renamed \u2014 and the mean fails this test, so the mode is the ceiling.',
                'The fraud as a proof device: with 24 bus (code 1) and 16 walk (code 2) of 40, the mean code is $56/40 = 1.4$; relabel (bus 2, walk 1) and the same students give $64/40 = 1.6$. The data did not change \u2014 only the arbitrary labels did \u2014 so the \u201cmean\u201d measures the labelling, not the world. Any statistic that moves under relabelling is disqualified for nominal data.',
                'What survives relabelling: the COUNTS. Rename bus to \u201croute A\u201d and walk to \u201cambulation\u201d, and 24 of 40 is still 24 of 40 \u2014 frequencies are label-invariant. The maximum frequency (the mode) and the picture of the frequencies (the bar chart) are therefore the strongest summaries nominal data licenses.',
                'What each higher leaf unlocks: ORDINAL data adds a genuine order, and the median \u2014 a rank read, needing no distances \u2014 becomes available alongside the mode. DISCRETE and CONTINUOUS data add true distances, and the mean (which needs differences that mean something) finally joins the toolkit, with the histogram to picture the scale.',
                'Hence the ceiling is a theorem of invariance: nominal caps at the mode because the mode \u2014 unlike the mean, 1.4 one moment and 1.6 the next \u2014 cannot be moved by a renaming. The type-to-instrument table is not convention; it is consequence.',
              ],
              answer: 'a nominal mean is not label-invariant (recode and 1.4 becomes 1.6) while frequencies are \u2014 so nominal data caps at the mode and the bar chart; ordinal unlocks the median; quantitative unlocks the mean',
            },
          ],
        },
      ],
    },
  ],
}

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

export const lessonStat103: Lesson = {
  id: 'stat-reading-shape-before-numbers',
  number: '1.3',
  title: 'Reading Shape before Numbers',
  concepts: [
    'symmetric distribution',
    'right skew',
    'left skew',
    'modality: unimodal, bimodal, uniform',
    'outlier',
    'tail',
    'mean-median position under skew',
    'shape-first discipline',
  ],
  objectives: [
    'Name the shape of a distribution from its plot — symmetric, right-skewed, left-skewed — by locating the TAIL, never the peak',
    'Predict and check the mean-median order under each shape, and quote the centre the shape justifies',
    'Count modes (unimodal, bimodal, uniform) and read a real histogram and dot plot aloud in exam language',
    'Price an outlier\'s effect on the mean with the shift bound $\\frac{v - \\bar{x}}{n+1}$, and say why the median resists',
    'Run the shape-first checklist on any new dataset before computing a single centre',
  ],
  prerequisites: ['stat-frequency-distributions-and-their-graphs', 'fm-reading-graphs-critically'],
  sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'hkedb-m1-curriculum', 'collegeboard-ap-statistics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation — two streets, one average                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two streets, one average' },
    {
      kind: 'para',
      text: 'Two buyers set out to find a house. Street A and street B each advertise the same average price — say fifty lakh — and on paper the two streets look identical. But walk down them. Street A is a row of similar plots: every house within a few lakh of the next, one modest hump of prices in the middle and nothing strange at either end. Street B is mansions next to huts: a cluster of small houses at the low end, an empty stretch in the middle where nothing sells, and a cluster of mansions at the high end. The average agrees. The streets could not be more different. A buyer who trusted the number alone would be misled twice — once about the neighbours, and once about what their own budget buys.',
    },
    {
      kind: 'para',
      text: 'This is the lesson of the whole chapter in one image: BEFORE any centre is computed, LOOK. The histogram, the frequency polygon and the dot plot of Lesson 1.2 are not decorations that follow the arithmetic — they are the first act of the analysis. The picture answers questions the numbers cannot touch: where does the data pile up, does it lean, does it lean in one direction or sit balanced, are there two separate crowds instead of one, is there a lone value marooned far from the pack? Those answers — the SHAPE of the distribution — decide which summary numbers mean what, and this lesson teaches you to read them on sight.',
    },
    {
      kind: 'para',
      text: 'The plan is short and cumulative. First the vocabulary: symmetric, right-skewed, left-skewed, unimodal, bimodal, uniform, and the outlier — each defined formally, each tied to a picture you will learn to name in one glance. Then the payoff: under each shape, where do the two centres of *Mean, Median and Mode* (Foundation Mathematics 10.4) sit relative to each other, and why does the long tail drag the mean but leave the median almost untouched? The graph-honesty craft of *Reading Graphs Critically* rides throughout: a shape read is only as good as the plot it is read from, so the axes, the class widths and the sample size are read first, exactly as Lesson 1.2 trained you to do.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the shape vocabulary, defined                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The shape vocabulary, defined' },
    {
      kind: 'para',
      text: 'Shape talk needs five words and one discipline. The words describe what the eye sees in a histogram or dot plot; the discipline — boxed below, because every examination punishes its violation — is that SKEW IS NAMED BY THE TAIL, never by the peak. We define each term for a distribution displayed as a histogram in equal-width classes, which is the form Lesson 1.2 built; the same words apply verbatim to dot plots and frequency polygons.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Symmetric distribution',
      text: 'A distribution is said to be SYMMETRIC about a value $c$ if the frequencies on either side of $c$ mirror each other: every observation at $c + d$ is matched by an observation at $c - d$, for every distance $d$. Thus, $f(c - d) = f(c + d)$ for all $d$ — fold the histogram along the vertical line at $c$ and the two halves coincide. The fold value $c$ is called the CENTRE of the distribution.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Skewness: right and left',
      text: 'A distribution is said to be RIGHT-SKEWED, or POSITIVELY SKEWED, if one tail runs out to the right toward the high values while the bulk of the data piles up on the left; it is LEFT-SKEWED, or NEGATIVELY SKEWED, if the tail runs left toward the low values while the bulk piles up on the right. Thus, in a right-skewed distribution the HIGH values are the stragglers, and in a left-skewed distribution the LOW values are the stragglers. The TAIL is the thin, long run of uncommon values on one side of the hump — the part of the histogram that thins out slowly to the axis.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Caution — the naming discipline: name the skew by the tail',
      text: 'Students name skew by the peak and lose the mark. The income curve\'s hump sits on the LEFT, but its skew is RIGHT, because the TAIL — the millionaires strung out along the axis — runs right. Ask: which way do the stragglers run? The stragglers are the tail; the tail names the skew. A right-skewed distribution has its hump left of centre, a left-skewed distribution has its hump right of centre, and a moment spent checking the tail (not the hump) settles the name every time.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Modality and uniformity',
      text: 'A distribution is said to be UNIMODAL if it has a single clear peak — one dominant class or value; BIMODAL if it has two separated peaks; and UNIFORM if every class carries (nearly) the same frequency, so the histogram is a flat slab with no peak at all. Thus, modality counts the HUMPS, and it is independent of skewness: a bimodal distribution can be symmetric (two equal humps, one either side of the centre) or lopsided (one tall hump, one small one).',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Outlier',
      text: 'An observation is said to be an OUTLIER if it lies far from the pack formed by the remaining observations — a value that visibly separates from the body of the plot. Thus, an outlier is a judgement about DISTANCE from the pack, and there is no universal cutoff in this chapter: what counts as far depends on the scale and the context. Chapter 3 makes the judgement formal with the $1.5 \\times \\text{IQR}$ rule; here the eye, honestly applied to a good plot, is the instrument.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Symmetric distribution', def: 'A distribution whose frequencies mirror about a centre $c$: every value at $c + d$ is matched by one at $c - d$. The fold line sits at the middle of the data.' },
        { term: 'Right skew', def: 'A distribution whose tail runs right toward the high values while the hump sits left of centre — also called positive skew. Incomes and house prices are the classic witnesses.' },
        { term: 'Left skew', def: 'A distribution whose tail runs left toward the low values while the hump sits right of centre — also called negative skew. Easy test scores and product lifetimes near a hard ceiling are witnesses.' },
        { term: 'Tail', def: 'The thin, long run of uncommon values trailing away from the hump on one side of a distribution. The tail, not the hump, names the skew.' },
        { term: 'Unimodal', def: 'Having a single dominant peak — one clear hump in the histogram or dot plot.' },
        { term: 'Bimodal', def: 'Having two separated peaks; often the signature of two populations mixed into one dataset.' },
        { term: 'Uniform', def: 'Having every class carry nearly the same frequency — a flat histogram with no peak and no tail.' },
        { term: 'Outlier', def: 'An observation lying far from the pack of the rest — a lone value visibly separated from the body of the plot; formal cutoffs arrive with the $1.5 \\times \\text{IQR}$ rule in Chapter 3.' },
      ],
    },
    {
      kind: 'para',
      text: 'One more habit before the pictures. Shape words describe the DISTRIBUTION, not the dataset\'s arithmetic: a histogram with equal class widths is the honest canvas for them, and a change of class width can change the apparent smoothness of the picture (Lesson 1.2\'s class-count rules). When you report a shape, report it from a properly built plot and say what plot you read — histogram, dot plot or polygon. That sentence-level honesty is exactly the craft *Reading Graphs Critically* taught, and examiners read it as fluency.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the shape gallery                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The shape gallery' },
    {
      kind: 'para',
      text: 'The five shapes you must recognise on sight are collected below, each drawn from an explicit computed list of knots — no freehand curves. Read each panel the disciplined way: find the hump, find the tail, name the skew by the tail.',
    },
    {
      kind: 'figure',
      caption: 'The shape gallery: five mini-panels on shared mini-axes. (i) A symmetric hump — the fold at the centre matches, no tail worth naming. (ii) Right skew — the hump sits left, the tail runs right toward the high values. (iii) Left skew — the mirror image: the hump sits right, the tail runs left. (iv) A bimodal shape — two separated humps with a valley between them. (v) A uniform slab — every class as frequent as the next, no hump, no tail.',
      svg: stat1CGallery('Five mini panels on shared mini axes: a symmetric hump, a right-skewed shape with the tail running right, a left-skewed shape with the tail running left, a bimodal shape with two humps, and a uniform flat shape.'),
    },
    {
      kind: 'para',
      text: 'For example, the gallery reads aloud like this:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) symmetric — the frequencies climb to a single peak at the centre and fall away evenly; the left half is the mirror of the right half, and neither tail is longer than the other;',
        '(ii) right skew — a fast climb on the left, a slow thinning fall to the right; the stragglers run right, so the skew is RIGHT even though the hump sits left;',
        '(iii) left skew — the mirror: a slow climb from the left, a fast fall on the right; the stragglers run left, so the skew is LEFT even though the hump sits right;',
        '(iv) bimodal — two humps with a genuine valley between them, the fingerprint of two crowds mixed into one dataset;',
        '(v) uniform — a flat slab: no hump to climb, no tail to trail, every class as common as every other.',
      ],
    },
    {
      kind: 'para',
      text: 'Real data rarely matches a gallery panel exactly, and the honest read says so: a histogram is "roughly symmetric with a mild single peak", or "right-skewed with a long thin tail", or "bimodal with a dominant lower peak". The words *roughly*, *mild*, *dominant* are not hedging — they are the read. Shape is a judgement communicated precisely, not a multiple-choice stamp.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the datasets priced                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The datasets priced: symmetry, right skew, left skew' },
    {
      kind: 'para',
      text: 'Now the numbers. Three small datasets — one symmetric, one right-skewed, one left-skewed — are priced in full, and every value below is verified by the chapter\'s pin engine before it reaches this page. Watch how the relationship between the mean and the median behaves under each shape; that relationship is the lesson\'s engine.',
    },
    {
      kind: 'para',
      text: 'SYMM is eighteen observations: $41, 44, 46, \\ldots, 66, 69$, spread evenly either side of 55. The sum is $990$ over $n = 18$, so the mean is $\\bar{x} = 990/18 = 55$; the 9th and 10th sorted values are 54 and 56, so the median is $(54 + 56)/2 = 55$. The two centres COINCIDE — and that is no accident. Subtract the mean from every value and the deviations come out $-14, -11, -9, -7, -6, -5, -3, -2, -1$ and then $+1, +2, +3, +5, +6, +7, +9, +11, +14$: every negative deviation is cancelled, one for one, by a positive deviation of the same size. The deviations MIRROR, the sum of deviations is exactly zero, and the mean sits on the fold. Symmetry\'s signature is $\\bar{x} = \\text{median}$.',
    },
    {
      kind: 'para',
      text: 'INCOME is twenty monthly incomes in thousand INR: $12, 14, 15, 16, 18, 20, 22, 25, 28, 30, 35, 42,$ $50, 65, 85, 110, 150, 240, 420, 900$. The sum is $2297$, so $\\bar{x} = 2297/20 = 114.85$; the 10th and 11th sorted values are 30 and 35, so the median is $(30 + 35)/2 = 32.5$. Thirteen of the twenty incomes sit at or below 50 — a crowded, ordinary hump — while seven values straggle right, and the stragglers are enormous: the top three alone (240, 420 and 900) sum to $1560$, which is MORE THAN HALF of the entire total of 2297. The mean, which counts every rupee, is dragged up to three and a half times the median ($114.85/32.5 \\approx 3.5$). The median, which counts only positions, stays at 32.5 — a typical income in a street where the AVERAGE income describes nobody.',
    },
    {
      kind: 'para',
      text: 'LEFTSKEW is ten scores on an easy-marks test: $1, 2, 3, 5, 6, 8, 9, 10, 10, 10$. The sum is 64, so $\\bar{x} = 6.4$; the 5th and 6th sorted values are 6 and 8, so the median is 7. Most of the class is piled at the top — the hump sits right, against the ceiling of 10 — while a small tail of low scores (1, 2, 3) runs left. Those few low values drag the mean DOWN below the median: $6.4 < 7$. Apply the naming discipline and check it against the law: the tail runs left, the skew is LEFT, and indeed the mean sits left of the median.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The law: mean-median position under skew',
      text: 'Under RIGHT skew the mean sits RIGHT of the median — the long right tail drags it; under LEFT skew the mean sits LEFT of the median; under symmetry the two coincide. The reason is the seesaw of Lesson 10.4: the mean balances the DEVIATIONS, so a few very distant values pull it hard toward themselves, while the median balances the COUNTS, so the same values nudge it one position at most. HONEST NOTE: this is an empirical guide, not a theorem — small samples and odd shapes can break it — and the exact relation between the two centres and the mode is Chapter 2\'s empirical formula, which this lesson only names as a forward glance.',
    },
    {
      kind: 'formula',
      name: 'The symmetry signature',
      latex: '\\text{symmetric data: } \\bar{x} = \\text{median}',
      note: 'Mirrored deviations pair to zero, so the balance point lands exactly on the fold — the fastest symmetry check available: compute both centres and compare.',
    },
    {
      kind: 'formula',
      name: 'The skew law (the empirical guide)',
      latex: '\\text{right skew: } \\bar{x} > \\text{median}; \\quad \\text{left skew: } \\bar{x} < \\text{median}',
      note: 'The tail drags the mean toward itself and leaves the median nearly unmoved. A guide, not a theorem — but a reliable one for the shapes of this chapter.',
    },
    {
      kind: 'derivation',
      title: 'The symmetry signature proved',
      statement: 'Prove that if a dataset\'s deviations from a value $c$ mirror exactly — every observation at $c - d$ matched by one at $c + d$ — then the mean equals the median, both equal to $c$.',
      steps: [
        { label: 'Set up the deviations', formula: 'd_i = x_i - c', explanation: 'Subtract the candidate fold value $c$ from every observation. SYMM\'s deviations from 55 are exactly $-14, -11, -9, -7, -6, -5, -3, -2, -1,$ $+1, +2, +3, +5, +6, +7, +9, +11, +14$ — eighteen numbers in nine mirrored pairs.' },
        { label: 'Pair the deviations', formula: '\\sum_{i=1}^{n} d_i = 0', explanation: 'Mirroring means each negative deviation $-d$ has a partner $+d$, and any value at $c$ itself contributes 0. Every pair cancels, so the deviation sum is exactly zero — check SYMM: the eighteen deviations above add to 0.' },
        { label: 'Recover the mean', formula: '\\bar{x} = c + \\frac{1}{n}\\sum d_i = c', explanation: 'Since $\\bar{x} = c + (1/n)\\sum d_i$ and the sum vanishes, the mean lands exactly on the fold: for SYMM, $\\bar{x} = 55$.' },
        { label: 'Recover the median', formula: '\\text{median} = c', explanation: 'Mirroring also balances the COUNTS: as many observations lie below $c$ as above, so the middle position — or the middle pair — lands at $c$. For SYMM the 9th and 10th sorted values are 54 and 56, whose average is 55.' },
      ],
      result: 'Thus, mirrored deviations force $\\bar{x} = \\text{median} = c$: the mean sits on the fold, the median sits on the fold, and the two centres coincide. This is symmetry\'s signature — and it is an if-and-only-if for exact mirrors.',
    },
    /* -------------------------------------------------------------- */
    /* 5. where the mean sits under skew                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Where the mean sits under skew: the dragging picture' },
    {
      kind: 'para',
      text: 'The law is easiest to own as a picture. Take the three priced datasets, draw one axis for each, and mark the two centres on the axis: the median as a teal dot, the mean as an orange dot. Under symmetry the two marks land on the same spot. Under right skew the mean mark sits RIGHT of the median mark — pulled along the axis toward the tail, exactly as the amber arrow shows. Under left skew the mean mark sits LEFT of the median mark, dragged down-axis by the few low stragglers.',
    },
    {
      kind: 'figure',
      caption: 'The mean-median position trio. Top: SYMM — the teal median dot and the orange mean ring coincide at 55; symmetry\'s signature. Middle: INCOME — the median mark at 32.5 sits inside the crowded hump while the mean mark at 114.85 is dragged 82.35 units right along the axis by the tail (the axis runs all the way to 900, and both centres hug the left — that hug IS the right skew). Bottom: LEFTSKEW — the mean mark at 6.4 sits left of the median mark at 7; the drag is small (0.6 marks) but its direction is the tail\'s, unfailingly.',
      svg: stat1CTrio('Three axis panels: symmetric data with the mean and median marks coinciding at 55; right-skewed incomes with the mean mark at 114.85 sitting right of the median mark at 32.5 and an amber arrow showing the tail dragging the mean right; left-skewed scores with the mean mark at 6.4 sitting left of the median mark at 7 and an amber arrow showing the low tail dragging the mean left.'),
    },
    {
      kind: 'para',
      text: 'Notice what the middle panel does NOT show: any suggestion that 114.85 is a "typical" income. On the 0-to-900 axis the mean sits in empty territory — beyond 110 of the twenty values, because the tail\'s far members (240, 420, 900) pull it there. The median sits inside the crowd. THAT is the practical meaning of the skew law: under right skew the mean describes the arithmetic of the total, while the median describes a person; under left skew the same split runs the other way. Which centre to QUOTE is therefore not a taste — it is a consequence of the shape, and the shape is read first.',
    },
    /* -------------------------------------------------------------- */
    /* 6. modality                                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Modality: unimodal, bimodal, uniform' },
    {
      kind: 'para',
      text: 'Symmetry and skew ask which WAY the data leans; modality asks HOW MANY crowds it contains. The chapter\'s running example is UNIMODAL: the 40 heights of Lesson 1.2, grouped into classes 150–154 up to 175–179, carry frequencies $3, 6, 11, 12, 6, 2$. The bars climb to a single dominant peak — the class 165–169 with $f = 12$, thirty per cent of the whole sample — and fall away on either side. One hump, one crowd: everyone in the sample belongs to the same broad middle, and the centre machinery of Chapter 2 can be aimed at it with a clear conscience.',
    },
    {
      kind: 'figure',
      caption: 'The 40 heights read shape-first. The peak class 165–169 (highlighted) carries $f = 12$ of 40; the neighbouring frequencies 11 and 6 fall away evenly, and the mirror pairs (3, 2), (6, 6), (11, 12) sit within one value of each other. The verdict: roughly symmetric, unimodal, no outliers — the cleanest possible ground for the centre-and-spread machinery of Chapter 2.',
      svg: stat1CHist('A histogram of forty heights in six classes from 150 to 179 with frequencies 3, 6, 11, 12, 6 and 2; the peak class 165 to 169 is highlighted carrying 12 of the 40 values, and the bars fall away evenly on either side.'),
    },
    {
      kind: 'para',
      text: 'BIMODAL is the shape of two crowds in one dataset, and the chapter\'s witness is the 28-student quiz of Lesson 1.2. Its dot plot rises to a peak at score 6 — six students — and again at score 7 — six students — with thinner bars either side. Two humps, one valley between them, and a tie at the top: both 6 and 7 occur exactly six times, so the dataset has two modes of equal height. The honest note: equal peaks are a coincidence of the tie, and real data more often shows a DOMINANT mode with a smaller secondary hump — the read is "bimodal, with the lower peak dominant", or whatever the plot actually says. Notice also what the two peaks do to the centres here: the mean and median both come to $6.5$, exactly halfway between the twin humps — in a symmetric bimodal shape the centres land in the valley, describing nobody.',
    },
    {
      kind: 'para',
      text: 'The real-world bimodal story is told with numbers kept honest. The Old Faithful geyser in Yellowstone, documented in the US National Park Service\'s open eruption logs, has eruption durations that cluster near ABOUT two minutes and ABOUT four to four-and-a-half minutes — two humps, one short and one long, with few eruptions in between. Plot a season of durations and the bimodal shape is unmistakable; the cause is the geyser\'s own plumbing, which finishes an eruption in one of two characteristic ways. The lesson generalises: a bimodal shape is a QUESTION — "who are the two crowds?" — and the answer is usually a hidden mixture: two machines, two shifts, two teaching methods, two populations. Exercise 14 makes you argue it.',
    },
    {
      kind: 'para',
      text: 'UNIFORM is the shape with nothing to say about crowds: every class as frequent as every other, a flat slab. A fair die rolled 600 times gives a uniform dot plot — each face about 100 times — and the uniform shape is the signature of an unprejudiced mechanism. For the uniform family the mean and the median both sit at the centre of the range by symmetry, and there is no tail and no mode to speak of. It is the shape you must be able to name precisely so you can recognise when data FAILS to be it.',
    },
    /* -------------------------------------------------------------- */
    /* 7. outliers and the moving mean                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Outliers and the moving mean' },
    {
      kind: 'para',
      text: 'An outlier is a value far from the pack — and the right question about one is not "is it allowed?" but "WHICH centre does it move, and by how much?" The chapter\'s experiment prices this exactly. BASE is nine values clustered on 10: $8, 9, 9, 10, 10, 10, 11, 11, 12$. The sum is 90 over $n = 9$, so $\\bar{x} = 10$; the middle (5th) sorted value is 10, so the median is 10. Now add ONE outlier, the value 100, to make WITH: ten values summing to 190.',
    },
    {
      kind: 'para',
      text: 'Price the two centres after the addition. The mean: $\\bar{x} = 190/10 = 19$ — the single outlier has moved it from 10 to 19, an increase of 90 per cent. The median: with ten sorted values, the median is the average of the 5th and 6th, and those values are STILL 10 and 10 — the pack merely gained a distant eleventh position, so the median DOES NOT MOVE: 10 before, 10 after. One observation, added, moved one centre by +9 and the other by exactly 0. The bound below says the +9 was not luck — it was the largest shift a single new value could have produced.',
    },
    {
      kind: 'figure',
      caption: 'The outlier experiment. Top strip — BASE: nine values stacked at 8 through 12, the mean ring and median dot together at 10. Bottom strip — WITH: the same nine values (compressed scale, axis broken) plus the outlier 100 marooned at the right; the median mark stays at 10 while the mean mark slides right to 19. The amber arrow is the drag: +9 units, +90 per cent, from ONE value.',
      svg: stat1COutlier('Two dot strips: the first shows nine values 8 to 12 with the mean and median marks together at 10; the second adds the outlier 100 far to the right on a broken axis, the median mark stays at 10 while the mean mark slides right to 19.'),
    },
    {
      kind: 'formula',
      name: 'The outlier mean-shift bound',
      latex: '\\bar{x}_{\\text{new}} = \\bar{x} + \\frac{v - \\bar{x}}{n+1}',
      note: 'One new value $v$ added to $n$ observations shifts the mean by exactly $(v - \\bar{x})/(n+1)$ — pinned here: $(100 - 10)/10 = 9$, the move from 10 to 19. The median moves by at most half a position.',
    },
    {
      kind: 'derivation',
      title: 'The outlier mean-shift bound derived',
      statement: 'Show that adding a single new observation $v$ to $n$ observations with mean $\\bar{x}$ shifts the mean by exactly $(v - \\bar{x})/(n + 1)$, and check it on the WITH dataset.',
      steps: [
        { label: 'Write the old sum', formula: '\\sum x_i = n\\bar{x}', explanation: 'The definition of the mean rearranged: the old total is the old count times the old mean. For BASE: $9 \\times 10 = 90$.' },
        { label: 'Form the new sum', formula: '\\sum x_i + v = n\\bar{x} + v', explanation: 'Adding one value adds it to the total and one to the count. For WITH: $90 + 100 = 190$ over $n + 1 = 10$ values.' },
        { label: 'Divide by the new count', formula: '\\bar{x}_{\\text{new}} = \\frac{n\\bar{x} + v}{n+1}', explanation: 'The new mean, as a single fraction. For WITH: $(9 \\times 10 + 100)/10 = 190/10 = 19$.' },
        { label: 'Split off the shift', formula: '\\bar{x}_{\\text{new}} = \\bar{x} + \\frac{v - \\bar{x}}{n+1}', explanation: 'Subtract and add $\\bar{x}$ in the numerator: $n\\bar{x} + v = (n+1)\\bar{x} + (v - \\bar{x})$. The mean moves by exactly the new value\'s distance from the old mean, diluted by the new count.' },
        { label: 'Price it', formula: '\\frac{100 - 10}{9+1} = 9', explanation: 'The outlier sits 90 above the old mean, shared across ten values: a shift of exactly 9, taking $\\bar{x}$ from 10 to 19. The median cannot move more than half a position: the 5th and 6th of the ten sorted values are still 10 and 10, so it does not move at all.' },
      ],
      result: 'Thus, one added value moves the mean by $\\frac{v - \\bar{x}}{n+1}$ — large when $v$ is far from the pack — while the median, anchored to the middle positions, barely stirs. The craft conclusion: WHEN AN OUTLIER IS PRESENT, THE MEDIAN IS THE CENTRE THAT SURVIVES CONTACT.',
    },
    {
      kind: 'para',
      text: 'Two cautions complete the craft. First, an outlier is not automatically an ERROR: the 100 in WITH could be a mis-typed 10, or it could be the most important value in the dataset — the one customer who spends a hundred times the rest. The honest procedure is to INVESTIGATE, not to delete: a documented reason (a broken sensor, a wrong unit) justifies removal; no reason means the value stays and the median gets quoted. Second, deleting an outlier to move the mean is the oldest fraud in data reporting — the graph-honesty craft of *Reading Graphs Critically* applies to deletion exactly as it applies to axis truncation. Exercise 11 makes you argue both readings of the 100.',
    },
    /* -------------------------------------------------------------- */
    /* 8. one number cannot carry shape                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'One number cannot carry shape' },
    {
      kind: 'para',
      text: 'The opening\'s two streets can now be priced exactly. A_SHAPE is street A: $30, 35, 40, 45, 50, 50, 55, 60, 65, 70$ — one symmetric crowd across the centre, two houses at exactly 50. B_SHAPE is street B: $20, 25, 30, 30, 35, 65, 70, 70, 75, 80$ — five cheap houses, five mansions, nothing whatever between 35 and 65. Compute the centres of each. Street A: sum 500, $\\bar{x} = 50$; the 5th and 6th sorted values are 50 and 50, median 50. Street B: sum 500 again, $\\bar{x} = 50$; the 5th and 6th sorted values are 35 and 65, median $(35 + 65)/2 = 50$. Both streets: mean 50, median 50. A single centre — either centre — says the two streets are identical.',
    },
    {
      kind: 'figure',
      caption: 'The twin strips. Street A: ten dots in one symmetric cluster across 50 (two stacked at 50 itself). Street B: ten dots in two clusters at the ends — stacks at 30 and 70, an empty valley across the centre. Both strips carry the dashed 50-mark: the mean AND the median of both streets sit there. The numbers agree completely; the streets disagree completely.',
      svg: stat1CTwins('Two stacked dot strips on a shared value scale: street A shows ten house prices in a single symmetric cluster around 50 with two dots stacked at 50; street B shows ten prices in two separate clusters at the low and high ends with an empty valley across the centre; both strips carry a dashed mark at 50 where the mean and median of both streets sit.'),
    },
    {
      kind: 'para',
      text: 'The moral is the lesson\'s deepest one: a centre is a ONE-NUMBER summary, and one number cannot carry shape — two streets with identical means and identical medians can be as different as a suburb and a scandal. The cure is not a better number; it is the PLOT, read first. Anscombe\'s famous quartet makes the same point for two variables — four scatter plots with identical means, variances and correlation lines, and four utterly different stories — and it waits in Chapter 4 as this lesson\'s two-variable sequel. Meanwhile the working rule stands: compute the number AND look at the shape; quote the number only when the shape has signed off on it.',
    },
    {
      kind: 'formula',
      name: 'The shape-first read',
      latex: '\\text{plot} \\to \\text{tail} \\to \\text{centres} \\to \\text{modes} \\to \\text{outliers} \\to \\text{interpret}',
      note: 'The working order of this lesson as one revision card: the plot comes first, the interpretation last, and nothing in between is computed before the shape is named.',
    },
    /* -------------------------------------------------------------- */
    /* 9. the shape-first checklist                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The shape-first checklist' },
    {
      kind: 'para',
      text: 'Everything in this lesson compresses into a six-step working order — the discipline to run on any new dataset, in an examination or out of one. It takes less than a minute on a plotted distribution, and every step feeds the next.',
    },
    {
      kind: 'list',
      items: [
        'PLOT FIRST — build (or read) the histogram, dot plot or frequency polygon with honest classes, and read the axes before the bars: what is measured, in what units, over what range.',
        'NAME THE SKEW BY THE TAIL — find the hump, find the stragglers, and let the stragglers\' direction name the shape: symmetric, right-skewed, left-skewed.',
        'MARK BOTH CENTRES — compute the mean AND the median, place both on the plot mentally, and check the skew law: mean right of median under right skew, left under left skew, coincident under symmetry.',
        'COUNT THE MODES — one hump, two humps or a flat slab; if two, ask who the two crowds are.',
        'HUNT OUTLIERS — scan for values far from the pack; if one exists, price its pull on the mean with $(v - \\bar{x})/(n+1)$ and decide which centre survives contact.',
        'ONLY THEN INTERPRET — quote the centre the shape justifies, in the vocabulary of the shape, with the plot as evidence.',
      ],
    },
    {
      kind: 'para',
      text: 'Run it live on the 40 heights. Plot: the grouped histogram of Lesson 2, classes 150–154 to 175–179, frequencies $3, 6, 11, 12, 6, 2$. Tail: the two ends fall away almost evenly — mirror pairs (3, 2), (6, 6), (11, 12) — so the shape is ROUGHLY SYMMETRIC with a mild single peak; no tail worth naming. Centres: raw mean 164.5 and raw median 164.5, agreeing almost to the decimal — symmetry\'s signature confirmed. Modes: one, the class 165–169 at $f = 12$. Outliers: none — the extremes 150 and 179 sit one class-width from their neighbours at most. Interpret: a single crowd of heights, symmetric enough that the mean and the median are equally safe to quote — the read that lets Chapter 2\'s mean-and-median machinery run on this dataset without a caveat.',
    },
    /* -------------------------------------------------------------- */
    /* 10. worked illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked illustrations' },
    {
      kind: 'example',
      title: 'Read INCOME end to end: compute both centres, name the shape, and say which centre a newspaper should quote',
      steps: [
        'Sol. Compute the mean: the twenty incomes sum to $2297$, so $\\bar{x} = 2297/20 = 114.85$ thousand INR.',
        'Compute the median: the 10th and 11th sorted values are 30 and 35, so the median $= (30 + 35)/2 = 32.5$ thousand INR.',
        'Name the shape: thirteen of the twenty values sit at or below 50 while seven straggle out to 900 — the hump is left, the TAIL runs right, so the distribution is RIGHT-SKEWED.',
        'Check the law: the mean 114.85 sits far RIGHT of the median 32.5 — the long right tail has dragged it, exactly as the empirical guide predicts; the ratio is $114.85/32.5 \\approx 3.5$.',
        'Hence the quotation: the newspaper should quote the MEDIAN — "half the street earns 32.5 thousand or less" — because the mean 114.85 describes the arithmetic of the total, not a typical income; it sits beyond 18 of the 20 values.',
      ],
      answer: 'mean 114.85, median 32.5, right-skewed (tail right); quote the median',
    },
    {
      kind: 'example',
      title: 'Run the outlier experiment on BASE to WITH: price both centres before and after, and give the verdict',
      steps: [
        'Sol. Before: BASE $= 8, 9, 9, 10, 10, 10, 11, 11, 12$ has sum 90 over $n = 9$, so $\\bar{x} = 10$; the 5th sorted value is 10, so the median is 10.',
        'After: WITH adds the value 100, so the sum is 190 over $n = 10$ and $\\bar{x} = 19$.',
        'The median after: the 5th and 6th of the ten sorted values are still 10 and 10 — the outlier occupies the 10th position — so the median STAYS 10.',
        'Price the moves: the mean moved $+9$ (from 10 to 19, a 90 per cent rise), and the bound confirms it exactly: $(100 - 10)/(9 + 1) = 9$; the median moved $0$.',
        'Hence the verdict: one value moved one centre by ninety per cent and the other not at all — with an outlier present, the MEDIAN is the centre that survives contact.',
      ],
      answer: 'mean 10 → 19 (+90%), median 10 → 10; report the median',
    },
    {
      kind: 'example',
      title: 'The two streets: compute both centres of A_SHAPE and B_SHAPE, and describe what each street is actually like',
      steps: [
        'Sol. Street A: the values $30, 35, 40, 45, 50, 50, 55, 60, 65, 70$ sum to 500, so $\\bar{x} = 50$; the 5th and 6th sorted values are 50 and 50, so the median is 50.',
        'Street B: the values $20, 25, 30, 30, 35, 65, 70, 70, 75, 80$ also sum to 500, so $\\bar{x} = 50$; the 5th and 6th sorted values are 35 and 65, so the median is $(35 + 65)/2 = 50$.',
        'Compare the centres: identical — mean 50 and median 50 on both streets, so no single-number summary can tell them apart.',
        'Compare the shapes: A is one symmetric crowd with two houses at exactly 50; B is two clusters (five values at 35 or below, five at 65 or above) with an empty valley between 35 and 65 — symmetric BIMODAL, not unimodal.',
        'Hence the streets: A is a uniform suburb where 50 buys the local house; B is mansions next to huts where 50 buys NOTHING — the number agrees, the shapes disagree, and only the plot tells the truth.',
      ],
      answer: 'both streets mean 50, median 50; A symmetric unimodal, B symmetric bimodal — plot before you quote',
    },
    {
      kind: 'example',
      title: 'Apply the naming discipline to LEFTSKEW: compute both centres, name the skew, and justify the name',
      steps: [
        'Sol. Compute the mean: the ten scores $1, 2, 3, 5, 6, 8, 9, 10, 10, 10$ sum to 64, so $\\bar{x} = 6.4$.',
        'Compute the median: the 5th and 6th sorted values are 6 and 8, so the median is 7.',
        'Locate the hump: three of the ten scores are 10, and the crowd piles at the top of the scale — the hump sits RIGHT, against the ceiling.',
        'Locate the tail: the stragglers are 1, 2 and 3, running LEFT along the low end — and the TAIL names the skew, so the distribution is LEFT-SKEWED.',
        'Hence the check: mean 6.4 sits LEFT of median 7, matching the law — the low tail drags the mean down past the median, and the test was easy enough that most of the class is jammed at the top.',
      ],
      answer: 'mean 6.4 < median 7; hump right, tail left — left-skewed by the naming discipline',
    },
    /* -------------------------------------------------------------- */
    /* 11. exam corner                                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam corner: reading shape under examination' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'How examinations test the shape read',
      text: '(1) AP Statistics opens the entire course with exactly this unit — "Exploring One-Variable Data": shape, centre, spread and outliers — and its free-response items expect the shape named FROM A PLOT with the tail named explicitly, before any centre is computed. (2) The digital SAT\'s Problem Solving and Data Analysis domain (about 15 per cent of its 44 questions) repeatedly shows a distribution in context and asks what is true of it — the mean-median order under visible skew is a stock pattern. (3) HKDSE M1 data questions award marks for SHAPE COMMENTARY: a sentence naming the skew, the modality and any outlier, in that order. (4) JEE Main\'s statistics questions presuppose the grouped table\'s shape read — deciding WHICH centre the problem wants is half the mark. The craft sentence for all four: NAME THE SKEW BY THE TAIL, THEN LET THE TAIL EXPLAIN WHICH MEAN THE QUESTION DESERVES — quote the median under a long tail, the mean when symmetry has signed off, and say why in one clause.',
    },
    /* -------------------------------------------------------------- */
    /* 12. the witness census table                                     */
    /* -------------------------------------------------------------- */
    {
      kind: 'table',
      caption: 'The witness census: every dataset of this lesson, both centres, and the shape verdict. Read a row, then re-derive it — the pin engine has verified every entry.',
      head: ['Dataset (n)', 'Mean', 'Median', 'The shape verdict'],
      rows: [
        ['SYMM (18)', '55', '55', 'symmetric — the signature holds exactly'],
        ['INCOME (20)', '114.85', '32.5', 'right skew — tail right; the mean is dragged to 3.5 medians'],
        ['LEFTSKEW (10)', '6.4', '7', 'left skew — tail left; the mean dragged below the median'],
        ['BASE (9)', '10', '10', 'a symmetric pack on 10, no outlier'],
        ['WITH (10)', '19', '10', 'one outlier: the mean +90%, the median unmoved'],
        ['A_SHAPE (10)', '50', '50', 'symmetric, unimodal — one crowd across the centre'],
        ['B_SHAPE (10)', '50', '50', 'symmetric, bimodal — same centres, different street'],
        ['28 quiz scores (28)', '6.5', '6.5', 'bimodal (6 and 7, six each) — the centres land in the valley'],
        ['40 heights (40)', '164.5', '164.5', 'roughly symmetric, unimodal, no outliers'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 13. quiz                                                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A histogram of household sizes rises to a peak on the left and trails off slowly to the right through a few very large households. The distribution is —',
          options: [
            'right-skewed (positively skewed) — the tail runs toward the large values',
            'left-skewed (negatively skewed) — the peak sits on the left',
            'symmetric — it has a single peak',
            'uniform — the values spread right across the scale',
          ],
          answer: 0,
          explain: 'The stragglers — the few very large households — run RIGHT along the axis, and the tail names the skew: the distribution is RIGHT-SKEWED, option (a). Option (b) is the classic naming error: it names the skew by the PEAK, and the peak sits left precisely because the tail runs right. Option (c) confuses modality with symmetry — a single peak says nothing about the two halves mirroring; this histogram climbs fast and falls slowly, which no symmetric shape does. Option (d) confuses the SPREAD of the values with EQUALITY of the frequencies — uniform means every class equally frequent, a flat slab, not a trail.',
        },
        {
          q: 'Twenty incomes have mean 114.85 thousand INR and median 32.5 thousand INR. Which statement is correct?',
          options: [
            'The distribution is left-skewed, because the median is the smaller of the two centres',
            'The distribution is symmetric, because every dataset has one centre and this is it',
            'The distribution is right-skewed: the mean exceeds the median, dragged up by the long right tail, and the median is the centre to quote',
            'The distribution is uniform, because all twenty incomes are distinct values',
          ],
          answer: 2,
          explain: 'Mean ABOVE median is the right-skew order: the few enormous incomes pull the mean toward the right tail while the median stays inside the crowd — option (c) is correct, and the centre to quote for a typical income is the median 32.5. Option (a) inverts the law: a SMALLER median with a LARGER mean is the signature of right skew, not left. Option (b) is false twice — symmetry requires the two centres to coincide, and 114.85 is nowhere near 32.5. Option (d) confuses distinctness of values with uniformity of frequencies: all twenty values being different says nothing about the shape of their distribution.',
        },
        {
          q: 'A dataset of nine values has mean 10 and median 10. One further value, 100, is added. What happens to the two centres?',
          options: [
            'Both centres move to 19',
            'The mean moves to 19 and the median stays at 10',
            'The median moves to 19 and the mean stays at 10',
            'Both centres stay at 10',
          ],
          answer: 1,
          explain: 'The new sum is 90 + 100 = 190 over ten values, so the new mean is 19 — the outlier has dragged it 90 per cent upward, exactly the bound $(100 - 10)/(9 + 1) = 9$. But the median counts POSITIONS, not magnitudes: the 5th and 6th of the ten sorted values are still 10 and 10, so the median stays at 10 — option (b). Option (a) overstates: the median is anchored to the middle positions and does not follow the mean. Option (c) reverses the roles — it is the mean that follows the outlier, never the median. Option (d) understates: the mean is a balance of deviations, and a value 90 above the pack must move it.',
        },
        {
          q: 'Two datasets each turn out to have mean 50 and median 50. What follows about their shapes?',
          options: [
            'They must have the same shape, since both centres agree',
            'They must both be symmetric, since the mean equals the median',
            'Their modes must also sit at 50, since the centres do',
            'Nothing about shape follows — plot the data before interpreting either dataset',
          ],
          answer: 3,
          explain: 'This is the A_SHAPE vs B_SHAPE exhibit: one dataset can be a single symmetric crowd across 50 while the other is two clusters at the ends with an empty valley across 50, yet both carry mean 50 AND median 50 — so nothing about shape follows from the centres, and option (d) is correct. Option (a) is the one-number fallacy the lesson exists to kill. Option (b) misreads the symmetry signature: mean = median is EVIDENCE of symmetry, not a proof — the skewed counterexample of Exercise 15 has mean = median = 50 and a right tail. Option (c) fails on the bimodal witness, whose modes sit at 30 and 70 while its centres sit at 50.',
        },
        {
          q: 'Under a LEFT-skewed distribution, the mean and the median satisfy —',
          options: [
            'the mean is greater than the median',
            'the mean equals the median',
            'the mean is less than the median — the left tail drags it down',
            'the mean is less than the median only when the distribution is also bimodal',
          ],
          answer: 2,
          explain: 'The left tail\'s distant low values pull the mean toward themselves while the median holds its position among the counts, so the mean sits LEFT of — less than — the median: option (c), exactly the LEFTSKEW witness (mean 6.4, median 7). Option (a) is the RIGHT-skew order. Option (b) is the symmetric signature — under a genuine left skew the two centres disagree. Option (d) attaches a false condition: the law is about the TAIL\'s direction alone, and LEFTSKEW is unimodal with mean below median.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 14. graded exercises (15, L1–L6, full Cengage chains)            */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — reading shape before numbers',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the skew of each described distribution — verdicts only, one line of reason each. (a) Waiting times at a walk-in clinic: most patients wait 10 to 20 minutes, a handful wait over two hours. (b) Scores on a very easy test: most students score 9 or 10 out of 10, a few score 4 or 5. (c) Heights of adult women at a health camp: the histogram rises and falls evenly about 162 cm, with no long end on either side.',
              solution: [
                'Sol. (a) The crowd waits 10 to 20 minutes and the stragglers run toward the two-hour mark — the TAIL runs right, so the distribution is RIGHT-SKEWED.',
                '(b) The crowd piles at 9 and 10 while the stragglers run toward 4 — the tail runs LEFT, so the distribution is LEFT-SKEWED.',
                '(c) The rise and fall mirror about 162 cm and neither end trails — no tail worth naming, so the distribution is roughly SYMMETRIC.',
              ],
              answer: '(a) right-skewed; (b) left-skewed; (c) roughly symmetric',
            },
            {
              q: 'Match each description to exactly one of the five vocabulary words of this lesson (symmetric, right-skewed, left-skewed, bimodal, uniform): (i) two separated humps with a valley between them; (ii) every class as frequent as every other; (iii) a thin trail of stragglers running toward the high values; (iv) a fold down the middle makes the two halves coincide; (v) the bulk piles at the high end while a thin tail runs toward the low values.',
              solution: [
                'Sol. (i) Two separated humps with a valley between them: BIMODAL — the fingerprint of two crowds mixed into one dataset.',
                '(ii) A flat slab with every class equally frequent: UNIFORM — no hump, no tail.',
                '(iii) The stragglers run toward the HIGH values — the tail runs right: RIGHT-SKEWED.',
                '(iv) The fold down the middle makes the halves coincide: SYMMETRIC.',
                '(v) The bulk piles HIGH and the stragglers run LOW — the tail runs left: LEFT-SKEWED.',
              ],
              answer: '(i) bimodal, (ii) uniform, (iii) right-skewed, (iv) symmetric, (v) left-skewed',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The twenty monthly incomes of one street (thousand INR) are 12, 14, 15, 16, 18, 20, 22, 25, 28, 30, 35, 42, 50, 65, 85, 110, 150, 240, 420, 900, and their sum is 2297. Compute the mean and the median, name the shape, and say which centre describes a typical household.',
              solution: [
                'Sol. The mean: $\\bar{x} = 2297/20 = 114.85$ thousand INR.',
                'The median: the 10th and 11th sorted values are 30 and 35, so the median is $(30 + 35)/2 = 32.5$ thousand INR.',
                'The shape: thirteen of the twenty values sit at or below 50 while seven straggle out to 900 — the hump is left and the tail runs right: RIGHT-SKEWED.',
                'Now check the law: the mean 114.85 sits far right of the median 32.5, the ratio being $114.85/32.5 \\approx 3.5$ — the tail has dragged the mean.',
                'Hence the typical household is described by the MEDIAN 32.5: the mean exceeds 18 of the 20 values and describes nobody on the street.',
              ],
              figures: [
                {
                  caption: 'The INCOME strip: sixteen of the twenty incomes plotted on a 0–120 axis — the crowd below 50, the median mark at 32.5 among the crowd, and the mean mark dragged right to 114.85.',
                  svg: stat1CIncome('A number line from 0 to 120 showing sixteen of the twenty incomes as dots crowded at the low end, the median mark at 32.5 among the crowd, an amber arrow dragging right to the mean mark at 114.85, and a note that the four largest values run past the axis end.'),
                },
              ],
              answer: 'mean 114.85, median 32.5, right-skewed; the median describes a typical household',
            },
            {
              q: 'The ten scores on an easy quiz are 1, 2, 3, 5, 6, 8, 9, 10, 10, 10. Compute the mean and the median, name the skew BY THE TAIL, and verify the mean-median order against the skew law.',
              solution: [
                'Sol. The mean: the scores sum to 64, so $\\bar{x} = 64/10 = 6.4$.',
                'The median: the 5th and 6th sorted values are 6 and 8, so the median is $(6 + 8)/2 = 7$.',
                'The shape: three of the ten scores are 10, so the hump sits RIGHT against the ceiling, while the stragglers 1, 2 and 3 run left — the TAIL runs left: LEFT-SKEWED.',
                'Now check the law: the mean 6.4 sits left of the median 7 — the low tail has dragged the mean down, exactly as the empirical guide predicts.',
                'Hence the naming discipline holds: the skew is named LEFT (by the tail), even though the hump sits right — and the median 7 is the centre to quote.',
              ],
              figures: [
                {
                  caption: 'The LEFTSKEW strip: the ten scores as dots on a 0–10 axis — three stacked at 10, the hump right, and the mean mark at 6.4 sitting left of the median mark at 7.',
                  svg: stat1CLeft('A dot strip of ten quiz scores from 0 to 10: single dots at 1, 2, 3, 5, 6, 8 and 9 with three dots stacked at 10, the median mark at 7 and the mean mark at 6.4 sitting left of it, with an arrow showing the low tail dragging the mean left.'),
                },
              ],
              answer: 'mean 6.4, median 7, left-skewed (tail left); mean < median, as the law predicts',
            },
            {
              q: 'A dataset of nine values — 8, 9, 9, 10, 10, 10, 11, 11, 12 — has mean 10 and median 10. The value 100 is added. Compute both centres of the new dataset, price the moves, and state which centre should be reported.',
              solution: [
                'Sol. The new dataset has $n = 10$ values summing to $90 + 100 = 190$, so the new mean is $\\bar{x} = 190/10 = 19$.',
                'The new median: the 5th and 6th of the ten sorted values are still 10 and 10, so the median is 10 — it has NOT moved.',
                'Price the moves: the mean rose from 10 to 19, a shift of +9 (a 90 per cent rise), and the bound confirms it exactly: $(100 - 10)/(9 + 1) = 9$.',
                'So one value moved one centre by ninety per cent and the other not at all — the mean balances deviations, the median balances counts.',
                'Hence report the MEDIAN 10: the outlier dragged the mean into empty territory, while the median stayed inside the pack where the data lives.',
              ],
              figures: [
                {
                  caption: 'The WITH strip on a broken axis: the pack 8 to 12 at the left, the outlier 100 at the right, the median mark unmoved at 10 and the mean mark dragged to 19.',
                  svg: stat1CWith('A dot strip on a broken axis: nine values 8 to 12 stacked at the left, the outlier 100 far right, the median mark at 10 unmoved and the mean mark at 19 dragged right, with an arrow showing the mean sliding from 10 to 19.'),
                },
              ],
              answer: 'new mean 19, new median 10 (unmoved); report the median',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Street A holds the house prices 30, 35, 40, 45, 50, 50, 55, 60, 65, 70 (lakh) and street B holds 20, 25, 30, 30, 35, 65, 70, 70, 75, 80. Compute the mean and the median of each street, and explain why the two streets are nevertheless completely different places to buy.',
              solution: [
                'Sol. Street A: the prices sum to 500, so $\\bar{x} = 50$; the 5th and 6th sorted values are 50 and 50, so the median is 50.',
                'Street B: the prices also sum to 500, so $\\bar{x} = 50$; the 5th and 6th sorted values are 35 and 65, so the median is $(35 + 65)/2 = 50$.',
                'So both centres agree on both streets — mean 50, median 50 — and no single-number summary can separate them.',
                'Now the shapes: A is one symmetric crowd straddling 50 (two houses at exactly 50), while B is two clusters — five prices at 35 or below, five at 65 or above — with an empty valley between 35 and 65: symmetric BIMODAL.',
                'Hence the difference: on A, 50 lakh buys the local house; on B, 50 lakh buys nothing at all — the numbers agree, the shapes disagree, and only the plot tells the truth.',
              ],
              answer: 'both streets mean 50, median 50; A symmetric unimodal, B symmetric bimodal — only the plot separates them',
            },
            {
              q: 'The grouped frequency table of the 40 heights has classes 150–154, 155–159, 160–164, 165–169, 170–174, 175–179 with frequencies 3, 6, 11, 12, 6, 2. Read the histogram: name the peak class, judge the symmetry by mirror pairs, and give the shape verdict in one sentence.',
              solution: [
                'Sol. The peak class is where the frequency is maximal: $f = 12$ at 165–169, holding 12 of the 40 values (30 per cent).',
                'Judge the symmetry by mirror pairs about the peak: the outer pair (3, 2), the middle pair (6, 6) and the inner pair (11, 12) — each pair within one value of its mirror.',
                'So the two ends fall away almost evenly: no long tail on either side, and no value far from the pack — the extremes 150 and 179 sit one class-width from their neighbours at most.',
                'Hence the verdict: roughly symmetric and unimodal, peak class 165–169 with $f = 12$, no outliers — a single crowd, safe for both centres.',
              ],
              answer: 'peak class 165–169 (f = 12); roughly symmetric, unimodal, no outliers',
            },
            {
              q: 'The 28 quiz scores of Lesson 1.2, sorted, are 2, 3, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 8, 8, 8, 9, 9, 9, 10, 10. Read the dot plot: name the modes, compute the mean and the median, and say where the two centres land relative to the humps.',
              solution: [
                'Sol. The modes: 6 occurs six times and 7 occurs six times, and no other value reaches six — two peaks of equal height, a TIE at the top: BIMODAL with modes 6 and 7.',
                'The mean: the scores sum to 182, so $\\bar{x} = 182/28 = 6.5$.',
                'The median: the 14th and 15th sorted values are 6 and 7, so the median is $(6 + 7)/2 = 6.5$.',
                'So both centres land at 6.5 — exactly halfway between the twin humps, in the valley: in a symmetric bimodal shape the centres describe the gap between the crowds, not either crowd.',
                'Hence the honest note: equal peaks are a tie, and real data more often shows a dominant mode with a smaller second hump — the read names what is actually there.',
              ],
              answer: 'bimodal, modes 6 and 7 (six each); mean = median = 6.5, both landing in the valley between the humps',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style. A firm advertises: "Average monthly pay on our team is 114.85 thousand INR." The twenty actual monthly pays are 12, 14, 15, 16, 18, 20, 22, 25, 28, 30, 35, 42, 50, 65, 85, 110, 150, 240, 420, 900 (sum 2297), and the union quotes the median instead. Compute both centres and explain, in two sentences the union could use, why the advert misleads.',
              solution: [
                'Sol. The mean: $\\bar{x} = 2297/20 = 114.85$ — the advert\'s number is arithmetically correct, which is exactly why it misleads.',
                'The median: the 10th and 11th sorted values are 30 and 35, so the median is 32.5 thousand INR.',
                'The shape: thirteen of the twenty pays sit at or below 50 while the tail runs right to 900 — RIGHT-SKEWED, so the mean has been dragged toward the tail.',
                'So the union\'s first sentence: "Half the team earns 32.5 thousand or less." The second: "The 114.85 average is pulled up by a handful of very large pays — it exceeds 18 of our 20 salaries and describes nobody."',
                'Hence the honest quotation is the MEDIAN under a long right tail: the mean reports the arithmetic of the total, the median reports a person.',
              ],
              answer: 'mean 114.85 (the advert), median 32.5 (the union); right-skewed, so the mean misleads — quote the median',
            },
            {
              q: 'Exam-style (digital-SAT pattern). Two datasets of ten values are plotted as histograms. P: 40, 45, 48, 52, 54, 56, 58, 62, 65, 70. Q: 20, 30, 35, 40, 45, 55, 60, 65, 70, 130. Verify that both have mean 55, then decide which statement is true: (a) the two datasets must have the same shape, since their means agree; (b) Q\'s median exceeds P\'s median; (c) Q\'s mean sits left of its median; (d) Q\'s median lies below its mean, because the long right tail drags the mean up.',
              solution: [
                'Sol. Both sums: P totals 550 and Q totals 550 (check Q: $20 + 30 + 35 + 40 + 45 + 55 + 60 + 65 + 70 + 130 = 550$), so both means are $\\bar{x} = 550/10 = 55$.',
                'The medians: P\'s 5th and 6th sorted values are 54 and 56, so P\'s median is 55; Q\'s 5th and 6th are 45 and 55, so Q\'s median is 50.',
                'So the centres agree in the mean and differ in the median: P has mean 55 = median 55, while Q has mean 55 above median 50.',
                'Now the shapes: P\'s deviations from 55 mirror exactly ($-15, -10, -7, -3, -1$ and back), so P is symmetric; Q packs nine values at 70 or below with the straggler 130 far out right — RIGHT-SKEWED.',
                'Hence (d) is true: Q\'s long right tail drags its mean (55) above its median (50). Statement (a) is the one-number fallacy, (b) has the median order reversed (P\'s 55 exceeds Q\'s 50), and (c) contradicts the computed order.',
              ],
              answer: 'both means 55; P median 55, Q median 50 — statement (d) is true (Q is right-skewed, mean above median)',
            },
            {
              q: 'Exam-style. In the WITH dataset the value 100 was added to nine values clustered on 10. Argue BOTH readings of the 100 — error and signal — and state what evidence would settle the question.',
              solution: [
                'Sol. Reading 1, ERROR: the pack runs 8 to 12, the plausible ceiling of the scale is nearby, and 100 is a round number — the classic fingerprint of a mis-keyed 10 (an extra zero) or a wrong unit (hundreds entered as units).',
                'If it is an error, the honest fix is to correct it against the raw record — or, only with a documented reason, delete it — after which the mean returns to 10 and the report is clean.',
                'Reading 2, SIGNAL: if the values are genuine counts — say defects per inspected batch — then 100 is the batch that failed catastrophically: the single most important observation in the dataset, not a mistake.',
                'If it is a signal, deleting it hides the story: quote the median 10 for the typical batch AND report the 100 separately as the anomaly that demands investigation.',
                'Hence the arbiter is EVIDENCE, not statistics — the raw record, the instrument log, the unit check — and until the evidence lands, the median is the centre that survives contact either way.',
              ],
              answer: 'error (mis-keyed 10 or wrong unit) versus signal (the one genuine extreme); settle it with the raw record — until then quote the median',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Prove the symmetry signature on SYMM\'s exact deviations. The eighteen values 41, 44, 46, 48, 49, 50, 52, 53, 54, 56, 57, 58, 60, 61, 62, 64, 66, 69 have deviations from 55 equal to $-14, -11, -9, -7, -6, -5, -3, -2, -1,$ $1, 2, 3, 5, 6, 7, 9, 11, 14$. Show that mirrored deviations force mean = median = 55.',
              solution: [
                'Sol. Set $c = 55$ and list the deviations $d_i = x_i - 55$: nine negative values $-14, -11, -9, -7, -6, -5, -3, -2, -1$, then nine positive values $1, 2, 3, 5, 6, 7, 9, 11, 14$.',
                'Pair them off: $(-14, 14)$, $(-11, 11)$, $(-9, 9)$, $(-7, 7)$, $(-6, 6)$, $(-5, 5)$, $(-3, 3)$, $(-2, 2)$, $(-1, 1)$ — nine pairs, each summing to zero.',
                'So $\\sum d_i = 0$, and the mean is $\\bar{x} = 55 + \\frac{1}{18} \\sum d_i = 55$ — the balance point lands exactly on the fold.',
                'For the median, the mirroring balances the counts: nine values lie below 55 and nine above, so the middle pair is the 9th and 10th sorted values, 54 and 56, whose average is $(54 + 56)/2 = 55$.',
                'Hence $\\bar{x} = \\text{median} = 55$: mirrored deviations force the mean onto the fold and the median onto the fold — the symmetry signature, and it runs both ways (exactly mirrored data has equal centres; the converse needs the mirror checked).',
              ],
              answer: 'mirrored deviations pair to zero, so the mean is 55; the counts balance, so the median is 55 — mean = median = the fold value',
            },
            {
              q: 'Prove the outlier mean-shift bound: adding one value $v$ to $n$ values with mean $\\bar{x}$ shifts the mean by exactly $\\frac{v - \\bar{x}}{n+1}$ — never more than that fraction of the new value\'s own gap — and price it for WITH, where $v = 100$, $\\bar{x} = 10$ and $n = 9$.',
              solution: [
                'Sol. Write the old total as $\\sum x_i = n\\bar{x}$ — for BASE, $9 \\times 10 = 90$.',
                'Add the new value: the total becomes $n\\bar{x} + v$ and the count becomes $n + 1$ — for WITH, $90 + 100 = 190$ over 10 values.',
                'So the new mean is $\\bar{x}_{\\text{new}} = \\frac{n\\bar{x} + v}{n+1}$; now split the numerator as $(n + 1)\\bar{x} + (v - \\bar{x})$ to obtain $\\bar{x}_{\\text{new}} = \\bar{x} + \\frac{v - \\bar{x}}{n+1}$.',
                'Hence the shift is EXACTLY $\\frac{v - \\bar{x}}{n+1}$ — the new value\'s gap from the old mean, diluted by the new count; one added value can never move the mean by more than this fraction of its own gap, however far out it lies.',
                'Price it: $\\frac{100 - 10}{9 + 1} = \\frac{90}{10} = 9$, so the mean moves from 10 to exactly 19 — while the median, whose middle positions barely change, stays at 10.',
              ],
              answer: 'the shift is exactly (v − x̄)/(n + 1); for WITH, (100 − 10)/10 = 9, taking the mean from 10 to 19 while the median holds',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The 28-score quiz is bimodal — modes 6 and 7, six students each. Argue the mixture hypothesis: the class is two quiz groups, one drilled and one not. What does each peak claim, and what extra evidence would confirm or kill the hypothesis?',
              solution: [
                'Sol. The observation: two peaks of equal height at 6 and 7, thinner bars at 4, 5 and 8, and sparse tails at 2, 3 and 9, 10 — a shape that could be one crowd with a flat top, or two overlapping crowds.',
                'The mixture reading: a drilled group centred high (roughly 7 to 10) and an undrilled group centred lower (roughly 2 to 6), overlapping in the middle — the dip between the peaks is where each crowd runs thin.',
                'So each peak is claimed as one group\'s centre: the 7-peak the drilled crowd, the 6-peak the undrilled crowd, and the tie at six students each says the two groups are of similar size.',
                'Now the confirming evidence: a recorded grouping variable — section, attendance, a practice log — that splits the 28 into two subsets whose SEPARATE dot plots are each single-humped; the hypothesis is confirmed when mixing those two unimodal shapes reproduces the observed bimodal one.',
                'And the killing evidence: no grouping variable exists, or every sensible split still leaves both subsets bimodal — in which case the two peaks are one phenomenon, and the honest read stops at "bimodal, cause unknown".',
              ],
              answer: 'each peak is one group\'s centre (drilled high, undrilled low, similar sizes); confirm with a grouping variable whose two subsets are each unimodal — otherwise the bimodality stays unexplained',
            },
            {
              q: 'The shape-first essay. A dataset of ten values is known to have mean 50, median 50 and exactly one mode. Argue that every shape of this lesson is still possible: exhibit (a) a symmetric witness, (b) a two-crowd witness with a single mode, and (c) a skewed witness — all with the same two centres — and state the general lesson.',
              solution: [
                'Sol. (a) Symmetric witness: $30, 35, 40, 45, 50, 50, 55, 60, 65, 70$ — sum 500 so $\\bar{x} = 50$; the middle pair is 50, 50 so the median is 50; the mode is 50 (the only repeat); the deviations mirror, so the shape is symmetric unimodal.',
                '(b) Two-crowd witness: $15, 25, 30, 30, 30, 70, 70, 75, 75, 80$ — sum 500 so $\\bar{x} = 50$; the 5th and 6th sorted values are 30 and 70, so the median is $(30 + 70)/2 = 50$; the single mode is 30 (three times), yet the data splits into five values at 30 or below and five at 70 or above with an empty valley between — two crowds, one reported mode.',
                '(c) Skewed witness: $30, 35, 40, 45, 50, 50, 52, 55, 60, 83$ — sum 500 so $\\bar{x} = 50$; the middle pair is 50, 50 so the median is 50; the mode is 50; but the bulk sits left of centre with the straggler 83 trailing right: RIGHT-SKEWED with the mean still equal to the median.',
                'So all three shapes coexist with the given summaries: symmetric (a), two-crowd (b) and skewed (c) — the numbers cannot tell them apart, and (c) even shows the mean-median law is a guide, not a theorem.',
                'Hence the general lesson of 1.3: a centre (or a mode) is a one-number summary, and shape is not a function of any finite list of such numbers — the plot is part of the analysis, not a decoration after it.',
              ],
              answer: 'witnesses (a) 30…70 symmetric, (b) 15…80 two crowds with single mode 30, (c) 30…83 right-skewed — all mean 50, median 50, one mode; shape is not determined by the summaries',
            },
          ],
        },
      ],
    },
  ],
}


export const chapter1: Chapter = {
  number: 1,
  slug: 'data-and-its-shapes',
  title: 'Data and Its Shapes',
  summary:
    'The subject introduced from its raw material: populations and samples (the distinction that disciplines everything after), types of data (categorical, ordinal, quantitative), frequency distributions and their tables, the visual census (histograms, frequency polygons, ogives — Foundation Mathematics’s graphs grown up), and the shape vocabulary (symmetric, skewed, bimodal) read before any number is computed.',
  status: 'complete',
  lessons: [lessonStat101, lessonStat102, lessonStat103],
}
