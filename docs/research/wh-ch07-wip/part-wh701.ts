import type { Lesson, Block } from '../../../src/data/library/types'

/* part-wh701 — seat 7.1 'Why Britain First: the Engines' (HSS RUN 12, task 12-1,
 * SOLO relaunch after an empty wave — the RUN 9/10 precedent). Staged saves:
 * helpers + figures first, then the body sections, then quiz + exercises +
 * the lesson export. The palette is the 2284c81f DLD slate: 11 hexes, no warm
 * palette anywhere, authored DIRECTLY on slate. */

const c71 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f71 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const wh7ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const wh7ATxt = (x: number, y: number, s: string, size = 13, color = c71.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f71}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const wh7ALine = (x1: number, y1: number, x2: number, y2: number, color = c71.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh7ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const wh7ARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const wh7ADot = (x: number, y: number, color = c71.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wh7APoly = (pts: string, fill: string, stroke: string, sw = 1.6, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const wh7AArrow = (x1: number, y1: number, x2: number, y2: number, color = c71.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
/* amendment 16 badge: light disc, colour on the RING, dark ink number, radius >= 10.5 */
const wh7ABadge = (x: number, y: number, n: number | string, ring: string, r = 13): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c71.white}" stroke="${ring}" stroke-width="2.5"/>` +
  wh7ATxt(x, y + 4.5, String(n), 12.5, c71.ink, 'middle', '700')

/* wh7A figure functions                                               */

/* F1 — the hand-off span: Waterloo 1815 to Locomotion No 1, 1825      */
const wh7AF1 = (): string => {
  const b: string[] = []
  b.push(wh7ABox(140, 14, 460, 44, c71.panel, c71.ink))
  b.push(wh7ATxt(370, 42, 'The hand-off span: Waterloo 1815 to Locomotion No 1, 1825', 13, c71.ink))
  b.push(wh7ALine(80, 220, 660, 220, c71.ink, 2.5))
  for (const yr of [1815, 1820, 1825]) {
    const px = 90 + (yr - 1810) * 28
    b.push(wh7ALine(px, 216, px, 224, c71.ink, 1.4))
    b.push(wh7ATxt(px, 244, String(yr), 12, c71.ink))
  }
  b.push(wh7ATxt(90, 244, '1810', 12, c71.mid))
  b.push(wh7ATxt(650, 244, '1830', 12, c71.mid))
  b.push(wh7ADot(230, 220, c71.tealInk, 6))
  b.push(wh7ALine(230, 216, 230, 146, c71.tealInk, 1.4, '4 4'))
  b.push(wh7ATxt(230, 120, 'Waterloo: the wars end', 12, c71.tealInk, 'middle', '700'))
  b.push(wh7ATxt(230, 138, 'June 18, 1815', 11, c71.ink))
  b.push(wh7AArrow(230, 196, 510, 196, c71.amber, 2.5))
  b.push(wh7ATxt(370, 184, '10 years: the baton passes to the engines', 12, c71.ink, 'middle', '700'))
  b.push(wh7ADot(510, 220, c71.amber, 6))
  b.push(wh7ALine(510, 224, 510, 286, c71.amber, 1.4, '4 4'))
  b.push(wh7ATxt(510, 300, 'Sept 27, 1825', 11, c71.ink))
  b.push(wh7ATxt(510, 318, 'Locomotion No 1: the first public steam railway', 12, c71.amber, 'middle', '700'))
  b.push(wh7ABox(130, 340, 480, 36, c71.panel2, c71.sep))
  b.push(wh7ATxt(370, 362, 'the longer frame: Smith 1776 to the Great Exhibition 1851 = 75 years', 11.5, c71.ink))
  return wh7ASvg(740, 380, 'The hand-off span: Waterloo ends the wars on June 18, 1815 and exactly 10 years later, on September 27, 1825, Locomotion No 1 hauls the first public steam train; the longer frame runs from Smith in 1776 to the Great Exhibition in 1851, 75 years', b)
}

/* F2 — the engines-of-Britain panel: five labelled discs              */
const wh7AF2 = (): string => {
  const b: string[] = []
  b.push(wh7ABox(170, 14, 400, 44, c71.panel, c71.ink))
  b.push(wh7ATxt(370, 42, 'The five engines of British industrialisation', 13, c71.ink))
  const discs: Array<{ cx: number; col: string; det1: string; det2: string; row: 'A' | 'B' }> = [
    { cx: 96, col: c71.teal, det1: 'the coal fields under', det2: 'the iron, the ports near', row: 'A' },
    { cx: 243, col: c71.green, det1: 'cotton and captive', det2: 'markets overseas', row: 'B' },
    { cx: 390, col: c71.amber, det1: 'Bank of England 1694', det2: '75 years to Patent 913', row: 'A' },
    { cx: 537, col: c71.orange, det1: 'Statute 1624, patent', det2: 'No. 913 of 1769: 145 years', row: 'B' },
    { cx: 684, col: c71.red, det1: 'enclosure and', det2: 'Norfolk rotation', row: 'A' },
  ]
  // name lines are placed per disc (1, 2 or 3 lines) to fit the chords
  const names: string[][] = [
    ['coal', 'islands'],
    ['colonies'],
    ['capital'],
    ['the patent', 'culture'],
    ['the', 'agricultural', 'precondition'],
  ]
  for (let i = 0; i < discs.length; i++) {
    const d = discs[i]
    b.push(`<circle cx="${d.cx}" cy="200" r="48" fill="${c71.panel}" stroke="${d.col}" stroke-width="3"/>`)
    b.push(wh7ABadge(d.cx, 138, i + 1, d.col))
    const lines = names[i]
    const y0 = 204 - (lines.length - 1) * 8
    for (let j = 0; j < lines.length; j++) b.push(wh7ATxt(d.cx, y0 + j * 16, lines[j], 12.5, c71.ink, 'middle', '700'))
    const row = d.row === 'A' ? [268, 284] : [298, 314]
    b.push(wh7ATxt(d.cx, row[0], d.det1, 11, c71.tealInk))
    b.push(wh7ATxt(d.cx, row[1], d.det2, 11, c71.tealInk))
  }
  b.push(wh7ABox(110, 348, 520, 60, c71.panel2, c71.ink))
  b.push(wh7ATxt(370, 370, 'no single engine pulls the train: the five landed on one island together', 12, c71.ink, 'middle', '700'))
  b.push(wh7ATxt(370, 390, 'coal beneath, colonies and capital around, law above, fields feeding all', 11.5, c71.tealInk))
  return wh7ASvg(740, 430, 'The engines of Britain panel: five numbered discs for coal islands, colonies, capital, the patent culture and the agricultural precondition, each with its pinned fact: coal under the iron with ports near, cotton and captive markets, the Bank of England 1694 and 75 years of finance, the Statute of Monopolies 1624 giving 145 years of patent law by 1769, and enclosure with the Norfolk rotation', b)
}

/* F3 — the fuel quarter: 4 units Newcomen vs 1 unit Watt              */
const wh7AF3 = (): string => {
  const b: string[] = []
  b.push(wh7ABox(140, 14, 460, 44, c71.panel, c71.ink))
  b.push(wh7ATxt(370, 42, 'The fuel quarter: one quarter of the coal does the same work', 13, c71.ink))
  b.push(wh7ATxt(100, 84, 'Newcomen engine, 1712: 4 units of coal for the same work', 11.5, c71.ink, 'start'))
  b.push(wh7ARect(100, 92, 460, 52, c71.amber, c71.amber, 1.6))
  b.push(wh7ATxt(330, 123, '4 units of coal burned', 12.5, c71.ink, 'middle', '700'))
  b.push(wh7ATxt(100, 172, 'Watt engine with the separate condenser, 1769: 1 unit does the same work', 11.5, c71.ink, 'start'))
  b.push(wh7ARect(100, 180, 115, 52, c71.teal, c71.teal, 1.6))
  b.push(wh7ATxt(157, 211, '1 unit', 12.5, c71.ink, 'middle', '700'))
  b.push(wh7ATxt(227, 211, '3 units saved: the fuel the old engine wasted', 12, c71.teal, 'start', '700'))
  b.push(wh7ATxt(370, 258, 'bars to scale: the big bar is 460 wide for 4 units, the small bar 115 for 1', 11.5, c71.mid))
  b.push(wh7ABox(110, 284, 520, 56, c71.panel2, c71.amber))
  b.push(wh7ATxt(370, 306, 'fuel cut about three quarters: the same work from one quarter of the coal', 11.5, c71.amber, 'middle', '700'))
  b.push(wh7ATxt(370, 326, '1775: Boulton and Watt make the engine a business, 6 years after the patent', 11.5, c71.ink))
  return wh7ASvg(740, 360, 'The fuel quarter panel drawn to scale: a Newcomen engine of 1712 burns 4 units of coal for a given work while Watt engine with the separate condenser of 1769 does the same work on 1 unit, saving the other 3 units, about three quarters of the fuel; Boulton and Watt turned the engine into a business in 1775, 6 years after the patent', b)
}

/* F4 — the three invention tracks: steam, textile, iron, to scale     */
const wh7AF4 = (): string => {
  const b: string[] = []
  b.push(wh7ABox(160, 14, 420, 44, c71.panel, c71.ink))
  b.push(wh7ATxt(370, 42, 'The three invention tracks, 1700 to 1790, to scale', 13, c71.ink))
  const px = (yr: number): number => 90 + ((yr - 1700) * 580) / 90
  for (const yr of [1700, 1720, 1740, 1760, 1780]) {
    b.push(wh7ALine(px(yr), 70, px(yr), 352, c71.faint, 1.2, '2 6'))
    b.push(wh7ATxt(px(yr), 368, String(yr), 11, c71.mid))
  }
  b.push(wh7ALine(px(1712) - 13, 140, px(1781) + 13, 140, c71.teal, 2.5))
  b.push(wh7ATxt(154, 126, 'the steam line, 1712 to 1781', 12, c71.teal, 'start', '700'))
  b.push(wh7ADot(px(1712), 140, c71.teal, 5))
  b.push(wh7ADot(px(1769), 140, c71.teal, 5))
  b.push(wh7ADot(px(1775), 140, c71.teal, 5))
  b.push(wh7ADot(px(1781), 140, c71.teal, 5))
  b.push(wh7ATxt(px(1769), 118, 'Patent 913, 1769', 11.5, c71.teal, 'end', '700'))
  b.push(wh7ATxt(px(1781), 118, 'rotative 1781', 11.5, c71.teal, 'start', '700'))
  b.push(wh7ATxt(px(1712), 162, 'Newcomen 1712', 11.5, c71.ink))
  b.push(wh7ATxt(px(1775), 162, 'Boulton 1775', 11.5, c71.ink))
  b.push(wh7ALine(px(1764) - 13, 230, px(1785) + 13, 230, c71.green, 2.5))
  b.push(wh7ATxt(485, 214, 'the textile line, 1764 to 1785', 12, c71.green, 'start', '700'))
  for (const yr of [1764, 1769, 1771, 1779, 1785]) b.push(wh7ADot(px(yr), 230, c71.green, 5))
  b.push(wh7ATxt(px(1764), 244, 'jenny 1764', 11.5, c71.ink, 'end'))
  b.push(wh7ATxt(px(1771), 244, 'Cromford 1771', 11.5, c71.ink))
  b.push(wh7ATxt(px(1785), 244, 'power loom 1785', 11.5, c71.ink, 'start'))
  b.push(wh7ATxt(px(1769), 266, 'water frame 1769', 11.5, c71.green, 'end', '700'))
  b.push(wh7ATxt(px(1779), 266, 'mule 1779', 11.5, c71.green, 'middle', '700'))
  b.push(wh7ALine(px(1709) - 13, 320, px(1784) + 13, 320, c71.amber, 2.5))
  b.push(wh7ADot(px(1709), 320, c71.amber, 5))
  b.push(wh7ADot(px(1784), 320, c71.amber, 5))
  b.push(wh7ATxt(px(1709), 342, 'coke smelting 1709', 11.5, c71.ink))
  b.push(wh7ATxt(px(1784), 342, 'puddling and rolling 1784', 11.5, c71.ink))
  b.push(wh7ALine(px(1709), 296, px(1784), 296, c71.amber, 1.6, '6 5'))
  b.push(wh7ALine(px(1709), 290, px(1709), 302, c71.amber, 1.4))
  b.push(wh7ALine(px(1784), 290, px(1784), 302, c71.amber, 1.4))
  b.push(wh7ATxt(390, 288, 'the iron line: 75 years from coke to puddling', 11.5, c71.amber, 'middle', '700'))
  b.push(wh7ABox(130, 384, 480, 32, c71.panel2, c71.sep))
  b.push(wh7ATxt(370, 404, 'the 1770s and 1780s: machines, steam and iron advance together', 11.5, c71.ink))
  return wh7ASvg(740, 420, 'The three invention tracks on one time axis to scale in years: the steam line from Newcomen 1712 through Patent 913 of 1769 and Boulton 1775 to the rotative patent of 1781; the textile line from the jenny 1764 through the water frame 1769, Cromford 1771 and the mule 1779 to the power loom 1785; the iron line from coke smelting 1709 to puddling and rolling 1784, 75 years from coke to puddling', b)
}

/* F5 — the iron census of 1850: three honest panels                   */
const wh7AF5 = (): string => {
  const b: string[] = []
  b.push(wh7ABox(140, 14, 460, 44, c71.panel, c71.ink))
  b.push(wh7ATxt(370, 42, 'The iron census of 1850: three honest panels', 13, c71.ink))
  b.push(wh7ATxt(210, 94, 'coal: 50 million tons in 1850', 12, c71.teal, 'middle', '700'))
  b.push(wh7ATxt(92, 135, '1850', 11, c71.ink, 'end'))
  b.push(wh7ARect(100, 116, 62, 30, c71.teal, c71.teal, 1.6))
  b.push(wh7ATxt(172, 135, '50', 12, c71.ink, 'start', '700'))
  b.push(wh7ATxt(92, 175, '1900', 11, c71.ink, 'end'))
  b.push(wh7ARect(100, 156, 280, 30, c71.green, c71.green, 1.6))
  b.push(wh7ATxt(370, 175, '225', 12.5, c71.white, 'end', '700'))
  b.push(wh7ATxt(240, 208, '225 against 50: 4.5 times the coal in 50 years', 12, c71.teal, 'middle', '700'))
  b.push(wh7ATxt(560, 94, 'pig iron: 2,250,000 tons in 1850', 12, c71.mid, 'middle', '700'))
  b.push(wh7ARect(410, 116, 280, 30, c71.mid, c71.mid, 1.6))
  b.push(wh7ATxt(550, 135, '2,250,000 tons of pig iron', 12, c71.white))
  b.push(wh7ARect(410, 116, 8, 30, c71.red, c71.red, 1.6))
  b.push(wh7ALine(414, 150, 414, 162, c71.red, 1.4))
  b.push(wh7ATxt(414, 176, 'steel: 50,000 tons = 2.2 percent of the pig', 11.5, c71.red, 'start'))
  b.push(wh7ABox(110, 236, 520, 64, c71.panel2, c71.sep))
  b.push(wh7ATxt(370, 258, 'by 1850 Britain makes about half the world\u2019s pig iron', 12.5, c71.ink, 'middle', '700'))
  b.push(wh7ATxt(370, 280, 'coal to burn, iron to cast, steel a 2.2 percent sliver before Bessemer 1856', 11.5, c71.tealInk))
  return wh7ASvg(740, 330, 'The iron census of 1850 in three honest panels: coal grows from about 50 million tons in 1850 to about 225 million by 1900, 4.5 times; pig iron stands at 2,250,000 tons with only 50,000 tons, 2.2 percent, converted to steel; and Britain makes about half the world pig iron', b)
}

/* F6 — the railway timeline: 1825, 1829, 1830, 1851                   */
const wh7AF6 = (): string => {
  const b: string[] = []
  b.push(wh7ABox(160, 14, 420, 44, c71.panel, c71.ink))
  b.push(wh7ATxt(370, 42, 'The railway line: 1825 to the 1851 census', 13, c71.ink))
  const px = (yr: number): number => 90 + ((yr - 1822) * 560) / 30
  b.push(wh7ALine(80, 150, 660, 150, c71.ink, 2.5))
  b.push(wh7ARect(px(1837), 128, px(1838) - px(1837), 22, c71.faint, c71.sep, 1.2))
  b.push(wh7ARect(px(1845), 128, px(1847) - px(1845), 22, c71.faint, c71.sep, 1.2))
  b.push(wh7ADot(px(1825), 150, c71.teal, 6))
  b.push(wh7ALine(px(1825), 150, px(1825), 120, c71.teal, 1.4, '4 4'))
  b.push(wh7ATxt(px(1825) - 6, 84, '1825: Stockton to', 11.5, c71.ink, 'end'))
  b.push(wh7ATxt(px(1825) - 6, 100, 'Darlington, Sept 27', 11.5, c71.ink, 'end'))
  b.push(wh7ATxt(px(1825) - 6, 116, 'Locomotion No 1', 11.5, c71.teal, 'end', '700'))
  b.push(wh7ADot(px(1829), 150, c71.amber, 6))
  b.push(wh7ALine(px(1829), 150, px(1829), 168, c71.amber, 1.4, '4 4'))
  b.push(wh7ATxt(px(1829), 184, '1829', 12, c71.ink))
  b.push(wh7ATxt(px(1829), 200, 'the Rainhill trials, Oct 6 to 14', 11.5, c71.ink))
  b.push(wh7ATxt(px(1829), 216, 'Rocket wins the £500 prize', 11.5, c71.amber, 'middle', '700'))
  b.push(wh7ATxt(px(1829), 232, '12 mph average, 30 mph top', 11, c71.ink))
  b.push(wh7ADot(px(1830), 150, c71.green, 6))
  b.push(wh7ALine(px(1830), 150, px(1830), 120, c71.green, 1.4, '4 4'))
  b.push(wh7ATxt(px(1830) + 6, 84, '1830', 12, c71.ink, 'start'))
  b.push(wh7ATxt(px(1830) + 6, 100, 'Liverpool to Manchester,', 11.5, c71.ink, 'start'))
  b.push(wh7ATxt(px(1830) + 6, 116, 'Huskisson, the first railway death', 11.5, c71.green, 'start', '700'))
  b.push(wh7ADot(px(1851), 150, c71.tealInk, 6))
  b.push(wh7ALine(px(1851), 150, px(1851), 120, c71.tealInk, 1.4, '4 4'))
  b.push(wh7ATxt(px(1851), 84, '1851', 12, c71.ink))
  b.push(wh7ATxt(px(1851), 100, '6,336 miles of line open', 11.5, c71.tealInk, 'middle', '700'))
  b.push(wh7ATxt(px(1851), 116, 'England, Wales, Scotland', 11.5, c71.ink))
  b.push(wh7ATxt(475, 196, 'the two great bursts of construction:', 11.5, c71.amber, 'middle'))
  b.push(wh7ATxt(475, 212, '1837 to 1838, then 1845 to 1847', 11.5, c71.amber, 'middle', '700'))
  b.push(wh7ABox(130, 252, 480, 56, c71.panel2, c71.sep))
  b.push(wh7ATxt(370, 274, '1851 to 1830 is 21 years: about 302 miles of line in each year', 11.5, c71.ink))
  b.push(wh7ATxt(370, 292, 'coal, iron and cotton could now travel at 12 mph and beyond', 11.5, c71.tealInk))
  return wh7ASvg(740, 330, 'The railway timeline to scale in years: Stockton to Darlington on September 27, 1825 with Locomotion No 1; the Rainhill trials of October 6 to 14, 1829 where Rocket won the 500 pound prize averaging 12 mph with a 30 mph top; Liverpool to Manchester in 1830 where Huskisson was the first railway death; the two great bursts of 1837 to 1838 and 1845 to 1847; and the 1851 census of 6,336 miles open in England, Wales and Scotland', b)
}

/* ---- 1. the opening ---- */
const openingBlocks: Block[] = [
  { kind: 'heading', text: 'Ten years from Waterloo to the first steam railway' },
  { kind: 'para', text: 'Chapter 6 ended with the abolition wave and its echoes: the revolutions had redrawn the Atlantic\u2019s politics, and the slave trade\u2019s abolition in 1807 had begun to redraw its conscience. This chapter is what happened next — on the same island, in the same decades, a different kind of revolution went to work. The frame is ten years wide: from Waterloo, fought on June 18, 1815, to the day Locomotion No 1 hauled the first public steam train, September 27, 1825, is 1825 − 1815 = 10 years. Inside that single decade the wars ended, the soldiers came home, and the engines — the steam engine, the spinning machines, the coke furnaces, the railways — took over the story. The revolutions had argued about who should rule; the engines changed what ruling was for.' },
  { kind: 'para', text: 'The longer frame is seventy-five years. From Adam Smith\u2019s Wealth of Nations in 1776 to the Great Exhibition of 1851 is 1851 − 1776 = 75 years — one long working lifetime from the book that described the machine of markets to the exhibition that displayed the machine of machines under one glass roof. In those seventy-five years Britain passed every other economy on earth, and the question this lesson asks is the question every exam board asks: why Britain first? Not why industry — the continent had workshops, science and coal too — but why there, why then, and why so fast.' },
  { kind: 'para', text: 'The honest answer has five parts, and none of them is a single secret. Britain was a set of coal islands — the coal fields lay under the iron ore, and the ports lay close to both. It held colonies that supplied cotton and consumed cloth. It had capital — the Bank of England, founded in 1694, had 75 years of accumulated finance behind it by the time Watt sealed his patent. It had a patent culture — the Statute of Monopolies of 1624 gave inventors 145 years of legal precedent by 1769. And it had an agricultural precondition — enclosure and the Norfolk rotation fed a growing population, counted at roughly 9 million in England and Wales plus 1.6 million in Scotland by the first census of 1801. Five engines, one island: this lesson names each, then watches them fire together.' },
  { kind: 'para', text: 'The stakes are the exam\u2019s stakes. AP World History: Modern treats this material as Unit 5 topics 5.3, 5.4 and 5.5 — the Industrial Revolution Begins, Industrialization Spreads, Technology of the Industrial Age; NCERT\u2019s class XI Themes in World History runs it as Theme 9; NCERT\u2019s class X India and the Contemporary World II opens chapter 4 with the same question from the other side of the empire; UPSC GS-I wants the Industrial Revolution as a cause with consequences. Every one of those registers rewards dates, counts and named documents over adjectives — so this lesson pins every figure it uses, and the six figures are arguments you can recompute: a hand-off span, an engines panel, a fuel panel, three invention tracks, an iron census and a railway timeline. Hold the numbers and you hold the lesson.' },
  { kind: 'figure', caption: 'The hand-off span: Waterloo on June 18, 1815 ends the wars, and exactly 10 years later, on September 27, 1825, Locomotion No 1 hauls the first public steam train — the revolutions hand the baton to the engines. The longer frame: Smith\u2019s Wealth of Nations, 1776, to the Great Exhibition, 1851 = 75 years.', svg: wh7AF1() },
]

/* ---- 2. the five engines ---- */
const enginesBlocks: Block[] = [
  { kind: 'heading', text: 'The five engines: coal islands, colonies, capital, law and fields' },
  { kind: 'para', text: 'Start underground, because Britain\u2019s first advantage was geological luck. The coal fields and the iron fields overlapped — Coalbrookdale, south Wales, the black country of Staffordshire, the north-east coalfield near Newcastle — so the fuel and the metal it smelted lay minutes apart, and the rivers and the sea ports lay close to both. That geography matters more than it first appears: an engine that eats coal is only economic where coal is cheap, and a furnace that eats both coal and iron ore is only economic where hauling does not eat the profit. Britain\u2019s coal islands meant transport costs stayed low, canals and coastal shipping tied the fields to the factories, and no rival could copy the geology. France had coal; it did not have coal under iron beside deep-water ports, bedded into a small island where nothing is far from water.' },
  { kind: 'para', text: 'The second engine was imperial. The colonies supplied the raw material — above all raw cotton — and consumed the finished cloth as captive markets, while the navy and the fiscal-military state kept the trade lanes open. But the echo of lesson 6.3 must be held honestly here, because it is the same story: Parliament abolished the slave trade in 1807 and slavery itself in 1833, yet the mills\u2019 raw cotton was grown by enslaved labour — Caribbean plantations first, then, after the cotton gin of 1793, overwhelmingly the American South. The abolition wave did not pause the cotton engine; it displaced the enslaved labour that fed it. An honest ledger writes both lines: the industrial advantage was real, and it was built partly on the very institution the abolitionists were fighting — which is exactly why NCERT\u2019s class X chapter 4 and Theme 9\u2019s case of the colonies matter to this question.' },
  { kind: 'para', text: 'The third engine was capital, and it had an anniversary worth pinning. The Bank of England was founded in 1694 to fund the state\u2019s wars; by the time James Watt sealed Patent No. 913 on 9 January 1769, the Bank had been accumulating finance for 1769 − 1694 = 75 years. Three quarters of a century of public credit built a financial system — banks, insurance, joint-stock companies, a market in government debt — that could fund a mill, a canal or a railway when the moment came. Capital alone did not make the Industrial Revolution, but the absence of liquid capital stalled it elsewhere: inventors without backers, mines without investors. Britain\u2019s engine room had money waiting for machinery, and a state whose debt market taught merchants how to pool risk at scale.' },
  { kind: 'para', text: 'The fourth engine was legal: the patent culture. The Statute of Monopolies of 1624 had limited royal monopolies but carved out a protected place for true inventions — 14 years of exclusive reward for a new manufacture. By 1769 that law had run for 1769 − 1624 = 145 years: a century and a half of precedent that turned an idea into property. Watt\u2019s Patent No. 913 — the separate condenser, sealed on 9 January 1769 — is the industrial age\u2019s fruit of that statute: without the patent, the Glasgow instrument maker could not have persuaded a Birmingham manufacturer to stake capital on a cylinder. And the patent culture worked on the demand side too: the first census of 1801 counted roughly 9 million people in England and Wales plus about 1.6 million in Scotland — a protected home market, growing, hungry for cloth, that made the 14-year monopoly worth bidding for.' },
  { kind: 'para', text: 'The fifth engine was agricultural, and it came first in time. Enclosure consolidated the open fields into fenced, managed farms; the Norfolk rotation — turnips, barley, clover, wheat in a four-course cycle — fed cattle in winter and restored the soil without a fallow year. More food from the same land meant more people off the land: the agricultural surplus fed the towns and released labour for the mills. This is the precondition the engines rest on, and it explains a puzzle: industrialisation did not begin in the biggest cities, it began where coal, water and hands met — because the fields had already done their work. Five engines, then: coal islands beneath, colonies and capital around, the patent culture above, and the fields feeding them all. No single engine pulls the train.' },
  { kind: 'figure', caption: 'The engines-of-Britain panel: coal islands (the coal fields under the iron, the ports near), colonies (cotton and captive markets, the 6.3 echo held honestly), capital (the Bank of England 1694, 75 years to Patent 913), the patent culture (the Statute of Monopolies 1624, 145 years to Patent No. 913 of 1769) and the agricultural precondition (enclosure and the Norfolk rotation) — five labelled discs, no single engine sufficient alone.', svg: wh7AF2() },
]

/* ---- 3. the steam line ---- */
const steamBlocks: Block[] = [
  { kind: 'heading', text: 'The steam line: Newcomen 1712 to Watt\u2019s Patent 913 and beyond' },
  { kind: 'para', text: 'The steam line opens in 1712, when Thomas Newcomen\u2019s atmospheric engine began pumping water out of a Staffordshire coal mine. The machine was brilliant and wasteful at once: it filled a cylinder with steam, condensed it with a jet of cold water so atmospheric pressure drove the piston down, and clanked through the cycle again. Its appetite was the point — it burned coal so liberally that it only paid where coal was practically free, which is to say at the pit-head, pumping out the very mines that fed it. For fifty-seven years (1769 − 1712 = 57) the Newcomen engine spread through the coal districts as a pump and nothing more: a way to dig deeper, not a way to turn a wheel.' },
  { kind: 'para', text: 'James Watt, a Glasgow instrument maker, saw where the fuel went. Every cycle threw away a cylinder\u2019s worth of heat by chilling the whole cylinder to condense the steam; his separate condenser kept the cylinder hot and did the condensing next door. He sealed it as Patent No. 913 on 9 January 1769, and the arithmetic is the whole story: fuel cut about three-quarters, so that one quarter of the coal does the same work. An engine four times more efficient stopped being a pit-head pump and became a candidate for everywhere — breweries, foundries, any mill within wagon distance of a coal yard. The fuel quarter, pinned: 4 units to 1, to scale in the figure below.' },
  { kind: 'para', text: 'The patent then needed partners, and the intervals matter. In 1775 — 1775 − 1769 = 6 years after sealing — Matthew Boulton joined Watt, the partnership built engines at Soho in Birmingham, and the separate condenser became a business. In 1781 — 1781 − 1769 = 12 years after the patent — Watt took out the rotative patent, converting the engine\u2019s push into a wheel\u2019s turn, and steam could finally drive spinning machines and looms rather than pumps. Watt died in 1819, 1819 − 1769 = 50 years after his patent: a full half-century in which one protected invention had time to become a business, then an industry, then the general power source of a manufacturing island. The patent intervals — 6, 12 and 50 years — are the steam line\u2019s clock.' },
  { kind: 'figure', caption: 'The fuel quarter: a Newcomen engine of 1712 burned 4 units of coal for a given work while Watt\u2019s engine with the separate condenser did the same work on 1 unit — bars drawn to scale, about three quarters of the fuel saved. In 1775, 6 years after Patent 913, Boulton and Watt turned the engine into a business.', svg: wh7AF3() },
]

/* ---- 4. the textile and iron lines ---- */
const textileIronBlocks: Block[] = [
  { kind: 'heading', text: 'The textile and iron lines: three tracks up the same hill' },
  { kind: 'para', text: 'The textile track begins about 1764, when James Hargreaves\u2019s spinning jenny let one worker spin many threads at once. Richard Arkwright\u2019s water frame — invented 1765, patented 1769 — then moved spinning out of the cottage and into a building, because the machine was too big and too thirsty for hand power. In 1771 Arkwright opened the mill at Cromford in Derbyshire, powered by the River Derwent: 1771 − 1764 = 7 years from the jenny to the first modern factory village, with workers, shifts and a clock instead of a hearth. Seven years is the gap between a handheld device and an institution.' },
  { kind: 'para', text: 'The ladder then climbs twice more. Samuel Crompton\u2019s spinning mule of 1779 — 1779 − 1771 = 8 years after Cromford — combined the jenny and the frame to spin hundreds of fine, strong threads, and the mule fed the finest cloth in the world. Edmund Cartwright\u2019s power loom, patented 1785 — 1785 − 1779 = 6 years after the mule — finally mechanised weaving itself, and the cloth no longer waited on handloom weavers. Read the whole ladder at once: 1785 − 1764 = 21 years from the jenny to the power loom, invention to institution to integration. In one generation, spinning and weaving both moved under one roof — and that roof, with its engine and its clock, is lesson 7.2\u2019s subject.' },
  { kind: 'para', text: 'The iron track is slower and older. In 1709 Abraham Darby began smelting iron with coke — roasted coal — at Coalbrookdale, breaking the industry\u2019s dependence on charcoal and the forests it burned. The breakthrough did not complete itself for three quarters of a century: it took Henry Cort\u2019s puddling and rolling process, patented 1784, to turn brittle coke-smelted pig iron into tough wrought iron cheaply and at scale. The interval is the lesson: 1784 − 1709 = 75 years — as long as Smith to the Great Exhibition — between the fuel that made iron cheap and the process that made it useful. Between those dates the bridges, rails, machines and mill frames of the whole chapter were waiting for a metal that could carry them.' },
  { kind: 'para', text: 'Price the result with the iron census of 1850, the mid-century audit. Britain mined about 50 million tons of coal in 1850 — on the way to about 225 million by 1900, which is 225 ÷ 50 = 4.5 times the mid-century figure in half a century more. It made about 2,250,000 tons of pig iron, of which only about 50,000 tons — 50,000 ÷ 2,250,000 ≈ 2.2 percent — were converted into steel, because making steel cheaply is Bessemer\u2019s 1856 story, a later seat\u2019s. And Britain produced about half the world\u2019s pig iron: one island, casting the metal half the planet used. The census\u2019s three panels — coal, iron, steel — are the honest way to show a distribution this lopsided, and each panel carries its own scale.' },
  { kind: 'figure', caption: 'The three invention tracks on one time axis, to scale in years: the steam line from Newcomen 1712 through Patent 913 of 1769, Boulton 1775 and the rotative patent 1781; the textile line from the jenny of about 1764 through the water frame 1769, Cromford 1771, the mule 1779 and the power loom 1785; the iron line from Darby\u2019s coke smelting 1709 to Cort\u2019s puddling and rolling 1784 — 75 years from coke to puddling, and the tracks crowding together through the 1770s and 1780s.', svg: wh7AF4() },
  { kind: 'figure', caption: 'The iron census of 1850, panelled honestly: about 50 million tons of coal in 1850 against about 225 million by 1900 (225 ÷ 50 = 4.5 times); about 2,250,000 tons of pig iron with only about 50,000 tons — 50,000 ÷ 2,250,000 ≈ 2.2 percent — converted to steel; and Britain making about half the world\u2019s pig iron, with Bessemer\u2019s cheap-steel process still six years ahead.', svg: wh7AF5() },
]

/* ---- 5. the railway and telegraph lines ---- */
const railwayBlocks: Block[] = [
  { kind: 'heading', text: 'The railway and telegraph lines: miles and messages' },
  { kind: 'para', text: 'The railway line opens on September 27, 1825, when Locomotion No 1 hauled coal and passengers along the Stockton and Darlington Railway — the first steam-hauled public railway. Four years later the technology sat an exam: the Rainhill trials, held October 6 to 14, 1829, offered a £500 prize for a locomotive that could prove itself on the intended Liverpool and Manchester line. Five entries started; Rocket, George and Robert Stephenson\u2019s machine, was the only finisher, averaging 12 mph with a top speed of 30 mph — and the contract was theirs. The Liverpool and Manchester Railway opened on September 15, 1830, a triumph shadowed by death: William Huskisson, the Member of Parliament for Liverpool, was struck by a locomotive at the opening and became the railway\u2019s first famous casualty. Speed had a price from the first day.' },
  { kind: 'para', text: 'Then the mileage explodes. From the opening of 1830 to the census year 1851 is 1851 − 1830 = 21 years, and by 1851 some 6,336 miles of railway were open in England, Wales and Scotland — the railway census. The average pace is 6,336 ÷ 21 ≈ 302 miles of line opened in each year, but the average hides the shape: the two great bursts of construction came in 1837 to 1838 and again in 1845 to 1847, when Parliament passed the acts and the investors found the money in waves. A canal took a generation to dig; the railways matched and beat the whole canal network in two decades, and they carried what the engines of this lesson produced — coal to the towns, iron to the yards, cotton to the ports.' },
  { kind: 'para', text: 'The telegraph line ran beside the railway from the start, because rails needed signals and signals became an industry. William Cooke and Charles Wheatstone patented their needle telegraph in 1837 — an electric instrument whose hanging needles pointed to letters — and their system dominated British telegraphy until 1870: 1870 − 1837 = 33 years of one patent family carrying the nation\u2019s electric messages, mostly along the railways\u2019 own right of way. The needle telegraph is the first working electric communications network in daily commercial use, and it spread because the railway right of way gave it poles, paths and paying customers at once.' },
  { kind: 'para', text: 'Across the Atlantic the telegraph took a different road. On May 24, 1844, Samuel Morse tapped the message \u201cWhat hath God wrought\u201d from Washington to Baltimore, opening the American line; in 1866 — 1866 − 1837 = 29 years after the first needle patent — the durable transatlantic cable finally linked the continents, after the 1858 attempt had failed within weeks. Hold the line together: 1837 to 1844 to 1866, from a needle pointing at letters on a British railway to an ocean-spanning cable carrying messages between continents in minutes. The railway shrank the island; the telegraph shrank the world. Both were children of the same engine culture — precision instruments, patents and capital — and both will matter again when 7.4 arms them.' },
  { kind: 'figure', caption: 'The railway timeline, to scale in years: Stockton and Darlington on September 27, 1825 (Locomotion No 1, the first steam-hauled public railway); the Rainhill trials of October 6 to 14, 1829 (Rocket the only finisher at 12 mph average, 30 mph top, for the £500 prize); Liverpool and Manchester on September 15, 1830 (Huskisson the first railway death); the two great bursts of 1837 to 1838 and 1845 to 1847; and the 1851 railway census — 6,336 miles open in England, Wales and Scotland, about 302 miles in each of the 21 years.', svg: wh7AF6() },
]

/* ---- 6. the honest ledger ---- */
const ledgerBlocks: Block[] = [
  { kind: 'heading', text: 'The honest ledger: five engines together, or none' },
  { kind: 'para', text: 'Now test the five engines the honest way, by trying to remove one. Keep the coal islands but take the patent law away, and Watt\u2019s condenser stays a workshop demonstration — no 14-year monopoly, no Boulton, no business. Keep the law but take the capital, and Patent 913 sleeps in a drawer, because a Glasgow instrument maker cannot build a foundry. Take the colonies and the cotton line starves; take the agricultural surplus and the towns cannot be fed or staffed; take the demand of some 9 million people in 1801 and even a fourfold fuel saving has no market to conquer. The continent had coal, capital and science too — France had the Acad\u00e9mie and excellent mines, Germany had metallurgy and universities — but no rival held all five engines on one small island at one moment. That is the thesis: not genius, not culture, but a full set of advantages that happened to fire together.' },
  { kind: 'para', text: 'NCERT\u2019s Theme 9 frames the question the same way and deserves to be quoted in its own order: why Britain first, the industrial changes, the coming of the railways, the case of the colonies. This lesson has followed that spine deliberately — the engines, then the steam and textile and iron changes, then the railway line, with the colonies\u2019 case held honestly inside the second engine. David Landes\u2019s register, in The Unbound Prometheus, names the same factors more tartly — geography, trade, institutions, the craft base — and his account earns its famous scepticism: no single-cause story survives the counterfactuals. When an exam answer offers \u201cBritain had coal\u201d or \u201cBritain had an empire\u201d as a complete explanation, the ledger above is how you mark it wrong politely: each engine was necessary, none was sufficient, and the timing — 1769 to 1785, patents and mills inside sixteen years — is the evidence that they compounded.' },
  { kind: 'para', text: 'The exam register rewards exactly this construction. AP World 5.3, \u201cIndustrial Revolution Begins,\u201d wants the factors of production named and grounded; 5.4, \u201cIndustrialization Spreads,\u201d wants the spread tested against the original — which is why the counterfactuals above are not decoration but answer material. UPSC GS-I asks for the Industrial Revolution as a turning point with consequences, and the consequences are already visible at the edge of this lesson: the engines made a new world of work, and that world — the factory, the clock, the city, the child at the machine — is what lesson 7.2 walks into. The five engines built the streets; the next lesson counts who lived and died on them.' },
  { kind: 'callout', tone: 'exam', title: 'Where this is examined — and the hand-off forward', text: 'AP Unit 5: topic 5.3 asks for why industrialisation began where it did — answer with the five engines and their pinned dates (1694, 1624, 1712, 1764 to 1785, 1709 to 1784); topic 5.4 asks how and where it spread — answer with the counterfactual test and the continent\u2019s missing engines; topic 5.5 adds the technology register — the separate condenser, the water frame, puddling, Rocket and the needle telegraph. NCERT class XI Theme 9 wants the same spine in its own four-part order, and NCERT class X chapter 4 wants the colonial case held honestly beside the mills. UPSC GS-I wants causes and consequences: five engines in, one new world of work out — the world 7.2 walks through, street by street.' },
]

/* ---- 7. terms + formulas ---- */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'the separate condenser', def: 'Watt\u2019s fix for the Newcomen engine\u2019s waste: condense the steam in a vessel kept permanently cold and leave the working cylinder hot — the invention behind the fuel quarter.' },
    { term: 'Patent 913', def: 'The patent sealed on 9 January 1769 protecting the separate condenser; 145 years after the Statute of Monopolies of 1624, and the document that made Watt a partner at Soho six years later.' },
    { term: 'the water frame', def: 'Arkwright\u2019s spinning machine, invented 1765 and patented 1769, driven by water power — too large for the cottage, so it created the mill.' },
    { term: 'the spinning mule', def: 'Crompton\u2019s 1779 hybrid of the jenny and the water frame, spinning many fine, strong threads at once — the machine behind the finest Manchester cloth.' },
    { term: 'the power loom', def: 'Cartwright\u2019s mechanised weaving machine, patented 1785 — 21 years after the jenny — which moved weaving under the same roof as spinning.' },
    { term: 'coke smelting', def: 'Abraham Darby\u2019s 1709 process at Coalbrookdale: roasting coal into coke and smelting iron with it, breaking the furnace\u2019s dependence on charcoal and forests.' },
    { term: 'puddling', def: 'Henry Cort\u2019s 1784 process of stirring and rolling molten pig iron to burn out the carbon, making cheap wrought iron — 75 years after coke smelting made it possible.' },
    { term: 'the Rainhill trials', def: 'The locomotive contest of October 6 to 14, 1829 for a £500 prize on the Liverpool and Manchester line; Rocket was the only finisher, averaging 12 mph with a 30 mph top.' },
    { term: 'the needle telegraph', def: 'Cooke and Wheatstone\u2019s 1837 electric telegraph, whose suspended needles pointed to letters; dominant in Britain for 33 years until 1870.' },
  ] },
]
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the hand-off decade', latex: '1825 - 1815 = 10,  1851 - 1776 = 75', note: 'Waterloo to Locomotion No 1 is 10 years; Smith\u2019s Wealth of Nations to the Great Exhibition is 75 — the two frames this lesson runs on' },
  { kind: 'formula', name: 'the patent intervals', latex: '1775 - 1769 = 6,  1781 - 1769 = 12,  1819 - 1769 = 50', note: 'Patent 913 to Boulton and Watt in 6 years, to the rotative patent in 12, to Watt\u2019s death in 50 — the steam line\u2019s clock' },
  { kind: 'formula', name: 'the fuel quarter', latex: '1 \\div 4 = 25\\% \\; \\text{of the coal does the work}, \\approx 75\\% \\; \\text{saved}', note: 'the separate condenser\u2019s arithmetic: 4 units of coal become 1, and the engine leaves the pit-head for everywhere' },
  { kind: 'formula', name: 'the iron census of 1850', latex: '225 \\div 50 = 4.5,  50{,}000 \\div 2{,}250{,}000 \\approx 2.2\\%', note: 'coal from about 50 million tons to about 225 million by 1900; steel a 2.2 percent sliver of 2,250,000 tons of pig iron, about half the world\u2019s' },
  { kind: 'formula', name: 'the railway census', latex: '1851 - 1830 = 21,  6{,}336 \\div 21 \\approx 302 \\; \\text{miles/year}', note: '21 years from the Liverpool and Manchester opening to 6,336 miles open — about 302 miles in each year, with bursts in 1837 to 1838 and 1845 to 1847' },
]

/* ---- 8. quiz ---- */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Self-check quiz', items: [
    { q: 'Sealed on 9 January 1769, the patent that cut an engine\u2019s coal bill by about three quarters — one quarter of the coal doing the same work — is …', options: [
      'Newcomen\u2019s atmospheric engine of 1712, the wasteful pit-head pump',
      'the Statute of Monopolies of 1624, the patent law\u2019s foundation',
      'the Boulton and Watt partnership of 1775, the business deal',
      'Patent 913, Watt\u2019s separate condenser — the cylinder kept hot, the condensing moved next door',
    ], answer: 3, explain: 'Patent 913, sealed on 9 January 1769, protects the separate condenser: the cylinder stays hot while the steam condenses next door, so one quarter of the coal does the same work — about 75 percent saved. Newcomen\u2019s 1712 engine is the wasteful original, the Statute of Monopolies of 1624 is the legal ground 145 years earlier, and the partnership came in 1775, six years after the patent.' },
    { q: 'The water frame was invented in 1765 and patented in 1769; the mill that turned it into the first factory village opened in 1771. That mill is …', options: [
      'the jenny of about 1764, spinning many threads by hand',
      'Cromford mill, on the River Derwent — 1771, workers, shifts and a clock',
      'the mule of 1779, Crompton\u2019s hybrid spinner',
      'the power loom of 1785, mechanised weaving',
    ], answer: 1, explain: 'Arkwright opened the mill at Cromford in 1771 — 1771 − 1764 = 7 years after the jenny — and the factory as an institution begins there: water power, workers under a clock. The jenny predates it, the mule of 1779 comes 8 years later, and the power loom of 1785 completes the 21-year ladder.' },
    { q: 'In 1709 an ironmaster at Coalbrookdale began smelting iron with roasted coal instead of charcoal, breaking the furnace\u2019s dependence on forests. That process is …', options: [
      'Cort\u2019s puddling and rolling of 1784, the wrought-iron step',
      'Newcomen\u2019s engine of 1712, the mine pump',
      'Darby\u2019s coke smelting — 1709, coal roasted into coke',
      'the iron census of 1850, the mid-century audit',
    ], answer: 2, explain: 'Abraham Darby\u2019s coke smelting of 1709 is the fuel breakthrough at Coalbrookdale; Cort\u2019s puddling and rolling of 1784 — 1784 − 1709 = 75 years later — turned brittle coke-smelted pig iron into useful wrought iron. Newcomen\u2019s 1712 engine belongs to the steam line, and the 1850 census is the result, not the process.' },
    { q: 'Patented in 1784, the process that stirred and rolled molten pig iron into cheap wrought iron — 75 years after the fuel breakthrough it depended on — is …', options: [
      'Cort\u2019s puddling and rolling, patented 1784',
      'Darby\u2019s coke smelting of 1709',
      'Watt\u2019s rotative patent of 1781',
      'Arkwright\u2019s water frame patent of 1769',
    ], answer: 0, explain: 'Henry Cort\u2019s puddling and rolling, patented 1784, made cheap wrought iron at scale — the 1784 − 1709 = 75-year complement to Darby\u2019s coke smelting. The rotative patent of 1781 put steam on wheels, the water frame of 1769 is the cotton line, and coke smelting is the 1709 fuel step.' },
    { q: 'Held October 6 to 14, 1829 for a £500 prize, the contest where Rocket was the only finisher, averaging 12 mph with a 30 mph top, is …', options: [
      'the Stockton and Darlington opening of September 27, 1825',
      'the Liverpool and Manchester opening of September 15, 1830',
      'the Rainhill trials — Rocket wins, and the contract follows',
      'the 1851 railway census of 6,336 miles',
    ], answer: 2, explain: 'The Rainhill trials of October 6 to 14, 1829 offered a £500 prize; Rocket averaged 12 mph with a 30 mph top and was the only finisher, winning the Liverpool and Manchester contract. Stockton and Darlington came first in 1825, the Liverpool and Manchester opened in 1830 — where Huskisson became the first railway death — and the 1851 census counts 6,336 miles, about 302 in each of 21 years.' },
  ] },
]

/* ---- 9. exercises ---- */
/* solution figures                                                    */

/* S1 — the patent-interval bars: 6 and 12 years                       */
const wh7AS1 = (): string => {
  const b: string[] = []
  b.push(wh7ABox(140, 14, 460, 44, c71.panel, c71.ink))
  b.push(wh7ATxt(370, 42, 'The patent-interval bars: 6 years and 12 years', 13, c71.ink))
  b.push(wh7ARect(100, 88, 240, 40, c71.teal, c71.teal, 1.6))
  b.push(wh7ATxt(352, 112, 'to Boulton and Watt, 1775: 6 years', 12, c71.teal, 'start', '700'))
  b.push(wh7ARect(100, 152, 480, 40, c71.green, c71.green, 1.6))
  b.push(wh7ATxt(340, 176, 'to the rotative patent, 1781: 12 years', 12, c71.white, 'middle', '700'))
  b.push(wh7ALine(100, 192, 100, 206, c71.ink, 1.4))
  b.push(wh7ALine(340, 192, 340, 206, c71.ink, 1.4))
  b.push(wh7ALine(580, 192, 580, 206, c71.ink, 1.4))
  b.push(wh7ATxt(100, 222, '1769', 11.5, c71.ink))
  b.push(wh7ATxt(340, 222, '1775', 11.5, c71.ink))
  b.push(wh7ATxt(580, 222, '1781', 11.5, c71.ink))
  b.push(wh7ATxt(370, 252, 'and 50 years more to Watt\u2019s death, 1819: the patent era\u2019s full span', 12, c71.ink))
  b.push(wh7ABox(150, 276, 440, 44, c71.panel2, c71.sep))
  b.push(wh7ATxt(370, 294, '6 years: the patent became a partnership and a product', 11.5, c71.ink))
  b.push(wh7ATxt(370, 312, '12 years: the patent became power for every mill wheel', 11.5, c71.ink))
  return wh7ASvg(740, 330, 'The patent-interval bars drawn to scale from the 1769 baseline: 6 years to Boulton and Watt in 1775 and 12 years to the rotative patent of 1781, with the 50-year span to Watt\u2019s death in 1819 named beneath', b)
}

/* S2 — the jenny-to-loom 21-year ladder                               */
const wh7AS2 = (): string => {
  const b: string[] = []
  b.push(wh7ABox(140, 14, 460, 44, c71.panel, c71.ink))
  b.push(wh7ATxt(370, 42, 'The jenny-to-loom 21-year ladder: 7 + 8 + 6', 13, c71.ink))
  b.push(wh7ATxt(184, 104, 'jenny to Cromford: 7', 11.5, c71.teal, 'middle', '700'))
  b.push(wh7ATxt(364, 104, 'Cromford to mule: 8', 11.5, c71.green, 'middle', '700'))
  b.push(wh7ATxt(532, 104, 'mule to loom: 6', 11.5, c71.amber, 'middle', '700'))
  b.push(wh7ARect(100, 116, 168, 44, c71.teal, c71.teal, 1.6))
  b.push(wh7ARect(268, 116, 192, 44, c71.green, c71.green, 1.6))
  b.push(wh7ARect(460, 116, 144, 44, c71.amber, c71.amber, 1.6))
  b.push(wh7ATxt(184, 142, '7', 13, c71.white, 'middle', '700'))
  b.push(wh7ATxt(364, 142, '8', 13, c71.white, 'middle', '700'))
  b.push(wh7ATxt(532, 142, '6', 13, c71.ink, 'middle', '700'))
  b.push(wh7ALine(100, 160, 100, 172, c71.ink, 1.4))
  b.push(wh7ALine(268, 160, 268, 172, c71.ink, 1.4))
  b.push(wh7ALine(460, 160, 460, 172, c71.ink, 1.4))
  b.push(wh7ALine(604, 160, 604, 172, c71.ink, 1.4))
  b.push(wh7ATxt(100, 186, '1764', 11.5, c71.ink))
  b.push(wh7ATxt(268, 186, '1771', 11.5, c71.ink))
  b.push(wh7ATxt(460, 186, '1779', 11.5, c71.ink))
  b.push(wh7ATxt(604, 186, '1785', 11.5, c71.ink))
  b.push(wh7ATxt(100, 204, 'the jenny', 11.5, c71.ink))
  b.push(wh7ATxt(268, 204, 'Cromford mill', 11.5, c71.ink))
  b.push(wh7ATxt(460, 204, 'the mule', 11.5, c71.ink))
  b.push(wh7ATxt(604, 204, 'the power loom', 11.5, c71.ink))
  b.push(wh7ALine(100, 232, 604, 232, c71.ink, 1.6))
  b.push(wh7ALine(100, 226, 100, 238, c71.ink, 1.4))
  b.push(wh7ALine(604, 226, 604, 238, c71.ink, 1.4))
  b.push(wh7ATxt(352, 254, '1764 to 1785: 7 + 8 + 6 = 21 years, machine to machine', 12.5, c71.ink, 'middle', '700'))
  b.push(wh7ABox(150, 278, 440, 52, c71.panel2, c71.sep))
  b.push(wh7ATxt(370, 296, '7 years from the jenny to a working mill at Cromford', 11.5, c71.ink))
  b.push(wh7ATxt(370, 314, '8 more to the mule, 6 more to the loom: 21 in all', 11.5, c71.ink))
  return wh7ASvg(740, 350, 'The jenny-to-loom 21-year ladder as three segments to scale: the jenny of about 1764 to Cromford mill of 1771 is 7 years, Cromford to the mule of 1779 is 8, the mule to the power loom of 1785 is 6, and 7 plus 8 plus 6 is 21 years from machine to machine', b)
}

/* S3 — the 6,336-mile span bar                                        */
const wh7AS3 = (): string => {
  const b: string[] = []
  b.push(wh7ABox(130, 14, 480, 44, c71.panel, c71.ink))
  b.push(wh7ATxt(370, 42, 'The 6,336-mile span: 21 years of construction', 13, c71.ink))
  b.push(wh7ATxt(280, 106, '1837 to 1838', 11.5, c71.amber, 'middle', '700'))
  b.push(wh7ATxt(460, 106, '1845 to 1847', 11.5, c71.amber, 'middle', '700'))
  b.push(wh7ALine(280, 110, 280, 120, c71.amber, 1.4))
  b.push(wh7ALine(460, 110, 460, 120, c71.amber, 1.4))
  b.push(wh7ARect(100, 120, 504, 46, c71.panel, c71.tealInk, 2))
  b.push(wh7ARect(268, 120, 24, 46, c71.amber, c71.amber, 1.6))
  b.push(wh7ARect(436, 120, 48, 46, c71.amber, c71.amber, 1.6))
  b.push(wh7ATxt(352, 148, '6,336 miles open by the 1851 census', 12.5, c71.ink, 'middle', '700'))
  b.push(wh7ALine(100, 166, 100, 178, c71.ink, 1.4))
  b.push(wh7ALine(604, 166, 604, 178, c71.ink, 1.4))
  b.push(wh7ATxt(100, 192, '1830', 11.5, c71.ink))
  b.push(wh7ATxt(604, 192, '1851', 11.5, c71.ink))
  b.push(wh7ATxt(352, 214, 'the average: 6,336 miles in 21 years = about 302 miles in each year', 12, c71.teal, 'middle', '700'))
  b.push(wh7ABox(150, 240, 440, 64, c71.panel2, c71.sep))
  b.push(wh7ATxt(370, 260, 'the two bursts carried the mileage: 1837 to 1838, then 1845 to 1847', 11.5, c71.ink))
  b.push(wh7ATxt(370, 280, 'a network built faster than any canal plan dared promise', 11.5, c71.ink))
  return wh7ASvg(740, 330, 'The 6,336-mile span bar: the 21 years from 1830 to 1851 drawn as one bar with the two great construction bursts of 1837 to 1838 and 1845 to 1847 marked inside, and the average of about 302 miles opened in each year named beneath', b)
}

const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Price the hand-off: from Waterloo to Locomotion No 1, and from Smith\u2019s Wealth of Nations to the Great Exhibition. Show both spans.', solution: [
        'Sol. Two subtractions open the chapter.',
        'Now, the hand-off: 1825 − 1815 = 10 years from Waterloo (June 18, 1815) to Locomotion No 1\u2019s first public run (September 27, 1825).',
        'Then, the longer frame: 1851 − 1776 = 75 years from the Wealth of Nations to the Great Exhibition.',
        'So, ten years separate the last battle of the revolutions from the first public steam railway, and the whole industrial arc fits inside one 75-year lifetime.',
        'Hence: the baton passes in a decade; the engines run the next three quarters of a century.',
      ], answer: '1825 − 1815 = 10 years (Waterloo to Locomotion No 1); 1851 − 1776 = 75 years (Smith to the Great Exhibition)', figures: [] },
      { q: 'Price the two institutional clocks: the Bank of England of 1694 to Patent 913, and the Statute of Monopolies of 1624 to the same patent. Show both gaps.', solution: [
        'Sol. Two subtractions date the engines behind the engines.',
        'Now, the capital clock: 1769 − 1694 = 75 years from the Bank of England\u2019s founding to Watt\u2019s patent of 9 January 1769.',
        'Then, the law clock: 1769 − 1624 = 145 years from the Statute of Monopolies to Patent No. 913.',
        'So, when the separate condenser was sealed, 75 years of accumulated finance and 145 years of patent precedent stood behind it.',
        'Hence: capital and law were mature engines — the steam line inherited them ready-made.',
      ], answer: '1769 − 1694 = 75 years (Bank of England to Patent 913); 1769 − 1624 = 145 years (Statute of Monopolies to the patent)', figures: [] },
      { q: 'Work the demand side: the first census of 1801 counted about 9 million people in England and Wales and about 1.6 million in Scotland. Give the combined census count and say why it is an engine.', solution: [
        'Sol. One addition prices the market the engines built for.',
        'Now, England and Wales: about 9,000,000 people at the census of 1801.',
        'Then, Scotland: about 1,600,000 more, so the combined count is about 10.6 million.',
        'So, the engines faced a home market of about 10.6 million customers in 1801 — growing, hungry for cloth, iron and coal.',
        'Hence: 9,000,000 plus 1,600,000 is the demand side pinned — no patent pays without a market.',
      ], answer: 'about 9,000,000 (England and Wales) plus 1,600,000 (Scotland) = about 10.6 million at the census of 1801', figures: [] },
    ] },
    { level: 'L2', questions: [
      { q: 'Read the steam line\u2019s clock: Patent 913 sealed on 9 January 1769; Boulton joins in 1775; the rotative patent in 1781; Watt dies in 1819. Compute all three intervals.', solution: [
        'Sol. Three subtractions read the patent era end to end.',
        'Now, to the partnership: 1775 − 1769 = 6 years from the patent to Boulton and Watt.',
        'Then, to the wheel: 1781 − 1769 = 12 years from the patent to the rotative patent.',
        'Then, to the end of the era: 1819 − 1769 = 50 years from the patent to Watt\u2019s death.',
        'So, business came in 6 years, general power in 12, and the protection ran 50 — the patent intervals in full.',
        'Hence: the patent-interval bars read 6 and 12 years, closed by the 50-year era.',
      ], answer: '1775 − 1769 = 6 years (patent to Boulton and Watt); 1781 − 1769 = 12 years (to the rotative patent); 1819 − 1769 = 50 years (to Watt\u2019s death)', figures: [
        { caption: 'The patent-interval bars: from the 1769 baseline, 1769 to 1775 is 6 years to Boulton and Watt and 1769 to 1781 is 12 years to the rotative patent — 6 and 12 years to scale, with the 50-year era to Watt\u2019s death named beneath.', svg: wh7AS1() },
      ] },
      { q: 'Prove the fuel quarter: a Newcomen engine burned 4 units of coal for a given work; Watt\u2019s separate condenser did the same work on 1 unit. What share of the coal does the work, and what share is saved?', solution: [
        'Sol. One ratio and its complement carry the fuel quarter.',
        'Now, the working share: 1 ÷ 4 = 0.25, so 25 percent of the coal does the same work.',
        'Then, the saving: 3 of the 4 units are no longer burned — 3 ÷ 4 = 75 percent of the fuel saved.',
        'So, the engine that ate 4 units now eats 1: the same work from one quarter of the coal.',
        'Hence: 25 percent works, about 75 percent is saved — the arithmetic that moved steam from the pit-head to the mill.',
      ], answer: '1 ÷ 4: 25 percent of the coal does the work; about 75 percent saved (3 of the 4 units)', figures: [] },
      { q: 'Climb the textile ladder: the jenny about 1764, the water frame patented 1769, Cromford mill 1771, the mule 1779, the power loom 1785. Show the three gaps and the total.', solution: [
        'Sol. Three gaps and one sum climb the ladder.',
        'Now, jenny to Cromford: 1771 − 1764 = 7 years from the hand spinner to the first factory village.',
        'Then, Cromford to the mule: 1779 − 1771 = 8 years to the machine that spun hundreds of fine threads.',
        'Then, mule to loom: 1785 − 1779 = 6 years to mechanised weaving.',
        'So, the whole climb is 7 + 8 + 6 = 21 years — and indeed 1785 − 1764 = 21 from jenny to power loom.',
        'Hence: the jenny-to-loom 21-year ladder — invention, institution, integration.',
      ], answer: '1771 − 1764 = 7; 1779 − 1771 = 8; 1785 − 1779 = 6; total 1785 − 1764 = 21 years (jenny to power loom)', figures: [
        { caption: 'The jenny-to-loom 21-year ladder as three segments to scale: 7 + 8 + 6 — the jenny of about 1764 to Cromford mill of 1771, Cromford to the mule of 1779, the mule to the power loom of 1785.', svg: wh7AS2() },
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'Set the two 75-year spans side by side: Darby\u2019s coke smelting of 1709 to Cort\u2019s puddling of 1784, and Smith\u2019s Wealth of Nations of 1776 to the Great Exhibition of 1851. What does the pairing suggest?', solution: [
        'Sol. Two subtractions and one reading answer the pairing.',
        'Now, the iron span: 1784 − 1709 = 75 years from coke smelting at Coalbrookdale to puddling and rolling.',
        'Then, the idea span: 1851 − 1776 = 75 years from the Wealth of Nations to the Great Exhibition.',
        'So, the same three quarters of a century carried a material technology from coke to wrought iron and an intellectual one from markets to machinery — the engines and the argument matured on the same clock.',
        'Hence: 75 years twice over — the iron line and the idea line ran in step.',
      ], answer: '1784 − 1709 = 75 years (Darby to Cort); 1851 − 1776 = 75 years (Smith to the Great Exhibition)', figures: [] },
      { q: 'Work the coal line of the iron census: about 50 million tons mined in 1850, about 225 million by 1900. What is the growth multiple, and what does it say about the pace after 1850?', solution: [
        'Sol. One division and one reading close the coal line.',
        'Now, the multiple: 225 ÷ 50 = 4.5, so coal output grew 4.5 times in the fifty years after 1850.',
        'Then, the pace: about 175 million tons were added between 1850 and 1900 — 3.5 times the whole 1850 output, added on top.',
        'So, the mid-century figure was no plateau: the railway age and, after Bessemer\u2019s 1856 process, the steel age multiplied the appetite.',
        'Hence: 4.5 times by 1900 — the iron census of 1850 caught Britain mid-acceleration.',
      ], answer: '225 ÷ 50 = 4.5 times (about 50 million tons in 1850 to about 225 million by 1900)', figures: [] },
      { q: 'Work the steel sliver: of about 2,250,000 tons of pig iron made in 1850, only about 50,000 tons became steel. What share was steel, and why does the sliver matter?', solution: [
        'Sol. One division prices the sliver.',
        'Now, the share: 50,000 ÷ 2,250,000 ≈ 0.022, which is about 2.2 percent of the pig iron.',
        'Then, the rest: about 2,200,000 tons stayed wrought iron and cast iron — rails, bridges and frames, but not cheap steel.',
        'So, in 1850 steel was a luxury sliver; cheap steel waits for Bessemer\u2019s process of 1856.',
        'Hence: about 2.2 percent — the iron census\u2019s honest third panel, drawn on its own scale.',
      ], answer: '50,000 ÷ 2,250,000 ≈ 2.2 percent steel; the other about 2,200,000 tons stayed wrought and cast iron', figures: [] },
    ] },
    { level: 'L4', questions: [
      { q: 'Read the railway census: 6,336 miles of line open by 1851, 21 years after the Liverpool and Manchester opened in 1830. Compute the average pace and name the two bursts.', solution: [
        'Sol. One division and one shape-reading close the census.',
        'Now, the span: 1851 − 1830 = 21 years from the opening to the 6,336-mile census.',
        'Then, the average: 6,336 ÷ 21 ≈ 302 miles of line opened in each year.',
        'Then, the shape: the average hides two great bursts of construction — 1837 to 1838 and 1845 to 1847 — when Parliament\u2019s acts and investors\u2019 money arrived in waves.',
        'So, the network was built in pulses: about 302 miles a year on average, with the pulses doing the heavy work.',
        'Hence: the 6,336-mile span — 21 years, 6,336 miles, about 302 miles a year, bursts in 1837 to 1838 and 1845 to 1847.',
      ], answer: '1851 − 1830 = 21 years; 6,336 ÷ 21 ≈ 302 miles a year on average; bursts 1837 to 1838 and 1845 to 1847', figures: [
        { caption: 'The 6,336-mile span bar: the 21 years from 1830 to 1851 as one bar, the two great bursts of 1837 to 1838 and 1845 to 1847 marked inside, about 302 miles opened in each year on average.', svg: wh7AS3() },
      ] },
      { q: 'Audit the Rainhill trials: October 6 to 14, 1829, a £500 prize, Rocket the only finisher. How many days did the window cover, and what were Rocket\u2019s two speeds?', solution: [
        'Sol. One calendar count and two speeds close the audit.',
        'Now, the window: October 6 to 14, 1829 is 14 − 6 = 8 elapsed days, run across 9 dates.',
        'Then, the speeds: Rocket averaged 12 mph with a top of 30 mph — 30 ÷ 12 = 2.5 times the average at full sprint.',
        'So, Rocket did not merely finish; it finished with a margin, and the £500 prize and the contract followed.',
        'Hence: 8 elapsed days over 9 dates, 12 mph average, 30 mph top — the locomotive audit the exam keeps asking for.',
      ], answer: 'October 6 to 14, 1829: 8 elapsed days (run over 9 dates); Rocket averaged 12 mph with a 30 mph top, 2.5 times the average', figures: [] },
    ] },
    { level: 'L5', questions: [
      { q: 'Trace the telegraph line: the needle telegraph patented 1837 and dominant until 1870; Morse\u2019s first message on May 24, 1844; the durable transatlantic cable in 1866. Compute the two pinned intervals.', solution: [
        'Sol. Two subtractions date the shrinking world.',
        'Now, the needle\u2019s run: 1870 − 1837 = 33 years of Cooke and Wheatstone dominance in Britain.',
        'Then, patent to ocean: 1866 − 1837 = 29 years from the first needle patent to the durable transatlantic cable.',
        'So, within one working lifetime, messages went from a needle pointing at letters on a British railway to a cable under the Atlantic.',
        'Hence: 33 years of needle dominance, 29 years from patent to ocean — with Morse\u2019s Washington to Baltimore line of May 24, 1844 in between.',
      ], answer: '1870 − 1837 = 33 years (needle dominance); 1866 − 1837 = 29 years (patent to the durable cable); Morse\u2019s first message May 24, 1844', figures: [] },
      { q: 'Assemble the demand side and argue readiness: the census of 1801 counted about 9 million in England and Wales plus about 1.6 million in Scotland; the patent law of 1624 was 145 years old by 1769; the Bank of England of 1694 was 75 years old by then. Why was the island ready?', solution: [
        'Sol. Three pins, one argument.',
        'Now, the market: about 9,000,000 plus 1,600,000 people — about 10.6 million at the census of 1801 — a growing home market hungry for cloth.',
        'Then, the law: 1769 − 1624 = 145 years of patent precedent meant an inventor could sell a 14-year monopoly, and Watt did.',
        'Then, the money: 1769 − 1694 = 75 years of the Bank of England meant capital stood ready when the patent needed a partner.',
        'So, demand, law and finance were all mature on the same small island at the same moment — three institutional engines, already running.',
        'Hence: 145 years of law, 75 years of capital, 10.6 million customers — readiness is arithmetic, not accident.',
      ], answer: 'about 10.6 million (9,000,000 plus 1,600,000) at the census of 1801; 1624 to 1769 = 145 years of patent law; 1694 to 1769 = 75 years of Bank of England finance', figures: [] },
    ] },
    { level: 'L6', questions: [
      { q: 'Run the counterfactual test: the continent had coal, capital and science too. Using four pinned numbers — 75 years of the Bank of England, 145 years of patent law, the 21-year textile ladder, about half the world\u2019s pig iron — argue why no single engine explains Britain first.', solution: [
        'Sol. Four pins, one argument, no single cause.',
        'Now, finance alone: the Bank of England had run 75 years by 1769 — but France had capital too, so finance alone is not the difference.',
        'Then, law alone: 145 years of patent precedent made ideas property — but the continent had learned jurists, so law alone is not the difference either.',
        'Then, the compounding: the textile ladder climbed 21 years from jenny to power loom (1764 to 1785), and by 1850 Britain cast about half the world\u2019s pig iron — speed on top of speed.',
        'So, remove any one engine and the compounding stops: coal without patents, patents without capital, capital without demand — each stalls the ladder.',
        'Hence: Britain first because all five engines fired together on one island — the pinned numbers are the evidence, not the slogan.',
      ], answer: '75 years of finance and 145 years of law were necessary, the 21-year ladder (1764 to 1785) and about half the world\u2019s pig iron by 1850 show the compounding — no single engine suffices', figures: [] },
      { q: 'Build the bridge to 7.2: Cromford mill opened in 1771; the first Factory Act with teeth came in 1833. Compute the gap and explain, in one sentence, what the engines had built that law then had to answer.', solution: [
        'Sol. One subtraction and one reading build the bridge.',
        'Now, the gap: 1833 − 1771 = 62 years from the first factory village to the first Factory Act with teeth.',
        'Then, the reading: in those 62 years the engines multiplied the mills, filled the towns and put children at the machines — a new world of work.',
        'So, law arrived a lifetime late: the Act of 1833 answers a world the engines of 1764 to 1785 built.',
        'Hence: 62 years — the engines made the streets, and lesson 7.2 counts who lived and died on them.',
      ], answer: '1833 − 1771 = 62 years (Cromford to the first Factory Act with teeth); the engines built the factory world that law then answered', figures: [] },
    ] },
  ] },
]

/* ---- 10. the lesson export ---- */
export const lessonWh701: Lesson = {
  id: 'wh-why-britain-first',
  number: '7.1',
  title: 'Why Britain First: the Engines',
  concepts: [
    'the ten-year hand-off from Waterloo',
    'coal islands and colonies',
    'the patent culture',
    'Newcomen to Watt\u2019s Patent 913',
    'the textile machine census',
    'coke to puddling iron',
    'the railway census',
    'the shrinking telegraph world',
  ],
  objectives: [
    'Recompute the hand-off: 1825 − 1815 = 10 (Waterloo to Locomotion No 1) and 1851 − 1776 = 75 (Smith to the Great Exhibition)',
    'Name the five engines with their pins: coal islands (coal under iron, ports near); colonies (cotton and captive markets, the abolition echo of 6.3 held honestly); capital (Bank of England 1694, 1769 − 1694 = 75); the patent culture (Statute of Monopolies 1624, 1769 − 1624 = 145; the census of 1801 ≈ 9 million England and Wales plus 1.6 million Scotland); the agricultural precondition (enclosure, the Norfolk rotation)',
    'Recompute the steam line: Newcomen 1712; Patent 913 of 9 January 1769 (fuel cut about three quarters — one quarter of the coal does the same work); 1775 − 1769 = 6 to Boulton and Watt; 1781 − 1769 = 12 to the rotative patent; 1819 − 1769 = 50 to Watt\u2019s death',
    'Recompute the textile ladder: the jenny about 1764; the water frame invented 1765, patented 1769; Cromford 1771 (1771 − 1764 = 7); the mule 1779 (1779 − 1771 = 8); the power loom 1785 (1785 − 1779 = 6; 1785 − 1764 = 21)',
    'Recompute the iron line and the iron census of 1850: Darby\u2019s coke 1709 to Cort\u2019s puddling 1784 (1784 − 1709 = 75); about 50 million tons of coal (about 225 million by 1900, 4.5 times); 2,250,000 tons of pig iron with about 50,000 tons of steel ≈ 2.2 percent; about half the world\u2019s pig iron',
    'Recompute the railway and telegraph lines: Stockton and Darlington 27 September 1825; the Rainhill trials 6 to 14 October 1829 (£500 prize; Rocket 12 mph average, 30 mph top); Liverpool and Manchester 15 September 1830; 1851 − 1830 = 21 years to 6,336 miles (about 302 miles a year; bursts 1837 to 1838 and 1845 to 1847); the needle telegraph 1837 dominant until 1870 (33 years); Morse 24 May 1844; the durable cable 1866 (1866 − 1837 = 29)',
  ],
  prerequisites: ['wh-abolition-wave-and-the-echoes'],
  sources: ['wh-web-engines', 'wh-ncert-canon', 'wh-survey-ground'],
  blocks: [
    ...openingBlocks,
    ...enginesBlocks,
    ...steamBlocks,
    ...textileIronBlocks,
    ...railwayBlocks,
    ...ledgerBlocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
