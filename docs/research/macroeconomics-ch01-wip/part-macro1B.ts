import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat B palette + font (BOOK_FORMAT vivid table — warm hues only)    */
/* ------------------------------------------------------------------ */
const c1B = {
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  green: '#16a34a',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const f1B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1B = (v: number): number => Math.round(v * 10) / 10

const macro1BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1B(x)}" y="${r1B(y)}" font-family="${f1B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro1BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1B(x1)}" y1="${r1B(y1)}" x2="${r1B(x2)}" y2="${r1B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro1BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1BBar = macro1BRect

const macro1BArrow = (x1: number, y1: number, x2: number, y2: number, color = c1B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return macro1BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1B(x2)},${r1B(y2)} ${r1B(bx + px * 4.5)},${r1B(by + py * 4.5)} ${r1B(bx - px * 4.5)},${r1B(by - py * 4.5)}" fill="${color}"/>`
}

const macro1BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* B1 — nominal vs real twin bars (FY25 official pair)                 */
/* ------------------------------------------------------------------ */
const macro1BFig1 = (o: { aria: string }): string => {
  const W = 780, H = 420
  const p: string[] = []
  p.push(macro1BTxt(390, 30, 'the FY25 pair: nominal 330.68 against real 187.97 lakh crore', 13.5, c1B.ink, 'middle', '700'))
  const base = 330, scale = 0.0011
  p.push(macro1BLine(80, base, 700, base, c1B.ink, 1.8))
  p.push(macro1BBar(180, base - 330.68 * scale, 150, 330.68 * scale, c1B.orange, c1B.amber, 1.8))
  p.push(macro1BTxt(255, base - 330.68 * scale - 12, '330.68', 13, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(255, base + 24, 'NOMINAL', 12, c1B.tealInk, 'middle', '700'))
  p.push(macro1BTxt(255, base + 42, 'this year\u2019s rupees', 11, c1B.teal, 'middle'))
  p.push(macro1BBar(420, base - 187.97 * scale, 150, 187.97 * scale, c1B.green, c1B.amber, 1.8))
  p.push(macro1BTxt(495, base - 187.97 * scale - 12, '187.97', 13, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(495, base + 24, 'REAL', 12, c1B.tealInk, 'middle', '700'))
  p.push(macro1BTxt(495, base + 42, '2011-12 rupees', 11, c1B.teal, 'middle'))
  /* the gap bracket */
  const topN = base - 330.68 * scale, topR = base - 187.97 * scale
  p.push(macro1BLine(370, topN, 410, topN, c1B.tealInk, 1.8))
  p.push(macro1BLine(370, topR, 410, topR, c1B.tealInk, 1.8))
  p.push(macro1BLine(390, topN, 390, topR, c1B.tealInk, 1.8, '6 4'))
  p.push(macro1BTxt(390, (topN + topR) / 2, 'the deflator\u2019s work', 11.5, c1B.tealInk, 'middle', '700'))
  p.push(macro1BTxt(390, 396, 'deflator = 330.68 \u00f7 187.97 \u00d7 100 = 175.92 (base 2011-12 = 100)', 12.5, c1B.orange, 'middle', '700'))
  return macro1BSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* B2 — the tea economy worked instance                                */
/* ------------------------------------------------------------------ */
const macro1BFig2 = (o: { aria: string }): string => {
  const W = 820, H = 430
  const p: string[] = []
  p.push(macro1BTxt(410, 30, 'the tea economy: two years, one good, all the deflator arithmetic', 13.5, c1B.ink, 'middle', '700'))
  const base = 320, scale = 0.075
  p.push(macro1BLine(90, base, 730, base, c1B.ink, 1.8))
  /* year 1 */
  p.push(macro1BBar(150, base - 2000 * scale, 120, 2000 * scale, c1B.green, c1B.amber, 1.8))
  p.push(macro1BTxt(210, base - 2000 * scale - 10, '2,000', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(210, base + 22, 'year 1 nominal', 11.5, c1B.tealInk, 'middle'))
  /* year 2 nominal */
  p.push(macro1BBar(430, base - 3120 * scale, 120, 3120 * scale, c1B.orange, c1B.amber, 1.8))
  p.push(macro1BTxt(490, base - 3120 * scale - 10, '3,120', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(490, base + 22, 'year 2 nominal', 11.5, c1B.tealInk, 'middle'))
  /* year 2 real */
  p.push(macro1BBar(610, base - 2400 * scale, 120, 2400 * scale, c1B.teal, c1B.amber, 1.8))
  p.push(macro1BTxt(670, base - 2400 * scale - 10, '2,400', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(670, base + 22, 'year 2 real', 11.5, c1B.tealInk, 'middle'))
  /* the quantity note */
  p.push(macro1BArrow(210, 150, 490, 150, c1B.amber, 2, '6 4'))
  p.push(macro1BTxt(350, 138, 'quantities: 10 kg \u2192 12 kg (+20%)', 11.5, c1B.amber, 'middle', '700'))
  p.push(macro1BArrow(490, 170, 670, 170, c1B.teal, 2, '6 4'))
  p.push(macro1BTxt(580, 158, 'repriced at year-1 rates', 11, c1B.teal, 'middle'))
  p.push(macro1BTxt(410, 384, 'nominal +56% overstates the story; real growth is +20%; the deflator 130 absorbs the rest', 12.5, c1B.orange, 'middle', '700'))
  p.push(macro1BTxt(410, 406, 'deflator = 3,120 \u00f7 2,400 \u00d7 100 = 130 exactly \u2014 prices rose 30% between the two years', 12, c1B.tealInk, 'middle'))
  return macro1BSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* B3 — the two-base deflator ladder                                   */
/* ------------------------------------------------------------------ */
const macro1BFig3 = (o: { aria: string }): string => {
  const W = 800, H = 430
  const p: string[] = []
  p.push(macro1BTxt(400, 30, 'one economy, two rulers: the base year sets the deflator\u2019s level', 13.5, c1B.ink, 'middle', '700'))
  const base = 320
  p.push(macro1BLine(100, base, 700, base, c1B.ink, 1.8))
  p.push(macro1BBar(170, base - 175.92, 130, 175.92, c1B.orange, c1B.amber, 1.8))
  p.push(macro1BTxt(235, base - 175.92 - 12, '175.92', 13.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(235, base + 22, 'old series, FY25', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(235, base + 40, 'base 2011-12', 11, c1B.teal, 'middle'))
  p.push(macro1BBar(500, base - 107.10, 130, 107.10, c1B.green, c1B.amber, 1.8))
  p.push(macro1BTxt(565, base - 107.10 - 12, '107.10', 13.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(565, base + 22, 'new series, FY26', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(565, base + 40, 'base 2022-23', 11, c1B.teal, 'middle'))
  /* the 100 line */
  p.push(macro1BLine(100, base - 100, 700, base - 100, c1B.sep, 1.8, '8 5'))
  p.push(macro1BTxt(108, base - 106, '100 = the base year itself', 10.5, c1B.tealInk, 'start'))
  p.push(macro1BTxt(400, 396, 'levels are base-relative \u2014 the SAME economy reads 175.92 on one ruler and 107.10 on the other', 12.5, c1B.orange, 'middle', '700'))
  return macro1BSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* B4 — Laspeyres vs Paasche                                           */
/* ------------------------------------------------------------------ */
const macro1BFig4 = (o: { aria: string }): string => {
  const W = 800, H = 430
  const p: string[] = []
  p.push(macro1BTxt(400, 30, 'two index families: frozen weights against moving weights', 13.5, c1B.ink, 'middle', '700'))
  /* left panel: the two-goods census arithmetic */
  p.push(macro1BRrect(50, 70, 340, 250, 12, c1B.panel, c1B.green, 1.8))
  p.push(macro1BTxt(220, 98, 'THE TWO-GOODS CENSUS', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(220, 124, 'good A: price 10 \u2192 12, quantity 100 \u2192 90', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(220, 146, 'good B: price 20 \u2192 20, quantity 50 \u2192 70', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BLine(80, 166, 360, 166, c1B.sep, 1.6))
  p.push(macro1BTxt(220, 192, 'Laspeyres (old weights): 2,200 \u00f7 2,000 = 110.0', 12, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(220, 218, 'Paasche (new weights): 2,480 \u00f7 2,300 = 107.83', 12, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(220, 246, 'buyers dodge the dearer good \u2192 the moving-weight', 11, c1B.teal, 'middle'))
  p.push(macro1BTxt(220, 264, 'index sits below the frozen-weight one', 11, c1B.teal, 'middle'))
  p.push(macro1BTxt(220, 300, 'the GDP deflator is Paasche-like (implicit)', 11.5, c1B.orange, 'middle', '700'))
  p.push(macro1BTxt(220, 318, 'the CPI is Laspeyres-like (fixed basket)', 11.5, c1B.orange, 'middle', '700'))
  /* right panel: the two bars */
  const base = 330, scale = 1.6
  p.push(macro1BLine(460, base, 760, base, c1B.ink, 1.8))
  p.push(macro1BBar(500, base - 110 * scale, 80, 110 * scale, c1B.amber, c1B.amber, 1.8))
  p.push(macro1BTxt(540, base - 110 * scale - 10, '110.0', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(540, base + 22, 'Laspeyres', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BBar(650, base - 107.83 * scale, 80, 107.83 * scale, c1B.teal, c1B.amber, 1.8))
  p.push(macro1BTxt(690, base - 107.83 * scale - 10, '107.83', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(690, base + 22, 'Paasche', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(400, 398, 'same prices, different weights \u2014 the index number is a family trait, not a fact of nature', 12.5, c1B.orange, 'middle', '700'))
  return macro1BSvg(W, H, o.aria, p)
}

/* S1 — the decomposition: exact 3.10 against the 3.3 shortcut          */
const macro1BSol1 = (o: { aria: string }): string => {
  const W = 780, H = 380
  const p: string[] = []
  p.push(macro1BTxt(390, 30, 'the decomposition: divide, never subtract (FY25 official factors)', 13.5, c1B.ink, 'middle', '700'))
  const base = 300
  p.push(macro1BLine(90, base, 690, base, c1B.ink, 1.8))
  p.push(macro1BBar(140, base - 3.10 * 60, 110, 3.10 * 60, c1B.green, c1B.amber, 1.8))
  p.push(macro1BTxt(195, base - 3.10 * 60 - 12, '3.10%', 13, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(195, base + 24, 'exact: 1.098 \u00f7 1.065', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BBar(480, base - 3.30 * 60, 110, 3.30 * 60, c1B.red, c1B.amber, 1.8))
  p.push(macro1BTxt(535, base - 3.30 * 60 - 12, '3.30%', 13, c1B.red, 'middle', '700'))
  p.push(macro1BTxt(535, base + 24, 'shortcut: 9.8 \u2212 6.5', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BLine(330, base - 3.10 * 60, 470, base - 3.30 * 60, c1B.tealInk, 1.6, '6 4'))
  p.push(macro1BTxt(400, base - 3.30 * 60 - 26, 'the cross-term', 11, c1B.tealInk, 'middle', '700'))
  p.push(macro1BTxt(390, 352, 'the gap IS the cross-term g(real) \u00d7 g(defl) \u2014 it grows as the rates grow', 12.5, c1B.orange, 'middle', '700'))
  return macro1BSvg(W, H, o.aria, p)
}

/* S2 — the two-goods index census panel                                */
const macro1BSol2 = (o: { aria: string }): string => {
  const W = 800, H = 400
  const p: string[] = []
  p.push(macro1BTxt(400, 30, 'the two-goods census, numerator against denominator', 13.5, c1B.ink, 'middle', '700'))
  const base = 320, scale = 0.08
  p.push(macro1BLine(80, base, 720, base, c1B.ink, 1.8))
  p.push(macro1BBar(120, base - 2200 * scale, 120, 2200 * scale, c1B.amber, c1B.amber, 1.8))
  p.push(macro1BTxt(180, base - 2200 * scale - 10, '2,200', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(180, base + 22, 'Laspeyres numerator', 11, c1B.tealInk, 'middle'))
  p.push(macro1BBar(280, base - 2000 * scale, 120, 2000 * scale, c1B.panel, c1B.amber, 1.8))
  p.push(macro1BTxt(340, base - 2000 * scale - 10, '2,000', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(340, base + 22, 'Laspeyres denominator', 11, c1B.tealInk, 'middle'))
  p.push(macro1BBar(470, base - 2480 * scale, 120, 2480 * scale, c1B.teal, c1B.amber, 1.8))
  p.push(macro1BTxt(530, base - 2480 * scale - 10, '2,480', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(530, base + 22, 'Paasche numerator', 11, c1B.tealInk, 'middle'))
  p.push(macro1BBar(630, base - 2300 * scale, 120, 2300 * scale, c1B.panel2, c1B.amber, 1.8))
  p.push(macro1BTxt(690, base - 2300 * scale - 10, '2,300', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(690, base + 22, 'Paasche denominator', 11, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(400, 374, '110.0 against 107.83 \u2014 same prices, different weights', 12.5, c1B.orange, 'middle', '700'))
  return macro1BSvg(W, H, o.aria, p)
}

/* S3 — the Fisher panel (8 nominal, 5 inflation, 2.86 exact)           */
const macro1BSol3 = (o: { aria: string }): string => {
  const W = 780, H = 360
  const p: string[] = []
  p.push(macro1BTxt(390, 30, 'the Fisher turn: 8% nominal, 5% inflation \u2014 the exact real rate', 13.5, c1B.ink, 'middle', '700'))
  p.push(macro1BRrect(60, 70, 300, 200, 12, c1B.panel, c1B.green, 1.8))
  p.push(macro1BTxt(210, 102, 'ONE RUPEE LENDS', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(210, 130, 'grows to 1.08 nominal rupees', 12, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(210, 158, 'deflate: 1.08 \u00f7 1.05 = 1.02857', 12, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(210, 186, 'real rate = 2.86% (exact)', 13, c1B.orange, 'middle', '700'))
  p.push(macro1BTxt(210, 226, 'the shortcut 8 \u2212 5 = 3% overshoots', 11.5, c1B.red, 'middle', '700'))
  p.push(macro1BRrect(420, 70, 300, 200, 12, c1B.panel2, c1B.amber, 1.8))
  p.push(macro1BTxt(570, 102, 'WHY IT OVERSHOOTS', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(570, 130, 'exact = (n \u2212 i) \u00f7 (1 + i)', 12.5, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(570, 158, '= 0.03 \u00f7 1.05 = 0.02857', 12.5, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(570, 186, 'the division by 1+i is the missing step', 11.5, c1B.orange, 'middle', '700'))
  p.push(macro1BTxt(570, 226, 'same overshoot as the growth decomposition', 11.5, c1B.red, 'middle', '700'))
  p.push(macro1BTxt(390, 316, 'quote 2.86% \u2014 and the same division prices every real wage and real return', 12.5, c1B.orange, 'middle', '700'))
  return macro1BSvg(W, H, o.aria, p)
}

export const lessonMacro1B: Lesson = {
  id: 'macro-nia-deflator-arithmetic',
  number: '1.2',
  title: 'The Deflator Arithmetic',
  concepts: [
    'nominal versus real GDP',
    'GDP deflator',
    'base year',
    'Laspeyres and Paasche indices',
    'CPI versus deflator',
    'Fisher exact real rate',
    'growth decomposition',
  ],
  objectives: [
    'Define nominal and real GDP and compute the deflator as their exact ratio, quoting it on the right base',
    'Decompose nominal growth into real growth plus deflator growth on the official FY25 numbers',
    'Explain why the base year fixes the deflator\u2019s level and rebase correctly when the series changes',
    'Distinguish the deflator\u2019s moving basket from the CPI\u2019s fixed one, and compute Laspeyres and Paasche indices on a two-good census',
    'Convert nominal interest rates into exact real rates and state where the approximation overshoots',
  ],
  prerequisites: ['macro-nia-three-lenses'],
  sources: ['ncert-12-macro-leec102', 'mospi-pe-fy2024-25', 'mospi-new-series-2022-23'],
  blocks: [
    { kind: 'heading', text: 'The rupee is a slippery ruler' },
    {
      kind: 'para',
      text: 'Seat A built GDP as a rupee total. But WHICH rupees? An economy\u2019s output can double because it makes twice as much, or because everything is sold at twice the price \u2014 and the rupee total doubles either way. The expenditure identity cannot tell these stories apart; no identity can, because money flows carry quantity and price fused together. The whole craft of this lesson is the UNFUSING: split every nominal rupee total into a quantity part (real) and a price part (the deflator), so that the economy\u2019s real growth and its inflation each get their own honest number.',
    },
    {
      kind: 'para',
      text: 'The notation makes the split mechanical. Every nominal total is the sum over goods of price times quantity, $\\sum p_t q_t$ \u2014 both subscripts stamped with THIS year\u2019s $t$. Real GDP re-prices the same quantities at the BASE year\u2019s prices, $\\sum p_0 q_t$ \u2014 quantities at $t$, prices at $0$. The ratio of the two, scaled by 100, is the GDP deflator. Figure 1 shows the split on the official FY25 pair: nominal GDP $330.68$ lakh crore against real GDP $187.97$ lakh crore, and the gap between the bars IS the deflator\u2019s work.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The GDP deflator',
      text: 'The GDP deflator is said to be the ratio of nominal GDP to real GDP, multiplied by 100: $\\text{deflator} = \\frac{\\text{nominal GDP}}{\\text{real GDP}} \\times 100$. On the base year itself the deflator is exactly 100, because nominal and real coincide there. Every other year\u2019s value reads as: prices are THIS many percent of the base year\u2019s prices.',
    },
    {
      kind: 'figure',
      caption: 'The official FY 2024-25 pair at the 2011-12 base: nominal GDP 330.68 lakh crore (this year\u2019s rupees) against real GDP 187.97 lakh crore (2011-12 rupees). The dashed bracket between the bar tops is exactly what the deflator measures: 330.68 \u00f7 187.97 \u00d7 100 = 175.92.',
      svg: macro1BFig1({ aria: 'Twin bars: nominal GDP 330.68 lakh crore against real GDP 187.97 lakh crore with a dashed bracket between the tops labelled the deflator\u2019s work, and the formula 330.68 divided by 187.97 times 100 equals 175.92 on the base 2011-12.' }),
    },
    {
      kind: 'para',
      text: 'Read 175.92 for what it is: prices in FY 2024-25 were 175.92% of their 2011-12 selves \u2014 a 75.92% price rise over twelve years, roughly 4.8% a year on a geometric average. The number is only meaningful WITH its base attached: strip the base and 175.92 is just a number. This lesson\u2019s recurring discipline is exactly that \u2014 never quote a deflator, a real total, or a growth decomposition without naming the ruler it was measured on.',
    },
    { kind: 'heading', text: 'Nominal, real and the deflator defined' },
    {
      kind: 'para',
      text: 'Build the machinery on the smallest possible economy: one good, tea. Year 1: $10$ kg at \u20b9200 a kg \u2014 nominal GDP $2{,}000$, and being the base year, real GDP is also $2{,}000$, deflator 100. Year 2: $12$ kg at \u20b9260 \u2014 nominal GDP $3{,}120$; real GDP at year-1 prices is $12 \\times 200 = 2{,}400$. The deflator is $3{,}120 \\div 2{,}400 \\times 100 = 130$ exactly. Three growth rates fall out: nominal growth $56\\%$, real growth $20\\%$, deflator growth $30\\%$ \u2014 and the three compose multiplicatively: $1.56 = 1.20 \\times 1.30$.',
    },
    {
      kind: 'para',
      text: 'Notice what the tea census reveals about the DEFENSE of each number. The nominalist says output rose 56% and is technically correct; the realist says output rose 20% and is also correct; the price-watcher says prices rose 30% and is correct too. No one lied — the three numbers answer three different questions, and only the multiplication ties them together. Exam questions exploit exactly this: they hand you two of the three and ask for the third, testing whether you compose or confuse.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The deflator is NOT inflation, exactly',
      text: 'The deflator’s GROWTH is the inflation rate of DOMESTIC PRODUCTION — not of the consumption basket. Its level is meaningless without the base. An exam option that says the deflator measures the cost of living is wrong twice: cost-of-living is the CPI’s job, and the deflator’s LEVEL (175.92) is a base-relative position, not a price RISE. The rise is the growth rate (3.10%), always.',
    },
    {
      kind: 'figure',
      caption: 'The tea economy\u2019s three bars. Year-1 nominal 2,000 (the base); year-2 nominal 3,120 at year-2 prices; year-2 real 2,400 \u2014 the same 12 kg re-priced at year-1 rates. The +56% nominal headline splits into +20% quantities and +30% prices; the deflator 130 carries the split exactly.',
      svg: macro1BFig2({ aria: 'Three bars for the tea economy: year 1 nominal 2,000, year 2 nominal 3,120, year 2 real 2,400, with arrows noting quantities rose 20 percent and the repricing at year-1 rates; footnote: the deflator is 130 exactly and prices rose 30 percent.' }),
    },
    {
      kind: 'derivation',
      title: 'The growth decomposition: nominal \u2248 real + prices',
      statement: 'Claim: nominal growth factors multiply into a real growth factor and a deflator growth factor: $(1 + g_{\\text{nom}}) = (1 + g_{\\text{real}}) \\times (1 + g_{\\text{defl}})$.',
      steps: [
        { label: 'From the definition', explanation: 'Nominal GDP in year $t$ is real GDP times the deflator (in fractional form): $N_t = R_t \\times D_t / 100$.' },
        { label: 'Take ratios across years', explanation: '$\\frac{N_{t+1}}{N_t} = \\frac{R_{t+1}}{R_t} \\times \\frac{D_{t+1}}{D_t}$ \u2014 the 100s cancel, leaving growth factor times growth factor.' },
        { label: 'In growth-rate notation', explanation: '$1 + g_{\\text{nom}} = (1 + g_{\\text{real}})(1 + g_{\\text{defl}})$, which for small rates approximates $g_{\\text{nom}} \\approx g_{\\text{real}} + g_{\\text{defl}}$.' },
        { label: 'The official instance', explanation: 'FY25: nominal factor $1.098$, real factor $1.065$, so the deflator factor is $1.098 \\div 1.065 = 1.0310$ \u2014 deflator growth $3.10\\%$. The approximate decomposition would say $9.8 - 6.5 = 3.3$; the exact arithmetic says $3.10$.', },
      ],
      result: 'Hence $(1 + g_{\\text{nom}}) = (1 + g_{\\text{real}})(1 + g_{\\text{defl}})$: the deflator\u2019s growth is the exact residual, $1.098 \\div 1.065 - 1 = 3.0986\\%$, not the naive $3.3\\%$ subtraction. For example, this is the one-line method to back out inflation from any published nominal and real pair.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The subtraction shortcut and its overshoot',
      text: 'Exams reward the exact product form and punish the reflexive subtraction. Subtracting $6.5$ from $9.8$ gives $3.3$; dividing $1.098$ by $1.065$ gives $3.10$. The gap is the cross-term $g_{\\text{real}} \\times g_{\\text{defl}}$, which grows with the rates themselves. Use subtraction only as a FIRST GUESS, then divide \u2014 the CUET and UGC-NET numeric options are spaced precisely to catch the shortcut.',
    },
    { kind: 'heading', text: 'The official pair, base 2011-12' },
    {
      kind: 'para',
      text: 'India\u2019s FY 2024-25 Provisional Estimates supply the cleanest textbook pair in the official record. Nominal GDP \u2014 the economy\u2019s output at CURRENT prices \u2014 is \u20b9330.68 lakh crore, having grown $9.8\\%$ from FY 2023-24\u2019s \u20b9301.23. Real GDP \u2014 the same output repriced at 2011-12\u2019s prices \u2014 is \u20b9187.97 lakh crore, having grown $6.5\\%$ from \u20b9176.51. The deflator: $330.68 \\div 187.97 \\times 100 = 175.92$, and its growth: $1.098 \\div 1.065 - 1 = 3.10\\%$. One pair, four numbers, and every one of them is exam-live.',
    },
    {
      kind: 'para',
      text: 'The pair also shows why BOTH totals must be published. The nominal total answers the fiscal questions \u2014 tax collections, debt ratios, wage bills scale with CURRENT rupees, so budget arithmetic is nominal arithmetic. The real total answers the welfare and growth questions \u2014 how much STUFF the economy made. A newspaper headline that says the economy grew $9.8\\%$ is quoting nominal; the growth exam answer is $6.5\\%$; and the $3.10\\%$ in between is the year\u2019s measured price rise across ALL domestic production. Three different honest questions, three different numbers.',
    },
    {
      kind: 'example',
      title: 'Reading the deflator as a price level',
      statement: 'The FY25 deflator stands at 175.92 on the 2011-12 base. Express the average price rise since the base year as a percent, and as an approximate annual rate over the twelve-year span.',
      steps: [
        'The level: prices are $175.92\\%$ of base-year prices.',
        'The rise: $175.92 - 100 = 75.92\\%$ cumulatively.',
        'The annual rate: $1.7592^{1/12} - 1 \\approx 0.048$ \u2014 about $4.8\\%$ a year on a geometric average.',
        'Check against the decomposition route: recent-year deflator growth ran near $3\\%$, with earlier vintages higher \u2014 the geometric average reconciles the two.',
      ],
    },
    { kind: 'heading', text: 'The new base changes the ruler, not the economy' },
    {
      kind: 'para',
      text: 'On 27 February 2026, MoSPI released the NEW SERIES of national accounts with base year 2022-23, replacing the 2011-12 base that had run since 2015. The official rationale is worth quoting: FY 2022-23 is a recent normal year \u2014 after the COVID disruption \u2014 with robust data availability. Every level in the accounts was re-expressed on the new ruler. Under the new series, FY 2025-26\u2019s advance estimates read: real GDP \u20b9322.58 lakh crore, growing $7.6\\%$; nominal GDP \u20b9345.47 lakh crore, growing $8.6\\%$ over FY 2024-25\u2019s \u20b9318.07.',
    },
    {
      kind: 'para',
      text: 'Now the lesson\u2019s central contrast. Under the OLD base, FY25\u2019s deflator stands at $175.92$. Under the NEW base, the FY26 deflator is $345.47 \\div 322.58 \\times 100 = 107.10$. Same economy, two rulers, two levels \u2014 because the deflator\u2019s 100 sits at DIFFERENT calendar years. The deflator growth rates, though, travel between the bases untouched: $7.6\\%$ real and $8.6\\%$ nominal against the new base still decompose the same way. Growth rates are base-free; LEVELS are base-relative. Figure 3 draws the two rulers side by side.',
    },
    {
      kind: 'figure',
      caption: 'One economy, two rulers. The old series (base 2011-12) puts FY25\u2019s deflator at 175.92; the new series (base 2022-23) puts FY26\u2019s at 107.10. The dotted line marks 100 \u2014 each ruler\u2019s own base year. The lesson: quote the level WITH its base, and move between bases through growth rates, never through levels.',
      svg: macro1BFig3({ aria: 'Two bars: 175.92 for the old series FY25 on base 2011-12 and 107.10 for the new series FY26 on base 2022-23, a dotted line at 100 marking each base year; footnote: levels are base-relative, the same economy reads differently on the two rulers.' }),
    },
    {
      kind: 'para',
      text: 'The rebase also rewrote the LEVELS of the same year: FY 2024-25 nominal GDP is \u20b9330.68 lakh crore on the old base but \u20b9318.07 lakh crore on the new one. That is not a contradiction and not an error \u2014 it is the rebase reweighting the production basket and revising source data, exactly what a rebase is FOR. The exam-safe habit: when a question quotes a rupee LEVEL, ask which base and which vintage; when it quotes a GROWTH RATE, the base matters less. Every 2026-era answer sheet that forgets this conflates two rulers.',
    },
    {
      kind: 'table',
      caption: 'The two rulers at a glance \u2014 official figures quoted in this lesson.',
      head: ['Series', 'Base year', 'Quote', 'Value'],
      rows: [
        ['old (PE 30 May 2025)', '2011-12', 'nominal GDP FY25', '\u20b9330.68 lakh crore'],
        ['old (PE 30 May 2025)', '2011-12', 'real GDP FY25', '\u20b9187.97 lakh crore'],
        ['old (PE 30 May 2025)', '2011-12', 'deflator FY25', '175.92'],
        ['new (27 Feb 2026)', '2022-23', 'nominal GDP FY26 SAE', '\u20b9345.47 lakh crore'],
        ['new (27 Feb 2026)', '2022-23', 'real GDP FY26 SAE', '\u20b9322.58 lakh crore'],
        ['new (27 Feb 2026)', '2022-23', 'deflator FY26 SAE', '107.10'],
        ['new (27 Feb 2026)', '2022-23', 'FY25 nominal, re-expressed', '\u20b9318.07 lakh crore'],
      ],
    },
    { kind: 'heading', text: 'The deflator against the CPI' },
    {
      kind: 'para',
      text: 'Two price indices, two jobs. The GDP DEFLATOR prices everything the economy PRODUCES this year \u2014 its basket is the whole of domestic final production, and the basket MOVES every year as production changes. The CONSUMER PRICE INDEX prices a FIXED basket of consumer goods \u2014 the same shopping list, re-priced monthly \u2014 and that basket includes IMPORTED goods, which the deflator excludes by construction. The two can and do diverge: an oil price spike lands in the CPI immediately, while it reaches the deflator only through domestically produced goods and services.',
    },
    {
      kind: 'para',
      text: 'The difference is a choice of WEIGHTS, and index-number theory has two canonical names for it. The LASPEYRES index freezes the basket at the BASE period\u2019s quantities; the PAASCHE index uses the CURRENT period\u2019s quantities. Work our own two-good census: good A moves price $10 \\to 12$ with quantity $100 \\to 90$; good B moves price $20 \\to 20$ with quantity $50 \\to 70$. The Laspeyres price index for year 2 is $\\frac{12 \\times 100 + 20 \\times 50}{10 \\times 100 + 20 \\times 50} \\times 100 = \\frac{2{,}200}{2{,}000} \\times 100 = 110.0$. The Paasche is $\\frac{12 \\times 90 + 20 \\times 70}{10 \\times 90 + 20 \\times 70} \\times 100 = \\frac{2{,}480}{2{,}300} \\times 100 = 107.83$.',
    },
    {
      kind: 'figure',
      caption: 'The two index families on the same data. Laspeyres (frozen base-year weights) reads 110.0; Paasche (current weights) reads 107.83 \u2014 buyers shifted toward the unchanged-price good B, so the moving-weight index sits below the frozen-weight one. The CPI is Laspeyres-like; the GDP deflator is Paasche-like (its weights are each year\u2019s actual output).',
      svg: macro1BFig4({ aria: 'Left panel: the two-goods census with Laspeyres 2,200 over 2,000 equals 110.0 and Paasche 2,480 over 2,300 equals 107.83; right panel: two bars at 110.0 and 107.83; footnote: the index number is a family trait, not a fact of nature.' }),
    },
    {
      kind: 'para',
      text: 'Why does Paasche sit LOWER here? Because buyers partially dodged the dearer good: A\u2019s price rose a fifth while its quantity fell a tenth; B\u2019s unchanged price drew the extra volume. The frozen-weight index keeps charging you for the A you no longer buy; the moving-weight index credits the substitution. The general law \u2014 when substitution happens, Laspeyres prices rise faster than Paasche \u2014 is the reason statistical agencies rebase CPI baskets periodically, and the reason the GDP deflator (whose weights are each year\u2019s ACTUAL output) is called an implicit index: it needs no fixed basket because the national accounts provide the weights.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: index-number questions',
      text: 'UGC NET Economics unit 2 and the CUET numeric both test the Laspeyres\u2013Paasche pair on small censuses \u2014 compute both indices, name which uses which weights, and say which is bigger under substitution. The NCERT class-12 chapter\u2019s nominal-versus-real section supplies the deflator formula; the exam twist is nearly always the CONTRAST question: CPI (fixed basket, includes imports) versus deflator (moving basket, domestic production only).',
    },
    { kind: 'heading', text: 'Real rates and real quantities' },
    {
      kind: 'para',
      text: 'The deflator\u2019s craft extends to every nominal quantity a contract fixes. A loan at $8\\%$ with inflation at $5\\%$ does not earn $3\\%$ in real terms \u2014 that is the arithmetic approximation, and the exact answer is lower. The exact real growth factor: $\\frac{1.08}{1.05} = 1.028571\\ldots$, so the real rate is $2.86\\%$. The approximation $8 - 5 = 3\\%$ OVERSHOOTS because it ignores the cross-term \u2014 the same overshoot the growth decomposition taught, met again in a contract\u2019s clothing.',
    },
    {
      kind: 'derivation',
      title: 'The exact real rate',
      statement: 'Claim: for nominal rate $n$ and inflation rate $i$, the exact real rate is $\\frac{1 + n}{1 + i} - 1$, and the approximation $n - i$ always overstates it when $n > i > 0$.',
      steps: [
        { label: 'One rupee lends to', explanation: '$1 + n$ nominal rupees after a year.' },
        { label: 'Deflate to base rupees', explanation: 'Real value $= \\frac{1 + n}{1 + i}$ \u2014 the nominal receipt priced at this year\u2019s money valued in base-year money.' },
        { label: 'Subtract the principal', explanation: 'Real rate $= \\frac{1+n}{1+i} - 1 = \\frac{n - i}{1 + i}$.' },
        { label: 'Compare with the shortcut', explanation: '$\\frac{n-i}{1+i} < n - i$ whenever $i > 0$: the approximation ignores the division by $1+i$. Instance: $\\frac{0.08 - 0.05}{1.05} = 0.028571$ \u2014 $2.86\\%$ exact against $3\\%$ approximate.' },
      ],
      result: 'Hence real rate $= \\frac{1+n}{1+i} - 1$: quote $2.86\\%$ for the $8\\%$-against-$5\\%$ loan, not $3\\%$. For example, every real-wage and real-interest exam numeric is this one division wearing a story.',
    },
    {
      kind: 'para',
      text: 'The same division prices real WAGES: a $6\\%$ wage rise against $4\\%$ inflation is a $\\frac{1.06}{1.04} - 1 = 1.92\\%$ real gain, not $2\\%$. And it prices real EXCHANGE comparisons across vintages: seat A\u2019s per-capita figures are real quantities precisely because this lesson\u2019s arithmetic stripped the price layer off them. The two lessons form one ruler-craft: seat A measured, this lesson de-priced \u2014 and every growth sentence in the exam papers is the product of the two.',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) nominal totals fuse quantity and price; real totals re-price at base-year rates. (ii) Deflator $=$ nominal $\\div$ real $\\times 100$, exactly 100 on the base year. (iii) Growth decomposes multiplicatively \u2014 divide, never subtract, when the answer must be exact. (iv) The FY25 official pair reads 330.68 nominal against 187.97 real \u2192 175.92 on the 2011-12 base; the new 2022-23 base re-levels the ladder to 107.10 for FY26. (v) The deflator is an implicit Paasche across all domestic production; the CPI is a Laspeyres over a fixed consumption basket that includes imports. (vi) Exact real rates divide, and the shortcut overshoots. The next lesson asks what the census, so carefully de-priced, still cannot see.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Why bases are rebased at all',
      text: 'A base year is a census of the economy\u2019s SHAPE \u2014 which goods, which weights, which sources. Structures drift: new products appear, old ones fade, quality changes. The 2026 rebase to 2022-23 is the ninth such reset in India\u2019s accounts (the ladder runs from 1948-49 onward), and each reset exists so that the REAL series measures quantities against a RELEVANT price structure. Rebase arithmetic is therefore not a technicality but the reason India\u2019s real series still describes the economy it measures.',
    },
    {
      kind: 'para',
      text: 'The official pair deserves one more reading pass before the new base arrives. The FY25 deflator of 175.92 does not say prices ROSE 175.92% — it says prices stand at 175.92% of the base. And the pair’s two GROWTH rates are measured on the SAME base on both sides of each ratio: nominal 9.8% is current-over-current, real 6.5% is constant-over-constant, so the quotient 3.10% is a clean within-ruler comparison. This is why the decomposition is trustworthy even across a vintage: both factors are read off the same ruler before the division.',
    },
    {
      kind: 'example',
      title: 'Backing real growth out of a press headline',
      statement: 'A headline says: nominal GDP grew 9.8% and prices (deflator growth) rose 3.10%. What was real growth?',
      steps: [
        'Set up the product form: $(1 + g_{\\text{real}})(1 + g_{\\text{defl}}) = 1 + g_{\\text{nom}}$.',
        'Substitute: $(1 + g_{\\text{real}})(1.0310) = 1.098$.',
        'Divide: $1 + g_{\\text{real}} = 1.098 \\div 1.0310 = 1.0650$.',
        'Hence real growth $= 6.50\\%$ — and the official pair is reproduced from any two of its three numbers.',
      ],
    },
    {
      kind: 'heading', text: 'The official pair, base 2011-12' },
    {
      kind: 'para',
      text: 'India’s FY 2024-25 Provisional Estimates supply the cleanest textbook pair in the official record. Nominal GDP — the economy’s output at CURRENT prices — is ₹330.68 lakh crore, having grown 9.8% from FY 2023-24’s ₹301.23. Real GDP — the same output repriced at 2011-12’s prices — is ₹187.97 lakh crore, having grown 6.5% from ₹176.51. The deflator: $330.68 \\div 187.97 \\times 100 = 175.92$, and its growth: $1.098 \\div 1.065 - 1 = 3.10\\%$. One pair, four numbers, and every one of them is exam-live.',
    },
    {
      kind: 'para',
      text: 'The pair also shows why BOTH totals must be published. The nominal total answers the fiscal questions — tax collections, debt ratios, wage bills scale with CURRENT rupees, so budget arithmetic is nominal arithmetic. The real total answers the welfare and growth questions — how much STUFF the economy made. A newspaper headline that says the economy grew 9.8% is quoting nominal; the growth exam answer is 6.5%; and the 3.10% in between is the year’s measured price rise across ALL domestic production. Three different honest questions, three different numbers.',
    },
    {
      kind: 'para',
      text: 'The per-capita figures ride the same split. The official table’s per-capita GDP of ₹1,33,501 is a REAL per-capita figure on the 2011-12 base; its 5.5% growth is real growth per head. Nominal per-capita magnitudes exist alongside them precisely so that wage and budget comparisons can be made in current rupees. Whenever a question says per-capita INCOME without a qualifier, the safe reading is real per-capita NNI — the welfare quantity — and the deflation arithmetic behind it is this lesson’s own.',
    },
    {
      kind: 'example',
      title: 'Reading the deflator as a price level',
      statement: 'The FY25 deflator stands at 175.92 on the 2011-12 base. Express the average price rise since the base year as a percent, and as an approximate annual rate over the twelve-year span.',
      steps: [
        'The level: prices are $175.92\\%$ of base-year prices.',
        'The rise: $175.92 - 100 = 75.92\\%$ cumulatively.',
        'The annual rate: $1.7592^{1/12} - 1 \\approx 0.048$ — about $4.8\\%$ a year on a geometric average.',
        'Check against the decomposition route: recent-year deflator growth ran near $3\\%$, with earlier vintages higher — the geometric average reconciles the two.',
      ],
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Why bases are rebased at all',
      text: 'A base year is a census of the economy’s SHAPE — which goods, which weights, which sources. Structures drift: new products appear, old ones fade, quality changes. The 2026 rebase to 2022-23 is the ninth such reset in India’s accounts (the ladder runs from 1948-49 onward), and each reset exists so that the REAL series measures quantities against a RELEVANT price structure. Rebase arithmetic is therefore not a technicality but the reason India’s real series still describes the economy it measures.',
    },
    {
      kind: 'para',
      text: 'The rebase also rewrote the LEVELS of the same year: FY 2024-25 nominal GDP is ₹330.68 lakh crore on the old base but ₹318.07 lakh crore on the new one. That is not a contradiction and not an error — it is the rebase reweighting the production basket and revising source data, exactly what a rebase is FOR. The exam-safe habit: when a question quotes a rupee LEVEL, ask which base and which vintage; when it quotes a GROWTH RATE, the base matters less. Every 2026-era answer sheet that forgets this conflates two rulers.',
    },
    {
      kind: 'para',
      text: 'Why does Paasche sit LOWER here? Because buyers partially dodged the dearer good: A’s price rose a fifth while its quantity fell a tenth; B’s unchanged price drew the extra volume. The frozen-weight index keeps charging you for the A you no longer buy; the moving-weight index credits the substitution. The general law — when substitution happens, Laspeyres prices rise faster than Paasche — is the reason statistical agencies rebase CPI baskets periodically, and the reason the GDP deflator (whose weights are each year’s ACTUAL output) is called an implicit index: it needs no fixed basket because the national accounts provide the weights.',
    },
    {
      kind: 'para',
      text: 'The two families also answer different honesty questions. The Laspeyres CPI tells the household how much MORE it costs to buy LAST year’s life today — the compensation question, which is why wage contracts and dearness allowances index on it. The Paasche deflator tells the statistician how much of the nominal expansion was price across what was ACTUALLY produced — the measurement question. Neither is the true cost of living; each is the right instrument for its own question, and exams reward naming the instrument.',
    },
    {
      kind: 'para',
      text: 'The same division prices real WAGES: a 6% wage rise against 4% inflation is a $\\frac{1.06}{1.04} - 1 = 1.92\\%$ real gain, not 2%. And it prices real EXCHANGE comparisons across vintages: seat A’s per-capita figures are real quantities precisely because this lesson’s arithmetic stripped the price layer off them. The two lessons form one ruler-craft: seat A measured, this lesson de-priced — and every growth sentence in the exam papers is the product of the two.',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) nominal totals fuse quantity and price; real totals re-price at base-year rates. (ii) Deflator $=$ nominal $\\div$ real $\\times 100$, exactly 100 on the base year. (iii) Growth decomposes multiplicatively — divide, never subtract, when the answer must be exact. (iv) The FY25 official pair reads 330.68 nominal against 187.97 real, a 175.92 deflator on the 2011-12 base; the new 2022-23 base re-levels the ladder to 107.10 for FY26. (v) The deflator is an implicit Paasche across all domestic production; the CPI is a Laspeyres over a fixed consumption basket that includes imports. (vi) Exact real rates divide, and the shortcut overshoots. The next lesson asks what the census, so carefully de-priced, still cannot see.',
    },
    {
      kind: 'heading', text: 'Index-number craft: the exam form' },
    {
      kind: 'para',
      text: 'The exam questions on this material come in five recurring shapes, and each has a two-line method. Shape one: compute the deflator from a nominal-real pair — divide, attach the base, stop talking. Shape two: back out the missing member of the growth trio — compose or decompose multiplicatively, never by subtraction. Shape three: compute Laspeyres and Paasche on a small census — build the two numerators and two denominators as four separate totals, then two divisions. Shape four: explain a CPI-versus-deflator divergence — basket breadth, import content, and the weight-frozen-versus-weight-moving distinction, in that order. Shape five: convert a nominal contract quantity to real — the Fisher division, with the overshoot named.',
    },
    {
      kind: 'para',
      text: 'Shape three deserves the worked pattern written out once more, because it is the most mechanical and the most fumbled. The Laspeyres numerator prices the BASE basket at CURRENT prices; the denominator prices the base basket at base prices (which is just base nominal GDP). The Paasche numerator prices the CURRENT basket at current prices (current nominal GDP); the denominator prices the current basket at BASE prices (which is current real GDP). Once the four totals are named, the two indices are two divisions — and the naming IS the understanding: Laspeyres answers what the OLD basket costs now; Paasche answers what the NEW basket costs now relative to what it would have cost then.',
    },
    {
      kind: 'example',
      title: 'The four-totals naming drill on the lesson’s census',
      statement: 'For good A (price 10 to 12, quantity 100 to 90) and good B (price 20 to 20, quantity 50 to 70), name and compute all four index totals, then both indices.',
      steps: [
        'Laspeyres numerator (base basket, current prices): $12 \\times 100 + 20 \\times 50 = 2{,}200$.',
        'Laspeyres denominator (base basket, base prices): $10 \\times 100 + 20 \\times 50 = 2{,}000$.',
        'Paasche numerator (current basket, current prices): $12 \\times 90 + 20 \\times 70 = 2{,}480$.',
        'Paasche denominator (current basket, base prices): $10 \\times 90 + 20 \\times 70 = 2{,}300$.',
        'Hence Laspeyres $= 110.0$ and Paasche $= 107.83$ — and the substitution story explains the ordering.',
      ],
    },
    {
      kind: 'para',
      text: 'A final craft note on QUOTING. A deflator without its base is a number without a unit; an index without its reference year is a direction without a map. The full honest quotation has three parts — the value (107.10), the reference (base 2022-23 = 100), and the vintage (second advance estimate, February 2026). Exams quietly reward all three: the value earns the mark, the base earns the method mark, the vintage earns the reading-comprehension mark. Say all three, every time.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the 2026-era answer sheet',
      text: 'From 2026 the Indian accounts run on TWO published series during the transition: the old base 2011-12 vintages, and the new base 2022-23 series released 27 February 2026. Answer sheets must therefore QUOTE THE BASE with every level, use the NEW series for current-year growth questions (the SAE readings 345.47 nominal and 322.58 real for FY 2025-26), and treat old-base levels as history, not error. UGC NET Economics unit 2 and CUET both frame questions exactly this way from the 2026 cycle onward.',
    },
    {
      kind: 'para',
      text: 'The tea census also exposes what a fixed basket HIDES. Between the two years the economy drank more tea — 12 kg against 10 — but it never changed WHAT it drinks. Real economies do the opposite: the basket itself turns over, goods appear (smartphones did not exist in 2011-12), qualities improve, and a fixed-price valuation of a NEW basket is always an approximation. This is the deep reason bases are rebased periodically: each rebase re-chooses the ruler so that the approximation stays honest. The deflator of any single year is therefore a careful estimate of price change, not a measurement of it — the honesty that separates statistics from arithmetic.',
    },
    {
      kind: 'para',
      text: 'Quality change deserves its own sentence, because exam essay lines ask for it. If this year’s phone costs the same as last year’s but does twice the work, the TRUE price of phone-services fell; a naive price index reports zero inflation. Statistical agencies attempt quality adjustments — hedonic methods, model-comparisons — and the honest answer is that some quality change escapes every index. The deflator inherits this honesty problem from all price indices; the exam-safe statement is that measured deflator growth slightly OVERSTATES pure price change when quality is improving, because the improvements are priced as if they were the old good.',
    },
    {
      kind: 'para',
      text: 'The new series’ sectoral rewrite makes the same point concretely. Between the 2011-12 and 2022-23 rulers, the economy’s production basket shifted visibly: services grew faster than goods, digital and platform activity entered the frame, and the corporate database used for measurement was overhauled. The new base thus re-weights the deflator’s implicit basket toward what India now produces — which is precisely why its price picture (107.10 by the SAE vintage) describes 2025-26 better than the old ruler’s could. Rebase arithmetic is basket maintenance, and basket maintenance is why the series stays true.',
    },
    {
      kind: 'para',
      text: 'One more bond to seat A: the deflator’s Paasche shape is the expenditure identity in disguise. Its numerator IS nominal GDP (the identity’s own total at current prices); its denominator IS real GDP (the identity’s total at base prices). So the deflator is not a third thing bolted onto the accounts — it is the RATIO of the two lenses seat A built. That is why the press note can print nominal and real and let the user compute the deflator: no third measurement exists, only the quotient. A question that asks how the deflator is constructed from the accounts is asking for exactly this recognition.',
    },
    {
      kind: 'para',
      text: 'Practice the recognition once on the official numbers. Nominal FY25: 330.68. Real FY25: 187.97. The quotient: 175.92. Now re-read the quotient as an economy story: to buy the SAME real output at 2011-12 prices cost 187.97; at 2024-25 prices it cost 330.68; the price layer between the two receipts is 75.92% thick. The next year’s thickness (on the new ruler) is 7.10% — the same layer, thinner because the ruler starts closer to now. Thickness is relative; the THINNING RATE (deflator growth) is the inflation number. Every deflator sentence in every exam is one of these two sentences wearing a costume.',
    },
    {
      kind: 'para',
      text: 'And a last word on the division habit itself. Every repair this lesson made to a shortcut — the growth decomposition, the Fisher rate, the real wage — was the same repair: replace a subtraction with a division. The subtraction ignores the cross-term; the division includes it. When rates are small the damage is pennies; when rates are large (hyperinflations, exam distractors set at 40% and 25%) the subtraction is off by whole percentage points. The habit generalizes beyond economics: compose multiplicative processes multiplicatively. The deflator arithmetic is where the habit is trained.',
    },
    {
      kind: 'para',
      text: 'The table of the two rulers rewards one more column of thought: the VINTAGE column. The old series’ FY25 figures are Provisional Estimates from May 2025 — they will be revised again (First Revised, then Final) as better data arrive, INDEPENDENT of the base change. The new series’ FY26 figures are Second Advance Estimates — earlier in the revision ladder, and themselves destined for revision. So the full honest label for any figure is series-base-year, magnitude, and revision vintage. The exam papers from 2026 onward test exactly this three-part literacy, because the transition period makes lazy quoting visibly wrong.',
    },
    {
      kind: 'para',
      text: 'For the GDP-deflator-versus-CPI contrast, one more concrete divergence example cements the mechanics. Suppose an oil price spike lifts import prices 10% in a year while domestic production prices barely move. The CPI, whose basket includes fuel and imported goods at frozen weights, jumps; the deflator, which prices only DOMESTIC production and re-weights toward whatever India actually made, moves little. The wage negotiator watching the CPI and the national accountant watching the deflator will honestly disagree about “inflation” — because they are answering different questions with different baskets. Neither is wrong; the vocabulary must carry the distinction.',
    },
    {
      kind: 'para',
      text: 'The Laspeyres–Paasche ordering has one more exam-facing consequence worth naming: BIAS DIRECTION. A Laspeyres price index systematically OVERSTATES the cost-of-living rise (it ignores beneficial substitution), and a Paasche systematically UNDERSTATES it (it assumes the substitution is free). Irving Fisher’s ideal index — the geometric mean of the two — brackets the truth, and some statistical agencies report chain-weighted indices precisely to split the difference. India’s deflator stays Paasche-form because the accounts themselves provide the current weights; the exam answer names the bias directions and the Fisher compromise.',
    },
    {
      kind: 'para',
      text: 'Walk one full exam numeric end to end to see every law working together. A paper states: nominal GDP grew from 2,000 to 2,352 across two years; the deflator moved from 100 to 120; find real growth and state the base. Method: the deflator’s base is year 1 (it reads 100 there). Real year 2: $2{,}352 \\div 120 \\times 100 = 1{,}960$. Real growth: $1{,}960 \\div 2{,}000 - 1 = -2\%$ — the economy SHRANK in real terms while expanding 17.6% nominally, because 20% inflation absorbed and exceeded the whole nominal gain. Every trap in the paper is now visible: the nominal reader sees growth, the real reader sees contraction, and only the deflator’s arithmetic reconciles them.',
    },
    {
      kind: 'para',
      text: 'The reverse construction is the setter’s other favourite: build a question FROM the identities so that each wrong option is a specific slip. Given real growth 6.5% and inflation 3.10%, the nominal growth MUST be $1.065 \\times 1.0310 - 1 = 9.80\%$; the distractors are 9.6% (subtraction), 9.9% (cross-term added instead of multiplied), 6.5% (inflation ignored), and 3.10% (the two rates swapped). Knowing the setter’s construction does not just answer this question — it inoculates against the whole family, because every member is the same product-form identity with different clothing.',
    },
    {
      kind: 'para',
      text: 'One closing connection to the chapter’s opening lesson, stated once for the revision file. Seat A’s three lenses measured the economy ONCE — at current prices, fused. This lesson’s arithmetic runs the same totals through the deflator and reads them AGAIN at base prices, separated. The next lesson interrogates what the separated numbers still hide — the home production the market never priced, the distribution the mean never shows, the damage the ledger never books. The ruler-craft of measurement and de-pricing is now complete; the honesty-craft of interpretation is what remains.',
    },
    {
      kind: 'para',
      text: 'A footnote for the historically curious, which exam essays sometimes ask for. Index numbers of output date to the late seventeenth century, when William Petty and Gregory King attempted England’s income; the Laspeyres and Paasche formulas are named for the nineteenth-century German statisticians who formalized them, and Irving Fisher — economist and Yale engineer — systematized the ideal-index compromise. The vocabulary this lesson uses is therefore older than most of the data it now measures; the deflator arithmetic is one of the oldest continuously-running crafts in economics, and the 2026 rebase is simply its newest Indian run.',
    },
    {
      kind: 'exercises',
      title: 'The deflator arithmetic \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'An economy\u2019s nominal GDP is 500 and its real GDP on the chosen base is 400. Compute the deflator.',
              solution: [
                'Sol. The deflator is the nominal-over-real ratio scaled by 100 \u2014 one division.',
                '$500 \\div 400 \\times 100 = 125$.',
                'Read it: prices are 125% of base-year prices \u2014 a 25% rise since the base.',
              ],
              answer: '125',
            },
            {
              q: 'State the two things the base year fixes, and what the deflator equals in the base year itself.',
              solution: [
                'Sol. The base year pins the price structure used for every real total \u2014 and pins the deflator\u2019s 100.',
                'It fixes (i) the prices at which quantities are re-valued and (ii) the index\u2019s reference level.',
                'In the base year, nominal and real coincide, so the deflator is exactly 100.',
              ],
              answer: 'The base\u2019s prices for re-valuation and the index\u2019s 100; the deflator is exactly 100 in the base year.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Year-2 nominal GDP is 1,560; year-2 real GDP on the year-1 base is 1,200. Compute the deflator and both growth rates if year-1 nominal was 1,000 and year-1 real was 1,000.',
              solution: [
                'Sol. Deflator first, then the two growth factors \u2014 all divisions.',
                'Deflator: $1{,}560 \\div 1{,}200 \\times 100 = 130$.',
                'Nominal growth: $1{,}560 \\div 1{,}000 - 1 = 56\\%$. Real growth: $1{,}200 \\div 1{,}000 - 1 = 20\\%$.',
                'Check the product form: $1.20 \\times 1.30 = 1.56$ \u2014 the decomposition closes exactly.',
              ],
              answer: 'Deflator 130; nominal +56%, real +20%; 1.20 \u00d7 1.30 = 1.56.',
            },
            {
              q: 'A published pair: nominal growth 9.8%, real growth 6.5%. Compute the exact deflator growth, and give the shortcut\u2019s answer for contrast.',
              solution: [
                'Sol. Divide the factors; subtract only as a first guess.',
                'Exact: $1.098 \\div 1.065 - 1 = 0.030986$ \u2192 $3.10\\%$.',
                'Shortcut: $9.8 - 6.5 = 3.3\\%$ \u2014 overshoots by the cross-term.',
                'The exam answer is 3.10%; the shortcut is only the warm-up.',
              ],
              answer: 'Exact 3.10%; shortcut 3.3% (overshoots).',
              figures: [
                {
                  caption: 'The two bars of this exercise: the exact 3.10% against the shortcut\u2019s 3.30% \u2014 the gap is the cross-term.',
                  svg: macro1BSol1({ aria: 'Two bars: exact deflator growth 3.10 percent from dividing 1.098 by 1.065, against the shortcut 3.30 percent from subtracting; a dashed gap labelled the cross-term.' }),
                },
              ],
            },
            {
              q: 'A wage settles 6% for a year with 4% inflation. Compute the exact real gain.',
              solution: [
                'Sol. The same Fisher division, wage clothing.',
                '$1.06 \\div 1.04 - 1 = 0.01923$ \u2192 $1.92\\%$.',
                'The shortcut $6 - 4 = 2\\%$ overshoots \u2014 state both and quote the exact one.',
              ],
              answer: 'Exact 1.92% (shortcut 2% overshoots).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'From the official pair (nominal 330.68, real 187.97 lakh crore), compute the FY25 deflator to two decimals and state its meaning with the base attached.',
              solution: [
                'Sol. One division, then the honest sentence.',
                '$330.68 \\div 187.97 \\times 100 = 175.92$.',
                'Meaning: FY25 prices stood at 175.92% of their 2011-12 selves \u2014 a 75.92% cumulative rise on the 2011-12 base.',
              ],
              answer: '175.92 on the 2011-12 base \u2014 prices 75.92% above the base year.',
            },
            {
              q: 'On the new series, FY26 SAE nominal is 345.47 and real is 322.58 lakh crore. Compute the deflator and reconcile it against the old-base 175.92.',
              solution: [
                'Sol. Same division, different ruler.',
                '$345.47 \\div 322.58 \\times 100 = 107.10$ on the 2022-23 base.',
                'Reconciliation: 175.92 and 107.10 are the SAME economy on two rulers \u2014 the deflator\u2019s 100 sits at 2011-12 in one series and 2022-23 in the other.',
                'Growth rates travel between the bases; levels do not.',
              ],
              answer: '107.10 on the 2022-23 base; the two levels are base-relative, not contradictory.',
            },
            {
              q: 'Compute the Laspeyres and Paasche price indices for year 2: good A price 10 \u2192 12, quantity 100 \u2192 90; good B price 20 \u2192 20, quantity 50 \u2192 70.',
              solution: [
                'Sol. Laspeyres freezes base quantities; Paasche uses year-2 quantities.',
                'Laspeyres: numerator $12 \\times 100 + 20 \\times 50 = 2{,}200$; denominator $10 \\times 100 + 20 \\times 50 = 2{,}000$; index $110.0$.',
                'Paasche: numerator $12 \\times 90 + 20 \\times 70 = 2{,}480$; denominator $10 \\times 90 + 20 \\times 70 = 2{,}300$; index $107.83$.',
                'Paasche sits below Laspeyres because buyers dodged the dearer good \u2014 substitution at work.',
              ],
              answer: 'Laspeyres 110.0; Paasche 107.83.',
              figures: [
                {
                  caption: 'The census\u2019s four bars: each index\u2019s numerator against its denominator \u2014 2,200/2,000 and 2,480/2,300.',
                  svg: macro1BSol2({ aria: 'Four bars: Laspeyres numerator 2,200 over denominator 2,000, Paasche numerator 2,480 over denominator 2,300; footnote: same prices, different weights.' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A press note reports nominal GDP grew 11.0% on the new base while real GDP grew 8.2%. Back out the exact deflator growth, and state what the number measures.',
              solution: [
                'Sol. Divide the two growth factors.',
                '$1.110 \\div 1.082 - 1 = 0.02588$ \u2192 $2.59\\%$.',
                'It measures the growth of prices across ALL domestic production on the new base \u2014 the implicit Paasche price rise.',
                'The shortcut 2.8% overshoots; quote the division.',
              ],
              answer: 'Exact deflator growth 2.59% \u2014 the implicit price rise of domestic production.',
            },
            {
              q: 'An economy reports deflator 128 in year 2 and 120 in year 1 (same base). Compute the inflation rate for the year, and the nominal growth if real growth was 4%.',
              solution: [
                'Sol. Deflator growth IS the inflation rate here; then compose.',
                'Inflation: $128 \\div 120 - 1 = 6.67\\%$.',
                'Nominal factor: $1.04 \\times 1.0667 = 1.1093$ \u2192 $10.93\\%$.',
                'The shortcut $4 + 6.67 = 10.67\\%$ overshoots by the cross-term.',
              ],
              answer: 'Inflation 6.67%; nominal growth 10.93% (shortcut 10.67% overshoots).',
            },
            {
              q: 'The CPI rises 7% while the GDP deflator rises 3.1% in the same year. Give TWO structural reasons the pair can diverge so far, grounded in this lesson\u2019s basket story.',
              solution: [
                'Sol. The two indices price different baskets with different weights.',
                'Reason one: the CPI\u2019s fixed basket includes IMPORTED goods; the deflator covers only domestic production \u2014 an import-price spike lifts the CPI alone.',
                'Reason two: the CPI\u2019s weights are frozen (Laspeyres) while the deflator\u2019s move with output each year (Paasche) \u2014 substitution makes the frozen index rise faster.',
                'Hence a 7-vs-3.1 gap is structural, not a data error.',
              ],
              answer: 'Import content of the CPI basket; frozen vs moving weights (Laspeyres vs Paasche).',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A three-year table reads: nominal 100, 118, 141.6; deflator 100, 108, 118. Compute real GDP for each year and the year-by-year real growth rates.',
              solution: [
                'Sol. Real = nominal over deflator \u00d7 100, year by year.',
                'Year 1: real $= 100$. Year 2: $118 \\div 108 \\times 100 = 109.26$. Year 3: $141.6 \\div 118 \\times 100 = 120.0$.',
                'Real growth year 2: $9.26\\%$; year 3: $120 \\div 109.26 - 1 = 9.83\\%$.',
                'Check year 3 directly: nominal $+20\\%$ against deflator $+9.26\\%$ composes to $1.20 \\div 1.0926 = 1.0983$. \u2713',
              ],
              answer: 'Real 100, 109.26, 120.0; real growth 9.26% then 9.83%.',
            },
            {
              q: 'Rebase practice: an economy\u2019s deflator reads 180 on the old base (base year 2010). The same year reads 150 on the new base. State the new-base value of the 180 reading and what travels unchanged.',
              solution: [
                'Sol. Levels convert by the ratio of the two rulers\u2019 readings of the same year.',
                'The same year reads 180 on the old ruler and 150 on the new: the conversion factor is $150 \\div 180$.',
                'New-base value: $180 \\times \\frac{150}{180} = 150$ \u2014 the level MOVES, the underlying prices do not.',
                'Growth rates computed within either series are untouched by the conversion.',
              ],
              answer: '150 on the new base \u2014 levels convert by the rulers\u2019 cross-ratio, growth rates travel.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A two-good economy reports: good C price 5 \u2192 6, quantity 40 \u2192 50; good D price 8 \u2192 8, quantity 25 \u2192 30. Compute nominal GDP, real GDP (year-1 base) and the deflator for year 2, then explain why the deflator is Paasche-shaped and compute the Laspeyres index for contrast.',
              solution: [
                'Sol. Build the totals, then read the deflator\u2019s shape.',
                'Nominal year 2: $6 \\times 50 + 8 \\times 30 = 540$. Nominal year 1: $5 \\times 40 + 8 \\times 25 = 400$.',
                'Real year 2 at year-1 prices: $5 \\times 50 + 8 \\times 30 = 490$. Deflator: $540 \\div 490 \\times 100 = 110.20$.',
                'Numerator and denominator both use YEAR-2 quantities \u2014 current-quantity weights: Paasche by construction.',
                'Laspeyres contrast: $\\frac{6 \\times 40 + 8 \\times 25}{400} \\times 100 = \\frac{440}{400} \\times 100 = 110.0$ \u2014 close here only because substitution was mild.',
              ],
              answer: 'Nominal 540, real 490, deflator 110.20; Paasche-shaped (year-2 weights); Laspeyres 110.0.',
              figures: [
                {
                  caption: 'The Fisher panel for the real-rate arithmetic this set drills: one rupee\u2019s nominal journey, the deflation, the exact 2.86%.',
                  svg: macro1BSol3({ aria: 'Two panels: one rupee grows to 1.08 nominal, deflated by 1.05 to an exact real rate of 2.86 percent; the right panel derives n minus i over 1 plus i, explaining why the 3 percent shortcut overshoots.' }),
                },
              ],
            },
            {
              q: 'A skeptical reader says: \u201cthe new series cut FY25 nominal GDP from 330.68 to 318.07 lakh crore \u2014 the economy SHRANK.\u201d Write the correction the deflator arithmetic licenses, citing what travels and what does not.',
              solution: [
                'Sol. Separate the level question from the growth question.',
                'The rebase re-expresses levels on a 2022-23 ruler and revises sources \u2014 330.68 and 318.07 are the same year on two rulers, not two sizes of the economy.',
                'What travels between the bases is the GROWTH structure (the new series\u2019 own nominal growths 11.0% and 9.7% read off the new ruler) \u2014 real quantities were re-valued at 2022-23 prices, not reduced.',
                'The deflator\u2019s own re-leveling (the 175.92-style reset to 107.10) is what makes the two rulers non-comparable level-wise by design.',
              ],
              answer: 'Same year, two rulers: levels re-express, growth rates travel; no shrinking occurred.',
            },
          ],
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Check yourself before moving on',
    },
    {
      kind: 'quiz',
      title: 'The Deflator Arithmetic \u2014 five questions',
      items: [
    {
      q: 'The GDP deflator for year t is defined as',
      options: [
        'real GDP divided by nominal GDP, times 100',
        'nominal GDP divided by real GDP, times 100',
        'nominal GDP minus real GDP, times 100',
        'the CPI of year t divided by the CPI of the base year',
        'nominal GDP of year t divided by nominal GDP of the base year, times 100',
      ],
      answer: 1,
      explain: 'The deflator prices the SAME quantities twice \u2014 once at current rates, once at base rates \u2014 so it is nominal OVER real, scaled by 100. Option (0) is the reciprocal; (2) is a difference, not an index; (3) confuses the deflator with the CPI; (4) is a nominal-growth index, not a price index.',
    },
    {
      q: 'In the tea economy (10 kg at \u20b9200 in year 1; 12 kg at \u20b9260 in year 2), the year-2 deflator on the year-1 base is',
      options: [
        '100 (year 2 is the base)',
        '156 (the nominal growth factor)',
        '130 exactly',
        '120 (the real growth factor)',
        '56 (the nominal growth percentage)',
      ],
      answer: 2,
      explain: 'Nominal year 2 is $3{,}120$; real year 2 at year-1 prices is $12 \\times 200 = 2{,}400$; deflator $= 3{,}120 \\div 2{,}400 \\times 100 = 130$ exactly. Option (0) misreads the base; (1) and (4) quote nominal growth, not prices; (3) quotes quantities.',
    },
    {
      q: 'The new national-accounts series released on 27 February 2026 uses which base year, and what is the moral for deflator LEVELS?',
      options: [
        'base 2011-12; levels are unchanged across bases',
        'base 2022-23; levels rise mechanically with every rebase',
        'base 2011-12; only growth rates are re-expressed',
        'base 2021-22; levels are internationally standardised',
        'base 2022-23; levels are base-relative, so the same economy reads differently on the two rulers',
      ],
      answer: 4,
      explain: 'The official press note names FY 2022-23 as the new base \u2014 a recent normal year after COVID with robust data. The deflator re-levels: 175.92 on the old base for FY25, 107.10 on the new base for FY26 \u2014 levels are base-relative, growth rates travel. Option (0) forgets the rebase entirely; (1) invents a mechanical rule; (2) has the rebase backwards; (3) names a base that was never adopted.',
    },
    {
      q: 'On the two-goods census of this lesson, the Paasche index (107.83) sits BELOW the Laspeyres (110.0) because',
      options: [
        'Paasche always sits below Laspeyres by construction',
        'the two indices use different base years',
        'Paasche excludes imported goods and Laspeyres does not',
        'the census contains an arithmetic error',
        'buyers partially dodged the dearer good, so the current-weight basket loads less on the price rise',
      ],
      answer: 0,
      explain: 'Substitution: good A\u2019s price rose 20% while its quantity fell from 100 to 90, and the extra volume went to unchanged-price B. The moving-weight index therefore charges less for the rise. Option (0) overstates the generality \u2014 the ordering is a substitution phenomenon, not an identity; (1) and (2) confuse the basket story with the CPI story; (3) is false \u2014 both indices here use the same two goods.',
    },
    {
      q: 'A loan pays 8% nominal with inflation at 5%. The EXACT real rate is',
      options: [
        '3.00% \u2014 the arithmetic shortcut',
        '3.13% \u2014 the shortcut run the other way',
        '2.50% \u2014 inflation subtracted twice',
        '2.86% \u2014 the exact division 1.08/1.05 \u2212 1',
        '5.00% \u2014 the inflation rate itself',
      ],
      answer: 3,
      explain: 'The exact real rate is $\\frac{1.08}{1.05} - 1 = 2.857\\%$, which rounds to $2.86\\%$ \u2014 the shortcut $8 - 5 = 3\\%$ OVERSHOOTS by the cross-term. Option (0) is the classic trap; (1), (2) and (4) are magnitudes with no derivation from the data.',
    },
      ],
    },
  ],
}
