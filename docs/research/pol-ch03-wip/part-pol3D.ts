import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat D palette — the DLD slate 11-hex set ONLY (ch.2 census law)    */
/* ------------------------------------------------------------------ */
const c3D = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#7c3aed',
  red: '#dc2626',
  green: '#2563eb',
  panel: '#e2e8f0',
  panel2: '#e2e8f0',
  sep: '#94a3b8',
  faint: '#94a3b8',
  white: '#ffffff',
  paper: '#ffffff',
}
const f3D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r3D = (v: number): number => Math.round(v * 10) / 10

const pol3DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c3D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3D(x)}" y="${r3D(y)}" font-family="${f3D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol3DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c3D.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3D(x1)}" y1="${r3D(y1)}" x2="${r3D(x2)}" y2="${r3D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol3DDot = (x: number, y: number, color = c3D.ink, r = 4): string =>
  `<circle cx="${r3D(x)}" cy="${r3D(y)}" r="${r}" fill="${color}"/>`

const pol3DRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3D(x)}" y="${r3D(y)}" width="${r3D(w)}" height="${r3D(h)}" rx="${r3D(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol3DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3D(x)}" y="${r3D(y)}" width="${r3D(w)}" height="${r3D(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol3DBar = pol3DRect

const pol3DArrow = (x1: number, y1: number, x2: number, y2: number, color = c3D.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol3DLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r3D(x2)},${r3D(y2)} ${r3D(bx + px * 4.5)},${r3D(by + py * 4.5)} ${r3D(bx - px * 4.5)},${r3D(by - py * 4.5)}" fill="${color}"/>`
}

const pol3DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* F1 — the welfare-state timeline, 1936 to 1952 */
const pol3DFig1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3DRrect(6, 6, 688, 406, 12, c3D.paper, c3D.teal, 1.6))
  p.push(pol3DTxt(350, 30, 'the welfare-state ladder: theory, report, money, trade, health', 13.5, c3D.tealInk, 'middle', '700'))
  const spine = 200
  p.push(pol3DLine(75, spine, 625, spine, c3D.ink, 2.6))
  const rungs: Array<[number, string, string]> = [
    [75, '1936', 'the General Theory'],
    [190, '1942', 'Beveridge: five giants'],
    [305, '1944', 'Bretton Woods: 44 nations'],
    [420, '1947', 'GATT signed'],
    [535, '1948', 'the NHS launch'],
    [625, '1952', 'Marshall Plan ends'],
  ]
  rungs.forEach((n) => {
    p.push(`<circle cx="${n[0]}" cy="${spine}" r="16" fill="${c3D.paper}" stroke="${c3D.teal}" stroke-width="2.2"/>`)
    p.push(pol3DTxt(n[0], spine + 4, n[1], 10.5, c3D.tealInk, 'middle', '700'))
    p.push(pol3DTxt(n[0], spine - 28, n[2], 9.5, c3D.ink, 'middle'))
  })
  /* the 6-year Beveridge -> NHS brace */
  p.push(pol3DLine(190, 320, 535, 320, c3D.amber, 2.4))
  p.push(pol3DLine(190, 312, 190, 328, c3D.amber, 2.4))
  p.push(pol3DLine(535, 312, 535, 328, c3D.amber, 2.4))
  p.push(pol3DRrect(320, 306, 100, 28, 6, c3D.paper, c3D.amber, 2))
  p.push(pol3DTxt(370, 324, '6 years', 11.5, c3D.amber, 'middle', '700'))
  /* the 44-nation chip */
  p.push(pol3DRrect(430, 88, 230, 46, 8, c3D.panel, c3D.green, 1.8))
  p.push(pol3DTxt(545, 108, 'Bretton Woods, July 1944', 10.5, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(545, 126, '44 nations; IMF + IBRD founded', 10, c3D.ink, 'middle'))
  p.push(pol3DTxt(350, 388, 'from diagnosis (1936) to delivery (1948): one settlement, six rungs', 11, c3D.mid, 'middle'))
  return pol3DSvg(700, 420, aria, p.join(''))
}

/* F2 — the stagflation turn, 1973 to 1989 */
const pol3DFig2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3DRrect(6, 6, 688, 386, 12, c3D.paper, c3D.amber, 1.6))
  p.push(pol3DTxt(350, 30, 'the crisis of the settlement: embargo, quadruple, turn', 13.5, c3D.tealInk, 'middle', '700'))
  /* the oil step bars */
  p.push(pol3DLine(90, 320, 380, 320, c3D.ink, 2.4))
  p.push(pol3DRect(110, 250, 80, 70, c3D.panel, c3D.mid, 1.8))
  p.push(pol3DTxt(150, 238, '3 dollars', 11, c3D.ink, 'middle', '700'))
  p.push(pol3DTxt(150, 336, 'Oct 1973', 10, c3D.mid, 'middle'))
  p.push(pol3DRect(260, 120, 80, 200, c3D.panel, c3D.red, 1.8))
  p.push(pol3DTxt(300, 108, '12 dollars', 11, c3D.red, 'middle', '700'))
  p.push(pol3DTxt(300, 336, 'Jan 1974', 10, c3D.mid, 'middle'))
  p.push(pol3DArrow(200, 210, 250, 180, c3D.red, 2.2))
  p.push(pol3DRrect(390, 100, 120, 30, 6, c3D.paper, c3D.red, 2))
  p.push(pol3DTxt(450, 119, 'roughly x4', 11, c3D.red, 'middle', '700'))
  /* the Phillips knot */
  p.push(pol3DRrect(540, 210, 130, 90, 8, c3D.panel, c3D.orange, 1.8))
  p.push(pol3DTxt(605, 236, 'stagflation', 11.5, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(605, 256, 'high inflation AND', 9.5, c3D.ink, 'middle'))
  p.push(pol3DTxt(605, 272, 'high unemployment', 9.5, c3D.ink, 'middle'))
  p.push(pol3DTxt(605, 288, 'the curve unmoored', 9.5, c3D.mid, 'middle'))
  p.push(pol3DLine(380, 255, 530, 255, c3D.mid, 2))
  /* the turn arrows */
  p.push(pol3DArrow(240, 350, 240, 372, c3D.green, 2.2))
  p.push(pol3DTxt(250, 368, 'Thatcher 1979 -> 1990 (11.5 yrs)', 9.5, c3D.tealInk, 'start'))
  p.push(pol3DArrow(440, 350, 440, 372, c3D.orange, 2.2))
  p.push(pol3DTxt(450, 368, 'Reagan Jan 1981 -> Jan 1989 (8 yrs)', 9.5, c3D.tealInk, 'start'))
  p.push(pol3DTxt(350, 388, 'the Phillips trade-off breaks; the neoliberal turn answers it', 11, c3D.mid, 'middle'))
  return pol3DSvg(700, 400, aria, p.join(''))
}

/* F3 — the poverty ladder and the rebase honesty */
const pol3DFig3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3DRrect(6, 6, 688, 406, 12, c3D.paper, c3D.green, 1.6))
  p.push(pol3DTxt(350, 30, 'the poverty census: the fall at 1.90 dollars, and the rebase honesty', 13.5, c3D.tealInk, 'middle', '700'))
  /* the two proportion bars */
  p.push(pol3DLine(80, 330, 400, 330, c3D.ink, 2.4))
  p.push(pol3DRect(100, 160, 240, 170, c3D.panel, c3D.mid, 1.8))
  p.push(pol3DTxt(220, 150, '1990: 35.6 percent below', 11.5, c3D.ink, 'middle', '700'))
  p.push(pol3DTxt(220, 168, '1.90 dollars a day', 10.5, c3D.ink, 'middle'))
  p.push(pol3DTxt(220, 200, '5.32B people x 0.356', 10.5, c3D.mid, 'middle'))
  p.push(pol3DTxt(220, 218, '= 1.89 billion', 11, c3D.tealInk, 'middle', '700'))
  p.push(pol3DRect(340, 160, 68, 170, c3D.paper, c3D.teal, 1.8))
  p.push(pol3DTxt(374, 150, '2015: 10.0 percent', 11.5, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(374, 168, '7.35B x 0.100', 10.5, c3D.mid, 'middle'))
  p.push(pol3DTxt(374, 200, '= 0.74 billion', 11, c3D.tealInk, 'middle', '700'))
  /* the annotations */
  p.push(pol3DArrow(340, 110, 408, 110, c3D.red, 2.2))
  p.push(pol3DTxt(374, 98, '−25.6 points', 10.5, c3D.red, 'middle', '700'))
  p.push(pol3DArrow(100, 360, 340, 360, c3D.red, 2.2))
  p.push(pol3DTxt(220, 376, '−1.16 billion people', 11, c3D.red, 'middle', '700'))
  /* the rebased chip */
  p.push(pol3DRrect(470, 80, 200, 130, 10, c3D.panel, c3D.amber, 2))
  p.push(pol3DTxt(570, 104, 'THE 2026 UPDATE', 10.5, c3D.amber, 'middle', '700'))
  p.push(pol3DTxt(570, 124, 'a DIFFERENT line: 3.00 dollars', 10, c3D.ink, 'middle'))
  p.push(pol3DTxt(570, 144, '811 million ≈ 1 in 10', 10.5, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(570, 162, 'unchanged since 2019', 10, c3D.ink, 'middle'))
  p.push(pol3DTxt(570, 182, 'not the same series', 10, c3D.red, 'middle'))
  p.push(pol3DLine(400, 240, 470, 180, c3D.mid, 1.8, '4 4'))
  p.push(pol3DTxt(350, 400, 'two lines, two censuses: never read one as the other', 11, c3D.mid, 'middle'))
  return pol3DSvg(700, 420, aria, p.join(''))
}

/* F4 — the four variants map */
const pol3DFig4 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3DRrect(6, 6, 688, 386, 12, c3D.paper, c3D.orange, 1.6))
  p.push(pol3DTxt(350, 30, 'the four variants: state role x who the welfare targets', 13.5, c3D.tealInk, 'middle', '700'))
  /* axes */
  p.push(pol3DLine(90, 210, 620, 210, c3D.ink, 2.4))
  p.push(pol3DLine(355, 70, 355, 340, c3D.ink, 2.4))
  p.push(pol3DTxt(355, 62, 'who: universalist -> targeted', 10.5, c3D.mid, 'middle'))
  p.push(pol3DTxt(90, 226, 'state role: market -> state', 10.5, c3D.mid, 'start'))
  /* quadrant chips */
  p.push(pol3DRrect(110, 90, 220, 52, 8, c3D.panel, c3D.teal, 1.8))
  p.push(pol3DTxt(220, 112, 'Nordic social-democratic', 11, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(220, 130, 'universal, state-led; parental leave', 9.5, c3D.ink, 'middle'))
  p.push(pol3DRrect(420, 90, 200, 52, 8, c3D.panel, c3D.green, 1.8))
  p.push(pol3DTxt(520, 112, 'Rhine coordinated', 11, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(520, 130, 'insurance funds; employers + unions', 9.5, c3D.ink, 'middle'))
  p.push(pol3DRrect(110, 240, 220, 52, 8, c3D.panel, c3D.red, 1.8))
  p.push(pol3DTxt(220, 262, 'East Asian state-guided', 11, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(220, 280, 'development-first; welfare follows growth', 9.5, c3D.ink, 'middle'))
  p.push(pol3DRrect(420, 240, 200, 52, 8, c3D.panel, c3D.amber, 1.8))
  p.push(pol3DTxt(520, 262, 'Anglo-American liberal', 11, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(520, 280, 'targeted, market-led; means tests', 9.5, c3D.ink, 'middle'))
  /* the spending chips */
  p.push(pol3DRrect(90, 350, 250, 30, 6, c3D.paper, c3D.mid, 1.8))
  p.push(pol3DTxt(215, 369, 'France: about 31-32 percent of GDP', 9.5, c3D.ink, 'middle'))
  p.push(pol3DRrect(430, 350, 250, 30, 6, c3D.paper, c3D.mid, 1.8))
  p.push(pol3DTxt(555, 369, 'US: about 18-19 percent of GDP', 9.5, c3D.ink, 'middle'))
  return pol3DSvg(700, 400, aria, p.join(''))
}

/* S1 — the comparative-advantage grid */
const pol3DSol1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3DRrect(6, 6, 518, 236, 10, c3D.paper, c3D.teal, 1.8))
  p.push(pol3DTxt(265, 28, 'the two-country grid: output per unit of labour', 12, c3D.tealInk, 'middle', '700'))
  p.push(pol3DRect(70, 46, 190, 34, c3D.panel, c3D.mid, 1.6))
  p.push(pol3DTxt(165, 68, 'England', 11, c3D.tealInk, 'middle', '700'))
  p.push(pol3DRect(270, 46, 190, 34, c3D.panel, c3D.mid, 1.6))
  p.push(pol3DTxt(365, 68, 'Portugal', 11, c3D.tealInk, 'middle', '700'))
  p.push(pol3DRect(70, 90, 190, 40, c3D.paper, c3D.mid, 1.6))
  p.push(pol3DTxt(165, 114, '100 cloth', 11, c3D.ink, 'middle', '700'))
  p.push(pol3DRect(270, 90, 190, 40, c3D.paper, c3D.mid, 1.6))
  p.push(pol3DTxt(365, 114, '90 cloth', 11, c3D.ink, 'middle', '700'))
  p.push(pol3DRect(70, 140, 190, 40, c3D.paper, c3D.mid, 1.6))
  p.push(pol3DTxt(165, 164, '120 wine', 11, c3D.ink, 'middle', '700'))
  p.push(pol3DRect(270, 140, 190, 40, c3D.paper, c3D.mid, 1.6))
  p.push(pol3DTxt(365, 164, '80 wine', 11, c3D.ink, 'middle', '700'))
  p.push(pol3DTxt(265, 204, 'opportunity cost of wine: England 100/120 = 0.83 cloth', 10.5, c3D.ink, 'middle'))
  p.push(pol3DTxt(265, 222, 'Portugal 90/80 = 1.13 cloth — Portugal makes wine cheaper', 10.5, c3D.tealInk, 'middle', '700'))
  return pol3DSvg(530, 240, aria, p.join(''))
}

/* S2 — the Beveridge five giants roster */
const pol3DSol2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3DRrect(6, 6, 518, 226, 10, c3D.paper, c3D.amber, 1.8))
  p.push(pol3DTxt(265, 28, 'the five giants of the Beveridge Report (1 Dec 1942)', 12, c3D.tealInk, 'middle', '700'))
  const giants: Array<[string, string, string]> = [
    ['Want', 'social insurance', 'the 5-chip row'],
    ['Disease', 'a health service', 'the NHS answers'],
    ['Ignorance', 'education', 'the school ladder'],
    ['Squalor', 'housing', 'the rebuild'],
    ['Idleness', 'full employment', 'the job ledger'],
  ]
  giants.forEach((g, k) => {
    const y = 52 + k * 32
    p.push(pol3DRrect(50, y, 130, 24, 5, c3D.panel, c3D.amber, 1.6))
    p.push(pol3DTxt(115, y + 16, g[0], 10.5, c3D.tealInk, 'middle', '700'))
    p.push(pol3DTxt(200, y + 16, '-> ' + g[1], 10, c3D.ink, 'start'))
    p.push(pol3DTxt(430, y + 16, g[2], 9.5, c3D.mid, 'start'))
  })
  p.push(pol3DTxt(265, 220, 'census = 5: every giant gets an instrument in the settlement', 10, c3D.mid, 'middle'))
  return pol3DSvg(530, 230, aria, p.join(''))
}

/* S3 — the GATT to WTO ruler */
const pol3DSol3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(pol3DRrect(6, 6, 518, 210, 10, c3D.paper, c3D.green, 1.8))
  p.push(pol3DTxt(265, 28, 'the trade ladder: GATT 1947 -> WTO 1 Jan 1995', 12, c3D.tealInk, 'middle', '700'))
  p.push(pol3DLine(70, 115, 450, 115, c3D.ink, 2.6))
  p.push(`<circle cx="70" cy="115" r="15" fill="${c3D.paper}" stroke="${c3D.teal}" stroke-width="2.2"/>`)
  p.push(pol3DTxt(70, 119, 'GATT', 10, c3D.tealInk, 'middle', '700'))
  p.push(pol3DTxt(70, 91, '1947', 10.5, c3D.ink, 'middle', '700'))
  p.push(`<circle cx="450" cy="115" r="15" fill="${c3D.paper}" stroke="${c3D.amber}" stroke-width="2.2"/>`)
  p.push(pol3DTxt(450, 119, 'WTO', 10, c3D.amber, 'middle', '700'))
  p.push(pol3DTxt(450, 91, '1 Jan 1995', 10.5, c3D.ink, 'middle', '700'))
  p.push(pol3DLine(70, 165, 450, 165, c3D.amber, 2.2))
  p.push(pol3DLine(70, 158, 70, 172, c3D.amber, 2))
  p.push(pol3DLine(450, 158, 450, 172, c3D.amber, 2))
  p.push(pol3DTxt(260, 155, '48 years', 11, c3D.amber, 'middle', '700'))
  p.push(pol3DTxt(265, 192, 'the WTO\u2019s census: 166 members since 30 Aug 2024', 10, c3D.mid, 'middle'))
  return pol3DSvg(530, 215, aria, p.join(''))
}

const pol3DBlocks: any[] = [
  { kind: 'para', text: 'Political economy is the discipline where markets meet states — where the price system and the public power set each other\u2019s boundaries. This lesson runs the chapter\u2019s argument to its third movement: 3.1 and 3.2 asked what the state should do (the liberal\u2019s limits, the socialist\u2019s ownership); 3.3 asked who had been left out of the asking. Here the machinery itself is the subject: the market engine\u2019s logic, the welfare compromise that tamed it, the crisis that shook the compromise, and the globalisation debate that prices the whole arrangement\u2019s export.' },
  { kind: 'para', text: 'The reader should hold one thread through every section: each settlement in this lesson is a bargain between efficiency and protection, and each crisis is the bargain\u2019s arithmetic showing through. Smith\u2019s engine (1776 — lesson 3.1\u2019s register, not re-taught here) promised wealth by division of labour; Ricardo\u2019s refinement promised wealth even BETWEEN nations; Keynes promised rescue when the engine stalled; Bretton Woods promised the engine\u2019s international plumbing; and the globalisation debate prices the promise\u2019s export to every shore.' },
  { kind: 'heading', text: 'The Market Engine: Ricardo\u2019s Refinement' },
  { kind: 'callout', tone: 'definition', title: 'Comparative advantage, formally', text: 'A country is said to have a comparative advantage in a good if it can produce that good at a lower OPPORTUNITY COST than its trading partner — in other goods forgone per unit made — even when the partner is absolutely more productive at everything. Specialise where the sacrifice is smallest; trade for the rest; the total rises for both. The advantage is comparative, never merely absolute: the doctrine\u2019s whole surprise lives in that word.' },
  { kind: 'derivation', title: 'Deriving the trade line from the two-country grid', statement: 'Two countries, two goods, one unit of labour each: England makes 100 cloth or 120 wine; Portugal makes 90 cloth or 80 wine. Portugal is worse at both in absolute terms — yet trade still pays. The derivation computes why.', steps: [
    { label: 'Compute England\u2019s opportunity costs', explanation: 'One unit of wine costs England 100/120 = 0.83 cloth (the cloth forgone); one unit of cloth costs England 120/100 = 1.2 wine.' },
    { label: 'Compute Portugal\u2019s opportunity costs', explanation: 'One unit of wine costs Portugal 90/80 = 1.13 cloth; one unit of cloth costs Portugal 80/90 = 0.89 wine.' },
    { label: 'Compare like with like', explanation: 'Wine is cheaper (in cloth forgone) for England: 0.83 against Portugal\u2019s 1.13. Cloth is cheaper for Portugal: 0.89 against England\u2019s 1.2 — even though England makes more of both absolutely.' },
    { label: 'State the specialisation and the trade line', explanation: 'England specialises in wine, Portugal in cloth, and any price of wine between 0.83 and 1.13 cloth benefits BOTH sides — the trade line is the gap between the two opportunity costs, and the gap, not the absolute totals, is the surplus.' },
  ], result: 'The constructed grid prices Ricardo\u2019s law (On the Principles of Political Economy and Taxation, 1817 — 41 years after the Wealth of Nations): trade pays where opportunity costs differ, regardless of absolute advantage; the reader should price the numbers as ours, built to teach the law.' },
  { kind: 'para', text: 'The engine\u2019s first cloud gathered inside its own school. Thomas Malthus (1766-1834), whose Essay on the Principle of Population (1798) armed the classical age with its grimmest arithmetic — population growing where food grows linearly — argued that saving without consumption could collapse demand: the general glut, the possibility Ricardo dismissed and Keynes two centuries later resurrected by name. The reader prices the genealogy: the welfare settlement\u2019s founding crisis is Malthus\u2019s question, asked again at the 1930s\u2019 scale.' },
  { kind: 'example', title: 'Price the trade line: where must the wine-for-cloth price sit?', steps: [
    '(i) England\u2019s no-trade price of wine is 0.83 cloth; Portugal\u2019s is 1.13 cloth.',
    '(ii) Any price BELOW 0.83 cloth makes England refuse to sell wine (it sacrifices more than it gains); any price ABOVE 1.13 makes Portugal refuse to buy.',
    '(iii) Hence the deal lives strictly between 0.83 and 1.13 cloth per wine — both opportunity costs bracket the trade line.',
    '(iv) Check the surplus intuition: at 1.0 cloth per wine, England gains (sells what costs it 0.83 for 1.0) and Portugal gains (buys what would cost it 1.13 for 1.0).',
    'Hence the treaty politics of trade agreements is the fight over WHERE in the gap the price settles — the gap is physics, the point in it is politics.',
  ], answer: 'Between 0.83 and 1.13 cloth per unit of wine — the opportunity-cost gap is the trade line.' },
  { kind: 'terms', items: [
    { term: 'Comparative advantage', def: 'Lower opportunity cost, not higher absolute productivity; the ground of the trade line.' },
    { term: 'Opportunity cost', def: 'What is forgone per unit made — the ratio that decides specialisation.' },
    { term: 'The general glut', def: 'Malthus\u2019s possibility that saving without demand collapses the market; Keynes\u2019s 1936 resurrection.' },
    { term: 'The trade line', def: 'The price band between the partners\u2019 opportunity costs inside which both gain.' },
    { term: 'Laissez-faire', def: 'The doctrine that the engine runs best unregulated — the settlement\u2019s pre-Keynes faith.' },
  ] },
  { kind: 'heading', text: 'The Welfare Compromise: Keynes, Beveridge, Bretton Woods' },
  { kind: 'para', text: 'The Great Depression broke laissez-faire\u2019s faith, and John Maynard Keynes (1883-1946) wrote the settlement\u2019s theory: The General Theory of Employment, Interest and Money (1936) held that aggregate demand, not supply, governs employment — the engine can idle with willing workers standing at the crank, and only public demand can turn it over. Keynes died in 1946 \u2014 10 years after the book \u2014 long enough to see his arithmetic become the war\u2019s peace-planning grammar. The political claim is modest and revolutionary at once: the market is kept, but the state becomes its demand-manager of last resort.' },
  { kind: 'para', text: 'Britain\u2019s post-war blueprint priced the promise socially. The Beveridge Report, published 1 December 1942, identified FIVE giants on the road to reconstruction — Want, Disease, Ignorance, Squalor, Idleness — and the welfare state is simply the instrument-list against them: social insurance for Want, a national health service for Disease, schooling for Ignorance, housing for Squalor, full-employment policy for Idleness. The census is 5, and the NHS launch (5 July 1948, six years after Beveridge) is the settlement\u2019s best-loved delivery.' },
  { kind: 'callout', tone: 'historical', title: 'The settlement\u2019s six-rung ladder', text: '1936: the General Theory gives the rescue-logic. 1942: Beveridge names the five giants. July 1944: Bretton Woods — 44 nations found the IMF and the IBRD, the engine\u2019s international plumbing. 1947: GATT signs the trade rules. 5 July 1948: the NHS delivers Disease\u2019s answer. 1952: the Marshall Plan (1948-1952, about 13.3 billion dollars over four years) lands the American money that makes the whole European rebuild solvent. One settlement, six rungs, each datable — the exam pays for the dates.' },
  { kind: 'figure', caption: 'The welfare-state ladder from the General Theory to the Marshall Plan\u2019s end, with the six-year Beveridge-to-NHS brace and the 44-nation Bretton Woods chip.', svg: pol3DFig1({ aria: 'Welfare state timeline 1936 1942 1944 1947 1948 1952 with 6 year brace and 44 nations chip' }) },
  { kind: 'para', text: 'The plumbing deserves its own reading, because the globalisation debate stands on it. Bretton Woods\u2019s two institutions divided the work: the IMF guards the payments system (the lender when a country\u2019s balance threatens the whole), the IBRD — the World Bank\u2019s core — lends for reconstruction then development. The trade arm grew separately: GATT (1947) ran the tariff rounds as a provisional treaty for 48 years until the WTO opened on 1 January 1995 — and the WTO\u2019s own census counts 166 members since 30 August 2024, the trade system\u2019s widest membership ever. The reader should hold the ladder\u2019s shape: money, then trade, then the disputes that follow the trade.' },
  { kind: 'example', title: 'Run the five-giants census on one policy bundle', steps: [
    '(i) A post-war budget funds: unemployment insurance, a hospital network, free secondary schooling, a housing corporation, and public-works employment.',
    '(ii) Map the bundle: insurance answers Want; the hospitals answer Disease; the schools answer Ignorance; the housing corporation answers Squalor; the works answer Idleness — the census is complete at 5.',
    '(iii) Test the bundle\u2019s theory: every line is DEMAND-side (it pays people and builds capacity) — the Keynesian signature; none allocates by need-test alone.',
    '(iv) Hence the bundle is textbook welfare settlement: the five giants priced in one budget, each with its own instrument, all standing on the General Theory\u2019s demand floor.',
  ], answer: 'Insurance/hospitals/schools/housing/works = Want/Disease/Ignorance/Squalor/Idleness — the five-giants census at 5.' },
  { kind: 'heading', text: 'The Crisis and the Turn: Stagflation to the Washington Consensus' },
  { kind: 'para', text: 'The settlement\u2019s crisis came from the oil well. In October 1973 the OPEC embargo bit, and the crude price roughly quadrupled — from about 3 dollars to about 12 dollars a barrel by January 1974. Stagflation followed: inflation AND unemployment rising together, the pairing the Phillips-curve trade-off had declared nearly impossible, and demand-management\u2019s toolkit answered each with the other\u2019s poison. The Keynesian settlement did not fall at once; it spent the 1970s losing credibility at every miss, and the turn, when it came, came as two elections.' },
  { kind: 'callout', tone: 'warn', title: 'What stagflation actually broke', text: 'The common confusion: the oil shock did not disprove deficits forever; it broke the SPECIFIC trade-off (spend to buy employment at the price of inflation) by delivering both ills at once. The turn\u2019s policy package — Thatcher from May 1979 to November 1990 (11.5 years), Reagan from January 1981 to January 1989 (8 years) — monetarism, privatisation, deregulation — is the answer to THAT break, and Williamson\u2019s Washington Consensus (1989, 10 instruments) is its export edition. Price the sequence: shock, broken trade-off, election, doctrine, export.' },
  { kind: 'figure', caption: 'The crisis of the settlement: the 3-to-12-dollar oil step (roughly fourfold), the unmoored Phillips pairing, and the two election arrows that carried the turn.', svg: pol3DFig2({ aria: 'Stagflation turn oil 3 to 12 dollars x4 Phillips knot Thatcher 1979 to 1990 Reagan 1981 to 1989' }) },
  { kind: 'para', text: 'The turn\u2019s flagship export was the ten-instrument package John Williamson tabulated in 1989 as the Washington Consensus: fiscal discipline, re-ordered public spending, tax reform, liberal interest rates, a competitive exchange rate, trade liberalisation, open foreign investment, privatisation, deregulation, property rights. The census is 10, and the exam prices the list because it became the developing world\u2019s policy menu for a generation — the reform receipts of the 1990s, praised and protested in equal measure.' },
  { kind: 'para', text: 'Yet the turn never made the welfare state a single thing, and the varieties census is 4. The Anglo-American liberal-market model targets need through means tests and lets markets carry growth; the Rhine model runs insurance funds through employers and unions; the East Asian state-guided model put development first and welfare as growth\u2019s dividend; the Nordic social-democratic model delivers universal protection on the state\u2019s own ledger. The spending contrast prices the range: France\u2019s public social spending runs at about 31-32 percent of GDP — the OECD\u2019s top — against the United States\u2019 about 18-19 percent; both are quoted as about, never as decimals, because the accounting standards shift at the decimal\u2019s edge.' },
  { kind: 'figure', caption: 'The four-variants map on state-role and targeting axes, with the France and United States spending chips carrying the about-ranges.', svg: pol3DFig4({ aria: 'Four variants map Nordic Rhine East Asian Anglo-American with France 31 to 32 and US 18 to 19 percent chips' }) },
  { kind: 'terms', items: [
    { term: 'Aggregate demand', def: 'The economy\u2019s total spending — the General Theory\u2019s governing variable.' },
    { term: 'The five giants', def: 'Beveridge\u2019s census of Want, Disease, Ignorance, Squalor, Idleness — the welfare state\u2019s instrument-map.' },
    { term: 'Stagflation', def: 'Inflation and unemployment rising together — the pairing that broke the Phillips trade-off.' },
    { term: 'The Washington Consensus', def: 'Williamson\u2019s 1989 ten-instrument reform package; the neoliberal turn\u2019s export edition.' },
    { term: 'The varieties of capitalism', def: 'The four-model census: Anglo-American, Rhine, East Asian, Nordic.' },
  ] },
  { kind: 'heading', text: 'The Globalisation Debate: The Census and the Two Briefs' },
  { kind: 'para', text: 'Globalisation is the settlement exported: capital, goods and rules crossing borders at Bretton-Woods-built plumbing speed. The debate\u2019s empirical anchor is the World Bank\u2019s poverty census at the old 1.90-dollar line: 35.6 percent of world population below it in 1990, 10.0 percent by 2015. Recompute the headcounts and the fall gets its true size: 5.32 billion people in 1990 at 35.6 percent is about 1.89 billion poor; 7.35 billion in 2015 at 10.0 percent is about 0.74 billion — a fall of about 1.16 billion people, and 25.6 percentage points of rate. No ideology\u2019s ledger in this chapter shows a change that size.' },
  { kind: 'figure', caption: 'The poverty ladder — 35.6 percent of 5.32 billion falling to 10.0 percent of 7.35 billion — with the minus-25.6-points and minus-1.16-billion annotations, and the separate rebased 3.00-dollar chip kept visibly apart.', svg: pol3DFig3({ aria: 'Poverty ladder 35.6 percent 1.89 billion 1990 to 10.0 percent 0.74 billion 2015 minus 25.6 points rebase 3.00 chip' }) },
  { kind: 'callout', tone: 'warn', title: 'The rebase honesty: two lines, two censuses', text: 'The 2026 update reads 811 million people — roughly 1 in 10 — below the NEW 3.00-dollar line, unchanged since 2019. That line is a REBASE, not a continuation: the survey and price basis moved, so the 811-million series cannot be spliced onto the 1.90-dollar series. The examination error is to report the poverty fall and the 811-million figure as one trajectory; the honest answer carries both with their lines named.' },
  { kind: 'callout', tone: 'insight', title: 'The optimist brief, priced fairly', text: 'The optimist case runs: trade widened the market\u2019s comparative-advantage gains (the derivation\u2019s logic at planetary scale); the poverty census shows the largest fall in human history; convergence caught up whole regions. The brief is empirical, not rhetorical — it owns the 1.16-billion number and the WTO\u2019s 166-member membership as its evidence.' },
  { kind: 'callout', tone: 'insight', title: 'The critic brief, priced fairly', text: 'The critic case runs on distribution, not levels: Thomas Piketty\u2019s Capital in the Twenty-First Century (2013 in French, 2014 in English) re-centres r > g — the return on capital outrunning growth — as inequality\u2019s motor, undoing the Kuznets curve\u2019s 1955 promise that development self-corrects; the elephant curve shows the global middle and the global top both gaining while the squeezed developed-bottom swells the politics of backlash. The brief owns the rebase honesty: at the new 3.00-dollar line, 1 in 10 below it is still 811 million people.' },
  { kind: 'para', text: 'The debate\u2019s table prices five claims both ways, and the reader should refuse any collapse into one verdict: the two briefs answer DIFFERENT questions — the optimist answers "did the poor get less poor", the critic answers "did the distribution hold fair" — and a polity may answer yes to both.' },
  { kind: 'table', head: ['The claim', 'The optimist reading', 'The critic reading'], rows: [
    ['Trade widens comparative advantage', 'the two-country grid at planetary scale; both sides gain', 'the gains pool where capital already sits; r > g re-concentrates'],
    ['The poverty census falls 35.6 to 10.0', '1.16 billion people out — the largest fall ever', 'the 3.00-dollar rebase holds 811 million, unchanged since 2019'],
    ['Global rules discipline states', 'the WTO\u2019s 166 members trade under one law', 'the rules were written where the consensus was written'],
    ['Capital mobility funds development', 'the Marshall-Plan lesson scaled: money moves, rebuilds follow', 'mobile capital taxes the immobile: labour carries the adjustment'],
    ['Convergence catches nations up', 'whole regions crossed the line after 1990', 'the Kuznets promise (1955) keeps not holding; the elephant curve reports it'],
  ] },
  { kind: 'para', text: 'India\u2019s register is the exam\u2019s home ground. The LPG summer of 1991 — liberalisation, privatisation, globalisation — opened with the rupee\u2019s devaluation on 1 and 3 July and the reform statement of 24 July 1991, the year\u2019s crisis turned into the turn; and the planning architecture the turn retired is itself datable, the Planning Commission (1950) dissolved into NITI Aayog on 1 January 2015, a 65-year arc from plans to platforms. The reader prices both dates in the debate\u2019s frame: 1991 is India\u2019s inside-the-gap choice; 2015 is the ledger\u2019s instrument-change, priced a generation later.' },
  { kind: 'example', title: 'The census walk: place two policy bundles on the variants map', steps: [
    '(i) A Nordic-style parental-leave bundle: state-funded, universal entitlement, payroll-topped — the Nordic social-democratic quadrant, universalist and state-led.',
    '(ii) A flat-tax reform with a means-tested benefit floor: market-led revenue design, targeted protection — the Anglo-American liberal quadrant.',
    '(iii) Cross-check each against the spending chips: the first belongs with the about-31-to-32-percent ledger, the second with the about-18-to-19-percent one.',
    '(iv) Hence the map prices bundles, not countries: a real polity mixes quadrants, and the exam\u2019s answer names the quadrant the DOMINANT instrument occupies.',
  ], answer: 'Parental leave: Nordic social-democratic; flat tax plus means-tested floor: Anglo-American liberal.' },
  { kind: 'para', text: 'How does one answer the debate question in an examination hall? Open with the census (35.6 to 10.0, 1.89 to 0.74 billion, minus 25.6 points), give the rebase honesty in one sentence (the 3.00-dollar line holds 811 million, a different series), then run ONE claim through both briefs from the table — trade is the usual choice — and close on the two-questions point: the briefs answer different questions, and naming the question is the mark of the trained answer.' },
  { kind: 'para', text: 'Two sections of fine print complete the welfare settlement\u2019s reading before the debate closes the lesson. The insurance principle first: Beveridge\u2019s answer to Want was not charity but pooled risk \u2014 contributions in work, benefits in need, the pool large enough that no single life\u2019s misfortune breaks it. The principle explains the settlement\u2019s politics: contributors defend it as THEIR system, which is why the welfare state survived its crises better than its critics predicted, and why the turn\u2019s means-tested replacements (targeted at the poor alone) lost the contributor\u2019s veto and their political cover.' },
  { kind: 'para', text: 'The full-employment promise second: Idleness\u2019s answer was the settlement\u2019s boldest line \u2014 a job for whoever wants one, priced by the state\u2019s demand backstop. The promise tied the welfare state to the engine\u2019s performance, which is why the 1970s\u2019 double shock wounded it at its strongest point: the trade-off\u2019s break meant employment could no longer be bought at an affordable inflation, and the settlement\u2019s keystone census (Idleness answered) lost its operating basis. The reader prices the sequence once more: the oil shock\u2019s quadruple broke the keystone\u2019s arithmetic; the elections installed the turn; the export edition carried it. Fine print everywhere, one story.' },
  { kind: 'heading', text: 'The Reader\u2019s Ledger: The Settlement in Fine Print' },
  { kind: 'para', text: 'The trade system\u2019s fine print earns a paragraph, because the exam\u2019s globalisation questions stand on it. GATT\u2019s 48 years ran through named tariff rounds — the Kennedy, Tokyo and Uruguay rounds — each a negotiated step down the tariff wall; the Uruguay round (1986-1994) was the big one, broadening the rules from goods to services and intellectual property and birthing the WTO that carried them from 1 January 1995. The reader prices the system\u2019s shape: a provisional treaty grew into a permanent organisation without a single constitutional moment — 166 members since 30 August 2024 joined a ladder built one negotiated rung at a time.' },
  { kind: 'para', text: 'The IMF\u2019s crisis decade is the ledger\u2019s hardest reading. The Marshall Plan\u2019s lesson — money moves, rebuilds follow — was the 1990s\u2019 promise as the consensus rode its export wave; the Asian and Russian crises of 1997-98 turned the lender-of-last-resort into the exam\u2019s cautionary table: conditionality, the austerity clauses, the argument that the medicine deepened the fever. The reader holds both readings without collapsing them: the plumbing saved payments systems AND the terms taught the politics of emergency lending — a lesson every crisis decade since has re-graded.' },
  { kind: 'callout', tone: 'historical', title: 'A word\u2019s career: welfare state', text: 'The phrase "welfare state" entered the language as the WAR state\u2019s peace twin — the 1940s\u2019 contrast between the garrison polity and the polity that fights Want, Disease, Ignorance, Squalor and Idleness with the same seriousness. Beveridge\u2019s five giants gave the phrase its census; the NHS (5 July 1948) gave it its best-loved building; the varieties census (4) gave it its comparative grammar. The exam pays for the phrase\u2019s dates precisely because the phrase itself is datable.' },
  { kind: 'para', text: 'The poverty line\u2019s construction deserves its own pricing, because the debate\u2019s census is only as honest as the line. The 1.90-dollar figure is a purchasing-power-parity line — a basket priced across countries at real purchasing power, not an exchange-rate dollar — which is why the same line can mean different cups of grain in different cities. The 3.00-dollar rebase rebuilt the basket with newer price surveys; the census\u2019s honest reading carries the rebase\u2019s direction, as the L5 exercise drills. The reader\u2019s rule: the line is an instrument, and the instrument\u2019s calibration is part of the finding.' },
  { kind: 'para', text: 'Thatcher and Reagan are filed together by the exam and deserve their separation. The Thatcher register (May 1979 to November 1990, 11.5 years) ran monetarism against British inflation first and privatised the utilities — the ownership turn; the Reagan register (January 1981 to January 1989, 8 years) cut marginal tax rates and deregulated — the tax-and-rules turn. Both rode the same broken trade-off, but their instruments differed, and the Washington Consensus (1989, 10 instruments) is the EXPORT of both — the package priced for borrowers, not for the exporters\u2019 own economies. The reader who keeps the three registers apart (domestic doctrine, domestic instruments, export edition) answers the comparative question the exam actually sets.' },
  { kind: 'example', title: 'Recompute the oil shock\u2019s arithmetic and the settlement\u2019s break', steps: [
    '(i) Take the crude price ladder: about 3 dollars a barrel before October 1973; about 12 dollars by January 1974.',
    '(ii) Compute the multiple: 12 / 3 = 4 — the rough quadruple, the largest single energy repricing of the century.',
    '(iii) Trace the transmission: an imported input\u2019s fourfold jump is both a cost-push (inflation) and a real-income drain (unemployment\u2019s demand hole) — one shock, both needles.',
    '(iv) Hence the settlement\u2019s break is mechanical: the Phillips trade-off priced inflation as the COST of employment, and the shock delivered both without any employment bought.',
  ], answer: '12 / 3 = 4: one shock, both needles — the trade-off\u2019s arithmetic broken by an input repricing, not a theory.' },
  { kind: 'callout', tone: 'warn', title: 'The opportunity-cost error, named', text: 'The classic mark-down: reading comparative advantage as "better at something". The doctrine\u2019s grid says England may make MORE cloth AND MORE wine per unit of labour and still lose the specialisation argument on the ratios — the trade line runs on opportunity costs (100/120 = 0.83 against 90/80 = 1.13 cloth per wine), never on absolute totals. Write the ratios; the totals alone earn nothing.' },
  { kind: 'para', text: 'The consensus\u2019s critics deserve their line in the ledger, because the export edition is where the debate\u2019s politics live. Joseph Stiglitz\u2019s charge — sequencing and speed: privatisation before institutions, capital-account opening before supervision — prices the 1990s\u2019 failures as an implementation ledger, not a refutation of the instruments\u2019 content; the reader should hold that distinction, because the exam\u2019s strongest answers price HOW the 10 instruments landed, not merely whether. The consensus\u2019s own author later objected to the label\u2019s rigidity — the package was a summary, never a constitution.' },
  { kind: 'para', text: 'Why does the exam pair Beveridge with the LPG summer? Because the two dates are the settlement\u2019s two directions: 1 December 1942 is the protection ledger\u2019s founding census (five giants, one instrument each), and 24 July 1991 is the efficiency turn\u2019s Indian charter (three devaluations\u2019 fortnight, one statement). A question that asks "trace the shift from the welfare settlement to the neoliberal turn" wants exactly these two poles with their arithmetic — the giants counted, the devaluation dates named, the 65-year planning arc (1950 to NITI Aayog, 1 January 2015) closing the Indian frame.' },
  { kind: 'callout', tone: 'insight', title: 'The three-speed world, one sentence', text: 'The census behind the debate: the global floor rose fast (the 1.16-billion fall), the developed-bottom stalled (the elephant curve\u2019s flat), and the top rose fastest (r > g) — three speeds on one planet, which is why both briefs win on their own data and the polity\u2019s job is to hold both ledgers at once.' },
  { kind: 'list', marker: 'roman', items: [
    '(i) The market engine trades on opportunity-cost ratios — the two-country grid prices the law, 1817\u2019s 41-year refinement.',
    '(ii) The welfare settlement is datable: 1936 theory, 1942 census (giants = 5), 1944 plumbing (44 nations, IMF + IBRD), 1947 trade, 1948 NHS (6 years), 1952 money (about 13.3 billion dollars).',
    '(iii) The crisis is computable: 12 / 3 = 4, both needles moving, the trade-off broken, the turn elected (1979, 11.5 years; 1981, 8 years).',
    '(iv) The export edition is listable: the Washington Consensus, 10 instruments, 1989.',
    '(v) The debate is honest only as two briefs: 35.6 to 10.0 (1.89 to 0.74 billion, minus 1.16 billion people, minus 25.6 points) at 1.90 dollars, AND the 3.00-dollar rebase (811 million, about 1 in 10, flat since 2019) kept visibly apart.',
    '(vi) India\u2019s register carries its own dates: 1 and 3 July devaluations, the 24 July 1991 statement, the 1950-to-2015 planning arc.',
  ] },
  { kind: 'para', text: 'The closing drill transfers the lesson\u2019s arithmetic to the reader\u2019s own feed. A subsidy row: place it on the variants map before reading the party\u2019s label. A trade-headline: compute which side of the opportunity-cost gap the complaint sits on. A poverty statistic: ask which line, which year, which census — then price the fall or the rebase with the method this lesson pinned. Political economy is the chapter\u2019s last register because it is the one the reader will price every budget season for the rest of a voting life; the arithmetic here is the permanent instrument.' },
  { kind: 'callout', tone: 'exam', title: 'The examination register', text: 'UPSC CSE GS2: the welfare state\u2019s design and governance questions (the five giants\u2019 instrument-map maps onto the Indian schemes\u2019 register). GS3: growth, globalisation\u2019s effects, the LPG reform register with the 1991 dates and the 1950-to-2015 planning arc. UGC-NET Political Science: the political-economy unit (comparative advantage, the Washington Consensus, the varieties census). CUET: the five giants and the 44-nation Bretton Woods census as objective items. IB/A-Level Economics-Politics: the poverty census and the Piketty-Kuznets contrast as evaluation essays.' },
  { kind: 'quiz', title: 'Self-check: the political economy', items: [
    { q: 'The Beveridge Report\u2019s census of the giants on the road to reconstruction counts —', options: ['three', 'five', 'four', 'seven', 'ten'], answer: 1,
      explain: 'Five: Want, Disease, Ignorance, Squalor, Idleness. Three confuses the ecologist currents of lesson 3.3; four is the variants census; seven is the felicific calculus\u2019s dimensions (lesson 3.1); ten is Williamson\u2019s instruments.' },
    { q: 'The Bretton Woods conference of July 1944 drew —', options: ['22 nations', '33 nations', '50 nations', '11 nations', '44 nations'], answer: 4,
      explain: '44 nations signed the plumbing into being, founding the IMF and the IBRD — two institutions, one conference. The other counts belong to different ladders; 44 is the official census.' },
    { q: 'GATT (1947) governed trade until the WTO opened. The gap is —', options: ['48 years', '38 years', '58 years', '28 years', '65 years'], answer: 0,
      explain: '1995 − 1947 = 48 years, with the WTO opening 1 January 1995 and holding 166 members since 30 August 2024. The other gaps belong to other ladders (65 is the Planning-Commission-to-NITI-Aayog arc).' },
    { q: 'At the old 1.90-dollar line the poverty rate fell from 35.6 percent (1990) to 10.0 percent (2015). The fall in points is —', options: ['21.6 points', '23.6 points', '25.6 points', '20.6 points', '15.6 points'], answer: 2,
      explain: '35.6 − 10.0 = 25.6 points — and in people, 1.89 billion minus 0.74 billion is about 1.16 billion. The distractors are near-arithmetic on the wrong pairs.' },
    { q: 'Which statement about the 2026 poverty update is the honest one?', options: ['the 3.00-dollar line is a rebase — 811 million, about 1 in 10, unchanged since 2019, not the same series as 1.90', 'the 811-million figure continues the 1.90-dollar series downward', 'the 3.00-dollar line shows the same 10.0 percent rate as 2015', 'the rebase moved the poverty count to 35.6 percent again', '811 million is the 1990 headcount restated'], answer: 0,
      explain: 'The rebase honesty: a new line (3.00 dollars), a new census (811 million, about 1 in 10), flat since 2019 — a different series that cannot be spliced onto the 1.90-dollar fall. Every other option splices the two censuses.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Define comparative advantage in one sentence and state what makes it comparative rather than absolute.', solution: [
        'A country holds a comparative advantage in a good when it can make that good at a lower opportunity cost — fewer other goods forgone per unit — than its partner.',
        'It is comparative because the specialisation follows the RATIO (what is sacrificed per unit), not the absolute output totals: a country worse at everything still wins on one ratio.',
      ], answer: 'Lower opportunity cost, not higher absolute output — the ratio decides.' },
      { q: 'Name the five giants of the Beveridge Report and match each to its instrument.', solution: [
        'Take the census in order: Want, Disease, Ignorance, Squalor, Idleness — five.',
        'Match the instruments: social insurance against Want; the national health service against Disease; schooling against Ignorance; housing against Squalor; full-employment policy against Idleness.',
      ], figures: [{ caption: 'The five giants as a roster — each giant with its settlement instrument.', svg: pol3DSol2({ aria: 'Beveridge five giants roster Want Disease Ignorance Squalor Idleness with instruments' }) }], answer: 'Want, Disease, Ignorance, Squalor, Idleness — insurance, NHS, schooling, housing, employment.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Order the welfare settlement\u2019s six rungs and give each its census: General Theory, Beveridge, Bretton Woods, GATT, NHS, Marshall Plan\u2019s end.', solution: [
        'Order the ladder: 1936 General Theory (the rescue-logic) -> 1 Dec 1942 Beveridge (the five giants) -> July 1944 Bretton Woods (44 nations; IMF + IBRD) -> 1947 GATT (the trade rules) -> 5 July 1948 NHS (Disease\u2019s answer, 6 years after Beveridge) -> 1952 Marshall Plan ends (about 13.3 billion dollars over four years).',
        'Attach the censuses: giants = 5; nations = 44; institutions = 2; brace Beveridge-to-NHS = 6 years.',
      ], answer: '1936, 1942, 1944, 1947, 1948, 1952 — giants 5, nations 44, institutions 2, brace 6 years.' },
      { q: 'Place each reform on the four-variants map: (a) a universal child allowance; (b) a means-tested housing voucher; (c) an employer-and-union health fund; (d) an export-led growth plan with welfare deferred.', solution: [
        '(a) Universal and state-funded — the Nordic social-democratic quadrant.',
        '(b) Targeted, market-carried — the Anglo-American liberal quadrant.',
        '(c) Insurance through social partners — the Rhine coordinated quadrant.',
        '(d) Development first, welfare as dividend — the East Asian state-guided quadrant.',
      ], answer: '(a) Nordic; (b) Anglo-American; (c) Rhine; (d) East Asian.' },
      { q: 'The France and United States public-social-spending contrast is written as about-ranges. State the ranges and price why the lesson refuses decimals.', solution: [
        'State the ranges: France at about 31-32 percent of GDP (the OECD\u2019s top), the United States at about 18-19 percent.',
        'Price the about-law: the two accounting standards (what counts as public, what counts as social) shift the second decimal; a precise-looking decimal would assert a precision the data does not carry.',
      ], answer: 'About 31-32 percent vs about 18-19 percent — the about-law keeps the claim honest.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Recompute the poverty fall at the 1.90-dollar line: 35.6 percent of 5.32 billion (1990) against 10.0 percent of 7.35 billion (2015). Give both headcounts and the fall in people and in points.', solution: [
        'Compute the 1990 headcount: 5.32 billion x 0.356 = about 1.89 billion.',
        'Compute the 2015 headcount: 7.35 billion x 0.100 = about 0.74 billion.',
        'Take the differences: 1.89 − 0.74 = about 1.16 billion people; 35.6 − 10.0 = 25.6 points.',
      ], answer: '1.89 billion to 0.74 billion — a fall of about 1.16 billion people and 25.6 points.' },
      { q: 'The LPG summer\u2019s first fortnight carries three dates. Name them and price the sequence\u2019s logic.', solution: [
        'The rupee\u2019s devaluation came in two steps on 1 and 3 July 1991; the reform statement followed on 24 July 1991.',
        'Price the logic: the currency devalues first (the crisis\u2019s immediate arithmetic), then the statement legislates the direction (liberalisation, privatisation, globalisation) — crisis into turn in under a month.',
        'Cross-check the arc\u2019s other pole: the Planning Commission (1950) is dissolved into NITI Aayog on 1 January 2015 — 65 years from plans to platforms.',
      ], figures: [{ caption: 'The three July-1991 dates and the 65-year planning arc on one rail.', svg: pol3DSol3({ aria: 'LPG dates 1 July 3 July 24 July 1991 with NITI arc' }) }], answer: '1 July, 3 July (devaluation), 24 July 1991 (statement); 1950-to-2015 planning arc = 65 years.' },
      { q: 'Bretton Woods founded two institutions. Name both, give the conference\u2019s nation-census, and state each institution\u2019s job.', solution: [
        'The census: 44 nations, July 1944.',
        'The institutions: the IMF — guard of the payments system, lender when a country\u2019s balance threatens the whole; the IBRD (the World Bank\u2019s core) — reconstruction then development lending.',
        'Check the trade arm\u2019s separate ladder: GATT 1947 runs the rules until the WTO opens 1 January 1995 — 48 years.',
      ], figures: [{ caption: 'The trade ladder from GATT to the WTO with the 166-member marker.', svg: pol3DSol3({ aria: 'GATT 1947 to WTO 1995 with 48 year ruler and 166 members' }) }], answer: 'IMF and IBRD; 44 nations; payments-guard and development-lender.' },
    ] },
    { level: 'L4', questions: [
      { q: 'Run ONE claim from the debate table through both briefs: "Trade widens comparative advantage." Give the optimist\u2019s evidence, the critic\u2019s evidence, and the question each brief is actually answering.', solution: [
        'The optimist\u2019s evidence: the two-country grid\u2019s logic at planetary scale plus the poverty census — 1.16 billion people out at the 1.90-dollar line between 1990 and 2015.',
        'The critic\u2019s evidence: r > g (Piketty, 2013/2014) re-concentrates the gains where capital already sits; the elephant curve shows the squeezed developed-bottom; the rebase holds 811 million at the 3.00-dollar line.',
        'The questions: the optimist answers "did the poor get less poor" (levels), the critic answers "did the distribution hold fair" (shares) — different questions, both answerable yes for the same world.',
      ], figures: [{ caption: 'The two-country opportunity-cost grid — the logic the optimist brief scales up.', svg: pol3DSol1({ aria: 'Comparative advantage grid England Portugal opportunity costs' }) }], answer: 'Levels fall (1.16 billion out) while shares re-concentrate (r > g) — the briefs answer different questions.' },
      { q: 'Price the 1991 devaluation\u2019s political economy: why devalue FIRST and legislate SECOND, and what the sequence tells the reader about crisis-driven reform.', solution: [
        'Devaluation first: the reserves crisis forces the price signal immediately — the 1 and 3 July steps are the arithmetic of running out, not a doctrine.',
        'Legislation second: the 24 July statement converts the forced adjustment into a direction (liberalisation, privatisation, globalisation) — the doctrine rides the crisis.',
        'Hence the sequence teaches crisis-driven reform\u2019s shape: the market\u2019s emergency arithmetic opens the window, the statement builds through it — and the 65-year planning arc\u2019s end (NITI Aayog, 2015) shows the direction held.',
      ], answer: 'Crisis forces the price (1+3 July); the doctrine rides the window (24 July); the arc holds 65 years.' },
      { q: 'State precisely what stagflation broke and what it did NOT break, using the Phillips trade-off as the hinge.', solution: [
        'What it broke: the specific trade-off — demand-management bought employment at inflation\u2019s price; stagflation delivered both ills together (the October 1973 embargo, the crude price roughly quadrupling from about 3 to about 12 dollars by January 1974), so the toolkit\u2019s one lever moved both needles the wrong way.',
        'What it did NOT break: the General Theory\u2019s core (aggregate demand governs employment) — recessions still answered demand; what changed was the settlement\u2019s PRICE (its inflation cost), and the elections of 1979 and 1981 installed the answer.',
        'Hence the turn is a settlement-change, not a refutation: monetarism, privatisation, deregulation — and Williamson\u2019s ten instruments as the 1989 export edition.',
      ], answer: 'The trade-off broke (both ills together); demand-theory survived — the settlement changed, not the science.' },
    ] },
    { level: 'L5', questions: [
      { q: 'Separate the Kuznets curve (1955) from the elephant curve as optimism\u2019s frame and its audit.', solution: [
        'The Kuznets curve (1955) is the frame: development first widens inequality, then self-corrects as growth spreads — the promise that made the engine\u2019s export look self-repairing.',
        'The elephant curve is the audit: plotting the global distribution\u2019s income gains 1988-2008, it shows the emerging-middle and the global top rising while the developed-bottom flattens — the promise\u2019s data-refusal.',
        'Hence the pairing prices the debate\u2019s arc: Kuznets optimises the claim, the elephant reports the shares — and Piketty\u2019s r > g supplies the mechanism the audit needed.',
      ], answer: 'Kuznets promises self-correction; the elephant curve refuses the promise\u2019s data; r > g explains it.' },
      { q: 'Price the rebase honesty as an examination skill: two series, one headline. State the rule and apply it to a fresh case.', solution: [
        'The rule: when a statistical line is rebased, the new series cannot be spliced onto the old — carry both with their lines named, never report one as the other\u2019s continuation.',
        'Apply to the case at hand: the 1.90-dollar fall (35.6 to 10.0, 1.16 billion people out) is one series; the 3.00-dollar rebase (811 million, about 1 in 10, unchanged since 2019) is another — the honest answer names both.',
        'Fresh case: a poverty line revised upward by a richer-country basket would show MORE poor, not a worsening world — the direction of the rebase must be carried with the number.',
      ], answer: 'Never splice a rebase: name both lines, carry both censuses, state the rebase\u2019s direction.' },
    ] },
    { level: 'L6', questions: [
      { q: 'Design a fifth variant for the welfare map and defend its quadrant placement against the four existing models.', solution: [
        'Construct: a digital-delivery welfare model — universal identification, cash transfers targeted by real-time data, minimal in-kind services.',
        'Place it: state-led in delivery (the Nordic pole) but targeted in coverage (the Anglo-American pole) — the design sits BETWEEN quadrants, which is the argument for a fifth row.',
        'Defend against each: against Nordic — it refuses universal entitlements in kind; against Anglo-American — it refuses market-carried insurance; against Rhine — it bypasses the social partners; against East Asian — it is not growth-deferred.',
        'Hence the fifth variant earns its quadrant only if the map\u2019s axes (state role, targeting) gain a data-governance axis — the design exercise is really an axes-critique.',
      ], answer: 'Digital-delivery welfare sits between the poles; it earns a row only by adding a data-governance axis.' },
      { q: 'Reconcile r > g with the poverty fall: how can the return on capital outrun growth while 1.16 billion people cross the line? Construct the consistent position.', solution: [
        'Hold the two facts apart by the question each answers: the poverty census is LEVELS (who is below the line), r > g is SHARES (who holds the growth\u2019s distribution).',
        'Construct: growth can lift absolute incomes everywhere (the fall happens) while the surplus concentrates (the share polarises) — both true, because the fall measures the floor and r > g measures the tilt.',
        'Price the consistency-checks: the rebase honesty supports the floor\u2019s story (811 million remain at the higher line); the elephant curve supports the tilt\u2019s (the developed-bottom flat).',
        'Hence the reconciliation: the optimist owns the floor, the critic owns the tilt — a polity that wants both falling needs redistribution alongside growth, which is exactly the welfare chapter\u2019s design problem.',
      ], answer: 'Floor and tilt are different ledgers: levels fell 1.16 billion, shares tilted by r > g — both true, jointly demanding growth AND redistribution.' },
    ] },
  ] },
]

export const lessonPol3D: Lesson = {
  id: 'pol-political-economy-globalisation',
  number: '3.4',
  title: 'The Political Economy: Capitalism, the Welfare State and Globalisation',
  concepts: ['comparative advantage', 'the General Theory', 'the Beveridge report', 'Bretton Woods', 'stagflation', 'the Washington Consensus', 'the globalisation debate'],
  objectives: [
    'derive Ricardo\u2019s comparative advantage from the two-country grid and price the trade line',
    'walk the welfare settlement from the General Theory to the NHS with the five giants census',
    'compute the Bretton-Woods-to-WTO ladder and the 166-member census',
    'recompute the poverty fall (35.6 to 10.0, 1.89 to 0.74 billion) and keep the 3.00-dollar rebase honest',
    'place any policy bundle on the four-variants map and defend the placement',
    'run the optimist and critic briefs on the globalisation debate without collapsing them',
  ],
  prerequisites: ['pol-state-and-sovereignty', 'pol-rights-and-citizenship'],
  sources: ['pol-ch03-ground'],
  blocks: pol3DBlocks,
}
