import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat D palette + font (BOOK_FORMAT vivid table — warm hues only)    */
/* ------------------------------------------------------------------ */
const c1D = {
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
const f1D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1D = (v: number): number => Math.round(v * 10) / 10

const macro1DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1D(x)}" y="${r1D(y)}" font-family="${f1D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro1DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1D.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1D(x1)}" y1="${r1D(y1)}" x2="${r1D(x2)}" y2="${r1D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro1DRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1D(x)}" y="${r1D(y)}" width="${r1D(w)}" height="${r1D(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1D(x)}" y="${r1D(y)}" width="${r1D(w)}" height="${r1D(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1DBar = macro1DRect

const macro1DDot = (x: number, y: number, color = c1D.ink, r = 4): string =>
  `<circle cx="${r1D(x)}" cy="${r1D(y)}" r="${r}" fill="${color}"/>`

const macro1DArrow = (x1: number, y1: number, x2: number, y2: number, color = c1D.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return macro1DLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1D(x2)},${r1D(y2)} ${r1D(bx + px * 4.5)},${r1D(by + py * 4.5)} ${r1D(bx - px * 4.5)},${r1D(by - py * 4.5)}" fill="${color}"/>`
}

const macro1DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* B1 — the base-year ladder 1948-49 → 2022-23 */
const macro1DFig1 = (o: { aria: string }): string => {
  const W = 880, H = 300
  const p: string[] = []
  p.push(macro1DTxt(440, 30, 'the base-year ladder: nine rulers since 1948-49', 13.5, c1D.ink, 'middle', '700'))
  const bases: Array<[string, string]> = [
    ['1948-49', 'CSO\u2019s first'],
    ['1960-61', 'second reset'],
    ['1970-71', 'third'],
    ['1980-81', 'fourth'],
    ['1993-94', 'fifth'],
    ['1999-2000', 'sixth'],
    ['2004-05', 'seventh'],
    ['2011-12', 'eighth \u2014 2015'],
    ['2022-23', 'ninth \u2014 2026'],
  ]
  const y = 170, x0 = 70, dx = 92
  p.push(macro1DLine(40, y, 850, y, c1D.ink, 2))
  bases.forEach(([label, note], k) => {
    const x = x0 + k * dx
    p.push(macro1DDot(x, y, k === 7 ? c1D.amber : k === 8 ? c1D.orange : c1D.green, k >= 7 ? 7 : 5))
    const words = label.split('-')
    p.push(macro1DTxt(x, y - 34, words[0], 11.5, c1D.ink, 'middle', '700'))
    p.push(macro1DTxt(x, y - 20, words[1] ? `\u2013${words[1]}` : '', 11.5, c1D.ink, 'middle', '700'))
    p.push(macro1DTxt(x, y + 24, note, 9.5, k >= 7 ? c1D.orange : c1D.tealInk, 'middle'))
    if (k < bases.length - 1) p.push(macro1DArrow(x + 8, y, x + dx - 8, y, c1D.faint, 1.6))
  })
  p.push(macro1DTxt(440, 250, 'each rung re-chooses the ruler: the basket, the sources, the prices a real series is measured against', 12, c1D.orange, 'middle', '700'))
  p.push(macro1DTxt(440, 272, 'the eighth (2011-12) ran from 2015; the ninth (2022-23) arrived 27 February 2026', 11.5, c1D.tealInk, 'middle'))
  return macro1DSvg(W, H, o.aria, p)
}

/* B2 — the identity stack 300.22 + 30.46 = 330.68 */
const macro1DFig2 = (o: { aria: string }): string => {
  const W = 780, H = 420
  const p: string[] = []
  p.push(macro1DTxt(390, 30, 'the FY25 nominal stack: GVA at basic prices plus net product taxes', 13.5, c1D.ink, 'middle', '700'))
  const base = 320, scale = 0.0011
  p.push(macro1DLine(90, base, 690, base, c1D.ink, 1.8))
  p.push(macro1DBar(150, base - 300.22 * scale, 170, 300.22 * scale, c1D.green, c1D.amber, 1.8))
  p.push(macro1DTxt(235, base - 300.22 * scale - 12, '300.22', 13, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(235, base + 24, 'GVA at basic prices', 12, c1D.tealInk, 'middle', '700'))
  p.push(macro1DBar(360, base - 30.46 * scale, 120, 30.46 * scale, c1D.amber, c1D.amber, 1.8))
  p.push(macro1DTxt(420, base - 30.46 * scale - 12, '30.46', 12.5, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(420, base + 24, 'net product taxes', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DBar(510, base - 330.68 * scale, 170, 330.68 * scale, c1D.orange, c1D.amber, 1.8))
  p.push(macro1DTxt(595, base - 330.68 * scale - 12, '330.68', 13.5, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(595, base + 24, 'GDP at market prices', 12, c1D.tealInk, 'middle', '700'))
  p.push(macro1DArrow(330, base - 15, 500, base - 15, c1D.amber, 2))
  p.push(macro1DTxt(415, base - 30, 'stacks to', 11, c1D.amber, 'middle', '700'))
  p.push(macro1DTxt(390, 390, '300.22 + 30.46 = 330.68 exactly \u2014 the production/income approach\u2019s bridge to the expenditure total', 12.5, c1D.orange, 'middle', '700'))
  return macro1DSvg(W, H, o.aria, p)
}

/* B3 — the institutional timeline */
const macro1DFig3 = (o: { aria: string }): string => {
  const W = 880, H = 330
  const p: string[] = []
  p.push(macro1DTxt(440, 30, 'the institutional register: from the National Income Committee to the NSO', 13.5, c1D.ink, 'middle', '700'))
  const y = 180
  p.push(macro1DLine(50, y, 830, y, c1D.ink, 2))
  const marks: Array<[number, string, string, string]> = [
    [120, '1949', 'National Income Committee', 'P.C. Mahalanobis chairs; the first methodology'],
    [320, '1951', 'CSO set up', 'the Central Statistical Organisation'],
    [520, '1950', 'NSSO founded', 'the survey arm for household data'],
    [700, '2019', 'NSO formed', 'CSO + NSSO merged under MoSPI'],
  ]
  for (const [x, yr, big, small] of marks) {
    p.push(macro1DDot(x, y, c1D.green, 6))
    p.push(macro1DTxt(x, y - 40, yr, 13, c1D.ink, 'middle', '700'))
    p.push(macro1DTxt(x, y - 22, big, 11, c1D.orange, 'middle', '700'))
    const words = small.split(' ')
    const lines = ['']
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 26) lines.push(w)
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
    }
    lines.slice(0, 2).forEach((l, k) => p.push(macro1DTxt(x, y + 22 + k * 16, l, 9.5, c1D.tealInk, 'middle')))
  }
  p.push(macro1DTxt(440, 292, 'one methodology committee, two statistical bodies, one 2019 merger \u2014 the houses India\u2019s numbers live in', 12, c1D.orange, 'middle', '700'))
  return macro1DSvg(W, H, o.aria, p)
}

/* B4 — the FY25 sector growth bars */
const macro1DFig4 = (o: { aria: string }): string => {
  const W = 800, H = 620
  const p: string[] = []
  p.push(macro1DTxt(400, 30, 'FY 2024-25 (PE): real GVA growth by sector, the press note\u2019s own bars', 13.5, c1D.ink, 'middle', '700'))
  const rows: Array<[string, number, string]> = [
    ['construction', 9.4, c1D.orange],
    ['public admin, defence', 8.9, c1D.amber],
    ['financial, real estate', 7.2, c1D.teal],
    ['PRIMARY (agri, mining)', 4.4, c1D.green],
  ]
  const base = 130, x0 = 260, rowH = 62
  p.push(macro1DLine(x0, base - 20, x0, base + rows.length * rowH + 4, c1D.ink, 1.8))
  rows.forEach(([name, v, col], k) => {
    const y = base + k * rowH
    const w = v * 28
    p.push(macro1DBar(x0, y - 16, w, 28, col, c1D.amber, 1.6))
    p.push(macro1DTxt(x0 + w + 8, y + 4, `${v}%`, 12.5, c1D.ink, 'start', '700'))
    p.push(macro1DTxt(x0 - 10, y + 4, name, 11, c1D.tealInk, 'end'))
  })
  p.push(macro1DTxt(400, 490, 'the construction boom (9.4%) and the primary drag (4.4%)', 12.5, c1D.orange, 'middle', '700'))
  p.push(macro1DTxt(400, 514, 'bracket the year\u2019s 6.4% GVA growth', 12.5, c1D.orange, 'middle', '700'))
  return macro1DSvg(W, H, o.aria, p)
}

/* S1 — the net-taxes arithmetic */
const macro1DSol1 = (o: { aria: string }): string => {
  const W = 760, H = 340
  const p: string[] = []
  p.push(macro1DTxt(380, 30, 'net product taxes = 330.68 \u2212 300.22 = 30.46 lakh crore', 13.5, c1D.ink, 'middle', '700'))
  p.push(macro1DRrect(80, 80, 280, 170, 12, c1D.panel, c1D.green, 1.8))
  p.push(macro1DTxt(220, 112, 'PRODUCT TAXES IN', 12.5, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(220, 138, 'excise, GST / sales tax', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(220, 158, 'import and export duties', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(220, 196, 'MINUS product subsidies:', 11.5, c1D.red, 'middle', '700'))
  p.push(macro1DTxt(220, 216, 'food, petroleum, fertilizer', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DRrect(420, 80, 280, 170, 12, c1D.panel2, c1D.amber, 1.8))
  p.push(macro1DTxt(560, 112, 'THE ARITHMETIC', 12.5, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(560, 140, 'GDP at market prices: 330.68', 12, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(560, 160, 'GVA at basic prices: 300.22', 12, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(560, 196, 'difference: 30.46', 13.5, c1D.orange, 'middle', '700'))
  p.push(macro1DTxt(560, 224, '= net product taxes (the stack\u2019s wedge)', 11, c1D.orange, 'middle', '700'))
  p.push(macro1DTxt(380, 300, 'the wedge is where the tax system lives inside the national accounts', 12.5, c1D.orange, 'middle', '700'))
  return macro1DSvg(W, H, o.aria, p)
}

/* S2 — the identity-chain derivation graphic */
const macro1DSol2 = (o: { aria: string }): string => {
  const W = 800, H = 400
  const p: string[] = []
  p.push(macro1DTxt(400, 30, 'the two bridges: factor cost \u2192 basic prices \u2192 market prices', 13.5, c1D.ink, 'middle', '700'))
  p.push(macro1DRrect(90, 80, 200, 90, 12, c1D.panel, c1D.green, 1.8))
  p.push(macro1DTxt(190, 118, 'GVA at FACTOR COST', 11.5, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(190, 142, 'what the factors receive', 10, c1D.tealInk, 'middle'))
  p.push(macro1DArrow(300, 125, 330, 125, c1D.amber, 2.2))
  p.push(macro1DTxt(315, 174, 'bridge 1', 9.5, c1D.amber, 'middle', '700'))
  p.push(macro1DRrect(335, 80, 200, 90, 12, c1D.panel, c1D.green, 1.8))
  p.push(macro1DTxt(435, 118, 'GVA at BASIC PRICES', 11.5, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(435, 142, 'the producer\u2019s receipt', 10, c1D.tealInk, 'middle'))
  p.push(macro1DArrow(545, 125, 575, 125, c1D.amber, 2.2))
  p.push(macro1DTxt(560, 174, 'bridge 2', 9.5, c1D.amber, 'middle', '700'))
  p.push(macro1DRrect(580, 80, 200, 90, 12, c1D.orange, c1D.amber, 1.8))
  // white-on-orange labels ride RAW (no halo — the halo thickens white glyphs into a smudge)
  p.push(`<text x="680" y="118" font-family="${f1D}" font-size="11.5" fill="${c1D.white}" text-anchor="middle" font-weight="700">GDP at MARKET PRICES</text>`)
  p.push(`<text x="680" y="142" font-family="${f1D}" font-size="10" fill="${c1D.white}" text-anchor="middle">what the buyer pays</text>`)
  p.push(macro1DLine(90, 210, 780, 210, c1D.sep, 1.6))
  p.push(macro1DTxt(400, 240, 'bridge 1: GVA at factor cost + production taxes \u2212 production subsidies = GVA at basic prices', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(400, 262, 'bridge 2: GVA at basic prices + product taxes \u2212 product subsidies = GDP at market prices', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(400, 292, 'production taxes: land revenue, stamps and registration fees, profession tax', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(400, 314, 'production subsidies: Railway subsidies, input subsidies to farmers', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(400, 336, 'product taxes: excise, GST / sales tax, import-export duties \u00b7 product subsidies: food, petroleum, fertilizer', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(400, 374, 'the first bridge is about PRODUCTION; the second is about PRODUCTS \u2014 name which you are crossing', 12.5, c1D.orange, 'middle', '700'))
  return macro1DSvg(W, H, o.aria, p)
}

/* S3 — old vs new series same-year bars */
const macro1DSol3 = (o: { aria: string }): string => {
  const W = 780, H = 380
  const p: string[] = []
  p.push(macro1DTxt(390, 30, 'FY 2024-25 nominal GDP: the same year on two rulers', 13.5, c1D.ink, 'middle', '700'))
  const base = 280, scale = 0.0011
  p.push(macro1DLine(90, base, 690, base, c1D.ink, 1.8))
  p.push(macro1DBar(160, base - 330.68 * scale, 160, 330.68 * scale, c1D.amber, c1D.amber, 1.8))
  p.push(macro1DTxt(240, base - 330.68 * scale - 12, '330.68', 13, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(240, base + 24, 'old series', 12, c1D.tealInk, 'middle', '700'))
  p.push(macro1DTxt(240, base + 42, 'base 2011-12', 10.5, c1D.teal, 'middle'))
  p.push(macro1DBar(450, base - 318.07 * scale, 160, 318.07 * scale, c1D.orange, c1D.amber, 1.8))
  p.push(macro1DTxt(530, base - 318.07 * scale - 12, '318.07', 13, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(530, base + 24, 'new series', 12, c1D.tealInk, 'middle', '700'))
  p.push(macro1DTxt(530, base + 42, 'base 2022-23', 10.5, c1D.teal, 'middle'))
  p.push(macro1DLine(335, base - 330.68 * scale, 445, base - 318.07 * scale, c1D.tealInk, 1.6, '6 4'))
  p.push(macro1DTxt(390, 340, 'the 12.61 lakh crore gap is the rebase\u2019s rewrite \u2014 basket re-weighting and revised sources, not a shrinking economy', 12, c1D.orange, 'middle', '700'))
  return macro1DSvg(W, H, o.aria, p)
}

export const lessonMacro1D: Lesson = {
  id: 'macro-nia-indian-register',
  number: '1.4',
  title: 'The Indian Register',
  concepts: [
    'CSO and NSO',
    'National Income Committee',
    'base year ladder',
    'GVA at basic prices',
    'net product taxes',
    'MoSPI press notes',
    'new series 2022-23',
    'vintage ladder',
  ],
  objectives: [
    'Name the institutional ladder from the National Income Committee through CSO and NSSO to the 2019 NSO merger, all under MoSPI',
    'Reconstruct the nine base years and explain what each rebase re-chooses',
    'Derive the two GVA bridges formally \u2014 factor cost to basic prices to market prices \u2014 with the official production/product tax vocabulary',
    'Read a MoSPI press note row by row: the FY25 stack, the sector bars, and the expenditure identity\u2019s seven-row form',
    'State the 2026 new-series facts \u2014 base 2022-23, release dates, the level rewrite \u2014 and quote every level with its base and vintage',
  ],
  prerequisites: ['macro-nia-deflator-arithmetic', 'macro-nia-gdp-honest-limits'],
  sources: ['ies-arthapedia-gva', 'mospi-pe-fy2024-25', 'mospi-new-series-2022-23', 'ugc-net-econ-syllabus'],
  blocks: [
    { kind: 'heading', text: 'Why India keeps its own register' },
    {
      kind: 'para',
      text: 'The System of National Accounts \u2014 the SNA \u2014 is the world\u2019s grammar book: it defines GDP, GVA, the three lenses, the deflator. But a grammar needs speakers, and India\u2019s dialect has its own institutional house: its own statistical bodies, its own base-year ladder, its own press-note calendar, and its own vocabulary choices \u2014 GVA at basic prices is an INDIAN headline, not an SNA universal. Every Indian exam question about national income ultimately routes through this house: the UGC NET Economics unit-2 syllabus names \u201cnational income: determination and accounting\u201d and \u201csocial accounting\u201d in its own list; the IES and RBI grade papers quote press-note rows; CUET and the state PCS papers quote the same tables at school depth. This lesson walks the house room by room.',
    },
    {
      kind: 'para',
      text: 'The walk pays off in a specific exam skill: TRACEABILITY. After this lesson, every number the chapter has quoted \u2014 330.68, 187.97, 175.92, 30.46, 6.5%, 56.5% \u2014 carries three labels: WHICH document published it, on WHICH base, at WHICH revision vintage. The previous three lessons built the concepts; this one attaches the documents. That is what \u201cregister\u201d means here: not a filing system but the living connection between the arithmetic and its producers.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The register, formally',
      text: 'The Indian national accounts register is said to be the ensemble of institutions (MoSPI, the NSO with its CSO and NSSO lineages), conventions (the base-year ladder, the vintage ladder, the GVA-at-basic-prices vocabulary) and publication instruments (the press notes and their fixed tables) through which the SNA\u2019s grammar is spoken in India.',
    },
    { kind: 'heading', text: 'The institutional ladder' },
    {
      kind: 'para',
      text: 'The story starts with a committee, not a ministry. In 1949 the Government of India set up the NATIONAL INCOME COMMITTEE under the statistician P.C. Mahalanobis \u2014 the same architect who would later design India\u2019s second five-year plan \u2014 with the job of estimating India\u2019s national income scientifically for the first time and recommending a permanent machinery. The committee\u2019s reports (1951 and 1954) did exactly that: they fixed the methodology \u2014 the three lenses, the census boundaries, the sector conventions \u2014 and they named the institutional gap the new state then filled.',
    },
    {
      kind: 'para',
      text: 'The filling came in two bodies. The CENTRAL STATISTICAL ORGANISATION (CSO), set up in 1951, took the PRODUCTION side: national accounts, industrial statistics, the census frames. The NATIONAL SAMPLE SURVEY ORGANISATION (NSSO), founded in 1950 on the survey methodology the committee\u2019s era pioneered, took the HOUSEHOLD side: employment, consumption, the periodic rounds that price the informal economy. For six decades the two bodies ran the register in tandem \u2014 CSO compiled, NSSO surveyed \u2014 until 2019 merged both into the NATIONAL STATISTICS OFFICE (NSO) under the Ministry of Statistics and Programme Implementation (MoSPI), the ministry that had carried them since 1999. Figure 3 draws the timeline.',
    },
    {
      kind: 'figure',
      caption: 'The institutional timeline: the Mahalanobis committee\u2019s 1949 methodology; CSO (1951) for the production side; NSSO (1950) for the household surveys; the 2019 NSO merger under MoSPI. One methodology, two bodies, one house.',
      svg: macro1DFig3({ aria: 'A timeline with four marks: 1949 the National Income Committee chaired by P.C. Mahalanobis; 1951 the CSO set up; 1950 the NSSO founded; 2019 the NSO formed by merging CSO and NSSO under MoSPI; footnote: one methodology, two bodies, one 2019 merger.' }),
    },
    {
      kind: 'para',
      text: 'The division of labour explains the register\u2019s shape. The CSO lineage compiles the three lenses\u2019 totals from company accounts, government budgets and the annual surveys of industries; the NSSO lineage supplies the household-side weights \u2014 consumption baskets, employment structures \u2014 without which the production censuses cannot be weighted. The 2019 merger\u2019s practical meaning: one office now owns the whole pipeline, and the press notes speak with one signature. Exam questions that ask WHO estimates India\u2019s GDP want this lineage \u2014 the NSO under MoSPI, descending from the CSO that the 1951 machinery created.',
    },
    { kind: 'heading', text: 'The base-year ladder' },
    {
      kind: 'para',
      text: 'A base year is the ruler\u2019s calibration: the year whose prices value every other year\u2019s quantities. India has recalibrated nine times. The ladder: 1948-49 (the CSO\u2019s first official estimates), then 1960-61, 1970-71, 1980-81, 1993-94, 1999-2000, 2004-05, 2011-12 (the 2015 revision), and 2022-23 (the 27 February 2026 new series). Each rung re-chooses three things: the PRICE structure (which year\u2019s relative prices value real totals), the BASKET (which goods and services the accounts recognize), and the SOURCES (which datasets weight the estimate). Figure 1 draws all nine.',
    },
    {
      kind: 'figure',
      caption: 'The base-year ladder, 1948-49 to 2022-23: nine rulers in seventy-eight years. The eighth rung (2011-12, adopted 2015) carried the GVA-at-basic-prices revolution; the ninth (2022-23, released 27 February 2026) is the current ruler.',
      svg: macro1DFig1({ aria: 'A timeline of nine dots labelled 1948-49, 1960-61, 1970-71, 1980-81, 1993-94, 1999-2000, 2004-05, 2011-12 and 2022-23, with notes marking the 2015 eighth rung and the 2026 ninth; footnote: each rung re-chooses the ruler.' }),
    },
    {
      kind: 'para',
      text: 'WHY rebase at all? Because a ruler freezes a moment\u2019s economy, and economies drift. The 2011-12 base could not see the platform economy; its relative prices predate the 2014-16 oil collapse; its corporate frame aged. A rebase re-reads the STRUCTURE \u2014 new products enter the basket, stale weights leave, better administrative data replace survey proxies \u2014 and the official rationale for the ninth rung says exactly this in its own words: FY 2022-23 was selected as it represents a recent normal year, after the COVID disruption, with robust data availability. \u201cRecent normal\u201d is the whole craft compressed: the ruler must be NEW enough to see the present economy and CALM enough to be representative.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The ladder as an exam object',
      text: 'State PCS and UGC NET papers ask the ladder in three forms: full enumeration (name the nine bases), the current base (2022-23 from February 2026 \u2014 formerly 2011-12), and the rationale (a recent normal year with robust data). The trap option is a base year that was never adopted \u2014 2021-22 is the classic decoy.',
    },
    { kind: 'heading', text: 'The 2015 revision: GVA at basic prices' },
    {
      kind: 'para',
      text: 'The eighth rung did more than recalibrate \u2014 it re-vocabularised. On 30 January 2015 the CSO released the series with base 2011-12 and made two structural changes that every exam since has tested. First: the headline production aggregate moved from GVA AT FACTOR COST to GVA AT BASIC PRICES, aligning India with the SNA 2008 grammar. Second: the corporate data source moved to the MCA-21 database \u2014 the ministry\u2019s electronic company filings \u2014 replacing the older survey-based frame. The revision\u2019s effect was visible at once: the new series put real GVA growth for 2013-14 at 6.6% where the old had said 4.9%.',
    },
    {
      kind: 'para',
      text: 'The factor-cost to basic-prices move deserves its formal anatomy, because it is THE identity of the Indian register. The GVA at FACTOR COST is what the factors of production receive \u2014 wages, rent, interest, profit \u2014 before any production-related taxes and subsidies are settled. The GVA at BASIC PRICES is what the producer RECEIVES per unit of good, after production taxes are paid and production subsidies received. The difference between the two is the PRODUCTION taxes-minus-subsidies wedge \u2014 taxes on the ACT of producing (land revenue, stamps and registration fees, profession tax), subsidies on the act of producing (Railway subsidies, input subsidies to farmers).',
    },
    {
      kind: 'derivation',
      title: 'The two bridges: factor cost \u2192 basic prices \u2192 market prices',
      statement: 'Claim: GVA at basic prices equals GVA at factor cost plus production taxes minus production subsidies; GDP at market prices equals GVA at basic prices plus product taxes minus product subsidies.',
      steps: [
        { label: 'The first bridge \u2014 PRODUCTION', explanation: 'Production taxes are levied on the act of producing regardless of what is produced (land revenue, stamps and registration fees, profession taxes); production subsidies reduce the cost of the act (Railway subsidies, input subsidies to farmers). Hence $\\text{GVA}_{\\text{BP}} = \\text{GVA}_{\\text{FC}} + (\\text{production taxes} - \\text{production subsidies})$.' },
        { label: 'The second bridge \u2014 PRODUCTS', explanation: 'Product taxes are levied PER UNIT of the product \u2014 excise, GST and its sales-tax ancestors, import and export duties; product subsidies reduce the product\u2019s price \u2014 food, petroleum and fertilizer subsidies. Hence $\\text{GDP}_{\\text{MP}} = \\text{GVA}_{\\text{BP}} + (\\text{product taxes} - \\text{product subsidies})$.' },
        { label: 'Why the order matters', explanation: 'The producer\u2019s receipt (basic prices) nets out the act-of-production wedge but NOT the per-unit product wedge, because the product tax is collected from the BUYER at the till. Market prices are what buyers pay; basic prices are what producers keep.' },
        { label: 'The FY25 instance', explanation: 'Nominal GVA at basic prices: 300.22 lakh crore; nominal GDP at market prices: 330.68; the wedge is $330.68 - 300.22 = 30.46$ lakh crore of net product taxes \u2014 the tax system\u2019s visible share of the economy.', },
      ],
      result: 'Hence the two bridges: $\\text{GVA}_{\\text{BP}} = \\text{GVA}_{\\text{FC}} + (\\text{PT} - \\text{PS})$ and $\\text{GDP}_{\\text{MP}} = \\text{GVA}_{\\text{BP}} + (\\text{PT}^{p} - \\text{PS}^{p})$ \u2014 the first about PRODUCTION, the second about PRODUCTS. For example, every press note\u2019s GVA headline sits on the first bridge\u2019s right-hand rung, and every expenditure-side total on the second\u2019s.',
    },
    {
      kind: 'figure',
      caption: 'The two bridges drawn: GVA at factor cost gains the production wedge to reach basic prices (the producer\u2019s receipt); basic prices gain the product wedge to reach market prices (the buyer\u2019s payment). The official tax and subsidy examples sit under each bridge.',
      svg: macro1DSol2({ aria: 'Three boxes: GVA at factor cost, GVA at basic prices, GDP at market prices, joined by arrows labelled plus production taxes minus production subsidies and plus product taxes minus product subsidies; the official examples of each tax and subsidy type listed below; footnote: the first bridge is about production, the second about products.' }),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The production/product confusion',
      text: 'The single most-examined error in this register: attributing GST to production taxes. GST is a PRODUCT tax \u2014 levied per unit sold at the till. Production taxes are the quiet ones: land revenue, stamp duty, profession tax. And the subsidy pairs travel separately: farmer input subsidies are PRODUCTION subsidies; food and fertilizer subsidies are PRODUCT subsidies. The bridge each belongs to decides the arithmetic.',
    },
    { kind: 'heading', text: 'The FY25 press note, row by row' },
    {
      kind: 'para',
      text: 'The press note is the register\u2019s public face, and the Provisional Estimates note of 30 May 2025 (base 2011-12) repays a full reading. Its headline paragraph: real GDP is estimated to attain 187.97 lakh crore for FY 2024-25 against the First Revised Estimate of 176.51 for FY 2023-24, a growth of 6.5%; nominal GDP attains 330.68 against 301.23, a growth of 9.8%. Real GVA: 171.87 against 161.51, growth 6.4%. Nominal GVA: 300.22 against 274.13, growth 9.5%. Four totals, four growths \u2014 and the seat B deflator falls out of the first pair: $330.68 \\div 187.97 \\times 100 = 175.92$.',
    },
    {
      kind: 'figure',
      caption: 'The FY25 nominal stack, to scale: GVA at basic prices 300.22 plus the net product tax wedge 30.46 stacks exactly to GDP at market prices 330.68. The official one-line identity \u2014 GDP equals GVA at basic prices plus net taxes on products \u2014 is the production approach\u2019s bridge to the expenditure total.',
      svg: macro1DFig2({ aria: 'Three bars: GVA at basic prices 300.22, net product taxes 30.46, and GDP at market prices 330.68, with an arrow stacking the first two; footnote: 300.22 plus 30.46 equals 330.68 exactly.' }),
    },
    {
      kind: 'para',
      text: 'The note\u2019s sector table gives the year its texture: construction grew 9.4%, public administration and defence 8.9%, financial and real-estate services 7.2%, while the PRIMARY sector \u2014 agriculture and mining \u2014 grew 4.4%. The expenditure side carries the demand story: private consumption grew 7.2% (from 5.6% the year before) and fixed investment 7.1%. Figure 4 draws the sector bars: a construction-led year with an agricultural drag \u2014 the shape of FY25 in four numbers.',
    },
    {
      kind: 'figure',
      caption: 'The FY25 sector bars at the 2011-12 base: construction 9.4%, public administration 8.9%, financial services 7.2%, the primary sector 4.4% \u2014 bracketing the year\u2019s 6.4% real GVA growth.',
      svg: macro1DFig4({ aria: 'Four horizontal bars: construction 9.4 percent, public administration and defence 8.9, financial and real estate 7.2, primary sector 4.4; footnote: the construction boom and primary drag bracket the year\u2019s 6.4 percent GVA growth.' }),
    },
    {
      kind: 'para',
      text: 'The note also prints the register\u2019s own identity lines, worth quoting verbatim in any exam answer. The expenditure approach: GDP equals PFCE plus GFCE plus GFCF plus CIS plus Valuables plus Exports minus Imports \u2014 the seven-row form seat A reconciled to 1,87,96,955 crore. The production/income approach: GDP equals GVA at basic prices plus net taxes on products \u2014 the stack of Figure 2. Two lines, one GDP, and the discrepancy row between the measured lenses is printed honestly at \u22122,92,131 crore (\u22121.6% of GDP).',
    },
    { kind: 'heading', text: 'The 2026 new series: base 2022-23' },
    {
      kind: 'para',
      text: 'On 27 February 2026 the register turned its ninth page. The new series press note released annual and quarterly national accounts with base year 2022-23, replacing the 2011-12 base that had run for eleven years. The rationale, quoted: FY 2022-23 represents a recent normal year \u2014 after COVID \u2014 with availability of robust data. The release structured itself in three parts: the advance estimates under the new base, the quarterly series from Q1 2022-23 onward, and the comparative tables between old and new series for the overlapping years. The Provisional Estimates for FY 2025-26 were scheduled on the new series for 29 May 2026.',
    },
    {
      kind: 'para',
      text: 'The new series\u2019 opening numbers, quoted from the note: real GDP for 2025-26 is estimated at 322.58 lakh crore, growing 7.6%; nominal GDP at 345.47 lakh crore, growing 8.6% over FY 2024-25\u2019s 318.07. The note\u2019s own growth register: nominal GDP grew 11.0% in FY 2023-24 and 9.7% in FY 2024-25 on the new base. Seat B drew the deflator consequence: the FY26 deflator reads 107.10 where the old base\u2019s FY25 read 175.92 \u2014 levels re-level, growth rates travel.',
    },
    {
      kind: 'figure',
      caption: 'The same year on two rulers: FY 2024-25 nominal GDP reads 330.68 lakh crore on the old 2011-12 base and 318.07 lakh crore on the new 2022-23 base. The 12.61 lakh crore gap is the rebase\u2019s rewrite \u2014 re-weighted baskets and revised sources \u2014 not a change in the economy.',
      svg: macro1DSol3({ aria: 'Two bars: FY 2024-25 nominal GDP 330.68 lakh crore on the old 2011-12 base and 318.07 on the new 2022-23 base, with a dashed gap between the tops; footnote: the gap is the rebase\u2019s rewrite, not a shrinking economy.' }),
    },
    {
      kind: 'para',
      text: 'The transition period\u2019s reading protocol, which is the exam skill the 2026 cycle demands. When a level is quoted: name the base (2011-12 vintages are legacy; 2022-23 is current) and the vintage (advance, provisional, revised). When a growth rate is quoted: name the series it was computed WITHIN \u2014 growth rates do not cross bases. When a comparison spans the transition: convert through the comparative tables the press note itself publishes, never by mixing levels. Three sentences, and every 2026-era answer sheet is traceable.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the 2026 answer sheet',
      text: 'From the 2026 cycle: the current base is 2022-23 (released 27 February 2026, rationale \u201crecent normal year after COVID, robust data\u201d); the NSO under MoSPI publishes the register; the headline aggregate is GVA at basic prices; the press-note identity reads GDP = GVA at basic prices + net product taxes; and the FY25 stack 300.22 + 30.46 = 330.68 is the worked instance every paper now expects. UGC NET unit 2, IES, RBI grade papers and CUET all draw from this paragraph.',
    },
    { kind: 'heading', text: 'The vintage ladder and the reading protocol' },
    {
      kind: 'para',
      text: 'One year, many numbers: the vintage ladder is the register\u2019s revision discipline. A fiscal year\u2019s GDP appears first as ADVANCE estimates (January, built on partial data), then SECOND advance (February), then PROVISIONAL estimates (May, the first full-year compilation), then FIRST REVISED (the following May), then FINAL revised as the source data close. Each vintage overwrites the last \u2014 the FY25 figures quoted throughout this chapter are the PROVISIONAL vintage of May 2025 and will be revised again regardless of the base change. The exam habit: quote the vintage with the number, always.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) Advance estimates \u2014 January; partial data, first look.',
        '(ii) Second advance \u2014 February; the new series\u2019 first FY26 readings came here.',
        '(iii) Provisional estimates \u2014 May; the first full compilation, the most-quoted vintage.',
        '(iv) First revised \u2014 next May; source data firms up.',
        '(v) Final revised \u2014 the closed record, revised only by rebasing.',
      ],
    },
    {
      kind: 'para',
      text: 'The reading protocol assembles everything this chapter built. Base year first \u2014 which ruler? Vintage second \u2014 which revision? Real-or-nominal third \u2014 seat B\u2019s split? Series fourth \u2014 old base or new? Sector fifth \u2014 GVA by activity or expenditure by use? A MoSPI press note is READABLE in ninety seconds once the five questions run in order, and every exam question about \u201cthe latest official estimates\u201d is one of those five wearing a costume.',
    },
    {
      kind: 'para',
      text: 'A closing connection that makes the chapter one object. Seat A built the three lenses and the seven-row identity; seat B put the deflator on the rulers and rebased it; seat C labeled what the census sees and misses; this lesson attached the institutions, the ladders and the documents. The chapter\u2019s four lessons are one instrument: measure, de-price, locate, and trace. Every national-income question any Indian examination will ask this decade is that instrument applied to a table the NSO published \u2014 and the reader who holds the whole instrument reads the table the way its compilers wrote it.',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) the register\u2019s houses are MoSPI\u2019s NSO, descended from the CSO (1951) and NSSO (1950), methodology from the 1949 Mahalanobis committee. (ii) Nine base years: 1948-49 through 2022-23; the current ruler is the ninth, released 27 February 2026. (iii) The 2015 revision moved the headline to GVA at basic prices and the corporate source to MCA-21. (iv) The two bridges \u2014 production taxes to basic prices, product taxes to market prices \u2014 with the official tax and subsidy examples. (v) The FY25 stack: 300.22 + 30.46 = 330.68. (vi) The vintage ladder runs advance to final; quote it with every number. (vii) The five-question reading protocol \u2014 base, vintage, real-or-nominal, series, sector \u2014 reads any press note in ninety seconds.',
    },    {
      kind: 'para',
      text: 'The committee’s methodology deserves one more paragraph of respect, because everything the chapter built rests on it. The National Income Committee’s reports did three things at once: they defined the AGGREGATES for the first time in Indian data (national income, its distributions, the sector cuts), they adapted the SNA’s conventions to an economy where the informal and household sectors dominated (the census conventions seat C examined, the mixed-income category seat A named), and they DESIGNED the estimation machinery — which source feeds which lens, which survey weights which sector. The 1951 CSO and the 1950 NSSO were the machinery’s two hands; the 2019 NSO is the same pair of hands under one wrist.',
    },
    {
      kind: 'para',
      text: 'MoSPI itself deserves its own sentence in the lineage, because exam questions ask the ministry’s name. The ministry was formed in 1999, carved out of the Planning Commission’s statistics wing, precisely to give the statistical system an independent administrative home. Its two arms are the NSO (the technical compiler) and the registration and census divisions. Every press note this chapter quoted carries the ministry’s signature block; every “according to official estimates” sentence in every paper this decade descends from it. The lineage in one line: committee (1949) → bodies (1950-51) → ministry (1999) → merged office (2019).',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Mahalanobis’s two legacies',
      text: 'P.C. Mahalanobis chairs the 1949 National Income Committee AND designs the second plan’s strategy; he also founds the Indian Statistical Institute (1931) whose survey methods become the NSSO’s craft. One statistician, three pillars of the register — the methodology, the plan-era data demands, and the survey technology. Exam essays that name him correctly usually earn the historiography mark outright.',
    },
    {
      kind: 'para',
      text: 'The base-year ladder’s DATES also carry their own exam-facing rhythm, worth memorising as a pattern rather than a list. The early bases reset roughly every decade (1948-49, 1960-61, 1970-71, 1980-81) — the planned-economy decades, rebased as the structure industrialised. The middle rungs stretched to six and five years (1993-94, 1999-2000, 2004-05) as liberalisation reshaped the economy faster than the decade rhythm. The recent rungs (2011-12 in 2015, 2022-23 in 2026) pair a base with a REFORM — 2015’s basic-prices vocabulary and MCA-21 sources, 2026’s post-COVID normalisation and revised survey frames. The ladder is therefore also a HISTORY of the economy’s structural breaks, read in calibrations.',
    },
    {
      kind: 'para',
      text: 'The 2015 revision’s growth REWRITE deserves its arithmetic paragraph, because exam papers quote it as the revision’s fingerprint. Under the old 2004-05 series, 2013-14’s real GVA growth read 4.9%; the new 2011-12 series re-read the SAME year at 6.6% — a 1.7-point rewrite with no change in the economy, only in the ruler. The rewrite came from the new corporate database (MCA-21 caught firms the old frame missed), the new basket (the 2011-12 structure recognized newer activity), and the basic-prices vocabulary (a different netting of taxes). Every base change re-writes recent history in this way — which is why the register publishes COMPARATIVE tables at each rebase, and why the exam answer never mixes levels across the rewrite.',
    },
    {
      kind: 'example',
      title: 'Reading a rewrite: the same year, two series',
      statement: 'Real GVA growth for 2013-14 reads 4.9% on the 2004-05 base and 6.6% on the 2011-12 base. Reconcile the pair and state what each number is for.',
      steps: [
        'Both numbers are TRUE on their own rulers: the economy did not change between the two readings — the measurement did.',
        'The 4.9% is the legacy vintage: useful for series that extend backward from the 2004-05 base.',
        'The 6.6% is the current-at-the-time reading: broader corporate coverage (MCA-21), a newer basket, basic-prices netting.',
        'The honest quote names the series with the rate; the rewrite itself — 1.7 points — is the measurement’s revision, not the economy’s.',
      ],
    },
    {
      kind: 'para',
      text: 'The press note’s quarterly half deserves its paragraph too, because the exams increasingly quote quarterly numbers. The register publishes GDP by quarter with a fixed seasonal shape — Q1 (April-June), Q2 (July-September), Q3 (October-December), Q4 (January-March) — and the new series released the quarterly arc from Q1 2022-23 onward so that the two rulers overlap. The Q4 of FY25 carried 7.4% real growth against the year’s 6.5% — a strong finish the annual number averages away. The reading protocol extends by one question for quarters: WHICH quarter, and is the comparison same-quarter-last-year (the register’s convention) or sequential?',
    },
    {
      kind: 'para',
      text: 'The sectoral vocabulary also has a fixed shape worth drilling once. The register cuts GVA into eight broad activities, grouped into three sectors: PRIMARY (agriculture, livestock, forestry and fishing, mining and quarrying), SECONDARY (manufacturing, electricity gas and utilities, construction), TERTIARY (trade hotels transport communication and broadcasting, financial real estate and professional services, public administration defence and other services). The FY25 bars — construction 9.4%, public administration 8.9%, financial 7.2%, primary 4.4% — are cuts of this fixed vocabulary, and exam questions that name “the tertiary sector’s growth” expect the reader to aggregate the three tertiary activities’ growths with their proper GVA weights, never to average the published bars directly.',
    },
    {
      kind: 'para',
      text: 'The press note’s per-capita half closes the loop with seat A’s chain. The official table prints population (1,408 million at the FY25 vintage), per-capita GDP (1,33,501 rupees), per-capita GNI (1,31,556), per-capita NNI (1,14,710) and even per-capita PFCE (75,423) — each a real quantity on the 2011-12 base, each carrying its own growth column (5.5%, 5.4%, 5.4%, 6.2%). The chain’s arithmetic is seat A’s; the LABELS are this lesson’s. A question that quotes “per-capita income” without a qualifier means per-capita NNI — the narrowest welfare quantity the table prints — and the traceable answer names the vintage and base with it.',
    },
    {
      kind: 'para',
      text: 'The new series’ release also re-staged the register’s forward calendar, worth a paragraph because exam questions test the schedule. The 27 February 2026 note carried the second advance estimates for FY 2025-26 on the new base and the quarterly series’ full overlap; the Provisional Estimates for the same year followed on 29 May 2026 per the standing calendar; the back series — the old years re-expressed on the new base — was flagged for release in stages after the comparative tables. The reading rule: during a transition year, the calendar itself is a fact pattern — WHICH estimates exist on WHICH base on WHICH date — and the exam answer quotes the calendar as carefully as the numbers.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the register publishes BOTH series during a transition',
      text: 'A rebase does not retire the old ruler overnight: long historical analyses, contractual formulas and research series still run on 2011-12. The transition’s double publication lets every user migrate on their own schedule — while the comparative tables pin the conversion. The exam-safe sentence: during a transition, BOTH bases are official; the CURRENT one is 2022-23, and every new analytical use should quote it.',
    },
    {
      kind: 'para',
      text: 'The register’s vocabulary also names the AGGREGATE ladder’s Indian variant, which exam papers test directly. The official series runs GDP at market prices, then GNI (adding net factor income from abroad), then NNI (netting depreciation), then — in the per-capita table — the distribution-ready quantities. What the Indian register does NOT headline is disposable income of households (the SNA’s deeper ladder), which lives in the NSSO’s consumption surveys instead. The exam answer: the production aggregates are the register’s; the distribution quantities come from the survey house — the CSO-NSSO division of labour survived the 2019 merger in data terms.',
    },
    {
      kind: 'para',
      text: 'A paragraph for the EXAM BOARD’s own framing, because this lesson is where the syllabus lines touch the arithmetic. The UGC NET Economics unit-2 list names “national income: determination and accounting”, “social accounting system”, and “different concepts of national income — GDP, GVA and the family”: this chapter’s four lessons map onto those lines in order — the lenses (1.1), the deflator and the concepts’ family (1.2), the limits register (1.3), and the institutional accounting system itself (1.4). The IES and RBI papers add the press-note literacy — reading tables under time pressure; CUET and the boards test the same material at the NCERT’s depth. One register, four lessons, every paper.',
    },
    {
      kind: 'para',
      text: 'The chapter’s final calibration returns to the traceability promise. After four lessons, the reader can take ANY national-income number — the 330.68 lakh crore headline, the 56.5% consumption share, the 30.46 wedge, the 9.4% construction bar, the 107.10 deflator — and say: which institution compiled it (the NSO under MoSPI), through which bridge and lens (the production stack or the seven-row identity), on which ruler (2011-12 or the 2022-23 ninth rung), at which vintage (advance, provisional, revised), and what the number does NOT say (seat C’s four questions). That sentence-chain — not any single number — is the register’s craft, and the chapter’s whole gift to the exam-going reader.',
    },
    {
      kind: 'para',
      text: 'The bridges also have a DISTRIBUTION face that exam essays probe. Because production taxes fall on the act of producing (land revenue on a plot, profession tax on a practitioner) while product taxes fall at the till (GST on the sale), the two wedges move with different cycles: a broad-based consumption boom lifts the product wedge faster than the production one. The net product tax wedge’s SHARE of GDP — 9.21% at the FY25 vintage — is therefore not a constant but a fiscal variable: tax-rate changes (GST rate decisions), compliance waves and subsidy cycles all move it. The register’s identity makes this legible: GDP can grow faster than GVA in a year when the wedge widens, and the honest reader decomposes before celebrating.',
    },
    {
      kind: 'para',
      text: 'The NSO’s two hands also map onto the lenses in a way worth making explicit. The PRODUCTION lens’s estimates lean on the CSO lineage’s frames: the annual survey of industries, the corporate filings, the agricultural production censuses. The EXPENDITURE lens leans on the survey hand: household consumption from the NSSO’s rounds, trade and government accounts from administrative data. The INCOME lens blends both — company accounts for corporate profit, survey-based mixed income for the self-employed. The three lenses are thus also three DATA PIPELINES, and the register’s discrepancy row is where the pipelines’ different error structures meet. Exams that ask “why do the three estimates differ?” want this paragraph.',
    },
    {
      kind: 'para',
      text: 'The survey hand’s modernisation is part of the 2026 story too. The new series’ data sources note names revised survey instruments — the PLFS (Periodic Labour Force Survey) for employment weights, the latest Household Consumption Expenditure Survey for the basket — each of which re-weights the deflator’s implicit basket and the sector estimates. The exam-facing point: a rebase is not only a new base year but a new DATA GENERATION — better instruments see more of the economy, which is part of why the same year re-reads differently. The 12.61 lakh crore level rewrite between the two rulers is basket AND instruments AND sources, together.',
    },
    {
      kind: 'example',
      title: 'The full stack on a fresh economy: one line per rung',
      statement: 'An economy reports GVA at factor cost 410, production taxes 30, production subsidies 10, product taxes 62, product subsidies 17, all in lakh crore. Build GVA at basic prices and GDP at market prices, and compute the net tax wedge’s share of GDP.',
      steps: [
        'First bridge: $410 + (30 - 10) = 430$ — GVA at basic prices; production wedge 20.',
        'Second bridge: $430 + (62 - 17) = 475$ — GDP at market prices; product wedge 45.',
        'Net taxes total: $20 + 45 = 65$ lakh crore.',
        'Share: $65 \\div 475 = 13.68\%$ of GDP — quote it with the base the question states.',
      ],
    },
    {
      kind: 'para',
      text: 'The register also carries the SEASONAL face of the base-year story: the fiscal-year convention itself. India’s accounting year runs April to March — the press notes’ “FY” — so every quarterly arc and every annual total sits on a calendar the SNA does not mandate. The exam-safe consequence: cross-country comparisons of “the same year” must align April-March to January-December halves with care, and the quarterly arc’s Q4 (January-March) straddles two Western calendar years. The convention is worth one sentence in every essay that compares India’s growth to the world’s.',
    },
    {
      kind: 'para',
      text: 'The vintage ladder’s arithmetic has one more property the exercises drill: revisions are ONE-WAY at a given base. Once the First Revised estimate overwrites the Provisional, the old vintage survives only in archived notes — and series that reference “GDP for FY25” without a vintage are, strictly, ambiguous. The register’s own comparative tables always print the vintage beneath the number; the exam’s honest answer does the same. The discipline is cheap (three words) and the ambiguity it prevents is expensive (every revision changes levels by fractions of a percent — real marks in numeric options).',
    },
    {
      kind: 'para',
      text: 'A closing institutional paragraph on WHY the register’s independence matters, which is the essay depth the UPSC and IES papers ask for. The numbers this chapter quotes feed debt ratios, fiscal targets, monetary decisions and per-capita entitlements — the register is load-bearing infrastructure. Its credibility rests on the machinery’s three points: methodology written down (the committee’s tradition, now the NSO’s manuals), revisions published on a fixed calendar (the vintage ladder), and sources disclosed (the press notes’ technical appendices). Each rebase and each merger is a test of that credibility; the 2015 and 2026 rewrites — with their comparative tables and published rationales — passed it the same way: by telling the user exactly what changed.',
    },
    {
      kind: 'para',
      text: 'The bridges have one more exam-facing corner: the SUBSIDY pair’s asymmetry. Product subsidies (food, petroleum, fertilizer) are BUDGET-LARGE and politically loud — tens of thousands of crore a year — yet they enter the accounts only through the small net wedge, because they net against the much larger product taxes. Production subsidies (Railway, input subsidies) are quieter but touch the producer’s receipt directly. A subsidy REFORM therefore shows up in a specific rung: fertilizer rationalisation moves the product wedge; a railway subsidy change moves the production wedge. The register is fiscal-policy legible — an exam essay that knows which wedge a reform touches reads the budget through the national accounts.',
    },
    {
      kind: 'para',
      text: 'The committee-era methodology also fixed the register’s ATTITUDE to estimates that this chapter’s honesty register echoes. The 1949 reports wrote openly about the informality problem: much of India’s production happens outside every register the state keeps, so the accounts must ESTIMATE it — through household surveys, labour-input methods and commodity-balance approaches. Every rebase re-runs that estimation with better instruments, and every exam question about “the informal sector in the accounts” descends from the committee’s first admission: the register measures what it can see and models what it cannot — and says so.',
    },
    {
      kind: 'para',
      text: 'The quarterly arc earns its final drill paragraph. The register’s quarterly GDP is seasonally shaped — Q3 and Q4 carry the festive and harvest-fiscal weight — so same-quarter-last-year is the only honest comparison, and the press notes print growth exactly that way. The FY25 arc: a soft Q1, a recovery through Q2 and Q3, and a 7.4% Q4 finish against the year’s 6.5% average — the annual number is the arc’s weighted mean, nothing more. Exams that quote “the fastest quarter since…” are reading the arc; the exam-safe answer names the quarter, the vintage and the base — the three-part quote again, now with four periods instead of one.',
    },
    {
      kind: 'para',
      text: 'And the last structural sentence before the summary: the register’s vocabulary is STABLE even as its numbers revise. The words — GVA at basic prices, net product taxes, market prices, base year, vintage — mean exactly what the 2015 revision defined and the 2026 release carried forward. Numbers move; definitions do not. That separation is what makes a five-question reading protocol possible at all: the reader can trust the vocabulary while the data rewrite themselves underneath it — and every honest answer sheet this chapter trains is written in exactly that vocabulary.',
    },
    {
      kind: 'para',
      text: 'The exercises that follow drill the register the way the papers test it: the two bridges on fresh numbers, the ladder’s enumeration, the press-note arithmetic on the official stack, the new-series reading rules, and the full trace — institution to bridge to ruler to vintage — that turns any quoted figure into a documented one. Each solution states its labels; each answer names its base.',
    },
    {
      kind: 'para',
      text: 'One more institutional detail completes the map: the ADVISORY layer above the compiler. The National Statistical Commission guides the system’s standards; expert committees review each rebase’s methodology before adoption — the 2026 rebase’s technical decisions were reviewed by a standing committee on real-sector statistics whose report accompanied the release. The exam answer that names the compiler (NSO), the ministry (MoSPI) and the advisory layer (the Commission and its committees) shows the register’s full governance stack — the three-storey house the 1949 committee imagined and seventy-seven years built.',
    },
    {
      kind: 'para',
      text: 'A final footnote for the curious about the committee’s reports themselves: the National Income Committee’s first report (1951) carried India’s first scientifically-estimated national income figures, and its second (1954) laid the distribution tables — the first attempt to slice Indian income by class and sector. Seventy-plus years later the 2026 release carries the same two instincts: measure the total, then slice it. The register’s history is one long deepening of the committee’s first questionnaire — and the reader who has walked this chapter holds the questionnaire’s current edition.',
    },
    {
      kind: 'para',
      text: 'The reading protocol’s five questions also close the loop with the exercises’ own discipline: every numeric answer in this chapter is written with its three-part label — magnitude, base, vintage — because that is how the register itself prints numbers, and the exam mark lives as much in the label as in the arithmetic.',
    },
    {
      kind: 'para',
      text: 'And with that the register’s house stands open: the committee’s methodology, the two bodies and their 2019 merger, the nine-rung ladder with the 2022-23 ruler on top, the two bridges with their official tax vocabulary, the FY25 stack reconciled to the rupee, the vintage ladder’s revision discipline, and the five-question protocol that reads any press note the NSO will ever publish. The chapter’s instrument is complete — measured, de-priced, located, traced — and the exercises below drill it until the labels fall off the pen.',
    },
    {
      kind: 'exercises',
      title: 'The Indian register \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the three institutions in the register\u2019s lineage, with years, and the 2019 merger.',
              solution: [
                'Sol. One committee, two bodies, one merger.',
                'The National Income Committee (1949, P.C. Mahalanobis chair) fixed the methodology.',
                'The CSO (1951) took the production side; the NSSO (1950) took the household-survey side.',
                'In 2019 both merged into the NSO, under MoSPI.',
              ],
              answer: 'NIC 1949; CSO 1951; NSSO 1950; NSO 2019 (CSO + NSSO, under MoSPI).',
            },
            {
              q: 'Classify each tax or subsidy into its bridge: (a) GST; (b) land revenue; (c) fertilizer subsidy; (d) farmer input subsidy; (e) stamp duty.',
              solution: [
                'Sol. The bridge decides: production taxes/subsidies touch the ACT of producing; product taxes/subsidies touch the UNIT sold.',
                '(a) GST \u2014 product tax. (b) Land revenue \u2014 production tax. (c) Fertilizer subsidy \u2014 product subsidy.',
                '(d) Farmer input subsidy \u2014 production subsidy. (e) Stamp duty \u2014 production tax.',
              ],
              answer: '(a) product; (b) production; (c) product; (d) production; (e) production.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'An economy has GVA at factor cost 260, production taxes 18, production subsidies 6. Compute GVA at basic prices.',
              solution: [
                'Sol. The first bridge: add the production wedge.',
                '$\\text{GVA}_{\\text{BP}} = 260 + (18 - 6) = 260 + 12 = 272$.',
                'The production wedge is the act-of-producing net take \u2014 12 here.',
              ],
              answer: '272.',
            },
            {
              q: 'Continue: the same economy has product taxes 40 and product subsidies 8. Compute GDP at market prices, and net product taxes.',
              solution: [
                'Sol. The second bridge: add the product wedge.',
                '$\\text{GDP}_{\\text{MP}} = 272 + (40 - 8) = 272 + 32 = 304$.',
                'Net product taxes: $40 - 8 = 32$.',
                'The full chain: $260 + 12 + 32 = 304$ \u2014 two wedges, one GDP.',
              ],
              answer: 'GDP 304; net product taxes 32.',
            },
            {
              q: 'List the nine base years of the Indian register in order.',
              solution: [
                'Sol. The ladder, rung by rung.',
                '1948-49, 1960-61, 1970-71, 1980-81, 1993-94, 1999-2000, 2004-05, 2011-12, 2022-23.',
                'The eighth rung (2011-12) was adopted in 2015; the ninth (2022-23) on 27 February 2026.',
              ],
              answer: '1948-49 / 1960-61 / 1970-71 / 1980-81 / 1993-94 / 1999-2000 / 2004-05 / 2011-12 / 2022-23.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'From the FY25 press note: nominal GVA 300.22, nominal GDP 330.68 lakh crore. Compute net product taxes and its share of GDP.',
              solution: [
                'Sol. One subtraction, one division.',
                'Net product taxes: $330.68 - 300.22 = 30.46$ lakh crore.',
                'Share: $30.46 \\div 330.68 = 9.21\\%$ of GDP.',
                'The wedge is where GST, excise and duties net of food and fuel subsidies live in the accounts.',
              ],
              answer: '30.46 lakh crore; 9.21% of GDP.',
            },
            {
              q: 'The FY25 real chain reads GDP 187.97, GNI 185.23, NNI 161.51 lakh crore. Compute NFIA and depreciation.',
              solution: [
                'Sol. Two bridges down the aggregate ladder.',
                'NFIA $= 185.23 - 187.97 = -2.74$ lakh crore \u2014 foreign factors in India out-earn Indian factors abroad.',
                'Depreciation $= 185.23 - 161.51 = 23.72$ lakh crore \u2014 the capital stock\u2019s wearing out.',
                'Both bridges subtract; the ladder narrows monotonically.',
              ],
              answer: 'NFIA \u22122.74 lakh crore; depreciation 23.72 lakh crore.',
            },
            {
              q: 'A press note says construction GVA grew 9.4% and the primary sector 4.4% in the same year. What does the contrast say about the year\u2019s growth SHAPE?',
              solution: [
                'Sol. Sector bars are the growth\u2019s anatomy.',
                'Construction at 9.4% led \u2014 a build-out year: infrastructure and housing driving demand.',
                'The primary sector at 4.4% dragged \u2014 agriculture and mining underperformed the 6.4% average.',
                'The shape matters: same average, very different distributional and employment stories.',
              ],
              answer: 'A construction-led year with an agricultural drag \u2014 the average 6.4% hides both engines.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The 2015 revision moved the headline from GVA at factor cost to GVA at basic prices and adopted MCA-21. Explain BOTH changes\u2019 practical meaning for a data user.',
              solution: [
                'Sol. One vocabulary change, one source change.',
                'The basic-prices move means the headline now nets the PRODUCTION wedge only \u2014 users must add the product wedge themselves to reach market prices; old-series factor-cost comparisons need the bridge conversion.',
                'MCA-21 means the corporate universe is the ministry\u2019s electronic company filings \u2014 broader and timelier than the old survey frame, but exposed to filing-quality issues the revisions absorb.',
                'Together: the 2015 series is a new RULER, not a revision of the old one \u2014 the 6.6%-vs-4.9% growth rewrite for 2013-14 is the visible consequence.',
              ],
              answer: 'Vocabulary: basic prices headline (add the product wedge yourself); source: MCA-21 corporate filings \u2014 a new ruler, hence the growth rewrites.',
            },
            {
              q: 'A question quotes FY25 nominal GDP 330.68 (old base) and FY26 nominal GDP 345.47 (new base). What CANNOT be done directly, and what is the correct move?',
              solution: [
                'Sol. Levels do not cross bases.',
                'Cannot: divide 345.47 by 330.68 for a \u201cgrowth rate\u201d \u2014 the two levels sit on different rulers.',
                'Correct move: use the new series\u2019 own pair \u2014 345.47 against its FY25 reading 318.07 \u2014 giving 8.6% growth within one ruler.',
                'Or convert through the press note\u2019s comparative tables; never mix levels.',
              ],
              answer: 'No direct growth across bases; use 345.47 vs 318.07 (8.6%) within the new ruler.',
            },
            {
              q: 'An exam asks for the \u201ccurrent\u201d real GDP growth of FY 2025-26. Which number, series and vintage do you quote?',
              solution: [
                'Sol. Base, vintage, measure \u2014 the three-part quote.',
                'The number: 7.6% real growth (nominal 8.6%).',
                'The series: the NEW base 2022-23 series \u2014 the current ruler.',
                'The vintage: second advance estimates, from the 27 February 2026 release; the provisional reading followed on 29 May 2026.',
                'Full quote: 7.6% real (SAE, new series, base 2022-23).',
              ],
              answer: '7.6% real \u2014 SAE, new series, base 2022-23.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A data user quotes \u201cGDP grew 9.8% in FY25\u201d, \u201cGVA grew 9.5%\u201d, and \u201cthe deflator rose 3.1%\u201d, and claims the three numbers are inconsistent because 9.5 + 3.1 < 9.8. Write the correction using the register\u2019s own identities.',
              solution: [
                'Sol. Three different aggregates, three consistent statements.',
                'The 9.8% is NOMINAL GDP growth; the 9.5% is nominal GVA growth \u2014 the gap is the NET PRODUCT TAX wedge\u2019s own growth, not an error.',
                'The deflator\u2019s 3.1% decomposes the GDP pair: $1.098 \\div 1.065 - 1 = 3.10\\%$ \u2014 real GDP grew 6.5%.',
                'For the GVA pair: $1.095 \\div 1.064 - 1 = 2.92\\%$ \u2014 the GVA deflator grew 2.92%, slightly below the GDP deflator because the tax wedge rose.',
                'Correction: three aggregates (GDP, GVA, deflator) each carry their own growth; the register\u2019s identities make all three consistent \u2014 nothing is missing.',
              ],
              answer: 'The gap between 9.8% and 9.5% is the tax wedge\u2019s growth; each aggregate decomposes on its own pair \u2014 all consistent.',
            },
            {
              q: 'Reconstruct the GVA-at-basic-prices headline from a factor-cost figure: an economy\u2019s GVA at factor cost is 900 with production taxes 55 and production subsidies 20; product taxes 70 with product subsidies 25. Give both bridges and the GDP at market prices, with net taxes at each bridge.',
              solution: [
                'Sol. Two wedges in sequence.',
                'First bridge: $900 + (55 - 20) = 935$ \u2014 GVA at basic prices; production wedge 35.',
                'Second bridge: $935 + (70 - 25) = 980$ \u2014 GDP at market prices; product wedge 45.',
                'Net taxes total: $35 + 45 = 80$ \u2014 the state\u2019s whole take sits between factor cost and market prices.',
                'Check: $980 - 900 = 80$. \u2713',
                            ],
                            figures: [
                              {
                                caption: 'The two bridges this reconstruction walks: factor cost gains the production wedge to reach basic prices, then the product wedge to reach market prices.',
                                svg: macro1DSol2({ aria: 'Three boxes: GVA at factor cost, GVA at basic prices, GDP at market prices, joined by the two wedge arrows; the official tax and subsidy examples listed below each bridge.' }),
                              },
                            ],
                            answer: 'GVA at basic prices 935 (wedge 35); GDP at market prices 980 (wedge 45); net taxes 80.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The register\u2019s full stack, reconstructed: given real GDP growth 6.5%, population growth 0.7%, the FY25 deflator 175.92, net product taxes 30.46 lakh crore and nominal GDP 330.68 lakh crore \u2014 compute per-capita real growth, the GVA-at-basic-prices total, and state each answer\u2019s base and vintage labels as the reading protocol requires.',
              solution: [
                'Sol. Three computations, five labels \u2014 the register in one question.',
                'Per-capita real growth: $6.5 - 0.7 = 5.8\\%$ (the population-weighted subtraction; the exact division $1.065 \\div 1.007$ gives 5.76%, quote 5.8%).',
                'GVA at basic prices: $330.68 - 30.46 = 300.22$ lakh crore \u2014 the second bridge run backwards.',
                'Labels: every level here is nominal or real on the 2011-12 base, Provisional Estimates vintage, 30 May 2025.',
                'The full traceable quote: real growth 6.5% (PE, base 2011-12); nominal 330.68; GVA 300.22; per-capita real growth 5.8%.',
              ],
              answer: 'Per-capita real growth 5.8%; GVA at basic prices 300.22 lakh crore; all labels PE, base 2011-12, May 2025.',
              figures: [
                {
                  caption: 'The identity-stack arithmetic this set drills: the 30.46 wedge between 300.22 and 330.68.',
                  svg: macro1DSol1({ aria: 'Two panels: product taxes in (excise, GST, duties) minus product subsidies (food, petroleum, fertilizer); the arithmetic 330.68 minus 300.22 equals the 30.46 wedge.' }),
                },
              ],
            },
            {
              q: 'An essay prompt: \u201cTrace one rupee of India\u2019s FY25 GDP from the press note\u2019s table to the arithmetic that produced it.\u201d Write the five-sentence trace naming institutions, bridges, rulers and vintages.',
              solution: [
                'Sol. The chapter\u2019s whole instrument, walked through one rupee.',
                'Institution: the NSO under MoSPI \u2014 heir to the CSO (1951) and the 1949 Mahalanobis methodology \u2014 compiled the estimate.',
                'Bridge: the production side estimated GVA at basic prices (300.22 lakh crore) and stacked the net product tax wedge (30.46) to reach market prices (330.68).',
                'Ruler: real GDP (187.97) sits on the 2011-12 base \u2014 the eighth rung, whose deflator reads 175.92.',
                'Vintage: the figures are the Provisional Estimates of 30 May 2025 \u2014 the ladder\u2019s third reading of FY25, to be revised again.',
                'Register: the 2026 ninth rung (base 2022-23) now re-expresses the same year at 318.07 \u2014 levels re-level, growth travels \u2014 and every quote carries base and vintage.',
              ],
              answer: 'NSO/MoSPI \u2192 GVA-at-basic-prices + product wedge \u2192 2011-12 ruler \u2192 PE vintage \u2192 the 2022-23 rebase \u2014 the trace is the register.',
              figures: [
                {
                  caption: 'The same-year two-ruler bars this essay cites: 330.68 on the old base against 318.07 on the new.',
                  svg: macro1DSol3({ aria: 'Two bars: FY 2024-25 nominal GDP 330.68 on the 2011-12 base and 318.07 on the 2022-23 base, dashed gap between; footnote: the gap is the rebase rewrite, not a shrinking economy.' }),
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
      title: 'The Indian Register \u2014 five questions',
      items: [
    {
      q: 'GVA at basic prices equals GVA at factor cost plus',
      options: [
        'production taxes minus production subsidies',
        'product taxes minus product subsidies',
        'net exports minus net factor income',
        'depreciation minus net indirect taxes',
        'net factor income from abroad',
      ],
      answer: 0,
      explain: 'The FIRST bridge is about the ACT of production: land revenue, stamps and registration, profession tax against Railway and farmer input subsidies. Option (1) is the SECOND bridge (basic to market prices); the rest belong to other ladders entirely.',
    },
    {
      q: 'The new series of India\u2019s national accounts, released on 27 February 2026, uses which base year?',
      options: [
        '2011-12',
        '2019-20',
        '2021-22',
        '2022-23 \u2014 a recent normal year after COVID with robust data availability',
        '2023-24',
      ],
      answer: 3,
      explain: 'The official press note names FY 2022-23 \u2014 recent enough to see the current economy, calm enough (post-COVID normal) to be representative. 2011-12 was the EIGHTH base (2015 vintage); 2021-22 and 2023-24 are the classic decoys never adopted.',
    },
    {
      q: 'From the FY25 press note: nominal GDP 330.68, nominal GVA at basic prices 300.22 (both lakh crore). The 30.46 difference is',
      options: [
        'depreciation of the capital stock',
        'net product taxes \u2014 the product wedge between basic and market prices',
        'net factor income from abroad',
        'the statistical discrepancy between the three lenses',
        'production taxes alone, before subsidies',
      ],
      answer: 1,
      explain: 'The stack: GDP at market prices = GVA at basic prices + net PRODUCT taxes \u2014 the second bridge, the per-unit wedge (GST, excise, duties, net of food/petroleum/fertilizer subsidies). Depreciation (0) lives in the GNI-to-NNI ladder; NFIA (2) in GDP-to-GNI; the discrepancy (3) is the expenditure-side reconciliation row.',
    },
    {
      q: 'India\u2019s National Statistics Office was formed in 2019 by',
      options: [
        'splitting the CSO into two bodies',
        'privatising the NSSO\u2019s survey operations',
        'merging the CSO and the NSSO under MoSPI',
        'transferring the national accounts to the RBI',
        'replacing the National Income Committee',
      ],
      answer: 2,
      explain: 'The 2019 merger united the production side (CSO, 1951) and the survey side (NSSO, 1950) into one NSO under the Ministry of Statistics and Programme Implementation. Options (0), (1) and (3) invert or relocate the lineage; (4) anachronizes \u2014 the committee sat in 1949-54.',
    },
    {
      q: 'Which statement about the base-year ladder is correct?',
      options: [
        'The ladder has seven rungs, ending at 2011-12',
        'Bases are chosen for high-growth years so real growth looks larger',
        'The 2026 rebase changed growth rates across all history',
        'The current base is 2022-23; the 2011-12 base ran from 2015; each rung re-chooses prices, basket and sources',
        'The base year is fixed permanently by the SNA',
      ],
      answer: 4,
      explain: 'Nine rungs from 1948-49 to 2022-23; the eighth ran from 2015; each rebase re-chooses the price structure, the basket and the sources. Option (0) miscounts; (1) invents a motive \u2014 the criterion is a recent NORMAL year, not a boom; (2) is false \u2014 growth rates travel, levels re-level; (4) is backwards \u2014 the SNA requires periodic rebasing.',
    },
      ],
    },
  ],
}
