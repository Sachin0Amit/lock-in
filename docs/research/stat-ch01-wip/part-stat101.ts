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
