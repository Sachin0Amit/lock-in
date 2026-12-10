/* part-wh703 — seat 7.3 'Capitalism, Socialism and the Century's Debate' (HSS RUN 12, task 12-3, orchestrator-written after the solo + fast-tier deaths landed empty — the sanctioned last resort)
 * Staged saves: helpers + figure functions first, then the body sections,
 * then quiz + exercises + the lesson export. The ch.6 hand-off is cashed in
 * at the open: the revolutions made citizens; the engines made classes. */
import type { Lesson, Block } from '../../../src/data/library/types'

const c73 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f73 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh7CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh7CTxt = (x: number, y: number, s: string, size = 13, color = c73.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f73}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh7CLine = (x1: number, y1: number, x2: number, y2: number, color = c73.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh7CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh7CRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh7CDot = (x: number, y: number, color = c73.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh7CPoly = (pts: string, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh7CArrow = (x1: number, y1: number, x2: number, y2: number, color = c73.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
/* amendment-16 step badge: light disc, dark ink, the colour on the ring */
const wh7CBadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c73.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f73}" font-size="11.5" fill="${c73.ink}" text-anchor="middle" font-weight="700">${n}</text>`

/* wh7C figure functions                                               */

/* F1 — the classical timeline: 1776 to 1846, to scale (7.5 px per year) */
const wh7CF1 = (): string => {
  const X = (year: number): number => 90 + (year - 1770) * 7.5
  const b: string[] = []
  b.push(wh7CLine(70, 190, 690, 190, c73.ink, 2.5))
  for (let y = 1770; y <= 1850; y += 10) {
    b.push(wh7CLine(X(y), 190, X(y), 196, c73.sep, 1.6))
    b.push(wh7CTxt(X(y), 218, `${y}`, 11, c73.mid))
  }
  const ev = [
    { yr: 1776, ring: c73.green, l1: 'Smith, The Wealth of Nations', above: true },
    { yr: 1798, ring: c73.amber, l1: 'Malthus, population versus subsistence', above: false },
    { yr: 1817, ring: c73.orange, l1: 'Ricardo, comparative advantage', above: true },
    { yr: 1839, ring: c73.teal, l1: 'the Anti-Corn Law League', above: false },
    { yr: 1846, ring: c73.red, l1: 'the Corn Laws repealed', above: true },
  ]
  ev.forEach((e, i) => {
    const x = X(e.yr)
    b.push(wh7CBadge(x, 190, `${i + 1}`, e.ring))
    const l1y = e.above ? 150 : 232
    const l2y = e.above ? 166 : 248
    b.push(wh7CTxt(x, l1y, e.l1, 12, c73.ink, 'middle', '600'))
    b.push(wh7CTxt(x, l2y, `${e.yr}`, 11.5, c73.mid))
  })
  return wh7CSvg(740, 260, 'The classical timeline, 1776 to 1846: Smith, Malthus, Ricardo, the Anti-Corn Law League and the repeal', b.join(''))
}

/* F2 — Owen's ledger: the working day and the New Lanark dates         */
const wh7CF2 = (): string => {
  const b: string[] = []
  const rows = [
    { label: 'the mill day Owen found', hours: 11, color: c73.ink, y: 58 },
    { label: 'the mill day Owen set', hours: 10.5, color: c73.green, y: 104 },
    { label: 'the eight-hour demand of 1810', hours: 8, color: c73.teal, y: 150 },
  ]
  rows.forEach((r) => {
    b.push(wh7CTxt(8, r.y + 14, r.label, 12, c73.ink, 'start', '600'))
    b.push(wh7CRect(190, r.y, r.hours * 20, 26, r.color, '', 0))
    b.push(wh7CTxt(190 + r.hours * 20 + 10, r.y + 18, `${r.hours} hours`, 11.5, c73.mid, 'start'))
  })
  b.push(wh7CLine(190, 36, 190, 188, c73.sep, 1.6))
  /* the right panel: the New Lanark dates */
  b.push(wh7CLine(500, 44, 500, 178, c73.sep, 2))
  b.push(wh7CBadge(500, 56, '1', c73.amber))
  b.push(wh7CTxt(516, 52, 'the eight-hour campaign begins', 12, c73.ink, 'start', '600'))
  b.push(wh7CTxt(516, 68, '1810', 11.5, c73.mid, 'start'))
  b.push(wh7CBadge(500, 118, '2', c73.green))
  b.push(wh7CTxt(516, 114, 'the Institute for the Formation', 12, c73.ink, 'start', '600'))
  b.push(wh7CTxt(516, 130, 'of Character opens, 1 January 1816', 12, c73.ink, 'start'))
  b.push(wh7CBadge(500, 168, '3', c73.teal))
  b.push(wh7CTxt(516, 164, 'no children under ten in the mills;', 12, c73.ink, 'start', '600'))
  b.push(wh7CTxt(516, 180, 'schooling urged to age 12', 11.5, c73.mid, 'start'))
  b.push(wh7CTxt(240, 214, 'hours to scale at 20 px per hour', 11, c73.mid))
  return wh7CSvg(740, 232, 'Owen’s ledger: the working day cut from 11 to 10.5 hours against the eight-hour demand of 1810, and the New Lanark dates', b.join(''))
}

/* F3 — the protest ladder: 1811 to 1838                                */
const wh7CF3 = (): string => {
  const b: string[] = []
  b.push(wh7CLine(370, 36, 370, 262, c73.sep, 2))
  const rungs = [
    { yr: '1811', l1: 'the Luddite machine-breaking begins', side: 'L', ring: c73.amber, y: 52 },
    { yr: '1812', l1: 'the Frame Breaking Act: death penalty', side: 'R', ring: c73.red, y: 90 },
    { yr: '1819', l1: 'Peterloo: the cavalry charge at St Peter’s Fields', side: 'L', ring: c73.red, y: 128 },
    { yr: '1824', l1: 'the Combination Acts repealed', side: 'R', ring: c73.green, y: 166 },
    { yr: '1834', l1: 'the Tolpuddle six transported', side: 'L', ring: c73.orange, y: 204 },
    { yr: '1838', l1: 'the People’s Charter: six points', side: 'R', ring: c73.green, y: 242 },
  ]
  rungs.forEach((r) => {
    const left = r.side === 'L'
    b.push(wh7CBadge(370, r.y, r.yr.slice(2), r.ring))
    b.push(wh7CTxt(left ? 352 : 388, r.y - 4, r.l1, 12, c73.ink, left ? 'end' : 'start', '600'))
    b.push(wh7CTxt(left ? 352 : 388, r.y + 12, r.yr, 11.5, c73.mid, left ? 'end' : 'start'))
  })
  return wh7CSvg(740, 288, 'The protest ladder, 1811 to 1838: Luddites, the Frame Breaking Act, Peterloo, the repeal, Tolpuddle, the Charter', b.join(''))
}

/* F4 — the petition bars: 1839, 1842, and the claimed 1848 count       */
const wh7CF4 = (): string => {
  const b: string[] = []
  const base = 300
  const bars = [
    { x: 150, millions: 1.25, color: c73.green, label: 'June 1839', value: 'over 1.25 million' },
    { x: 340, millions: 3.3, color: c73.green, label: '1842', value: '3.3 million' },
    { x: 530, millions: 5, color: c73.amber, label: '1848', value: 'the claimed 5 million' },
  ]
  bars.forEach((r) => {
    const h = r.millions * 52
    if (r.millions === 5) {
      b.push(`<rect x="${r.x}" y="${base - h}" width="90" height="${h}" rx="4" fill="none" stroke="${r.color}" stroke-width="2.4" stroke-dasharray="7 5"/>`)
    } else {
      b.push(wh7CRect(r.x, base - h, 90, h, r.color, '', 0))
    }
    b.push(wh7CTxt(r.x + 45, base - h - 10, r.value, 11.5, r.millions === 5 ? c73.amber : c73.ink, 'middle', '700'))
    b.push(wh7CTxt(r.x + 45, base + 20, r.label, 12, c73.ink, 'middle', '600'))
  })
  b.push(wh7CLine(110, base, 660, base, c73.ink, 2.5))
  b.push(wh7CTxt(110, 340, '52 px = one million signatures', 11, c73.mid, 'start'))
  b.push(wh7CTxt(110, 30, 'the three great petitions, to scale', 12, c73.ink, 'start', '700'))
  b.push(wh7CTxt(110, 48, 'the 1842 petition was about a third of Britain’s adults', 11.5, c73.mid, 'start'))
  return wh7CSvg(740, 356, 'The petition bars to scale: over 1.25 million in 1839, 3.3 million in 1842, and the claimed five million of 1848 drawn as an outline', b.join(''))
}

/* F5 — the Manifesto-to-Kapital span, with the First International     */
const wh7CF5 = (): string => {
  const b: string[] = []
  const x0 = 140, x1 = 540
  const pxPerYear = (x1 - x0) / 19
  b.push(wh7CRect(x0, 128, x1 - x0, 22, c73.panel, '', 0))
  b.push(wh7CLine(x0, 128, x0, 150, c73.red, 3))
  b.push(wh7CLine(x1, 128, x1, 150, c73.orange, 3))
  b.push(wh7CBadge(x0, 106, 'A', c73.red))
  b.push(wh7CBadge(x1, 106, 'B', c73.orange))
  b.push(wh7CTxt(x0, 66, 'the Manifesto,', 12, c73.ink, 'middle', '700'))
  b.push(wh7CTxt(x0, 82, 'February 1848, London', 11.5, c73.mid))
  b.push(wh7CTxt(x1, 66, 'Das Kapital,', 12, c73.ink, 'middle', '700'))
  b.push(wh7CTxt(x1, 82, 'volume one, 1867', 11.5, c73.mid))
  b.push(wh7CTxt((x0 + x1) / 2, 178, '19 years between the two books', 12, c73.ink, 'middle', '700'))
  const xi = x0 + 16 * pxPerYear
  b.push(wh7CBadge(xi, 214, 'C', c73.teal))
  b.push(wh7CTxt(xi + 22, 219, 'the First International, 1864', 11.5, c73.ink, 'start'))
  b.push(wh7CArrow(x1 + 6, 139, 690, 139, c73.sep, 2))
  b.push(wh7CTxt(660, 108, 'Marx dies in London, 1883', 11.5, c73.ink, 'middle', '600'))
  b.push(wh7CTxt(660, 158, '16 years after Kapital', 11, c73.mid, 'middle'))
  b.push(wh7CTxt(140, 240, 'the span to scale: 320 px = 19 years', 11, c73.mid, 'start'))
  return wh7CSvg(740, 254, 'The Manifesto to Kapital span: February 1848 to 1867 is 19 years, with the First International of 1864 on the span and Marx\u2019s death in 1883 beyond it', b.join(''))
}

/* F6 — the Reform Acts stair: 1832, 1867, 1884                          */
const wh7CF6 = (): string => {
  const b: string[] = []
  const steps = [
    { x: 100, top: 170, yr: '1832', l1: 'the Great Reform Act', l2: 'Old Sarum gone; the industrial', l3: 'towns enter Parliament', ring: c73.green },
    { x: 300, top: 120, yr: '1867', l1: 'the Second Reform Act', l2: 'the urban vote widens', l3: 'in the cities', ring: c73.teal },
    { x: 500, top: 70, yr: '1884', l1: 'the Third Reform Act', l2: 'the rural vote follows', l3: 'the counties join', ring: c73.amber },
  ]
  steps.forEach((s, i) => {
    const yBase = 200
    b.push(wh7CRect(s.x, s.top, 160, yBase - s.top, c73.panel, '', 0))
    b.push(wh7CLine(s.x, s.top, s.x + 160, s.top, s.ring, 3))
    b.push(wh7CBadge(s.x + 24, s.top - 14, `${i + 1}`, s.ring))
    b.push(wh7CTxt(s.x + 44, s.top - 9, s.yr, 14, c73.ink, 'start', '700'))
    b.push(wh7CTxt(s.x + 80, yBase + 22, s.l1, 12, c73.ink, 'middle', '600'))
    b.push(wh7CTxt(s.x + 80, yBase + 40, s.l2, 11.5, c73.mid, 'middle'))
    b.push(wh7CTxt(s.x + 80, yBase + 56, s.l3, 11.5, c73.mid, 'middle'))
    if (i < 2) b.push(wh7CArrow(s.x + 160, s.top + 14, s.x + 200, s.top + 14, c73.sep, 2))
  })
  return wh7CSvg(740, 268, 'The Reform Acts stair: 1832, 1867 and 1884, each step widening the vote', b.join(''))
}

/* ================= OPENING ================= */
const openingBlocks: Block[] = [
  { kind: 'para', text: 'Seat 7.1 built the engines and seat 7.2 walked the streets they filled; this seat is the argument about what both of them made. Between the founding text of the market and the founding text of the socialist critique lie exactly 72 years: Smith’s An Inquiry into the Nature and Causes of the Wealth of Nations appeared in 1776 and the Manifesto of the Communist Party came off a London press in February 1848, and 1848 − 1776 = 72. Every voice you will meet in this lesson stands somewhere on the line between those two books. Some wrote the market’s grammar, some counted its casualties, some marched against it, and two of them tried to explain it as a system whose replacement they considered inevitable. The century’s whole political argument — the one the GS-I register prices as ‘political philosophies like Communism, Capitalism, Socialism — their forms and effect on society’ — is the story of that line.' },
  { kind: 'para', text: 'What was the argument actually about? Three questions, asked again and again as the factory system spread. First, ownership: who commands the engines, the mills and the capital that drive them. Second, distribution: who keeps the product, and on what rule — wages bargained in the market, hours set by law, or the value of the work itself. Third, the state’s duty: whether government should stand aside so the market can work, or step in so the workers can live. The answers define the century’s camps: the classical economists built the case for standing aside, Owen built the case that humane management pays, the Chartists demanded the vote as the instrument to change the rules, and Marx and Engels argued the rules themselves were the problem.' },
  { kind: 'callout', tone: 'historical', title: 'The words were young', text: 'A small honesty about vocabulary: the century’s quarrel outran its dictionary. In 1776 Smith never spoke of ‘capitalism’ — the word hardened decades later, and the thinkers of the 1830s and 1840s usually said ‘the capitalist class’ or ‘the masters’. ‘Socialism’ and ‘communism’ were likewise young words in 1848, brand-new labels for grievances and hopes that were already decades old. When you meet the labels in an exam question, date the ideas, not just the nouns.' },
  { kind: 'para', text: 'The exam stakes are explicit. UPSC GS-I carries the line about industrial revolution and political philosophies — their forms and their effect on society — and expects the arc from Smith through Owen to Marx with dates and consequences. AP World History: Modern prices the same ground as topics 5.7 (Economic Developments and Innovations in the Industrial Age) and 5.8 (Reactions to the Industrial Economy), and NCERT’s class XI Theme 9 and class X chapter 4 teach the factory system and its critics in almost exactly this order. Read the figures the way the prose reads them: F1 sets the books on one timeline, F2 weighs Owen’s hours, F3 climbs the protest ladder rung by rung, F4 puts the three petitions side by side to scale, F5 measures the span between the Manifesto and Kapital, and F6 walks the Reform Acts stair.' },
  { kind: 'para', text: 'Watch one thread through the whole seat: every camp in this argument believed it was describing the SAME factory world, and the disagreement was about what to do with the description. The classical economists saw self-correcting markets; Owen saw books he could rebalance; the Chartists saw a Parliament they could not reach; Marx and Engels saw a system with a replacement already growing inside it. By the end of the lesson you should be able to state each description in one sentence, date its founding document, and name the one reform it actually won — because that is precisely what the exam registers ask: the forms of the philosophies, and their effect on society.' },
  { kind: 'figure', caption: 'The classical timeline, 1776 to 1846 — Smith, Malthus, Ricardo, the League and the repeal on one axis', svg: wh7CF1() },
]

/* ================= SECTION 1 — the classical voice ================= */
const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'The classical voice' },
  { kind: 'para', text: 'Adam Smith published the Wealth of Nations in 1776, the year of the American Declaration, and its argument was as radical in economics as Jefferson’s was in politics. The division of labour — Smith’s famous pin factory, where ten workers specialising in eighteen operations could make tens of thousands of pins a day — multiplies output; the market, guided by what he called the invisible hand, coordinates the specialisations without any master plan; and free trade lets each nation buy cheap rather than make dear. The book’s political claim followed: where the state cannot know, the market can coordinate. For the next seventy years this was the growing science’s centre of gravity, and its students filled the chairs and the ministries.' },
  { kind: 'para', text: 'Twenty-two years after Smith came the century’s gloomiest arithmetic: Thomas Malthus’s Essay on the Principle of Population, 1798 (1798 − 1776 = 22). Population, Malthus argued, grows geometrically — doubling where food can only grow arithmetically — so misery and vice must check any real advance in wages beyond subsistence. The essay was written against the optimistic rationalists, but it landed on the factory world like a verdict: wages could not be raised by will, only held down by arithmetic. The honest clause belongs here: Malthus’s arithmetic was later shown to fit neither agriculture nor the actual nineteenth century, but in its own decade it was read as a licence for inaction — the poor law reformers of the 1830s leaned on it openly.' },
  { kind: 'para', text: 'David Ricardo completed the kit in 1817 (1817 − 1776 = 41) with the Principles of Political Economy and Taxation. From him the century took comparative advantage — even a nation worse at making everything gains from trading at what it does least badly — along with the theory of rent and the iron-willed model of wages gravitating to subsistence. Ricardo’s method was abstract in a way Smith’s never was: markets became systems of equations long before they were photographed. Together the three books gave the manufacturers a complete grammar: production multiplies, population checks, trade enriches, and the state that interferes only slows the machine.' },
  { kind: 'para', text: 'The kit went into power on one specific question: the Corn Laws, the tariffs that kept grain dear for the landowners’ benefit and bread dear for everyone else. The Anti-Corn Law League was formed in Manchester in 1839 — a city of manufacturers, as its enemies said — and campaigned with the century’s new tools: mass meetings, penny postage, statistics and free-trade pamphlets by the million. Repeal came in June 1846 (1846 − 1839 = 7), carried by a Conservative prime minister, Robert Peel, against his own party’s greater half. Cheap bread was the promise; free trade was the doctrine; and the manufacturers had shown that a doctrine could be made law by organisation. F1 puts the five moments of the classical voice on one axis.' },
]

/* ================= SECTION 2 — the humane count ================= */
const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'The humane count: Owen’s ledger' },
  { kind: 'para', text: 'Robert Owen answered the classical grammar with a bookkeeper’s counter-argument. He was no outsider: he was a working proprietor, the partner running the New Lanark cotton mills on the Clyde from 1800, responsible for roughly a thousand workers and their children. His campaign began from the 1810 eight-hour-day demand (1816 − 1810 = 6 years to his showpiece institute), and its arithmetic was blunt: the mill day Owen found ran eleven hours, the day he set ran ten and a half, and the demand he carried to the rest of the trade was eight. Every hour cut, he insisted, must be paid for by order, cleanliness and schooling rather than by output.' },
  { kind: 'para', text: 'The New Lanark ledger, in the numbers this seat pins: the working day cut from 11 hours to 10.5; no children under ten admitted to the mills at all; the Institute for the Formation of Character opened on 1 January 1816 — a school and hall at the centre of the village — with parents urged to keep children in school until twelve, night classes for the older ones, and the village inspected as a factory would be. None of it was charity in Owen’s own account of it: he reported that the mill’s profits survived the reforms, and the mills’ books were his proof. This is why New Lanark matters more than its size: it is the century’s standing experiment that kindness and balance-sheets could agree.' },
  { kind: 'example', title: 'Reading Owen’s cut honestly', steps: [
    'The day Owen found: 11 hours — the standard cotton-mill shift of the 1800s.',
    'The day Owen set: 10.5 hours — a cut of half an hour, small on paper.',
    'The demand he carried: 8 hours — the number the movement would chase for the next century.',
    'So, the ladder: 11 → 10.5 achieved, 8 demanded — reform measured from the mill’s own baseline.',
    'Hence, Owen’s case: the half hour proved the principle; the eight hours set the horizon.',
  ], answer: '11 → 10.5 achieved, 8 demanded: the half-hour cut proved the principle, the eight-hour demand set the horizon' },
  { kind: 'para', text: 'The limits were as instructive as the wins. Owen’s money went to grander schemes — the cooperative settlements, and the American colony he launched in the mid-1820s, which failed within a few years and took much of his fortune with it — and his paternalism aged badly: the same man who banned child labour ran the village as its unquestioned proprietor. What survived was the machinery of his argument: the cooperatives that grew from his ideas, the union congress his disciples convened in 1834, and above all the demonstration effect — F2’s ledger — that a factory could run humane and profitable at once. The utopians who followed, the Fourierists and the Saint-Simonians on the continent, argued from designs; Owen had argued from a payroll, which is why employers read him whether they liked him or not.' },
  { kind: 'para', text: 'Reception is the test of an economic argument, and the classical kit passed it quickly: its students staffed the boards of trade, its phrases filled the manufacturers’ petitions, and its authority was invoked whenever Parliament proposed to inspect a mill or shorten a child’s day. That is the kit’s second life — as a charter of non-interference. The honest reading keeps both halves in view: the same free-trade case that broke the Corn Laws’ bread tax also argued, with Ricardo’s wage arithmetic, that minimum-wage laws could not help the poor. An argument can be true, useful and hard all at once, and the century never stopped arguing about which half was which.' },
  { kind: 'figure', caption: 'Owen’s ledger — the working day cut from eleven hours to ten and a half against the eight-hour demand of 1810, with the New Lanark dates', svg: wh7CF2() },
]

/* ================= SECTION 3 — the protest ladder ================= */
const sec3Blocks: Block[] = [
  { kind: 'heading', text: 'The protest ladder' },
  { kind: 'para', text: 'The ladder’s first rung was swung, not written. In 1811 the Luddite raids began in the Nottingham stocking and frame trades: workshops entered by night, frames smashed by hammers, the attackers masked and sworn. Parliament answered in 1812 with the Frame Breaking Act making machine-breaking a capital crime — and with 12,000 troops policing the Midlands, more than Wellington was then commanding in the Peninsula. Read the Luddites honestly: they were not anti-technology theorists; they were hand workers whose piece rates collapsed as the frames spread, and the machine was the visible handle of a price they could not otherwise touch. The act hanged a few and stopped none of the frames.' },
  { kind: 'para', text: 'The second rung was political, and it ended in blood. On 16 August 1819 a crowd of around 60,000 filled St Peter’s Fields in Manchester — families in their best clothes, banners reading for universal suffrage — to hear the radical orator Henry Hunt. The local magistrates ordered the yeomanry to arrest Hunt from the platform; the cavalry charged through the packed crowd; the estimates this seat pins run from eleven to eighteen dead and four hundred to seven hundred injured. The crowd’s name for it did the century’s work: Peterloo, coined in contempt of the fields at Waterloo four years on. Within months Parliament passed the Six Acts, tightening meetings and the press — the state’s first answer to the protest was repression, and the memory of Peterloo radicalised a generation.' },
  { kind: 'para', text: 'The third rung was organisational. From 1799 and 1800 the Combination Acts had made collective bargaining itself effectively criminal; the repeal of 1824 (1824 − 1800 = 24 years of illegality) legalised unions — and the strike waves that followed briefly frightened the legislators into partial re-criminalisation in 1825, but the principle had escaped. Ten years on came the movement’s martyrdom: at Tolpuddle in Dorset in 1834, six farm labourers were sentenced to seven years’ transportation to Australia for swearing secret oaths in a friendly society. The campaign that followed — mass meetings, a huge petition, the march on the Home Office — won their pardon by 1836 (1836 − 1834 = 2), and the six came home heroes. The lesson the unions took: legality must be won publicly, and solidarity organised is solidarity defended.' },
  { kind: 'para', text: 'Climb the whole ladder and its shape is the century’s political education: from smashing frames (1811), to demanding the vote in the open (1819), to organising legally (1824), to the martyrdom that proved publicity was protection (1834), to a national charter (1838) — 1811 to 1838 is 27 years from hammers to a written programme. F3 draws it as six rungs. What changed along the way was not grievance but method: each generation learned that the state responds to organised, visible, legal pressure far more reliably than to sabotage or to crowds alone. That lesson, more than any single event, is what made the Chartism of the next section possible.' },
  { kind: 'para', text: 'Read the ladder against the state’s replies and a second pattern appears: every rung produced a law, and every law taught the movement something about the law’s limits. The Frame Breaking Act made a martyr’s death out of a broken machine; the Six Acts after Peterloo made the platform and the press expensive; the Tolpuddle sentence made secrecy look dangerous and publicity look protective. Each reply bought quiet and cost legitimacy, and the movement’s next generation — the Chartists of section 4 — inherited both the quiet and the lesson: organise openly, petition massively, and make the state answer in public.' },
  { kind: 'figure', caption: 'The protest ladder — six rungs from the Luddite frames of 1811 to the People’s Charter of 1838', svg: wh7CF3() },
]

/* ================= SECTION 4 — the Charter and the petitions ================= */
const sec4Blocks: Block[] = [
  { kind: 'heading', text: 'The Charter and the petitions' },
  { kind: 'para', text: 'The People’s Charter of 1838 was the workers’ answer to the Reform Act of 1832 that had enfranchised the middle class and left them outside. Its six points were simple enough to print on a card: manhood suffrage, the secret ballot, no property qualification for members of Parliament, payment of members, equal constituencies, and annual parliaments. Five of the six aimed at making Parliament describable by the whole working population rather than the propertied tenth; only annual parliaments carried the old radical impatience. The Charter was drawn up by the London Working Men’s Association and carried into the country by orators and newspapers — above all the Northern Star of Feargus O’Connor — and it became the first national, mass, working-class political movement: Chartism.' },
  { kind: 'para', text: 'Chartism petitioned Parliament three times, and the three petitions tell its whole life. In June 1839 the first came down to the House with over 1.25 million signatures and was rejected without a hearing; the agitation that followed produced risings that were easily put down. In 1842 came the giant: 3.3 million signatures — about a third of Britain’s adult population, and well over two and a half times the first — rejected again; the same year’s strike wave spread across the manufacturing districts as far as the government treated it as insurrection. In 1848, the year of revolutions in Europe, the third petition was claimed at five million; the counting that followed exposed the claim as wildly inflated, and the movement’s credibility died on the same day its monster meeting was dissolved in the rain at Kennington Common.' },
  { kind: 'callout', tone: 'warn', title: 'The counting lesson', text: 'The 1848 petition is a standing lesson in verification: a figure announced is not a figure established. When the clerks counted, the claimed five million came to far less, duplicate and comic entries included — and the press made the mockery of the count the obituary of the whole movement. Whenever an exam question offers a signature count, ask whether it was the claim or the certified number.' },
  { kind: 'para', text: 'Why did Chartism fail? Partly the state’s answer — troops at every monster meeting, O’Connor and other leaders jailed, the press taxed and watched — and partly the movement’s own split between ‘moral force’ and ‘physical force’ factions that let opponents paint it as insurrection. Partly, too, the economy: the mid-1840s recovery and cheap bread after 1846 took the edge off the grievance. But the honest clause of this seat belongs in section 6: five of the six points became law within the century — the ballot in 1872, payment of members in 1911, the property qualification and the unequal constituencies dismantled step by step — so the Charter failed as a campaign and succeeded as a programme. F4 puts the three petitions side by side, to scale, with the 1848 bar drawn as an outline because its count did not hold.' },
  { kind: 'para', text: 'Notice too what the petitions built besides signatures: a national organisation that did not exist before them. To gather millions of names the movement needed local societies in every manufacturing town, a newspaper of its own, travelling lecturers, and a central office that could count and collate — the machinery of a mass party, assembled two decades before either major party built anything comparable. The monster meetings were its ceremonies, the Northern Star its common text, and the three petitions its proof of scale. When the 1848 count discredited the claim, that machinery — not the numbers — was what survived, and later movements from the trade unions to the suffrage campaigns would borrow it piece by piece.' },
  { kind: 'figure', caption: 'The petition bars — over 1.25 million signatures in June 1839, 3.3 million in 1842, and the claimed five million of 1848 drawn as an outline, with the honest clause in the caption text', svg: wh7CF4() },
]

/* ================= SECTION 5 — the socialist answer ================= */
const sec5Blocks: Block[] = [
  { kind: 'heading', text: 'The socialist answer' },
  { kind: 'para', text: 'In London, in late 1847, a small league of émigré craftsmen — the Communist League, successor to the League of the Just — commissioned two young German radicals to write down its programme. Karl Marx, aged twenty-nine, and Friedrich Engels, twenty-seven, delivered it in six weeks of compressed argument, and the pamphlet came off the press in February 1848 — days before the Paris rising that set half of Europe alight. The Manifesto of the Communist Party is barely fifty pages, and it argues in three moves: all recorded history is the history of class struggle; the modern bourgeoisie, having built the world market and the factories, has simplified the classes into bourgeoisie and proletariat; and the proletariat, organised, is the class that ends class rule. Ten short measures — progressive taxation, free schooling, the abolition of child factory labour among them — sketch what its authors expected a workers’ state to begin with.' },
  { kind: 'callout', tone: 'insight', title: 'The debate in one line', text: 'Where Owen said reform the workplace and prove it pays, and the Chartists said reform the vote and the rest follows, Marx and Engels said the workplace and the vote are the same question: control of production decides everything else. That is the century’s argument in one line — and it is why this seat puts them on one timeline.' },
  { kind: 'para', text: 'The year chose against them. The revolutions of 1848 — Paris in February, the German states in March, Vienna, Milan, Budapest — were crushed or diluted within eighteen months, and the Manifesto’s prophecy of imminent proletarian revolution outran its decade by a century. Marx spent the rest of his life in London exile, in the British Museum’s reading room, rebuilding the argument as economic analysis. The workers’ international he helped found in 1864 — the International Working Men’s Association, 1864 − 1848 = 16 years after the pamphlet — gathered the British unions and the continental émigrés under one roof for a dozen quarrelsome years, and dissolved amid the quarrel between Marx’s followers and Bakunin’s. The prophecy had failed twice; the analysis was still to come.' },
  { kind: 'para', text: 'That analysis arrived in 1867: the first volume of Das Kapital (1867 − 1848 = 19 years between the two books, the span F5 draws). Its core claim was surplus value: the wage buys the worker’s capacity to labour, but the hours bought yield more value than the wage costs, and that difference — appropriated by the owner of the mills and machines — is profit. Whatever one makes of the claim, it named the factory world of seat 7.2 in economic grammar: the Chadwick table explained as an accounting category. Marx died in London on 14 March 1883 (1883 − 1867 = 16 years after his book), with volumes two and three unpublished; Engels edited them from the notes. By then German social democracy was reading Kapital in its study circles, and the century’s second half had its complete critique of the system its first half built.' },
  { kind: 'para', text: 'Set the socialist answers side by side and the century’s ‘forms’ register takes shape, exactly as the GS-I line asks. Owenite socialism was cooperative and experimental: model villages, unions, bazaars, the belief that environment makes character. Chartist socialism was political: the vote first, the economy later. Marxian socialism was analytical: production relations first, politics as their shadow. Engels’s own book of 1845, built on his Manchester years, carried the factory world of seat 7.2 into the argument — the condition-of-England question with German thoroughness. The three forms disagreed with each other as sharply as they disagreed with the classical kit, which is why ‘socialism’ in an exam answer always needs a date and a surname attached.' },
  { kind: 'figure', caption: 'The Manifesto-to-Kapital span — February 1848 to 1867 is 19 years, with the First International of 1864 on the span and Marx’s death in 1883 beyond it', svg: wh7CF5() },
]

/* ================= SECTION 6 — the debate's slow wins ================= */
const sec6Blocks: Block[] = [
  { kind: 'heading', text: 'The debate’s slow wins' },
  { kind: 'para', text: 'While the pamphleteers argued, Parliament climbed a stair of its own. The Great Reform Act of 1832 abolished the rotten boroughs — Old Sarum’s seven voters were giving two members to Parliament while Manchester had none — and let the great industrial towns elect members; the electorate grew by roughly half, to about one in five adult men. The Second Reform Act of 1867 (1867 − 1832 = 35 years on) doubled the franchise again in the towns; the Third of 1884 (1884 − 1867 = 17 more years) brought the rural labourer inside. F6 draws the stair. Read it with the Charter in mind: the steps are exactly the Chartists’ first point, arriving at the pace Parliaments concede rather than the pace crowds demand.' },
  { kind: 'para', text: 'The other wins arrived the same way. The secret ballot came in 1872 and payment of members in 1911 — two more Charter points — while the property qualification faded under reform after reform. Factory law tightened the way the 1833 act had begun it: the Ten Hours Act of 1847 for women and the young, the mines acts that followed, the inspectors multiplying from the first four. Unions, legal since 1824 and defended since the Tolpuddle pardon, gained full legal standing in the 1870s and grew into the New Model unions of the skilled trades from 1851. None of this came from one victory; all of it came from pressure repeated — petitions, inspectors, strikes, elections — which is the century’s own answer to the question of how arguments become laws.' },
  { kind: 'para', text: 'The honest ledger of the whole debate, in the GS-I register’s own terms — the forms and effects on society: capitalism’s forms evolved from laissez-faire toward regulated, inspected, taxed industry, and its effects ran both ways at once — cheaper goods, railways, a doubled population and the first urban majority on one side; the Chadwick table, the cholera years and the protest ladder on the other. Socialism’s forms evolved from Owen’s model villages through the Charter’s politics to Marx’s analysis and the mass parties of the century’s end; its effects by 1900 were unions, ballots, school laws and the expectation that the state owes its weakest a floor. The century did not settle the argument; it built the institutions in which the argument has been conducted ever since.' },
  { kind: 'para', text: 'And the argument travelled. While Britain debated, the engines went multinational and military — Germany’s customs union and railways, America’s Waltham system, Japan’s state mills, and the arms industries that made the Crimean ledger and the Sedan funnel — and the industrial powers turned the tools on the world. That is the next seat’s subject, and it is why the bridge matters: the debate of this lesson defined what the industrial world owed its workers at home, and seat 7.4 shows what the same industrial engine cost the world abroad. The exam register closes the seat: GS-I’s political-philosophies line, AP 5.7 and 5.8, NCERT Theme 9’s own closing pages — all three expect you to state the debate, date its books, and price its slow wins.' },
  { kind: 'example', title: 'The slow wins, priced as arithmetic', steps: [
    'The Charter’s six points, 1838: suffrage, ballot, no property qualification, payment, equal constituencies, annual parliaments.',
    'Now, the ballot lands in 1872 — 1872 − 1838 = 34 years after the Charter.',
    'Then, payment of members lands in 1911 — 1911 − 1838 = 73 years, and 1911 − 1872 = 39 years after the ballot.',
    'So, the movement that failed in its decade saw its programme arrive across three generations.',
    'Hence, the slow wins are slow by decades, not years — which is why every camp in this lesson organised for the long run.',
  ], answer: 'the ballot 34 years after the Charter, payment of members 73 years after — the slow wins priced in decades' },
  { kind: 'para', text: 'One more honesty closes the seat: the slow wins were not a gift from the victorious camps to the defeated ones — they were a settlement imposed by the same pressure the protest ladder built. Reform acts followed crowds; factory law followed inspectors and strikes; the ballot followed the fear that bribed constituencies would corrupt an expanding electorate. The debate’s effect on society, in the GS-I register’s phrase, is exactly this double entry: the philosophy books changed what could be argued, and the organised pressure changed what could be refused. Keep both entries in mind when you price any ‘form and effect’ question — and then carry the same eye abroad, where seat 7.4 shows the industrial engine working on a world that had never been consulted.' },
  { kind: 'figure', caption: 'The Reform Acts stair — 1832, 1867 and 1884, each step widening the vote the Chartists demanded in 1838', svg: wh7CF6() },
]

/* ================= TERMS ================= */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'the invisible hand', def: 'Smith’s 1776 name for market coordination: buyers and sellers serving needs they never intended to serve, without a master plan.' },
    { term: 'comparative advantage', def: 'Ricardo’s 1817 result: even a nation worse at making everything gains by trading at what it does least badly.' },
    { term: 'the Anti-Corn Law League', def: 'the Manchester manufacturers’ organisation of 1839 whose campaign made free trade law in June 1846.' },
    { term: 'the Institute for the Formation of Character', def: 'Owen’s school and hall at New Lanark, opened 1 January 1816 — the showpiece of humane management that paid.' },
    { term: 'Peterloo', def: 'the cavalry charge of 16 August 1819 on a crowd of about 60,000 at St Peter’s Fields, Manchester; eleven to eighteen dead, four hundred to seven hundred injured.' },
    { term: 'the Combination Acts', def: 'the statutes of 1799 and 1800 that criminalised collective bargaining, repealed in 1824 after 24 years of illegality.' },
    { term: 'the People’s Charter', def: 'the six-point programme of 1838 — suffrage, ballot, no property qualification, payment of members, equal constituencies, annual parliaments.' },
    { term: 'the Communist Manifesto', def: 'the Communist League’s programme written by Marx and Engels, printed in London in February 1848.' },
    { term: 'the First International', def: 'the International Working Men’s Association, founded 1864 — the first organisation of workers across borders.' },
  ] },
]

/* ================= FORMULA CARDS ================= */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the book intervals', latex: '1798 - 1776 = 22, \\quad 1817 - 1776 = 41', note: 'Malthus twenty-two years after Smith; Ricardo forty-one — the classical kit assembled inside one lifetime.' },
  { kind: 'formula', name: 'the protest half-century', latex: '1838 - 1811 = 27', note: 'from the Luddite frames to the People’s Charter in 27 years — method changed, grievance did not.' },
  { kind: 'formula', name: 'the petition ladder', latex: '1.25 < 3.3 \\ll 5', note: 'millions of signatures: June 1839, 1842 (about a third of Britain’s adults), and the claimed 1848 five — the count that failed verification is the honest clause.' },
  { kind: 'formula', name: 'the Manifesto-to-Kapital span', latex: '1867 - 1848 = 19', note: 'the pamphlet to the analysis: 19 years, with the First International at 1864 = 1848 + 16 on the span.' },
  { kind: 'formula', name: 'the Reform Acts stair', latex: '1867 - 1832 = 35, \\quad 1884 - 1867 = 17', note: 'the vote widened in three steps across 52 years — the Chartists’ first point at Parliament’s pace.' },
]

/* ================= QUIZ ================= */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check the century’s argument', items: [
    { q: 'Which pairing states Owen’s New Lanark experiment most exactly?',
      options: [
        'A charity colony funded by the state, with the eight-hour day imposed by law in 1810',
        'Robert Owen’s own mills at New Lanark: the day ran 11 hours, then 10.5, children under ten barred, and the Institute opened 1 January 1816',
        'A trade union campaign of 1834 that won the eight-hour day in the cotton mills',
        'A cooperative settlement in America that proved profit and reform could not combine',
      ], answer: 1,
      explain: 'Owen was a partner at New Lanark from 1800: the mill day he found was 11 hours, he set 10.5, barred children under ten, opened the Institute on 1 January 1816 (six years after the 1810 eight-hour campaign), and claimed the books proved it paid. The American colony came later and failed; no law imposed eight hours in 1810.' },
    { q: 'The Communist Manifesto entered the world in which year and circumstance?',
      options: [
        'Paris, 1794, as the Jacobins’ economic programme',
        'Manchester, 1839, as the Chartists’ first petition',
        'Berlin, 1867, as the first volume of Das Kapital',
        'London, February 1848 — the Communist League’s programme, printed as the Manifesto of the Communist Party',
      ], answer: 3,
      explain: 'The League (its Second Congress, London, late 1847) commissioned Marx and Engels; the pamphlet was printed in London in February 1848, days before the Paris rising. Kapital came 19 years later in 1867; the Chartists petitioned, they did not commission it.' },
    { q: 'Which statement prices the three Chartist petitions correctly?',
      options: [
        '1839 about 1.25 million; 1842 about 3.3 million, roughly a third of Britain’s adults; 1848 claimed 5 million, discredited when counted',
        'all three gathered under one million signatures each',
        '1839 about 5 million; 1842 about 3.3 million; 1848 about 1.25 million',
        'the petitions never reached Parliament and were burned unread',
      ], answer: 0,
      explain: 'The June 1839 petition carried over 1.25 million signatures; the 1842 petition 3.3 million — the largest, about a third of the adult population; the 1848 claim of five million collapsed when the count was verified. All three petitions reached Parliament; the first two were rejected, the third buried under the count scandal.' },
    { q: 'Peterloo, 16 August 1819, is best described as —',
      options: [
        'a factory strike broken by soldiers at a mill gate in Manchester',
        'a naval mutiny named after Waterloo by the sailors’ press',
        'Peterloo — the cavalry charge of 16 August 1819 on about 60,000 reform demonstrators at St Peter’s Fields, eleven to eighteen dead, four hundred to seven hundred injured',
        'the battle where Napoleon III surrendered in 1870',
      ], answer: 2,
      explain: 'St Peter’s Fields, Manchester: a reform meeting of around 60,000 — banners for universal suffrage, Henry Hunt on the platform — charged by the yeomanry; the estimates run eleven to eighteen dead, four hundred to seven hundred injured. The name mocked Waterloo. Napoleon III surrendered at Sedan, 1870.' },
    { q: 'The Corn Laws were repealed in which year, and by which organised force?',
      options: [
        '1839, by the Tory squires who had grown tired of tariffs',
        '1846, after seven years of the Anti-Corn Law League’s campaign — formed in Manchester in 1839 — carried by Peel against most of his own party',
        '1848, as one of the Chartists’ six points granted after the monster meeting',
        '1867, as part of the Second Reform Act’s settlement',
      ], answer: 1,
      explain: 'The League was formed in Manchester in 1839; repeal came in June 1846 (1846 − 1839 = 7) under Peel, splitting his party. The Chartists demanded the vote, not the tariff; the Second Reform Act was 1867 and about seats and voters.' },
  ] },
]

/* ---- solution figures (inside the exercises) ---- */

/* S1 — the 22-and-41 book bars: Malthus and Ricardo after Smith       */
const wh7CS1 = (): string => {
  const b: string[] = []
  b.push(wh7CTxt(60, 40, 'Smith, 1776', 12, c73.ink, 'start', '700'))
  b.push(wh7CLine(60, 50, 60, 170, c73.sep, 2))
  b.push(wh7CRect(60, 62, 22 * 12, 24, c73.amber, '', 0))
  b.push(wh7CTxt(60 + 22 * 12 + 12, 79, '1798 · Malthus', 11.5, c73.ink, 'start', '600'))
  b.push(wh7CTxt(64, 55, '22 years', 11, c73.mid, 'start'))
  b.push(wh7CRect(60, 122, 41 * 12, 24, c73.orange, '', 0))
  b.push(wh7CTxt(60 + 41 * 12 + 12, 139, '1817 · Ricardo', 11.5, c73.ink, 'start', '600'))
  b.push(wh7CTxt(64, 115, '41 years', 11, c73.mid, 'start'))
  b.push(wh7CTxt(60, 196, 'bars to scale at 12 px per year', 11, c73.mid, 'start'))
  return wh7CSvg(740, 212, 'The 22 and 41 year book bars: Malthus 1798 and Ricardo 1817, each measured from Smith 1776', b.join(''))
}

/* S2 — the 3.3 million petition bar against the 1839 and claimed bars */
const wh7CS2 = (): string => {
  const b: string[] = []
  const rows = [
    { y: 52, m: 1.25, color: c73.teal, label: 'June 1839', note: 'over 1.25 million' },
    { y: 108, m: 3.3, color: c73.green, label: '1842', note: '3.3 million, about a third of Britain’s adults' },
  ]
  rows.forEach((r) => {
    b.push(wh7CTxt(58, r.y + 17, r.label, 12, c73.ink, 'end', '600'))
    b.push(wh7CRect(66, r.y, r.m * 110, 26, r.color, '', 0))
    b.push(wh7CTxt(66 + r.m * 110 + 12, r.y + 18, r.note, 11.5, c73.ink, 'start', '600'))
  })
  b.push(`<rect x="66" y="164" width="550" height="26" rx="4" fill="none" stroke="${c73.amber}" stroke-width="2.4" stroke-dasharray="7 5"/>`)
  b.push(wh7CTxt(58, 181, '1848', 12, c73.ink, 'end', '600'))
  b.push(wh7CTxt(66, 206, 'the claimed five million of 1848 — discredited when the clerks counted', 11.5, c73.amber, 'start', '600'))
  b.push(wh7CTxt(66, 224, 'bars to scale at 110 px per million signatures', 11, c73.mid, 'start'))
  return wh7CSvg(740, 236, 'The 3.3 million petition bar: the 1839 and 1842 petitions filled, the claimed 1848 five million as a dashed outline', b.join(''))
}

/* S3 — the 1848-to-1867 span bar                                       */
const wh7CS3 = (): string => {
  const b: string[] = []
  const x0 = 150, w = 19 * 22
  b.push(wh7CRect(x0, 66, w, 28, c73.panel, '', 0))
  b.push(wh7CLine(x0, 66, x0, 94, c73.red, 3))
  b.push(wh7CLine(x0 + w, 66, x0 + w, 94, c73.orange, 3))
  b.push(wh7CBadge(x0, 48, 'A', c73.red))
  b.push(wh7CBadge(x0 + w, 48, 'B', c73.orange))
  b.push(wh7CTxt(x0 + 22, 53, 'the Manifesto, February 1848', 11.5, c73.ink, 'start', '600'))
  b.push(wh7CTxt(x0 + w - 22, 53, 'Das Kapital, 1867', 11.5, c73.ink, 'end', '600'))
  b.push(wh7CTxt(x0 + w / 2, 112, '19 years', 12.5, c73.ink, 'middle', '700'))
  b.push(wh7CTxt(150, 134, 'the span to scale at 22 px per year', 11, c73.mid, 'start'))
  return wh7CSvg(740, 150, 'The 1848 to 1867 span bar: nineteen years between the Manifesto and Das Kapital', b.join(''))
}

/* ================= EXERCISES ================= */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Work the century’s argument', sets: [
    { level: 'L1', questions: [
      { q: 'How many years separate Smith’s Wealth of Nations (1776) from the Communist Manifesto (February 1848)?', solution: [
        'Sol. Two dated books, one subtraction.',
        'Now, 1848 − 1776 = 72.',
        'So, the century’s whole political argument ran inside those 72 years — Smith’s grammar first, the Manifesto last.',
        'Hence, 72 years separate the two founding texts.',
      ], answer: '72 years (1848 − 1776 = 72)' },
      { q: 'Name the six points of the People’s Charter of 1838.', solution: [
        'Sol. Six points, printed on a card.',
        'Now, they are: manhood suffrage; the secret ballot; no property qualification for members of Parliament; payment of members; equal constituencies; annual parliaments.',
        'So, five aim at making Parliament answer to the whole working population; annual parliaments carry the old radical impatience.',
        'Hence, the six points as listed — five of them became law within the century.',
      ], answer: 'manhood suffrage; the secret ballot; no property qualification for MPs; payment of MPs; equal constituencies; annual parliaments' },
      { q: 'When did the Institute for the Formation of Character open, and how long after Owen’s eight-hour demand of 1810?', solution: [
        'Sol. One date, one interval.',
        'Now, the Institute opened on 1 January 1816.',
        'Then, 1816 − 1810 = 6 years after the eight-hour campaign began.',
        'Hence, 1 January 1816, six years after the 1810 demand.',
      ], answer: '1 January 1816 (1816 − 1810 = 6 years after the 1810 demand)' },
    ] },
    { level: 'L2', questions: [
      { q: 'Price the intervals between the three classical books — Smith 1776, Malthus 1798, Ricardo 1817.', solution: [
        'Sol. Two intervals from the same spine year.',
        'Now, the Malthus interval: 1798 − 1776 = 22 years.',
        'Then, the Ricardo interval: 1817 − 1776 = 41 years.',
        'So, the classical kit assembled inside one lifetime — population arithmetic 22 years on, comparative advantage 41 years on.',
        'Hence, 22 and 41 years after Smith.',
      ], answer: '22 years (1798 − 1776) and 41 years (1817 − 1776)',
        figures: [{ caption: 'the 22-and-41 book bars, each measured from Smith 1776', svg: wh7CS1() }] },
      { q: 'When were the Combination Acts passed and repealed, and how long did the illegality last?', solution: [
        'Sol. Two statutes in, one act out.',
        'Now, the acts: 1799 and 1800 — collective bargaining criminalised.',
        'Then, the repeal: 1824, after 1824 − 1800 = 24 years of illegality.',
        'So, a generation of organising had to be secret to be legal at all.',
        'Hence, 1799 to 1800 in, 1824 out, 24 years of illegality.',
      ], answer: '1799 and 1800, repealed 1824: 24 years of illegality (1824 − 1800 = 24)' },
      { q: 'How many signatures did the 1842 Chartist petition carry, and how does that compare with the 1839 petition?', solution: [
        'Sol. Two petitions, one comparison.',
        'Now, the 1842 giant carried 3.3 million signatures — about a third of Britain’s adults.',
        'Then, the comparison: 3.3 ÷ 1.25 = 2.64 — well over two and a half times the June 1839 petition.',
        'So, the movement multiplied its reach in three years, then overclaimed and fell in 1848.',
        'Hence, 3.3 million, about 2.64 times the 1839 count.',
      ], answer: '3.3 million, about 2.64 times the 1839 petition (3.3 ÷ 1.25 = 2.64)' },
    ] },
    { level: 'L3', questions: [
      { q: 'Reconstruct the protest ladder’s intervals: Luddite raids (1811) to the Frame Breaking Act (1812); Peterloo (1819) to the Combination repeal (1824); Tolpuddle (1834) to the Charter (1838).', solution: [
        'Sol. Three intervals on one ladder.',
        'Now, the first rung pair: 1812 − 1811 = 1 year from raids to the capital statute.',
        'Then, Peterloo to the repeal: 1824 − 1819 = 5 years.',
        'Then, Tolpuddle to the Charter: 1838 − 1834 = 4 years.',
        'So, repression, legalisation and the written programme each arrive within five years of the event that demanded them.',
        'Hence, the intervals are 1, 5 and 4 years.',
      ], answer: '1, 5 and 4 years' },
      { q: 'The 1842 petition carried 3.3 million signatures, about a third of Britain’s adults. What adult population does that imply?', solution: [
        'Sol. One third known, the whole inferred.',
        'Now, if 3.3 million is about one third, the whole is about 3.3 × 3.',
        'Then, 3,300,000 × 3 = 9,900,000 — call it about 10 million adults.',
        'So, Britain’s adult population in 1842 was of the order of ten million, with the census’s 17.9 million total for Great Britain a decade later sitting consistently above it.',
        'Hence, about 10 million adults.',
      ], answer: 'about 10 million adults (3,300,000 × 3 = 9,900,000)' },
      { q: 'How long after the Manifesto (February 1848) did the First International (1864) and Das Kapital volume one (1867) arrive?', solution: [
        'Sol. Two arrivals, one spine.',
        'Now, the International: 1864 − 1848 = 16 years.',
        'Then, the book: 1867 − 1848 = 19 years.',
        'So, the organisation came first, the analysis three years after it — the span drawn in the lesson’s F5.',
        'Hence, 16 years and 19 years after 1848.',
      ], answer: '16 years (1864 − 1848) and 19 years (1867 − 1848)',
        figures: [{ caption: 'the 1848-to-1867 span bar, nineteen years at 22 px per year', svg: wh7CS3() }] },
    ] },
    { level: 'L4', questions: [
      { q: 'Compare Owen’s two cuts: the achieved cut (11 hours down to 10.5) and the demanded cut (11 hours down to 8). What share of the found day is the demand, and what fraction of the demanded cut did Owen achieve?', solution: [
        'Sol. Two ratios off one baseline.',
        'Now, the demand as a share of the found day: 8 ÷ 11 ≈ 0.727 — about 72.7 per cent.',
        'Then, the demanded cut is 11 − 8 = 3 hours; Owen achieved 11 − 10.5 = 0.5 hours.',
        'So, the achieved fraction of the demanded cut: 0.5 ÷ 3 = 1/6 ≈ 16.7 per cent.',
        'Hence, the demand is about 72.7 per cent of the found day, and Owen achieved one sixth of it — the half hour proved the principle, the eight hours stayed the horizon.',
      ], answer: '8 ÷ 11 ≈ 72.7 per cent of the found day; Owen achieved 0.5 ÷ 3 = 1/6 ≈ 16.7 per cent of the demanded cut' },
      { q: 'The 1839 petition carried over 1.25 million signatures and the 1842 petition 3.3 million. What multiple is the second of the first, and what did the movement claim in 1848 that failed verification?', solution: [
        'Sol. One multiple, one failed claim.',
        'Now, the multiple: 3.3 ÷ 1.25 = 2.64 — the second petition about 2.64 times the first.',
        'Then, the 1848 claim: five million signatures announced.',
        'So, when the clerks counted, the five million collapsed — the certified number was far below the claim, and the movement’s credibility fell with it.',
        'Hence, 2.64 times, then the unverified five million of 1848.',
      ], answer: 'about 2.64 times (3.3 ÷ 1.25 = 2.64); the 1848 claim of five million failed verification' },
    ] },
    { level: 'L5', questions: [
      { q: 'State the classical kit — three books with dates and one claim each — then the one law its Manchester campaign won, with the interval.', solution: [
        'Sol. Three books, one campaign, one law.',
        'Now, the books: Smith 1776 (the division of labour and the invisible hand); Malthus 1798 (population versus subsistence, 22 years after Smith); Ricardo 1817 (comparative advantage, 41 years after Smith).',
        'Then, the campaign: the Anti-Corn Law League, formed in Manchester in 1839.',
        'Then, the law: the Corn Laws repealed in June 1846 — 1846 − 1839 = 7 years of organised pressure.',
        'So, the kit went from the library to the statute book in one organised decade.',
        'Hence, Smith 1776, Malthus 1798, Ricardo 1817; repeal June 1846, seven years after the League.',
      ], answer: 'Smith 1776, Malthus 1798 (+22), Ricardo 1817 (+41); the Corn Laws repealed June 1846, seven years after the League of 1839' },
      { q: 'Build the Reform Acts stair: what did each act do, and what intervals separate the three?', solution: [
        'Sol. Three steps, two intervals.',
        'Now, 1832: the rotten boroughs abolished — Old Sarum gone — and the industrial towns enter Parliament.',
        'Then, 1867: the urban vote widened, 1867 − 1832 = 35 years on.',
        'Then, 1884: the rural vote follows, 1884 − 1867 = 17 more years.',
        'So, the franchise tripled its reach in three steps across 52 years — the Chartists’ first point at Parliament’s pace.',
        'Hence, 1832/1867/1884 with intervals of 35 and 17 years.',
      ], answer: '1832, 1867, 1884 — the intervals are 35 years and 17 years (52 in all)' },
    ] },
    { level: 'L6', questions: [
      { q: 'Assemble the century’s debate in one ledger: pair each voice with its instrument and its dated result — Smith (the market), Owen (the payroll), the Chartists (the petition), Marx and Engels (the analysis).', solution: [
        'Sol. Four voices, four instruments, one timeline.',
        'Now, Smith: the market’s grammar, 1776 — division of labour, the invisible hand, free trade.',
        'Then, Owen: the payroll, 1810 to 1816 — the eight-hour demand, the 10.5-hour day, the Institute of 1 January 1816.',
        'Then, the Chartists: the petition, 1838 to 1848 — six points, petitions of 1.25 million, 3.3 million and the discredited five million.',
        'Then, Marx and Engels: the analysis, February 1848 to 1867 — the Manifesto, the First International at 16 years, Kapital at 19.',
        'So, the ledger reads: grammar, experiment, franchise, analysis — the century’s argument conducted on one axis from 1776 to 1867.',
        'Hence, the four-pair ledger with its dates as listed.',
      ], answer: 'Smith 1776 (the market); Owen 1810 to 1816 (the payroll); the Chartists 1838 to 1848 (the petition); Marx and Engels 1848 to 1867 (the analysis)' },
      { q: 'The 1848 petition claimed five million signatures but failed verification. Using the certified 1842 bar as the honest maximum, compute the span from the Charter’s founding to the last petition, and state the verification lesson.', solution: [
        'Sol. One span, one lesson.',
        'Now, the span: 1848 − 1838 = 10 years from the Charter to the last petition.',
        'Then, the honest maximum: the certified 3.3 million of 1842 — the largest verified count of the century.',
        'Then, the claimed five million exceeded even that by 5,000,000 − 3,300,000 = 1,700,000 signatures that were never counted.',
        'So, the lesson: a figure announced is not a figure established — ask always whether a number is the claim or the certified count.',
        'Hence, 10 years, with the 1.7 million gap between claim and verification as the standing caution.',
      ], answer: '10 years (1848 − 1838 = 10); the claimed count exceeded the verified 3.3 million by 1,700,000',
        figures: [{ caption: 'the 3.3 million petition bar against the 1839 count and the discredited 1848 claim', svg: wh7CS2() }] },
    ] },
  ] },
]

/* ================= EXPORT ================= */
export const lessonWh703: Lesson = {
  id: 'wh-capitalism-socialism-debate',
  number: '7.3',
  title: 'Capitalism, Socialism and the Century’s Debate',
  concepts: [
    'the classical voice',
    'the Corn Laws repeal',
    'Owen’s humane count',
    'the protest ladder',
    'the Charter’s six points',
    'the three petitions',
    'the Manifesto and Kapital',
    'the Reform Acts’ slow wins',
  ],
  objectives: [
    'Date the classical kit: Smith 1776, Malthus 1798 (1798 − 1776 = 22), Ricardo 1817 (1817 − 1776 = 41); the Anti-Corn Law League formed in Manchester 1839 and the Corn Laws repealed June 1846 (1846 − 1839 = 7)',
    'Price Owen’s ledger: the eight-hour campaign from 1810 (1816 − 1810 = 6 to the Institute), the day cut from 11 to 10.5 hours, no children under ten, the Institute for the Formation of Character opened 1 January 1816, schooling urged to 12',
    'Climb the protest ladder: the Luddites 1811-13 and the Frame Breaking Act 1812; Peterloo 16 August 1819 (about 60,000 gathered; estimates eleven to eighteen dead, four hundred to seven hundred injured); the Combination Acts 1799/1800 repealed 1824 (1824 − 1800 = 24); Tolpuddle 1834 with the pardon of 1836 (1836 − 1834 = 2)',
    'Weigh the three petitions: June 1839 over 1.25 million rejected; 1842 3.3 million — about a third of Britain’s adults and 3.3 ÷ 1.25 = 2.64 times the first; 1848 the claimed 5 million discredited when counted',
    'Span the socialist answer: the Manifesto written late 1847 as the Communist League’s programme, printed February 1848 London (1848 − 1776 = 72 after Smith); the First International 1864 (1864 − 1848 = 16); Das Kapital 1867 (1867 − 1848 = 19); Marx dies London 1883 (1883 − 1867 = 16)',
    'Walk the slow wins: the Reform Acts 1832/1867/1884 (1867 − 1832 = 35, 1884 − 1867 = 17); the ballot 1872 and payment of members 1911 as Charter points landing; and the bridge to 7.4, where the engines go multinational and military',
  ],
  prerequisites: ['wh-why-britain-first', 'wh-factory-world-and-its-cities'],
  sources: ['wh-web-debate', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocks,
    ...sec1Blocks,
    ...sec2Blocks,
    ...sec3Blocks,
    ...sec4Blocks,
    ...sec5Blocks,
    ...sec6Blocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
