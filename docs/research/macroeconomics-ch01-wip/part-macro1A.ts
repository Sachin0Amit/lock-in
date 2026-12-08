import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat A palette + font (BOOK_FORMAT vivid table — warm hues only)    */
/* ------------------------------------------------------------------ */
const c1A = {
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
const f1A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1A = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* macro1A SVG helpers (plain text only — no $, minus is U+2212)       */
/* ------------------------------------------------------------------ */
const macro1ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1A(x)}" y="${r1A(y)}" font-family="${f1A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro1ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1A.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1A(x1)}" y1="${r1A(y1)}" x2="${r1A(x2)}" y2="${r1A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro1ADot = (x: number, y: number, color = c1A.ink, r = 3.4): string =>
  `<circle cx="${r1A(x)}" cy="${r1A(y)}" r="${r}" fill="${color}"/>`

const macro1ARing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r1A(x)}" cy="${r1A(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const macro1ARrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1A(x)}" y="${r1A(y)}" width="${r1A(w)}" height="${r1A(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1A(x)}" y="${r1A(y)}" width="${r1A(w)}" height="${r1A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1AHead = (x: number, y: number, size: number, color: string): string =>
  `<polygon points="${r1A(x)},${r1A(y)} ${r1A(x - size)},${r1A(y - size * 0.6)} ${r1A(x - size)},${r1A(y + size * 0.6)}" fill="${color}"/>`

const macro1AArrow = (x1: number, y1: number, x2: number, y2: number, color = c1A.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const parts: string[] = []
  parts.push(macro1ALine(x1, y1, bx, by, color, w, dash))
  const px = -uy, py = ux
  const hx1 = bx + px * 4.5, hy1 = by + py * 4.5
  const hx2 = bx - px * 4.5, hy2 = by - py * 4.5
  parts.push(`<polygon points="${r1A(x2)},${r1A(y2)} ${r1A(hx1)},${r1A(hy1)} ${r1A(hx2)},${r1A(hy2)}" fill="${color}"/>`)
  return parts.join('')
}

const macro1ABar = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1A(x)}" y="${r1A(y)}" width="${r1A(w)}" height="${r1A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* B1 — the two-sector circular flow                                   */
/* ------------------------------------------------------------------ */
const macro1AFig1 = (o: { aria: string }): string => {
  const W = 860, H = 470
  const p: string[] = []
  p.push(macro1ATxt(430, 30, 'the circular flow: two actors, two markets, four money streams', 13.5, c1A.ink, 'middle', '700'))
  /* the two actors */
  p.push(macro1ARrect(60, 90, 220, 110, 14, c1A.panel, c1A.green, 2))
  p.push(macro1ATxt(170, 130, 'HOUSEHOLDS', 14, c1A.ink, 'middle', '700'))
  p.push(macro1ATxt(170, 152, 'own the factors: labour, land,', 11.5, c1A.tealInk, 'middle'))
  p.push(macro1ATxt(170, 168, 'capital, enterprise', 11.5, c1A.tealInk, 'middle'))
  p.push(macro1ATxt(170, 188, 'spend: the buyers of goods', 11.5, c1A.amber, 'middle'))
  p.push(macro1ARrect(580, 90, 220, 110, 14, c1A.panel2, c1A.amber, 2))
  p.push(macro1ATxt(690, 130, 'FIRMS', 14, c1A.ink, 'middle', '700'))
  p.push(macro1ATxt(690, 152, 'hire the factors, produce', 11.5, c1A.tealInk, 'middle'))
  p.push(macro1ATxt(690, 168, 'the final output', 11.5, c1A.tealInk, 'middle'))
  p.push(macro1ATxt(690, 188, 'earn: the sellers of goods', 11.5, c1A.amber, 'middle'))
  /* the two markets */
  p.push(macro1ARect(320, 150, 220, 54, c1A.paper, c1A.tealInk, 2))
  p.push(macro1ATxt(430, 172, 'GOODS MARKET', 12.5, c1A.tealInk, 'middle', '700'))
  p.push(macro1ATxt(430, 192, 'final goods change hands', 11, c1A.teal, 'middle'))
  p.push(macro1ARect(320, 290, 220, 54, c1A.paper, c1A.tealInk, 2))
  p.push(macro1ATxt(430, 312, 'FACTOR MARKET', 12.5, c1A.tealInk, 'middle', '700'))
  p.push(macro1ATxt(430, 332, 'labour, land, capital hired', 11, c1A.teal, 'middle'))
  /* the four money streams */
  p.push(macro1AArrow(190, 200, 400, 290, c1A.orange, 2.6))
  p.push(macro1ATxt(238, 262, 'factor services', 11.5, c1A.orange, 'middle', '700'))
  p.push(macro1AArrow(460, 290, 670, 200, c1A.orange, 2.6))
  p.push(macro1ATxt(620, 262, 'wages, rent, interest, profit', 11.5, c1A.orange, 'middle', '700'))
  p.push(macro1AArrow(670, 90, 460, 190, c1A.green, 2.6))
  p.push(macro1ATxt(614, 122, 'final expenditure (C)', 11.5, c1A.green, 'middle', '700'))
  p.push(macro1AArrow(400, 190, 190, 90, c1A.green, 2.6))
  p.push(macro1ATxt(246, 122, 'goods and services', 11.5, c1A.green, 'middle', '700'))
  /* the identity footnote */
  p.push(macro1ALine(60, 402, 800, 402, c1A.sep, 2))
  p.push(macro1ATxt(430, 428, 'one loop, one total: what households spend, firms earn, and factors produce is the SAME rupee stream', 12.5, c1A.orange, 'middle', '700'))
  p.push(macro1ATxt(430, 450, 'the three lenses of this chapter read this one loop from its three sides', 11.5, c1A.tealInk, 'middle'))
  return macro1ASvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* B2 — the three-firm value-added chain                               */
/* ------------------------------------------------------------------ */
const macro1AFig2 = (o: { aria: string }): string => {
  const W = 880, H = 430
  const p: string[] = []
  p.push(macro1ATxt(440, 30, 'the three-firm chain: value added stage by stage (₹)', 13.5, c1A.ink, 'middle', '700'))
  const xs = [60, 340, 620]
  const names = ['FARM', 'MILL', 'BAKERY']
  const outs = [500, 1100, 1800]
  const ins = [0, 500, 1100]
  const vas = [500, 600, 700]
  for (let i = 0; i < 3; i++) {
    p.push(macro1ARrect(xs[i], 70, 200, 120, 12, i === 2 ? c1A.panel2 : c1A.panel, i === 2 ? c1A.amber : c1A.green, 2))
    p.push(macro1ATxt(xs[i] + 100, 98, names[i], 13, c1A.ink, 'middle', '700'))
    p.push(macro1ATxt(xs[i] + 100, 120, `output ${outs[i]}`, 12, c1A.mid, 'middle', '700'))
    if (ins[i] > 0) p.push(macro1ATxt(xs[i] + 100, 140, `− intermediates ${ins[i]}`, 12, c1A.red, 'middle', '700'))
    p.push(macro1ATxt(xs[i] + 100, 168, `value added ${vas[i]}`, 13, c1A.orange, 'middle', '700'))
    if (i < 2) {
      p.push(macro1AArrow(xs[i] + 200, 130, xs[i + 1], 130, c1A.amber, 2.4))
      p.push(macro1ATxt(xs[i] + 270, 118, `sells for ${outs[i]}`, 11, c1A.amber, 'middle', '700'))
    }
  }
  /* the VA bars */
  const base = 360, scale = 0.14
  p.push(macro1ALine(70, base, 810, base, c1A.ink, 1.8))
  const bw = 140, bx = [110, 380, 650]
  for (let i = 0; i < 3; i++) {
    const h = vas[i] * scale
    p.push(macro1ABar(bx[i], base - h, bw, h, i === 1 ? c1A.teal : i === 2 ? c1A.orange : c1A.green, c1A.amber, 1.8))
    p.push(macro1ATxt(bx[i] + bw / 2, base - h - 10, `${vas[i]}`, 12.5, c1A.ink, 'middle', '700'))
    p.push(macro1ATxt(bx[i] + bw / 2, base + 22, names[i].toLowerCase(), 11.5, c1A.tealInk, 'middle'))
  }
  p.push(macro1ATxt(440, 408, 'sum of value added = 500 + 600 + 700 = 1,800 = the price of the final bread', 12.5, c1A.orange, 'middle', '700'))
  return macro1ASvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* B3 — the official FY25 expenditure shares                           */
/* ------------------------------------------------------------------ */
const macro1AFig3 = (o: { aria: string }): string => {
  const W = 880, H = 480
  const p: string[] = []
  p.push(macro1ATxt(440, 30, 'India FY 2024-25 (PE): the expenditure side, share of real GDP (%)', 13.5, c1A.ink, 'middle', '700'))
  const rows: Array<[string, number, string]> = [
    ['PFCE — private consumption', 56.5, c1A.green],
    ['GFCF — fixed investment', 33.7, c1A.orange],
    ['GFCE — government consumption', 9.1, c1A.teal],
    ['Exports X', 21.6, c1A.mid],
    ['Imports M', -22.5, c1A.red],
    ['Changes in stocks', 1.7, c1A.amber],
    ['Valuables', 1.4, c1A.amber],
    ['Discrepancies', -1.6, c1A.tealInk],
  ]
  const x0 = 250, rowH = 40, base = 100
  const scale = 7.2
  p.push(macro1ALine(x0, base - 10, x0, base + rows.length * rowH + 10, c1A.ink, 1.8))
  rows.forEach((row, i) => {
    const [name, v, col] = row
    const y = base + i * rowH
    const w = v * scale
    if (v >= 0) {
      p.push(macro1ABar(x0, y - 14, w, 26, col, c1A.amber, 1.6))
      p.push(macro1ATxt(x0 + w + 8, y + 5, `${v}%`, 12, c1A.ink, 'start', '700'))
    } else {
      p.push(macro1ABar(x0 + w, y - 14, -w, 26, col, c1A.amber, 1.6))
      p.push(macro1ATxt(x0 + w - 8, y + 5, `${v}%`, 12, c1A.red, 'end', '700'))
    }
    p.push(macro1ATxt(238, y + 5, name, 11.5, c1A.tealInk, 'end'))
  })
  p.push(macro1ATxt(440, 448, 'net exports = 21.6 − 22.5 = −0.9% of GDP: India at this vintage produces less for others than it buys', 12, c1A.orange, 'middle', '700'))
  return macro1ASvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* B4 — the three-lens triangle                                        */
/* ------------------------------------------------------------------ */
const macro1AFig4 = (o: { aria: string }): string => {
  const W = 760, H = 470
  const p: string[] = []
  p.push(macro1ATxt(380, 30, 'one total, three doors: every rupee is seen three ways', 13.5, c1A.ink, 'middle', '700'))
  const cx = 380, cy = 250
  p.push(macro1ARing(cx, cy, 66, c1A.panel, c1A.green, 2.4))
  p.push(macro1ATxt(cx, cy - 6, 'GDP', 20, c1A.ink, 'middle', '700'))
  p.push(macro1ATxt(cx, cy + 22, 'one total', 11.5, c1A.tealInk, 'middle'))
  const verts: Array<[number, number, string, string]> = [
    [cx, 92, 'WHO SPENDS IT', 'the expenditure lens: C + I + G + NX'],
    [cx - 240, cy + 120, 'WHO ADDS VALUE', 'the value-added lens: Σ VA per firm'],
    [cx + 240, cy + 120, 'WHO EARNS IT', 'the income lens: wages + rent + interest + profit'],
  ]
  for (const [vx, vy, big, small] of verts) {
    p.push(macro1ARrect(vx - 118, vy - 26, 236, 62, 12, c1A.paper, c1A.amber, 2))
    p.push(macro1ATxt(vx, vy - 4, big, 12.5, c1A.ink, 'middle', '700'))
    p.push(macro1ATxt(vx, vy + 18, small, 10.5, c1A.tealInk, 'middle'))
  }
  p.push(macro1AArrow(cx - 84, 130, cx - 60, 196, c1A.amber, 2))
  p.push(macro1AArrow(cx + 84, 130, cx + 60, 196, c1A.amber, 2))
  p.push(macro1AArrow(cx + 150, cy + 108, cx + 60, cy + 40, c1A.amber, 2))
  p.push(macro1AArrow(cx - 150, cy + 108, cx - 60, cy + 40, c1A.amber, 2))
  p.push(macro1ATxt(380, 442, 'the doors are the same room: the circular flow\u2019s one rupee stream, read three ways', 12.5, c1A.orange, 'middle', '700'))
  return macro1ASvg(W, H, o.aria, p)
}

/* S1 — output-sum vs VA-sum twin bars (the double-count trap) */
const macro1ASol1 = (o: { aria: string }): string => {
  const W = 780, H = 360
  const p: string[] = []
  p.push(macro1ATxt(390, 30, 'the trap in one picture: outputs 3,400 against value added 1,800', 13.5, c1A.ink, 'middle', '700'))
  const base = 270, scale = 0.075
  p.push(macro1ALine(90, base, 690, base, c1A.ink, 1.8))
  p.push(macro1ABar(160, base - 3400 * scale, 140, 3400 * scale, c1A.red, c1A.amber, 1.8))
  p.push(macro1ATxt(230, base - 3400 * scale - 12, '3,400', 13, c1A.red, 'middle', '700'))
  p.push(macro1ATxt(230, base + 24, 'sum of outputs', 12, c1A.tealInk, 'middle'))
  p.push(macro1ABar(440, base - 1800 * scale, 140, 1800 * scale, c1A.green, c1A.amber, 1.8))
  p.push(macro1ATxt(510, base - 1800 * scale - 12, '1,800', 13, c1A.ink, 'middle', '700'))
  p.push(macro1ATxt(510, base + 24, 'sum of value added', 12, c1A.tealInk, 'middle'))
  p.push(macro1ALine(320, base - 3400 * scale, 430, base - 1800 * scale, c1A.tealInk, 1.8, '6 4'))
  p.push(macro1ATxt(390, 336, 'the 1,600 gap IS the intermediates counted once per downstream stage', 12.5, c1A.orange, 'middle', '700'))
  return macro1ASvg(W, H, o.aria, p)
}

/* S2 — the 9,200 expenditure arithmetic panel */
const macro1ASol2 = (o: { aria: string }): string => {
  const W = 800, H = 360
  const p: string[] = []
  p.push(macro1ATxt(400, 30, 'the small economy’s ledger: Y = C + I + G + NX = 9,200', 13.5, c1A.ink, 'middle', '700'))
  const comps: Array<[string, number, string]> = [
    ['C', 6200, c1A.green], ['I', 1750, c1A.teal], ['G', 1480, c1A.amber], ['NX', -230, c1A.red],
  ]
  const base = 250, scale = 0.032, x0 = 120, rowH = 42
  comps.forEach(([name, v, col], k) => {
    const y = base + k * rowH
    const w = Math.max(v * scale, 24)
    if (v >= 0) {
      p.push(macro1ABar(x0, y - 14, w, 26, col, c1A.amber, 1.6))
      p.push(macro1ATxt(x0 + w + 8, y + 4, String(v), 12, c1A.ink, 'start', '700'))
    } else {
      p.push(macro1ABar(x0 + w, y - 14, -w, 26, col, c1A.amber, 1.6))
      p.push(macro1ATxt(x0 + w - 8, y + 4, String(v), 12, c1A.red, 'end', '700'))
    }
    p.push(macro1ATxt(x0 - 14, y + 4, name, 12.5, c1A.tealInk, 'end', '700'))
  })
  p.push(macro1ALine(x0, base - 20, x0, base + comps.length * rowH + 4, c1A.ink, 1.8))
  p.push(macro1ATxt(400, 334, '6,200 + 1,750 + 1,480 − 230 = 9,200 — one identity, one total', 12.5, c1A.orange, 'middle', '700'))
  return macro1ASvg(W, H, o.aria, p)
}

/* S3 — the income-split bars (900/240/180/480) */
const macro1ASol3 = (o: { aria: string }): string => {
  const W = 780, H = 340
  const p: string[] = []
  p.push(macro1ATxt(390, 30, 'the income door: 900 + 240 + 180 + 480 = 1,800', 13.5, c1A.ink, 'middle', '700'))
  const base = 260, scale = 0.09
  p.push(macro1ALine(80, base, 700, base, c1A.ink, 1.8))
  const bars: Array<[number, number, string, string]> = [
    [130, 900, 'wages', c1A.green], [290, 240, 'rent', c1A.teal], [450, 180, 'interest', c1A.amber], [590, 480, 'profit', c1A.orange],
  ]
  for (const [x, v, name, col] of bars) {
    const h = v * scale
    p.push(macro1ABar(x, base - h, 90, h, col, c1A.amber, 1.8))
    p.push(macro1ATxt(x + 45, base - h - 10, String(v), 12, c1A.ink, 'middle', '700'))
    p.push(macro1ATxt(x + 45, base + 20, name, 11.5, c1A.tealInk, 'middle'))
  }
  p.push(macro1ATxt(390, 314, 'the residual profit line flexes so the income lens totals the value-added lens exactly', 12, c1A.orange, 'middle', '700'))
  return macro1ASvg(W, H, o.aria, p)
}

export const lessonMacro1A: Lesson = {
  id: 'macro-nia-three-lenses',
  number: '1.1',
  title: 'The Three Lenses',
  concepts: [
    'circular flow of income',
    'value added method',
    'expenditure method Y = C + I + G + NX',
    'income method',
    'double counting',
    'leakages and injections',
    'GDP, GNI, NNI chain',
    'final versus intermediate goods',
  ],
  objectives: [
    'State the circular flow for a two-sector economy and identify the four money streams and the two markets',
    'Define value added formally and compute it for any production chain, exposing the double-counting trap arithmetically',
    'Assemble GDP by the expenditure identity Y = C + I + G + NX and read the official Indian expenditure table row by row',
    'Assemble GDP by the income method and explain why the three lenses must agree, deriving the leakages-equal-injections identity',
    'Distinguish GDP, GNI and NNI, and convert the national totals into per-capita magnitudes with their honest limitations',
  ],
  prerequisites: ['fecon-the-circular-flow'],
  sources: ['ncert-12-macro-leec102', 'mospi-pe-fy2024-25', 'ugc-net-econ-syllabus'],
  blocks: [
    { kind: 'heading', text: 'Why one number has three doors' },
    {
      kind: 'para',
      text: 'Macroeconomics begins with a single, deceptively simple bookkeeping question: how large is the economy? The answer — gross domestic product, GDP — is one number for one year. Yet that one number can be reached through three different doors, and the doors must open onto the same room. We may ask who SPENT on the year\u2019s final output (the expenditure lens). We may ask who EARNED income while producing it (the income lens). We may ask who, firm by firm, ADDED value in producing it (the value-added lens). Three questions, three measurement procedures, one answer — and the fact that all three must agree is not a coincidence but an accounting identity, the deepest single fact in national income accounting.',
    },
    {
      kind: 'para',
      text: 'This lesson builds the three doors carefully and then shows they meet. The ground was laid in the foundation course\u2019s circular flow (see the prerequisite chip above), but the foundation sketched the loop; here we measure it. Every rupee in the loop is counted exactly once, and the whole craft of the chapter is to design conventions — final versus intermediate goods, market versus non-market activity — that make the once-only counting actually work. When the conventions work, the three lenses give one GDP. When they are misapplied, we get the double-counting disease, which we will catch in flagrante in section three.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Gross domestic product (GDP)',
      text: 'GDP is said to be the market value of all FINAL goods and services produced within a country\u2019s domestic territory during an accounting year. Thus, $\\text{GDP} \\equiv \\text{market value} \\times \\text{final output}$. Three words carry the definition: market value (the prices do the adding), final (the intermediate layer is excluded), and domestic territory (produced HERE, whoever owns the producer).',
    },
    {
      kind: 'para',
      text: 'Figure 1 draws the loop that the whole chapter measures. Two actors — households and firms — trade in two markets — the goods market and the factor market. Four streams flow: factor services go one way, factor incomes return; final expenditure goes one way, goods and services return. Notice what the picture does NOT show: no banks, no government, no borders. The two-sector economy is a teaching device, and a good one — every complication the rest of this chapter adds (government, the rest of the world, saving) hangs off this skeleton.',
    },
    {
      kind: 'figure',
      caption: 'The circular flow of a two-sector economy. Households supply factor services through the factor market and receive wages, rent, interest and profit; firms use those factors to produce final goods, sold through the goods market against household expenditure. The upper arrows carry real flows, the lower arrows money flows — and the loop\u2019s total is the same however you enter it.',
      svg: macro1AFig1({ aria: 'A circular flow diagram: households and firms trade through a goods market and a factor market; four labelled arrows carry factor services, factor incomes, final expenditure and goods and services; a footnote states that the three lenses read one total.' }),
    },
    {
      kind: 'heading', text: 'The circular flow at depth' },
    {
      kind: 'para',
      text: 'Walk the loop once, slowly. Households own the factors of production — labour, land, capital and enterprise — because it is people who ultimately supply work hours, plots, savings and risk-taking. They sell factor SERVICES to firms through the factor market. Firms pay for what they hire: wages for labour, rent for land, interest for capital, profit for enterprise. Those four payments are the income lens waiting to happen. The firms combine the factors into final goods and sell them through the goods market; households buy them with the very income they just earned. That expenditure is the expenditure lens. And each firm, in producing, adds value to what it bought from other firms — the value-added lens. One loop, three readings.',
    },
    {
      kind: 'para',
      text: 'The real economy leaks and refills. Not all income is spent: households SAVE part of it, taxes take part of it, and some spending flows to imports. Not all expenditure comes from households: firms INVEST, government spends, foreigners buy exports. The saved-taxed-imported trio are called LEAKAGES; the investment-government-exports trio are called INJECTIONS. In equilibrium the leaks and the refills must balance — a fact we derive in section six, not assume. The four arrows of Figure 1 grow extra channels, but the loop\u2019s logic is unchanged.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Leakage (i): saving $S$ — income earned but not spent on this year\u2019s goods.',
        'Leakage (ii): taxes $T$ — income diverted to the government\u2019s ledger before any spending decision.',
        'Leakage (iii): imports $M$ — expenditure that leaks abroad to foreign producers.',
        'Injection (i): investment $I$ — firms\u2019 spending on new capital, refilling the loop.',
        'Injection (ii): government spending $G$ — the state\u2019s refilling of the loop.',
        'Injection (iii): exports $X$ — foreign refilling, spending that enters the domestic loop from outside.',
      ],
    },
    {
      kind: 'para',
      text: 'Keep the real flows and money flows distinct in your head, because exams attack exactly there. The services and the goods flow one way; the money that pays for them flows back. GDP counts the MONEY flows (at market prices), because money makes heterogeneous outputs commensurable — ten tonnes of wheat and one haircut cannot be added as things, but their prices add cleanly. That is the force of the definition\u2019s phrase market value: prices are the common currency in which the economy\u2019s heterogeneous output becomes one number.',
    },
    {
      kind: 'para',
      text: 'Notice who the two actors are BY FUNCTION, not by name. A household is any final consumer plus any factor owner: a family, certainly, but also an individual landlord and a sole proprietor\u2019s evening hours. A firm is any production unit that hires factors and sells output: a steel plant, certainly, but also a freelance tutor operating as a one-person enterprise. The two-sector economy thus already contains almost every real transaction; what it suppresses is only the financial middleman machinery, the state, and the border. That is why the teaching loop is drawn with two boxes and not five.',
    },
    {
      kind: 'para',
      text: 'The loop also explains why GDP is a FLOW, not a stock. GDP measures the value circulating PER YEAR — the rate at which the loop carries value past a fixed point, like a river measured in litres per second, not the water standing in the lake. Wealth (a stock) and income (a flow) are different animals, and confusing them is a classic exam trap: a rich country is not the one with a big lake but the one with a fast river. Every magnitude in this chapter — GDP, GNI, NNI, consumption, investment — is a flow over the accounting year, and the tables that carry them are labelled accordingly.',
    },
    {
      kind: 'para',
      text: 'The loop\u2019s two markets also carry the chapter\u2019s first names for prices. In the goods market the price system tags every final good with the market value the definition needs; in the factor market the price system pays wages, rent and interest — the very incomes the third lens collects. The circular flow is thus also the map of WHERE prices live, and later chapters (the deflator’s index arithmetic, the Keynesian cross’s multiplier) are simply about what happens when one market’s prices move against the other’s.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the loop’s two sides cannot drift apart',
      text: 'Every transaction in the loop has two ends recorded simultaneously: what the buyer pays is exactly what the seller receives. The loop is a double-entry system in the large — one economy, one set of books — so the expenditure side and the income side are the same ledger read from opposite covers. This is the a priori reason the three lenses cannot disagree, whatever the meters report.',
    },
    { kind: 'heading', text: 'Lens one — the value-added method' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Value added',
      text: 'The value added of a firm is said to be the value of its output minus the value of the intermediate goods it consumed in producing that output. Thus, $\\text{VA} \\equiv \\text{output} - \\text{intermediate consumption}$. Intermediate goods are said to be goods bought RESALE or for further processing — they are this year\u2019s output of some other firm.',
    },
    {
      kind: 'para',
      text: 'The disease the lens cures is double counting. If GDP summed every firm\u2019s output, the value of the wheat would count once in the farm\u2019s output, again inside the mill\u2019s flour, again inside the bakery\u2019s bread — three times in one loaf. The cure is surgical: each firm reports only what it ADDED, so the intermediate layer is subtracted at exactly the stage where it re-enters. Figure 2 runs the canonical three-firm chain, our own numbers: a farm sells wheat worth ₹500 (it bought no intermediates, so its value added is the full 500); a mill buys the wheat for 500, mills it into flour, sells the flour for 1,100 — value added 600; a bakery buys the flour for 1,100, bakes bread, sells the bread for 1,800 — value added 700.',
    },
    {
      kind: 'figure',
      caption: 'The three-firm value-added chain. Each panel shows output, the intermediate purchase it nets out, and the value added that survives: 500 + 600 + 700 = 1,800 — exactly the price of the final bread. Summing outputs instead would report 3,400 and count the same grain twice over.',
      svg: macro1AFig2({ aria: 'Three panels — farm, mill, bakery — each showing output minus intermediates equals value added: 500, 600 and 700; below, three bars of those heights sum to 1,800, the bread\u2019s final price.' }),
    },
    {
      kind: 'para',
      text: 'Now catch the disease in flagrante. Sum the OUTPUTS: $500 + 1{,}100 + 1{,}800 = 3{,}400$. Sum the value added: $500 + 600 + 700 = 1{,}800$. The gap is $3{,}400 - 1{,}800 = 1{,}600$ — which is precisely the total of intermediate purchases, $500 + 1{,}100$. The overcount is not noise; it is the intermediates counted at every downstream stage they enter. The value-added method is thus not one method among others but the DEFINITION of what GDP means: the year\u2019s fresh production, with nothing counted twice.',
    },
    {
      kind: 'derivation',
      title: 'The sum of value added equals the value of final output',
      statement: 'Claim: for any production chain ending in final goods, the sum of the stages\u2019 value added equals the value of the final goods sold.',
      steps: [
        { label: 'Setup', explanation: 'Chain the goods through stages $1$ to $n$, stage $i$ buying intermediates worth $m_i$ from stage $i-1$ and selling output $o_i$. The final good is $o_n$.' },
        { label: 'Telescoping sum', explanation: 'Each stage\u2019s value added is $VA_i = o_i - m_i$. But each intermediate purchase is the previous stage\u2019s sale: $m_i = o_{i-1}$. So $\\sum VA_i = o_n - o_0$ where $o_0$ is any initial imported input — zero in the closed chain.' },
        { label: 'Collapse', explanation: 'The sum telescopes: $\\sum_{i=1}^{n} (o_i - o_{i-1}) = o_n - o_0 = o_n$. Every intermediate value cancels against the stage that produced it.' },
      ],
      result: 'Hence $\\sum VA_i = o_n$: the chain\u2019s total value added is the final good\u2019s value, exactly — in our chain, $500 + 600 + 700 = 1{,}800$. For example, this is why GDP may be read either as Σ value added or as final expenditure, and why both readings must give the same number.',
    },
    {
      kind: 'para',
      text: 'Two boundary judgements make the lens work in practice, and both are exam favourites. First, the final-versus-intermediate distinction is a matter of USE, not of the good itself: flour sold to a household for home baking is a FINAL good; the same flour sold to a restaurant is an INTERMEDIATE good. Second, inventories are treated as if the firm sold them to itself: unsold output counts in this year\u2019s GDP as inventory investment, so that production is dated when it happens, not when it sells. Both judgements keep the once-only rule intact across the year\u2019s messy timing.',
    },
    {
      kind: 'para',
      text: 'A caution on the word GROSS, which the chain arithmetic quietly teaches. Value added as defined above is GROSS of depreciation: the bakery\u2019s ₹700 includes the wearing-out of its ovens, which no purchase invoice records. Net value added deducts depreciation and is the stricter measure of fresh value created; official tables publish BOTH, gross first for comparability with revenue data, net first for welfare honesty. The aggregate ladder’s GNI-to-NNI step in section six is exactly this distinction scaled to the whole economy — the same rupee-shaped idea, one letter deeper.',
    },
    {
      kind: 'para',
      text: 'The lens rewards one habit that exercises drill well: naming the stage where each intermediate dies. In any chain question, walk the goods and say, at each arrow, which purchase is being cancelled by which sale — the wheat’s value dies in the mill’s subtraction, the flour’s in the bakery’s. Questions that LOOK like new arithmetic (a fourth stage added, a firm buying from two suppliers, an import entering mid-chain) all resolve by the same walk, and the answer falls out of the telescoping rather than of a formula to memorise.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The second-hand trap',
      text: 'The sale of a USED good adds nothing to this year\u2019s GDP: it was counted when produced. The commission paid to the dealer THIS year is fresh production — a service — and counts. Same for second-hand houses: the house is old output; the agent\u2019s fee and the year\u2019s construction are new. Exams word this as “the sale of an old car” — the answer is the dealer\u2019s margin, never the car\u2019s price.',
    },
    {
      kind: 'para',
      text: 'The chain arithmetic generalises to any shape of production — that is the method\u2019s strength. A long chain, a branching one (one farm, many mills), or a loop that imports an input from abroad all collapse the same way, because the telescoping depends only on each intermediate being SOMEONE\u2019S output this year. Imported intermediates are the one refinement: their value enters domestic value added as a subtraction with no domestic stage to cancel against, so the books add an import row instead — a foretaste of the expenditure lens\u2019s $-M$ term.',
    },
    {
      kind: 'para',
      text: 'The lens also explains what governments actually PUBLISH. India\u2019s official tables report gross value added by economic activity — agriculture, manufacturing, construction, trade, public administration — because the value-added side is where the production censuses live. The next book\u2019s growth headlines (\u201cconstruction grew 9.4%\u201d) are value-added growth rates; the expenditure lens then shows WHO bought that production. The two sides are complementary lenses, not rival estimates.',
    },
    {
      kind: 'example',
      title: 'Value added along a branching chain: one farm, two downstream buyers',
      statement: 'A farm sells wheat worth \u20b9600 to a flour mill (which sells flour for \u20b91,150) and vegetables worth \u20b9400 directly to households. Compute the economy\u2019s GDP by the value-added lens.',
      steps: [
        'Farm: total output $600 + 400 = 1{,}000$; no intermediates; $VA = 1{,}000$.',
        'Mill: buys wheat 600, sells flour 1,150, so $VA = 1{,}150 - 600 = 550$.',
        'Household purchases of vegetables are final sales by the farm already counted in its output — no new stage.',
        'Hence GDP $= 1{,}000 + 550 = 1{,}550$, which also equals the final expenditures: flour $1{,}150$ + vegetables $400$.',
      ],
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The value-added lens is the definition, not a convenience',
      text: 'GDP IS the sum of value added — the expenditure and income lenses are two other WINDOWS on that sum, guaranteed to agree because of who pays whom. Any exam question that asks which of the following is the definition of GDP turns on exactly this ranking: \u03a3 value added defines; the other two lenses measure.',
    },
    { kind: 'heading', text: 'Lens two — the expenditure method' },
    {
      kind: 'para',
      text: 'Turn to the demand side. Every rupee of final output is bought by someone, and the buyers fall into four clean camps: households (consumption), firms (investment), government, and the rest of the world (net exports). The expenditure lens simply adds the four camps\u2019 purchases of FINAL output.',
    },
    {
      kind: 'equation',
      latex: 'Y \\equiv C + I + G + (X - M)',
      tag: 1,
      note: 'where $C$ is private final consumption, $I$ gross investment, $G$ government final consumption, $X$ exports and $M$ imports; net exports $NX = X - M$ may be negative.',
    },
    {
      kind: 'para',
      text: 'Work our own small economy: $C = 6{,}200$, $I = 1{,}750$, $G = 1{,}480$, exports $X = 940$, imports $M = 1{,}170$. Net exports are $940 - 1{,}170 = -230$ — this economy buys more from abroad than it sells. Then $Y = 6{,}200 + 1{,}750 + 1{,}480 - 230 = 9{,}200$. Two reading rules. First, IMPORTS are subtracted because $C$, $I$ and $G$ as measured include imported goods; subtracting $M$ removes the layer that was NOT domestic production. Second, INVESTMENT here means physical capital formation — machines, buildings, inventories — not financial purchases: buying shares transfers ownership, it builds nothing.',
    },
    {
      kind: 'para',
      text: 'India\u2019s official press notes publish exactly this table, and reading it is a skill every exam tests. The May 2025 Provisional Estimates give the REAL (constant-price) expenditure side for FY 2024-25 in ₹ crore: private consumption PFCE $1{,}06{,}19{,}579$; government consumption GFCE $17{,}07{,}730$; fixed capital formation GFCF $63{,}33{,}084$; changes in stocks $3{,}19{,}228$; valuables $2{,}70{,}758$; exports $40{,}68{,}098$; imports $42{,}29{,}390$; and statistical discrepancies $-2{,}92{,}131$. The official identity has seven spending rows, not four — India\u2019s tables split investment into fixed capital, stock changes and valuables, and admit a discrepancy row because the three lenses are measured, not assumed:',
    },
    {
      kind: 'equation',
      latex: '\\text{GDP} = \\text{PFCE} + \\text{GFCE} + \\text{GFCF} + \\text{CIS} + \\text{Valuables} + \\text{Exports} - \\text{Imports} + \\text{Discrepancies}',
      tag: 2,
      note: 'the official expenditure-approach line of the MoSPI press note; check it: the seven rows sum to $1{,}87{,}96{,}955$ crore of real GDP up to one crore of rounding.',
    },
    {
      kind: 'figure',
      caption: 'The official FY 2024-25 expenditure shares of real GDP (PE, base 2011-12). Private consumption 56.5%, fixed investment 33.7%, government 9.1%; exports 21.6% against imports 22.5% give net exports of −0.9%. The bars are drawn to scale against the share axis; the two negative rows are the subtraction the identity performs.',
      svg: macro1AFig3({ aria: 'A horizontal bar panel of India FY 2024-25 expenditure shares: private consumption 56.5 percent, fixed investment 33.7, government 9.1, exports 21.6, imports minus 22.5, stock changes 1.7, valuables 1.4, discrepancies minus 1.6; footnote: net exports minus 0.9 percent of GDP.' }),
    },
    {
      kind: 'para',
      text: 'Read the shares as the economy\u2019s character. Consumption at $56.5\\%$ dominates; investment at $33.7\\%$ is high by world standards, the sign of a build-out economy; government at $9.1\\%$ is the state\u2019s direct footprint (its transfers move THROUGH households instead). Net exports of $-0.9\\%$ say the country produces slightly less than it absorbs at this vintage, financed by the capital account — one number, no drama, exactly what the identity is for. When a paper quotes “consumption-driven growth”, THIS is the table it is quoting.',
    },
    {
      kind: 'table',
      caption: 'The official real expenditure table, FY 2024-25 PE (base 2011-12), ₹ crore — the seven spending rows and the reconciliation to GDP.',
      head: ['Row', 'Component', '₹ crore (real)', 'Share of GDP (%)'],
      rows: [
        ['1', 'PFCE — private final consumption', '1,06,19,579', '56.5'],
        ['2', 'GFCE — government final consumption', '17,07,730', '9.1'],
        ['3', 'GFCF — gross fixed capital formation', '63,33,084', '33.7'],
        ['4', 'Changes in stocks (CIS)', '3,19,228', '1.7'],
        ['5', 'Valuables', '2,70,758', '1.4'],
        ['6', 'Exports', '40,68,098', '21.6'],
        ['7', 'Imports', '42,29,390', '22.5'],
        ['8', 'Discrepancies', '−2,92,131', '−1.6'],
        ['', 'GDP (real, PE)', '1,87,96,955', '100.0'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'PFCE', def: 'private final consumption expenditure — households\u2019 (and non-profits’) purchases of final goods and services; the largest row, 56.5% of India’s real GDP at the FY25 vintage.' },
        { term: 'GFCE', def: 'government final consumption expenditure — the state’s own purchases of goods and services (salaries, operations); transfers to households are NOT here.' },
        { term: 'GFCF', def: 'gross fixed capital formation — firms’ and government’s purchases of new machines and structures; the build-out row.' },
        { term: 'CIS', def: 'changes in stocks — inventories added or run down during the year; production dated when it happens.' },
        { term: 'valuables', def: 'purchases of stores of value — gold, jewellery, artworks — treated as investment because they are produced goods not consumed.' },
        { term: 'statistical discrepancy', def: 'the reconciling row between the measured expenditure total and the measured production total; published, not hidden.' },
      ],
    },
    {
      kind: 'para',
      text: 'Practice reading the table the way an examiner builds a question from it. The LEVEL of any row converts to a share by dividing by the GDP row ($1{,}06{,}19{,}579 \\div 1{,}87{,}96{,}955 = 56.5\\%$). The GROWTH rates are year-on-year percentages at constant prices: PFCE grew $7.2\\%$ (from $5.6\\%$ the year before) and GFCF grew $7.1\\%$ — the two sentences every budget-day summary quotes. And the discrepancy row deserves a sentence of respect: it is the honest confession that the expenditure METER fell short of the production meter by $1.6\\%$ of GDP at this vintage, which the books absorb rather than hide.',
    },
    {
      kind: 'para',
      text: 'The seven-row shape also disciplines the vocabulary. When economists say INVESTMENT in the GDP identity they mean rows 3, 4 and 5 TOGETHER — fixed capital, stock-building and valuables — because all three are purchases of produced goods rather than consumption. When they say CONSUMPTION they mean rows 1 and 2 separately, because private and government consumption enter different economic questions. Precise row vocabulary is the difference between an answer and a waffle in every CUET and UGC-NET numeric.',
    },
    {
      kind: 'example',
      title: 'Shares to levels: converting the official table into rupees',
      statement: 'From the FY 2024-25 table, real GDP is ₹187.97 lakh crore. Convert the three headline shares — PFCE 56.5%, GFCF 33.7%, GFCE 9.1% — into lakh crore, and reconcile each with the table’s own crore-level rows.',
      steps: [
        'PFCE: $0.565 \\times 187.97 = 106.20$ lakh crore; the table prints $1{,}06{,}19{,}579$ crore $= 106.20$ lakh crore. Reconciled.',
        'GFCF: $0.337 \\times 187.97 = 63.35$ lakh crore; the table prints $63{,}33{,}084$ crore $= 63.33$ lakh crore — a 0.02 gap from the share’s own rounding.',
        'GFCE: $0.091 \\times 187.97 = 17.11$ lakh crore; the table prints $17{,}07{,}730$ crore $= 17.08$ lakh crore — again rounding.',
        'Moral: the identity holds exactly in the crore-level rows; the percentage shares are service columns, exact only to their printed precision.',
      ],
    },
    { kind: 'heading', text: 'Lens three — the income method' },
    {
      kind: 'para',
      text: 'The third door asks who got paid. Every rupee of value a firm adds is distributed to the factors that created it — nothing appears from nowhere in double-entry bookkeeping. The factor payments have classical names: WAGES (and salaries) to labour, RENT to land, INTEREST to capital, PROFIT to enterprise. The income method sums them.',
    },
    {
      kind: 'para',
      text: 'Two categories need careful handling at the income door. TRANSFERS \u2014 pensions, scholarships, unemployment benefits, gifts \u2014 are excluded entirely, because they are a redistribution of existing income, not payment for fresh production; counting them would inflate GDP without anything being produced. SECOND-HAND margins and imputed rents are the mirror case: a dealer\u2019s commission is fresh service income and counts, while an owner-occupied house earns its owner an imputed rent that official practice DOES count, to keep housing treated symmetrically across owners and renters. The exam form is always the same: is this rupee payment for fresh production, or a reshuffling of an already-counted one?',
    },
    {
      kind: 'para',
      text: 'The income door also clarifies WHO is being counted when the aggregate is built. Factor income is measured BEFORE direct taxes: the wage the payroll ledger records is the pre-tax wage, because the tax is a transfer to the state, not a change in what labour earned. It is also measured EXCLUDING capital gains: a rise in the price of a share you own is a revaluation of an existing asset, not payment for this year\u2019s production. The exam phrasing is always the same boundary question \u2014 was a factor service rendered this year? \u2014 and the disciplined answer sorts wages, rent, interest and profit in from transfers, windfalls and revaluations out.',
    },
    {
      kind: 'para',
      text: 'In India the income method has a practical face worth naming: MIXED INCOME of the self-employed. A farmer who owns land, supplies labour, and bears risk earns a bundle that no single factor category captures cleanly, and India\u2019s workforce is heavy with exactly such earners. Official practice bundles their returns as a separate income category rather than pretending to split them \u2014 an honest concession to how small enterprises actually work, and a favourite essay-line in state PCS papers.',
    },
    {
      kind: 'para',
      text: 'One more bookkeeping honesty at the income door: the four categories are paid out of VALUE ADDED, not out of revenue. A shop with sales of \u20b910 lakh, purchases of \u20b96 lakh and wages of \u20b92 lakh has value added \u20b94 lakh, of which \u20b92 lakh goes to wages and \u20b92 lakh remains for rent, interest and profit. A question that hands you revenue and asks for profit is really testing whether you net the intermediates first \u2014 the income door and the value-added door are the same arithmetic seen from the payslip and the sales ledger.',
    },
    {
      kind: 'example',
      title: 'The income lens on a one-proprietor economy',
      statement: 'A freelancer earns \u20b99,00,000 this year, of which \u20b92,40,000 is interest on business capital and \u20b91,80,000 is rent for workshop space she owns. Decompose her income the way the national accounts would.',
      steps: [
        'Rent: $1{,}80{,}000$ \u2014 payment to the property factor she owns.',
        'Interest: $2{,}40{,}000$ \u2014 payment to the capital she has tied up.',
        'The remainder $9{,}00{,}000 - 2{,}40{,}000 - 1{,}80{,}000 = 4{,}80{,}000$ is the labour-plus-enterprise bundle.',
        'A hired-out freelancer would split the bundle into wages plus profit; a self-employed one books it as MIXED INCOME \u2014 same total, honest label.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the residual method guarantees agreement',
      text: 'Profit is defined as the RESIDUAL of value added after the other factors are paid. Whatever the expenditure side buys, whatever intermediates are netted, the profit line flexes to make the income lens total exactly the value-added lens. The agreement of the three doors is not an empirical hope \u2014 it is an accounting construction with profit as the plug.',
    },
    {
      kind: 'para',
      text: 'Take our three-firm economy again and suppose its ₹1,800 of value added is distributed as: wages ₹900, rent ₹240, interest ₹180, profit ₹480. Then $900 + 240 + 180 + 480 = 1{,}800$ — the same 1,800 the value-added lens produced. In official practice the sum is built from company accounts, the composition-of-income censuses and household income surveys, then reconciled; the practical lens also nets out items that are transfers, not factor income (corporate dividends are a USE of profit, not a fresh income source), and adds mixed income of the self-employed — the blurred wage-plus-profit of a shopkeeper or farmer, a large and honest category in an economy of small enterprises.',
    },
    {
      kind: 'para',
      text: 'Two categories need careful handling at the income door. TRANSFERS — pensions, scholarships, unemployment benefits, gifts — are excluded entirely, because they are a redistribution of existing income, not payment for fresh production; counting them would inflate GDP without anything being produced. SECOND-HAND margins and imputed rents are the mirror case: a dealer’s commission is fresh service income and counts, while an owner-occupied house earns its owner an imputed rent that official practice DOES count, to keep housing treated symmetrically across owners and renters. The exam form is always the same: is this rupee payment for fresh production, or a reshuffling of an already-counted one?',
    },
    {
      kind: 'para',
      text: 'The income door also clarifies WHO is being counted when the aggregate is built. Factor income is measured BEFORE direct taxes: the wage the payroll ledger records is the pre-tax wage, because the tax is a transfer to the state, not a change in what labour earned. It is also measured EXCLUDING capital gains: a rise in the price of a share you own is a revaluation of an existing asset, not payment for this year\u2019s production. The exam phrasing is always the same boundary question — was a factor service rendered this year? — and the disciplined answer sorts wages, rent, interest and profit in from transfers, windfalls and revaluations out.',
    },
    {
      kind: 'para',
      text: 'One more bookkeeping honesty at the income door: the four categories are paid out of VALUE ADDED, not out of revenue. A shop with sales of ₹10 lakh, purchases of ₹6 lakh and wages of ₹2 lakh has value added ₹4 lakh, of which ₹2 lakh goes to wages and ₹2 lakh remains for rent, interest and profit. A question that hands you revenue and asks for profit is really testing whether you net the intermediates first — the income door and the value-added door are the same arithmetic seen from the payslip and the sales ledger.',
    },
    {
      kind: 'example',
      title: 'The income lens on a one-proprietor economy',
      statement: 'A freelancer earns ₹9,00,000 this year, of which ₹2,40,000 is interest on business capital and ₹1,80,000 is rent for workshop space she owns. Decompose her income the way the national accounts would.',
      steps: [
        'Rent: $1{,}80{,}000$ — payment to the property factor she owns.',
        'Interest: $2{,}40{,}000$ — payment to the capital she has tied up.',
        'The remainder $9{,}00{,}000 - 2{,}40{,}000 - 1{,}80{,}000 = 4{,}80{,}000$ is the labour-plus-enterprise bundle.',
        'A hired-out freelancer would split the bundle into wages plus profit; a self-employed one books it as MIXED INCOME — same total, honest label.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the residual method guarantees agreement',
      text: 'Profit is defined as the RESIDUAL of value added after the other factors are paid. Whatever the expenditure side buys, whatever intermediates are netted, the profit line flexes to make the income lens total exactly the value-added lens. The agreement of the three doors is not an empirical hope — it is an accounting construction with profit as the plug.',
    },
    {
      kind: 'figure',
      caption: 'The same 1,800 seen from the third door: the income split wages 900, rent 240, interest 180, profit 480. Three doors, one room — expenditure buys what value added creates, and value added pays the incomes that finance expenditure.',
      svg: macro1ASvg(760, 300, 'Income split bars: wages 900, rent 240, interest 180, profit 480, summing to 1,800, equal to the chapter\u2019s value-added total.', [
        macro1ATxt(380, 30, 'the income split of the same 1,800 (₹)', 13.5, c1A.ink, 'middle', '700'),
        macro1ALine(90, 240, 690, 240, c1A.ink, 1.8),
        macro1ABar(130, 240 - 180, 110, 180, c1A.green, c1A.amber),
        macro1ATxt(185, 240 - 192, '900', 12.5, c1A.ink, 'middle', '700'),
        macro1ATxt(185, 266, 'wages', 12, c1A.tealInk, 'middle'),
        macro1ABar(300, 240 - 48, 110, 48, c1A.teal, c1A.amber),
        macro1ATxt(355, 240 - 60, '240', 12.5, c1A.ink, 'middle', '700'),
        macro1ATxt(355, 266, 'rent', 12, c1A.tealInk, 'middle'),
        macro1ABar(470, 240 - 36, 110, 36, c1A.amber, c1A.amber),
        macro1ATxt(525, 240 - 48, '180', 12.5, c1A.ink, 'middle', '700'),
        macro1ATxt(525, 266, 'interest', 12, c1A.tealInk, 'middle'),
        macro1ABar(640, 240 - 96, 90, 96, c1A.orange, c1A.amber),
        macro1ATxt(685, 240 - 108, '480', 12.5, c1A.ink, 'middle', '700'),
        macro1ATxt(685, 266, 'profit', 12, c1A.tealInk, 'middle'),
        macro1ATxt(380, 292, '900 + 240 + 180 + 480 = 1,800 = the value added the firms distributed', 12.5, c1A.orange, 'middle', '700'),
      ]),
    },
    {
      kind: 'heading', text: 'The three-door theorem and its uses' },
    {
      kind: 'para',
      text: 'The three lenses are not three estimates of the same number by luck; they are the same number by construction, and the reason is the loop itself. A firm\u2019s value added is paid out as factor incomes (so the income lens collects the value-added lens, firm by firm). And the expenditure of buyers is exactly what finances the value added (so the expenditure lens funds it). Figure 4 draws the meeting: three doors, one room. In practice the three MEASURED totals differ by small statistical discrepancies — the official table above books one openly — because measurement, unlike definition, is imperfect.',
    },
    {
      kind: 'figure',
      caption: 'The three-lens triangle. Each vertex is a measurement door — who spends (C + I + G + NX), who adds value (Σ VA), who earns (wages + rent + interest + profit) — and every arrow lands on the same centre. The official tables enter through all three and publish the small discrepancy between them honestly.',
      svg: macro1AFig4({ aria: 'A triangle diagram: three boxes labelled who spends it, who adds value, who earns it, all with arrows converging on a centre circle labelled GDP, one total; footnote: the doors are the same room.' }),
    },
    {
      kind: 'derivation',
      title: 'Leakages equal injections in the open loop',
      statement: 'Claim: in equilibrium, saving plus taxes plus imports equals investment plus government spending plus exports.',
      steps: [
        { label: 'Start from the expenditure identity', explanation: '$Y = C + I + G + X - M$, equation (1).' },
        { label: 'Follow one rupee of income', explanation: 'Income $Y$ is either consumed, saved or taxed: $Y = C + S + T$. (Income spent on imports is consumption of foreign goods, so the import leak sits on the SPENDING side of the ledger, not here.)' },
        { label: 'Equate the two readings', explanation: '$C + S + T = C + I + G + X - M$. Cancel $C$ from both sides: every rupee the household did not consume ($S + T$) must re-enter as somebody\u2019s spending.' },
        { label: 'Rearrange', explanation: 'Move the import leak across: $S + T + M = I + G + X$.' },
      ],
      result: 'Hence $S + T + M = I + G + X$: the three leaks must be refilled by the three injections. For example, an economy that saves more than it invests must run the difference through a government deficit, a trade surplus, or both — the identity gives no fourth option, which is why exams love it.',
    },
    {
      kind: 'para',
      text: 'From the national totals to the PERSONAL ones: the aggregate chain runs GDP → GNI → NNI. Gross national income adds what domestic factors earn ABROAD (and subtracts what foreign factors earn here) — net factor income from abroad, $NFIA$ — so $\\text{GNI} = \\text{GDP} + NFIA$. Net national income then deducts DEPRECIATION $D$, the wearing out of the capital stock: $\\text{NNI} = \\text{GNI} - D$. The official real chain for FY 2024-25 reads GDP $187.97$ lakh crore → GNI $185.23$ → NNI $161.51$; the negative $NFIA$ (foreign factors in India out-earn Indian factors abroad) and the heavy depreciation of a fast-building economy are both visible in the steps down.',
    },
    {
      kind: 'para',
      text: 'Divide by persons to get per-capita magnitudes — and read them with the honesty section 1.3 will force. With population $1{,}408$ million, real per-capita GDP is $₹1{,}33{,}501$ and per-capita NNI is $₹1{,}14{,}710$ for FY 2024-25. The per-capita number is a MEAN over the whole population: it says nothing about the spread (that is seat C\u2019s territory), nothing about prices (that is seat B\u2019s), and nothing about who produced what. What it does say — and says well — is the quantity of production available per head, the first rung of every comparative ladder in the exam papers.',
    },
    {
      kind: 'para',
      text: 'The official table makes the per-capita ladder concrete enough to memorise. Population: 1,408 million at the FY25 vintage. Per-capita real GDP: ₹1,33,501, growing 5.5% on the year. Per-capita real NNI: ₹1,14,710, growing 5.4%. Even per-capita PFCE is published — ₹75,423, growing 6.2% — so that consumption can be judged per head rather than in aggregate. Four published per-capita series, one population denominator, and every comparative question in the exam papers routes through exactly one of them.',
    },
    {
      kind: 'para',
      text: 'Per-capita arithmetic also disciplines growth comparisons. If real GDP grows $6.5\\%$ and population grows $0.7\\%$, per-capita real GDP grows approximately $6.5 - 0.7 = 5.8\\%$ — the published growth columns for nominal per-capita GDP (8.2%) against nominal GDP (9.2%) at the FY24 vintage are exactly this subtraction wearing published clothes. Whenever an exam asks whether growth was fast enough for living standards, the question is per-capita growth, not aggregate growth, and the two differ by the population rate.',
    },
    {
      kind: 'para',
      text: 'One further honest label before the summary: the national aggregates sit on the DOMESTIC/NATIONAL divide. GDP is domestic (produced here); GNI is national (earned by residents); the difference is NFIA, which for India is persistently negative at this vintage — foreign capital working in India out-earns Indian capital working abroad. The official chain, real FY 2024-25: GDP $187.97$ lakh crore, GNI $185.23$, NNI $161.51$, with the depreciation step the largest single move because a fast-building economy wears out capital fast. Which of the four a question wants is always stated — but only the solver who keeps the ladder straight notices when a paper quietly swaps one for another.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the identity questions',
      text: 'UGC NET Economics unit 2 opens its national-income line with the three methods and the identities between them — the past papers\u2019 favourite forms: compute value added along a chain and expose double counting; fill one missing component in $Y = C + I + G + NX$; state $S + T + M = I + G + X$ and its three-economy implications. CUET-UG Economics asks the same identity family in one-liners; state PCS papers ask it in the Indian-table form (PFCE/GFCF shares). NCERT\u2019s chapter 2, sections 2.1–2.2, is the verbatim school ground for all of them.',
    },
    {
      kind: 'para',
      text: 'Summary of the door rules, roman-wise: (i) GDP counts FINAL goods at MARKET value in DOMESTIC territory — three words, three exam traps. (ii) The value-added lens nets intermediates at each stage; the sum of value added telescopes to final output exactly. (iii) The expenditure lens adds the four (officially, seven) camps of buyers and subtracts imports once. (iv) The income lens collects factor payments; transfers are not factor income. (v) The three totals agree by construction, differ in measurement by a published discrepancy. (vi) The leak-inject identity $S + T + M = I + G + X$ is the circular flow\u2019s equilibrium clause. With the three doors built, the next lesson asks the question this one dodged: measured in WHICH year\u2019s rupees — the deflator\u2019s arithmetic.',
    },
    {
      kind: 'exercises',
      title: 'The three lenses \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A tailor buys cloth for ₹800 and sells a suit for ₹2,000. What is the tailor\u2019s value added?',
              solution: [
                'Take the value-added definition: $VA = \\text{output} - \\text{intermediates}$.',
                'Substitute: output $= 2{,}000$, intermediates (the cloth) $= 800$.',
                'Compute: $2{,}000 - 800 = 1{,}200$.',
                'Check the boundary: the cloth is this year\u2019s intermediate — it must be netted, never counted.',
                'The units check: rupees in, rupees out — the definition leaves no room for a unit slip.',
              ],
              answer: '₹1,200',
            },
            {
              q: 'Name the two markets and the four money streams of the two-sector circular flow.',
              solution: [
                'Markets: the goods market (final output changes hands) and the factor market (labour, land, capital, enterprise are hired).',
                'Streams: factor services, factor incomes, final expenditure, goods and services.',
                'Only two are MONEY streams: factor incomes and final expenditure — the other two are real flows.',
                'Re-read the figure before answering: only the money streams are the GDP-relevant flows; the real streams carry the goods and services.',
                'The two markets are where GDP-meeting prices are formed — say so, it is the point of the diagram.',
              ],
              answer: 'Goods and factor markets; streams — factor services, factor incomes, final expenditure, goods and services.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A chain runs farmer → trader → retailer. The farmer sells for ₹400, the trader for ₹700, the retailer for ₹1,000. Compute each value added and the chain\u2019s total.',
              solution: [
                'Farmer: no intermediates, so $VA_1 = 400$.',
                'Trader: buys at 400, sells at 700, so $VA_2 = 700 - 400 = 300$.',
                'Retailer: buys at 700, sells at 1,000, so $VA_3 = 1{,}000 - 700 = 300$.',
                'Sum: $400 + 300 + 300 = 1{,}000$ — the final sale value.',
                'Cross-check by the telescoping route: the final sale value already contains every stage’s contribution.',
                'Every intermediate is also someone’s final sale — the telescoping is why the two totals agree.',
              ],
              answer: '₹400, ₹300, ₹300; total ₹1,000 = the final output value.',
            },
            {
              q: 'In an economy $C = 5{,}000$, $I = 1{,}200$, $G = 900$, $X = 300$, $M = 450$. Compute GDP by the expenditure identity and net exports.',
              solution: [
                'Net exports: $NX = X - M = 300 - 450 = -150$.',
                'Apply equation (1): $Y = C + I + G + NX$.',
                'Compute: $5{,}000 + 1{,}200 + 900 - 150 = 6{,}950$.',
                'Sanity-check the sign of NX first — a negative NX must REDUCE the total, not inflate it.',
                'Check the identity shape: Y collects the four camps, and NX can be negative without any row vanishing.',
                            ],
                            figures: [
                              {
                                caption: 'The expenditure ledger for this exercise’s shape: four bars, one identity — the same arithmetic at the lesson’s own 9,200 instance.',
                                svg: macro1ASol2({ aria: 'Four bars: C 6,200, I 1,750, G 1,480 and NX minus 230 stacking to GDP 9,200; footnote: one identity, one total.' }),
                              },
                            ],
                            answer: 'NX = −150; GDP = 6,950.',
            },
            {
              q: 'Classify each as final or intermediate for THIS year\u2019s GDP: (i) wheat sold to a flour mill; (ii) wheat sold to a household; (iii) a taxi ride; (iv) shares of a company bought on the exchange.',
              solution: [
                '(i) The mill will process the wheat for resale — intermediate.',
                '(ii) The household consumes the wheat directly — final.',
                '(iii) A service consumed as delivered — final.',
                '(iv) A financial transfer of ownership, no production — neither; it is not a good or service at all.',
                'The test is the USE this year: resale or processing means intermediate; consumption as delivered means final; ownership swaps are excluded.',
                'One good, two uses — classification follows the buyer, never the object.',
              ],
              answer: '(i) intermediate; (ii) final; (iii) final; (iv) excluded entirely (financial transaction).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A firm produces output worth ₹12,000, of which it sells ₹10,500 and adds ₹1,500 to inventories. It consumed intermediates worth ₹6,000. Compute its value added and explain the inventory treatment.',
              solution: [
                'Production this year is what was PRODUCED, not sold: output $= 10{,}500 + 1{,}500 = 12{,}000$.',
                'Value added: $12{,}000 - 6{,}000 = 6{,}000$.',
                'The unsold ₹1,500 counts as inventory INVESTMENT — the firm is treated as buying its own output.',
                'This dates the production to the year it happened, keeping the once-only rule across years.',
                'The produced-versus-sold distinction is the whole question: inventory change is production dated now.',
                'Inventory investment is the bookkeeping bridge between production and sale dates — name it.',
              ],
              answer: 'Value added ₹6,000, of which ₹1,500 sits as inventory investment.',
            },
            {
              q: 'The official FY 2024-25 table: PFCE share 56.5%, GFCF 33.7%, GFCE 9.1% of real GDP of ₹187.97 lakh crore. Compute the three levels in lakh crore (two decimals).',
              solution: [
                'PFCE: $0.565 \\times 187.97 = 106.20$ lakh crore (the table\u2019s $1{,}06{,}19{,}579$ crore rounds to this).',
                'GFCF: $0.337 \\times 187.97 = 63.35$ lakh crore (table: $63{,}33{,}084$ crore).',
                'GFCE: $0.091 \\times 187.97 = 17.11$ lakh crore (table: $17{,}07{,}730$ crore).',
                'The tiny gaps are the shares\u2019 own rounding — the identity holds exactly only in the full seven-row form.',
                'Work in lakh crore throughout and reconcile against the printed crore rows — the two must agree to rounding.',
                'The share columns are service arithmetic; the crore rows are the identity — quote the exact ones.',
              ],
              answer: 'PFCE ≈ 106.20, GFCF ≈ 63.35, GFCE ≈ 17.11 (all ₹ lakh crore).',
            },
            {
              q: 'A chain has FOUR stages: outputs 300, 750, 1,300, 1,900. Verify by two routes that the chain\u2019s value added totals 1,900.',
              solution: [
                'Route one, stage by stage: $VA_1 = 300$; $VA_2 = 750 - 300 = 450$; $VA_3 = 1{,}300 - 750 = 550$; $VA_4 = 1{,}900 - 1{,}300 = 600$.',
                'Sum: $300 + 450 + 550 + 600 = 1{,}900$. ✓',
                'Route two, telescoping: $\\sum VA = o_4 - o_0 = 1{,}900 - 0 = 1{,}900$. ✓',
                'Both routes agree because the intermediates cancel pairwise — the derivation of section three at work.',
                'Two routes are the proof: stage-by-stage and telescoping must give the same 1,900.',
                'The telescoping identity makes the answer deducible without summing — the elegant route.',
                            ],
                            figures: [
                              {
                                caption: 'The trap the telescoping defuses: the output-sum bar 3,400 against the value-added bar 1,800 — the dashed gap is the intermediates.',
                                svg: macro1ASol1({ aria: 'Two bars: the sum of outputs 3,400 against the sum of value added 1,800, a dashed gap between the tops; footnote: the 1,600 gap is the intermediates counted once per downstream stage.' }),
                              },
                            ],
                            answer: '300 + 450 + 550 + 600 = 1,900; both routes agree.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'An economy reports GDP ₹20,000, consumption ₹11,000, government spending ₹4,000, exports ₹3,000 and imports ₹3,800. Compute investment and net exports, and state whether the country is investing more than it saves if taxes minus government spending is ₹500 and saving is ₹4,300.',
              solution: [
                'Net exports: $NX = 3{,}000 - 3{,}800 = -800$.',
                'Investment from the identity: $I = Y - C - G - NX = 20{,}000 - 11{,}000 - 4{,}000 + 800 = 5{,}800$.',
                'Leakages: $S + T + M = 4{,}300 + 500 + 3{,}800 = 8{,}600$. Injections: $I + G + X = 5{,}800 + 4{,}000 + 3{,}000 = 12{,}800$.',
                'The leak-inject identity holds only in equilibrium; here injections exceed leakages by $12{,}800 - 8{,}600 = 4{,}200$, signalling demand outstripping income — the identity is a DISCIPLINE, not an assumption.',
                'Solve for the missing component first, then test the leak-inject identity against the reported S and T.',
                'The identity disciplines the story: any arithmetic that breaks it is a stated-data error, not a paradox.',
              ],
              answer: 'I = 5,800; NX = −800; the given S, T figures are not an equilibrium set (gap 4,200).',
            },
            {
              q: 'From the official table: real GDP ₹1,87,96,955 crore, GNI ₹1,85,23,133 crore, NNI ₹1,61,51,199 crore. Compute NFIA and depreciation, both in ₹ crore.',
              solution: [
                '$NFIA = GNI - GDP = 1{,}85{,}23{,}133 - 1{,}87{,}96{,}955 = -2{,}73{,}822$ crore.',
                'The minus sign: foreign factors in India earn more than Indian factors abroad.',
                'Depreciation: $D = GNI - NNI = 1{,}85{,}23{,}133 - 1{,}61{,}51{,}199 = 23{,}71{,}934$ crore.',
                'Sanity: $D$ near a quarter of GDP matches a fast-investing, fast-wearing capital stock.',
                'Compute NFIA before depreciation — the two bridges run in that order down the aggregate ladder.',
                'Each bridge step has a name — NFIA first, depreciation second; order matters in the ladder.',
              ],
              answer: 'NFIA = −2,73,822 crore; depreciation = 23,71,934 crore.',
            },
            {
              q: 'A bakery buys flour ₹1,100, hires labour for ₹450, pays ₹120 rent, ₹80 interest and earns profit as the residual. It sells bread worth ₹1,800. Compute value added, profit, and verify the income lens matches the value-added lens.',
              solution: [
                'Value added: $1{,}800 - 1{,}100 = 700$.',
                'Profit as residual: $700 - 450 - 120 - 80 = 50$.',
                'Income lens: $450 + 120 + 80 + 50 = 700$. ✓',
                'The residual nature of profit is what forces the two lenses to agree — double-entry bookkeeping with a plug.',
                'Profit as residual is the plug that forces the two lenses to agree — state it in the answer.',
                'Profit’s residual nature is the accounting plug — state it and the two lenses reconcile themselves.',
                            ],
                            figures: [
                              {
                                caption: 'The income door’s four bars at the lesson’s 1,800 instance — the residual profit flexes to close the ledger.',
                                svg: macro1ASol3({ aria: 'Four bars: wages 900, rent 240, interest 180, profit 480, summing to 1,800; footnote: the residual profit line flexes so the income lens totals the value-added lens exactly.' }),
                              },
                            ],
                            answer: 'VA = 700; profit = 50; the income lens sums to the same 700.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Government raises spending $G$ by 100 financed entirely by new taxes ΔT = 100. Households consume a fraction 0.75 of their net income. Using the leak-inject identity, show what happens to saving and private consumption, and reconcile with the balanced-budget result that GDP rises by 100.',
              solution: [
                'The identity: $S + T + M = I + G + X$. ΔG = 100 with ΔT = 100 keeps the government\u2019s own leak-inject pair balanced.',
                'Households\u2019 disposable income changes by $\\Delta Y_d = \\Delta Y - \\Delta T$.',
                'If output ultimately rises by 100 (the balanced-budget multiplier result with $C$ responding to net income), then $\\Delta Y_d = 0$ and private consumption is UNCHANGED at the margin.',
                'Reconciliation: the extra 100 of $G$ is financed by the extra 100 of $T$; saving and investment move only through the adjustment path, not the equilibrium arithmetic. The identity survives: the government\u2019s injection matched its own leakage.',
                'Track disposable income: with ΔT = ΔG, ΔYd = 0, so private consumption does not move at the margin.',
                'The balanced-budget walk shows the identity’s discipline: matched leak and injection, no net leakage.',
              ],
              answer: 'Private consumption marginally unchanged; the government matched its injection with its own leakage — GDP rises by the spent 100.',
            },
            {
              q: 'A closed economy with government has $C = 0.8(Y - T)$, $T = 1{,}000$, $I = 1{,}200$, $G = 1{,}500$. Find equilibrium $Y$, and verify $S + T = I + G$ there.',
              solution: [
                'Equilibrium: $Y = C + I + G = 0.8(Y - 1{,}000) + 1{,}200 + 1{,}500$.',
                'Collect: $Y = 0.8Y - 800 + 2{,}700$, so $0.2Y = 1{,}900$, $Y = 9{,}500$.',
                'Saving: $S = Y - T - C = 9{,}500 - 1{,}000 - 0.8 \\times 8{,}500 = 8{,}500 - 6{,}800 = 1{,}700$.',
                'Verify: $S + T = 1{,}700 + 1{,}000 = 2{,}700$; $I + G = 1{,}200 + 1{,}500 = 2{,}700$. ✓',
                'After solving for Y, ALWAYS verify the equilibrium with the leak-inject identity — it is the examiner’s favourite second mark.',
                'The verification line is not decoration — it is what makes the answer an equilibrium statement.',
              ],
              answer: 'Y = 9,500; S + T = I + G = 2,700.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'An open economy reports (₹ crore): GDP 6,00,000; household consumption 3,40,000; government consumption 90,000; firms\u2019 fixed investment 1,20,000; inventory change 8,000; purchases of valuables 6,000; exports 70,000; imports 84,000; factor income earned by residents abroad 12,000; factor income of non-residents here 26,000; depreciation 60,000. Reconstruct GDP by the expenditure route, GNI and NNI, and reconcile the three doors by stating what the income lens must total.',
              solution: [
                'Expenditure route: $C + I + G + NX$ with investment = fixed + inventories + valuables $= 1{,}20{,}000 + 8{,}000 + 6{,}000 = 1{,}34{,}000$.',
                '$NX = 70{,}000 - 84{,}000 = -14{,}000$. So $Y = 3{,}40{,}000 + 1{,}34{,}000 + 90{,}000 - 14{,}000 = 5{,}50{,}000$.',
                'The reported GDP 6,00,000 differs by $50{,}000$ — booked as statistical discrepancy: measured expenditure fell short of measured production.',
                'GNI $= 6{,}00{,}000 + (12{,}000 - 26{,}000) = 5{,}86{,}000$. NNI $= 5{,}86{,}000 - 60{,}000 = 5{,}26{,}000$.',
                'Reconciliation: whatever the discrepancy\u2019s source, the income lens must total the VALUE-ADDED lens\u2019s figure (6,00,000 up to measurement error) — the doors agree by construction even when the meters disagree by a little.',
                'The discrepancy is the honest reconciliation row — name it, do not force the meters to agree.',
                'A discrepancy is a published measurement confession — reconciling it is part of reading any press note.',
              ],
              answer: 'GDP (expenditure) 5,50,000 vs reported 6,00,000 (discrepancy 50,000); GNI 5,86,000; NNI 5,26,000; income lens totals the value-added figure by construction.',
            },
            {
              q: 'Prove from the identities that a country running a persistent current-account deficit must be running net capital inflows, connecting $NX < 0$ with $S < I$ and stating what this means for the domestic capital stock.',
              solution: [
                'Open-economy identity: $S + T + M = I + G + X$ rearranges to $(S - I) + (T - G) = X - M = NX$.',
                'A current-account deficit means $NX < 0$, so $(S - I) + (T - G) < 0$: the country\u2019s net saving by households and government together is insufficient for its investment.',
                'The gap is financed by net CAPITAL INFLOWS — foreigners holding the claim on the difference.',
                'For the capital stock: domestic investment EXCEEDS domestic saving, so the build-out is partly foreign-funded; the depreciation deduction in NNI then measures wearing out of that (partly foreign-financed) stock.',
                'Rearrange FIRST, interpret SECOND: $(S-I)+(T-G) = NX$ is the whole proof in one line.',
                'One rearranged identity carries the whole current-account argument — quote it before interpreting it.',
              ],
              answer: '$(S - I) + (T - G) = NX$: an $NX < 0$ persistent deficit is net capital inflows financing $I > S + (T - G)$; the domestic stock builds faster than domestic saving alone allows.',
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
      title: 'The Three Lenses \u2014 five questions',
      items: [
    {
      q: 'The sum of value added across all the firms of an economy equals',
      options: [
        'the total output of every firm added together',
        'the total wages paid in the economy',
        'the value of all intermediate goods traded',
        'the value of the economy\u2019s final output',
        'the sum of exports minus imports',
      ],
      answer: 3,
      explain: 'The telescoping derivation nets each intermediate against the stage that produced it, leaving exactly the final output\u2019s value. Option (0) is the double-count trap; (1) is one income-lens component; (2) is precisely what GDP EXCLUDES; (4) is only the net-exports piece of the expenditure side.',
    },
    {
      q: 'In the three-firm chain (farm 500, mill out 1,100, bakery out 1,800), summing every firm\u2019s OUTPUT gives 3,400 against a true GDP of 1,800. The 1,600 gap is',
      options: [
        'the value of intermediate goods counted at every downstream stage — the double count',
        'depreciation of the firms\u2019 capital',
        'net factor income from abroad',
        'indirect taxes collected on the bread',
        'the statistical discrepancy between the three lenses',
      ],
      answer: 0,
      explain: 'The overcount equals the total intermediate purchases (500 + 1,100 = 1,600): the wheat is counted in the farm\u2019s, mill\u2019s and bakery\u2019s outputs. Depreciation (1) and NFIA (2) belong to the GNI/NNI chain; taxes (3) enter at market prices but cannot explain this particular gap; the discrepancy (4) is a measurement artefact, not an arithmetic identity.',
    },
    {
      q: 'An economy has C = 6,200, I = 1,750, G = 1,480, X = 940, M = 1,170. GDP by the expenditure identity is',
      options: [
        '10,370 — the imports forgotten altogether',
        '9,200 — NX = −230 correctly netted',
        '8,970 — the G term dropped',
        '11,540 — imports added instead of subtracted',
        '9,430 — the exports added twice',
      ],
      answer: 1,
      explain: '$Y = 6{,}200 + 1{,}750 + 1{,}480 + (940 - 1{,}170) = 9{,}200$. Each wrong option is a named slip: forgetting the import subtraction (0), dropping G (2), adding M instead of subtracting (3), and double-adding X (4).',
    },
    {
      q: 'Which of these is NOT a leakage from the circular flow of income?',
      options: [
        'saving by households',
        'taxes paid to the government',
        'spending on imports',
        'none of the above — saving, taxes and imports all leak',
        'investment by firms',
      ],
      answer: 4,
      explain: 'Investment is an INJECTION — firms\u2019 refilling of the loop. Saving (0), taxes (1) and imports (2) are the three canonical leakages, which is exactly why (3) is false as written: it leaves investment sitting outside the leakage set, which is where it belongs.',
    },
    {
      q: 'Which chain orders the national aggregates from broadest to narrowest?',
      options: [
        'NNI → GNI → GDP',
        'NNI → GDP → GNI',
        'GDP → GNI → NNI',
        'GNI → GDP → NNI',
        'GDP → NNI → GNI',
      ],
      answer: 2,
      explain: 'GDP, then GNI = GDP + NFIA, then NNI = GNI − depreciation: each step deducts, so the chain narrows monotonically — the official FY25 real figures run 187.97 → 185.23 → 161.51 lakh crore. Every other ordering inserts a step in the wrong direction.',
    },
      ],
    },
  ],
}
