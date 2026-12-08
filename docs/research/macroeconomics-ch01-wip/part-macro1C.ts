import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat C palette + font (BOOK_FORMAT vivid table — warm hues only)    */
/* ------------------------------------------------------------------ */
const c1C = {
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
const f1C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1C = (v: number): number => Math.round(v * 10) / 10

const macro1CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1C(x)}" y="${r1C(y)}" font-family="${f1C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1C(x1)}" y1="${r1C(y1)}" x2="${r1C(x2)}" y2="${r1C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro1CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1C(x)}" y="${r1C(y)}" width="${r1C(w)}" height="${r1C(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1C(x)}" y="${r1C(y)}" width="${r1C(w)}" height="${r1C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1CBar = macro1CRect

const macro1CArrow = (x1: number, y1: number, x2: number, y2: number, color = c1C.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return macro1CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1C(x2)},${r1C(y2)} ${r1C(bx + px * 4.5)},${r1C(by + py * 4.5)} ${r1C(bx - px * 4.5)},${r1C(by - py * 4.5)}" fill="${color}"/>`
}

const macro1CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* B1 — measured vs extended GDP (the home ledger) */
const macro1CFig1 = (o: { aria: string }): string => {
  const W = 780, H = 400
  const p: string[] = []
  p.push(macro1CTxt(390, 26, 'the island census: what the market ruler catches, what it misses', 13.5, c1C.ink, 'middle', '700'))
  const base = 310, scale = 0.052
  p.push(macro1CLine(90, base, 690, base, c1C.ink, 1.8))
  p.push(macro1CBar(170, base - 3000 * scale, 160, 3000 * scale, c1C.green, c1C.amber, 1.8))
  p.push(macro1CTxt(250, base - 3000 * scale - 12, '3,000', 13, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(250, base + 24, 'MEASURED GDP', 12, c1C.tealInk, 'middle', '700'))
  p.push(macro1CBar(440, base - 4200 * scale, 160, 4200 * scale, c1C.orange, c1C.amber, 1.8))
  p.push(macro1CTxt(520, base - 4200 * scale - 12, '4,200', 13, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(520, base + 24, 'EXTENDED GDP', 12, c1C.tealInk, 'middle', '700'))
  /* the 1,200 slice */
  p.push(macro1CBar(440, base - 4200 * scale, 160, 1200 * scale, c1C.amber, c1C.amber, 1.8))
  p.push(macro1CTxt(520, base - 4200 * scale + 600 * scale - 4, 'home ledger', 11, c1C.tealInk, 'middle', '700'))
  p.push(macro1CTxt(390, 372, 'the unpriced 1,200 is 40% of the measured total \u2014 the ruler\u2019s blind spot, drawn to scale', 12.5, c1C.orange, 'middle', '700'))
  return macro1CSvg(W, H, o.aria, p)
}

/* B2 — the meal that moves home */
const macro1CFig2 = (o: { aria: string }): string => {
  const W = 800, H = 360
  const p: string[] = []
  p.push(macro1CTxt(400, 30, 'the same meal, two ledgers: the boundary decides the count', 13.5, c1C.ink, 'middle', '700'))
  /* left: restaurant */
  p.push(macro1CRrect(60, 80, 300, 190, 12, c1C.panel, c1C.green, 1.8))
  p.push(macro1CTxt(210, 110, 'EATEN AT THE RESTAURANT', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CArrow(140, 160, 280, 160, c1C.green, 2.4))
  p.push(macro1CTxt(210, 148, '\u20b9150', 13, c1C.green, 'middle', '700'))
  p.push(macro1CTxt(210, 186, 'a market transaction', 11.5, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(210, 208, 'GDP: +150', 12.5, c1C.green, 'middle', '700'))
  p.push(macro1CTxt(210, 242, 'the meal is counted', 11.5, c1C.teal, 'middle'))
  /* right: home */
  p.push(macro1CRrect(440, 80, 300, 190, 12, c1C.panel2, c1C.amber, 1.8))
  p.push(macro1CTxt(590, 110, 'EATEN AT HOME', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CArrow(520, 160, 660, 160, c1C.amber, 2.4, '6 4'))
  p.push(macro1CTxt(590, 148, '\u20b90', 13, c1C.amber, 'middle', '700'))
  p.push(macro1CTxt(590, 186, 'outside the production boundary', 11.5, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(590, 208, 'GDP: \u2212150', 12.5, c1C.red, 'middle', '700'))
  p.push(macro1CTxt(590, 242, 'the meal is still cooked', 11.5, c1C.teal, 'middle'))
  p.push(macro1CTxt(400, 318, 'the meal is identical; the LEDGER moves \u2014 GDP falls 150 and no one is one meal poorer', 12.5, c1C.orange, 'middle', '700'))
  return macro1CSvg(W, H, o.aria, p)
}

/* B3 — twin economies: mean vs median */
const macro1CFig3 = (o: { aria: string }): string => {
  const W = 820, H = 420
  const p: string[] = []
  p.push(macro1CTxt(410, 30, 'twin economies: the same 10,000 mean, different medians', 13.5, c1C.ink, 'middle', '700'))
  const base = 320, scale = 0.02
  /* economy A */
  p.push(macro1CLine(90, base, 380, base, c1C.ink, 1.8))
  p.push(macro1CBar(120, base - 10000 * scale, 60, 10000 * scale, c1C.panel, c1C.amber, 1.8))
  p.push(macro1CTxt(150, base - 10000 * scale - 10, 'mean 10,000', 11.5, c1C.ink, 'middle', '700'))
  p.push(macro1CBar(200, base - 4000 * scale, 60, 4000 * scale, c1C.red, c1C.amber, 1.8))
  p.push(macro1CTxt(230, base - 4000 * scale - 10, 'median 4,000', 11.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(235, base + 22, 'ECONOMY A', 12, c1C.tealInk, 'middle', '700'))
  p.push(macro1CTxt(235, base + 42, 'median/mean = 0.4', 11, c1C.teal, 'middle'))
  /* economy B */
  p.push(macro1CLine(450, base, 740, base, c1C.ink, 1.8))
  p.push(macro1CBar(480, base - 10000 * scale, 60, 10000 * scale, c1C.panel, c1C.amber, 1.8))
  p.push(macro1CTxt(510, base - 10000 * scale - 10, 'mean 10,000', 11.5, c1C.ink, 'middle', '700'))
  p.push(macro1CBar(560, base - 8000 * scale, 60, 8000 * scale, c1C.green, c1C.amber, 1.8))
  p.push(macro1CTxt(590, base - 8000 * scale - 10, 'median 8,000', 11.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(595, base + 22, 'ECONOMY B', 12, c1C.tealInk, 'middle', '700'))
  p.push(macro1CTxt(595, base + 42, 'median/mean = 0.8', 11, c1C.teal, 'middle'))
  p.push(macro1CTxt(410, 394, 'the mean is blind to the spread \u2014 the median/mean ratio is the one-number spread probe', 12.5, c1C.orange, 'middle', '700'))
  return macro1CSvg(W, H, o.aria, p)
}

/* B4 — the four blind spots */
const macro1CFig4 = (o: { aria: string }): string => {
  const W = 820, H = 440
  const p: string[] = []
  p.push(macro1CTxt(410, 30, 'the four blind spots: what the production census cannot see', 13.5, c1C.ink, 'middle', '700'))
  const quads: Array<[number, number, string, string, string]> = [
    [70, 70, 'THE HOME LEDGER', 'unpriced production: cooking, care, own-account work \u2014 outside the market boundary', c1C.panel, c1C.green],
    [430, 70, 'THE SPREAD', 'GDP per capita is a MEAN; the median and the distribution are invisible to it', c1C.panel2, c1C.amber],
    [70, 240, 'THE DAMAGE', 'externalities: pollution harms unbooked; cleanup spending books as PRODUCTION', c1C.panel2, c1C.amber],
    [430, 240, 'THE COMPOSITION', 'the rupees\u2019 USE is invisible: same GDP for schools or for armaments', c1C.panel, c1C.green],
  ]
  for (const [qx, qy, big, small, fill, stroke] of quads) {
    p.push(macro1CRrect(qx, qy, 320, 130, 12, fill, stroke, 1.8))
    p.push(macro1CTxt(qx + 160, qy + 34, big, 12.5, c1C.ink, 'middle', '700'))
    const words = small.split(' ')
    const lines = ['']
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 44) lines.push(w)
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
    }
    lines.forEach((l, k) => p.push(macro1CTxt(qx + 160, qy + 62 + k * 19, l, 10.5, c1C.tealInk, 'middle')))
  }
  p.push(macro1CTxt(410, 414, 'four questions to ask of any GDP figure: boundary? spread? damage? composition?', 12.5, c1C.orange, 'middle', '700'))
  return macro1CSvg(W, H, o.aria, p)
}

/* S1 — the +40% arithmetic panel */
const macro1CSol1 = (o: { aria: string }): string => {
  const W = 760, H = 340
  const p: string[] = []
  p.push(macro1CTxt(380, 30, 'the home-ledger arithmetic: 3,000 + 1,200 = 4,200 (+40%)', 13.5, c1C.ink, 'middle', '700'))
  p.push(macro1CRrect(80, 80, 280, 150, 12, c1C.panel, c1C.green, 1.8))
  p.push(macro1CTxt(220, 112, 'MEASURED', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(220, 140, 'market production: 3,000', 12, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(220, 166, 'unpriced home ledger: 1,200', 12, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(220, 200, 'extension: +40.0%', 13.5, c1C.orange, 'middle', '700'))
  p.push(macro1CRrect(420, 80, 280, 150, 12, c1C.panel2, c1C.amber, 1.8))
  p.push(macro1CTxt(560, 112, 'THE RATIO', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(560, 140, '1,200 \u00f7 3,000 = 0.40', 12.5, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(560, 166, 'extended = 3,000 \u00d7 1.40 = 4,200', 12.5, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(560, 200, 'the blind spot scales with the economy', 11.5, c1C.orange, 'middle', '700'))
  p.push(macro1CTxt(380, 290, 'the SIZE of the blind spot \u2014 not just its existence \u2014 is the exam answer', 12.5, c1C.orange, 'middle', '700'))
  return macro1CSvg(W, H, o.aria, p)
}

/* S2 — the externality ledger */
const macro1CSol2 = (o: { aria: string }): string => {
  const W = 780, H = 360
  const p: string[] = []
  p.push(macro1CTxt(390, 30, 'the externality ledger: the harm is unbilled, the cleanup is billed', 13.5, c1C.ink, 'middle', '700'))
  const base = 280, scale = 0.06
  p.push(macro1CLine(90, base, 690, base, c1C.ink, 1.8))
  p.push(macro1CBar(150, base - 3000 * scale, 110, 3000 * scale, c1C.green, c1C.amber, 1.8))
  p.push(macro1CTxt(205, base - 3000 * scale - 10, '3,000', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(205, base + 22, 'measured GDP', 11.5, c1C.tealInk, 'middle'))
  p.push(macro1CBar(340, base - 2700 * scale, 110, 2700 * scale, c1C.teal, c1C.amber, 1.8))
  p.push(macro1CTxt(395, base - 2700 * scale - 10, '2,700', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(395, base + 22, 'damage-adjusted', 11.5, c1C.tealInk, 'middle'))
  p.push(macro1CBar(530, base - 300 * scale, 110, 300 * scale, c1C.red, c1C.amber, 1.8))
  p.push(macro1CTxt(585, base - 300 * scale - 10, '300', 12.5, c1C.red, 'middle', '700'))
  p.push(macro1CTxt(585, base + 22, 'unbooked harm', 11.5, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(390, 330, 'the 300 of cleanup spending would ADD to GDP \u2014 the ledger can double-count harm as production', 12.5, c1C.orange, 'middle', '700'))
  return macro1CSvg(W, H, o.aria, p)
}

/* S3 — the composition census */
const macro1CSol3 = (o: { aria: string }): string => {
  const W = 780, H = 340
  const p: string[] = []
  p.push(macro1CTxt(390, 30, 'the composition census: 2,000 for schools, 2,000 for tanks \u2014 one GDP', 13.5, c1C.ink, 'middle', '700'))
  const base = 260, scale = 0.06
  p.push(macro1CLine(90, base, 690, base, c1C.ink, 1.8))
  p.push(macro1CBar(170, base - 2000 * scale, 120, 2000 * scale, c1C.green, c1C.amber, 1.8))
  p.push(macro1CTxt(230, base - 2000 * scale - 10, '2,000', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(230, base + 22, 'schools', 11.5, c1C.tealInk, 'middle'))
  p.push(macro1CBar(490, base - 2000 * scale, 120, 2000 * scale, c1C.red, c1C.amber, 1.8))
  p.push(macro1CTxt(550, base - 2000 * scale - 10, '2,000', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(550, base + 22, 'tanks', 11.5, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(390, 310, 'GDP is a PRODUCTION census \u2014 it counts the rupees, not their use; the reader must supply the judgement', 12.5, c1C.orange, 'middle', '700'))
  return macro1CSvg(W, H, o.aria, p)
}

export const lessonMacro1C: Lesson = {
  id: 'macro-nia-gdp-honest-limits',
  number: '1.3',
  title: 'GDP\u2019s Honest Limits',
  concepts: [
    'production boundary',
    'non-market production',
    'GDP per capita as a mean',
    'median versus mean',
    'externalities',
    'defensive expenditure',
    'composition blindness',
    'green accounting',
  ],
  objectives: [
    'State the market-boundary convention that defines measured production, and classify any activity as inside or outside it',
    'Quantify the home-ledger blind spot on a self-contained census and explain why the convention survives anyway',
    'Contrast the mean GDP per capita with the median it hides, and compute the median/mean ratio as a one-number spread probe',
    'Price an externality\u2019s two-sided ledger failure \u2014 unbilled harm and billed cleanup \u2014 on a worked adjustment',
    'Apply the four-question reader\u2019s protocol (boundary, spread, damage, composition) to any GDP claim before believing it',
  ],
  prerequisites: ['macro-nia-three-lenses'],
  sources: ['ncert-12-macro-leec102', 'mospi-pe-fy2024-25'],
  blocks: [
    { kind: 'heading', text: 'What the census cannot see' },
    {
      kind: 'para',
      text: 'Two lessons built GDP carefully: seat A measured the same total through three doors; seat B stripped the price layer off it. This lesson interrogates the ruler itself \u2014 because GDP is not a measurement of WELFARE. It is a production census with a fixed questionnaire: it records what passes through MARKETS at MARKET prices within the territory in the year. Everything the questionnaire does not ask about, the total cannot report. NCERT\u2019s class-12 chapter closes with exactly this register \u2014 non-monetary exchanges, externalities, and the distribution question \u2014 and every serious exam paper tests whether the student can separate the number from the claims made on it.',
    },
    {
      kind: 'para',
      text: 'The discipline here is precision, not cynicism. GDP is a superb measure of what it measures \u2014 marketed production \u2014 and the previous two lessons earned it that respect. The failure mode is OVER-READING: treating a production census as a well-being index. The cure is a checklist of blind spots, each with its own small arithmetic, so that the reader can say not just \u201cGDP misses it\u201d but \u201cGDP misses THIS much of it, under THESE assumptions\u201d. Four blind spots make the checklist: the home ledger, the spread, the damage, and the composition.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The production boundary',
      text: 'The production boundary is said to be the convention that separates production the census counts (market transactions at market prices, plus a short list of imputations) from activity it does not (unpriced household production, leisure, own-account services within the home). Everything INSIDE the boundary enters GDP; everything outside is invisible to it, however valuable.',
    },
    { kind: 'heading', text: 'The home ledger' },
    {
      kind: 'para',
      text: 'Start with the largest blind spot: UNPRICED PRODUCTION. A meal cooked at a restaurant is a market service \u2014 the \u20b9150 bill is production, counted. The identical meal cooked at home is outside the boundary \u2014 no transaction, no price, no count. The cooking labour, the planning, the care \u2014 all real production, all invisible. Run our island census: the measured economy produces 3,000 (all marketed); the UNPRICED home ledger \u2014 meals, childcare, elder care, cleaning, repair \u2014 is worth 1,200 at any reasonable shadow price. The extended total is 4,200: the blind spot is 40% of the measured economy. Figure 1 draws it to scale.',
    },
    {
      kind: 'figure',
      caption: 'The island census, drawn to scale. Measured GDP 3,000 (green) against the extended total 4,200 (orange), with the unpriced home ledger 1,200 as the amber slice. The blind spot is 40% of the measured total \u2014 not an edge case but a third of the true production story.',
      svg: macro1CFig1({ aria: 'Two bars: measured GDP 3,000 and extended GDP 4,200, with an amber slice of 1,200 marked the home ledger; footnote: the unpriced 1,200 is 40 percent of the measured total.' }),
    },
    {
      kind: 'para',
      text: 'The meal that moves home is the sharpest single illustration. A family that hires a cook adds \u20b96,000 a month to GDP. The same family, the same meals, cooked by a family member: zero. If the family\u2019s member stops hiring the cook and cooks instead, GDP FALLS by 6,000 a month while the meals continue unchanged \u2014 measured output falls and nobody is one meal poorer. Figure 2\u2019s two panels carry the \u20b9150 version: same meal, two ledgers.',
    },
    {
      kind: 'figure',
      caption: 'The same meal under the two conventions. Left: eaten at the restaurant \u2014 a \u20b9150 market transaction, GDP +150. Right: eaten at home \u2014 outside the boundary, GDP \u2212150 if the family had previously eaten out. The meal is identical; only the ledger moved.',
      svg: macro1CFig2({ aria: 'Two panels: a meal eaten at the restaurant adds 150 rupees to GDP as a market transaction; the same meal eaten at home is outside the production boundary, a minus 150 ledger move; footnote: the meal is identical, the ledger moved.' }),
    },
    {
      kind: 'para',
      text: 'Why does the convention survive, given that absurdity? Three honest reasons. FIRST, comparability: a boundary that classifies every activity by whether it passes a market is CHECKABLE \u2014 a shadow-price boundary would need a price for every unpriced hour, invented by the statistician, contested by everyone. SECOND, stability: the market boundary moves slowly, so GDP comparisons across years compare like with like. THIRD, incentive: the measured economy is where taxes, wages and policy bite, so the ruler is built for the instrument\u2019s users. The blind spot is real; the alternative is worse. Exams reward stating all three \u2014 the convention is a TRADE-OFF, not an oversight.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The imputation exception',
      text: 'The boundary is not perfectly market-pure: official practice IMPUTES a handful of unpriced flows \u2014 most famously the rent owner-occupiers implicitly pay themselves for their own housing, and the farm output consumed by the farm household. The exception proves the rule: imputations exist where the flow is LARGE, STABLE and PRICABLE BY PROXY (rents have a market next door). Home cooking fails all three tests \u2014 no proxy market prices it \u2014 so it stays outside.',
    },
    { kind: 'heading', text: 'Distribution: the mean is not the median' },
    {
      kind: 'para',
      text: 'GDP per capita \u2014 the aggregate divided by the population \u2014 is a MEAN. And a mean answers one question only: if the year\u2019s production were shared in equal rupees, how many would each person\u2019s stack hold? It says nothing about how the rupees ARE shared. Our twin economies make the point with two bars: Economy A and Economy B both post a mean of 10,000; A\u2019s median is 4,000, B\u2019s is 8,000. The median \u2014 the middle person\u2019s stack \u2014 differs by a factor of two, and the mean sees none of it. Figure 3 draws the pair.',
    },
    {
      kind: 'figure',
      caption: 'Twin economies, one mean. Both economies\u2019 mean per-capita is 10,000; the medians split 4,000 versus 8,000. The median/mean ratio \u2014 0.4 versus 0.8 \u2014 is the one-number spread probe: the further it sits below 1, the heavier the top of the distribution.',
      svg: macro1CFig3({ aria: 'Two panels: economy A with mean 10,000 and median 4,000, economy B with mean 10,000 and median 8,000; footnote: the median over mean ratio is the one-number spread probe.' }),
    },
    {
      kind: 'para',
      text: 'The arithmetic of the probe: A\u2019s median/mean ratio is $4{,}000 \\div 10{,}000 = 0.4$; B\u2019s is $8{,}000 \\div 10{,}000 = 0.8$. A ratio near 1 says the typical person sits near the average \u2014 a compressed distribution. A ratio far below 1 says the average is pulled UP by a heavy top \u2014 the typical person is much poorer than the mean suggests. No country publishes GDP per capita as a median, because distributions require household surveys; the exam skill is knowing that the mean is the PUBLIC number and the median is the CORRECTION.',
    },
    {
      kind: 'example',
      title: 'One economy, three honest readings',
      statement: 'An economy posts GDP per capita 10,000 with median income 4,000. Interpret: what does the 10,000 say, what does it hide, and what single further datum repairs it?',
      steps: [
        'The 10,000 says: production available per head IF shared equally \u2014 a quantity statement, seat A\u2019s per-capita arithmetic.',
        'It hides the SHAPE: the typical (median) person holds 4,000 \u2014 the mean is 2.5 times the median.',
        'The single datum that repairs it: the median itself \u2014 or equivalently the median/mean ratio 0.4 \u2014 one number that carries the spread.',
        'The honest sentence: production per head is 10,000; the typical person\u2019s income is 4,000; the gap is the distribution\u2019s shape.',
      ],
    },
    { kind: 'heading', text: 'Externalities: the ledger that misses both sides' },
    {
      kind: 'para',
      text: 'The third blind spot is two-sided. Side one: PRODUCTION THAT HARMS. A factory\u2019s output books its market price; the smoke\u2019s damage to health, crops and buildings books nowhere \u2014 the harm is an EXTERNALITY, a cost imposed on parties who never transacted. Side two: CLEANUP AS PRODUCTION. When the damage gets remediated \u2014 water purification, health treatment, relocation \u2014 that spending ADDS to GDP, because remediation is a market service. The ledger thus records the harm\u2019s COSTS as production while never recording the harm itself.',
    },
    {
      kind: 'para',
      text: 'Our island numbers make it concrete: measured GDP 3,000 includes a factory whose operations impose 300 of unbooked harm. The damage-adjusted total is $3{,}000 - 300 = 2{,}700$ \u2014 a 10% correction. And if the island then spends 300 REMEDIATING the harm, measured GDP RISES to 3,300 while true well-being is still short 300: the ledger books the cure and not the disease. Figure S2\u2019s three bars carry the whole story: 3,000 measured, 2,700 adjusted, 300 unbooked.',
    },
    {
      kind: 'figure',
      caption: 'The externality ledger. Measured 3,000, damage-adjusted 2,700, unbooked harm 300. The cleanup spending would push the measured total ABOVE the honest one \u2014 defensive expenditure is the ledger\u2019s most instructive failure.',
      svg: macro1CSol2({ aria: 'Three bars: measured GDP 3,000, damage-adjusted 2,700, unbooked harm 300; footnote: cleanup spending would add to GDP while the harm itself was never subtracted.' }),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Defensive expenditure',
      text: 'Spending undertaken to OFFSET harms that other production created \u2014 water treatment after pollution, health costs after unsafe air, rebuilding after preventable disasters \u2014 is said to be defensive expenditure. It books as ordinary production in GDP, though it restores nothing beyond what was lost. Exams test the recognition: defensive expenditure RAISES measured GDP while leaving true well-being unchanged.',
    },
    {
      kind: 'para',
      text: 'The natural-response register is GREEN ACCOUNTING \u2014 adjusting the national accounts for resource depletion and environmental damage. Its honest difficulty is the same difficulty the home ledger dodged: harms need PRICES, and prices need markets or contested valuations. The exam-safe position: green accounting is directionally right, methodologically hard, and its absence means every GDP figure is an UPPER BOUND on net production value once damages are counted.',
    },
    { kind: 'heading', text: 'Composition: what the rupees buy' },
    {
      kind: 'para',
      text: 'The fourth blind spot is the quietest: GDP counts rupees of production, not their USE. Our composition census: an economy that spends 2,000 building schools and one that spends 2,000 building tanks post IDENTICAL GDP. The census is agnostic by design \u2014 it answers how much was produced, never whether the production was worth wanting. Judging composition requires values the census deliberately does not hold: that is a citizen\u2019s question, not an accountant\u2019s. The exam skill is refusing BOTH overreachers \u2014 the claim that GDP growth is automatically good, and the claim that GDP is therefore worthless.',
    },
    {
      kind: 'figure',
      caption: 'The four blind spots on one page: the home ledger (boundary), the spread (mean versus median), the damage (externalities and defensive expenditure), and the composition (use-blindness). The four-question protocol at the bottom is this lesson\u2019s takeaway instrument.',
      svg: macro1CFig4({ aria: 'A two-by-two grid of blind spots: the home ledger, the spread, the damage, the composition, each with a one-line description; footnote: four questions to ask of any GDP figure.' }),
    },
    {
      kind: 'para',
      text: 'The composition blindness extends to QUALITY and to LEISURE. Two economies with identical GDP may differ in what the production is made OF \u2014 durable bridges against vanity projects \u2014 and in the leisure their workers keep: an economy that works 40-hour weeks and one that works 35 may post nearly equal production while living materially different lives. Leisure is unpriced, so it is invisible \u2014 the home ledger\u2019s mirror image on the time side. The four-question protocol catches all of these if the reader actually runs it.',
    },
    { kind: 'heading', text: 'Reading GDP honestly: the protocol' },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Question (i) \u2014 BOUNDARY: what market production does this figure cover, and what sizeable unpriced activity sits outside it?',
        'Question (ii) \u2014 SPREAD: is the claim about the mean, and what does the median (or the median/mean ratio) say?',
        'Question (iii) \u2014 DAMAGE: what harms did production impose that the ledger did not book, and what defensive spending is booking as fresh production?',
        'Question (iv) \u2014 COMPOSITION: what are the rupees actually buying, and does judging that require a value the census does not hold?',
      ],
    },
    {
      kind: 'para',
      text: 'Run the protocol on a real-shaped claim: \u201cGDP grew 6.5% real this year \u2014 living standards improved.\u201d Boundary: production grew, but if home-ledger activity shrank (say, care shifted into paid services), part of the growth is LEDGER MOVEMENT, not new production. Spread: per-capita growth was 5.5% (population grew), and the median\u2019s trajectory is unknown \u2014 the mean can improve while the typical person stagnates. Damage: if the growth was smokestack-heavy, the harm is unbooked. Composition: 6.5% of WHAT? The protocol converts a headline into four checkable questions \u2014 that is the whole skill.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the limits register',
      text: 'NCERT\u2019s chapter closes with the GDP-and-welfare register, and the exam boards test it verbatim: non-monetary exchanges, externalities, and income distribution are the three NCERT-named weaknesses \u2014 this lesson\u2019s four blind spots add the composition point and the defensive-expenditure trap. UGC NET Economics asks the limits as short notes; CUET asks them as statement-match; UPSC GS papers ask them as essay paragraphs with the green-accounting register named.',
    },
    {
      kind: 'para',
      text: 'A closing calibration, so the lesson does not oversteer. The four blind spots do not make GDP useless; they make it SPECIALISED \u2014 a production census for a market economy, superb at its own job. The honest reader holds two sentences at once: GDP is the best single number we have for MARKETED production and its short-run movements; and it is the wrong instrument for welfare, distribution, or sustainability, where the four questions must be answered with other data. Both sentences are exam answers; only their confusion is an error.',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) the production boundary is a convention \u2014 checkable and stable, at the price of the home ledger\u2019s invisibility. (ii) The blind spot has a SIZE: 40% on our island census \u2014 ask for the magnitude, not just the existence. (iii) GDP per capita is a mean; the median is the correction, and the median/mean ratio is the one-number probe. (iv) Externalities fail the ledger twice \u2014 unbilled harm, billed cleanup \u2014 and defensive expenditure is the trap to name. (v) Composition is a citizen\u2019s judgement the census deliberately does not hold. (vi) The four-question protocol \u2014 boundary, spread, damage, composition \u2014 is the instrument this lesson leaves in your hands. The chapter\u2019s last lesson turns from the ruler\u2019s limits to the ruler\u2019s house: the Indian register that produces these numbers.',
    },
    {
      kind: 'para',
      text: 'The home ledger’s SIZE deserves its own honest paragraph, because “unmeasured” is not the same as “unmeasurable in principle”. Time-use surveys record how many hours households spend cooking, cleaning and caring; wage data price the nearest market substitutes; put together, they bound the ledger. Every serious estimate lands in the same territory — the unpriced household sector is worth a third to a half of measured GDP in most economies — and our island’s 40% sits inside that band deliberately. The exam-safe sentence: the blind spot is LARGE, BOUNDED, and consistently UNDERSTATED by the headline total, which is why time-use surveys exist at all.',
    },
    {
      kind: 'para',
      text: 'The ledger also moves, and its movements contaminate growth arithmetic. When a society builds paid childcare, the newly priced hours ADD to GDP even if no additional child is cared for — the ledger moved, the care did not. When unemployment rises and households substitute home production for purchased services, GDP FALLS while total production may barely move. Growth rates therefore mix two stories — real production change and boundary drift — and the honest reader asks which share of any year’s growth is which. The exam form is the ledger-shift numeric: given the meals that crossed the boundary and their price, compute the measured change and state the unchanged welfare.',
    },
    {
      kind: 'example',
      title: 'The laundry migration: a boundary-shift numeric',
      statement: 'An economy’s households previously washed all laundry at home; a paid service now washes 25% of it, at ₹200 a load, for 500,000 loads a year. Compute the measured GDP change and state the production change.',
      steps: [
        'Loads crossing the boundary: $0.25 \\times 500{,}000 = 125{,}000$ a year.',
        'Measured GDP change: $125{,}000 \\times 200 = 25{,}000{,}000$ a year of NEW measured services.',
        'Production change: the same shirts are washed — the laundry did not multiply.',
        'Hence a 25-million headline with zero production change — the boundary, not the economy, moved.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the boundary biases growth across development',
      text: 'As an economy develops, activity migrates ACROSS the boundary: home cooking becomes restaurants, family care becomes paid care, subsistence farming becomes marketed produce. Each crossing ADDS to measured GDP with little change in real activity. Measured growth therefore runs systematically FASTER than true production growth in developing economies — the boundary drift is a tailwind. The exam-safe statement: GDP comparisons across development levels carry a boundary bias; the ledger’s migration is growth the census booked without the economy producing it.',
    },
    {
      kind: 'para',
      text: 'The mean-versus-median section deserves its institutional grounding too. WHY does the public conversation run on the mean? Because the mean is arithmetically tied to the aggregate: GDP divided by population — it needs no survey beyond the census counts. The median requires a household income survey with all its sampling craft — costlier, slower, noisier. The result is a systematic vocabulary tilt: headlines quote the mean, corrections arrive from survey houses, and the exam’s distribution questions test whether the reader knows WHICH instrument produced the number in front of them. Mean-from-accounts, median-from-survey: one sentence, worth marks in three different papers.',
    },
    {
      kind: 'para',
      text: 'The spread probe generalizes. The median/mean ratio is the crudest of a family: the Gini coefficient measures the full curve’s inequality; the top-10% share measures concentration; the ratio of the 90th to the 10th percentile measures the spread directly. All of them exist because the mean alone is INSUFFICIENT STATISTIC — it collapses a distribution to one point and loses the shape. Our 0.4-versus-0.8 pair is the family’s simplest member, chosen because its arithmetic needs no survey instrument beyond the two numbers the question hands you.',
    },
    {
      kind: 'para',
      text: 'The externality section’s two-sided failure also has a third face worth naming: the ASYMMETRY ACROSS TIME. Pollution’s harms accumulate — aquifers, atmospheres and soils store damage for decades — while the production that caused them booked years ago. The ledger is therefore not just incomplete but MIS-TIMED: today’s GDP carries none of yesterday’s harm, and tomorrow’s GDP will book today’s cleanup as fresh production. Green accounting’s honest ambition is to put the harm and the production in the SAME year’s ledger; its honest difficulty remains the pricing of stored harms.',
    },
    {
      kind: 'para',
      text: 'Composition blindness has a measurement cousin: the AGGREGATION problem in quality. When production shifts toward higher-quality goods at unchanged prices, real output rises in a way the census may capture only partially — the smartphone-in-2011-12 problem. Statistical agencies attempt quality adjustment; the honest position is that some quality change escapes every index, so real GDP growth is a careful estimate of quantity change, not a measurement of it. The exam-safe sentence pairs this with seat B’s deflator craft: the price layer’s removal and the quality layer’s adjustment are the two approximations every real series carries.',
    },
    {
      kind: 'para',
      text: 'The four-question protocol also disciplines POLICY reading, which is where exams increasingly point. A budget speech citing GDP growth answers none of the four questions by itself: the boundary question asks what share of growth is ledger drift; the spread question asks who holds the growth; the damage question asks what the growth cost that the ledger does not show; the composition question asks what the rupees built. A citizen who runs the four questions converts a speech into a checklist; an exam answer that names the protocol’s four heads scores in every paper that touches the welfare register.',
    },
    {
      kind: 'para',
      text: 'The historical register earns a paragraph too. The census’s blind spots are as old as the census: Simon Kuznets, the accounts’ architect, warned Congress in 1934 that “the welfare of a nation can scarcely be inferred from a measurement of national income” — the boundary was a chosen instrument, not a welfare claim, from its first publication. The war and postwar decades built the systematic accounts; the environmental critiques of the 1970s built green accounting’s agenda; the distribution critiques built the survey infrastructure. Every blind spot in this lesson has a history of being NAMED — the lesson’s protocol is that naming, formalized.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Kuznets’s warning, verbatim register',
      text: 'The 1934 report’s caution — that national income measures production, not welfare — is the founding honesty of the field. Exams that ask “who warned against over-reading GDP, and when” want Kuznets, 1934, to the US Congress. The lesson’s four blind spots are the modern form of his caution.',
    },
    {
      kind: 'para',
      text: 'The island census also shows why the blind spots COMPOUND rather than add. The home-ledger correction moved the total UP 40%; the damage correction moved it DOWN 10%; the spread correction leaves the total unchanged but redistributes WHO it describes; the composition correction leaves even that — it changes what the number MEANS. Four corrections, four different LOGICAL TYPES: a level shift, a level shift, a redistribution, a re-reading. The exam skill is matching each blind spot to its logical type, because “fix” means something different for each.',
    },
    {
      kind: 'para',
      text: 'One more compound case, run end to end. An economy posts measured GDP 5,000; the home ledger is 2,000; a factory imposes 500 of unbooked harm; defensive cleanup of 300 sits inside the 5,000. The extended view: $5{,}000 + 2{,}000 = 7{,}000$. The damage view: $5{,}000 - 500 = 4{,}500$ — and the 300 cleanup inside the 5,000 is defensive, so a stricter view subtracts it too: $4{,}200$. The honest report quotes the RANGE — 4,200 to 7,000 depending on corrections — with each endpoint’s assumptions named. A single number hides more than it says; the range with named assumptions is the honest instrument.',
    },
    {
      kind: 'example',
      title: 'The compound correction, one economy, three views',
      statement: 'Measured 5,000; home ledger 2,000; unbooked harm 500; defensive spending 300 inside the measured total. Compute the extended, damage-adjusted and strict views.',
      steps: [
        'Extended: $5{,}000 + 2{,}000 = 7{,}000$ — the boundary correction.',
        'Damage-adjusted: $5{,}000 - 500 = 4{,}500$ — the harm correction.',
        'Strict: also net out defensive spending: $4{,}500 - 300 = 4{,}200$ — the cure’s costs were never welfare.',
        'Hence the honest range 4,200–7,000, each endpoint carrying its named assumptions — the range IS the answer.',
      ],
    },
    {
      kind: 'para',
      text: 'Where does this leave the student relative to the exam? Precisely here: the welfare register is not an invitation to dismiss GDP but to LOCATION it — to say exactly which questions it answers (marketed production, short-run movements, cross-space comparisons at a point in time) and which it cannot (welfare level, distribution, sustainability, composition). The three preceding lessons earned GDP’s three doors and its price layer; this lesson earned its label. The chapter’s final lesson opens the register’s own house: who publishes India’s numbers, on which bases, in which vintages — the institutional craft that makes every number quoted so far traceable to a document.',
    },
    {
      kind: 'para',
      text: 'The spread probe earns its institutional paragraph as well, because the median has one property every exam should name: ROBUSTNESS. The median is unchanged by the extremes — double the richest person’s income and the median does not move, while the mean jumps. That insensitivity is a feature and a limitation at once: the median reports the TYPICAL experience faithfully, and it is blind to the top’s movements precisely because it ignores them. Mean and median are complements — the mean carries the total’s arithmetic, the median carries the typical’s experience — and the gap between them is itself the distribution’s silhouette.',
    },
    {
      kind: 'para',
      text: 'The externality section’s arithmetic also answers the question of WHO adjusts. Because harms lack markets, no ledger self-corrects: the adjustment must come from valuation exercises — health-cost studies, crop-loss estimates, contingent surveys — each with error bars the census never advertises. The honest hierarchy: harms with NEAREST-MARKET proxies (medical costs of pollution) adjust best; harms with only contingent valuations (scenic loss) adjust worst; harms with neither (species loss) resist pricing altogether. Green accounting’s progress tracks exactly this hierarchy — strong where proxies exist, silent where they do not.',
    },
    {
      kind: 'para',
      text: 'The composition section’s sharpest exam form is the CAPITAL-versus-CONSUMPTION split, which the expenditure table of seat A already carries. An economy can post identical GDPs with wildly different investment shares — 33.7% of GDP into fixed capital (the official FY25 GFCF share) builds tomorrow’s production capacity; the same total into today’s consumption is gone by evening. The census counts both identically. The honest reading couples the composition question with the aggregation’s time dimension: what the rupees buy matters BECAUSE some purchases compound and others do not.',
    },
    {
      kind: 'para',
      text: 'The leisure point has a numeric face the exercises drill. An economy of 1,000 workers producing 2,000 in 40-hour weeks posts GDP per worker 2.0; a second economy of 1,000 workers producing 1,950 in 35-hour weeks posts 1.95 — nominally poorer by 2.5%. But per HOUR the second economy produces $1{,}950 \\div 35 = 55.7$ against $2{,}000 \\div 40 = 50.0$ — 11.4% more productive per hour — and its workers hold 5 extra weekly hours the census never prices. Which society is “richer” is precisely the question the census cannot answer and the protocol forces the reader to ask.',
    },
    {
      kind: 'para',
      text: 'The protocol’s four questions also have an ORDER, and the order is not cosmetic. Boundary first: until the ledger’s movement is known, the growth number itself is uncertain. Spread second: the per-capita conversion changes the unit of the claim. Damage third: the harm correction changes the level. Composition last: it re-reads the corrected number. Each question’s answer feeds the next — running them out of order produces corrected numbers with unknown meanings. The exam-safe form: the protocol is a PIPELINE, not a menu.',
    },
    {
      kind: 'para',
      text: 'A final paragraph for the arithmetic-honest student who asks what all this costs. Every correction this lesson demonstrated is EXACT arithmetic on stated assumptions — 40% extensions, 10% damage shares, median/mean ratios — because the island numbers are self-contained. The real-data version of the same arithmetic carries error bars: the ledger’s shadow prices are estimated, the harms’ valuations are contested, the medians are sampled. The honest instrument remains the same: a RANGE with named assumptions beats a point with hidden ones. That is the craft the census’s limits leave in the reader’s hands — and the register’s producers, the subject of the next lesson, publish their own ranges with exactly this discipline.',
    },
    {
      kind: 'para',
      text: 'The imputation exception also has a shadow side the reader should meet: every imputation is a DECISION to pretend a market exists. Imputed rents use neighbouring lettings as the proxy market; the farm-consumption convention values output at the prices the farm gate would fetch. Where proxies are good the pretence is harmless; where they are absent the accounts simply refuse to impute — which is the home ledger’s case. The boundary is thus not a wall but a GRADIENT: full markets, then proxied markets (imputed), then nothing. Exams test the gradient’s middle — the imputations — because that is where the convention’s reasoning is visible.',
    },
    {
      kind: 'para',
      text: 'And one further boundary subtlety with an exam history: SERVICES OF DURABLES owned by households. A car’s service flow, when the household drives it, is unpriced — outside. The same car rented — inside. Housing is the great exception because dwellings are durable, traded and let in deep markets — hence the imputed rent. Kitchen appliances, tools and televisions receive no imputation though they render real services, for the same three tests fail: large and stable, yes, but pricable only by contested proxies. The boundary’s map is thus drawn by DATA AVAILABILITY as much as by principle — an honest admission the exam essays reward.',
    },
    {
      kind: 'para',
      text: 'The protocol also earns its keep on the EXAM’s own data questions, which increasingly hand the student a mini-table and ask for a corrected view. The drill shape: measured GDP, a home-ledger estimate, an externality estimate, and a distribution statistic — four lines, four questions’ worth of corrections. The method is the lesson’s arithmetic in sequence: extend by the ledger, adjust by the harm, note the defensive spending already inside the total, then report the median alongside the mean. A question built this way is the whole lesson in six marks — and every mark is arithmetic the student has already rehearsed twice.',
    },
    {
      kind: 'para',
      text: 'The last calibration returns to the opening discipline: precision, not cynicism. The four blind spots are FACTS about the census, established with arithmetic — and every one of them coexists with the census’s genuine achievements: the three-door consistency, the price-layer removal, the cross-country comparability, the short-run signal. The mature position holds both lists without either collapsing: the production census is the best instrument we have for what it measures, and the four questions are the price of admission to everything it does not. That dual sentence — not a slogan, a checklist — is what this lesson leaves the reader holding as the chapter turns to the Indian register.',
    },
    {
      kind: 'para',
      text: 'The compound-correction drill has one more turn worth rehearsing: the corrections interact. Extending for the home ledger and adjusting for damage are INDEPENDENT corrections — the ledger’s 2,000 and the harm’s 500 touch different flows — so they can be applied in either order with the same result. But the defensive-spending correction DEPENDS on the damage one: only after the harm is subtracted does the cleanup’s defensive character matter, because against a harm-free ledger the same spending would be ordinary production. Dependencies inside a correction pipeline are the quiet marks in every L5 numeric: identify what depends on what before computing.',
    },
    {
      kind: 'para',
      text: 'And the distribution correction carries a dependency of its own kind: it changes the UNIT of the claim rather than its level. The mean answers for the average rupee-holder; the median for the middle person; no arithmetic converts one into the other without a distribution — which is why the median must be MEASURED (surveyed) rather than derived. The protocol’s pipeline thus mixes computations with MEASUREMENTS: three corrections are arithmetic, one is an appeal to different data. The exam’s hardest options exploit exactly this — offering a “derived median” that no arithmetic can produce.',
    },
    {
      kind: 'para',
      text: 'The chapter’s reading order now stands complete for the census’s craft: seat A measured, seat B de-priced, this lesson located. What remains is the register itself — the institutions that decide the base years, publish the vintages, and carry the formulas the GVA chain uses. The Indian register is where every number this chapter has quoted acquires a document to live in, and it is the ground on which every Indian examination question about national income finally stands.',
    },
    {
      kind: 'exercises',
      title: 'GDP\u2019s honest limits \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Classify each as inside or outside the production boundary: (a) a taxi ride; (b) a parent driving a child to school; (c) vegetables grown for sale; (d) vegetables grown in a kitchen garden and eaten at home.',
              solution: [
                'Sol. The test is the market boundary: does a transaction price the service or good?',
                '(a) Inside \u2014 a priced service. (b) Outside \u2014 unpriced household labour.',
                '(c) Inside \u2014 sold output. (d) Outside \u2014 own-account production for own consumption.',
              ],
              answer: '(a) inside; (b) outside; (c) inside; (d) outside.',
            },
            {
              q: 'Name the three reasons the market boundary survives despite the home-ledger blind spot.',
              solution: [
                'Sol. The convention is a trade-off, and the trade has three terms.',
                'Comparability: a market test is checkable; shadow prices are invented and contested.',
                'Stability: the boundary moves slowly, so year-on-year comparisons hold like with like.',
                'Instrument fit: the measured economy is where taxes, wages and policy operate \u2014 the ruler serves its users.',
              ],
              answer: 'Comparability, stability, instrument fit.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A measured GDP is 3,000 with an unpriced home ledger of 1,200. Compute the extended total and the blind spot\u2019s share of BOTH the measured and extended totals.',
              solution: [
                'Sol. Two divisions off one sum.',
                'Extended: $3{,}000 + 1{,}200 = 4{,}200$.',
                'Share of measured: $1{,}200 \\div 3{,}000 = 40\\%$.',
                'Share of extended: $1{,}200 \\div 4{,}200 = 28.6\\%$ \u2014 quote which denominator you used.',
              ],
              answer: 'Extended 4,200; 40% of measured, 28.6% of extended.',
            },
            {
              q: 'Twin economies post means of 10,000 and medians of 4,000 and 8,000. Compute both median/mean ratios and state what each says.',
              solution: [
                'Sol. One division per economy, then the honest sentence.',
                'A: $4{,}000 \\div 10{,}000 = 0.4$ \u2014 the typical person holds 40% of the mean; a heavy top.',
                'B: $8{,}000 \\div 10{,}000 = 0.8$ \u2014 the typical person nearly reaches the mean; a compressed spread.',
                'Same mean, different countries \u2014 the mean alone cannot tell this story.',
              ],
              answer: 'A 0.4, B 0.8; the ratio probes the spread the mean hides.',
            },
            {
              q: 'A meal previously bought for 150 is now cooked at home. State the GDP change and the welfare change, and why they differ.',
              solution: [
                'Sol. Separate the ledger from the meal.',
                'GDP change: \u2212150 \u2014 the restaurant transaction leaves the boundary.',
                'Welfare change: zero \u2014 the same meal is still eaten.',
                'They differ because GDP records TRANSACTIONS, not meals; the boundary, not the cooking, moved.',
              ],
              answer: 'GDP \u2212150; welfare unchanged; the ledger moved, not the output.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'An economy\u2019s measured GDP is 3,000 including a factory whose operations impose 300 of unbooked harm. Compute the damage-adjusted total and the adjustment\u2019s share.',
              solution: [
                'Sol. One subtraction, one division.',
                'Adjusted: $3{,}000 - 300 = 2{,}700$.',
                'Share: $300 \\div 3{,}000 = 10\\%$ of measured GDP.',
                'The honest sentence: measured GDP is an upper bound on net production value once harms are priced.',
              ],
              answer: 'Adjusted 2,700; the unbooked harm is 10% of measured.',
            },
            {
              q: 'The same economy then spends 300 remediating the harm. Compute the new measured GDP and reconcile it with well-being.',
              solution: [
                'Sol. Defensive expenditure books as production.',
                'New measured GDP: $2{,}700 + 300 = 3{,}000$ \u2014 back to the original figure.',
                'Well-being: still short 300 of the no-harm world \u2014 the cure is booked, the disease never was.',
                'The reconciliation is the lesson\u2019s sharpest exam line: measured output recovered, net well-being did not.',
                            ],
                            figures: [
                              {
                                caption: 'The three bars this reconciliation walks: measured 3,000, damage-adjusted 2,700, and the 300 of unbooked harm the cleanup never reverses.',
                                svg: macro1CSol2({ aria: 'Three bars: measured GDP 3,000, damage-adjusted 2,700, unbooked harm 300; footnote: cleanup spending would add to GDP while the harm itself was never subtracted.' }),
                              },
                            ],
                            answer: 'Measured 3,000 again; well-being still short 300 \u2014 defensive expenditure books the cure, not the disease.',
            },
            {
              q: 'An economy works 40-hour weeks with GDP 100; another works 35-hour weeks with GDP 97. Interpret the pair through the leisure blind spot.',
              solution: [
                'Sol. Leisure is unpriced, so it is invisible to the census.',
                'GDP per hour: $100 \\div 40 = 2.5$ against $97 \\div 35 = 2.77$ \u2014 the shorter-week economy produces MORE per hour.',
                'The 3-unit GDP gap buys 5 weekly leisure hours \u2014 an unpriced good the census cannot see.',
                'The honest comparison needs the leisure term, which only the reader can price.',
              ],
              answer: 'GDP per hour 2.5 vs 2.77; the census cannot price the leisure the shorter week buys.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A country\u2019s GDP per capita grows 5.5% while its median income stagnates at 0%. Construct the reconciliation \u2014 what must the income distribution be doing?',
              solution: [
                'Sol. The mean can rise while the median stands still only if the top pulls it.',
                'Mean $= $ total income $\u00f7$ population; with population fixed, the mean\u2019s 5.5% rise is total income\u2019s rise.',
                'A stagnant median with a rising mean means the gains concentrate ABOVE the middle: the top of the distribution captures the growth.',
                'The median/mean ratio therefore FALLS \u2014 the spread widens \u2014 and no aggregate headline will show it.',
              ],
              answer: 'Growth concentrates in the top; the median/mean ratio falls \u2014 the spread widens invisibly to the mean.',
            },
            {
              q: 'An economy\u2019s measured GDP is 5,000; the home ledger is estimated at 2,500; unbooked pollution harm is 400; defensive cleanup spending of 400 is already inside the 5,000. Compute BOTH corrected views: extended (add the ledger) and damage-adjusted (subtract the harm), and state the honest range.',
              solution: [
                'Sol. Two independent corrections, two different directions.',
                'Extended view: $5{,}000 + 2{,}500 = 7{,}500$ \u2014 the boundary blind spot.',
                'Damage-adjusted view: $5{,}000 - 400 = 4{,}600$ \u2014 and note the 400 cleanup is already counted INSIDE the 5,000, so no further subtraction is due.',
                'The honest range: true production-based well-being sits between 4,600 and 7,500 depending on which blind spot one corrects first \u2014 the census\u2019s error bars run in both directions.',
              ],
              answer: 'Extended 7,500; damage-adjusted 4,600; the census\u2019s blind spots run in both directions.',
            },
            {
              q: 'A newspaper claims: \u201cGDP rose 6.5% real, so living standards improved.\u201d Run the four-question protocol on the claim, one line per question.',
              solution: [
                'Sol. Boundary, spread, damage, composition \u2014 in order.',
                'Boundary: part of the 6.5% may be ledger movement (paid services replacing unpriced home production).',
                'Spread: per-capita growth is lower (population grew), and the median\u2019s path is unknown \u2014 the mean can rise while the typical person stagnates.',
                'Damage: if growth was smokestack-heavy, unbooked harms grew alongside production.',
                'Composition: 6.5% of WHAT \u2014 the census says nothing about whether the output was worth wanting.',
              ],
              answer: 'Four open questions; the claim survives only if all four are checked, not asserted.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Two economies each post GDP 2,000. Economy X produces 1,500 of consumption goods and 500 of pollution control necessitated by its own factories; Economy Y produces 2,000 of consumption goods with no pollution. Write the honest comparison.',
              solution: [
                'Sol. Defensive expenditure is the discriminator.',
                'X\u2019s 500 of pollution control is DEFENSIVE \u2014 it restores what X\u2019s factories destroyed; X\u2019s net welfare production is 1,500.',
                'Y\u2019s 2,000 is all welfare production \u2014 no offsetting was needed.',
                'Identical GDPs, materially different lives: the composition-and-defence lens reads what the census cannot.',
              ],
              answer: 'X\u2019s net welfare production is 1,500 against Y\u2019s 2,000 \u2014 the identical GDPs hide the gap.',
            },
            {
              q: 'Design the single statistic you would publish alongside GDP per capita to repair its largest blind spot, and defend the choice in four sentences.',
              solution: [
                'Sol. Pick the blind spot with the best-measured repair.',
                'The largest UNMEASURED-AT-ALL spot is the home ledger, but it lacks agreed shadow prices \u2014 any index would be invented.',
                'The best-measured repair is the MEDIAN income (or its ratio to the mean): household surveys already measure it.',
                'Defence: it repairs the spread blind spot with EXISTING data, it is a one-number correction, and it directly answers the typical-person question the mean dodges.',
                'The home ledger deserves a qualitative register; the externality ledger a green-accounting annex \u2014 but the median ships today.',
              ],
              answer: 'The median income (or median/mean ratio) \u2014 measured, one-numbered, and directly corrective.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A reform moves 20% of households\u2019 home-cooked meals into the paid market (each meal worth 150 at market prices, 400,000 meals per day in this economy of 1,000,000 households). Compute the measured GDP change, the welfare change, and write the two-sentence honest report.',
              solution: [
                'Sol. Ledger arithmetic against welfare arithmetic.',
                'Meals moving into the market per day: $0.20 \\times 400{,}000 = 80{,}000$.',
                'Measured GDP change: $80{,}000 \\times 150 \\times 365 = 4{,}380{,}000{,}000$ per year \u2014 four thousand three hundred eighty million of NEW measured production.',
                'Welfare change: zero meals were created or destroyed \u2014 the same cooking happened, now priced.',
                'Report: GDP rose 4.38 billion on a boundary shift alone; the reader who reports growth without the ledger story over-reads the census \u2014 the lesson\u2019s whole point in one number.',
              ],
              answer: 'Measured +4.38 billion/year; welfare unchanged \u2014 a boundary shift booked as growth.',
              figures: [
                {
                  caption: 'The composition census: identical 2,000 totals for schools and for tanks \u2014 the fourth blind spot that no arithmetic can repair.',
                  svg: macro1CSol3({ aria: 'Two equal bars of 2,000, one for schools and one for tanks; footnote: GDP counts the rupees, not their use.' }),
                },
              ],
            },
            {
              q: 'An exam essay prompt: \u201cIs GDP a measure of welfare?\u201d Write the five-sentence answer that cites the boundary, the mean, the externality ledger, the composition point, and the correct final verdict.',
              solution: [
                'Sol. The five sentences are the lesson\u2019s spine, compressed.',
                'Boundary: GDP records marketed production; the home ledger \u2014 on our census, 40% of measured \u2014 is invisible, so output is understated at the boundary.',
                'Mean: per-capita GDP is an average; the median/mean probe shows the typical person can sit far below it.',
                'Externality ledger: harms are unbilled and cleanups billed, so measured GDP can rise on defensive spending while well-being stands still.',
                'Composition: identical GDPs can buy schools or tanks \u2014 the census holds no values.',
                'Verdict: GDP is a superb production census and a poor welfare measure \u2014 use it for what it measures, run the four questions before believing anything else it is claimed to say.',
              ],
              answer: 'No \u2014 a superb production census, a poor welfare measure; the four questions are the bridge.',
              figures: [
                {
                  caption: 'The +40% home-ledger arithmetic this essay cites: 3,000 measured, 1,200 unpriced, 4,200 extended.',
                  svg: macro1CSol1({ aria: 'Two panels: measured 3,000 plus home ledger 1,200 equals extended 4,200, a 40 percent extension; the right panel restates the ratio arithmetic.' }),
                },
              ],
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
      title: 'GDP\u2019s Honest Limits \u2014 five questions',
      items: [
    {
      q: 'The island\u2019s measured GDP is 3,000 and its unpriced home ledger is 1,200. The blind spot is what share of the measured total?',
      options: [
        '28.6% (home over extended)',
        '30% (a rounding guess)',
        '40% (home over measured)',
        '12% (home over the sum of both)',
        '42% (extended over measured)',
      ],
      answer: 2,
      explain: '$1{,}200 \\div 3{,}000 = 40\\%$ \u2014 the blind spot is measured against the MEASURED total. Option (0) computes home against the EXTENDED total; the others are magnitude distractors with no census behind them.',
    },
    {
      q: 'A family that used to eat out (\u20b9150 a meal) now cooks the identical meal at home. Measured GDP',
      options: [
        'rises by 150 \u2014 home cooking is now production',
        'falls by 150 while the meal is still cooked \u2014 the ledger moved, not the output',
        'is unchanged \u2014 the meal is the same',
        'falls by 150 AND the family is one meal poorer',
        'rises or falls depending on the deflator',
      ],
      answer: 1,
      explain: 'The home-cooked meal sits outside the production boundary: no transaction, no count. GDP falls by the 150 the restaurant used to book, while the meal itself is unchanged \u2014 the fall is a LEDGER movement. Option (2) is the trap for readers who forget the restaurant meal WAS counted; (3) conflates the ledger with welfare.',
    },
    {
      q: 'Twin economies share a 10,000 mean; the medians are 4,000 and 8,000. Which sentence is the honest comparison?',
      options: [
        'Economy B is richer \u2014 its mean is higher',
        'Both economies are identical \u2014 same mean',
        'A is richer \u2014 a lower median means faster growth',
        'The medians are irrelevant once means are known',
        'A\u2019s median/mean ratio is 0.4 against B\u2019s 0.8 \u2014 the same mean hides very different spreads',
      ],
      answer: 4,
      explain: 'The mean is blind to the spread; the median/mean ratio is the one-number probe \u2014 0.4 says the typical person in A is far below the average; 0.8 says B\u2019s typical person nearly reaches it. Option (0) misreads the pair (means are equal); (1) ignores the distribution; (3) and (4) are inversion traps.',
    },
    {
      q: 'A town spends 300 on water purification to offset pollution its factories created. This spending',
      options: [
        'should be subtracted from GDP as a correction',
        'does not affect GDP because it offsets harm',
        'is counted only if the pollution was imported',
        'adds to GDP as ordinary production \u2014 defensive expenditure is the ledger\u2019s instructive failure',
        'reduces GDP by the harm\u2019s original 300',
      ],
      answer: 3,
      explain: 'Defensive expenditure books as a market service \u2014 it RAISES measured GDP \u2014 while the harm it offsets was never subtracted. That asymmetry is exactly what makes it instructive. Options (0), (1) and (4) assume the ledger self-corrects, which it does not.',
    },
    {
      q: 'Which GDP limitation does the four-question protocol\u2019s fourth question \u2014 COMPOSITION \u2014 name?',
      options: [
        'GDP counts the rupees of production but not their use \u2014 schools and tanks post identical totals',
        'GDP counts only marketed production',
        'GDP is a mean, blind to the spread',
        'GDP is priced at current-year rupees',
        'GDP books cleanup spending as production',
      ],
      answer: 0,
      explain: 'Composition blindness: the census is agnostic about what the production is FOR \u2014 the 2,000-for-schools and 2,000-for-tanks economies are identical in GDP. Option (0) is the BOUNDARY question; (1) is the SPREAD question; (3) is the damage ledger\u2019s cleanup side.',
    },
      ],
    },
  ],
}
